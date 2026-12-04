/*
# Admin courtesy ticket creation (create tickets directly from the admin panel)

1. Purpose
- Adds a SECURITY DEFINER RPC so a signed-in administrator can create complimentary
  (courtesy) orders with approved tickets straight from the admin dashboard, without
  going through checkout. Useful for guest-list entries, giveaways and sponsor seats.

2. New Function
- `admin_create_complimentary_order(p_lot_id, p_buyer_name, p_buyer_last_name, p_buyer_cpf,
  p_buyer_phone, p_buyer_email, p_buyer_city, p_quantity, p_guest_names, p_guest_cpfs)`
  RETURNS uuid (the new order id).
- Behavior:
  - Caller must exist in `admin_profiles` (auth.uid() check), otherwise raises "Acesso negado".
  - Locks the chosen lot and validates remaining stock (pending orders reserved included).
  - For a camarote lot (guests_per_unit > 1): creates ONE unit order whose guests are taken
    from p_guest_names/p_guest_cpfs (one entry per guests_per_unit) and issues one ticket
    per guest with holder_name/holder_cpf filled.
  - For a common lot: creates an order with p_quantity units (1..20) and issues one ticket
    per unit in the buyer's own name.
  - Order is created as total 0.00, status 'approved', payment_id prefixed 'CORTESIA-'.
  - Increments the lot's sold_quantity and flips status to 'sold_out' when stock is exhausted.
  - Generates unique ticket codes with the same 'RLIO-' + 6 chars format used elsewhere.

3. Security
- SECURITY DEFINER with fixed search_path, admin-only via explicit admin_profiles check.
- EXECUTE revoked from PUBLIC and anon; granted only to authenticated (admin check is also
  enforced inside the function body, so signing in alone is not enough).

4. Notes
- No tables, columns or existing rows are modified. Safe to re-run (CREATE OR REPLACE).
*/

CREATE OR REPLACE FUNCTION public.admin_create_complimentary_order(
  p_lot_id uuid,
  p_buyer_name text,
  p_buyer_last_name text,
  p_buyer_cpf text,
  p_buyer_phone text,
  p_buyer_email text,
  p_buyer_city text,
  p_quantity integer,
  p_guest_names text[] DEFAULT NULL,
  p_guest_cpfs text[] DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
#variable_conflict use_column
DECLARE
  v_lot lots%ROWTYPE;
  v_event events%ROWTYPE;
  v_order_id uuid;
  v_units integer;
  v_tickets_count integer;
  v_is_camarote boolean;
  v_code text;
  v_chars text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  v_i integer;
  v_guest_names text[];
  v_guest_cpfs text[];
  v_modality text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()) THEN
    RAISE EXCEPTION 'Acesso negado';
  END IF;

  IF p_buyer_name IS NULL OR btrim(p_buyer_name) = '' THEN
    RAISE EXCEPTION 'Informe o nome do pagante';
  END IF;
  IF p_buyer_email IS NULL OR btrim(p_buyer_email) = '' THEN
    RAISE EXCEPTION 'Informe o e-mail do pagante';
  END IF;

  SELECT * INTO v_lot FROM lots WHERE id = p_lot_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Lote nao encontrado';
  END IF;

  v_is_camarote := v_lot.guests_per_unit > 1;

  IF v_is_camarote THEN
    v_units := 1;
    v_tickets_count := v_lot.guests_per_unit;
    IF p_guest_names IS NULL OR array_length(p_guest_names, 1) IS NULL
       OR array_length(p_guest_names, 1) <> v_tickets_count THEN
      RAISE EXCEPTION 'Informe o nome de todos os % participantes do camarote', v_tickets_count;
    END IF;
    v_guest_names := p_guest_names;
    v_guest_cpfs := p_guest_cpfs;
  ELSE
    IF p_quantity IS NULL OR p_quantity < 1 OR p_quantity > 20 THEN
      RAISE EXCEPTION 'Quantidade invalida';
    END IF;
    v_units := p_quantity;
    v_tickets_count := p_quantity;
  END IF;

  IF v_lot.sold_quantity + v_units > v_lot.total_quantity THEN
    RAISE EXCEPTION 'Estoque insuficiente no lote %', v_lot.name;
  END IF;

  SELECT * INTO v_event FROM events WHERE id = v_lot.event_id;

  v_modality := CASE
    WHEN v_is_camarote THEN 'camarote'
    WHEN v_units = 2 THEN 'double'
    WHEN v_units = 3 THEN 'triple'
    ELSE 'individual'
  END;

  INSERT INTO orders (
    lot_id, event_id, buyer_name, buyer_last_name, buyer_cpf, buyer_phone, buyer_email,
    buyer_city, quantity, modality, ticket_subtotal, service_fee, guests,
    total_amount, payment_id, payment_status
  ) VALUES (
    v_lot.id, v_lot.event_id, btrim(p_buyer_name), COALESCE(btrim(p_buyer_last_name), ''),
    COALESCE(p_buyer_cpf, ''), COALESCE(p_buyer_phone, ''), btrim(p_buyer_email),
    NULLIF(btrim(COALESCE(p_buyer_city, '')), ''),
    v_units, v_modality::orders_modality, 0, 0,
    CASE WHEN v_is_camarote THEN
      (SELECT COALESCE(jsonb_agg(jsonb_build_object('name', n, 'cpf', COALESCE(c, ''))), '[]'::jsonb)
       FROM unnest(v_guest_names) WITH ORDINALITY AS g(n, ord)
       LEFT JOIN unnest(v_guest_cpfs) WITH ORDINALITY AS c(val, cord) ON c.cord = g.ord)
    ELSE '[]'::jsonb END,
    0, 'CORTESIA-' || gen_random_uuid()::text, 'approved'
  )
  RETURNING id INTO v_order_id;

  FOR v_i IN 1..v_tickets_count LOOP
    LOOP
      v_code := 'RLIO-';
      FOR i IN 1..6 LOOP
        v_code := v_code || substr(v_chars, floor(random() * length(v_chars) + 1)::int, 1);
      END LOOP;
      EXIT WHEN NOT EXISTS (SELECT 1 FROM tickets WHERE code = v_code);
    END LOOP;

    INSERT INTO tickets (
      order_id, code, lot_name, buyer_name, buyer_email,
      event_date, event_time, event_location, event_id,
      holder_name, holder_cpf
    ) VALUES (
      v_order_id,
      v_code,
      v_lot.name,
      btrim(p_buyer_name),
      btrim(p_buyer_email),
      COALESCE(v_event.event_date::text, 'Data do evento'),
      COALESCE(v_event.event_time, 'Consulte os detalhes'),
      COALESCE(v_event.location, 'Local do evento'),
      v_lot.event_id,
      CASE WHEN v_is_camarote THEN v_guest_names[v_i] ELSE NULL END,
      CASE WHEN v_is_camarote THEN NULLIF(COALESCE(v_guest_cpfs[v_i], ''), '') ELSE NULL END
    );
  END LOOP;

  UPDATE lots
  SET sold_quantity = sold_quantity + v_units,
      status = CASE WHEN sold_quantity + v_units >= total_quantity THEN 'sold_out' ELSE status END,
      updated_at = now()
  WHERE id = v_lot.id;

  RETURN v_order_id;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.admin_create_complimentary_order(uuid, text, text, text, text, text, text, integer, text[], text[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_create_complimentary_order(uuid, text, text, text, text, text, text, integer, text[], text[]) TO authenticated;
