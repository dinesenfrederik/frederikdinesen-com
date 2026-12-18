import { sleep, warn } from '../util.mjs';

/**
 * Google Trends (unofficial web endpoints, no key). Relative interest only (0-100), no volumes.
 * Per seed: the 12-month direction, plus related "top" and "rising" queries in the
 * Music & Audio category (without it, "metal mixing" returns mixing bowls).
 * Google rate-limits this hard, so it fails soft: on a 429 it stops and keeps what it has.
 */
const BASE = 'https://trends.google.com/trends';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

class RateLimited extends Error {}

async function get(url, cookie) {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, ...(cookie ? { Cookie: cookie } : {}) },
    signal: AbortSignal.timeout(15000),
  });
  if (res.status === 429) throw new RateLimited('HTTP 429');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

/** Trends JSON starts with an anti-XSSI prefix such as `)]}',`. */
export const parseTrendsJson = (text) => JSON.parse(text.slice(text.indexOf('{')));

/** Last 8 weeks against the whole period: "rising" / "falling" / "flat". */
export function direction(values) {
  const v = values.filter((x) => Number.isFinite(x));
  if (v.length < 16) return 'flat';
  const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const all = avg(v);
  if (all === 0) return 'flat';
  const ratio = avg(v.slice(-8)) / all;
  return ratio >= 1.2 ? 'rising' : ratio <= 0.8 ? 'falling' : 'flat';
}

export function parseRelated(data, limit = 8) {
  const [top = [], rising = []] = (data?.default?.rankedList ?? []).map((l) =>
    (l.rankedKeyword ?? []).slice(0, limit).map((k) => ({ query: k.query, value: k.formattedValue })),
  );
  return { top, rising };
}

async function seedData(keyword, geo, cfg, cookie) {
  const req = {
    comparisonItem: [{ keyword, geo, time: cfg.time ?? 'today 12-m' }],
    category: cfg.category ?? 35,
    property: '',
  };
  const explore = parseTrendsJson(
    await (await get(`${BASE}/api/explore?hl=en-US&tz=0&req=${encodeURIComponent(JSON.stringify(req))}`, cookie)).text(),
  );
  const widget = (id) => explore.widgets?.find((w) => w.id === id);
  const data = async (path, w) => {
    await sleep(800);
    const url = `${BASE}/api/widgetdata/${path}?hl=en-US&tz=0&req=${encodeURIComponent(JSON.stringify(w.request))}&token=${w.token}`;
    return parseTrendsJson(await (await get(url, cookie)).text());
  };
  const out = { keyword, geo: geo || 'world', direction: 'flat', top: [], rising: [] };
  const ts = widget('TIMESERIES');
  if (ts) {
    const d = await data('multiline', ts);
    out.direction = direction((d.default?.timelineData ?? []).map((p) => p.value?.[0]));
  }
  const rq = widget('RELATED_QUERIES');
  if (rq) Object.assign(out, parseRelated(await data('relatedsearches', rq)));
  return out;
}

export async function collectTrends(cfg) {
  const out = [];
  try {
    const home = await get(`${BASE}/?geo=DK`);
    const cookie = (home.headers.getSetCookie?.() ?? []).map((c) => c.split(';')[0]).join('; ');
    for (const [lang, seeds] of Object.entries(cfg.seeds ?? {})) {
      const geo = lang === 'da' ? 'DK' : '';
      for (const keyword of seeds) {
        try {
          const row = await seedData(keyword, geo, cfg, cookie);
          if (row.top.length || row.rising.length || row.direction !== 'flat') out.push({ lang, ...row });
        } catch (e) {
          if (e instanceof RateLimited) throw e;
          warn(`trends "${keyword}": ${e.message}`);
        }
        await sleep(1500);
      }
    }
  } catch (e) {
    warn(`trends: ${e.message}${out.length ? ` (kept ${out.length} seeds)` : ''}, skipping the rest.`);
  }
  return out;
}
