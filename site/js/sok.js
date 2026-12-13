// Search in Brf Lindgården's archive, in the file names, the dates and the
// text of the twelve documents written for this page. The words found are
// marked in yellow because they stand verbatim in the document.

import { ARKIV, datum, visningsnamn } from './arkiv.js';

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const lower = (text) => text.toLocaleLowerCase('sv');

function marked(text, words, className = 'hl') {
  const out = document.createDocumentFragment();
  // Mark the whole word a match sits in: ”tornseglaren”, not ”tornseglare|n”.
  const pattern = new RegExp(`([\\p{L}\\p{N}]*(?:${words.map(escape).join('|')})[\\p{L}\\p{N}]*)`, 'giu');
  text.split(pattern).forEach((part, i) => {
    if (!part) return;
    if (i % 2) {
      const mark = document.createElement('mark');
      mark.className = className;
      mark.textContent = part;
      out.append(mark);
    } else {
      out.append(part);
    }
  });
  return out;
}

export function search(query) {
  const words = lower(query).split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  return ARKIV.map((doc) => {
    const name = visningsnamn(doc.fil);
    const hay = lower([name, doc.datum, datum(doc.datum), ...doc.text].join('\n'));
    if (!words.every((word) => hay.includes(word))) return null;
    const passages = doc.text.filter((text) => words.some((word) => lower(text).includes(word)));
    return { doc, name, passages: passages.slice(0, 2) };
  }).filter(Boolean);
}

export function initSok(form) {
  if (!form) return;
  const input = form.querySelector('input');
  const count = form.querySelector('[data-antal]');
  const list = form.querySelector('[data-traffar]');
  const intro = count.textContent;

  function run() {
    const hits = search(input.value);
    list.replaceChildren();
    if (!hits) {
      count.textContent = intro;
      return;
    }
    count.textContent = hits.length === 0 ? 'Inga träffar. Pröva ett annat ord.' : hits.length === 1 ? '1 träff' : `${hits.length} träffar`;
    const words = lower(input.value).split(/\s+/).filter(Boolean);
    for (const { doc, name, passages } of hits) {
      const li = document.createElement('li');
      const head = document.createElement('p');
      head.className = 'traff__huvud';
      const title = document.createElement('span');
      title.className = 'traff__titel';
      // Yellow is for words in the document itself; a match in its name
      // is underlined instead.
      title.append(marked(name, words, 'traff__namnord'));
      const meta = document.createElement('span');
      meta.className = 'traff__meta';
      meta.textContent = `${doc.grupp} · ${datum(doc.datum)}`;
      head.append(title, meta);
      li.append(head);
      for (const text of passages) {
        const p = document.createElement('p');
        p.className = 'traff__rad';
        p.append(marked(text, words));
        li.append(p);
      }
      list.append(li);
    }
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  input.addEventListener('input', run);
  for (const button of form.querySelectorAll('[data-forslag]')) {
    button.addEventListener('click', () => {
      input.value = button.textContent;
      run();
      input.focus();
    });
  }

  // Start with a search already made, so the section shows what a hit looks
  // like. A value the browser restored is kept.
  if (!input.value) input.value = 'tornseglare';
  run();
}
