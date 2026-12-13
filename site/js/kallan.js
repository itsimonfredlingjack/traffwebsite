// "Från fråga till källa": the answer about the roofers, followed into the
// archive as you scroll. All 214 documents of the association lie on one
// table; Träff searches them, reads six, and the camera goes down to the two
// sentences the answer stands on. The pen marks each sentence, and only when
// the whole sentence is marked does its number appear.
//
// The scene is scroll-driven and only runs when motion is welcome. Otherwise
// the section shows the two pages, the steps and the answer as they are.

const PAGE_W = 680;
const PAGE_H = 962;
const GAP = 150;
const CELL_W = PAGE_W + GAP;
const CELL_H = PAGE_H + GAP;
const TOTAL = 214;

// Where each part of the story sits on the scroll, from 0 to 1.
const T = {
  sweep: [0.03, 0.14],
  read: [0.14, 0.21],
  dive1: [0.21, 0.37],
  pen1: [0.39, 0.46],
  dive2: [0.5, 0.61],
  pen2: [0.63, 0.71],
  out: [0.75, 0.86],
  answer: 0.87,
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (p, [a, b]) => clamp((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);

function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// van Wijk and Nuij, "Smooth and efficient zooming and panning" (2003): the
// camera pulls back just enough on a long move to keep its bearings.
function zoomPath(a, b, rho = 1.3) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d2 = dx * dx + dy * dy;
  const rho2 = rho * rho;
  if (d2 < 1e-6) {
    const S = Math.log(b.w / a.w) / rho;
    return (t) => ({ x: a.x + t * dx, y: a.y + t * dy, w: a.w * Math.exp(rho * t * S) });
  }
  const d1 = Math.sqrt(d2);
  const b0 = (b.w * b.w - a.w * a.w + rho2 * rho2 * d2) / (2 * a.w * rho2 * d1);
  const b1 = (b.w * b.w - a.w * a.w - rho2 * rho2 * d2) / (2 * b.w * rho2 * d1);
  const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
  const r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
  const S = (r1 - r0) / rho;
  return (t) => {
    const s = t * S;
    const u = (a.w / (rho2 * d1)) * (Math.cosh(r0) * Math.tanh(rho * s + r0) - Math.sinh(r0));
    return { x: a.x + u * dx, y: a.y + u * dy, w: (a.w * Math.cosh(r0)) / Math.cosh(rho * s + r0) };
  };
}

// A page of the archive seen from afar: lines of text drawn as bars.
function makeThumb(i) {
  const r = seeded(i * 7919 + 101);
  const roll = r();
  const kind = roll < 0.4 ? 'protokoll' : roll < 0.58 ? 'avtal' : roll < 0.7 ? 'tabell' : roll < 0.86 ? 'scan' : roll < 0.93 ? 'ritning' : 'brev';
  const lines = [];
  const blocks = [];
  const strokes = [];
  const L = 78;
  const W = 524;
  let y = 76;

  const paragraph = (n, x = L, w = W) => {
    const top = y;
    for (let k = 0; k < n; k += 1) {
      const last = k === n - 1;
      lines.push([x, y, last ? w * (0.25 + r() * 0.65) : w * (0.94 + r() * 0.06), 6, 0.5]);
      y += 22;
    }
    blocks.push([x, top, w, y - top - 16]);
    y += 10;
  };
  const heading = (w) => {
    lines.push([L, y, w, 8, 0.8]);
    y += 26;
  };

  if (kind === 'tabell') {
    heading(220 + r() * 160);
    y += 12;
    const rows = 22 + Math.floor(r() * 8);
    const top = y;
    for (let k = 0; k < rows && y < 880; k += 1) {
      const bold = k === 0 || r() < 0.1;
      lines.push([L, y, 120 + r() * 110, 6, bold ? 0.75 : 0.45]);
      for (const right of [400, 492, 602]) lines.push([right - (34 + r() * 30), y, 34 + r() * 30, 6, bold ? 0.75 : 0.45]);
      y += k === 0 ? 30 : 22;
    }
    blocks.push([L, top, W, y - top]);
  } else if (kind === 'ritning') {
    strokes.push([40, 40, 600, 882]);
    const base = 650;
    strokes.push([110, 330, 460, base - 330]);
    strokes.push([90, 250, 500, 80]);
    for (let col = 0; col < 5; col += 1) for (let row = 0; row < 3; row += 1) strokes.push([140 + col * 86, 380 + row * 86, 34, 52]);
    strokes.push([400, 730, 240, 192]);
    lines.push([416, 752, 160, 7, 0.7], [416, 776, 120, 5, 0.45], [416, 796, 180, 5, 0.45]);
    blocks.push([110, 250, 500, 400]);
  } else if (kind === 'brev') {
    paragraph(4, L, 200);
    y += 30;
    paragraph(3, 340, 220);
    y += 30;
    heading(260 + r() * 120);
    while (y < 760) paragraph(2 + Math.floor(r() * 4));
  } else {
    lines.push([L, y - 34, 150 + r() * 160, 5, 0.4]);
    heading(180 + r() * 220);
    y += 8;
    if (kind !== 'avtal') paragraph(2 + Math.floor(r() * 2), L, 300);
    while (y < 820) {
      if (r() < 0.5) heading(80 + r() * 200);
      paragraph(1 + Math.floor(r() * 4), kind === 'avtal' ? L + 26 : L, kind === 'avtal' ? W - 26 : W);
    }
    if (kind !== 'avtal' && r() < 0.6) {
      for (const x of [L, L + 180, L + 360]) lines.push([x, 878, 140, 1.5, 0.6]);
    }
  }

  const scan = kind === 'scan' || (kind === 'protokoll' && r() < 0.3);
  const shade = r();
  return {
    lines,
    blocks,
    strokes,
    fill: scan ? `rgb(${222 + shade * 8} ${218 + shade * 8} ${206 + shade * 8})` : `rgb(${240 + shade * 4} ${237 + shade * 4} ${227 + shade * 4})`,
    tilt: scan ? (r() - 0.5) * 0.035 : 0,
  };
}

export function initKallan(dive) {
  if (!dive) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let scene = null;
  const update = () => {
    if (motion.matches && !scene) scene = createScene(dive);
    else if (!motion.matches && scene) {
      scene.destroy();
      scene = null;
    }
  };
  motion.addEventListener('change', update);
  update();
}

function createScene(dive) {
  const stage = dive.querySelector('.dive__stage');
  const canvas = dive.querySelector('.dive__wall');
  const world = dive.querySelector('.dive__world');
  const contract = world.querySelector('[data-doc-id="kontrakt-tak"]');
  const minutes = world.querySelector('[data-doc-id="protokoll-2019-05-14"]');
  const steps = [...dive.querySelectorAll('[data-step]')];
  const stepBox = dive.querySelector('[data-steg]');
  const rule = dive.querySelector('[data-regel]');
  const answer = dive.querySelector('[data-svar]');
  const hud = dive.querySelector('.dive__hud');
  const ref = dive.querySelector('[data-ref]');
  const pins = [...dive.querySelectorAll('[data-pin]')];
  const ctx = canvas.getContext('2d');
  const thumbs = new Map();
  const thumb = (i) => {
    if (!thumbs.has(i)) thumbs.set(i, makeThumb(i));
    return thumbs.get(i);
  };
  const stepText = steps.map((li) => li.textContent);

  dive.classList.add('is-live');

  let W = 0;
  let H = 0;
  let cols = 18;
  let rows = 12;
  let slots = {};
  let views = {};
  let paths = {};
  let pens = { 1: [], 2: [] };
  let frameRequested = false;
  let visible = true;

  const slotRect = (c, r) => ({ x: c * CELL_W, y: r * CELL_H, w: PAGE_W, h: PAGE_H });

  function layout() {
    const box = stage.getBoundingClientRect();
    W = box.width;
    H = box.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const portrait = W / H < 1;
    cols = portrait ? 10 : 18;
    rows = Math.ceil(TOTAL / cols);
    const mid = portrait ? [4, 9] : [8, 5];
    slots = {
      contract: mid,
      minutes: [mid[0] + 1, mid[1]],
      read: portrait
        ? [[mid[0] + 1, mid[1]], mid, [2, 4], [7, 14], [1, 17], [8, 3]]
        : [[mid[0] + 1, mid[1]], mid, [3, 2], [14, 8], [6, 9], [16, 3]],
    };
    for (const [el, [c, r]] of [[contract, slots.contract], [minutes, slots.minutes]]) {
      el.style.left = `${c * CELL_W}px`;
      el.style.top = `${r * CELL_H}px`;
    }

    const wall = { x: 0, y: 0, w: cols * CELL_W - GAP, h: rows * CELL_H - GAP };
    const page = (key) => slotRect(...slots[key]);
    measurePens();

    // The part of the stage the log leaves free: beside the column on wide
    // screens, above the steps (and at the end above the answer) on phones.
    const stageBox = stage.getBoundingClientRect();
    const side = matchMedia('(min-width: 64rem)').matches;
    let scene;
    let end;
    if (side) {
      const right = hud.getBoundingClientRect().right - stageBox.left + 40;
      scene = { x: right, y: 24, w: W - right - 24, h: H - 48 };
      end = scene;
    } else {
      const top = 44;
      scene = { x: 8, y: top, w: W - 16, h: H - top - stepBox.getBoundingClientRect().height - 24 };
      end = { x: 8, y: top, w: W - 16, h: H - top - answer.getBoundingClientRect().height - 24 };
    }
    const into = (rect, area, pad) => {
      const s = Math.min((area.w * (1 - pad)) / rect.w, (area.h * (1 - pad)) / rect.h);
      return {
        x: rect.x + rect.w / 2 - (area.x + area.w / 2 - W / 2) / s,
        y: rect.y + rect.h / 2 - (area.y + area.h / 2 - H / 2) / s,
        w: W / s,
      };
    };
    const close = (key, markY) => {
      const p = page(key);
      const s = side ? Math.min((scene.h * 1.1) / PAGE_H, (scene.w * 0.9) / PAGE_W) : (scene.w * 0.98) / (PAGE_W - 140);
      const cx = scene.x + scene.w / 2;
      const cy = scene.y + scene.h * 0.45;
      return { x: p.x + PAGE_W / 2 - (cx - W / 2) / s, y: p.y + markY - (cy - H / 2) / s, w: W / s };
    };
    const both = { x: page('contract').x, y: page('contract').y, w: CELL_W + PAGE_W, h: PAGE_H };

    views = {
      wall: into(wall, scene, 0.04),
      contract: close('contract', pens.centre[1]),
      minutes: close('minutes', pens.centre[2]),
      both: into(both, end, 0.06),
    };
    paths = {
      dive1: zoomPath(views.wall, views.contract, 1.4),
      dive2: zoomPath(views.contract, views.minutes, 1.2),
      out: zoomPath(views.minutes, views.both, 1.2),
    };
  }

  // The pen strokes follow the lines the marked sentence actually falls on.
  function measurePens() {
    for (const pen of world.querySelectorAll('.pen')) pen.remove();
    world.style.transform = 'none';
    pens = { 1: [], 2: [], centre: {} };
    for (const n of [1, 2]) {
      const mark = world.querySelector(`[data-pen="${n}"]`);
      const page = mark.closest('.dok');
      const origin = page.getBoundingClientRect();
      const rects = [...mark.getClientRects()].filter((r) => r.width > 2);
      let top = Infinity;
      let bottom = -Infinity;
      for (const r of rects) {
        const pen = document.createElement('span');
        pen.className = 'pen';
        const pad = 4;
        const x = r.left - origin.left - pad;
        const y = r.top - origin.top + 1;
        const w = r.width + pad * 2;
        const h = r.height - 1;
        pen.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;--cap:${Math.round(h * 0.28)}px`;
        page.prepend(pen);
        pens[n].push({ el: pen, w });
        top = Math.min(top, y);
        bottom = Math.max(bottom, y + h);
      }
      pens.centre[n] = (top + bottom) / 2;
    }
  }

  function camera(p) {
    if (p < T.dive1[0]) return views.wall;
    if (p < T.dive1[1]) return paths.dive1(smooth(span(p, T.dive1)));
    if (p < T.dive2[0]) return views.contract;
    if (p < T.dive2[1]) return paths.dive2(smooth(span(p, T.dive2)));
    if (p < T.out[0]) return views.minutes;
    if (p < T.out[1]) return paths.out(smooth(span(p, T.out)));
    return views.both;
  }

  function drawWall(view, p) {
    const s = W / view.w;
    const ox = W / 2 - view.x * s;
    const oy = H / 2 - view.y * s;
    ctx.clearRect(0, 0, W, H);

    const pw = PAGE_W * s;
    const sweep = p >= T.sweep[0] && p <= T.sweep[1] ? span(p, T.sweep) : -1;
    const read = span(p, T.read);
    const dim = 1 - 0.6 * smooth(read) - 0.25 * smooth(span(p, T.out));
    const domAlpha = clamp((s - 0.1) / 0.04);
    // Close to a page, and once the second quote is marked, the rest of the
    // wall gives way: only the two documents the answer rests on stay.
    const wall = 1 - Math.max(smooth(clamp((s - 0.28) / 0.25)), smooth(span(p, [T.pen2[1], T.out[0] + 0.02])));
    const readSet = slots.read.map(([c, r]) => r * cols + c);
    const special = new Set([slots.contract[1] * cols + slots.contract[0], slots.minutes[1] * cols + slots.minutes[0]]);

    const c0 = Math.max(0, Math.floor(-ox / s / CELL_W));
    const c1 = Math.min(cols - 1, Math.ceil((W - ox) / s / CELL_W));
    const r0 = Math.max(0, Math.floor(-oy / s / CELL_H));
    const r1 = Math.min(rows - 1, Math.ceil((H - oy) / s / CELL_H));

    for (let r = r0; r <= r1; r += 1) {
      for (let c = c0; c <= c1; c += 1) {
        const i = r * cols + c;
        if (i >= TOTAL) continue;
        const x = ox + c * CELL_W * s;
        const y = oy + r * CELL_H * s;
        const isRead = readSet.indexOf(i);
        const lit = isRead >= 0 && read * readSet.length > isRead + 0.15;
        const own = special.has(i);
        const alpha = own ? 1 - domAlpha : (isRead >= 0 ? 1 : dim) * wall;

        if (alpha > 0.01) drawThumb(thumb(i), x, y, s, alpha);

        if (sweep >= 0) {
          const d = (c / cols + r / rows) / 2;
          const glow = clamp(1 - Math.abs(d * 1.1 - sweep * 1.2 + 0.05) * 6);
          if (glow > 0) outlinePage(x, y, s, glow, 1.5);
        }
        if (lit && p < T.out[1]) outlinePage(x, y, s, (1 - span(p, [T.dive1[0], T.dive1[0] + 0.06]) * 0.4) * (own ? 1 : wall), 2);
      }
    }
  }

  function outlinePage(x, y, s, alpha, width) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#f4f1e7';
    ctx.lineWidth = width;
    const g = Math.max(3, 10 * s);
    ctx.strokeRect(x - g, y - g, PAGE_W * s + g * 2, PAGE_H * s + g * 2);
    ctx.restore();
  }

  function drawThumb(t, x, y, s, alpha) {
    const pw = PAGE_W * s;
    const ph = PAGE_H * s;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (t.tilt && pw > 30) {
      ctx.translate(x + pw / 2, y + ph / 2);
      ctx.rotate(t.tilt);
      ctx.translate(-x - pw / 2, -y - ph / 2);
    }
    ctx.fillStyle = t.fill;
    ctx.fillRect(x, y, pw, ph);
    if (pw >= 9) {
      ctx.fillStyle = '#1d1d1a';
      if (pw < 90) {
        ctx.globalAlpha = alpha * 0.2;
        for (const [bx, by, bw, bh] of t.blocks) ctx.fillRect(x + bx * s, y + by * s, bw * s, bh * s);
      } else {
        for (const [lx, ly, lw, lh, tone] of t.lines) {
          ctx.globalAlpha = alpha * tone;
          ctx.fillRect(x + lx * s, y + ly * s, lw * s, Math.max(1, lh * s));
        }
      }
      if (t.strokes.length) {
        ctx.globalAlpha = alpha * 0.6;
        ctx.strokeStyle = '#1d1d1a';
        ctx.lineWidth = Math.max(0.5, 1.5 * s);
        for (const [sx, sy, sw, sh] of t.strokes) ctx.strokeRect(x + sx * s, y + sy * s, sw * s, sh * s);
      }
    }
    ctx.restore();
  }

  function setPen(n, q) {
    const list = pens[n];
    const total = list.reduce((sum, item) => sum + item.w, 0);
    let before = 0;
    for (const item of list) {
      const local = clamp((q * total - before) / item.w);
      item.el.style.transform = `scaleX(${local})`;
      before += item.w;
    }
  }

  function render() {
    frameRequested = false;
    const box = dive.getBoundingClientRect();
    const stuck = parseFloat(getComputedStyle(stage).top) || 0;
    const p = clamp((stuck - box.top) / (box.height - H));

    const view = camera(p);
    drawWall(view, p);
    const s = W / view.w;
    world.style.transform = `translate(${W / 2 - view.x * s}px, ${H / 2 - view.y * s}px) scale(${s})`;
    world.style.opacity = String(clamp((s - 0.1) / 0.04));

    const q1 = span(p, T.pen1);
    const q2 = span(p, T.pen2);
    setPen(1, q1);
    setPen(2, q2);
    for (const pin of pins) {
      const n = pin.dataset.pin;
      pin.classList.toggle('is-synlig', (n === '1' ? q1 : q2) >= 1);
    }

    const states = [
      p < T.sweep[1] ? (p >= T.sweep[0] ? 'pagar' : '') : 'klar',
      p < T.read[0] ? '' : p < T.read[1] ? 'pagar' : 'klar',
      p < T.dive1[1] ? '' : q2 < 1 ? 'pagar' : 'klar',
    ];
    steps.forEach((li, i) => {
      li.classList.toggle('is-pagar', states[i] === 'pagar');
      li.classList.toggle('is-klar', states[i] === 'klar');
      const text = states[i] !== 'klar' && li.dataset.pagar ? li.dataset.pagar : stepText[i];
      if (li.textContent !== text) li.textContent = text;
    });

    const done = p >= T.answer;
    stepBox.classList.toggle('is-borta', done);
    answer.classList.toggle('is-synlig', done);
    rule.classList.toggle('is-synlig', p >= T.pen1[0] && !done);

    const label =
      p >= T.out[0] ? '' :
      p >= T.dive2[0] + 0.06 ? 'Styrelseprotokoll 2019-05-14, s. 1' :
      p >= T.dive1[0] + 0.1 ? 'Entreprenadkontrakt yttertak, s. 2' :
      'Brf Lindgårdens arkiv, 214 handlingar';
    if (ref.textContent !== label) ref.textContent = label;
    ref.classList.toggle('is-borta', !label);
  }

  const request = () => {
    if (!frameRequested && visible) {
      frameRequested = true;
      requestAnimationFrame(render);
    }
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) request();
  }, { rootMargin: '200px 0px' });
  io.observe(dive);

  const ro = new ResizeObserver(() => {
    layout();
    request();
  });
  ro.observe(stage);

  addEventListener('scroll', request, { passive: true });
  // On paper the log reads as finished, whatever the scroll position.
  const finishLog = () => steps.forEach((li, i) => {
    li.textContent = stepText[i];
  });
  addEventListener('beforeprint', finishLog);
  addEventListener('afterprint', request);
  document.fonts?.ready.then(() => {
    layout();
    request();
  });
  layout();
  render();

  return {
    destroy() {
      removeEventListener('scroll', request);
      removeEventListener('beforeprint', finishLog);
      removeEventListener('afterprint', request);
      io.disconnect();
      ro.disconnect();
      for (const pen of world.querySelectorAll('.pen')) pen.remove();
      world.removeAttribute('style');
      for (const el of [contract, minutes]) el.removeAttribute('style');
      for (const pin of pins) pin.classList.remove('is-synlig');
      steps.forEach((li, i) => {
        li.classList.remove('is-pagar', 'is-klar');
        li.textContent = stepText[i];
      });
      for (const el of [stepBox, answer, rule, ref]) el.classList.remove('is-borta', 'is-synlig');
      dive.classList.remove('is-live');
    },
  };
}
