import { createFileRoute, Link } from "@tanstack/react-router";
import { PaginaLegal, Apartado, Pendiente } from "@/components/legal/Legal";
import { cabecera } from "@/components/legal/head";
import { MIN_AGE } from "@/lib/camino";
import { EMAIL_CONTACTO, mailtoContacto } from "@/lib/contacto";

export const Route = createFileRoute("/privacidad")({
  head: () => {
    const h = cabecera("/privacidad", "Política de privacidad", "Qué datos trata Gemas, para qué, durante cuánto tiempo y cómo ejercer tus derechos.");
    return { ...h, meta: [...h.meta, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
  },
  component: Privacidad,
});

const DATOS = [
  ["Correo electrónico", "Crear tu cuenta y permitirte entrar con un código de un solo uso.", "Ejecución del servicio que solicitas (art. 6.1.b RGPD)."],
  ["Alias", "Identificarte dentro de la app sin usar tu nombre real.", "Ejecución del servicio (art. 6.1.b RGPD)."],
  ["Fecha de nacimiento", `Comprobar que tienes al menos ${MIN_AGE} años y saber si se necesita el consentimiento en papel de tu familia.`, "Cumplimiento de una obligación legal (art. 6.1.c RGPD y art. 7 LOPDGDD)."],
  ["Reflexiones personales", "Guardar lo que escribes para que puedas volver a leerlo. Solo las ve tu mentor si decides compartirlas.", "Consentimiento (art. 6.1.a RGPD), que puedes retirar borrándolas."],
  ["Vínculo con un mentor o compañero de camino", "Solo si decides tenerlo: permitir que la persona que te acompaña vea tus avances.", "Consentimiento (art. 6.1.a RGPD), al introducir su código."],
  ["Tu camino (servir, familia o mentor)", "Para adaptar la app a cómo acompañas a los peques.", "Ejecución del servicio (art. 6.1.b RGPD)."],
  ["Progreso en el camino", "Recordar qué sesiones y pasos has completado.", "Ejecución del servicio (art. 6.1.b RGPD)."],
];

function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad" entradilla="Conforme al Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).">
      <Apartado titulo="Responsable del tratamiento">
        <p><Pendiente>nombre o entidad, NIF y dirección</Pendiente> Email de contacto: <a className="underline" href={mailtoContacto()}>{EMAIL_CONTACTO}</a></p>
      </Apartado>
      <Apartado titulo="Qué datos tratamos, para qué y con qué base legal">
        <p>Puedes empezar el camino sin cuenta. En ese caso, los pasos y las franjas de edad elegidas se mantienen solo en la memoria de la página y se pierden al recargar. Para completar los últimos dos pasos, compartir con las familias o guardar pensamientos y manualidades necesitas una cuenta. Al entrar y completar tu perfil, el avance de la cualidad que estás recorriendo en esta misma página se incorpora a tu cuenta.</p>
        <ul className="space-y-3">
          {DATOS.map(([d, f, b]) => <li key={d} className="rounded-lg border border-border bg-card p-4"><p className="font-semibold">{d}</p><p className="mt-1">{f}</p><p className="mt-1 text-sm text-pizarra">Base legal: {b}</p></li>)}
        </ul>
      </Apartado>
      <Apartado titulo="Qué no tratamos">
        <p>Gemas no recoge nombres, fotos ni datos que identifiquen a niñas y niños. Las reflexiones piden expresamente no escribir nombres. Las tarjetas para familias se envían desde el móvil de quien las comparte: Gemas no ve esos contactos. En casa solo preguntamos franjas de edad para adaptar la historia y la manualidad; no pedimos nombre de grupo, número de peques ni día habitual.</p>
      </Apartado>
      <Apartado titulo="Plazos de conservación">
        <p><Pendiente>plazos de conservación de cada dato</Pendiente></p>
      </Apartado>
      <Apartado titulo="Menores de edad">
        <p>La edad mínima para crear una cuenta es de {MIN_AGE} años. Con 13 años, necesitamos el consentimiento de tu madre, tu padre o la persona que ejerce la patria potestad o tutela antes de activar tu cuenta. Una casilla marcada por ti no sustituye ese consentimiento.</p>
        <p>El proceso de consentimiento por correo todavía no está habilitado: por ahora, el acceso con 13 años permanece bloqueado y no recogemos el correo de tu familia. Cuando esté habilitado, de la persona que consienta guardaremos únicamente su correo y la fecha del consentimiento. Podrá retirarlo cuando quiera escribiendo a <a className="underline" href={mailtoContacto()}>{EMAIL_CONTACTO}</a>.</p>
        <p>En España, a partir de los 14 años una persona puede consentir por sí misma el tratamiento de sus datos (art. 7 LOPDGDD). Para menores de 18 años se mantiene el consentimiento en papel de su familia. Si tienes menos de 16 años, también necesitas su permiso para acompañar a niñas y niños.</p>
      </Apartado>
      <Apartado titulo="Tus derechos">
        <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <a className="underline" href={mailtoContacto()}>{EMAIL_CONTACTO}</a>. Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (<a className="underline" href="https://www.aepd.es" target="_blank" rel="noreferrer">www.aepd.es</a>).</p>
      </Apartado>
      <Apartado titulo="Encargados del tratamiento">
        <p>Para prestar el servicio trabajamos con: el proveedor de alojamiento y base de datos de la app; Google Fonts, que sirve las tipografías de la web y recibe la dirección IP del navegador al cargarlas. <Pendiente>confirmar lista</Pendiente></p>
      </Apartado>
      <Apartado titulo="Estadísticas de visitas">
        <p>Contamos estadísticas básicas de visitas para todas las personas que visitan la web: páginas visitadas, de dónde llegan, país, navegador, sistema operativo y tipo de dispositivo, tiempo en cada página, velocidad de carga, errores y los botones y enlaces en los que se pulsa. Este recuento no usa cookies, no guarda nada en tu dispositivo, no conserva direcciones IP y no te identifica. Los datos detallados se guardan 90 días y los resúmenes diarios, un año. Lovable recoge estos datos por nosotros; la <a className="underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">política de privacidad de Lovable</a> explica cómo los trata.</p>
        <p>Registramos los clics para todas las personas que visitan la web, salvo si el navegador envía una señal de Control Global de Privacidad (GPC). Contamos estadísticas básicas de visitas para todas las personas: páginas visitadas, tiempo en cada página, velocidad de carga y errores. Esto no usa cookies ni te identifica.</p>
        <p>Nuestro proveedor de alojamiento establece una cookie estrictamente necesaria. Hace que cada página que cargas proceda de la misma versión de la web. No contiene información sobre ti y caduca en un máximo de 7 días.</p>
        <p>Más detalle en la <Link to="/cookies" className="underline">política de cookies</Link>.</p>
      </Apartado>
      <Apartado titulo="Sin publicidad ni venta de datos">
        <p>Gemas no muestra publicidad y no vende ni cede tus datos a terceros.</p>
      </Apartado>
    </PaginaLegal>
  );
}
