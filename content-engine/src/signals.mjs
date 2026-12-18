/** Weekly demand signals (no AI calls): shared by run.mjs (GitHub) and session.mjs (local sessions). */
import { collectAutocomplete } from './sources/autocomplete.mjs';
import { collectReddit } from './sources/reddit.mjs';
import { collectNews } from './sources/news.mjs';
import { collectYoutube } from './sources/youtube.mjs';
import { collectSearchConsole } from './sources/searchConsole.mjs';
import { collectTrends } from './sources/trends.mjs';
import { log } from './util.mjs';

/**
 * `keywordOnly`: for a topic Frederik chose himself, skip the topic-finding sources and keep the
 * two that help pick the keyword phrase (Search Console and Trends).
 */
export async function collectSignals(config, { keywordOnly = false } = {}) {
  const s = config.sources;
  const on = (src) => src?.enabled && !keywordOnly;
  log(keywordOnly ? 'Collecting keyword signals (Search Console, Trends)…' : 'Collecting trend signals…');
  const [autocomplete, reddit, news, youtube, searchConsole, trends] = await Promise.all([
    on(s.autocomplete) ? collectAutocomplete(config) : [],
    on(s.reddit) ? collectReddit(s.reddit) : [],
    keywordOnly ? [] : collectNews(s.googleNews, s.rss),
    on(s.youtube) ? collectYoutube(s.youtube) : [],
    s.searchConsole.enabled ? collectSearchConsole(s.searchConsole) : [],
    s.trends?.enabled ? collectTrends(s.trends) : [],
  ]);
  const signals = { autocomplete, reddit, news, youtube, searchConsole, trends };
  log(Object.entries(signals).map(([k, v]) => `${k}: ${v.length}`).join(' · '));
  return signals;
}

/** Keep the signal payload small enough to be useful context, not noise. */
export function summarizeSignals(signals) {
  const lines = [];
  const section = (name, rows) => rows.length && lines.push(`### ${name}`, ...rows, '');
  section(
    'Google Search Console (query | impressions | clicks | avg position)',
    signals.searchConsole
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 60)
      .map((r) => `- ${r.query} | ${r.impressions} | ${r.clicks} | ${r.position}`),
  );
  section(
    'Google Trends, Music & Audio category (relative interest only, no volumes; 12-month direction, then top and rising related queries)',
    (signals.trends ?? []).map(
      (t) =>
        `- "${t.keyword}" [${t.geo}] ${t.direction}` +
        (t.top.length ? ` | top: ${t.top.map((q) => q.query).join(', ')}` : '') +
        (t.rising.length ? ` | rising: ${t.rising.map((q) => `${q.query} (${q.value})`).join(', ')}` : ''),
    ),
  );
  section('Google autocomplete', signals.autocomplete.slice(0, 150).map((s) => `- [${s.lang}/${s.pillar}] ${s.query}`));
  section('Reddit top posts this week', signals.reddit.slice(0, 60).map((r) => `- r/${r.subreddit}: ${r.title}`));
  section('Trending YouTube videos (last 30 days)', signals.youtube.slice(0, 30).map((v) => `- ${v.title} (${v.channel}, ${v.views.toLocaleString('en')} views)`));
  section('News & feeds', signals.news.slice(0, 40).map((n) => `- ${n.title}`));
  return lines.join('\n') || '(no signals collected; rely on Google Search)';
}
