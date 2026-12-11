import { createFileRoute } from "@tanstack/react-router";
import { PaginaLegal, Apartado, Pendiente } from "@/components/legal/Legal";
import { cabecera } from "@/components/legal/head";

export const Route = createFileRoute("/quienes-somos")({
  head: () => cabecera("/quienes-somos", "Quiénes somos", "Gemas es un proyecto educativo e independiente. Lo esencial es gratis para siempre para familias y para quien empieza."),
  component: QuienesSomos,
});

function QuienesSomos() {
  return (
    <PaginaLegal titulo="Quiénes somos" entradilla="Gemas es un proyecto educativo e independiente. Lo esencial es gratis para siempre para familias y para quien empieza, sin publicidad y sin vender datos. Acompañamos a personas que quieren crear espacios donde niñas y niños de 5 a 11 años descubren y cultivan sus cualidades.">
      <Apartado titulo="Por qué «Gemas»">
        <p>Partimos de una idea sencilla: cada niño es como una mina llena de gemas de valor incalculable, como la bondad, la paciencia o la generosidad. La educación las saca a la luz y las pule.</p>
      </Apartado>
      <Apartado titulo="Qué no es Gemas">
        <ul className="list-disc space-y-1 pl-5">
          <li>No es una institución.</li>
          <li>No sustituye la formación ni a los mentores.</li>
          <li>No tiene publicidad ni vende datos.</li>
        </ul>
      </Apartado>
      <Apartado titulo="Equipo"><p><Pendiente>equipo</Pendiente></p></Apartado>
      <Apartado titulo="Contacto"><p><Pendiente>email</Pendiente></p></Apartado>
    </PaginaLegal>
  );
}
