import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface FloatingHeartsOverlayProps {
  burstKey: number;
}

const HEARTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 19) % 88)}%`,
  delay: (i % 6) * 0.14,
  duration: 2.6 + (i % 4) * 0.45,
  size: 16 + (i % 3) * 8,
  isSparkle: i % 3 === 0,
  color: i % 2 === 0 ? 'text-gold-400' : 'text-amethyst-300',
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
}));

export function FloatingHeartsOverlay({ burstKey }: FloatingHeartsOverlayProps) {
  return (
    <AnimatePresence>
      {burstKey > 0 && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          {HEARTS.map((item) => (
            <motion.div
              key={`${burstKey}-${item.id}`}
              initial={{ y: '105vh', x: 0, opacity: 0, scale: 0.4 }}
              animate={{
                y: '-12vh',
                x: [0, item.drift, -item.drift * 0.6, item.drift * 0.4],
                opacity: [0, 0.95, 0.85, 0],
                scale: [0.5, 1.15, 1, 0.7],
                rotate: [0, 14, -12, 8],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: item.duration,
                delay: item.delay,
                ease: 'easeOut',
              }}
              style={{ left: item.left }}
              className={`absolute bottom-0 ${item.color} drop-shadow-[0_0_12px_rgba(230,183,75,0.55)]`}
            >
              {item.isSparkle ? (
                <Sparkles size={item.size} strokeWidth={1.8} />
              ) : (
                <Heart size={item.size} fill="currentColor" strokeWidth={1.2} />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
