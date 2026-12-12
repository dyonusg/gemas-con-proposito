import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, HeartHandshake, Sprout, UserRound } from "lucide-react";
import { PaginaLegal, Apartado } from "@/components/legal/Legal";
import { Button } from "@/components/ui/button";
import { cabecera } from "@/components/legal/head";

import fotoFamilia from "@/assets/familia_gemas_2.jpg.asset.json";
import fotoDaniela from "@/assets/daniela_yonusg_perfil.jpg.asset.json";
import fotoJuan from "@/assets/juan_escalante_perfil.jpg.asset.json";

type PersonaEquipo = { nombre: string; papel: string; motivo: string; foto?: string; linkedin?: string };
const EQUIPO: PersonaEquipo[] = [
  { nombre: "Daniela Yonusg", papel: "Madre y experta en gestión del cambio en entornos IT con más de 12 años de experiencia", motivo: "Buscaba un espacio sencillo para cultivar cualidades con nuestros peques en casa y en el barrio.", foto: fotoDaniela.url, linkedin: "https://www.linkedin.com/in/dyonusg/" },
  { nombre: "Juan Escalante", papel: "Padre y director de tecnología con más de 15 años de experiencia en consultoría para banca y seguros", motivo: "Quería que otras familias tuvieran a mano lo que a nosotros nos costó encontrar.", foto: fotoJuan.url, linkedin: "https://www.linkedin.com/in/juanescalante22/" },
];

export const Route = createFileRoute("/quienes-somos")({
  head: () => {
    const datos = cabecera("/quienes-somos", "Quiénes somos", "Conoce el propósito de Gemas, cómo medimos lo que importa, cómo se sostiene y cómo puedes colaborar con el proyecto.");
    return { ...datos, meta: [...datos.meta, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
  },
  component: QuienesSomos,
});

function QuienesSomos() {
  return (
    <PaginaLegal titulo="Quiénes somos" entradilla="Gemas es un proyecto educativo e independiente. Lo esencial es gratis para siempre para familias y para quien empieza, sin publicidad y sin vender datos. Acompañamos a personas que quieren crear espacios donde niñas y niños de 5 a 11 años descubren y cultivan sus cualidades.">
      <div className="rounded-lg bg-esmeralda-suave p-6">
        <Apartado titulo="Nuestro propósito">
          <p className="text-entradilla">Que más niñas y niños descubran y cultiven lo mejor que llevan dentro, gracias a personas que se animaron a acompañarlos, por su cuenta o con alguien al lado.</p>
        </Apartado>
      </div>
      <Apartado titulo="Por qué «Gemas»">
        <p>Partimos de una idea sencilla: cada niño es como una mina llena de gemas de valor incalculable, como la bondad, la paciencia o la generosidad. La educación las saca a la luz y las pule.</p>
      </Apartado>
      <Apartado titulo="Cómo medimos lo que importa">
        <p className="font-semibold">No contamos descargas, contamos brillos.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Niñas y niños acompañados cada semana.</li>
          <li>Personas que siguen acompañando a los peques tres meses después.</li>
          <li>Pasos que da quien empieza, confirmados por su mentor o por la propia persona si camina por su cuenta.</li>
          <li>Familias que reciben la gema de la semana y la viven en casa.</li>
        </ul>
        <p className="text-pizarra">Publicaremos estas cifras cada año, siempre sin datos de niñas y niños.</p>
      </Apartado>
      <div className="rounded-lg border border-border bg-perla p-6">
        <Apartado titulo="Cómo se sostiene Gemas">
          <p>Todo lo que llega a un niño o a una familia es gratis, siempre: sin publicidad y sin vender datos. Gemas se sostiene con lo que aportan los centros y entidades que la usan con sus equipos, con herramientas extra para facilitadores, con formación y con materiales físicos opcionales. Ese compromiso estará escrito en los estatutos de la entidad que lo gestione.</p>
        </Apartado>
      </div>
      <Apartado titulo="Qué no es Gemas">
        <ul className="list-disc space-y-1 pl-5">
          <li>No es una institución.</li>
          <li>No sustituye la formación ni a los mentores.</li>
          <li>No tiene publicidad ni vende datos.</li>
          <li>No pertenece a ninguna institución ni comunidad.</li>
        </ul>
      </Apartado>
      <Apartado titulo="Equipo">
        <p>Somos una familia. Gemas nació de una necesidad real: queríamos acompañar a nuestros pequeños a descubrir sus cualidades y no encontrábamos algo sencillo, cercano y gratuito. Lo fuimos creando con ellos, y ahora lo compartimos contigo.</p>
        <img src={fotoFamilia.url} alt="Nuestra familia riendo juntos" loading="lazy" width={1920} height={1280} className="mt-4 w-full rounded-lg border border-border object-cover shadow-card" />
        {EQUIPO.length > 0 ? <ul className="grid gap-4 sm:grid-cols-2">
          {EQUIPO.map((persona) => <li key={persona.nombre} className="rounded-lg bg-card p-6 shadow-card">
            {persona.foto ? <img src={persona.foto} alt={persona.nombre} loading="lazy" width={64} height={64} className="size-16 rounded-full object-cover" /> : <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-esmeralda-suave text-xl font-semibold text-esmeralda">{persona.nombre.charAt(0)}</span>}
            <h3 className="mt-4 text-lg font-semibold">{persona.nombre}</h3>
            <p className="font-semibold text-pizarra">{persona.papel}</p>
            <p className="mt-2">{persona.motivo}</p>
            {persona.linkedin ? <a className="mt-3 inline-block font-semibold text-esmeralda underline" href={persona.linkedin} target="_blank" rel="noopener noreferrer">Ver perfil en LinkedIn</a> : null}
          </li>)}
        </ul> : <div className="flex items-start gap-4 rounded-lg bg-card p-6 shadow-card">
          <UserRound aria-hidden="true" className="size-7 shrink-0 text-esmeralda" />
          <p>Somos un equipo pequeño de personas que acompañan a peques en su barrio. Pronto nos presentaremos aquí.</p>
        </div>}
      </Apartado>
      <section id="colabora" className="scroll-mt-8 space-y-4">
        <h2 className="text-xl">Colabora con Gemas</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link to="/auth" className="rounded-lg bg-card p-5 shadow-card transition-colors hover:bg-esmeralda-suave">
            <Sprout aria-hidden="true" className="size-7 text-esmeralda" />
            <h3 className="mt-4 text-lg font-semibold">Acompaña a los peques</h3>
          </Link>
          <Link to="/centros" className="rounded-lg bg-card p-5 shadow-card transition-colors hover:bg-esmeralda-suave">
            <Building2 aria-hidden="true" className="size-7 text-esmeralda" />
            <h3 className="mt-4 text-lg font-semibold">Lleva Gemas a tu centro</h3>
          </Link>
          <a href="mailto:hola@gemasconproposito.com" className="rounded-lg bg-esmeralda-suave p-5 transition-colors hover:bg-card">
            <HeartHandshake aria-hidden="true" className="size-7 text-esmeralda" />
            <h3 className="mt-4 text-lg font-semibold">Apoya el proyecto</h3>
            <p className="mt-2 text-pizarra">Si quieres colaborar, financiar o invertir en Gemas, escríbenos.</p>
          </a>
        </div>
      </section>
      <Apartado titulo="Contacto">
        <Button asChild variant="esmeralda" className="h-auto max-w-full whitespace-normal py-3 text-center">
          <a href="mailto:hola@gemasconproposito.com">Escríbenos: hola@gemasconproposito.com</a>
        </Button>
      </Apartado>
    </PaginaLegal>
  );
}
