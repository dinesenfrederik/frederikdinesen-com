---
name: ugens-artikel
description: Write the weekly SEO/GEO blog article for frederikdinesen.com in this session (Gemini as research, sparring and fact-check partner via Antigravity), then open the draft PR so it appears in the review hub. Use for the Monday scheduled run, or when Frederik asks for "ugens artikel", a new blog draft, or an article on a given topic.
---

# Ugens artikel: the weekly blog draft, written in-session

This replaces the API calls of the GitHub content engine. The same prompts, rules and checks are used;
only the model calls move: **you (Claude) write**, **Gemini (Antigravity agent) scouts, researches,
spars and fact-checks**, and `content-engine/src/session.mjs` does everything deterministic.
The result is a normal `content-engine` PR, so the review hub (frederikdinesen.com/review) works as
before: Frederik publishes or rejects there. You never merge, publish or deploy.

## Ground rules
- Work only in the local clone **`~/fdsl-local`** (outside Google Drive; Drive makes node/git hang).
  All `session.mjs` commands run from `~/fdsl-local/content-engine`.
- The knowledge lives in files. Read them, don't paraphrase from memory:
  `content-engine/prompts/*.md` (scout, research, video, writer, tone-of-voice, figures, factcheck,
  sparring), `content-engine/config.json` (pillars, minimum length, backlinks), `content-engine/FIGURES.md`.
  The prompts the script writes to `.out/session/*-prompt.md` already contain them, filled in.
- **Never** AI-generated images, photos or illustrations. Figures are code-drawn only (catalog markers
  or ` ```figur ` spec blocks).
- Never change prompts, config or site code during a run. If something in them blocks the run, stop
  and report it.
- Don't skip a failing check: fix the article and run the check again.
- Write natural Danish as Frederik (first person, "du"-form), per `tone-of-voice.md`. Danish first; English is an adaptation.

## Talking to Gemini
A webhook run ("Skriv den nu" in the hub) gets no request data. Plain `prepare` finds the clicked idea itself: an idea with a recent `startedAt` goes before the oldest waiting one.

Every Gemini step is a `delegate_task` (load it with ToolSearch `select:mcp__t3-code__delegate_task`):
- `target`: `{ "providerInstanceId": "antigravity", "model": "gemini-4-neon", "options": { "thought_level": "high" } }`
  (if Neon is unavailable, use `gemini-4-hydrogen`; run `orchestrator_capabilities` with search "gemini" to see what exists).
- `role`: `research`. `mode`: `async`. Then end your turn and wait; the completion wakes you. Don't poll.
- `task` text, filled in:
  > Read the file `<absolute prompt path>` and do exactly what it asks. Use web search (Google Search) wherever it helps; accuracy matters more than speed. Write ONLY the requested output (no preamble) to `<absolute output path>`. Then reply with a three-line summary of what you found.
- Read the result with `task_status`. If the output file is missing, take the output from the summary and save it yourself.
- You may send two independent Gemini tasks at once (round-2 sparring + fact-check).
- Gemini is a second opinion. Weigh what it says. Facts come from sources; tone and structure follow Frederik's files.

Paths below are relative to `~/fdsl-local/content-engine/`. Gemini needs absolute paths (`/Users/frederikdinesen/fdsl-local/content-engine/...`).

## The run

### 0. Fresh start
```bash
cd ~/fdsl-local && git checkout -q main && git fetch -q origin && git reset -q --hard origin/main && git clean -fdq
cd content-engine && npm ci --silent && npm test
```
This clone is dedicated to this job, so the hard reset is safe. Never do it in the Google Drive repo.

### 1. Signals and scout (Gemini)
```bash
node src/session.mjs prepare            # Monday and "Skriv den nu": the clicked idea first, else the oldest unused one
node src/session.mjs prepare --idea <id>   # a specific idea (manual runs)
node src/session.mjs prepare --topic "…"   # Frederik named a topic in the chat
```
**Signals:** `prepare` collects Search Console (Frederik's OAuth login in `~/.config/fdsl/gsc-adc.json`) and Google Trends on every run. Without an idea or topic it also collects autocomplete, Reddit, YouTube and news. If Search Console warns about a missing or revoked login, carry on and mention it in the final report. The fix is to run `cd ~/.config/fdsl && ~/.local/bin/uv run --no-project --with google-auth-oauthlib python gsc-login.py ga4-client.json`. A Trends 429 is normal and harmless.
**Idea bank:** Frederik saves ideas in the hub. They are stored in `content-engine/data/ideas.json` on main, each with a `topic` and an optional `note` about the angle. `prepare` uses the oldest idea that no draft PR has used yet, and the topic and note go to Gemini as Frederik's own topic. `finalize` adds the marker `<!-- idea:<id> -->` to the PR body, which marks the idea as used. Never edit `ideas.json` yourself; the hub owns it.
If `prepare` stops because another run is busy, don't use `--force` unless that run's thread clearly died. Report it instead.
Gemini: prompt `.out/session/scout-prompt.md`, output `.out/session/candidates.json` (the JSON array).
```bash
node src/session.mjs pick .out/session/candidates.json
```
It ranks the candidates, skips duplicates of published, drafted or rejected topics, and fixes the slugs.
If you disagree strongly with the pick (thin topic, weak business fit), say so in your final report, but keep the pick. The scoring rules are Frederik's.

### 2. Videos and research (Gemini)
```bash
node src/session.mjs prompt video
```
Gemini, video task:
> Search YouTube for the 3 most useful recent tutorial videos for: `<youtubeQuery from pick>` (established engineers/producers). For each, use what you can actually access (the video itself, its transcript, or chapters/description) and apply the instructions in `<abs .out/session/video-prompt.md>`. Write a JSON array `[{"title","channel","url","notes"}]` to `<abs .out/session/videos.json>`. Use only real `https://www.youtube.com/watch?v=` URLs; skip a video rather than guess. Say in `notes` if you only had the description.

Then:
```bash
node src/session.mjs prompt research --videos .out/session/videos.json
```
Gemini, research task: prompt `.out/session/research-prompt.md`. Have it write the brief to `.out/session/brief-in.md`, and also a JSON array of the real source pages it used, `[{"title","url"}]`, to `.out/session/sources.json`.
```bash
node src/session.mjs research .out/session/brief-in.md --sources .out/session/sources.json --videos .out/session/videos.json
```

### 3. Angle and outline: sparring round 1 (Gemini)
Write `.out/session/outline.md` with your angle, the H2 outline (4–9 sections, 1–2 bullets each), the planned direct answer and the hook.
```bash
node src/session.mjs prompt sparring-1
```
Gemini: prompt `.out/session/sparring-1-prompt.md`, output `.out/session/sparring-1.md`. Decide what to take and note it in one line per point at the bottom of `outline.md`.

### 4. Write the Danish article (you)
```bash
node src/session.mjs prompt writer-da
```
Read `.out/session/writer-da-prompt.md` **in full**. It holds the writer rules, the tone of voice, a published reference article, the topic, the internal links and the brief. Follow it exactly as the API writer did: no figures yet, and the frontmatter must match exactly. Save the article to `.out/session/da.md`.
```bash
node src/session.mjs check da          # repeat until OK; read the warnings too
```

### 5. Fact-check and sparring round 2 (Gemini, in parallel)
```bash
node src/session.mjs prompt factcheck && node src/session.mjs prompt sparring-2
```
- Gemini A: `.out/session/factcheck-prompt.md`, output `.out/session/findings.json`.
- Gemini B: `.out/session/sparring-2-prompt.md`, output `.out/session/sparring-2.md`.
```bash
node src/session.mjs factcheck .out/session/findings.json
```
- **FIX** (high confidence): change each flagged sentence in `da.md`. Correct it, soften it to what the sources support, or remove it. Change nothing else. `node src/session.mjs prompt revise` writes the exact instructions. `finalize` refuses to run while a sure finding's original sentence is still there.
- **REVIEW** (medium confidence): leave the text alone. These go to Frederik in the hub.
- Sparring round 2: apply the style points you agree with (natural Danish and voice first). Don't touch fact-checked numbers. Then run `check da` again.

### 6. Figures (you)
```bash
node src/session.mjs prompt figures
```
Read `.out/session/figures-prompt.md` (catalog, spec types with limits and examples, and the rules in `FIGURES.md`). Use the moments Gemini named in round 1 as input. Save the plan JSON to `.out/session/figures.json`:
```bash
node src/session.mjs figures .out/session/figures.json   # fix the plan until it passes; --drop-invalid only as last resort
```
Aim for 1–3 figures. Every number a figure shows must appear in the article.

### 7. English version (you)
```bash
node src/session.mjs prompt writer-en
```
Adapt the Danish article (the prompt includes it, with its figures): use the English keyword, keep the same figures in the same places, and translate only their text fields. Save to `.out/session/en.md`.
```bash
node src/session.mjs check en
```

### 8. Backlinks, finalize, PR
```bash
node src/session.mjs prompt backlinks
```
Follow `.out/session/backlinks-prompt.md`. Propose at most one minimal edit per older article, only where it truly helps. Save to `.out/session/backlinks.json` (`[]` is fine).
```bash
node src/session.mjs finalize --backlinks .out/session/backlinks.json
npm test
node src/session.mjs pr
```
`pr` creates the `content/<date>-<slug>` branch, commits, pushes and opens the PR with the `content-engine` label. Vercel builds a preview, and the draft appears in the hub. Link the PR with `link_pull_request`.

### 9. Tell Frederik
- E-mail: if a Gmail connector tool is available (`send_message`), send `.out/session/email.json` (`subject` + `text`) to the user's own address. Otherwise skip it.
- In the thread, in Danish: the title (DA/EN), why this topic, word count, figures, the number of points to check, what you took from Gemini, and the hub link (`reviewUrl` from `email.json`).

## When something fails
Stop at the failing step. Don't push a half-done draft. Post in the thread, in Danish: which step failed, the error, and what Frederik can do. To restart from scratch, run `prepare` again. `node src/session.mjs status` shows the progress.
