# Project memory

## Product intent & audience

- Event ticketing system (ingressos) for parties/nightclub events (e.g. "Lux White").
- Brazilian audience; user communicates in Portuguese (pt-BR).
- Supports ticket **lotes** (batches) and **camarotes** (VIP boxes) as distinct ticket categories sold simultaneously.
- Admin panel manages event operations, including attendee (participantes) management and courtesy ticket creation.

## Brand personality & voice

- Tone is direct and operational; user issues concise instructions in Portuguese.
- Responses should be in pt-BR, clear and action-oriented.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons (per `.bolt/prompt`).
- Production-grade, non-cookie-cutter UI.
- Purchase page must show one active lote plus active camarote(s) together at all times.
- Admin panel uses tabbed layout (e.g. "Participantes" tab); action buttons per table row in an "Ações" column; edit flows open in modal windows.
- Main tab ("Início") has action buttons beside the participants list: atualizar, CSV, and "Criar ingressos" (opens modal).
- Digital ticket view (with QR Code) opens in a new tab, shown exactly as the attendee receives it.
- Post-creation modal displays generated ticket codes, each with a shortcut to open the digital ticket in a new tab.

## Decisions, constraints & rationale

- **Lotes and camarotes operate independently**: activating a lote must never auto-close camarotes, and vice-versa.
- Camarote = multi-ticket-per-unit category; separate persistence/status track from common lotes.
- Event data and lot/camarote status are persisted in a database; the lot selector respects DB status.
- For the current event (Lux White): Lote 3 and Camarote are both active simultaneously.
- Admin can edit pagante data (nome, sobrenome, e-mail, CPF, telefone, cidade) and open a person's ticket directly from the Participantes tab; edits apply to all tickets of the same order (shared pagante info).
- DB already supports admin-level edits of ingressos and pedidos; `modality` column is plain text (not an enum).
- **"Criar ingressos" button (aba principal)**: creates courtesy orders via a new secure DB function (modeled on `approve_free_order`). Admin picks a lote (shows remaining slots) and fills pagante data; common lote allows up to 20 tickets; camarote mode requires name+CPF for each guest.
- Camarote guest list is exact/complete — the "remover convidado" option was removed because a camarote must have exactly its full participant list.
- Courtesy tickets are created already approved (no payment step), appear in participants list and stats.
- Ticket creation is admin-only (auth-gated DB function).
- CPF masks/components exist in the codebase and were reused for admin forms.

## Open questions & assumptions

- Assumption: only one common lote active at a time, while camarote(s) can coexist with it (user: "tem que ser sempre um lote e os camarotes").
- Unclear whether multiple camarote types exist or only one camarote per event.
- Unknown: exact DB schema details beyond tables surfaced so far (pedidos, ingressos, `approve_free_order`) and full admin auth model.