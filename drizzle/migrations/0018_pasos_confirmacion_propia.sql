ALTER TABLE public.progreso_pasos ADD COLUMN IF NOT EXISTS confirmado_tipo text;
UPDATE public.progreso_pasos SET confirmado_tipo = 'mentor' WHERE confirmado = true AND confirmado_tipo IS NULL;
ALTER TABLE public.progreso_pasos ADD CONSTRAINT progreso_pasos_confirmado_tipo_check CHECK (confirmado_tipo IS NULL OR confirmado_tipo IN ('mentor','propio'));
COMMENT ON COLUMN public.progreso_pasos.confirmado_tipo IS 'Quién confirmó el paso: mentor o propio. confirmado_por guarda la cuenta del mentor cuando lo confirma él.';
CREATE OR REPLACE FUNCTION public.sin_mentor() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS(SELECT 1 FROM public.profiles WHERE id = auth.uid() AND mentor_id IS NULL) $$;
REVOKE ALL ON FUNCTION public.sin_mentor() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sin_mentor() TO authenticated;
CREATE POLICY "Confirmo mi paso sin mentor" ON public.progreso_pasos FOR UPDATE TO authenticated
  USING (auth.uid() = user_id AND public.sin_mentor())
  WITH CHECK (auth.uid() = user_id AND public.sin_mentor() AND confirmado = true AND confirmado_tipo = 'propio' AND confirmado_por IS NULL);
DROP POLICY "Mentor confirma" ON public.progreso_pasos;
CREATE POLICY "Mentor confirma" ON public.progreso_pasos FOR UPDATE TO authenticated
  USING (public.vinculado_con(user_id,'mentor'))
  WITH CHECK (public.vinculado_con(user_id,'mentor') AND confirmado_por = auth.uid() AND confirmado_tipo = 'mentor');