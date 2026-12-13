// The four questions pinned to the facade form a tab list; their answers are
// the tab panels.

export function initFragor(hero) {
  const root = hero?.querySelector('[data-facade]');
  if (!root) return;
  const list = root.querySelector('[data-fragor]');
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  const marks = new Map([...root.querySelectorAll('.fmark')].map((mark) => [mark.dataset.for, mark]));

  const current = () => tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ?? tabs[0];

  function select(tab, { focus = false } = {}) {
    if (tab === current() && !focus) return;
    tabs.forEach((other, i) => {
      const on = other === tab;
      other.setAttribute('aria-selected', String(on));
      other.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
      marks.get(other.dataset.key)?.classList.toggle('is-valt', on);
    });
    if (focus) tab.focus();
  }

  list.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) select(tab);
  });

  list.addEventListener('keydown', (event) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = {
      ArrowRight: tabs[(i + 1) % tabs.length],
      ArrowDown: tabs[(i + 1) % tabs.length],
      ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length],
      ArrowUp: tabs[(i - 1 + tabs.length) % tabs.length],
      Home: tabs[0],
      End: tabs[tabs.length - 1],
    }[event.key];
    if (!next) return;
    event.preventDefault();
    select(next, { focus: true });
  });

  for (const wrap of hero.querySelectorAll('[data-enklare]')) {
    const button = wrap.querySelector('button');
    const text = wrap.querySelector('.enklare__text');
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Dölj förklaringen' : 'Förklara enklare';
      text.hidden = !open;
    });
  }

  marks.get(current().dataset.key)?.classList.add('is-valt');
}
