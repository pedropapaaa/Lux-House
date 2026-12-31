/*
# Transition from Lux White to Lux Carnaval

1. Purpose
- The Lux White event (2026-12-04) has finished. The site is being prepared for the next event: Carnaval.

2. Modified tables
- `events`: the "Lux White" row (event_date 2026-12-04) is marked `status = 'ended'` and `is_archived = true`, so it moves to the archived events area and stops being shown on the public page.

3. New rows
- One new event "Lux Carnaval" (event_date 2027-02-06, Saturday of Carnaval 2027), status `coming_soon` (sales not open yet — the admin can switch it to sales open in the admin panel once lots are created).

4. Security
- No RLS/policy changes; the events table already has its policies.

5. Notes
- The new event has no lots/schedule yet; those are created by the admin in the admin panel.
*/

UPDATE public.events
SET status = 'ended',
    is_archived = true,
    updated_at = now()
WHERE name = 'Lux White'
  AND event_date = '2026-12-04'
  AND is_archived = false;

INSERT INTO public.events (name, slug, description, event_date, event_time, location, status, is_archived)
SELECT
  'Lux Carnaval',
  'lux-carnaval',
  '🎭 LUX CARNAVAL — A FOLIA DA LUX HOUSE! ✨

Prepare-se para viver o maior Carnaval da Lux House! Uma noite marcada por muita música, energia, cor e experiências inesquecíveis.',
  '2027-02-06',
  '21h00',
  'Valinhos-SP',
  'coming_soon',
  false
WHERE NOT EXISTS (
  SELECT 1 FROM public.events WHERE name = 'Lux Carnaval'
);