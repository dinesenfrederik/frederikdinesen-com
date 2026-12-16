/** Weekly demand signals (no AI calls): shared by run.mjs (GitHub) and session.mjs (local sessions). */
import { collectAutocomplete } from './sources/autocomplete.mjs';
import { collectReddit } from './sources/reddit.mjs';
import { collectNews } from './sources/news.mjs';
import { collectYoutube } from './sources/youtube.mjs';
import { collectSearchConsole } from './sources/searchConsole.mjs';
import { log } from './util.mjs';

export async function collectSignals(config) {
  const s = config.sources;
  log('Collecting trend signals…');
  const [autocomplete, reddit, news, youtube, searchConsole] = await Promise.all([
    s.autocomplete.enabled ? collectAutocomplete(config) : [],
    s.reddit.enabled ? collectReddit(s.reddit) : [],
    collectNews(s.googleNews, s.rss),
    s.youtube.enabled ? collectYoutube(s.youtube) : [],
    s.searchConsole.enabled ? collectSearchConsole(s.searchConsole) : [],
  ]);
  const signals = { autocomplete, reddit, news, youtube, searchConsole };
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
  section('Google autocomplete', signals.autocomplete.slice(0, 150).map((s) => `- [${s.lang}/${s.pillar}] ${s.query}`));
  section('Reddit top posts this week', signals.reddit.slice(0, 60).map((r) => `- r/${r.subreddit}: ${r.title}`));
  section('Trending YouTube videos (last 30 days)', signals.youtube.slice(0, 30).map((v) => `- ${v.title} (${v.channel}, ${v.views.toLocaleString('en')} views)`));
  section('News & feeds', signals.news.slice(0, 40).map((n) => `- ${n.title}`));
  return lines.join('\n') || '(no signals collected; rely on Google Search)';
}
