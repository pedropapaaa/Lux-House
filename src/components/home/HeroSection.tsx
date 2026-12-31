import { Calendar, Clock, MapPin, ShieldCheck, Ticket } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePublicEvent } from '../../hooks/usePublicEvent';
import { useSettings } from '../../hooks/useSettings';
import { useIsMobile } from '../../hooks/useIsMobile';
import CountdownTimer from './CountdownTimer';

interface HeroSectionProps { onBuyClick: () => void; }

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const WEEKDAYS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];

export default function HeroSection({ onBuyClick }: HeroSectionProps) {
  const { data: event } = usePublicEvent();
  const { data: settings } = useSettings();
  const salesEnabled = settings?.sales_enabled ?? true;
  const isCompact = useIsMobile();
  const eventDate = event?.event_date ? new Date(`${event.event_date}T00:00:00`) : null;
  const canBuy = Boolean(event && salesEnabled && event.status !== 'coming_soon' && event.status !== 'ended');
  const dateLabel = eventDate ? `${WEEKDAYS[eventDate.getDay()]}, ${eventDate.getDate()} de ${MONTHS[eventDate.getMonth()]}` : 'Sábado, 06 de fevereiro';
  const timeLabel = event?.event_time || 'A partir das 21h';
  const location = event?.location || 'Av. Celestino José dos Santos, 25, Vinhedo–SP';
  const buyLabel = canBuy ? 'Comprar ingresso' : event?.status === 'ended' ? 'Evento encerrado' : 'Vendas em breve';
  const countdownDate = event?.event_date ?? '2027-02-06';
  const countdownTime = event?.event_time ?? '21h00';

  return (
    <section id="home" className="relative min-h-[640px] overflow-hidden bg-[#fff8ee] text-neutral-950 sm:min-h-[820px] lg:min-h-[900px]">
      <img
        src="/images/hero-carnaval.webp"
        alt="Lux Carnaval"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#fff8ee]/95 via-[#fff8ee]/62 to-[#fff8ee]/10" />
      {!isCompact && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff8ee]/28 via-transparent to-[#fff8ee]/86" />
      )}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fffdf8] to-transparent" />

      <motion.img
        src="/images/carnaval-retrato.webp"
        alt="Passista do Lux Carnaval"
        initial={isCompact ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute bottom-0 right-[-14%] z-20 hidden h-[86%] w-auto max-w-none object-contain object-bottom opacity-60 sm:right-[1%] sm:block sm:h-[78%] sm:opacity-100 lg:right-[10%] lg:h-[92%]"
      />

      <div className="relative z-30 mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-end px-5 pb-10 pt-28 sm:min-h-[820px] sm:px-10 sm:pb-16 lg:min-h-[900px] lg:px-16 lg:pb-20">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-24">
          <motion.div initial={isCompact ? false : { opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="max-w-[610px]">
            <span className="inline-flex items-center gap-2 border border-neutral-950/25 bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em]"><span className="h-1.5 w-1.5 rounded-full bg-orange-500" />{canBuy ? 'Ingressos à venda' : 'Vendas em breve'}</span>
            <h1 className="mt-5 max-w-[10ch] font-display text-6xl font-black uppercase leading-[0.84] tracking-[-0.06em] sm:text-8xl lg:text-[8.5rem]">Lux Carnaval</h1>
            <div className="mt-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-700"><span className="h-px w-12 bg-neutral-950" />Lux House apresenta</div>
            <p className="mt-6 max-w-lg text-sm leading-6 text-neutral-800 sm:text-base">Prepare-se para viver o maior Carnaval da Lux House. Uma noite marcada por muita música, energia, cor e experiências inesquecíveis.</p>
            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
              {[{ Icon: Calendar, label: dateLabel }, { Icon: Clock, label: timeLabel }, { Icon: MapPin, label: location }].map(({ Icon, label }) => <div key={label} className="flex items-center gap-3 border-t border-neutral-950/20 pt-3 text-sm font-medium"><Icon size={17} />{label}</div>)}
            </div>
          </motion.div>

          <motion.div initial={isCompact ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="relative z-40 border border-neutral-950/20 bg-white/95 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.16)] sm:backdrop-blur-md sm:p-6">
            <div className="flex items-start justify-between"><div><p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">Ingresso</p><p className="mt-2 font-display text-2xl font-bold uppercase">Pista</p></div><Ticket size={22} /></div>
            <p className="mt-3 text-sm leading-6 text-neutral-600">Garanta o seu antes que o lote acabe.</p>
            {event?.status !== 'ended' && <div className="mt-5 border-t border-neutral-200 pt-5"><CountdownTimer eventDate={countdownDate} eventTime={countdownTime} /></div>}
            <button onClick={canBuy ? onBuyClick : undefined} disabled={!canBuy} className="mt-5 flex h-14 w-full items-center justify-center gap-2 bg-orange-500 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"><Ticket size={17} />{buyLabel}</button>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500"><ShieldCheck size={14} />Pagamento seguro via Pix</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
