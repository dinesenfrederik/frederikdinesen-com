# FD Sound Labs content engine

Automated SEO + GEO blog drafting for frederikdinesen.com. You review every article before it goes live.

```
 Once a week (GitHub Actions)
 ┌────────────────────────────────────────────────────────────────────────────┐
 │ 1. SCAN      Google autocomplete · Reddit · Google News/RSS · YouTube ·    │
 │              your own Google Search Console queries                        │
 │ 2. PICK      Gemini + Google Search proposes 10 topics and scores them on  │
 │              demand, trend, business fit and competition gap. Duplicates   │
 │              of existing or rejected topics are skipped.                   │
 │ 3. RESEARCH  Gemini watches the top YouTube tutorials and researches the   │
 │              web, then writes a fact brief with sources                    │
 │ 4. WRITE     Claude writes the Danish article in your tone of voice.       │
 │              Automatic checks fix format problems.                         │
 │ 5. CHECK     Gemini + Google Search checks every concrete claim. Sure      │
 │              problems are fixed by Claude; unsure ones are listed for you. │
 │ 6. FIGURES   Claude designs 1–3 interactive figures for the topic from the │
 │              checked text (see FIGURES.md). Never AI images.               │
 │ 7. ENGLISH   Claude adapts the Danish article (with figures) to English.   │
 │ 8. LINKS     Older articles get a link to the new one where it fits.       │
 │ 9. PR        Opens a pull request with the new files, link edits and      │
 │              sitemap entries                                               │
 └────────────────────────────────────────────────────────────────────────────┘
        │
        ▼  Vercel builds a preview of the PR automatically
 YOU: read the preview → edit if needed → Merge = published  (Close = rejected)
        │
        ▼  IndexNow workflow: waits until the pages are live, then notifies
           Bing (ChatGPT search, Copilot), Yandex and others
```

## One-time setup

### 1. API keys: repo → Settings → Secrets and variables → Actions → *New repository secret*

| Secret | Required | Where to get it |
|---|---|---|
| `GEMINI_API_KEY` | yes | [Google AI Studio](https://aistudio.google.com/apikey). This is separate from your Google AI Pro subscription, which doesn't include API access. |
| `ANTHROPIC_API_KEY` | yes | [Claude Console](https://console.anthropic.com/settings/keys). Add a few dollars of credit. |
| `YOUTUBE_API_KEY` | recommended | Google Cloud Console → enable **YouTube Data API v3** → Credentials → API key (free quota). Without it, Gemini finds videos through Google Search instead. |
| `GSC_SERVICE_ACCOUNT_JSON` | recommended once you have traffic | See step 3. |

### 2. Let the workflow open PRs
Repo → Settings → Actions → General → *Workflow permissions* → tick **"Allow GitHub Actions to create and approve pull requests"**.

### 3. Submit the sitemap once
- Google: Search Console → Sitemaps → submit `https://frederikdinesen.com/sitemap.xml`.
- Bing (optional, but useful for ChatGPT search): [Bing Webmaster Tools](https://www.bing.com/webmasters) → import the site from Google Search Console. IndexNow pings start working without this, but it gives you Bing's stats.

### 4. Google Search Console data (optional, the best data source over time)
1. In Google Cloud Console, create a service account (no roles needed), then create a JSON key for it.
2. In Search Console → Settings → Users and permissions, add the service account's e-mail as a **Restricted** user.
3. Paste the whole JSON file into the `GSC_SERVICE_ACCOUNT_JSON` secret.
4. If your property is a URL-prefix property rather than a domain property, change `sources.searchConsole.siteUrl` in `config.json` to `https://frederikdinesen.com/`.

## Review dashboard: frederikdinesen.com/review

The easy way to review drafts, with no GitHub needed. Log in with your password, then:
- **Læs som på siden** shows the article exactly as it will look. Claims the fact-checker wants you to look at are highlighted.
- **Ret teksten** lets you edit the title, Google description, text and FAQ, with a live preview.
- **Udgiv på siden** publishes the article with today's date. **Afvis** rejects the topic for good.
- **Bestil en artikel** starts the engine on a topic of your choice.

One-time setup, in Vercel → the project → Settings → Environment Variables (Production), then redeploy:

| Variable | Value |
|---|---|
| `REVIEW_PASSWORD` | a long password you choose (changing it logs out every device) |
| `GITHUB_TOKEN` | GitHub → Settings → Developer settings → **Fine-grained tokens** → Generate. Repository access: only `frederikdinesen-com`. Permissions: **Contents**, **Pull requests** and **Actions** set to *Read and write*. |

The dashboard code lives in `app/(review)/`. It is `noindex` and blocked in robots.txt, and it doesn't load analytics.

## E-mail when a draft is ready

When the engine has opened a draft, it e-mails you a link straight to that draft in the dashboard. If a run fails, you get an e-mail with a link to the error.

One-time setup: repo → Settings → Secrets and variables → Actions → *New repository secret*:

| Secret | Value |
|---|---|
| `SMTP_USER` | your Gmail address (the mail is sent from and to it) |
| `SMTP_APP_PASSWORD` | a Google **app password**: [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) (needs 2-step verification on). Name it e.g. "FDSL content engine" and paste the 16 characters without spaces. |
| `NOTIFY_EMAIL` | optional: send to another address instead |

Without these secrets the engine runs as before, just without e-mail. A mail problem never stops a draft from being created. Preview a mail locally with `node src/notify.mjs ready --pr 1 --dry-run` (after a run) or `node src/notify.mjs failed --dry-run`. Either writes `.out/email-preview.html`.

## Weekly run in a Claude Code session (default since Dec 2026)

Every Monday a scheduled Claude Code session in T3 Code writes the draft without API keys:
Gemini (Antigravity agent) scouts, researches, spars on angle and style, and fact-checks.
Claude writes and designs the figures. `src/session.mjs` runs the same checks as `run.mjs` and opens the
same kind of PR, so the review hub works unchanged. The procedure is in
`.claude/skills/ugens-artikel/SKILL.md`. The run uses its own clone at `~/fdsl-local`, outside
Google Drive. Your Mac must be on with T3 Code running. If it was off, ask the session for
"ugens artikel".

## Running it (GitHub Actions, uses the APIs)

- **Automatically:** no longer scheduled (see above). The workflow is kept for manual runs and the hub's *Bestil en artikel*.
- **Manually:** GitHub → Actions → *Content engine* → *Run workflow*. Optional inputs:
  - **topic:** write about exactly this topic, e.g. "Kompression og EQ til moderne rock-trommer".
  - **count:** how many articles to draft in this run.
  - **scan_only:** only list scored topic ideas in the run summary. No article is written.

Locally (needs Node 22+):

```bash
cd content-engine && npm install
npm run mock                       # offline dry run, no keys needed (delete the generated files afterwards)
GEMINI_API_KEY=… npm run scan      # only scan + score topics
GEMINI_API_KEY=… ANTHROPIC_API_KEY=… node src/run.mjs --topic "mudret low-end i metal"
npm test
```

## Reviewing a draft (target: under 15 minutes)
1. You get a GitHub notification for a new PR named **"Blog draft: …"**.
2. Click the **Vercel preview** link in the PR and add `/blog/<slug>` to it (both paths are listed in the PR description).
3. To fix wording, go to **Files changed → ⋯ → Edit file** on the `.md` file and commit. Vercel rebuilds the preview.
4. **Merge** to publish. **Close** the PR to reject: that topic won't be proposed again.

The PR description shows:
- why the topic was picked, and the keywords
- the **fact-check**: what was fixed automatically (with the original wording), and any unsure claims for you to judge
- **new internal links** added to older articles, as the exact sentence
- the research sources (real URLs) and the YouTube videos Gemini watched
- warnings from the automatic checks, and the other topic ideas from the scan

Link edits in older articles show up under *Files changed* too. Delete any you don't like before merging.

## Tuning

| Want to change… | Edit |
|---|---|
| Voice, phrases, do's and don'ts | `prompts/tone-of-voice.md` |
| SEO/GEO and format rules for the writer | `prompts/writer.md` |
| What counts as a good topic | `prompts/scout.md` |
| Pillars, seed keywords, subreddits, YouTube queries, RSS feeds | `config.json` |
| Models, effort, articles per run, minimum length | `config.json` → `models` / `run` |
| Turn off fact-check or backlinks | `config.json` → `run.factCheck` / `run.backlinksPerArticle` (0 = off) |
| What the fact-checker flags | `prompts/factcheck.md` |
| Schedule | the T3 Code scheduled task "Ugens artikel" (Mondays) |
| Gemini's sparring questions | `prompts/sparring.md` |

Your best published articles are the strongest style signal. The writer currently imitates `vokalindspilning-hjemmestudie.md`. Change the file names in `src/claude.mjs` to point at a newer favourite.

## Files
- `src/indexnow.mjs` + `.github/workflows/indexnow.yml`: notify IndexNow when articles land on `main`. The key is in `/indexnow-key.txt`; it's public by design.
- `src/history.mjs`: keeps `history.json` statuses in sync with the draft PRs (published / rejected / in review).
- `src/session.mjs`: the in-session engine (no model calls; see the skill). `src/signals.mjs`, `src/topics.mjs`, `src/report.mjs`: shared by both engines.
- `src/run.mjs`: the API orchestrator. `src/sources/*`: trend collectors. `src/gemini.mjs`: scouting, video analysis and research. `src/claude.mjs`: writing. `src/validate.mjs`: checks against the site's renderer rules. `src/publish.mjs`: writes the files and updates the sitemap.
- `data/history.json`: topics drafted so far and what happened to them. `data/topic-candidates.json`: the latest scored scan. `data/briefs/`: the research brief behind each article, for fact-checking.

## Known limits
- Free SEMrush and Ahrefs plans have no API, so they aren't used. Search Console plus autocomplete covers most of that data for free.
- Reddit sometimes blocks anonymous requests from cloud servers. When that happens the run logs a warning and continues.
- The article's `date` is the day the draft was generated. Edit it in the PR if you merge much later.
- Articles use the site's default OG image. Per-article cover images aren't generated.
