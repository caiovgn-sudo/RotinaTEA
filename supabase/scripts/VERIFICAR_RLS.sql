-- =====================================================================
-- RotinaTEA — Conferência da segurança do banco (somente leitura)
-- Rodar no SQL Editor do Supabase DEPOIS de aplicar 20261201000001.
-- Só contém SELECT: não altera nada. Cada bloco traz o resultado esperado.
-- =====================================================================

-- 1. RLS ativa em todas as tabelas do esquema public. Esperado: rls = true em todas (8 linhas).
SELECT relname AS tabela, relrowsecurity AS rls
FROM pg_class
WHERE relnamespace = 'public'::regnamespace AND relkind = 'r'
ORDER BY relname;

-- 2. Políticas ativas. Esperado (13 linhas):
--   consentimentos_lgpd: consentimentos_insert_responsavel (INSERT), consentimentos_select_vinculado (SELECT),
--                        consentimentos_update_responsavel (UPDATE). NENHUMA com ALL nem DELETE.
--   estudantes: estudantes_acesso_vinculado (SELECT)
--   itens_rotina: itens_rotina_escrita_educador (ALL), itens_rotina_select_vinculado (SELECT)
--   registros_crise: crises_delete_encerrada, crises_insert_educador, crises_select_vinculado, crises_update_autor
--   respostas_sus: sus_insert_proprio (INSERT), sus_select_proprio (SELECT)
--   rotinas_visuais: rotinas_escrita_educador (ALL), rotinas_select_vinculado (SELECT)
--   usuarios: usuarios_select_proprio (SELECT), usuarios_update_proprio (UPDATE). NENHUMA de INSERT.
--   vinculos_usuario_estudante: vinculos_acesso_proprio (SELECT)
SELECT tablename AS tabela, policyname AS politica, cmd AS operacao, roles
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- 3. As políticas antigas e amplas sumiram. Esperado: 0 linhas.
SELECT tablename, policyname
FROM pg_policies
WHERE schemaname = 'public'
  AND policyname IN ('consentimentos_acesso_responsavel', 'rotinas_acesso_vinculado',
                     'itens_rotina_acesso_vinculado', 'usuarios_insert_proprio', 'crises_acesso_vinculado');

-- 4. A inserção de crise confere a revogação. Esperado: 1 linha com confere_revogacao = true.
SELECT policyname, with_check ILIKE '%crise_apos_revogacao%' AS confere_revogacao
FROM pg_policies
WHERE schemaname = 'public' AND tablename = 'registros_crise' AND policyname = 'crises_insert_educador';

-- 5. Funções auxiliares presentes e com SECURITY DEFINER. Esperado: as 6 funções, todas com definer = true.
SELECT proname AS funcao, prosecdef AS definer
FROM pg_proc
WHERE pronamespace = 'public'::regnamespace
  AND proname IN ('perfil_usuario_atual', 'tem_vinculo_estudante', 'eh_responsavel_vinculado',
                  'eh_educador_vinculado', 'crise_apos_revogacao', 'resumo_sus')
ORDER BY proname;

-- 6. Gatilhos de segurança. Esperado: on_auth_user_created (auth.users) e trg_proteger_perfil_usuario (usuarios).
SELECT n.nspname AS esquema, c.relname AS tabela, t.tgname AS gatilho
FROM pg_trigger t
JOIN pg_class c ON c.oid = t.tgrelid
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE NOT t.tgisinternal AND t.tgname IN ('on_auth_user_created', 'trg_proteger_perfil_usuario');

-- 7. Contagem de dados (sem conteúdo pessoal). Útil antes e depois da limpeza da crise de teste.
SELECT
  (SELECT count(*) FROM public.estudantes)          AS estudantes,
  (SELECT count(*) FROM public.itens_rotina)        AS itens_rotina,
  (SELECT count(*) FROM public.registros_crise)     AS crises,
  (SELECT count(*) FROM public.consentimentos_lgpd) AS consentimentos,
  (SELECT count(*) FROM public.respostas_sus)       AS respostas_sus,
  (SELECT count(*) FROM public.usuarios)            AS usuarios,
  (SELECT count(*) FROM auth.users)                 AS contas_auth;

-- 8. Contas sem perfil (cadastro sem linha em usuarios). Mostra só a data e se o e-mail foi confirmado.
SELECT u.created_at::date AS criada_em, u.email_confirmed_at IS NOT NULL AS email_confirmado
FROM auth.users u
LEFT JOIN public.usuarios p ON p.id = u.id
WHERE p.id IS NULL;
