CREATE INDEX manualidades_guardadas_leccion_idx ON public.manualidades_guardadas(leccion_numero);
DROP POLICY "Ver mis manualidades" ON public.manualidades_guardadas;
DROP POLICY "Guardar mis manualidades" ON public.manualidades_guardadas;
DROP POLICY "Quitar mis manualidades" ON public.manualidades_guardadas;
CREATE POLICY "Ver mis manualidades" ON public.manualidades_guardadas FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Guardar mis manualidades" ON public.manualidades_guardadas FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Quitar mis manualidades" ON public.manualidades_guardadas FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);