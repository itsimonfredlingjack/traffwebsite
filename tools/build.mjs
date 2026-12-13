// Builds dist/ from site/ for the publishing workflow
// (.github/workflows/deploy.yml): checks the quotes, copies the files and
// writes the Search Console tag when GOOGLE_SITE_VERIFICATION is set.

import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { verifyQuotes } from './verify-quotes.mjs';

const site = new URL('../site/', import.meta.url);
const dist = new URL('../dist/', import.meta.url);

const { checked, problems } = verifyQuotes(site);
if (problems.length) {
  for (const problem of problems) console.error(problem);
  console.error('The build stops: a quote on the site does not match its document.');
  process.exit(1);
}
console.log(`${checked} quotes stand word for word in their documents.`);

rmSync(dist, { recursive: true, force: true });
// Provenance notes stored beside the images (name.webp.json) stay in the
// repository; the public site does not need them.
cpSync(site, dist, { recursive: true, filter: (src) => !/\.(png|jpe?g|webp|avif)\.json$/.test(src) });

const token = (process.env.GOOGLE_SITE_VERIFICATION ?? '').trim();
if (token && !/^[\w-]+$/.test(token)) {
  console.error('GOOGLE_SITE_VERIFICATION contains characters a verification token never has.');
  process.exit(1);
}
const index = new URL('index.html', dist);
const marker = /<!-- google-site-verification -->\n?/;
const source = readFileSync(index, 'utf8');
if (token && !marker.test(source)) {
  console.error('GOOGLE_SITE_VERIFICATION is set, but index.html has no <!-- google-site-verification --> line to replace.');
  process.exit(1);
}
writeFileSync(index, source.replace(marker, token ? `<meta name="google-site-verification" content="${token}">\n` : ''));
console.log(`dist/ is ready${token ? ', with the Search Console tag' : ''}.`);
