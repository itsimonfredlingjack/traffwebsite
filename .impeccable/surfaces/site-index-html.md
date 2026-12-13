---
version: 1
slug: "site-index-html"
primary_target: "site/index.html"
related_targets: ["site/404.html"]
---

## Scope

Public website for Träff at träff.app: `site/index.html` (one long page) and `site/404.html`. Visitor mode: Persuade.

## Brief

- Audience: people in organizations that live with large archives; first and most concretely board members of Swedish housing cooperatives who inherit earlier boards' papers. Existing users who come to reach the app.
- Job: understand what Träff is, why it matters and what makes it different, within seconds, in Swedish.
- Action: "Logga in" to https://app.träff.app/ (always visible); prospects write to the team.
- Proof: a working demonstration on a fictional, labelled cooperative (Brf Lindgården) whose documents are authored in full; every yellow mark on the page is a verbatim quote from them, checked by a script.
- Constraints: present tense only for shipped capabilities; no pricing, customers, testimonials or model/provider names; WCAG 2.2 AA; reduced-motion and text equivalents for every drawn scene; no tracking; self-hosted fonts.

## Direction contract

THESIS: The site is an index to one house's paper memory. The visitor picks a real question pinned to a drawn building and follows its answer down to the exact line in the original. It refuses the SaaS hero: headline over screenshot, logo row, feature cards.

OWN-WORLD: Ink #191916 ground throughout; paper #F4F1E7 appears only as documents and drawn line; yellow #FFCF16 appears only where words stand verbatim in an original (highlights, citation pins, the ä strokes). One shape carries state: the 14° ä-stroke parallelogram. Solid yellow = verified quote, paired = documents disagree, dashed outline = no support, struck = no longer valid. Träff speaks in Familjen Grotesk; documents keep their own office faces (Liberation Serif, EB Garamond, Carlito); references in Liberation Mono. Architectural level marks (+ 18.60 … − 2.80) replace section kickers.

STORY: Understand that Träff answers questions about an organization's documents and shows the line each answer rests on. Believe it, because it says so when nothing supports an answer, when documents disagree and when one has been replaced. Do: Logga in, or write to the team.

FIRST VIEWPORT: Full-bleed ink. Top bar: wordmark left, "Logga in" right, both sitting on a drawn dimension line. In the sky, the headline "Det står någonstans. / Träff visar var." at about 9vw, lede under it. The lower half is Brf Lindgården's facade in paper hairlines across the full width, cut by the fold, swifts crossing the grid sky. Five hollow pins sit on eave, window, door, balcony and courtyard with their questions; the eave question is open as a drawing annotation with its answer and two numbered yellow pins. Primary action: "Logga in", top right. The pins are the demonstration.

FORM: Index-led (search-first), #6 on my structure list and the dealt lead. Raised by The Building (#4): the page descends from roof to cellar archive, level marks counting down. Raised by The Dive (#1): a scroll-driven descent from 1 214 pages to one highlighted line, where the number appears only after the pen has marked the quote. seed:6f37f348e6e9c6a2

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment

The answer's numbers stay empty until the yellow pen has marked the quote in the original: the visitor watches the app's rule happen. The 404 page answers "Inga träffar".

## Unresolved

- Contact address traff.application@gmail.com is taken from the previous site; Simon confirms before merge.
- The decision page was skipped: the brief delegates creative decisions, so the dealt lead was built.
