import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Compass, LayoutDashboard, HeartHandshake, Mail, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cabecera } from "@/components/legal/head";
import logo from "@/assets/gemas-logo.svg.asset.json";

const CORREO = "mailto:hola@gemasconproposito.com?subject=Centro%20fundador%20Gemas";

const REGALO: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: BookOpen, titulo: "Sesiones listas", texto: "24 sesiones, cada una con su cita, canción, historia, juego y manualidad, adaptadas por edades." },
  { icono: Compass, titulo: "Un camino para tu equipo", texto: "Quien empieza avanza paso a paso, a su ritmo y, si quiere, con un compañero de camino o un mentor." },
  { icono: LayoutDashboard, titulo: "Coordinación sencilla", texto: "Un panel para asignar sesiones y ver cómo avanza cada grupo, sin datos de niñas y niños." },
  { icono: HeartHandshake, titulo: "Las familias, dentro", texto: "Cada semana, las familias reciben la gema trabajada y una idea para casa." },
];

export const Route = createFileRoute("/centros")({
  head: () => cabecera(
    "/centros",
    "Un programa de cualidades listo para tu equipo",
    "Gemas ayuda a tu centro a crear espacios donde niñas y niños de 5 a 11 años descubren y cultivan cualidades, con sesiones completas y un camino para tus facilitadores.",
  ),
  component: Centros,
});

function Centros() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto max-w-5xl px-6 pt-8 md:px-8">
        <Link to="/" aria-label="Gemas, inicio"><img src={logo.url} alt="Gemas" className="h-9 w-auto" /></Link>
        <div className="mt-10 max-w-2xl">
          <span className="text-nota inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 font-semibold shadow-card">
            Para colegios, academias, ludotecas, campamentos, ayuntamientos y ONG
          </span>
          <h1 className="text-display mt-5">Un programa de cualidades listo para tu equipo</h1>
          <p className="text-entradilla mt-5">
            Gemas ayuda a tu centro a crear espacios donde niñas y niños de 5 a 11 años descubren y
            cultivan cualidades, con sesiones completas, un camino para tus facilitadores y el avance
            de cada grupo a la vista.
          </p>
        </div>
      </header>

      <section className="mx-auto mt-14 max-w-5xl px-6 md:px-8">
        <h2 className="text-2xl font-semibold md:text-3xl">Qué recibe tu centro</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REGALO.map(({ icono: I, titulo, texto }) => (
            <li key={titulo} className="flex flex-col rounded-lg bg-card p-6 shadow-card">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-esmeralda-suave text-esmeralda">
                <I className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-pizarra">{texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-12 max-w-5xl px-6 md:px-8">
        <div className="rounded-lg border border-border bg-card p-6 md:p-8">
          <h2 className="text-2xl font-semibold md:text-3xl">Encaja con lo que ya trabajas</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-pizarra">
            Las sesiones ayudan a desarrollar las competencias personal, social y de aprender a
            aprender y la ciudadana que pide la LOMLOE.
          </p>
        </div>
      </section>

      <section className="mt-12 border-y border-border bg-perla py-14">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-8">
          <h2 className="text-2xl font-semibold md:text-3xl">Así se sostiene Gemas</h2>
          <p className="text-entradilla mx-auto mt-4 max-w-2xl">
            Todo lo que llega a un niño o a una familia es gratis, siempre. Los centros que quieren
            el panel de coordinación, informes y formación para su equipo contribuyen con una cuota
            anual, y eso sostiene el espacio gratuito para todos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 md:px-8">
        <div className="rounded-lg bg-esmeralda-suave p-8 md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">Centros fundadores</h2>
          <p className="text-entradilla mt-4 max-w-2xl">
            Buscamos 10 centros que quieran estrenar Gemas en el curso 2027-28, con condiciones
            especiales a cambio de ayudarnos a mejorarla.
          </p>
          <div className="mt-6">
            <Button asChild size="lg" variant="esmeralda" className="h-12 px-6">
              <a href={CORREO}><Mail />Quiero saber más</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
