# Project memory

## Product intent & audience

- Event ticketing system (ingressos) for parties/nightclub events (e.g. "Lux White"; current event uses a "carnaval" theme).
- Brazilian audience; user communicates in Portuguese (pt-BR).
- Supports ticket **lotes** (batches) and **camarotes** (VIP boxes) as distinct ticket categories sold simultaneously.
- Admin panel manages attendee (participantes) management, courtesy ticket creation, and check-in; check-in/QR tab serves door staff (scan flow must not change).
- **Mobile-first public site**: user prioritized lightweight pages that open well on phones, with data fully preserved.

## Brand personality & voice

- Tone direct and operational; responses in pt-BR, clear and action-oriented.
- User favors "clean", lightweight aesthetics; explores via visual references without copying their content/branding — art is used as visual language, not as data source.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (per `.bolt/prompt`).
- **Public palette**: warm marrom text instead of black; section backgrounds progress creme → amarelo-manteiga → laranja solar → coral; vibrant hero; coral accents; golden card details; footer laranja/amarelo gradient. Public areas avoid purple, magenta, black backgrounds.
- **Checkout page** now shares the same carnival identity: counter was recolored from purple/red to the warm palette; cards, QR Code, status, and a retro monogram styled to match.
- **Landing hero** uses the official event poster in highlight with psychedelic waves, logo, purchase CTA, and **dynamic event info** (no hardcoded details — data comes from the registered event).
- **Mobile-first behavior**: compact hero on phones (portrait on desktop only), decorative animations disabled on mobile, blur/backdrop simplified on mobile, responsive scaling, explicit image dimensions to avoid layout shift.
- Lightweight loading: only the two used fonts load, no unnecessary preconnects, hero image compressed (~194KB), only referenced images kept in public; banner images are external links; hero image at `/images/hero-carnaval.webp`.
- Production-grade, non-cookie-cutter UI; don't invent new sections; admin panel intentionally unchanged visually.
- Purchase page shows one active lote plus active camarote(s) together.
- Admin uses tabbed layout ("Participantes", check-in); "Ações" column; edit flows in modals; action buttons (atualizar, CSV, "Criar ingressos" modal) beside the participants list.
- Digital ticket (QR) opens in a new tab as the attendee receives it; post-creation modal lists generated codes.
- **Check-in tab pattern (do not alter)**: counter cards (total, entraram, faltam, %) with refresh; search by nome/e-mail/código (up to 10 results, inline "Check-in" or green "Entrou" badge); session counter strip; auto-refresh on confirmation.

## Decisions, constraints & rationale

- **Lotes and camarotes operate independently**: activating one never auto-closes the other. Camarote = multi-ticket-per-unit category with separate persistence/status; `modality` column is plain text.
- Event and lot/camarote status persisted in a database; lot selector respects DB status. Current event: Lote 3 and Camarote both active.
- Admin can edit pagante data (nome, sobrenome, e-mail, CPF, telefone, cidade); edits apply to all tickets of the same order.
- **"Criar ingressos"**: courtesy orders via secure DB function (modeled on `approve_free_order`); admin picks lote (shows remaining slots), fills pagante data; common lote up to 20 tickets; camarote mode requires name+CPF per guest. Camarote guest list is exact/complete — "remover convidado" removed intentionally.
- Courtesy tickets created already approved; appear in participants list and stats.
- Ticket creation and check-in are admin-only via auth-gated DB functions; auth requirements and secure storage references kept — no credentials, tokens, or codes stored in memory.
- Legacy 47MB unreferenced images verified (code and DB) before removal; public assets now ~3.4MB.
- Changes are scoped per task; typecheck and build validated after each pass.

## Open questions & assumptions

- Assumption: only one common lote active at a time; camarote(s) can coexist with it.
- Unclear whether multiple camarote types exist or only one per event.
- Unknown: full DB schema beyond surfaced tables (pedidos, ingressos, `approve_free_order`) and full admin auth model.
- Unverified whether the check-in session counter should persist across reloads (currently session-only).
- Whether admin panel should later adopt the warm palette (currently intentionally unchanged).
- Whether the deeper palette progression should extend to other surfaces beyond landing/checkout.
- Pending user feedback: whether the passista portrait should return somewhere in the mobile hero.