# Organização do Drive e histórico do projeto — RotinaTEA

Atualizado em 10/12/2026. Este documento tem uma cópia no Drive, na pasta raiz do RotinaTEA (`00_Indice_e_Historico_RotinaTEA.docx`). Serve para qualquer pessoa da equipe ou da orientação achar cada documento e entender o que já foi feito.

## 1. Mapa das pastas

A pasta do projeto é organizada em quatro pastas, cada uma com um tipo de conteúdo.

| Pasta | O que guarda | Critério de uso |
|---|---|---|
| **Documentação** | Documentos de planejamento, requisitos e pesquisa | Texto de projeto: pré-projeto, cronograma, requisitos e regras, protocolo do SUS, formulário e resultados da validação |
| **Desenvolvimento** | Material técnico de modelagem e de interface | Diagramas UML, avaliação heurística, padrões de projeto, documento de interface (wireframes); o código fica no GitHub |
| **Entrega Parcial** | O que foi pedido para a etapa parcial | Relatório de revisão ABNT; a pré-banca de 22/10 não deixou arquivos próprios aqui |
| **Entrega Final** | O que a orientação pede como entrega final | Artigo final em PDF (a entrega da N2 do RotinaTEA) e o editável; banner, pitch e vídeos ficam como material de apoio |

Regra para novos arquivos: um arquivo por versão atual; ao subir uma nova versão, a anterior vai para a lixeira, para ninguém abrir o arquivo errado.

## 2. Inventário por pasta (10/12/2026)

### Documentação
| Arquivo | Conteúdo |
|---|---|
| Pré Projeto RotinaTEA.docx | Pré-projeto de agosto (registro histórico: ainda cita a API Node.js e o JWT do desenho inicial) |
| Cronograma_RotinaTEA (.docx e .pdf) | Cronograma de entregas e situação, com o cronograma final da orientação (pré-banca valendo como banca final; ata da N1 e da N2 em 14/12); atualizado em 10/12 |
| RotinaTEA - Requisitos e Regras de Negocio.docx | 12 RF, 7 RNF e 5 RN, com situação, prioridade (proposta) e matriz de rastreabilidade |
| RotinaTEA - Protocolo de Avaliacao SUS.docx | Protocolo de aplicação do SUS com educadores (aplicado remotamente em 30/11) |
| Validação do RotinaTEA (formulário) | Formulário de validação com usuários (24 respostas) |
| RotinaTEA - Resultados SUS.docx | Notas, médias, sugestões e limites da avaliação de 30/11 |
| Resultados_Validacao_RotinaTEA (.pptx e .pdf) | Apresentação dos resultados das 24 respostas e dos limites |

### Desenvolvimento
| Arquivo | Conteúdo |
|---|---|
| RotinaTEA_DiagramaCasosDeUso.pdf, RotinaTEA_DiagramaClasses.pdf, RotinaTEA_DiagramaSequencia.pdf | Diagramas UML de setembro |
| RotinaTEA_DiagramaAtividades.pdf | Diagrama de atividades do registro de crise e do envio ao servidor |
| RotinaTEA - Heuristica.docx | Avaliação heurística (Nielsen) |
| RotinaTEA - Padroes de Projeto.docx | Padrões de projeto aplicados |
| RotinaTEA - Documento de Interface.docx | Wireframes e descrição das telas |

### Entrega Parcial
| Arquivo | Conteúdo |
|---|---|
| Relatorio_ABNT_RotinaTEA.docx | Relatório de revisão do artigo conforme a ABNT e o guia de IA da orientadora |

### Entrega Final
| Arquivo | Conteúdo |
|---|---|
| Artigo_RotinaTEA_v18 (.docx e .pdf) | Versão final do artigo, entregue em PDF em 10/12: resultados da validação (24 respostas) e do SUS (5 participantes), teste em celular sem rede, critérios de correção da orientadora aplicados ([CORRECOES_ORIENTACAO_2026-12-04.md](CORRECOES_ORIENTACAO_2026-12-04.md)) e Anexo A com a situação final |
| Banner_RotinaTEA_v16 (.pptx e .pdf) | Banner de 90 × 120 cm no modelo da orientadora (não exigido depois da dispensa da banca) |
| Pitch_Final_RotinaTEA_v16 (.pptx e .pdf) | Pitch de 7 slides e 7 minutos, com o tempo de cada slide nas notas (não exigido depois da dispensa da banca) |
| pitch - RotinaTEA Web.mp4 | Vídeo curto (2:32) com o fluxo principal: plano B da apresentação |
| RotinaTEA Web.mp4 | Vídeo completo (5:07) com todas as funções: reserva para perguntas |

### Fora do Drive
Código, testes, migrações e toda a documentação em Markdown estão no GitHub: https://github.com/caiovgn-sudo/RotinaTEA. O sistema publicado está em https://rotinatea.vercel.app, e o vídeo do pitch, no YouTube (não listado): https://youtu.be/7h_UnCPRPrE.

## 3. O que foi feito (histórico por frente)

| Frente (pilar) | O que foi feito | Quando |
|---|---|---|
| Sistema (1) | Prancha visual, temporizador, registro de crise em 1 clique, painel do PEI com gráficos, formulário SUS gravado, consentimento LGPD com bloqueio ao revogar | até 29/10 |
| Interface e acessibilidade (1 e 2) | Orientação por visão, painel de sincronização, selos de envio, registro de atividades, contraste medido nos 3 modos | 28/10 |
| Banco e segurança (3) | Perfil fixado no servidor, RLS de crises e do SUS, função `resumo_sus`, dados de exemplo (7 migrações; reparo do Auth em 30/11) | 28 e 29/10 |
| Pré-banca (1) | Slides, roteiro de 7 minutos e vídeo de demonstração | 29/10 |
| Documentos de desenvolvimento (1 e 2) | Requisitos e regras, padrões de projeto, heurística, documento de interface, ODS 4 e 3, cronograma | 16 a 17/11 |
| Artigo, banner e pitch (1) | Artigo v1 a v11, banner e pitch nos modelos da orientadora, relatório ABNT | 29/10 a 24/11 |
| Validação com usuários (2 e 3) | Formulário anônimo de 7 perguntas; 24 respostas; resultados em `VALIDACAO_PRODUTO.md`; números sem comprovação (46 respostas, 85%, 92%) retirados de todos os documentos | 23 e 24/11 |
| Qualidade (2) | 146 testes em 12 arquivos (eram 126 em 24/11), integração contínua no GitHub, ESLint, auditoria de acessibilidade (axe-core e Lighthouse: acessibilidade 100 em produção após corrigir o contraste do cartão concluído) | 24/11 a 01/12 |
| Publicação (1) | Site na Vercel com deploy automático pela `main` e Supabase Auth configurado | 24/11 |
| Governança (3) | Protocolo do SUS com termo em rascunho, roteiro da banca final, plano de testes com evidências e lacunas declaradas | 24/11 |
| Vídeos de demonstração (1) | Regravação em 30/11 do vídeo completo e do vídeo curto do pitch; correção da busca de pictogramas no ARASAAC (RF11), que retornava erro 400 | 30/11 |
| Comparação com os modelos da orientadora | Diagrama de atividades, prioridades, rastreabilidade, gráficos, wireframes, referência da adaptação do SUS e Anexo A no artigo | 24/11 |
| Auditoria (1, 2 e 3) | Revisão de código, banco e documentos: dois defeitos corrigidos, políticas de acesso (RLS) endurecidas em migração aplicada e conferida no banco, crise de teste apagada | 01/12 |
| Envio sem rede (1 e 2) | Teste em modo avião em um celular: a crise não chegou ao banco; três causas corrigidas (cache do Supabase no service worker, token vencido sem rede, pendentes parados ao reabrir) e teste repetido com sucesso; mensagem de login sem conexão corrigida | 01/12 |
| Segurança (3) | Chave pública do Supabase trocada pela publishable; chaves legadas desativadas e a antiga conferida como recusada | 01/12 |
| Artigo, banner e pitch (1 e 2) | v16: cronograma até a banca enviado pela orientadora (Anexo A), 146 testes e teste em celular sem rede. v17 do artigo: critérios de correção da orientadora aplicados ([CORRECOES_ORIENTACAO_2026-12-04.md](CORRECOES_ORIENTACAO_2026-12-04.md)). v18: Anexo A e Quadro 6 com a dispensa da banca; versão final entregue em PDF | 01, 04 e 10/12 |

## 4. Substituições e remoções

- Removida a pesquisa antiga "Pesquisa: RotinaTEA" (4 respostas) da Entrega Parcial; não é usada no projeto.
- Versões anteriores do artigo (v10), do banner e do pitch, que citavam números sem comprovação, foram removidas da Entrega Final; as versões v11 as substituíram.
- Em 30/11, a v13 (questionário com 24 respostas) passou a ser a versão atual do artigo, do banner e do pitch. A v12, que trazia uma rodada do SUS depois descartada, foi retirada.
- Em 30/11, a v14 (com o SUS da rodada válida) substituiu a v13.
- Em 01/12, a v15 (126 testes e resultado do teste com conta real) substituiu a v14.
- Em 01/12, a v16 (146 testes, correções da auditoria, teste em celular sem rede e cronograma até a banca da orientação) substituiu a v15, que foi para a lixeira.
- Em 04/12, o artigo v17 (critérios de correção da orientadora aplicados) substituiu o artigo v16; banner e pitch continuam na v16.
- Em 10/12, o artigo v18 (Anexo A e Quadro 6 com a dispensa da banca; versão final em PDF) substituiu o artigo v17. A orientação informou que a pré-banca de 22/10 vale como banca final e que o RotinaTEA, fora da lista da prova oral, entrega só o artigo em PDF.

## 5. Pendências (dependem da equipe)

1. Repetir o SUS com mais educadores e observação das tarefas, se houver prazo.
2. ~~Testar a sincronização em um aparelho físico sem rede~~ feito e aprovado em 01/12/2026, depois da correção do envio.
3. ~~Trocar a chave pública do Supabase~~ feito em 01/12/2026.
4. ~~Ensaiar o pitch com o vídeo de apoio~~ não se aplica: banca dispensada em 10/12.
5. Confirmar com a orientadora se o TCC precisa submeter o protocolo ao sistema CEP/Conep (Resolução CNS nº 510/2016, art. 1º, § 1º; o artigo final (v18) registra a ausência de apreciação ética como limitação) e a prioridade dos requisitos.
6. Aplicar os comentários da orientadora ao artigo do RotinaTEA, se ela os enviar. Em 10/12, ainda não havia comentários dela para o RotinaTEA; a v18 é a versão final entregue em PDF.
7. Assinar a ata das notas N1 e N2 em 14/12, com toda a equipe em sala.
