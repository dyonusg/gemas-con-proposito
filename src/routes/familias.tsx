import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Quote, Music, BookOpen, Users, Scissors, Mail, Check, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { guardarIntencion } from "@/lib/intencion";
import { actualizar } from "@/lib/store";
import logo from "@/assets/gemas-logo.svg.asset.json";

const EJEMPLO = { sesion: 5, cualidad: "Generosidad", gema: "Aguamarina", significado: "Compartir con alegría lo que tenemos y lo que somos, sin esperar nada a cambio.", idea: "En la cena, que cada uno cuente algo que ha compartido hoy." };

const SESION: { icono: LucideIcon; texto: string }[] = [
  { icono: Quote, texto: "Una cita de inspiración, con una pregunta para pensar juntos." },
  { icono: Music, texto: "Una canción para cantar en grupo." },
  { icono: BookOpen, texto: "Una historia que da vida a la cualidad." },
  { icono: Users, texto: "Un juego cooperativo, sin ganadores ni perdedores." },
  { icono: Scissors, texto: "Una manualidad para llevar a casa." },
];
const TRANQUILIDAD = [
  "Abierto a todas las familias, tengan las creencias que tengan.",
  "Sin oraciones. Una cita de inspiración por sesión, de los grandes educadores espirituales de la humanidad, todos tratados con el mismo respeto.",
  "Nunca guardamos nombres, fotos ni datos de tu peque. Las familias no necesitan cuenta.",
  "Gratis para las familias, sin publicidad, y tu peque nunca verá un precio.",
];

export const Route = createFileRoute("/familias")({
  head: () => ({ meta: [
    { title: "La gema de esta semana · Gemas" },
    { name: "description", content: "Para familias: la cualidad de la semana y una idea sencilla para seguirla en casa. Sin cuenta y sin datos." },
    { property: "og:title", content: "La gema de esta semana · Gemas" },
    { property: "og:description", content: "La cualidad de la semana y una idea sencilla para seguirla en casa." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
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
      <h1 className="mt-4">Tu peque lleva dentro un montón de gemas</h1>
      <p className="text-entradilla mt-3">En los espacios de Gemas, niñas y niños de 5 a 11 años descubren y cultivan cualidades como la generosidad, la paciencia o la alegría. Cada semana te llega la gema que han trabajado y una idea sencilla para seguir en casa.</p>
      <h2 className="mt-10">La gema de esta semana</h2>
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
      <section className="mt-10">
        <h2>Qué vive tu peque en una sesión</h2>
        <ul className="mt-4 space-y-3">
          {SESION.map(({ icono: I, texto }) => (
            <li key={texto} className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-rubi-suave text-rubi"><I className="size-5" /></span><span className="pt-2">{texto}</span></li>
          ))}
        </ul>
        <p className="mt-4 text-pizarra">Cada sesión dura entre 45 minutos y una hora y gira en torno a una sola cualidad.</p>
      </section>
      <section className="mt-10 rounded-lg bg-rubi-suave p-6">
        <h2>Por qué puedes estar tranquila o tranquilo</h2>
        <ul className="mt-4 space-y-3">
          {TRANQUILIDAD.map((t) => <li key={t} className="flex items-start gap-3"><Check className="mt-1 size-5 shrink-0 text-rubi" /><span>{t}</span></li>)}
        </ul>
      </section>
      <section className="mt-10 rounded-lg border border-border bg-card p-6">
        <h2>¿Hay un grupo cerca de ti?</h2>
        <p className="mt-3">Si te ha llegado una tarjeta de Gemas, pregunta a quien acompaña el grupo de tu peque. Si quieres que haya un grupo en tu barrio, escríbenos y te ayudamos a encontrar a alguien, o a dar tú el primer paso.</p>
        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="rubi" size="lg" className="h-12 px-6"><a href="mailto:hola@gemasconproposito.com"><Mail />Escríbenos</a></Button>
          <Link to="/camino" onClick={() => { guardarIntencion("familia"); actualizar((s) => ({ ...s, camino: "familia" })); }} className="text-sm font-semibold text-rubi underline-offset-4 hover:underline">Ver las cualidades en casa</Link>
        </div>
      </section>
      <section className="mt-10 rounded-lg bg-rubi-suave p-6">
        <h2>¿Y si lo hacéis en casa?</h2>
        <p className="mt-3">Con Gemas puedes vivir cada semana una cualidad con tus hijos y sus amigos: una cita, una canción, una historia, un juego y una manualidad, todo preparado. No necesitas experiencia ni un grupo cerca.</p>
        <Button asChild variant="rubi" size="lg" className="mt-5 h-12 px-6"><Link to="/camino" onClick={() => { guardarIntencion("familia"); actualizar((s) => ({ ...s, camino: "familia" })); }}>Empezar en casa</Link></Button>
      </section>
      <p className="text-nota mt-6 text-pizarra">Gemas es gratuita y no pide datos a las familias.</p>
    </div>
  );
}
