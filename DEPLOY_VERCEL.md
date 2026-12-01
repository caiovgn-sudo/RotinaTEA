# Publicação na Vercel e teste de ponta a ponta com conta real

Este roteiro serve a dois objetivos: **publicar** o RotinaTEA (Pilar 1, Engenharia) e **provar a sincronização
com a nuvem** com uma conta real (RF09). A publicação foi feita em 24/11/2026
(https://rotinatea.vercel.app, deploy automático pela `main`) e o teste com conta real em 30/11 e 01/12
(seção 4). O que segue continua valendo como roteiro para repetir a publicação ou o teste.

## 1. Migrações do banco (ordem)

Todas estão em `app/supabase/migrations/` (e em cópia em `supabase/migrations/`). Rode no **SQL Editor** do
Supabase, uma por vez, na ordem:

| # | Arquivo | O que faz | Situação |
|---|---|---|---|
| 1 | `20261013000001_schema_inicial.sql` | Tabelas, RLS inicial | Aplicada |
| 2 | `20261026000001_ajustes_auth_rls.sql` | Integra `usuarios` ao Supabase Auth | **Não estava aplicada** (constatado em 30/11); coberta pela migração 8. Não executar depois da 3 |
| 3 | `20261028000001_endurece_perfis.sql` | Perfil fixo no servidor | Aplicada |
| 4 | `20261028000002_restringe_crises.sql` | Gravação de crises só por professor e coordenação | Aplicada (4 políticas confirmadas) |
| 5 | `20261028000003_respostas_sus.sql` | Tabela das respostas do SUS | Aplicada (2 políticas confirmadas) |
| 6 | `20261029000001_resumo_sus.sql` | Função `resumo_sus()` (só agregados, só Coordenação) | Aplicada (função confirmada no servidor em 29/10/2026) |
| 7 | `20261029000002_dados_exemplo_remotos.sql` | Estudantes, rotina e cartões de exemplo no servidor | Aplicada (função confirmada no servidor em 29/10/2026) |
| 8 | `20261130000001_repara_auth.sql` | Repõe `senha_hash` opcional, a leitura de `usuarios` e o gatilho de cadastro | Mesmo conteúdo aplicado em 30/11/2026 |
| 9 | `20261201000001_endurece_rls_consentimento_rotinas.sql` | Consentimento só pelo responsável vinculado; rotinas só por educadores; crise recusada depois da revogação; RLS explícita em `usuarios` | Aplicada em 01/12/2026 e conferida: RLS nas 8 tabelas, 17 políticas, nenhuma das antigas, inserção de crise conferindo a revogação, 6 funções com SECURITY DEFINER e os 2 gatilhos de segurança (`supabase/scripts/VERIFICAR_RLS.sql`) |

Conferência da 6 e da 7, em consultas separadas:

```sql
select proname from pg_proc where proname in ('resumo_sus', 'vincular_conta_aos_exemplos');
select codigo_anonimizado from estudantes order by 1;
```

Esperado: 2 funções e os códigos `ALN-4412` e `ALN-8921`.

## 2. Trocar a chave pública do Supabase

A chave anônima do projeto já apareceu no histórico do repositório. Ela é pública por definição (quem protege os
dados é o RLS), mas o correto é substituí-la:

1. No painel do Supabase, abra **Project Settings → API** (ou **API Keys**).
2. Gere uma nova chave pública (anon ou publishable) e **desative a antiga**. O nome dos botões varia conforme a versão do painel.
3. Use a nova chave em `app/.env` (desenvolvimento) e na Vercel (passo 3).

Não troque o segredo JWT do projeto sem necessidade: isso derruba as sessões e invalida outras chaves.

**Feito em 01/12/2026.** O site passou a usar a chave **publishable** (`sb_publishable_…`) em `VITE_SUPABASE_ANON_KEY`, na Vercel e no `app/.env`, com novo deploy. Depois de a equipe conferir o login, as chaves legadas (anon e service_role, baseadas em JWT) foram desativadas no painel às 18:42 (hora de Manaus). Conferência sem exibir valores: a chave antiga do histórico do repositório passou a ser recusada (HTTP 401, "legacy API keys … were disabled"), e a nova responde 200 na autenticação e na leitura do banco. O código publicado não contém mais a chave antiga. A senha da conta de teste foi mantida, por decisão da equipe.

## 3. Projeto na Vercel

1. **Add New → Project** e importe o repositório do GitHub.
2. **Root Directory:** `app` (o repositório tem a raiz em `docs`, e o aplicativo fica na subpasta `app`).
3. O `vercel.json` já define o build (`npm run build`), a saída (`dist`), o redirecionamento das rotas para o `index.html`,
   o cache longo de `/assets`, o `sw.js` sem cache longo (para as atualizações do PWA chegarem) e os cabeçalhos de segurança.
4. **Environment Variables** (Production):

| Variável | Valor |
|---|---|
| `VITE_SUPABASE_URL` | endereço do projeto, `https://<projeto>.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | a nova chave pública do passo 2 |
| `VITE_MODO_DEMO` | `false` |
| `VITE_SUS_ATALHOS_TESTE` | `false` |
| `VITE_APP_ENV` | `production` |

5. No Supabase, em **Authentication → URL Configuration**, ponha o endereço da Vercel em **Site URL** e em **Redirect URLs**.
   Sem isso, o link do e-mail de confirmação não leva ao site publicado.

### O que muda com `VITE_MODO_DEMO=false`
- O botão de demonstração e o simulador de conexão somem; só entram contas reais.
- Quem não está logado vê apenas a prancha do aluno, com a explicação do motivo nas demais telas.
- Os dados de exemplo continuam existindo no aparelho (IndexedDB) e agora também no servidor (migração 7).

## 4. Roteiro de teste de ponta a ponta (conta real)

Faça no site publicado (ou em `npm run dev` com o `.env` real e `VITE_MODO_DEMO=false`).

1. **Criar a conta** de teste na aba de cadastro (use um e-mail seu, com `+teste`). Ela nasce como **Responsável**. Confirme o e-mail, se o Supabase pedir.
2. **Promover e vincular** (SQL Editor, trocando o e-mail):
   ```sql
   update public.usuarios set perfil = 'COORDENACAO' where email = 'voce+teste@gmail.com';
   select public.vincular_conta_aos_exemplos('voce+teste@gmail.com');   -- deve devolver 2
   ```
   Para testar como professor, use `'PROFESSOR'` no lugar de `'COORDENACAO'`.
3. **Sair e entrar de novo** (o perfil é lido no login).
4. **Crise (RF09):** como Professor, inicie e encerre uma crise. Na tela, o selo da crise deve passar de "Só neste aparelho" para "Enviada". No SQL Editor:
   ```sql
   select id, estudante_id, professor_id, duracao_segundos, sincronizado_offline
   from public.registros_crise order by recebido_em desc limit 3;
   ```
5. **Sem internet:** ligue o modo avião, registre outra crise e confira o selo e o painel de sincronização; ao voltar a rede, o item deve ser enviado sozinho.
6. **SUS:** na Coordenação, responda o formulário. A mensagem deve dizer que foi enviada ao servidor. A tela **Resultados da avaliação de usabilidade** mostra o bloco "No servidor". Conferência:
   ```sql
   select perfil_avaliador, pontuacao, recebido_em from public.respostas_sus order by recebido_em desc limit 3;
   ```
7. **Consentimento:** como Responsável, revogue e reative. A linha em `consentimentos_lgpd` deve ter `responsavel_id` igual ao id da sua conta.
8. **Limpeza dos dados de teste**, antes da coleta oficial do SUS:
   ```sql
   delete from public.respostas_sus where avaliador_id = (select id from public.usuarios where email = 'voce+teste@gmail.com');
   delete from public.registros_crise where professor_id = (select id from public.usuarios where email = 'voce+teste@gmail.com');
   ```

### Execução de 30/11/2026

| Passo | Resultado |
|---|---|
| Cadastro e confirmação do e-mail | Feito. O primeiro login falhou ("Conta sem perfil cadastrado") porque a migração 2 não estava aplicada |
| Correção no banco, promoção a Professor e vínculo aos exemplos | Feito; vínculo devolveu 2, e uma consulta no papel `authenticated` leu o perfil e os 2 estudantes |
| Login no site publicado | Feito |
| Crise como Professor (passo 4) | **Registro confirmado no servidor** por consulta SQL: 1 linha, 39 segundos, da conta de teste. O selo na tela não foi conferido |
| Passos 5 a 7 | Executados em 01/12 (tabela abaixo) |
| Passo 8 (limpeza) | Feito em 01/12 |

Na mesma data havia 2 outras contas sem perfil, ambas sem e-mail confirmado.

### Execução de 01/12/2026

| Passo | Como foi feito | Resultado |
|---|---|---|
| 5. Crise sem internet | Queda **simulada** na página (`navigator.onLine` falso e `fetch` bloqueado); não foi o modo avião de um aparelho | Selo "Salva só neste aparelho" e 2 itens na fila; ao restaurar, envio automático, selo "Enviada ao servidor" e linha confirmada no banco, com a observação |
| 6. SUS (Coordenação) | Resposta de teste, toda neutra | Linha no banco (50 pontos, `COORDENACAO`). O bloco "No servidor" só mostrou a resposta depois de recarregar a página |
| 7. Consentimento (Responsável) | Revogar e reativar o aluno fictício ALN-8921 | Revogação confirmada no banco (`ativo` falso, `revogado_em` preenchido, `responsavel_id` da conta); reativação confirmada |
| Retorno | Conta de volta a Professor | Confirmado |
| 8. Limpeza | SQL Editor, com autorização da equipe | Apagados 2 crises, 1 resposta de SUS, 1 consentimento e 4 vínculos extras. Conferido: nenhuma crise, resposta ou consentimento no banco; restam os 2 vínculos de docente e os 2 estudantes de exemplo |

As trocas de perfil foram feitas no SQL Editor e lidas ao recarregar a página, sem novo login.

**Não testado:** aparelho físico sem rede, abertura do aplicativo já sem conexão, sessão encerrada pelo servidor e bloqueio de nova crise com consentimento revogado.

**Defeitos encontrados** (corrigidos no código em 01/12; ver a nota após a lista):

1. **Duração alterada ao salvar a observação.** "Salvar Nota" encerra a crise de novo e grava o horário desse clique como fim. No teste, a duração passou de 13 s para 19 s (`RegistroCrise.tsx`, `encerrarCriseLocal`).
2. **Exemplos marcados como enviados.** As 2 crises de exemplo criadas no aparelho aparecem como "Enviada ao servidor" em conta real, mas não estão no banco, e entram nas métricas do PEI.
3. **PEI só com dados do aparelho.** O aplicativo não lê as crises do servidor: a crise registrada em outro navegador não apareceu, embora o painel cite dados "neste aparelho e no servidor". O painel também exibe o texto sobrando "anteriormente exibido como".

**Correção (01/12/2026):** o fim da crise é gravado uma única vez; fora do modo demonstração os exemplos fictícios ficam fora do histórico e do PEI; Professor e Coordenação passam a receber as crises do servidor ao abrir a visão ou reconectar; o texto sobrando foi retirado. Cinco testes automatizados novos.

**Conferência no site publicado (01/12/2026, após a publicação da correção), com a conta de teste como Professor:**

| Correção | Como foi conferida | Resultado |
|---|---|---|
| 1. Duração | Só na tela em modo demonstração local e por teste automatizado | **Não repetida no site** |
| 2. Exemplos | Histórico do navegador que já tinha os 2 exemplos guardados | Exemplos fora do histórico e da contagem |
| 3. Leitura do servidor | Uma crise de teste (42 s) inserida pelo SQL Editor | Apareceu no histórico ao recarregar a página. **A exclusão relatada no mesmo dia não ocorreu:** a conferência leu o resultado antigo da tela. A linha foi removida em 01/12/2026 com `supabase/scripts/LIMPAR_CRISE_TESTE.sql`, e uma nova consulta confirmou 0 crises no banco |
| 3. Texto sobrando | Busca no arquivo publicado | Ausente |

A visão de Coordenação não foi repetida com conta real, e a leitura não foi testada a partir de um segundo aparelho.

Limites que permanecem: exclusões feitas no servidor não são refletidas no aparelho (no teste, uma crise já apagada do banco continuou na tela como "Enviada ao servidor"), e as crises recebidas ficam guardadas no navegador mesmo depois de sair da conta.

### Teste em modo avião em aparelho físico (01/12/2026)

Celular Android, navegador Opera, site oficial, conta de teste como Professor. A equipe ligou o modo avião, recarregou a página (abriu sem rede), registrou uma crise e religou a rede.

| Verificação | Resultado |
|---|---|
| Abrir o aplicativo sem rede | **Funcionou**: a página recarregou sem conexão e manteve a conta |
| Registro da crise sem rede | Gravado no aparelho, segundo a equipe |
| Chegada ao servidor | **Falhou.** Consulta no banco às 16:58 e de novo depois: 0 crises. Nos registros de acesso do Supabase, o celular entrou às 16:59 (hora de Manaus) e o aplicativo checou o servidor, mas nenhum envio de crise foi feito |

**Causas encontradas no código** (o estado do aparelho não foi inspecionado, então não se sabe qual delas ocorreu; qualquer uma impede a chegada da crise):

1. O service worker guardava em cache, por 24 h, as leituras do Supabase. Sem rede, a checagem de conexão recebia a resposta guardada e "passava"; o envio falhava e gastava as 3 tentativas, e o item ficava como "Falhou o envio", fora dos envios automáticos.
2. Com o token de acesso vencido (dura 1 h) e sem rede, o Supabase responde "sem sessão"; uma crise encerrada enquanto o aplicativo se julgava online não entrava na fila.
3. Ao abrir o aplicativo já com rede e itens pendentes, nada era enviado até a conexão mudar.

**Correção (01/12/2026):** o Supabase deixou de passar pelo cache do service worker, e o cache antigo é apagado ao abrir o aplicativo. Uma falha de rede interrompe a rodada sem gastar tentativa. Com login guardado no aparelho, o registro sempre entra na fila. Ao abrir o aplicativo ou entrar na conta com rede, os pendentes são enviados. Cinco testes automatizados novos.

**Repetição após a publicação da correção (01/12/2026, mesmo celular e navegador):** com o modo avião ligado, a página abriu sem rede e a crise foi registrada (observação curta, sem dado pessoal). Ao religar a rede, ela chegou ao banco: início 17:09:33, fim 17:09:43 (11 s), recebida às 17:10:21 (hora de Manaus), com `sincronizado_offline` verdadeiro, aluno ALN-8921 e a conta de teste como professor. **Teste aprovado.** Antes dela chegou outra crise da mesma conta, iniciada às 17:00:20 (5 s, recebida 14 s depois do fim). As duas são de teste.

## 5. O que este roteiro não cobre
- A **configuração do CSP** (política de conteúdo) não foi incluída: o aplicativo usa fontes do Google e pictogramas da API do ARASAAC, e uma política errada quebraria a tela sem que eu pudesse testá-la na Vercel. Fica como melhoria futura, de preferência primeiro em modo "somente relatório".
- A **sessão encerrada pelo servidor** está coberta apenas por testes com um dublê do Supabase. O envio depois de ficar sem internet foi exercitado só com queda simulada no navegador (01/12), não em um aparelho sem rede.
- O **consentimento** continua sendo gravado do aparelho para o servidor; a leitura do consentimento do servidor ao entrar em outro aparelho não existe ainda.
