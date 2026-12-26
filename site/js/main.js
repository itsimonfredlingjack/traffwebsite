import { datum, hitta } from './arkiv.js';
import { initSok, marked } from './sok.js';

const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

function initMenu() {
  const menu = one('.menu');
  menu.hidden = false;
  const bar = one('.bar');
  const close = () => menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) close();
  });
  bar.addEventListener('focusout', (event) => {
    if (!bar.contains(event.relatedTarget)) close();
  });
  bar.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      close();
      menu.focus();
    }
  });
}

function initQuestions() {
  const list = one('.questions');
  const tabs = all('a', list);
  const panels = tabs.map((tab) => one(tab.hash));
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-orientation', 'vertical');

  function select(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.tabIndex = 0;
    tab.addEventListener('click', (event) => {
      event.preventDefault();
      select(index);
    });
    tab.addEventListener('keydown', (event) => {
      const next = {
        ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: tabs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const i = (next + tabs.length) % tabs.length;
      select(i);
      tabs[i].focus();
    });

    const citations = all('.cite', panel);
    all('.excerpt', panel).forEach((excerpt, i) => {
      const quote = one('mark', excerpt);
      const open = () => openDocument(hitta(quote.dataset.doc), { quote: quote.textContent });
      citations[i].addEventListener('click', open);
      one('.source', excerpt).addEventListener('click', open);
    });
  });
  select(Math.max(0, tabs.findIndex((tab) => tab.hash === location.hash)));
  one('.cat').addEventListener('click', () => select(0));
}

function initComparison() {
  const figure = one('.compare');
  const slider = one('input', figure);
  function reveal() {
    const old = Number(slider.value);
    figure.style.setProperty('--position', old + '%');
    slider.setAttribute('aria-valuetext', old + ' % tidigare stadgar, ' + (100 - old) + ' % gällande stadgar');
  }
  slider.addEventListener('input', reveal);
  for (const button of all('button', figure)) {
    button.addEventListener('click', () => {
      slider.value = button.dataset.position;
      reveal();
    });
  }
  reveal();
  figure.classList.add('ready');
  one('#drag').hidden = false;
}

function openDocument(doc, { quote, words }) {
  const reader = one('#reader');
  const page = one('article', reader);
  one('h2', reader).textContent = doc.titel;
  page.replaceChildren();
  const header = document.createElement('header');
  header.textContent = 'Brf Lindgården · ' + datum(doc.datum);
  page.append(header);
  if (doc.slutade) {
    const notice = document.createElement('strong');
    notice.textContent = 'Ersatt av ' + hitta(doc.ersattAv).titel + ' från ' + datum(doc.slutade) + '.';
    page.append(notice);
  }
  for (const text of doc.text) {
    const p = document.createElement('p');
    if (words) {
      p.append(marked(text, words));
    } else if (text.includes(quote)) {
      const mark = document.createElement('mark');
      mark.textContent = quote;
      const [before, after] = text.split(quote);
      p.append(before, mark, after);
    } else {
      p.textContent = text;
    }
    page.append(p);
  }
  reader.showModal();
  reader.scrollTop = 0;
  one('mark', page)?.scrollIntoView({ block: 'center', behavior: 'instant' });
}

function initDialogs() {
  for (const dialog of all('dialog')) {
    one('.close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
  }
  const video = one('#film video');
  one('#film').addEventListener('close', () => {
    video.pause();
    video.currentTime = 0;
  });
  for (const button of all('[data-open]')) {
    button.addEventListener('click', (event) => {
      if (button.matches('a') && (event.metaKey || event.ctrlKey || event.shiftKey)) return;
      event.preventDefault();
      const dialog = document.getElementById(button.dataset.open);
      dialog.showModal();
      if (dialog.id === 'film') {
        // Native playback controls remain available if playback is blocked.
        video.play().catch(() => {});
      }
    });
  }
}

initMenu();
initQuestions();
initComparison();
initDialogs();
initSok(one('[data-sok]'), openDocument);
one('.archive button').hidden = false;
