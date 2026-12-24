import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AmbientCanvas } from './components/decorations/AmbientCanvas';
import { FloatingHeartsOverlay } from './components/decorations/FloatingHeartsOverlay';
import { OpeningExperience } from './components/OpeningExperience';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SurpriseExperience } from './components/SurpriseExperience';
import { PortraitGallery } from './components/PortraitGallery';
import { PersonalLetter } from './components/PersonalLetter';
import { FinalCelebration } from './components/FinalCelebration';
import { launchGentleSparkle, launchRoyalSurpriseConfetti } from './utils/confetti';

export default function App() {
  const [hasEnteredWorld, setHasEnteredWorld] = useState(false);
  const [heartsBurstKey, setHeartsBurstKey] = useState(0);

  const triggerHearts = useCallback(() => {
    setHeartsBurstKey((prev) => prev + 1);
  }, []);

  const triggerCelebration = useCallback(() => {
    launchRoyalSurpriseConfetti();
    triggerHearts();
  }, [triggerHearts]);

  const handleCompleteOpening = useCallback(() => {
    setHasEnteredWorld(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.setTimeout(() => {
      launchGentleSparkle(0.5, 0.35);
    }, 350);
  }, []);

  const handleReplayOpening = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasEnteredWorld(false);
  }, []);

  const handleOpenSurprise = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    launchRoyalSurpriseConfetti();
    triggerHearts();

    document.getElementById('wishes')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [triggerHearts]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="adire-pattern-bg relative min-h-screen bg-obsidian-950 text-pearl overflow-x-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-20 bg-royal-radial"
        />

        <AmbientCanvas />
        <FloatingHeartsOverlay burstKey={heartsBurstKey} />

        {/* Full-screen Opening Surprise Experience */}
        <AnimatePresence>
          {!hasEnteredWorld && (
            <OpeningExperience
              onComplete={handleCompleteOpening}
              onTriggerHearts={triggerHearts}
            />
          )}
        </AnimatePresence>

        {/* Main Birthday Experience */}
        {hasEnteredWorld && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Navbar onCelebrate={triggerCelebration} />

            <main className="relative z-10">
              <HeroSection onOpenSurprise={handleOpenSurprise} />

              <SurpriseExperience onTriggerHearts={triggerHearts} />

              <PortraitGallery />

              <PersonalLetter />

              <FinalCelebration
                onCelebrate={triggerCelebration}
                onReplayOpening={handleReplayOpening}
              />
            </main>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
