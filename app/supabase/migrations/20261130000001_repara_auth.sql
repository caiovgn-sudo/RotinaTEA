-- =====================================================================
-- RotinaTEA — Reparo da integração com o Supabase Auth (Pilares 1 e 3)
-- Problema (30/11/2026): a migração 20261026000001 não estava aplicada no banco
-- publicado. Quem se cadastrava não ganhava linha em `usuarios` e o login
-- falhava com "Conta sem perfil cadastrado".
-- Solução: aplicar só as partes que faltavam, sem reabrir o que a migração
-- 20261028000001 endureceu (sem política de INSERT; perfil sempre RESPONSAVEL).
-- Pré-requisito: 20261028000001. Pode ser executada mais de uma vez.
-- =====================================================================

BEGIN;

ALTER TABLE public.usuarios ALTER COLUMN senha_hash DROP NOT NULL;

DROP POLICY IF EXISTS "usuarios_select_proprio" ON public.usuarios;
CREATE POLICY "usuarios_select_proprio"
  ON public.usuarios FOR SELECT
  USING (
    id = auth.uid()
    OR id IN (
      SELECT usuario_id FROM public.vinculos_usuario_estudante
      WHERE estudante_id IN (
        SELECT estudante_id FROM public.vinculos_usuario_estudante WHERE usuario_id = auth.uid()
      )
    )
  );

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

COMMIT;

-- O gatilho só vale para cadastros novos. Conta criada antes dele fica sem perfil:
-- a coordenação decide, caso a caso, se cria a linha (perfil RESPONSAVEL) ou remove a conta.
