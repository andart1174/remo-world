/**
 * Netlify Serverless Function: Privacy-First Cookie-Free Traffic Pulse & Cloudflare Config
 * - Zero cookies, zero IP storage, zero user IDs, zero PII (100% GDPR & Québec Law 25 friendly)
 * - POST (public, origin-locked): atomically increments daily aggregate counters in `remo_analytics_daily/{YYYY-MM-DD}`
 * - GET ?action=cf_config (public, cached): returns optional public Cloudflare Web Analytics beacon token
 * - GET (Admin Bearer required): returns last 14 days of aggregate traffic, Mobile vs PC split, top sources & pages
 * - POST action='save_cf_token' (Admin Bearer required): saves/clears Cloudflare Web Analytics token
 */
const {
  FIREBASE_PROJECT_ID,
  parseServiceAccount,
  getGoogleAccessToken,
  httpsRequest,
  resolveSafeCorsHeaders,
  checkMemoryRateLimit,
  getClientIp,
  verifyFirebaseAdminBearer,
  getHeader
} = require('../shared/html-vault-core');

const BOT_UA_RE = /bot|crawler|spider|slurp|facebookexternalhit|whatsapp|telegrambot|discordbot|headless|lighthouse|pagespeed|pingdom|uptimerobot|curl|wget|python-requests/i;
const VALID_SOURCES = new Set(['tiktok', 'instagram', 'youtube', 'facebook', 'reddit', 'google', 'bing', 'pinterest', 'twitter', 'whatsapp', 'telegram', 'itchio', 'direct', 'other']);
const VALID_CF_TOKEN_RE = /^[a-f0-9]{32}$/i;

function jsonRes(statusCode, payload, corsHeaders = {}, cacheControl = 'no-store, no-cache, must-revalidate, private') {
  return {
    statusCode,
    headers: Object.assign({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      'X-Robots-Tag': 'noindex, nofollow'
    }, corsHeaders),
    body: JSON.stringify(payload)
  };
}

function getProjectId() {
  const sa = parseServiceAccount();
  return (sa && sa.project_id) || FIREBASE_PROJECT_ID;
}

function getBaseDocsPath() {
  return `projects/${getProjectId()}/databases/(default)/documents`;
}

function getCommitUrl() {
  return `https://firestore.googleapis.com/v1/${getBaseDocsPath()}:commit`;
}

function getDocUrl(collection, docId) {
  return `https://firestore.googleapis.com/v1/${getBaseDocsPath()}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}`;
}

function utcDateKey(offsetDays = 0) {
  const d = new Date(Date.now() - offsetDays * 86400000);
  return d.toISOString().slice(0, 10);
}

const KNOWN_CITIES = new Set([
  'montreal', 'paris', 'chisinau', 'bucharest', 'newyork', 'tokyo', 'london', 'dubai',
  'miami', 'barcelona', 'rome', 'toronto', 'monaco', 'losangeles', 'seoul', 'geneva',
  'singapore', 'sydney', 'rio', 'istanbul', 'berlin', 'amsterdam', 'lisbon', 'cairo'
]);
const KNOWN_STATIC_SLUGS = new Set([
  'home', 'fr_home', 'birdle', 'fr_birdle', 'globe', 'fr_globe', 'flight', 'fr_flight',
  'city_anthems', 'fr_city_anthems', 'world_radio', 'fr_world_radio', 'focus_tv', 'fr_focus_tv',
  'study_room', 'fr_study_room', 'world_blitz', 'fr_world_blitz', 'odyssey', 'fr_odyssey',
  'travel_score', 'fr_travel_score', 'soul_city_quiz', 'fr_soul_city_quiz', 'boarding_pass',
  'fr_boarding_pass', 'world_ranking', 'fr_world_ranking', 'city_versus', 'fr_city_versus',
  'guess_the_city', 'fr_guess_the_city', 'ambassadors', 'fr_ambassadors', 'widget', 'fr_widget',
  'cities', 'fr_cities', 'cities_index', 'fr_cities_index', 'privacy', 'fr_privacy', 'terms', 'fr_terms'
]);

function sanitizePageSlug(rawPath) {
  let p = String(rawPath || '/').toLowerCase().split('?')[0].split('#')[0].trim();
  p = p.replace(/^\/+/, '').replace(/\.html$/i, '').replace(/\/+$/, '');
  if (!p || p === 'index') return 'home';
  if (p === 'fr' || p === 'fr/index') return 'fr_home';
  const clean = p.replace(/[^a-z0-9/_-]/g, '').replace(/[\/-]+/g, '_').slice(0, 48);
  if (KNOWN_STATIC_SLUGS.has(clean)) return clean;
  // Allow known 24 city pages (EN & FR)
  const cityMatch = clean.match(/^(fr_)?cities_([a-z0-9]+)$/);
  if (cityMatch && KNOWN_CITIES.has(cityMatch[2])) return clean;
  // Allow known city-vs-city versus pages (EN & FR)
  const vsMatch = clean.match(/^(fr_)?versus_([a-z0-9]+)_vs_([a-z0-9]+)$/);
  if (vsMatch && KNOWN_CITIES.has(vsMatch[2]) && KNOWN_CITIES.has(vsMatch[3])) return clean;
  // Group live-apps and unknown paths under bounded buckets to prevent Firestore field bloat
  if (clean.startsWith('live_apps_')) return 'live_apps';
  return 'other';
}

function sanitizeSource(rawSrc) {
  const s = String(rawSrc || 'direct').toLowerCase().trim();
  if (VALID_SOURCES.has(s)) return s;
  return 'other';
}

function decodeIntFields(fields) {
  const out = {};
  if (!fields || typeof fields !== 'object') return out;
  for (const [k, v] of Object.entries(fields)) {
    if (v && 'integerValue' in v) out[k] = Number(v.integerValue) || 0;
    else if (v && 'doubleValue' in v) out[k] = Number(v.doubleValue) || 0;
    else if (v && 'stringValue' in v) out[k] = v.stringValue;
  }
  return out;
}

async function readCfToken(accessToken) {
  try {
    const res = await httpsRequest(getDocUrl('remo_public_settings', 'analytics_cfg'), {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (res.statusCode !== 200) return '';
    const json = JSON.parse(res.body || '{}');
    const tok = json && json.fields && json.fields.cfToken && json.fields.cfToken.stringValue;
    return (tok && VALID_CF_TOKEN_RE.test(tok.trim())) ? tok.trim() : '';
  } catch (_) {
    return '';
  }
}

exports.handler = async (event) => {
  const method = String((event && event.httpMethod) || 'GET').toUpperCase();
  const cors = resolveSafeCorsHeaders(event, { allowNullOrigin: false });
  if (!cors.ok) {
    return jsonRes(403, { ok: false, error: cors.reason || 'Forbidden origin' });
  }
  if (method === 'OPTIONS') {
    return { statusCode: 204, headers: Object.assign({ Allow: 'GET, POST, OPTIONS', 'Cache-Control': 'no-store' }, cors.headers), body: '' };
  }

  const qs = (event && event.queryStringParameters) || {};

  // 1. Public cached Cloudflare Web Analytics token config
  if (method === 'GET' && String(qs.action || '').toLowerCase() === 'cf_config') {
    const envTok = String(process.env.REMO_CF_ANALYTICS_TOKEN || '').trim();
    if (VALID_CF_TOKEN_RE.test(envTok)) {
      return jsonRes(200, { ok: true, cfToken: envTok }, cors.headers, 'public, max-age=300');
    }
    if (!parseServiceAccount()) {
      return jsonRes(200, { ok: true, cfToken: '' }, cors.headers, 'public, max-age=120');
    }
    try {
      const token = await getGoogleAccessToken();
      const cfToken = await readCfToken(token);
      return jsonRes(200, { ok: true, cfToken }, cors.headers, 'public, max-age=300');
    } catch (_) {
      return jsonRes(200, { ok: true, cfToken: '' }, cors.headers, 'public, max-age=60');
    }
  }

  // 2. Admin-only 14-day Real Traffic Summary
  if (method === 'GET') {
    const auth = await verifyFirebaseAdminBearer(event);
    if (!auth.ok) {
      return jsonRes(auth.statusCode || 401, { ok: false, error: auth.error || 'Admin authentication required' }, cors.headers);
    }
    if (!parseServiceAccount()) {
      return jsonRes(200, { ok: false, configured: false, error: 'FIREBASE_SERVICE_ACCOUNT not configured' }, cors.headers);
    }
    try {
      const accessToken = await getGoogleAccessToken();
      const dayKeys = Array.from({ length: 14 }, (_, i) => utcDateKey(i));
      const [cfToken, ...dayResults] = await Promise.all([
        readCfToken(accessToken),
        ...dayKeys.map((day) =>
          httpsRequest(getDocUrl('remo_analytics_daily', day), {
            method: 'GET',
            headers: { Authorization: `Bearer ${accessToken}` }
          }).then((r) => (r.statusCode === 200 ? { day, fields: decodeIntFields(JSON.parse(r.body || '{}').fields) } : { day, fields: {} }))
            .catch(() => ({ day, fields: {} }))
        )
      ]);

      const sourcesAcc = {};
      const pagesAcc = {};
      let views7 = 0, sessions7 = 0, views14 = 0, sessions14 = 0, mobile14 = 0, desktop14 = 0;

      const daily = dayResults.map(({ day, fields }, idx) => {
        const views = Number(fields.views || 0);
        const sessions = Number(fields.sessions || 0);
        const mobile = Number(fields.mobile || 0);
        const desktop = Number(fields.desktop || 0);
        views14 += views;
        sessions14 += sessions;
        mobile14 += mobile;
        desktop14 += desktop;
        if (idx < 7) {
          views7 += views;
          sessions7 += sessions;
        }
        for (const [k, val] of Object.entries(fields)) {
          const n = Number(val || 0);
          if (n <= 0) continue;
          if (k.startsWith('src_')) {
            const sk = k.slice(4);
            sourcesAcc[sk] = (sourcesAcc[sk] || 0) + n;
          } else if (k.startsWith('pg_')) {
            const pk = k.slice(3);
            pagesAcc[pk] = (pagesAcc[pk] || 0) + n;
          }
        }
        return { day, views, sessions, mobile, desktop };
      });

      const topSources = Object.entries(sourcesAcc).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, count]) => ({ name, count }));
      const topPages = Object.entries(pagesAcc).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, count]) => ({ name, count }));
      const totalDev = mobile14 + desktop14;

      return jsonRes(200, {
        ok: true,
        configured: true,
        cfToken: cfToken || String(process.env.REMO_CF_ANALYTICS_TOKEN || '').trim(),
        today: daily[0] || { day: dayKeys[0], views: 0, sessions: 0, mobile: 0, desktop: 0 },
        last7: { views: views7, sessions: sessions7 },
        last14: { views: views14, sessions: sessions14, mobile: mobile14, desktop: desktop14 },
        mobilePct: totalDev > 0 ? Math.round((mobile14 / totalDev) * 100) : 0,
        desktopPct: totalDev > 0 ? Math.round((desktop14 / totalDev) * 100) : 0,
        topSources,
        topPages,
        daily
      }, cors.headers);
    } catch (err) {
      return jsonRes(500, { ok: false, error: (err && err.message) || 'Analytics read failed' }, cors.headers);
    }
  }

  if (method !== 'POST') {
    return jsonRes(405, { ok: false, error: 'Method not allowed' }, cors.headers);
  }

  let body = {};
  try {
    body = JSON.parse(event.body || '{}');
  } catch (_) {
    return jsonRes(400, { ok: false, error: 'Invalid JSON body' }, cors.headers);
  }

  // 3. Admin-only save Cloudflare Web Analytics token
  if (String(body.action || '').toLowerCase() === 'save_cf_token') {
    const auth = await verifyFirebaseAdminBearer(event);
    if (!auth.ok) {
      return jsonRes(auth.statusCode || 401, { ok: false, error: auth.error || 'Admin authentication required' }, cors.headers);
    }
    const rawTok = String(body.cfToken || '').trim();
    if (rawTok && !VALID_CF_TOKEN_RE.test(rawTok)) {
      return jsonRes(400, { ok: false, error: 'Invalid Cloudflare token format (expected 32 hex characters).' }, cors.headers);
    }
    if (!parseServiceAccount()) {
      return jsonRes(503, { ok: false, error: 'FIREBASE_SERVICE_ACCOUNT not configured' }, cors.headers);
    }
    try {
      const accessToken = await getGoogleAccessToken();
      const res = await httpsRequest(getDocUrl('remo_public_settings', 'analytics_cfg'), {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json; charset=utf-8'
        }
      }, JSON.stringify({
        fields: {
          cfToken: { stringValue: rawTok },
          updatedAt: { integerValue: String(Date.now()) }
        }
      }));
      if (res.statusCode < 200 || res.statusCode >= 300) {
        throw new Error(`Save failed (${res.statusCode})`);
      }
      return jsonRes(200, { ok: true, cfToken: rawTok }, cors.headers);
    } catch (err) {
      return jsonRes(500, { ok: false, error: (err && err.message) || 'Failed to save token' }, cors.headers);
    }
  }

  // 4. Public Anonymous Pageview Beacon (0 cookies, 0 PII, bot-filtered, IP rate-limited)
  const ua = getHeader(event.headers, 'user-agent');
  if (BOT_UA_RE.test(ua)) {
    return jsonRes(204, {}, cors.headers);
  }

  const ip = getClientIp(event);
  const rl = checkMemoryRateLimit('beacon:' + ip, 30, 60000);
  if (!rl.allowed) {
    return jsonRes(429, { ok: false }, cors.headers);
  }

  if (!parseServiceAccount()) {
    return jsonRes(200, { ok: false, skipped: 'unconfigured' }, cors.headers);
  }

  const dayKey = utcDateKey(0);
  const pageSlug = sanitizePageSlug(body.path);
  const sourceKey = sanitizeSource(body.ref);
  const isMobile = body.dev === 'mobile';
  const isFr = body.lang === 'fr';
  const isNewSession = Boolean(body.isNewSession);

  const transforms = [
    { fieldPath: 'views', increment: { integerValue: '1' } },
    { fieldPath: isMobile ? 'mobile' : 'desktop', increment: { integerValue: '1' } },
    { fieldPath: isFr ? 'lang_fr' : 'lang_en', increment: { integerValue: '1' } },
    { fieldPath: 'pg_' + pageSlug, increment: { integerValue: '1' } }
  ];
  if (isNewSession) {
    transforms.push({ fieldPath: 'sessions', increment: { integerValue: '1' } });
    transforms.push({ fieldPath: 'src_' + sourceKey, increment: { integerValue: '1' } });
  }

  try {
    const accessToken = await getGoogleAccessToken();
    const docPath = `${getBaseDocsPath()}/remo_analytics_daily/${dayKey}`;
    const commitBody = JSON.stringify({
      writes: [
        {
          transform: {
            document: docPath,
            fieldTransforms: transforms
          }
        }
      ]
    });
    await httpsRequest(getCommitUrl(), {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json; charset=utf-8'
      }
    }, commitBody);
    return jsonRes(200, { ok: true }, cors.headers);
  } catch (_) {
    return jsonRes(200, { ok: false }, cors.headers);
  }
};
