import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface OpeningCelebrationProps {
  active: boolean;
}

interface BalloonSpec {
  id: number;
  startX: number; // % of viewport width
  burstX: number; // vw offset as it explodes outward
  size: number;
  delay: number;
  duration: number;
  sway: number;
  rotate: number;
  fillMain: string;
  fillHighlight: string;
  fillShadow: string;
}

interface FallingItemSpec {
  id: number;
  kind: 'flower' | 'heart';
  left: number; // %
  size: number;
  delay: number;
  duration: number;
  sway: number;
  rotateStart: number;
  rotateEnd: number;
  color: string;
  accentColor: string;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  shape: 'ribbon' | 'circle' | 'diamond';
  alpha: number;
  decay: number;
}

const BALLOON_PALETTES = [
  { main: '#EEB6C0', highlight: '#FCE6EA', shadow: '#C97A8A' }, // Rose poudré
  { main: '#D4AF37', highlight: '#F8E7A8', shadow: '#9B751C' }, // Or champagne
  { main: '#7B162F', highlight: '#B6415E', shadow: '#4A0919' }, // Rouge bordeaux
  { main: '#F6EAE3', highlight: '#FFFFFF', shadow: '#D5BEB2' }, // Blanc crème nacré
];

const FALLING_FLOWER_COLORS = [
  { main: '#F5C6CE', accent: '#D4AF37' },
  { main: '#FCE8EB', accent: '#C89B54' },
  { main: '#E79CA9', accent: '#F5E1A4' },
];

const FALLING_HEART_COLORS = ['#8A1935', '#D87A8D', '#C89B54', '#6A1026'];

const CONFETTI_COLORS = [
  '#D4AF37',
  '#F5E1A4',
  '#6A1026',
  '#A62B4A',
  '#F2B8C2',
  '#FDFBF9',
];

function createBalloons(): BalloonSpec[] {
  const specs: BalloonSpec[] = [];
  const count = 18;
  for (let i = 0; i < count; i++) {
    const palette = BALLOON_PALETTES[i % BALLOON_PALETTES.length];
    const spreadRatio = (i / (count - 1)) * 2 - 1; // -1 to 1
    specs.push({
      id: i,
      startX: 50 + spreadRatio * 26,
      burstX: spreadRatio * (18 + (i % 3) * 7),
      size: 52 + (i % 4) * 10,
      delay: (i % 5) * 0.14,
      duration: 5.6 + (i % 4) * 0.75,
      sway: (i % 2 === 0 ? 1 : -1) * (16 + (i % 3) * 8),
      rotate: (i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 3),
      fillMain: palette.main,
      fillHighlight: palette.highlight,
      fillShadow: palette.shadow,
    });
  }
  return specs;
}

function createFallingItems(): FallingItemSpec[] {
  const items: FallingItemSpec[] = [];
  const count = 34;
  for (let i = 0; i < count; i++) {
    const isFlower = i % 2 === 0;
    const flowerPalette = FALLING_FLOWER_COLORS[i % FALLING_FLOWER_COLORS.length];
    const heartColor = FALLING_HEART_COLORS[i % FALLING_HEART_COLORS.length];
    items.push({
      id: i,
      kind: isFlower ? 'flower' : 'heart',
      left: 3 + ((i * 29) % 94),
      size: isFlower ? 20 + (i % 4) * 5 : 14 + (i % 4) * 4,
      delay: (i % 9) * 0.38,
      duration: 5.2 + (i % 5) * 0.9,
      sway: (i % 2 === 0 ? 1 : -1) * (22 + (i % 4) * 10),
      rotateStart: (i * 37) % 360,
      rotateEnd: ((i * 37) % 360) + (i % 2 === 0 ? 220 : -220),
      color: isFlower ? flowerPalette.main : heartColor,
      accentColor: flowerPalette.accent,
    });
  }
  return items;
}

function BalloonSvg({
  id,
  size,
  fillMain,
  fillHighlight,
  fillShadow,
}: {
  id: number;
  size: number;
  fillMain: string;
  fillHighlight: string;
  fillShadow: string;
}) {
  const gradId = `balloon-grad-${id}`;
  const height = Math.round(size * 1.85);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 64 118"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="28%" r="68%">
          <stop offset="0%" stopColor={fillHighlight} />
          <stop offset="48%" stopColor={fillMain} />
          <stop offset="100%" stopColor={fillShadow} />
        </radialGradient>
      </defs>
      {/* Golden curled ribbon */}
      <path
        d="M32 72 C27 83, 38 92, 31 102 C27 108, 34 113, 32 117"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Balloon knot */}
      <path d="M29 69 L35 69 L32 73 Z" fill={fillShadow} />
      {/* Balloon body */}
      <path
        d="M32 4 C14.5 4, 4 17.5, 4 34 C4 52, 20 65.5, 32 69 C44 65.5, 60 52, 60 34 C60 17.5, 49.5 4, 32 4 Z"
        fill={`url(#${gradId})`}
      />
      {/* Satin specular glint */}
      <ellipse
        cx="21"
        cy="22"
        rx="5.5"
        ry="10"
        transform="rotate(-24 21 22)"
        fill="rgba(255,255,255,0.42)"
      />
    </svg>
  );
}

function FlowerSvg({
  size,
  petalColor,
  centerColor,
}: {
  size: number;
  petalColor: string;
  centerColor: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <g>
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="16"
            cy="7.5"
            rx="4.2"
            ry="6.6"
            fill={petalColor}
            transform={`rotate(${angle} 16 16)`}
          />
        ))}
        <circle cx="16" cy="16" r="3.2" fill={centerColor} />
      </g>
    </svg>
  );
}

function HeartSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function OpeningCelebration({ active }: OpeningCelebrationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const balloons = useMemo(() => createBalloons(), []);
  const fallingItems = useMemo(() => createFallingItems(), []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
  }, []);

  useEffect(() => {
    if (!active || reducedMotion) return;
    setVisible(true);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 10500);
    return () => window.clearTimeout(hideTimer);
  }, [active, reducedMotion]);

  // High-DPI Confetti Explosion Canvas
  useEffect(() => {
    if (!visible || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: ConfettiParticle[] = [];

    const spawnBurst = (
      originX: number,
      originY: number,
      count: number,
      angleMinDeg: number,
      angleMaxDeg: number,
      speedMin: number,
      speedMax: number
    ) => {
      const shapes: ConfettiParticle['shape'][] = ['ribbon', 'ribbon', 'circle', 'diamond'];
      for (let i = 0; i < count; i++) {
        const angleDeg = angleMinDeg + Math.random() * (angleMaxDeg - angleMinDeg);
        const angleRad = (angleDeg * Math.PI) / 180;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angleRad) * speed,
          vy: Math.sin(angleRad) * speed,
          width: 6 + Math.random() * 6,
          height: 8 + Math.random() * 8,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.16,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.08 + Math.random() * 0.1,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          alpha: 1,
          decay: 0.0038 + Math.random() * 0.0028,
        });
      }
    };

    // Initial grand celebratory cannons across the viewport
    spawnBurst(width * 0.5, height * 0.72, 85, -145, -35, 9, 21);
    spawnBurst(width * 0.12, height * 0.85, 55, -82, -25, 11, 22);
    spawnBurst(width * 0.88, height * 0.85, 55, -155, -98, 11, 22);

    // Secondary aerial burst for full-screen sparkle
    const burstTimeout = window.setTimeout(() => {
      spawnBurst(width * 0.3, height * 0.35, 45, 0, 360, 4, 13);
      spawnBurst(width * 0.7, height * 0.35, 45, 0, 360, 4, 13);
    }, 420);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.986;
        p.vy *= 0.986;
        p.vy += 0.24; // gentle gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01 || p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.width * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.height * 0.5);
          ctx.lineTo(p.width * 0.5, 0);
          ctx.lineTo(0, p.height * 0.5);
          ctx.lineTo(-p.width * 0.5, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height * 0.65);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(burstTimeout);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [visible, reducedMotion]);

  if (!visible || reducedMotion) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Confetti Explosion Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Falling Flowers & Hearts from Top */}
      {fallingItems.map((item) => (
        <motion.div
          key={`fall-${item.id}`}
          style={{ left: `${item.left}%`, top: '-48px' }}
          initial={{ y: 0, x: 0, opacity: 0, rotate: item.rotateStart }}
          animate={{
            y: ['0vh', '24vh', '88vh', '116vh'],
            x: [0, item.sway, -item.sway * 0.65, item.sway * 0.35],
            opacity: [0, 0.95, 0.85, 0],
            rotate: [
              item.rotateStart,
              item.rotateStart + (item.rotateEnd - item.rotateStart) * 0.3,
              item.rotateStart + (item.rotateEnd - item.rotateStart) * 0.78,
              item.rotateEnd,
            ],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            times: [0, 0.14, 0.82, 1],
            ease: 'linear',
          }}
          className="absolute"
        >
          {item.kind === 'flower' ? (
            <FlowerSvg
              size={item.size}
              petalColor={item.color}
              centerColor={item.accentColor}
            />
          ) : (
            <HeartSvg size={item.size} color={item.color} />
          )}
        </motion.div>
      ))}

      {/* Bursting & Rising Balloons */}
      {balloons.map((b) => (
        <motion.div
          key={`balloon-${b.id}`}
          style={{ left: `${b.startX}%`, bottom: '-120px' }}
          initial={{
            y: 0,
            x: 0,
            scale: 0.25,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: ['0vh', '-24vh', '-96vh', '-130vh'],
            x: ['0vw', `${b.burstX}vw`, `${b.burstX + b.sway * 0.2}vw`, `${b.burstX}vw`],
            scale: [0.25, 1.1, 1, 0.96],
            opacity: [0, 1, 0.94, 0],
            rotate: [0, b.rotate, -b.rotate * 0.65, b.rotate * 0.3],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            times: [0, 0.14, 0.82, 1],
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute -translate-x-1/2"
        >
          <BalloonSvg
            id={b.id}
            size={b.size}
            fillMain={b.fillMain}
            fillHighlight={b.fillHighlight}
            fillShadow={b.fillShadow}
          />
        </motion.div>
      ))}
    </div>
  );
}
