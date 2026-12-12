import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell, Seccion, Destello } from "@/components/gemas/Shell";
import { actualizar, useGemas, type Encuesta } from "@/lib/store";

export const Route = createFileRoute("/_authenticated/cierre")({
  head: () => ({
    meta: [
      { title: "Tu siguiente paso · Gemas" },
      { name: "description", content: "Cuéntanos cómo te has sentido y recibe tu invitación para seguir sirviendo." },
      { property: "og:title", content: "Tu siguiente paso · Gemas" },
      { property: "og:description", content: "Tu siguiente paso después de tu primer camino." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Cierre,
});

const PREGUNTAS: { key: keyof Omit<Encuesta, "comentario">; texto: string; opciones: string[] }[] = [
  { key: "sentimiento", texto: "¿Cómo te has sentido sirviendo?", opciones: ["Muy bien", "Bien", "Regular", "Mal"] },
  { key: "acompanado", texto: "¿Has servido solo o acompañado?", opciones: ["Con mi compañero de camino", "Con mi mentor", "Por mi cuenta"] },
  { key: "seguir", texto: "¿Quieres seguir sirviendo durante el curso?", opciones: ["Sí, con mi compañero de camino", "Sí", "No lo sé", "Ahora no"] },
];

function Cierre() {
  const e = useGemas();
  const [r, setR] = useState<Encuesta>({ sentimiento: "", acompanado: "", seguir: "", comentario: "" });
  const [pidiendo, setPidiendo] = useState(false);
  const omitida = !!e.encuesta && !e.encuesta.sentimiento;
  const completa = r.sentimiento && r.acompanado && r.seguir;
  const quiereSeguir = e.encuesta?.seguir.startsWith("Sí");

  return (
    <Shell>
      <h1 className="mt-2 text-[32px] font-semibold leading-[38px]">Tu siguiente paso</h1>
      <p className="text-sm text-muted-foreground">Tu servicio no tiene por qué acabar aquí.</p>

      {e.encuesta ? (
        <>
          <div className="mt-5 rounded-lg bg-mina p-5 text-perla shadow-card">
            <Destello className="size-8" />
            {quiereSeguir && e.camino === "familia" ? (
              <>
                <h2 className="mt-2 text-2xl font-semibold">Seguid brillando en casa</h2>
                <p className="mt-1 text-sm text-perla/80">Tu próxima sesión en casa te espera en «Tu camino». Si algún día quieres servir también en un grupo, escríbenos y te ayudamos.</p>
              </>
            ) : quiereSeguir ? (
              <>
                <h2 className="mt-2 text-2xl font-semibold">Te va a escribir tu coordinador</h2>
                <p className="mt-1 text-sm text-perla/80">
                  Tu mentor, si lo tienes, o el equipo de Gemas avisará al coordinador de tu zona. Te invitará en persona a servir en un grupo cerca de casa{e.encuesta.seguir.includes("compañero") ? ", junto a tu compañero de camino si es posible" : ""}.
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-2 text-2xl font-semibold">Gracias por servir</h2>
                <p className="mt-1 text-sm text-perla/80">Cuando quieras volver, la puerta está abierta.</p>
              </>
            )}
          </div>
          {omitida && (
            <button onClick={() => actualizar((s) => ({ ...s, encuesta: null }))} className="mt-4 w-full text-center text-sm font-bold text-esmeralda underline">
              ¿Al final te animas? Responder la encuesta
            </button>
          )}
          <a href="mailto:hola@gemasconproposito.com" className="mt-4 flex items-center justify-between rounded-lg border-2 border-border bg-card p-4 text-sm font-bold">
            ¿Prefieres escribirnos tú? Contacta aquí <ExternalLink className="size-4" />
          </a>
        </>
      ) : (
        <Seccion titulo="Encuesta corta" extra={<span className="text-xs font-bold text-muted-foreground">Opcional</span>}>
          <div className="space-y-5 rounded-lg bg-card p-5 shadow-card">
            {PREGUNTAS.map((p) => (
              <fieldset key={p.key}>
                <legend className="mb-2 font-bold">{p.texto}</legend>
                <div className="flex flex-wrap gap-2">
                  {p.opciones.map((o) => (
                    <button key={o} type="button" onClick={() => setR({ ...r, [p.key]: o })} className={`rounded-full border-2 px-4 py-2 text-sm font-bold ${r[p.key] === o ? "border-esmeralda bg-esmeralda-suave" : "border-border"}`}>
                      {o}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            <textarea value={r.comentario} onChange={(ev) => setR({ ...r, comentario: ev.target.value })} rows={2} placeholder="¿Algo más? (opcional)" className="w-full rounded-xl border-2 border-input bg-background p-3 text-sm outline-none focus:border-amatista" />
            <Button size="lg" className="w-full" disabled={!completa} onClick={() => actualizar((s) => ({ ...s, encuesta: r }))}>Enviar</Button>
            {pidiendo ? (
              <div className="rounded-lg bg-amatista-suave p-4 text-center">
                <p className="font-display text-lg font-bold">¿Nos regalas un minutito? 💛</p>
                <p className="mt-1 text-sm text-muted-foreground">Tus respuestas nos ayudan muchísimo a cuidar mejor a quienes vienen detrás de ti. Son solo tres toques, de verdad.</p>
                <div className="mt-3 flex flex-col gap-2">
                  <Button variant="esmeralda" onClick={() => setPidiendo(false)}>Vale, la respondo</Button>
                  <Button variant="soft" onClick={() => actualizar((s) => ({ ...s, encuesta: { sentimiento: "", acompanado: "", seguir: "", comentario: "" } }))}>Ahora no, gracias</Button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setPidiendo(true)} className="w-full text-center text-sm font-bold text-muted-foreground underline">Prefiero no responder</button>
            )}
          </div>
        </Seccion>
      )}
    </Shell>
  );
}
