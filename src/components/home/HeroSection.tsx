import { Calendar, Clock, MapPin, ShieldCheck, Sparkles, Ticket, Zap } from 'lucide-react';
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
    <section id="home" className="carnival-hero relative min-h-[760px] overflow-hidden text-[#190d24] sm:min-h-[900px]">
      <div className="carnival-hero__noise absolute inset-0" aria-hidden="true" />
      <div className="carnival-hero__rays absolute inset-0" aria-hidden="true" />
      <div className="carnival-hero__spark carnival-hero__spark--one" aria-hidden="true"><Sparkles size={28} /></div>
      <div className="carnival-hero__spark carnival-hero__spark--two" aria-hidden="true"><Sparkles size={18} /></div>
      <div className="carnival-hero__dot carnival-hero__dot--one" aria-hidden="true" />
      <div className="carnival-hero__dot carnival-hero__dot--two" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid min-h-[760px] max-w-[1440px] items-center gap-10 px-5 pb-12 pt-32 sm:min-h-[900px] sm:px-10 sm:pb-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-16 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#190d24]/25 bg-[#190d24] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffe874] shadow-[0_8px_24px_rgba(25,13,36,0.18)]">
            <span className="h-2 w-2 rounded-full bg-[#ff542b] shadow-[0_0_12px_#ff542b]" />
            Lux House apresenta
          </div>

          <div className="mt-7 max-w-2xl">
            <p className="font-display text-[clamp(3.7rem,9vw,8.5rem)] font-black uppercase leading-[0.76] tracking-[-0.09em] text-[#190d24]">
              A folia
              <span className="block text-[#7f0a9e] [text-shadow:4px_4px_0_#ffef57]">começou.</span>
            </p>
            <img
              src="/images/carnavou.jpg_(1)_(1).png"
              alt="Lux House Carnaval"
              width={816}
              height={400}
              className="mt-6 w-full max-w-[580px] object-contain object-left drop-shadow-[7px_10px_0_rgba(25,13,36,0.9)]"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="mt-7 flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-[0.16em]">
            <span className="rounded-full bg-[#ffef57] px-3 py-2">{dateBadge}</span>
            <span className="rounded-full bg-[#8d0caf] px-3 py-2 text-white">{timeLabel}</span>
            <span className="rounded-full bg-[#ff542b] px-3 py-2 text-white">{location}</span>
          </div>

          <p className="mt-6 max-w-xl text-base font-semibold leading-7 text-[#2b1634] sm:text-lg">
            Uma noite de música, cor e folia para abrir o ano do jeito Lux House.
          </p>

          <div className="mt-7 grid max-w-xl gap-3 sm:grid-cols-3">
            {[{ Icon: Calendar, label: dateLabel }, { Icon: Clock, label: timeLabel }, { Icon: MapPin, label: location }].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2 rounded-2xl border border-[#190d24]/15 bg-[#fff5a9]/70 px-3 py-3 text-xs font-bold leading-4 text-[#2b1634] backdrop-blur-sm">
                <Icon size={16} className="shrink-0 text-[#8d0caf]" />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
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
          className="relative order-1 mx-auto flex w-full max-w-[570px] items-center justify-center lg:order-2"
        >
          <div className="carnival-hero__halo" aria-hidden="true" />
          <div className="carnival-hero__card relative w-full max-w-[500px] rounded-[32px] border-[5px] border-[#190d24] bg-[#ffdf18] p-5 shadow-[14px_18px_0_#190d24,0_30px_70px_rgba(25,13,36,0.3)] sm:p-8">
            <div className="absolute -right-3 -top-4 z-20 flex h-16 w-16 rotate-12 items-center justify-center rounded-full bg-[#ffef57] text-[#190d24] shadow-[0_10px_22px_rgba(25,13,36,0.25)] sm:-right-5 sm:-top-5 sm:h-20 sm:w-20">
              <Zap size={28} fill="currentColor" />
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#7f0a9e]">O evento mais esperado</p>
                <p className="mt-2 max-w-[11ch] font-display text-4xl font-black uppercase leading-[0.84] tracking-[-0.07em] text-[#190d24] sm:text-6xl">Lux House Carnaval</p>
              </div>
              <img src="/images/Monograma_LH_em_Fundo_Retro_Vibrante.png" alt="Monograma Lux House" width={160} height={160} className="h-20 w-20 rounded-full border-2 border-[#190d24] object-cover shadow-[4px_5px_0_#190d24] sm:h-28 sm:w-28" />
            </div>
            <div className="my-7 h-1 rounded-full bg-[#190d24]" />
            <p className="font-display text-[clamp(2.7rem,7vw,5.6rem)] font-black uppercase leading-[0.8] tracking-[-0.09em] text-[#8d0caf] [text-shadow:3px_3px_0_#fff5a9]">Prepare<br />a fantasia</p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {['música', 'cor', 'energia', 'folia'].map((word, index) => (
                <div key={word} className={`rounded-xl px-3 py-3 text-center text-[10px] font-black uppercase tracking-[0.12em] ${index % 2 === 0 ? 'bg-[#190d24] text-[#ffe874]' : 'bg-[#ff542b] text-white'}`}>
                  {word}
                </div>
              ))}
            </div>
            {event?.status !== 'ended' && (
              <div className="carnival-hero__countdown mt-6 rounded-2xl border-2 border-[#190d24]/20 bg-[#fff5a9]/80 p-3 sm:p-4">
                <CountdownTimer eventDate={countdownDate} eventTime={countdownTime} />
              </div>
            )}
          </div>
          <div className="absolute -bottom-5 -left-3 rounded-full bg-[#8d0caf] px-5 py-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#ffe874] shadow-[8px_10px_0_#190d24] sm:-bottom-6 sm:-left-7">
            Ingressos disponíveis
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
