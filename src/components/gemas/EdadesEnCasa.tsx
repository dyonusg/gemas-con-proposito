import { AVISO_DATOS_PEQUES, FRANJAS, soloEdadesEnCasa } from "@/lib/familia";
import { actualizar, useGemas } from "@/lib/store";

export function EdadesEnCasa() {
  const e = useGemas();
  const edades = e.grupoCasa?.edades ?? [];
  return (
    <div role="group" aria-labelledby="edades-casa" className="mt-5 rounded-lg bg-rubi-suave p-5">
      <h2 id="edades-casa" className="font-display text-lg font-semibold">
        ¿Qué edades tienen tus peques?
      </h2>
      <p className="mt-1 text-sm leading-relaxed">
        Marca las que correspondan: así adaptamos la historia y la manualidad. Puedes marcar varias o ninguna.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
        {FRANJAS.map((f) => (
          <label key={f.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-5 accent-rubi"
              checked={edades.includes(f.id)}
              onChange={(ev) => {
                const seleccion = ev.target.checked ? [...edades, f.id] : edades.filter((id) => id !== f.id);
                actualizar((s) => ({ ...s, grupoCasa: soloEdadesEnCasa(seleccion) }));
              }}
            />
            {f.label}
          </label>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">{AVISO_DATOS_PEQUES}</p>
    </div>
  );
}
