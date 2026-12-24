import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ChevronDown, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { AdireHaloWatermark } from './decorations/AdireHaloWatermark';
import { FloatingButterfly } from './decorations/FloatingButterflies';
import { OrchidBloom } from './decorations/BotanicalFlowers';
import { TiltPortrait } from './TiltPortrait';

interface HeroSectionProps {
  onOpenSurprise: () => void;
}

export function HeroSection({ onOpenSurprise }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const heroPhoto =
    birthdayConfig.photos.find((p) => p.id === birthdayConfig.hero.heroPhotoId) ??
    birthdayConfig.photos[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.13,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Atmospheric Royal Amethyst & Warm Gold Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-16 h-[440px] w-[440px] rounded-full bg-amethyst-600/24 blur-[135px]" />
        <div className="absolute right-0 top-1/4 h-[480px] w-[480px] rounded-full bg-amethyst-500/18 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-gold-500/12 blur-[125px]" />
      </div>

      {/* Delicate Framing Orchids */}
      <OrchidBloom
        size={145}
        className="absolute -left-10 top-24 opacity-28 hidden lg:block"
      />
      <OrchidBloom
        size={125}
        flip
        className="absolute -right-8 bottom-16 opacity-25 hidden lg:block"
      />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Sculpted Editorial Typography */}
          <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
            {/* Animated Birthday Indicator */}
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-gold-400/30 bg-obsidian-900/65 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-300">
                {birthdayConfig.hero.badge}
              </span>
            </div>

            {/* Expressive Headline */}
            <h1 className="hero-stagger mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-pearl sm:text-6xl lg:text-[4.6rem]">
              <span className="block font-normal italic text-amethyst-200/95">
                {birthdayConfig.hero.headlinePrefix}
              </span>
              <span className="mt-1.5 block text-orchid-gold-gradient animate-shimmer">
                {birthdayConfig.hero.headlineName}
              </span>
            </h1>

            {/* Supporting Message */}
            <p className="hero-stagger mx-auto mt-6 max-w-lg text-base font-light leading-[1.85] text-pearl-muted sm:text-lg lg:mx-0">
              {birthdayConfig.hero.supportingMessage}
            </p>

            {/* Prominent Single Primary CTA */}
            <div className="hero-stagger mt-10 flex justify-center lg:justify-start">
              <motion.button
                type="button"
                onClick={onOpenSurprise}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-sheen group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold-300/65 bg-gradient-to-r from-amethyst-700 via-amethyst-600 to-gold-600 px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-pearl shadow-[0_14px_42px_rgba(148,28,176,0.48),0_0_24px_rgba(230,183,75,0.24)] transition-shadow hover:shadow-[0_18px_52px_rgba(230,183,75,0.42)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                <Sparkles className="h-4 w-4 text-gold-200 transition-transform duration-300 group-hover:rotate-12" />
                <span>{birthdayConfig.hero.ctaLabel}</span>
              </motion.button>
            </div>
          </div>

          {/* Right Column: Unobstructed Couture Arched Portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[330px] sm:max-w-[395px] lg:max-w-[420px]"
            >
              <AdireHaloWatermark className="animate-spin-very-slow absolute -inset-10 sm:-inset-14 opacity-65" />

              <div
                aria-hidden="true"
                className="animate-pulse-soft pointer-events-none absolute -inset-5 rounded-full bg-gradient-to-tr from-amethyst-600/40 via-gold-500/18 to-amethyst-400/35 blur-3xl"
              />

              <FloatingButterfly
                variant="gold"
                size={48}
                delay={0.25}
                className="absolute -right-5 -top-3 z-20 sm:-right-7"
              />
              <FloatingButterfly
                variant="amethyst"
                size={38}
                delay={1.4}
                className="absolute -left-5 bottom-16 z-20 sm:-left-7"
              />

              <TiltPortrait
                photo={heroPhoto}
                archTop
                priority
                aspectClass="aspect-[4/5]"
                showCaption={false}
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Understated Scroll Cue */}
      <motion.a
        href="#wishes"
        aria-label="Scroll to birthday wishes"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="mx-auto mt-12 hidden items-center justify-center text-gold-300/65 transition-colors hover:text-gold-200 lg:flex"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
