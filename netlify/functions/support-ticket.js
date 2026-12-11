/**
 * Netlify Serverless Function: Rate-Limited Support & Contact Ticket Intake
 * Protects `remo_support_tickets` from anonymous Firestore spam floods:
 * - Strict same-origin check (no wildcard third-party hosts)
 * - Per-IP rate limit (3 tickets per 10 minutes) + optional honeypot check
 * - Sanitizes & validates fields before writing via Firebase Service Account
 */
const crypto = require('crypto');
const {
  FIREBASE_PROJECT_ID,
  parseServiceAccount,
  getGoogleAccessToken,
  httpsRequest,
  resolveSafeCorsHeaders,
  checkMemoryRateLimit,
  getClientIp
} = require('../shared/html-vault-core');

const ALLOWED_CATEGORIES = new Set(['support', 'partnership', 'privacy', 'idea']);
const CAT_LABELS = {
  support: '🛠️ Tech Support',
  partnership: '🤝 Ad & Partnership',
  privacy: '🛡️ Privacy / GDPR',
  idea: '💡 Feature Idea'
};

function jsonRes(statusCode, payload, corsHeaders = {}) {
  return {
    statusCode,
    headers: Object.assign({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      'X-Robots-Tag': 'noindex, nofollow'
    }, corsHeaders),
    body: JSON.stringify(payload)
  };
}

function getTicketDocUrl(ticketId) {
  const sa = parseServiceAccount();
  const projectId = (sa && sa.project_id) || FIREBASE_PROJECT_ID;
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/remo_support_tickets/${encodeURIComponent(ticketId)}`;
}

exports.handler = async (event) => {
  const method = String((event && event.httpMethod) || 'POST').toUpperCase();
  const cors = resolveSafeCorsHeaders(event, { allowNullOrigin: false });
  if (!cors.ok) {
    return jsonRes(403, { ok: false, error: cors.reason || 'Forbidden origin' });
  }
  if (method === 'OPTIONS') {
    return { statusCode: 204, headers: Object.assign({ Allow: 'POST, OPTIONS', 'Cache-Control': 'no-store' }, cors.headers), body: '' };
  }
  if (method !== 'POST') {
    return jsonRes(405, { ok: false, error: 'Method not allowed' }, cors.headers);
  }

  const ip = getClientIp(event);
  const rl = checkMemoryRateLimit('support_ticket:' + ip, 3, 10 * 60 * 1000);
  if (!rl.allowed) {
    return jsonRes(429, { ok: false, error: 'Too many requests. Please wait a few minutes.', retryAfterSec: rl.retryAfterSec }, Object.assign({}, cors.headers, { 'Retry-After': String(rl.retryAfterSec) }));
  }

  if (!parseServiceAccount()) {
    return jsonRes(503, { ok: false, error: 'Support service not configured' }, cors.headers);
  }

  let body = {};
  try {
    body = JSON.parse(event.body || '{}');
  } catch (_) {
    return jsonRes(400, { ok: false, error: 'Invalid JSON body' }, cors.headers);
  }

  // Silent honeypot trap for bots
  if (body.website || body.hp_field) {
    return jsonRes(200, { ok: true, id: 'tkt_ok' }, cors.headers);
  }

  const cleanMsg = String(body.message || '').trim().slice(0, 1800);
  if (cleanMsg.length < 3) {
    return jsonRes(400, { ok: false, error: 'Message too short' }, cors.headers);
  }

  const now = Date.now();
  // Always generate ticket ID server-side so anonymous callers can never overwrite existing tickets
  const ticketId = 'tkt_' + now + '_' + crypto.randomBytes(6).toString('hex');

  const cleanCat = ALLOWED_CATEGORIES.has(String(body.category || '').trim()) ? String(body.category).trim() : 'support';
  const cleanSender = String(body.senderName || 'Visitor').trim().slice(0, 60) || 'Visitor';
  const cleanCity = String(body.cityId || 'montreal').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32) || 'montreal';
  const visitorUid = 'u_visitor_' + now;

  try {
    const token = await getGoogleAccessToken();
    const payload = JSON.stringify({
      fields: {
        id: { stringValue: ticketId },
        uid: { stringValue: visitorUid },
        senderName: { stringValue: cleanSender },
        passportNum: { stringValue: '' },
        cityId: { stringValue: cleanCity },
        category: { stringValue: cleanCat },
        categoryLabel: { stringValue: CAT_LABELS[cleanCat] || '📩 Support' },
        message: { stringValue: cleanMsg },
        status: { stringValue: 'open' },
        replyText: { stringValue: '' },
        repliedAt: { integerValue: '0' },
        read: { booleanValue: false },
        ts: { integerValue: String(now) }
      }
    });

    const res = await httpsRequest(`${getTicketDocUrl(ticketId)}?currentDocument.exists=false`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json; charset=utf-8'
      }
    }, payload);

    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw new Error(`Ticket write failed (${res.statusCode})`);
    }
    return jsonRes(200, { ok: true, id: ticketId }, cors.headers);
  } catch (err) {
    return jsonRes(500, { ok: false, error: 'Unable to submit support message right now' }, cors.headers);
  }
};
