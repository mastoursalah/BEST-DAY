import { motion } from 'motion/react';

const RADIUS = 136;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const LOADING_DURATION_SECONDS = 8;

export function LoadingScreen() {
  return (
    <motion.div
      key="lucia-loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] px-6 select-none overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label="Chargement de la célébration 7BiiiBA Lucia Birthday"
    >
      {/* Subtle warm radial gold ambiance */}
      <div
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(200,155,84,0.03)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Centered Golden Circle & Logo */}
      <div className="relative flex items-center justify-center w-[290px] h-[290px] sm:w-[350px] sm:h-[350px]">
        <svg
          viewBox="0 0 320 320"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldCircleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E1A4" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#A67C32" />
            </linearGradient>
          </defs>

          {/* Outer delicate hairline frame */}
          <circle
            cx="160"
            cy="160"
            r="148"
            fill="none"
            stroke="rgba(212, 175, 55, 0.14)"
            strokeWidth="0.85"
          />

          {/* Subtle background circle track */}
          <circle
            cx="160"
            cy="160"
            r={RADIUS}
            fill="none"
            stroke="rgba(212, 175, 55, 0.16)"
            strokeWidth="1.5"
          />

          {/* Progressively drawing golden circle over 8 seconds */}
          <motion.circle
            cx="160"
            cy="160"
            r={RADIUS}
            fill="none"
            stroke="url(#goldCircleGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: LOADING_DURATION_SECONDS, ease: 'linear' }}
            transform="rotate(-90 160 160)"
            style={{
              filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.45))',
            }}
          />
        </svg>

        {/* Centered Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
        >
          <span
            className="block w-10 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent mb-4"
            aria-hidden="true"
          />

          <span className="font-display italic text-3xl sm:text-4xl font-semibold tracking-wide text-[#E8D2A6] leading-none">
            7BiiiBA
          </span>

          <span className="mt-2 font-display text-xl sm:text-2xl font-medium tracking-[0.12em] text-[#FDFBF9] leading-tight">
            Lucia Birthday
          </span>

          <span
            className="block w-12 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent mt-4"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
