# Links do Projeto RotinaTEA

> **Atualizado em:** 2026-12-01  
> O histórico de commits está em https://github.com/caiovgn-sudo/RotinaTEA/commits/main (o hash do último commit muda a cada alteração).

---

## 📝 Formulário de validação com usuários

- **Link para responder:** https://docs.google.com/forms/d/e/1FAIpQLSe02Xo4ayIbSc9KratR8kRrja6A1Z6JgDZxpxvxkq63cbyFbA/viewform
- **Situação:** 24 respostas; resultados em [VALIDACAO_PRODUTO.md](VALIDACAO_PRODUTO.md).

---

## ▶️ Vídeo no YouTube

- **Pitch (2:32):** https://youtu.be/7h_UnCPRPrE (não listado, publicado em 30/11/2026). O vídeo completo (5:07) está só no Drive.

---

## 📁 Pasta do Drive (Entrega Final)

Arquivos atuais: `Artigo_RotinaTEA_v18` (.docx e .pdf, versão final entregue em PDF em 10/12), `Banner_RotinaTEA_v16` (.pptx e .pdf), `Pitch_Final_RotinaTEA_v16` (.pptx e .pdf), `pitch - RotinaTEA Web.mp4` (2:32, plano B do pitch) e `RotinaTEA Web.mp4` (5:07, completo). Documentação: requisitos, padrões de projeto, heurística, interface, cronograma, relatório ABNT, pré-projeto e o formulário de validação. Versões antigas, com números sem comprovação, foram removidas em 24/11/2026.

---

## 📦 Repositório GitHub ✅ **CONFIRMADO**

- **URL:** https://github.com/caiovgn-sudo/RotinaTEA
- **Branch principal:** `main`
- **Integração contínua:** `.github/workflows/ci.yml` (tipos, testes, build e auditoria de produção a cada push e pull request)

---

## 🌐 Site Publicado na Vercel ✅ **PUBLICADO EM 24/11/2026**

- **URL de Produção:** https://rotinatea.vercel.app (projeto `rotinatea`, time `RotinaTEA`, plano Hobby)
- **Como foi publicado:** pela CLI da Vercel, a partir de `docs/app`, com as variáveis de produção abaixo e `VITE_MODO_DEMO=false` (só contas reais; sem login de demonstração).
- **Conferido:** a página carrega, o manifesto e o service worker estão presentes e o console não acusa erros. **Conferido em 30/11 e 01/12:** cadastro, login e envio de crise, SUS e consentimento com conta real, com queda de conexão simulada. **Não conferido:** aparelho sem rede e instalação do PWA em aparelho.
- **Deploy automático:** o repositório do GitHub está conectado ao projeto (branch de produção `main`; as outras branches e PRs geram previews). O **Root Directory** do projeto é `app`, porque a raiz do Git é `docs`. Conferido em 24/11/2026 com um redeploy a partir da `main`.
- **Supabase Auth (24/11/2026):** Site URL definido como `https://rotinatea.vercel.app`; Redirect URLs `https://rotinatea.vercel.app/**` e `http://localhost:5173/**` (desenvolvimento).
- **Pendências:** nenhuma destas duas: a chave pública foi trocada e o teste em celular sem rede foi aprovado em 01/12/2026 (`DEPLOY_VERCEL.md`).
- **Atenção:** com o Root Directory `app`, deploys pela CLI devem ser feitos a partir de `docs` (raiz do Git), não de `docs/app`.

### Site de teste para a avaliação com educadores (30/11/2026)

- **URL:** https://rotinatea-teste.vercel.app (projeto `rotinatea-teste`): modo demonstração ligado, dados fictícios e sem servidor. Não substitui o site oficial.
- **Como usar com o Google Forms:** `PROTOCOLO_AVALIACAO_SUS.md`, seção 4.1. Formulário respondido em 30/11: `RESULTADOS_SUS.md`.

### Como refazer o deploy (necessário acesso à conta Vercel):

```bash
# 1. Login na Vercel (requer interação do usuário)
npx vercel login

# 2. Deploy de produção
cd docs/app
npx vercel --prod
```

**Ou via Dashboard Vercel:**
1. Acesse [vercel.com](https://vercel.com) → "Add New Project" → Import `caiovgn-sudo/RotinaTEA`
2. Configure as variáveis de ambiente:
   - `VITE_SUPABASE_URL` = `https://<ref-do-projeto>.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `<chave-anon-no-painel-do-Supabase>`
   - `VITE_APP_ENV` = `production`
3. Deploy automático na branch `main`

---

## 🗄️ Supabase (Backend) ✅ **CONFIGURADO E MIGRADO**

- **Dashboard do Projeto:** https://supabase.com/dashboard/project/<ref-do-projeto>
- **API URL:** https://<ref-do-projeto>.supabase.co
- **Chave Anônima (anon):** Configurada no `.env` local e deve ser adicionada na Vercel
- **Status da migração:** a `20261026000001` **não estava aplicada** (constatado em 30/11/2026); o que faltava foi reposto pela `20261130000001_repara_auth.sql`

### Migrações (8 arquivos em `app/supabase/migrations/`; reparo aplicado em 30/11/2026):
- Esquema inicial: `20261013000001_schema_inicial.sql`; as seguintes integram o Auth, perfis e RLS, gravam o SUS e criam dados de exemplo.
- Tabelas: `usuarios`, `estudantes`, `vinculos_usuario_estudante`, `rotinas_visuais`, `itens_rotina`, `registros_crise`, `consentimentos_lgpd`, `respostas_sus`. Não há tabela de fila no servidor: a fila de sincronização fica no IndexedDB (`sync_queue`)
- RLS: Políticas por `auth.uid()` e vínculos — **ativas e funcionando**

---

## 📱 PWA - Instalação e Validação

### Verificações técnicas concluídas (build local):
- ✅ `manifest.webmanifest` gerado pelo plugin a partir de `vite.config.ts` (fonte única desde 01/12) com ícones 72–512px, atalhos, categorias
- ✅ Service Worker (Workbox) gerado: `sw.js` + `workbox-*.js`
- ✅ Cache: CacheFirst (pictogramas ARASAAC). As chamadas ao Supabase não passam pelo cache (dados offline no IndexedDB), desde 01/12/2026
- ✅ Build de produção Vite + PWA plugin: 27 entradas precacheadas (525,89 KiB, conferido em 01/12/2026)
- ✅ `vite.config.ts` configurado com `registerType: 'autoUpdate'`

### Passos para validar em dispositivo real (necessário acesso físico):

1. **Após deploy na Vercel**, acesse a URL de produção no navegador do dispositivo
2. **Instalação:**
   - Chrome/Edge (Android/Desktop): Menu ⋮ → "Instalar RotinaTEA" ou ícone na barra de endereços
   - Safari (iOS): Botão compartilhar → "Adicionar à Tela de Início"
3. **Teste offline:**
   - Abra o app instalado
   - Ative "Modo Avião" ou desligue Wi-Fi/dados
   - Verifique se a prancha visual carrega (IndexedDB local)
   - Teste: adicionar item de rotina, iniciar/encerrar crise, alternar consentimento
   - Volte online → clique no badge de conexão → verifique sincronização ("X registros sincronizados")
4. **Acessibilidade:**
   - Teste seletor de contraste (Padrão / Alto / Amarelo/Preto)
   - Teste fonte ampliada (A+)
   - Navegação por teclado (Tab, Enter, Espaço, setas)

---

## 📋 Checklist de Deploy

- [x] Código na `origin/main` (pull request nº 1 mesclado em 24/11/2026)
- [x] Repositório do GitHub conectado à Vercel (Root Directory `app`)
- [x] Variáveis de ambiente configuradas na Vercel (5 variáveis de produção)
- [x] Build de produção bem-sucedido na Vercel
- [x] URL de produção acessível (https://rotinatea.vercel.app)
- [x] Supabase project configurado com migração aplicada (**concluído** em 30/11, com o reparo do Auth)
- [x] RLS policies validadas em produção (parcial: conferidos o acesso ao próprio perfil e os envios de crise, SUS e consentimento)
- [ ] PWA instalável verificado em dispositivo real
- [x] `LINKS_DO_PROJETO.md` atualizado com URLs reais confirmadas (GitHub + Supabase)

---

## 🔐 Variáveis de Ambiente (Referência)

| Variável | Valor | Onde configurar |
|----------|-------|-----------------|
| `VITE_SUPABASE_URL` | `https://<ref-do-projeto>.supabase.co` | Vercel + `.env` local |
| `VITE_SUPABASE_ANON_KEY` | `<chave-anon-no-painel-do-Supabase>` | Vercel + `.env` local |
| `VITE_APP_ENV` | `production` | Vercel |

> **Segurança:** valores reais (URL e chave anon) ficam apenas no `.env` local e nas variáveis da Vercel — nunca neste arquivo. Se a chave anterior esteve em repositório público, gere uma nova no painel do Supabase (Project Settings → API). Defina `VITE_MODO_DEMO=false` em produção para desativar o modo demonstração.
>
> **Nota anterior:** O arquivo `.env` local **não foi commitado** (está no `.gitignore`). Os valores acima são apenas marcadores; os reais ficam no `.env` e na Vercel.