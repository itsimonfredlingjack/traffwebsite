// Every yellow quote on the site claims to stand word for word in a document
// of the fictional archive. This checks the claim: each element with the
// class "hl" in the site's HTML must name its document with data-doc, and its
// text must occur verbatim, starting and ending on whole words, in that
// document's text in site/js/arkiv.js. Where the site also shows the document
// as a page (an <article data-doc-id>), the quote must stand on that page too,
// since that is the original the visitor can compare it with.

import { readFileSync, readdirSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARKIV } from '../site/js/arkiv.js';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', shy: '' };

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (whole, name) => ENTITIES[name.toLowerCase()] ?? whole);
}

const squeeze = (text) => decode(text).normalize('NFC').replace(/[\s  ]+/g, ' ').trim();

// A quote's own text: tags inside it carry no words of their own.
const quoteText = (html) => squeeze(html.replace(/<[^>]*>/g, ''));

// A page's text as it reads: hidden parts (signature drawings, the citation
// numbers set beside a quote) are left out, and block boundaries are spaces.
const BLOCK = /<\/?(?:article|header|footer|section|div|p|h[1-6]|dl|dt|dd|ol|ul|li|table|tr|td|th|blockquote|figcaption|br)\b[^>]*>/gi;
const pageText = (html) =>
  squeeze(
    html
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<([a-z][a-z0-9-]*)\b[^>]*\baria-hidden\s*=\s*["']?true["']?[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
      .replace(BLOCK, ' ')
      .replace(/<[^>]*>/g, ''),
  );

const OPEN_TAG = /<([a-z][a-z0-9-]*)((?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*\/?>/gi;
const ATTRIBUTE = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
// Deliberately looser than OPEN_TAG: any class attribute, in any case or
// quoting, wherever it stands. Every one that holds "hl" must have been read.
const ANY_CLASS = /(?<![\w-])class\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;

function attributes(source) {
  const out = new Map();
  for (const [, name, double, single, bare] of source.matchAll(ATTRIBUTE)) {
    out.set(name.toLowerCase(), double ?? single ?? bare ?? '');
  }
  return out;
}

const hasHl = (classes) => classes.split(/\s+/).includes('hl');

// The elements opened by a tag with the given test, with their inner HTML.
function* elements(html, test) {
  for (const open of html.matchAll(OPEN_TAG)) {
    const attrs = attributes(open[2]);
    if (!test(attrs)) continue;
    const tag = open[1].toLowerCase();
    const start = open.index + open[0].length;
    const close = new RegExp(`</${tag}\\s*>`, 'i').exec(html.slice(start));
    const inner = close ? html.slice(start, start + close.index) : null;
    yield { tag, attrs, inner, nested: inner !== null && new RegExp(`<${tag}\\b`, 'i').test(inner) };
  }
}

const isWord = (char) => /[\p{L}\p{N}]/u.test(char ?? '');

// True when the quote occurs in the text and does not begin or end inside a
// word there: "tillåtet att" may not be cut from "otillåtet att".
function standsIn(text, quote) {
  for (let at = text.indexOf(quote); at !== -1; at = text.indexOf(quote, at + 1)) {
    const cutStart = isWord(quote[0]) && isWord(text[at - 1]);
    const cutEnd = isWord(quote.at(-1)) && isWord(text[at + quote.length]);
    if (!cutStart && !cutEnd) return true;
  }
  return false;
}

export function verifyQuotes(siteDir) {
  const root = siteDir instanceof URL ? fileURLToPath(siteDir) : siteDir;
  const files = readdirSync(root, { recursive: true })
    .map(String)
    .filter((name) => name.endsWith('.html'))
    .sort()
    .map((name) => ({ name, html: readFileSync(join(root, name), 'utf8') }));

  const texts = new Map(ARKIV.map((doc) => [doc.id, squeeze(doc.text.join(' '))]));
  const pages = new Map();
  for (const { html } of files) {
    for (const { attrs, inner } of elements(html, (a) => a.has('data-doc-id'))) {
      if (inner === null) continue;
      const id = attrs.get('data-doc-id');
      pages.set(id, [...(pages.get(id) ?? []), pageText(inner)]);
    }
  }

  const problems = [];
  let checked = 0;
  let total = 0;

  for (const { name, html } of files) {
    let found = 0;
    for (const { tag, attrs, inner, nested } of elements(html, (a) => hasHl(a.get('class') ?? ''))) {
      found += 1;
      if (inner === null) {
        problems.push(`${name}: a highlighted <${tag}> is never closed.`);
        continue;
      }
      const quote = quoteText(inner);
      const id = attrs.get('data-doc');
      if (nested) {
        problems.push(`${name}: ”${quote}” holds another <${tag}> inside it, so its text cannot be checked.`);
      } else if (!quote) {
        problems.push(`${name}: a highlighted <${tag}> is empty.`);
      } else if (!id) {
        problems.push(`${name}: <${tag}> ”${quote}” names no document (data-doc).`);
      } else if (!texts.has(id)) {
        problems.push(`${name}: ”${quote}” names ${id}, which is not in the archive.`);
      } else if (!standsIn(texts.get(id), quote)) {
        problems.push(`${name}: ”${quote}” does not occur word for word in ${id}.`);
      } else if (pages.has(id) && !pages.get(id).some((page) => standsIn(page, quote))) {
        problems.push(`${name}: ”${quote}” is not word for word on the page of ${id} that the site shows.`);
      } else {
        checked += 1;
      }
    }
    total += found;
    const opened = [...html.matchAll(ANY_CLASS)].filter((m) => hasHl(m[1] ?? m[2] ?? m[3])).length;
    if (opened !== found) problems.push(`${name}: ${opened - found} highlighted element(s) could not be read.`);
  }

  if (total === 0) problems.push('No highlighted quotes were found, so nothing was checked.');
  return { checked, problems };
}

const invoked = process.argv[1] && realpathSync(resolve(process.argv[1]));
if (invoked === realpathSync(fileURLToPath(import.meta.url))) {
  const { checked, problems } = verifyQuotes(new URL('../site/', import.meta.url));
  for (const problem of problems) console.error(problem);
  console.log(`${checked} quotes checked, ${problems.length} problem(s).`);
  process.exit(problems.length ? 1 : 0);
}
