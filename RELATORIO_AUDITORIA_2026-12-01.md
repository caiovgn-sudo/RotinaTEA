# Relatório da auditoria geral — RotinaTEA (01/12/2026)

Ramo: `auditoria/2026-12`, criado a partir da `main` (`1b6f3cf`).

> **Atualização de 01/12/2026, 15h12 (UTC), com autorização da equipe:** a migração `20261201000001` foi aplicada no Supabase e conferida (RLS nas 8 tabelas, 17 políticas, nenhuma das antigas, `confere_revogacao = true`, 6 funções com SECURITY DEFINER, 2 gatilhos de segurança). A crise de teste foi apagada (1 linha) e uma nova execução confirmou 0 crises no banco. O ramo foi enviado e mesclado na `main` por pull request. Os itens 1 a 4 e 9 da seção 2 passam a **resolvidos**; os passos 2, 3 e 5 da seção 5 estão feitos. Regra seguida: produto congelado; só correção de defeito, fechamento de risco de segurança ou LGPD, alinhamento entre documentação e código e testes para o que já existe. Base: [LEVANTAMENTO_ESTADO_ATUAL.md](LEVANTAMENTO_ESTADO_ATUAL.md), cujas afirmações foram conferidas no código.

Pilares: **P1** engenharia e arquitetura · **P2** qualidade e testes · **P3** governança, LGPD e segurança.

## 1. Resumo executivo

**Pronto para a banca: SIM, com condições.** O código está verde (tipos, 138 testes, lint sem erros, build e auditoria de dependências), dois defeitos reais foram corrigidos com teste e as políticas de acesso do banco foram endurecidas em uma migração nova, testada e reversível. Antes da banca, **dependem de você**: aplicar a migração e conferir com o script, apagar a crise de teste que ficou no banco, trocar a chave pública e a senha da conta de teste, revisar e mesclar este ramo, decidir sobre a v16 do artigo e dos slides com a orientadora, fazer o teste em modo avião em um aparelho e ensaiar os 7 minutos.

| Fase | Resultado |
|---|---|
| 1. Linha de base | Verde antes e depois: `npm ci`, `tsc`, lint (0 erros), testes, build, `npm audit --omit=dev` (0 vulnerabilidades). `npm run dev` e `npm run preview` sobem |
| 2. Código | 2 defeitos corrigidos (rotina de outro aluno; contatos na observação), 1 falha no filtro de privacidade corrigida (telefone), 10 avisos de lint analisados (nenhum é defeito) |
| 3. Segurança e LGPD | Migração `20261201000001` e dois scripts SQL para execução manual; teste das políticas |
| 4. Demonstração | README refeito; manifesto do PWA com fonte única; offline conferido em `npm run preview`; roteiro de demonstração |
| 5. Testes | 126 → 138 testes (11 arquivos); matriz de cobertura por requisito |
| 6. Documentos | 14 documentos alinhados ao código |
| 7. Artigo e materiais | Cópias `_v16_proposta` do artigo, banner e pitch (v15 intactos) e checklist de entrega |
| 8. Arguição | 25 perguntas com respostas e provas |

## 2. Achados

Severidade: **Alta** (risco de segurança, LGPD ou dado errado na tela), **Média** (incoerência visível ou risco moderado), **Baixa** (melhoria ou registro).

| # | Arquivo:linha | Achado | Sev. | Tratamento | Pilar |
|---|---|---|---|---|---|
| 1 | `app/supabase/migrations/20261013000001_schema_inicial.sql:225` | Política `consentimentos_acesso_responsavel` (FOR ALL, sem WITH CHECK próprio): **qualquer conta** podia gravar consentimento em seu nome para um aluno sem vínculo; professor e coordenação podiam criar, alterar e apagar consentimentos | Alta | **Corrigido** na migração `20261201000001`: escrita só do RESPONSAVEL com vínculo RESPONSAVEL_LEGAL, em nome próprio; leitura por vinculados; sem DELETE. **A aplicar** | P3 |
| 2 | `…schema_inicial.sql:191` e `:202` | Rotinas e itens com FOR ALL para qualquer vinculado: o responsável podia alterar e apagar a rotina | Alta | **Corrigido** na mesma migração: escrita só de Professor e Coordenação vinculados. **A aplicar** | P3 |
| 3 | `…20261028000002_restringe_crises.sql:53` | O servidor aceitava crise iniciada depois da revogação do consentimento | Média | **Corrigido** na mesma migração (`crise_apos_revogacao`). **A aplicar** | P3 |
| 4 | `…20261026000001_ajustes_auth_rls.sql` | RLS de `usuarios` só constava em migração não aplicada; no banco existia (origem não rastreada, provável função `rls_auto_enable`) | Média | **Corrigido**: ativação explícita e sem política de INSERT na nova migração | P3 |
| 5 | `app/src/App.tsx:145` (antes usava `SEED_ROTINA_1_ID` fixo) | Ao trocar de aluno, a rotina do primeiro aluno aparecia para os demais (painel do PEI mostrava 33% de conclusão para ALN-4412, que não tem rotina) | Alta | **Corrigido** com `obterRotinaDoEstudante` (`db.ts:191`) e teste; conferido na tela (ALN-4412 passa a 0 de 0) | P1 |
| 6 | `app/src/services/db.ts:360` | RN02: a observação livre ia ao servidor sem filtro (telefone, e-mail, CPF) | Alta | **Corrigido**: passa por `descricaoSegura` antes de gravar e enfileirar; 2 testes; conferido na tela. Nomes próprios não são detectáveis: aviso no campo (`RegistroCrise.tsx:252`) | P3 |
| 7 | `app/src/utils/atividades.ts:34` | O filtro dizia remover telefone, mas não reconhecia `(92) 99123-4567` | Média | **Corrigido** sem afetar horas, datas e durações; 1 teste | P3 |
| 8 | `app/public/manifest.webmanifest` | Duas fontes de manifesto; a da pasta `public` era sobrescrita na compilação | Baixa | **Removido**; manifesto publicado conferido byte a byte (igual); teste da fonte única | P1 |
| 9 | Banco (registro com id iniciado em `c0000000`) | A crise de teste de 01/12 **não foi apagada**, ao contrário do que foi relatado | Alta | Script `supabase/scripts/LIMPAR_CRISE_TESTE.sql` (não executado); `DEPLOY_VERCEL.md` corrigido | P3 |
| 10 | Histórico do Git, `LINKS_DO_PROJETO.md` (commit `6a2f470`) | Chave pública `anon` e URL do projeto no histórico de um repositório público | Média | Não reescrevo histórico. Trocar a chave (passo a passo na seção 5). A chave `service_role` não aparece em nenhum lugar varrido | P3 |
| 11 | `app/.env`, `app/.env.local`, `app/.vercel` | Contêm credenciais locais | — | Conferido: estão no `.gitignore` e fora do índice. Nenhum segredo nos arquivos rastreados | P3 |
| 12 | `app/src/services/supabase.ts:7` | Sem `app/.env` o aplicativo lança erro e a tela fica em branco (README dizia o contrário em rascunho) | Média | Não alterado (comportamento intencional). Documentado no README e no roteiro: valores de exemplo bastam para o modo demonstração | P1 |
| 13 | `app/src/utils/regras.ts:51` | Aluno **sem** termo de consentimento pode ter crise registrada (só termo revogado bloqueia) | Média | Não alterado (decisão de projeto testada e documentada; mudar alteraria o comportamento). Registrar como limitação e decidir com a orientadora | P3 |
| 14 | `app/src/services/db.ts:496` | Exclusão remota ignora o erro do Supabase; se falhar, a crise volta na próxima leitura do servidor | Baixa | Não alterado: não há botão de exclusão ligado na interface (`App.tsx` não passa `onExcluirCrise`) | P1 |
| 15 | `db.ts:178`, `:297`, `:507`, `:775` | Leituras sem `onerror`: em falha do IndexedDB a promessa não termina | Baixa | Não alterado (falha rara; mudança sem teste confiável). Registrado | P1 |
| 16 | `db.ts:214` e `:233` | Concluir e reordenar cartões não vão para a fila; só cartão novo é enviado | Baixa | Não alterado (comportamento existente). Documentos não afirmam o contrário | P1 |
| 17 | `app/src/components/ResultadosSUS.tsx:72` | O resumo do servidor é pedido antes de a resposta nova ser enviada; aparece só ao recarregar | Baixa | Não alterado (cosmético). Registrado | P1 |
| 18 | `App.tsx` (3), `ConfiguracaoRotina.tsx:95`, `RegistroCrise.tsx:54`, `ResultadosSUS.tsx:71`, `TemporizadorVisual.tsx:20`, `AuthContext.tsx:162` | 10 avisos do ESLint (`set-state-in-effect`, `immutability`) | Baixa | Analisados um a um: são padrões de sincronização de estado intencionais e um cache de pictogramas em memória; nenhum é defeito. Mantidos como aviso | P2 |
| 19 | `app/vite.config.ts:19` × `app/index.html:7` | `theme_color` do manifesto (#8B6F47) difere do `theme-color` da página (#3A6B7E); ícones com `purpose: 'any maskable'` | Baixa | Não alterado (mudaria a cor visível). Registrado | P1 |
| 20 | `README.md` | Node "18 ou superior" (as ferramentas exigem 20.19+ ou 22.12+); sem pilares, scripts, variáveis e estrutura; afirmava cruzamento de tarefas e gatilhos | Média | **Corrigido** | P1 |
| 21 | `LINKS_DO_PROJETO.md:80` | Tabela `fila_sincronizacao`, que não existe; datas e números do build antigos | Média | **Corrigido** | P1 |
| 22 | `DEPLOY_VERCEL.md:4` e `:138` | Introdução dizia que nada foi publicado; crise de teste dada como apagada | Média | **Corrigido**; migração 9 incluída na tabela | P3 |
| 23 | `ARQUITETURA_ENGENHARIA.md:33` | Armazenamentos do IndexedDB errados | Baixa | **Corrigido** | P1 |
| 24 | `DIRETRIZES_UX_ACESSIBILIDADE.md:25` | Nomes de tokens CSS (`--cor-*`) que não existem | Baixa | **Corrigido** para os nomes reais | P1 |
| 25 | `BACKLOG.md` (QC02, US09) | Diziam faltar testes de integração e gráficos, que existem | Baixa | **Corrigido** | P2 |
| 26 | `PROCESSOS_FLUXOS.md` | Sem o fluxo de leitura do servidor (01/12) | Baixa | **Corrigido** (seção 2.0) | P1 |
| 27 | `GOVERNANCA_SERVICOS_METAS.md` | Sem o risco de RLS | Média | **Corrigido** | P3 |
| 28 | Vários `.md` | 126 testes, 8 migrações, 26 entradas de precache | Baixa | **Corrigido** (138, 9, 27) | P2 |
| 29 | Artigo v15, seção 3.3 | Banco com "oito tabelas" incluindo fila de sincronização e "gatilho que calcula a duração" — nenhum dos dois existe | Alta | v16_proposta | P1 |
| 30 | Artigo v15, objetivo a), 4.2 e cap. 5 | "Três diagramas UML" com quatro figuras | Média | v16_proposta (inclui o objetivo a; confirmar com a orientadora) | P1 |
| 31 | Artigo v15, 1.5 e 2.5 | "Cruzando conclusão de tarefas e desregulações" — não implementado | Média | v16_proposta | P1 |
| 32 | Artigo v15, 3.2.4 | Coordenação "cadastra estudantes e vínculos" — sem tela; feito por administrador no banco | Média | v16_proposta | P1 |
| 33 | Artigo v15, 3.2.1, cap. 4 e 5 | Situação "verificada em 28/10"; 126 testes; revogação "só no aparelho" | Baixa | v16_proposta | P2 |
| 34 | Artigo v15, 2.5 | "A Quadro 1" | Baixa | v16_proposta | — |
| 35 | Artigo v15 | Declaração de IA depois do Anexo A | Baixa | v16_proposta: logo depois das Referências | P3 |
| 36 | Banner e slides v15 | 126 testes | Baixa | `_v16_proposta` com 138 | P2 |
| 37 | Cobertura de testes | Não medida | Baixa | Não habilitada: exigiria dependência nova. Registrada | P2 |
| 38 | Modo avião e aparelho real | Nunca testados | Média | Não reproduzível aqui; roteiro manual em `ROTEIRO_DEMONSTRACAO_BANCA.md`, seção 5 | P2 |

## 3. Verificações finais (ramo `auditoria/2026-12`)

| Comando | Resultado |
|---|---|
| `npx tsc --noEmit` | Sem erros |
| `npm run lint` | 0 erros, 10 avisos (item 18) |
| `npm test` | **138 testes aprovados em 11 arquivos** (eram 126 em 10) |
| `npm run build` | Concluído; 27 entradas em precache (525,89 KiB) |
| `npm audit --omit=dev` | 0 vulnerabilidades |
| `npm run dev` / `npm run preview` | Sobem (5173 / 4173) |
| Offline em `npm run preview` | Aplicativo abre pelo Service Worker com o servidor desligado; crise gravada com a rede bloqueada (5 s mantidos, telefone removido da observação); aviso ao reconectar |
| Migrações | As duas pastas idênticas (teste automatizado) |
| Segredos nos arquivos rastreados | Nenhum (a única ocorrência do padrão é uma menção em texto no levantamento) |

Testes novos: 2 de observação (RN02), 1 de rotina por aluno, 1 de telefone, 7 de políticas RLS, 1 de manifesto.

## 4. SQL a aplicar, na ordem

| Ordem | Arquivo | O que faz | Altera dados? |
|---|---|---|---|
| 1 | `supabase/scripts/VERIFICAR_RLS.sql` (opcional, antes) | Fotografia do estado atual (só SELECT) | Não |
| 2 | `app/supabase/migrations/20261201000001_endurece_rls_consentimento_rotinas.sql` | Novas funções e políticas (seção 2, itens 1 a 4); idempotente; reversão no fim do arquivo | Não (só políticas e funções) |
| 3 | `supabase/scripts/VERIFICAR_RLS.sql` | Confere o resultado; cada bloco traz o esperado | Não |
| 4 | `supabase/scripts/LIMPAR_CRISE_TESTE.sql` | Passo 1 confere; passo 2 apaga só a crise de teste; passo 3 confirma em nova execução | Sim, 1 linha |

## 5. Passo a passo para você

1. **Revisar o ramo:** `git log main..auditoria/2026-12` e `git diff main...auditoria/2026-12`. Rodar `npm ci`, `npm test` e `npm run build` em `app`.
2. **Aplicar a migração** no SQL Editor do Supabase (colar o arquivo inteiro e executar uma vez).
3. **Conferir com** `VERIFICAR_RLS.sql`: RLS em 8 tabelas, 17 políticas, nenhuma das antigas, `confere_revogacao = true`.
4. **Testar no site** (com a conta de teste como Professor): registrar e encerrar uma crise; deve chegar ao banco. Como Responsável: revogar e reativar o consentimento; deve funcionar. Se algo falhar, rodar o bloco de reversão da migração e me avisar.
5. **Apagar a crise de teste** com `LIMPAR_CRISE_TESTE.sql`, passo a passo, e confirmar em **nova execução** (o erro de 01/12 foi ler o resultado antigo da tela).
6. **Trocar a senha da conta de teste** (risco: médio; a senha apareceu em captura de tela): entrar no site → sair → "Esqueci a senha" ou, no Supabase, Authentication → Users → a conta → Send password recovery. Usar senha nova, não reutilizada.
7. **Trocar a chave pública** (risco: baixo a médio; é pública por desenho, mas ficou no histórico): Supabase → Project Settings → API Keys → gerar nova chave publicável/anon e **desativar a antiga** → atualizar `VITE_SUPABASE_ANON_KEY` na Vercel (Settings → Environment Variables, Production) e em `app/.env` → Redeploy na Vercel → abrir o site e entrar. Se aparecer erro de chave, conferir se a variável foi salva no ambiente certo.
8. **Mesclar:** `git push -u origin auditoria/2026-12`, abrir a PR, esperar a CI verde, mesclar e conferir o deploy (abrir o site, recarregar duas vezes por causa do Service Worker).
9. **Modo avião e aparelho real:** `ROTEIRO_DEMONSTRACAO_BANCA.md`, seção 5. Registrar o resultado em `DEPLOY_VERCEL.md`.
10. **Artigo e slides:** levar `entrega_drive/Artigo_RotinaTEA_v16_proposta.pdf` à orientadora; se aprovada, subir ao Drive como v16 e mandar a v15 para a lixeira (regra do `ORGANIZACAO_DO_DRIVE.md`). Idem banner e pitch.
11. **Ensaio cronometrado** de 7 minutos, duas vezes, com o `ROTEIRO_DEMONSTRACAO_BANCA.md`.
12. **Vídeo de reserva:** o de 30/11 serve (a tela é a mesma); regravar só se quiser mostrar as correções.
13. **PDFs e vídeos** no pendrive e no Drive.

## 6. Divergências dos documentos do Drive e correção sugerida

| Documento (Drive) | Divergência | Correção |
|---|---|---|
| `Artigo_RotinaTEA_v15` (Entrega Final) | Itens 29 a 35 | Usar `entrega_drive/Artigo_RotinaTEA_v16_proposta.docx` |
| `Banner_RotinaTEA_v15` | 126 testes | `Banner_RotinaTEA_v16_proposta` |
| `Pitch_Final_RotinaTEA_v15` | 126 testes (slide 6 e notas) | `Pitch_Final_RotinaTEA_v16_proposta` |
| `RotinaTEA - Requisitos e Regras de Negocio.docx` | 126 testes; revogação "sem regra no servidor" | Regenerar do `.md` depois da mescla |
| `00_Indice_e_Historico_RotinaTEA.docx` e `Cronograma_RotinaTEA` | Números de 01/12 antes da auditoria | Regenerar depois da mescla |
| `RotinaTEA - Heuristica.docx`, `Padroes de Projeto.docx`, `Documento de Interface.docx` (17/11) | Mais antigos que os `.md` do repositório | Regenerar a partir dos `.md` |
| `Resultados_Validacao_RotinaTEA.pdf` do **repositório** | Ainda diz "teste com conta real pendente" (o do Drive já foi corrigido em 01/12) | Substituir pelo do Drive |
| Vídeos de 30/11 | Anteriores às correções de 01/12 | Opcional regravar |

## 7. Riscos remanescentes

- A migração não foi executada contra o banco; o teste confere o texto das políticas, não a execução. Mitigação: `VERIFICAR_RLS.sql` e o teste manual do passo 4.
- Nenhum teste em aparelho real nem em modo avião; nenhum teste com leitor de tela.
- O filtro da observação não reconhece nomes próprios; depende do aviso e do professor.
- Aluno sem termo de consentimento pode ter crise registrada (item 13).
- Dados baixados permanecem no navegador após sair da conta; exclusões no servidor não são refletidas.
- Validação limitada: SUS com 5 participantes, remoto; nenhuma criança; sem comitê de ética.
- Artigo v16 e mudança do objetivo a) dependem de aprovação da orientadora.
- Site de teste (`rotinatea-teste.vercel.app`) sem as correções de 01/12, com modo demonstração ligado.

## 8. Resumo

1. Ramo `auditoria/2026-12` mesclado na `main`; migração aplicada e conferida no banco em 01/12.
2. Código verde: tipos, 138 testes, lint sem erros, build e auditoria.
3. Corrigidos: rotina de um aluno aparecendo para outro; telefone e e-mail na observação enviada ao servidor.
4. RLS endurecida em migração nova (consentimento, rotinas, crise após revogação, `usuarios`), testada e reversível.
5. Scripts SQL prontos para você: verificação (só leitura) e limpeza da crise de teste.
6. A crise de teste de 01/12 foi apagada e a remoção conferida em nova consulta.
7. README, roteiro de demonstração, checklist da banca e preparação da arguição prontos.
8. 14 documentos alinhados ao código; manifesto do PWA com fonte única.
9. Artigo, banner e pitch em cópias `_v16_proposta`; v15 intactos.
10. Pendentes: chave pública, senha da conta de teste, teste em modo avião e aprovação da v16 pela orientadora.
11. Riscos principais: RLS conferida pela estrutura, não por testes automatizados contra o banco; validação pequena.
12. **Faltam 13 dias para o início da banca (14/12/2026).**
