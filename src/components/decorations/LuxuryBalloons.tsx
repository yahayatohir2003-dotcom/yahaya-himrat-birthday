import { motion } from 'framer-motion';

interface BalloonProps {
  color: 'amethyst' | 'gold' | 'pearl';
  size?: number;
  delay?: number;
  className?: string;
}

const BALLOON_PALETTE = {
  amethyst: {
    highlight: '#F3D6FC',
    mid: '#941CB0',
    deep: '#3B084A',
    rim: '#CE67E6',
  },
  gold: {
    highlight: '#FFF6D8',
    mid: '#E6B74B',
    deep: '#875A0F',
    rim: '#FAE2A2',
  },
  pearl: {
    highlight: '#FFFFFF',
    mid: '#DFC5EE',
    deep: '#70498C',
    rim: '#FAF5FD',
  },
};

export function LuxuryBalloon({
  color,
  size = 64,
  delay = 0,
  className = '',
}: BalloonProps) {
  const palette = BALLOON_PALETTE[color];
  const gradId = `balloon-${color}-${delay.toString().replace('.', '_')}`;

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{
        y: [0, -18, 0],
        rotate: [-2.5, 2.5, -2.5],
      }}
      transition={{
        duration: 6.5 + (delay % 2),
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      style={{ width: size }}
    >
      <svg viewBox="0 0 80 145" fill="none" className="w-full h-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]">
        <defs>
          <radialGradient id={gradId} cx="35%" cy="28%" r="68%">
            <stop offset="0%" stopColor={palette.highlight} />
            <stop offset="45%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.deep} />
          </radialGradient>
        </defs>

        {/* Silk Ribbon String */}
        <path
          d="M40 85C34 98 47 110 38 124C33 132 41 138 40 144"
          stroke="#FAE2A2"
          strokeOpacity="0.6"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Balloon Knot */}
        <path d="M36 82L44 82L41.5 87L38.5 87Z" fill={palette.deep} />

        {/* Glossy 3D Balloon Body */}
        <ellipse
          cx="40"
          cy="44"
          rx="31"
          ry="38"
          fill={`url(#${gradId})`}
          stroke={palette.rim}
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Specular Light Reflection */}
        <ellipse
          cx="28"
          cy="29"
          rx="7"
          ry="13"
          transform="rotate(-24 28 29)"
          fill="white"
          fillOpacity="0.34"
        />
        <circle cx="23" cy="45" r="2.2" fill="white" fillOpacity="0.28" />
      </svg>
    </motion.div>
  );
}

export function LuxuryBalloonCluster({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-end justify-center ${className}`} aria-hidden="true">
      <LuxuryBalloon color="amethyst" size={56} delay={0.2} className="-mr-4 translate-y-2" />
      <LuxuryBalloon color="gold" size={68} delay={0.9} className="z-10" />
      <LuxuryBalloon color="pearl" size={52} delay={1.5} className="-ml-4 translate-y-3" />
    </div>
  );
}
