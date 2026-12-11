import { createFileRoute, Link } from "@tanstack/react-router";
import { PaginaLegal, Apartado, Pendiente } from "@/components/legal/Legal";
import { cabecera } from "@/components/legal/head";
import { EMAIL_CONTACTO, mailtoContacto } from "@/lib/contacto";

export const Route = createFileRoute("/aviso-legal")({
  head: () => {
    const datos = cabecera("/aviso-legal", "Aviso legal", "Titular, finalidad y condiciones de uso de Gemas.");
    return { ...datos, meta: [...datos.meta, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
  },
  component: AvisoLegal,
});

function AvisoLegal() {
  return (
    <PaginaLegal titulo="Aviso legal">
      <Apartado titulo="Titular">
        <p><Pendiente>nombre o entidad, NIF y dirección del titular</Pendiente></p>
      </Apartado>
      <Apartado titulo="Contacto">
        <p><a className="underline" href={mailtoContacto()}>{EMAIL_CONTACTO}</a></p>
      </Apartado>
      <Apartado titulo="Finalidad">
        <p>Gemas es un proyecto con finalidad educativa que acompaña a personas que quieren crear espacios donde niñas y niños de 5 a 11 años descubren y cultivan sus cualidades. El uso de la web es gratuito.</p>
      </Apartado>
      <Apartado titulo="Propiedad intelectual">
        <p>Los textos, el diseño y el logotipo de Gemas pertenecen a su titular. Los materiales de terceros pertenecen a sus autores y se enlazan solo desde la parte gratuita de Gemas, con fines educativos y no comerciales. Puedes consultar el detalle en <Link to="/fuentes" className="underline">Fuentes y créditos</Link>.</p>
      </Apartado>
      <Apartado titulo="Responsabilidad">
        <p>Gemas ofrece materiales de apoyo y no sustituye la formación ni el acompañamiento de un mentor. Cada persona es responsable de cómo organiza y desarrolla sus sesiones. Gemas no se hace responsable del contenido de las webs externas a las que enlaza ni de las interrupciones técnicas del servicio, aunque procurará resolverlas con la mayor rapidez posible.</p>
      </Apartado>
      <Apartado titulo="Legislación aplicable">
        <p>Este aviso se rige por la legislación española.</p>
      </Apartado>
    </PaginaLegal>
  );
}
