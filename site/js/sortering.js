// "Uppladdat" and "Arkivet": the files as they were uploaded, in the order a
// file browser lists them, and the same files sorted into the archive's
// groups with the date and counterparty read from their content. Thin lines
// show where each file went.

import { ARKIV, GRUPPER, datum, visningsnamn, hitta } from './arkiv.js';

const SVG = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

export function initSortering(root) {
  if (!root) return;
  const files = root.querySelector('[data-filer]');
  const shelves = root.querySelector('[data-hyllor]');

  const byFile = [...ARKIV].sort((a, b) => a.fil.localeCompare(b.fil, 'sv'));
  for (const doc of byFile) {
    const li = el('li', null, doc.fil);
    li.dataset.id = doc.id;
    files.append(li);
  }

  for (const group of GRUPPER) {
    const docs = ARKIV.filter((doc) => doc.grupp === group)
      .sort((a, b) => visningsnamn(a.fil).localeCompare(visningsnamn(b.fil), 'sv'));
    if (!docs.length) continue;
    const shelf = el('section', 'hylla');
    shelf.append(el('h4', null, group));
    const list = el('ul');
    for (const doc of docs) {
      const li = el('li');
      li.dataset.id = doc.id;
      if (doc.slutade) li.classList.add('hylla__slut');
      li.append(el('span', 'hylla__namn', visningsnamn(doc.fil)));
      const meta = [datum(doc.datum), doc.part, doc.om === 'Inskannad' ? 'inskannad' : null].filter(Boolean).join(' · ');
      li.append(el('span', 'hylla__meta', meta));
      if (doc.slutade) {
        const ersatt = hitta(doc.ersattAv);
        li.append(el('span', 'hylla__status', `Gäller inte längre sedan ${datum(doc.slutade)}. Ersatt av ${visningsnamn(ersatt.fil)}.`));
      }
      list.append(li);
    }
    shelf.append(list);
    shelves.append(shelf);
  }

  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'sortering__linjer');
  svg.setAttribute('aria-hidden', 'true');
  root.prepend(svg);

  const lines = new Map();
  let drawn = false;
  const motionOk = () => matchMedia('(prefers-reduced-motion: no-preference)').matches;

  function draw() {
    if (getComputedStyle(svg).display === 'none') return;
    const frame = root.getBoundingClientRect();
    const left = files.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${frame.width} ${frame.height}`);
    svg.setAttribute('width', String(frame.width));
    svg.setAttribute('height', String(frame.height));
    for (const source of files.children) {
      const target = shelves.querySelector(`li[data-id="${source.dataset.id}"] .hylla__namn`);
      const a = source.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      const x1 = left.right - frame.left + 12;
      const y1 = a.top + a.height / 2 - frame.top;
      const x2 = b.left - frame.left - 12;
      const y2 = b.top + b.height / 2 - frame.top;
      const bend = (x2 - x1) * 0.5;
      let path = lines.get(source.dataset.id);
      if (!path) {
        path = document.createElementNS(SVG, 'path');
        path.dataset.id = source.dataset.id;
        svg.append(path);
        lines.set(source.dataset.id, path);
      }
      path.setAttribute('d', `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`);
    }
  }

  function reveal() {
    if (drawn) return;
    drawn = true;
    draw();
    if (!motionOk()) return;
    [...lines.values()].forEach((path, i) => {
      const length = path.getTotalLength();
      path.animate(
        [{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }],
        { duration: 1100, delay: 120 + i * 90, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'backwards' },
      );
    });
  }

  function focus(id) {
    root.classList.toggle('har-aktiv', Boolean(id));
    for (const node of root.querySelectorAll('[data-id]')) node.classList.toggle('is-aktiv', node.dataset.id === id);
  }

  root.addEventListener('pointerover', (event) => {
    const item = event.target.closest('li[data-id]');
    focus(item?.dataset.id ?? null);
  });
  root.addEventListener('pointerleave', () => focus(null));

  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    reveal();
    observer.disconnect();
  }, { threshold: 0.35 }).observe(root);

  new ResizeObserver(() => draw()).observe(root);
  document.fonts?.ready.then(() => draw());
}
