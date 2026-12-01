-- =====================================================================
-- RotinaTEA — Remoção da crise de teste que ficou no banco (01/12/2026)
-- Contexto: em 01/12 uma crise de teste (42 s) foi inserida pelo SQL Editor para conferir a
-- leitura do servidor. A exclusão relatada naquele dia NÃO ocorreu (ver LEVANTAMENTO_ESTADO_ATUAL.md).
-- Rodar no SQL Editor, um passo por vez. O DELETE só atinge a linha com o id de teste
-- E a observação de teste; qualquer outra crise fica intacta.
-- =====================================================================

-- PASSO 1 — Conferir. Esperado: exatamente 1 linha, duracao_segundos = 42 e obs_de_teste = true.
SELECT id, data_hora_inicio, duracao_segundos,
       observacoes = 'TESTE leitura do servidor' AS obs_de_teste
FROM public.registros_crise
WHERE id::text LIKE 'c0000000%';

-- PASSO 2 — Apagar (só depois de conferir o passo 1). Esperado: "1 row" com o mesmo id.
DELETE FROM public.registros_crise
WHERE id = 'c0000000-0000-4000-a000-0000000000b3'
  AND observacoes = 'TESTE leitura do servidor'
RETURNING id, duracao_segundos, observacoes;

-- PASSO 3 — Confirmar em uma NOVA execução (não confie no resultado que ficou na tela).
-- Esperado: 0 linhas.
SELECT id FROM public.registros_crise WHERE id::text LIKE 'c0000000%';
