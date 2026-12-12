import { FRANJAS, soloEdadesEnCasa } from "@/lib/familia";
import { actualizar, useGemas } from "@/lib/store";

export function EdadesEnCasa() {
  const e = useGemas();
  const edades = e.grupoCasa?.edades ?? [];
  return <fieldset className="mt-5 rounded-lg bg-rubi-suave p-4">
    <legend className="px-1 text-sm font-bold">¿Qué edades tienen tus peques?</legend>
    <p className="text-sm">Solo para adaptar la historia y la manualidad. Puedes elegir varias franjas o dejarlo sin indicar.</p>
    <div className="mt-3 flex flex-wrap gap-3">{FRANJAS.map((f) => <label key={f.id} className="flex items-center gap-2 text-sm">
      <input type="checkbox" className="size-5 accent-rubi" checked={edades.includes(f.id)} onChange={(ev) => {
        const seleccion = ev.target.checked ? [...edades, f.id] : edades.filter((id) => id !== f.id);
        actualizar((s) => ({ ...s, grupoCasa: soloEdadesEnCasa(seleccion) }));
      }} />{f.label}
    </label>)}</div>
    <p className="mt-3 text-xs text-muted-foreground">No te pedimos nombres ni fotos de los peques.</p>
  </fieldset>;
}