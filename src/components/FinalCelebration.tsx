import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { AdireHaloWatermark } from './decorations/AdireHaloWatermark';
import { FloatingButterfly } from './decorations/FloatingButterflies';
import { LuxuryBalloonCluster } from './decorations/LuxuryBalloons';
import { OrchidBloom } from './decorations/BotanicalFlowers';

interface FinalCelebrationProps {
  onCelebrate: () => void;
  onReplayOpening: () => void;
}

export function FinalCelebration({
  onCelebrate,
  onReplayOpening,
}: FinalCelebrationProps) {
  const closingPhoto =
    birthdayConfig.photos.find((p) => p.id === birthdayConfig.finale.photoId) ??
    birthdayConfig.photos[2];

  return (
    <section
      id="finale"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Monumental Ambient Closing Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="editorial-divider mx-auto max-w-4xl" />
        <div className="absolute left-1/2 top-1/3 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-amethyst-600/24 blur-[150px]" />
        <div className="absolute left-1/2 bottom-10 h-[340px] w-[420px] -translate-x-1/2 rounded-full bg-gold-500/14 blur-[130px]" />
      </div>

      {/* Delicate Framing Orchids */}
      <OrchidBloom
        size={140}
        className="absolute -left-10 top-24 opacity-26 hidden lg:block"
      />
      <OrchidBloom
        size={140}
        flip
        className="absolute -right-10 bottom-20 opacity-26 hidden lg:block"
      />

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        {/* Glossy Floating Metallic Balloons Flanking Center Stage on Desktop */}
        <LuxuryBalloonCluster className="absolute left-0 top-1/2 -translate-y-1/2 hidden opacity-85 lg:flex" />
        <LuxuryBalloonCluster className="absolute right-0 top-1/2 -translate-y-1/2 hidden opacity-85 lg:flex" />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold-300"
        >
          {birthdayConfig.finale.eyebrow}
        </motion.p>

        {/* Radiant Circular Closing Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 w-64 sm:w-72"
        >
          <AdireHaloWatermark className="animate-spin-very-slow absolute -inset-12 opacity-65" />
          <FloatingButterfly
            variant="gold"
            size={42}
            delay={0.3}
            className="absolute -right-5 -top-3 z-20"
          />
          <FloatingButterfly
            variant="amethyst"
            size={36}
            delay={1.1}
            className="absolute -left-5 bottom-8 z-20"
          />

          <div className="royal-frame-border relative overflow-hidden rounded-full bg-obsidian-900 p-2 shadow-amethyst-glow">
            <div className="aspect-square w-full overflow-hidden rounded-full">
              <img
                src={closingPhoto.src}
                alt={closingPhoto.alt}
                loading="lazy"
                style={{ objectPosition: closingPhoto.objectPosition }}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Closing Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mt-11 font-display text-5xl font-semibold tracking-[-0.02em] text-orchid-gold-gradient animate-shimmer sm:text-6xl lg:text-[4.6rem]"
        >
          {birthdayConfig.finale.headline}
        </motion.h2>

        {/* Final Birthday Wish */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-base font-light leading-[1.85] text-pearl-muted sm:text-lg"
        >
          {birthdayConfig.finale.wish}
        </motion.p>

        {/* Clean Minimalist Closing Controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.button
            type="button"
            onClick={onCelebrate}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-sheen relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-gold-300/65 bg-gradient-to-r from-amethyst-700 via-amethyst-600 to-gold-600 px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-gold-glow"
          >
            <Sparkles className="h-4 w-4 text-gold-200" />
            <span>{birthdayConfig.finale.celebrateButton}</span>
          </motion.button>

          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-2 rounded-full border border-pearl/18 bg-obsidian-900/60 px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-pearl-muted transition-colors hover:border-gold-300/50 hover:text-gold-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{birthdayConfig.finale.replayButton}</span>
          </button>
        </motion.div>

        {/* Discreet Footer Signature */}
        <footer className="mt-20 border-t border-gold-400/12 pt-8 text-center text-xs font-light tracking-wide text-pearl-soft">
          <p className="inline-flex items-center gap-1.5">
            <span>{birthdayConfig.finale.footerNote}</span>
            <Heart className="h-3.5 w-3.5 fill-amethyst-400 text-amethyst-400" />
          </p>
        </footer>
      </div>
    </section>
  );
}
