// Every yellow quote on the site claims to stand word for word in a document
// of the fictional archive. This checks the claim: each element with the
// class "hl" in the site's HTML must name its document with data-doc, and
// its text must occur verbatim in that document's text in site/js/arkiv.js.

import { readFileSync, readdirSync } from 'node:fs';
import { ARKIV } from '../site/js/arkiv.js';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', shy: '' };

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (whole, name) => ENTITIES[name.toLowerCase()] ?? whole);
}

const normalize = (text) => decode(text.replace(/<[^>]*>/g, '')).replace(/[\s  ]+/g, ' ').trim();

export function verifyQuotes(siteDir) {
  const texts = new Map(ARKIV.map((doc) => [doc.id, normalize(doc.text.join(' '))]));
  const problems = [];
  let checked = 0;

  for (const file of readdirSync(siteDir).filter((name) => name.endsWith('.html'))) {
    const html = readFileSync(new URL(file, siteDir), 'utf8');
    const element = /<([a-z][a-z0-9]*)\b([^>]*\bclass="[^"]*\bhl\b[^"]*"[^>]*)>([\s\S]*?)<\/\1>/g;
    let found = 0;
    for (const [, tag, attrs, inner] of html.matchAll(element)) {
      found += 1;
      const id = /\bdata-doc="([^"]+)"/.exec(attrs)?.[1];
      const quote = normalize(inner);
      if (!id) {
        problems.push(`${file}: <${tag}> ”${quote}” names no document (data-doc).`);
        continue;
      }
      if (!texts.has(id)) {
        problems.push(`${file}: ”${quote}” names ${id}, which is not in the archive.`);
        continue;
      }
      if (!texts.get(id).includes(quote)) {
        problems.push(`${file}: ”${quote}” does not occur word for word in ${id}.`);
        continue;
      }
      checked += 1;
    }
    const opened = (html.match(/\bclass="[^"]*\bhl\b[^"]*"/g) ?? []).length;
    if (opened !== found) problems.push(`${file}: ${opened - found} highlighted element(s) could not be read.`);
  }
  return { checked, problems };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { checked, problems } = verifyQuotes(new URL('../site/', import.meta.url));
  for (const problem of problems) console.error(problem);
  console.log(`${checked} quotes checked, ${problems.length} problem(s).`);
  process.exit(problems.length ? 1 : 0);
}
