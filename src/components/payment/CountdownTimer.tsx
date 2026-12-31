import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  expiresAt: string;
  onExpire?: () => void;
}

export default function CountdownTimer({ expiresAt, onExpire }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const calculateRemaining = () => {
      const diff = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
      setRemaining(diff);
      if (diff === 0) onExpire?.();
    };

    calculateRemaining();
    const id = setInterval(calculateRemaining, 1000);
    return () => clearInterval(id);
  }, [expiresAt, onExpire]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const isUrgent = remaining < 120;

  return (
    <div className={`payment-countdown ${isUrgent ? 'payment-countdown--urgent' : ''}`}>
      <div className="payment-countdown__icon"><Clock size={16} /></div>
      <div className="payment-countdown__time">
        <motion.span
          key={mins}
          initial={{ y: -5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="payment-countdown__value"
        >
          {String(mins).padStart(2, '0')}
        </motion.span>
        <span className="payment-countdown__separator">:</span>
        <motion.span
          key={secs}
          initial={{ y: -5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="payment-countdown__value"
        >
          {String(secs).padStart(2, '0')}
        </motion.span>
      </div>
      <span className="payment-countdown__label">restantes</span>
    </div>
  );
}
