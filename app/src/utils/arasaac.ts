/**
 * Busca e imagens do ARASAAC (RF11).
 * Pilar 1 (Engenharia): o endereço e o formato da resposta ficam num só lugar, sem dependência de React.
 */
import { ACERVO_PICTOGRAMAS, PictogramaInfo } from '../assets/pictograms';

const API = 'https://api.arasaac.org/api/pictograms';
export const MAX_RESULTADOS_ARASAAC = 10;

export interface ResultadoArasaac {
  id: number;
  palavra: string;
  categorias: string[];
}

interface RespostaApi {
  _id: number;
  keywords?: { keyword?: string }[];
  categories?: string[];
}

export const urlImagemArasaac = (id: number | string): string => `${API}/${id}?download=false`;

/** Busca em português; a API responde 404 quando não há resultado. */
export async function buscarArasaac(termo: string, buscar: typeof fetch = fetch): Promise<ResultadoArasaac[]> {
  const resposta = await buscar(`${API}/pt/search/${encodeURIComponent(termo.trim())}`);
  if (resposta.status === 404) return [];
  if (!resposta.ok) throw new Error(`Erro na API ARASAAC: ${resposta.status}`);
  const dados = (await resposta.json()) as RespostaApi[];
  return dados.slice(0, MAX_RESULTADOS_ARASAAC).map((p) => ({
    id: p._id,
    palavra: p.keywords?.[0]?.keyword || 'Pictograma ARASAAC',
    categorias: p.categories ?? []
  }));
}

const escapar = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Monta o pictograma de um item importado; o identificador precisa ser só dígitos. */
export function pictogramaArasaac(chave: string, palavra?: string): PictogramaInfo | null {
  const m = /^arasaac_(\d+)$/.exec(chave);
  if (!m) return null;
  const nome = palavra || 'Pictograma ARASAAC';
  return {
    key: chave,
    nome,
    categoria: 'ARASAAC',
    descricaoAcessivel: `Pictograma ARASAAC: ${nome}`,
    svg: `<img src="${urlImagemArasaac(m[1])}" alt="${escapar(nome)}" style="width:100%;height:100%;object-fit:contain" />`
  };
}

/** Pictograma de um cartão: acervo local, importado do ARASAAC (também após recarregar) ou o padrão. */
export function obterPictograma(chave: string): PictogramaInfo {
  return ACERVO_PICTOGRAMAS[chave] || pictogramaArasaac(chave) || ACERVO_PICTOGRAMAS.acolhimento;
}
