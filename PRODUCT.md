# Product

<!-- impeccable:product-schema 1 -->

Recorded 2026-12-13 from Simon's brief for the public website, the product definition in Linear (project "Träff AI") and the app source (traffai, commit 5415d5a). No interview round was held: the brief delegates creative and technical decisions. Lines marked *(inferred)* are conclusions from that material, not answers Simon gave.

## Platform

web

## Stack

Delegated in the brief ("make the creative and technical decisions yourself"). The publishing pipeline in `.github/workflows/deploy.yml` is fixed: it publishes `site/` as is, or `dist/` when a `package.json` build produces it, to GitHub Pages at träff.app.

## Users

- Visitors to träff.app: people in companies and organizations that handle large amounts of documentation, deciding whether Träff is worth trying.
- The first audience is board members of Swedish housing cooperatives (bostadsrättsföreningar): volunteers who inherit an archive of statutes, minutes, contracts, annual reports and maintenance plans from earlier boards.
- Existing users, who come to the site to reach the app. A visible "Logga in" must lead to https://app.träff.app/.

## Product Purpose

Träff makes an organization's documentation easy to add, organize, find and understand, with AI conversation and direct access to verifiable original sources. Access to information is not the same as understanding it.

## Positioning

Every document-based sentence in an answer is tied to the exact passage in the original, and a citation number appears only when the quote has been found word for word in the document. Träff keeps the document's words apart from its own explanations, and says so when a sentence lacks support, when two documents disagree (it does not pick one) and when a document no longer applies.

## Operating Context

- Documents arrive as they are: PDF, Word (.docx) and zip packages of them, including scanned paper (read with OCR). No sorting beforehand.
- The archive recognizes each document's type and date and can be searched by name and content. The archive and the reader work without the AI conversation.
- Questions can be asked of all documents, one kind of document, or a single document. Follow-up questions keep the context, and the app shows how a follow-up was understood.
- "Förklara enklare" explains each quote in plain words; an explanation that says more than its quote is not shown.
- The product is a web app for desktop browsers. Its milestone is a web pilot, "Webbpilot – användbar och tillförlitlig"; it is not presented as commercially ready.

## Capabilities and Constraints

- Present tense only for what the app does today (above). Goals still in progress, such as telling copies from versions automatically, are not described as features.
- Mail, invoicing, calendars and other administrative workflows are outside the scope.
- The language model and its provider are not a locked part of the product (Linear XS-107), so the site names neither.
- No pricing, plans, customers, testimonials, benchmarks or availability dates exist. None may be invented.
- Contact for prospective organizations: traff.application@gmail.com, taken from the previous site *(inferred still valid; confirm before publishing)*.

## Brand Commitments

- Name: Träff. Wordmark: `Traff.svg`, `Traff-Reverse.svg`, `Traff-Mono.svg` from The Last Swift. Its two yellow strokes over the ä are pen marks; their 1:4 slant recurs in the T and the crossbar of the ff.
- Colours from the identity: ink #191916, yellow #FFCF16, paper #F4F1E7.
- Yellow is reserved for the exact words that matter; the surrounding sentence stays readable.
- The common swift (tornseglare) appears in the film and in the app.
- All public text is in natural Swedish.
- The film and the app are references, not templates.

## Evidence on Hand

- Product definition and the agent workspace document in Linear; app source snapshot in `/home/aidev/Projects/traff-reference/app/`.
- Film: `/home/aidev/Projects/traffai/marketing-movies/last-swift/` (plates `assets/court.png`, `nest.png`, `roof.png`; procedural elevation `drawing.py`; swift geometry `flight.py`; wordmarks).
- App illustrations: `tornseglare.webp` (engraved swift), `takritning.webp` (roof elevation).
- No customer evidence, quotes or usage data. Demonstrations on the site must be labelled as examples built on a fictional organization.

## Product Principles

1. Help people understand information, not only repeat it.
2. Every document-based claim can be checked against the original; Träff's own explanations, reasoning and uncertainty stay distinguishable from what the original says.
3. A document in the archive is not automatically relevant, current or applicable; Träff points out the difference when it has grounds to.
4. Information can be added as it is; the product removes manual organizing work.

## Accessibility & Inclusion

*(inferred)* WCAG 2.2 AA as the floor: the audience includes volunteer board members of all ages. Every demonstration needs a reduced-motion version and a text equivalent for anything drawn on canvas.
