import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Share2, RotateCcw, Lock, Sprout, Music, Home, Handshake, Compass, Sparkles, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Gema } from "./Gema";
import { Reveal, useVisible } from "./Reveal";
import { GEMAS, QUIZ, NIVELES, COMPANIA, gemaPorId, nombreGema } from "@/lib/home-contenido";
import { toast } from "sonner";
import { guardarIntencion } from "@/lib/intencion";
import { actualizar } from "@/lib/store";

export function Hero({ destino }: { destino: string }) {
  return (
    <section id="hero" className="relative bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-8 px-6 pt-8 pb-12 md:grid-cols-2 md:px-8 md:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs font-semibold shadow-card">✨ Gratis para familias · Sin publicidad · Para todas las familias</span>
          <h1 className="text-display mt-5">Ayuda a los peques a descubrir lo mejor que llevan dentro.</h1>
          <p className="text-entradilla mt-5 max-w-lg">Gemas te acompaña a crear y sostener espacios donde niñas y niños de 5 a 11 años cultivan cualidades como la bondad, la paciencia o la generosidad. Paso a paso, a tu ritmo, por tu cuenta o acompañado.</p>
          <p className="mt-4 font-display text-lg italic text-amatista">Lo mejor de ti puede hacer brillar lo mejor de otros.</p>
          <div className="mt-7 flex flex-col gap-3">
            <Button asChild size="lg" className="h-14 w-full justify-center px-6 shadow-soft"><Link to={destino}><Compass />Empieza tu camino</Link></Button>
            <Button asChild size="lg" variant="rubi" className="h-14 w-full justify-center px-6 shadow-soft"><Link to="/camino" onClick={() => { guardarIntencion("familia"); actualizar((s) => ({ ...s, camino: "familia" })); }}><Home />Hazlo en casa con tus peques</Link></Button>
            <Button asChild size="lg" variant="outline" className="h-14 w-full justify-center px-6 shadow-soft"><a href="#sesion"><Sparkles />¿Cómo es una sesión?</a></Button>
          </div>
          <Link to="/familias" className="mt-4 inline-block text-sm font-semibold text-esmeralda underline-offset-4 hover:underline">¿Eres familia? Mira la gema de esta semana →</Link>
        </div>
        <div className="mx-auto w-full max-w-[340px] rounded-[2rem] border border-border bg-card p-6 shadow-card md:max-w-[400px]">
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Así es el camino</p>
          <ol className="mt-4 space-y-3">
            {NIVELES.map((n, i) => (
              <li key={n.nombre} className={`flex items-center gap-3 rounded-2xl p-2.5 ${i === 0 ? "bg-esmeralda-suave" : "bg-background"}`}>
                <Gema color={n.color} apagada={i > 1} className="size-10 shrink-0" />
                <div className="min-w-0 flex-1"><p className="text-sm font-bold">Nivel {i + 1} · {n.nombre}</p><p className="truncate text-xs text-muted-foreground">{n.texto}</p></div>
                {i === 0 && <span className="rounded-full bg-esmeralda px-2 py-0.5 text-[10px] font-bold text-blanco">Empiezas aquí</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const BRILLOS = [
  { emoji: "🧒", titulo: "El del peque", texto: "Descubre y practica una cualidad con una canción, una historia, un juego y una manualidad.", fondo: "bg-esmeralda-suave" },
  { emoji: "🙋", titulo: "El de quien acompaña", texto: "Al preparar cada sesión, descubre también sus propias gemas y ve el efecto de lo que hace.", fondo: "bg-amatista-suave" },
  { emoji: "🏡", titulo: "El de la familia", texto: "Recibe la gema de la semana y una idea sencilla para seguir viviéndola en casa.", fondo: "bg-rubi-suave" },
];

export function PorQueExiste() {
  return (
    <section id="por-que" className="bg-perla py-14">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2>Cada peque es una mina llena de gemas</h2>
          <p className="text-entradilla mt-3">La bondad, la paciencia, la generosidad, la veracidad… Esas gemas no brillan solas: hace falta alguien que se anime a acompañarlas. Gemas existe para que cualquier persona pueda dar ese paso, y no lo dé sola.</p>
        </div>
        <h3 className="mt-10 text-center">Cada sesión enciende tres brillos</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {BRILLOS.map((b) => (
            <li key={b.titulo} className="rounded-lg bg-blanco p-6 shadow-soft">
              <span className={`grid size-12 place-items-center rounded-full text-2xl ${b.fondo}`} aria-hidden>{b.emoji}</span>
              <h3 className="mt-3 font-display">{b.titulo}</h3>
              <p className="mt-2 text-sm">{b.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const RUTAS: { icono: LucideIcon; titulo: string; texto: string; boton: string; familias: boolean }[] = [
  { icono: Sprout, titulo: "Quiero empezar a servir", texto: "No necesitas experiencia. Te enseñamos cómo es una sesión y empiezas por el nivel 1, y, si quieres, con un compañero de camino o un mentor.", boton: "Empezar el nivel 1", familias: false },
  { icono: Music, titulo: "Ya acompaño un grupo", texto: "Prepara la sesión de esta semana: cita, canción, historia, juego y manualidad en un solo lugar.", boton: "Preparar mi sesión", familias: false },
  { icono: Home, titulo: "Soy madre o padre", texto: "Cultiva cualidades en casa con tus hijos y sus amigos. Empieza con la gema de la semana o monta tu propio grupo.", boton: "Ver la gema de la semana", familias: true },
  { icono: Handshake, titulo: "Acompaño a otras personas", texto: "Si eres mentor o coordinas varios grupos, vincula a quien acompañas y sigue sus avances.", boton: "Acompañar", familias: false },
];

export function Rutas({ destino }: { destino: string }) {
  return (
    <section id="rutas" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-12 md:px-8">
      <h2 className="text-center">¿Cuál es tu caso?</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RUTAS.map((r) => {
          const Icono = r.icono;
          return (
          <li key={r.titulo} className="flex flex-col rounded-lg bg-esmeralda-suave p-6">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-background text-esmeralda"><Icono className="size-7" /></span>
            <h3 className="mt-3">{r.titulo}</h3>
            <p className="mt-2 flex-1 text-sm">{r.texto}</p>
            <Button asChild variant="esmeralda" className="mt-5 h-14 w-full justify-center whitespace-normal px-3 text-center text-sm leading-tight">
              {r.familias ? <Link to="/familias">{r.boton}<ArrowRight /></Link> : <Link to={destino}>{r.boton}<ArrowRight /></Link>}
            </Button>
            {r.familias && <Button asChild variant="outline" className="mt-2 h-14 w-full justify-center whitespace-normal px-3 text-center text-sm leading-tight"><Link to="/camino" onClick={() => { guardarIntencion("familia"); actualizar((s) => ({ ...s, camino: "familia" })); }}>Empezar en casa<ArrowRight /></Link></Button>}
          </li>
          );
        })}
      </ul>
      <p className="text-nota mt-6 text-center text-pizarra">Puedes empezar en un campus, en tu barrio o en casa con tus peques, por tu cuenta o acompañado.</p>
    </section>
  );
}

const PASOS_SESION = [
  { titulo: "Cita de inspiración", texto: "Una frase de uno de los grandes educadores espirituales de la humanidad, cada semana de uno distinto, para pensar juntos." },
  { titulo: "Canción", texto: "Cantar juntos para recordar la cualidad con alegría." },
  { titulo: "Historia", texto: "Un relato que da vida a la cualidad." },
  { titulo: "Juego cooperativo", texto: "Jugar colaborando, sin ganadores ni perdedores." },
  { titulo: "Manualidad", texto: "Crear con las manos un objeto que recuerda la cualidad y llevárselo a casa." },
];

export function AsiEsUnaSesion() {
  return (
    <section id="sesion" className="scroll-mt-20 bg-card py-14">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <h2 className="text-center">Así es una sesión</h2>
        <p className="text-entradilla mx-auto mt-3 max-w-xl text-center text-pizarra">Cada sesión gira en torno a una sola cualidad y dura alrededor de una hora.</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {PASOS_SESION.map((p, i) => (
            <li key={p.titulo} className="rounded-lg border border-border bg-background p-5">
              <span className="grid size-8 place-items-center rounded-full bg-esmeralda text-sm font-semibold text-blanco">{i + 1}</span>
              <h3 className="mt-3">{p.titulo}</h3>
              <p className="mt-1 text-sm text-pizarra">{p.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-xl text-center">Al terminar, las familias reciben una tarjeta con la gema de la semana y una idea para casa.</p>
      </div>
    </section>
  );
}

function tarjetaStories(nombre: string, frase: string): Promise<Blob | null> {
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const x = c.getContext("2d"); if (!x) return Promise.resolve(null);
  const css = getComputedStyle(document.documentElement);
  const v = (n: string) => css.getPropertyValue(n).trim();
  const g = x.createLinearGradient(0, 0, 1080, 1920);
  g.addColorStop(0, v("--esmeralda")); g.addColorStop(0.45, v("--ambar")); g.addColorStop(0.75, v("--gema-coral")); g.addColorStop(1, v("--amatista"));
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = v("--blanco"); x.beginPath(); x.roundRect(90, 520, 900, 880, 60); x.fill();
  x.fillStyle = v("--mina"); x.textAlign = "center";
  x.font = "bold 56px 'Figtree', sans-serif"; x.fillText("Mi gema es", 540, 700);
  x.font = "600 104px 'Fraunces', Georgia, serif"; x.fillText(nombre, 540, 860);
  x.font = "48px 'Figtree', sans-serif";
  const palabras = frase.split(" "); let linea = ""; let y = 1010;
  for (const p of palabras) { if (x.measureText(linea + p).width > 760) { x.fillText(linea, 540, y); linea = ""; y += 66; } linea += p + " "; }
  x.fillText(linea, 540, y);
  x.font = "600 50px 'Fraunces', Georgia, serif"; x.fillText("¡Descubre tu gema en Gemas! ✨", 540, 1700);
  return new Promise((r) => c.toBlob(r, "image/png"));
}

export function GemQuiz({ destino }: { destino: string }) {
  const [respuestas, setRespuestas] = useState<string[]>([]);
  const terminado = respuestas.length === QUIZ.length;
  const conteo = respuestas.reduce<Record<string, number>>((a, id) => ({ ...a, [id]: (a[id] ?? 0) + 1 }), {});
  const ganadora = gemaPorId(Object.entries(conteo).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "amor");
  const actual = QUIZ[respuestas.length];
  const compartir = async () => {
    const texto = `Mi gema es ${ganadora.nombre}: ${ganadora.frase} ¡Descubre tu gema! ✨`;
    const blob = await tarjetaStories(ganadora.nombre, ganadora.frase);
    const file = blob ? new File([blob], "mi-gema.png", { type: "image/png" }) : null;
    try {
      if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text: texto });
      if (navigator.share) return await navigator.share({ text: texto, url: window.location.origin });
      if (blob) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "mi-gema.png"; a.click(); toast.success("Tarjeta descargada, ¡lista para tus stories!"); }
    } catch { /* compartir cancelado */ }
  };
  return (
    <section id="descubre" className="mx-auto max-w-3xl px-6 py-14 md:px-8">
      <Reveal className="text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-esmeralda">Descubre tu gema · 30 segundos</p>
        <h2 className="mt-2 text-3xl font-semibold md:text-4xl">¡Descubre tu gema!</h2>
        <p className="mt-2 text-muted-foreground">Tres preguntas, medio minuto y cero registro. A ver cuál te toca.</p>
      </Reveal>
      <div className="mt-8 rounded-[2rem] bg-card p-6 shadow-card md:p-8" aria-live="polite">
        {!terminado && actual ? (
          <div key={respuestas.length} className="animate-pop">
            <div className="flex gap-1.5" aria-label={`Pregunta ${respuestas.length + 1} de ${QUIZ.length}`}>
              {QUIZ.map((_, i) => <span key={i} className={`h-2 flex-1 rounded-full ${i <= respuestas.length ? "bg-esmeralda" : "bg-muted"}`} />)}
            </div>
            <h3 className="mt-5 text-xl font-semibold md:text-2xl">{actual.pregunta}</h3>
            <div className="mt-5 grid gap-3">
              {actual.opciones.map((o) => (
                <button key={o.texto} type="button" onClick={() => setRespuestas([...respuestas, o.gema])} className="rounded-2xl border-2 border-border bg-background p-4 text-left font-bold transition hover:-translate-y-0.5 hover:border-esmeralda focus-visible:border-esmeralda focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{o.texto}</button>
              ))}
            </div>
          </div>
        ) : (
          <div className="relative animate-pop text-center">
            <div className="confeti" aria-hidden>{Array.from({ length: 14 }).map((_, i) => <i key={i} style={{ left: `${(i * 7.3) % 100}%`, animationDelay: `${(i % 5) * 0.12}s` }} className={["bg-rubi", "bg-ambar", "bg-esmeralda", "bg-amatista"][i % 4]} />)}</div>
            <Gema color={ganadora.color} className="brillo mx-auto size-24" />
            <p className="mt-4 text-sm font-bold text-muted-foreground">Tu gema es…</p>
            <h3 className="text-3xl font-semibold">{nombreGema(ganadora.nombre)}</h3>
            <p className="mx-auto mt-2 max-w-sm leading-relaxed">{ganadora.frase}</p>
            <div className="mx-auto mt-6 grid max-w-sm gap-3">
              <Button asChild size="lg" className="h-14 w-full justify-center px-6 shadow-soft"><Link to={destino}>¡Empieza con tu gema!<ArrowRight /></Link></Button>
              <Button variant="outline" size="lg" onClick={compartir} className="h-14 w-full justify-center px-6 shadow-soft"><Share2 />Compartir</Button>
            </div>
            <button type="button" onClick={() => setRespuestas([])} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-muted-foreground underline underline-offset-4"><RotateCcw className="size-3.5" />Jugar otra vez</button>
          </div>
        )}
      </div>
    </section>
  );
}

function Nivel({ n, i }: { n: (typeof NIVELES)[number]; i: number }) {
  const [ref, visible] = useVisible<HTMLLIElement>(0.6);
  return (
    <li ref={ref} className="relative flex gap-4 md:h-full md:flex-col md:items-center md:text-center">
      <span className={`relative z-10 flex size-16 shrink-0 items-center justify-center rounded-2xl bg-card shadow-card transition duration-700 ${visible ? "" : "grayscale opacity-50"}`}>
        <Gema color={n.color} className={`size-10 ${visible ? "brillo" : ""}`} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col md:w-full">
        <p className="text-xs font-bold uppercase text-muted-foreground">Nivel {i + 1}</p>
        <h3 className="text-xl font-semibold">{n.nombre}</h3>
        <p className="mt-1 mb-3 text-sm leading-relaxed">{n.texto}</p>
        <span className="mt-3 flex min-h-12 items-center justify-center self-start rounded-full bg-esmeralda-suave px-3 py-1.5 text-center text-xs font-bold md:mt-auto md:w-full md:self-stretch">🔓 {n.ganas}</span>
      </div>
    </li>
  );
}

export function PathMap() {
  return (
    <section id="camino" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">Tu camino, nivel a nivel</h2>
          <p className="mt-2 font-bold">Cada misión que completas es un regalo para un peque. Y mientras tanto creces tú: subes de nivel y descubres una gema nueva, a tu ritmo.</p>
        </Reveal>
        <ol className="relative mt-10 grid gap-8 md:grid-cols-5 md:gap-4">
          <span aria-hidden className="absolute top-2 bottom-2 left-8 w-1 rounded-full bg-gema md:top-8 md:right-[10%] md:bottom-auto md:left-[10%] md:h-1 md:w-auto" />
          {NIVELES.map((n, i) => <Nivel key={n.nombre} n={n} i={i} />)}
        </ol>
      </div>
    </section>
  );
}

export function ImpactChain() {
  const cadena = [["🙋", "Tú"], ["🧒", "Un peque"], ["🏡", "Su familia"], ["🌍", "Tu comunidad"]];
  return (
    <section id="impacto" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-14 md:px-8">
      <Reveal className="mx-auto max-w-2xl text-center"><h2 className="text-3xl font-semibold leading-tight md:text-4xl">Un grupo alegre cambia a un peque. Un peque cambia su familia. Y así, poquito a poquito, cambia un barrio entero.</h2></Reveal>
      <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-6">
        {cadena.map(([e, t], i) => (
          <div key={t} className="flex items-center gap-3 md:gap-6">
            <div className="onda relative flex size-20 flex-col items-center justify-center rounded-full bg-card shadow-card md:size-24" style={{ animationDelay: `${i * 0.5}s` }}>
              <span className="text-2xl" aria-hidden>{e}</span><span className="text-xs font-bold">{t}</span>
            </div>
            {i < cadena.length - 1 && <ArrowRight className="size-5 text-esmeralda" aria-hidden />}
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export function Empezando({ destino }: { destino: string }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-14 text-center md:px-8">
      <Reveal className="rounded-lg bg-esmeralda-suave p-8">
        <h2>Estamos empezando, y queremos hacerlo bien</h2>
        <p className="text-entradilla mx-auto mt-3 max-w-xl">Gemas vive su primer piloto en un campus de invierno, del 18 de diciembre de 2026 al 7 de enero de 2027. Medimos lo que de verdad importa: cuántas personas siguen acompañando a los peques tres meses después. Pronto compartiremos los resultados.</p>
        <div className="mx-auto mt-6 grid max-w-md gap-3">
          <Button asChild size="lg" variant="esmeralda" className="h-14 w-full justify-center px-6 shadow-soft"><Link to={destino}>Empezar el nivel 1<ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline" className="h-14 w-full justify-center px-6 shadow-soft"><Link to="/centros">¿Eres un centro o una entidad?</Link></Button>
        </div>
      </Reveal>
    </section>
  );
}

export function NeverAlone() {
  const [girada, setGirada] = useState<number | null>(null);
  return (
    <section className="mx-auto max-w-5xl px-6 py-14 md:px-8">
      <Reveal className="text-center"><h2 className="text-3xl font-semibold md:text-4xl">Solo o acompañado, tú eliges</h2><p className="mt-2 text-muted-foreground">Puedes empezar por tu cuenta. Y cuando quieras, suma compañía:</p></Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {COMPANIA.map((c, i) => (
          <button key={c.titulo} type="button" aria-pressed={girada === i} onClick={() => setGirada(girada === i ? null : i)} className="h-44 rounded-3xl perspective-[900px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className={`relative block size-full transition-transform duration-500 transform-3d ${girada === i ? "rotate-y-180" : ""}`}>
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl bg-card border border-border backface-hidden"><span className="text-4xl" aria-hidden>{c.emoji}</span><span className="text-lg font-bold">{c.titulo}</span></span>
              <span className="absolute inset-0 flex items-center justify-center rounded-3xl bg-mina p-6 text-center font-bold text-perla backface-hidden rotate-y-180">{c.detras}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function GemCollection() {
  return (
    <section className="bg-mina py-14 text-perla">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <Reveal className="text-center"><h2 className="text-3xl font-semibold text-perla md:text-4xl">Las gemas que irás descubriendo</h2></Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {GEMAS.map((g) => (
            <li key={g.id} className="relative flex flex-col items-center rounded-2xl bg-perla/5 p-4 text-center">
              <Lock className="absolute top-2.5 right-2.5 size-3 opacity-50" aria-label="Por descubrir" />
              <Gema color={g.color} className="size-12" />
              <p className="mt-2 font-display text-lg font-semibold text-perla">{g.nombre}</p>
              <p className="mt-1 text-xs leading-snug text-perla/75">{g.desbloqueo}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCTA({ destino }: { destino: string }) {
  return (
    <section id="cta-final" className="relative overflow-hidden bg-ambar-suave px-6 py-16 text-center">
      <div className="particulas" aria-hidden>{Array.from({ length: 10 }).map((_, i) => <i key={i} style={{ left: `${i * 10 + 4}%`, animationDelay: `${i * 0.7}s` }} />)}</div>
      <div className="relative mx-auto max-w-xl">
        <h2 className="text-3xl font-semibold md:text-4xl">Tus ganas de aportar ya son un comienzo.</h2>
        <p className="mt-3 text-lg font-bold">No hace falta experiencia. Ven como eres.</p>
        <Button asChild size="lg" variant="outline" className="mx-auto mt-7 h-14 w-full max-w-md justify-center border-mina bg-mina px-6 text-base text-perla shadow-soft hover:bg-mina/90 hover:text-perla"><Link to={destino}>¡Empezar el nivel 1!<ArrowRight /></Link></Button>
      </div>
    </section>
  );
}

export function SupportBlock() {
  return (
    <section id="quienes-somos" className="mx-auto flex max-w-5xl scroll-mt-20 flex-col items-start justify-between gap-4 px-6 py-10 md:flex-row md:items-center md:px-8">
      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">Gemas es un proyecto educativo e independiente. Lo esencial es gratis para siempre para familias y para quien empieza, sin publicidad y sin vender datos. Acompañamos a personas que quieren crear espacios donde niñas y niños de 5 a 11 años descubren y cultivan sus cualidades.</p>
      <Button asChild variant="outline" className="shrink-0"><Link to="/quienes-somos">Quiénes somos</Link></Button>
    </section>
  );
}

export function CtaFlotante({ destino }: { destino: string }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const ids = ["hero", "cta-final", "pie"];
    const estado = new Map<string, boolean>();
    const obs = new IntersectionObserver((es) => {
      es.forEach((e) => estado.set(e.target.id, e.isIntersecting));
      const heroPasado = !estado.get("hero") && (document.getElementById("hero")?.getBoundingClientRect().bottom ?? 1) < 0;
      setVer(heroPasado && !estado.get("cta-final") && !estado.get("pie"));
    }, { threshold: 0 });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <div className={`fixed inset-x-4 bottom-4 z-30 transition md:hidden ${ver ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`} aria-hidden={!ver}>
      <Button asChild size="lg" className="h-14 w-full text-base shadow-soft"><Link to={destino} tabIndex={ver ? 0 : -1}>Empieza tu camino<ArrowRight /></Link></Button>
    </div>
  );
}
