import type { CSSProperties } from 'react';

interface HeartSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  opacity: number;
}

const AMBIENT_HEARTS: HeartSpec[] = [
  { id: 1, left: '6%', size: 14, duration: '17s', delay: '0s', color: '#D88A97', opacity: 0.45 },
  { id: 2, left: '16%', size: 10, duration: '21s', delay: '-4s', color: '#C89B54', opacity: 0.35 },
  { id: 3, left: '28%', size: 16, duration: '19s', delay: '-9s', color: '#8A213A', opacity: 0.28 },
  { id: 4, left: '42%', size: 11, duration: '23s', delay: '-2s', color: '#D88A97', opacity: 0.4 },
  { id: 5, left: '58%', size: 15, duration: '18s', delay: '-11s', color: '#C89B54', opacity: 0.32 },
  { id: 6, left: '72%', size: 12, duration: '20s', delay: '-6s', color: '#8A213A', opacity: 0.3 },
  { id: 7, left: '84%', size: 16, duration: '16s', delay: '-13s', color: '#D88A97', opacity: 0.42 },
  { id: 8, left: '93%', size: 10, duration: '22s', delay: '-7s', color: '#C89B54', opacity: 0.36 },
];

const BURST_HEARTS = [
  { id: 1, left: '10%', size: 16, duration: '3.8s', delay: '0s', color: '#8A213A', driftX: '-18px', rot: '-12deg' },
  { id: 2, left: '22%', size: 22, duration: '4.4s', delay: '0.4s', color: '#D88A97', driftX: '14px', rot: '10deg' },
  { id: 3, left: '34%', size: 14, duration: '3.6s', delay: '0.8s', color: '#C89B54', driftX: '-10px', rot: '-8deg' },
  { id: 4, left: '48%', size: 24, duration: '4.2s', delay: '0.2s', color: '#6A1026', driftX: '16px', rot: '14deg' },
  { id: 5, left: '62%', size: 18, duration: '4.6s', delay: '0.6s', color: '#D88A97', driftX: '-14px', rot: '-10deg' },
  { id: 6, left: '75%', size: 20, duration: '3.9s', delay: '0.1s', color: '#C89B54', driftX: '20px', rot: '8deg' },
  { id: 7, left: '88%', size: 15, duration: '4.3s', delay: '0.5s', color: '#8A213A', driftX: '-16px', rot: '-14deg' },
  { id: 8, left: '54%', size: 13, duration: '3.5s', delay: '1.1s', color: '#E3A4AE', driftX: '12px', rot: '11deg' },
];

function HeartSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function FloatingHearts() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {AMBIENT_HEARTS.map((heart) => {
        const style: CSSProperties & Record<`--${string}`, string | number> = {
          left: heart.left,
          bottom: '-24px',
          opacity: heart.opacity,
          '--duration': heart.duration,
          '--delay': heart.delay,
        };
        return (
          <div
            key={heart.id}
            style={style}
            className="absolute animate-float-heart"
          >
            <HeartSvg size={heart.size} color={heart.color} />
          </div>
        );
      })}
    </div>
  );
}

export function ModalHeartsBurst({ burstKey }: { burstKey: number }) {
  return (
    <div
      key={burstKey}
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
      aria-hidden="true"
    >
      {BURST_HEARTS.map((heart) => {
        const style: CSSProperties & Record<`--${string}`, string | number> = {
          left: heart.left,
          bottom: '8px',
          '--duration': heart.duration,
          '--delay': heart.delay,
          '--drift-x': heart.driftX,
          '--rot': heart.rot,
        };
        return (
          <div
            key={heart.id}
            style={style}
            className="absolute animate-burst-heart"
          >
            <HeartSvg size={heart.size} color={heart.color} />
          </div>
        );
      })}
    </div>
  );
}
