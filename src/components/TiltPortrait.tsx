import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { PortraitPhoto } from '../config/birthdayConfig';

interface TiltPortraitProps {
  photo: PortraitPhoto;
  aspectClass?: string;
  archTop?: boolean;
  priority?: boolean;
  showCaption?: boolean;
  onExpand?: (photo: PortraitPhoto) => void;
  className?: string;
}

export function TiltPortrait({
  photo,
  aspectClass = 'aspect-[3/4]',
  archTop = false,
  priority = false,
  showCaption = true,
  onExpand,
  className = '',
}: TiltPortraitProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 160,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 160,
    damping: 24,
  });
  const glareX = useTransform(x, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(y, [-0.5, 0.5], ['15%', '85%']);
  const glareBackground = useMotionTemplate`radial-gradient(circle 220px at ${glareX} ${glareY}, rgba(250, 226, 162, 0.18), transparent 72%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  const radiusClass = archTop
    ? 'rounded-t-[999px] rounded-b-[20px]'
    : 'rounded-[20px]';

  return (
    <div style={{ perspective: 1200 }} className={`relative ${className}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group royal-frame-border relative overflow-hidden bg-obsidian-900 shadow-editorial-card transition-shadow duration-500 hover:shadow-amethyst-glow ${radiusClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[inherit] bg-gradient-to-tr from-amethyst-600/30 via-gold-500/16 to-amethyst-400/30 opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
        />

        <div className={`relative w-full overflow-hidden ${aspectClass}`}>
          <motion.img
            src={photo.src}
            alt={photo.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            style={{ objectPosition: photo.objectPosition }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />

          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-2.5 border border-gold-300/22 ${
              archTop ? 'rounded-t-[999px] rounded-b-[14px]' : 'rounded-[14px]'
            }`}
          />

          {showCaption && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-obsidian-950/92 via-obsidian-950/38 to-transparent" />
          )}

          {onExpand && (
            <button
              type="button"
              onClick={() => onExpand(photo)}
              aria-label={`View ${photo.title} in full screen`}
              className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/35 bg-obsidian-950/65 text-gold-200 backdrop-blur-md opacity-90 transition-all hover:scale-105 hover:border-gold-300 hover:bg-amethyst-800/80 md:opacity-0 md:group-hover:opacity-100"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}

          {showCaption && (
            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold-300/90">
                {photo.chapterLabel}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-pearl sm:text-[26px]">
                {photo.title}
              </h3>
              <p className="mt-1.5 text-xs font-light leading-relaxed text-pearl-muted/90 sm:text-[13px]">
                {photo.poeticLine}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
