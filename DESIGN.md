---
name: Träff
description: The public website for Träff at träff.app, an index to one house's paper memory.
colors:
  ink: "#191916"
  paper: "#f4f1e7"
  yellow: "#ffcf16"
  paper-2: "rgb(244 241 231 / 0.8)"
  paper-3: "rgb(244 241 231 / 0.62)"
  rule: "rgb(244 241 231 / 0.16)"
  rule-strong: "rgb(244 241 231 / 0.42)"
  scan: "#e8e4d8"
  doc-ink: "#1d1d1a"
  doc-header: "#55534c"
  doc-rule: "#c9c5b8"
  doc-line: "#77746b"
  signature-ink: "#24314f"
  toner: "rgb(60 56 44 / 0.12)"
  page-edge: "rgb(0 0 0 / 0.12)"
  print-ink: "#111"
  print-paper: "#fff"
typography:
  display:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.875rem, 0.85rem + 6.2vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.024em"
  headline-close:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.2rem + 3.8vw, 5rem)"
    fontWeight: 700
  search-label:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 1vw, 2rem)"
    fontWeight: 650
  search-input:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.05rem + 0.8vw, 1.75rem)"
    fontWeight: 400
  title:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 0.98rem + 0.5vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.42
  item:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
  body-large:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.2
  reference:
    fontFamily: "Arkivmono, Liberation Mono, Courier New, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.45
  file:
    fontFamily: "Arkivmono, Liberation Mono, Courier New, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
  level:
    fontFamily: "Arkivmono, Liberation Mono, Courier New, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
  mark-cite:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
  mark-status:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 700
  doc-protocol:
    fontFamily: "Arkivserif, Liberation Serif, Times New Roman, serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.48
  doc-contract:
    fontFamily: "Arkivsans, Carlito, Calibri, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.5
  doc-statutes:
    fontFamily: "EB Garamond, Garamond, Times New Roman, serif"
    fontSize: "1.06em"
    fontWeight: 400
  doc-title:
    fontFamily: "Arkivserif, Liberation Serif, Times New Roman, serif"
    fontSize: "21px"
    fontWeight: 700
  doc-small:
    fontFamily: "Arkivserif, Liberation Serif, Times New Roman, serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  none: "0px"
spacing:
  margin: "clamp(1.25rem, 4.2vw, 3.5rem)"
  section: "clamp(5rem, 11vw, 10rem)"
  bar: "3.75rem"
  card: "1.25rem 1.375rem 1.375rem"
components:
  button-login:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.5rem 1.125rem"
    height: "2.5rem"
  button-login-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-close:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.6rem"
    height: "3rem"
  button-close-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  question-tab:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.6rem 0.35rem"
  question-tab-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  answer-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "{spacing.card}"
  cite-mark:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  highlight:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.doc-ink}"
    padding: "0.06em 0.34em"
  document-page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.doc-ink}"
    padding: "70px 78px 84px"
    width: "680px"
  document-page-scan:
    backgroundColor: "{colors.scan}"
    textColor: "{colors.doc-ink}"
---

# Design System: Träff

## Overview

**Creative North Star: "The House's Paper Memory"**

The site is an index to one fictional housing cooperative's archive (Brf Lindgården). It is drawn, not decorated: an architectural elevation in paper hairlines on an ink ground, documents set in their own office faces, and a yellow pen that touches only words that stand verbatim in an original. Träff's own voice is one grotesque; everything Träff quotes keeps the look of the paper it came from. The page reads like a drawing sheet with a title block, level marks and dimension lines, and every mark on it means something.

Density is low and the rhythm is long: sections are separated by large vertical gaps, text columns are narrow (34–54ch), and hairline rules do the work that cards and fills do elsewhere. Depth is rare and soft; nothing is rounded. Motion is a demonstration, never ambience: the swift flies once, the scroll scene shows the app's rule happen, the archive lines draw once. Each has a still version that says the same thing.

The site refuses the SaaS hero (headline over a screenshot, logo row, feature cards), section kickers and numbered eyebrows, icon glyphs, and invented proof.

**Key Characteristics:**
- Ink ground everywhere except the closing courtyard plate.
- Yellow means "these exact words are in the original", and nothing else.
- One shape carries state: the 14° parallelogram from the ä strokes of the wordmark.
- Documents keep their own faces; Träff speaks in Familjen Grotesk; references are monospaced.
- Square corners, hairline rules, soft shadows only under paper and floating answers.
- Every drawn or animated scene has a static, reduced-motion, no-script and print equivalent.

## Colors

Three colours from the identity, ink, paper and yellow, plus paper at fixed opacities for hierarchy and two document tones.

### Primary
- **Verbatim Yellow** (`yellow`): the pen. Highlights behind quoted words, citation numbers, the paired "Handlingarna säger olika" mark, and the two ä strokes of the wordmark. Text on it is always ink.

### Neutral
- **House Ink** (`ink`): the ground of the whole site, the fill behind floating labels and answer cards, and the text colour on paper and yellow.
- **Drawing Paper** (`paper`): primary text on ink, drawn line (facade, swifts, dimension line), document pages, focus outlines, and the fill of selected or primary controls ("Logga in", the selected question, a filled pin).
- **Paper 80** (`paper-2`): secondary text: ledes, answer notes, list text.
- **Paper 62** (`paper-3`): tertiary text: references, level marks, metadata, footer, placeholders.
- **Hairline** (`rule`): row dividers and section rules.
- **Strong Hairline** (`rule-strong`): card borders, the bar's dimension line, link underlines at rest, input-adjacent borders.
- **Scanned Paper** (`scan`): the greyer page of a scanned document, with toner noise and punched holes.
- **Document Ink** (`doc-ink`): text inside documents and on highlights.

Document internals use their own quiet greys inside the page only (`doc-header` #55534c, `doc-rule` #c9c5b8, `doc-line` #77746b for signature lines, `signature-ink` #24314f), plus the scan's `toner` vignette and the `page-edge` hairline. They never appear on the ink ground. Print uses `print-ink` on `print-paper`.

### Named Rules
**The Verbatim Rule.** Yellow appears only where the words stand verbatim in an original document, or on the wordmark's ä strokes. Never for emphasis, buttons, links, hover, focus, headings, or status that is not about a quote. If a sentence is Träff's own, it is not yellow.

**The Checked Quote Rule.** Every element with the class `hl` in the site's HTML must carry `data-doc="<id>"`, and its text must occur word for word in that document's text in `site/js/arkiv.js`, beginning and ending on whole words. Where the site also shows the document as a page (`<article data-doc-id="<id>">`), the quote must stand word for word on that page too. `tools/verify-quotes.mjs` checks this (`npm run check`), and `tools/build.mjs` stops the build on any mismatch, on a highlight it cannot read, or when it finds no highlights at all. To add a quote, write it into the document in `arkiv.js` (and on its page, if shown) first, then quote it. A quote cut so that it changes the meaning, such as one that drops a "not", still needs a human eye.

**The Paper Is Material Rule.** Paper is a material (documents, drawn line, the courtyard plate) or the fill of the one control that matters in a region. It is never a decorative band or a card background on ink.

## Typography

**Display Font:** Familjen Grotesk (with Helvetica Neue, Arial)
**Document Faces:** Arkivserif (Liberation Serif subset), Arkivsans (Carlito subset), EB Garamond
**Reference Font:** Arkivmono (Liberation Mono subset)

**Character:** A tight, warm grotesque speaks for Träff; the documents speak in the plain office faces they were typed in. The contrast between the two is the point: you can see whose words you are reading.

All fonts are self-hosted WOFF2 subsets for Swedish text, produced by `tools/fonts.py`; Liberation and Carlito are renamed (Arkiv*) as their licence requires. Only Familjen Grotesk is preloaded.

### Hierarchy
- **Display** (700, `clamp(2.875rem, 0.85rem + 6.2vw, 6rem)`, 0.94, −0.03em): the hero headline in two lines, and the 404 headline. Never above 6rem.
- **Headline** (700, `clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem)`, 0.98, −0.024em, balanced): one per section, a plain sentence ending in a full stop ("Lägg in allt som det är."). The closing heading grows to 5rem.
- **Title** (650, 1.375rem, 1.15): the question at the top of an answer card; the search label (up to 2rem).
- **Lede** (400, fluid 1.125–1.375rem, 1.42, paper-2): one paragraph under a headline, 34–46ch; the same step for every section lede and the 404 text.
- **Item** (650, 1.25rem): the names in the legend.
- **Body large** (400, fluid 1.0625–1.1875rem, 1.5): the archive section's two-paragraph introduction.
- **Body** (400, 1.0625rem, 1.5): answers and running text, 44–62ch.
- **Small** (400, 0.875rem, 1.45): notes under answers, captions, archive metadata, the scene's log and rule, the footer.
- **Label** (550–650, 0.9375–1rem): question tabs, status lines, buttons, column heads.
- **Reference** (Arkivmono 400, 0.75rem, 1.45, paper-3): document references under quotes ("Stadgar 2021, § 32"), the title block, level marks (0.6875rem), file names (0.8125rem), the process log.

### Document faces
Each fictional document has one face, and a quote keeps the face of its document wherever it is shown:
- **Board minutes** (styrelseprotokoll, including the 2019 scan): Arkivserif, 15.5px / 1.48, class `dokfont--serif`.
- **Contracts and general-meeting minutes** (entreprenadkontrakt, stämmoprotokoll 2026): Arkivsans, 15.5px / 1.5, class `dokfont--sans`.
- **Statutes** (stadgar, both 2012 and 2021): EB Garamond at 1.06em, class `dokfont--garamond`.

### Named Rules
**The Whose Words Rule.** Familjen Grotesk for anything Träff says; a document face for anything a document says. Never set a quote in the grotesque, never set Träff's explanation in a document face.

**The No Kicker Rule.** Sections carry no kickers, eyebrows or numbers above their headlines. Annotation belongs to the drawing (level marks, title block), in Arkivmono.

## Layout

A single long column with full-bleed moments. The horizontal margin is one fluid token (`spacing.margin`, 1.25–3.5rem) used by every section, the bar and the level marks; sections are separated by `spacing.section` (5–10rem) of top padding. The sticky bar is 3.75rem high and sits on a drawn dimension line (a hairline with 45° ticks every 168px); scroll padding accounts for it.

Breakpoints (mobile first, written as `max-width: 47.99rem` / `63.99rem` or `min-width`):
- **48rem:** below it, phones get the narrow facade (`fasad-smal.svg`, 1000×1300), the first level mark is hidden, the legend and archive collapse to one column, the archive's connecting lines disappear, and the footer stacks. At and above it, archive rows put name and date on one line.
- **64rem:** below it, the facade questions become a full-width list under the drawing with their hollow pins left on the drawing, and the answer follows the list; the house section stacks. At and above it, the questions sit on the drawing as labelled pins and the scroll scene's log becomes its own column (up to 25rem, 30vw) left of the scene.
- **80rem:** at and above it, the open answer floats at the right beside the lede (26.5rem wide), positioned from the headline size; below it, the answer sits under the drawing (max 44rem).
- **40rem** (local): the static document pages tighten their padding and type (14.5px).

Text measures are capped in ch, not by containers. Hit targets are at least 2.5rem (2.75rem for questions and search suggestions).

## Elevation & Depth

Flat by default: hierarchy comes from paper opacity and hairlines. Shadows appear only where something lies over the drawing or the table: a paper page, or an answer floating over the scene. They are soft, dark and offset downward; never hard, never coloured.

### Shadow Vocabulary
- **Paper on the table** (`box-shadow: 0 2px 0 rgb(0 0 0 / 0.25), 0 28px 60px -24px rgb(0 0 0 / 0.75)`): every document page.
- **Floating answer** (`box-shadow: 0 24px 48px -20px rgb(0 0 0 / 0.7)`): the hero answer when it floats beside the lede (80rem and up).
- **Answer over the scene** (`box-shadow: 0 28px 60px -20px rgb(0 0 0 / 0.8)`): the scroll scene's final answer on phones; removed in the wide log column.

### Named Rules
**The Lies On Something Rule.** A shadow means the element physically lies on top of the drawing or the archive table. Inline cards in the flow get a hairline border instead.

## Shapes

Square corners everywhere (`rounded.none`); the only curves are the punched holes of a scanned page and the drawn lines themselves.

The signature form is the **ä-stroke parallelogram**: a box skewed by `--slant` (14°, the wordmark's 1:4 stroke slant), drawn with `transform: skewX(-14deg)` on a pseudo-element so the content stays upright. It is the only shape that carries state:
- **Solid yellow:** a verified quote (the citation number).
- **Two solid yellow side by side:** the documents disagree ("Handlingarna säger olika").
- **Dashed paper outline:** nothing in the documents supports an answer ("Uppgift saknas"); also the 404 mark.
- **Hollow paper outline / filled paper:** an unchosen / chosen question pin, a pending / finished step in the process log.

Dashing belongs to "Uppgift saknas" alone: Träff's own words ("Med enklare ord") sit under a plain hairline. The parallelogram is never a bullet or an ornament.

**Struck** ("Gäller inte längre") is carried by the text, not the shape: the reference or document name of a replaced document is struck through with a 1–1.5px line, and the quote above it drops to 75% opacity.

Highlights take the same slant at their ends: each wrapped line of a `.hl` gets slanted caps (0.3em) and `box-decoration-break: clone`.

## Components

### Buttons
Two only, both rectangular, inverting on hover with an inset hairline.
- **"Logga in" (bar):** paper fill, ink text, 650 weight, 2.5rem min height, padding 0.5rem 1.125rem. Hover: ink fill, paper text, inset 1px paper outline. Always present top right and links to https://app.träff.app/.
- **Primary (closing, 404):** ink on the paper courtyard (paper on ink on the 404), 1.125rem, 3rem min height, padding 0.7rem 1.6rem. Hover inverts with a 1.5px inset outline.
- **Quiet button ("Förklara enklare"):** transparent, strong hairline border, 0.9375rem 600; hover and expanded turn the border paper. Its label switches to "Dölj förklaringen".
- **Focus:** 2px solid paper outline, 3px offset, on everything (ink on the paper section).

### Question pins and tabs
The four example questions are a tab list. On the drawing (64rem and up), each is a hollow parallelogram pin plus a label in an ink box with a strong hairline; hover turns the border paper; selected fills both pin and label with paper and sets the text in ink. Below 64rem they are a hairline-divided list, the selected one underlined, while matching pins stay on the drawing. Arrow keys, Home and End move between tabs.

### Answer card
Ink fill, strong hairline border, square, padded 1.25rem 1.375rem 1.375rem. Order: the question (Title), the status line with its mark, the answer text with citation numbers, a numbered source list (hairline rows: number, quote in its document face, Arkivmono reference), then a note in paper-2 and an optional "Följ svaret till källan" link with a drawn chevron. The card ends with a mono title block ("Brf Lindgården, gatufasad" / "Föreningen är påhittad").

### Citation number
A yellow parallelogram with the number in ink, 700, tabular, 0.74em, raised 0.32em. In running text it links to its source row; hover and focus draw a paper outline around the shape. It appears only beside a quote that stands verbatim in its document.

### Highlight
The yellow pen behind the exact words, ink text, slanted caps on every line. In the scroll scene the pen is drawn by a separate `.pen` element that scales in from the left; the number appears only after the pen has finished.

### Document page
680×962px paper page, 70/78/84px padding, header and footer in 11.5px grey with a header rule, set in its document's face. The scanned variant uses `scan` paper, a fractal-noise toner layer, a vignette, a faint text blur and two punched holes. Signatures are drawn SVG strokes in signature ink.

### Legend
A definition list of the marks, one hairline row each: a 6.5rem sample on the left (the real mark, at 2.6rem for status marks), the name in 650, the meaning in paper-2. It is the key to every mark the site uses; any new mark must be added here.

### Archive diagram and search
Uploaded file names (Arkivmono, hairline rows) on the left, the sorted archive (grouped shelves) on the right, joined by paper curves at 30% opacity; hovering a row isolates its line and dims the rest to 40%. The search field is a bare input over a 1.5px paper underline with a focus ring around the row; results mark matching words in a document's text with `.hl`, since they are the document's own words; a match in a document's name is underlined, never yellow. The search also reads the uploaded file names; when only that name matches, the result shows it, underlined. Without scripts both are hidden.

### Motion inventory
- **The last swift** (`seglare.js`, hero canvas): a chronophotographic sequence of paper silhouettes rising from the nest under the eave to the upper right, 3.6s once, starting after fonts and the drawing load; then nothing moves. Reduced motion: the finished sequence only. No script: no swifts. Print: hidden.
- **From question to source** (`kallan.js`): a sticky scroll scene 520vh tall; the 214-document wall (canvas), the camera dives to the contract and the minutes, the pen marks each quote, and each number scales in (280ms) only after its pen stroke ends; the answer arrives at the end (opacity 320ms, rise 420ms on `cubic-bezier(0.16, 1, 0.3, 1)`). Runs only with `prefers-reduced-motion: no-preference` and script, and tears down live if the preference changes. Otherwise, and in print, the section shows both pages side by side, the steps, the rule and the answer, static.
- **Archive lines** (`sortering.js`): the connecting curves draw once when 35% visible, 1100ms, staggered 90ms, `cubic-bezier(0.45, 0, 0.2, 1)`. Reduced motion: drawn at once.
- **State transitions:** 160ms ease for borders, fills and underlines; 200ms for pins; 240–320ms for log and answer opacity in the scene. Smooth scrolling only with no motion preference.
- **No script** (`html:not(.js)`): every answer is shown in turn under the drawing with its "Med enklare ord" text open; the question list, the archive diagram and the search are hidden.

### Images
- **Facade** (`img/fasad-bred.svg`, `fasad-smal.svg`): generated by `tools/facade.py`, paper non-scaling hairlines on ink, scale 50 units per metre; it prints the pin coordinates that `index.html` uses as percentages. Regenerate rather than edit by hand, and update the pin percentages with it.
- **Plates** (`img/bo-*`, `img/gard-*`, 800/1200/1672 in AVIF, WebP, JPEG): original ImageGen plates from the film The Last Swift (nest, courtyard), toned ink to paper by `tools/photos.py`. Each JPEG carries an embedded origin note; WebP and AVIF keep theirs in a file beside them (`*.webp.json`, `*.avif.json`), which the build leaves out of `dist/`. Regenerating the files drops the notes, so embed them again.
- **Share image** (`og.png`): rendered from `tools/og.html`. **Icons** (`favicon.svg`, PNG sizes): the ä and its strokes from the wordmark on ink. The PNGs carry embedded origin notes naming their source.

## Do's and Don'ts

### Do:
- **Do** use yellow only on words that stand verbatim in a document of `arkiv.js`, on the citation numbers beside them, and on the wordmark's ä strokes.
- **Do** give every `.hl` a `data-doc` and run `npm run check` before publishing; the build refuses a quote that is not word for word.
- **Do** carry state with the 14° parallelogram (`--slant`): solid, paired, dashed, hollow/filled; and mark replaced documents by striking their reference.
- **Do** set a quote in its document's face (protocol: Arkivserif; contract: Arkivsans; statutes: EB Garamond) and its reference in Arkivmono.
- **Do** keep square corners, hairline rules (`rule`, `rule-strong`) and the shared margin token.
- **Do** give every animated or drawn scene a reduced-motion, no-script, print and text equivalent before it ships.
- **Do** add any new mark to the legend.
- **Do** label demonstrations as built on the fictional Brf Lindgården.

### Don't:
- **Don't** use yellow for emphasis, buttons, links, hover, focus, headings or decoration.
- **Don't** set Träff's own words in a document face, or a quote in Familjen Grotesk.
- **Don't** add kickers, eyebrows or section numbers above headlines.
- **Don't** round corners, add gradients on ink, or use hard offset shadows; a shadow means something lies on the drawing.
- **Don't** use paper as a decorative band or card fill on ink.
- **Don't** add icon glyphs; marks are drawn shapes (pseudo-elements or SVG).
- **Don't** use the parallelogram as a bullet, or a dashed line for anything but "Uppgift saknas".
- **Don't** build the SaaS hero: headline over a screenshot, logo row, feature cards.
- **Don't** let a number appear before its quote has been marked, in any new demonstration.
