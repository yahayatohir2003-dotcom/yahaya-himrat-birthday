import { motion } from 'framer-motion';

interface OrchidBloomProps {
  className?: string;
  size?: number;
  flip?: boolean;
}

/**
 * Translucent royal orchid blossom accented with sovereign gold stamens.
 */
export function OrchidBloom({ className = '', size = 110, flip = false }: OrchidBloomProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{ rotate: flip ? [0, -3.5, 0] : [0, 3.5, 0], y: [0, -6, 0] }}
      transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      style={{ width: size, height: size, transform: flip ? 'scaleX(-1)' : undefined }}
    >
      <svg viewBox="0 0 140 140" fill="none" className="h-full w-full">
        <defs>
          <radialGradient id="petalMain" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F3D6FC" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#B034CB" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#590C6D" stopOpacity="0.55" />
          </radialGradient>
          <radialGradient id="petalSoft" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FAF5FD" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#941CB0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#3B084A" stopOpacity="0.35" />
          </radialGradient>
          <radialGradient id="goldCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="55%" stopColor="#E6B74B" />
            <stop offset="100%" stopColor="#9A6B16" />
          </radialGradient>
        </defs>

        {/* Back Sepals */}
        <path
          d="M70 68C60 34 62 12 70 8C78 12 80 34 70 68Z"
          fill="url(#petalSoft)"
          stroke="#FAE2A2"
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />
        <path
          d="M68 72C40 84 22 104 28 114C37 118 55 102 68 72Z"
          fill="url(#petalSoft)"
          stroke="#FAE2A2"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <path
          d="M72 72C100 84 118 104 112 114C103 118 85 102 72 72Z"
          fill="url(#petalSoft)"
          stroke="#FAE2A2"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />

        {/* Prominent Orchid Wing Petals */}
        <path
          d="M68 70C46 42 16 40 12 62C9 80 36 86 68 74Z"
          fill="url(#petalMain)"
          stroke="#FAE2A2"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M72 70C94 42 124 40 128 62C131 80 104 86 72 74Z"
          fill="url(#petalMain)"
          stroke="#FAE2A2"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Labellum / Golden Heart */}
        <path
          d="M70 68C58 78 58 102 70 108C82 102 82 78 70 68Z"
          fill="url(#goldCenter)"
          opacity="0.92"
        />
        <circle cx="70" cy="72" r="6" fill="#FFF7DF" />
        <circle cx="66" cy="83" r="1.6" fill="#590C6D" opacity="0.65" />
        <circle cx="74" cy="83" r="1.6" fill="#590C6D" opacity="0.65" />
        <circle cx="70" cy="90" r="1.8" fill="#590C6D" opacity="0.55" />
      </svg>
    </motion.div>
  );
}
