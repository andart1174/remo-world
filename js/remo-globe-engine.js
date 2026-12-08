/* ════════════════════════════════════════════════════════════════════════════
   🌍 REMO World — Photorealistic 4D Wildlife Sound Globe Engine (v2)
   - GPU WebGL1 Ray-Traced 3D NASA Earth (Blue Marble Day + Black Marble Night)
     with exact sub-pixel GPS alignment, live UTC solar Day/Night terminator,
     golden-hour sunrise/sunset glow, drifting 3D clouds, ocean specular glint,
     audio-reactive atmospheric Fresnel halo & automatic 2D Canvas fallback
   - Smart anti-overlap city label de-collision + crisp inline SVG flags
   - Dual-City Live Soundscape Mixer (blend ANY 2 world cities in real time!)
   - Chase the Dawn button (jumps to the city closest to real live sunrise!)
   - Mystery Birdsong Challenge (Blind GeoGuessr-by-birdsong mini-game!)
   - Live animated tiny ambient aircraft orbiting across great-circle routes
   - 100% Stream-Only Protected Audio (.rem XOR decoded strictly in Web Audio RAM)
     Zero <audio> tags · Zero audio Blob URLs · Zero MP3 downloads
   - Strict Bilingual EN / FR · © 2026 REMO World (remoworld.com)
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var CITIES = [
    { id: 'montreal',   iata: 'YUL', iso: 'CA', reg: 'americas', en: 'Montréal',       fr: 'Montréal',       c_en: 'Canada',         c_fr: 'Canada',         lat: 45.5017, lng: -73.5673, tz: 'America/Toronto',     col: '#a78bfa', wl_en: 'Black-capped Chickadee, Québec Common Loon & Rhodes',     wl_fr: 'Mésange à Tête Noire, Huard du Québec & Rhodes' },
    { id: 'chisinau',   iata: 'RMO', iso: 'MD', reg: 'europe',   en: 'Chișinău',       fr: 'Chișinău',       c_en: 'Moldova',        c_fr: 'Moldavie',       lat: 47.0105, lng: 28.8638,  tz: 'Europe/Chisinau',     col: '#fbbf24', wl_en: 'European Nightingale, Skylark & Moldovan Doina Strings',  wl_fr: 'Rossignol d’Europe, Alouette & Cordes Doina' },
    { id: 'paris',      iata: 'CDG', iso: 'FR', reg: 'europe',   en: 'Paris',          fr: 'Paris',          c_en: 'France',         c_fr: 'France',         lat: 48.8566, lng: 2.3522,   tz: 'Europe/Paris',        col: '#f59e0b', wl_en: 'Luxembourg Garden Blackbird, Robin & Parisian Rhodes',    wl_fr: 'Merle du Luxembourg, Rouge-Gorge & Rhodes Parisien' },
    { id: 'tokyo',      iata: 'HND', iso: 'JP', reg: 'asia',     en: 'Tokyo',          fr: 'Tokyo',          c_en: 'Japan',          c_fr: 'Japon',          lat: 35.6762, lng: 139.6503, tz: 'Asia/Tokyo',          col: '#ec4899', wl_en: 'Japanese Bush Warbler (Uguisu), Cicadas & Plucked Koto',  wl_fr: 'Bouscarle Uguisu, Cigales & Koto Japonais' },
    { id: 'bucharest',  iata: 'OTP', iso: 'RO', reg: 'europe',   en: 'Bucharest',      fr: 'Bucarest',       c_en: 'Romania',        c_fr: 'Roumanie',       lat: 44.4268, lng: 26.1025,  tz: 'Europe/Bucharest',    col: '#38bdf8', wl_en: 'Carpathian Skylark, Nightingale, Bowed Strings & Harp',   wl_fr: 'Alouette des Carpates, Rossignol, Cordes & Harpe' },
    { id: 'newyork',    iata: 'JFK', iso: 'US', reg: 'americas', en: 'New York',       fr: 'New York',       c_en: 'United States',  c_fr: 'États-Unis',     lat: 40.7128, lng: -74.0060, tz: 'America/New_York',    col: '#06b6d4', wl_en: 'Central Park Wood Thrush, Red-tailed Hawk & Jazz Rhodes', wl_fr: 'Grive de Central Park, Buse & Rhodes Jazz' },
    { id: 'london',     iata: 'LHR', iso: 'GB', reg: 'europe',   en: 'London',         fr: 'Londres',        c_en: 'United Kingdom', c_fr: 'Royaume-Uni',    lat: 51.5072, lng: -0.1276,  tz: 'Europe/London',       col: '#818cf8', wl_en: 'Hyde Park European Robin, Soft Drizzle & Felt Piano',     wl_fr: 'Rouge-Gorge de Hyde Park, Bruine & Piano Feutré' },
    { id: 'rome',       iata: 'FCO', iso: 'IT', reg: 'europe',   en: 'Rome',           fr: 'Rome',           c_en: 'Italy',          c_fr: 'Italie',         lat: 41.9028, lng: 12.4964,  tz: 'Europe/Rome',         col: '#fb923c', wl_en: 'Roman Nightingale, Cicadas & Mediterranean Harp',         wl_fr: 'Rossignol Romain, Cigales & Harpe Méditerranéenne' },
    { id: 'dubai',      iata: 'DXB', iso: 'AE', reg: 'asia',     en: 'Dubai',          fr: 'Dubaï',          c_en: 'UAE',            c_fr: 'Émirats Arabes', lat: 25.2048, lng: 55.2708,  tz: 'Asia/Dubai',          col: '#eab308', wl_en: 'Soaring Desert Hawk, Oasis Songbirds & Arabian Oud',      wl_fr: 'Faucon du Désert, Oiseaux d’Oasis & Oud Arabe' },
    { id: 'miami',      iata: 'MIA', iso: 'US', reg: 'americas', en: 'Miami',          fr: 'Miami',          c_en: 'United States',  c_fr: 'États-Unis',     lat: 25.7617, lng: -80.1918, tz: 'America/New_York',    col: '#f43f5e', wl_en: 'Atlantic Humpback Whales, Sea Gulls & Sunset Synthwave',  wl_fr: 'Baleines Atlantiques, Goélands & Synthé Couchant' },
    { id: 'barcelona',  iata: 'BCN', iso: 'ES', reg: 'europe',   en: 'Barcelona',      fr: 'Barcelone',      c_en: 'Spain',          c_fr: 'Espagne',        lat: 41.3874, lng: 2.1686,   tz: 'Europe/Madrid',       col: '#f97316', wl_en: 'Mediterranean Sea Gulls, Cicadas & Spanish Nylon Guitar', wl_fr: 'Goélands, Cigales d’Été & Guitare Espagnole' },
    { id: 'toronto',    iata: 'YYZ', iso: 'CA', reg: 'americas', en: 'Toronto',        fr: 'Toronto',        c_en: 'Canada',         c_fr: 'Canada',         lat: 43.6532, lng: -79.3832, tz: 'America/Toronto',     col: '#60a5fa', wl_en: 'Northern Cardinal, Lake Ontario Loon & Dawn Piano',       wl_fr: 'Cardinal Rouge, Huard du Lac Ontario & Piano Aube' },
    { id: 'monaco',     iata: 'MCM', iso: 'MC', reg: 'europe',   en: 'Monaco',         fr: 'Monaco',         c_en: 'Monaco',         c_fr: 'Monaco',         lat: 43.7384, lng: 7.4246,   tz: 'Europe/Monaco',       col: '#fde047', wl_en: 'Riviera Sea Gulls, Coastal Waves & Concert Harp',         wl_fr: 'Goélands de la Riviera, Vagues & Harpe' },
    { id: 'losangeles', iata: 'LAX', iso: 'US', reg: 'americas', en: 'Los Angeles',    fr: 'Los Angeles',    c_en: 'United States',  c_fr: 'États-Unis',     lat: 34.0522, lng: -118.2437,tz: 'America/Los_Angeles', col: '#c084fc', wl_en: 'Red-tailed Hawk, Pacific Orca & Humpback Whales',         wl_fr: 'Buse Californienne & Baleines du Pacifique' },
    { id: 'seoul',      iata: 'ICN', iso: 'KR', reg: 'asia',     en: 'Seoul',          fr: 'Séoul',          c_en: 'South Korea',    c_fr: 'Corée du Sud',   lat: 37.5665, lng: 126.9780, tz: 'Asia/Seoul',          col: '#2dd4bf', wl_en: 'Korean Magpie, Han River Night Rain & Plucked Koto',      wl_fr: 'Pie Coréenne, Pluie Nocturne & Koto Lo-Fi' },
    { id: 'geneva',     iata: 'GVA', iso: 'CH', reg: 'europe',   en: 'Geneva',         fr: 'Genève',         c_en: 'Switzerland',    c_fr: 'Suisse',         lat: 46.2044, lng: 6.1432,   tz: 'Europe/Zurich',       col: '#22d3ee', wl_en: 'Alpine Skylark, Mountain Breeze & Lake Léman Harp',       wl_fr: 'Alouette Alpine, Brise & Harpe du Lac Léman' },
    { id: 'singapore',  iata: 'SIN', iso: 'SG', reg: 'asia',     en: 'Singapore',      fr: 'Singapour',      c_en: 'Singapore',      c_fr: 'Singapour',      lat: 1.3521,  lng: 103.8198, tz: 'Asia/Singapore',      col: '#34d399', wl_en: 'Equatorial Songbirds, Tropical Cicadas & Garden Harp',    wl_fr: 'Oiseaux Tropicaux, Cigales & Harpe des Jardins' },
    { id: 'sydney',     iata: 'SYD', iso: 'AU', reg: 'asia',     en: 'Sydney',         fr: 'Sydney',         c_en: 'Australia',      c_fr: 'Australie',      lat: -33.8688,lng: 151.2093, tz: 'Australia/Sydney',    col: '#0ea5e9', wl_en: 'Laughing Kookaburra, Harbour Whales & Oceanic Harp',      wl_fr: 'Kookaburra Rieur, Baleines & Harpe Océanique' },
    { id: 'rio',        iata: 'GIG', iso: 'BR', reg: 'americas', en: 'Rio de Janeiro', fr: 'Rio de Janeiro', c_en: 'Brazil',         c_fr: 'Brésil',         lat: -22.9068,lng: -43.1729, tz: 'America/Sao_Paulo',   col: '#facc15', wl_en: 'Brazilian Sabiá-laranjeira & Bossa Nova Nylon Guitar',    wl_fr: 'Sabiá Brésilien & Guitare Bossa Nova' },
    { id: 'istanbul',   iata: 'IST', iso: 'TR', reg: 'europe',   en: 'Istanbul',       fr: 'Istanbul',       c_en: 'Türkiye',        c_fr: 'Turquie',        lat: 41.0082, lng: 28.9784,  tz: 'Europe/Istanbul',     col: '#f59e0b', wl_en: 'Healing Istanbul Cat Purr, Bosphorus Gulls & Oud',        wl_fr: 'Ronron d’Istanbul, Goélands & Oud du Bosphore' },
    { id: 'berlin',     iata: 'BER', iso: 'DE', reg: 'europe',   en: 'Berlin',         fr: 'Berlin',         c_en: 'Germany',        c_fr: 'Allemagne',      lat: 52.5200, lng: 13.4050,  tz: 'Europe/Berlin',       col: '#a3e635', wl_en: 'Tiergarten Nightingale, Night Rain & Analog Synthwave',   wl_fr: 'Rossignol du Tiergarten, Pluie & Synthwave' },
    { id: 'amsterdam',  iata: 'AMS', iso: 'NL', reg: 'europe',   en: 'Amsterdam',      fr: 'Amsterdam',      c_en: 'Netherlands',    c_fr: 'Pays-Bas',       lat: 52.3676, lng: 4.9041,   tz: 'Europe/Amsterdam',    col: '#fb923c', wl_en: 'Canal Robin, Sea Gulls, Morning Rhodes & Guitar',         wl_fr: 'Rouge-Gorge des Canaux, Goélands & Rhodes' },
    { id: 'lisbon',     iata: 'LIS', iso: 'PT', reg: 'europe',   en: 'Lisbon',         fr: 'Lisbonne',       c_en: 'Portugal',       c_fr: 'Portugal',       lat: 38.7223, lng: -9.1393,  tz: 'Europe/Lisbon',       col: '#fbbf24', wl_en: 'Alfama Nightingale, Atlantic Gulls & Fado Cello Guitar',  wl_fr: 'Rossignol d’Alfama, Goélands & Guitare Fado' },
    { id: 'cairo',      iata: 'CAI', iso: 'EG', reg: 'africa',   en: 'Cairo',          fr: 'Le Caire',       c_en: 'Egypt',          c_fr: 'Égypte',         lat: 30.0444, lng: 31.2357,  tz: 'Africa/Cairo',        col: '#f59e0b', wl_en: 'Nile Songbirds, Desert Hawk & Egyptian Plucked Oud',      wl_fr: 'Oiseaux du Nil, Faucon & Oud Égyptien' }
  ];

  // Live ambient sky routes (tiny shimmering planes orbiting real great circles!)
  var AMBIENT_FLIGHTS = [
    { a: 'chisinau', b: 'montreal', speed: 0.018, phase: 0.12 },
    { a: 'montreal', b: 'paris',    speed: 0.021, phase: 0.54 },
    { a: 'paris',    b: 'tokyo',    speed: 0.015, phase: 0.28 },
    { a: 'newyork',  b: 'london',   speed: 0.023, phase: 0.78 },
    { a: 'dubai',    b: 'sydney',   speed: 0.014, phase: 0.41 },
    { a: 'barcelona',b: 'rio',      speed: 0.017, phase: 0.66 }
  ];

  var CITY_MAP = {};
  CITIES.forEach(function (c) { CITY_MAP[c.id] = c; });
  var DEG = Math.PI / 180;

  // ── CRISP INLINE SVG FLAGS (Never shows raw "CA" / "MD" text on Windows!) ─
  function flagSvg(iso, w, h) {
    w = w || 18; h = h || 12;
    var body = '';
    if (iso === 'CA') body = '<rect width="5" height="12" fill="#d80621"/><rect x="5" width="8" height="12" fill="#fff"/><rect x="13" width="5" height="12" fill="#d80621"/><polygon points="9,2.7 10.1,5 12,4.8 10.6,6.4 11.2,8.1 9.5,7.4 9.4,9.3 8.6,9.3 8.5,7.4 6.8,8.1 7.4,6.4 6,4.8 7.9,5" fill="#d80621"/>';
    else if (iso === 'MD') body = '<rect width="6" height="12" fill="#0046ae"/><rect x="6" width="6" height="12" fill="#ffd200"/><rect x="12" width="6" height="12" fill="#cc092f"/><rect x="8" y="4" width="2" height="4" fill="#7c4a12"/>';
    else if (iso === 'RO') body = '<rect width="6" height="12" fill="#002b7f"/><rect x="6" width="6" height="12" fill="#fcd116"/><rect x="12" width="6" height="12" fill="#ce1126"/>';
    else if (iso === 'FR') body = '<rect width="6" height="12" fill="#002395"/><rect x="6" width="6" height="12" fill="#fff"/><rect x="12" width="6" height="12" fill="#ed2939"/>';
    else if (iso === 'IT') body = '<rect width="6" height="12" fill="#009246"/><rect x="6" width="6" height="12" fill="#fff"/><rect x="12" width="6" height="12" fill="#ce2b37"/>';
    else if (iso === 'JP') body = '<rect width="18" height="12" fill="#fff"/><circle cx="9" cy="6" r="3.3" fill="#bc002d"/>';
    else if (iso === 'US') body = '<rect width="18" height="12" fill="#fff"/><rect y="0" width="18" height="1.7" fill="#b22234"/><rect y="3.4" width="18" height="1.7" fill="#b22234"/><rect y="6.8" width="18" height="1.7" fill="#b22234"/><rect y="10.2" width="18" height="1.8" fill="#b22234"/><rect width="8" height="6.8" fill="#3c3b6e"/>';
    else if (iso === 'GB') body = '<rect width="18" height="12" fill="#012169"/><path d="M0 0L18 12M18 0L0 12" stroke="#fff" stroke-width="2.2"/><path d="M9 0V12M0 6H18" stroke="#fff" stroke-width="3.2"/><path d="M9 0V12M0 6H18" stroke="#c8102e" stroke-width="1.8"/>';
    else if (iso === 'ES') body = '<rect width="18" height="3" fill="#aa151b"/><rect y="3" width="18" height="6" fill="#f1bf00"/><rect y="9" width="18" height="3" fill="#aa151b"/>';
    else if (iso === 'DE') body = '<rect width="18" height="4" fill="#111"/><rect y="4" width="18" height="4" fill="#dd0000"/><rect y="8" width="18" height="4" fill="#ffce00"/>';
    else if (iso === 'NL') body = '<rect width="18" height="4" fill="#ae1c28"/><rect y="4" width="18" height="4" fill="#fff"/><rect y="8" width="18" height="4" fill="#21468b"/>';
    else if (iso === 'PT') body = '<rect width="7" height="12" fill="#006600"/><rect x="7" width="11" height="12" fill="#ff0000"/><circle cx="7" cy="6" r="2.2" fill="#ffcc00"/>';
    else if (iso === 'CH') body = '<rect width="18" height="12" fill="#d52b1e"/><rect x="7.5" y="2.5" width="3" height="7" fill="#fff"/><rect x="5.5" y="4.5" width="7" height="3" fill="#fff"/>';
    else if (iso === 'BR') body = '<rect width="18" height="12" fill="#009c3b"/><polygon points="9,1.5 16,6 9,10.5 2,6" fill="#ffdf00"/><circle cx="9" cy="6" r="2.2" fill="#002776"/>';
    else if (iso === 'TR') body = '<rect width="18" height="12" fill="#e30a17"/><circle cx="7.8" cy="6" r="2.9" fill="#fff"/><circle cx="8.8" cy="6" r="2.3" fill="#e30a17"/>';
    else if (iso === 'AE') body = '<rect x="4.5" width="13.5" height="4" fill="#00732f"/><rect x="4.5" y="4" width="13.5" height="4" fill="#fff"/><rect x="4.5" y="8" width="13.5" height="4" fill="#111"/><rect width="4.8" height="12" fill="#ff0000"/>';
    else if (iso === 'MC') body = '<rect width="18" height="6" fill="#ef3340"/><rect y="6" width="18" height="6" fill="#fff"/>';
    else if (iso === 'SG') body = '<rect width="18" height="6" fill="#ef3340"/><rect y="6" width="18" height="6" fill="#fff"/><circle cx="4.3" cy="3" r="1.9" fill="#fff"/><circle cx="5.0" cy="3" r="1.5" fill="#ef3340"/><circle cx="6.2" cy="2.3" r="0.35" fill="#fff"/><circle cx="6.7" cy="3.1" r="0.35" fill="#fff"/><circle cx="6.0" cy="3.8" r="0.35" fill="#fff"/>';
    else if (iso === 'KR') body = '<rect width="18" height="12" fill="#fff"/><path d="M9 3a3 3 0 0 1 0 6" fill="#cd2e3a"/><path d="M9 3a3 3 0 0 0 0 6" fill="#0047a0"/>';
    else if (iso === 'EG') body = '<rect width="18" height="4" fill="#ce1126"/><rect y="4" width="18" height="4" fill="#fff"/><rect y="8" width="18" height="4" fill="#111"/>';
    else body = '<rect width="18" height="12" fill="#012169"/><rect width="8" height="5" fill="#fff"/><rect x="3" width="2" height="5" fill="#c8102e"/><rect y="1.7" width="8" height="1.6" fill="#c8102e"/><circle cx="13.5" cy="7.5" r="1.4" fill="#fff"/>';
    return '<svg viewBox="0 0 18 12" width="' + w + '" height="' + h + '" style="border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,0.28);vertical-align:-1px;flex-shrink:0;" aria-hidden="true">' + body + '</svg>';
  }

  // ── STREAM-ONLY PROTECTED RAM DECODER (REMOANT1 XOR VAULT) ───────────────
  function cityHash32(cityId) {
    var h = 0x811c9dc5;
    for (var i = 0; i < cityId.length; i++) {
      h ^= cityId.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  function unmaskContainer(rawBuf, cityId) {
    var bytes = new Uint8Array(rawBuf);
    if (bytes.length < 16) throw new Error('Invalid stream');
    var magic = 'REMOANT1';
    for (var m = 0; m < 8; m++) {
      if (bytes[m] !== magic.charCodeAt(m)) throw new Error('Protected stream failed');
    }
    var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var salt = dv.getUint32(8, true);
    var seed = (salt ^ cityHash32(cityId) ^ 0xA5C3F197) >>> 0;
    var payloadLen = bytes.length - 12;
    var out = new Uint8Array(payloadLen);
    var s = seed || 0x20260420;
    var i = 0;
    while (i + 4 <= payloadLen) {
      s ^= (s << 13) >>> 0;
      s ^= (s >>> 17) >>> 0;
      s ^= (s << 5) >>> 0;
      var k = s >>> 0;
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
      var k2 = s >>> 0;
      for (var j = 0; i + j < payloadLen; j++) {
        out[i + j] = bytes[12 + i + j] ^ ((k2 >>> (j * 8)) & 0xff);
      }
    }
    return out.buffer;
  }

  // ── SOLAR & GREAT-CIRCLE MATH ────────────────────────────────────────────
  function getSubsolarPoint() {
    var now = new Date();
    var start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
    var dayOfYear = Math.floor((now - start) / 86400000);
    var decl = -23.44 * Math.cos(((360 / 365) * (dayOfYear + 10)) * DEG);
    var utcHours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
    var subLng = (12 - utcHours) * 15;
    while (subLng > 180) subLng -= 360;
    while (subLng < -180) subLng += 360;
    return { lat: decl, lng: subLng };
  }

  function latLngToVec3(latDeg, lngDeg) {
    var la = latDeg * DEG, lo = lngDeg * DEG, cl = Math.cos(la);
    return { x: cl * Math.sin(lo), y: Math.sin(la), z: cl * Math.cos(lo) };
  }

  function getSunDot(latDeg, lngDeg, sunVec) {
    var v = latLngToVec3(latDeg, lngDeg);
    return v.x * sunVec.x + v.y * sunVec.y + v.z * sunVec.z;
  }

  function haversineKm(a, b) {
    var R = 6371;
    var dLat = (b.lat - a.lat) * DEG;
    var dLng = (b.lng - a.lng) * DEG;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * DEG) * Math.cos(b.lat * DEG) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)));
  }

  // Spherical linear interpolation (true great circle!) between two lat/lng points
  function slerpLatLng(a, b, t) {
    var va = latLngToVec3(a.lat, a.lng);
    var vb = latLngToVec3(b.lat, b.lng);
    var dot = Math.max(-1, Math.min(1, va.x * vb.x + va.y * vb.y + va.z * vb.z));
    var omega = Math.acos(dot);
    if (omega < 0.0005) return { lat: a.lat, lng: a.lng };
    var so = Math.sin(omega);
    var fa = Math.sin((1 - t) * omega) / so;
    var fb = Math.sin(t * omega) / so;
    var x = va.x * fa + vb.x * fb;
    var y = va.y * fa + vb.y * fb;
    var z = va.z * fa + vb.z * fb;
    return {
      lat: Math.asin(Math.max(-1, Math.min(1, y))) / DEG,
      lng: Math.atan2(x, z) / DEG
    };
  }

  function getLocalTimeStr(tz) {
    try {
      return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    } catch (_) { return '--:--'; }
  }

  function getLocalHourFloat(tz) {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var h = 0, m = 0;
      parts.forEach(function (p) { if (p.type === 'hour') h = Number(p.value); if (p.type === 'minute') m = Number(p.value); });
      return (h % 24) + m / 60;
    } catch (_) { return 12; }
  }

  function wmoToIcon(code) {
    var c = Number(code);
    if (c === 0) return '☀️';
    if (c <= 3) return '⛅';
    if (c <= 48) return '🌫️';
    if (c <= 67) return '🌧️';
    if (c <= 77) return '❄️';
    if (c <= 82) return '🌦️';
    return '⛈️';
  }

  // ── GPU WEBGL1 RAY-TRACED NASA 3D EARTH SPHERE RENDERER ──────────────────
  function createWebGLEarth(glCanvas, dayImgUrl, nightImgUrl) {
    if (!glCanvas) return null;
    var gl = null;
    try {
      gl = glCanvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'high-performance' }) ||
           glCanvas.getContext('experimental-webgl', { alpha: false, antialias: true });
    } catch (_) { return null; }
    if (!gl) return null;

    var vsSrc = [
      'attribute vec2 aPos;',
      'void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }'
    ].join('\n');

    var fsSrc = [
      'precision highp float;',
      'uniform vec2 uRes;',
      'uniform float uRadius;',
      'uniform float uRotLng;',
      'uniform float uRotLat;',
      'uniform vec3 uSunVec;',
      'uniform float uDayNight;',
      'uniform float uClouds;',
      'uniform float uTime;',
      'uniform float uAudio;',
      'uniform sampler2D uDayTex;',
      'uniform sampler2D uNightTex;',
      'const float PI = 3.14159265359;',
      'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }',
      'float noise(vec2 p){',
      '  vec2 i = floor(p); vec2 f = fract(p);',
      '  vec2 u = f*f*(3.0-2.0*f);',
      '  return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), u.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), u.x), u.y);',
      '}',
      'float fbm(vec2 p){',
      '  float v = 0.0; float a = 0.5;',
      '  for(int k=0; k<4; k++){ v += a * noise(p); p = p * 2.08 + vec2(1.7, 9.2); a *= 0.5; }',
      '  return v;',
      '}',
      'void main(){',
      '  vec2 center = uRes * 0.5;',
      '  vec2 p = (gl_FragCoord.xy - center) / uRadius;',
      '  float r2 = dot(p, p);',
      '  // Deep space background + subtle twinkling starfield',
      '  float bgDist = length((gl_FragCoord.xy - center) / max(uRes.x, uRes.y));',
      '  vec3 space = mix(vec3(0.035, 0.075, 0.165), vec3(0.008, 0.015, 0.042), clamp(bgDist * 1.5, 0.0, 1.0));',
      '  vec2 starCell = floor(gl_FragCoord.xy * 0.19);',
      '  float sh = hash(starCell);',
      '  if(sh > 0.991){',
      '    vec2 sf = fract(gl_FragCoord.xy * 0.19) - 0.5;',
      '    float sd = length(sf);',
      '    float tw = 0.55 + 0.45 * sin(uTime * 2.2 + sh * 400.0);',
      '    space += vec3(0.85, 0.92, 1.0) * smoothstep(0.32, 0.02, sd) * tw * (sh - 0.991) * 110.0;',
      '  }',
      '  // Outer atmospheric Rayleigh glow halo',
      '  float distOut = sqrt(r2) - 1.0;',
      '  if(r2 > 1.0){',
      '    float halo = exp(-distOut * (7.2 - uAudio * 1.6)) * (0.62 + uAudio * 0.25);',
      '    float halo2 = exp(-distOut * 2.6) * 0.14;',
      '    vec3 atmo = vec3(0.22, 0.68, 1.0) * halo + vec3(0.14, 0.36, 0.85) * halo2;',
      '    gl_FragColor = vec4(space + atmo, 1.0);',
      '    return;',
      '  }',
      '  // Exact inverse orthographic rotation matching project3D() to sub-pixel precision!',
      '  float pz = sqrt(max(0.0, 1.0 - r2));',
      '  float cosT = cos(uRotLat); float sinT = sin(uRotLat);',
      '  float x0 = p.x;',
      '  float y0 = p.y * cosT + pz * sinT;',
      '  float z0 = -p.y * sinT + pz * cosT;',
      '  float lat = asin(clamp(y0, -1.0, 1.0));',
      '  float dLng = atan(x0, z0);',
      '  float lng = dLng - uRotLng;',
      '  float u = fract((lng / (2.0 * PI)) + 0.5);',
      '  float v = clamp(0.5 - (lat / PI), 0.001, 0.999);',
      '  vec3 dayCol = texture2D(uDayTex, vec2(u, v)).rgb;',
      '  vec3 nightCol = texture2D(uNightTex, vec2(u, v)).rgb;',
      '  // Slightly enrich daylight vibrancy & boost warm golden NASA city lights',
      '  dayCol = pow(dayCol, vec3(0.92)) * vec3(1.06, 1.08, 1.12);',
      '  float cityLum = max(0.0, nightCol.r - nightCol.b * 0.55);',
      '  vec3 nightBase = nightCol * vec3(0.65, 0.82, 1.15) + vec3(1.0, 0.74, 0.28) * pow(cityLum, 1.25) * 2.6;',
      '  // Real-time solar illumination in world coordinates',
      '  float cl = cos(lat);',
      '  vec3 wNorm = vec3(cl * sin(lng), sin(lat), cl * cos(lng));',
      '  float sunDot = dot(wNorm, normalize(uSunVec));',
      '  float dayMix = uDayNight > 0.5 ? smoothstep(-0.14, 0.22, sunDot) : 0.92;',
      '  float lit = uDayNight > 0.5 ? (0.34 + 0.78 * max(0.0, sunDot)) : (0.55 + 0.50 * pz);',
      '  // Subtle specular ocean glint on sunlit water',
      '  float isOcean = smoothstep(0.03, 0.14, dayCol.b - max(dayCol.r, dayCol.g * 0.95));',
      '  vec3 viewDir = normalize(vec3(sin(-uRotLng)*cosT, sinT, cos(-uRotLng)*cosT));',
      '  vec3 halfV = normalize(normalize(uSunVec) + viewDir);',
      '  float spec = pow(max(0.0, dot(wNorm, halfV)), 28.0) * isOcean * dayMix * 0.34;',
      '  vec3 surf = mix(nightBase, dayCol * lit + vec3(0.75, 0.90, 1.0) * spec, dayMix);',
      '  // Golden-hour sunrise / sunset terminator band!',
      '  if(uDayNight > 0.5){',
      '    float twi = exp(-pow((sunDot + 0.01) / 0.105, 2.0));',
      '    surf += vec3(0.98, 0.42, 0.12) * twi * 0.24;',
      '  }',
      '  // Seamless drifting translucent 3D world-space clouds (zero Pacific seam!)',
      '  if(uClouds > 0.5){',
      '    float ca = uTime * 0.022;',
      '    float cca = cos(ca); float sca = sin(ca);',
      '    vec3 wn = vec3(wNorm.x * cca - wNorm.z * sca, wNorm.y, wNorm.x * sca + wNorm.z * cca);',
      '    vec2 cp1 = wn.xy * 2.8 + vec2(wn.z * 1.9, -wn.z * 1.3);',
      '    vec2 cp2 = wn.zy * 3.1 + vec2(-wn.x * 1.7, wn.x * 2.1);',
      '    float cn = 0.55 * fbm(cp1 + vec2(fbm(cp2 * 1.25), 0.0)) + 0.45 * fbm(cp2 * 1.35 + vec2(2.4, -1.7));',
      '    float cMask = smoothstep(0.55, 0.80, cn) * 0.36 * (1.0 - smoothstep(0.86, 1.0, abs(lat)/(PI*0.5)));',
      '    vec3 cCol = mix(vec3(0.10, 0.18, 0.32), vec3(0.94, 0.97, 1.0), dayMix);',
      '    surf = mix(surf, cCol, cMask);',
      '  }',
      '  // Atmospheric inner Fresnel rim scattering',
      '  float fresnel = pow(1.0 - pz, 2.8);',
      '  vec3 rimCol = mix(vec3(0.16, 0.48, 0.92), vec3(0.38, 0.80, 1.0), dayMix);',
      '  surf += rimCol * fresnel * (0.58 + uAudio * 0.22);',
      '  gl_FragColor = vec4(clamp(surf, 0.0, 1.0), 1.0);',
      '}'
    ].join('\n');

    function compile(type, src) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
      return sh;
    }
    var vs = compile(gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;

    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var locPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    var ready = { day: false, night: false };
    function loadTex(unit, url, key, fallbackRgba) {
      var tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(fallbackRgba));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      var im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = function () {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        ready[key] = true;
      };
      im.src = url;
      return tex;
    }

    loadTex(0, dayImgUrl, 'day', [14, 48, 96, 255]);
    loadTex(1, nightImgUrl, 'night', [6, 16, 38, 255]);

    var u = {
      res: gl.getUniformLocation(prog, 'uRes'),
      rad: gl.getUniformLocation(prog, 'uRadius'),
      rotLng: gl.getUniformLocation(prog, 'uRotLng'),
      rotLat: gl.getUniformLocation(prog, 'uRotLat'),
      sunVec: gl.getUniformLocation(prog, 'uSunVec'),
      dayNight: gl.getUniformLocation(prog, 'uDayNight'),
      clouds: gl.getUniformLocation(prog, 'uClouds'),
      time: gl.getUniformLocation(prog, 'uTime'),
      audio: gl.getUniformLocation(prog, 'uAudio'),
      dayTex: gl.getUniformLocation(prog, 'uDayTex'),
      nightTex: gl.getUniformLocation(prog, 'uNightTex')
    };
    gl.uniform1i(u.dayTex, 0);
    gl.uniform1i(u.nightTex, 1);

    return {
      isReady: function () { return ready.day || ready.night; },
      render: function (W, H, R, rotLngDeg, rotLatDeg, sunVec, showDayNight, showClouds, timeSec, audioEnergy) {
        gl.viewport(0, 0, W, H);
        gl.useProgram(prog);
        gl.uniform2f(u.res, W, H);
        gl.uniform1f(u.rad, R);
        gl.uniform1f(u.rotLng, rotLngDeg * DEG);
        gl.uniform1f(u.rotLat, rotLatDeg * DEG);
        gl.uniform3f(u.sunVec, sunVec.x, sunVec.y, sunVec.z);
        gl.uniform1f(u.dayNight, showDayNight ? 1.0 : 0.0);
        gl.uniform1f(u.clouds, showClouds ? 1.0 : 0.0);
        gl.uniform1f(u.time, timeSec);
        gl.uniform1f(u.audio, audioEnergy);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
  }

  // ── MAIN 4D WILDLIFE SOUND GLOBE CONTROLLER ──────────────────────────────
  function initGlobeApp() {
    var root = document.getElementById('remoGlobeApp');
    if (!root || root.dataset.bound === '1') return;
    root.dataset.bound = '1';

    var isFr = (root.getAttribute('data-lang') || document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
    var assetPrefix = root.getAttribute('data-asset-prefix') || '';
    var streamBase = assetPrefix + 'audio/anthems/';
    var cityImgBase = assetPrefix + 'img/cities/';
    var earthDayUrl = assetPrefix + 'img/earth/earth-day.jpg';
    var earthNightUrl = assetPrefix + 'img/earth/earth-night.jpg';

    var $ = function (id) { return document.getElementById(id); };
    var glCanvas = $('globeWebglCanvas');
    var canvas = $('globeStageCanvas');
    var ctx = canvas ? canvas.getContext('2d') : null;
    if (!canvas || !ctx) return;

    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    canvas.addEventListener('dragstart', function (e) { e.preventDefault(); });

    var webglEarth = createWebGLEarth(glCanvas, earthDayUrl, earthNightUrl);
    var eqCanvas = $('globeEqCanvas');
    var eqCtx = eqCanvas ? eqCanvas.getContext('2d') : null;

    var btnPlay = $('btnGlobePlay');
    var btnRandom = $('btnGlobeRandom');
    var btnDawn = $('btnGlobeDawn');
    var btnTour = $('btnGlobeTour');
    var btnRain = $('btnGlobeRain');
    var btnClouds = $('btnGlobeClouds');
    var btnDayNight = $('btnGlobeDayNight');
    var btnGuessMode = $('btnGlobeGuess');
    var btnZoomIn = $('btnGlobeZoomIn');
    var btnZoomOut = $('btnGlobeZoomOut');
    var btnZoomReset = $('btnGlobeZoomReset');
    var volRange = $('rngGlobeVol');

    // Dual-City Mixer UI
    var selMixCity = $('selGlobeMixCity');
    var rngMixBlend = $('rngGlobeMixBlend');
    var lblMixStatus = $('lblGlobeMixStatus');
    var btnMixClear = $('btnGlobeMixClear');

    // Guess Game Banner UI
    var guessBanner = $('globeGuessBanner');
    var guessPrompt = $('globeGuessPrompt');
    var guessFeedback = $('globeGuessFeedback');
    var guessStreakLbl = $('globeGuessStreak');
    var btnGuessNext = $('btnGlobeGuessNext');
    var btnGuessShare = $('btnGlobeGuessShare');
    var btnGuessExit = $('btnGlobeGuessExit');

    // Inspector UI
    var cardPhoto = $('globeCityPhoto');
    var cardDayBadge = $('globeCityDayBadge');
    var cardTitle = $('globeCityTitle');
    var cardMeta = $('globeCityMeta');
    var cardWildlife = $('globeCityWildlife');
    var linkFlight = $('globeLinkFlight');
    var linkFocus = $('globeLinkFocus');
    var linkHistory = $('globeLinkHistory');
    var btnShareCity = $('btnGlobeShareCity');
    var statusTxt = $('globeStatusTxt');
    var cityRail = $('globeCityRail');

    var L = isFr ? {
      play: '▶️ Écouter cette Ville',
      pause: '⏸️ Pause',
      loading: '⏳ Chargement sécurisé...',
      playing: '🔊 Lecture NASA 3D — Chants d’oiseaux réels & instruments (Streaming protégé)',
      paused: '⏸️ En pause — cliquez sur une ville sur la Terre pour l’écouter',
      tourOn: '⏹️ Stop Auto-Tour',
      tourOff: '✨ Auto-Tour',
      rainOn: '🌧️ Pluie 4D : ON',
      rainOff: '🌧️ Pluie 4D',
      cloudsOn: '☁️ Nuages : ON',
      cloudsOff: '☁️ Nuages : OFF',
      day: '☀️ Jour',
      dawn: '🌅 Aube / Crépuscule',
      night: '🌙 Nuit',
      copied: '✓ Lien copié !',
      scoreCopied: '✓ Score copié !',
      dragHint: '👆 Glissez la Terre NASA 3D • Zoomez (+) sur l’Europe • Touchez une ville pour l’écouter !',
      mixOff: 'Aucune 2ᵉ ville — choisissez une ville pour fusionner 2 ambiances mondiales en direct !',
      mixOn: '🎧 Fusion en direct : {a} ({pa}%) + {b} ({pb}%)',
      guessListen: '🎧 Écoutez les oiseaux mystères… puis tournez la Terre et cliquez sur la bonne ville !',
      guessSpotOn: '🔥 PARFAIT ! 0 km — C’était bien {city} !',
      guessClose: '👏 Très proche ! {km} km de {city}.',
      guessFar: '🌍 C’était {city} (à {km} km de votre clic).',
      guessTitle: '❓ Ville Mystère (Mode Jeu)',
      guessHint: 'Écoutez attentivement les oiseaux et instruments locaux puis cliquez un point sur le globe !'
    } : {
      play: '▶️ Listen to City',
      pause: '⏸️ Pause',
      loading: '⏳ Loading protected stream...',
      playing: '🔊 Streaming Live — Real Local Birdsong & Acoustic Instruments (Stream-Only)',
      paused: '⏸️ Paused — click any glowing city on Earth to tune in',
      tourOn: '⏹️ Stop Tour',
      tourOff: '✨ Auto-Tour',
      rainOn: '🌧️ 4D Rain: ON',
      rainOff: '🌧️ 4D Rain',
      cloudsOn: '☁️ Clouds: ON',
      cloudsOff: '☁️ Clouds: OFF',
      day: '☀️ Daytime',
      dawn: '🌅 Golden Hour',
      night: '🌙 Nighttime',
      copied: '✓ Link Copied!',
      scoreCopied: '✓ Score Copied!',
      dragHint: '👆 Drag the 3D NASA Earth • Zoom (+) into Europe • Tap any glowing city to listen!',
      mixOff: 'Pick a 2nd city to blend TWO world soundscapes together in real time!',
      mixOn: '🎧 Live Blend: {a} ({pa}%) + {b} ({pb}%)',
      guessListen: '🎧 Listen to the mystery birdsong… spin Earth and tap which city you hear!',
      guessSpotOn: '🔥 SPOT ON! 0 km — It was {city}!',
      guessClose: '👏 So close! {km} km away from {city}.',
      guessFar: '🌍 It was {city} ({km} km from your guess).',
      guessTitle: '❓ Mystery City (Blind Mode)',
      guessHint: 'Listen closely to the local birds & cultural instruments, then tap a glowing dot on Earth!'
    };

    var sp = new URLSearchParams(window.location.search || '');
    var initCityId = (sp.get('city') || 'montreal').toLowerCase();
    if (!CITY_MAP[initCityId]) initCityId = 'montreal';
    var initMixId = (sp.get('mix') || '').toLowerCase();
    if (!CITY_MAP[initMixId] || initMixId === initCityId) initMixId = '';

    var state = {
      activeId: initCityId,
      mixId: initMixId,
      mixBlend: 0.42, // 0 = 100% city A, 1 = 100% city B
      prevId: null,
      arcAnim: 0,
      rotLng: -CITY_MAP[initCityId].lng,
      rotLat: Math.max(-55, Math.min(55, CITY_MAP[initCityId].lat * 0.72)),
      targetLng: -CITY_MAP[initCityId].lng,
      targetLat: Math.max(-55, Math.min(55, CITY_MAP[initCityId].lat * 0.72)),
      velLng: 0,
      velLat: 0,
      dragging: false,
      dragMoved: false,
      lastX: 0,
      lastY: 0,
      zoom: 1.0,
      targetZoom: 1.0,
      showDayNight: true,
      showClouds: true,
      autoTour: false,
      tourTimer: 0,
      playing: false,
      rainOn: false,
      hoveredId: null,
      filter: 'all',
      weather: {},
      projected: [],
      frameTime: 0,
      // Mystery Birdsong Blind Mode
      guessMode: false,
      guessSecretId: '',
      guessPickedId: '',
      guessRevealed: false,
      guessStreak: 0,
      guessTotal: 0,
      guessBestKm: null
    };

    // Audio RAM engine (dual channel for live 2-city mixing + soft 4D rain!)
    var audioCtx = null;
    var masterGain = null;
    var analyser = null;
    var freqData = null;
    var bufCache = new Map();
    var srcA = null, gainA = null;
    var srcB = null, gainB = null;
    var rainNodes = [];
    var playTokenA = 0, playTokenB = 0;

    function cityName(c) { return isFr ? c.fr : c.en; }
    function cityCountry(c) { return isFr ? c.c_fr : c.c_en; }
    function cityWildlife(c) { return isFr ? c.wl_fr : c.wl_en; }

    function ensureAudioCtx() {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error('Web Audio unsupported');
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = volRange ? Number(volRange.value) / 100 : 0.85;
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.78;
        masterGain.connect(analyser);
        analyser.connect(audioCtx.destination);
        freqData = new Uint8Array(analyser.frequencyBinCount);
      }
      if (audioCtx.state === 'suspended') return audioCtx.resume();
      return Promise.resolve();
    }

    function fetchDecodedAnthem(cityId) {
      if (bufCache.has(cityId)) return Promise.resolve(bufCache.get(cityId));
      var url = streamBase + cityId + '.rem';
      return fetch(url, { credentials: 'same-origin', headers: { 'Range': 'bytes=0-' } })
        .then(function (r) {
          if (r.status === 200 || r.status === 206) return r.arrayBuffer();
          return fetch(url, { credentials: 'same-origin' }).then(function (r2) {
            if (!r2.ok) throw new Error('HTTP ' + r2.status);
            return r2.arrayBuffer();
          });
        })
        .then(function (raw) {
          var payload = unmaskContainer(raw, cityId);
          return new Promise(function (resolve, reject) {
            var p = audioCtx.decodeAudioData(payload, resolve, reject);
            if (p && typeof p.then === 'function') p.then(resolve, reject);
          });
        })
        .then(function (buf) {
          if (bufCache.size >= 5) {
            var oldest = bufCache.keys().next().value;
            if (oldest) bufCache.delete(oldest);
          }
          bufCache.set(cityId, buf);
          return buf;
        });
    }

    function fadeOutPair(oldSrc, oldGain, sec) {
      if (!oldSrc || !oldGain || !audioCtx) return;
      try {
        var now = audioCtx.currentTime;
        oldGain.gain.cancelScheduledValues(now);
        oldGain.gain.setValueAtTime(Math.max(0.001, oldGain.gain.value), now);
        oldGain.gain.linearRampToValueAtTime(0.0001, now + (sec || 0.6));
        setTimeout(function () {
          try { oldSrc.stop(); } catch (_) {}
          try { oldSrc.disconnect(); oldGain.disconnect(); } catch (_) {}
        }, Math.round(((sec || 0.6) + 0.12) * 1000));
      } catch (_) {}
    }

    function applyMixGains() {
      if (!audioCtx) return;
      var now = audioCtx.currentTime;
      var hasMix = Boolean(state.mixId && !state.guessMode && srcB && gainB);
      var targetA = hasMix ? Math.cos(state.mixBlend * Math.PI * 0.5) * 0.95 : 0.95;
      var targetB = hasMix ? Math.sin(state.mixBlend * Math.PI * 0.5) * 0.95 : 0.0001;
      if (gainA) try { gainA.gain.setTargetAtTime(Math.max(0.05, targetA), now, 0.06); } catch (_) {}
      if (gainB) try { gainB.gain.setTargetAtTime(Math.max(0.0001, targetB), now, 0.06); } catch (_) {}
    }

    function updateMixStatusUI() {
      if (!lblMixStatus) return;
      if (!state.mixId || state.mixId === state.activeId) {
        lblMixStatus.textContent = L.mixOff;
        if (btnMixClear) btnMixClear.style.display = 'none';
        return;
      }
      var ca = CITY_MAP[state.activeId], cb = CITY_MAP[state.mixId];
      var pb = Math.round(state.mixBlend * 100);
      var pa = 100 - pb;
      lblMixStatus.textContent = L.mixOn
        .replace('{a}', cityName(ca)).replace('{pa}', String(pa))
        .replace('{b}', cityName(cb)).replace('{pb}', String(pb));
      if (btnMixClear) btnMixClear.style.display = 'inline-flex';
    }

    function stopMixTrack() {
      playTokenB++;
      fadeOutPair(srcB, gainB, 0.45);
      srcB = null; gainB = null;
      applyMixGains();
    }

    function startMixTrack(cityId) {
      if (!cityId || cityId === state.activeId || state.guessMode) { stopMixTrack(); return; }
      var tok = ++playTokenB;
      ensureAudioCtx()
        .then(function () { return fetchDecodedAnthem(cityId); })
        .then(function (buf) {
          if (tok !== playTokenB || !state.playing) return;
          fadeOutPair(srcB, gainB, 0.5);
          var s = audioCtx.createBufferSource();
          s.buffer = buf; s.loop = true;
          var g = audioCtx.createGain();
          g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
          s.connect(g); g.connect(masterGain);
          s.start(audioCtx.currentTime, 0);
          srcB = s; gainB = g;
          applyMixGains();
          if (typeof window.remoTrack === 'function') {
            try { window.remoTrack('sound_globe_dual_mix', { a: state.activeId, b: cityId }); } catch (_) {}
          }
        }).catch(function () {});
    }

    function playCityStream(cityId) {
      var tok = ++playTokenA;
      if (btnPlay) { btnPlay.disabled = true; btnPlay.textContent = L.loading; }
      ensureAudioCtx()
        .then(function () { return fetchDecodedAnthem(cityId); })
        .then(function (buf) {
          if (tok !== playTokenA) return;
          fadeOutPair(srcA, gainA, 0.7);
          var s = audioCtx.createBufferSource();
          s.buffer = buf; s.loop = true;
          var g = audioCtx.createGain();
          var now = audioCtx.currentTime;
          g.gain.setValueAtTime(0.0001, now);
          var tgt = (state.mixId && !state.guessMode) ? Math.max(0.15, Math.cos(state.mixBlend * Math.PI * 0.5) * 0.95) : 0.95;
          g.gain.linearRampToValueAtTime(tgt, now + 0.85);
          s.connect(g); g.connect(masterGain);
          s.start(now, state.guessMode ? Math.min(18, Math.max(0, buf.duration * 0.15)) : 0);
          srcA = s; gainA = g;
          state.playing = true;
          if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.pause; btnPlay.classList.add('playing'); }
          if (statusTxt && !state.guessMode) statusTxt.textContent = L.playing;
          if (state.mixId && !state.guessMode && !srcB) startMixTrack(state.mixId);
          if (typeof window.remoTrack === 'function') {
            try { window.remoTrack('sound_globe_city_play', { city_id: cityId }); } catch (_) {}
          }
        })
        .catch(function () {
          if (tok !== playTokenA) return;
          if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.play; btnPlay.classList.remove('playing'); }
        });
    }

    function pauseStream() {
      playTokenA++; playTokenB++;
      fadeOutPair(srcA, gainA, 0.4); srcA = null; gainA = null;
      fadeOutPair(srcB, gainB, 0.4); srcB = null; gainB = null;
      state.playing = false;
      if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.play; btnPlay.classList.remove('playing'); }
      if (statusTxt && !state.guessMode) statusTxt.textContent = L.paused;
    }

    function toggleRainLayer(enable) {
      rainNodes.forEach(function (n) {
        try { if (typeof n.stop === 'function') n.stop(); } catch (_) {}
        try { n.disconnect(); } catch (_) {}
      });
      rainNodes = [];
      state.rainOn = Boolean(enable);
      if (btnRain) {
        btnRain.textContent = state.rainOn ? L.rainOn : L.rainOff;
        btnRain.classList.toggle('active', state.rainOn);
      }
      if (!state.rainOn) return;
      ensureAudioCtx().then(function () {
        var sr = audioCtx.sampleRate;
        var buf = audioCtx.createBuffer(1, sr * 3, sr);
        var d = buf.getChannelData(0);
        var b0 = 0, b1 = 0;
        for (var i = 0; i < d.length; i++) {
          var w = Math.random() * 2 - 1;
          b0 = 0.992 * b0 + w * 0.04;
          b1 = 0.96 * b1 + w * 0.06;
          d[i] = (b0 + b1 + w * 0.14) * 0.28;
        }
        var src = audioCtx.createBufferSource(); src.buffer = buf; src.loop = true;
        var bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1450; bp.Q.value = 0.6;
        var g = audioCtx.createGain();
        g.gain.setValueAtTime(0.001, audioCtx.currentTime);
        g.gain.linearRampToValueAtTime(0.24, audioCtx.currentTime + 0.8);
        src.connect(bp); bp.connect(g); g.connect(masterGain);
        src.start();
        rainNodes.push(src, bp, g);
      }).catch(function () {});
    }

    // ── WEATHER + INSPECTOR + CITY RAIL ──────────────────────────────────────
    function fetchWeather(city) {
      if (state.weather[city.id] !== undefined) return;
      state.weather[city.id] = null;
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + city.lat + '&longitude=' + city.lng + '&current=temperature_2m,weather_code&timezone=auto';
      fetch(url).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.current && typeof d.current.temperature_2m === 'number') {
          state.weather[city.id] = { temp: Math.round(d.current.temperature_2m) + '°C', icon: wmoToIcon(d.current.weather_code) };
          if (state.activeId === city.id) updateInspectorUI();
        }
      }).catch(function () {});
    }

    function updateInspectorUI() {
      if (state.guessMode && !state.guessRevealed) {
        if (cardTitle) cardTitle.textContent = L.guessTitle;
        if (cardMeta) cardMeta.textContent = '🌍 24 World Cities • Blind Audio Challenge';
        if (cardWildlife) cardWildlife.textContent = '🎧 ' + L.guessHint;
        if (cardDayBadge) cardDayBadge.textContent = '❓ Mystery';
        if (cardPhoto) cardPhoto.style.filter = 'blur(18px) brightness(0.45)';
        return;
      }
      if (cardPhoto) cardPhoto.style.filter = 'none';
      var c = CITY_MAP[state.activeId] || CITIES[0];
      var sun = getSubsolarPoint();
      var sunVec = latLngToVec3(sun.lat, sun.lng);
      var sd = getSunDot(c.lat, c.lng, sunVec);
      var isDawn = Math.abs(sd) <= 0.14;
      var isDay = sd > 0.14;
      var wx = state.weather[c.id];
      var other = c.id === 'montreal' ? 'paris' : (c.id === 'chisinau' ? 'montreal' : 'tokyo');

      if (cardPhoto) {
        cardPhoto.src = cityImgBase + c.id + '.jpg';
        cardPhoto.alt = cityName(c) + ' — REMO World';
      }
      if (cardDayBadge) {
        var lbl = isDawn ? L.dawn : (isDay ? L.day : L.night);
        cardDayBadge.textContent = lbl + ' · ' + getLocalTimeStr(c.tz);
        cardDayBadge.style.borderColor = isDawn ? 'rgba(251,146,60,0.78)' : (isDay ? 'rgba(251,191,36,0.65)' : 'rgba(56,189,248,0.65)');
        cardDayBadge.style.color = isDawn ? '#fdba74' : (isDay ? '#fde047' : '#7dd3fc');
      }
      if (cardTitle) {
        cardTitle.innerHTML = flagSvg(c.iso, 24, 16) + ' <span>' + cityName(c) + ' (' + c.iata + ')</span>';
      }
      if (cardMeta) {
        cardMeta.textContent = cityCountry(c) + ' • ' + getLocalTimeStr(c.tz) + (wx ? (' • ' + wx.icon + ' ' + wx.temp) : '');
      }
      if (cardWildlife) cardWildlife.textContent = '🐦 ' + cityWildlife(c);

      var homeBase = isFr ? '../' : './';
      var langParam = isFr ? 'fr' : 'en';
      if (linkFlight) linkFlight.href = 'flight.html?from=' + c.id + '&to=' + (state.mixId && state.mixId !== c.id ? state.mixId : other);
      if (linkFocus) linkFocus.href = homeBase + '?tv=' + c.id + '&lang=' + langParam + '&from=globe';
      if (linkHistory) linkHistory.href = 'cities/' + c.id + '.html';
      updateMixStatusUI();
    }

    function populateMixSelect() {
      if (!selMixCity) return;
      var sorted = CITIES.slice().sort(function (a, b) { return cityName(a).localeCompare(cityName(b)); });
      selMixCity.innerHTML = '<option value="">' + (isFr ? '— Aucune (1 ville seule) —' : '— None (Single City) —') + '</option>' +
        sorted.map(function (c) {
          return '<option value="' + c.id + '">' + cityName(c) + ' (' + c.iata + ')</option>';
        }).join('');
      selMixCity.value = state.mixId || '';
    }

    function selectCity(cityId, autoPlay) {
      var city = CITY_MAP[cityId];
      if (!city) return;
      if (state.activeId !== cityId) {
        state.prevId = state.activeId;
        state.arcAnim = 1.0;
      }
      state.activeId = cityId;
      if (state.mixId === cityId) {
        state.mixId = '';
        if (selMixCity) selMixCity.value = '';
        stopMixTrack();
      }
      state.targetLng = -city.lng;
      state.targetLat = Math.max(-55, Math.min(55, city.lat * 0.72));
      state.velLng = 0; state.velLat = 0;
      fetchWeather(city);
      updateInspectorUI();
      syncRailActive();
      if (autoPlay) playCityStream(cityId);
    }

    function findDawnCity() {
      // Find the city closest to 06:30 local morning (real dawn chorus!)
      var best = CITIES[0], bestDiff = 99;
      CITIES.forEach(function (c) {
        var h = getLocalHourFloat(c.tz);
        var d = Math.abs(h - 6.5);
        d = Math.min(d, 24 - d);
        if (d < bestDiff) { bestDiff = d; best = c; }
      });
      return best;
    }

    function renderCityRail() {
      if (!cityRail) return;
      var sun = getSubsolarPoint();
      var sunVec = latLngToVec3(sun.lat, sun.lng);
      var filtered = CITIES.filter(function (c) {
        var sd = getSunDot(c.lat, c.lng, sunVec);
        if (state.filter === 'all') return true;
        if (state.filter === 'day') return sd > 0.02;
        if (state.filter === 'night') return sd <= 0.02;
        if (state.filter === 'dawn') return Math.abs(sd) <= 0.22;
        return c.reg === state.filter;
      });
      cityRail.innerHTML = filtered.map(function (c) {
        var sd = getSunDot(c.lat, c.lng, sunVec);
        var ic = Math.abs(sd) <= 0.14 ? '🌅' : (sd > 0.14 ? '☀️' : '🌙');
        var active = (c.id === state.activeId && !state.guessMode) ? ' active' : '';
        return '<button type="button" class="city-chip' + active + '" data-globe-city="' + c.id + '">' +
          flagSvg(c.iso, 16, 11) + ' <span>' + cityName(c) + '</span> <span style="opacity:0.8;font-size:0.72rem;">' + ic + '</span></button>';
      }).join('');
    }

    function syncRailActive() {
      if (!cityRail) return;
      cityRail.querySelectorAll('.city-chip').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-globe-city') === state.activeId && !state.guessMode);
      });
    }

    // ── MYSTERY BIRDSONG CHALLENGE (BLIND GEOGUESSR MODE!) ───────────────────
    function startGuessRound() {
      if (state.autoTour) {
        state.autoTour = false;
        if (state.tourTimer) { clearInterval(state.tourTimer); state.tourTimer = 0; }
        if (btnTour) { btnTour.textContent = L.tourOff; btnTour.classList.remove('active'); }
      }
      stopMixTrack();
      state.guessMode = true;
      state.guessRevealed = false;
      state.guessPickedId = '';
      var pool = CITIES.filter(function (c) { return c.id !== state.guessSecretId; });
      var secret = pool[Math.floor(Math.random() * pool.length)] || CITIES[0];
      state.guessSecretId = secret.id;
      state.targetZoom = 1.0;
      if (btnGuessMode) btnGuessMode.classList.add('active');
      if (guessBanner) guessBanner.style.display = 'block';
      if (guessPrompt) guessPrompt.textContent = L.guessListen;
      if (guessFeedback) { guessFeedback.textContent = ''; guessFeedback.style.display = 'none'; }
      if (btnGuessNext) btnGuessNext.style.display = 'none';
      if (guessStreakLbl) guessStreakLbl.textContent = '🔥 ' + state.guessStreak + ' / ' + state.guessTotal;
      updateInspectorUI();
      syncRailActive();
      playCityStream(secret.id);
    }

    function submitGuess(pickedId) {
      if (!state.guessMode || state.guessRevealed) return;
      var secret = CITY_MAP[state.guessSecretId];
      var picked = CITY_MAP[pickedId];
      if (!secret || !picked) return;
      state.guessPickedId = pickedId;
      state.guessRevealed = true;
      state.guessTotal++;
      var km = picked.id === secret.id ? 0 : haversineKm(picked, secret);
      if (km === 0 || km < 900) state.guessStreak++;
      else state.guessStreak = 0;
      if (state.guessBestKm === null || km < state.guessBestKm) state.guessBestKm = km;

      state.activeId = secret.id;
      state.targetLng = -secret.lng;
      state.targetLat = Math.max(-55, Math.min(55, secret.lat * 0.72));
      fetchWeather(secret);
      updateInspectorUI();

      var msg;
      if (km === 0) msg = L.guessSpotOn.replace('{city}', cityName(secret));
      else if (km < 900) msg = L.guessClose.replace('{km}', km.toLocaleString('en-US')).replace('{city}', cityName(secret));
      else msg = L.guessFar.replace('{city}', cityName(secret)).replace('{km}', km.toLocaleString('en-US'));
      if (guessFeedback) {
        guessFeedback.textContent = msg + ' (🐦 ' + cityWildlife(secret) + ')';
        guessFeedback.style.color = km === 0 ? '#6ee7b7' : (km < 900 ? '#fde047' : '#fda4af');
        guessFeedback.style.display = 'block';
      }
      if (guessStreakLbl) guessStreakLbl.textContent = '🔥 ' + state.guessStreak + ' / ' + state.guessTotal;
      if (btnGuessNext) btnGuessNext.style.display = 'inline-flex';
      if (typeof window.remoTrack === 'function') {
        try { window.remoTrack('sound_globe_guess', { km: km, hit: km === 0 }); } catch (_) {}
      }
    }

    function exitGuessMode() {
      state.guessMode = false;
      state.guessRevealed = false;
      state.guessPickedId = '';
      if (btnGuessMode) btnGuessMode.classList.remove('active');
      if (guessBanner) guessBanner.style.display = 'none';
      updateInspectorUI();
      syncRailActive();
    }

    // ── EXACT 3D PROJECTION & SMART ANTI-OVERLAP OVERLAY ─────────────────────
    function project3D(latDeg, lngDeg, cx, cy, R) {
      var la = latDeg * DEG;
      var dLng = (lngDeg + state.rotLng) * DEG;
      var x0 = Math.cos(la) * Math.sin(dLng);
      var y0 = Math.sin(la);
      var z0 = Math.cos(la) * Math.cos(dLng);
      var tilt = state.rotLat * DEG;
      var cosT = Math.cos(tilt), sinT = Math.sin(tilt);
      return {
        x: cx + x0 * R,
        y: cy - (y0 * cosT - z0 * sinT) * R,
        z: y0 * sinT + z0 * cosT
      };
    }

    function boxesOverlap(a, b) {
      return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
    }

    function drawGreatCircleArc(ca, cb, cx, cy, R, strokeStyle, lineWidth, liftScale, dashed) {
      ctx.save();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      if (dashed) ctx.setLineDash([5, 5]);
      ctx.beginPath();
      var started = false;
      for (var i = 0; i <= 36; i++) {
        var t = i / 36;
        var ll = slerpLatLng(ca, cb, t);
        var lift = 1 + Math.sin(t * Math.PI) * (liftScale || 0.12);
        var p = project3D(ll.lat, ll.lng, cx, cy, R * lift);
        if (p.z > 0.02) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else { started = false; }
      }
      ctx.stroke();
      ctx.restore();
    }

    function renderEqBar() {
      if (!eqCtx || !eqCanvas) return;
      var w = eqCanvas.width, h = eqCanvas.height;
      eqCtx.clearRect(0, 0, w, h);
      var bars = 32, gap = 3, bw = Math.max(2, (w - gap * (bars - 1)) / bars);
      for (var i = 0; i < bars; i++) {
        var norm = (state.playing && freqData)
          ? Math.max(0.08, freqData[Math.min(freqData.length - 1, Math.floor((i / bars) * 44))] / 255)
          : (0.12 + 0.08 * Math.abs(Math.sin(state.frameTime * 2 + i * 0.4)));
        var bh = Math.max(3, norm * (h - 4));
        var x = i * (bw + gap), y = (h - bh) * 0.5;
        var g = eqCtx.createLinearGradient(0, y, 0, y + bh);
        g.addColorStop(0, '#fbbf24');
        g.addColorStop(0.55, '#38bdf8');
        g.addColorStop(1, '#34d399');
        eqCtx.fillStyle = g;
        eqCtx.fillRect(x, y, bw, bh);
      }
    }

    function drawFrame() {
      state.frameTime += 0.016;
      var W = canvas.width, H = canvas.height;
      var cx = W * 0.5, cy = H * 0.5;
      state.zoom += (state.targetZoom - state.zoom) * 0.14;
      var R = Math.min(W, H) * 0.425 * state.zoom;

      if (!state.dragging) {
        if (Math.abs(state.velLng) > 0.02 || Math.abs(state.velLat) > 0.02) {
          state.rotLng += state.velLng;
          state.rotLat = Math.max(-68, Math.min(68, state.rotLat + state.velLat));
          state.velLng *= 0.92;
          state.velLat *= 0.92;
          state.targetLng = state.rotLng;
          state.targetLat = state.rotLat;
        } else {
          var dL = ((state.targetLng - state.rotLng + 540) % 360) - 180;
          state.rotLng += dL * 0.085;
          state.rotLat += (state.targetLat - state.rotLat) * 0.085;
        }
      }
      if (state.arcAnim > 0) state.arcAnim = Math.max(0, state.arcAnim - 0.012);

      var audioEnergy = 0;
      if (state.playing && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        var sum = 0;
        for (var fi = 0; fi < 20; fi++) sum += freqData[fi];
        audioEnergy = sum / (20 * 255);
      }

      var sun = getSubsolarPoint();
      var sunVec = latLngToVec3(sun.lat, sun.lng);

      // 1. Render GPU WebGL1 photorealistic NASA Earth underneath!
      if (webglEarth) {
        webglEarth.render(W, H, R, state.rotLng, state.rotLat, sunVec, state.showDayNight, state.showClouds, state.frameTime, audioEnergy);
        ctx.clearRect(0, 0, W, H);
      } else {
        // Fallback 2D shaded sphere if WebGL is unavailable
        ctx.fillStyle = '#040919';
        ctx.fillRect(0, 0, W, H);
        var fb = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.1, cx, cy, R);
        fb.addColorStop(0, '#133a75'); fb.addColorStop(1, '#040c21');
        ctx.fillStyle = fb;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      }

      // 2. Subtle animated ambient airplanes along real great-circle world corridors!
      AMBIENT_FLIGHTS.forEach(function (fl) {
        var ca = CITY_MAP[fl.a], cb = CITY_MAP[fl.b];
        if (!ca || !cb) return;
        drawGreatCircleArc(ca, cb, cx, cy, R, 'rgba(125,211,252,0.14)', 1, 0.06, false);
        var t = (state.frameTime * fl.speed + fl.phase) % 1;
        var posLL = slerpLatLng(ca, cb, t);
        var nxtLL = slerpLatLng(ca, cb, Math.min(0.999, t + 0.015));
        var lift = 1 + Math.sin(t * Math.PI) * 0.06;
        var pNow = project3D(posLL.lat, posLL.lng, cx, cy, R * lift);
        if (pNow.z > 0.08) {
          var pNxt = project3D(nxtLL.lat, nxtLL.lng, cx, cy, R * lift);
          var ang = Math.atan2(pNxt.y - pNow.y, pNxt.x - pNow.x);
          ctx.save();
          ctx.translate(pNow.x, pNow.y);
          ctx.rotate(ang);
          ctx.fillStyle = 'rgba(253,224,71,0.88)';
          ctx.shadowColor = '#fbbf24';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.moveTo(4.2, 0);
          ctx.lineTo(-2.8, -2.5);
          ctx.lineTo(-1.4, 0);
          ctx.lineTo(-2.8, 2.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });

      // 3. Dual-City Active Live Mix Bridge Arc (pulsing golden energy!)
      if (state.mixId && !state.guessMode && CITY_MAP[state.activeId] && CITY_MAP[state.mixId]) {
        ctx.save();
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 14;
        drawGreatCircleArc(CITY_MAP[state.activeId], CITY_MAP[state.mixId], cx, cy, R, 'rgba(251,191,36,0.92)', 2.8, 0.16, false);
        ctx.restore();
      }

      // 4. Shooting-star hop arc when switching cities
      if (state.prevId && state.arcAnim > 0 && !state.guessMode && CITY_MAP[state.prevId] && CITY_MAP[state.activeId]) {
        drawGreatCircleArc(CITY_MAP[state.prevId], CITY_MAP[state.activeId], cx, cy, R, 'rgba(56,189,248,' + (state.arcAnim * 0.85).toFixed(2) + ')', 2.4, 0.13, true);
      }

      // 5. Blind Guess Mode reveal arc (shows player's guess -> real secret city!)
      if (state.guessMode && state.guessRevealed && state.guessPickedId && state.guessSecretId && state.guessPickedId !== state.guessSecretId) {
        drawGreatCircleArc(CITY_MAP[state.guessPickedId], CITY_MAP[state.guessSecretId], cx, cy, R, '#fb7185', 2.6, 0.15, true);
      }

      // 6. Draw all visible city beacons (sorted back-to-front)
      state.projected = [];
      var visible = [];
      CITIES.forEach(function (c) {
        var pr = project3D(c.lat, c.lng, cx, cy, R);
        if (pr.z > 0.05) {
          var sd = getSunDot(c.lat, c.lng, sunVec);
          var ent = { city: c, x: pr.x, y: pr.y, z: pr.z, sd: sd };
          state.projected.push(ent);
          visible.push(ent);
        }
      });
      visible.sort(function (a, b) { return a.z - b.z; });

      visible.forEach(function (it) {
        var c = it.city;
        var isAct = (!state.guessMode || state.guessRevealed) && c.id === state.activeId;
        var isMix = (!state.guessMode) && c.id === state.mixId;
        var isWrongPick = state.guessMode && state.guessRevealed && c.id === state.guessPickedId && c.id !== state.guessSecretId;
        var isHov = c.id === state.hoveredId;
        var rDot = isAct ? 7.2 : (isMix ? 6.4 : (isHov ? 6.2 : 4.2));

        ctx.save();
        if (isAct || isMix) {
          var pulse = (state.frameTime * (state.playing ? 1.45 : 0.75) + (isMix ? 0.5 : 0)) % 1;
          ctx.strokeStyle = isMix ? ('rgba(52,211,153,' + (0.85 - pulse * 0.8).toFixed(2) + ')') : ('rgba(253,224,71,' + (0.92 - pulse * 0.85).toFixed(2) + ')');
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(it.x, it.y, 9 + pulse * (22 + audioEnergy * 15), 0, Math.PI * 2);
          ctx.stroke();
        }
        var col = isWrongPick ? '#fb7185' : (isAct ? '#fde047' : (isMix ? '#34d399' : (it.sd > 0.08 ? '#38bdf8' : '#fbbf24')));
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = isAct || isMix ? 16 : 9;
        ctx.beginPath();
        ctx.arc(it.x, it.y, rDot, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = (isAct || isMix) ? 2.1 : 1.1;
        ctx.stroke();
        ctx.restore();
      });

      // 7. SMART ANTI-OVERLAP LABEL SOLVER (ZERO stacked/messy text in Europe!)
      if (!state.guessMode || state.guessRevealed) {
        var labelOrder = visible.slice().sort(function (a, b) {
          var pa = (a.city.id === state.activeId ? 100 : (a.city.id === state.mixId ? 85 : (a.city.id === state.hoveredId ? 70 : a.z * 10)));
          var pb = (b.city.id === state.activeId ? 100 : (b.city.id === state.mixId ? 85 : (b.city.id === state.hoveredId ? 70 : b.z * 10)));
          return pb - pa;
        });
        var placedBoxes = [];
        labelOrder.forEach(function (it) {
          var c = it.city;
          var isAct = c.id === state.activeId;
          var isMix = c.id === state.mixId;
          var isHov = c.id === state.hoveredId;
          if (!isAct && !isMix && !isHov && it.z < (state.zoom > 1.35 ? 0.25 : 0.45)) return;

          var lbl = cityName(c);
          ctx.font = (isAct || isMix ? '900 12.5px' : '700 11px') + ' system-ui, sans-serif';
          var tw = ctx.measureText(lbl).width;
          var bw = tw + 14, bh = 20;
          // Try 4 clean anchor positions around the beacon (right, left, top, bottom)
          var cands = [
            { x: it.x + 10, y: it.y - bh / 2 },
            { x: it.x - bw - 10, y: it.y - bh / 2 },
            { x: it.x - bw / 2, y: it.y - bh - 9 },
            { x: it.x - bw / 2, y: it.y + 9 }
          ];
          var chosen = null;
          for (var ci = 0; ci < cands.length; ci++) {
            var ca = cands[ci];
            if (ca.x < 8 || ca.x + bw > W - 8 || ca.y < 52 || ca.y + bh > H - 8) continue;
            var box = { x1: ca.x - 3, y1: ca.y - 2, x2: ca.x + bw + 3, y2: ca.y + bh + 2 };
            var hit = placedBoxes.some(function (pb) { return boxesOverlap(box, pb); });
            if (!hit || isAct) {
              chosen = { x: ca.x, y: ca.y, box: box };
              break;
            }
          }
          if (!chosen) return;
          placedBoxes.push(chosen.box);

          ctx.save();
          ctx.fillStyle = isAct ? 'rgba(5,8,22,0.92)' : (isMix ? 'rgba(4,28,24,0.92)' : 'rgba(5,8,22,0.78)');
          ctx.strokeStyle = isAct ? '#fbbf24' : (isMix ? '#34d399' : (isHov ? '#38bdf8' : 'rgba(148,163,184,0.38)'));
          ctx.lineWidth = (isAct || isMix) ? 1.6 : 1;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(chosen.x, chosen.y, bw, bh, 7);
          else ctx.rect(chosen.x, chosen.y, bw, bh);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isAct ? '#fde047' : (isMix ? '#6ee7b7' : '#f1f5f9');
          ctx.textBaseline = 'middle';
          ctx.fillText(lbl, chosen.x + 7, chosen.y + bh / 2 + 0.5);
          ctx.restore();
        });
      }

      // 8. Top-left crisp NASA Live Earth HUD pill
      ctx.save();
      ctx.fillStyle = 'rgba(4,8,22,0.78)';
      ctx.strokeStyle = 'rgba(56,189,248,0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(14, 14, 272, 30, 15); else ctx.rect(14, 14, 272, 30);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#34d399';
      ctx.beginPath(); ctx.arc(28, 29, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px monospace';
      ctx.fillStyle = '#bae6fd';
      ctx.textBaseline = 'middle';
      ctx.fillText('LIVE NASA EARTH • ' + getLocalTimeStr('UTC') + ' UTC • 24 CITIES', 38, 29.5);
      ctx.restore();

      renderEqBar();
      window.requestAnimationFrame(drawFrame);
    }

    // ── POINTER / TOUCH DRAG + PINCH + CLICK HIT-TEST ────────────────────────
    function getCanvasPos(ev) {
      var rect = canvas.getBoundingClientRect();
      var cx = ev.touches && ev.touches.length ? ev.touches[0].clientX : ev.clientX;
      var cy = ev.touches && ev.touches.length ? ev.touches[0].clientY : ev.clientY;
      return {
        x: ((cx - rect.left) / Math.max(1, rect.width)) * canvas.width,
        y: ((cy - rect.top) / Math.max(1, rect.height)) * canvas.height
      };
    }

    function hitTestCity(px, py) {
      var best = null, bestD = 22;
      state.projected.forEach(function (it) {
        var d = Math.hypot(it.x - px, it.y - py);
        if (d < bestD) { bestD = d; best = it.city; }
      });
      return best;
    }

    var onDown = function (ev) {
      var pt = getCanvasPos(ev);
      state.dragging = true;
      state.dragMoved = false;
      state.lastX = pt.x; state.lastY = pt.y;
      state.velLng = 0; state.velLat = 0;
    };

    var onMove = function (ev) {
      var pt = getCanvasPos(ev);
      if (!state.dragging) {
        var hit = hitTestCity(pt.x, pt.y);
        state.hoveredId = hit ? hit.id : null;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        return;
      }
      var dx = pt.x - state.lastX, dy = pt.y - state.lastY;
      if (Math.hypot(dx, dy) > 3) state.dragMoved = true;
      var sens = 0.34 / Math.max(0.85, state.zoom * 0.85);
      state.rotLng += dx * sens;
      state.rotLat = Math.max(-68, Math.min(68, state.rotLat + dy * (sens * 0.84)));
      state.targetLng = state.rotLng; state.targetLat = state.rotLat;
      state.velLng = dx * sens * 0.65; state.velLat = dy * sens * 0.55;
      state.lastX = pt.x; state.lastY = pt.y;
      canvas.style.cursor = 'grabbing';
    };

    var onUp = function (ev) {
      if (!state.dragging) return;
      state.dragging = false;
      canvas.style.cursor = 'grab';
      if (!state.dragMoved) {
        var pt = getCanvasPos(ev.changedTouches ? { clientX: ev.changedTouches[0].clientX, clientY: ev.changedTouches[0].clientY } : ev);
        var hit = hitTestCity(pt.x, pt.y);
        if (hit) {
          if (state.guessMode && !state.guessRevealed) submitGuess(hit.id);
          else selectCity(hit.id, true);
        }
      }
    };

    canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    canvas.addEventListener('touchstart', function (ev) { if (ev.touches.length === 1) onDown(ev); }, { passive: true });
    canvas.addEventListener('touchmove', function (ev) {
      if (state.dragging && ev.touches.length === 1) { ev.preventDefault(); onMove(ev); }
    }, { passive: false });
    window.addEventListener('touchend', onUp);
    canvas.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      state.targetZoom = Math.max(0.85, Math.min(2.6, state.targetZoom - ev.deltaY * 0.0011));
    }, { passive: false });

    // ── CONTROLS BINDING ─────────────────────────────────────────────────────
    if (btnZoomIn) btnZoomIn.addEventListener('click', function () { state.targetZoom = Math.min(2.6, state.targetZoom * 1.32); });
    if (btnZoomOut) btnZoomOut.addEventListener('click', function () { state.targetZoom = Math.max(0.85, state.targetZoom / 1.32); });
    if (btnZoomReset) btnZoomReset.addEventListener('click', function () { state.targetZoom = 1.0; });

    if (btnPlay) {
      btnPlay.addEventListener('click', function () {
        if (state.playing) pauseStream();
        else playCityStream(state.guessMode ? state.guessSecretId : state.activeId);
      });
    }
    if (btnRandom) {
      btnRandom.addEventListener('click', function () {
        if (state.guessMode) exitGuessMode();
        var choices = CITIES.filter(function (c) { return c.id !== state.activeId; });
        var pick = choices[Math.floor(Math.random() * choices.length)];
        if (pick) selectCity(pick.id, true);
      });
    }
    if (btnDawn) {
      btnDawn.addEventListener('click', function () {
        if (state.guessMode) exitGuessMode();
        var dc = findDawnCity();
        state.showDayNight = true;
        if (btnDayNight) btnDayNight.classList.add('active');
        selectCity(dc.id, true);
      });
    }
    if (btnTour) {
      btnTour.addEventListener('click', function () {
        if (state.guessMode) exitGuessMode();
        state.autoTour = !state.autoTour;
        btnTour.textContent = state.autoTour ? L.tourOn : L.tourOff;
        btnTour.classList.toggle('active', state.autoTour);
        if (state.tourTimer) { clearInterval(state.tourTimer); state.tourTimer = 0; }
        if (state.autoTour) {
          if (!state.playing) playCityStream(state.activeId);
          state.tourTimer = setInterval(function () {
            var idx = CITIES.findIndex(function (c) { return c.id === state.activeId; });
            selectCity(CITIES[(idx + 1) % CITIES.length].id, true);
          }, 22000);
        }
      });
    }
    if (btnRain) btnRain.addEventListener('click', function () { toggleRainLayer(!state.rainOn); });
    if (btnClouds) {
      btnClouds.addEventListener('click', function () {
        state.showClouds = !state.showClouds;
        btnClouds.textContent = state.showClouds ? L.cloudsOn : L.cloudsOff;
        btnClouds.classList.toggle('active', state.showClouds);
      });
    }
    if (btnDayNight) {
      btnDayNight.addEventListener('click', function () {
        state.showDayNight = !state.showDayNight;
        btnDayNight.classList.toggle('active', state.showDayNight);
      });
    }
    if (volRange) {
      volRange.addEventListener('input', function () {
        var v = Math.max(0, Math.min(1, Number(volRange.value) / 100));
        if (masterGain && audioCtx) {
          try { masterGain.gain.setTargetAtTime(v, audioCtx.currentTime, 0.03); } catch (_) { masterGain.gain.value = v; }
        }
      });
    }

    // Dual-City Mixer bindings
    if (selMixCity) {
      selMixCity.addEventListener('change', function () {
        var v = selMixCity.value;
        state.mixId = (v && v !== state.activeId && CITY_MAP[v]) ? v : '';
        if (!state.mixId) selMixCity.value = '';
        updateMixStatusUI();
        if (state.mixId) {
          if (!state.playing) playCityStream(state.activeId);
          else startMixTrack(state.mixId);
        } else {
          stopMixTrack();
        }
        updateInspectorUI();
      });
    }
    if (rngMixBlend) {
      rngMixBlend.addEventListener('input', function () {
        state.mixBlend = Math.max(0.05, Math.min(0.95, Number(rngMixBlend.value) / 100));
        applyMixGains();
        updateMixStatusUI();
      });
    }
    if (btnMixClear) {
      btnMixClear.addEventListener('click', function () {
        state.mixId = '';
        if (selMixCity) selMixCity.value = '';
        stopMixTrack();
        updateInspectorUI();
      });
    }

    // Guess Mode bindings
    if (btnGuessMode) {
      btnGuessMode.addEventListener('click', function () {
        if (state.guessMode) exitGuessMode();
        else startGuessRound();
      });
    }
    if (btnGuessNext) btnGuessNext.addEventListener('click', startGuessRound);
    if (btnGuessExit) btnGuessExit.addEventListener('click', exitGuessMode);
    if (btnGuessShare) {
      btnGuessShare.addEventListener('click', function () {
        var txt = (isFr
          ? ('🌍🐦 J’ai joué au défi REMO Globe Sonore ! Série : ' + state.guessStreak + '/' + state.guessTotal + ' — Peux-tu reconnaître une ville au chant de ses oiseaux ? 👉 https://remoworld.com/fr/globe.html')
          : ('🌍🐦 I played the REMO Birdsong Globe Challenge! Streak: ' + state.guessStreak + '/' + state.guessTotal + ' — Can you guess a city from its real birds? 👉 https://remoworld.com/globe.html'));
        var orig = btnGuessShare.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            btnGuessShare.textContent = L.scoreCopied;
            setTimeout(function () { btnGuessShare.textContent = orig; }, 2000);
          }).catch(function () {});
        }
      });
    }

    if (btnShareCity) {
      btnShareCity.addEventListener('click', function () {
        var u = new URL(window.location.origin + window.location.pathname);
        u.searchParams.set('city', state.activeId);
        if (state.mixId) u.searchParams.set('mix', state.mixId);
        var url = u.toString();
        var orig = btnShareCity.getAttribute('data-orig') || btnShareCity.textContent;
        btnShareCity.setAttribute('data-orig', orig);
        var done = function () {
          btnShareCity.textContent = L.copied;
          setTimeout(function () { btnShareCity.textContent = orig; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done).catch(done);
        else done();
      });
    }

    if (cityRail) {
      cityRail.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-globe-city]');
        if (!btn) return;
        var cid = btn.getAttribute('data-globe-city');
        if (state.guessMode && !state.guessRevealed) submitGuess(cid);
        else selectCity(cid, true);
      });
    }

    root.querySelectorAll('[data-globe-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        root.querySelectorAll('[data-globe-filter]').forEach(function (x) { x.classList.remove('active'); });
        chip.classList.add('active');
        state.filter = chip.getAttribute('data-globe-filter') || 'all';
        renderCityRail();
      });
    });

    // Boot
    populateMixSelect();
    renderCityRail();
    selectCity(state.activeId, false);
    if (statusTxt) statusTxt.textContent = L.dragHint;
    drawFrame();

    setInterval(function () {
      updateInspectorUI();
      renderCityRail();
    }, 30000);

    window.REMO_SOUND_GLOBE = {
      selectCity: selectCity,
      pause: pauseStream,
      startGuessRound: startGuessRound,
      getActiveCity: function () { return state.activeId; },
      hasWebGL: function () { return Boolean(webglEarth); }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGlobeApp);
  else initGlobeApp();
})();
