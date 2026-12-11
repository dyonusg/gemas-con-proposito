CREATE TABLE public.manualidades_guardadas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  leccion_numero integer REFERENCES public.lecciones(numero),
  virtud text NOT NULL,
  titulo text NOT NULL,
  materiales text[] NOT NULL DEFAULT '{}',
  pasos text[] NOT NULL DEFAULT '{}',
  como_refuerza text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX manualidades_guardadas_user_idx ON public.manualidades_guardadas(user_id, created_at DESC);
ALTER TABLE public.manualidades_guardadas ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, DELETE ON public.manualidades_guardadas TO authenticated;
CREATE POLICY "Ver mis manualidades" ON public.manualidades_guardadas FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Guardar mis manualidades" ON public.manualidades_guardadas FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Quitar mis manualidades" ON public.manualidades_guardadas FOR DELETE TO authenticated USING (auth.uid() = user_id);