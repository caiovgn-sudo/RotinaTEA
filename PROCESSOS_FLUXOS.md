# Mapeamento de Processos e Fluxos do Sistema — RotinaTEA

Modelagem dos processos essenciais do sistema com notação de fluxo operacional e diagramas Mermaid.

---

## 1. Fluxo Principal: Execução da Rotina pelo Aluno com TEA

Representa o percurso diário da criança interagindo com a tecnologia assistiva para ter previsibilidade e concluir suas atividades.

```mermaid
flowchart TD
    Inicio([Início da Aula]) --> Acessar[Aluno acessa a Prancha Visual no Tablet]
    Acessar --> Visualizar[Visualiza a sequência de cartões com pictogramas ARASAAC]
    Visualizar --> Ativa[Identifica o cartão da atividade atual em destaque]
    Ativa --> Tempo[Acompanha o Temporizador Visual suave em regressão]
    Tempo --> Acao{Como conclui a tarefa?}
    Acao -- Arrastar e Soltar --> Drop[Arrasta o cartão para o cesto de Concluído]
    Acao -- Toque / Teclado --> Click[Toca no botão Concluir ou pressiona Espaço]
    Drop --> Feedback[Feedback visual atenuado de tarefa cumprida, sem som]
    Click --> Feedback
    Feedback --> Proxima[Próxima atividade assume a posição de destaque]
    Proxima --> Fim([Fim do Período Escolar])
```

---

## 2. Fluxo do Professor: Registro Rápido de Crise em 1 Clique (Offline-First)

Mapeamento do processo crítico em momento de estresse em sala de aula. Atualizado em 24/11/2026 para a arquitetura implementada (Supabase em vez da API Node.js prevista no desenho inicial e no Diagrama de Sequência de setembro; ver ADR em `ARQUITETURA_ENGENHARIA.md`).

```mermaid
sequenceDiagram
    autonumber
    actor Professor as Professor / Docente
    participant PWA as Interface PWA
    participant IDB as Banco Local (IndexedDB)
    participant Sync as Fila de Sincronização
    participant SB as Supabase (Auth + API + RLS)
    participant BD as Banco Central (PostgreSQL)

    Note over Professor,PWA: Momento de desregulação sensorial da criança
    Professor->>PWA: Clica no botão "Iniciar Crise" (1 clique)
    PWA->>IDB: Grava timestamp dataHoraInicio + estudanteId
    IDB-->>PWA: Confirmação de gravação local (RN03)
    PWA-->>Professor: Botão alterna para "Encerrar Crise" + cronômetro ativo

    Note over Professor,PWA: Crise é acolhida e estabilizada
    Professor->>PWA: Clica no botão "Encerrar Crise" (1 clique)
    PWA->>IDB: Grava dataHoraFim e calcula duracaoSegundos
    PWA->>Sync: Enfileira o registro (status pendente)

    alt Com conexão e sessão ativa
        Sync->>SB: upsert do registro pelo UUID local (idempotente)
        SB->>BD: INSERT/UPDATE sob RLS (só professor ou coordenação vinculados)
        BD-->>SB: Confirmação
        SB-->>Sync: Resposta de sucesso
        Sync-->>PWA: Item sai da fila; selo "Enviada ao servidor"
    else Sem conexão ou falha de envio
        Sync-->>PWA: Item permanece na fila; selo "Salva só neste aparelho"
        Note over Sync,SB: Nova tentativa quando a conexão voltar (até 3 tentativas; depois "Falhou o envio" e botão "Tentar novamente")
    end
```

### 2.0 Leitura das crises do servidor (desde 01/12/2026)

Quando uma conta real de Professor ou Coordenação abre a visão, ou quando a conexão volta, o aplicativo busca no Supabase as crises encerradas do aluno (a RLS limita às contas vinculadas) e as grava no IndexedDB como "Enviada ao servidor" (`baixarCrisesDoServidor`, em `db.ts`). Um registro com envio pendente neste aparelho nunca é sobrescrito. Limites: exclusões feitas no servidor não são refletidas, e os registros baixados ficam no navegador após a saída da conta. Esse fluxo não aparece no diagrama de atividades nem no de sequência.

```mermaid
sequenceDiagram
    participant PWA as App (React PWA)
    participant SB as Supabase (RLS)
    participant IDB as IndexedDB
    PWA->>SB: SELECT registros_crise do aluno (sessão real)
    SB-->>PWA: Linhas permitidas pela RLS
    PWA->>IDB: Grava as encerradas que não têm envio pendente
    IDB-->>PWA: Histórico e painel do PEI atualizados
```

### 2.1 Diagrama de atividades: decisões do registro e do envio

Complementa o diagrama de sequência acima mostrando as decisões do fluxo (consentimento, conexão, confirmação do servidor e limite de tentativas). É a Figura 4 do artigo (v15). Imagem: `imagens/diagramas/atividades-registro-crise.png`.

```mermaid
flowchart TD
    Ini([Início]) --> Toca[Professor toca em Iniciar registro de crise]
    Toca --> Cons[Aplicativo verifica o consentimento do responsável - RN04]
    Cons --> D1{Coleta permitida?}
    D1 -- Não --> Motivo[Mostra o motivo e não registra] --> Fim1([Fim])
    D1 -- Sim --> Grava[Grava o início no IndexedDB e mostra o cronômetro - RN03]
    Grava --> Enc[Professor toca em Encerrar crise e, se quiser, anota]
    Enc --> Fim[Grava o fim, calcula a duração - RN01 - e enfileira o envio]
    Fim --> D2{Conexão e sessão ativas?}
    D2 -- Não --> Fila[Mantém na fila: Salva só neste aparelho] --> Fim2([Fim])
    D2 -- Sim --> Srv[Servidor recebe o registro: envio idempotente sob RLS]
    Srv --> D3{Servidor confirmou?}
    D3 -- Sim --> Ok[Remove da fila: Enviada ao servidor - RN03] --> Fim3([Fim])
    D3 -- Não --> Tent[Soma 1 tentativa]
    Tent --> D4{Menos de 3 tentativas?}
    D4 -- Sim --> Mantem[Mantém na fila e tenta de novo] --> Fim4([Fim])
    D4 -- Não --> Erro[Marca Falhou o envio e oferece Tentar novamente] --> Fim5([Fim])
```

---

## 3. Fluxo de Governança e Consentimento LGPD (Responsável Legal)

```mermaid
flowchart TD
    InicioResp([Responsável acessa a plataforma]) --> Termo[Visualiza Termo de Consentimento LGPD]
    Termo --> Explicacao[Consulta finalidade do uso de dados comportamentais]
    Explicacao --> Decisao{Decisão do Responsável}
    Decisao -- Aceitar --> GravaAceite[Registra aceite, timestamp e IP de origem]
    Decisao -- Revogar / Recusar --> GravaRevoga[Registra revogação formal de consentimento]
    GravaAceite --> Libera[Plataforma autoriza registro da rotina e histórico]
    GravaRevoga --> Bloqueia[Suspende coleta de dados comportamentais do estudante]
```

---

## 4. Fluxo de Tratamento de Exceções e Resolução de Erros
- **Desconexão Inesperada**: O sistema detecta o evento `window.addEventListener('offline')` e exibe um badge discreto: *"Modo Offline Ativo — Todos os dados continuam sendo salvos normalmente"*.
- **Tentativa de Sair com Crise Aberta (RN01)**: Se o usuário tentar fechar a janela com uma crise iniciada, o navegador intercepta a ação com `beforeunload` e modal de confirmação para impedir perda do encerramento da crise.
- **Falha de Carregamento de Recursos**: Caso algum pictograma remoto falhe na rede, o sistema realiza fallback automático para os pictogramas SVG embutidos localmente.
