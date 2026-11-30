# Resultados da avaliação de usabilidade com educadores (SUS) — RotinaTEA

> **Pilares:** 2 (qualidade e evidência) e 3 (governança de dados e ética). Coleta remota em **30/11/2026**, pelo formulário "RotinaTEA - Avaliacao SUS com educadores", conforme a seção 4.1 do `PROTOCOLO_AVALIACAO_SUS.md`. Respostas anônimas, identificadas apenas por código.

## 1. Resumo

| Indicador | Resultado |
|---|---|
| Participantes | **5** (amostra de conveniência) |
| Pontuação SUS média | **96,0** |
| Mínimo e máximo | 90 e 100 |
| Mediana | 97,5 |
| Acima da meta de 68 (RNF07) | 5 de 5 |
| Tarefas (informado pelo participante) | 3 fizeram todas sem ajuda; 2 fizeram todas com alguma dificuldade |

A meta de 68 pontos foi superada **nesta amostra**. Isso não permite generalizar (ver a seção 5).

## 2. Participantes e notas

| Código | Função | Experiência com TEA | Aparelho | Tarefas | Itens 1 a 10 | SUS |
|---|---|---|---|---|---|---|
| P01 | Professor(a) | Mais de 3 anos | Computador | Sem ajuda | 5 2 4 1 5 1 5 2 5 2 | 90 |
| P02 | Coordenador(a) pedagógico(a) | De 1 a 3 anos | Tablet | Com alguma dificuldade | 5 2 5 1 5 1 5 1 5 1 | 97,5 |
| P03 | Mediador(a) ou auxiliar | De 1 a 3 anos | Celular | Sem ajuda | 5 1 5 1 5 1 5 1 5 1 | 100 |
| P04 | Professor(a) | De 1 a 3 anos | Computador | Com alguma dificuldade | 5 1 4 1 5 1 4 2 5 1 | 92,5 |
| P05 | Professor(a) | Menos de 1 ano | Celular | Sem ajuda | 5 1 5 1 5 1 5 1 5 1 | 100 |

**Cálculo:** itens ímpares valem (nota − 1), itens pares valem (5 − nota); a soma é multiplicada por 2,5 (`app/src/utils/sus.ts`).

## 3. Média por afirmação (1 = discordo totalmente, 5 = concordo totalmente)

| N.º | Afirmação | Sentido | Média |
|---|---|---|---|
| 1 | Gostaria de usar com frequência | Positivo | 5,0 |
| 2 | Desnecessariamente complexo | Negativo | 1,4 |
| 3 | Fácil de usar | Positivo | 4,6 |
| 4 | Precisaria de assistência técnica | Negativo | 1,0 |
| 5 | Funções bem integradas | Positivo | 5,0 |
| 6 | Muita inconsistência | Negativo | 1,0 |
| 7 | A maioria aprenderia rapidamente | Positivo | 4,8 |
| 8 | Muito complicado de usar | Negativo | 1,4 |
| 9 | Senti confiança | Positivo | 5,0 |
| 10 | Precisei aprender muitas coisas antes | Negativo | 1,2 |

Os pontos mais fracos são a facilidade de uso (item 3) e a percepção de complexidade (itens 2 e 8).

## 4. Sugestões dos participantes (resumidas)

| Sugestão | Situação |
|---|---|
| Avisos de salvamento e sincronização mais claros; interface mais simples e responsiva | Backlog (US-SUS1) |
| Navegação mais intuitiva para quem usa pela primeira vez | Backlog (US-SUS2) |
| Atalhos de gatilho no registro de crise (ruído, transição, mudança de rotina, sobrecarga sensorial) | Backlog (US-SUS3) |
| Modo foco para o aluno, com a atividade atual e a próxima em destaque | Backlog (US-SUS4) |
| Temporizador atualizado automaticamente para a próxima atividade, ao concluir a anterior | Backlog (US-SUS5); conferir o comportamento atual antes de alterar |

Nenhuma sugestão foi implementada até esta data.

## 5. Limites

- Cinco participantes, por conveniência: não permite generalizar nem comparar perfis.
- Aplicação remota e anônima: ninguém observou as tarefas; a conclusão foi informada pelo próprio participante.
- **Uma primeira rodada foi descartada:** o link foi enviado a todos ao mesmo tempo e as respostas chegaram rápido demais para o roteiro. Elas foram apagadas e não entram nesta análise.
- Na rodada relatada, os envios foram feitos um participante por vez; as respostas chegaram entre 17:24 e 19:07 (horário de Manaus). O formulário não registra o tempo de uso.
- **Quatro dos cinco comentários abertos repetem, palavra por palavra, textos da rodada descartada.** A equipe informa que cada participante respondeu por si; isso não foi verificado de forma independente e limita o valor dos comentários.
- Notas concentradas no extremo favorável podem refletir viés de cortesia.
- Não há aprovação registrada de comitê de ética; segundo a equipe, a orientadora autorizou seguir assim.
- Dados fictícios e uso único: não mede uso continuado em sala nem efeito sobre as crises dos alunos.
