import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { historiasParaEdades } from "@/lib/historias";
import { materialesManualidad } from "@/lib/manualidad";
import { ArrowLeft, ArrowRight, Volume2, ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { prepararCaminoPublico } from "@/lib/invitado";
import { useAcceso } from "@/components/gemas/Acceso";
import { PedirCuenta } from "@/components/gemas/PedirCuenta";
import { necesitaCuentaParaPaso } from "@/lib/camino";
import { ManualidadIA } from "@/components/gemas/ManualidadIA";
import { EdadesEnCasa } from "@/components/gemas/EdadesEnCasa";
import { Shell, Seccion, Destello, SelectorLeccion } from "@/components/gemas/Shell";
import { PASOS, RUHI, PREGUNTAS_REFLEXION, type PasoId } from "@/lib/contenido";
import { useLeccion, type Leccion } from "@/lib/leccion";
import { enPasos, suavizar, registrarPasoHecho } from "@/lib/camino";
import { adaptacionEdades, PARA_CASA, textosPaso, type FranjaEdad } from "@/lib/familia";
import { actualizar, hoy, nuevoId, useGemas } from "@/lib/store";

export const Route = createFileRoute("/preparar/$paso")({
  ssr: false,
  beforeLoad: prepararCaminoPublico,
  loader: ({ params }) => {
    const paso = PASOS.find((p) => p.id === params.paso);
    if (!paso) throw notFound();
    return { paso };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.paso.titulo} · Gemas` : "Preparar · Gemas" },
      { name: "description", content: "Prepara y ensaya el paso que te toca dirigir." },
      { property: "og:title", content: loaderData ? `${loaderData.paso.titulo} · Gemas` : "Preparar · Gemas" },
      { property: "og:description", content: "Prepara la cita, la canción o la historia antes de la sesión." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Preparar,
});

function escuchar(texto: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = "es-ES";
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

function Preparar() {
  const { paso } = Route.useLoaderData();
  const { uid } = useAcceso();
  const e = useGemas();
  const registro = e.pasos[paso.id];
  const leccion = useLeccion(e.leccionActual);
  const [reflexion, setReflexion] = useState("");
  const [pregunta] = useState(PREGUNTAS_REFLEXION[Math.max(0, PASOS.findIndex((p) => p.id === paso.id)) % PREGUNTAS_REFLEXION.length]);
  const [guardada, setGuardada] = useState(false);

  const guardarReflexion = () => {
    if (!uid || !reflexion.trim()) return;
    actualizar((s) => ({ ...s, reflexiones: [{ id: nuevoId(), fecha: new Date().toISOString(), leccion: e.leccionActual, texto: reflexion.trim(), pregunta: e.tipo === "mentor" ? "¿Qué observas en los peques? ¿Qué ideas te surgen para el grupo?" : pregunta, compartir: "solo_yo" }, ...s.reflexiones] }));
    setReflexion("");
    setGuardada(true);
  };

  const marcar = () => {
    if (necesitaCuentaParaPaso(e.pasos, Boolean(uid))) return;
    actualizar((s) => ({ ...s, pasos: { ...s.pasos, [paso.id]: registrarPasoHecho(Boolean(s.mentorCodigo), hoy()) } }));
  };

  const esMentor = e.tipo === "mentor";
  const familia = e.camino === "familia";
  const adaptacion = adaptacionEdades(e.grupoCasa?.edades ?? [], paso.id);
  const textos = textosPaso(familia, paso.id === "materiales");
  const volverA = esMentor ? "/lecciones" : "/camino";

  if (!registro?.dirigido && necesitaCuentaParaPaso(e.pasos, Boolean(uid))) return <Shell><Link to="/camino" className="mt-5 inline-block font-bold underline">Volver a Mi camino</Link><h1 className="mt-5 text-3xl">{paso.titulo}</h1><PedirCuenta motivo="Solo te quedan dos pasos de esta cualidad. Entra con tu correo para continuar y conservar tu avance." /></Shell>;

  return (
    <Shell>
      <Link to={volverA} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-muted-foreground">
        <ArrowLeft className="size-4" /> {esMentor ? "Sesiones" : "Mi camino"}
      </Link>
      <Timeline actual={paso.id} pasos={e.pasos} />
      <h1 className="mt-2 text-[32px] font-semibold leading-[38px]">{paso.titulo}</h1>
      <p className="text-sm text-muted-foreground">{paso.descripcion}</p>
      <SelectorLeccion etiqueta="Cualidad de esta sesión" />
      {(paso.id === "historia" || paso.id === "manualidad") && <EdadesEnCasa />}
      {familia && (paso.id === "historia" || paso.id === "manualidad") && adaptacion.length > 0 && (
        <section className="mt-5 rounded-lg border-2 border-rubi bg-rubi-suave p-4" aria-label="Adaptación para tus peques">
          <p className="text-xs font-bold uppercase tracking-wider text-rubi">Adaptación para tus peques</p>
          <ul className="mt-2 space-y-1 text-sm">{adaptacion.map((a) => <li key={a.franja}><strong>{a.franja}:</strong> {a.texto}</li>)}</ul>
        </section>
      )}
      {leccion ? <Ensayo key={`${paso.id}-${leccion.numero}`} id={paso.id} l={leccion} edades={e.grupoCasa?.edades ?? []} /> : <p className="mt-6 text-sm text-muted-foreground">Cargando la sesión…</p>}
      {familia && (
        <Seccion titulo="Para hacerlo en casa">
          <ul className="space-y-2 rounded-lg bg-rubi-suave p-4 text-sm">{PARA_CASA[paso.id].map((c) => <li key={c}>• {c}</li>)}</ul>
        </Seccion>
      )}

      <div className="mt-5 rounded-lg bg-amatista-suave p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-amatista">{esMentor ? "Mis observaciones e ideas" : "Antes de la sesión · Mis gemas"}</p>
        <p className="mt-1 font-display text-lg font-semibold">{esMentor ? "¿Qué observas en los peques? ¿Qué ideas te surgen para el grupo?" : pregunta}</p>
        {guardada ? (
          <p className="mt-2 flex items-center gap-2 text-sm font-bold"><Check className="size-4 text-esmeralda" /> Guardada en <Link to="/reflexiones" className="underline">Mis reflexiones</Link></p>
        ) : (
          <>
            <textarea value={reflexion} onChange={(ev) => setReflexion(ev.target.value)} rows={3} placeholder="Escribe con calma, solo lo ves tú." className="mt-3 w-full rounded-xl border-2 border-input bg-card p-3 text-sm outline-none focus:border-amatista" />
            {esMentor && <p className="mt-1 text-xs text-muted-foreground">Sin nombres ni datos personales de los peques, por favor.</p>}
            {uid ? <Button variant="mina" size="sm" className="mt-2" onClick={guardarReflexion} disabled={!reflexion.trim()}>Guardar reflexión</Button> : <PedirCuenta motivo="Para guardar tus pensamientos de forma privada necesitas entrar con tu correo. Lo que escribas aquí sin cuenta no se guarda." />}
          </>
        )}
      </div>

      <a href={leccion?.historia_url ?? RUHI} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-between rounded-lg border-2 border-border bg-card p-4 text-sm font-bold">
        Material original de la sesión <ExternalLink className="size-4" />
      </a>
      <p className="mt-2 text-xs text-muted-foreground">Las historias de esta sesión son originales de Gemas y se muestran completas según las edades elegidas. El enlace lleva al material de referencia de la sesión.</p>

      {!esMentor && (
      <div className="mt-7 rounded-lg bg-card p-5 text-center shadow-card">
        {registro?.dirigido ? (
          <>
            <Destello className="mx-auto size-8 animate-pop" />
            <p className="mt-2 font-display text-xl font-bold">{textos.hecho}</p>
            {registro.confirmado && registro.por !== "propio" ? <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-ambar-suave px-3 py-1 text-sm font-bold"><Destello className="size-4" /> Confirmado por tu mentor</p> : registro.confirmado ? <p className="text-sm text-muted-foreground">Cuenta para tu camino.</p> : <p className="text-sm text-muted-foreground">Pendiente de tu mentor.</p>}
            <div className="mt-4 flex flex-col gap-2">
              <Button asChild variant="esmeralda"><Link to="/gemas">Anotar un momento con los peques</Link></Button>
              <Button asChild variant="soft"><Link to="/tarjeta">{familia ? "Compartir la tarjeta con las familias de sus amigos" : "Crear la tarjeta para las familias"}</Link></Button>
            </div>
          </>
        ) : (
          <>
            <p className="font-display text-xl font-bold">{textos.pregunta}</p>
            <Button size="lg" className="mt-3 w-full" onClick={marcar}>{e.mentorCodigo ? textos.boton : "Lo he hecho"}</Button>
          </>
        )}
      </div>
      )}
      <SiguienteAnterior actual={paso.id} volverA={volverA} esMentor={esMentor} />
    </Shell>
  );
}

function Ensayo({ id, l, edades }: { id: PasoId; l: Leccion; edades: FranjaEdad[] }) {
  if (id === "materiales")
    return (
      <>
        <Seccion titulo={`La cualidad: ${l.cualidad}`} extra={<Escuchar texto={l.explicacion_virtud} />}>
          <p className="rounded-lg bg-amatista-suave p-5">{l.explicacion_virtud}</p>
        </Seccion>
        <Seccion titulo="Para el juego cooperativo">
          <Checklist texto={l.dinamica_materiales} vacio="Este juego no necesita materiales." />
        </Seccion>
        <Seccion titulo="Para la manualidad">
          <Checklist texto={l.manualidad_materiales} vacio="Esta manualidad no necesita materiales." />
        </Seccion>
        <Seccion titulo="Antes de la sesión">
          <Pautas items={["Reúne los materiales unos días antes y guárdalos en una bolsa.", "Prepara un ejemplo terminado para enseñarlo.", "Cuenta los peques que vendrán y prepara material de sobra."]} />
        </Seccion>
      </>
    );
  if (id === "cita") return <CitaInspiracion cita={l.cita ?? ""} autor={l.cita_autor} fuente={l.cita_fuente} url={l.cita_url} pregunta={l.cita_pregunta} />;
  if (id === "cancion")
    return (
      <Seccion titulo="Ensaya la canción">
        <div className="rounded-lg bg-esmeralda-suave p-5">
          <p className="font-display text-xl font-semibold">{l.cancion_titulo}</p>
          {l.cancion_url && (
            <a href={l.cancion_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold underline">
              Escúchala y aprende la letra <ExternalLink className="size-4" />
            </a>
          )}
        </div>
      </Seccion>
    );
  if (id === "historia")
    return (
      <>
        {!edades.length && <p className="mt-5 text-sm text-muted-foreground">Sin edades indicadas, te mostramos la historia de 7–8 años. Marca una o varias franjas para ver sus versiones.</p>}
        {historiasParaEdades(l.historias_edades, edades).map((h) => (
          <Seccion key={h.franja} titulo={`${h.titulo} · ${h.franja}`} extra={<Escuchar texto={h.texto} />}>
            <article aria-label={`Historia para ${h.franja}`} className="rounded-lg bg-esmeralda-suave p-5">
              <p className="text-xs font-bold text-muted-foreground">Historia original de Gemas · Lectura: {h.lectura}</p>
              <p className="mt-3 whitespace-pre-line">{h.texto}</p>
              <p className="mt-4 font-semibold">Para pensar juntos</p>
              <p className="mt-1">{h.pregunta}</p>
            </article>
          </Seccion>
        ))}
        <Seccion titulo="Pautas para contarla">
          <Pautas items={["Léela entera dos veces en casa y cuéntala en voz alta una vez.", "No hace falta memorizarla: cuéntala con tus palabras.", "Mira a los peques a los ojos y haz pausas en los momentos clave.", "Si te quedas en blanco, respira y retoma la historia."]} />
        </Seccion>
      </>
    );
  if (id === "dinamica") {
    const d = enPasos(l.dinamica);
    return (
      <Seccion titulo={d.titulo ? `Juego cooperativo: ${d.titulo}` : "Juego cooperativo"}>
        <Pautas items={d.pasos} />
      </Seccion>
    );
  }
  const m = enPasos(l.manualidad_pasos);
  return (
    <>
      {l.manualidad_materiales && (
        <Seccion titulo="Materiales">
          <ul className="list-inside list-disc rounded-lg bg-esmeralda-suave p-4 text-sm">{materialesManualidad(l.manualidad_materiales).map((t) => <li key={t}>{suavizar(t)}</li>)}</ul>
        </Seccion>
      )}
      <Seccion titulo="Manualidad base · Paso a paso">
        <Pautas items={m.pasos} />
      </Seccion>
      {l.manualidad_refuerzo && (
        <Seccion titulo="Cómo refuerza la cualidad">
          <p className="rounded-lg bg-amatista-suave p-4 text-sm">{suavizar(l.manualidad_refuerzo)}</p>
        </Seccion>
      )}
      <Seccion titulo="¿Quieres otra idea?">
        <ManualidadConCuenta key={`${l.numero}-${edades.join("-")}`} virtud={l.cualidad} explicacion={l.explicacion_virtud} leccion={l.numero} edades={edades} base={`${l.manualidad_pasos ?? ""} Cómo refuerza: ${l.manualidad_refuerzo ?? ""}`} />
      </Seccion>
    </>
  );
}

function ManualidadConCuenta(props: { virtud: string; explicacion: string | null; leccion: number; edades: FranjaEdad[]; base: string }) {
  const { uid } = useAcceso();
  return uid ? <ManualidadIA {...props} /> : <PedirCuenta motivo="Entra para crear y guardar tus ideas de manualidades. La manualidad de la sesión está disponible sin cuenta." />;
}

function Checklist({ texto, vacio }: { texto: string | null; vacio: string }) {
  const items = materialesManualidad(texto).map(suavizar);
  const [marcados, setMarcados] = useState<Set<number>>(new Set());
  if (!items.length) return <p className="rounded-lg bg-ambar-suave p-4 text-sm">{vacio}</p>;
  const toggle = (i: number) =>
    setMarcados((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  return (
    <div>
      <ul className="space-y-2">
        {items.map((t, i) => {
          const hecho = marcados.has(i);
          return (
            <li key={i}>
              <button onClick={() => toggle(i)} aria-pressed={hecho} className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left text-sm shadow-card transition-colors ${hecho ? "bg-esmeralda-suave" : "bg-card"}`}>
                <span className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${hecho ? "border-esmeralda bg-esmeralda text-primary-foreground" : "border-border bg-card"}`}>
                  {hecho && <Check className="size-4" strokeWidth={3} />}
                </span>
                <span className={hecho ? "text-muted-foreground line-through" : ""}>{t}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">{marcados.size}/{items.length} listos · toca cada material cuando lo tengas</p>
    </div>
  );
}

function Escuchar({ texto }: { texto: string | null }) {
  if (!texto) return null;
  return <Button variant="soft" size="sm" onClick={() => escuchar(texto)}><Volume2 /> Escuchar</Button>;
}

function Pautas({ items }: { items: string[] }) {
  return (
    <ol className="space-y-2">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 rounded-2xl bg-card p-3 text-sm shadow-card">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ambar font-bold">{i + 1}</span>
          {t}
        </li>
      ))}
    </ol>
  );
}

function CitaInspiracion({ cita, autor, fuente, url, pregunta }: { cita: string; autor: string | null; fuente: string | null; url: string | null; pregunta: string | null }) {
  return (
    <Seccion titulo="Cita de inspiración" extra={cita ? <Escuchar texto={cita} /> : undefined}>
      <figure className="rounded-lg bg-amatista-suave px-6 py-8">
        <blockquote className="cita-inspiracion">{cita}</blockquote>
        {autor && <figcaption className="cita-autor mt-4">— {autor}</figcaption>}
        {fuente && <p className="text-nota mt-1 text-pizarra">{fuente}</p>}
        {url && (
          <a href={url} target="_blank" rel="noreferrer" className="text-nota mt-3 inline-flex items-center gap-1 text-amatista underline">
            Ver la cita en su fuente original <ExternalLink className="size-3.5" />
          </a>
        )}
      </figure>
      <div className="mt-4 rounded-lg border border-border bg-card p-5">
        <p className="text-sm font-semibold text-pizarra">Para reflexionar con los peques</p>
        {pregunta ? <p className="mt-1 text-base">{pregunta}</p> : <p className="mt-1 text-sm italic text-pizarra">Pregunta pendiente</p>}
      </div>
    </Seccion>
  );
}

function Timeline({ actual, pasos }: { actual: PasoId; pasos: Record<string, { dirigido?: boolean } | undefined> }) {
  return (
    <nav aria-label="Pasos del camino" className="sticky top-0 z-10 -mx-4 mt-3 bg-background/95 px-4 py-2 backdrop-blur">
      <ol className="flex items-start justify-between gap-1">
        {PASOS.map((p, i) => {
          const activo = p.id === actual;
          const hecho = pasos[p.id]?.dirigido;
          return (
            <li key={p.id} className="relative flex flex-1 flex-col items-center">
              {i > 0 && <span className={`absolute right-1/2 top-4 h-0.5 w-full -translate-y-1/2 ${hecho ? "bg-esmeralda" : "bg-border"}`} />}
              <Link to="/preparar/$paso" params={{ paso: p.id }} aria-current={activo ? "step" : undefined} className="relative z-10 flex flex-col items-center gap-1">
                <span className={`flex size-8 items-center justify-center rounded-full border-2 text-xs font-bold ${activo ? "border-esmeralda bg-esmeralda text-primary-foreground" : hecho ? "border-esmeralda bg-esmeralda text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
                  {hecho && !activo ? <Check className="size-4" /> : i + 1}
                </span>
                <span className={`text-center text-[10px] leading-tight ${activo ? "font-bold text-foreground" : "text-muted-foreground"}`}>{p.corto}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function SiguienteAnterior({ actual, volverA, esMentor }: { actual: PasoId; volverA: string; esMentor: boolean }) {
  const i = PASOS.findIndex((p) => p.id === actual);
  const ant = PASOS[i - 1];
  const sig = PASOS[i + 1];
  return (
    <div className="mt-5 flex gap-2">
      {ant ? (
        <Button asChild variant="soft" className="flex-1"><Link to="/preparar/$paso" params={{ paso: ant.id }}><ArrowLeft className="size-4" /> {ant.corto}</Link></Button>
      ) : <span className="flex-1" />}
      {sig ? (
        <Button asChild variant="esmeralda" className="flex-1"><Link to="/preparar/$paso" params={{ paso: sig.id }}>{sig.corto} <ArrowRight className="size-4" /></Link></Button>
      ) : (
        <Button asChild variant="esmeralda" className="flex-1"><Link to={volverA}>{esMentor ? "Volver a Sesiones" : "Volver a Mi camino"}</Link></Button>
      )}
    </div>
  );
}
