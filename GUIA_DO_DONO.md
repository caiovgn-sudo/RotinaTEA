# Guia do dono — RotinaTEA

Para quem responde pelo projeto (Caio e Pedro). Atualizado em 30/11/2026, para a banca final. Escrito para ser lido em 10 minutos.

> **Situação em 10/12/2026:** a orientadora informou que a pré-banca de 22/10 vale como banca final e que o RotinaTEA não está na lista da prova oral. A equipe entrega apenas o artigo final em PDF (`Artigo_RotinaTEA_v18`) e assina a ata da N1 e da N2 em 14/12.

## 1. O que é, em uma frase

PWA de rotina visual para estudantes com TEA, com **registro de crise em 1 clique** que alimenta o relatório do **PEI**. O diferencial frente a Rotina Divertida, Tiimo e SymboTalk: eles organizam a rotina ou a comunicação; o RotinaTEA liga a rotina ao registro da crise e ao PEI.

TCC da FAMETRO, turma SIS231N01. Autores: Caio Victor Galvão do Nascimento e Pedro Neves Alberto. Orientadora: Profa. Luana Magalhães Leal.

## 2. Como o sistema funciona

- **Front-end:** React 18, TypeScript, Vite. PWA (vite-plugin-pwa), instalável e offline.
- **No aparelho:** IndexedDB guarda tudo. Nada depende da internet para operar.
- **Fila de sincronização:** o que foi gravado offline é enviado depois, em ordem, e só sai da fila após o servidor confirmar (RN03).
- **Nuvem:** Supabase (Postgres, Auth, RLS). Cada perfil só lê o que o RLS permite.
- **Perfis:** Responsável (nasce assim ao cadastrar), Professor, Coordenação; o Aluno usa a prancha sem login. O perfil é fixado no servidor; ninguém se promove sozinho.
- **Telas principais:** prancha visual com temporizador; crise em 1 clique; Coordenação/PEI com "Padrões observados" e relatório com gráficos; avaliação SUS (resultados agregados só para a Coordenação); 3 modos de contraste.
- **Figuras:** vêm da API do ARASAAC (precisa de internet na primeira carga).
- **Testes:** 146 em 12 arquivos (Vitest), incluindo integração do IndexedDB e da fila com um dublê do Supabase, e medição real de contraste. A integração contínua (GitHub Actions) roda tipos, testes e build a cada alteração.

## 3. Regras que não podem quebrar

- **RN01–RN05** (RN02: aluno só por código anonimizado, sem nome; RN03: gravar primeiro no aparelho e só tirar da fila após a confirmação do servidor; RN04: revogação do consentimento com confirmação).
- **LGPD:** consentimento com responsável real, IP mascarado, coleta bloqueada no aparelho se o consentimento for revogado.
- **WCAG 2.1 AA.**
- **Sem alarme sonoro e sem excesso de estímulo**, de propósito (público TEA).

Toda mudança deve dizer a qual pilar serve: 1 engenharia, 2 qualidade/testes, 3 governança/LGPD/segurança.

## 4. Estado real: o que está pronto e o que não está

| Item | Situação |
|---|---|
| Prancha, temporizador, crise em 1 clique, PEI, SUS (formulário), contraste | Implementado e testado |
| Questionário de validação com usuários | **24 respostas** (amostra de conveniência, 6 educadores); aceitação preliminar favorável; resultados em `VALIDACAO_PRODUTO.md` |
| Sincronização | Testada com dublê e testada com conta real em 30/11 e 01/12 (crise com e sem conexão simulada, SUS e consentimento); 3 defeitos corrigidos em 01/12; exemplos ocultos e leitura do servidor conferidos no site (`DEPLOY_VERCEL.md`) |
| Migrações 1 a 8 | A 2 **não estava aplicada**; corrigido no banco em 30/11 (migração 8). As demais, aplicadas até 29/10/2026 |
| Publicação na Vercel | **Feita em 24/11/2026**: https://rotinatea.vercel.app, com `VITE_MODO_DEMO=false` (só contas reais). Site URL e Redirect URLs do Supabase Auth já configurados (24/11/2026). Teste com conta real feito em 30/11 e 01/12. A demonstração da banca continua local (`npm run dev` em `app`) |
| Avaliação SUS com educadores | **Aplicada em 30/11** a 5 participantes, por formulário remoto: média 96,0 (90 a 100). Citar sempre com os limites: `RESULTADOS_SUS.md` |
| Relatório do PEI impresso em papel | Não conferido |
| Leitor de tela, tablet, axe/Lighthouse | Não testados |
| Vídeo de demonstração no YouTube | **Publicado em 30/11/2026** como não listado (pitch, 2:32): https://youtu.be/7h_UnCPRPrE |
| Chave anônima do Supabase | Apareceu no histórico do Git. É pública por definição (o RLS protege), mas deve ser **trocada** (`DEPLOY_VERCEL.md`, seção 2) |

Nunca digam à banca que a nuvem foi validada, que o SUS comprova a usabilidade em geral ou que o sistema reduz crises. As respostas honestas estão em `ROTEIRO_BANCA_FINAL.md`, seção 4.

## 5. O que fazer a seguir (ordem sugerida)

1. **SUS:** estudar os limites em `RESULTADOS_SUS.md` antes da banca, em especial a rodada descartada e os comentários repetidos.
2. ~~Trocar a chave pública do Supabase~~ feito em 01/12/2026 (`DEPLOY_VERCEL.md`, seção 2).
3. (Vercel criada e conectada ao GitHub, e Site URL e Redirect URLs do Supabase Auth já configurados: cada alteração na `main` publica sozinha.)
4. Se possível, repetir o envio sem rede em um aparelho físico e conferir a leitura a partir de um segundo aparelho (`DEPLOY_VERCEL.md`, seção 4).
5. Repetir a medição do botão de crise (RNF05) em um tablet e conferir o relatório do PEI impresso.
6. (Vídeo do pitch publicado no YouTube em 30/11: https://youtu.be/7h_UnCPRPrE.)
7. ~~Corrigir o artigo e ensaiar o pitch~~: o artigo final (v18) foi entregue em PDF em 10/12, e a banca foi dispensada. Falta assinar a ata da N1 e da N2 em 14/12.

## 6. Onde está cada coisa

Repositório: https://github.com/caiovgn-sudo/RotinaTEA (raiz Git em `docs`; o app fica em `docs/app`).

| Documento | Para quê |
|---|---|
| `README.md`, `ARQUITETURA_ENGENHARIA.md` | Visão geral e arquitetura |
| `desenvolvimento/` | Requisitos e regras, padrões de projeto, avaliação heurística, documento de interface |
| `PLANO_TESTES_QUALIDADE.md`, `CHECKLIST.md` (histórico de 26/10) | Pilar 2 |
| `GOVERNANCA_SERVICOS_METAS.md`, `PROCESSOS_FLUXOS.md` | Pilar 3 |
| `VALIDACAO_PRODUTO.md`, `PROTOCOLO_AVALIACAO_SUS.md` | Evidência com usuários e preparo do SUS |
| `DIRETRIZES_UX_ACESSIBILIDADE.md`, `MELHORIAS_UX_2026-10.md` | UX e acessibilidade |
| `DEPLOY_VERCEL.md` | Publicação e teste com conta real |
| `BACKLOG.md`, `PLANEJAMENTO.md`, `CRONOGRAMA.md` | O que falta e quando |
| `ROTEIRO_BANCA_FINAL.md` | Apresentação de 7 minutos, demo e perguntas |
| `app/supabase/migrations/` | As 9 migrações, em ordem (a 9.ª aplicada em 01/12/2026) |

Arquivos do TCC (Drive, pasta Entrega Final): `Artigo_RotinaTEA_v18` (versão final entregue em PDF), `Banner_RotinaTEA_v16` e `Pitch_Final_RotinaTEA_v16` (.pptx e .pdf), além de `pitch - RotinaTEA Web.mp4` (2:32, plano B da apresentação) e `RotinaTEA Web.mp4` (5:07, completo). No repositório há duas peças históricas de setembro, o pré-projeto (`RotinaTEA PréProjeto TCC.docx`) e o primeiro deck (`RotinaTEA-ApresentaçãoSlide TCC.pptx`), que ainda citam a API Node.js e o JWT do desenho inicial; valem como registro, não como versão atual.

## 7. Pontos que só vocês podem resolver

- **TCLE:** o texto do `PROTOCOLO_AVALIACAO_SUS.md` é um rascunho, não aprovado. O artigo não afirma aprovação por comitê; mantenham assim até confirmar.
- **Declaração de uso de IA:** confirmem a distribuição das finalidades entre as ferramentas.
- **Banca:** dispensada em 10/12 (a pré-banca de 22/10 vale como banca final); ata da N1 e da N2 em 14/12.
- **Comentários da orientadora:** dependem dela.

## 8. Rotina de trabalho com o código

- Um commit por etapa, mensagem em português; commitar antes de mudanças grandes.
- Antes de qualquer entrega: `npx tsc --noEmit`, `npm test` e `npm run build` em `docs/app`.
- A pasta `.claude/` não deve ir para o Git.

## 9. Se perguntarem na banca

- "Foi testado com educadores?" Sim, de forma inicial: 5 participantes responderam ao SUS remotamente (média 96,0). Amostra pequena e de conveniência, sem observação das tarefas; uma primeira rodada foi descartada.
- "A nuvem funciona?" O envio funcionou com conta real: crise (com e sem conexão simulada), SUS e consentimento. A leitura das crises de outros aparelhos foi implementada em 01/12 e conferida no site com um registro inserido direto no banco; falta testar com um segundo aparelho e sem rede.
- "Diagnostica ou prevê crise?" Não. São contagens simples, com aviso quando há menos de 5 crises.
- "E sem internet?" Funciona; envia depois, em ordem.
