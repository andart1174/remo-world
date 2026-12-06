/* ════════════════════════════════════════════════════════════════════
   🎹 REMO ORIGINAL RADIO ENGINE 3.0 — 100% Copyright-Free Audio Studio
   - 12 Studio-Crafted REMO Original Soundscape & Music Channels (Zero External Servers)
   - 24 City-Matched Original Soundscapes (Focus TV & Weather-Adaptive Tuning)
   - Official REMO Live 24/7 Audio Playlist (Admin-Only MP3/Audio Uploads via Firebase)
   - Private Admin-Only FM Bookmarks (Stored strictly in Admin-protected Firestore doc)
   - Listen-to-Earn, Smart 20% Audio Ducking, CarPlay/MediaSession & Weekly City Jukebox
   - Strict Bilingual (EN / FR Only) · Zero Third-Party Radio URLs in Public Code
   ════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const L2E_MAX_DAILY_COINS = 30;
  const L2E_COINS_PER_CYCLE = 5;
  const L2E_SECONDS_PER_CYCLE = 600;
  const ADMIN_PRIVATE_CACHE_KEY = 'remo_admin_private_fm_v1';

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function _lang() {
    return (window.REMO_I18N && window.REMO_I18N.getLang) ? window.REMO_I18N.getLang() : 'en';
  }

  function _isAdmin() {
    try {
      return Boolean(
        window.REMO_STORE &&
        ((typeof window.REMO_STORE.isAdminUnlocked === 'function' && window.REMO_STORE.isAdminUnlocked()) ||
         (typeof window.REMO_STORE.isCurrentUserAdmin === 'function' && window.REMO_STORE.isCurrentUserAdmin()))
      );
    } catch (_) {
      return false;
    }
  }

  function _getDb() {
    try {
      if (window.REMO_STORE && window.REMO_STORE.fbDb) return window.REMO_STORE.fbDb;
      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length && firebase.firestore) {
        return firebase.firestore();
      }
    } catch (_) {}
    return null;
  }

  function _getStorage() {
    try {
      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length && firebase.storage) {
        return firebase.storage();
      }
    } catch (_) {}
    return null;
  }

  async function _getAdminIdToken() {
    try {
      const auth = (window.REMO_STORE && window.REMO_STORE.fbAuth) ||
        (typeof firebase !== 'undefined' && firebase.auth && firebase.auth());
      const u = auth && auth.currentUser;
      if (u && typeof u.getIdToken === 'function') {
        return await u.getIdToken();
      }
    } catch (_) {}
    return '';
  }

  const RADIO_API_URL = '/.netlify/functions/remo-radio-admin';
  function _canUseRadioApi() {
    return typeof fetch === 'function' && typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol);
  }

  function _radioFlagHtml(iconOrObj, fallback, w, h) {
    if (window.REMO_FLAGS && typeof window.REMO_FLAGS.renderFlagOrIconHtml === 'function') {
      return window.REMO_FLAGS.renderFlagOrIconHtml(iconOrObj, fallback, w, h);
    }
    if (iconOrObj && typeof iconOrObj === 'object') {
      return escHtml(iconOrObj.flag || iconOrObj.icon || fallback || '🎹');
    }
    return escHtml(iconOrObj || fallback || '🎹');
  }

  // Fallback original channel list in case remo-ambient-lite.js hasn't loaded yet
  const FALLBACK_CHANNELS = [
    {
      id: 'remo_midnight_lofi',
      icon: '☕',
      badge: 'LOFI STUDY',
      name_en: 'REMO Midnight Lo-Fi',
      name_fr: 'REMO Lo-Fi de Minuit',
      desc_en: 'Warm Rhodes chords, soft vinyl dust & mellow study beats',
      desc_fr: 'Accords Rhodes chaleureux, grain vinyle & beats d’étude doux'
    }
  ];

  function buildOriginalStations() {
    const raw = (window.REMO_AMBIENT && Array.isArray(window.REMO_AMBIENT.channels) && window.REMO_AMBIENT.channels.length)
      ? window.REMO_AMBIENT.channels
      : FALLBACK_CHANNELS;
    return raw.map((ch) => ({
      id: ch.id,
      category: 'vibe',
      kind: 'synth',
      synthId: ch.id,
      name: ch.name_en,
      name_en: ch.name_en,
      name_fr: ch.name_fr,
      desc_en: ch.desc_en,
      desc_fr: ch.desc_fr,
      icon: ch.icon || '🎹',
      badge: ch.badge || 'REMO ORIGINAL',
      cityId: null
    }));
  }

  // ── 24 STREAM-ONLY PROTECTED CITY SIGNATURE ANTHEMS (REMOANT1 XOR -> Web Audio RAM) ──
  const CITY_ANTHEM_CATALOG = {
    montreal:   { en: 'Montréal · Midnight Mont-Royal (Anthem)',       fr: 'Montréal · Minuit au Mont-Royal (Hymne)',         den: 'Warm Rhodes, Felt Piano & real Québec Chickadee, Common Loon, Hermit Thrush & Barred Owl',     dfr: 'Rhodes, piano feutré & vrais oiseaux du Québec : Mésange, Plongeon huard, Grive et Chouette' },
    chisinau:   { en: 'Chișinău · Valea Morilor Doina (Anthem)',       fr: 'Chișinău · Doina de Valea Morilor (Hymne)',       den: 'Moldovan Doina Strings, Felt Piano & real Nightingale, Blackbird, Skylark & Tree Frogs',       dfr: 'Cordes Doina moldaves, piano feutré & vrais Rossignol, Merle noir, Alouette et Rainettes' },
    tokyo:      { en: 'Tokyo · Midnight Shibuya Garden (Anthem)',      fr: 'Tokyo · Jardin Nocturne de Shibuya (Hymne)',      den: 'Plucked Koto, Analog Juno Synthwave & real Japanese Uguisu, Evening Cicadas & Cranes',         dfr: 'Koto pincé, synthwave Juno & vrais Uguisu japonais, Cigales du soir et Grues en vol' },
    bucharest:  { en: 'Bucharest · Carpathian Dusk (Anthem)',          fr: 'Bucarest · Crépuscule des Carpates (Hymne)',      den: 'Carpathian Strings, Concert Harp & real Skylark, Nightingale, Blackbird & Tawny Owl',          dfr: 'Cordes des Carpates, harpe & vrais Alouette, Rossignol, Merle noir et Chouette hulotte' },
    paris:      { en: 'Paris · Jardin du Luxembourg (Anthem)',         fr: 'Paris · Jardin du Luxembourg (Hymne)',            den: 'French Rhodes, Nylon Guitar & real Eurasian Blackbird, Nightingale, Robin & City Dove',        dfr: 'Rhodes parisien, guitare nylon & vrais Merle noir, Rossignol, Rouge-gorge et Colombe' },
    newyork:    { en: 'New York · Central Park Midnight (Anthem)',     fr: 'New York · Minuit à Central Park (Hymne)',        den: 'Smoky Jazz Rhodes, Upright Bass & real Wood Thrush, Red-tailed Hawk & Northern Cardinal',      dfr: 'Rhodes jazz, contrebasse & vrais Grive des bois, Buse à queue rousse et Cardinal rouge' },
    london:     { en: 'London · Rainy Hyde Park (Anthem)',             fr: 'Londres · Hyde Park sous la Pluie (Hymne)',       den: 'Intimate Felt Piano, Velvet Strings & real European Robin, Blackbird & Tawny Owl',             dfr: 'Piano feutré, cordes & vrais Rouge-gorge, Merle noir, Rossignol et Chouette hulotte' },
    rome:       { en: 'Rome · Golden Villa Borghese (Anthem)',         fr: 'Rome · Villa Borghèse Dorée (Hymne)',             den: 'Mediterranean Harp, Cinematic Strings & real Nightingale, Summer Cicadas & Sea Gulls',         dfr: 'Harpe méditerranéenne, cordes & vrais Rossignol, Cigales d’été, Merle noir et Goélands' },
    dubai:      { en: 'Dubai · Golden Desert Oasis (Anthem)',          fr: 'Dubaï · Oasis Dorée du Désert (Hymne)',           den: 'Plucked Arabian Oud, Concert Harp & real Soaring Hawk, Oasis Songbirds & Cicadas',             dfr: 'Oud oriental pincé, harpe & vrais Faucon, Oiseaux d’oasis, Colombe et Cigales du désert' },
    miami:      { en: 'Miami · Ocean Drive Sunset (Anthem)',           fr: 'Miami · Coucher de Soleil Ocean Drive (Hymne)',   den: 'Sunset Synthwave, Rhodes & real Atlantic Humpback & Orca Whales, Sea Gulls & Cardinal',        dfr: 'Synthwave crépusculaire, Rhodes & vraies Baleines à bosse, Orques, Goélands et Cardinal' },
    barcelona:  { en: 'Barcelona · Barceloneta Sunset (Anthem)',       fr: 'Barcelone · Coucher à Barceloneta (Hymne)',       den: 'Spanish Nylon Guitar, Warm Rhodes & real Mediterranean Sea Gulls, Cicadas & Nightingale',      dfr: 'Guitare nylon espagnole, Rhodes & vrais Goélands méditerranéens, Cigales et Rossignol' },
    toronto:    { en: 'Toronto · Lake Ontario Dawn (Anthem)',          fr: 'Toronto · Aube sur le Lac Ontario (Hymne)',       den: 'Morning Felt Piano, Rhodes & real Northern Cardinal, Common Loon & Wood Thrush',               dfr: 'Piano feutré matinal, Rhodes & vrais Cardinal rouge, Plongeon huard et Grive des bois' },
    monaco:     { en: 'Monaco · Riviera Twilight (Anthem)',            fr: 'Monaco · Crépuscule sur la Riviera (Hymne)',      den: 'Riviera Concert Harp, Strings & real Sea Gulls, Summer Cicadas, Whales & Nightingale',         dfr: 'Harpe de la Riviera, cordes & vrais Goélands, Cigales d’été, Baleines et Rossignol' },
    losangeles: { en: 'Los Angeles · Pacific Canyon Gold (Anthem)',    fr: 'Los Angeles · Or du Canyon Pacifique (Hymne)',    den: 'California Synthwave, Nylon Guitar & real Red-tailed Hawk, Pacific Whales & Hermit Thrush',    dfr: 'Synthwave californienne, guitare nylon & vrais Buse, Baleines du Pacifique et Grive' },
    seoul:      { en: 'Seoul · Han River Midnight (Anthem)',           fr: 'Séoul · Minuit sur le Fleuve Han (Hymne)',        den: 'Plucked Koto, Soft Rhodes Lo-Fi & real Korean Magpie, Evening Cicadas, Uguisu & Cranes',       dfr: 'Koto pincé, Rhodes Lo-Fi & vrais Pie, Cigales du soir, Uguisu et Grues' },
    geneva:     { en: 'Geneva · Lake Léman Crystal Dawn (Anthem)',     fr: 'Genève · Aube sur le Léman (Hymne)',              den: 'Alpine Concert Harp, Felt Piano & real Blackbird, Skylark, Nightingale & Tree Frogs',          dfr: 'Harpe alpine, piano feutré & vrais Merle noir, Alouette, Rossignol et Rainettes' },
    singapore:  { en: 'Singapore · Gardens by the Bay (Anthem)',       fr: 'Singapour · Gardens by the Bay (Hymne)',          den: 'Tropical Concert Harp, Koto Sparkle & real Rainforest Cicadas, Songbirds & Tree Frogs',        dfr: 'Harpe tropicale, Koto & vraies Cigales équatoriales, Oiseaux chanteurs et Rainettes' },
    sydney:     { en: 'Sydney · Harbour Sunrise (Anthem)',             fr: 'Sydney · Lever de Soleil sur la Baie (Hymne)',    den: 'Oceanic Harp, Felt Piano & real Laughing Kookaburra, Humpback, Blue & Orca Whales',            dfr: 'Harpe océanique, piano feutré & vrais Kookaburra rieur, Baleines bleues et à bosse' },
    rio:        { en: 'Rio · Tijuca Bossa Sunset (Anthem)',            fr: 'Rio · Bossa de Tijuca au Crépuscule (Hymne)',     den: 'Authentic Bossa Nylon Guitar, Rhodes & real Brazilian Sabiá-laranjeira & Rainforest Life',     dfr: 'Guitare nylon Bossa Nova, Rhodes & vrais Sabiá brésilien, Cigales et Rainettes' },
    istanbul:   { en: 'Istanbul · Bosphorus Golden Dusk (Anthem)',     fr: 'Istanbul · Crépuscule du Bosphore (Hymne)',       den: 'Bosphorus Plucked Oud, Strings & real Istanbul Cat Purr, Sea Gulls, Cicadas & Nightingale',    dfr: 'Oud du Bosphore, cordes & vrais Ronronnement de chat d’Istanbul, Goélands et Rossignol' },
    berlin:     { en: 'Berlin · Tiergarten Nocturne (Anthem)',         fr: 'Berlin · Nocturne du Tiergarten (Hymne)',         den: 'Midnight Analog Synthwave, Felt Piano & real Tiergarten Nightingale, Blackbird & Owl',         dfr: 'Synthwave nocturne, piano feutré & vrais Rossignol du Tiergarten, Merle noir et Chouette' },
    amsterdam:  { en: 'Amsterdam · Morning Canals (Anthem)',           fr: 'Amsterdam · Matin sur les Canaux (Hymne)',        den: 'Warm Rhodes, Nylon Guitar & real European Robin, Canal Gulls, Blackbird & Skylark',            dfr: 'Rhodes, guitare nylon & vrais Rouge-gorge, Goélands des canaux, Merle noir et Alouette' },
    lisbon:     { en: 'Lisbon · Alfama Fado Twilight (Anthem)',        fr: 'Lisbonne · Crépuscule Fado d’Alfama (Hymne)',     den: 'Fado Nylon Guitar, Bowed Cello & real Atlantic Sea Gulls, Alfama Nightingale & Cicadas',       dfr: 'Guitare nylon Fado, violoncelle & vrais Goélands atlantiques, Rossignol et Cigales' },
    cairo:      { en: 'Cairo · Nile Golden Horizon (Anthem)',          fr: 'Le Caire · Horizon Doré du Nil (Hymne)',          den: 'Egyptian Oud, Bowed Strings & real Nile Songbirds, African Elephant Rumble & Desert Hawk',     dfr: 'Oud égyptien, cordes & vrais Oiseaux du Nil, Éléphant d’Afrique, Faucon et Cigales' }
  };

  function _anthemHash32(cityId) {
    let h = 0x811c9dc5;
    for (let i = 0; i < cityId.length; i++) {
      h ^= cityId.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  function _unmaskAnthemStream(rawBuf, cityId) {
    const bytes = new Uint8Array(rawBuf);
    if (bytes.length < 16) throw new Error('Invalid protected stream');
    const magic = 'REMOANT1';
    for (let m = 0; m < 8; m++) {
      if (bytes[m] !== magic.charCodeAt(m)) throw new Error('Stream signature mismatch');
    }
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const salt = dv.getUint32(8, true);
    let s = ((salt ^ _anthemHash32(cityId) ^ 0xA5C3F197) >>> 0) || 0x20260420;
    const payloadLen = bytes.length - 12;
    const out = new Uint8Array(payloadLen);
    let i = 0;
    while (i + 4 <= payloadLen) {
      s ^= (s << 13) >>> 0;
      s ^= (s >>> 17) >>> 0;
      s ^= (s << 5) >>> 0;
      const k = s >>> 0;
      out[i]     = bytes[12 + i]     ^ (k & 0xff);
      out[i + 1] = bytes[12 + i + 1] ^ ((k >>> 8) & 0xff);
      out[i + 2] = bytes[12 + i + 2] ^ ((k >>> 16) & 0xff);
      out[i + 3] = bytes[12 + i + 3] ^ ((k >>> 24) & 0xff);
      i += 4;
    }
    if (i < payloadLen) {
      s ^= (s << 13) >>> 0;
      s ^= (s >>> 17) >>> 0;
      s ^= (s << 5) >>> 0;
      const k2 = s >>> 0;
      for (let j = 0; i + j < payloadLen; j++) {
        out[i + j] = bytes[12 + i + j] ^ ((k2 >>> (j * 8)) & 0xff);
      }
    }
    return out.buffer;
  }

  function buildCityAnthemStations() {
    const cities = (typeof window.getRemoCities === 'function') ? window.getRemoCities() : [];
    const byId = new Map();
    cities.forEach((c) => { if (c && c.id) byId.set(String(c.id).toLowerCase(), c); });
    const out = [];
    Object.keys(CITY_ANTHEM_CATALOG).forEach((cid) => {
      const meta = CITY_ANTHEM_CATALOG[cid];
      const c = byId.get(cid) || {};
      out.push({
        id: 'city_anthem_' + cid,
        category: 'city',
        kind: 'city_anthem',
        anthemCityId: cid,
        name: `🎼 ${meta.en}`,
        name_en: `🎼 ${meta.en}`,
        name_fr: `🎼 ${meta.fr}`,
        desc_en: `${meta.den} · 100% REMO Protected Stream`,
        desc_fr: `${meta.dfr} · Streaming Protégé 100% REMO`,
        icon: c.flag || '🎼',
        flag: c.flag || '🎼',
        badge: 'ANTHEM · REAL WILDLIFE',
        cityId: cid
      });
    });
    return out;
  }

  function buildCitySoundscapeStations() {
    const map = (window.REMO_AMBIENT && window.REMO_AMBIENT.cityMap) || {};
    const cities = (typeof window.getRemoCities === 'function') ? window.getRemoCities() : [];
    const out = [];
    cities.forEach((c) => {
      if (!c || !c.id) return;
      const cid = String(c.id).toLowerCase();
      const chIds = map[cid] || ['remo_midnight_lofi', 'remo_deep_focus'];
      const primary = (window.REMO_AMBIENT && window.REMO_AMBIENT.getChannel)
        ? window.REMO_AMBIENT.getChannel(chIds[0])
        : FALLBACK_CHANNELS[0];
      const nameEn = c.name_en || cid;
      const nameFr = c.name_fr || nameEn;
      out.push({
        id: 'city_vibe_' + cid,
        category: 'city',
        kind: 'synth',
        synthId: primary.id,
        name: `${nameEn} · ${primary.name_en}`,
        name_en: `${nameEn} · ${primary.name_en}`,
        name_fr: `${nameFr} · ${primary.name_fr}`,
        desc_en: `${nameEn} Original Soundscape · ${primary.desc_en}`,
        desc_fr: `Ambiance Originale ${nameFr} · ${primary.desc_fr}`,
        icon: c.flag || primary.icon || '🌍',
        flag: c.flag || '🌍',
        badge: primary.badge || 'CITY VIBE',
        cityId: cid
      });
    });
    return out;
  }

  class RemoRadioEngine {
    constructor() {
      this.synth = (window.REMO_AMBIENT && typeof window.REMO_AMBIENT.createEngine === 'function')
        ? window.REMO_AMBIENT.createEngine()
        : null;
      this.audioEl = new Audio();
      this.audioEl.preload = 'none';

      this.originalStations = buildOriginalStations();
      this.cityAnthemStations = buildCityAnthemStations();
      this.cityStations = [...this.cityAnthemStations, ...buildCitySoundscapeStations()];
      this.officialTracks = [];      // Public REMO Official MP3 playlist (Admin-uploaded only)
      this.adminPrivateStations = []; // Strictly Admin-only private bookmarks (Firestore remo_admin_private)
      this.stations = [...this.originalStations, ...this.cityStations];

      // Stream-only Web Audio RAM playback state for Protected City Anthems (.rem)
      this._anthemCtx = null;
      this._anthemGain = null;
      this._anthemSource = null;
      this._anthemBufferCache = new Map();
      this._anthemPlayToken = 0;

      this.currentCategory = 'vibe'; // 'vibe' | 'city' | 'jukebox' | 'admin_fm'
      this.searchQuery = '';

      const savedId = localStorage.getItem('remo_radio_current_station') || 'remo_midnight_lofi';
      this.currentStation = this.stations.find((s) => s.id === savedId) || this.stations[0];

      const savedVol = parseFloat(localStorage.getItem('remo_radio_volume'));
      this.volume = !isNaN(savedVol) ? Math.max(0, Math.min(1, savedVol)) : 0.65;
      this.audioEl.volume = this.volume;
      if (this.synth) this.synth.setVolume(this.volume);

      this.isPlaying = false;
      this.isLoading = false;
      this.isSynthMode = true;
      this.userWantsPlaying = false;
      this.isReconnecting = false;
      this.reconnectAttempts = 0;
      this._usingFallbackUrl = false;
      this._reconnectTimer = null;
      this._l2eTimer = null;
      this._officialLoaded = false;
      this._adminPrivateLoaded = false;
      this._activeOfficialTrackIdx = -1;

      // Smart Audio Ducking State
      this._activeExternalMediaEls = new Set();
      this._externalSynthActive = false;
      this._isDucked = false;

      this._bindAudioEvents();
      this._initMediaSessionHandlers();
      this._bindSmartAudioDucking();
      this._startListenToEarnTicker();

      // Load Admin-uploaded official REMO 24/7 tracks (public read) & private Admin bookmarks if Admin
      this.loadOfficialPlaylist();
      if (_isAdmin()) this.loadAdminPrivateStations();
    }

    _rebuildStationsList() {
      const list = [];
      // If Admin has uploaded official REMO audio tracks, put REMO Live 24/7 Sync Radio + tracks first!
      if (this.officialTracks.length > 0) {
        const totalDur = this.officialTracks.reduce((acc, tr) => acc + Math.max(30, Number(tr.durationSec || 180)), 0);
        list.push({
          id: 'remo_official_live',
          category: 'vibe',
          kind: 'official_live',
          name: 'REMO Live 24/7 Official Radio',
          name_en: 'REMO Live 24/7 Official Radio',
          name_fr: 'REMO Radio Officielle 24/7',
          desc_en: `Synced 24/7 Original REMO Audio (${this.officialTracks.length} tracks · 100% Ad-Free)`,
          desc_fr: `Audio Original REMO synchronisé 24/7 (${this.officialTracks.length} titres · 100% Sans Pub)`,
          icon: '🎙️',
          badge: 'LIVE 24/7',
          cityId: null,
          totalDurationSec: totalDur
        });
        this.officialTracks.forEach((tr) => {
          list.push({
            id: 'official_tr_' + tr.id,
            category: 'vibe',
            kind: 'official_track',
            trackDocId: tr.id,
            storagePath: tr.storagePath || '',
            streamUrl: tr.audioUrl,
            name: tr.title || 'REMO Original Track',
            name_en: tr.title || 'REMO Original Track',
            name_fr: tr.title || 'Titre Original REMO',
            desc_en: tr.subtitle || 'REMO Official Original Audio · 100% Ad-Free',
            desc_fr: tr.subtitle || 'Audio Original Officiel REMO · 100% Sans Pub',
            icon: '🎵',
            badge: tr.mood || 'REMO MP3',
            cityId: null,
            durationSec: Math.max(30, Number(tr.durationSec || 180))
          });
        });
      }
      this.originalStations.forEach((s) => list.push(s));
      this.cityStations.forEach((s) => list.push(s));
      this.stations = list;

      if (!this.currentStation) {
        this.currentStation = this.stations[0];
      }
    }

    async loadOfficialPlaylist(force = false) {
      if (this._officialLoaded && !force) return this.officialTracks;
      let tracks = [];
      let loadedFromServer = false;

      // Primary: Serverless endpoint (works for all visitors regardless of Firestore client rules)
      if (_canUseRadioApi()) {
        try {
          const resp = await fetch(`${RADIO_API_URL}?action=get_official`, { cache: 'no-store' });
          if (resp && resp.ok) {
            const data = await resp.json();
            if (data && data.ok && Array.isArray(data.tracks)) {
              tracks = data.tracks.filter((d) => d && d.audioUrl && /^https:\/\//i.test(d.audioUrl));
              loadedFromServer = true;
            }
          }
        } catch (_) {}
      }

      // Fallback: direct Firestore read if local/offline
      if (!loadedFromServer) {
        const db = _getDb();
        if (db) {
          try {
            const pubDoc = await db.collection('remo_public_settings').doc('official_radio').get();
            if (pubDoc.exists) {
              const d = pubDoc.data() || {};
              const arr = d.jsonPayload ? (JSON.parse(d.jsonPayload).tracks || []) : (d.tracks || []);
              if (Array.isArray(arr)) {
                tracks = arr.filter((t) => t && t.audioUrl && /^https:\/\//i.test(t.audioUrl));
              }
            }
          } catch (_) {}
        }
      }

      this.officialTracks = tracks;
      this._officialLoaded = true;
      this._rebuildStationsList();
      if (document.getElementById('remoRadioModal')?.classList.contains('open')) {
        renderRadioStationsList();
      }
      return this.officialTracks;
    }

    async loadAdminPrivateStations(force = false) {
      if (!_isAdmin()) {
        this.adminPrivateStations = [];
        return [];
      }
      if (this._adminPrivateLoaded && !force) return this.adminPrivateStations;

      // Instant local cache for Admin while cloud loads
      let localCached = [];
      try {
        const cached = JSON.parse(localStorage.getItem(ADMIN_PRIVATE_CACHE_KEY) || '[]');
        if (Array.isArray(cached) && cached.length) {
          localCached = cached;
          if (!this.adminPrivateStations.length) this.adminPrivateStations = cached;
        }
      } catch (_) {}

      const prevJson = JSON.stringify(this.adminPrivateStations || []);
      let cloudStations = null;

      // Primary: Verified Admin Serverless Endpoint (uses active Level 2 Service Account!)
      if (_canUseRadioApi()) {
        const idToken = await _getAdminIdToken();
        if (idToken) {
          try {
            const resp = await fetch(RADIO_API_URL, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${idToken}`
              },
              body: JSON.stringify({ action: 'get_private_fm' })
            });
            if (resp && resp.ok) {
              const data = await resp.json();
              if (data && data.ok && Array.isArray(data.stations) && data.stations.length) {
                cloudStations = data.stations.filter((s) => s && s.streamUrl && /^https:\/\//i.test(s.streamUrl));
              }
            }
          } catch (_) {}
        }
      }

      if (cloudStations && cloudStations.length) {
        this.adminPrivateStations = cloudStations;
        try { localStorage.setItem(ADMIN_PRIVATE_CACHE_KEY, JSON.stringify(this.adminPrivateStations)); } catch (_) {}
        this._lastAdminSyncMsg = `✅ ${this.adminPrivateStations.length} stations loaded from private Admin Cloud.`;
      } else if (localCached.length > 0) {
        // Auto-promote Admin's existing PC local stations straight to Cloud so Phone gets them automatically!
        this._adminPrivateLoaded = true;
        await this.saveAdminPrivateStations(localCached);
        return this.adminPrivateStations;
      }
      this._adminPrivateLoaded = true;

      if (JSON.stringify(this.adminPrivateStations || []) !== prevJson &&
          document.getElementById('remoRadioModal')?.classList.contains('open') &&
          this.currentCategory === 'admin_fm') {
        renderRadioStationsList();
      } else {
        const stEl = document.getElementById('admPrivFmStatus');
        if (stEl && this._lastAdminSyncMsg) stEl.textContent = this._lastAdminSyncMsg;
      }
      return this.adminPrivateStations;
    }

    async saveAdminPrivateStations(list) {
      if (!_isAdmin()) return false;
      const clean = (Array.isArray(list) ? list : [])
        .filter((s) => s && s.name && s.streamUrl && /^https:\/\//i.test(String(s.streamUrl).trim()))
        .map((s, idx) => ({
          id: String(s.id || ('adm_fm_' + Date.now().toString(36) + '_' + idx)).replace(/[^a-zA-Z0-9_-]/g, ''),
          category: 'admin_fm',
          kind: 'admin_stream',
          name: String(s.name).trim().slice(0, 60),
          country: String(s.country || 'Personal').trim().slice(0, 30),
          icon: s.icon || (String(s.country || '').toLowerCase().includes('mold') ? '🇲🇩' : (String(s.country || '').toLowerCase().includes('can') ? '🇨🇦' : '📻')),
          badge: String(s.badge || s.country || 'ADMIN FM').trim().slice(0, 18),
          desc_en: String(s.desc_en || s.country || 'Private Admin Stream').slice(0, 90),
          desc_fr: String(s.desc_fr || s.country || 'Flux Privé Admin').slice(0, 90),
          streamUrl: String(s.streamUrl).trim(),
          fallbackUrl: (s.fallbackUrl && /^https:\/\//i.test(String(s.fallbackUrl).trim())) ? String(s.fallbackUrl).trim() : ''
        }));
      this.adminPrivateStations = clean;
      try { localStorage.setItem(ADMIN_PRIVATE_CACHE_KEY, JSON.stringify(clean)); } catch (_) {}
      renderRadioStationsList();

      let cloudSynced = false;
      let lastErr = '';

      if (_canUseRadioApi()) {
        const idToken = await _getAdminIdToken();
        if (!idToken) {
          lastErr = 'Missing Firebase Admin login token';
        } else {
          try {
            const resp = await fetch(RADIO_API_URL, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${idToken}`
              },
              body: JSON.stringify({ action: 'save_private_fm', stations: clean })
            });
            const data = await resp.json().catch(() => ({}));
            if (resp.ok && data && data.ok) {
              cloudSynced = true;
            } else {
              lastErr = (data && data.error) || `HTTP ${resp.status}`;
            }
          } catch (err) {
            lastErr = (err && err.message) || 'network_error';
          }
        }
      }

      this._lastAdminSyncMsg = cloudSynced
        ? `✅ ${clean.length} stations synced privately to Admin Cloud (PC & Phone)!`
        : `⚠️ Saved locally only (${lastErr || 'offline'}).`;
      const stEl = document.getElementById('admPrivFmStatus');
      if (stEl) {
        stEl.style.color = cloudSynced ? '#6ee7b7' : '#fbbf24';
        stEl.textContent = this._lastAdminSyncMsg;
      }
      return cloudSynced;
    }

    _getDisplayName(st) {
      if (!st) return 'REMO Original Radio';
      return _lang() === 'fr' ? (st.name_fr || st.name) : (st.name_en || st.name);
    }

    _getDisplayDesc(st) {
      if (!st) return '';
      return _lang() === 'fr' ? (st.desc_fr || st.desc_en || '') : (st.desc_en || st.desc_fr || '');
    }

    _applyEffectiveVolume() {
      const target = this._isDucked ? Math.max(0.05, this.volume * 0.2) : this.volume;
      const clamped = Math.max(0, Math.min(1, target));
      try { this.audioEl.volume = clamped; } catch (_) {}
      try { if (this.synth) this.synth.setVolume(clamped); } catch (_) {}
      try {
        if (this._anthemGain && this._anthemCtx) {
          this._anthemGain.gain.setTargetAtTime(clamped, this._anthemCtx.currentTime, 0.04);
        }
      } catch (_) {}
    }

    _stopAnthemSource() {
      this._anthemPlayToken++;
      if (this._anthemSource) {
        try { this._anthemSource.onended = null; this._anthemSource.stop(); } catch (_) {}
        try { this._anthemSource.disconnect(); } catch (_) {}
        this._anthemSource = null;
      }
    }

    async _playCityAnthem(cityId) {
      const cid = String(cityId || '').toLowerCase();
      if (!cid || !CITY_ANTHEM_CATALOG[cid]) return;
      const token = ++this._anthemPlayToken;
      this.isSynthMode = false;
      this.isLoading = true;
      this._updateUI();

      try {
        if (!this._anthemCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) throw new Error('Web Audio unsupported');
          this._anthemCtx = new AC();
          this._anthemGain = this._anthemCtx.createGain();
          this._anthemGain.gain.value = this.volume;
          this._anthemGain.connect(this._anthemCtx.destination);
        }
        if (this._anthemCtx.state === 'suspended') {
          await this._anthemCtx.resume();
        }
        let audioBuf = this._anthemBufferCache.get(cid);
        if (!audioBuf) {
          const streamUrl = (window.location && /^https?:$/i.test(window.location.protocol))
            ? `/audio/anthems/${encodeURIComponent(cid)}.rem`
            : `audio/anthems/${encodeURIComponent(cid)}.rem`;
          let res = await fetch(streamUrl, { credentials: 'same-origin', headers: { 'Range': 'bytes=0-' } });
          if (res.status !== 200 && res.status !== 206) {
            res = await fetch(streamUrl, { credentials: 'same-origin' });
          }
          if (!res.ok && res.status !== 206) throw new Error('HTTP ' + res.status);
          const rawBuf = await res.arrayBuffer();
          const mp3Buf = _unmaskAnthemStream(rawBuf, cid);
          audioBuf = await this._anthemCtx.decodeAudioData(mp3Buf);
          // Cap RAM cache to 4 most recent decoded anthems
          if (this._anthemBufferCache.size >= 4) {
            const firstKey = this._anthemBufferCache.keys().next().value;
            if (firstKey) this._anthemBufferCache.delete(firstKey);
          }
          this._anthemBufferCache.set(cid, audioBuf);
        }

        if (token !== this._anthemPlayToken || !this.userWantsPlaying) return;
        if (this._anthemSource) {
          try { this._anthemSource.stop(); } catch (_) {}
          try { this._anthemSource.disconnect(); } catch (_) {}
        }
        const src = this._anthemCtx.createBufferSource();
        src.buffer = audioBuf;
        src.loop = true; // Seamless Focus TV & City Radio looping!
        src.connect(this._anthemGain);
        this._anthemSource = src;
        this._applyEffectiveVolume();
        src.start(0);

        this.isPlaying = true;
        this.isLoading = false;
        this._updateMediaSession();
        this._updateUI();
      } catch (err) {
        if (token !== this._anthemPlayToken) return;
        this.isLoading = false;
        this.isPlaying = false;
        this._updateUI();
      }
    }

    _recomputeDuckingState() {
      Array.from(this._activeExternalMediaEls).forEach((el) => {
        if (!el || el.paused || el.ended || el.muted || !document.contains(el)) {
          this._activeExternalMediaEls.delete(el);
        }
      });
      const shouldDuck = this._externalSynthActive || this._activeExternalMediaEls.size > 0;
      if (this._isDucked !== shouldDuck) {
        this._isDucked = shouldDuck;
        this._applyEffectiveVolume();
      }
    }

    setExternalSynthActive(active) {
      this._externalSynthActive = Boolean(active);
      this._recomputeDuckingState();
    }

    _bindSmartAudioDucking() {
      if (typeof document === 'undefined') return;
      const checkTarget = (ev) => {
        const el = ev && ev.target;
        if (!el || el === this.audioEl) return;
        const tag = el.tagName ? el.tagName.toUpperCase() : '';
        if (tag !== 'VIDEO' && tag !== 'AUDIO') return;
        if (!el.paused && !el.ended && !el.muted && el.volume > 0.02) {
          this._activeExternalMediaEls.add(el);
        } else {
          this._activeExternalMediaEls.delete(el);
        }
        this._recomputeDuckingState();
      };
      ['play', 'playing', 'pause', 'ended', 'volumechange'].forEach((evName) => {
        document.addEventListener(evName, checkTarget, true);
      });
    }

    _bindAudioEvents() {
      this.audioEl.addEventListener('playing', () => {
        if (this.isSynthMode) return;
        this.isLoading = false;
        this.isPlaying = true;
        this.isReconnecting = false;
        this.reconnectAttempts = 0;
        this._applyEffectiveVolume();
        this._updateMediaSession();
        this._updateUI();
      });

      this.audioEl.addEventListener('waiting', () => {
        if (this.userWantsPlaying && !this.isSynthMode) {
          this.isLoading = true;
          this._updateUI();
        }
      });

      this.audioEl.addEventListener('ended', () => {
        if (!this.userWantsPlaying || this.isSynthMode) return;
        if (this.currentStation && this.currentStation.kind === 'official_live' && this.officialTracks.length > 0) {
          this._playOfficialSyncedNow();
        } else if (this.currentStation && this.currentStation.kind === 'official_track') {
          // Loop cleanly to next official track or replay
          const idx = this.officialTracks.findIndex((t) => ('official_tr_' + t.id) === this.currentStation.id);
          if (idx >= 0 && this.officialTracks.length > 1) {
            const nextTr = this.officialTracks[(idx + 1) % this.officialTracks.length];
            this.selectStation('official_tr_' + nextTr.id, true);
          } else {
            this.audioEl.currentTime = 0;
            this.audioEl.play().catch(() => {});
          }
        } else if (this.currentStation && this.currentStation.kind === 'admin_stream') {
          this._scheduleAdminReconnect();
        }
      });

      this.audioEl.addEventListener('error', () => {
        if (!this.userWantsPlaying || this.isSynthMode) {
          this.isLoading = false;
          this.isPlaying = false;
          this._updateUI();
          return;
        }
        if (this.currentStation && this.currentStation.kind === 'admin_stream') {
          if (!this._usingFallbackUrl && this.currentStation.fallbackUrl) {
            this._usingFallbackUrl = true;
          }
          this._scheduleAdminReconnect();
        } else {
          this.isLoading = false;
          this.isPlaying = false;
          this._updateUI();
        }
      });
    }

    _scheduleAdminReconnect() {
      if (!this.userWantsPlaying || this.isSynthMode || this.isReconnecting) return;
      if (this.reconnectAttempts >= 4) {
        this.isLoading = false;
        this.isPlaying = false;
        this._updateUI();
        return;
      }
      this.isReconnecting = true;
      this.reconnectAttempts++;
      if (this._reconnectTimer) clearTimeout(this._reconnectTimer);
      this._reconnectTimer = setTimeout(() => {
        this.isReconnecting = false;
        if (!this.userWantsPlaying || this.isSynthMode || !this.currentStation) return;
        const url = (this._usingFallbackUrl && this.currentStation.fallbackUrl)
          ? this.currentStation.fallbackUrl
          : this.currentStation.streamUrl;
        if (!url) return;
        this.audioEl.src = url;
        this.audioEl.play().catch(() => {
          this.isLoading = false;
          this.isPlaying = false;
          this._updateUI();
        });
      }, 1500);
    }

    _playOfficialSyncedNow() {
      if (!this.officialTracks.length) {
        this.selectStation('remo_midnight_lofi', true);
        return;
      }
      const totalSec = this.officialTracks.reduce((a, t) => a + Math.max(30, Number(t.durationSec || 180)), 0);
      const posSec = Math.floor(Date.now() / 1000) % totalSec;
      let acc = 0;
      let pickedIdx = 0;
      let offsetInTrack = 0;
      for (let i = 0; i < this.officialTracks.length; i++) {
        const d = Math.max(30, Number(this.officialTracks[i].durationSec || 180));
        if (posSec < acc + d) {
          pickedIdx = i;
          offsetInTrack = posSec - acc;
          break;
        }
        acc += d;
      }
      const track = this.officialTracks[pickedIdx];
      this._activeOfficialTrackIdx = pickedIdx;
      this.isSynthMode = false;
      this.isLoading = true;
      this._updateUI();

      this.audioEl.src = track.audioUrl;
      const seekAndPlay = () => {
        try {
          if (offsetInTrack > 1 && this.audioEl.duration && offsetInTrack < this.audioEl.duration - 2) {
            this.audioEl.currentTime = offsetInTrack;
          }
        } catch (_) {}
        this._applyEffectiveVolume();
        this.audioEl.play().catch(() => {
          this.isLoading = false;
          this.isPlaying = false;
          this._updateUI();
        });
      };
      if (this.audioEl.readyState >= 1) {
        seekAndPlay();
      } else {
        this.audioEl.addEventListener('loadedmetadata', seekAndPlay, { once: true });
        this.audioEl.load();
      }
    }

    /* ── 🪙 LISTEN-TO-EARN ENGINE (+5 Coins / 10 min, max 30 Coins/day) ── */
    _getTodayL2EKey() {
      const d = new Date();
      return `remo_radio_l2e_${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    _loadL2EState() {
      try {
        const raw = JSON.parse(localStorage.getItem(this._getTodayL2EKey()) || '{}');
        return {
          sec: Math.max(0, Number(raw.sec || 0)),
          coins: Math.max(0, Math.min(L2E_MAX_DAILY_COINS, Number(raw.coins || 0)))
        };
      } catch (_) {
        return { sec: 0, coins: 0 };
      }
    }

    _saveL2EState(st) {
      try { localStorage.setItem(this._getTodayL2EKey(), JSON.stringify(st)); } catch (_) {}
    }

    _startListenToEarnTicker() {
      if (this._l2eTimer) clearInterval(this._l2eTimer);
      this._l2eTimer = setInterval(() => {
        if (!this.isPlaying) return;
        const st = this._loadL2EState();
        if (st.coins >= L2E_MAX_DAILY_COINS) {
          this._updateL2EBarDOM(st);
          return;
        }
        st.sec += 1;
        if (st.sec >= L2E_SECONDS_PER_CYCLE) {
          st.sec = 0;
          st.coins = Math.min(L2E_MAX_DAILY_COINS, st.coins + L2E_COINS_PER_CYCLE);
          this._saveL2EState(st);
          const u = (window.REMO_STORE && window.REMO_STORE.getCurrentUser) ? window.REMO_STORE.getCurrentUser() : null;
          if (u && u.uid) {
            window.REMO_STORE.addCoins(u.uid, L2E_COINS_PER_CYCLE, 3);
            window.REMO_STORE.save(true, 'radio_l2e');
            if (typeof window.syncHeaderAndSidebars === 'function') window.syncHeaderAndSidebars();
          }
          if (typeof window.remoToast === 'function') {
            const msg = (window.t && window.t('radio_l2e_toast')) || '📻 +5 🪙 Listen-to-Earn Radio Bonus!';
            window.remoToast(msg, 'coin');
          }
        } else if (st.sec % 5 === 0) {
          this._saveL2EState(st);
        }
        this._updateL2EBarDOM(st);
      }, 1000);
    }

    _updateL2EBarDOM(forcedState) {
      const txtEl = document.getElementById('radioL2EText');
      const fillEl = document.getElementById('radioL2EFill');
      if (!txtEl && !fillEl) return;
      const st = forcedState || this._loadL2EState();
      if (st.coins >= L2E_MAX_DAILY_COINS) {
        if (txtEl) txtEl.textContent = (window.t && window.t('radio_l2e_maxed')) || '✓ Daily Listen Bonus Maxed (30/30 🪙)!';
        if (fillEl) fillEl.style.width = '100%';
      } else {
        const pct = Math.min(100, Math.round((st.sec / L2E_SECONDS_PER_CYCLE) * 100));
        if (txtEl) {
          txtEl.textContent = (window.t && window.t('radio_l2e_lbl', { cur: st.coins, max: L2E_MAX_DAILY_COINS }))
            || `🪙 Listen-to-Earn: ${st.coins}/${L2E_MAX_DAILY_COINS} 🪙 today (+5 🪙 / 10m)`;
        }
        if (fillEl) fillEl.style.width = `${pct}%`;
      }
    }

    /* ── 📱🚗 MEDIASESSION API (100% Original REMO Branding) ── */
    _initMediaSessionHandlers() {
      if (!('mediaSession' in navigator)) return;
      const safeSet = (action, fn) => {
        try { navigator.mediaSession.setActionHandler(action, fn); } catch (_) {}
      };
      safeSet('play', () => this.play());
      safeSet('pause', () => this.pause());
      safeSet('stop', () => this.pause());
      safeSet('nexttrack', () => this.nextStation());
      safeSet('previoustrack', () => this.prevStation());
    }

    _updateMediaSession() {
      if (!('mediaSession' in navigator) || !this.currentStation) return;
      try {
        this._initMediaSessionHandlers();
        const base = (window.location && window.location.origin && window.location.origin.startsWith('http'))
          ? window.location.origin
          : 'https://remoworld.com';
        const isAdminPrivate = this.currentStation.kind === 'admin_stream';
        navigator.mediaSession.metadata = new MediaMetadata({
          title: `${this.currentStation.icon || '🎹'} ${this._getDisplayName(this.currentStation)}`,
          artist: isAdminPrivate ? (this.currentStation.name || 'Private Stream') : 'REMO World Original Audio',
          album: `${this.currentStation.badge || 'ORIGINAL'} • ${this._getDisplayDesc(this.currentStation)}`,
          artwork: [
            { src: `${base}/img/remo_brand_coin.png`, sizes: '512x512', type: 'image/png' },
            { src: `${base}/img/remo_icon_192.png`, sizes: '192x192', type: 'image/png' }
          ]
        });
        navigator.mediaSession.playbackState = (this.isPlaying || this.userWantsPlaying) ? 'playing' : 'paused';
      } catch (_) {}
    }

    _findAnyStationById(stationId) {
      const pub = this.stations.find((s) => s.id === stationId);
      if (pub) return pub;
      if (_isAdmin()) {
        const priv = this.adminPrivateStations.find((s) => s.id === stationId);
        if (priv) return priv;
      }
      return null;
    }

    selectStation(stationId, autoPlay = true) {
      const st = this._findAnyStationById(stationId);
      if (!st) return;
      this.currentStation = st;
      this._usingFallbackUrl = false;
      this.isReconnecting = false;
      if (this._reconnectTimer) clearTimeout(this._reconnectTimer);
      if (st.kind !== 'admin_stream') {
        try { localStorage.setItem('remo_radio_current_station', st.id); } catch (_) {}
      }
      if (autoPlay) {
        this.play();
      } else {
        this.pause();
      }
    }

    nextStation() {
      const pool = (this.currentStation && this.currentStation.kind === 'admin_stream' && _isAdmin())
        ? this.adminPrivateStations
        : this.originalStations;
      if (!pool.length) return;
      const curIdx = pool.findIndex((s) => s.id === this.currentStation.id);
      const next = pool[(curIdx + 1) % pool.length];
      this.selectStation(next.id, true);
    }

    prevStation() {
      const pool = (this.currentStation && this.currentStation.kind === 'admin_stream' && _isAdmin())
        ? this.adminPrivateStations
        : this.originalStations;
      if (!pool.length) return;
      const curIdx = pool.findIndex((s) => s.id === this.currentStation.id);
      const prev = pool[(curIdx - 1 + pool.length) % pool.length];
      this.selectStation(prev.id, true);
    }

    play() {
      if (!this.currentStation) this.currentStation = this.stations[0];
      if (!this.currentStation) return;

      this.userWantsPlaying = true;
      this.reconnectAttempts = 0;

      // Stop any legacy RemoAudio synth loop to prevent overlapping
      if (window.RemoAudio && window.RemoAudio.radioPlaying) {
        try { window.RemoAudio.stopRadio(); } catch (_) {}
      }

      const kind = this.currentStation.kind || 'synth';

      if (kind === 'city_anthem') {
        try { this.audioEl.pause(); } catch (_) {}
        if (this.synth) this.synth.stop(true);
        this._stopAnthemSource();
        this._playCityAnthem(this.currentStation.anthemCityId || this.currentStation.cityId);
        return;
      }

      // Stop any playing protected city anthem before switching to synth/official/admin!
      this._stopAnthemSource();

      if (kind === 'synth') {
        try { this.audioEl.pause(); } catch (_) {}
        this.isSynthMode = true;
        if (!this.synth && window.REMO_AMBIENT && typeof window.REMO_AMBIENT.createEngine === 'function') {
          this.synth = window.REMO_AMBIENT.createEngine();
        }
        if (this.synth) {
          this._applyEffectiveVolume();
          this.synth.start(this.currentStation.synthId || this.currentStation.id);
        } else if (window.RemoAudio && typeof window.RemoAudio.toggleCyberLofiRadio === 'function') {
          window.RemoAudio.toggleCyberLofiRadio();
        }
        this.isPlaying = true;
        this.isLoading = false;
        this._updateMediaSession();
        this._updateUI();
        return;
      }

      // Stop procedural synth before playing audio file / Admin private stream
      if (this.synth) this.synth.stop(true);
      this.isSynthMode = false;

      if (kind === 'official_live') {
        this._playOfficialSyncedNow();
        return;
      }

      if (kind === 'admin_stream' && !_isAdmin()) {
        this.selectStation('remo_midnight_lofi', true);
        return;
      }

      const url = (this._usingFallbackUrl && this.currentStation.fallbackUrl)
        ? this.currentStation.fallbackUrl
        : this.currentStation.streamUrl;
      if (!url) return;

      this.isLoading = true;
      this._updateUI();
      this.audioEl.src = url;
      this._applyEffectiveVolume();
      const p = this.audioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this.isPlaying = true;
          this.isLoading = false;
          this._updateMediaSession();
          this._updateUI();
        }).catch(() => {
          if (kind === 'admin_stream' && !this._usingFallbackUrl && this.currentStation.fallbackUrl) {
            this._usingFallbackUrl = true;
            this._scheduleAdminReconnect();
          } else {
            this.isLoading = false;
            this.isPlaying = false;
            this._updateUI();
          }
        });
      }
    }

    pause() {
      this.userWantsPlaying = false;
      this.isReconnecting = false;
      if (this._reconnectTimer) clearTimeout(this._reconnectTimer);
      this._stopAnthemSource();
      if (this.synth) this.synth.stop(true);
      if (window.RemoAudio && window.RemoAudio.radioPlaying) {
        try { window.RemoAudio.stopRadio(); } catch (_) {}
      }
      try { this.audioEl.pause(); } catch (_) {}
      this.isPlaying = false;
      this.isLoading = false;
      this._updateMediaSession();
      this._updateUI();
    }

    stop() {
      this.pause();
      try {
        this.audioEl.removeAttribute('src');
        this.audioEl.load();
      } catch (_) {}
    }

    toggle() {
      if (this.isPlaying || this.userWantsPlaying) this.pause();
      else this.play();
    }

    setVolume(val) {
      const v = Math.max(0, Math.min(1, parseFloat(val)));
      this.volume = isNaN(v) ? 0.65 : v;
      this._applyEffectiveVolume();
      try { localStorage.setItem('remo_radio_volume', String(this.volume)); } catch (_) {}
      this._updateUI();
    }

    // Compatibility stubs for Focus TV & City modules (100% REMO Original Channels)
    ensureCustomCityStation() { return null; }
    async autoDiscoverStationForCity(cityOrId) { return this.getStationsForCity(typeof cityOrId === 'string' ? cityOrId : (cityOrId && cityOrId.id)); }

    getStationsForCity(cityId) {
      const cid = String(cityId || '').toLowerCase();
      const anthem = this.cityAnthemStations
        ? this.cityAnthemStations.find((s) => s.cityId === cid)
        : null;
      const map = (window.REMO_AMBIENT && window.REMO_AMBIENT.cityMap) || {};
      const chIds = map[cid] || ['remo_midnight_lofi', 'remo_deep_focus', 'remo_rainy_study'];
      const matched = chIds
        .map((id) => this.originalStations.find((s) => s.id === id))
        .filter(Boolean);
      const list = [];
      if (anthem) list.push(anthem);
      matched.forEach((m) => list.push(m));
      return list.length ? list : [this.originalStations[0]];
    }

    cycleCityStation(cityId, forcePlay = true) {
      const list = this.getStationsForCity(cityId);
      if (!list.length) return null;
      const curIdx = this.currentStation ? list.findIndex((s) => s.id === this.currentStation.id) : -1;
      const next = list[(curIdx + 1) % list.length];
      this.selectStation(next.id, forcePlay ? true : this.isPlaying);
      return next;
    }

    tuneToCity(cityId, forcePlay = false) {
      if (!cityId) return false;
      const list = this.getStationsForCity(cityId);
      if (!list.length) return false;
      this.selectStation(list[0].id, forcePlay ? true : this.isPlaying);
      return true;
    }

    _updateUI() {
      const lang = _lang();
      const st = this.currentStation || this.stations[0];
      if (!st) return;
      const stName = this._getDisplayName(st);
      let stDesc = this._getDisplayDesc(st);
      if (st.kind === 'official_live' && this._activeOfficialTrackIdx >= 0 && this.officialTracks[this._activeOfficialTrackIdx]) {
        const curTr = this.officialTracks[this._activeOfficialTrackIdx];
        stDesc = `🎵 ${curTr.title} · ${curTr.subtitle || 'REMO Original'}`;
      }

      // 1. Header Pill (#btnRadioToggle)
      const btn = document.getElementById('btnRadioToggle');
      if (btn) {
        if (this.isPlaying) {
          btn.style.borderColor = '#10b981';
          btn.style.boxShadow = '0 0 12px rgba(16,185,129,0.45)';
          btn.style.color = '#34d399';
          btn.style.padding = '5px 8px';
          btn.innerHTML = `
            <span class="hdr-radio-capsule">
              <span class="radio-eq-bars"><span class="bar b1"></span><span class="bar b2"></span><span class="bar b3"></span></span>
              <span class="hdr-radio-st-lbl">${_radioFlagHtml(st, '🎹', 16, 11)}<span class="hdr-radio-st-name">${escHtml(stName)}</span></span>
              <span class="hdr-radio-mini-act" onclick="headerRadioPlayPauseInline(event)" title="Pause">⏸️</span>
              <span class="hdr-radio-mini-act" onclick="headerRadioNextInline(event)" title="Next">⏭️</span>
            </span>
          `;
        } else if (this.isLoading) {
          btn.style.borderColor = '#fbbf24';
          btn.style.boxShadow = '0 0 10px rgba(251,191,36,0.3)';
          btn.style.color = '#fbbf24';
          btn.style.padding = '';
          btn.innerHTML = `<span>⏳ ${lang === 'fr' ? 'Connexion...' : 'Tuning...'}</span>`;
        } else {
          btn.style.borderColor = 'rgba(56,189,248,0.55)';
          btn.style.boxShadow = '';
          btn.style.color = '#bae6fd';
          btn.style.padding = '';
          btn.innerHTML = `📺 Focus TV`;
        }
      }

      // 2. Mobile Hub Button
      const mbTxt = document.getElementById('mbRadioBtnTxt');
      if (mbTxt) {
        mbTxt.innerHTML = this.isPlaying
          ? `🟢 ${_radioFlagHtml(st, '🎹', 16, 11)} ${escHtml(stName)}`
          : (lang === 'fr' ? '🎹 Audio Original REMO' : '🎹 REMO Original Audio');
      }

      // 3. Modal Now-Playing Card
      const npIcon = document.getElementById('radioNpIcon');
      const npName = document.getElementById('radioNpName');
      const npDesc = document.getElementById('radioNpDesc');
      const npBadge = document.getElementById('radioNpBadge');
      const playBtn = document.getElementById('radioMainPlayBtn');
      const volSlider = document.getElementById('radioVolumeSlider');
      const volValue = document.getElementById('radioVolumeVal');

      if (npIcon) npIcon.innerHTML = _radioFlagHtml(st, '🎹', 28, 19);
      if (npName) npName.textContent = stName;
      if (npDesc) npDesc.textContent = stDesc;
      if (npBadge) {
        npBadge.textContent = this.isPlaying
          ? (lang === 'fr' ? '🟢 EN DIRECT · 100% ORIGINAL' : '🟢 ON AIR · 100% ORIGINAL')
          : (this.isLoading ? (lang === 'fr' ? '⏳ CHARGEMENT' : '⏳ LOADING') : (lang === 'fr' ? '⏸️ EN PAUSE' : '⏸️ PAUSED'));
        npBadge.style.color = this.isPlaying ? '#10b981' : (this.isLoading ? '#fbbf24' : '#94a3b8');
      }
      if (playBtn) {
        playBtn.innerHTML = this.isPlaying
          ? `<span>⏸️</span> <span>Pause</span>`
          : (this.isLoading ? `<span>⏳</span> <span>${lang === 'fr' ? 'Connexion...' : 'Tuning...'}</span>` : `<span>▶️</span> <span>${lang === 'fr' ? 'Écouter' : 'Play'}</span>`);
        playBtn.classList.toggle('btn-gold', !this.isPlaying);
      }
      if (volSlider) volSlider.value = Math.round(this.volume * 100);
      if (volValue) volValue.textContent = `${Math.round(this.volume * 100)}%`;

      this._updateL2EBarDOM();
      if (typeof window.syncActivePostAudioDOM === 'function') window.syncActivePostAudioDOM();

      document.querySelectorAll('.radio-station-card').forEach((card) => {
        const sId = card.getAttribute('data-station-id');
        const isActive = sId === st.id;
        card.classList.toggle('active', isActive);
        const stStatus = card.querySelector('.st-status');
        if (stStatus) {
          if (isActive && this.isPlaying) {
            stStatus.innerHTML = '<span class="pulse-dot"></span> ' + (lang === 'fr' ? 'En cours' : 'Playing');
            stStatus.style.color = '#10b981';
          } else if (isActive && this.isLoading) {
            stStatus.textContent = lang === 'fr' ? 'Connexion...' : 'Tuning...';
            stStatus.style.color = '#fbbf24';
          } else {
            stStatus.textContent = '';
          }
        }
      });

      if (typeof window.syncFocusTvUI === 'function') window.syncFocusTvUI();
    }
  }

  const radioEngine = new RemoRadioEngine();
  window.REMO_RADIO = radioEngine;

  /* ── GLOBAL RADIO UI CONTROLLERS ── */
  window.headerRadioPlayPauseInline = function (ev) {
    if (ev) ev.stopPropagation();
    radioEngine.toggle();
  };

  window.headerRadioNextInline = function (ev) {
    if (ev) ev.stopPropagation();
    radioEngine.nextStation();
  };

  window.openRemoRadioModal = function () {
    const modal = document.getElementById('remoRadioModal');
    if (!modal) return;
    const isAdm = _isAdmin();
    const beatBtn = document.getElementById('radioBeatStudioBtn');
    if (beatBtn) beatBtn.style.display = isAdm ? 'inline-flex' : 'none';

    const adminTabBtn = document.getElementById('radioAdminPrivateTabBtn');
    if (adminTabBtn) adminTabBtn.style.display = isAdm ? 'inline-flex' : 'none';

    if (!isAdm && radioEngine.currentCategory === 'admin_fm') {
      radioEngine.currentCategory = 'vibe';
    }

    const adminMp3Box = document.getElementById('radioAdminMp3UploaderBox');
    if (adminMp3Box) {
      adminMp3Box.style.display = (isAdm && radioEngine.currentCategory === 'vibe') ? 'block' : 'none';
    }

    radioEngine.loadOfficialPlaylist(true);
    if (isAdm) radioEngine.loadAdminPrivateStations(true);

    populateJukeboxCitySelect();
    if (radioEngine.currentCategory === 'jukebox') {
      renderRadioJukeboxView();
    } else {
      renderRadioStationsList();
    }
    radioEngine._updateUI();
    modal.classList.add('open');
  };

  window.closeRemoRadioModal = function () {
    const modal = document.getElementById('remoRadioModal');
    if (modal) modal.classList.remove('open');
  };

  window.openBeatStudioFromRadio = function () {
    if (!_isAdmin()) {
      if (typeof window.remoToast === 'function') {
        window.remoToast(_lang() === 'fr' ? 'Réservé aux administrateurs !' : 'Reserved for administrators!');
      }
      return;
    }
    window.closeRemoRadioModal();
    if (typeof window.openCreatePostModal === 'function') {
      window.openCreatePostModal('#RemoBeat');
      if (typeof window.switchCreateStudioTab === 'function') window.switchCreateStudioTab('beat');
    }
  };

  window.toggleRadioPlayPause = function () { radioEngine.toggle(); };
  window.selectRadioStation = function (stationId) { radioEngine.selectStation(stationId, true); };
  window.setRadioVolume = function (sliderEl) { if (sliderEl) radioEngine.setVolume(Number(sliderEl.value) / 100); };
  window.filterRadioStationsByQuery = function (q) {
    radioEngine.searchQuery = String(q || '').trim().toLowerCase();
    renderRadioStationsList();
  };

  window.setRadioCategoryTab = function (cat, btnEl) {
    if (cat === 'admin_fm' && !_isAdmin()) return;
    radioEngine.currentCategory = cat;
    document.querySelectorAll('#radioCategoryTabs .fchip').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    const grid = document.getElementById('radioStationsGrid');
    const searchWrap = document.getElementById('radioStationSearchWrap');
    const jukeboxWrap = document.getElementById('radioJukeboxWrap');
    const adminMp3Box = document.getElementById('radioAdminMp3UploaderBox');

    if (cat === 'jukebox') {
      if (grid) grid.style.display = 'none';
      if (searchWrap) searchWrap.style.display = 'none';
      if (adminMp3Box) adminMp3Box.style.display = 'none';
      if (jukeboxWrap) jukeboxWrap.classList.add('active');
      populateJukeboxCitySelect();
      renderRadioJukeboxView();
    } else {
      if (grid) grid.style.display = '';
      if (searchWrap) searchWrap.style.display = 'block';
      if (adminMp3Box) adminMp3Box.style.display = (_isAdmin() && cat === 'vibe') ? 'block' : 'none';
      if (jukeboxWrap) jukeboxWrap.classList.remove('active');
      if (cat === 'admin_fm') radioEngine.loadAdminPrivateStations(true);
      renderRadioStationsList();
    }
  };

  window.toggleHeaderRadio = function () {
    if (typeof window.openFocusTvModal === 'function') {
      window.openFocusTvModal();
      return;
    }
    window.openRemoRadioModal();
  };

  /* ── 🛡️ ADMIN-ONLY OFFICIAL REMO MP3 UPLOADER (Strictly Admin Only!) ── */
  function readAudioDurationSec(file) {
    return new Promise((resolve) => {
      try {
        const url = URL.createObjectURL(file);
        const a = new Audio();
        a.preload = 'metadata';
        a.onloadedmetadata = () => {
          const d = Math.round(a.duration || 180);
          URL.revokeObjectURL(url);
          resolve(Math.max(15, d));
        };
        a.onerror = () => { URL.revokeObjectURL(url); resolve(180); };
        a.src = url;
      } catch (_) {
        resolve(180);
      }
    });
  }

  function detectAudioMime(file) {
    const raw = String((file && file.type) || '').toLowerCase().trim();
    if (raw.startsWith('audio/')) return raw;
    const n = String((file && file.name) || '').toLowerCase();
    if (n.endsWith('.wav')) return 'audio/wav';
    if (n.endsWith('.ogg')) return 'audio/ogg';
    if (n.endsWith('.m4a') || n.endsWith('.aac')) return 'audio/mp4';
    if (n.endsWith('.webm')) return 'audio/webm';
    return 'audio/mpeg';
  }

  window.adminUploadOfficialRadioTrack = async function () {
    if (!_isAdmin()) return;
    const lang = _lang();
    const fileInp = document.getElementById('adminRadioMp3FileInp');
    const titleInp = document.getElementById('adminRadioMp3TitleInp');
    const moodInp = document.getElementById('adminRadioMp3MoodInp');
    const statusEl = document.getElementById('adminRadioMp3Status');

    const file = fileInp && fileInp.files && fileInp.files[0];
    if (!file) {
      if (typeof window.remoToast === 'function') window.remoToast(lang === 'fr' ? 'Choisissez un fichier MP3/Audio d’abord.' : 'Please choose an MP3/audio file first.');
      return;
    }
    const mb = (file.size / (1024 * 1024)).toFixed(1);
    if (file.size > 50 * 1024 * 1024) {
      if (statusEl) statusEl.textContent = lang === 'fr' ? `⚠️ Fichier trop grand (${mb} Mo, max 50 Mo). Convertissez-le en MP3 (~3–6 Mo).` : `⚠️ File too large (${mb} MB, max 50 MB). Convert to MP3 (~3–6 MB).`;
      return;
    }

    if (typeof window !== 'undefined' && typeof window.ensureFirebaseStorageSdk === 'function') {
      await window.ensureFirebaseStorageSdk();
    }
    const storage = _getStorage();
    if (!storage) {
      if (typeof window.remoToast === 'function') window.remoToast('Firebase Storage unavailable.');
      return;
    }

    const rawTitle = (titleInp && titleInp.value.trim()) || file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
    const mood = (moodInp && moodInp.value.trim()) || 'REMO ORIGINAL';
    const contentType = detectAudioMime(file);
    if (statusEl) {
      statusEl.style.color = '#7dd3fc';
      statusEl.textContent = lang === 'fr' ? `⏳ Téléversement (${mb} Mo)...` : `⏳ Uploading official audio (${mb} MB)...`;
    }

    try {
      const durationSec = await readAudioDurationSec(file);
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60);
      const ts = Date.now();

      let storagePath = '';
      let audioUrl = '';
      if (file.size <= 15 * 1024 * 1024) {
        storagePath = `remo_media/official_radio_${ts}_${safeName}`;
        const ref = storage.ref().child(storagePath);
        await ref.put(file, { contentType, cacheControl: 'public, max-age=31536000' });
        audioUrl = await ref.getDownloadURL();
      } else {
        try {
          storagePath = `remo_radio_audio/${ts}_${safeName}`;
          const refBig = storage.ref().child(storagePath);
          await refBig.put(file, { contentType, cacheControl: 'public, max-age=31536000' });
          audioUrl = await refBig.getDownloadURL();
        } catch (_) {
          throw new Error(
            lang === 'fr'
              ? `Ce fichier fait ${mb} Mo (limite actuelle : 15 Mo). Convertissez le .WAV en .MP3 (~3–6 Mo, 10× plus rapide sur mobile) puis réessayez !`
              : `This file is ${mb} MB (current limit: 15 MB). Convert .WAV to .MP3 (~3–6 MB, 10× faster on mobile) and upload again!`
          );
        }
      }

      const newTrack = {
        id: 'tr_' + ts.toString(36),
        title: rawTitle.slice(0, 80),
        subtitle: `REMO Original · ${Math.floor(durationSec / 60)}:${String(durationSec % 60).padStart(2, '0')}`,
        mood: mood.slice(0, 20),
        audioUrl,
        storagePath,
        durationSec,
        createdAt: ts
      };

      const nextTracks = [...(radioEngine.officialTracks || []), newTrack];
      // Save via Verified Admin Serverless Endpoint (uses active Level 2 Service Account — zero Firestore permission errors!)
      const idToken = await _getAdminIdToken();
      if (!idToken) throw new Error('Admin Firebase login required.');
      const saveResp = await fetch(RADIO_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`
        },
        body: JSON.stringify({ action: 'save_official', tracks: nextTracks })
      });
      const saveData = await saveResp.json().catch(() => ({}));
      if (!saveResp.ok || !saveData.ok) {
        throw new Error((saveData && saveData.error) || `Server save failed (${saveResp.status})`);
      }

      if (fileInp) fileInp.value = '';
      if (titleInp) titleInp.value = '';
      if (statusEl) {
        statusEl.style.color = '#6ee7b7';
        statusEl.textContent = lang === 'fr' ? '✅ Piste officielle ajoutée à REMO Live 24/7 !' : '✅ Official track live on REMO 24/7 Radio!';
      }
      await radioEngine.loadOfficialPlaylist(true);
      if (typeof window.remoToast === 'function') window.remoToast('🎵 Official REMO track live!', 'coin');
    } catch (err) {
      if (statusEl) {
        statusEl.style.color = '#fda4af';
        statusEl.textContent = '⚠️ ' + (err && err.message ? err.message : 'Upload failed');
      }
    }
  };

  window.adminDeleteOfficialRadioTrack = async function (ev, trackDocId, storagePath) {
    if (ev) ev.stopPropagation();
    if (!_isAdmin() || !trackDocId) return;
    try {
      const remaining = (radioEngine.officialTracks || []).filter((t) => t.id !== trackDocId);
      const idToken = await _getAdminIdToken();
      if (!idToken) throw new Error('Admin Firebase login required.');
      const delResp = await fetch(RADIO_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`
        },
        body: JSON.stringify({ action: 'save_official', tracks: remaining })
      });
      const delData = await delResp.json().catch(() => ({}));
      if (!delResp.ok || !delData.ok) throw new Error((delData && delData.error) || 'Delete failed');
      if (storagePath) {
        if (typeof window !== 'undefined' && typeof window.ensureFirebaseStorageSdk === 'function') {
      await window.ensureFirebaseStorageSdk();
    }
    const storage = _getStorage();
        if (storage) storage.ref().child(storagePath).delete().catch(() => {});
      }
      if (radioEngine.currentStation && radioEngine.currentStation.trackDocId === trackDocId) {
        radioEngine.stop();
        radioEngine.currentStation = radioEngine.originalStations[0];
      }
      await radioEngine.loadOfficialPlaylist(true);
      if (typeof window.remoToast === 'function') window.remoToast('🗑️ Track removed.');
    } catch (err) {
      if (typeof window.remoToast === 'function') window.remoToast('⚠️ ' + (err.message || 'Delete failed'));
    }
  };

  window.adminSyncPrivateFmNow = async function () {
    if (!_isAdmin()) return;
    if (radioEngine.adminPrivateStations && radioEngine.adminPrivateStations.length) {
      const ok = await radioEngine.saveAdminPrivateStations(radioEngine.adminPrivateStations);
      if (typeof window.remoToast === 'function') {
        window.remoToast(ok ? '☁️ Synced all private stations to Cloud (PC & Phone)!' : '⚠️ Cloud sync requires Firebase Admin login.', ok ? 'coin' : undefined);
      }
    } else {
      await radioEngine.loadAdminPrivateStations(true);
      renderRadioStationsList();
    }
  };

  /* ── 🛡️ ADMIN-ONLY PRIVATE FM CONTROLS (Moldova & Canada — Zero Public URLs!) ── */
  window.triggerAdminImportPrivateFm = function () {
    if (!_isAdmin()) return;
    let inp = document.getElementById('remoAdminPrivateFmFileInp');
    if (!inp) {
      inp = document.createElement('input');
      inp.type = 'file';
      inp.id = 'remoAdminPrivateFmFileInp';
      inp.accept = '.json,application/json';
      inp.style.display = 'none';
      inp.onchange = function () { window.adminImportPrivateFmJson(inp); };
      document.body.appendChild(inp);
    }
    inp.value = '';
    inp.click();
  };

  window.adminImportPrivateFmJson = function (inputEl) {
    if (!_isAdmin() || !inputEl || !inputEl.files || !inputEl.files[0]) return;
    const reader = new FileReader();
    reader.onload = async function () {
      try {
        const rawTxt = String(reader.result || '[]').replace(/^\uFEFF/, '').trim();
        const parsed = JSON.parse(rawTxt);
        if (!Array.isArray(parsed)) throw new Error('Invalid JSON list');
        const merged = [...radioEngine.adminPrivateStations];
        parsed.forEach((item) => {
          if (item && item.streamUrl && !merged.some((x) => x.streamUrl === item.streamUrl)) {
            merged.push(item);
          }
        });
        await radioEngine.saveAdminPrivateStations(merged);
        if (typeof window.remoToast === 'function') {
          window.remoToast(`🛡️ Imported ${merged.length} private Admin stations!`, 'coin');
        }
      } catch (e) {
        if (typeof window.remoToast === 'function') window.remoToast('⚠️ Invalid JSON file.');
      }
      inputEl.value = '';
    };
    reader.readAsText(inputEl.files[0]);
  };

  window.adminAddPrivateFmStation = async function () {
    if (!_isAdmin()) return;
    const nameEl = document.getElementById('admPrivFmName');
    const countryEl = document.getElementById('admPrivFmCountry');
    const urlEl = document.getElementById('admPrivFmUrl');
    const name = (nameEl && nameEl.value.trim()) || '';
    const country = (countryEl && countryEl.value.trim()) || 'Moldova';
    const streamUrl = (urlEl && urlEl.value.trim()) || '';
    if (!name || !/^https:\/\//i.test(streamUrl)) {
      if (typeof window.remoToast === 'function') window.remoToast('Enter station name + valid https:// URL.');
      return;
    }
    const next = [...radioEngine.adminPrivateStations, { name, country, streamUrl }];
    await radioEngine.saveAdminPrivateStations(next);
    if (nameEl) nameEl.value = '';
    if (urlEl) urlEl.value = '';
    if (typeof window.remoToast === 'function') window.remoToast('🛡️ Private station saved!', 'coin');
  };

  window.adminDeletePrivateFmStation = async function (ev, stId) {
    if (ev) ev.stopPropagation();
    if (!_isAdmin()) return;
    const next = radioEngine.adminPrivateStations.filter((s) => s.id !== stId);
    if (radioEngine.currentStation && radioEngine.currentStation.id === stId) {
      radioEngine.stop();
      radioEngine.currentStation = radioEngine.originalStations[0];
    }
    await radioEngine.saveAdminPrivateStations(next);
  };

  function renderRadioStationsList() {
    const grid = document.getElementById('radioStationsGrid');
    if (!grid) return;
    const lang = _lang();
    const isAdm = _isAdmin();
    const cat = radioEngine.currentCategory || 'vibe';
    const q = radioEngine.searchQuery || '';

    // Private Admin FM Tab (strictly Admin only!)
    if (cat === 'admin_fm') {
      if (!isAdm) {
        grid.innerHTML = '';
        return;
      }
      const list = q
        ? radioEngine.adminPrivateStations.filter((s) =>
            (s.name || '').toLowerCase().includes(q) ||
            (s.country || '').toLowerCase().includes(q) ||
            (s.badge || '').toLowerCase().includes(q))
        : radioEngine.adminPrivateStations;

      const controlsHtml = `
        <div style="grid-column:1/-1;background:rgba(245,158,11,0.08);border:1px dashed rgba(251,191,36,0.45);border-radius:12px;padding:10px 12px;margin-bottom:4px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <b style="font-size:0.78rem;color:#fde047;">🛡️ Admin Private FM (🇲🇩 Moldova &amp; 🇨🇦 Canada · Only visible to Admin)</b>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-ghost" style="cursor:pointer;padding:4px 10px;font-size:0.72rem;border-color:#38bdf8;color:#7dd3fc;" onclick="triggerAdminImportPrivateFm()">
                📥 Import JSON
              </button>
              <button type="button" class="btn-ghost" style="cursor:pointer;padding:4px 10px;font-size:0.72rem;border-color:#10b981;color:#6ee7b7;" onclick="adminSyncPrivateFmNow()">
                ☁️ Sync Cloud
              </button>
            </div>
          </div>
          <div id="admPrivFmStatus" style="font-size:0.71rem;color:#6ee7b7;margin-bottom:6px;">${escHtml(radioEngine._lastAdminSyncMsg || '')}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <input type="text" id="admPrivFmName" class="remo-input" style="padding:7px 9px;font-size:0.75rem;flex:1 1 135px;min-width:0;" placeholder="Station name...">
            <select id="admPrivFmCountry" class="remo-input" style="padding:7px 8px;font-size:0.75rem;flex:0 0 112px;">
              <option value="Moldova">🇲🇩 Moldova</option>
              <option value="Canada">🇨🇦 Canada</option>
              <option value="Other">🌍 Other</option>
            </select>
            <input type="url" id="admPrivFmUrl" class="remo-input" style="padding:7px 9px;font-size:0.75rem;flex:2 1 180px;min-width:0;" placeholder="https://stream-url...">
            <button type="button" class="btn-cyber btn-gold" style="padding:7px 12px;font-size:0.76rem;flex:0 0 auto;" onclick="adminAddPrivateFmStation()">➕</button>
          </div>
        </div>
      `;

      const cardsHtml = list.length
        ? list.map((s) => {
            const isActive = radioEngine.currentStation && radioEngine.currentStation.id === s.id;
            return `
              <div class="radio-station-card ${isActive ? 'active' : ''}" data-station-id="${escHtml(s.id)}" onclick="selectRadioStation('${escHtml(s.id)}')">
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="st-icon">${escHtml(s.icon || '📻')}</div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <b style="color:#fff;font-size:0.88rem;">${escHtml(s.name)}</b>
                      <span class="st-badge">${escHtml(s.badge || s.country || 'PRIVATE')}</span>
                    </div>
                    <div style="font-size:0.72rem;color:var(--muted);margin-top:2px;">${escHtml(s.country || 'Admin Private')}</div>
                  </div>
                  <div class="st-status" style="font-size:0.72rem;font-weight:800;white-space:nowrap;">
                    ${isActive && radioEngine.isPlaying ? '<span class="pulse-dot"></span> Playing' : ''}
                  </div>
                  <button type="button" class="btn-ghost" style="padding:3px 7px;font-size:0.72rem;color:#fda4af;" onclick="adminDeletePrivateFmStation(event,'${escHtml(s.id)}')" title="Remove">🗑️</button>
                </div>
              </div>
            `;
          }).join('')
        : `<div style="grid-column:1/-1;text-align:center;padding:18px;font-size:0.78rem;color:var(--muted);">No private stations synced yet. Click <b>📥 Import JSON</b> and select your local <code>promo-kit/admin-private-radio-md-ca.json</code> file once to sync all 11 Moldova &amp; Canada stations privately to your Admin account.</div>`;

      grid.innerHTML = controlsHtml + cardsHtml;
      return;
    }

    // Public REMO Original Channels & City Soundscapes (100% copyright-free)
    const pool = q
      ? radioEngine.stations.filter((s) =>
          (s.name_en || s.name || '').toLowerCase().includes(q) ||
          (s.name_fr || '').toLowerCase().includes(q) ||
          (s.badge || '').toLowerCase().includes(q) ||
          (s.desc_en || '').toLowerCase().includes(q) ||
          (s.desc_fr || '').toLowerCase().includes(q) ||
          (s.cityId && s.cityId.toLowerCase().includes(q))
        )
      : radioEngine.stations.filter((s) => s.category === (cat === 'city' ? 'city' : 'vibe'));

    grid.innerHTML = pool.map((s) => {
      const isActive = radioEngine.currentStation && radioEngine.currentStation.id === s.id;
      const dispName = radioEngine._getDisplayName(s);
      const dispDesc = radioEngine._getDisplayDesc(s);
      const delBtn = (isAdm && s.kind === 'official_track' && s.trackDocId)
        ? `<button type="button" class="btn-ghost" style="padding:3px 7px;font-size:0.72rem;color:#fda4af;" onclick="adminDeleteOfficialRadioTrack(event,'${escHtml(s.trackDocId)}','${escHtml(s.storagePath || '')}')" title="Delete track">🗑️</button>`
        : '';
      return `
        <div class="radio-station-card ${isActive ? 'active' : ''}" data-station-id="${escHtml(s.id)}" onclick="selectRadioStation('${escHtml(s.id)}')">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="st-icon">${_radioFlagHtml(s, '🎹', 24, 16)}</div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <b style="color:#fff;font-size:0.9rem;">${escHtml(dispName)}</b>
                <span class="st-badge">${escHtml(s.badge)}</span>
              </div>
              <div style="font-size:0.74rem;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">
                ${escHtml(dispDesc)}
              </div>
            </div>
            <div class="st-status" style="font-size:0.74rem;font-weight:800;white-space:nowrap;">
              ${isActive && radioEngine.isPlaying ? '<span class="pulse-dot"></span> ' + (lang === 'fr' ? 'En cours' : 'Playing') : ''}
            </div>
            ${delBtn}
          </div>
        </div>
      `;
    }).join('');
  }
  window.renderRadioStationsList = renderRadioStationsList;

  /* ── 🏆 TAB #3: WEEKLY CITY JUKEBOX (100% REMO Procedural Soundtracks) ── */
  function populateJukeboxCitySelect() {
    const sel = document.getElementById('jukeboxCitySel');
    if (!sel || typeof window.getRemoCities !== 'function') return;
    const lang = _lang();
    const u = (window.REMO_STORE && window.REMO_STORE.getCurrentUser) ? window.REMO_STORE.getCurrentUser() : null;
    const prefCity = (u && u.homeCity) || 'montreal';
    sel.innerHTML = window.getRemoCities().map((c) => {
      const cname = typeof window.getCityName === 'function' ? window.getCityName(c, lang) : (c.name_en || c.id);
      return `<option value="${c.id}" ${c.id === prefCity ? 'selected' : ''}>${c.flag} ${escHtml(cname)}</option>`;
    }).join('');
  }

  window.toggleJukeboxAddForm = function () {
    const f = document.getElementById('jukeboxAddForm');
    if (f) f.classList.toggle('open');
  };

  window.renderRadioJukeboxView = function () {
    const listEl = document.getElementById('jukeboxTracksList');
    if (!listEl || !window.REMO_STORE || !window.REMO_STORE.state) return;
    const lang = _lang();
    const u = window.REMO_STORE.getCurrentUser();
    const voterKey = (u && u.uid) || localStorage.getItem('remo_guest_vid') || 'guest';
    const tracks = (window.REMO_STORE.state.jukeboxTracks || []).slice().sort((a, b) => (Number(b.votes || 0) - Number(a.votes || 0)));

    if (!tracks.length) {
      listEl.innerHTML = `<div style="text-align:center;padding:20px;font-size:0.8rem;color:var(--muted);">${escHtml((window.t && window.t('jukebox_empty')) || 'No tracks yet.')}</div>`;
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    listEl.innerHTML = tracks.map((tr, idx) => {
      const c = (typeof window.getCityById === 'function' && window.getCityById(tr.cityId)) || { flag: '🌍', name_en: tr.cityId, name_fr: tr.cityId };
      const cname = typeof window.getCityName === 'function' ? window.getCityName(c, lang) : (c.name_en || '');
      const hasVoted = (Array.isArray(tr.voters) && tr.voters.includes(voterKey)) || localStorage.getItem('remo_jb_vote_' + tr.id) === '1';
      const isPreviewing = Boolean(window.RemoAudio && window.RemoAudio.activeSoundtrackPostId === ('jb_' + tr.id));
      const cleanUrl = (tr.url && /^https?:\/\//i.test(tr.url)) ? tr.url : '';

      return `
        <div class="jukebox-card ${idx === 0 ? 'rank-1' : ''}">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span style="font-weight:900;color:#fbbf24;">${medals[idx] || `#${idx + 1}`}</span>
              <b style="color:#fff;font-size:0.87rem;">${escHtml(tr.title)}</b>
              <span class="st-badge">${_radioFlagHtml(c.flag, '🌍', 15, 10)} ${escHtml(cname)}</span>
            </div>
            <div style="font-size:0.74rem;color:#94a3b8;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              🎤 ${escHtml(tr.artist || 'Artist')} · @${escHtml(tr.addedBy || 'Citizen')}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            ${cleanUrl
              ? `<a href="${escHtml(cleanUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ghost" style="padding:5px 9px;font-size:0.72rem;text-decoration:none;">${escHtml((window.t && window.t('jukebox_listen_btn')) || '🔗 Open')}</a>`
              : `<button type="button" class="btn-ghost" style="padding:5px 9px;font-size:0.72rem;${isPreviewing ? 'border-color:#10b981;color:#6ee7b7;' : ''}" onclick="previewJukeboxTrackVibe('${tr.id}')">${isPreviewing ? '⏹️' : escHtml((window.t && window.t('jukebox_preview_btn')) || '▶️ Vibe')}</button>`}
            <button type="button" class="jukebox-fire-btn ${hasVoted ? 'voted' : ''}" onclick="voteJukeboxTrack('${tr.id}')">
              🔥 <span>${Number(tr.votes || 0)}</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  };

  window.previewJukeboxTrackVibe = function (trackId) {
    if (!window.REMO_STORE || !window.RemoAudio) return;
    const tr = (window.REMO_STORE.state.jukeboxTracks || []).find((x) => x.id === trackId);
    if (!tr) return;
    window.RemoAudio.playSoundtrackLoop(tr.soundPreset || 'sunset_house', 'jb_' + tr.id);
    window.renderRadioJukeboxView();
  };

  window.voteJukeboxTrack = function (trackId) {
    if (!window.REMO_STORE || !window.REMO_STORE.state) return;
    const tr = (window.REMO_STORE.state.jukeboxTracks || []).find((x) => x.id === trackId);
    if (!tr) return;
    const u = window.REMO_STORE.getCurrentUser();
    let voterKey = u && u.uid ? u.uid : localStorage.getItem('remo_guest_vid');
    if (!voterKey) {
      voterKey = 'g_' + Date.now().toString(36);
      localStorage.setItem('remo_guest_vid', voterKey);
    }
    if (!Array.isArray(tr.voters)) tr.voters = [];
    if (tr.voters.includes(voterKey) || localStorage.getItem('remo_jb_vote_' + tr.id) === '1') {
      if (typeof window.remoToast === 'function') window.remoToast((window.t && window.t('jukebox_already_voted')) || '✓ Already voted!');
      return;
    }
    tr.voters.push(voterKey);
    localStorage.setItem('remo_jb_vote_' + tr.id, '1');
    tr.votes = Number(tr.votes || 0) + 1;
    if (tr.cityId && typeof window.REMO_STORE.addCityScore === 'function') {
      window.REMO_STORE.addCityScore(tr.cityId, 2);
    }
    if (window.RemoAudio) window.RemoAudio.play('coin');
    window.REMO_STORE.save(true, 'jukebox_vote');
    window.renderRadioJukeboxView();
    if (typeof window.remoToast === 'function') {
      window.remoToast((window.t && window.t('jukebox_vote_toast', { title: tr.title })) || '🔥 +1 Vote!', 'coin');
    }
  };

  window.submitJukeboxTrack = function () {
    if (!window.REMO_STORE || !window.REMO_STORE.state) return;
    const titleEl = document.getElementById('jukeboxTitleInp');
    const artistEl = document.getElementById('jukeboxArtistInp');
    const cityEl = document.getElementById('jukeboxCitySel');
    const urlEl = document.getElementById('jukeboxUrlInp');
    const title = (titleEl && titleEl.value.trim()) || '';
    const artist = (artistEl && artistEl.value.trim()) || '';
    const cityId = (cityEl && cityEl.value) || 'montreal';
    const rawUrl = (urlEl && urlEl.value.trim()) || '';
    if (!title || !artist) return;
    const cleanUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : '';
    const u = window.REMO_STORE.getCurrentUser() || window.REMO_STORE.ensureGuestOrCitizen('Citizen', '', cityId);
    const presets = ['sunset_house', 'shibuya_neon', 'lofi_rain', 'afro_groove', 'french_cafe', 'cyber_pulse'];
    const pickPreset = presets[title.length % presets.length];

    if (!Array.isArray(window.REMO_STORE.state.jukeboxTracks)) window.REMO_STORE.state.jukeboxTracks = [];
    window.REMO_STORE.state.jukeboxTracks.unshift({
      id: 'jb_' + Date.now().toString(36),
      title,
      artist,
      cityId,
      url: cleanUrl,
      soundPreset: pickPreset,
      addedBy: u.name || 'Citizen',
      votes: 1,
      voters: [u.uid || 'creator'],
      createdAt: Date.now()
    });
    window.REMO_STORE.state.jukeboxTracks = window.REMO_STORE.state.jukeboxTracks.slice(0, 30);
    if (u && u.uid) window.REMO_STORE.addCoins(u.uid, 5, 5);
    if (titleEl) titleEl.value = '';
    if (artistEl) artistEl.value = '';
    if (urlEl) urlEl.value = '';
    document.getElementById('jukeboxAddForm')?.classList.remove('open');
    window.REMO_STORE.save(true, 'jukebox_add');
    if (typeof window.syncHeaderAndSidebars === 'function') window.syncHeaderAndSidebars();
    window.renderRadioJukeboxView();
    if (typeof window.remoToast === 'function') {
      window.remoToast((window.t && window.t('jukebox_added_toast', { title })) || '🎵 Added to Jukebox (+5 🪙)!', 'fanfare');
    }
  };

  window.addEventListener('remo:langchange', () => {
    radioEngine._updateUI();
    if (document.getElementById('remoRadioModal')?.classList.contains('open')) {
      if (radioEngine.currentCategory === 'jukebox') window.renderRadioJukeboxView();
      else renderRadioStationsList();
    }
  });
})();
