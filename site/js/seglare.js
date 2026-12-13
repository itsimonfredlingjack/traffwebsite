// The last swift leaves the nest under the eave. Its flight is recorded the
// way Marey photographed birds, and the way the poster for the film shows
// it: one exposure at a steady beat, each left in the sky. It rises past us
// and grows small towards the far corner. The flight takes under four
// seconds; after that nothing moves. With reduced motion only the finished
// sequence is drawn.
//
// The outline is the one from the film The Last Swift (flight.py), a swift
// seen from below with the hand folding behind the wrist on the recovery.

function outline(points) {
  const out = [points[0]];
  for (let i = 1; i + 2 < points.length; i += 3) {
    const s = out[out.length - 1];
    const [a, b, c] = [points[i], points[i + 1], points[i + 2]];
    for (let k = 1; k <= 10; k += 1) {
      const t = k / 10;
      const u = 1 - t;
      out.push([
        u * u * u * s[0] + 3 * t * u * u * a[0] + 3 * t * t * u * b[0] + t * t * t * c[0],
        u * u * u * s[1] + 3 * t * u * u * a[1] + 3 * t * t * u * b[1] + t * t * t * c[1],
      ]);
    }
  }
  return out;
}

const HALF_BODY = outline([
  [0.4, 0], [0.378, 0.017], [0.368, 0.014], [0.352, 0.02], [0.33, 0.091], [0.26, 0.061],
  [0.19, 0.095], [0.08, 0.134], [-0.08, 0.087], [-0.23, 0.052], [-0.36, 0.063], [-0.421, 0.114],
  [-0.52, 0.133], [-0.48, 0.093], [-0.44, 0.038], [-0.395, 0],
]);
const BODY = [...HALF_BODY, ...HALF_BODY.slice(1, -1).reverse().map(([x, y]) => [x, -y])];
const WING = outline([
  [0.21, 0.04], [0.24, 0.25], [0.17, 0.57], [-0.44, 1.14], [-0.386, 1.01], [-0.304, 0.88],
  [-0.28, 0.815], [-0.27, 0.813], [-0.271, 0.81], [-0.26, 0.809], [-0.23, 0.755], [-0.19, 0.67],
  [-0.174, 0.61], [-0.059, 0.405], [-0.06, 0.185], [-0.12, 0.04],
]);

function shapes(phase, bank, power) {
  const wings = [-1, 1].map((side) => {
    const a = 0.15 + 0.96 * Math.sin(phase) * power + side * bank;
    const b = 0.1 + 1.17 * Math.sin(phase - 0.73) * power + side * bank;
    const recovery = Math.max(0, Math.cos(phase)) * power;
    return WING.map(([u, v]) => {
      const arm = Math.min(v, 0.34);
      const hand = v - arm;
      const span = arm * Math.cos(a) + hand * Math.cos(b);
      return [u - hand * 0.42 * recovery + 0.065 * power * Math.sin(phase), side * span];
    });
  });
  return [...wings, BODY];
}

function drawSwift(ctx, { x, y, size, angle, phase, bank, power, alpha, color }) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const shape of shapes(phase, bank, power)) {
    shape.forEach(([u, v], i) => {
      const px = (u * c - v * s) * size + x;
      const py = (u * s + v * c) * size + y;
      if (i) ctx.lineTo(px, py);
      else ctx.moveTo(px, py);
    });
    ctx.closePath();
  }
  ctx.fill('nonzero');
  ctx.restore();
}

const bezier = (p, t) => {
  const u = 1 - t;
  return [
    u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
    u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1],
  ];
};
const tangent = (p, t) => {
  const u = 1 - t;
  return [
    3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]),
    3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]),
  ];
};

const DURATION = 3600;

export function initSeglare(hero) {
  const canvas = hero?.querySelector('.hero__swifts');
  const drawing = hero?.querySelector('.facade__drawing');
  if (!canvas || !drawing) return;

  const ctx = canvas.getContext('2d');
  const paper = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() || '#f4f1e7';
  let exposures = [];
  let finished = false;
  let width = 0;
  let height = 0;

  function measure() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const box = hero.getBoundingClientRect();
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const art = drawing.getBoundingClientRect();
    const wide = art.width > art.height;
    const panel = hero.querySelector('.svaren');
    const besideLede = panel && getComputedStyle(panel).position === 'absolute';
    const left = art.left - box.left;
    const top = art.top - box.top;
    // The right-hand opening of the nest, as drawn by tools/facade.py.
    const nest = [left + art.width * (wide ? 617 / 2400 : 297 / 1000), top + art.height * (454 / 1300)];
    const roofTop = top + art.height * 0.13;
    const base = Math.max(26, Math.min(56, width * 0.034));

    const path = besideLede
      ? [
          nest,
          [nest[0] + width * 0.24, nest[1] - art.height * 0.12],
          [width * 0.56, roofTop * 0.36],
          [width - base * 1.6, roofTop * 0.2],
        ]
      : [
          nest,
          [nest[0] + width * 0.3, nest[1] - art.height * 0.04],
          [width * 0.72, roofTop - base * 0.5],
          [width - base * 0.9, roofTop - base * 2.2],
        ];

    // Sample the curve by arc length, then expose at a steady beat. A bird
    // further away moves less on the picture between two exposures, so the
    // step follows its size.
    const samples = [];
    let length = 0;
    let previous = bezier(path, 0);
    for (let k = 0; k <= 600; k += 1) {
      const t = k / 600;
      const point = bezier(path, t);
      length += Math.hypot(point[0] - previous[0], point[1] - previous[1]);
      samples.push({ t, length, point });
      previous = point;
    }
    const sizeAt = (u) => base * (u < 0.22 ? 0.42 + 0.58 * Math.sin((u / 0.22) * (Math.PI / 2)) : 1 - 0.7 * Math.pow((u - 0.22) / 0.78, 0.8));
    exposures = [];
    let distance = 0;
    let k = 0;
    while (distance <= length) {
      const u = distance / length;
      const sample = samples.find((item) => item.length >= distance) ?? samples[samples.length - 1];
      const size = sizeAt(u);
      const [dx, dy] = tangent(path, sample.t);
      exposures.push({
        x: sample.point[0],
        y: sample.point[1],
        size,
        angle: Math.atan2(dy, dx),
        phase: 0.9 + k * 1.83,
        bank: 0.35 * Math.sin(u * 7 + 0.4),
        power: u < 0.12 ? 0.45 + 4 * u : 0.85,
      });
      distance += size * 1.32;
      k += 1;
    }
  }

  function frame(progress) {
    ctx.clearRect(0, 0, width, height);
    const shown = Math.min(exposures.length, Math.floor(progress * exposures.length) + 1);
    for (let i = 0; i < shown; i += 1) {
      drawSwift(ctx, { ...exposures[i], alpha: 0.82, color: paper });
    }
  }

  function settle() {
    finished = true;
    frame(1);
  }

  measure();
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    settle();
  } else {
    let start = null;
    const step = (now) => {
      start ??= now;
      const progress = (now - start) / DURATION;
      if (progress >= 1) return settle();
      frame(progress);
      requestAnimationFrame(step);
    };
    // Begin when the drawing and the type are in place, so the bird leaves
    // from the nest where the drawing has it.
    Promise.all([
      document.fonts?.ready,
      drawing.complete ? null : new Promise((resolve) => drawing.addEventListener('load', resolve, { once: true })),
    ]).then(() => {
      measure();
      requestAnimationFrame(step);
    });
  }

  new ResizeObserver(() => {
    measure();
    if (finished) frame(1);
  }).observe(hero);
}
