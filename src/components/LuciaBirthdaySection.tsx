import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { CELEBRATION_SLIDES } from '../data/celebrationSlides';
import { RomanticCarousel } from './RomanticCarousel';

interface LuciaBirthdaySectionProps {
  onOpenSurprise: () => void;
}

export function LuciaBirthdaySection({ onOpenSurprise }: LuciaBirthdaySectionProps) {
  return (
    <section
      id="celebration-lucia"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-[#FDFBF9] via-[#FAF0F1] to-[#F5E0E3]"
    >
      {/* Subtle Ambient Warm Golden & Blush Light Aura */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(200,155,84,0.16)_0%,rgba(246,226,228,0.18)_45%,transparent_75%)] blur-2xl animate-soft-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(106,16,38,0.06)_0%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto mb-12 sm:mb-14"
        >
          <p className="text-xs sm:text-sm font-medium tracking-widest text-[#9C6F30] mb-4">
            Édition Spéciale · Hommage à Lucia
          </p>

          <h1
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#6A1026] leading-[1.12] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Happy Birthday, Beeentyyyyy Lucia ❤️ – A Celebration of Love
          </h1>

          {/* Fine Golden Divider */}
          <div className="flex items-center justify-center gap-4 my-8" aria-hidden="true">
            <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#C89B54]" />
            <Heart className="w-4 h-4 fill-[#C89B54] text-[#C89B54]" />
            <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#C89B54]" />
          </div>

          {/* Romantic Dedication Message Above Carousel */}
          <div id="message-amour" className="max-w-2xl mx-auto pt-1">
            <h2
              className="font-display italic text-2xl sm:text-3xl font-semibold text-[#7A1830] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Happy Birthday, My Love Lucia ❤️
            </h2>
            <p className="text-base sm:text-lg text-[#4A252E] leading-relaxed font-normal">
              Aujourd&apos;hui est un jour spécial, parce que le monde a été embelli par ta
              naissance. Que cette journée soit remplie de bonheur, de sourires et d&apos;amour. Tu
              mérites tout ce qu&apos;il y a de plus beau. ❤️
            </p>
          </div>
        </motion.header>

        {/* Grand Horizontal Photographic Carousel */}
        <motion.div
          id="galerie-lucia"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <RomanticCarousel slides={CELEBRATION_SLIDES} />
        </motion.div>

        {/* Animated Special Surprise Button */}
        <motion.div
          id="surprise-lucia"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 flex flex-col items-center text-center"
        >
          <motion.button
            type="button"
            onClick={onOpenSurprise}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center justify-center gap-3 min-h-[54px] px-8 sm:px-10 py-3.5 rounded-full bg-gradient-to-r from-[#6A1026] via-[#831632] to-[#6A1026] text-[#FDFBF9] font-medium text-base sm:text-lg shadow-[0_16px_40px_-10px_rgba(106,16,38,0.48)] border border-[#E8D2A6]/50 hover:shadow-[0_20px_50px_-8px_rgba(106,16,38,0.62)] transition-shadow duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A1026] whitespace-nowrap shrink-0"
          >
            <motion.span
              animate={{ scale: [1, 1.14, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center"
              aria-hidden="true"
            >
              <Heart className="w-5 h-5 fill-[#E8D2A6] text-[#E8D2A6]" />
            </motion.span>
            <span>Une surprise pour toi ❤️</span>
          </motion.button>

          <p className="mt-3 text-xs sm:text-sm text-[#6A1026]/70">
            Clique pour découvrir ton mot doux d&apos;anniversaire
          </p>
        </motion.div>
      </div>
    </section>
  );
}
