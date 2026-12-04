import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Maximize2, Pause, Play, X } from 'lucide-react';
import type { CelebrationSlide } from '../data/celebrationSlides';

interface RomanticCarouselProps {
  slides: CelebrationSlide[];
}

const AUTOPLAY_INTERVAL_MS = 5500;
const SWIPE_THRESHOLD_PX = 48;

export function RomanticCarousel({ slides }: RomanticCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [progressTick, setProgressTick] = useState(0);

  const dragStartX = useRef<number | null>(null);
  const thumbnailsRef = useRef<HTMLDivElement | null>(null);

  const total = slides.length;
  const currentSlide = slides[activeIndex];
  const isActivelyRunning = isAutoPlaying && !isPausedByHover && !lightboxOpen;

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      const forwardDist = (normalized - activeIndex + total) % total;
      const backwardDist = (activeIndex - normalized + total) % total;
      setDirection(forwardDist <= backwardDist ? 1 : -1);
      setActiveIndex(normalized);
      setProgressTick((prev) => prev + 1);
    },
    [activeIndex, total]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
    setProgressTick((prev) => prev + 1);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
    setProgressTick((prev) => prev + 1);
  }, [total]);

  useEffect(() => {
    if (!isActivelyRunning) return;
    const timer = window.setInterval(goNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isActivelyRunning, goNext]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, lightboxOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleImageError = (slideId: string) => {
    setFailedImages((prev) => ({ ...prev, [slideId]: true }));
  };

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      aria-roledescription="carrousel"
      aria-label="Galerie photographique romantique pour Lucia"
    >
      {/* Controls & Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 px-1">
        <div className="flex items-center gap-3 text-sm text-[#6A1026]/80">
          <span className="font-display text-xl font-semibold text-[#6A1026] tabular-nums">
            {currentSlide.indexLabel}
          </span>
          <span aria-hidden="true" className="text-[#C89B54]">/</span>
          <span className="tabular-nums text-[#6A1026]/60">0{total}</span>
          <span aria-hidden="true" className="text-[#C89B54]">·</span>
          <span className="font-medium text-[#5A2D39]">{currentSlide.category}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-[#C89B54]/40 bg-[#FDFBF9]/90 text-xs font-medium text-[#6A1026] hover:bg-[#F6E2E4]/70 hover:border-[#C89B54] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026] whitespace-nowrap shrink-0 cursor-pointer"
            aria-pressed={!isAutoPlaying}
          >
            {isAutoPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#C89B54]" aria-hidden="true" />
                <span>Mettre en pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#C89B54]" aria-hidden="true" />
                <span>Lecture automatique</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Horizontal Stage with Adjacent Peek */}
      <div className="relative flex items-center justify-center gap-4 lg:gap-6">
        {/* Left Peek Card (Desktop xl+) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Voir la photo précédente : ${slides[prevIndex].title}`}
          className="hidden xl:block relative w-28 shrink-0 aspect-[3/4] rounded-3xl overflow-hidden border border-[#C89B54]/30 opacity-55 hover:opacity-85 transition-opacity duration-300 shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026]"
        >
          {failedImages[slides[prevIndex].id] ? (
            <div className={`w-full h-full bg-gradient-to-br ${slides[prevIndex].fallbackGradient}`} />
          ) : (
            <img
              src={slides[prevIndex].imagePath}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-105"
            />
          )}
          <div className="absolute inset-0 bg-[#FDFBF9]/35" />
        </button>

        {/* Center Hero Photograph Card */}
        <div
          className="relative w-full max-w-5xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] rounded-3xl overflow-hidden shadow-[0_24px_64px_-16px_rgba(106,16,38,0.22)] border border-[#C89B54]/35 bg-[#3D0A16] touch-pan-y"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <AnimatePresence initial={false} mode="sync" custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={{
                enter: (dir: number) => ({
                  x: dir > 0 ? '8%' : '-8%',
                  opacity: 0,
                  scale: 1.02,
                }),
                center: {
                  x: '0%',
                  opacity: 1,
                  scale: 1,
                },
                exit: (dir: number) => ({
                  x: dir > 0 ? '-8%' : '8%',
                  opacity: 0,
                  scale: 0.99,
                }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.55, ease: 'easeOut' },
                scale: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
              }}
              className="absolute inset-0"
            >
              {failedImages[currentSlide.id] ? (
                <div
                  className={`w-full h-full bg-gradient-to-br ${currentSlide.fallbackGradient} flex flex-col items-center justify-center p-8 text-center text-[#FDFBF9]`}
                >
                  <Heart className="w-12 h-12 text-[#E8D2A6] mb-4" aria-hidden="true" />
                  <p className="font-display text-3xl font-semibold">{currentSlide.title}</p>
                </div>
              ) : (
                <img
                  key={`${currentSlide.id}-${progressTick}`}
                  src={currentSlide.imagePath}
                  alt={currentSlide.alt}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(currentSlide.id)}
                  className={`w-full h-full object-cover ${
                    isActivelyRunning ? 'animate-ken-burns' : 'scale-[1.03] transition-transform duration-700'
                  }`}
                  draggable={false}
                />
              )}

              {/* Measured Scrim for 4.5:1+ Legibility */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26050D]/90 via-[#26050D]/25 to-transparent"
                aria-hidden="true"
              />

              {/* Delicate inner golden frame */}
              <div
                className="pointer-events-none absolute inset-3 sm:inset-5 rounded-2xl border border-[#E8D2A6]/25"
                aria-hidden="true"
              />
            </motion.div>
          </AnimatePresence>

          {/* Expand Lightbox Button */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Agrandir la photographie : ${currentSlide.title}`}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#26050D]/55 backdrop-blur-md border border-[#E8D2A6]/35 text-[#FDFBF9] hover:bg-[#6A1026] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D2A6] cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Photographie précédente"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FDFBF9]/90 backdrop-blur-md border border-[#C89B54]/45 text-[#6A1026] shadow-lg hover:bg-[#FDFBF9] hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D2A6] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Photographie suivante"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FDFBF9]/90 backdrop-blur-md border border-[#C89B54]/45 text-[#6A1026] shadow-lg hover:bg-[#FDFBF9] hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D2A6] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Caption Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-9 lg:p-10">
            <motion.div
              key={`caption-${currentSlide.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E8D2A6] mb-1.5">
                {currentSlide.category}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#FDFBF9] leading-tight mb-2">
                {currentSlide.title}
              </h3>
              <p className="text-sm sm:text-base text-[#FDFBF9]/85 leading-relaxed max-w-xl">
                {currentSlide.caption}
              </p>
            </motion.div>

            {/* Subtle Autoplay Progress Bar */}
            <div className="mt-5 h-[2px] w-full max-w-xs bg-[#FDFBF9]/20 rounded-full overflow-hidden">
              {isActivelyRunning ? (
                <motion.div
                  key={`bar-${activeIndex}-${progressTick}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTOPLAY_INTERVAL_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full bg-[#E8D2A6]"
                />
              ) : (
                <div
                  className="h-full bg-[#E8D2A6]/60"
                  style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Right Peek Card (Desktop xl+) */}
        <button
          type="button"
          onClick={goNext}
          aria-label={`Voir la photo suivante : ${slides[nextIndex].title}`}
          className="hidden xl:block relative w-28 shrink-0 aspect-[3/4] rounded-3xl overflow-hidden border border-[#C89B54]/30 opacity-55 hover:opacity-85 transition-opacity duration-300 shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026]"
        >
          {failedImages[slides[nextIndex].id] ? (
            <div className={`w-full h-full bg-gradient-to-br ${slides[nextIndex].fallbackGradient}`} />
          ) : (
            <img
              src={slides[nextIndex].imagePath}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-105"
            />
          )}
          <div className="absolute inset-0 bg-[#FDFBF9]/35" />
        </button>
      </div>

      {/* Horizontal Touch-Scrollable Thumbnail Filmstrip */}
      <div
        ref={thumbnailsRef}
        className="mt-6 flex items-center justify-start sm:justify-center gap-3 overflow-x-auto pb-2 px-1 snap-x"
        role="tablist"
        aria-label="Sélectionner une photographie"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${slide.indexLabel} · ${slide.title}`}
              onClick={() => goTo(idx)}
              className={`group relative shrink-0 snap-center w-28 sm:w-32 aspect-[16/10] rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1026] ${
                isActive
                  ? 'ring-2 ring-[#6A1026] ring-offset-2 ring-offset-[#FDFBF9] opacity-100 scale-[1.03]'
                  : 'opacity-65 hover:opacity-95 border border-[#C89B54]/30'
              }`}
            >
              {failedImages[slide.id] ? (
                <div className={`w-full h-full bg-gradient-to-br ${slide.fallbackGradient}`} />
              ) : (
                <img
                  src={slide.imagePath}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
              <div
                className={`absolute inset-0 transition-opacity ${
                  isActive ? 'bg-transparent' : 'bg-[#26050D]/20'
                }`}
              />
              <span className="absolute bottom-1.5 left-2 text-[11px] font-medium text-[#FDFBF9] drop-shadow tabular-nums">
                {slide.indexLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F040A]/92 backdrop-blur-md p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={currentSlide.title}
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Fermer l’aperçu plein écran"
                className="absolute -top-12 right-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FDFBF9]/15 text-[#FDFBF9] hover:bg-[#FDFBF9]/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8D2A6]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-[#E8D2A6]/30 shadow-2xl bg-[#26050D]">
                {failedImages[currentSlide.id] ? (
                  <div className={`w-full h-full bg-gradient-to-br ${currentSlide.fallbackGradient}`} />
                ) : (
                  <img
                    src={currentSlide.imagePath}
                    alt={currentSlide.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F040A]/90 via-[#1F040A]/40 to-transparent p-6 sm:p-8">
                  <p className="text-xs text-[#E8D2A6] mb-1">
                    {currentSlide.indexLabel} · {currentSlide.category}
                  </p>
                  <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#FDFBF9]">
                    {currentSlide.title}
                  </h4>
                  <p className="text-sm text-[#FDFBF9]/85 mt-1 max-w-2xl">
                    {currentSlide.caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Photographie précédente"
                  className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FDFBF9]/90 text-[#6A1026] hover:bg-[#FDFBF9] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Photographie suivante"
                  className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FDFBF9]/90 text-[#6A1026] hover:bg-[#FDFBF9] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
