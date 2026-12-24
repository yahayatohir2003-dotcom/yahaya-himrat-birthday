import confetti from 'canvas-confetti';

/**
 * Custom celebration palette matching Yahaya Himrat's attire:
 * Royal Amethyst, Orchid Silk, 22k Sovereign Gold, Pearl Lilac
 */
const ROYAL_COLORS = ['#941CB0', '#CE67E6', '#E6B74B', '#FAE2A2', '#FAF5FD', '#B034CB'];

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function launchRoyalSurpriseConfetti(): void {
  if (prefersReducedMotion()) return;

  // Center luxury crown burst
  confetti({
    particleCount: 85,
    spread: 80,
    startVelocity: 42,
    origin: { y: 0.58 },
    colors: ROYAL_COLORS,
    ticks: 240,
    scalar: 1.05,
  });

  // Left & right twin fountain arcs
  window.setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 62,
      origin: { x: 0.05, y: 0.72 },
      colors: ROYAL_COLORS,
      ticks: 220,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 62,
      origin: { x: 0.95, y: 0.72 },
      colors: ROYAL_COLORS,
      ticks: 220,
    });
  }, 260);

  // Soft gold stardust cascade
  window.setTimeout(() => {
    confetti({
      particleCount: 45,
      spread: 110,
      startVelocity: 26,
      gravity: 0.72,
      origin: { y: 0.28 },
      colors: ['#E6B74B', '#FAE2A2', '#FAF5FD', '#CE67E6'],
      ticks: 260,
      scalar: 0.9,
    });
  }, 620);
}

export function launchWishBurst(originX = 0.5, originY = 0.55): void {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 65,
    spread: 95,
    startVelocity: 36,
    origin: { x: originX, y: originY },
    colors: ['#E6B74B', '#FAE2A2', '#CE67E6', '#941CB0', '#FAF5FD'],
    ticks: 210,
    scalar: 0.95,
  });
}

export function launchGentleSparkle(originX = 0.5, originY = 0.65): void {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 28,
    spread: 58,
    startVelocity: 26,
    origin: { x: originX, y: originY },
    colors: ['#FAE2A2', '#E6B74B', '#CE67E6', '#FAF5FD'],
    ticks: 150,
    scalar: 0.85,
  });
}
