/*
# Update event locations to Vinhedo

1. Purpose
- Replace the former Valinhos location label with Vinhedo across all saved events, matching the new public communication for Lux Carnaval.

2. Modified data
- `public.events.location`: updates every event whose location contains `Valinhos`.
- The current Lux Carnaval event becomes `Vinhedo-SP`.
- The archived Lux White event also becomes `Vinhedo-SP`, preserving the historical event while correcting its city label.

3. Security
- No tables, columns, RLS policies, grants, or authentication rules are changed.
- No orders, tickets, payments, or attendee records are modified.

4. Safety notes
- The update only changes the location text value.
- The statement is idempotent because it only targets rows that still contain `Valinhos`.
*/

UPDATE public.events
SET location = replace(replace(location, 'Valinhos-SP', 'Vinhedo-SP'), 'Valinhos', 'Vinhedo'),
    updated_at = now()
WHERE location ILIKE '%Valinhos%';