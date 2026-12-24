import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { birthdayConfig, type PortraitPhoto } from '../config/birthdayConfig';
import { TiltPortrait } from './TiltPortrait';
import { TeddyBearGift } from './decorations/TeddyBearGift';
import { AdireHaloWatermark } from './decorations/AdireHaloWatermark';
import { FloatingButterfly } from './decorations/FloatingButterflies';

export function PortraitGallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<PortraitPhoto | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftParallax = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const centerParallax = useTransform(scrollYProgress, [0, 1], [-16, 18]);
  const rightParallax = useTransform(scrollYProgress, [0, 1], [30, -28]);

  const photos = birthdayConfig.photos;

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
      } else if (event.key === 'ArrowRight') {
        const idx = photos.findIndex((p) => p.id === selectedPhoto.id);
        setSelectedPhoto(photos[(idx + 1) % photos.length]);
      } else if (event.key === 'ArrowLeft') {
        const idx = photos.findIndex((p) => p.id === selectedPhoto.id);
        setSelectedPhoto(photos[(idx - 1 + photos.length) % photos.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, photos]);

  const navigateLightbox = (direction: -1 | 1) => {
    if (!selectedPhoto) return;
    const idx = photos.findIndex((p) => p.id === selectedPhoto.id);
    setSelectedPhoto(photos[(idx + direction + photos.length) % photos.length]);
  };

  return (
    <section
      id="portraits"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="editorial-divider mx-auto max-w-4xl" />
        <div className="absolute right-0 top-24 h-[420px] w-[420px] rounded-full bg-amethyst-600/20 blur-[140px]" />
        <div className="absolute left-0 bottom-24 h-[380px] w-[380px] rounded-full bg-gold-500/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300">
            {birthdayConfig.gallery.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.015em] text-pearl sm:text-5xl lg:text-6xl">
            {birthdayConfig.gallery.headline}
          </h2>
          <p className="mt-4 text-sm font-light leading-[1.85] text-pearl-muted sm:text-base">
            {birthdayConfig.gallery.subheadline}
          </p>
        </motion.div>

        {/* Sculptural 3-Portrait Editorial Triptych */}
        <div className="relative mt-16 grid items-start gap-8 md:grid-cols-3 md:gap-7 lg:gap-10">
          {/* Portrait I: himrat-1.jpg */}
          <motion.div
            style={{ y: leftParallax }}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="md:mt-10"
          >
            <TiltPortrait
              photo={photos[1]}
              aspectClass="aspect-[3/4]"
              onExpand={setSelectedPhoto}
            />
          </motion.div>

          {/* Portrait II: himrat-2.jpg (Arched Centerpiece) */}
          <motion.div
            style={{ y: centerParallax }}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <AdireHaloWatermark className="animate-spin-very-slow absolute -inset-8 -z-10 opacity-45" />
            <FloatingButterfly
              variant="amethyst"
              size={38}
              delay={0.6}
              className="absolute -right-4 -top-4 z-20"
            />
            <TiltPortrait
              photo={photos[0]}
              archTop
              aspectClass="aspect-[3/4]"
              onExpand={setSelectedPhoto}
            />
          </motion.div>

          {/* Portrait III: himrat-3.jpg */}
          <motion.div
            style={{ y: rightParallax }}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:mt-14"
          >
            <TiltPortrait
              photo={photos[2]}
              aspectClass="aspect-[3/4]"
              onExpand={setSelectedPhoto}
            />
          </motion.div>
        </div>

        {/* Understated Birthday Keepsake & Plush Teddy Companion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mt-24 grid items-center gap-10 border-t border-gold-400/15 pt-16 text-center md:grid-cols-12 md:text-left"
        >
          <div className="md:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300">
              {birthdayConfig.gallery.keepsakeEyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-pearl sm:text-4xl">
              {birthdayConfig.gallery.keepsakeTitle}
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-[1.85] text-pearl-muted sm:text-base md:mx-0">
              {birthdayConfig.gallery.keepsakeBody}
            </p>
          </div>

          <div className="flex justify-center md:col-span-5 md:justify-end">
            <TeddyBearGift />
          </div>
        </motion.div>
      </div>

      {/* Museum-Grade Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/94 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-royal royal-frame-border relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-[22px]"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close fullscreen portrait"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-gold-300/35 bg-obsidian-950/80 text-pearl transition-colors hover:border-gold-300 hover:text-gold-200"
              >
                <X className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => navigateLightbox(-1)}
                aria-label="Previous portrait"
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-pearl/25 bg-obsidian-950/70 text-pearl backdrop-blur-md transition-colors hover:border-gold-300 hover:text-gold-200"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => navigateLightbox(1)}
                aria-label="Next portrait"
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-pearl/25 bg-obsidian-950/70 text-pearl backdrop-blur-md transition-colors hover:border-gold-300 hover:text-gold-200"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="relative flex-1 overflow-hidden bg-obsidian-950">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  style={{ objectPosition: selectedPhoto.objectPosition }}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              <div className="border-t border-gold-400/18 px-6 py-4 text-center">
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-300">
                  {selectedPhoto.chapterLabel}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-pearl">
                  {selectedPhoto.title}
                </h3>
                <p className="mt-1 text-xs font-light text-pearl-muted">
                  {selectedPhoto.poeticLine}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
