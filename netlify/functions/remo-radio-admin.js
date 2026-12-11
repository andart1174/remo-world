/**
 * Netlify Serverless Function: REMO Official 24/7 Audio & Private Admin FM Cloud Sync
 * - GET ?action=get_official : Public read of Admin-published REMO Official 24/7 audio tracks
 * - POST (Admin Bearer required):
 *     - action: 'save_official'   -> Save Admin-only REMO Official 24/7 audio tracks
 *     - action: 'get_private_fm'  -> Read Admin-only private FM bookmarks (zero public access)
 *     - action: 'save_private_fm' -> Save Admin-only private FM bookmarks (syncs PC <-> Phone)
 * Uses existing Level 2 Firebase Service Account OAuth2 (zero manual Firebase Console rules needed).
 */
const {
  FIREBASE_PROJECT_ID,
  parseServiceAccount,
  resolveSafeCorsHeaders,
  httpsRequest,
  getGoogleAccessToken,
  verifyFirebaseAdminBearer
} = require('../shared/html-vault-core');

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

function getDocUrl(collection, docId) {
  const sa = parseServiceAccount();
  const projectId = (sa && sa.project_id) || FIREBASE_PROJECT_ID;
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}`;
}

async function readJsonDoc(collection, docId) {
  const token = await getGoogleAccessToken();
  const res = await httpsRequest(getDocUrl(collection, docId), {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (res.statusCode === 404) return null;
  if (res.statusCode !== 200) {
    throw new Error(`Firestore read failed (${res.statusCode})`);
  }
  const parsed = JSON.parse(res.body || '{}');
  const fields = parsed.fields || {};
  if (fields.jsonPayload && typeof fields.jsonPayload.stringValue === 'string') {
    try {
      return JSON.parse(fields.jsonPayload.stringValue);
    } catch (_) {
      return null;
    }
  }
  return null;
}

async function writeJsonDoc(collection, docId, dataObj, adminEmail) {
  const token = await getGoogleAccessToken();
  const now = Date.now();
  const body = JSON.stringify({
    fields: {
      jsonPayload: { stringValue: JSON.stringify(dataObj) },
      updatedAt: { integerValue: String(now) },
      updatedBy: { stringValue: String(adminEmail || 'admin') }
    }
  });
  const res = await httpsRequest(getDocUrl(collection, docId), {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=utf-8'
    }
  }, body);
  if (res.statusCode !== 200) {
    throw new Error(`Firestore write failed (${res.statusCode})`);
  }
  return { updatedAt: now };
}

function sanitizeTracks(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((t) => t && typeof t.audioUrl === 'string' && /^https:\/\//i.test(t.audioUrl.trim()))
    .slice(0, 60)
    .map((t, idx) => ({
      id: String(t.id || ('tr_' + Date.now().toString(36) + '_' + idx)).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60),
      title: String(t.title || 'REMO Original Track').trim().slice(0, 80),
      subtitle: String(t.subtitle || 'REMO Original Audio').trim().slice(0, 100),
      mood: String(t.mood || 'REMO ORIGINAL').trim().slice(0, 24),
      audioUrl: String(t.audioUrl).trim(),
      storagePath: String(t.storagePath || '').trim().slice(0, 200),
      durationSec: Math.max(15, Math.min(7200, Number(t.durationSec || 180) || 180)),
      createdAt: Number(t.createdAt || Date.now())
    }));
}

function sanitizePrivateStations(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((s) => s && s.name && typeof s.streamUrl === 'string' && /^https:\/\//i.test(s.streamUrl.trim()))
    .slice(0, 60)
    .map((s, idx) => ({
      id: String(s.id || ('adm_fm_' + Date.now().toString(36) + '_' + idx)).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60),
      category: 'admin_fm',
      kind: 'admin_stream',
      name: String(s.name).trim().slice(0, 60),
      country: String(s.country || 'Personal').trim().slice(0, 30),
      icon: String(s.icon || '📻').slice(0, 8),
      badge: String(s.badge || s.country || 'ADMIN FM').trim().slice(0, 20),
      desc_en: String(s.desc_en || s.country || 'Private Admin Stream').slice(0, 90),
      desc_fr: String(s.desc_fr || s.country || 'Flux Privé Admin').slice(0, 90),
      streamUrl: String(s.streamUrl).trim(),
      fallbackUrl: (s.fallbackUrl && /^https:\/\//i.test(String(s.fallbackUrl).trim())) ? String(s.fallbackUrl).trim() : ''
    }));
}

exports.handler = async (event) => {
  const method = String((event && event.httpMethod) || 'GET').toUpperCase();
  const cors = resolveSafeCorsHeaders(event, { allowNullOrigin: method === 'GET' });
  if (!cors.ok) {
    return jsonRes(403, { ok: false, error: cors.reason || 'Forbidden origin' });
  }
  const corsHeaders = cors.headers || {};

  if (method === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: Object.assign({ Allow: 'GET, POST, OPTIONS', 'Cache-Control': 'no-store' }, corsHeaders),
      body: ''
    };
  }

  // 1. Public GET: Read Admin-published Official REMO 24/7 audio tracks
  if (method === 'GET') {
    try {
      const data = await readJsonDoc('remo_public_settings', 'official_radio');
      const tracks = sanitizeTracks(data && data.tracks);
      return jsonRes(200, { ok: true, tracks }, corsHeaders, 'public, max-age=20');
    } catch (err) {
      return jsonRes(200, { ok: true, tracks: [], note: err.message }, corsHeaders);
    }
  }

  if (method !== 'POST') {
    return jsonRes(405, { ok: false, error: 'Method not allowed' }, corsHeaders);
  }

  // 2. All POST actions STRICTLY require cryptographically verified Firebase Admin Bearer Token!
  const auth = await verifyFirebaseAdminBearer(event);
  if (!auth.ok) {
    return jsonRes(auth.statusCode || 401, { ok: false, error: auth.error || 'Admin authentication required' }, corsHeaders);
  }

  let body = {};
  try {
    body = JSON.parse(event.body || '{}');
  } catch (_) {
    return jsonRes(400, { ok: false, error: 'Invalid JSON body' }, corsHeaders);
  }

  const action = String(body.action || '').toLowerCase().trim();

  try {
    if (action === 'save_official') {
      const tracks = sanitizeTracks(body.tracks);
      const saved = await writeJsonDoc('remo_public_settings', 'official_radio', { tracks }, auth.email);
      return jsonRes(200, { ok: true, tracks, updatedAt: saved.updatedAt }, corsHeaders);
    }

    if (action === 'get_private_fm') {
      const data = await readJsonDoc('remo_html_vault', 'admin_private_radio');
      const stations = sanitizePrivateStations(data && data.stations);
      return jsonRes(200, { ok: true, stations }, corsHeaders);
    }

    if (action === 'save_private_fm') {
      const stations = sanitizePrivateStations(body.stations);
      const saved = await writeJsonDoc('remo_html_vault', 'admin_private_radio', { stations }, auth.email);
      return jsonRes(200, { ok: true, stations, updatedAt: saved.updatedAt }, corsHeaders);
    }

    return jsonRes(400, { ok: false, error: 'Unknown action' }, corsHeaders);
  } catch (err) {
    return jsonRes(500, { ok: false, error: err && err.message ? err.message : 'Server sync error' }, corsHeaders);
  }
};
