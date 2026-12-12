import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PaginaLegal } from "@/components/legal/Legal";
import { cabecera } from "@/components/legal/head";

export const Route = createFileRoute("/preguntas-frecuentes")({
  head: () => {
    const datos = cabecera("/preguntas-frecuentes", "Preguntas frecuentes", "Respuestas sobre los espacios de cualidades, la experiencia necesaria, la edad, el contenido y los datos.");
    return { ...datos, meta: [...datos.meta, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
  },
  component: Preguntas,
});

const PREGUNTAS: [string, ReactNode][] = [
  ["¿Qué es un espacio de cualidades?", "Es un encuentro semanal de entre 45 minutos y una hora con un pequeño grupo de niñas y niños de 5 a 11 años. En cada sesión se trabaja una cualidad, como la bondad, la paciencia o la generosidad, con una cita de inspiración, una canción, una historia, un juego cooperativo y una manualidad."],
  ["¿Necesito experiencia?", "No. Empiezas por el nivel 1, a tu ritmo."],
  ["¿Necesito una cuenta para empezar?", "No. Puedes empezar a servir con niños o hacerlo en casa sin cuenta. Cuando te queden dos pasos de una cualidad, necesitarás entrar con un código por correo. También necesitas cuenta para compartir con las familias o guardar pensamientos y manualidades. Sin cuenta, el avance es temporal y se pierde al recargar."],
  ["¿Necesito un mentor o un compañero?", "No. Puedes hacerlo por tu cuenta. Tener a alguien al lado ayuda, y puedes sumarlo cuando quieras. Si tienes mentor, confirma tus pasos; si no, los marcas tú."],
  ["¿Puedo usar Gemas solo con mis hijos?", "Sí. Elige el camino 'Soy madre o padre' y ve directamente a las cualidades para vivirlas con tus hijos y, si quieres, con sus amigos. Solo te preguntamos las franjas de edad para adaptar la historia y la manualidad; no tienes que crear ni gestionar un grupo. Es gratis."],
  ["¿Cuánto tiempo pide?", "Entre 45 minutos y una hora a la semana, más la preparación."],
  ["¿Tengo que ir a un campus?", "No. Es una forma de empezar; también puedes empezar en tu barrio o en casa con tus peques."],
  ["¿Qué edad tengo que tener?", "Puedes crear tu cuenta desde los 13 años. Si tienes 13, tu madre, tu padre o la persona que te tutela tiene que dar su consentimiento antes de activar tu cuenta. Si tienes menos de 16, también necesitas su permiso para acompañar a los peques. Las familias pueden consultar la gema semanal sin cuenta; para completar el camino, guardar o compartir, necesitan entrar."],
  ["¿Es para familias de cualquier creencia?", "Sí. Gemas es independiente y no pertenece a ninguna institución ni comunidad. Los espacios están abiertos a todas las familias, tengan la creencia que tengan o ninguna."],
  ["¿De dónde viene el contenido?", <>Las sesiones se inspiran en programas de educación en cualidades con años de experiencia y en las palabras de los grandes educadores espirituales de la humanidad. Puedes ver el detalle en <Link to="/fuentes" className="underline">Fuentes y créditos</Link>.</>],
  ["¿Hay oraciones?", "No hay oraciones. Cada sesión incluye una cita de inspiración de uno de los grandes educadores espirituales de la humanidad, como Moisés, Krishna, Buda, Jesús, Mahoma o Bahá'u'lláh. Sirven para reflexionar sobre la cualidad de la semana. Los espacios están abiertos a familias de cualquier creencia o de ninguna."],
  ["¿Qué pasa con mis datos y los de los niños?", <>Solo guardamos lo necesario para tu cuenta: correo, alias, fecha de nacimiento, tu progreso y las reflexiones que escribas, que son privadas salvo que las compartas con tu mentor. No recogemos nombres, fotos ni datos de niñas y niños. Más información en la <Link to="/privacidad" className="underline">política de privacidad</Link>.</>],
  ["¿Para qué existe Gemas?", "Para que más niñas y niños descubran y cultiven lo mejor que llevan dentro, gracias a personas que se animan a acompañarlos, por su cuenta o con alguien al lado."],
  ["¿Cuánto cuesta?", "Nada para las familias ni para quien empieza: las sesiones, el camino y la tarjeta para familias son gratis y lo seguirán siendo. Más adelante habrá opciones de pago para colegios y entidades, y herramientas extra para facilitadores."],
  ["¿Cómo se sostiene Gemas?", "Todo lo que llega a un niño o a una familia es gratis, siempre. Se sostiene con lo que aportan los centros y entidades que la usan con sus equipos, con herramientas extra para facilitadores, con formación y con materiales físicos opcionales."],
];

function Preguntas() {
  return (
    <PaginaLegal titulo="Preguntas frecuentes">
      <Accordion type="single" collapsible className="rounded-lg border border-border bg-card px-5">
        {PREGUNTAS.map(([p, r]) => (
          <AccordionItem key={p} value={p}>
            <AccordionTrigger className="text-left text-base font-semibold">{p}</AccordionTrigger>
            <AccordionContent className="text-[15px] leading-relaxed">{r}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </PaginaLegal>
  );
}
