import { Calendar, Clock, MapPin, ShieldCheck, Sparkles, Ticket } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePublicEvent } from '../../hooks/usePublicEvent';
import { useSettings } from '../../hooks/useSettings';
import CountdownTimer from './CountdownTimer';

interface HeroSectionProps { onBuyClick: () => void; }

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const WEEKDAYS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];

export default function HeroSection({ onBuyClick }: HeroSectionProps) {
  const { data: event } = usePublicEvent();
  const { data: settings } = useSettings();
  const salesEnabled = settings?.sales_enabled ?? true;
  const eventDate = event?.event_date ? new Date(`${event.event_date}T00:00:00`) : null;
  const canBuy = Boolean(event && salesEnabled && event.status !== 'coming_soon' && event.status !== 'ended');
  const dateLabel = eventDate ? `${WEEKDAYS[eventDate.getDay()]}, ${eventDate.getDate()} de ${MONTHS[eventDate.getMonth()]}` : 'Data em breve';
  const timeLabel = event?.event_time || 'A partir das 21h';
  const location = event?.location || 'Vinhedo – SP';
  const buyLabel = canBuy ? 'Comprar ingresso' : event?.status === 'ended' ? 'Evento encerrado' : 'Vendas em breve';
  const countdownDate = event?.event_date ?? '2027-02-06';
  const countdownTime = event?.event_time ?? '21h00';
  const dateBadge = eventDate ? `${String(eventDate.getDate()).padStart(2, '0')}/${String(eventDate.getMonth() + 1).padStart(2, '0')}` : 'Em breve';

  return (
    <section id="home" className="relative min-h-[650px] overflow-hidden bg-[#fff8ee] text-neutral-950 sm:min-h-[700px] lg:min-h-[760px]">
      <div className="carnival-hero__noise absolute inset-0" aria-hidden="true" />
      <div className="carnival-hero__rays absolute inset-0" aria-hidden="true" />
      <div className="carnival-hero__spark carnival-hero__spark--one" aria-hidden="true"><Sparkles size={28} /></div>
      <div className="carnival-hero__spark carnival-hero__spark--two" aria-hidden="true"><Sparkles size={18} /></div>
      <div className="carnival-hero__dot carnival-hero__dot--one" aria-hidden="true" />
      <div className="carnival-hero__dot carnival-hero__dot--two" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid min-h-0 max-w-[1440px] items-center gap-6 px-4 pb-8 pt-20 sm:min-h-[900px] sm:gap-10 sm:px-10 sm:pb-16 sm:pt-32 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-16 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-1 flex min-w-0 flex-col items-center text-center lg:order-1 lg:items-start lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#190d24]/25 bg-[#190d24] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffe874] shadow-[0_8px_24px_rgba(25,13,36,0.18)]">
            <span className="h-2 w-2 rounded-full bg-[#ff542b] shadow-[0_0_12px_#ff542b]" />
            Lux House apresenta
          </div>

          <img
            src="/images/carnavou.jpg_(1)_(1).png"
            alt="Lux House Carnaval"
            width={1121}
            height={521}
            className="mt-4 h-auto w-full max-w-[760px] object-contain object-center sm:mt-6 drop-shadow-[7px_10px_0_rgba(25,13,36,0.9)] lg:object-left"
            loading="eager"
            decoding="async"
          />

          <div className="mt-4 flex w-full flex-wrap justify-center gap-2 sm:mt-7 text-[10px] font-bold uppercase tracking-[0.16em] lg:justify-start">
            <span className="rounded-full bg-[#ffef57] px-3 py-2">{dateBadge}</span>
            <span className="rounded-full bg-[#8d0caf] px-3 py-2 text-white">{timeLabel}</span>
            <span className="rounded-full bg-[#ff542b] px-3 py-2 text-white">{location}</span>
          </div>

          <p className="mt-4 max-w-xl sm:mt-6 text-base font-semibold leading-7 text-[#2b1634] sm:text-lg">
            Uma noite de música, cor e folia para abrir o ano do jeito Lux House.
          </p>

          <div className="mt-5 grid w-full max-w-xl gap-2.5 sm:mt-7 sm:gap-3 text-left sm:grid-cols-3">
            {[{ Icon: Calendar, label: dateLabel }, { Icon: Clock, label: timeLabel }, { Icon: MapPin, label: location }].map(({ Icon, label }) => (
              <div key={label} className="flex min-w-0 items-center gap-2 rounded-2xl border border-[#190d24]/15 bg-[#fff5a9]/70 px-3 py-3 text-xs font-bold leading-4 text-[#2b1634] backdrop-blur-sm">
                <Icon size={16} className="shrink-0 text-[#8d0caf]" />
                <span className="min-w-0 break-words">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex w-full flex-col items-center gap-3 sm:mt-8 sm:gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <button
              onClick={canBuy ? onBuyClick : undefined}
              disabled={!canBuy}
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#190d24] px-7 text-sm font-black uppercase tracking-[0.1em] text-[#ffe874] shadow-[0_12px_30px_rgba(25,13,36,0.3)] transition duration-200 hover:-translate-y-1 hover:bg-[#321047] disabled:cursor-not-allowed disabled:bg-[#5a5260] disabled:text-white/70"
            >
              <Ticket size={18} /> {buyLabel}
            </button>
            <span className="flex items-center gap-2 text-xs font-semibold text-[#3b2341]"><ShieldCheck size={15} /> Pix seguro e confirmação rápida</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative order-2 mx-auto flex w-full max-w-[570px] items-center justify-center lg:order-2"
        >
          <div className="carnival-hero__halo" aria-hidden="true" />
          <div className="relative flex w-full flex-col items-center py-0 sm:py-8">
            <div className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.24em] text-[#7f0a9e] lg:hidden">
              <span className="h-px w-8 bg-[#7f0a9e]/50" />
              Prepare a fantasia
              <span className="h-px w-8 bg-[#7f0a9e]/50" />
            </div>
            <div className="carnival-hero__emblem relative flex w-full items-center justify-center">
              <div className="carnival-hero__emblem-burst" aria-hidden="true" />
              <img
                src="/images/Monograma_LH_em_Fundo_Retro_Vibrante_(1).png"
                alt="Monograma retro Lux House"
                width={1254}
                height={1254}
                className="carnival-hero__emblem-image relative z-10 h-auto w-[min(92vw,560px)] object-contain"
                loading="eager"
                decoding="async"
              />
              <div className="carnival-hero__ticket-tag absolute bottom-[5%] left-[7%] z-20 rotate-[-6deg] rounded-full bg-[#ff542b] px-4 py-2 text-[9px] font-black uppercase tracking-[0.16em] text-white shadow-[4px_5px_0_#190d24] sm:px-5 sm:py-3">Ingressos disponíveis</div>
            </div>
            {event?.status !== 'ended' && (
              <div className="carnival-hero__countdown mt-4 rounded-2xl border-2 border-[#190d24]/20 bg-[#fff5a9]/80 p-3 sm:mt-9 sm:p-4">
                <CountdownTimer eventDate={countdownDate} eventTime={countdownTime} />
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#3f214d] lg:flex">
        <span className="h-px w-12 bg-[#3f214d]/40" />
        <span>Prepare a fantasia</span>
        <span className="h-px w-12 bg-[#3f214d]/40" />
      </div>
    </section>
  );
}
