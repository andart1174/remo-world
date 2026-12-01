/* ════════════════════════════════════════════════════════════════════
   📊 REMO World — Privacy-First Google Analytics 4 Module (EN / FR)
   - Strict GDPR & Québec Law 25 opt-in (zero Google requests before Accept)
   - Google Signals & Ad Personalization disabled (analytics only, zero ad tracking)
   - Excludes Admin sessions, admin.html, widget.html & embedded iframes
   - Passive non-invasive event tracking (never alters existing app handlers)
   ════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var GA_ID = 'G-TBWJYSC60M';
  var CONSENT_KEY = 'remo_analytics_consent_v1';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // Never run inside embedded iframes (Notion widgets, Odyssey embeds, HTML live apps)
  try {
    if (window.self !== window.top) return;
  } catch (_) {
    return;
  }

  var pathname = (window.location && window.location.pathname) || '/';
  var search = (window.location && window.location.search) || '';

  // Never run on admin panel, widget studio, or embed mode
  if (/(^|\/)(admin|widget)(\.html)?$/i.test(pathname)) return;
  if (/[?&]embed=1(&|$)/i.test(search)) return;

  var debugForce = /[?&]debug_ga=1(&|$)/i.test(search);
  var gaLoaded = false;
  var passiveBound = false;

  function safeLsGet(k) {
    try { return window.localStorage.getItem(k); } catch (_) { return null; }
  }
  function safeLsSet(k, v) {
    try { window.localStorage.setItem(k, v); } catch (_) {}
  }
  function safeSsGet(k) {
    try { return window.sessionStorage.getItem(k); } catch (_) { return null; }
  }

  function isAdminSession() {
    if (debugForce) return false;
    try {
      if (safeLsGet('remo_admin_godmode') === '1') return true;
      if (safeSsGet('remo_admin_unlocked') === '1') return true;
      if (window.REMO_STORE) {
        if (typeof window.REMO_STORE.isAdminUnlocked === 'function' && window.REMO_STORE.isAdminUnlocked()) return true;
        if (typeof window.REMO_STORE.getCurrentUser === 'function') {
          var u = window.REMO_STORE.getCurrentUser();
          if (u && u.role === 'admin') return true;
        }
      }
    } catch (_) {}
    return false;
  }

  function isFrench() {
    try {
      var m = search.match(/[?&]lang=(en|fr)(&|$)/i);
      if (m) return m[1].toLowerCase() === 'fr';
      if (/^\/fr(\/|$)/i.test(pathname) || /\/fr\//i.test(pathname)) return true;
      var saved = (safeLsGet('remo_lang') || '').toLowerCase();
      if (saved === 'fr') return true;
      if (saved === 'en') return false;
      var docLang = (document.documentElement.lang || '').toLowerCase();
      if (docLang.indexOf('fr') === 0) return true;
    } catch (_) {}
    return false;
  }

  function getPrivacyHref() {
    var fr = isFrench();
    if (/^https?:$/i.test(window.location.protocol)) {
      return fr ? '/fr/privacy.html' : '/privacy.html';
    }
    return fr ? 'fr/privacy.html' : 'privacy.html';
  }

  function getConsent() {
    var v = safeLsGet(CONSENT_KEY);
    if (v === 'granted' || v === 'denied') return v;
    return null;
  }

  function expireGaCookies() {
    try {
      var cookies = (document.cookie || '').split(';');
      var host = window.location.hostname || '';
      var parts = host.split('.');
      var domains = [''];
      if (host) domains.push(host);
      if (parts.length >= 2) domains.push('.' + parts.slice(-2).join('.'));
      for (var i = 0; i < cookies.length; i++) {
        var name = cookies[i].split('=')[0].trim();
        if (!name || (name !== '_ga' && name.indexOf('_ga_') !== 0 && name !== '_gid')) continue;
        for (var j = 0; j < domains.length; j++) {
          var d = domains[j] ? ';domain=' + domains[j] : '';
          document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d + ';SameSite=Lax';
        }
      }
    } catch (_) {}
  }

  function updatePrivacyStatusBadge() {
    try {
      var el = document.getElementById('remoAnalyticsConsentStatus');
      if (!el) return;
      var fr = isFrench();
      var st = getConsent();
      if (isAdminSession()) {
        el.textContent = fr ? 'Statut : Désactivé automatiquement (session Admin)' : 'Status: Automatically disabled (Admin session)';
      } else if (st === 'granted') {
        el.textContent = fr ? 'Statut actuel : Activé (Google Analytics 4)' : 'Current status: Enabled (Google Analytics 4)';
      } else if (st === 'denied') {
        el.textContent = fr ? 'Statut actuel : Refusé (aucun script d’analyse chargé)' : 'Current status: Declined (no analytics script loaded)';
      } else {
        el.textContent = fr ? 'Statut actuel : En attente de votre choix (désactivé par défaut)' : 'Current status: Not chosen yet (disabled by default)';
      }
    } catch (_) {}
  }

  function removeBanner() {
    var existing = document.getElementById('remoConsentBanner');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function loadGa4() {
    if (gaLoaded || isAdminSession()) return;
    gaLoaded = true;
    window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_title: document.title || 'REMO World',
      page_path: pathname
    });

    // Track 404 routes cleanly to spot broken inbound links
    if (/^404\b/i.test(document.title || '')) {
      trackEvent('page_not_found', { broken_path: pathname });
    }

    // Only fetch remote gtag.js on real HTTP/HTTPS origins
    if (/^https?:$/i.test(window.location.protocol) && !document.getElementById('remoGa4TagScript')) {
      var s = document.createElement('script');
      s.id = 'remoGa4TagScript';
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
      (document.head || document.documentElement).appendChild(s);
    }

    bindPassiveEvents();
  }

  function trackEvent(eventName, params) {
    try {
      if (!eventName || getConsent() !== 'granted' || isAdminSession()) return;
      if (typeof window.gtag === 'function') {
        window.gtag('event', String(eventName), params || {});
      }
    } catch (_) {}
  }

  function bindPassiveEvents() {
    if (passiveBound) return;
    passiveBound = true;

    document.addEventListener('click', function (ev) {
      try {
        if (getConsent() !== 'granted' || isAdminSession()) return;
        var t = ev.target && ev.target.closest ? ev.target.closest('a, button') : null;
        if (!t) return;
        var id = t.id || '';
        var oc = t.getAttribute('onclick') || '';
        var href = t.getAttribute('href') || '';

        if (id === 'btnRadioToggle' || oc.indexOf('openFocusTvModal') !== -1 || href.indexOf('focus-tv.html') !== -1 || href.indexOf('?tv=') !== -1) {
          trackEvent('open_focus_tv', { source_path: pathname });
        } else if (id === 'feedWorldBlitzPill' || oc.indexOf('openWorldBlitzModal') !== -1 || href.indexOf('world-blitz.html') !== -1) {
          trackEvent('open_world_blitz', { source_path: pathname });
        } else if (id === 'feedLiveAppsPill' || oc.indexOf("setFeedMode('html'") !== -1) {
          trackEvent('open_live_apps', { source_path: pathname });
        } else if (oc.indexOf("setFeedMode('duets'") !== -1 || href.indexOf('city-versus.html') !== -1) {
          trackEvent('open_city_duels', { source_path: pathname });
        } else if (oc.indexOf('openStudyRoom') !== -1 || href.indexOf('study-room.html') !== -1 || href.indexOf('open=study') !== -1) {
          trackEvent('open_study_room', { source_path: pathname });
        } else if (oc.indexOf("switchMainView('radar'") !== -1) {
          trackEvent('open_radar_map', { source_path: pathname });
        } else if (t.hasAttribute('data-seo-rbtn')) {
          trackEvent('play_seo_radio', { source_path: pathname });
        } else if (id === 'remoSeoPwaInstallBtn') {
          trackEvent('pwa_install_click', { source_path: pathname });
        } else if (oc.indexOf('setRemoLang(') !== -1) {
          trackEvent('switch_language', { target_lang: t.getAttribute('data-lang') || '' });
        } else if (t.tagName === 'A' && (t.classList.contains('gold') || t.classList.contains('btn-primary')) && (href.indexOf('from=seo') !== -1 || href.indexOf('index.html') !== -1 || href === './' || href === '../')) {
          trackEvent('seo_launch_app', { source_path: pathname, target_href: href.slice(0, 120) });
        }
      } catch (_) {}
    }, true);

    window.addEventListener('appinstalled', function () {
      trackEvent('pwa_installed', { source_path: pathname });
    });
  }

  function grantConsent() {
    safeLsSet(CONSENT_KEY, 'granted');
    removeBanner();
    loadGa4();
    updatePrivacyStatusBadge();
  }

  function denyConsent() {
    safeLsSet(CONSENT_KEY, 'denied');
    window['ga-disable-' + GA_ID] = true;
    expireGaCookies();
    removeBanner();
    updatePrivacyStatusBadge();
  }

  function ensureBannerStyles() {
    if (document.getElementById('remoAnalyticsBannerCss')) return;
    var style = document.createElement('style');
    style.id = 'remoAnalyticsBannerCss';
    style.textContent =
      '#remoConsentBanner{' +
        'position:fixed;left:16px;bottom:16px;z-index:9998;max-width:392px;width:calc(100% - 32px);' +
        'background:rgba(10,16,32,0.95);border:1px solid rgba(56,189,248,0.38);border-radius:16px;' +
        'padding:12px 14px;box-shadow:0 14px 36px rgba(0,0,0,0.58);backdrop-filter:blur(14px);' +
        'color:#e2e8f0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:12.5px;line-height:1.45;' +
        'display:flex;flex-direction:column;gap:10px;animation:remoCbFade 0.24s ease-out;' +
      '}' +
      '@keyframes remoCbFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}' +
      '#remoConsentBanner .rcb-txt{margin:0;color:#cbd5e1;}' +
      '#remoConsentBanner .rcb-txt strong{color:#f8fafc;}' +
      '#remoConsentBanner .rcb-txt a{color:#38bdf8;text-decoration:underline;font-weight:600;}' +
      '#remoConsentBanner .rcb-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;}' +
      '#remoConsentBanner .rcb-btn{border-radius:999px;padding:6px 13px;font-size:12px;font-weight:800;cursor:pointer;border:1px solid transparent;transition:transform 0.15s,opacity 0.15s;}' +
      '#remoConsentBanner .rcb-btn:active{transform:scale(0.97);}' +
      '#remoConsentBanner .rcb-decline{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.18);color:#cbd5e1;}' +
      '#remoConsentBanner .rcb-decline:hover{background:rgba(255,255,255,0.12);color:#fff;}' +
      '#remoConsentBanner .rcb-accept{background:linear-gradient(135deg,#0ea5e9,#38bdf8);color:#05101f;box-shadow:0 4px 14px rgba(56,189,248,0.32);}' +
      '#remoConsentBanner .rcb-accept:hover{opacity:0.94;}' +
      '@media(max-width:680px){' +
        '#remoConsentBanner{left:10px;right:10px;width:auto;max-width:420px;margin:0 auto;bottom:12px;padding:11px 12px;font-size:12px;}' +
        '#remoConsentBanner.has-mob-nav{bottom:78px;}' +
      '}';
    (document.head || document.documentElement).appendChild(style);
  }

  function showConsentBanner(forceOpen) {
    if (!forceOpen && (getConsent() !== null || isAdminSession())) return;
    if (document.getElementById('remoConsentBanner')) return;
    if (!document.body) return;

    ensureBannerStyles();
    var fr = isFrench();
    var hasMobNav = Boolean(document.querySelector('.mobile-bottom-nav'));

    var box = document.createElement('div');
    box.id = 'remoConsentBanner';
    box.className = hasMobNav ? 'has-mob-nav' : '';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', fr ? 'Préférences d’analyse' : 'Analytics preferences');

    var p = document.createElement('p');
    p.className = 'rcb-txt';
    var privacyUrl = getPrivacyHref();
    if (fr) {
      p.innerHTML = '📊 <strong>Analyse de mesure</strong> — Nous utilisons Google Analytics (sans suivi publicitaire) pour améliorer REMO World. <a href="' + privacyUrl + '">Confidentialité</a>';
    } else {
      p.innerHTML = '📊 <strong>Site Analytics</strong> — We use privacy-friendly Google Analytics (no ad trackers) to improve REMO World. <a href="' + privacyUrl + '">Privacy</a>';
    }

    var actions = document.createElement('div');
    actions.className = 'rcb-actions';

    var btnDecline = document.createElement('button');
    btnDecline.type = 'button';
    btnDecline.id = 'remoConsentDeclineBtn';
    btnDecline.className = 'rcb-btn rcb-decline';
    btnDecline.textContent = fr ? 'Refuser' : 'Decline';
    btnDecline.onclick = denyConsent;

    var btnAccept = document.createElement('button');
    btnAccept.type = 'button';
    btnAccept.id = 'remoConsentAcceptBtn';
    btnAccept.className = 'rcb-btn rcb-accept';
    btnAccept.textContent = fr ? 'Accepter' : 'Accept';
    btnAccept.onclick = grantConsent;

    actions.appendChild(btnDecline);
    actions.appendChild(btnAccept);
    box.appendChild(p);
    box.appendChild(actions);
    document.body.appendChild(box);
  }

  // Public API (for privacy.html preferences button & optional custom tracking)
  window.REMO_ANALYTICS = {
    gaId: GA_ID,
    getConsent: getConsent,
    grant: grantConsent,
    deny: denyConsent,
    track: trackEvent,
    reopenBanner: function () { showConsentBanner(true); }
  };

  function boot() {
    updatePrivacyStatusBadge();
    if (isAdminSession()) {
      window['ga-disable-' + GA_ID] = true;
      return;
    }

    var consent = getConsent();
    if (consent === 'granted') {
      loadGa4();
    } else if (consent === 'denied') {
      window['ga-disable-' + GA_ID] = true;
    } else {
      // Delay banner slightly so initial render & LCP remain 100% untouched
      window.setTimeout(function () {
        if (isAdminSession()) {
          window['ga-disable-' + GA_ID] = true;
          return;
        }
        showConsentBanner(false);
      }, 1200);
    }

    // Secondary check after Firebase auth resolves on index.html
    window.setTimeout(function () {
      if (isAdminSession()) {
        window['ga-disable-' + GA_ID] = true;
        removeBanner();
        updatePrivacyStatusBadge();
      }
    }, 2800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
