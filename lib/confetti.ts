import confetti from 'canvas-confetti';

export function fireCelebrationConfetti() {
  if (typeof window === 'undefined') return;

  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999,
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#f472b6', '#c084fc', '#fbbf24', '#38bdf8', '#fb7185'],
  });
  fire(0.2, {
    spread: 60,
    colors: ['#ec4899', '#a855f7', '#f59e0b', '#60a5fa', '#f43f5e'],
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
    colors: ['#fda4af', '#e9d5ff', '#fef08a', '#bae6fd'],
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
    shapes: ['star', 'circle'],
    colors: ['#fbbf24', '#f472b6', '#a855f7'],
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
    colors: ['#f43f5e', '#ec4899', '#8b5cf6'],
  });
}

export function fireSideCannons() {
  if (typeof window === 'undefined') return;

  const end = Date.now() + 2 * 1000;
  const colors = ['#f472b6', '#c084fc', '#fcd34d', '#38bdf8', '#fda4af'];

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.8 },
      colors: colors,
      zIndex: 9999,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.8 },
      colors: colors,
      zIndex: 9999,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

export function fireBurstAt(x: number, y: number) {
  if (typeof window === 'undefined') return;
  confetti({
    particleCount: 35,
    spread: 60,
    startVelocity: 25,
    origin: {
      x: Math.max(0, Math.min(1, x / window.innerWidth)),
      y: Math.max(0, Math.min(1, y / window.innerHeight)),
    },
    colors: ['#f472b6', '#c084fc', '#fcd34d', '#38bdf8', '#fb7185'],
    zIndex: 9999,
  });
}
