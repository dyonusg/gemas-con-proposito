ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS camino text;
UPDATE public.profiles SET camino = 'servir' WHERE camino IS NULL AND alias_normalizado IS NOT NULL;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_camino_check CHECK (camino IS NULL OR camino IN ('servir','familia','mentor'));
CREATE OR REPLACE FUNCTION public.validar_camino() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.camino = 'familia' AND (NEW.fecha_nacimiento IS NULL OR NEW.fecha_nacimiento > (current_date - interval '18 years')) THEN
    RAISE EXCEPTION 'El camino en casa es para personas de 18 años o más';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER profiles_validar_camino BEFORE INSERT OR UPDATE OF camino, fecha_nacimiento ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.validar_camino();