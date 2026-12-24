import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { launchGentleSparkle } from '../../utils/confetti';

interface TeddyBearGiftProps {
  className?: string;
  caption?: string;
}

/**
 * Adorable 3D-shaded plush teddy bear wearing a royal amethyst bowtie
 * while holding an amethyst-and-gold birthday gift box.
 * Interactive: clicking triggers a joyful hop, floating hearts, and sparkles.
 */
export function TeddyBearGift({ className = '', caption }: TeddyBearGiftProps) {
  const [hugs, setHugs] = useState(0);

  const handleTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    setHugs((prev) => prev + 1);
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;
    launchGentleSparkle(ox, oy);
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <motion.button
        type="button"
        onClick={handleTap}
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.96 }}
        animate={
          hugs > 0
            ? { y: [0, -14, 0], rotate: [0, -4, 4, 0] }
            : { y: [0, -6, 0] }
        }
        transition={
          hugs > 0
            ? { duration: 0.55, ease: 'easeOut' }
            : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
        }
        aria-label="Tap the birthday teddy bear for a cheerful sparkle"
        className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-3xl p-2"
      >
        {/* Warm aura behind teddy */}
        <div className="absolute inset-4 rounded-full bg-amethyst-500/25 blur-2xl transition-opacity duration-500 group-hover:opacity-90" />

        {/* Popping hearts on tap */}
        <AnimatePresence>
          {hugs > 0 && (
            <motion.div
              key={hugs}
              initial={{ opacity: 0, y: 12, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], y: -42, scale: [0.6, 1.15, 0.9] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-gold-300"
            >
              <Heart className="h-4 w-4 fill-amethyst-300 text-amethyst-300" />
              <Sparkles className="h-4 w-4 text-gold-300" />
              <Heart className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
            </motion.div>
          )}
        </AnimatePresence>

        <svg
          viewBox="0 0 210 220"
          fill="none"
          className="relative h-44 w-44 sm:h-48 sm:w-48 drop-shadow-[0_18px_32px_rgba(5,2,10,0.75)]"
        >
          <defs>
            <radialGradient id="bearFur" cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F5D5A8" />
              <stop offset="55%" stopColor="#CE9861" />
              <stop offset="100%" stopColor="#8E5B2D" />
            </radialGradient>
            <radialGradient id="bearMuzzle" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF2DF" />
              <stop offset="100%" stopColor="#DFB382" />
            </radialGradient>
            <linearGradient id="giftBox" x1="55" y1="126" x2="155" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B034CB" />
              <stop offset="55%" stopColor="#76128F" />
              <stop offset="100%" stopColor="#3B084A" />
            </linearGradient>
            <linearGradient id="giftRibbon" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF2C6" />
              <stop offset="50%" stopColor="#E6B74B" />
              <stop offset="100%" stopColor="#B37D1A" />
            </linearGradient>
          </defs>

          {/* Soft floor shadow */}
          <ellipse cx="105" cy="204" rx="58" ry="10" fill="#040108" fillOpacity="0.65" />

          {/* Ears */}
          <circle cx="64" cy="48" r="20" fill="url(#bearFur)" />
          <circle cx="64" cy="48" r="11" fill="#F2C8A0" fillOpacity="0.7" />
          <circle cx="146" cy="48" r="20" fill="url(#bearFur)" />
          <circle cx="146" cy="48" r="11" fill="#F2C8A0" fillOpacity="0.7" />

          {/* Cute Royal Mini Crown */}
          <path
            d="M88 30L94 16L105 24L116 16L122 30Z"
            fill="url(#giftRibbon)"
            stroke="#FFF4D2"
            strokeWidth="1"
          />
          <circle cx="94" cy="15" r="2.2" fill="#CE67E6" />
          <circle cx="105" cy="21" r="2.4" fill="#FAF5FD" />
          <circle cx="116" cy="15" r="2.2" fill="#CE67E6" />

          {/* Torso */}
          <ellipse cx="105" cy="146" rx="46" ry="48" fill="url(#bearFur)" />
          <ellipse cx="105" cy="152" rx="28" ry="30" fill="url(#bearMuzzle)" fillOpacity="0.45" />

          {/* Feet */}
          <ellipse cx="66" cy="188" rx="19" ry="14" fill="url(#bearFur)" />
          <ellipse cx="66" cy="188" rx="10" ry="7" fill="url(#bearMuzzle)" />
          <ellipse cx="144" cy="188" rx="19" ry="14" fill="url(#bearFur)" />
          <ellipse cx="144" cy="188" rx="10" ry="7" fill="url(#bearMuzzle)" />

          {/* Head */}
          <ellipse cx="105" cy="80" rx="44" ry="40" fill="url(#bearFur)" />

          {/* Muzzle */}
          <ellipse cx="105" cy="91" rx="19" ry="14" fill="url(#bearMuzzle)" />
          {/* Nose */}
          <ellipse cx="105" cy="85" rx="7" ry="5" fill="#3B1D0F" />
          <ellipse cx="103" cy="83.6" rx="2.2" ry="1.2" fill="white" fillOpacity="0.5" />
          {/* Warm Smile */}
          <path
            d="M105 90V95M98 95C100.5 98.5 109.5 98.5 112 95"
            stroke="#3B1D0F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Sparkling Eyes */}
          <circle cx="88" cy="74" r="5" fill="#1F0D09" />
          <circle cx="86.5" cy="72.3" r="1.8" fill="white" />
          <circle cx="122" cy="74" r="5" fill="#1F0D09" />
          <circle cx="120.5" cy="72.3" r="1.8" fill="white" />

          {/* Soft Orchid-Rosy Cheeks */}
          <ellipse cx="76" cy="84" rx="7" ry="4.5" fill="#E397E8" fillOpacity="0.4" />
          <ellipse cx="134" cy="84" rx="7" ry="4.5" fill="#E397E8" fillOpacity="0.4" />

          {/* Royal Amethyst Bowtie */}
          <path d="M105 118L89 110L91 126Z" fill="#941CB0" stroke="#FAE2A2" strokeWidth="0.9" />
          <path d="M105 118L121 110L119 126Z" fill="#941CB0" stroke="#FAE2A2" strokeWidth="0.9" />
          <circle cx="105" cy="118" r="4.5" fill="url(#giftRibbon)" />

          {/* Birthday Gift Box Held in Front */}
          <g>
            {/* Box Body */}
            <rect
              x="71"
              y="138"
              width="68"
              height="52"
              rx="8"
              fill="url(#giftBox)"
              stroke="#FAE2A2"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            {/* Box Lid */}
            <rect
              x="66"
              y="128"
              width="78"
              height="16"
              rx="5"
              fill="#B034CB"
              stroke="#FAE2A2"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            {/* Vertical & Horizontal Gold Ribbons */}
            <rect x="99" y="128" width="12" height="62" fill="url(#giftRibbon)" />
            <rect x="71" y="159" width="68" height="10" fill="url(#giftRibbon)" />
            {/* Ribbon Bow Loops */}
            <path
              d="M105 129C96 116 83 118 87 127C90 132 101 130 105 129Z"
              fill="url(#giftRibbon)"
            />
            <path
              d="M105 129C114 116 127 118 123 127C120 132 109 130 105 129Z"
              fill="url(#giftRibbon)"
            />
            <circle cx="105" cy="128" r="4" fill="#FFF3C8" />
          </g>

          {/* Paws hugging the gift box */}
          <ellipse cx="70" cy="156" rx="14" ry="12" transform="rotate(-18 70 156)" fill="url(#bearFur)" />
          <ellipse cx="140" cy="156" rx="14" ry="12" transform="rotate(18 140 156)" fill="url(#bearFur)" />
        </svg>
      </motion.button>

      {caption && (
        <p className="mt-2 max-w-[260px] text-center text-xs leading-relaxed text-pearl-muted">
          {caption}
        </p>
      )}
    </div>
  );
}
