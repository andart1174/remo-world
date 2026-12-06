#!/usr/bin/env node
/**
 * REMO World Automated Regression & Integrity Suite
 * Run: node scripts/verify-app.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function runSyntaxChecks() {
  const jsFiles = fs.readdirSync(path.join(ROOT, 'js'))
    .filter((f) => f.endsWith('.js'))
    .map((f) => path.join('js', f));
  const nfFiles = fs.readdirSync(path.join(ROOT, 'netlify', 'functions'))
    .filter((f) => f.endsWith('.js'))
    .map((f) => path.join('netlify', 'functions', f));
  jsFiles.push('sw.js', path.join('netlify', 'shared', 'html-vault-core.js'), ...nfFiles);
  for (const rel of jsFiles) {
    execFileSync(process.execPath, ['--check', path.join(ROOT, rel)], { stdio: 'pipe' });
  }
  console.log(`PASS: Syntax check OK across ${jsFiles.length} JS & serverless files.`);
}

function runCssBalanceCheck() {
  const css = read('css/remo-core.css');
  let depth = 0;
  for (const ch of css) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    assert.ok(depth >= 0, 'Negative CSS brace depth');
  }
  assert.strictEqual(depth, 0, `Unbalanced CSS braces: depth=${depth}`);
  console.log('PASS: css/remo-core.css brace balance === 0.');
}

function runVersionAudit() {
  const sw = read('sw.js');
  const idx = read('index.html');
  const adm = read('admin.html');
  const mSw = sw.match(/const\s+CACHE_NAME\s*=\s*['"]remo-pwa-v(\d+)['"]/);
  assert.ok(mSw, 'Missing CACHE_NAME in sw.js');
  const ver = mSw[1];
  const coreAssetPattern = /(?:css\/remo-core\.css|js\/remo-[a-z-]+\.js)\?v=(\d+)/g;
  const badIdx = [...idx.matchAll(coreAssetPattern)].filter((m) => m[1] !== ver).map((m) => m[0]);
  const badAdm = [...adm.matchAll(coreAssetPattern)].filter((m) => m[1] !== ver).map((m) => m[0]);
  const badSw = [...sw.matchAll(coreAssetPattern)].filter((m) => m[1] !== ver).map((m) => m[0]);
  assert.deepStrictEqual(badIdx, [], `Mismatched versions in index.html: ${badIdx}`);
  assert.deepStrictEqual(badAdm, [], `Mismatched versions in admin.html: ${badAdm}`);
  assert.deepStrictEqual(badSw, [], `Mismatched versions in sw.js: ${badSw}`);
  console.log(`PASS: All cache/asset versions synchronized at v=${ver}.`);
}

function runAppLauncherAudit() {
  const idx = read('index.html');
  const comms = read('js/remo-social-comms.js');
  const start = idx.indexOf('id="appLauncherModal"');
  const end = idx.indexOf('id="remoOdysseyModal"') > 0 ? idx.indexOf('id="remoOdysseyModal"') : idx.indexOf('id="gamesHubModal"');
  assert.ok(start > 0 && end > start, 'Missing appLauncherModal block in index.html');
  const block = idx.slice(start, end);
  const onclicks = [...block.matchAll(/onclick="([^"]+)"/g)].map((m) => m[1]);
  const fns = new Set();
  onclicks.forEach((oc) => {
    for (const m of oc.matchAll(/([a-zA-Z0-9_]+)\s*\(/g)) {
      if (m[1] !== 'if') fns.add(m[1]);
    }
  });
  const allJs = fs.readdirSync(path.join(ROOT, 'js'))
    .filter((f) => f.endsWith('.js'))
    .map((f) => read(path.join('js', f)))
    .join('\n');
  const missing = [...fns].filter((fn) => !new RegExp(`(function\\s+${fn}\\b|window\\.${fn}\\s*=)`).test(allJs));
  assert.deepStrictEqual(missing, [], `Missing #appLauncherModal functions: ${missing}`);

  const closeFnMatch = comms.match(/function closeAppLauncherModal\(\)\s*\{[\s\S]*?\n\}/);
  assert.ok(closeFnMatch, 'Missing closeAppLauncherModal');
  assert.ok(!closeFnMatch[0].includes('viewId'), 'closeAppLauncherModal must not reference undefined viewId!');
  console.log(`PASS: #appLauncherModal handlers (${fns.size}) & closeAppLauncherModal clean.`);
}

function runI18nAudit() {
  const i18nSrc = read('js/remo-i18n.js');
  const idx = read('index.html');
  let curLang = 'en';
  const sandbox = {
    window: { dispatchEvent: () => {} },
    CustomEvent: function (t, o) { this.type = t; this.detail = o && o.detail; },
    localStorage: { getItem: () => curLang, setItem: (_k, v) => { curLang = v; } },
    navigator: { language: 'en' },
    document: { querySelectorAll: () => [], getElementById: () => null, documentElement: {} }
  };
  vm.runInNewContext(i18nSrc, sandbox);
  const i18n = sandbox.REMO_I18N || sandbox.window.REMO_I18N;
  const htmlKeys = [...new Set([...idx.matchAll(/data-i18n=["']([^"']+)["']/g)].map((m) => m[1]))];
  i18n.setLang('en');
  const missingEn = htmlKeys.filter((k) => !i18n.t(k) || i18n.t(k) === k);
  i18n.setLang('fr');
  const missingFr = htmlKeys.filter((k) => !i18n.t(k) || i18n.t(k) === k);
  assert.deepStrictEqual(missingEn, [], `Missing EN translations: ${missingEn}`);
  assert.deepStrictEqual(missingFr, [], `Missing FR translations: ${missingFr}`);
  console.log(`PASS: All ${htmlKeys.length} data-i18n keys verified in EN & FR.`);
}

async function runStoreSimulations() {
  const storeSrc = read('js/remo-store.js');
  const ls = {};
  const ss = {};
  let throwQuotaKey = '';
  const sb = {
    console, setTimeout, clearTimeout,
    setInterval: () => 0, clearInterval: () => {},
    window: { addEventListener: () => {}, dispatchEvent: () => {}, location: { search: '' } },
    document: { addEventListener: () => {}, getElementById: () => null },
    navigator: { language: 'en' },
    sessionStorage: {
      getItem: (k) => (k in ss ? ss[k] : null),
      setItem: (k, v) => { ss[k] = String(v); },
      removeItem: (k) => { delete ss[k]; }
    },
    localStorage: {
      get length() { return Object.keys(ls).length; },
      key: (i) => Object.keys(ls)[i] ?? null,
      getItem: (k) => (k in ls ? ls[k] : null),
      setItem: (k, v) => {
        if (throwQuotaKey && k === throwQuotaKey) {
          throwQuotaKey = '';
          const qe = new Error('QuotaExceededError');
          qe.name = 'QuotaExceededError';
          throw qe;
        }
        ls[k] = String(v);
      },
      removeItem: (k) => { delete ls[k]; }
    },
    CustomEvent: function (t, o) { this.type = t; this.detail = o && o.detail; },
    BroadcastChannel: function () { return { postMessage: () => {} }; },
    firebase: null,
    REMO_CITIES: []
  };
  vm.runInNewContext(storeSrc + '; this.__STORE = REMO_STORE;', sb);
  const STORE = sb.__STORE;

  // 1. Auth UID alignment & stale Firebase-session clearing
  STORE._fbAuthResolved = true;
  STORE.fbAuth = { currentUser: { uid: 'abc123', email: 'amd111@gmail.com', emailVerified: true } };
  STORE.state.users = [{ uid: 'u_legacy_999', email: 'amd111@gmail.com', role: 'citizen', name: 'AMD111' }];
  ls[STORE.USER_KEY] = 'u_legacy_999';
  const curU = STORE.getCurrentUser();
  assert.strictEqual(curU.fbUid, 'abc123');
  assert.strictEqual(STORE.getCloudAuthorUid(curU), 'u_fb_abc123', 'authorUid must match u_fb_<fbUid>');

  // If Firebase signs out cleanly after auth resolved, zombie session must be cleared
  STORE.fbAuth = { currentUser: null };
  ls[STORE.USER_KEY] = 'u_fb_abc123';
  STORE.state.users.push({ uid: 'u_fb_abc123', fbUid: 'abc123', role: 'citizen', name: 'Test' });
  assert.strictEqual(STORE.getCurrentUser(), null, 'Signed-out Firebase user must not stay active');

  // 2. syncPostToCloud failure preservation & size guard
  STORE.fbAuth = { currentUser: { uid: 'abc123', email: 'amd111@gmail.com', emailVerified: true } };
  STORE.fbDb = {
    collection: () => ({
      doc: () => ({
        set: async () => {
          const err = new Error('Missing or insufficient permissions');
          err.code = 'permission-denied';
          throw err;
        }
      })
    })
  };
  const failedPost = { id: 'post_fail_1', uid: 'u_legacy_999', createdAt: Date.now() - 60000, caption_en: 'Hello' };
  const syncRes = await STORE.syncPostToCloud(failedPost);
  assert.strictEqual(syncRes.ok, false);
  assert.strictEqual(syncRes.code, 'permission-denied');
  assert.ok(failedPost._cloudSyncError.includes('permission-denied'));

  STORE._ensureCloudPostPaginationState();
  STORE.state.posts = [failedPost];
  STORE._rebuildStatePostsFromCloudMaps(true);
  assert.ok(STORE.state.posts.some((p) => p.id === 'post_fail_1'), 'Unsynced failed post must NOT be silently wiped!');

  const oversizedPost = { id: 'post_big', uid: 'u_fb_abc123', createdAt: Date.now(), mediaUrl: 'x'.repeat(960000) };
  const bigRes = await STORE.syncPostToCloud(oversizedPost);
  assert.strictEqual(bigRes.ok, false);
  assert.strictEqual(bigRes.code, 'doc-too-large');

  // 3. Sort & cursor pagination over 95 mocked cloud docs
  const now = Date.now();
  const dbDocs = [];
  for (let i = 0; i < 95; i++) {
    dbDocs.push({
      id: 'post_' + (100000 - i),
      data: {
        id: 'post_' + (100000 - i),
        uid: 'u1',
        createdAt: now - i * 60000,
        pinned: i === 90,
        boosted: i === 85 || i === 70,
        boostedAt: i === 85 ? now - 5000 : (i === 70 ? now - 20000 : 0),
        boostedUntil: (i === 85 || i === 70) ? now + 3600000 : 0
      }
    });
  }
  STORE.state.posts = [];
  STORE.fbDb = {
    collection: () => ({
      doc: (id) => ({
        get: async () => {
          const hit = dbDocs.find((d) => d.id === id);
          return { exists: Boolean(hit), data: () => (hit ? Object.assign({}, hit.data) : null) };
        }
      }),
      orderBy: () => ({
        startAfter: (cursorDoc) => {
          const startIdx = dbDocs.findIndex((d) => d.id === cursorDoc.id) + 1;
          return {
            limit: (lim) => ({
              get: async () => {
                const slice = dbDocs.slice(startIdx, startIdx + lim);
                const wrapped = slice.map((d) => ({ id: d.id, data: () => Object.assign({}, d.data) }));
                return { empty: wrapped.length === 0, docs: wrapped, forEach: (fn) => wrapped.forEach(fn) };
              }
            })
          };
        }
      })
    })
  };
  dbDocs.slice(0, 40).forEach((d) => STORE._cloudLiveTopPostsMap.set(d.id, Object.assign({}, d.data)));
  STORE._cloudPinnedPostsMap.set(dbDocs[90].id, Object.assign({}, dbDocs[90].data));
  STORE._cloudBoostedPostsMap.set(dbDocs[85].id, Object.assign({}, dbDocs[85].data));
  STORE._cloudBoostedPostsMap.set(dbDocs[70].id, Object.assign({}, dbDocs[70].data));
  STORE._postsLastCursorDoc = { id: dbDocs[39].id };
  STORE.hasMoreCloudPosts = true;
  STORE.loadingOlderCloudPosts = false;
  STORE._rebuildStatePostsFromCloudMaps(true);

  const topIds = Array.from(STORE.state.posts.slice(0, 4).map((p) => p.id));
  assert.strictEqual(JSON.stringify(topIds), JSON.stringify([dbDocs[90].id, dbDocs[85].id, dbDocs[70].id, dbDocs[0].id]));
  await STORE.loadOlderCloudPosts(30);
  await STORE.loadOlderCloudPosts(30);
  assert.strictEqual(STORE.state.posts.length, 95);
  assert.strictEqual(STORE.hasMoreCloudPosts, false);
  STORE._flushLocalSave();
  assert.strictEqual(JSON.parse(ls[STORE.KEY]).posts.length, 80);

  // 4. Verify Before/After & Carousel don't duplicate inline base64 dataUrl into mediaUrl
  const comms = read('js/remo-social-comms.js');
  assert.ok(!comms.includes("mediaType = 'before_after';\n    mediaUrl = mediaUrls[0];"), 'before_after must not blindly duplicate base64 mediaUrl');
  assert.ok(comms.includes("'city_score'"), 'city_score must be in singlePostOrNonFeedReasons');

  // 5. Verify firestore.rules isNotBanned guards missing banned key & syncUserToCloud defaults banned: false
  const rules = read('firestore.rules');
  const bannedGuardMatches = rules.match(/!\('banned'\s+in\s+get\(/g) || [];
  assert.ok(bannedGuardMatches.length >= 2, 'isNotBanned() must check !("banned" in get(...).data) for both uid and u_fb_uid');
  assert.ok(rules.includes('function isSafeId(val)'), 'firestore.rules must enforce isSafeId');
  assert.ok(storeSrc.includes('cleanUser.banned = false;'), 'syncUserToCloud must include banned: false for non-banned citizens');
  const headers = read('_headers');
  assert.ok(headers.includes('/index.html') && headers.includes('/sw.js') && headers.includes('no-cache'), '_headers must configure no-cache for index.html and sw.js');

  // 6. Security & Scalability Phase 1-4 Guarantees
  assert.ok(typeof STORE.waitForAuthReady === 'function', 'REMO_STORE.waitForAuthReady must exist');
  assert.ok(typeof STORE.fetchUserByUid === 'function', 'REMO_STORE.fetchUserByUid must exist');
  assert.ok(typeof STORE.loadFilteredCloudPosts === 'function', 'REMO_STORE.loadFilteredCloudPosts must exist');

  STORE.fbAuth = { currentUser: null };
  const unauthSyncRes = await STORE.syncPostToCloud({ id: 'post_unauth_1', createdAt: Date.now(), caption_en: 'Test' });
  assert.strictEqual(unauthSyncRes.ok, false);
  assert.strictEqual(unauthSyncRes.code, 'auth-not-signed-in', 'syncPostToCloud must fail cleanly with auth-not-signed-in when fbAuth user is missing');

  // Unsynced post must survive _prunePostsForLocalSave even when 90+ posts exist
  STORE.state.posts = [];
  for (let k = 0; k < 85; k++) STORE.state.posts.push({ id: 'post_synced_' + k, createdAt: now - k * 1000 });
  STORE.state.posts.push({ id: 'post_unsynced_tail', _cloudSyncError: 'offline', createdAt: now - 999999 });
  STORE._flushLocalSave();
  const savedAfterPrune = JSON.parse(ls[STORE.KEY]).posts;
  assert.strictEqual(savedAfterPrune.length, 80);
  assert.ok(savedAfterPrune.some((p) => p.id === 'post_unsynced_tail'), '_prunePostsForLocalSave must preserve unsynced posts');

  assert.ok(!comms.includes('allow-same-origin'), 'HTML mini-app iframes must NOT use allow-same-origin!');
  assert.ok(!comms.includes('allow-popups-to-escape-sandbox'), 'HTML mini-app iframes must NOT allow popups to escape sandbox!');
  assert.ok(/sandbox="allow-scripts\b/.test(comms), 'HTML mini-app iframes must isolate games with sandbox="allow-scripts..."');
  assert.ok(comms.includes("await uploadMediaToCloudOrDataUrl(leftImg, 'posts'"), 'city_versus must upload left/right photos through Cloud Storage');

  // 6B. Verify Admin, Economy, Guest UX & City SEO Hardening (P0-P3)
  const idxHtml = read('index.html');
  const admHtml = read('admin.html');
  const admJs = read('js/remo-admin.js');
  const radarJs = read('js/remo-radar-arena.js');
  const redirects = read('_redirects');
  assert.ok(!idxHtml.includes('id="hdrAdminGodBtn"') && !idxHtml.includes('id="hdrAdminOfficeLink"') && !idxHtml.includes('id="adminQuickModal"'), 'index.html must NOT ship static Admin UI controls/modal to visitors');
  assert.ok(!idxHtml.includes('allow-popups-to-escape-sandbox') && !idxHtml.includes('allow-same-origin'), 'index.html iframes must remain strictly sandboxed');
  assert.ok(!admHtml.includes('andart1174@gmail.com') && !idxHtml.includes('andart1174@gmail.com'), 'Public HTML must NOT expose Founder personal Gmail');
  for (const jsName of fs.readdirSync(path.join(ROOT, 'js')).filter((f) => f.endsWith('.js'))) {
    const src = read(path.join('js', jsName));
    assert.ok(!src.includes('andart1174@gmail.com'), `Public js/${jsName} must NOT hardcode plaintext Founder Gmail`);
  }
  assert.ok(admJs.includes('function isAdminSessionUnlocked()') && admJs.includes('if (!isAdminSessionUnlocked())'), 'js/remo-admin.js must gate DOM rendering and actions behind isAdminSessionUnlocked()');
  assert.ok(rules.includes("!('email' in request.resource.data)"), 'firestore.rules must block writing plaintext email to public remo_users');
  assert.ok(rules.includes('match /remo_security_claims/{claimId}'), 'firestore.rules must define private server-only remo_security_claims collection');
  assert.ok(rules.includes('lastCoinWriteAt'), 'firestore.rules must enforce server-clock rate-limiting on user coin writes');
  assert.ok(rules.includes("'customCities', 'cityMayors', 'posts'"), 'firestore.rules must block non-admin writes to customCities, cityMayors, and posts in remo_ecosystem');
  assert.ok(redirects.includes('/firestore.rules') && redirects.includes('404!'), '_redirects must block public download of /firestore.rules');
  assert.ok(redirects.includes('/city/:city') && redirects.includes('/cities/:city.html'), '_redirects must expose clean /city/:city route aliases');
  assert.ok(!radarJs.includes('Demo Teleport'), 'Public Demo Teleport button must be removed from non-admin UI');
  assert.ok(radarJs.includes("uid: 'u_guest_preview'") && radarJs.includes('coins: 0,'), 'Guest Explorer preview coins must sync with header (0 coins)');
  assert.ok(comms.includes('function syncTopBannerPriority()'), 'Single-banner priority manager must exist');
  assert.ok(idxHtml.includes('id="remoMegaphoneBar" style="display:none;"'), 'Megaphone banner must default to display:none to prevent FOUC');
  const mtlCityHtml = read(path.join('cities', 'montreal.html'));
  const parisCityHtml = read(path.join('cities', 'paris.html'));
  assert.ok(mtlCityHtml.includes('https://remoworld.com/img/cities/montreal.jpg'), 'cities/montreal.html must use city-specific og:image');
  assert.ok(parisCityHtml.includes('https://remoworld.com/img/cities/paris.jpg'), 'cities/paris.html must use city-specific og:image');
  assert.ok(idxHtml.slice(idxHtml.indexOf('<body'), idxHtml.lastIndexOf('<noscript>')).includes('href="cities/montreal.html"'), 'index.html must include crawlable city hub links inside <body> outside <noscript>');

  // 6C. Verify Performance (Faza 1), Decluttered UI (Faza 2) & Growth Loops (Faza 3)
  assert.ok(idxHtml.includes('<script defer src="js/remo-social-comms.js?v='), 'Core scripts must load non-blocking with defer');
  assert.ok(!idxHtml.includes('<script src="js/remo-focus-tv.js'), 'Heavy secondary engines must lazy-load via ensureRemoEngineLoaded instead of blocking initial boot');
  assert.ok(comms.includes('function ensureRemoEngineLoaded(') && comms.includes('function scheduleIdleEnginePrefetch('), 'Lazy engine loader + idle prefetch must exist');
  assert.ok(comms.includes('function openRemoDailyChallengeModal') || comms.includes('window.openRemoDailyChallengeModal ='), 'Daily 30s City Challenge modal must exist');
  assert.ok(!comms.includes('openVipInviteWelcomeModal(false);\n          }\n        }, 680);'), 'Unprompted 680ms VIP modal popup must stay disabled on organic visits');
  const cssSrc = read('css/remo-core.css');
  assert.ok(cssSrc.includes('bottom: 174px !important;'), 'Mobile Before/After slider labels must clear the bottom caption overlay');

  // Verify non-admin cannot bypass GeoVault distance via simulated flag
  STORE.fbAuth = { currentUser: { uid: 'citizen1', email: 'citizen@example.com', emailVerified: true } };
  STORE.state.geoVaults = [{ id: 'gv_test_1', cityId: 'montreal', lat: 45.5017, lng: -73.5673, radiusMeters: 350, coinsReward: 250, unlockedBy: [] }];
  const blockedSim = STORE.claimGeoVault('gv_test_1', 48.8566, 2.3522, true);
  assert.strictEqual(blockedSim.success, false, 'Non-admin must NOT unlock GeoVault via isSimulated=true');
  assert.strictEqual(blockedSim.reason, 'too_far', 'Non-admin simulated GeoVault unlock must still enforce real GPS distance');

  const stRules = read('storage.rules');
  assert.ok(stRules.includes('allow create:') && stRules.includes('allow update, delete: if isStorageAdmin();'), 'storage.rules must prevent non-admin overwrite');

  const idxJson = JSON.parse(read('firestore.indexes.json'));
  assert.ok(Array.isArray(idxJson.indexes) && idxJson.indexes.length >= 8, 'firestore.indexes.json must define composite query indexes');

  // 4. Duplicate Admin reconciliation (u_admin_founder 25527 vs Andrei #0002 u_fb_adm123 135) & 4D Cards alias retention
  const deletedDocs = [];
  let syncedFounderDoc = null;
  STORE.fbAuth = { currentUser: { uid: 'adm123', email: 'andart1174@gmail.com', emailVerified: true } };
  STORE.fbDb = {
    collection: (col) => ({
      doc: (id) => ({
        delete: async () => { deletedDocs.push(`${col}/${id}`); },
        set: async (data) => { if (col === 'remo_users' && id === 'u_admin_founder') syncedFounderDoc = data; }
      })
    })
  };
  STORE.state.settings = { adminEmail: 'andart1174@gmail.com', rewards: { signupBonus: 150 } };
  STORE.state.droppedCardsPool = [
    { id: 'c_founder_1', cityId: 'montreal', serial: '0001', ownerUid: 'u_admin_founder', ownerName: 'REMO Founder' },
    { id: 'c_dup_2', cityId: 'paris', serial: '0002', ownerUid: 'u_fb_adm123', ownerName: 'Andrei' }
  ];
  STORE.state.users = [
    {
      uid: 'u_fb_adm123',
      fbUid: 'adm123',
      name: 'Andrei',
      email: 'andart1174@gmail.com',
      role: 'admin',
      passportNum: '0002',
      coins: 135,
      cards: [{ id: 'c_dup_2', cityId: 'paris', serial: '0002', ownerUid: 'u_fb_adm123' }]
    },
    {
      uid: 'u_admin_founder',
      fbUid: '',
      name: 'REMO Founder',
      email: 'andart1174@gmail.com',
      role: 'admin',
      passportNum: '0001',
      coins: 25527,
      cards: [{ id: 'c_founder_1', cityId: 'montreal', serial: '0001', ownerUid: 'u_admin_founder' }]
    }
  ];
  ls[STORE.USER_KEY] = 'u_fb_adm123';
  const reconciled = STORE.ensureGuestOrCitizen('Andrei', 'andart1174@gmail.com', 'montreal', true, 'adm123');
  assert.strictEqual(reconciled.uid, 'u_admin_founder', 'Admin login must reconcile to primary u_admin_founder');
  assert.strictEqual(reconciled.coins, 25527, 'Admin balance 25527 must never be replaced by duplicate 135 balance');
  ls[STORE.USER_KEY] = reconciled.uid;
  assert.strictEqual(STORE.getCurrentUser().uid, 'u_admin_founder');
  assert.strictEqual(STORE.isCurrentUserAdmin(), true, 'isCurrentUserAdmin() must stay true after reconciliation');
  assert.ok(!STORE.state.users.some((x) => x && x.uid === 'u_fb_adm123'), 'Low-balance duplicate Andrei #0002 must be removed from state.users');
  assert.ok(deletedDocs.includes('remo_users/u_fb_adm123'), 'Duplicate doc u_fb_adm123 must be queued for Firestore cleanup');
  const retainedCards = STORE.getUserCards('u_admin_founder');
  assert.strictEqual(retainedCards.length, 2, 'getUserCards(u_admin_founder) must retain both founder and migrated cards');
  await STORE.syncUserToCloud(reconciled);
  assert.ok(syncedFounderDoc && Array.isArray(syncedFounderDoc.cards) && syncedFounderDoc.cards.length >= 2, 'syncUserToCloud must persist user cards array');

  // 5. Avatar preservation across init() and QuotaExceededError inside _flushLocalSave()
  const adminAvatar20k = 'data:image/jpeg;base64,' + 'A'.repeat(20480);
  const thirdPartyHuge = 'data:image/jpeg;base64,' + 'B'.repeat(55000);
  ls['remo_avatar_u_admin_founder'] = adminAvatar20k;
  ls['remo_avatar_u_other_999'] = thirdPartyHuge;
  ls[STORE.USER_KEY] = 'u_admin_founder';
  STORE.init();
  assert.strictEqual(ls['remo_avatar_u_admin_founder'], adminAvatar20k, '20KB Admin avatar must survive REMO_STORE.init()');
  throwQuotaKey = STORE.KEY;
  STORE._flushLocalSave();
  assert.strictEqual(throwQuotaKey, '', 'QuotaExceededError must have triggered during _flushLocalSave() test');
  assert.strictEqual(ls['remo_avatar_u_admin_founder'], adminAvatar20k, '20KB Admin avatar must survive QuotaExceededError inside _flushLocalSave()');
  assert.strictEqual(ls['remo_avatar_u_other_999'], undefined, 'Stale >48KB third-party avatar should be evicted before current/founder avatar');

  // 6D. Verify v172 Firestore loop guard, YouTube Lite Facade & mobile carousel specificity
  let cloudSyncCalls = 0;
  const origSyncToFs = STORE.syncToFirestore;
  STORE.syncToFirestore = function () { cloudSyncCalls++; };
  STORE.fbDb = {};
  ['cloud_settings', 'cloud_users_sync', 'cloud_posts_sync', 'cloud_stories_sync', 'cloud_dms', 'cloud_notifs', 'cloud_tickets', 'private_email_sync', 'init'].forEach((r) => {
    STORE.save(false, r);
  });
  STORE.syncToFirestore = origSyncToFs;
  assert.strictEqual(cloudSyncCalls, 0, 'Cloud-originated save() reasons must NEVER re-trigger syncToFirestore()!');
  assert.ok(comms.includes('function activateExternalVideoFacade('), 'YouTube/Vimeo click-to-play facade must exist');
  assert.ok(cssSrc.includes('#view-feed.active .post-media-wrap img.carousel-slide-img'), 'Mobile carousel contain rule must match #view-feed.active specificity');

  // 6E. Verify v173 Etapa 2 scalability: WebP Storage-first, .get() pagination (no broadcast onSnapshot storms), atomic interactions & Base64 migrator
  assert.ok(storeSrc.includes('supportsCanvasWebp') && storeSrc.includes('public, max-age=31536000, immutable'), 'Image uploader must support WebP + immutable 1-year Cache-Control');
  assert.ok(!storeSrc.includes("collection('remo_posts').orderBy('createdAt', 'desc').limit(40).onSnapshot("), 'Must not keep live top-40 posts broadcast onSnapshot listener');
  assert.ok(!storeSrc.includes("collection('remo_users').limit(250).onSnapshot("), 'Must not keep live 250-user directory broadcast onSnapshot listener');
  assert.ok(typeof STORE.fetchInitialCloudPostsPage === 'function' && typeof STORE.checkForNewerCloudPosts === 'function', 'Paginated .get() feed & delta checker must exist');
  assert.ok(typeof STORE.refreshCloudUsersDirectory === 'function' && typeof STORE.refreshCloudStories === 'function', 'One-shot .get() users directory & stories fetchers must exist');
  assert.ok(typeof STORE._ensurePostMediaOffloadedToStorage === 'function' && typeof STORE.migrateLegacyBase64PostsToStorage === 'function', 'Auto-offload guard & Admin Base64->WebP migrator must exist');
  const fsRulesSrc = read('firestore.rules');
  assert.ok(fsRulesSrc.includes('match /likes/{likeUid}') && fsRulesSrc.includes('match /comments/{commentId}'), 'firestore.rules must define scalable likes & comments subcollections');

  // Simulate atomic likes, comments & tips via FieldValue.arrayUnion / arrayRemove / increment
  const atomicUpdates = [];
  const origFb = sb.firebase;
  sb.firebase = {
    firestore: {
      FieldValue: {
        arrayUnion: (v) => ({ __op: 'arrayUnion', v }),
        arrayRemove: (v) => ({ __op: 'arrayRemove', v }),
        increment: (n) => ({ __op: 'increment', n })
      }
    }
  };
  STORE.fbAuth = { currentUser: { uid: 'cit1' } };
  STORE.fbDb = {
    collection: (col) => ({
      doc: (id) => ({
        update: async (patch) => { atomicUpdates.push({ col, id, patch }); },
        set: async () => { throw new Error('Atomic interaction must NOT overwrite full post via .set()'); }
      })
    })
  };
  const likeRes = await STORE.togglePostLikeInCloud('post_atom_1', 'u_fb_cit1', true);
  assert.strictEqual(likeRes.ok, true, 'togglePostLikeInCloud must succeed');
  assert.strictEqual(likeRes.atomic, true, 'togglePostLikeInCloud must use atomic FieldValue.arrayUnion');
  const cmtRes = await STORE.addPostCommentInCloud('post_atom_1', { id: 'c_1', uid: 'u_fb_cit1', text: 'Super!', authorAvatar: 'data:image/jpeg;base64,' + 'A'.repeat(6000) }, 25);
  assert.strictEqual(cmtRes.ok && cmtRes.atomic, true, 'addPostCommentInCloud must use atomic update');
  const tipRes = await STORE.addPostTipInCloud('post_atom_1', 50);
  assert.strictEqual(tipRes.ok && tipRes.atomic, true, 'addPostTipInCloud must use atomic FieldValue.increment');
  assert.strictEqual(atomicUpdates.length, 3, 'All 3 interactions must emit targeted .update() patches');
  assert.strictEqual(atomicUpdates[0].patch.likes.__op, 'arrayUnion');
  assert.strictEqual(atomicUpdates[1].patch.comments.__op, 'arrayUnion');
  assert.strictEqual(atomicUpdates[1].patch.comments.v.authorAvatar, '', 'Oversized base64 comment avatars must be stripped before Firestore write');
  assert.strictEqual(atomicUpdates[1].patch.tipsTotal.__op, 'increment');
  assert.strictEqual(atomicUpdates[2].patch.tipsTotal.n, 50);
  sb.firebase = origFb;

  // 6F. Verify v174 Admin full paginated hydration (no 18/19 post cap or 150-user cap), race guard & cross-tab preservation
  assert.ok(typeof STORE.refreshAllCloudPostsForAdmin === 'function' && typeof STORE.refreshAllCloudUsersForAdmin === 'function', 'Admin full paginated cloud loaders must exist');
  assert.ok(admJs.includes('adminHydrateFullCloudData(') && admJs.includes('refreshAllCloudPostsForAdmin') && admJs.includes('refreshAllCloudUsersForAdmin'), 'js/remo-admin.js must hydrate full cloud posts & citizens on Admin unlock');

  // Simulate 95 cloud posts (including 1 legacy doc lacking embedded .id) & 310 user docs (300 real + 10 guests)
  const adminPostsDocs = [];
  for (let i = 0; i < 95; i++) {
    const docId = 'adm_post_' + String(1000 - i);
    const dataObj = { uid: 'u_fb_1', createdAt: now - i * 10000, pinned: i === 92 };
    if (i !== 50) dataObj.id = docId; // verify fallback cp.id = doc.id
    adminPostsDocs.push({ id: docId, data: () => Object.assign({}, dataObj) });
  }
  const adminUsersDocs = [];
  for (let i = 0; i < 310; i++) {
    const isGuest = i >= 300;
    const uid = isGuest ? ('u_guest_' + i) : ('u_fb_real_' + String(i).padStart(4, '0'));
    adminUsersDocs.push({
      id: uid,
      data: () => ({
        uid,
        fbUid: isGuest ? '' : ('fb_' + i),
        name: isGuest ? ('Guest ' + i) : ('Citizen_' + i),
        role: isGuest ? 'guest' : 'citizen',
        passportNum: isGuest ? '0000' : String(i + 1).padStart(4, '0'),
        coins: 150
      })
    });
  }
  const makePagedQuery = (docsArr) => {
    const build = (startIdx) => ({
      doc: () => ({ set: async () => {}, update: async () => {}, delete: async () => {} }),
      orderBy: () => build(startIdx),
      where: () => ({ limit: () => ({ get: async () => ({ empty: true, docs: [], forEach: () => {} }) }) }),
      startAfter: (cursorDoc) => {
        const idx = docsArr.findIndex((d) => d.id === cursorDoc.id);
        return build(idx >= 0 ? idx + 1 : docsArr.length);
      },
      limit: (lim) => ({
        get: async () => {
          const slice = docsArr.slice(startIdx, startIdx + lim);
          return { empty: slice.length === 0, size: slice.length, docs: slice, forEach: (fn) => slice.forEach(fn) };
        }
      }),
      get: async () => ({ empty: docsArr.length === 0, size: docsArr.length, docs: docsArr, forEach: (fn) => docsArr.forEach(fn) })
    });
    return build(0);
  };
  STORE.fbAuth = { currentUser: { uid: 'adm123', email: 'andart1174@gmail.com', emailVerified: true } };
  STORE.deletedPostIds = new Set();
  STORE.deletedUserIds = new Set();
  STORE._adminFullPostsHydrated = false;
  STORE._adminFullUsersHydrated = false;
  STORE.state.posts = [];
  STORE.state.users = [];
  STORE.fbDb = {
    collection: (col) => {
      if (col === 'remo_posts') return makePagedQuery(adminPostsDocs);
      if (col === 'remo_users') return makePagedQuery(adminUsersDocs);
      return {
        doc: () => ({ set: async () => {}, update: async () => {}, delete: async () => {} }),
        limit: () => ({ get: async () => ({ empty: true, docs: [], forEach: () => {} }) })
      };
    }
  };
  const postsAdmRes = await STORE.refreshAllCloudPostsForAdmin({ force: true, batchSize: 30 });
  assert.strictEqual(postsAdmRes.ok, true);
  assert.strictEqual(postsAdmRes.count, 95, 'refreshAllCloudPostsForAdmin must hydrate all 95 posts (not cap at 18/19)');
  assert.strictEqual(STORE.state.posts.length, 95);
  assert.strictEqual(STORE.cloudTotalPostsCount, 95);
  assert.strictEqual(STORE._adminFullPostsHydrated, true);
  // Stale initial 18-post page fetch must NOT overwrite already-hydrated Admin posts
  const raceIgnored = await STORE.fetchInitialCloudPostsPage(18);
  assert.strictEqual(raceIgnored, false);
  assert.strictEqual(STORE.state.posts.length, 95);

  const usersAdmRes = await STORE.refreshAllCloudUsersForAdmin({ force: true, batchSize: 120 });
  assert.strictEqual(usersAdmRes.ok, true);
  assert.strictEqual(usersAdmRes.count, 300, 'refreshAllCloudUsersForAdmin must paginate past 150 and filter out guest accounts');
  assert.strictEqual(STORE.cloudTotalUsersCount, 300);
  assert.strictEqual(STORE._adminFullUsersHydrated, true);

  // Cross-tab reloadFromDisk must preserve all 95 in-memory posts (sorted) and 300 users even if another tab wrote only 18/150
  ls[STORE.KEY] = JSON.stringify({
    posts: STORE.state.posts.slice(0, 18),
    users: STORE.state.users.slice(0, 150),
    auctions: [],
    duels: []
  });
  STORE.reloadFromDisk();
  assert.strictEqual(STORE.state.posts.length, 95, 'reloadFromDisk must retain full in-memory posts across tabs');
  assert.strictEqual(STORE.state.posts[0].id, adminPostsDocs[92].id, 'reloadFromDisk must keep pinned/newest sort order');
  assert.strictEqual(STORE.state.users.length, 300, 'reloadFromDisk must retain full in-memory users across tabs');

  // 6. Verify startFirestoreSync queries remo_users WITHOUT orderBy('lastSeenAt') that excludes legacy docs
  const usersQueryMatch = storeSrc.match(/this\.fbDb\.collection\('remo_users'\)([^\n;]+)/);
  assert.ok(usersQueryMatch, 'Must find remo_users query in js/remo-store.js');
  assert.ok(!usersQueryMatch[1].includes("orderBy('lastSeenAt'"), 'remo_users query must NOT filter/orderBy lastSeenAt so legacy u_admin_founder is never excluded');

  console.log('PASS: REMO_STORE auth alignment, Admin reconciliation, 4D cards, avatar retention & scalability checks verified.');
}

function runCleanStageLayoutAudit() {
  const idx = read('index.html');
  const css = read('css/remo-core.css');
  const comms = read('js/remo-social-comms.js');

  const requiredDomIds = [
    'remoWelcomeHeroStrip', 'livePresenceStrip', 'feedCitySpotlightBar', 'worldSpotlightBar',
    'feedModeChips', 'moreFeedFiltersWrap', 'cleanFeedPulseToggle', 'wspotMiniNum1Btn',
    'rightCityCupList', 'rightQuickWarBox', 'rightPromoInput', 'remoPostsGrid',
    'desktopStageRail', 'desktopFeedModeSwitch', 'mobileFeedSearchDrawer', 'remoQuickGuideModal',
    'cleanFeedOnlineDrawer', 'cleanFeedPulseDrawer', 'stageOnboardingHint'
  ];
  for (const id of requiredDomIds) {
    assert.ok(idx.includes(`id="${id}"`), `Missing preserved/stage DOM id="${id}" in index.html`);
  }

  const requiredWindowFns = [
    'setDesktopFeedMode', 'setDesktopRightTab', 'toggleDesktopRightRail',
    'toggleFeedPresenceDrawer', 'toggleMobileFeedSearchBar', 'clearAndCloseMobileSearch',
    'handleFeedSearchInput', 'openRemoQuickGuideModal', 'closeRemoQuickGuideModal',
    'dismissStageOnboardingHint', 'stepDesktopStagePost', 'syncDesktopStageRail',
    'syncDesktopStageLayoutUI', 'toggleTkCaptionExpand', 'toggleTkWidgetTray'
  ];
  for (const fn of requiredWindowFns) {
    assert.ok(new RegExp(`function\\s+${fn}\\b`).test(comms), `Missing function ${fn} in js/remo-social-comms.js`);
    assert.ok(comms.includes(`window.${fn} =`), `Missing window.${fn} export in js/remo-social-comms.js`);
  }

  assert.ok(css.includes('body.desktop-stage-active'), 'Missing desktop-stage-active styles in css/remo-core.css');
  assert.ok(css.includes('#view-feed.active .tiktok-overlay-info'), 'Missing restored mobile .tiktok-overlay-info styles');
  assert.ok(!css.includes('.filter-row::-webkit-scrollbar {\n    display: block !important;'), 'Desktop filter-row must keep scrollbars hidden');
  assert.ok(!/\#view-feed\.active\s+\#moreFeedFiltersWrap\s*\{\s*display:\s*none\s*!important;/i.test(css), 'Mobile #moreFeedFiltersWrap must not be hardcoded display:none !important');
  assert.ok(css.includes('justify-content: flex-start !important;') && css.includes('touch-action: pan-x !important;'), 'Missing mobile horizontal scroll & flex-start header-right rules');
  assert.ok(css.includes('overflow-y: auto !important;') && css.includes('backdrop-filter: none !important;'), 'Missing mobile modal scroll & GPU backdrop-filter safety rules');
  assert.ok(comms.includes('window.closeTopFeedDrawers =') && comms.includes("pointer: coarse"), 'Missing closeTopFeedDrawers & touch scroll guard');
  assert.ok(comms.includes('class="tiktok-overlay-info"') && comms.includes('class="sheet-quick-tools-grid"'), 'Missing clean card overlay & sheet quick tools');

  console.log(`PASS: Clean Stage & Mobile TikTok UI layout (${requiredDomIds.length} IDs, ${requiredWindowFns.length} window handlers) verified.`);
}

async function runPhase1To5HardeningAudit() {
  // Phase 1: Security & Audio Lock
  const core = require(path.join(ROOT, 'netlify', 'shared', 'html-vault-core.js'));
  assert.strictEqual(core.isAllowedHost('remoworld.com'), true, 'remoworld.com must be allowed');
  assert.strictEqual(core.isAllowedHost('evil.netlify.app'), false, 'Wildcard .netlify.app must be blocked');
  const stFn = require(path.join(ROOT, 'netlify', 'functions', 'support-ticket.js'));
  const stRej = await stFn.handler({ httpMethod: 'POST', headers: { origin: 'https://evil.netlify.app' }, body: '{}' });
  assert.strictEqual(stRej.statusCode, 403, 'support-ticket.js must block unauthorized origins');

  const redir = read('_redirects');
  assert.ok(redir.includes('/promo-kit/*') && redir.includes('404!'), '_redirects must block /promo-kit/*');
  const fbJson = JSON.parse(read('firebase.json'));
  assert.ok(fbJson.hosting.ignore.includes('promo-kit/**'), 'firebase.json must ignore promo-kit/**');
  const sw = read('sw.js');
  assert.ok(sw.includes('/audio/') && sw.includes('.rem'), 'sw.js must never cache protected /audio/ or .rem streams');
  const rules = read('firestore.rules');
  assert.ok(rules.includes('function isVerifiedUser()'), 'firestore.rules must define isVerifiedUser()');
  assert.ok(rules.includes('match /remo_analytics_daily/{dayId}'), 'firestore.rules must gate remo_analytics_daily');
  assert.ok(!rules.includes('!isOwner(userId) &&'), 'firestore.rules must not allow third-party coin printing');
  const srules = read('storage.rules');
  assert.ok(srules.includes('match /remo_global_sync/{allPaths=**}'), 'storage.rules must lock remo_global_sync to Admin');

  // Phase 2: PC vs Mobile Sync & Responsive Admin CSS
  const admCss = read('css/remo-admin.css');
  let depth = 0;
  for (const ch of admCss) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    assert.ok(depth >= 0, 'Negative CSS brace depth in remo-admin.css');
  }
  assert.strictEqual(depth, 0, 'Unbalanced braces in css/remo-admin.css');
  assert.ok(admCss.includes('grid-template-columns: minmax(0, 1fr);'), 'css/remo-admin.css must fix mobile horizontal overflow');
  const storeSrc = read('js/remo-store.js');
  assert.ok(storeSrc.includes('async syncCardToCloud(') && storeSrc.includes('async refreshCloudCardsPool('), 'remo-store.js must sync 4D cards via remo_cards');
  assert.ok(storeSrc.includes('function ensureFirebaseStorageSdk('), 'remo-store.js must lazy-load Firebase Storage SDK');

  // Phase 3: Broken Links & Clean UX
  const anthemsEn = read('city-anthems.html');
  assert.ok(!anthemsEn.includes('href="?tv='), 'city-anthems.html must NOT have broken relative href="?tv=');
  const idxHtml = read('index.html');
  assert.ok(!idxHtml.includes('firebase-storage-compat.js'), 'index.html should lazy-load firebase-storage-compat.js on demand');
  assert.ok(idxHtml.includes('enterUnverifiedCitizenSession()'), 'index.html must offer smooth mobile onboarding');

  // Phase 5: Dual Cookie-Free Analytics
  const beaconFn = require(path.join(ROOT, 'netlify', 'functions', 'remo-beacon.js'));
  const bUnauth = await beaconFn.handler({ httpMethod: 'GET', headers: { origin: 'https://remoworld.com' } });
  assert.strictEqual(bUnauth.statusCode, 401, 'remo-beacon.js GET stats must require Admin Bearer token');
  const bEvil = await beaconFn.handler({ httpMethod: 'POST', headers: { origin: 'https://evil.netlify.app' }, body: '{}' });
  assert.strictEqual(bEvil.statusCode, 403, 'remo-beacon.js POST must reject unauthorized origins');
  const analyticsJs = read('js/remo-analytics.js');
  assert.ok(analyticsJs.includes('sendAnonymousBeacon') && analyticsJs.includes('static.cloudflareinsights.com/beacon.min.js'), 'remo-analytics.js must include both internal cookie-free pulse & Cloudflare Web Analytics');

  console.log('PASS: Phase 1–5 Security, PC=Mobile Sync, Clean Links, Speed & Dual Cookie-Free Analytics verified.');
}

(async () => {
  runSyntaxChecks();
  runCssBalanceCheck();
  runVersionAudit();
  runAppLauncherAudit();
  runI18nAudit();
  runCleanStageLayoutAudit();
  await runStoreSimulations();
  await runPhase1To5HardeningAudit();
  console.log('ALL REGRESSION CHECKS PASSED.');
})().catch((err) => {
  console.error('VERIFICATION FAILED:', err);
  process.exit(1);
});
