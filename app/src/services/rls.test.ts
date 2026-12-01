import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { PERFIS_REGISTRAM_CRISE } from '../utils/regras';

// Pilar 3 (Segurança) e Pilar 2 (Qualidade): as políticas RLS só podem ser provadas de fato no banco
// (supabase/scripts/VERIFICAR_RLS.sql). Aqui, as migrações são "reaplicadas" em ordem, lendo os
// comandos DROP/CREATE POLICY, para conferir o conjunto final de políticas que o repositório produz.
// A migração 20261026000001 entra na ordem como as demais; a 20261201000001 neutraliza o que ela abriria.

const pastaApp = new URL('../../supabase/migrations/', import.meta.url);
const pastaRaiz = new URL('../../../supabase/migrations/', import.meta.url);
const arquivos = readdirSync(pastaApp).filter((f) => f.endsWith('.sql')).sort();
const semComentarios = (sql: string) => sql.replace(/\r/g, '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');

interface Politica { tabela: string; comando: string; texto: string }

function politicasFinais(): Map<string, Politica> {
  const ativas = new Map<string, Politica>();
  for (const arquivo of arquivos) {
    const sql = semComentarios(readFileSync(new URL(arquivo, pastaApp), 'utf8'));
    const re = /(DROP POLICY IF EXISTS\s+"([^"]+)"\s+ON\s+(?:public\.)?(\w+))|(CREATE POLICY\s+"([^"]+)"\s+ON\s+(?:public\.)?(\w+)\s+FOR\s+(\w+)([\s\S]*?);)/gi;
    for (const m of sql.matchAll(re)) {
      if (m[1]) ativas.delete(m[3] + '.' + m[2]);
      else ativas.set(m[6] + '.' + m[5], { tabela: m[6], comando: m[7].toUpperCase(), texto: m[8] });
    }
  }
  return ativas;
}

const finais = politicasFinais();
const daTabela = (t: string) => [...finais.values()].filter((p) => p.tabela === t);
const nova = semComentarios(readFileSync(new URL('20261201000001_endurece_rls_consentimento_rotinas.sql', pastaApp), 'utf8'));

describe('Migrações', () => {
  it('as duas pastas de migração são idênticas', () => {
    expect(readdirSync(pastaRaiz).filter((f) => f.endsWith('.sql')).sort()).toEqual(arquivos);
    for (const f of arquivos) {
      const a = readFileSync(new URL(f, pastaApp), 'utf8').replace(/\r/g, '');
      const b = readFileSync(new URL(f, pastaRaiz), 'utf8').replace(/\r/g, '');
      expect(b, f).toBe(a);
    }
  });

  it('a migração de endurecimento é idempotente, transacional, não apaga dados e traz reversão', () => {
    expect(nova).toMatch(/^BEGIN;/m);
    expect(nova).toMatch(/^COMMIT;/m);
    expect(nova).not.toMatch(/\bDELETE\s+FROM\b|\bTRUNCATE\b|\bDROP\s+TABLE\b|\bUPDATE\s+public\./i);
    for (const m of nova.matchAll(/CREATE POLICY\s+"([^"]+)"/g)) {
      expect(nova, m[1]).toContain(`DROP POLICY IF EXISTS "${m[1]}"`);
    }
    const bruto = readFileSync(new URL('20261201000001_endurece_rls_consentimento_rotinas.sql', pastaApp), 'utf8');
    expect(bruto).toMatch(/REVERSÃO/);
  });
});

describe('Conjunto final de políticas (RLS)', () => {
  it('consentimentos: sem FOR ALL nem DELETE; escrita só do responsável vinculado, em nome próprio', () => {
    const c = daTabela('consentimentos_lgpd');
    expect(c.map((p) => p.comando).sort()).toEqual(['INSERT', 'SELECT', 'UPDATE']);
    for (const p of c.filter((x) => x.comando !== 'SELECT')) {
      expect(p.texto).toMatch(/WITH CHECK[\s\S]*responsavel_id = auth\.uid\(\)[\s\S]*eh_responsavel_vinculado\(estudante_id\)/);
    }
    expect(nova).toMatch(/papel = 'RESPONSAVEL_LEGAL'/);
    expect(nova).toMatch(/perfil_usuario_atual\(\) = 'RESPONSAVEL'/);
  });

  it('rotinas e itens: leitura por vínculo; escrita só de Professor e Coordenação vinculados', () => {
    for (const tabela of ['rotinas_visuais', 'itens_rotina']) {
      const ps = daTabela(tabela);
      expect(ps.filter((p) => p.comando === 'SELECT')).toHaveLength(1);
      const escrita = ps.filter((p) => p.comando !== 'SELECT');
      expect(escrita).toHaveLength(1);
      expect(escrita[0].texto).toMatch(/USING[\s\S]*eh_educador_vinculado[\s\S]*WITH CHECK[\s\S]*eh_educador_vinculado/);
    }
    // A função usa os mesmos perfis que o aplicativo autoriza a registrar crise
    for (const perfil of PERFIS_REGISTRAM_CRISE) expect(nova).toContain(`'${perfil}'::perfil_usuario`);
  });

  it('crises: inserção exige educador vinculado, autoria própria e termo não revogado antes do início', () => {
    const insert = finais.get('registros_crise.crises_insert_educador');
    expect(insert?.comando).toBe('INSERT');
    expect(insert?.texto).toMatch(/professor_id = auth\.uid\(\)/);
    expect(insert?.texto).toMatch(/NOT public\.crise_apos_revogacao\(estudante_id, data_hora_inicio\)/);
    expect(nova).toMatch(/ativo = FALSE[\s\S]*revogado_em <= p_inicio/);
    expect(finais.has('registros_crise.crises_acesso_vinculado')).toBe(false);
  });

  it('usuarios: RLS explícita, sem política de INSERT e sem DELETE', () => {
    expect(nova).toMatch(/ALTER TABLE public\.usuarios ENABLE ROW LEVEL SECURITY/);
    expect(daTabela('usuarios').map((p) => p.comando).sort()).toEqual(['SELECT', 'UPDATE']);
  });

  it('nenhuma tabela fica com política FOR ALL sem WITH CHECK', () => {
    const amplas = [...finais.entries()].filter(([, p]) => p.comando === 'ALL' && !/WITH CHECK/i.test(p.texto));
    expect(amplas.map(([k]) => k)).toEqual([]);
  });
});
