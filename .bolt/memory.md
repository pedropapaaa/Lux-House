# Project memory

## Product intent & audience

- Event ticketing system (ingressos) for parties/nightclub events (e.g. "Lux House Carnaval").
- Brazilian audience; user communicates in Portuguese (pt-BR).
- Supports ticket **lotes** (batches) and **camarotes** (VIP boxes) as distinct ticket categories sold simultaneously.
- Admin panel manages attendee (participantes) management, courtesy ticket creation, and check-in; check-in/QR tab serves door staff (scan flow must not change).
- **Mobile-first public site**: lightweight pages that open well on phones, with data fully preserved.

## Brand personality & voice

- Tone direct and operational; responses in pt-BR, clear and action-oriented.
- User favors "clean", lightweight aesthetics; uses visual references as art direction only, never as data source — event info must come from registered data.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (per `.bolt/prompt`).
- **Public palette**: warm marrom text instead of black; section backgrounds progress creme → amarelo-manteiga → laranja solar → coral; coral accents; golden card details; footer laranja/amarelo gradient. Public areas avoid purple, magenta, black backgrounds.
- **Hero (landing)**: official event logo PNG "LUX HOUSE CARNAVAL" as the visual centerpiece — post/card overlay removed; enlarged logo especially on mobile. Preserved elements: countdown regressiva, "Ingressos disponíveis", "Prepare a fantasia", purchase CTA, pop-up. Effects kept/expanded: psychedelic waves, raios, brilho, halo, confetes. No hardcoded event details — data comes from the registered event.
- **Checkout page** shares the same carnival identity: warm palette on counter, cards, QR Code, status, retro monogram.
- **Mobile-first behavior**: compact hero on phones (portrait on desktop only), decorative animations disabled on mobile, blur/backdrop simplified, responsive scaling, explicit image dimensions to avoid layout shift. On mobile, "Prepare a fantasia" sits with the enlarged logo to avoid repetition with the desktop bottom strip.
- Lightweight loading: only the two used fonts, no unnecessary preconnects, hero image compressed (~194KB) at `/images/hero-carnaval.webp`; banner images are external links; only referenced assets kept in public (~3.4MB).
- Production-grade, non-cookie-cutter UI; don't invent new sections; admin panel intentionally unchanged visually.
- Purchase page shows one active lote plus active camarote(s) together.
- Admin uses tabbed layout ("Participantes", check-in); "Ações" column; edit flows in modals; action buttons (atualizar, CSV, "Criar ingressos" modal) beside the participants list.
- Digital ticket (QR) opens in a new tab; post-creation modal lists generated codes.
- **Check-in tab pattern (do not alter)**: counter cards (total, entraram, faltam, %) with refresh; search by nome/e-mail/código (up to 10 results, inline "Check-in" or green "Entrou" badge); session counter strip; auto-refresh on confirmation.

## Decisions, constraints & rationale

- **Lotes and camarotes operate independently**: activating one never auto-closes the other. Camarote = multi-ticket-per-unit category with separate persistence/status; `modality` column is plain text.
- Event and lot/camarote status persisted in a database; lot selector respects DB status.
- Admin can edit pagante data (nome, sobrenome, e-mail, CPF, telefone, cidade); edits apply to all tickets of the same order.
- **"Criar ingressos"**: courtesy orders via secure DB function (modeled on `approve_free_order`); admin picks lote (shows remaining slots), fills pagante data; common lote up to 20 tickets; camarote mode requires name+CPF per guest. Camarote guest list is exact/complete — "remover convidado" removed intentionally. Courtesy tickets created already approved.
- Ticket creation and check-in are admin-only via auth-gated DB functions; auth requirements and secure storage references kept — no credentials, tokens, or codes stored in memory.
- Legacy 47MB unreferenced images removed after verification; public assets now ~3.4MB.
- Changes are scoped per task; typecheck and build validated after each pass.

## Open questions & assumptions

- Assumption: only one common lote active at a time; camarote(s) can coexist with it.
- Unclear whether multiple camarote types exist or only one per event.
- Unknown: full DB schema beyond surfaced tables (pedidos, ingressos, `approve_free_order`) and full admin auth model.
- Unverified whether the check-in session counter should persist across reloads (currently session-only).
- Whether admin panel should later adopt the warm palette (currently intentionally unchanged).
- Whether the palette progression should extend to other surfaces beyond landing/checkout.