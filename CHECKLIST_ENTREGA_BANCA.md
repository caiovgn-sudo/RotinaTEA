# Checklist de entrega para a banca final — RotinaTEA

Estado real em 01/12/2026, depois da auditoria (mesclada) e da v16 final do artigo. Banca: 14 a 16/12/2026. Itens espelham o checklist da orientadora (artigo, produto e materiais); o texto original do checklist dela não está no repositório, então a lista segue as exigências repassadas pela equipe. Estados: **FEITO**, **PARCIAL**, **PENDENTE**.

## 1. Artigo

No Drive (Entrega Final), desde 04/12/2026: `Artigo_RotinaTEA_v17`; a v16 foi para a lixeira. Cópia em `entrega_drive/Artigo_RotinaTEA_v17.docx` e `.pdf` (43 páginas), com as correções da auditoria, os 146 testes, o teste em celular sem rede, o cronograma até a banca enviado pela orientadora (Quadro A1) e os critérios de correção da orientadora aplicados ([CORRECOES_ORIENTACAO_2026-12-04.md](CORRECOES_ORIENTACAO_2026-12-04.md)). A v15 original continua em `entrega_drive/`.

| Item | Estado | Onde | O que falta |
|---|---|---|---|
| Introdução com contexto, problema e objetivos (geral e 5 específicos) | FEITO | Seções 1.1 a 1.5 | — |
| Fundamentação (TEA, WCAG, LGPD, tecnologias, sistemas semelhantes) | FEITO | Cap. 2 | — |
| Metodologia completa, com os 3 pilares e o PDCA | FEITO | Seções 3.1 a 3.4 (pilares e PDCA na 3.2) | — |
| Requisitos, regras, priorização e rastreabilidade | FEITO | Quadros 2 a 5 | v16: situação do Quadro 2 com data de 01/12 |
| Diagramas UML | PARCIAL | Figuras 1 a 4 | v15 diz "três diagramas" e mostra quatro; v16 corrige para quatro, **inclusive no objetivo a)** — confirmar com a orientadora se o objetivo pode mudar |
| Resultados com as telas descritas | FEITO | Seção 4.3, Figuras 6 a 11 | — |
| Considerações finais respondendo a cada objetivo | FEITO | Cap. 5 responde a) a e) um por um | — |
| Resumo NBR 6028 (um parágrafo, sem citações, palavras-chave) | FEITO | 249 palavras; dentro de 100 a 250 (artigo) e de 150 a 500 (trabalho acadêmico) | Conferir a voz: usa "Trata-se", "Conclui-se" (aceito pela norma, que recomenda voz ativa e 3.ª pessoa) |
| Abstract equivalente e keywords | FEITO | 229 palavras | — |
| Citações e referências (NBR 10520 e 6023) | FEITO | 20 referências; todas citadas, nenhuma citação sem referência (conferência automática) | v16 acrescenta o ano em "heurísticas de Nielsen (1993)" |
| Declaração de uso de IA depois das referências | PARCIAL | v15: existe, mas depois do Anexo A | v16: movida para logo depois das Referências e ampliada (auditoria de 01/12; responsabilidade dos autores) |
| Formatação ABNT | FEITO (conferido) | A4; margens 3/2/2/3 cm; Times New Roman 12; espaçamento 1,5; recuo de 1,25 cm; justificado; legendas "Quadro/Figura/Tabela/Gráfico n — título" acima e fonte abaixo | Sem sumário (a NBR 6022 não o exige em artigo; confirmar o modelo da orientadora). Ortografia: "A Quadro 1" corrigido na v16 |
| Números coerentes com o código | FEITO (v16) | v15: 126 testes; banco descrito com fila e gatilho que não existem | v16: 146 testes em 12 arquivos; banco descrito como é |
| Limitações honestas (SUS com 5, remoto; sem comitê de ética) | FEITO | Seções 3.4 e 4.8; cap. 5 | — |
| Cruzamento tarefas × gatilhos e cadastro pela Coordenação | PARCIAL | v15 afirma o cruzamento (1.5 e 2.5) e o cadastro (3.2.4) | v16 declara que o cruzamento automático não foi implementado e que o cadastro é feito por administrador |
| Nome da orientadora | PENDENTE | v15: "Profa. Luana Magalhães Leal" | Confirmar se deve constar a titulação (MBA) |
| Comentários da orientadora aplicados | PARCIAL | v16: cronograma até a banca no Quadro A1 e na semana 14 do Quadro 6. v17: critérios dos 41 comentários dela no artigo do AgroNexo conferidos e aplicados ao RotinaTEA ([CORRECOES_ORIENTACAO_2026-12-04.md](CORRECOES_ORIENTACAO_2026-12-04.md)) | Aguardando comentários próprios do RotinaTEA; confirmar a questão do comitê de ética |

## 2. Produto

| Item | Estado | Onde | O que falta |
|---|---|---|---|
| README personalizado (descrição, pilares, stack, instalação, variáveis, scripts, testes, link, estrutura, autores) | FEITO | `README.md` | — |
| Sistema roda com dados de exemplo | FEITO | Modo demonstração local; seed no IndexedDB | — |
| Funciona sem internet | FEITO | Celular Android em modo avião (01/12): abre sem rede, registra a crise e a envia ao religar; aprovado depois da correção do envio (`DEPLOY_VERCEL.md`) | Só um aparelho e um navegador testados |
| PWA instalável | PARCIAL | Manifesto único (nome, `start_url`, `display: standalone`, ícones 192 e 512) e Service Worker | Instalar em um aparelho e registrar |
| Sistema publicado | FEITO | https://rotinatea.vercel.app | — |
| Segurança do banco (RLS) | FEITO | Migração `20261201000001` aplicada e conferida em 01/12 (`supabase/scripts/VERIFICAR_RLS.sql`) | — |
| Dados de teste removidos do banco | FEITO | Crise de teste apagada em 01/12; nova consulta confirmou 0 crises | — |
| Chave pública e senha da conta de teste | FEITO | Chave publishable em uso desde 01/12; chaves legadas desativadas e a antiga recusada (`DEPLOY_VERCEL.md`, seção 2) | Senha mantida por decisão da equipe |
| Testes, lint, tipos e build verdes | FEITO | 146 testes, 0 erros de lint, build ok | — |
| Roteiro de demonstração | FEITO | `ROTEIRO_DEMONSTRACAO_BANCA.md` | Ensaiar |

## 3. Materiais para levar à banca

| Item | Estado | O que falta |
|---|---|---|
| Slides (.pptx e PDF) | FEITO | `Pitch_Final_RotinaTEA_v16` (146 testes) no Drive desde 01/12 |
| Banner impresso (90 × 120 cm) | PENDENTE | Imprimir a partir de `Banner_RotinaTEA_v16.pdf` |
| Artigo final (PDF) | PARCIAL | v17 no Drive desde 04/12; falta a revisão da orientadora |
| Vídeo de reserva | PARCIAL | `pitch - RotinaTEA Web.mp4` (2:32) de 30/11; regravar só se quiser mostrar as correções de 01/12 |
| Pendrive (PDFs, vídeos, cópia do repositório) | PENDENTE | Montar |
| Cópia na nuvem | FEITO | Drive, Entrega Final |
| Ensaio cronometrado de 7 minutos | PENDENTE | Duas execuções completas; alvo 6:30 |
| Respostas da arguição | FEITO | `PREPARACAO_ARGUICAO.md` |
