# Roteiro de demonstração na banca — RotinaTEA

> **Situação em 10/12/2026:** a orientadora informou que a pré-banca de 22/10 vale como banca final e que o RotinaTEA não está na lista da prova oral. A equipe entrega apenas o artigo final em PDF (`Artigo_RotinaTEA_v18`) e assina a ata da N1 e da N2 em 14/12. Este roteiro fica como registro.

Banca final: **14 a 16/12/2026**, pitch de 7 minutos seguido de arguição. Este roteiro cobre a parte do sistema rodando. A fala completa, slide a slide, está em [ROTEIRO_BANCA_FINAL.md](ROTEIRO_BANCA_FINAL.md); as perguntas prováveis, em [PREPARACAO_ARGUICAO.md](PREPARACAO_ARGUICAO.md). Pilares: 1 (o sistema funciona), 2 (é verificável) e 3 (dados fictícios e anonimizados).

## 1. Qual versão usar

| Opção | Quando | Por quê |
|---|---|---|
| **A. Local, modo demonstração (recomendada)** | Sempre que possível | Abre as quatro visões sem senha, com dados fictícios de exemplo (alunos ALN-8921 e ALN-4412, 6 cartões e 2 crises antigas) e o simulador de queda de conexão. Nada vai ao servidor. Funciona sem internet depois de aberta uma vez |
| B. Site publicado, conta real | Se pedirem "o sistema no ar" | https://rotinatea.vercel.app tem o modo demonstração **desligado** (`VITE_MODO_DEMO=false`). Mostra só a visão do perfil da conta, e as crises de exemplo ficam ocultas: o painel do PEI aparece quase vazio |
| C. Vídeo de reserva | Se o computador ou a rede falharem | `pitch - RotinaTEA Web.mp4` (2:32) no pendrive; cópia em https://youtu.be/7h_UnCPRPrE. Gravado em 30/11, antes das correções de 01/12 (a tela é a mesma) |

### Como deixar a opção A pronta (no computador da apresentação)

```bash
cd app
npm ci
npm run build
npm run preview      # http://localhost:4173
```

Abra http://localhost:4173 **com internet uma vez** e recarregue a página: o Service Worker guarda o aplicativo. A partir daí ele abre mesmo sem rede. Os pictogramas do ARASAAC baixados pela busca e a fonte Lexend dependem de internet; os 6 cartões de exemplo usam figuras embutidas e funcionam offline. O `app/.env` é obrigatório (sem ele a tela fica em branco). Use o `.env` do projeto ou, só para a demonstração, valores de exemplo: `VITE_SUPABASE_URL=https://exemplo.supabase.co` e qualquer texto em `VITE_SUPABASE_ANON_KEY`.

### Como preparar a opção B (conta real com dados de exemplo)

1. A conta precisa estar cadastrada e com e-mail confirmado no site.
2. No SQL Editor do Supabase, o administrador define o perfil e vincula a conta aos alunos de exemplo (passos em [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md), seção 4). Exemplo: perfil `PROFESSOR` e `select public.vincular_conta_aos_exemplos('<e-mail da conta>');`.
3. Entre no site antes da banca, abra a visão do perfil e registre uma crise de teste para o painel não ficar vazio. Apague depois, se for o caso, com um script como [supabase/scripts/LIMPAR_CRISE_TESTE.sql](supabase/scripts/LIMPAR_CRISE_TESTE.sql) adaptado.
4. Não digite a senha na frente do projetor; entre antes.

## 2. Roteiro cronometrado (7 minutos no total; 2 min 30 s de sistema)

| Tempo | Quem | Tela | Fazer | Dizer |
|---|---|---|---|---|
| 0:00–0:15 | C | Capa | — | Nome, curso, orientadora, a frase do projeto |
| 0:15–1:15 | C | Slide do problema | — | Registro manual e tardio de crises; PEI sem dados (Silva e Camargo, 2021) |
| 1:15–2:00 | P | Slide da solução | — | Prancha e temporizador; crise em 1 clique; painel anonimizado |
| **2:00–2:15** | C | Sistema: Entrar → Demonstração → **Professor** | Entrar | "Dados fictícios; o aluno aparece só pelo código ALN-8921" |
| **2:15–2:50** | C | Visão **Aluno** | Mostrar o temporizador (Iniciar e pausar) e arrastar um cartão para concluir | "Sem alarme sonoro, de propósito. Também funciona por teclado" |
| **2:50–3:30** | P | Visão **Professor** | Clicar no **simulador de queda de conexão**; **Iniciar registro de crise**; esperar 5 s; **Encerrar**; pular a observação; mostrar o selo "Salva só neste aparelho" e o painel de sincronização; restabelecer a conexão | "Sem internet o registro fica no aparelho; a duração sai dos horários, o professor não digita nada na hora" |
| **3:30–4:15** | P | Visão **Coordenação / PEI** | Mostrar indicadores, gráficos por dia, faixa de horário e dia da semana; abrir o relatório | "Com menos de 5 crises o sistema avisa que são poucos dados; não há diagnóstico nem previsão" |
| **4:15–4:30** | C | Cabeçalho | Trocar o contraste para Amarelo/Preto e voltar; mostrar a visão **Responsável** (termo e revogação) | "Três modos de contraste; o responsável pode revogar o consentimento" |
| 4:30–5:15 | P | Slide de tecnologias | — | IndexedDB primeiro, Supabase depois; RLS por perfil |
| 5:15–6:00 | P | Slide de resultados | — | **146 testes**; 11 de 12 requisitos; ~10 ms (medição preliminar); 24 respostas no questionário; SUS 96,0 com **5 participantes**, remoto. Dizer que a amostra é pequena |
| 6:00–6:30 | C | Encerramento | — | Retomar o problema; agradecer |

Se algo travar, dizer "vou mostrar pelo vídeo" e abrir o vídeo curto, sem tentar consertar ao vivo.

**Atenção:** os slides v16 citam **146 testes**, o mesmo número do repositório em 01/12/2026.

## 3. Plano B se a internet cair

1. A opção A já funciona offline se foi aberta uma vez antes. Não feche a aba.
2. Se o `npm run preview` não estiver rodando, rode-o (não precisa de internet).
3. Se o computador falhar, use o vídeo do pendrive.
4. Não use o site publicado sem internet: ele só abre offline se já tiver sido aberto naquele navegador.

## 4. Lista dos 30 minutos antes

- [ ] Projetor ligado, resolução conferida, zoom do navegador entre 110% e 125%.
- [ ] Som: o sistema não usa som; o vídeo de reserva tem áudio, testar a saída.
- [ ] Internet testada (rede da sala e roteador do celular como reserva).
- [ ] `npm run preview` rodando; http://localhost:4173 aberto, **recarregado uma vez**.
- [ ] Já em Entrar → Demonstração → Professor; visão do Aluno aberta para começar.
- [ ] Simulador de conexão em "online" (botão no cabeçalho).
- [ ] Outras abas, notificações e mensagens fechadas.
- [ ] Slides v16 (.pptx e PDF) abertos; vídeo `pitch - RotinaTEA Web.mp4` pronto em outra janela.
- [ ] Pendrive com: PDFs do artigo, banner e slides, os dois vídeos e uma cópia do repositório.
- [ ] Mesmos arquivos acessíveis na nuvem (Drive, pasta Entrega Final).
- [ ] Banner impresso.

## 5. Roteiro de teste manual em modo avião e em aparelho real (antes da banca)

Não reproduzido nesta auditoria (exige aparelho). Na versão local, em 01/12, foi conferido: o aplicativo abre pelo Service Worker com o servidor desligado, registra a crise com a rede bloqueada e avisa ao voltar a conexão.

1. No celular ou tablet, com internet, abra https://rotinatea.vercel.app, entre com a conta de teste (Professor) e recarregue a página uma vez.
2. Instale o aplicativo (Chrome: menu ⋮ → "Instalar app"; Safari: Compartilhar → "Adicionar à Tela de Início").
3. Ligue o **modo avião**. Feche e abra o aplicativo instalado. Esperado: abre e mantém a sessão.
4. Registre uma crise. Esperado: selo "Salva só neste aparelho" e 1 item no painel de sincronização.
5. Desligue o modo avião. Esperado: aviso de conexão restabelecida, selo "Enviada ao servidor" e fila vazia.
6. Confira no SQL Editor que a crise chegou e apague-a depois.
7. Anote o resultado em [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md) (data, aparelho, navegador, o que aconteceu).
