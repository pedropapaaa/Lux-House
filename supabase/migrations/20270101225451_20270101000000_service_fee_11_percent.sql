/*
# Service fee changes from fixed R$ 4.50 to 11% of the lot price

1. Changed functions
- `validate_ticket_order` (trigger on orders insert): service_fee is now
  round(ticket subtotal * 0.11, 2) for paid orders; free (zero) orders keep fee 0.
  Combo prices (110 / 159 for the 59 lot) also pay 11% of the combo base.
2. Modified policies
- `orders_insert_anon`: no longer pins the fee to 4.50. It now requires
  service_fee = round(ticket_subtotal * 0.11, 2) (0 allowed for free orders),
  so the client cannot choose the fee; the trigger computes it server-side anyway.
3. Security
- Still server-enforced: the trigger recomputes subtotal, fee and total on insert;
  the RLS policy cross-checks fee against subtotal.
4. Notes
- Courtesy orders created by admin keep service_fee = 0 (already approved).
- Existing paid orders keep their stored historical fee values.
*/

CREATE OR REPLACE FUNCTION public.validate_ticket_order() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE l lots%ROWTYPE; c coupons%ROWTYPE; base numeric; discounted numeric; reserved integer;
BEGIN
SELECT * INTO l FROM lots WHERE id=NEW.lot_id FOR UPDATE;
IF NOT FOUND OR l.status<>'active' THEN RAISE EXCEPTION 'Lote indisponivel'; END IF;
IF NEW.quantity IS NULL OR NEW.quantity NOT BETWEEN 1 AND 3 OR (l.guests_per_unit>1 AND NEW.quantity<>1) THEN RAISE EXCEPTION 'Quantidade invalida'; END IF;
IF NEW.quantity>1 AND (l.guests_per_unit<>1 OR l.price<>59) THEN RAISE EXCEPTION 'Combo indisponivel'; END IF;
IF NEW.payment_status<>'pending' OR NEW.payment_id IS NOT NULL OR NEW.qr_code IS NOT NULL THEN RAISE EXCEPTION 'Pedido invalido'; END IF;
IF jsonb_typeof(NEW.guests)<>'array' OR jsonb_array_length(NEW.guests)<>(CASE WHEN l.guests_per_unit>1 THEN l.guests_per_unit ELSE 0 END) THEN RAISE EXCEPTION 'Participantes invalidos'; END IF;
SELECT COALESCE(sum(quantity),0) INTO reserved FROM orders WHERE lot_id=l.id AND payment_status='pending' AND expires_at>now();
IF l.sold_quantity+reserved+NEW.quantity>l.total_quantity THEN RAISE EXCEPTION 'Estoque insuficiente'; END IF;
base:=CASE NEW.quantity WHEN 2 THEN 110 WHEN 3 THEN 159 ELSE l.price END; discounted:=base;
IF NEW.coupon_id IS NOT NULL THEN
SELECT * INTO c FROM coupons WHERE id=NEW.coupon_id AND is_active FOR UPDATE;
IF NOT FOUND OR (c.max_uses IS NOT NULL AND c.used_count>=c.max_uses) THEN RAISE EXCEPTION 'Cupom indisponivel'; END IF;
discounted:=greatest(0,round(CASE WHEN c.discount_type='percent' THEN base*(1-c.discount_value/100) ELSE base-c.discount_value END,2));
END IF;
NEW.event_id:=l.event_id;
NEW.modality:=CASE WHEN l.guests_per_unit>1 THEN 'camarote' WHEN NEW.quantity=2 THEN 'double' WHEN NEW.quantity=3 THEN 'triple' ELSE 'individual' END;
NEW.ticket_subtotal:=discounted; NEW.service_fee:=CASE WHEN discounted=0 THEN 0 ELSE round(discounted*0.11,2) END;
NEW.total_amount:=discounted+NEW.service_fee; NEW.discount_amount:=base-discounted; NEW.expires_at:=now()+interval '30 minutes'; RETURN NEW;
END $$;

REVOKE EXECUTE ON FUNCTION public.validate_ticket_order() FROM PUBLIC,anon,authenticated;

DROP TRIGGER IF EXISTS validate_ticket_order ON public.orders;
CREATE TRIGGER validate_ticket_order BEFORE INSERT ON public.orders FOR EACH ROW EXECUTE FUNCTION public.validate_ticket_order();

DROP POLICY IF EXISTS orders_insert_anon ON public.orders;
CREATE POLICY orders_insert_anon ON public.orders FOR INSERT TO anon,authenticated WITH CHECK(payment_status='pending' AND payment_id IS NULL AND quantity BETWEEN 1 AND 3 AND service_fee=round(ticket_subtotal*0.11,2) AND total_amount=ticket_subtotal+service_fee);
