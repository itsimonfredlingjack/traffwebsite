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

OWN-WORLD: Ink #191916 ground throughout; paper #F4F1E7 appears as documents, drawn line and the courtyard plate, and as the fill of the one control that matters in a region ("Logga in", the selected question); yellow #FFCF16 appears only where words stand verbatim in an original (highlights, citation pins, the ä strokes). One shape carries state: the 14° ä-stroke parallelogram. Solid yellow = verified quote, paired = documents disagree, dashed outline = no support; a struck reference = no longer valid. Nothing else is dashed, and the shape is never a bullet. Träff speaks in Familjen Grotesk; documents keep their own office faces (Arkivserif, EB Garamond, Arkivsans: subsets of Liberation Serif and Carlito, renamed); references in Arkivmono. Architectural level marks (+18,60 … −2,80) annotate the facade; sections carry no kickers or numbers. The Last Swift's plates (nest, courtyard) appear as ink-to-paper duotones.

STORY: Understand that Träff answers questions about an organization's documents and shows the line each answer rests on. Believe it, because it says so when nothing supports an answer, when documents disagree and when one has been replaced. Do: Logga in, or write to the team.

FIRST VIEWPORT: Full-bleed ink. Top bar: wordmark left, "Logga in" right, both sitting on a drawn dimension line. In the sky, the headline "Det står någonstans. / Träff visar var." (at most 6rem), lede under it. Below, Brf Lindgården's facade in paper hairlines across the full width, cut by the fold, level marks at its left edge. The last swift leaves the nest under the eave: a chronophotographic sequence of paper silhouettes, near and large to far and small, rising to the upper right (3.6 s, then still; reduced motion gets the final frame). Four hollow pins sit on eave, window, entrance and courtyard gate with their questions. The eave question is open: from 80rem its answer stands beside the lede with the status "Handlingarna säger olika" and two numbered yellow quotes; narrower screens list the questions under the drawing and the answer follows the list. Primary action: "Logga in", top right. The pins are the demonstration.

FORM: Index-led (search-first), #6 on my structure list and the dealt lead. Raised by The Building (#4): the house frames the page; the facade opens it, the archive sits in its middle, the nest and the courtyard close it. Raised by The Dive (#1): a sticky scroll scene from 214 handlingar on a wall to the two highlighted lines; the process log (search, read, write and compare) keeps a column of its own on wide screens, and each number appears only after the pen has marked its quote. seed:6f37f348e6e9c6a2

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment

The answer's numbers stay empty until the yellow pen has marked the quote in the original: the visitor watches the app's rule happen. The 404 page answers "Uppgift saknas." with the dashed mark from the legend.

## Unresolved

- Contact address traff.application@gmail.com is taken from the previous site; Simon confirms before merge.
- The decision page was skipped: the brief delegates creative decisions, so the dealt lead was built.
- Without scripts the archive sorting and the search are left out; every answer and both source pages remain.
