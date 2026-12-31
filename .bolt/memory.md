# Project memory

## Product intent & audience

- Event ticketing system (ingressos) for parties/nightclub events (e.g. "Lux White"; current event uses a "carnaval" theme).
- Brazilian audience; user communicates in Portuguese (pt-BR).
- Supports ticket **lotes** (batches) and **camarotes** (VIP boxes) as distinct ticket categories sold simultaneously.
- Admin panel manages event operations: attendee (participantes) management, courtesy ticket creation, and check-in.
- Check-in/QR scan tab serves door staff; tooling improvements must aid admins without changing the scan flow.
- **Mobile-first public site**: user explicitly prioritized lightweight pages that open well on phones, with data fully preserved.

## Brand personality & voice

- Tone is direct and operational; user issues concise instructions in Portuguese.
- Responses in pt-BR, clear and action-oriented.
- User favors "clean", lightweight aesthetics — reduced visual weight, no over-design; values exploration via visual references without copying the reference's content/branding.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (per `.bolt/prompt`).
- **Color palette (public site)**: warm marrom text instead of black; section backgrounds progress creme → amarelo-manteiga → laranja solar → coral; hero more vibrant; coral accents on info sections; golden card details; footer laranja/amarelo gradient with marrom text/button.
- Palette applies to public-facing areas only; admin panel intentionally unchanged.
- Avoid purple, magenta, black backgrounds in public areas.
- **Mobile-first behavior (established in optimization pass)**: compact hero on phones (no overlaid portrait; portrait kept on desktop), decorative animations disabled on mobile, blur/backdrop effects simplified on mobile, responsive title/spacing scaling, explicit image dimensions to avoid layout shift.
- Lightweight loading: unused fonts removed (only the two used fonts load), unnecessary preconnects removed, hero image compressed (1.5MB → 194KB), only referenced images kept in public folder.
- Production-grade, non-cookie-cutter UI; keep existing layout, don't invent new sections.
- Purchase page shows one active lote plus active camarote(s) together at all times.
- Admin panel uses tabbed layout ("Participantes", check-in); per-row "Ações" column; edit flows in modals.
- Main tab has action buttons beside participants list: atualizar, CSV, "Criar ingressos" (modal).
- Digital ticket (QR Code) opens in a new tab, exactly as attendee receives it; post-creation modal lists generated codes with shortcuts.
- **Check-in tab pattern (do not alter scan flow)**: counter cards (total, entraram, faltam, %) with refresh; search by nome/e-mail/código (up to 10 results, inline "Check-in" or green "Entrou" badge); session counter strip; auto-refresh on confirmation.

## Decisions, constraints & rationale

- **Lotes and camarotes operate independently**: activating one never auto-closes the other.
- Camarote = multi-ticket-per-unit category; separate persistence/status track from common lotes.
- Event data and lot/camarote status persisted in a database; lot selector respects DB status.
- Current event: Lote 3 and Camarote both active simultaneously.
- Admin can edit pagante data (nome, sobrenome, e-mail, CPF, telefone, cidade); edits apply to all tickets of the same order.
- DB supports admin edits of ingressos and pedidos; `modality` column is plain text.
- **"Criar ingressos" (aba principal)**: courtesy orders via secure DB function (modeled on `approve_free_order`); admin picks lote (shows remaining slots), fills pagante data; common lote up to 20 tickets; camarote mode requires name+CPF per guest.
- Camarote guest list is exact/complete — "remover convidado" removed intentionally.
- Courtesy tickets created already approved; appear in participants list and stats.
- Ticket creation and check-in are admin-only (auth-gated DB functions); auth requirements and secure storage references kept, no credentials stored in memory.
- **Performance decisions**: unused 47MB legacy images verified as unreferenced (code and DB) before removal; public assets now ~3.4MB; banner images are external links; hero image expected at `/images/hero-carnaval.webp` (path bug fixed by moving new images into `images/`).
- Changes scoped: data, purchase flow, and admin panel untouched during optimization; typecheck and build validated.

## Open questions & assumptions

- Assumption: only one common lote active at a time, while camarote(s) can coexist with it.
- Unclear whether multiple camarote types exist or only one camarote per event.
- Unknown: full DB schema beyond surfaced tables (pedidos, ingressos, `approve_free_order`) and full admin auth model.
- Unverified whether check-in session counter should persist across reloads (currently session-only).
- Whether admin panel should later adopt the warm palette (currently intentionally unchanged).
- Whether deeper palette progression should extend to other surfaces (e.g. purchase modal).
- Pending user feedback: whether the passista portrait should return somewhere in the mobile hero.