ALTER TABLE public.lecciones ADD COLUMN IF NOT EXISTS cita_revisada boolean NOT NULL DEFAULT false;
ALTER TABLE public.lecciones ADD COLUMN IF NOT EXISTS cita_pregunta text;
COMMENT ON COLUMN public.lecciones.cita_revisada IS 'Uso interno: la cita cumple el criterio editorial';
COMMENT ON TABLE public.oraciones IS 'DEPRECATED: esta versión de Gemas no incluye oraciones';
COMMENT ON COLUMN public.lecciones.oracion IS 'DEPRECATED: sin oraciones';