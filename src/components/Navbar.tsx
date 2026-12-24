import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

interface NavbarProps {
  onCelebrate: () => void;
}

const CHAPTER_LINKS = [
  { label: 'Wishes', href: '#wishes' },
  { label: 'Portraits', href: '#portraits' },
  { label: 'Letter', href: '#letter' },
];

export function Navbar({ onCelebrate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian-950/78 backdrop-blur-xl border-b border-gold-400/12'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Hairline gold-to-orchid scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] origin-left bg-gradient-to-r from-amethyst-500 via-gold-400 to-amethyst-300"
      />

      <nav
        aria-label="Chapter navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <a
          href="#hero"
          className="group flex items-center gap-3 text-pearl transition-colors hover:text-gold-200"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-400/45 bg-obsidian-900/70 font-display text-xs font-semibold tracking-wider text-gold-300 transition-colors group-hover:border-gold-300">
            {birthdayConfig.recipient.monogram}
          </span>
          <span className="font-display text-lg tracking-wide">
            {birthdayConfig.recipient.fullName}
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {CHAPTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.24em] text-pearl-muted transition-colors hover:text-gold-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onCelebrate}
          aria-label="Release birthday sparkles"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/35 bg-obsidian-900/60 text-gold-300 transition-all hover:border-gold-300 hover:bg-amethyst-800/50 hover:shadow-gold-glow active:scale-95"
        >
          <Sparkles className="h-4 w-4" />
        </button>
      </nav>
    </header>
  );
}
