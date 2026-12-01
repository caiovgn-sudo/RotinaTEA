/**
 * Tradução dos erros de login e cadastro para mensagens em português (sem dependência de React
 * nem do Supabase). Pilar 1: o usuário precisa saber se o problema é a rede ou a senha.
 *
 * A biblioteca de autenticação do Supabase não lança exceção quando falta rede: devolve um erro
 * (AuthRetryableFetchError, status 0) cuja mensagem é a do navegador, como "Failed to fetch".
 * Sem esta distinção, uma queda de conexão aparecia como "E-mail ou senha inválidos".
 */

export const MSG_SEM_CONEXAO = 'Sem conexão com o servidor. Verifique sua internet e tente novamente.';

interface ErroAuthLike {
  name?: string;
  message?: string;
  status?: number;
}

const PADRAO_REDE = /failed to fetch|networkerror|network request failed|load failed|fetch failed/i;

/** O erro veio de falha de rede (e não de credencial ou regra do servidor)? */
export function ehErroDeRede(erro: ErroAuthLike | null | undefined): boolean {
  if (!erro) return false;
  if (erro.name === 'AuthRetryableFetchError' && (erro.status === 0 || erro.status === undefined)) return true;
  return PADRAO_REDE.test(erro.message ?? '');
}

/** Mensagem para uma falha de login. */
export function mensagemErroLogin(erro: ErroAuthLike): string {
  if (ehErroDeRede(erro)) return MSG_SEM_CONEXAO;
  if (/not confirmed/i.test(erro.message ?? '')) {
    return 'Confirme seu e-mail antes de entrar (verifique sua caixa de entrada).';
  }
  return 'E-mail ou senha inválidos.';
}

/** Mensagem para uma falha de cadastro. */
export function mensagemErroCadastro(erro: ErroAuthLike): string {
  if (ehErroDeRede(erro)) return MSG_SEM_CONEXAO;
  const msg = erro.message ?? '';
  if (/already registered|already exists/i.test(msg)) return 'Este e-mail já está cadastrado. Use a aba Entrar.';
  if (/password/i.test(msg)) return 'A senha é fraca ou curta demais. Use uma senha mais longa.';
  if (/email/i.test(msg)) return 'Informe um e-mail válido.';
  if (/rate limit|too many/i.test(msg)) return 'Muitas tentativas seguidas. Aguarde alguns minutos e tente novamente.';
  return 'Não foi possível concluir o cadastro. Tente novamente.';
}
