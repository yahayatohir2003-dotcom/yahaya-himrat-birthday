import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { launchRoyalSurpriseConfetti, launchWishBurst } from '../utils/confetti';
import { AdireHaloWatermark } from './decorations/AdireHaloWatermark';
import { BirthdayCake } from './decorations/BirthdayCake';
import { FloatingButterfly } from './decorations/FloatingButterflies';
import { OrchidBloom } from './decorations/BotanicalFlowers';

interface OpeningExperienceProps {
  onComplete: () => void;
  onTriggerHearts: () => void;
}

const AUTO_ENTER_DURATION_MS = 4800;

export function OpeningExperience({
  onComplete,
  onTriggerHearts,
}: OpeningExperienceProps) {
  const [phase, setPhase] = useState<'invite' | 'celebration'>('invite');
  const [candlesLit, setCandlesLit] = useState(true);

  const revealPhoto =
    birthdayConfig.photos.find((p) => p.id === birthdayConfig.opening.revealPhotoId) ??
    birthdayConfig.photos[2];

  const handleOpenClick = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setPhase('celebration');
    launchRoyalSurpriseConfetti();
    onTriggerHearts();

    if (prefersReduced) {
      window.setTimeout(() => {
        onComplete();
      }, 800);
      return;
    }

    window.setTimeout(() => {
      launchWishBurst(0.5, 0.45);
    }, 950);
  };

  useEffect(() => {
    if (phase !== 'celebration') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      onComplete();
    }, AUTO_ENTER_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [phase, onComplete]);

  const handleCakeInteract = () => {
    setCandlesLit((prev) => !prev);
    launchWishBurst(0.5, 0.55);
    onTriggerHearts();
  };

  return (
    <motion.div
      key="opening-experience"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-obsidian-950 px-6 py-12"
    >
      {/* Layered Royal Amethyst & Sovereign Gold Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="adire-pattern-bg absolute inset-0" />
        <div className="absolute inset-0 bg-royal-radial" />
        <div className="absolute left-1/2 top-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-amethyst-600/28 blur-[145px]" />
        <div className="absolute bottom-0 right-1/4 h-[380px] w-[380px] rounded-full bg-gold-500/14 blur-[130px]" />
      </div>

      {/* Subtle Corner Botanical Orchids */}
      <OrchidBloom
        size={140}
        className="fixed -left-10 -top-10 opacity-30 hidden sm:block"
      />
      <OrchidBloom
        size={140}
        flip
        className="fixed -bottom-10 -right-10 opacity-30 hidden sm:block"
      />

      <AnimatePresence mode="wait">
        {phase === 'invite' ? (
          <motion.div
            key="invite-stage"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 1.06,
              filter: 'blur(8px)',
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-2xl flex-col items-center text-center"
          >
            {/* Embossed Monogram Seal Inside Rotating Adire Halo */}
            <div className="relative flex items-center justify-center">
              <AdireHaloWatermark className="animate-spin-very-slow h-44 w-44 sm:h-52 sm:w-52 opacity-70" />

              <FloatingButterfly
                variant="gold"
                size={42}
                delay={0.25}
                className="absolute -right-7 top-3"
              />

              <motion.div
                animate={{ scale: [1, 1.035, 1] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute flex h-24 w-24 items-center justify-center rounded-full border border-gold-300/65 bg-gradient-to-br from-amethyst-800 via-obsidian-900 to-obsidian-950 shadow-[0_0_50px_rgba(230,183,75,0.28),0_0_72px_rgba(148,28,176,0.42)]"
              >
                <span className="font-display text-4xl font-semibold tracking-wider text-gold-200">
                  {birthdayConfig.recipient.monogram}
                </span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-4 text-[11px] font-medium uppercase tracking-[0.34em] text-gold-300/90"
            >
              {birthdayConfig.opening.eyebrow}
            </motion.p>

            {/* Exact Opening Message */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.85 }}
              className="mt-6 font-display text-3xl font-medium leading-[1.24] tracking-[-0.01em] text-pearl sm:text-5xl md:text-[3.35rem]"
            >
              <span className="text-orchid-gold-gradient animate-shimmer">
                {birthdayConfig.opening.message}
              </span>
            </motion.h1>

            {/* Animated "Open Your Surprise" Button */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.8 }}
              className="mt-11"
            >
              <motion.button
                type="button"
                onClick={handleOpenClick}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-sheen group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold-300/70 bg-gradient-to-r from-amethyst-700 via-amethyst-600 to-gold-600 px-9 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-pearl shadow-[0_16px_48px_rgba(148,28,176,0.52),0_0_28px_rgba(230,183,75,0.3)] transition-shadow hover:shadow-[0_20px_58px_rgba(230,183,75,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                <Sparkles className="h-4 w-4 text-gold-200 transition-transform duration-300 group-hover:rotate-12" />
                <span>{birthdayConfig.opening.ctaLabel}</span>
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-4xl"
          >
            {/* Expanding golden-amethyst light bloom */}
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.2, opacity: 0.85 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="pointer-events-none fixed left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-amethyst-500 via-gold-300 to-amethyst-300 blur-3xl"
            />

            <div className="flex flex-col items-center text-center">
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.65 }}
                className="text-[11px] font-medium uppercase tracking-[0.34em] text-gold-300"
              >
                {birthdayConfig.opening.revealEyebrow}
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.75 }}
                className="mt-2 font-display text-4xl font-semibold tracking-[-0.015em] text-orchid-gold-gradient animate-shimmer sm:text-6xl"
              >
                {birthdayConfig.opening.revealHeadline}
              </motion.h2>

              {/* Portrait Entrance + Glowing Birthday Cake */}
              <div className="mt-10 grid w-full items-center gap-10 md:grid-cols-2 md:gap-8">
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.86,
                    clipPath: 'circle(14% at 50% 45%)',
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    clipPath: 'circle(78% at 50% 50%)',
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px]"
                >
                  <AdireHaloWatermark className="animate-spin-very-slow absolute -inset-8 -z-10 opacity-60" />
                  <FloatingButterfly
                    variant="gold"
                    size={40}
                    delay={0.25}
                    className="absolute -right-5 -top-3 z-20"
                  />
                  <div className="royal-frame-border relative overflow-hidden rounded-t-[999px] rounded-b-[22px] bg-obsidian-900 shadow-amethyst-glow">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={revealPhoto.src}
                        alt={revealPhoto.alt}
                        style={{ objectPosition: revealPhoto.objectPosition }}
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-2.5 rounded-t-[999px] rounded-b-[16px] border border-gold-300/30" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 32, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col items-center"
                >
                  <BirthdayCake
                    candlesLit={candlesLit}
                    onBlowCandles={handleCakeInteract}
                  />
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-pearl-muted">
                    {birthdayConfig.opening.revealSubtitle}
                  </p>
                </motion.div>
              </div>

              {/* Minimal Progress Hairline & Enter Action */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="mt-10 flex w-full max-w-sm flex-col items-center gap-4"
              >
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-obsidian-800">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{
                      duration: AUTO_ENTER_DURATION_MS / 1000,
                      ease: 'linear',
                    }}
                    className="h-full bg-gradient-to-r from-amethyst-500 via-gold-400 to-amethyst-300"
                  />
                </div>

                <button
                  type="button"
                  onClick={onComplete}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.26em] text-gold-300 transition-colors hover:text-pearl"
                >
                  <span>{birthdayConfig.opening.enterLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
