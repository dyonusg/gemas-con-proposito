import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/gemas-logo.svg.asset.json";

const EJEMPLO = { sesion: 5, cualidad: "Generosidad", gema: "Aguamarina", significado: "Compartir con alegría lo que tenemos y lo que somos, sin esperar nada a cambio.", idea: "En la cena, que cada uno cuente algo que ha compartido hoy." };

export const Route = createFileRoute("/familias")({
  head: () => ({ meta: [
    { title: "La gema de esta semana · Gemas" },
    { name: "description", content: "Para familias: la cualidad de la semana y una idea sencilla para seguirla en casa. Sin cuenta y sin datos." },
    { property: "og:title", content: "La gema de esta semana · Gemas" },
    { property: "og:description", content: "La cualidad de la semana y una idea sencilla para seguirla en casa." },
  ] }),
  component: Familias,
});

function Familias() {
  // Solo se muestra una cita si está marcada como revisada.
  const cita = useQuery({
    queryKey: ["cita-revisada", EJEMPLO.sesion],
    queryFn: async () => (await supabase.from("lecciones").select("cita, cita_autor, cita_fuente").eq("numero", EJEMPLO.sesion).eq("cita_revisada", true).maybeSingle()).data,
  }).data;
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-6 py-8">
      <Link to="/" aria-label="Gemas, inicio"><img src={logo.url} alt="Gemas" className="h-9 w-auto" /></Link>
      <Link to="/" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-pizarra"><ArrowLeft className="size-4" /> Volver al inicio</Link>
      <h1 className="mt-4">La gema de esta semana</h1>
      <span className="text-nota mt-3 inline-block rounded-full bg-ambar-suave px-3 py-1">Ejemplo</span>
      <section className="mt-5 rounded-lg bg-rubi-suave p-6">
        <svg viewBox="0 0 120 120" className="size-14" aria-hidden><g stroke="var(--blanco)" strokeWidth="3" strokeLinejoin="round"><path d="M14,40 L36,12 L84,12 L106,40 L60,108 Z" className="fill-gema-aguamarina" /><path d="M14,40 L106,40" fill="none" /></g></svg>
        <h2 className="mt-3">{EJEMPLO.cualidad} · gema {EJEMPLO.gema}</h2>
        <p className="mt-2">{EJEMPLO.significado}</p>
      </section>
      {cita?.cita && (
        <figure className="mt-5 rounded-lg bg-amatista-suave px-6 py-8">
          <blockquote className="cita-inspiracion">{cita.cita}</blockquote>
          {cita.cita_autor && <figcaption className="cita-autor mt-4">— {cita.cita_autor}</figcaption>}
          {cita.cita_fuente && <p className="text-nota mt-1 text-pizarra">{cita.cita_fuente}</p>}
        </figure>
      )}
      <section className="mt-5 rounded-lg border border-border bg-card p-6">
        <h3>Para repasar juntos</h3>
        <p className="mt-1">La cita y la canción de la sesión.</p>
        <h3 className="mt-5">Una idea para casa</h3>
        <p className="mt-1">{EJEMPLO.idea}</p>
      </section>
      <p className="text-nota mt-6 text-pizarra">Gemas es gratuita y no pide datos a las familias.</p>
    </div>
  );
}
