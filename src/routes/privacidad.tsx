import { createFileRoute, Link } from "@tanstack/react-router";
import { PaginaLegal, Apartado, Pendiente } from "@/components/legal/Legal";
import { cabecera } from "@/components/legal/head";
import { MIN_AGE } from "@/lib/camino";

export const Route = createFileRoute("/privacidad")({
  head: () => cabecera("/privacidad", "Política de privacidad", "Qué datos trata Gemas, para qué, durante cuánto tiempo y cómo ejercer tus derechos."),
  component: Privacidad,
});

const DATOS = [
  ["Correo electrónico", "Crear tu cuenta y permitirte entrar con un código de un solo uso o con Google.", "Ejecución del servicio que solicitas (art. 6.1.b RGPD)."],
  ["Alias", "Identificarte dentro de la app sin usar tu nombre real.", "Ejecución del servicio (art. 6.1.b RGPD)."],
  ["Fecha de nacimiento", `Comprobar que tienes al menos ${MIN_AGE} años y saber si se necesita el consentimiento en papel de tu familia.`, "Cumplimiento de una obligación legal (art. 6.1.c RGPD y art. 7 LOPDGDD)."],
  ["Reflexiones personales", "Guardar lo que escribes para que puedas volver a leerlo. Solo las ve tu mentor si decides compartirlas.", "Consentimiento (art. 6.1.a RGPD), que puedes retirar borrándolas."],
  ["Vínculo con un mentor o compañero de camino", "Permitir que la persona que te acompaña vea tus avances.", "Consentimiento (art. 6.1.a RGPD), al introducir su código."],
  ["Progreso en el camino", "Recordar qué sesiones y pasos has completado.", "Ejecución del servicio (art. 6.1.b RGPD)."],
  ["Donaciones", "Registrar el importe y la fecha de cada donación. Los pagos los gestiona Stripe, que no comparte con nosotros los datos de tu tarjeta. Las donaciones son anónimas y no requieren cuenta.", "Cumplimiento de obligaciones legales y contables (art. 6.1.c RGPD)."],
];

function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad" entradilla="Conforme al Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).">
      <Apartado titulo="Responsable del tratamiento">
        <p><Pendiente>nombre o entidad, NIF, dirección, email de contacto</Pendiente></p>
      </Apartado>
      <Apartado titulo="Qué datos tratamos, para qué y con qué base legal">
        <ul className="space-y-3">
          {DATOS.map(([d, f, b]) => <li key={d} className="rounded-lg border border-border bg-card p-4"><p className="font-semibold">{d}</p><p className="mt-1">{f}</p><p className="mt-1 text-sm text-pizarra">Base legal: {b}</p></li>)}
        </ul>
      </Apartado>
      <Apartado titulo="Qué no tratamos">
        <p>Gemas no recoge nombres, fotos ni datos de niñas y niños. Las reflexiones piden expresamente no escribir nombres. Las tarjetas para familias se envían desde el móvil de quien las comparte: Gemas no ve esos contactos.</p>
      </Apartado>
      <Apartado titulo="Plazos de conservación">
        <p><Pendiente>plazos de conservación de cada dato</Pendiente></p>
      </Apartado>
      <Apartado titulo="Menores de edad">
        <p>La edad mínima para crear una cuenta es de {MIN_AGE} años. En España, a partir de los 14 años una persona puede consentir por sí misma el tratamiento de sus datos (art. 7 LOPDGDD). Para menores de 18 años se pide además el consentimiento en papel de su familia.</p>
      </Apartado>
      <Apartado titulo="Tus derechos">
        <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <Pendiente>email</Pendiente>. Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (<a className="underline" href="https://www.aepd.es" target="_blank" rel="noreferrer">www.aepd.es</a>).</p>
      </Apartado>
      <Apartado titulo="Encargados del tratamiento">
        <p>Para prestar el servicio trabajamos con: el proveedor de alojamiento y base de datos de la app; Google, si eliges entrar con tu cuenta de Google; Stripe, si haces una donación; y Google Fonts, que sirve las tipografías de la web y recibe la dirección IP del navegador al cargarlas. <Pendiente>confirmar lista</Pendiente></p>
      </Apartado>
      <Apartado titulo="Estadísticas de visitas">
        <p>Contamos estadísticas básicas de visitas para todas las personas que visitan la web: páginas visitadas, de dónde llegan, país, navegador, sistema operativo y tipo de dispositivo, tiempo en cada página, velocidad de carga, errores y los botones y enlaces en los que se pulsa. Este recuento no usa cookies, no guarda nada en tu dispositivo, no conserva direcciones IP y no te identifica. Los datos detallados se guardan 90 días y los resúmenes diarios, un año. Lovable recoge estos datos por nosotros; la <a className="underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">política de privacidad de Lovable</a> explica cómo los trata.</p>
        <p>Más detalle en la <Link to="/cookies" className="underline">política de cookies</Link>.</p>
      </Apartado>
      <Apartado titulo="Sin publicidad ni venta de datos">
        <p>Gemas no muestra publicidad y no vende ni cede tus datos a terceros.</p>
      </Apartado>
    </PaginaLegal>
  );
}
