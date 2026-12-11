import { createFileRoute, Link } from "@tanstack/react-router";
import { PaginaLegal, Apartado } from "@/components/legal/Legal";
import { cabecera } from "@/components/legal/head";

export const Route = createFileRoute("/cookies")({
  head: () => cabecera("/cookies", "Política de cookies", "Qué cookies y almacenamiento local usa Gemas."),
  component: Cookies,
});

const USOS = [
  ["Sesión de tu cuenta", "Almacenamiento local del navegador", "Mantiene tu sesión abierta después de entrar. Se borra al cerrar sesión.", "Técnica"],
  ["Versión de la web", "Cookie del proveedor de alojamiento", "Asegura que todas las páginas que cargas vienen de la misma versión de la web. No contiene información sobre ti y caduca en un máximo de 7 días.", "Técnica"],
  ["Pago de donaciones", "Cookies de Stripe, solo en la página de donar", "Las usa Stripe para procesar el pago de forma segura y prevenir el fraude.", "Técnica"],
];

function Cookies() {
  return (
    <PaginaLegal titulo="Política de cookies" entradilla="Gemas solo usa cookies y almacenamiento local técnicos, necesarios para que la web funcione. Por eso no mostramos un aviso de cookies.">
      <Apartado titulo="Qué usamos">
        <ul className="space-y-3">
          {USOS.map(([n, t, f, c]) => <li key={n} className="rounded-lg border border-border bg-card p-4"><p className="font-semibold">{n}</p><p className="text-sm text-pizarra">{t} · {c}</p><p className="mt-1">{f}</p></li>)}
        </ul>
      </Apartado>
      <Apartado titulo="Estadísticas de visitas">
        <p>Contamos estadísticas básicas de visitas para todas las personas que visitan la web: páginas visitadas, tiempo en cada página, velocidad de carga, errores y los botones y enlaces en los que se pulsa. Esto no usa cookies, no guarda nada en tu dispositivo y no te identifica. Registramos los clics para todas las personas, salvo si tu navegador envía una señal de Control Global de Privacidad (GPC). Lovable recoge estos datos por nosotros; la <a className="underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">política de privacidad de Lovable</a> explica cómo los trata.</p>
      </Apartado>
      <Apartado titulo="Lo que no usamos">
        <p>No usamos cookies de publicidad, de redes sociales ni de seguimiento entre webs.</p>
      </Apartado>
      <Apartado titulo="Cómo borrarlas">
        <p>Puedes borrar las cookies y el almacenamiento local desde la configuración de tu navegador. Si lo haces, tendrás que volver a entrar en tu cuenta. Más información en la <Link to="/privacidad" className="underline">política de privacidad</Link>.</p>
      </Apartado>
    </PaginaLegal>
  );
}
