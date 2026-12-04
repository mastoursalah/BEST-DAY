import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { FloatingHearts } from './components/FloatingHearts';
import { LoadingScreen } from './components/LoadingScreen';
import { LuciaBirthdaySection } from './components/LuciaBirthdaySection';
import { OpeningCelebration } from './components/OpeningCelebration';
import { SurpriseModal } from './components/SurpriseModal';

const LOADING_DURATION_MS = 8000;

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, LOADING_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {/* Grand Opening Celebration: Balloons, Falling Flowers & Hearts, Confetti */}
      <OpeningCelebration active={!isLoading} />

      <div className="min-h-screen flex flex-col bg-[#FDFBF9] text-[#2D161C] relative">
        {/* Subtle Ambient Floating Hearts */}
        <FloatingHearts />

        {/* Clean Top Navigation Bar */}
        <header className="sticky top-0 z-30 bg-[#FDFBF9]/90 backdrop-blur-md border-b border-[#C89B54]/25">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
            {/* Brand Wordmark */}
            <a
              href="#celebration-lucia"
              className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#6A1026] whitespace-nowrap shrink-0"
            >
              Salah Lucia
            </a>

            {/* Primary Action */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setIsSurpriseOpen(true)}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#6A1026] text-xs sm:text-sm font-medium text-[#FDFBF9] hover:bg-[#4A0919] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026]"
              >
                Une surprise ❤️
              </button>
            </div>
          </div>
        </header>

        {/* Main Tribute Showcase */}
        <main className="flex-1 relative z-10">
          <LuciaBirthdaySection onOpenSurprise={() => setIsSurpriseOpen(true)} />
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="relative z-10 border-t border-[#C89B54]/25 bg-[#F5E0E3]/60 py-8 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#6A1026]/75">
            <span>Salah Lucia · Section Spéciale Anniversaire</span>
            <span>Dédié avec amour à Lucia ❤️</span>
          </div>
        </footer>

        {/* Romantic Surprise Modal */}
        <SurpriseModal
          isOpen={isSurpriseOpen}
          onClose={() => setIsSurpriseOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
