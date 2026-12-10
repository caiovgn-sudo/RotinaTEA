# Preparação para a arguição — RotinaTEA

> **Situação em 10/12/2026:** a orientadora informou que a pré-banca de 22/10 vale como banca final e que o RotinaTEA não está na lista da prova oral. A equipe entrega apenas o artigo final em PDF (`Artigo_RotinaTEA_v18`) e assina a ata da N1 e da N2 em 14/12. Não haverá arguição para o RotinaTEA; as respostas ficam como apoio, caso a orientadora pergunte algo sobre o projeto.

25 perguntas prováveis da banca, com respostas curtas e honestas e a prova de cada uma. Regra: não afirmar nada que o código, os testes ou os documentos não mostrem. Números de 01/12/2026, depois da auditoria. Complementa as 10 perguntas de [ROTEIRO_BANCA_FINAL.md](ROTEIRO_BANCA_FINAL.md).

## Técnicas (Pilar 1)

**1. Por que Supabase em vez de Node.js e Express, como no pré-projeto?**
Para reduzir código de servidor e superfície de ataque em um projeto de dois autores. O Supabase entrega PostgreSQL, autenticação e uma API gerada; a separação por perfil fica no próprio banco, com Row Level Security, e vale mesmo se alguém contornar a interface. Custo: dependência de um fornecedor e regras escritas em SQL. *Prova:* ADR 05 em `ARQUITETURA_ENGENHARIA.md`; `app/supabase/migrations/`.

**2. O que acontece sem internet?**
O registro é gravado primeiro no IndexedDB do aparelho (RN03) e entra numa fila. Quando a conexão volta, a fila é enviada em ordem, com o mesmo identificador (sem duplicar), e só sai da fila depois da confirmação do servidor; após 3 falhas, o item fica com erro e o professor pode tentar de novo. O aplicativo abre offline porque o Service Worker guarda os arquivos. *Prova:* `db.ts`, `filaSync.ts`, `integracao.test.ts`; conferência em `npm run preview` em 01/12. *Limite:* sem teste em aparelho real em modo avião.

**3. Como a duração da crise é calculada?**
No aplicativo, pela diferença entre os horários de início e de fim, com mínimo de 1 segundo; o fim é gravado uma única vez. *Prova:* `calcularDuracaoSegundos` em `utils/regras.ts`; testes RN01 em `db.test.ts`. Não há gatilho no banco para isso (a v15 do artigo dizia o contrário; corrigido na v16).

**4. Por que PWA e não um aplicativo nativo?**
Instala sem loja, funciona offline e usa uma só base de código para tablet, celular e computador. *Prova:* `vite.config.ts` (manifesto e Workbox).

**5. Dois aparelhos registrando a mesma crise: há conflito?**
Cada registro tem um UUID gerado no aparelho; o envio é por upsert desse id. Desde 01/12 o aplicativo também lê as crises do servidor. Não há tratamento de edição concorrente do mesmo registro, e exclusões no servidor não são refletidas no aparelho. *Prova:* `baixarCrisesDoServidor` em `db.ts`; limitação em `DEPLOY_VERCEL.md`.

## Qualidade e testes (Pilar 2)

**6. Como sabem que funciona?**
146 testes automatizados (Vitest) que importam o código real, verificação estrita de tipos, ESLint, build e auditoria de dependências a cada push (CI). Teste manual com conta real no site publicado em 30/11 e 01/12. *Prova:* `npm test`; `.github/workflows/ci.yml`; `PLANO_TESTES_QUALIDADE.md`, seção 3.1.

**7. O que não tem teste?**
Interações de tela (arrastar e soltar, login), relatório impresso, busca do ARASAAC, configuração da rotina e testes de ponta a ponta. A RLS é conferida pelo texto das migrações, não executando contra o banco. Cobertura de linhas não é medida. *Prova:* `PLANO_TESTES_QUALIDADE.md`, seção 3.1.

**8. Como garantiram acessibilidade?**
Contraste medido em 10.813 textos em 78 estados e protegido por teste; auditoria axe-core em componentes; Lighthouse 100 em acessibilidade na tela inicial publicada; alvos de 48 px; temporizador sem som. *Limite:* sem teste com leitor de tela e sem percurso completo só por teclado. *Prova:* `contraste.test.ts`, `acessibilidade.test.tsx`.

**9. Quais defeitos acharam e como trataram?**
No teste com conta real: duração alterada ao salvar a observação, exemplos marcados como enviados e falta de leitura do servidor (corrigidos em 01/12). Na auditoria de 01/12: a rotina do primeiro aluno aparecia para os outros e a observação podia levar telefone ao servidor (corrigidos com teste), e políticas RLS amplas demais (nova migração). *Prova:* `DEPLOY_VERCEL.md`, `RELATORIO_AUDITORIA_2026-12-01.md`.

## LGPD, ética e segurança (Pilar 3)

**10. Como garantem a privacidade de menores?**
O aluno só aparece por código (ALN-XXXX); nome, CPF e foto não são armazenados (RN02). A observação livre passa por um filtro que remove e-mail, CPF e telefone antes de gravar. O responsável pode revogar o consentimento, o que bloqueia novos registros. O acesso no banco é por perfil e por vínculo com o aluno (RLS). Todos os dados do sistema são fictícios. *Limite:* o filtro não reconhece nomes próprios; por isso há o aviso no campo. *Prova:* `utils/regras.ts`, `utils/atividades.ts`, migrações.

**11. A chave do Supabase está no código publicado. Isso é falha?**
A chave pública (anon) é feita para ficar no navegador; quem protege os dados é a RLS. A chave apareceu no histórico do repositório e, por boa prática, foi trocada em 01/12/2026: o site usa a chave publishable nova e a antiga foi desativada (responde 401). A chave secreta (service role) nunca foi usada no projeto nem encontrada no repositório. *Prova:* `DEPLOY_VERCEL.md`, seção 2.

**12. Quem pode ver e alterar o quê?**
Leitura só por contas vinculadas ao aluno. Crise: só Professor e Coordenação vinculados, em nome próprio; não se exclui crise em andamento. Consentimento: só o responsável legal vinculado altera. Rotina: só educadores vinculados. Perfil: definido no servidor; o usuário não pode mudar o próprio. *Prova:* migração `20261201000001` e `VERIFICAR_RLS.sql`. A migração foi aplicada e conferida em 01/12/2026.

**13. Houve aprovação de comitê de ética?**
Não. O questionário e o SUS foram anônimos, sem nome nem e-mail (o formulário do SUS trazia o termo de consentimento no início), e o sistema só usa dados fictícios. A Resolução CNS nº 510/2016 dispensa do sistema CEP/Conep a pesquisa de opinião com participantes não identificados (art. 1º, parágrafo único, I), mas diz que TCCs devem apresentar o protocolo (§ 1º); como ele não foi submetido, o artigo declara a falta de apreciação ética como limitação. *Prova:* artigo final (v18), seção 3.4 e capítulo 5; `PROTOCOLO_AVALIACAO_SUS.md`.

**14. A revogação do consentimento vale no servidor?**
No aparelho, sim, desde outubro. No servidor, a migração de 01/12 passa a recusar crise iniciada depois da revogação. *Prova:* `crise_apos_revogacao` na migração; `rls.test.ts`. Aplicada e conferida em 01/12/2026.

**15. O sistema toma alguma decisão clínica?**
Não. Ele registra horários e observações e mostra contagens (por dia, faixa de horário e dia da semana). Com menos de 5 crises, avisa que são poucos dados; em empate, diz que há empate. Não diagnostica, não prevê crises e não recomenda conduta. *Prova:* `utils/pei.ts`; `pei.test.ts`.

## Validação (Pilar 2)

**16. Por que o SUS tem só 5 participantes e foi remoto?**
Pelo prazo e pelo acesso a educadores com experiência em TEA. A aplicação foi remota, um participante por vez, sem observação das tarefas. Média 96,0 (90 a 100), acima da meta de 68, mas não generalizável: amostra de conveniência, possível viés de cortesia, uma rodada anterior descartada e comentários repetidos. *Prova:* `RESULTADOS_SUS.md`; artigo, seção 4.8.

**17. Testaram com pessoas com TEA? Por que não com alunos?**
Três adultos no espectro responderam ao questionário de validação, mas não houve teste com crianças. Testar com menores exigiria autorização dos responsáveis, da escola e, idealmente, de comitê de ética, além de acompanhamento profissional; não cabia no prazo nem seria ético sem esses cuidados. O efeito sobre as crises é hipótese, não resultado. *Prova:* `VALIDACAO_PRODUTO.md`; artigo, seção 4.7.

**18. O questionário de 24 respostas prova que o sistema é bom?**
Não. É amostra de conveniência e autodeclarada, só 6 educadores; indica aceitação preliminar (79,2% notas 4 ou 5 na facilidade; 87,5% recomendariam). *Prova:* `VALIDACAO_PRODUTO.md`.

**19. O botão responde em menos de 1 segundo?**
Medição preliminar de cerca de 10 ms em computador, no modo demonstração. Não foi medido em tablet. *Prova:* `REQUISITOS_E_REGRAS_DE_NEGOCIO.md`, seção 5.1.

## Limitações e escopo

**20. Qual a maior limitação?**
Não houve uso real em escola: dados fictícios, nenhuma observação com alunos e professores em sala. Tecnicamente, falta testar a sincronização em aparelho sem rede e entre dois aparelhos.

**21. O que ficou fora do escopo?**
Cadastro de alunos e vínculos pela interface (é feito por administrador no banco), cruzamento automático entre tarefas e gatilhos, leitura em voz alta, fotos do aluno, atalhos de gatilho no registro de crise e as demais sugestões do SUS (backlog US-SUS1 a 5). Com o produto congelado, nada disso foi feito.

**22. Os dados ficam no tablet depois de sair da conta?**
Sim: as crises baixadas e os registros locais permanecem no navegador. Em aparelho compartilhado é um risco; está registrado como limitação (LIM-02 no `BACKLOG.md`).

## Método

**23. Por que Design Science Research?**
Porque o trabalho constrói um artefato para um problema real e o avalia por critérios definidos antes (verificação técnica e SUS). *Prova:* artigo, seção 3.1.

**24. Onde estão os três pilares e o PDCA?**
Pilar 1: arquitetura, migrações e CI; Pilar 2: plano de testes, matriz de rastreabilidade e 146 testes; Pilar 3: LGPD, RLS e governança. PDCA: plano (requisitos), execução (código), verificação (testes, teste com conta real, auditoria) e ação (correções de 01/12). *Prova:* `README.md`, `PLANO_TESTES_QUALIDADE.md`, `GOVERNANCA_SERVICOS_METAS.md`.

**25. Usaram inteligência artificial? Quem é o autor?**
Sim, como apoio: Claude e Claude Code (documentação, testes, revisão técnica e auditoria), Gemini e Antigravity (heurísticas e front-end). As decisões de projeto, as regras e a revisão final são dos autores, e o código passa pelos testes. Está na declaração do artigo. *Prova:* artigo, Declaração de uso de IA.
