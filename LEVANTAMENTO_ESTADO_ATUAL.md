# Levantamento do estado atual — RotinaTEA

Gerado em 01/12/2026, sobre o commit `1b6f3cf` da branch `main`. Levantamento somente de leitura. Fontes: arquivos do repositório, Git e GitHub, execução local das verificações, site publicado, consultas `SELECT` no banco e listagem do Google Drive. Onde não houve verificação, está escrito.

## 0. Achados que pedem atenção antes de tudo

1. **A crise de teste NÃO foi apagada do banco.** Em 01/12 foi informado (na sessão de trabalho, no PR 20 e em `DEPLOY_VERCEL.md`) que o registro de teste de 42 s, inserido pelo SQL Editor, havia sido excluído. A consulta feita neste levantamento mostra que ele **continua** em `registros_crise` (id iniciado em `c0000000`, observação de teste, recebido em 01/12 14:08 UTC). A conferência anterior leu o resultado que ainda estava na tela, o da inserção. É o único registro de crise no banco. Nada foi apagado agora.
2. **O artigo v15 descreve um banco diferente do real** (parágrafo da seção de tecnologias): fala em oito tabelas incluindo "fila de sincronização" e em um gatilho do PostgreSQL que calcula a duração da crise. Nas migrações e no banco **não há** tabela de fila nem gatilho de duração (a duração é calculada no navegador; a fila fica no IndexedDB). O banco tem 8 tabelas, mas a oitava é `respostas_sus`.
3. **Políticas RLS amplas demais** em consentimento e rotinas (análise do texto das políticas ativas; não houve teste de exploração). Detalhes na seção 6.

## 1. Identificação

- **Raiz do repositório:** `C:\Users\raiderZ\Documents\Projetos\RotinaTEA\docs` (a pasta `docs` é a raiz do Git; o aplicativo está em `docs\app`).
- **Branch atual:** `main`, sincronizada com `origin/main`.
- **`git status --short` antes de criar este arquivo:** apenas `?? .claude/` (configuração local, fora do Git).
- **Remoto:** `origin` → `https://github.com/caiovgn-sudo/RotinaTEA.git` (repositório **público**, branch padrão `main`).
- **Total de commits:** 83; o primeiro é de 13/10/2026.
- **Stash:** nenhum. **Worktrees:** só a principal. Há ramos antigos locais e remotos já mesclados.

### `git log --oneline -40`

| Commit | Data e hora | Mensagem |
|---|---|---|
| `1b6f3cf` | 01/12 10:21 | Merge pull request #21 from caiovgn-sudo/docs/entregas-v15 |
| `3d36ef0` | 01/12 10:18 | docs: aponta a documentação para a v15 das entregas finais |
| `b5f8764` | 01/12 10:13 | Merge pull request #20 from caiovgn-sudo/docs/conferencia-correcoes |
| `a881416` | 01/12 10:10 | docs: atualiza a data do cronograma |
| `94c67bf` | 01/12 10:10 | docs: registra a conferência das correções no site publicado |
| `451702f` | 01/12 10:06 | Merge pull request #19 from caiovgn-sudo/fix/defeitos-conta-real |
| `9e98df2` | 01/12 02:28 | docs: corrige pontuação no roteiro da banca |
| `f3489a4` | 01/12 02:27 | fix: corrige duração da crise, exemplos em conta real e leitura do PEI |
| `edbbee4` | 01/12 02:25 | Merge pull request #18 from caiovgn-sudo/docs/teste-conta-real |
| `7d64e87` | 01/12 02:24 | docs: registra a limpeza dos dados do teste com conta real |
| `dc46577` | 01/12 02:06 | docs: registra o teste com conta real e os defeitos encontrados |
| `6642500` | 01/12 02:00 | Merge pull request #17 from caiovgn-sudo/fix/auth-conta-real |
| `62dcbe0` | 30/11 23:18 | fix(banco): repara a integração com o Auth e registra o teste com conta real |
| `671e411` | 30/11 19:24 | Merge pull request #16 from caiovgn-sudo/docs/sus-rodada-valida |
| `fa3d699` | 30/11 19:15 | docs(SUS): resultados da rodada válida com 5 participantes (média 96,0) |
| `e221bed` | 30/11 19:01 | Merge pull request #15 from caiovgn-sudo/docs/video-youtube |
| `d3ae40c` | 30/11 18:52 | docs: link do vídeo do pitch no YouTube |
| `621ad30` | 30/11 17:06 | Merge pull request #14 from caiovgn-sudo/docs/validacao-24 |
| `a3df2c3` | 30/11 17:00 | docs: questionário com 24 respostas e SUS em nova coleta |
| `b3480b7` | 30/11 16:34 | Merge pull request #13 from caiovgn-sudo/docs/resultados-sus |
| `a987e46` | 30/11 16:17 | docs(SUS): resultados da avaliação com 5 participantes (média 97,0) |
| `0571028` | 30/11 15:47 | Merge pull request #12 from caiovgn-sudo/docs/sus-remoto |
| `08f08cd` | 30/11 13:54 | docs(SUS): site de teste e Google Forms para a aplicação remota |
| `1b6a054` | 30/11 13:31 | Merge pull request #11 from caiovgn-sudo/docs/video-pitch |
| `6e2026e` | 30/11 13:23 | docs: vídeo curto do pitch como plano B (roteiro, índice do Drive, links e guia) |
| `4d2bb3c` | 30/11 11:47 | Merge pull request #10 from caiovgn-sudo/fix/busca-arasaac |
| `e919723` | 30/11 11:40 | fix(RF11): busca de pictogramas no ARASAAC voltava erro 400 |
| `51b810e` | 24/11 10:55 | Merge pull request #9 from caiovgn-sudo/docs/lacunas-modelos |
| `8f28a47` | 24/11 10:49 | docs: organização do Drive e histórico do projeto |
| `dc867fd` | 24/11 10:46 | docs(modelos): diagrama de atividades, prioridades, rastreabilidade e apresentação dos resultados |
| `2f30266` | 24/11 03:14 | Merge pull request #8 from caiovgn-sudo/docs/lighthouse |
| `cb57e48` | 24/11 03:12 | Merge pull request #7 from caiovgn-sudo/fix/contraste-lighthouse |
| `3752bae` | 24/11 03:10 | docs: resultados do Lighthouse em produção (acessibilidade 100 após correção) |
| `80e6e5a` | 24/11 03:07 | fix(acessibilidade): contraste do cartão concluído, nomes acessíveis e robots.txt |
| `7a320a8` | 24/11 03:00 | Merge pull request #6 from caiovgn-sudo/docs/vercel-git |
| `3cec3eb` | 24/11 02:56 | Merge pull request #5 from caiovgn-sudo/docs/publicacao-vercel |
| `1678cfd` | 24/11 02:55 | docs: cronograma em PDF atualizado |
| `c587211` | 24/11 02:55 | docs: Site URL e Redirect URLs do Supabase Auth configurados |
| `0b8610d` | 24/11 02:53 | docs: deploy automático da Vercel conectado ao GitHub (Root Directory app) |
| `35a30ba` | 24/11 02:49 | docs(publicação): sistema publicado na Vercel em 24/11/2026 |

### Pull requests

**Abertos:** nenhum. **Mesclados:** 21.

| Nº | Estado | Mesclado em (UTC) | Título |
|---|---|---|---|
| 21 | Mesclado | 2026-12-01 14:21 | docs: aponta a documentação para a v15 das entregas finais |
| 20 | Mesclado | 2026-12-01 14:13 | docs: registra a conferência das correções no site publicado |
| 19 | Mesclado | 2026-12-01 14:06 | fix: corrige duração da crise, exemplos em conta real e leitura do PEI |
| 18 | Mesclado | 2026-12-01 06:25 | docs: registra o teste com conta real e os defeitos encontrados |
| 17 | Mesclado | 2026-12-01 06:00 | fix(banco): repara a integração com o Auth e registra o teste com conta real |
| 16 | Mesclado | 2026-11-30 23:24 | docs(SUS): resultados da rodada válida (média 96,0) |
| 15 | Mesclado | 2026-11-30 23:01 | docs: link do vídeo do pitch no YouTube |
| 14 | Mesclado | 2026-11-30 21:06 | docs: questionário com 24 respostas e SUS em nova coleta |
| 13 | Mesclado | 2026-11-30 20:34 | docs(SUS): resultados da avaliação com 5 participantes |
| 12 | Mesclado | 2026-11-30 19:47 | docs(SUS): site de teste e Google Forms para aplicação remota |
| 11 | Mesclado | 2026-11-30 17:31 | docs: vídeo curto do pitch como plano B |
| 10 | Mesclado | 2026-11-30 15:47 | fix(RF11): busca de pictogramas no ARASAAC voltava erro 400 |
| 9 | Mesclado | 2026-11-24 14:55 | docs: lacunas apontadas pelos artigos-modelo (atividades, prioridades, rastreabilidade, resultados) |
| 8 | Mesclado | 2026-11-24 07:14 | docs: resultados do Lighthouse em produção |
| 7 | Mesclado | 2026-11-24 07:12 | fix: contraste do cartão concluído, nomes acessíveis e robots.txt (Lighthouse) |
| 6 | Mesclado | 2026-11-24 07:00 | docs: deploy automático da Vercel conectado ao GitHub |
| 5 | Mesclado | 2026-11-24 06:56 | docs: sistema publicado na Vercel (rotinatea.vercel.app) |
| 4 | Mesclado | 2026-11-24 06:43 | chore: configura ESLint e o executa no CI |
| 3 | Mesclado | 2026-11-24 06:18 | test: auditoria de acessibilidade com axe-core (121 testes) |
| 2 | Mesclado | 2026-11-24 06:06 | docs: revisão geral, protocolo do SUS, roteiro da banca final e CI |
| 1 | Mesclado | 2026-11-24 05:43 | docs(validação): resultados reais do questionário (22 respostas) |

## 2. Estrutura

Árvore completa, sem `node_modules`, `dist` e `.git`. Colunas: tamanho e data de modificação. `[fora do Git]` = não rastreado.

```
.claude/
  launch.json  244 B  2026-10-28  [fora do Git]
.git/  (omitida)
.github/
  workflows/
    ci.yml  1037 B  2026-11-24
app/
  .vercel/
    project.json  114 B  2026-11-24  [fora do Git]
    README.txt  520 B  2026-11-24  [fora do Git]
  dev-dist/
    registerSW.js  119 B  2026-12-01  [fora do Git]
    sw.js  3421 B  2026-12-01  [fora do Git]
    workbox-d488705a.js  176358 B  2026-12-01  [fora do Git]
  dist/  (omitida)
  node_modules/  (omitida)
  public/
    icons/
      icon-128.png  487 B  2026-10-14
      icon-144.png  568 B  2026-10-14
      icon-152.png  583 B  2026-10-14
      icon-192.png  731 B  2026-10-14
      icon-384.png  1444 B  2026-10-14
      icon-512.png  2037 B  2026-10-14
      icon-72.png  322 B  2026-10-14
      icon-96.png  411 B  2026-10-14
      icon.svg  565 B  2026-10-14
    manifest.webmanifest  2065 B  2026-10-14
    robots.txt  25 B  2026-11-24
  src/
    assets/
      pictograms.ts  7902 B  2026-09-22
    components/
      acessibilidade.test.tsx  5356 B  2026-11-24
      CartaoRotina.tsx  6318 B  2026-11-30
      ConfiguracaoRotina.tsx  14707 B  2026-11-30
      ConsentimentoLGPD.tsx  7311 B  2026-10-28
      DashboardPEI.tsx  8566 B  2026-12-01
      DialogoConfirmacao.tsx  2660 B  2026-10-28
      FormularioSUS.tsx  10756 B  2026-10-28
      GraficoBarras.tsx  3416 B  2026-10-28
      Header.tsx  9780 B  2026-11-24
      Login.tsx  12649 B  2026-10-28
      PadroesCrises.tsx  2000 B  2026-10-28
      PainelPEI.tsx  776 B  2026-12-01
      PainelSincronizacao.tsx  4848 B  2026-10-28
      PranchaVisual.tsx  5979 B  2026-10-28
      RegistroAtividades.tsx  1633 B  2026-10-28
      RegistroCrise.tsx  11788 B  2026-10-28
      RelatorioPEI.tsx  5582 B  2026-10-28
      ResultadosSUS.tsx  4620 B  2026-10-28
      SeloSync.tsx  1053 B  2026-10-28
      SobreRotinaTEA.tsx  5988 B  2026-10-28
      TemporizadorVisual.tsx  4819 B  2026-10-28
    context/
      AuthContext.tsx  10169 B  2026-10-28
    hooks/
      useConexaoReal.ts  699 B  2026-10-28
    services/
      acesso.test.ts  2262 B  2026-10-28
      atividades.test.ts  3784 B  2026-10-28
      configuracao.test.ts  2517 B  2026-10-28
      contraste.test.ts  3782 B  2026-11-24
      db.test.ts  8014 B  2026-10-28
      db.ts  30857 B  2026-12-01
      filaSync.ts  2071 B  2026-11-24
      integracao.test.ts  14136 B  2026-12-01
      pei.test.ts  4902 B  2026-10-28
      supabase.ts  1450 B  2026-10-13
      sus.test.ts  4012 B  2026-10-28
      sync.test.ts  5211 B  2026-10-28
    types/
      index.ts  2199 B  2026-10-28
    utils/
      acesso.ts  2961 B  2026-10-28
      arasaac.ts  2267 B  2026-11-30
      atividades.ts  2870 B  2026-10-28
      contraste.ts  2036 B  2026-10-28
      logger.ts  504 B  2026-10-28
      pei.ts  6227 B  2026-10-28
      regras.ts  4176 B  2026-12-01
      sus.ts  5640 B  2026-10-28
      sync.ts  3682 B  2026-10-28
      tempo.ts  418 B  2026-09-22
    App.tsx  28889 B  2026-12-01
    index.css  54879 B  2026-11-24
    main.tsx  240 B  2026-09-22
    tipos-teste.d.ts  218 B  2026-10-28
  supabase/
    .temp/
      cli-latest  8 B  2026-10-14  [fora do Git]
      gotrue-version  8 B  2026-10-14  [fora do Git]
      linked-project.json  133 B  2026-10-14  [fora do Git]
      pooler-url  92 B  2026-10-14  [fora do Git]
      postgres-version  11 B  2026-10-14  [fora do Git]
      project-ref  20 B  2026-10-14  [fora do Git]
      rest-version  6 B  2026-10-14  [fora do Git]
      storage-migration  34 B  2026-10-14  [fora do Git]
      storage-version  7 B  2026-10-14  [fora do Git]
    migrations/
      20261013000001_schema_inicial.sql  12290 B  2026-10-13
      20261026000001_ajustes_auth_rls.sql  2569 B  2026-12-01
      20261028000001_endurece_perfis.sql  2443 B  2026-10-28
      20261028000002_restringe_crises.sql  3634 B  2026-10-28
      20261028000003_respostas_sus.sql  2210 B  2026-10-28
      20261029000001_resumo_sus.sql  2169 B  2026-10-28
      20261029000002_dados_exemplo_remotos.sql  3949 B  2026-10-28
      20261130000001_repara_auth.sql  1543 B  2026-12-01
  .env  390 B  2026-10-13  [fora do Git]
  .env.example  1120 B  2026-10-28
  .env.local  1259 B  2026-11-24  [fora do Git]
  .gitignore  316 B  2026-11-24
  eslint.config.js  922 B  2026-11-24
  generate-icons.cjs  3228 B  2026-10-14
  index.html  1311 B  2026-09-22
  package-lock.json  304016 B  2026-12-01
  package.json  940 B  2026-11-24
  tsconfig.json  538 B  2026-10-13
  vercel.json  949 B  2026-10-28
  vite.config.ts  4210 B  2026-10-14
desenvolvimento/
  AVALIACAO_HEURISTICA.md  8898 B  2026-11-30
  DOCUMENTO_DE_INTERFACE.md  8523 B  2026-11-17
  PADROES_DE_PROJETO.md  8085 B  2026-12-01
  REQUISITOS_E_REGRAS_DE_NEGOCIO.md  9480 B  2026-12-01
imagens/
  diagramas/
    atividades-registro-crise.png  329482 B  2026-11-24
  graficos/
    grafico1-usabilidade.png  66355 B  2026-11-30
    grafico2-perfil-recomendacao.png  69681 B  2026-11-30
  wireframes/
    wf1-login.png  89109 B  2026-11-17
    wf2-prancha.png  127665 B  2026-11-17
    wf3-crise.png  162975 B  2026-11-17
    wf4-painel.png  152691 B  2026-11-17
  tela-1-entrada.jpg  67226 B  2026-11-11
  tela-2-prancha.jpg  85234 B  2026-11-11
  tela-3-temporizador.jpg  22082 B  2026-11-11
  tela-4-registro-crise.jpg  88405 B  2026-11-11
  tela-5-painel-pei.jpg  96062 B  2026-11-11
  tela-6-formulario-sus.jpg  75637 B  2026-11-11
supabase/
  .temp/
    cli-latest  8 B  2026-10-13  [fora do Git]
    gotrue-version  8 B  2026-10-13  [fora do Git]
    linked-project.json  133 B  2026-10-13  [fora do Git]
    pooler-url  92 B  2026-10-13  [fora do Git]
    postgres-version  11 B  2026-10-13  [fora do Git]
    project-ref  20 B  2026-10-13  [fora do Git]
    rest-version  6 B  2026-10-13  [fora do Git]
    storage-migration  34 B  2026-10-13  [fora do Git]
    storage-version  7 B  2026-10-13  [fora do Git]
  migrations/
    20261013000001_schema_inicial.sql  12290 B  2026-10-13
    20261026000001_ajustes_auth_rls.sql  2569 B  2026-12-01
    20261028000001_endurece_perfis.sql  2443 B  2026-10-28
    20261028000002_restringe_crises.sql  3634 B  2026-10-28
    20261028000003_respostas_sus.sql  2210 B  2026-10-28
    20261029000001_resumo_sus.sql  2169 B  2026-10-28
    20261029000002_dados_exemplo_remotos.sql  3949 B  2026-10-28
    20261130000001_repara_auth.sql  1543 B  2026-12-01
.gitignore  289 B  2026-10-13
ARQUITETURA_ENGENHARIA.md  9029 B  2026-12-01
BACKLOG.md  16962 B  2026-12-01
CHECKLIST.md  24319 B  2026-12-01
CRONOGRAMA.md  6724 B  2026-12-01
DEPLOY_VERCEL.md  11123 B  2026-12-01
DIRETRIZES_UX_ACESSIBILIDADE.md  4500 B  2026-11-24
extract.ps1  1784 B  2026-09-22
GOVERNANCA_SERVICOS_METAS.md  5569 B  2026-12-01
GUIA_DO_DONO.md  8076 B  2026-12-01
LINKS_DO_PROJETO.md  7880 B  2026-12-01
MELHORIAS_UX_2026-10.md  23391 B  2026-11-24
ORGANIZACAO_DO_DRIVE.md  7247 B  2026-12-01
PLANEJAMENTO.md  8160 B  2026-11-17
PLANO_TESTES_QUALIDADE.md  10494 B  2026-12-01
PROCESSOS_FLUXOS.md  5855 B  2026-12-01
PROTOCOLO_AVALIACAO_SUS.md  11382 B  2026-11-30
README.md  12197 B  2026-12-01
RESULTADOS_SUS.md  4285 B  2026-11-30
Resultados_Validacao_RotinaTEA.pdf  191587 B  2026-11-30
ROTEIRO_BANCA_FINAL.md  6976 B  2026-12-01
RotinaTEA PréProjeto TCC.docx  6697008 B  2026-09-22
RotinaTEA_Cronograma.pdf  300742 B  2026-11-24
RotinaTEA_DiagramaAtividades.pdf  281320 B  2026-11-24
RotinaTEA_DiagramaCasosDeUso.pdf  42049 B  2026-09-22
RotinaTEA_DiagramaClasses.pdf  51235 B  2026-09-22
RotinaTEA_DiagramaSequencia.pdf  52333 B  2026-09-22
RotinaTEA-ApresentaçãoSlide TCC.pptx  411819 B  2026-09-22
VALIDACAO_PRODUTO.md  4813 B  2026-11-30
```

### Duplicatas

| Itens | Observação |
|---|---|
| `app/supabase/migrations/` e `supabase/migrations/` | 8 arquivos iguais (ignorando fim de linha). Duplicação mantida à mão |
| `app/supabase/.temp/` e `supabase/.temp/` | Cache da CLI do Supabase, fora do Git |
| `app/public/manifest.webmanifest` e o manifesto declarado em `vite.config.ts` | Duas fontes do manifesto do PWA; qual prevalece no `dist` NÃO VERIFICADO |

### Órfãos, rascunhos e artefatos

| Item | Situação |
|---|---|
| `extract.ps1` (13/10) | Script utilitário de extração de documentos; sem referência no código |
| `app/generate-icons.cjs` | Utilitário de geração de ícones; não é chamado pelos scripts do `package.json` |
| `app/dev-dist/` | Artefato do servidor de desenvolvimento (ignorado pelo Git) |
| `app/.vercel/`, `app/.env.local` | Ligação local com a Vercel (ignorados) |
| `RotinaTEA PréProjeto TCC.docx`, `RotinaTEA-ApresentaçãoSlide TCC.pptx` | Registros históricos de setembro; citam a API Node.js e o JWT |
| `RotinaTEA_Cronograma.pdf` (24/11) | Desatualizado em relação a `CRONOGRAMA.md` (01/12) |
| `Resultados_Validacao_RotinaTEA.pdf` (30/11) | Desatualizado: ainda diz que o teste com conta real está pendente; o do Drive foi trocado em 01/12 |
| `CHECKLIST.md` | Auditoria histórica de 26/10, com nota explicando |
| `MELHORIAS_UX_2026-10.md` | Registro histórico das melhorias de 28/10 |
| `app/src/utils/contraste.ts` | Usado só por teste (intencional) |

Todos os componentes em `app/src/components` são importados por algum módulo.

## 3. Versões e publicação

### Em que versão está

- **Aplicativo:** `package.json` marca `1.0.0`; não há tags de versão levantadas (NÃO VERIFICADO). O estado atual é o commit `1b6f3cf`.
- **"v15"** é o número das **entregas finais do TCC**, não do software. Os arquivos ficam no **Google Drive**, pasta *Entrega Final*; o repositório não os guarda. Cópias temporárias existem na pasta de rascunho da sessão de trabalho e podem ser apagadas pelo sistema.

| Arquivo (v15) | O que é |
|---|---|
| `Artigo_RotinaTEA_v15` (.docx e .pdf) | Artigo do TCC, 41 páginas |
| `Banner_RotinaTEA_v15` (.pptx e .pdf) | Banner de 90 × 120 cm |
| `Pitch_Final_RotinaTEA_v15` (.pptx e .pdf) | Slides da apresentação, 7 slides; o PDF é a reserva |

### Sistema publicado

| Item | Situação |
|---|---|
| Provedor | Vercel, com publicação automática a partir da `main` |
| Endereço | https://rotinatea.vercel.app — público (respondeu HTTP 200 sem autenticação) |
| Último deploy | Status "success" da Vercel no commit `1b6f3cf`, 01/12/2026 14:21 UTC |
| Site de teste | https://rotinatea-teste.vercel.app — HTTP 200, **modo demonstração ligado** e **sem as correções de 01/12** |
| Variáveis configuradas na Vercel | NÃO VERIFICADO no painel (CLI da Vercel ausente). Documentadas em `DEPLOY_VERCEL.md`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_MODO_DEMO`, `VITE_SUS_ATALHOS_TESTE`, `VITE_APP_ENV` |
| `VITE_MODO_DEMO` em produção | Efeito conferido no arquivo publicado: o painel de demonstração **não está** no código servido (está no site de teste e na compilação local). Compatível com `false` |
| Cabeçalhos | `X-Frame-Options`, `X-Content-Type-Options` e `Referrer-Policy` presentes. Sem política de conteúdo (CSP) |

## 4. Código

### Arquivos de `app/src`

| Arquivo | Função |
|---|---|
| `main.tsx` | Ponto de entrada |
| `App.tsx` | Orquestra visões, estado, crises, sincronização e consentimento |
| `index.css` | Sistema de design, modos de contraste, fonte e impressão |
| `types/index.ts` | Tipos do domínio |
| `tipos-teste.d.ts` | Tipos mínimos do Node para os testes |
| `assets/pictograms.ts` | Pictogramas SVG embutidos para uso sem internet |
| `context/AuthContext.tsx` | Sessão Supabase, perfis e modo demonstração |
| `hooks/useConexaoReal.ts` | Estado real da rede |
| `services/db.ts` | IndexedDB, dados de exemplo, fila, envio e leitura do servidor |
| `services/filaSync.ts` | Processamento da fila (RN03) |
| `services/supabase.ts` | Cliente do Supabase e teste de conectividade |
| `utils/acesso.ts` | Visões permitidas por perfil |
| `utils/arasaac.ts` | Busca e imagens do ARASAAC |
| `utils/atividades.ts` | Registro local de atividades sem dados pessoais |
| `utils/contraste.ts` | Cálculo de contraste WCAG (usado pelos testes) |
| `utils/logger.ts` | Log por nível |
| `utils/pei.ts` | Agregações e leituras do PEI |
| `utils/regras.ts` | Regras de negócio puras |
| `utils/sus.ts` | Perguntas, pontuação e resumo do SUS |
| `utils/sync.ts` | Estados de sincronização em linguagem simples |
| `utils/tempo.ts` | Formatação de duração |
| `components/CartaoRotina.tsx` | Cartão de atividade |
| `components/ConfiguracaoRotina.tsx` | Edição da rotina e busca de pictogramas |
| `components/ConsentimentoLGPD.tsx` | Termo, revogação e transparência |
| `components/DashboardPEI.tsx` | Painel do PEI |
| `components/DialogoConfirmacao.tsx` | Diálogo de confirmação acessível |
| `components/FormularioSUS.tsx` | Formulário SUS |
| `components/GraficoBarras.tsx` | Gráfico SVG com tabela alternativa |
| `components/Header.tsx` | Navegação, contraste, fonte e conexão |
| `components/Login.tsx` | Entrar, cadastrar e demonstração |
| `components/PadroesCrises.tsx` | Gráficos de padrões das crises |
| `components/PainelPEI.tsx` | Utilitário de tempo médio do PEI |
| `components/PainelSincronizacao.tsx` | Fila, erros e reenvio |
| `components/PranchaVisual.tsx` | Prancha com arrastar e soltar |
| `components/RegistroAtividades.tsx` | Atividades recentes |
| `components/RegistroCrise.tsx` | Registro de crise em um clique e histórico |
| `components/RelatorioPEI.tsx` | Relatório para impressão ou PDF |
| `components/ResultadosSUS.tsx` | Resumo agregado do SUS para a Coordenação |
| `components/SeloSync.tsx` | Selo de situação de envio |
| `components/SobreRotinaTEA.tsx` | Página "Sobre" |
| `components/TemporizadorVisual.tsx` | Temporizador em anel, sem som |

### Dependências (`package.json`)

- **Produção:** `@supabase/supabase-js ^2.117.3`, `lucide-react ^1.61.0`, `react ^18.3.1`, `react-dom ^18.3.1`.
- **Desenvolvimento:** `@eslint/js ^10.0.1`, `@types/react ^18.3.5`, `@types/react-dom ^18.3.0`, `@vitejs/plugin-react ^6.1.2`, `axe-core ^4.14.1`, `eslint ^10.15.0`, `eslint-plugin-react-hooks ^7.1.1`, `fake-indexeddb ^6.2.6`, `globals ^17.14.0`, `jsdom ^31.0.1`, `typescript ^5.5.3`, `typescript-eslint ^8.74.0`, `vite ^8.3.4`, `vite-node ^6.0.0`, `vite-plugin-pwa ^2.0.0`, `vitest ^5.0.4`.
- **Node:** Vite instalado exige `^20.19.0 || >=22.12.0` e Vitest `^22.12.0 || ^24.0.0 || >=26.0.0`. Local: v24.21.0; CI: 22.

### Scripts

`dev` (vite), `build` (`tsc && vite build`), `preview`, `lint` (`eslint src`), `test` (`vitest run`). CI (`.github/workflows/ci.yml`): `npm ci`, lint, `tsc --noEmit`, testes, build e `npm audit --omit=dev`.

### Mudanças desde 28/10/2026, por área

| Área | Mudanças (commit, data) |
|---|---|
| Autenticação | Perfil de menor privilégio no cadastro e gatilho de proteção (`aff7bd7`, 28/10); acesso negado e sessão expirada (`5ac49a6`, 28/10); reparo do Auth no banco (`62dcbe0`, 30/11) |
| Sincronização | Envio idempotente (`aff7bd7`); painel, selos e conexão real × simulada (`a464364`); responsável real no consentimento e dados de exemplo remotos (`10a1402`); duração preservada, exemplos ocultos e leitura das crises do servidor (`f3489a4`, 01/12) |
| RLS e banco | Crises restritas a Professor e Coordenação (`f59b814`); tabela do SUS (`778bf42`); `resumo_sus` (`4421367`); dados de exemplo (`10a1402`); migração de reparo (`62dcbe0`) |
| SUS | Gravação local, fila e tabela (`778bf42`); resultados agregados (`4421367`) |
| PDF do PEI | Relatório com gráficos e leituras (`05d7672`, 28/10). Sem mudança posterior no relatório |
| Acessibilidade | Alvos de toque e contraste (`812864b`, `c8a54e5`, `a1b87eb`, 28/10); axe-core (`4a70359`, 24/11); Lighthouse: cartão concluído, nomes acessíveis, `robots.txt` (`80e6e5a`, 24/11) |
| ESLint | Configurado e no CI (`014887d`, 24/11) |
| UX | Orientação por visão e página Sobre (`f9e3a92`); registro de atividades, confirmações e estados vazios (`9c9a87b`) |
| LGPD no aplicativo | Bloqueio de novos registros com consentimento revogado (`2fe56b0`, 28/10) |
| Pictogramas | Correção do erro 400 na busca do ARASAAC (`e919723`, 30/11) |
| Publicação | `vercel.json` e testes de configuração (`399a1ce`); publicação (`35a30ba`, 24/11) |
| Testes | Integração com IndexedDB simulado (`3b87794`); de 121 para 126 testes (`f3489a4`) |

## 5. Verificações (executadas em 01/12/2026)

| Comando | Resultado |
|---|---|
| `npx tsc --noEmit` | **Passou**, sem erros |
| `npm test` | **Passou**: 126 testes, 10 arquivos |
| Cobertura | NÃO ENCONTRADA: nenhum provedor de cobertura instalado |
| `npm run lint` | **Passou**: 0 erros, 10 avisos (`react-hooks/set-state-in-effect` em 7 pontos e `react-hooks/immutability` em 3) |
| `npm run build` | **Passou**. Executado com saída em pasta temporária (`--outDir`) para não alterar `app/dist`. 2010 módulos; 27 entradas em precache (525,35 KiB). Maiores arquivos: `supabase` 214 kB, `vendor` 140 kB, `index` 135 kB, CSS 38 kB |
| `npm audit --omit=dev` | 0 vulnerabilidades |
| CI do commit atual | `verificar`: success |

## 6. Banco de dados e segurança

### Migrações

As duas pastas são **idênticas** (ignorando fim de linha).

| Migração | Conteúdo | Situação no Supabase |
|---|---|---|
| `20261013000001_schema_inicial.sql` (13/10) | 7 tabelas, RLS, políticas e gatilhos de data | Aplicada (objetos presentes) |
| `20261026000001_ajustes_auth_rls.sql` (26/10) | Integração com o Auth | **Não aplicada** (constatado em 30/11). Não executar depois da `20261028000001` |
| `20261028000001_endurece_perfis.sql` | Perfil fixo no servidor | Aplicada (gatilho e política presentes) |
| `20261028000002_restringe_crises.sql` | RLS de crises | Aplicada (4 políticas presentes) |
| `20261028000003_respostas_sus.sql` | Tabela do SUS | Aplicada |
| `20261029000001_resumo_sus.sql` | Função `resumo_sus` | Aplicada (função presente) |
| `20261029000002_dados_exemplo_remotos.sql` | Exemplos e função de vínculo | Aplicada (2 estudantes, 6 itens, função presente) |
| `20261130000001_repara_auth.sql` | `senha_hash` opcional, leitura de `usuarios`, gatilho de cadastro | Aplicada em 30/11 (política e gatilho presentes) |

Consulta de 01/12: **RLS ativo nas 8 tabelas** de `public`. Existe a função `rls_auto_enable`, que não está nas migrações do repositório. Em `usuarios`, a ativação de RLS só aparece na migração não aplicada: o repositório sozinho não explica como ficou ativa no banco (hipótese não verificada: a função citada).

Linhas no momento da consulta: estudantes 2; itens de rotina 6; **crises 1** (a de teste, ver seção 0); consentimentos 0; SUS 0; `usuarios` 1; contas de autenticação 3 (2 sem perfil; em 30/11 estavam sem e-mail confirmado).

### Políticas RLS ativas

| Tabela | Operação | Quem pode |
|---|---|---|
| `usuarios` | SELECT | O próprio usuário (a cláusula de colegas depende de vínculos que a RLS limita aos próprios) |
| `usuarios` | UPDATE | O próprio; o gatilho impede mudar o perfil |
| `vinculos_usuario_estudante` | SELECT | Só os próprios; escrita só por administrador |
| `estudantes` | SELECT | Contas vinculadas |
| `rotinas_visuais`, `itens_rotina` | **ALL** | **Qualquer conta vinculada, de qualquer perfil** (inclui responsável: pode alterar e apagar) |
| `registros_crise` | SELECT | Contas vinculadas (inclui responsável) |
| `registros_crise` | INSERT | PROFESSOR ou COORDENACAO vinculados, em nome próprio |
| `registros_crise` | UPDATE | Só o autor, educador e vinculado |
| `registros_crise` | DELETE | Autor professor ou coordenação vinculada; nunca crise em andamento |
| `consentimentos_lgpd` | **ALL** | `responsavel_id` = conta atual **ou** vínculo `COORDENADOR`/`DOCENTE_REGENTE` |
| `respostas_sus` | INSERT | COORDENACAO, em nome próprio |
| `respostas_sus` | SELECT | Só as próprias; agregados via `resumo_sus` (Coordenação) |

**Riscos (por leitura das políticas; não testados):**

- Professor regente e coordenação podem **criar, alterar e apagar consentimentos**.
- A política de consentimento não tem `WITH CHECK` próprio: a condição `responsavel_id` = conta atual vale também na inserção e **não exige vínculo com o estudante**. Com o cadastro aberto, uma conta nova poderia inserir consentimento para um estudante cujo identificador conheça (os identificadores de exemplo estão no repositório público).
- Não há regra no servidor que impeça gravar crise com consentimento revogado.

### Respostas diretas

| Pergunta | Resposta |
|---|---|
| Gravação de crises restrita a PROFESSOR e COORDENACAO? | **Sim**, no banco (políticas presentes) e na interface |
| FKs do seed do IndexedDB resolvidas? | **Sim** para estudantes, rotinas e itens (mesmos UUIDs no servidor). As 2 crises de exemplo não existem no servidor e ficam ocultas em conta real |
| O SUS grava de verdade? | **Sim**: IndexedDB (`sus_respostas`) → fila → `respostas_sus` (upsert sem sobrescrever), só para Coordenação. Conferido com conta real em 01/12. A média 96,0 do artigo veio de um **Google Forms**, não dessa tela |
| IP do consentimento | O aplicativo grava `0.0.0.0` como valor neutro; o IP real não é coletado |

### Segredos

Varredura por padrões (chaves JWT, chaves do Supabase, tokens, URL de banco com senha, senha literal) nos arquivos rastreados, no histórico e nos dois documentos binários da raiz. PDFs, imagens e o Drive **não** foram varridos.

| Local | Tipo | Observação |
|---|---|---|
| `LINKS_DO_PROJETO.md`, linha 36, commit `6a2f470` (histórico) | chave JWT (papel `anon`) | Repositório público |
| `LINKS_DO_PROJETO.md`, linhas 35, 45 e 102, commit `6a2f470` | URL do projeto Supabase: [OCULTO] | Idem |
| `app/src/components/Login.tsx`, linha 268 | falso positivo | É o atributo de preenchimento automático do campo de senha |
| `app/.env`, linhas 2 e 3 (fora do Git) | URL e chave JWT `anon` | Esperado |
| `app/.env.local`, linha 2 (fora do Git) | token da Vercel (JWT) | Local; não rastreado |
| Site publicado | chave JWT `anon` e URL | Esperado em aplicação de navegador |

- **Arquivos atuais rastreados:** nenhum segredo encontrado.
- **Chave pública do Supabase: NÃO FOI TROCADA.** A chave do histórico é a mesma do `.env` e do site publicado (comparação por impressão digital, sem exibir o valor).
- **Chave `service_role` ou `sb_secret_`:** nenhuma encontrada nos locais varridos.
- **Senha da conta de teste que apareceu na tela:** NÃO VERIFICADO se foi trocada; não há registro de troca.
- GitHub: varredura de segredos e bloqueio no envio ativados; atualizações de segurança do Dependabot desativadas.

## 7. Funcionalidades

| Item | Estado | Arquivo | Observação |
|---|---|---|---|
| Prancha visual | FEITO | `PranchaVisual.tsx`, `CartaoRotina.tsx` | Rotinas não são baixadas do servidor |
| Temporizador | FEITO | `TemporizadorVisual.tsx` | Sem som |
| Registro de crise (RN01) | FEITO | `RegistroCrise.tsx`, `db.ts`, `regras.ts` | Correção da duração não repetida no site |
| Atalhos de gatilho na crise | NÃO FEITO | — | Só observação em texto livre (US-SUS3) |
| Cruzar conclusão de tarefas com gatilhos (citado no artigo) | PARCIAL | `DashboardPEI.tsx` | Mostra percentual de conclusão do dia e padrões de crises, sem cruzamento |
| Cadastro de estudantes e vínculos pela Coordenação (citado no caso de uso) | NÃO FEITO | — | Vínculo só por função administrativa no SQL |
| Anonimização (RN02) | FEITO | `regras.ts`, `atividades.ts` | Observação livre não é filtrada antes de ir ao servidor (NÃO VERIFICADO em teste) |
| Offline-first e fila (RN03) | PARCIAL | `db.ts`, `filaSync.ts` | Sem teste em aparelho; exclusões do servidor não refletidas; dados ficam após sair; só crises são lidas do servidor |
| Consentimento LGPD | PARCIAL | `ConsentimentoLGPD.tsx` | Bloqueio só no aparelho; riscos de RLS (seção 6) |
| Login e perfis | FEITO | `AuthContext.tsx`, `Login.tsx`, `acesso.ts` | Promoção de perfil só por administrador |
| Painel do PEI | FEITO | `DashboardPEI.tsx`, `pei.ts`, `PadroesCrises.tsx` | Visão de Coordenação não repetida com conta real após a correção |
| Exportação PDF do PEI | FEITO (via navegador) | `RelatorioPEI.tsx` | `window.print`; impressão não conferida |
| SUS | FEITO | `FormularioSUS.tsx`, `ResultadosSUS.tsx` | Resumo do servidor só apareceu após recarregar (30/11–01/12) |
| PWA instalável | PARCIAL | `vite.config.ts`, `public/` | Manifesto e service worker gerados; instalação em aparelho NÃO VERIFICADA |
| Modo demonstração | FEITO | `AuthContext.tsx`, `Login.tsx` | Desligado na produção |
| Alto contraste | FEITO | `Header.tsx`, `index.css` | Dois modos além do padrão (alto contraste e amarelo/preto) |
| Página "Sobre" | FEITO | `SobreRotinaTEA.tsx` | |
| Indicadores de sincronização | FEITO | `SeloSync.tsx`, `PainelSincronizacao.tsx` | Um registro apagado no servidor segue como "Enviada" |
| Busca ARASAAC (RF11) | FEITO | `arasaac.ts`, `ConfiguracaoRotina.tsx` | Depende de internet na primeira vez |

## 8. Testes

| Arquivo | Testes | Cobre |
|---|---|---|
| `services/integracao.test.ts` | 22 | Seed, ciclo da crise, observação, leitura do servidor, exemplos, consentimento, SUS e envio (IndexedDB simulado e dublê do Supabase) |
| `services/db.test.ts` | 21 | RN01, RN02, perfis, bloqueio por consentimento, fila (RN03), tempo |
| `services/sync.test.ts` | 15 | Selos, fila, conexão e responsável |
| `services/contraste.test.ts` | 14 | Paleta nos três modos |
| `services/sus.test.ts` | 13 | Pontuação e resumo do SUS |
| `services/pei.test.ts` | 12 | Agregações do PEI |
| `services/atividades.test.ts` | 9 | Registro sem dados pessoais |
| `components/acessibilidade.test.tsx` | 7 | axe-core em componentes |
| `services/configuracao.test.ts` | 7 | Variáveis de ambiente e `vercel.json` |
| `services/acesso.test.ts` | 6 | Visões por perfil |

### Requisitos com teste automatizado

| Item | Teste |
|---|---|
| RN01, RN02, RN03 | Sim |
| RN04 | Parcial: bloqueio da coleta e revogação nos dados; o diálogo é auditado só por axe |
| RN05 | Parcial: agregações; o conteúdo do relatório não é testado |
| RF03, RF05, RF09, RF12, RF07 (regra de visibilidade) | Sim, na lógica e com dublê |
| RF02 | Só auditoria axe e formatação de tempo; a contagem não é testada |
| RF01 | Só auditoria axe do cartão; arrastar e soltar sem teste |
| RF06 | Lógica; sem teste da tela |
| RF08 | Só o perfil de cadastro; login e sessão sem teste |
| RF04, RF10, RF11 | Sem teste dedicado |

### O que não tem teste

Interações de tela (Testing Library), testes de ponta a ponta, políticas RLS (nenhum teste automatizado no banco), `Login`, `Header`, formulário SUS, consentimento, relatório do PEI, service worker e instalação, busca ARASAAC, Firefox e Safari, leitor de tela, percurso completo por teclado.

### Acessibilidade (resultados registrados)

- **axe-core:** 7 testes sobre Sobre, diálogo, gráfico, temporizador, cartão, painel de sincronização, atividades e selo: **0 violações**. Não mede contraste nem layout; não cobre Login, Header, SUS, consentimento e relatório.
- **Contraste:** varredura de 10.813 textos em 78 estados, 3 modos, sem falhas após correções; teste automatizado da paleta.
- **Lighthouse (24/11, mobile emulado, tela inicial):** acessibilidade 96 antes e **100** depois da correção.
- **Heurísticas:** inspeção pelos próprios autores, não por especialistas.

### Modo avião e dispositivo real

**Não foi feito teste em modo avião nem registrado teste técnico em dispositivo real.** Em 01/12 a queda de conexão foi **simulada** no navegador. Os 5 participantes do SUS usaram celular, computador ou tablet, de forma remota e sem observação; isso não é teste técnico. RNF05 não foi medido em tablet.

### Teste com conta real (30/11 e 01/12)

Confirmados no servidor: crise com conexão, crise com queda simulada, SUS e revogação e reativação do consentimento. Três defeitos achados e corrigidos; no site publicado foram conferidos os exemplos ocultos e a leitura do servidor como Professor. Não testados: aparelho sem rede, abertura já sem conexão, sessão encerrada pelo servidor, segundo aparelho, bloqueio de nova crise com consentimento revogado, visão de Coordenação após a correção.

## 9. Documentos e entregas

"Alterado" = data do último commit. Coerência avaliada nos pontos verificados; não houve releitura linha a linha de todos.

| Documento | Alterado | Estado | Divergências conhecidas |
|---|---|---|---|
| Pré-projeto | 13/10 (Drive: 29/10) | Histórico | Cita API Node.js, Express e JWT; o sistema usa Supabase |
| Artigo v15 | 01/12 (Drive) | Versão atual, aguardando orientação | Banco descrito de forma errada (oito tabelas com fila; gatilho de duração); "três diagramas UML" com quatro presentes; cruzamento de tarefas e gatilhos não implementado; caso de uso cita funções da Coordenação sem tela |
| Slides v15 | 01/12 (Drive) | Final, sem ensaio registrado | Nenhuma encontrada |
| Slides de setembro (repositório) | 13/10 | Histórico | Arquitetura antiga |
| `CRONOGRAMA.md` | 01/12 | Atual | `RotinaTEA_Cronograma.pdf` do repositório está antigo |
| Diagrama de casos de uso | 13/10 | Final de setembro | Funções de cadastro de estudantes e vínculos não implementadas |
| Diagrama de classes | 13/10 | Final de setembro | Coerência completa com o esquema NÃO VERIFICADA; não há `respostas_sus` conferido no desenho |
| Diagrama de sequência | 13/10 | Desatualizado | Mostra "API (Node.js)"; o artigo explica |
| Diagrama de atividades | 24/11 | Atual na data | Não mostra a leitura do servidor (01/12) |
| `README.md` | 01/12 | Quase atual | Diz Node.js 18 ou superior; as ferramentas exigem 20.19 ou 22.12 em diante. Cita cruzamento de tarefas e gatilhos |
| `BACKLOG.md` | 01/12 | Parcialmente desatualizado | QC02 diz que testes de integração estão pendentes (existem); US09 diz "sem gráficos dedicados" (existem) |
| `CHECKLIST.md` | 01/12 (nota de 24/11) | Histórico | Descreve 26/10 |
| `ARQUITETURA_ENGENHARIA.md` | 01/12 | Parcialmente desatualizado | O desenho lista armazenamentos locais diferentes dos reais (`estudantes`, `rotinas`, `itens_rotina`, `crises`, `consentimentos`, `sync_queue`, `sus_respostas`) |
| `PLANO_TESTES_QUALIDADE.md` | 01/12 | Quase atual | Cita 26 entradas e 523 KiB no build; hoje 27 e 525 KiB |
| `GOVERNANCA_SERVICOS_METAS.md` | 01/12 | Atual nos riscos | Não registra os riscos de RLS; metas de KPI sem medição registrada |
| `DIRETRIZES_UX_ACESSIBILIDADE.md` | 24/11 | Parcialmente desatualizado | Nomes de variáveis CSS (`--cor-*`) não existem no código (`--bg-app`, `--primary`...) |
| `PROCESSOS_FLUXOS.md` | 01/12 | Quase atual | Sem o fluxo de leitura do servidor |
| `LINKS_DO_PROJETO.md` | 01/12 | Desatualizado em parte | Cabeçalho diz 24/11; lista a tabela `fila_sincronizacao`, que não existe |
| `DEPLOY_VERCEL.md` | 01/12 | Desatualizado em parte | A introdução diz que nada foi executado na Vercel; afirma que a crise de teste foi apagada (**não foi**) |
| `RESULTADOS_SUS.md` | 30/11 | Final | Nenhuma encontrada |
| `ORGANIZACAO_DO_DRIVE.md` | 01/12 | Atual no conteúdo principal | Cabeçalho e inventário dizem 30/11 |
| `ROTEIRO_BANCA_FINAL.md` | 01/12 | Atual | Falta ensaio cronometrado |

### Drive (segundo `ORGANIZACAO_DO_DRIVE.md`, conferido por listagem em 01/12)

| Pasta | Conteúdo | Atualidade |
|---|---|---|
| Raiz | `00_Indice_e_Historico_RotinaTEA.docx` | 01/12 |
| Documentação | Pré-projeto; Cronograma (.docx e .pdf); Requisitos; Protocolo SUS; Resultados SUS; Resultados da validação (.pptx e .pdf); formulário de validação | Atuais, salvo o pré-projeto histórico |
| Desenvolvimento | 4 diagramas; Heurística; Padrões de Projeto; Documento de Interface | Heurística, Padrões e Interface são de 17/11; as versões do repositório (heurística 30/11, padrões 01/12) são mais novas |
| Entrega Parcial | `Relatorio_ABNT_RotinaTEA.docx` (24/11) | Anterior à v15 |
| Entrega Final | Artigo, banner e pitch v15 (6 arquivos); 2 vídeos | v15 de 01/12 |

- **Vídeos:** `pitch - RotinaTEA Web.mp4` (2:32, plano B) e `RotinaTEA Web.mp4` (5:07), ambos de 30/11, anteriores às correções de 01/12. Cópia não listada do curto no YouTube: https://youtu.be/7h_UnCPRPrE (disponibilidade NÃO VERIFICADA hoje).
- **Enviados à lixeira (registro):** pesquisa antiga de 4 respostas; artigo, banner e pitch v10, v12, v13 e v14; em 01/12 também os Resultados da validação anteriores e duas gerações anteriores de Cronograma, Requisitos e Índice. A lixeira não foi listada.

## 10. Artigo e banca

| Item | Situação |
|---|---|
| Versão | v15 (01/12) |
| Páginas | 41 (contagem do Word) |
| Limite de páginas | NÃO ENCONTRADO |
| Trechos atualizados na v15 | Resumo e abstract (126 testes); Quadros 2, 5, 6/A1 e 7 nos itens de teste e conta real; seções 4.3, 4.4 (parágrafo novo sobre 30/11 e 01/12), 4.5, 4.6, 4.7; considerações, limitações e trabalhos futuros; data do Anexo A. Revisão visual só de parte das páginas alteradas |
| Diagramas | Figura 1 casos de uso; Figura 2 classes; Figura 3 sequência; **Figura 4 atividades** (seção 3.2.7) |
| Divergência | Objetivo a), introdução e conclusões falam em **três** diagramas (casos de uso, classes e sequência); o artigo apresenta **quatro**. Não alterado, por envolver a redação dos objetivos |
| Trechos datados | A seção de resultados ainda reporta a "situação verificada em 28 de outubro", com ressalva acrescentada |
| Roteiro | `ROTEIRO_BANCA_FINAL.md`: 7 min; meta 6:30 de fala |
| Slides | 7, com tempo nas notas |
| Duração cronometrada | NÃO ENCONTRADA (há só o planejado); checklist de ensaio não marcado |
| Comentários da orientadora sobre o artigo | NÃO ENCONTRADOS: a busca na pasta "ARTIGOS PARA CORRIGIR - BANCA FINAL" não retornou arquivos para esta conta. E-mail não foi consultado |
| Data e horário da banca final | NÃO ENCONTRADOS ("a definir"). Cronograma: entrega final de 15/12 a 22/12. Pré-banca em 22/10 |

## 11. Pendências e riscos

| Prioridade | Pendência ou risco | Depende de |
|---|---|---|
| **Crítica** | Apagar a crise de teste que permanece no banco e corrigir `DEPLOY_VERCEL.md` | Caio autorizar |
| **Crítica** | Corrigir no artigo a descrição do banco (tabelas e gatilho de duração) | Caio; revisão da orientadora |
| **Alta** | Restringir no banco a escrita de consentimentos e rotinas por perfil e vínculo | Caio (nova migração) |
| **Alta** | Trocar a senha da conta de teste | Caio |
| **Alta** | Trocar a chave pública do Supabase e atualizar Vercel e `.env` | Caio |
| **Alta** | Harmonizar "três diagramas" com a Figura 4 | Caio e orientadora |
| **Alta** | Rever afirmações sobre cruzamento de tarefas e gatilhos e sobre funções da Coordenação | Caio |
| **Alta** | Ensaiar e cronometrar a apresentação | Caio e Pedro |
| **Alta** | Aplicar os comentários do artigo | Orientadora enviar; Caio aplicar |
| **Média** | Teste em modo avião e em aparelho real; instalação do PWA | Caio |
| **Média** | Bloqueio de consentimento revogado no servidor | Caio |
| **Média** | Exclusões não refletidas e dados que permanecem após sair (LGPD) | Caio |
| **Média** | Confirmar prioridade dos requisitos, necessidade de comitê de ética ou termo, e base legal | Orientadora |
| **Média** | SUS: amostra de 5, remota, com rodada descartada e comentários repetidos; risco de questionamento | Caio e Pedro prepararem resposta |
| **Média** | Vídeos anteriores às correções; conferir se ainda representam o sistema | Caio |
| **Baixa** | Atualizar `LINKS`, `ARQUITETURA`, `DIRETRIZES`, `BACKLOG`, `README`, documentos antigos do Drive e PDFs do repositório | Caio |
| **Baixa** | Atualizar o site de teste ou desativá-lo | Caio |
| **Baixa** | Sugestões do SUS (US-SUS1 a 5), 10 avisos de lint, CSP, cobertura de testes, Dependabot | Caio |
| **Baixa** | Remover as 2 contas sem perfil, se não forem necessárias | Caio e coordenação |

### Riscos conhecidos

Internet instável na demonstração (rodar local, com o vídeo de reserva); amostras pequenas e de conveniência; ausência de escola real e dados fictícios; duas cópias das migrações podendo divergir; banco ajustado à mão pelo SQL Editor, sem histórico de aplicação registrado no próprio banco (NÃO VERIFICADO se há tabela de migrações).

### Decisões que mudaram o pré-projeto

| Antes | Agora |
|---|---|
| API própria em Node.js e Express, com JWT | Supabase (PostgreSQL, Auth e RLS) |
| ODS 10 | ODS 4 (principal) e ODS 3 |
| Meta SUS 75 em documentos antigos | Meta 68 |
| SUS presencial com educadores | Aplicação remota, 5 participantes |
| Números de validação de setembro (46 respostas, 85%, 92%) | Retirados; vale o questionário de 24 respostas |
| Contas de teste com senha fixa | Modo demonstração sem senha, desligado na produção |

## 12. Perguntas abertas para o Caio

1. Autoriza apagar a crise de teste que ficou no banco?
2. A senha da conta de teste foi trocada?
3. Vai trocar a chave pública do Supabase antes da banca?
4. Quais variáveis estão de fato configuradas no painel da Vercel?
5. Há limite de páginas para o artigo?
6. A orientadora enviou comentários (Drive, e-mail ou mensagem)?
7. Data, horário, local e duração oficial da banca?
8. O objetivo a) pode passar a citar quatro diagramas?
9. A orientadora confirmou a prioridade dos requisitos e a questão do comitê de ética e do termo?
10. O ensaio foi feito? Quanto durou?
11. Há um aparelho ou tablet disponível para o teste em modo avião?
12. As 2 contas sem perfil são de quem e devem ser mantidas?
13. A entrega final de 15/12 a 22/12 tem data exata e formato definidos?
14. O site de teste deve continuar no ar?

## Anexo — o que este levantamento tocou

- Criado somente este arquivo no projeto. Sem commit, push, instalação ou alteração de código.
- Scripts auxiliares e a compilação ficaram na pasta temporária da sessão. `npm test` e a compilação podem atualizar caches locais ignorados pelo Git.
- No Supabase foram executados apenas comandos `SELECT`. Foi aberta uma aba nova do SQL Editor, que pode ter guardado uma consulta privada automaticamente; a aba antiga ficou como estava.
- No Drive, apenas listagens.
