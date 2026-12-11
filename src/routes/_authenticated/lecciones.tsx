import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Shell, Seccion, SelectorLeccion } from "@/components/gemas/Shell";
import { PASOS } from "@/lib/contenido";

export const Route = createFileRoute("/_authenticated/lecciones")({
  head: () => ({
    meta: [
      { title: "Sesiones · Gemas" },
      { name: "description", content: "Consulta los pasos de cada sesión: materiales, cita, cualidad, canción, historia, dinámica y manualidad." },
      { property: "og:title", content: "Sesiones · Gemas" },
      { property: "og:description", content: "Consulta el contenido de cada paso de la sesión." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Sesiones,
});

function Sesiones() {

  return (
    <Shell>
      <h1 className="mt-2 text-[32px] font-semibold leading-[38px]">Sesiones</h1>
      <p className="text-sm text-muted-foreground">
        Tú ya recorriste el camino. Aquí consultas los pasos de cada sesión para preparar el grupo o ensayar con quien acompañas.
      </p>

      <SelectorLeccion etiqueta="Cualidad a consultar" />

      <Seccion titulo="Los pasos de esta sesión">
        <ul className="space-y-2">
          {PASOS.map((p, i) => (
            <li key={p.id}>
              <Link
                to="/preparar/$paso"
                params={{ paso: p.id }}
                className="flex items-center gap-4 rounded-lg bg-card p-3 pr-4 shadow-card"
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-full font-display text-lg font-bold ${p.color}`}>{i + 1}</span>
                <span className="flex-1">
                  <span className="block font-bold">{p.titulo}</span>
                  <span className="text-xs text-muted-foreground">{p.descripcion}</span>
                </span>
                <ChevronRight className="size-5 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </Seccion>
    </Shell>
  );
}
