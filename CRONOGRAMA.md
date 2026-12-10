# Cronograma de Entregas — RotinaTEA (atualizado em 10/12/2026)

**Trabalho de Conclusão de Curso** · Sistemas de Informação · CEUNI FAMETRO · turma SIS231N01 · Manaus – AM
**Autores:** Caio Victor Galvão do Nascimento e Pedro Neves Alberto · **Orientadora:** Profa. Luana Magalhães Leal

> **Como ler.** A coluna "Data" repete as datas do cronograma da disciplina (turma noturna). A coluna "Situação" registra o que a equipe de fato entregou, com a data do arquivo no Drive quando há. As etapas finais seguem o **cronograma até a banca enviado pela orientadora** em 01/12/2026, com o **ajuste de 10/12**: a pré-banca de 22/10 passou a valer como banca final, e o RotinaTEA, que não está na lista da prova oral, entrega apenas o artigo em PDF.

---

## 1. Cronograma

| Atividade | Data | Situação | Observação |
|---|---|---|---|
| Ideação, base e planejamento | 10/08 | Concluída | Tema aprovado; alinhamento aos eixos em `RotinaTEA - Alinhamento aos Eixos ENADE` |
| Pré-projeto | 17/08 | Concluída | `Pré Projeto RotinaTEA.docx` (Documentação) |
| Requisitos, regras de negócio e 3 sistemas semelhantes | 24/08 | Concluída | 12 RF, 7 RNF e 5 RN; correlatos: Rotina Divertida, Tiimo e SymboTalk |
| Questionário de validação da ideia (setembro) | Set. | Concluída | Aplicado em setembro para validar a ideia e orientar o levantamento de requisitos; o artigo usa os resultados da validação do produto de novembro (24 respostas), abaixo |
| Modelagem UML, arquitetura e testes (Eixo 2) | 07/09 | Concluída | Casos de uso, classes e sequência (21/09); arquitetura e plano de testes no repositório |
| Apresentação da ideia — Eixos 2 e 3 | 14/09 | Concluída | Apresentação RotinaTEA no Drive, alinhada aos Eixos 2 e 3 |
| Resultados da pesquisa, front end e acessibilidade | 21/09 | Concluída | Prancha, temporizador e painel do PEI; contraste medido (WCAG 2.1 AA) |
| Escrita do artigo | 28/09 | Concluída | Versão inicial de 14/10; versão atual: `Artigo_RotinaTEA_v18` |
| Entrega do artigo (Introdução, Referencial, Metodologia e referências ABNT) | 05/10 | Concluída | Normas NBR 6022, 6028, 10520 e 6023 revisadas |
| Artigo e back end funcional, página principal | 13/10 | Concluída | Supabase com autenticação e RLS (migrações aplicadas em 28/10/2026) |
| Back end para a pré-banca, conforme os requisitos funcionais | 19/10 | Concluída | 11 dos 12 RF implementados; envio à nuvem parcial |
| Pré-banca: slides e produto parcial | 22/10 | Concluída | Slides e vídeo no Drive, arquivos de 29/10/2026; passou a valer como banca final (orientação de 10/12) |
| Documentos de desenvolvimento (requisitos, padrões, heurística e interface) | — | Concluída | Entre 16 e 17/11/2026; repositório no GitHub |
| Artigo, banner e slides na pasta Entrega Final | 23/11 | Concluída | Entregues em 23/11/2026 |
| Teste de validação do produto (questionário de 7 perguntas, mínimo de 20 respostas) | Nov. | Concluída | 24 respostas no formulário de validação; resultados em `VALIDACAO_PRODUTO.md` e no artigo (seção 4.1) |
| Avaliação de usabilidade com educadores (SUS) | 24/11 a 30/11 | Concluída | Aplicação remota em 30/11 a 5 participantes: média 96,0 (90 a 100), acima da meta de 68; limites em `RESULTADOS_SUS.md` |
| Semana 1: fechar o artigo (resultados, considerações finais e resumo) e congelar o produto | 30/11 a 04/12 | Concluída | Artigo completo para revisão: v17 no Drive em 04/12, com os critérios de correção da orientadora aplicados; produto congelado (só correção de erros) |
| Publicação (Vercel) | 24/11 | Concluída | https://rotinatea.vercel.app, publicada pela CLI em 24/11/2026, com o modo de demonstração desligado |
| Teste de envio à nuvem com conta real | 08/12 a 14/12 | Concluída | Em 30/11 e 01/12: crise com e sem conexão simulada, SUS e consentimento confirmados no servidor; 3 defeitos corrigidos em 01/12; em 01/12, teste em modo avião em um celular aprovado depois da correção do envio (`DEPLOY_VERCEL.md`) |
| Semana 2: ajustar a revisão e fechar a versão final do artigo | 07/12 a 11/12 | Concluída | Versão final do artigo em PDF (`Artigo_RotinaTEA_v18`) no Drive em 10/12; é a entrega da N2 do RotinaTEA |
| Revisão geral, protocolo do SUS e roteiro da banca (24/11) | 24/11 | Concluída | `PROTOCOLO_AVALIACAO_SUS.md`, `ROTEIRO_BANCA_FINAL.md`, integração contínua e correção de documentos desatualizados |
| Banca final e prova oral | 14/12 a 16/12 | Dispensada | A pré-banca de 22/10 valeu como banca final; o RotinaTEA não está na lista da prova oral e entrega apenas o artigo em PDF (orientação de 10/12) |
| Assinatura da ata das notas N1 e N2 | 14/12 | Pendente | Presença de toda a equipe em sala, para a orientadora lançar as notas |

## 2. Alinhamento aos 5 eixos (situação atual)

| Eixo | Aplicação no RotinaTEA | Evidência |
|---|---|---|
| 1. Tecnologia e desenvolvimento de software | Engenharia de requisitos, UML, PWA em React e TypeScript, persistência local em IndexedDB e banco remoto no Supabase (PostgreSQL) | `REQUISITOS_E_REGRAS_DE_NEGOCIO.md`, diagramas, 146 testes automatizados |
| 2. IHC e UX/UI | Interface de baixa carga sensorial, WCAG 2.1 AA, três modos de contraste, avaliação heurística e SUS | `DOCUMENTO_DE_INTERFACE.md`, `AVALIACAO_HEURISTICA.md`; `RESULTADOS_SUS.md` |
| 3. Dados, inteligência e infraestrutura | Painel do PEI com gráficos, autenticação e controle de acesso por perfil (RLS), LGPD, nuvem | Painel do PEI; migrações do Supabase |
| 4. Gestão, negócios e governança de TI | Registro de crise em 1 clique, relatório do PEI, governança enxuta inspirada no ITIL | `GOVERNANCA_SERVICOS_METAS.md`, `PROCESSOS_FLUXOS.md` |
| 5. Ética, sustentabilidade e sociedade | ODS 4 (principal) e ODS 3 (complementar); anonimização na origem e consentimento revogável | Artigo (introdução); `ConsentimentoLGPD.tsx` |

> **Correções em relação ao cronograma de 02/09/2026:** a arquitetura deixou de usar uma API própria em Node.js com JWT e passou a usar o Supabase (Auth e RLS), e o ODS 10 foi substituído pelo ODS 3, que consta na lista de ODS indicada para SIS.

## 3. Riscos e pendências

- **Validação com usuários:** a meta de 20 respostas foi atingida (24), mas a amostra é de conveniência, com 6 educadores, 3 adultos no espectro, 8 responsáveis e 7 de outras áreas, e sem observação das tarefas. Os resultados indicam aceitação preliminar e não permitem generalizar. O SUS foi aplicado depois, em 30/11, a 5 participantes (`RESULTADOS_SUS.md`).
- **Nuvem:** envio testado com dublê e com conta real (30/11 e 01/12); teste em modo avião em um celular aprovado em 01/12, depois da correção do envio; falta testar em outros aparelhos e navegadores. A publicação na Vercel foi feita em 24/11/2026.
- **Desempenho (RNF05):** há uma medição preliminar (cerca de 10 ms), a ser repetida em tablet com o sistema publicado.
- **Comentários do artigo:** até 10/12, a orientadora não lançou comentários ao RotinaTEA; os critérios de correção dela foram aplicados na v17, e a v18 é a versão final entregue em PDF ([CORRECOES_ORIENTACAO_2026-12-04.md](CORRECOES_ORIENTACAO_2026-12-04.md)). Falta confirmar se o TCC precisa submeter o protocolo ao comitê de ética (Resolução CNS nº 510/2016, art. 1º, § 1º).
- **Ata:** assinatura das notas N1 e N2 em 14/12, com toda a equipe presente em sala.
