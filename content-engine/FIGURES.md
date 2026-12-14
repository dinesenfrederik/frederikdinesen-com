# How articles get their figures

Every new article gets interactive, code-drawn figures designed for **its own topic**, in the same style as the hand-built ones (dark screens, amber accent, toggles). No photos, no illustrations, **never AI-generated images**.

## Where it happens in the pipeline

```
WRITE (Claude, DA)  →  FACT-CHECK (Gemini)  →  FIGURES (Claude)  →  ENGLISH (Claude)  →  PR  →  review hub
                                               ▲ this step
```

The figure designer runs **after** the Danish article is fact-checked, so it only uses verified numbers, and **before** the English version, so English gets exactly the same figures.

| Piece | File |
|---|---|
| Designer prompt | `prompts/figures.md` |
| Prompt filling, plan splicing, backlog | `src/figures.mjs` |
| The model call (with repair loop) | `designFigures()` in `src/claude.mjs` |
| Pipeline step + PR section | `draftArticle()` in `src/run.mjs` |
| Figure types, limits, templates, DA/EN check | `components/blog/figures/spec.mjs` |
| Drawing the data-driven figures | `components/blog/figures/SpecFigure.tsx` |
| Hand-built figures (catalog) | `components/blog/figures/catalog.json` + `*Figure.tsx` |

## The procedure

1. **Find the moments.** The designer reads each `##` section and asks: would a reader understand this faster by seeing it? (Frequency conflicts, settings compared, ≥3 numbers, something over time, stereo placement, signal order, a choice between options.) 1–3 figures per article, at most one per section.
2. **Pick the figure.**
   - A **hand-built catalog figure** if the section's core mechanism is exactly what it shows (`[[figur:<id>]]`).
   - Otherwise a **data-driven figure** (a ` ```figur ` block with JSON), choosing the type that matches the *shape* of the idea:

     | Type | Use it for |
     |---|---|
     | `eq` | EQ moves and filters, before/after |
     | `bands` | where instruments/problems sit in the spectrum |
     | `levels` | comparing a few numbers with one unit |
     | `dynamics` | compressor/limiter settings as a transfer curve |
     | `chain` | order of plugins or gear |
     | `curve` | anything over time: envelope, gate, release, decay, fades |
     | `pan` | stereo placement, with a mono-check toggle |
     | `matrix` | options compared on several criteria |
     | `timeline` | phases along a time axis (release plan, studio day, ms timing) |
3. **Get the numbers right.** Every number a reader sees must come from the article. Illustrative values (curve points, pan positions) are labelled `"source": "Eksempel-indstilling"`.
4. **Place it.** The designer returns a *plan* (`afterQuote` = an exact sentence), never a rewritten article. `applyFigurePlan()` inserts each figure after that paragraph, so the text itself can't drift.
5. **Check and repair.** The plan is checked for: valid figure data, anchors that match exactly once, one figure per section, max 3, and caption numbers that actually appear in the article. Problems go back to the model (up to 2 repair turns); figures that still fail are dropped, so one bad figure never stops the weekly run.
6. **English.** The English writer keeps every figure in place and translates only its text. `validateArticle(…, { figuresFrom })` compares the DA and EN figures (same order, ids, types and every number) and makes the writer fix any difference.
7. **Review.** The PR and the review hub show which figures were made, where, and why. Frederik can change or add figures in the hub (**Ret teksten → Indsæt figur**), with templates for every type.

## The figure wish list (how the library grows)

When a topic deserves a figure none of the types can draw well (say a microphone polar pattern in a room), the designer still uses the best available type, and also writes **one wish** to `data/figure-backlog.json` (concept, why, interaction idea, `new-spec-type` or `hand-built`). Repeated wishes are counted. When a wish keeps coming back, build it:

- **New data-driven type:** add it to `SPEC_TYPES` (with `use` and `schema`), `validateSpec()` and `SPEC_TEMPLATES` in `spec.mjs`, and a view in `SpecFigure.tsx`. The designer prompt, the hub's figure picker and the checks pick it up automatically.
- **New hand-built figure:** add a `*Figure.tsx`, register it in `ArticleBody.tsx`, and add an entry to `catalog.json` (`id`, `da`, `en`, `use`, `keywords`). The designer will start using it in future articles.

Then set the wish's `status` to `"built"`.

## Running it on an existing article

The same step can add figures to an older article through the hub's **Justér** flow, or locally:

```bash
cd content-engine
node -e "import('./src/figures.mjs').then(m => console.log(m.buildFigurePrompt(require('fs').readFileSync('../content/blog/da/<slug>.md','utf8'))))" > /tmp/prompt.md
```

`npm test` covers the splicing, the checks and the DA/EN comparison (`test/figures.test.mjs`).
