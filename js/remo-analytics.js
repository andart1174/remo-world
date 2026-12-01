/* ══════════════════════════════════════════════════════════════════════
   📊 REMO Analytics — Google Analytics 4 + Microsoft Clarity
   GDPR / Loi 25 friendly: NOTHING is loaded and NO cookie is set until the
   visitor clicks "Accept". "Decline" is exactly as easy as "Accept".

   ▶ SETUP: paste your IDs below, then bump ?v= on every <script> tag that
     loads this file (immutable cache). While both IDs are empty the module
     is fully dormant: no banner, no network requests.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var CONFIG = {
    GA4_ID: '',          // e.g. 'G-ABC123XYZ9'  (GA4 → Admin → Data streams → Web)
    CLARITY_ID: '',      // e.g. 'k9x2abc1de'    (clarity.microsoft.com → Settings → Overview)
    HOSTS: ['remoworld.com', 'www.remoworld.com'], // only production domains are measured
    CONSENT_KEY: 'remo_consent_v1',
    CONSENT_MAX_AGE_DAYS: 180  // ask again after ~6 months
  };

  var GA4_ID = /^G-[A-Z0-9]+$/i.test(CONFIG.GA4_ID) ? CONFIG.GA4_ID : '';
  var CLARITY_ID = /^[a-z0-9]{6,20}$/i.test(CONFIG.CLARITY_ID) ? CONFIG.CLARITY_ID : '';

  var forced = false;
  try { forced = localStorage.getItem('remo_analytics_force') === '1'; } catch (e) {}
  var onProdHost = CONFIG.HOSTS.indexOf(location.hostname) !== -1;
  var inIframe = false;
  try { inIframe = window.self !== window.top; } catch (e) { inIframe = true; }

  var ENABLED = Boolean((GA4_ID || CLARITY_ID) && (onProdHost || forced) && !inIframe);

  var state = { consent: null, loaded: false, queue: [], lastGesture: 0 };

  /* ── Language (EN / FR only) ── */
  function lang() {
    if (/^\/fr(\/|$)/.test(location.pathname)) return 'fr';
    try {
      var saved = localStorage.getItem('remo_lang');
      if (saved === 'fr' || saved === 'en') return saved;
    } catch (e) {}
    return (document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';
  }

  var TEXT = {
    en: {
      msg: 'We use cookies (Google Analytics & Microsoft Clarity) to understand how REMO World is used and make it better. No ads, no data selling.',
      accept: 'Accept',
      decline: 'Decline',
      more: 'Privacy policy',
      privacy: '/privacy.html'
    },
    fr: {
      msg: 'Nous utilisons des témoins (cookies) — Google Analytics et Microsoft Clarity — pour comprendre l’utilisation de REMO World et l’améliorer. Aucune pub, aucune revente de données.',
      accept: 'Accepter',
      decline: 'Refuser',
      more: 'Politique de confidentialité',
      privacy: '/fr/privacy.html'
    }
  };

  /* ── Consent storage ── */
  function readConsent() {
    try {
      var raw = localStorage.getItem(CONFIG.CONSENT_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      var maxAge = CONFIG.CONSENT_MAX_AGE_DAYS * 864e5;
      if (!obj || !obj.t || (Date.now() - obj.t) > maxAge) return null;
      return obj.v === 'granted' || obj.v === 'denied' ? obj.v : null;
    } catch (e) { return null; }
  }

  function writeConsent(v) {
    try { localStorage.setItem(CONFIG.CONSENT_KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  function clearAnalyticsCookies() {
    var names = document.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); });
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    names.forEach(function (n) {
      if (/^(_ga|_gid|_gat|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM)/.test(n)) {
        domains.forEach(function (d) {
          document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  /* ── Loaders (only ever called after explicit consent) ── */
  function injectScript(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function loadTrackers() {
    if (state.loaded) return;
    state.loaded = true;

    if (GA4_ID) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'granted'
      });
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID, { site_lang: lang() });
      injectScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID));
    }

    if (CLARITY_ID) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      window.clarity('set', 'site_lang', lang());
      injectScript('https://www.clarity.ms/tag/' + encodeURIComponent(CLARITY_ID));
    }

    // Flush events captured during this page view before the choice was made
    var q = state.queue.splice(0);
    q.forEach(function (ev) { send(ev[0], ev[1]); });
  }

  /* ── Event API ── */
  function send(name, params) {
    if (GA4_ID && window.gtag) window.gtag('event', name, params || {});
    if (CLARITY_ID && window.clarity) window.clarity('event', name);
  }

  function track(name, params) {
    if (!ENABLED || !name) return;
    name = String(name).toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 40);
    // De-duplicate: a lazy stub and the real function it loads fire within the same click
    var key = name + '|' + JSON.stringify(params || {});
    if (state.lastKey === key && Date.now() - state.lastAt < 1000) return;
    state.lastKey = key;
    state.lastAt = Date.now();
    if (state.consent === 'granted') send(name, params);
    else if (state.consent === null && state.queue.length < 30) state.queue.push([name, params]);
  }

  /* ── Consent banner (non-blocking, bottom of screen) ── */
  var BANNER_ID = 'remoConsentBanner';

  function injectStyles() {
    if (document.getElementById('remoConsentStyles')) return;
    var css = '' +
      '#' + BANNER_ID + '{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:440px;' +
      'margin:0 auto 0 0;background:rgba(10,14,35,0.97);color:#e2e8f0;border:1px solid rgba(56,189,248,0.35);' +
      'border-radius:14px;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,0.6);font:13px/1.45 -apple-system,' +
      'BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;opacity:0;transform:translateY(12px);transition:opacity .25s,transform .25s}' +
      '#' + BANNER_ID + '.show{opacity:1;transform:none}' +
      '#' + BANNER_ID + ' p{margin:0 0 10px}' +
      '#' + BANNER_ID + ' a{color:#7dd3fc}' +
      '#' + BANNER_ID + ' .rc-row{display:flex;gap:8px}' +
      '#' + BANNER_ID + ' button{flex:1;cursor:pointer;border-radius:10px;padding:9px 12px;font-weight:700;font-size:13px;line-height:1.1;' +
      'font-family:inherit;border:1px solid rgba(148,163,184,0.45);background:rgba(255,255,255,0.06);color:#f1f5f9}' +
      '#' + BANNER_ID + ' button:hover{background:rgba(255,255,255,0.12)}' +
      '#' + BANNER_ID + ' button:focus-visible{outline:2px solid #38bdf8;outline-offset:2px}' +
      '@media (max-width:520px){#' + BANNER_ID + '{max-width:none;margin:0;bottom:calc(10px + env(safe-area-inset-bottom))}}';
    var st = document.createElement('style');
    st.id = 'remoConsentStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function hideBanner() {
    var b = document.getElementById(BANNER_ID);
    if (!b) return;
    b.classList.remove('show');
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 300);
  }

  function showBanner() {
    if (!ENABLED || document.getElementById(BANNER_ID)) return;
    injectStyles();
    var t = TEXT[lang()];
    var b = document.createElement('div');
    b.id = BANNER_ID;
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-live', 'polite');
    b.setAttribute('aria-label', t.more);

    var p = document.createElement('p');
    p.appendChild(document.createTextNode(t.msg + ' '));
    var a = document.createElement('a');
    a.href = t.privacy;
    a.textContent = t.more;
    p.appendChild(a);

    var row = document.createElement('div');
    row.className = 'rc-row';
    var decline = document.createElement('button');
    decline.type = 'button';
    decline.textContent = t.decline;
    decline.onclick = function () { setConsent('denied'); };
    var accept = document.createElement('button');
    accept.type = 'button';
    accept.textContent = t.accept;
    accept.onclick = function () { setConsent('granted'); };
    row.appendChild(decline);
    row.appendChild(accept);

    b.appendChild(p);
    b.appendChild(row);
    document.body.appendChild(b);
    requestAnimationFrame(function () { b.classList.add('show'); });
  }

  function setConsent(v) {
    var previous = state.consent;
    state.consent = v;
    writeConsent(v);
    hideBanner();
    if (v === 'granted') {
      loadTrackers();
    } else {
      state.queue.length = 0;
      if (previous === 'granted') {
        // Revocation: stop everything and wipe cookies, then reload clean
        if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
        if (window.clarity) window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
        clearAnalyticsCookies();
        setTimeout(function () { location.reload(); }, 150);
      }
    }
  }

  /* ── Automatic tracking of key product actions (only real user clicks) ── */
  var AUTO_EVENTS = {
    openFocusTvModal: 'open_focus_tv',
    openBoardingPassModal: 'open_boarding_pass',
    openAppLauncherModal: 'open_app_launcher',
    openRemoQuickGuideModal: 'open_quick_guide',
    voteCityDuelShortcut: 'city_duel_click',
    dismissWelcomeHeroStrip: 'hero_dismiss',
    switchRemoView: function (args) { return ['view_switch', { view: String(args[0] || '') }]; }
  };

  function userInitiated() { return Date.now() - state.lastGesture < 1500; }

  function makeWrapper(fnName, orig) {
    var spec = AUTO_EVENTS[fnName];
    var wrapped = function () {
      if (userInitiated()) {
        try {
          if (typeof spec === 'function') { var r = spec(arguments); track(r[0], r[1]); }
          else track(spec);
        } catch (e) {}
      }
      return orig.apply(this, arguments);
    };
    // Preserve flags such as `_isLazyStub` used by the lazy engine loader
    Object.keys(orig).forEach(function (k) { try { wrapped[k] = orig[k]; } catch (e) {} });
    wrapped.__remoTracked = true;
    return wrapped;
  }

  function wrapGlobals() {
    Object.keys(AUTO_EVENTS).forEach(function (fnName) {
      var cur = window[fnName];
      if (typeof cur !== 'function' || cur.__remoTracked) return;
      var current = makeWrapper(fnName, cur);
      try {
        // Accessor keeps tracking alive when a lazy stub is later replaced by the real engine function
        Object.defineProperty(window, fnName, {
          configurable: true,
          enumerable: true,
          get: function () { return current; },
          set: function (v) { current = (typeof v === 'function' && !v.__remoTracked) ? makeWrapper(fnName, v) : v; }
        });
      } catch (e) {
        try { window[fnName] = current; } catch (e2) {}
      }
    });

    if (navigator.share && !navigator.share.__remoTracked) {
      var origShare = navigator.share.bind(navigator);
      var shareWrapped = function (data) {
        track('share', { method: 'native', page: location.pathname });
        return origShare(data);
      };
      shareWrapped.__remoTracked = true;
      try { navigator.share = shareWrapped; } catch (e) {}
    }
  }

  function onGesture() { state.lastGesture = Date.now(); }

  function onClick(e) {
    // <button data-track="event_name" data-track-label="..."> → custom event
    var el = e.target && e.target.closest ? e.target.closest('[data-track]') : null;
    if (el) track(el.getAttribute('data-track'), { label: el.getAttribute('data-track-label') || '' });
  }

  /* ── Public API ── */
  window.REMO_ANALYTICS = {
    track: track,
    enabled: function () { return ENABLED; },
    getConsent: function () { return state.consent; },
    openConsent: function () { if (ENABLED) showBanner(); },
    accept: function () { setConsent('granted'); },
    decline: function () { setConsent('denied'); }
  };

  if (!ENABLED) return;

  state.consent = readConsent();
  document.addEventListener('pointerdown', onGesture, true);
  document.addEventListener('keydown', onGesture, true);
  document.addEventListener('click', onClick, true);

  function boot() {
    wrapGlobals();
    if (state.consent === 'granted') loadTrackers();
    else if (state.consent === null) setTimeout(showBanner, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  // Some pages register their globals late — wrap again once everything is loaded
  window.addEventListener('load', wrapGlobals);
})();
