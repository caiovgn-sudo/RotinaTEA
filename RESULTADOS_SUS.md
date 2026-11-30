# Resultados da avaliação de usabilidade com educadores (SUS) — RotinaTEA

> **Pilares:** 2 (qualidade e evidência) e 3 (governança de dados e ética). Coleta remota em **30/11/2026**, pelo formulário "RotinaTEA - Avaliacao SUS com educadores", conforme a seção 4.1 do `PROTOCOLO_AVALIACAO_SUS.md`. Respostas anônimas, identificadas apenas por código.

## 1. Resumo

| Indicador | Resultado |
|---|---|
| Participantes | **5** (amostra de conveniência) |
| Pontuação SUS média | **97,0** |
| Mínimo e máximo | 92,5 e 100 |
| Mediana | 97,5 |
| Acima da meta de 68 (RNF07) | 5 de 5 |
| Tarefas (informado pelo participante) | 4 fizeram todas sem ajuda; 1 fez todas com alguma dificuldade |

A meta de 68 pontos foi superada **nesta amostra**. Isso não permite generalizar (ver a seção 5).

## 2. Participantes e notas

| Código | Função | Experiência com TEA | Aparelho | Tarefas | Itens 1 a 10 | SUS |
|---|---|---|---|---|---|---|
| P01 | Professor(a) | Mais de 3 anos | Computador | Sem ajuda | 5 1 5 1 5 1 5 1 5 2 | 97,5 |
| P02 | Mediador(a) ou auxiliar | De 1 a 3 anos | Celular | Sem ajuda | 5 1 5 1 5 2 5 2 5 2 | 92,5 |
| P03 | Coordenador(a) pedagógico(a) | Mais de 3 anos | Tablet | Com alguma dificuldade | 5 1 5 1 5 1 5 1 5 3 | 95 |
| P04 | Mediador(a) ou auxiliar | Mais de 3 anos | Tablet | Sem ajuda | 5 1 5 1 5 1 5 1 5 1 | 100 |
| P05 | Outra | Mais de 3 anos | Celular | Sem ajuda | 5 1 5 1 5 1 5 1 5 1 | 100 |

P05 marcou a função "Outra" (sem detalhar) e informou mais de 3 anos de experiência. Sem P05, a média dos outros quatro é **96,25**.

**Cálculo:** itens ímpares valem (nota − 1), itens pares valem (5 − nota); a soma é multiplicada por 2,5 (`app/src/utils/sus.ts`).

## 3. Média por afirmação (1 = discordo totalmente, 5 = concordo totalmente)

| N.º | Afirmação | Sentido | Média |
|---|---|---|---|
| 1 | Gostaria de usar com frequência | Positivo | 5,0 |
| 2 | Desnecessariamente complexo | Negativo | 1,0 |
| 3 | Fácil de usar | Positivo | 5,0 |
| 4 | Precisaria de assistência técnica | Negativo | 1,0 |
| 5 | Funções bem integradas | Positivo | 5,0 |
| 6 | Muita inconsistência | Negativo | 1,2 |
| 7 | A maioria aprenderia rapidamente | Positivo | 5,0 |
| 8 | Muito complicado de usar | Negativo | 1,2 |
| 9 | Senti confiança | Positivo | 5,0 |
| 10 | Precisei aprender muitas coisas antes | Negativo | 1,8 |

O ponto mais fraco é o aprendizado inicial (item 10), coerente com o comentário sobre a navegação no primeiro uso.

## 4. Sugestões dos participantes (resumidas)

| Sugestão | Situação |
|---|---|
| Navegação mais intuitiva para quem usa pela primeira vez | Backlog (US-SUS1) |
| Avisos de salvamento e sincronização mais claros; interface mais simples e responsiva | Backlog (US-SUS2) |
| Atalhos de gatilho no registro de crise (ruído, transição, mudança de rotina, sobrecarga sensorial) | Backlog (US-SUS3) |
| Modo foco para o aluno, com a atividade atual e a próxima em destaque | Backlog (US-SUS4) |
| Fotos reais no lugar de figuras genéricas e leitura em voz alta opcional e suave | Backlog (US-SUS5); a voz precisa respeitar a regra de não haver alarme sonoro nem excesso de estímulo |

Nenhuma sugestão foi implementada até esta data.

## 5. Limites

- Cinco participantes, por conveniência: não permite generalizar nem comparar perfis.
- Aplicação remota e anônima: ninguém observou as tarefas; a conclusão foi informada pelo próprio participante.
- As cinco respostas foram enviadas entre 16:01 e 16:10 (horário de Manaus). O formulário não registra o tempo de uso, portanto não se afirma quanto cada pessoa usou o sistema.
- Notas muito concentradas no extremo favorável podem refletir viés de cortesia, comum quando o convite parte dos autores.
- O termo de consentimento usado é o da seção 4.1 do protocolo; o projeto não afirma aprovação por comitê de ética.
- Dados fictícios e uso único: não mede uso continuado em sala nem efeito sobre as crises dos alunos.
