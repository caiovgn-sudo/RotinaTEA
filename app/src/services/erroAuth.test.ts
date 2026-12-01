import { describe, it, expect } from 'vitest';
import { ehErroDeRede, mensagemErroLogin, mensagemErroCadastro, MSG_SEM_CONEXAO } from '../utils/erroAuth';

// Pilar 1: sem rede, o login não pode dizer "senha inválida" nem mostrar texto técnico em inglês.
describe('Mensagens de erro de login e cadastro', () => {
  const semRede = { name: 'AuthRetryableFetchError', message: 'Failed to fetch', status: 0 };

  it('reconhece a falha de rede devolvida pela biblioteca de autenticação', () => {
    expect(ehErroDeRede(semRede)).toBe(true);
    expect(ehErroDeRede({ name: 'TypeError', message: 'NetworkError when attempting to fetch resource.' })).toBe(true);
    expect(ehErroDeRede({ name: 'TypeError', message: 'Load failed' })).toBe(true);
    expect(ehErroDeRede({ name: 'AuthApiError', message: 'Invalid login credentials', status: 400 })).toBe(false);
    expect(ehErroDeRede(null)).toBe(false);
  });

  it('login sem rede mostra falta de conexão, não senha inválida', () => {
    expect(mensagemErroLogin(semRede)).toBe(MSG_SEM_CONEXAO);
    expect(mensagemErroLogin({ name: 'AuthApiError', message: 'Invalid login credentials', status: 400 })).toBe(
      'E-mail ou senha inválidos.'
    );
    expect(mensagemErroLogin({ name: 'AuthApiError', message: 'Email not confirmed', status: 400 })).toMatch(/Confirme seu e-mail/);
  });

  it('cadastro nunca mostra a mensagem técnica em inglês', () => {
    expect(mensagemErroCadastro(semRede)).toBe(MSG_SEM_CONEXAO);
    expect(mensagemErroCadastro({ message: 'User already registered', status: 422 })).toMatch(/já está cadastrado/);
    expect(mensagemErroCadastro({ message: 'Password should be at least 6 characters.', status: 422 })).toMatch(/senha/i);
    const generica = mensagemErroCadastro({ message: 'Database error saving new user', status: 500 });
    expect(generica).toBe('Não foi possível concluir o cadastro. Tente novamente.');
  });
});
