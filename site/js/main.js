import { initFragor } from './fragor.js';
import { initSeglare } from './seglare.js';
import { initKallan } from './kallan.js';
import { initSortering } from './sortering.js';
import { initSok } from './sok.js';

const run = (name, fn) => {
  try {
    fn();
  } catch (error) {
    // One broken part must not take the rest of the page with it.
    console.error(`[träff] ${name}`, error);
  }
};

run('frågor', () => initFragor(document.querySelector('.hero')));
run('tornseglare', () => initSeglare(document.querySelector('.hero')));
run('källan', () => initKallan(document.querySelector('[data-dive]')));
run('sortering', () => initSortering(document.querySelector('[data-sortering]')));
run('sök', () => initSok(document.querySelector('[data-sok]')));
