import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, BadgeCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell, Seccion, Destello, SelectorLeccion } from "@/components/gemas/Shell";
import { PASOS } from "@/lib/contenido";
import { useGemas } from "@/lib/store";
import { siguientePaso, contarDirigidos, textoEstadoPaso } from "@/lib/camino";
import { prepararCaminoPublico } from "@/lib/invitado";
import { useAcceso } from "@/components/gemas/Acceso";
import { PedirCuenta } from "@/components/gemas/PedirCuenta";
import { necesitaCuentaParaPaso } from "@/lib/camino";
import { TuCompania } from "@/components/gemas/TuCompania";
import { useLeccion } from "@/lib/leccion";
import { NIVELES_FAMILIA } from "@/lib/familia";

export const Route = createFileRoute("/camino")({
  ssr: false,
  beforeLoad: prepararCaminoPublico,
  head: () => ({
    meta: [
      { title: "Mi camino · Gemas" },
      { name: "description", content: "Descubre el propósito de cada paso: materiales, cita, cualidad, canción, historia, dinámica y manualidad." },
      { property: "og:title", content: "Mi camino · Gemas" },
      { property: "og:description", content: "Mira dónde estás y cuál es tu siguiente paso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Camino,
});

function Camino() {
  const e = useGemas();
  const { uid } = useAcceso();
  if (!e.camino && !uid) return <Shell nav={false}><h1 className="mt-5 text-3xl">Elige tu camino</h1><Button asChild className="mt-5"><Link to="/empezar">Empezar sin cuenta</Link></Button></Shell>;
  if (e.camino === "familia") return <InicioFamilia />;
  return <CaminoServir />;
}

function InicioFamilia() {
  const e = useGemas();
  const l = useLeccion(e.leccionActual);
  const sig = siguientePaso(e.pasos);
  const total = contarDirigidos(e.pasos);
  const nivel = total === 0 ? 0 : total < PASOS.length ? 1 : 2;
  return (
    <Shell>
      <p className="mt-2 text-sm font-bold text-muted-foreground">¡Hola, {e.alias ?? "familia"}!</p>
      <h1 className="text-[32px] font-semibold leading-[38px]">{e.grupoCasa?.nombre || "Tu grupo en casa"}</h1>
      <SelectorLeccion />
      <section className="mt-5 overflow-hidden rounded-lg bg-rubi-suave shadow-card" aria-labelledby="gema-semana">
        <div className="h-2 bg-rubi" />
        <div className="p-5">
          <p id="gema-semana" className="text-xs font-bold uppercase tracking-wider text-rubi">La gema de esta semana</p>
          <h2 className="mt-1 text-2xl font-semibold">{l?.cualidad ?? "…"}</h2>
          {l?.actividad_familia && <p className="mt-2 text-sm"><strong>Idea para casa:</strong> {l.actividad_familia}</p>}
        </div>
      </section>
      <section className="mt-5 rounded-lg bg-mina p-5 text-perla shadow-card">
        <p className="text-xs font-bold uppercase tracking-wider text-ambar">Tu próxima sesión en casa</p>
        <h2 className="mt-1 text-2xl font-semibold">{sig ? `Sesión ${e.leccionActual}: ${l?.cualidad ?? ""}` : "¡Ciclo completado!"}</h2>
        <p className="mt-1 text-sm text-perla/80">{total}/{PASOS.length} momentos vividos. Cita, canción, historia, juego cooperativo y manualidad.</p>
        <Button asChild className="mt-4"><Link to="/preparar/$paso" params={{ paso: sig ?? "materiales" }}>Preparar la sesión</Link></Button>
      </section>
      <AccesoCamino />
      <Seccion titulo="Tu camino en casa">
        <ol className="space-y-2">
          {NIVELES_FAMILIA.map((n, i) => (
            <li key={n.nombre} className={`rounded-lg p-3 text-sm ${i === nivel ? "bg-rubi-suave ring-2 ring-rubi" : "bg-card"}`}><strong>{i + 1} · {n.nombre}</strong><span className="block text-muted-foreground">{n.texto}</span></li>
          ))}
        </ol>
      </Seccion>
      <Link to="/grupo-casa" className="mt-5 flex items-center justify-between rounded-lg border-2 border-dashed border-border bg-card p-4 text-sm">
        <span><strong>Tu grupo en casa</strong> · Edades y día habitual.</span><span className="font-bold text-rubi">Editar</span>
      </Link>
    </Shell>
  );
}

function CaminoServir() {
  const e = useGemas();
  const sig = siguientePaso(e.pasos);
  const pasoSig = PASOS.find((p) => p.id === sig);
  const total = contarDirigidos(e.pasos);
  const reconocimientos = PASOS.filter((p) => e.pasos[p.id]?.reconocimiento);

  return (
    <Shell>
      <p className="mt-2 text-sm font-bold text-muted-foreground">¡Hola, {e.alias ?? "colaborador"}!</p>
      <h1 className="text-[32px] font-semibold leading-[38px]">Tu camino</h1>
      <SelectorLeccion />

      {pasoSig ? (
        <div className="mt-5 overflow-hidden rounded-lg bg-mina p-5 text-perla shadow-card">
          <p className="text-xs font-bold uppercase tracking-wider text-ambar">Tu siguiente paso</p>
          <h2 className="mt-1 text-2xl font-semibold">{pasoSig.titulo}</h2>
          <p className="mt-1 text-sm text-perla/80">{pasoSig.descripcion} Prepara solo esto.</p>
          <Button asChild className="mt-4">
            <Link to="/preparar/$paso" params={{ paso: pasoSig.id }}>Preparar y ensayar</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-5 rounded-lg bg-ambar p-5 shadow-card">
          <Destello className="size-8" />
          <h2 className="mt-2 text-2xl font-semibold">¡Has facilitado un grupo entero!</h2>
          <p className="text-sm">Ya eres facilitador. Mira cuál puede ser tu siguiente paso.</p>
          <Button asChild variant="mina" className="mt-4"><Link to="/cierre">Seguir sirviendo</Link></Button>
        </div>
      )}

      <Seccion titulo="Los pasos" extra={<span className="text-sm font-bold text-muted-foreground">{total}/{PASOS.length}</span>}>
        <ol className="relative space-y-3 before:absolute before:top-4 before:bottom-4 before:left-[22px] before:w-1 before:rounded-full before:bg-border">
          {PASOS.map((p, i) => {
            const r = e.pasos[p.id];
            const esSig = p.id === sig;
            return (
              <li key={p.id} className="relative">
                <Link
                  to="/preparar/$paso"
                  params={{ paso: p.id }}
                  className={`flex items-center gap-4 rounded-lg p-3 pr-4 ${esSig ? "bg-card shadow-card ring-2 ring-esmeralda" : "bg-card/60"}`}
                >
                  <span className={`relative z-[1] grid size-11 shrink-0 place-items-center rounded-full font-display text-lg font-bold ${r?.dirigido ? p.color : "bg-muted text-muted-foreground"}`}>
                    {r?.dirigido ? <Check className="size-5" strokeWidth={3} /> : esSig ? i + 1 : <Lock className="size-4" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{p.titulo}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{p.descripcion}</span>
                    <span className="mt-2 block text-xs font-bold text-muted-foreground">
                      {textoEstadoPaso(r, Boolean(e.mentorCodigo)) ?? (esSig ? "Te toca" : "Más adelante")}
                    </span>
                  </span>
                  {r?.confirmado && r.por !== "propio" ? <Destello className="size-5" /> : r?.dirigido && <BadgeCheck className="size-5 text-esmeralda" />}
                </Link>
              </li>
            );
          })}
        </ol>
      </Seccion>

      <Link to="/guardar" className="mt-5 flex items-center justify-between rounded-lg border-2 border-dashed border-border bg-card p-4 text-sm">
        <span><strong>Mi cuenta</strong> · Tu perfil y tu camino.</span>
        <span className="font-bold text-esmeralda">Ver</span>
      </Link>

      <AccesoCamino />

      {reconocimientos.length > 0 && (
        <Seccion titulo="Lo que dice tu mentor">
          <ul className="space-y-2">
            {reconocimientos.map((p) => (
              <li key={p.id} className="rounded-lg bg-ambar-suave p-4">
                <p className="font-display text-lg font-semibold">«{e.pasos[p.id]?.reconocimiento}»</p>
                <p className="text-xs text-muted-foreground">Tras: {p.corto}</p>
              </li>
            ))}
          </ul>
        </Seccion>
      )}
    </Shell>
  );
}

function AccesoCamino() {
  const { uid } = useAcceso();
  const e = useGemas();
  if (uid) return <TuCompania />;
  return <><p className="mt-5 text-sm text-muted-foreground">Estás empezando sin cuenta. Tu avance es temporal y no se guarda al recargar.</p>{necesitaCuentaParaPaso(e.pasos, false) && <PedirCuenta motivo="Solo te quedan dos pasos. Entra para completarlos y conservar tu avance." />}<Link to="/empezar" className="mt-3 inline-block text-sm font-bold underline">Cambiar de camino</Link></>;
}
