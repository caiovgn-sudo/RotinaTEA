# RotinaTEA — Plataforma Digital de Tecnologia Assistiva

[![CI](https://github.com/caiovgn-sudo/RotinaTEA/actions/workflows/ci.yml/badge.svg)](https://github.com/caiovgn-sudo/RotinaTEA/actions/workflows/ci.yml) [![Testes](https://img.shields.io/badge/testes-146%20passando-2e7d32)](app/src) [![React](https://img.shields.io/badge/React-18-3a6b7e)](https://react.dev) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3a6b7e)](https://www.typescriptlang.org) [![PWA](https://img.shields.io/badge/PWA-offline--first-5c8374)](ARQUITETURA_ENGENHARIA.md) [![WCAG](https://img.shields.io/badge/WCAG-2.1%20AA-5c8374)](DIRETRIZES_UX_ACESSIBILIDADE.md) [![LGPD](https://img.shields.io/badge/LGPD-anonimiza%C3%A7%C3%A3o%20na%20origem-b45309)](ARQUITETURA_ENGENHARIA.md) ![Status](https://img.shields.io/badge/status-TCC%20em%20valida%C3%A7%C3%A3o-757575)

> **Solução digital centrada nas necessidades reais de alunos com Transtorno do Espectro Autista (TEA), educadores, familiares e gestores escolares.**

O **RotinaTEA** é um Progressive Web App (PWA) acessível, intuitivo e com arquitetura *offline-first*, desenvolvido para promover previsibilidade, reduzir a sobrecarga sensorial e mitigar crises de ansiedade durante transições de atividades escolares, otimizando simultaneamente o registro e a análise comportamental pelos docentes para alimentar o Plano de Ensino Individualizado (PEI).

**Trabalho de Conclusão de Curso** · Sistemas de Informação · CEUNI FAMETRO · turma SIS231N01 · Manaus – AM · 2026
**Autores:** Caio Victor Galvão do Nascimento e Pedro Neves Alberto · **Orientadora:** Profa. MBA Luana Magalhães Leal
**Sistema publicado:** https://rotinatea.vercel.app (somente contas reais) · **Repositório:** https://github.com/caiovgn-sudo/RotinaTEA

### Os três pilares do projeto

| Pilar | O que cobre | Onde está |
|---|---|---|
| **1. Engenharia e arquitetura** | PWA offline-first, IndexedDB com fila de sincronização idempotente, Supabase (PostgreSQL, Auth e RLS) | `app/src/services/db.ts`, `filaSync.ts`, [ARQUITETURA_ENGENHARIA.md](ARQUITETURA_ENGENHARIA.md) |
| **2. Qualidade e testes** | TypeScript estrito, ESLint, Vitest (unitários, integração com IndexedDB simulado, acessibilidade com axe-core, contraste e políticas RLS), CI no GitHub | `app/src/**/*.test.ts*`, [PLANO_TESTES_QUALIDADE.md](PLANO_TESTES_QUALIDADE.md) |
| **3. Governança, LGPD e segurança** | Aluno só por código (RN02), consentimento revogável, perfil fixado no servidor, RLS por perfil e vínculo | `app/supabase/migrations/`, [GOVERNANCA_SERVICOS_METAS.md](GOVERNANCA_SERVICOS_METAS.md) |

### Funcionalidades

- **Prancha visual** com cartões de pictogramas ARASAAC, conclusão por clique, arraste ou teclado.
- **Temporizador visual** sem alarme sonoro, com anel que se esvazia.
- **Registro de crise em 1 clique**, com duração calculada e gravação local antes de qualquer envio (offline-first).
- **Painel do PEI** anonimizado, com gráficos por dia, faixa de horário e dia da semana, e relatório para impressão ou PDF.
- **Consentimento LGPD** revogável pelo responsável e formulário **SUS** integrado.
- **Três modos de contraste** e fonte ampliável.

### Tecnologias

React 18 · TypeScript 5 · Vite 8 · vite-plugin-pwa 2 (Service Worker Workbox) · IndexedDB · Supabase JS 2 (PostgreSQL, Auth, RLS) · Vitest 5 · ESLint 10 · axe-core 4 · lucide-react (ícones).

### Situação atual (01/12/2026)

| Item | Situação |
|---|---|
| Prancha visual, temporizador, registro de crise em 1 clique, painel do PEI, formulário SUS | Implementados |
| Testes automatizados | 146 testes em 12 arquivos, sem falhas (`npm test`); integração contínua no GitHub Actions |
| Sincronização com o Supabase | Testada com um dublê e, em 30/11 e 01/12, com conta real (queda de conexão simulada); 3 defeitos achados e corrigidos em 01/12; exemplos ocultos e leitura do servidor conferidos no site ([DEPLOY_VERCEL.md](DEPLOY_VERCEL.md)) |
| Publicação (Vercel) | **Publicado em 24/11/2026**: https://rotinatea.vercel.app (modo de demonstração desligado, só contas reais). Deploy automático pela `main`; Site URL do Supabase Auth configurado. Teste com conta real feito em 30/11 e 01/12, com ressalvas |
| Validação com usuários (questionário de 7 perguntas) | 24 respostas, amostra de conveniência; aceitação preliminar favorável ([VALIDACAO_PRODUTO.md](VALIDACAO_PRODUTO.md)) |
| Avaliação de usabilidade (SUS) com educadores | Aplicada em 30/11 a 5 participantes (remota): média **96,0**, meta 68. Amostra pequena, sem generalização ([RESULTADOS_SUS.md](RESULTADOS_SUS.md)) |
| Dados | Fictícios; nenhuma criança real; alunos identificados só por código |

### Telas (modo de demonstração, dados fictícios)

| Entrada e perfis | Prancha do aluno |
|---|---|
| ![Tela de entrada](imagens/tela-1-entrada.jpg) | ![Prancha de rotina do aluno](imagens/tela-2-prancha.jpg) |

| Registro de crise em 1 clique | Painel do PEI |
|---|---|
| ![Registro de crise](imagens/tela-4-registro-crise.jpg) | ![Painel do PEI](imagens/tela-5-painel-pei.jpg) |

Também em `imagens/`: temporizador visual (`tela-3-temporizador.jpg`) e formulário SUS (`tela-6-formulario-sus.jpg`).

---

## 🎯 Diferencial Inovador

Enquanto ferramentas existentes focam exclusivamente em comunicação alternativa (SymboTalk), gamificação sem métricas (Rotina Divertida) ou possuem alta complexidade voltada a adultos (Tiimo), o **RotinaTEA integra duas frentes simultâneas**:
1. **Para o Aluno com TEA**: Prancha visual interativa com pictogramas padronizados (ARASAAC), drag-and-drop acessível e temporizador regressivo suave (sem gatilhos sensoriais).
2. **Para o Professor**: Botão de registro rápido de crises em **1 clique**, persistência imediata local (IndexedDB) e envio posterior ao servidor por fila. O painel do PEI mostra, lado a lado, a conclusão das tarefas do dia e os padrões das crises (por dia, faixa de horário e dia da semana); o sistema não cruza automaticamente tarefas e gatilhos nem faz qualquer inferência clínica.

---

## 🏛️ Alinhamento aos 5 Eixos Acadêmicos (CEUNI FAMETRO / ENADE)

1. **Eixo 1 — Tecnologia e Desenvolvimento de Software**: Engenharia de requisitos com foco em acessibilidade cognitiva, modelagem UML (casos de uso, classes, sequência), arquitetura cliente-servidor e frontend reativo PWA.
2. **Eixo 2 — Interação Humano-Computador (IHC) e UX/UI**: Design centrado no usuário neurodivergente, conformidade WCAG 2.1 AA, paleta de cores atenuadas, navegação por teclado e avaliação de usabilidade (questionário de validação com 24 respostas; SUS com 5 participantes).
3. **Eixo 3 — Dados, Inteligência e Infraestrutura**: Persistência relacional e local (IndexedDB offline-first), painéis analíticos com correlação temporal e autenticação e controle de acesso por perfil (Supabase Auth e RLS).
4. **Eixo 4 — Gestão, Negócios e Governança de TI**: Otimização processual em sala de aula (registro sem sobrecarga), governança baseada em ITIL enxuto e exportação estruturada para o PEI.
5. **Eixo 5 — Transversal: Ética, Sustentabilidade e Sociedade (ODS)**: Alinhamento ao ODS 4 (Educação de Qualidade), principal, e ao ODS 3 (Saúde e Bem-Estar), complementar; conformidade rigorosa com a LGPD (anonimização na origem de dados de menores).

---

## 📂 Estrutura de Documentação do Projeto

- [README.md](README.md): Visão geral, guia de instalação e execução.
- [desenvolvimento/](desenvolvimento/): [Requisitos e regras de negócio](desenvolvimento/REQUISITOS_E_REGRAS_DE_NEGOCIO.md), [Padrões de projeto](desenvolvimento/PADROES_DE_PROJETO.md), [Avaliação heurística](desenvolvimento/AVALIACAO_HEURISTICA.md) e [Documento de interface (wireframes)](desenvolvimento/DOCUMENTO_DE_INTERFACE.md).
- [VALIDACAO_PRODUTO.md](VALIDACAO_PRODUTO.md): Resultados do questionário de validação com 24 participantes, sugestões e limites. Apresentação dos resultados: [Resultados_Validacao_RotinaTEA.pdf](Resultados_Validacao_RotinaTEA.pdf); gráficos em `imagens/graficos/`.
- [ORGANIZACAO_DO_DRIVE.md](ORGANIZACAO_DO_DRIVE.md): Mapa das pastas do Drive, inventário por pasta, histórico do que foi feito e pendências.
- [RotinaTEA_DiagramaAtividades.pdf](RotinaTEA_DiagramaAtividades.pdf): Diagrama de atividades do registro de crise e do envio ao servidor (com o texto em [PROCESSOS_FLUXOS.md](PROCESSOS_FLUXOS.md), seção 2.1).
- [PROTOCOLO_AVALIACAO_SUS.md](PROTOCOLO_AVALIACAO_SUS.md) e [RESULTADOS_SUS.md](RESULTADOS_SUS.md): Protocolo, termo e tarefas da avaliação SUS, e os resultados da aplicação remota com 5 participantes.
- [CRONOGRAMA.md](CRONOGRAMA.md): Cronograma de entregas e situação atual (banca dispensada em 10/12: a pré-banca de 22/10 vale como banca final).
- [ROTEIRO_BANCA_FINAL.md](ROTEIRO_BANCA_FINAL.md) e [GUIA_DO_DONO.md](GUIA_DO_DONO.md): Roteiro de 7 minutos com perguntas e respostas honestas, e guia de estado real do projeto.
- [CHECKLIST.md](CHECKLIST.md): Auditoria técnica de 26/10/2026 (histórica; a situação atual está no início do arquivo).
- [PLANEJAMENTO.md](PLANEJAMENTO.md): Tema, problema de pesquisa, personas, jornada do usuário, escopo e backlog priorizado (Kanban).
- [ARQUITETURA_ENGENHARIA.md](ARQUITETURA_ENGENHARIA.md): Arquitetura de software, offline-first, modelo de dados e decisões técnicas (ADR).
- [DIRETRIZES_UX_ACESSIBILIDADE.md](DIRETRIZES_UX_ACESSIBILIDADE.md): Acessibilidade cognitiva para TEA, paleta de cores, pictogramas ARASAAC e checklist WCAG.
- [PROCESSOS_FLUXOS.md](PROCESSOS_FLUXOS.md): Mapeamento de processos e fluxos BPMN (Mermaid).
- [PLANO_TESTES_QUALIDADE.md](PLANO_TESTES_QUALIDADE.md): Matriz de rastreabilidade, casos de teste (ISO/IEC 25010) e ciclo PDCA.
- [GOVERNANCA_SERVICOS_METAS.md](GOVERNANCA_SERVICOS_METAS.md): Gestão de incidentes (ITIL enxuto), matriz de riscos, indicadores e metas (KPIs).

---

## 🚀 Como Executar a Aplicação Localmente

### Pré-requisitos
- **Node.js 20.19 ou superior (linha 20) ou 22.12 ou superior** — exigência do Vite 8 e do Vitest 5. A integração contínua usa o Node 22; testado localmente no v24.21.0.
- **NPM** 9 ou superior (testado no 11.19.0).

### Passos de instalação e execução
```bash
# 1. Pasta da aplicação
cd app

# 2. Dependências (versões travadas no package-lock.json)
npm ci

# 3. Variáveis de ambiente: copie o exemplo e preencha (nunca envie o .env ao Git)
cp .env.example .env

# 4. Servidor de desenvolvimento (http://localhost:5173)
npm run dev

# 5. Versão de produção local, com Service Worker e uso offline (http://localhost:4173)
npm run build
npm run preview
```

Sem o `.env` o aplicativo **não abre** (as duas variáveis do Supabase são obrigatórias). Para usar só o **modo demonstração**, valores de exemplo bastam, como na CI: `VITE_SUPABASE_URL=https://exemplo.supabase.co` e qualquer texto em `VITE_SUPABASE_ANON_KEY`; nada é enviado ao servidor. Para ver o sistema sem criar conta, abra **Entrar → Demonstração** e escolha um perfil (dados fictícios, nada é enviado ao servidor). Roteiro da banca: [ROTEIRO_DEMONSTRACAO_BANCA.md](ROTEIRO_DEMONSTRACAO_BANCA.md).

### Scripts (`app/package.json`)

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (Vite) |
| `npm run build` | Verificação de tipos (`tsc`) e compilação de produção com o Service Worker |
| `npm run preview` | Serve a compilação de produção localmente |
| `npm test` | Testes automatizados (Vitest) |
| `npm run lint` | ESLint em `src` |

### Variáveis de ambiente (somente os nomes; valores em `app/.env`, fora do Git)

`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APP_ENV`, `VITE_MODO_DEMO` (`false` em produção), `VITE_SUS_ATALHOS_TESTE` (`false` fora do desenvolvimento). Modelo comentado em `app/.env.example`.

### Testes

`npm test` roda 146 testes em 12 arquivos: regras RN01 a RN05, fila de sincronização, integração do IndexedDB com um dublê do Supabase, acesso por perfil, SUS, relatório do PEI, contraste WCAG, auditoria axe-core, configuração de publicação, mensagens de erro de login e cadastro e o conjunto final das políticas RLS lido das migrações. A CI (`.github/workflows/ci.yml`) roda lint, tipos, testes, build e `npm audit --omit=dev` a cada push e pull request.

### Estrutura de pastas

```
docs/                      raiz do repositório (documentação do TCC em Markdown)
├── app/                   aplicação (React + Vite)
│   ├── src/components/    telas e componentes
│   ├── src/services/      IndexedDB, fila, cliente Supabase e testes de integração
│   ├── src/utils/         regras de negócio puras (RN01–RN05, SUS, PEI, sincronização)
│   ├── src/context/       autenticação e modo demonstração
│   └── supabase/migrations/  esquema, RLS e funções (cópia idêntica em supabase/migrations)
├── supabase/scripts/      SQL para conferir a RLS e limpar dados de teste (aplicação manual)
├── desenvolvimento/       requisitos, padrões de projeto, heurística e interface
├── imagens/               telas, wireframes, gráficos e diagrama de atividades
└── entrega_drive/         cópia local do artigo entregue (o original fica no Drive)
```

> **Vídeo de demonstração (pitch, 2:32):** https://youtu.be/7h_UnCPRPrE (não listado no YouTube, publicado em 30/11/2026; dados fictícios).


---

## 🧭 Como navegar pelo sistema (para avaliadores, educadores e responsáveis)

Abra a aba **Sobre** para ver o objetivo, os quatro perfis, as regras RN01 a RN03 e o caminho de uma crise. Abaixo do cabeçalho, uma faixa informa o tipo de acesso: **Visitante**, **Conta real** ou **Modo demonstração** (dados fictícios, só neste navegador).

| Perfil | Como entrar | O que faz |
|---|---|---|
| Aluno | sem login | rotina visual em cartões e temporizador |
| Professor | login ou demonstração | registro de crise em 1 clique, configuração da rotina, painel de sincronização |
| Coordenação | login ou demonstração | painel anonimizado do PEI com gráficos e relatório, formulário SUS e resultados agregados do SUS |
| Responsável | login ou demonstração | termo da LGPD, consentimento e como revogar |

Em **demonstração** não existe senha e nada é enviado ao servidor. Contas reais são criadas na aba **Cadastrar** e entram sempre como Responsável; Professor e Coordenação são concedidos por um administrador (consulte o fim de `app/supabase/migrations/20261028000001_endurece_perfis.sql`).

### Variáveis de ambiente de interface (`app/.env.example`)

| Variável | Efeito |
|---|---|
| `VITE_MODO_DEMO` | `true` habilita o login de demonstração e o simulador de conexão. Use `false` em produção. |
| `VITE_SUS_ATALHOS_TESTE` | `true` mostra no SUS os atalhos "Todos Neutro/Concordo". Use só em desenvolvimento. |

### Publicação e teste com conta real

Passo a passo da publicação na Vercel, da troca da chave pública do Supabase, da ordem das migrações e do roteiro de teste de ponta a ponta (crise, SUS e consentimento com conta real): [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md).

### Melhorias de UX (outubro de 2026)

Orientação por visão, navegação com visões bloqueadas explicadas, conexão real separada do simulador, painel de sincronização, selos de envio por crise, registro de atividades, diálogo de confirmação, painel da LGPD detalhado e ajustes de acessibilidade. Antes e depois, decisões e roteiro de teste: [MELHORIAS_UX_2026-10.md](MELHORIAS_UX_2026-10.md).

**Limitações (não concluído):** a revogação do consentimento bloqueia novos registros de crise no aparelho; desde 01/12/2026 o servidor também recusa crise iniciada depois da revogação (migração `20261201000001`, aplicada e conferida); o IP do aceite não é capturado; a redação da base legal precisa de revisão; a medição de contraste cobre apenas texto (não mede bordas, ícones e anel do temporizador); não houve teste com leitor de tela, nem com conta real da sessão encerrada, nem com um aparelho sem rede.
