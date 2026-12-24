import { motion } from 'framer-motion';

interface ButterflyProps {
  className?: string;
  size?: number;
  delay?: number;
  variant?: 'amethyst' | 'gold';
}

export function FloatingButterfly({
  className = '',
  size = 46,
  delay = 0,
  variant = 'amethyst',
}: ButterflyProps) {
  const isGold = variant === 'gold';
  const idPrefix = `${variant}-${delay.toString().replace('.', '_')}`;

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{
        y: [0, -14, -4, -18, 0],
        x: [0, 9, -6, 12, 0],
        rotate: [-6, 5, -3, 8, -6],
      }}
      transition={{
        duration: 8.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 90" fill="none" className="h-full w-full drop-shadow-[0_6px_14px_rgba(206,103,230,0.4)]">
        <defs>
          <linearGradient id={`wingA-${idPrefix}`} x1="0" y1="0" x2="100" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isGold ? '#FFF2CC' : '#F3D6FC'} />
            <stop offset="45%" stopColor={isGold ? '#E6B74B' : '#B034CB'} />
            <stop offset="100%" stopColor={isGold ? '#9A6B16' : '#590C6D'} />
          </linearGradient>
          <linearGradient id={`wingB-${idPrefix}`} x1="100" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isGold ? '#FAE2A2' : '#CE67E6'} />
            <stop offset="65%" stopColor={isGold ? '#C48D27' : '#76128F'} />
            <stop offset="100%" stopColor="#271438" />
          </linearGradient>
        </defs>

        {/* Left Wings */}
        <g className="wing-left">
          <path
            d="M49 44C36 14 8 10 6 31C4 47 26 52 47 48Z"
            fill={`url(#wingA-${idPrefix})`}
            stroke="#FAE2A2"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <path
            d="M48 49C32 51 15 62 20 75C25 85 43 76 49 54Z"
            fill={`url(#wingB-${idPrefix})`}
            stroke="#FAE2A2"
            strokeWidth="0.8"
            strokeOpacity="0.45"
          />
          <circle cx="24" cy="31" r="4.5" fill="#FAE2A2" fillOpacity="0.72" />
          <circle cx="31" cy="65" r="2.6" fill="#FAF5FD" fillOpacity="0.6" />
        </g>

        {/* Right Wings */}
        <g className="wing-right">
          <path
            d="M51 44C64 14 92 10 94 31C96 47 74 52 53 48Z"
            fill={`url(#wingA-${idPrefix})`}
            stroke="#FAE2A2"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <path
            d="M52 49C68 51 85 62 80 75C75 85 57 76 51 54Z"
            fill={`url(#wingB-${idPrefix})`}
            stroke="#FAE2A2"
            strokeWidth="0.8"
            strokeOpacity="0.45"
          />
          <circle cx="76" cy="31" r="4.5" fill="#FAE2A2" fillOpacity="0.72" />
          <circle cx="69" cy="65" r="2.6" fill="#FAF5FD" fillOpacity="0.6" />
        </g>

        {/* Body & Antennae */}
        <ellipse cx="50" cy="49" rx="2.6" ry="15" fill="#1A0C26" stroke="#FAE2A2" strokeWidth="0.8" />
        <path d="M49 35C46 25 41 20 37 19" stroke="#FAE2A2" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M51 35C54 25 59 20 63 19" stroke="#FAE2A2" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="36.5" cy="19" r="1.6" fill="#FAE2A2" />
        <circle cx="63.5" cy="19" r="1.6" fill="#FAE2A2" />
      </svg>
    </motion.div>
  );
}
