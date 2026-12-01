-- =====================================================================
-- RotinaTEA — Endurecimento da RLS de consentimentos, rotinas e crises (Pilar 3)
-- Auditoria de 01/12/2026 (RELATORIO_AUDITORIA_2026-12-01.md).
--
-- Problemas encontrados nas políticas ativas:
--   1. consentimentos_lgpd: política FOR ALL sem WITH CHECK próprio. Qualquer conta podia
--      INSERIR um consentimento em seu nome para QUALQUER estudante (sem exigir vínculo), e
--      professor regente e coordenação podiam criar, alterar e apagar consentimentos.
--   2. rotinas_visuais e itens_rotina: FOR ALL para qualquer conta vinculada, inclusive o
--      responsável, que podia alterar e apagar a rotina do aluno.
--   3. registros_crise: o servidor aceitava crise iniciada depois da revogação do
--      consentimento (o bloqueio existia só no aparelho).
--   4. usuarios: a ativação da RLS só constava na migração 20261026000001, que não foi
--      aplicada; a migração deixa a ativação explícita e reprodutível.
--
-- Regras depois desta migração:
--   consentimentos_lgpd  SELECT: o próprio responsável ou qualquer conta vinculada ao aluno.
--                        INSERT/UPDATE: só RESPONSAVEL com vínculo RESPONSAVEL_LEGAL, em nome próprio.
--                        DELETE: ninguém pela aplicação (a revogação é uma alteração e fica registrada).
--   rotinas_visuais      SELECT: contas vinculadas. Escrita: PROFESSOR/COORDENACAO vinculados.
--   itens_rotina         SELECT: contas vinculadas à rotina. Escrita: PROFESSOR/COORDENACAO vinculados.
--   registros_crise      INSERT passa a recusar crise iniciada depois de um termo revogado.
--
-- Pré-requisitos: 20261028000001 e 20261028000002 (funções perfil_usuario_atual e
-- tem_vinculo_estudante). Idempotente: pode ser executada mais de uma vez.
-- Não apaga nem altera dados; só funções e políticas. Reversão no fim do arquivo.
-- =====================================================================

BEGIN;

-- ---------------------------------------------------------------------
-- 0. usuarios: RLS explícita (sem INSERT nem DELETE pela aplicação)
-- ---------------------------------------------------------------------
ALTER TABLE public.usuarios ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "usuarios_insert_proprio" ON public.usuarios;

-- ---------------------------------------------------------------------
-- 1. Funções auxiliares (SECURITY DEFINER, search_path fixo)
-- ---------------------------------------------------------------------

-- A conta atual é responsável legal vinculada ao estudante?
CREATE OR REPLACE FUNCTION public.eh_responsavel_vinculado(p_estudante_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.perfil_usuario_atual() = 'RESPONSAVEL'::perfil_usuario
     AND EXISTS (
       SELECT 1 FROM public.vinculos_usuario_estudante
       WHERE usuario_id = auth.uid()
         AND estudante_id = p_estudante_id
         AND papel = 'RESPONSAVEL_LEGAL'
     );
$$;

-- A conta atual é educador (PROFESSOR ou COORDENACAO) vinculado ao estudante?
CREATE OR REPLACE FUNCTION public.eh_educador_vinculado(p_estudante_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.perfil_usuario_atual() IN ('PROFESSOR'::perfil_usuario, 'COORDENACAO'::perfil_usuario)
     AND public.tem_vinculo_estudante(p_estudante_id);
$$;

-- Há termo revogado do estudante cuja revogação é anterior (ou igual) ao início informado?
-- Espelha a regra do aplicativo: só um termo existente e revogado bloqueia novos registros.
CREATE OR REPLACE FUNCTION public.crise_apos_revogacao(p_estudante_id UUID, p_inicio TIMESTAMPTZ)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.consentimentos_lgpd
    WHERE estudante_id = p_estudante_id
      AND ativo = FALSE
      AND revogado_em IS NOT NULL
      AND revogado_em <= p_inicio
  );
$$;

REVOKE ALL ON FUNCTION public.eh_responsavel_vinculado(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.eh_educador_vinculado(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.crise_apos_revogacao(UUID, TIMESTAMPTZ) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.eh_responsavel_vinculado(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.eh_educador_vinculado(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.crise_apos_revogacao(UUID, TIMESTAMPTZ) TO authenticated;

-- ---------------------------------------------------------------------
-- 2. consentimentos_lgpd
-- ---------------------------------------------------------------------
DROP POLICY IF EXISTS "consentimentos_acesso_responsavel" ON public.consentimentos_lgpd;
DROP POLICY IF EXISTS "consentimentos_select_vinculado" ON public.consentimentos_lgpd;
DROP POLICY IF EXISTS "consentimentos_insert_responsavel" ON public.consentimentos_lgpd;
DROP POLICY IF EXISTS "consentimentos_update_responsavel" ON public.consentimentos_lgpd;

CREATE POLICY "consentimentos_select_vinculado"
  ON public.consentimentos_lgpd FOR SELECT
  TO authenticated
  USING (responsavel_id = auth.uid() OR public.tem_vinculo_estudante(estudante_id));

CREATE POLICY "consentimentos_insert_responsavel"
  ON public.consentimentos_lgpd FOR INSERT
  TO authenticated
  WITH CHECK (responsavel_id = auth.uid() AND public.eh_responsavel_vinculado(estudante_id));

CREATE POLICY "consentimentos_update_responsavel"
  ON public.consentimentos_lgpd FOR UPDATE
  TO authenticated
  USING (responsavel_id = auth.uid() AND public.eh_responsavel_vinculado(estudante_id))
  WITH CHECK (responsavel_id = auth.uid() AND public.eh_responsavel_vinculado(estudante_id));

-- ---------------------------------------------------------------------
-- 3. rotinas_visuais e itens_rotina
-- ---------------------------------------------------------------------
DROP POLICY IF EXISTS "rotinas_acesso_vinculado" ON public.rotinas_visuais;
DROP POLICY IF EXISTS "rotinas_select_vinculado" ON public.rotinas_visuais;
DROP POLICY IF EXISTS "rotinas_escrita_educador" ON public.rotinas_visuais;

CREATE POLICY "rotinas_select_vinculado"
  ON public.rotinas_visuais FOR SELECT
  TO authenticated
  USING (public.tem_vinculo_estudante(estudante_id));

CREATE POLICY "rotinas_escrita_educador"
  ON public.rotinas_visuais FOR ALL
  TO authenticated
  USING (public.eh_educador_vinculado(estudante_id))
  WITH CHECK (public.eh_educador_vinculado(estudante_id));

DROP POLICY IF EXISTS "itens_rotina_acesso_vinculado" ON public.itens_rotina;
DROP POLICY IF EXISTS "itens_rotina_select_vinculado" ON public.itens_rotina;
DROP POLICY IF EXISTS "itens_rotina_escrita_educador" ON public.itens_rotina;

CREATE POLICY "itens_rotina_select_vinculado"
  ON public.itens_rotina FOR SELECT
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.rotinas_visuais r
    WHERE r.id = itens_rotina.rotina_id AND public.tem_vinculo_estudante(r.estudante_id)
  ));

CREATE POLICY "itens_rotina_escrita_educador"
  ON public.itens_rotina FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.rotinas_visuais r
    WHERE r.id = itens_rotina.rotina_id AND public.eh_educador_vinculado(r.estudante_id)
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.rotinas_visuais r
    WHERE r.id = itens_rotina.rotina_id AND public.eh_educador_vinculado(r.estudante_id)
  ));

-- ---------------------------------------------------------------------
-- 4. registros_crise: recusa crise iniciada depois da revogação do consentimento
-- ---------------------------------------------------------------------
DROP POLICY IF EXISTS "crises_insert_educador" ON public.registros_crise;
CREATE POLICY "crises_insert_educador"
  ON public.registros_crise FOR INSERT
  TO authenticated
  WITH CHECK (
    public.perfil_usuario_atual() IN ('PROFESSOR', 'COORDENACAO')
    AND public.tem_vinculo_estudante(estudante_id)
    AND professor_id = auth.uid()
    AND NOT public.crise_apos_revogacao(estudante_id, data_hora_inicio)
  );

COMMIT;

-- =====================================================================
-- REVERSÃO (executar só se for preciso voltar ao estado anterior)
-- =====================================================================
-- BEGIN;
-- DROP POLICY IF EXISTS "consentimentos_select_vinculado" ON public.consentimentos_lgpd;
-- DROP POLICY IF EXISTS "consentimentos_insert_responsavel" ON public.consentimentos_lgpd;
-- DROP POLICY IF EXISTS "consentimentos_update_responsavel" ON public.consentimentos_lgpd;
-- CREATE POLICY "consentimentos_acesso_responsavel" ON public.consentimentos_lgpd FOR ALL
--   USING (responsavel_id = auth.uid() OR estudante_id IN (SELECT estudante_id FROM vinculos_usuario_estudante
--          WHERE usuario_id = auth.uid() AND papel IN ('COORDENADOR', 'DOCENTE_REGENTE')));
-- DROP POLICY IF EXISTS "rotinas_select_vinculado" ON public.rotinas_visuais;
-- DROP POLICY IF EXISTS "rotinas_escrita_educador" ON public.rotinas_visuais;
-- CREATE POLICY "rotinas_acesso_vinculado" ON public.rotinas_visuais FOR ALL
--   USING (estudante_id IN (SELECT estudante_id FROM vinculos_usuario_estudante WHERE usuario_id = auth.uid()));
-- DROP POLICY IF EXISTS "itens_rotina_select_vinculado" ON public.itens_rotina;
-- DROP POLICY IF EXISTS "itens_rotina_escrita_educador" ON public.itens_rotina;
-- CREATE POLICY "itens_rotina_acesso_vinculado" ON public.itens_rotina FOR ALL
--   USING (rotina_id IN (SELECT r.id FROM rotinas_visuais r JOIN vinculos_usuario_estudante v
--          ON v.estudante_id = r.estudante_id WHERE v.usuario_id = auth.uid()));
-- DROP POLICY IF EXISTS "crises_insert_educador" ON public.registros_crise;
-- CREATE POLICY "crises_insert_educador" ON public.registros_crise FOR INSERT TO authenticated
--   WITH CHECK (public.perfil_usuario_atual() IN ('PROFESSOR', 'COORDENACAO')
--     AND public.tem_vinculo_estudante(estudante_id) AND professor_id = auth.uid());
-- DROP FUNCTION IF EXISTS public.crise_apos_revogacao(UUID, TIMESTAMPTZ);
-- DROP FUNCTION IF EXISTS public.eh_educador_vinculado(UUID);
-- DROP FUNCTION IF EXISTS public.eh_responsavel_vinculado(UUID);
-- COMMIT;
