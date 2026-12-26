import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ARKIV, hitta } from '../site/js/arkiv.js';
import { search } from '../site/js/sok.js';

test('a guest can find the cleanup note by its contents or either filename', () => {
  for (const query of ['kaffe', 'IMG_4471.pdf', 'img 4471', 'kaffe 8 april 2024']) {
    assert.deepEqual(search(query).map(({ doc }) => doc.fil), ['IMG_4471.pdf']);
  }
});

test('the archive accepts decomposed Swedish characters and literal punctuation', () => {
  assert.deepEqual(search('TVÄTTSTUGAN'.normalize('NFD')), search('tvättstugan'));
  assert.equal(search('slutlig (2)').length, 1);
  assert.deepEqual(search('laddbox'), []);
  assert.equal(search('   '), null);
});

test('every superseded document links to its replacement in the example reader', () => {
  for (const doc of ARKIV.filter((entry) => entry.slutade)) {
    assert.equal(hitta(doc.ersattAv).datum, doc.slutade);
  }
});
