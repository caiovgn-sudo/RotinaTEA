# Checklist de entrega para a banca final — RotinaTEA

Estado real em 10/12/2026. Em 10/12, a orientadora informou que a pré-banca de 22/10 vale como banca final; o RotinaTEA não está na lista da prova oral e entrega apenas o artigo final em PDF. A ata da N1 e da N2 é assinada em 14/12, com toda a equipe em sala. Itens espelham o checklist da orientadora (artigo, produto e materiais); o texto original do checklist dela não está no repositório, então a lista segue as exigências repassadas pela equipe. Estados: **FEITO**, **PARCIAL**, **PENDENTE** e **NÃO SE APLICA**.

## 1. Artigo

No Drive (Entrega Final), desde 10/12/2026: `Artigo_RotinaTEA`, a versão final entregue em PDF; as versões anteriores foram para a lixeira. Cópia em `entrega_drive/Artigo_RotinaTEA.docx` e `.pdf` (43 páginas), com as correções da auditoria, os 146 testes, o teste em celular sem rede, os critérios de correção da orientadora aplicados e o Anexo A com a situação final (banca dispensada) ([CORRECOES_ORIENTACAO_2026-12-04.md](CORRECOES_ORIENTACAO_2026-12-04.md)).

| Item | Estado | Onde | O que falta |
|---|---|---|---|
| Introdução com contexto, problema e objetivos (geral e 5 específicos) | FEITO | Seções 1.1 a 1.5 | — |
| Fundamentação (TEA, WCAG, LGPD, tecnologias, sistemas semelhantes) | FEITO | Cap. 2 | — |
| Metodologia completa, com os 3 pilares e o PDCA | FEITO | Seções 3.1 a 3.4 (pilares e PDCA na 3.2) | — |
| Requisitos, regras, priorização e rastreabilidade | FEITO | Quadros 2 a 5 | Versão final: situação do Quadro 2 com data de 01/12 |
| Diagramas UML | PARCIAL | Figuras 1 a 4 | Versão anterior diz "três diagramas" e mostra quatro; versão final corrige para quatro, **inclusive no objetivo a)** — confirmar com a orientadora se o objetivo pode mudar |
| Resultados com as telas descritas | FEITO | Seção 4.3, Figuras 6 a 11 | — |
| Considerações finais respondendo a cada objetivo | FEITO | Cap. 5 responde a) a e) um por um | — |
| Resumo NBR 6028 (um parágrafo, sem citações, palavras-chave) | FEITO | 249 palavras; dentro de 100 a 250 (artigo) e de 150 a 500 (trabalho acadêmico) | Conferir a voz: usa "Trata-se", "Conclui-se" (aceito pela norma, que recomenda voz ativa e 3.ª pessoa) |
| Abstract equivalente e keywords | FEITO | 229 palavras | — |
| Citações e referências (NBR 10520 e 6023) | FEITO | 20 referências; todas citadas, nenhuma citação sem referência (conferência automática) | Versão final acrescenta o ano em "heurísticas de Nielsen (1993)" |
| Declaração de uso de IA depois das referências | PARCIAL | Versão anterior: existe, mas depois do Anexo A | Versão final: movida para logo depois das Referências e ampliada (auditoria de 01/12; responsabilidade dos autores) |
| Formatação ABNT | FEITO (conferido) | A4; margens 3/2/2/3 cm; Times New Roman 12; espaçamento 1,5; recuo de 1,25 cm; justificado; legendas "Quadro/Figura/Tabela/Gráfico n — título" acima e fonte abaixo | Sem sumário (a NBR 6022 não o exige em artigo; confirmar o modelo da orientadora). Ortografia: "A Quadro 1" corrigido na versão final |
| Números coerentes com o código | FEITO | Versão anterior: 126 testes; banco descrito com fila e gatilho que não existem | Versão final: 146 testes em 12 arquivos; banco descrito como é |
| Limitações honestas (SUS com 5, remoto; sem comitê de ética) | FEITO | Seções 3.4 e 4.8; cap. 5 | — |
| Cruzamento tarefas × gatilhos e cadastro pela Coordenação | PARCIAL | Versão anterior afirma o cruzamento (1.5 e 2.5) e o cadastro (3.2.4) | Versão final declara que o cruzamento automático não foi implementado e que o cadastro é feito por administrador |
| Nome da orientadora | PENDENTE | Versão anterior: "Profa. Luana Magalhães Leal" | Confirmar se deve constar a titulação (MBA) |
| Comentários da orientadora aplicados | PARCIAL | Versão final: cronograma até a banca no Quadro A1 e na semana 14 do Quadro 6. Versão final: critérios de correção da orientadora conferidos e aplicados ao RotinaTEA ([CORRECOES_ORIENTACAO_2026-12-04.md](CORRECOES_ORIENTACAO_2026-12-04.md)). Versão final: Anexo A e Quadro 6 com a dispensa da banca | Nenhum comentário próprio do RotinaTEA chegou até 10/12; confirmar a questão do comitê de ética |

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
| Roteiro de demonstração | FEITO | `ROTEIRO_DEMONSTRACAO_BANCA.md` | Não se aplica: banca dispensada em 10/12 |

## 3. Entrega final e materiais da banca (banca dispensada em 10/12)

| Item | Estado | O que falta |
|---|---|---|
| Slides (.pptx e PDF) | NÃO SE APLICA | `Pitch_Final_RotinaTEA` fica no Drive como registro; não há apresentação |
| Banner impresso (90 × 120 cm) | NÃO SE APLICA | Não precisa imprimir; `Banner_RotinaTEA` fica no Drive como registro |
| Artigo final (PDF) | FEITO | `Artigo_RotinaTEA.pdf` no Drive (Entrega Final) desde 10/12: é a entrega da N2 do RotinaTEA |
| Vídeo de reserva | NÃO SE APLICA | Os vídeos de 30/11 ficam no Drive como registro |
| Pendrive (PDFs, vídeos, cópia do repositório) | NÃO SE APLICA | — |
| Cópia na nuvem | FEITO | Drive, Entrega Final |
| Ensaio cronometrado de 7 minutos | NÃO SE APLICA | Não há apresentação |
| Respostas da arguição | FEITO | `PREPARACAO_ARGUICAO.md` (sem arguição para o RotinaTEA; fica como apoio) |
| Assinatura da ata da N1 e da N2 | PENDENTE | 14/12, com toda a equipe em sala |
