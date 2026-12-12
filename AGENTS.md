<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All lesson virtue pickers reuse `SelectorVirtud` and its short editorial purposes, so selection stays consistent across the path, gems, cards and mentor lessons.
- `/` is the public purpose-led home; account actions link to `/auth` or `/perfil` without automatic redirects, keeping the welcome accessible while private screens remain gated.
- `src/lib/store.ts` is an in-memory session view; `estados_usuario` persists owner-scoped state and legacy unscoped device state is never imported into accounts.
- Session content (24 sessions) lives in the `lecciones` table (prayers in `oraciones`/`lecciones.oracion*` are deprecated and never shown), loaded from the owner's spreadsheet; Gemas stories use `historias_edades`/`historiasParaEdades`; Ruhí stays linked.
- `src/lib/nube.ts` hydrates only the authenticated owner's Cloud state and serializes saves; linked mentors/companions read only authorized progress and shared notes, never the private snapshot.
- Path logic (next step, counts) lives in `src/lib/camino.ts` with tests beside it.
- Profile submission and private-screen gating reuse `puedeAccederPorEdad`; age-13 access also requires verified family acceptance, never a checkbox. Keep it blocked until the family-email flow is connected.
- The pre-sign-in birth-date check is ephemeral and sends no data; existing-account login remains separate because Auth creates provisional identities before profile completion.
- The single family-permission notice uses `necesitaAvisoPermiso` and owner-scoped Cloud state so reading it survives a new session.
- Both roles reuse the lesson-linked reflections editor and store; mentor reflections never update path progress.
- Personal reflections and child observations share CRUD helpers in `src/lib/reflexiones.ts`; new entries require a virtue and ISO creation date, edits preserve creation dates, and child observations stay owner-private in the Cloud snapshot.
- `Acceso` owns the global auth subscription and logout teardown; the `_authenticated` layout validates the user and profile before rendering private screens.
- Email access uses the Cloud Auth OTP helpers in `src/lib/acceso-otp.ts` for both new and existing accounts; only verified sessions unlock access, avoiding custom credentials or OTP storage.
- Unique normalized aliases are enforced by a database index and trigger; duplicate legacy aliases must be reclaimed through the profile form.
- Mentor role requires a one-use code from codigos_mentor reserved for one email and redeemed via canjear_codigo_mentor (matches the JWT email); elegir_tipo refuses mentor otherwise; the responsable role is the admin who generates codes.
- Donations are paused: /donar permanently redirects to /quienes-somos#colabora; the Stripe checkout code (src/utils/payments.functions.ts, webhook, src/lib/donacion.ts with tests, admin list) stays dormant for a future relaunch.
- The about-page team roster lists only real people the owner supplied (photo assets, LinkedIn links); never add invented people.

- Step ids `dinamica`/`manualidad` stay as-is (shown as Juego cooperativo/Manualidad) so saved progress and `progreso_pasos` rows keep working.
- Legal/info pages share `src/components/legal/Legal.tsx` (`PaginaLegal`, `Pendiente` for missing data, never invented) and the global `PiePagina` rendered in `__root.tsx`, so every screen gets the same footer links.
- The public contact address comes from `EMAIL_CONTACTO` and `mailtoContacto` in `src/lib/contacto.ts`; screens that show or link it read it there so a pending email marker can never come back.
- Only technical cookies/storage are used, so there is no cookie banner; adding any non-essential tracker requires a reject-by-default banner first.
- AI craft ideas come from `idearManualidad` (src/lib/manualidad.functions.ts, auth-required, Lovable AI Gateway, strict JSON validated by `esIdea`); liked crafts live in `manualidades_guardadas`, owner-only via RLS, written from the browser client.
- The profile's `camino` (servir/familia/mentor) is chosen on `/elegir-camino` after the profile and is editable in Tu perfil; options come from `caminosDisponibles` (familia only 18+, also enforced by a DB trigger). It is separate from the mentor role, which still needs a code. The one-time novelty notice uses owner-scoped `avisoCaminoVisto`.
- Mentor and companion are optional: `progreso_pasos.confirmado_tipo` (mentor/propio) records who confirmed (the legacy uuid `confirmado_por` keeps the mentor account); without a linked mentor, `registrarPasoHecho` self-confirms and the "Confirmo mi paso sin mentor" policy allows it. Links are managed only in `TuCompania`, never in the profile form.
- The "familia" camino reuses the same 24 sessions and steps; only age bands are requested through `EdadesEnCasa` (`grupoCasa` is a compatibility container); no group name, count or schedule is requested, and age tips, at-home advice, family level texts and step wording come from `src/lib/familia.ts` (tested). Family UI uses Rubí; home entry goes directly to qualities, with age-based history/craft tips and no group-setup redirect.
- Public "en casa" links store the intent via `src/lib/intencion.ts` (sessionStorage) and `/elegir-camino` only preselects it when `caminosDisponibles` allows it, preserving the choice through email access without changing age rules.
- `/empezar`, `/camino` and `/preparar/$paso` are public client-only views; `/grupo-casa` redirects to the family path; `prepararCaminoPublico` validates and hydrates signed-in owners, while guests keep temporary per-quality progress in memory only. All private screens and server actions retain their authentication and RLS checks.
- `necesitaCuentaParaPaso` gates guest completion when two steps remain; saving reflections/crafts and family sharing require verified accounts. Only the current guest quality's in-memory progress is carried into the same tab's verified account after profile eligibility, never legacy device state.

- AI crafts receive ages and base; `esIdea` requires reinforcement. Both official material views use `materialesManualidad` for consistent parsing.
