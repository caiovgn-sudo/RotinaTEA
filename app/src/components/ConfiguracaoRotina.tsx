import React, { useState, useCallback, useRef } from 'react';
import { ItemRotina } from '../types';
import { ACERVO_PICTOGRAMAS, PictogramaInfo } from '../assets/pictograms';
import { buscarArasaac, obterPictograma, pictogramaArasaac, urlImagemArasaac, ResultadoArasaac } from '../utils/arasaac';

interface ConfiguracaoRotinaProps {
  itens: ItemRotina[];
  onAdicionarItem: (novo: Omit<ItemRotina, 'id'>) => void;
  rotinaId: string;
  isOnline?: boolean;
}

export const ConfiguracaoRotina: React.FC<ConfiguracaoRotinaProps> = ({
  itens,
  onAdicionarItem,
  rotinaId,
  isOnline = true
}) => {
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('Pedagógico');
  const [pictogramaKey, setPictogramaKey] = useState('atividade_mesa');
  const [duracaoMinutos, setDuracaoMinutos] = useState(20);
  const [mensagemSucesso, setMensagemSucesso] = useState('');
  
  // Estados para busca ARASAAC
  const [buscaTermo, setBuscaTermo] = useState('');
  const [resultadosBusca, setResultadosBusca] = useState<ResultadoArasaac[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [erroBusca, setErroBusca] = useState<string | null>(null);
  const [mostrarBuscaOnline, setMostrarBuscaOnline] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    onAdicionarItem({
      rotinaId,
      titulo: titulo.trim(),
      categoria,
      pictogramaKey,
      ordem: itens.length + 1,
      duracaoMinutos: Number(duracaoMinutos),
      concluido: false
    });

    setTitulo('');
    setMensagemSucesso('Nova atividade adicionada com sucesso à rotina!');
    setTimeout(() => setMensagemSucesso(''), 3000);
  };

  // Só a resposta do termo mais recente é mostrada (evita que uma busca antiga sobrescreva a nova).
  const ultimaBusca = useRef('');
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);

  const buscarPictogramasARASAAC = useCallback(async (termo: string) => {
    if (termo.trim().length < 2) {
      setResultadosBusca([]);
      setErroBusca(null);
      setBuscando(false);
      return;
    }

    setBuscando(true);
    setErroBusca(null);

    try {
      const resultados = await buscarArasaac(termo);
      if (ultimaBusca.current === termo) setResultadosBusca(resultados);
    } catch (err) {
      if (ultimaBusca.current === termo) {
        setResultadosBusca([]);
        setErroBusca('Não foi possível buscar no ARASAAC agora. Use o acervo offline ou tente de novo.');
      }
      console.error('[ARASAAC] Erro na busca:', err);
    } finally {
      if (ultimaBusca.current === termo) setBuscando(false);
    }
  }, []);

  const handleBuscaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = e.target.value;
    setBuscaTermo(valor);
    ultimaBusca.current = valor;
    // Espera a digitação parar antes de consultar a API
    clearTimeout(espera.current);
    espera.current = setTimeout(() => buscarPictogramasARASAAC(valor), 350);
  };

  const selecionarPictogramaOnline = (pictograma: ResultadoArasaac) => {
    // Cria uma chave única baseada no ID do ARASAAC
    const novaKey = `arasaac_${pictograma.id}`;

    // Adiciona ao acervo local dinamicamente (nome disponível nesta sessão; a imagem vale também depois)
    const info = pictogramaArasaac(novaKey, pictograma.palavra);
    if (info) (ACERVO_PICTOGRAMAS as Record<string, PictogramaInfo>)[novaKey] = info;

    setPictogramaKey(novaKey);
    setMostrarBuscaOnline(false);
    setBuscaTermo('');
    setResultadosBusca([]);
    setMensagemSucesso(`Pictograma "${pictograma.palavra}" importado do ARASAAC!`);
    setTimeout(() => setMensagemSucesso(''), 3000);
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: '1.4rem', color: 'var(--primary-text)', fontWeight: 700 }}>
          Configuração da Rotina do Aluno
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Adicione e personalize os cartões de rotina com os símbolos padronizados ARASAAC.
        </p>
      </div>

      {mensagemSucesso && (
        <div style={{ backgroundColor: 'var(--success-light)', color: 'var(--success-text)', padding: '12px 16px', borderRadius: 8, fontWeight: 600 }}>
          ✓ {mensagemSucesso}
        </div>
      )}

      {/* Formulário de Novo Item */}
      <form onSubmit={handleSubmit} style={{ background: 'var(--bg-surface)', padding: 24, borderRadius: 16, border: '1px solid var(--border-light)' }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: 16 }}>Novo Cartão de Atividade</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          <div>
            <label htmlFor="card-title" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
              Título da Atividade:
            </label>
            <input
              id="card-title"
              type="text"
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex: Pintura com Tinta Guache"
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-light)', fontFamily: 'inherit' }}
            />
          </div>

          <div>
            <label htmlFor="card-cat" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
              Categoria:
            </label>
            <select
              id="card-cat"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-light)', fontFamily: 'inherit' }}
            >
              <option value="Transição">Transição</option>
              <option value="Interação">Interação</option>
              <option value="Pedagógico">Pedagógico</option>
              <option value="Alimentação">Alimentação</option>
              <option value="Lazer">Lazer</option>
              <option value="Artes">Artes</option>
              <option value="Autocuidado">Autocuidado</option>
              <option value="Organização">Organização</option>
            </select>
          </div>

          {/* Seletor de Pictograma - Local + Online */}
          <div>
            <label htmlFor="card-pic" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
              Pictograma Padronizado (ARASAAC):
            </label>
            
            {/* Toggle entre local e online */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--border-light)',
                  background: mostrarBuscaOnline ? 'var(--primary-light)' : 'var(--bg-surface)',
                  color: mostrarBuscaOnline ? 'var(--primary-text)' : 'var(--text-main)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontFamily: 'inherit'
                }}
                onClick={() => { setMostrarBuscaOnline(false); setResultadosBusca([]); }}
              >
                📦 Offline (Curado)
              </button>
              <button
                type="button"
                disabled={!isOnline}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--border-light)',
                  background: mostrarBuscaOnline ? 'var(--primary)' : 'var(--bg-surface)',
                  color: mostrarBuscaOnline ? 'var(--on-fill)' : isOnline ? 'var(--text-main)' : 'var(--text-subtle)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: isOnline ? 'pointer' : 'not-allowed',
                  fontFamily: 'inherit',
                  opacity: isOnline ? 1 : 0.6
                }}
                onClick={() => setMostrarBuscaOnline(true)}
              >
                🌐 Buscar Online (ARASAAC)
              </button>
            </div>

            {!mostrarBuscaOnline ? (
              // Seletor local
              <select
                id="card-pic"
                value={pictogramaKey}
                onChange={(e) => setPictogramaKey(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-light)', fontFamily: 'inherit' }}
              >
                {Object.values(ACERVO_PICTOGRAMAS).map((pic) => (
                  <option key={pic.key} value={pic.key}>
                    {pic.nome} ({pic.categoria})
                  </option>
                ))}
              </select>
            ) : (
              // Busca online
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <input
                  type="text"
                  placeholder="Buscar pictograma (ex: escola, comida, brincar)..."
                  value={buscaTermo}
                  onChange={handleBuscaChange}
                  style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-light)', fontFamily: 'inherit' }}
                  autoFocus
                />
                
                {buscando && (
                  <div style={{ textAlign: 'center', padding: '12px', color: 'var(--text-muted)' }}>
                    <span className="spinner-sm" style={{ display: 'inline-block', marginRight: 8 }}></span>
                    Buscando no ARASAAC...
                  </div>
                )}
                
                {erroBusca && (
                  <div style={{ background: 'var(--crisis-light)', color: 'var(--crisis-text)', padding: '8px', borderRadius: 6, fontSize: '0.85rem' }}>
                    {erroBusca}
                  </div>
                )}

                {resultadosBusca.length > 0 && (
                  <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid var(--border-light)', borderRadius: 8 }}>
                    {resultadosBusca.map((pic) => (
                      <button
                        key={pic.id}
                        type="button"
                        onClick={() => selecionarPictogramaOnline(pic)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '10px 12px',
                          background: 'transparent',
                          border: 'none',
                          borderBottom: '1px solid var(--border-light)',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'inherit'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-app)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <img
                          src={urlImagemArasaac(pic.id)}
                          alt=""
                          style={{ width: 40, height: 40, borderRadius: 4 }}
                          loading="lazy"
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <strong style={{ fontSize: '0.85rem' }}>{pic.palavra}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {pic.categorias.slice(0, 3).join(', ')}
                          </div>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--primary-text)', fontWeight: 600 }}>
                          Selecionar
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {resultadosBusca.length === 0 && !buscando && buscaTermo.length >= 2 && !erroBusca && (
                  <div style={{ textAlign: 'center', padding: '16px', color: 'var(--text-muted)' }}>
                    Nenhum pictograma encontrado para "{buscaTermo}"
                  </div>
                )}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="card-dur" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
              Duração Estimada (minutos):
            </label>
            <input
              id="card-dur"
              type="number"
              min="5"
              max="120"
              value={duracaoMinutos}
              onChange={(e) => setDuracaoMinutos(Number(e.target.value))}
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-light)', fontFamily: 'inherit' }}
            />
          </div>
        </div>

        {/* Prévia do Pictograma Selecionado */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 16, backgroundColor: 'var(--bg-app)', padding: 12, borderRadius: 10 }}>
          <div
            style={{ width: 60, height: 60 }}
            dangerouslySetInnerHTML={{ __html: obterPictograma(pictogramaKey).svg }}
          />
          <div>
            <strong style={{ fontSize: '0.9rem' }}>Prévia do Símbolo Visual:</strong>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {ACERVO_PICTOGRAMAS[pictogramaKey]?.descricaoAcessivel || 'Pictograma importado da API ARASAAC'}
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="btn-timer primary"
          style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}
        >
          + Adicionar Cartão à Rotina
        </button>
      </form>
    </div>
  );
};