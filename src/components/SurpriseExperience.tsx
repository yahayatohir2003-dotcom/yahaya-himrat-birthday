import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Pause,
  Play,
  Wind,
} from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { launchWishBurst } from '../utils/confetti';
import { BirthdayCake } from './decorations/BirthdayCake';
import { FloatingButterfly } from './decorations/FloatingButterflies';

interface SurpriseExperienceProps {
  onTriggerHearts: () => void;
}

export function SurpriseExperience({ onTriggerHearts }: SurpriseExperienceProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const photos = birthdayConfig.photos;
  const activePhoto = photos[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, 5400);

    return () => window.clearInterval(timer);
  }, [isPlaying, photos.length]);

  const handleToggleCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      launchWishBurst(0.5, 0.48);
      onTriggerHearts();
    } else {
      setCandlesLit(true);
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section id="wishes" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle Chapter Divider & Candlelight Ambiance */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="editorial-divider mx-auto max-w-4xl" />
        <div className="absolute left-1/4 top-28 h-[420px] w-[420px] rounded-full bg-amethyst-700/20 blur-[140px]" />
        <div className="absolute right-1/5 bottom-24 h-[360px] w-[360px] rounded-full bg-gold-500/12 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* PART 1: Open Editorial Birthday Cake & Wish Ritual */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid items-center gap-12 lg:grid-cols-12"
        >
          <FloatingButterfly
            variant="gold"
            size={40}
            delay={0.5}
            className="absolute right-4 top-0 hidden lg:block"
          />

          {/* Couture Cake Floating in Candlelight */}
          <div className="flex flex-col items-center lg:col-span-5">
            <BirthdayCake
              candlesLit={candlesLit}
              onBlowCandles={handleToggleCandles}
            />
          </div>

          {/* Wish Typography & Single Refined Interaction */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300">
              {birthdayConfig.wishes.eyebrow}
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={candlesLit ? 'lit' : 'wished'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
              >
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.015em] text-pearl sm:text-5xl lg:text-[3.4rem]">
                  {candlesLit
                    ? birthdayConfig.wishes.headline
                    : birthdayConfig.wishes.wishedHeadline}
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-base font-light leading-[1.85] text-pearl-muted sm:text-lg lg:mx-0">
                  {candlesLit
                    ? birthdayConfig.wishes.cakeMessage
                    : birthdayConfig.wishes.wishedSubtext}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-9 flex justify-center lg:justify-start">
              <motion.button
                type="button"
                onClick={handleToggleCandles}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-gold-300/60 bg-gradient-to-r from-amethyst-700 via-amethyst-600 to-gold-600 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-pearl shadow-gold-glow"
              >
                {candlesLit ? (
                  <>
                    <Wind className="h-4 w-4 text-gold-200" />
                    <span>{birthdayConfig.wishes.blowLabel}</span>
                  </>
                ) : (
                  <>
                    <Flame className="h-4 w-4 text-gold-200" />
                    <span>{birthdayConfig.wishes.relightLabel}</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* PART 2: Editorial Masked Portrait Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="mt-28 border-t border-gold-400/15 pt-20 sm:mt-36 sm:pt-24"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300">
                {birthdayConfig.wishes.spotlightEyebrow}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.015em] text-pearl sm:text-5xl">
                {birthdayConfig.wishes.spotlightTitle}
              </h3>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause portrait sequence' : 'Play portrait sequence'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/35 bg-obsidian-900/70 text-gold-200 transition-colors hover:border-gold-300"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous portrait"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-pearl/20 bg-obsidian-900/70 text-pearl transition-colors hover:border-gold-300 hover:text-gold-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next portrait"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-pearl/20 bg-obsidian-900/70 text-pearl transition-colors hover:border-gold-300 hover:text-gold-200"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Masked Editorial Portrait Frame */}
            <div className="relative mx-auto w-full max-w-[400px] lg:col-span-6">
              <div className="royal-frame-border relative aspect-[4/5] overflow-hidden rounded-[22px] bg-obsidian-900 shadow-amethyst-glow">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={{
                      opacity: 0,
                      clipPath: 'inset(10% 8% 10% 8% round 18px)',
                      scale: 1.07,
                    }}
                    animate={{
                      opacity: 1,
                      clipPath: 'inset(0% 0% 0% 0% round 18px)',
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      clipPath: 'inset(0% 10% 0% 10% round 18px)',
                      scale: 0.97,
                    }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      style={{ objectPosition: activePhoto.objectPosition }}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/60 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute inset-3 rounded-[15px] border border-gold-300/22" />
                  </motion.div>
                </AnimatePresence>

                <div className="glass-pill absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.24em] text-gold-200">
                  0{activeIndex + 1} / 0{photos.length}
                </div>
              </div>
            </div>

            {/* Accompanying Poetic Caption & Filmstrip Selector */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-300">
                    {activePhoto.chapterLabel}
                  </p>
                  <h4 className="mt-2 font-display text-4xl font-semibold text-pearl sm:text-5xl">
                    {activePhoto.title}
                  </h4>
                  <p className="mt-5 max-w-md text-base font-light leading-[1.85] text-pearl-muted">
                    {activePhoto.poeticLine}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Hairline Progress Bar */}
              <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-obsidian-800">
                <motion.div
                  key={`${activeIndex}-${isPlaying}`}
                  initial={{ width: '0%' }}
                  animate={{ width: isPlaying ? '100%' : '35%' }}
                  transition={{ duration: isPlaying ? 5.4 : 0.4, ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-amethyst-500 via-gold-400 to-amethyst-300"
                />
              </div>

              {/* Three Authentic Portrait Thumbnails */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {photos.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`group relative overflow-hidden rounded-[14px] border transition-all ${
                        isSelected
                          ? 'border-gold-400 ring-1 ring-gold-400/40 shadow-gold-glow'
                          : 'border-pearl/12 opacity-60 hover:opacity-100 hover:border-amethyst-400/50'
                      }`}
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          style={{ objectPosition: item.objectPosition }}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
