import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, X } from 'lucide-react';
import { ModalHeartsBurst } from './FloatingHearts';

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SurpriseModal({ isOpen, onClose }: SurpriseModalProps) {
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setBurstKey((prev) => prev + 1);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2A0710]/65 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="surprise-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl bg-gradient-to-b from-[#FDFBF9] via-[#FBF1F2] to-[#F6E2E4] border border-[#C89B54]/45 shadow-[0_32px_90px_-12px_rgba(74,9,25,0.45)] p-8 sm:p-12 text-center overflow-hidden"
          >
            {/* Animated Hearts Inside Modal */}
            <ModalHeartsBurst burstKey={burstKey} />

            {/* Subtle Inner Gold Hairline Frame */}
            <div
              className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#C89B54]/30"
              aria-hidden="true"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le message surprise"
              className="absolute top-5 right-5 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C89B54]/35 bg-[#FDFBF9]/85 text-[#6A1026] hover:bg-[#6A1026] hover:text-[#FDFBF9] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="relative z-10 flex flex-col items-center">
              {/* Emblem */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#6A1026] text-[#FDFBF9] shadow-lg mb-6 ring-4 ring-[#E8D2A6]/50"
              >
                <Heart className="w-7 h-7 fill-[#E8D2A6] text-[#E8D2A6]" aria-hidden="true" />
              </motion.div>

              <p className="text-xs font-medium tracking-widest text-[#9C6F30] mb-3">
                POUR LUCIA · AVEC TOUT MON AMOUR
              </p>

              <h3
                id="surprise-modal-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#6A1026] leading-snug mb-8"
                style={{ textWrap: 'balance' }}
              >
                « Lucia, tu es ma plus belle histoire. Joyeux anniversaire, mon amour ! ❤️ »
              </h3>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setBurstKey((prev) => prev + 1)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#C89B54]/60 bg-[#FDFBF9] text-sm font-medium text-[#6A1026] hover:bg-[#F6E2E4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026] whitespace-nowrap shrink-0"
                >
                  <Heart className="w-4 h-4 fill-[#6A1026] text-[#6A1026]" aria-hidden="true" />
                  <span>Encore des cœurs</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#6A1026] text-sm font-medium text-[#FDFBF9] hover:bg-[#4A0919] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026] whitespace-nowrap shrink-0"
                >
                  Fermer
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
