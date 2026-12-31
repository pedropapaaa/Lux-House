# Project memory

## Product intent & audience

- Event ticketing system (ingressos) for parties/nightclub events (e.g. "Lux White").
- Brazilian audience; user communicates in Portuguese (pt-BR).
- Supports ticket **lotes** (batches) and **camarotes** (VIP boxes) as distinct ticket categories sold simultaneously.
- Admin panel manages event operations: attendee (participantes) management, courtesy ticket creation, and check-in.
- Check-in/QR scan tab serves door staff; tooling improvements must aid admins without changing the scan flow.

## Brand personality & voice

- Tone is direct and operational; user issues concise instructions in Portuguese.
- Responses in pt-BR, clear and action-oriented.
- User favors "clean", fluid aesthetics — light visuals without over-designed additions; values exploration via visual references (e.g. inspiration files) without copying the reference's content/branding.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (per `.bolt/prompt`).
- **Color palette (public site, evolved via user-supplied inspiration file)**:
  - Warm text color: marrom quente replaces black/dark text throughout public pages.
  - Section backgrounds progress through creme → amarelo-manteiga → laranja solar → coral, giving depth and alternation between sections instead of a single flat base.
  - Top/hero is more vibrant (creme to amarelo-manteiga gradient feel); info sections use coral accents; cards carry golden/dourado details.
  - Footer has a laranja/amarelo gradient with marrom text and marrom button for contrast.
- Palette applies to public-facing areas only (buttons, counters, navigation, attractions, location, footer, purchase modal); admin panel and purchase flow logic remain untouched.
- Avoid purple, magenta, black backgrounds in public areas.
- Production-grade, non-cookie-cutter UI; keep existing layout, don't invent new sections or unnecessary elements.
- Purchase page must show one active lote plus active camarote(s) together at all times.
- Admin panel uses tabbed layout (e.g. "Participantes", check-in); per-row action buttons in an "Ações" column; edit flows open in modals.
- Main tab ("Início") has action buttons beside the participants list: atualizar, CSV, and "Criar ingressos" (opens modal).
- Digital ticket view (with QR Code) opens in a new tab, shown exactly as the attendee receives it.
- Post-creation modal displays generated ticket codes, each with a shortcut to open the digital ticket in a new tab.
- **Check-in tab pattern (do not alter scan flow)**: top counter cards (total ingressos, entraram, faltam, % entrada) with refresh button; guest search matching nome/e-mail/código showing up to 10 results with inline "Check-in" button or green "Entrou" badge; session counter strip tracking entries since page open; lists/counts auto-refresh on each confirmation.

## Decisions, constraints & rationale

- **Lotes and camarotes operate independently**: activating one must never auto-close the other.
- Camarote = multi-ticket-per-unit category; separate persistence/status track from common lotes.
- Event data and lot/camarote status persisted in a database; the lot selector respects DB status.
- Current event (Lux White): Lote 3 and Camarote both active simultaneously.
- Admin can edit pagante data (nome, sobrenome, e-mail, CPF, telefone, cidade); edits apply to all tickets of the same order (shared pagante info).
- DB supports admin-level edits of ingressos and pedidos; `modality` column is plain text (not an enum).
- **"Criar ingressos" button (aba principal)**: creates courtesy orders via a secure DB function (modeled on `approve_free_order`); admin picks a lote (shows remaining slots), fills pagante data; common lote up to 20 tickets; camarote mode requires name+CPF per guest.
- Camarote guest list is exact/complete — "remover convidado" option removed intentionally.
- Courtesy tickets are created already approved (no payment step); appear in participants list and stats.
- Ticket creation and check-in are admin-only (auth-gated DB functions); auth requirements and secure storage references kept, no credentials stored in memory.
- CPF masks/components exist and were reused for admin forms.
- Color retheme scoped to public pages; check-in changes must stay isolated to that tab.
- Palette expansion used the user's inspiration file as direction only (no copying of the reference event's content/branding); structure kept identical, validation passing.

## Open questions & assumptions

- Assumption: only one common lote active at a time, while camarote(s) can coexist with it ("tem que ser sempre um lote e os camarotes").
- Unclear whether multiple camarote types exist or only one camarote per event.
- Unknown: full DB schema beyond tables surfaced so far (pedidos, ingressos, `approve_free_order`) and full admin auth model.
- Unverified whether check-in session counter should persist across page reloads (currently session-only).
- Whether the admin panel should later adopt the warm palette too, or stay as-is (currently intentionally unchanged).
- Whether the deeper palette progression (coral sections, marrom text) should extend to other surfaces (e.g. purchase modal) beyond what's already done.