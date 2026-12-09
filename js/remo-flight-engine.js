/* ════════════════════════════════════════════════════════════════════════════
   ✈️ REMO World — Interactive 4D Wildlife Flight Engine (v1)
   - Fly between ANY 2 of 24 World Cities (552 unique routes!)
   - 3-Act Stream-Only Protected Audio:
       Act 1: Departure City Real Birdsong Anthem (.rem decoded strictly in RAM)
       Act 2: High-Altitude Ocean Waves & Whale Call Soundscape (Web Audio synth)
       Act 3: Destination City Real Birdsong Anthem (.rem decoded strictly in RAM)
   - Zero <audio> tags, zero audio Blob URLs, zero MP3 downloads — 100% Stream-Only
   - Real Haversine distance (km/mi), flight time, timezone jump & live Open-Meteo weather
   - Viral Gift Link Mode (?from=...&to=...&for=...&by=...&msg=...) + 9:16 Story PNG Card
   - Strict Bilingual EN / FR · © 2026 REMO World (remoworld.com)
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var CITIES = [
    { id: 'chisinau',   iata: 'RMO', iso: 'MD', flag: '🇲🇩', en: 'Chișinău',       fr: 'Chișinău',       c_en: 'Moldova',        c_fr: 'Moldavie',       lat: 47.0105, lng: 28.8638,  tz: 'Europe/Chisinau',     col: '#fbbf24', wl_en: 'European Nightingale & Doina Strings',     wl_fr: 'Rossignol d’Europe & Cordes Doina' },
    { id: 'montreal',   iata: 'YUL', iso: 'CA', flag: '🇨🇦', en: 'Montréal',       fr: 'Montréal',       c_en: 'Canada',         c_fr: 'Canada',         lat: 45.5017, lng: -73.5673, tz: 'America/Toronto',     col: '#a78bfa', wl_en: 'Black-capped Chickadee & Common Loon',     wl_fr: 'Mésange à Tête Noire & Huard du Québec' },
    { id: 'paris',      iata: 'CDG', iso: 'FR', flag: '🇫🇷', en: 'Paris',          fr: 'Paris',          c_en: 'France',         c_fr: 'France',         lat: 48.8566, lng: 2.3522,   tz: 'Europe/Paris',        col: '#f59e0b', wl_en: 'Garden Blackbird & Parisian Rhodes',       wl_fr: 'Merle des Jardins & Rhodes Parisien' },
    { id: 'bucharest',  iata: 'OTP', iso: 'RO', flag: '🇷🇴', en: 'Bucharest',      fr: 'Bucarest',       c_en: 'Romania',        c_fr: 'Roumanie',       lat: 44.4268, lng: 26.1025,  tz: 'Europe/Bucharest',    col: '#38bdf8', wl_en: 'Carpathian Skylark & Concert Harp',        wl_fr: 'Alouette des Carpates & Harpe' },
    { id: 'tokyo',      iata: 'HND', iso: 'JP', flag: '🇯🇵', en: 'Tokyo',          fr: 'Tokyo',          c_en: 'Japan',          c_fr: 'Japon',          lat: 35.6762, lng: 139.6503, tz: 'Asia/Tokyo',          col: '#ec4899', wl_en: 'Japanese Uguisu Warbler & Koto',           wl_fr: 'Bouscarle Uguisu & Koto Japonais' },
    { id: 'newyork',    iata: 'JFK', iso: 'US', flag: '🇺🇸', en: 'New York',       fr: 'New York',       c_en: 'United States',  c_fr: 'États-Unis',     lat: 40.7128, lng: -74.0060, tz: 'America/New_York',    col: '#06b6d4', wl_en: 'Central Park Wood Thrush & Jazz Rhodes',   wl_fr: 'Grive de Central Park & Rhodes Jazz' },
    { id: 'london',     iata: 'LHR', iso: 'GB', flag: '🇬🇧', en: 'London',         fr: 'Londres',        c_en: 'United Kingdom', c_fr: 'Royaume-Uni',    lat: 51.5072, lng: -0.1276,  tz: 'Europe/London',       col: '#818cf8', wl_en: 'Hyde Park Robin & Felt Piano Rain',        wl_fr: 'Rouge-Gorge de Hyde Park & Piano Feutré' },
    { id: 'rome',       iata: 'FCO', iso: 'IT', flag: '🇮🇹', en: 'Rome',           fr: 'Rome',           c_en: 'Italy',          c_fr: 'Italie',         lat: 41.9028, lng: 12.4964,  tz: 'Europe/Rome',         col: '#fb923c', wl_en: 'Roman Nightingale & Villa Harp',           wl_fr: 'Rossignol Romain & Harpe Méditerranéenne' },
    { id: 'dubai',      iata: 'DXB', iso: 'AE', flag: '🇦🇪', en: 'Dubai',          fr: 'Dubaï',          c_en: 'UAE',            c_fr: 'Émirats Arabes', lat: 25.2048, lng: 55.2708,  tz: 'Asia/Dubai',          col: '#eab308', wl_en: 'Desert Hawk, Oasis Songbirds & Oud',       wl_fr: 'Faucon du Désert, Oiseaux & Oud Arabe' },
    { id: 'miami',      iata: 'MIA', iso: 'US', flag: '🇺🇸', en: 'Miami',          fr: 'Miami',          c_en: 'United States',  c_fr: 'États-Unis',     lat: 25.7617, lng: -80.1918, tz: 'America/New_York',    col: '#f43f5e', wl_en: 'Atlantic Whales, Sea Gulls & Sunset Synth',wl_fr: 'Baleines Atlantiques & Synthé Couchant' },
    { id: 'barcelona',  iata: 'BCN', iso: 'ES', flag: '🇪🇸', en: 'Barcelona',      fr: 'Barcelone',      c_en: 'Spain',          c_fr: 'Espagne',        lat: 41.3874, lng: 2.1686,   tz: 'Europe/Madrid',       col: '#f97316', wl_en: 'Mediterranean Gulls & Spanish Guitar',     wl_fr: 'Goélands & Guitare Espagnole' },
    { id: 'toronto',    iata: 'YYZ', iso: 'CA', flag: '🇨🇦', en: 'Toronto',        fr: 'Toronto',        c_en: 'Canada',         c_fr: 'Canada',         lat: 43.6532, lng: -79.3832, tz: 'America/Toronto',     col: '#60a5fa', wl_en: 'Northern Cardinal & Lake Ontario Loon',    wl_fr: 'Cardinal Rouge & Huard du Lac Ontario' },
    { id: 'monaco',     iata: 'MCM', iso: 'MC', flag: '🇲🇨', en: 'Monaco',         fr: 'Monaco',         c_en: 'Monaco',         c_fr: 'Monaco',         lat: 43.7384, lng: 7.4246,   tz: 'Europe/Monaco',       col: '#fde047', wl_en: 'Riviera Sea Gulls & Concert Harp',         wl_fr: 'Goélands de la Riviera & Harpe' },
    { id: 'losangeles', iata: 'LAX', iso: 'US', flag: '🇺🇸', en: 'Los Angeles',    fr: 'Los Angeles',    c_en: 'United States',  c_fr: 'États-Unis',     lat: 34.0522, lng: -118.2437,tz: 'America/Los_Angeles', col: '#c084fc', wl_en: 'Red-tailed Hawk & Pacific Whales',         wl_fr: 'Buse Californienne & Baleines Pacifique' },
    { id: 'seoul',      iata: 'ICN', iso: 'KR', flag: '🇰🇷', en: 'Seoul',          fr: 'Séoul',          c_en: 'South Korea',    c_fr: 'Corée du Sud',   lat: 37.5665, lng: 126.9780, tz: 'Asia/Seoul',          col: '#2dd4bf', wl_en: 'Korean Magpie, Night Rain & Koto Lo-Fi',   wl_fr: 'Pie Coréenne, Pluie Nocturne & Koto' },
    { id: 'geneva',     iata: 'GVA', iso: 'CH', flag: '🇨🇭', en: 'Geneva',         fr: 'Genève',         c_en: 'Switzerland',    c_fr: 'Suisse',         lat: 46.2044, lng: 6.1432,   tz: 'Europe/Zurich',       col: '#22d3ee', wl_en: 'Alpine Skylark & Lake Léman Harp',         wl_fr: 'Alouette Alpine & Harpe du Léman' },
    { id: 'singapore',  iata: 'SIN', iso: 'SG', flag: '🇸🇬', en: 'Singapore',      fr: 'Singapour',      c_en: 'Singapore',      c_fr: 'Singapour',      lat: 1.3521,  lng: 103.8198, tz: 'Asia/Singapore',      col: '#34d399', wl_en: 'Tropical Songbirds & Equatorial Harp',     wl_fr: 'Oiseaux Tropicaux & Harpe Équatoriale' },
    { id: 'sydney',     iata: 'SYD', iso: 'AU', flag: '🇦🇺', en: 'Sydney',         fr: 'Sydney',         c_en: 'Australia',      c_fr: 'Australie',      lat: -33.8688,lng: 151.2093, tz: 'Australia/Sydney',    col: '#0ea5e9', wl_en: 'Laughing Kookaburra & Harbour Whales',     wl_fr: 'Kookaburra Rieur & Baleines de Sydney' },
    { id: 'rio',        iata: 'GIG', iso: 'BR', flag: '🇧🇷', en: 'Rio de Janeiro', fr: 'Rio de Janeiro', c_en: 'Brazil',         c_fr: 'Brésil',         lat: -22.9068,lng: -43.1729, tz: 'America/Sao_Paulo',   col: '#facc15', wl_en: 'Brazilian Sabiá & Bossa Nova Guitar',      wl_fr: 'Sabiá Brésilien & Guitare Bossa Nova' },
    { id: 'istanbul',   iata: 'IST', iso: 'TR', flag: '🇹🇷', en: 'Istanbul',       fr: 'Istanbul',       c_en: 'Türkiye',        c_fr: 'Turquie',        lat: 41.0082, lng: 28.9784,  tz: 'Europe/Istanbul',     col: '#f59e0b', wl_en: 'Istanbul Cat Purr, Gulls & Bosphorus Oud', wl_fr: 'Ronron d’Istanbul, Goélands & Oud' },
    { id: 'berlin',     iata: 'BER', iso: 'DE', flag: '🇩🇪', en: 'Berlin',         fr: 'Berlin',         c_en: 'Germany',        c_fr: 'Allemagne',      lat: 52.5200, lng: 13.4050,  tz: 'Europe/Berlin',       col: '#a3e635', wl_en: 'Tiergarten Nightingale & Midnight Synth',  wl_fr: 'Rossignol du Tiergarten & Synthé Nocturne' },
    { id: 'amsterdam',  iata: 'AMS', iso: 'NL', flag: '🇳🇱', en: 'Amsterdam',      fr: 'Amsterdam',      c_en: 'Netherlands',    c_fr: 'Pays-Bas',       lat: 52.3676, lng: 4.9041,   tz: 'Europe/Amsterdam',    col: '#fb923c', wl_en: 'Canal Robin, Sea Gulls & Morning Rhodes',  wl_fr: 'Rouge-Gorge des Canaux & Rhodes Matinal' },
    { id: 'lisbon',     iata: 'LIS', iso: 'PT', flag: '🇵🇹', en: 'Lisbon',         fr: 'Lisbonne',       c_en: 'Portugal',       c_fr: 'Portugal',       lat: 38.7223, lng: -9.1393,  tz: 'Europe/Lisbon',       col: '#fbbf24', wl_en: 'Alfama Nightingale & Fado Guitar',         wl_fr: 'Rossignol d’Alfama & Guitare Fado' },
    { id: 'cairo',      iata: 'CAI', iso: 'EG', flag: '🇪🇬', en: 'Cairo',          fr: 'Le Caire',       c_en: 'Egypt',          c_fr: 'Égypte',         lat: 30.0444, lng: 31.2357,  tz: 'Africa/Cairo',        col: '#f59e0b', wl_en: 'Nile Songbirds, Desert Hawk & Oud',        wl_fr: 'Oiseaux du Nil, Faucon & Oud Égyptien' }
  ];

  var CITY_MAP = {};
  CITIES.forEach(function (c) { CITY_MAP[c.id] = c; });

  function getCity(id, fallbackId) {
    var k = String(id || '').toLowerCase().replace(/[^a-z]/g, '');
    return CITY_MAP[k] || CITY_MAP[fallbackId || 'montreal'] || CITIES[0];
  }

  function cleanText(s, maxLen) {
    return String(s || '').replace(/[\r\n\t<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen || 40);
  }

  // Crisp inline SVG flags (never renders raw "AE" / "US" letters on Windows Chrome!)
  function flagSvg(iso, w, h) {
    w = w || 18; h = h || 12;
    var b = '';
    if (iso === 'CA') b = '<rect width="5" height="12" fill="#d80621"/><rect x="5" width="8" height="12" fill="#fff"/><rect x="13" width="5" height="12" fill="#d80621"/><polygon points="9,2.7 10.1,5 12,4.8 10.6,6.4 11.2,8.1 9.5,7.4 9.4,9.3 8.6,9.3 8.5,7.4 6.8,8.1 7.4,6.4 6,4.8 7.9,5" fill="#d80621"/>';
    else if (iso === 'MD') b = '<rect width="6" height="12" fill="#0046ae"/><rect x="6" width="6" height="12" fill="#ffd200"/><rect x="12" width="6" height="12" fill="#cc092f"/><rect x="8" y="4" width="2" height="4" fill="#7c4a12"/>';
    else if (iso === 'RO') b = '<rect width="6" height="12" fill="#002b7f"/><rect x="6" width="6" height="12" fill="#fcd116"/><rect x="12" width="6" height="12" fill="#ce1126"/>';
    else if (iso === 'FR') b = '<rect width="6" height="12" fill="#002395"/><rect x="6" width="6" height="12" fill="#fff"/><rect x="12" width="6" height="12" fill="#ed2939"/>';
    else if (iso === 'IT') b = '<rect width="6" height="12" fill="#009246"/><rect x="6" width="6" height="12" fill="#fff"/><rect x="12" width="6" height="12" fill="#ce2b37"/>';
    else if (iso === 'JP') b = '<rect width="18" height="12" fill="#fff"/><circle cx="9" cy="6" r="3.3" fill="#bc002d"/>';
    else if (iso === 'US') b = '<rect width="18" height="12" fill="#fff"/><rect y="0" width="18" height="1.7" fill="#b22234"/><rect y="3.4" width="18" height="1.7" fill="#b22234"/><rect y="6.8" width="18" height="1.7" fill="#b22234"/><rect y="10.2" width="18" height="1.8" fill="#b22234"/><rect width="8" height="6.8" fill="#3c3b6e"/>';
    else if (iso === 'GB') b = '<rect width="18" height="12" fill="#012169"/><path d="M0 0L18 12M18 0L0 12" stroke="#fff" stroke-width="2.2"/><path d="M9 0V12M0 6H18" stroke="#fff" stroke-width="3.2"/><path d="M9 0V12M0 6H18" stroke="#c8102e" stroke-width="1.8"/>';
    else if (iso === 'ES') b = '<rect width="18" height="3" fill="#aa151b"/><rect y="3" width="18" height="6" fill="#f1bf00"/><rect y="9" width="18" height="3" fill="#aa151b"/>';
    else if (iso === 'DE') b = '<rect width="18" height="4" fill="#111"/><rect y="4" width="18" height="4" fill="#dd0000"/><rect y="8" width="18" height="4" fill="#ffce00"/>';
    else if (iso === 'NL') b = '<rect width="18" height="4" fill="#ae1c28"/><rect y="4" width="18" height="4" fill="#fff"/><rect y="8" width="18" height="4" fill="#21468b"/>';
    else if (iso === 'PT') b = '<rect width="7" height="12" fill="#006600"/><rect x="7" width="11" height="12" fill="#ff0000"/><circle cx="7" cy="6" r="2.2" fill="#ffcc00"/>';
    else if (iso === 'CH') b = '<rect width="18" height="12" fill="#d52b1e"/><rect x="7.5" y="2.5" width="3" height="7" fill="#fff"/><rect x="5.5" y="4.5" width="7" height="3" fill="#fff"/>';
    else if (iso === 'BR') b = '<rect width="18" height="12" fill="#009c3b"/><polygon points="9,1.5 16,6 9,10.5 2,6" fill="#ffdf00"/><circle cx="9" cy="6" r="2.2" fill="#002776"/>';
    else if (iso === 'TR') b = '<rect width="18" height="12" fill="#e30a17"/><circle cx="7.8" cy="6" r="2.9" fill="#fff"/><circle cx="8.8" cy="6" r="2.3" fill="#e30a17"/>';
    else if (iso === 'AE') b = '<rect x="4.5" width="13.5" height="4" fill="#00732f"/><rect x="4.5" y="4" width="13.5" height="4" fill="#fff"/><rect x="4.5" y="8" width="13.5" height="4" fill="#111"/><rect width="4.8" height="12" fill="#ff0000"/>';
    else if (iso === 'MC') b = '<rect width="18" height="6" fill="#ef3340"/><rect y="6" width="18" height="6" fill="#fff"/>';
    else if (iso === 'SG') b = '<rect width="18" height="6" fill="#ef3340"/><rect y="6" width="18" height="6" fill="#fff"/><circle cx="4.3" cy="3" r="1.9" fill="#fff"/><circle cx="5.0" cy="3" r="1.5" fill="#ef3340"/>';
    else if (iso === 'KR') b = '<rect width="18" height="12" fill="#fff"/><path d="M9 3a3 3 0 0 1 0 6" fill="#cd2e3a"/><path d="M9 3a3 3 0 0 0 0 6" fill="#0047a0"/>';
    else if (iso === 'EG') b = '<rect width="18" height="4" fill="#ce1126"/><rect y="4" width="18" height="4" fill="#fff"/><rect y="8" width="18" height="4" fill="#111"/>';
    else b = '<rect width="18" height="12" fill="#012169"/><rect width="8" height="5" fill="#fff"/><rect x="3" width="2" height="5" fill="#c8102e"/><rect y="1.7" width="8" height="1.6" fill="#c8102e"/><circle cx="13.5" cy="7.5" r="1.4" fill="#fff"/>';
    return '<svg viewBox="0 0 18 12" width="' + w + '" height="' + h + '" style="border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,0.28);vertical-align:-1px;flex-shrink:0;" aria-hidden="true">' + b + '</svg>';
  }

  // ── PROTECTED STREAM-ONLY RAM DECODER (Identical REMOANT1 XOR vault) ─────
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
    if (bytes.length < 16) throw new Error('Invalid protected stream');
    var magic = 'REMOANT1';
    for (var m = 0; m < 8; m++) {
      if (bytes[m] !== magic.charCodeAt(m)) throw new Error('Protected stream check failed');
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

  // ── GREAT-CIRCLE AVIATION & LIVE TIME / WEATHER MATH ─────────────────────
  function haversineKm(a, b) {
    var R = 6371;
    var toRad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toRad;
    var dLng = (b.lng - a.lng) * toRad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toRad) * Math.cos(b.lat * toRad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)));
  }

  function formatFlightTime(km) {
    var hrs = (km / 855) + 0.55;
    var h = Math.floor(hrs);
    var m = Math.round((hrs - h) * 60);
    if (m === 60) { h++; m = 0; }
    return h + 'h ' + (m < 10 ? '0' : '') + m + 'm';
  }

  function getLocalTimeStr(tz) {
    try {
      return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    } catch (_) {
      return '--:--';
    }
  }

  function getTzOffsetHours(tz) {
    try {
      var now = new Date();
      var utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
      var tzDate = new Date(now.toLocaleString('en-US', { timeZone: tz }));
      return Math.round(((tzDate - utcDate) / 3600000) * 2) / 2;
    } catch (_) {
      return 0;
    }
  }

  function formatTzDiff(a, b) {
    var diff = getTzOffsetHours(b.tz) - getTzOffsetHours(a.tz);
    if (diff === 0) return '0h';
    return (diff > 0 ? '+' : '') + diff + 'h';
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

  // ── CRISP VECTOR FLAGS FOR ALL 19 COUNTRIES ──────────────────────────────
  function drawVectorFlag(c, iso, x, y, w, h) {
    c.save();
    var f = function (col, rx, ry, rw, rh) {
      c.fillStyle = col;
      c.fillRect(x + rx * w, y + ry * h, rw * w, rh * h);
    };
    if (iso === 'MD') {
      f('#0046ae', 0, 0, 0.34, 1); f('#ffd200', 0.33, 0, 0.34, 1); f('#cc092f', 0.66, 0, 0.34, 1);
      f('#7c4a12', 0.43, 0.32, 0.14, 0.36);
    } else if (iso === 'RO') {
      f('#002b7f', 0, 0, 0.34, 1); f('#fcd116', 0.33, 0, 0.34, 1); f('#ce1126', 0.66, 0, 0.34, 1);
    } else if (iso === 'FR') {
      f('#002395', 0, 0, 0.34, 1); f('#ffffff', 0.33, 0, 0.34, 1); f('#ed2939', 0.66, 0, 0.34, 1);
    } else if (iso === 'IT') {
      f('#009246', 0, 0, 0.34, 1); f('#ffffff', 0.33, 0, 0.34, 1); f('#ce2b37', 0.66, 0, 0.34, 1);
    } else if (iso === 'CA') {
      f('#d80621', 0, 0, 0.26, 1); f('#ffffff', 0.25, 0, 0.50, 1); f('#d80621', 0.74, 0, 0.26, 1);
      c.fillStyle = '#d80621'; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.5, h * 0.24, 0, Math.PI * 2); c.fill();
    } else if (iso === 'US') {
      f('#ffffff', 0, 0, 1, 1);
      for (var i = 0; i < 7; i++) f('#b22234', 0, i * (1 / 13) * 2, 1, 1 / 13);
      f('#3c3b6e', 0, 0, 0.44, 0.54);
    } else if (iso === 'JP') {
      f('#ffffff', 0, 0, 1, 1);
      c.fillStyle = '#bc002d'; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.5, h * 0.29, 0, Math.PI * 2); c.fill();
    } else if (iso === 'GB') {
      f('#012169', 0, 0, 1, 1);
      c.strokeStyle = '#ffffff'; c.lineWidth = Math.max(1.5, h * 0.18);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + h); c.moveTo(x + w, y); c.lineTo(x, y + h); c.stroke();
      f('#ffffff', 0.41, 0, 0.18, 1); f('#ffffff', 0, 0.36, 1, 0.28);
      f('#c8102e', 0.45, 0, 0.10, 1); f('#c8102e', 0, 0.42, 1, 0.16);
    } else if (iso === 'ES') {
      f('#aa151b', 0, 0, 1, 0.26); f('#f1bf00', 0, 0.25, 1, 0.50); f('#aa151b', 0, 0.74, 1, 0.26);
    } else if (iso === 'DE') {
      f('#111827', 0, 0, 1, 0.34); f('#dd0000', 0, 0.33, 1, 0.34); f('#ffce00', 0, 0.66, 1, 0.34);
    } else if (iso === 'NL') {
      f('#ae1c28', 0, 0, 1, 0.34); f('#ffffff', 0, 0.33, 1, 0.34); f('#21468b', 0, 0.66, 1, 0.34);
    } else if (iso === 'PT') {
      f('#006600', 0, 0, 0.40, 1); f('#ff0000', 0.39, 0, 0.61, 1);
      c.fillStyle = '#ffcc00'; c.beginPath(); c.arc(x + w * 0.40, y + h * 0.5, h * 0.22, 0, Math.PI * 2); c.fill();
    } else if (iso === 'CH') {
      f('#d52b1e', 0, 0, 1, 1); f('#ffffff', 0.42, 0.22, 0.16, 0.56); f('#ffffff', 0.26, 0.40, 0.48, 0.20);
    } else if (iso === 'BR') {
      f('#009c3b', 0, 0, 1, 1);
      c.fillStyle = '#ffdf00';
      c.beginPath(); c.moveTo(x + w * 0.5, y + h * 0.12); c.lineTo(x + w * 0.88, y + h * 0.5); c.lineTo(x + w * 0.5, y + h * 0.88); c.lineTo(x + w * 0.12, y + h * 0.5); c.closePath(); c.fill();
      c.fillStyle = '#002776'; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.5, h * 0.20, 0, Math.PI * 2); c.fill();
    } else if (iso === 'TR') {
      f('#e30a17', 0, 0, 1, 1);
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + w * 0.44, y + h * 0.5, h * 0.26, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e30a17'; c.beginPath(); c.arc(x + w * 0.50, y + h * 0.5, h * 0.20, 0, Math.PI * 2); c.fill();
    } else if (iso === 'AE') {
      f('#00732f', 0.25, 0, 0.75, 0.34); f('#ffffff', 0.25, 0.33, 0.75, 0.34); f('#000000', 0.25, 0.66, 0.75, 0.34); f('#ff0000', 0, 0, 0.26, 1);
    } else if (iso === 'MC' || iso === 'SG') {
      f('#ef3340', 0, 0, 1, 0.5); f('#ffffff', 0, 0.5, 1, 0.5);
    } else if (iso === 'KR') {
      f('#ffffff', 0, 0, 1, 1);
      c.fillStyle = '#cd2e3a'; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.45, h * 0.22, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0047a0'; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.57, h * 0.19, 0, Math.PI * 2); c.fill();
    } else if (iso === 'EG') {
      f('#ce1126', 0, 0, 1, 0.34); f('#ffffff', 0, 0.33, 1, 0.34); f('#111827', 0, 0.66, 1, 0.34);
    } else {
      // AU and fallback
      f('#012169', 0, 0, 1, 1); f('#ffffff', 0.06, 0.08, 0.36, 0.34); f('#c8102e', 0.18, 0.08, 0.10, 0.34); f('#c8102e', 0.06, 0.20, 0.36, 0.10);
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + w * 0.74, y + h * 0.52, h * 0.10, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = 'rgba(255,255,255,0.45)';
    c.lineWidth = 1;
    c.strokeRect(x, y, w, h);
    c.restore();
  }

  // ── METALLIC PEARL-WHITE & GOLD PRIVATE JET VECTOR ───────────────────────
  function drawLuxuryJet(c, sz, strobeOn) {
    c.save();
    // Swept wings
    var wg = c.createLinearGradient(-sz * 0.5, 0, sz * 0.5, 0);
    wg.addColorStop(0, '#94a3b8');
    wg.addColorStop(0.5, '#ffffff');
    wg.addColorStop(1, '#94a3b8');
    c.fillStyle = wg;
    c.beginPath();
    c.moveTo(0, -sz * 0.14);
    c.lineTo(sz * 0.47, sz * 0.16);
    c.lineTo(sz * 0.45, sz * 0.25);
    c.lineTo(sz * 0.08, sz * 0.11);
    c.lineTo(-sz * 0.08, sz * 0.11);
    c.lineTo(-sz * 0.45, sz * 0.25);
    c.lineTo(-sz * 0.47, sz * 0.16);
    c.closePath();
    c.fill();

    // Tail wings
    c.beginPath();
    c.moveTo(0, sz * 0.27);
    c.lineTo(sz * 0.19, sz * 0.41);
    c.lineTo(sz * 0.17, sz * 0.46);
    c.lineTo(0, sz * 0.37);
    c.lineTo(-sz * 0.17, sz * 0.46);
    c.lineTo(-sz * 0.19, sz * 0.41);
    c.closePath();
    c.fill();

    // Twin rear engines
    c.fillStyle = '#cbd5e1';
    c.beginPath(); c.ellipse(-sz * 0.11, sz * 0.24, sz * 0.036, sz * 0.09, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(sz * 0.11, sz * 0.24, sz * 0.036, sz * 0.09, 0, 0, Math.PI * 2); c.fill();

    // Fuselage
    var fg = c.createLinearGradient(-sz * 0.08, 0, sz * 0.08, 0);
    fg.addColorStop(0, '#cbd5e1');
    fg.addColorStop(0.5, '#ffffff');
    fg.addColorStop(1, '#94a3b8');
    c.fillStyle = fg;
    c.beginPath();
    c.ellipse(0, 0, sz * 0.075, sz * 0.46, 0, 0, Math.PI * 2);
    c.fill();

    // Gold REMO pinstripe & cockpit windshield
    c.fillStyle = '#fbbf24';
    c.fillRect(-sz * 0.022, -sz * 0.20, sz * 0.044, sz * 0.52);
    c.fillStyle = '#0f172a';
    c.beginPath();
    c.arc(0, -sz * 0.30, sz * 0.052, Math.PI, 0);
    c.fill();

    // Wingtip aviation beacons (Port Red, Starboard Green, Blinking White Tail Strobe)
    c.shadowBlur = 10;
    c.fillStyle = '#ef4444'; c.shadowColor = '#ef4444';
    c.beginPath(); c.arc(-sz * 0.45, sz * 0.17, Math.max(2.3, sz * 0.036), 0, Math.PI * 2); c.fill();
    c.fillStyle = '#22c55e'; c.shadowColor = '#22c55e';
    c.beginPath(); c.arc(sz * 0.45, sz * 0.17, Math.max(2.3, sz * 0.036), 0, Math.PI * 2); c.fill();
    if (strobeOn) {
      c.fillStyle = '#ffffff'; c.shadowColor = '#ffffff'; c.shadowBlur = 16;
      c.beginPath(); c.arc(0, sz * 0.43, Math.max(2.8, sz * 0.042), 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  // ── MAIN CONTROLLER ──────────────────────────────────────────────────────
  function initFlightApp() {
    var root = document.getElementById('remoFlightApp');
    if (!root || root.dataset.bound === '1') return;
    root.dataset.bound = '1';

    var isFr = (root.getAttribute('data-lang') || document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
    var assetPrefix = root.getAttribute('data-asset-prefix') || '';
    var streamBase = assetPrefix + 'audio/anthems/';
    var cityImgBase = assetPrefix + 'img/cities/';
    var logoImgSrc = assetPrefix + 'img/remo_icon_512.png';

    var $ = function (id) { return document.getElementById(id); };
    var canvas = $('flightStageCanvas');
    var ctx2d = canvas ? canvas.getContext('2d') : null;
    if (!canvas || !ctx2d) return;

    // Prevent right-click / drag on the flight stage
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    canvas.addEventListener('dragstart', function (e) { e.preventDefault(); });

    var selFrom = $('selFlightFrom');
    var selTo = $('selFlightTo');
    var selDur = $('selFlightDur');
    var inpFor = $('inpFlightFor');
    var inpBy = $('inpFlightBy');
    var inpMsg = $('inpFlightMsg');
    var btnTakeOff = $('btnFlightTakeOff');
    var btnSwap = $('btnFlightSwap');
    var btnSurprise = $('btnFlightSurprise');
    var btnReplay = $('btnFlightReplay');
    var volRange = $('rngFlightVol');

    var giftOverlay = $('flightGiftOverlay');
    var giftTitle = $('flightGiftTitle');
    var giftRoute = $('flightGiftRoute');
    var giftNote = $('flightGiftNote');
    var btnGiftBoard = $('btnFlightGiftBoard');

    var postLandCard = $('flightPostLandCard');
    var postLandHeading = $('flightPostLandHeading');
    var postLandSub = $('flightPostLandSub');
    var btnWhatsApp = $('btnShareWhatsApp');
    var btnCopyLink = $('btnShareCopyLink');
    var btnFlyBack = $('btnShareFlyBack');
    var btnStoryCard = $('btnSaveFlightStory');
    var btnCopyTop = $('btnQuickCopyLink');
    var btnWhatsAppTop = $('btnQuickWhatsApp');
    var btnStoryTop = $('btnQuickStoryCard');

    var kpiDist = $('kpiFlightDist');
    var kpiTime = $('kpiFlightTime');
    var kpiTz = $('kpiFlightTz');
    var kpiWeatherFrom = $('kpiWeatherFrom');
    var kpiWeatherTo = $('kpiWeatherTo');
    var funnelFocusFrom = $('funnelFocusFrom');
    var funnelFocusTo = $('funnelFocusTo');
    var funnelHistoryTo = $('funnelHistoryTo');
    var statusToast = $('flightStatusBar');

    var L = isFr ? {
      takeOff: '🛫 Décoller (Avec Son)',
      loading: '⏳ Préparation de l’audio protégé...',
      flying: '⏸️ Pause du Vol',
      resume: '▶️ Reprendre le Vol',
      landed: '🛬 Atterri ! Rejouer le Vol',
      act1: 'DÉCOLLAGE',
      act2: 'TRAVERSÉE OCÉAN & CIEL • AMBIANCE 4D',
      act3: 'ATTERRISSAGE',
      landedBanner: 'ATTERRI À',
      copied: '✓ Lien personnel copié !',
      giftDefault: 'Quelqu’un vous a envoyé un vol musical',
      giftFrom: 'vous a envoyé un vol musical',
      waText: '✈️ Je t’ai envoyé un vol musical de {dur}s ({from} → {to}) avec les vrais chants d’oiseaux de chaque ville ! Ouvre avec le son 🎧 : ',
      storySaving: '⏳ Génération de la carte Story 9:16...',
      storySaved: '✅ Carte Story PNG sauvegardée !',
      readyStatus: '🛡️ Audio 100% original REMO (Streaming protégé • 0 pub • 0 téléchargement audio)',
      playingStatus: '🔊 Vol en cours — Păsări/faune réelle au décollage, traversée océan 4D, faune réelle à l’atterrissage !',
      landedStatus: '🛬 Bienvenue à {to} ! Envoyez ce vol sur WhatsApp ou créez un vol retour en 1 clic.',
      errAudio: '⚠️ Activez le son ou réessayez le décollage.'
    } : {
      takeOff: '🛫 Take Off (With Sound)',
      loading: '⏳ Loading protected wildlife streams...',
      flying: '⏸️ Pause Flight',
      resume: '▶️ Resume Flight',
      landed: '🛬 Landed! Replay Flight',
      act1: 'TAKEOFF',
      act2: 'OCEAN & SKY CROSSING • 4D SOUNDSCAPE',
      act3: 'LANDING',
      landedBanner: 'LANDED IN',
      copied: '✓ Personal Link Copied!',
      giftDefault: 'Someone sent you a musical Wildlife Flight',
      giftFrom: 'sent you a musical Wildlife Flight',
      waText: '✈️ I sent you a {dur}s musical flight ({from} → {to}) made with real local birdsong from both cities! Open with sound 🎧: ',
      storySaving: '⏳ Rendering crisp 9:16 Flight Story PNG...',
      storySaved: '✅ 9:16 Flight Story Card saved!',
      readyStatus: '🛡️ 100% Original REMO Wildlife Audio (Stream-Only Protected • Zero Ads • Zero Audio Download)',
      playingStatus: '🔊 Flight active — Real departure birdsong → 4D ocean crossing → real arrival birdsong!',
      landedStatus: '🛬 Welcome to {to}! Send this flight on WhatsApp or fly back in 1 click.',
      errAudio: '⚠️ Tap Take Off again to enable audio.'
    };
    if (isFr) {
      L.playingStatus = '🔊 Vol en direct — Faune réelle au décollage → traversée océan 4D → faune réelle à l’atterrissage !';
    }

    var state = {
      fromId: 'chisinau',
      toId: 'montreal',
      durSec: 45,
      forName: '',
      byName: '',
      msg: '',
      playing: false,
      paused: false,
      landed: false,
      progress: 0.46,
      startCtxTime: 0,
      pausedElapsed: 0,
      rafId: 0,
      weather: {},
      imgCache: {}
    };

    // Web Audio RAM state
    var audioCtx = null;
    var masterGain = null;
    var analyser = null;
    var freqData = null;
    var bufCache = new Map();
    var activeNodes = [];
    var playToken = 0;

    function cityName(c) { return isFr ? c.fr : c.en; }
    function cityCountry(c) { return isFr ? c.c_fr : c.c_en; }
    function cityWildlife(c) { return isFr ? c.wl_fr : c.wl_en; }

    function preloadCityPhoto(cityId) {
      if (state.imgCache[cityId]) return state.imgCache[cityId];
      var im = new Image();
      im.crossOrigin = 'anonymous';
      im.src = cityImgBase + cityId + '.jpg';
      state.imgCache[cityId] = im;
      return im;
    }

    var brandLogoImg = new Image();
    brandLogoImg.crossOrigin = 'anonymous';
    brandLogoImg.src = logoImgSrc;

    // Populate city dropdowns
    function populateSelects() {
      var sorted = CITIES.slice().sort(function (a, b) {
        return cityName(a).localeCompare(cityName(b));
      });
      var html = sorted.map(function (c) {
        return '<option value="' + c.id + '">' + cityName(c) + ' (' + c.iata + ')</option>';
      }).join('');
      if (selFrom) selFrom.innerHTML = html;
      if (selTo) selTo.innerHTML = html;
    }

    function readUrlParams() {
      var sp = new URLSearchParams(window.location.search || '');
      var f = sp.get('from') || sp.get('dep');
      var t = sp.get('to') || sp.get('arr');
      var dur = Number(sp.get('dur') || 45);
      state.fromId = f && CITY_MAP[f.toLowerCase()] ? f.toLowerCase() : 'chisinau';
      state.toId = t && CITY_MAP[t.toLowerCase()] ? t.toLowerCase() : 'montreal';
      if (state.fromId === state.toId) state.toId = state.fromId === 'montreal' ? 'paris' : 'montreal';
      state.durSec = (dur === 30 || dur === 45 || dur === 60) ? dur : 45;
      state.forName = cleanText(sp.get('for') || sp.get('toName') || '', 30);
      state.byName = cleanText(sp.get('by') || sp.get('fromName') || '', 30);
      state.msg = cleanText(sp.get('msg') || '', 72);

      var hasGift = Boolean(sp.get('from') || sp.get('to') || state.forName || state.byName || state.msg);
      return hasGift;
    }

    function buildShareUrl() {
      var u = new URL(window.location.origin + window.location.pathname);
      u.searchParams.set('from', state.fromId);
      u.searchParams.set('to', state.toId);
      if (state.durSec !== 45) u.searchParams.set('dur', String(state.durSec));
      if (state.forName) u.searchParams.set('for', state.forName);
      if (state.byName) u.searchParams.set('by', state.byName);
      if (state.msg) u.searchParams.set('msg', state.msg);
      return u.toString();
    }

    function syncInputsFromState() {
      if (selFrom) selFrom.value = state.fromId;
      if (selTo) selTo.value = state.toId;
      if (selDur) selDur.value = String(state.durSec);
      if (inpFor) inpFor.value = state.forName;
      if (inpBy) inpBy.value = state.byName;
      if (inpMsg) inpMsg.value = state.msg;
    }

    function fetchWeather(city) {
      if (state.weather[city.id] !== undefined) return;
      state.weather[city.id] = null; // mark loading
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + city.lat + '&longitude=' + city.lng + '&current=temperature_2m,weather_code&timezone=auto';
      fetch(url).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.current && typeof d.current.temperature_2m === 'number') {
          state.weather[city.id] = {
            temp: Math.round(d.current.temperature_2m) + '°C',
            icon: wmoToIcon(d.current.weather_code)
          };
          updateRouteMetricsUI();
          if (!state.playing) drawFlightFrame(state.progress);
        }
      }).catch(function () {});
    }

    function updateRouteMetricsUI() {
      var f = getCity(state.fromId, 'chisinau');
      var t = getCity(state.toId, 'montreal');
      preloadCityPhoto(f.id);
      preloadCityPhoto(t.id);
      fetchWeather(f);
      fetchWeather(t);

      var km = haversineKm(f, t);
      var mi = Math.round(km * 0.621371);
      if (kpiDist) kpiDist.textContent = km.toLocaleString('en-US') + ' km (' + mi.toLocaleString('en-US') + ' mi)';
      if (kpiTime) kpiTime.textContent = formatFlightTime(km);
      if (kpiTz) kpiTz.textContent = formatTzDiff(f, t) + ' (' + getLocalTimeStr(f.tz) + ' → ' + getLocalTimeStr(t.tz) + ')';

      var wf = state.weather[f.id];
      var wt = state.weather[t.id];
      if (kpiWeatherFrom) kpiWeatherFrom.innerHTML = flagSvg(f.iso, 19, 13) + ' <span>' + cityName(f) + ': ' + getLocalTimeStr(f.tz) + (wf ? ' · ' + wf.icon + ' ' + wf.temp : '') + '</span>';
      if (kpiWeatherTo) kpiWeatherTo.innerHTML = flagSvg(t.iso, 19, 13) + ' <span>' + cityName(t) + ': ' + getLocalTimeStr(t.tz) + (wt ? ' · ' + wt.icon + ' ' + wt.temp : '') + '</span>';

      var homeBase = isFr ? '../' : './';
      var langParam = isFr ? 'fr' : 'en';
      if (funnelFocusFrom) {
        funnelFocusFrom.href = homeBase + '?tv=' + f.id + '&lang=' + langParam + '&from=flight';
        funnelFocusFrom.textContent = '📺 4D Focus TV: ' + cityName(f);
      }
      if (funnelFocusTo) {
        funnelFocusTo.href = homeBase + '?tv=' + t.id + '&lang=' + langParam + '&from=flight';
        funnelFocusTo.textContent = '📺 4D Focus TV: ' + cityName(t);
      }
      if (funnelHistoryTo) {
        funnelHistoryTo.href = (isFr ? 'cities/' : 'cities/') + t.id + '.html';
        funnelHistoryTo.textContent = '🕰️ ' + cityName(t) + ' 1910 vs 2026';
      }
    }

    function showGiftBannerIfPresent() {
      if (!giftOverlay) return;
      var f = getCity(state.fromId, 'chisinau');
      var t = getCity(state.toId, 'montreal');
      var km = haversineKm(f, t).toLocaleString('en-US');
      var who = state.forName ? ('✈️ ' + state.forName + ' — ') : '✈️ ';
      var senderLine = state.byName ? (who + state.byName + ' ' + L.giftFrom) : (who + L.giftDefault);
      if (giftTitle) giftTitle.textContent = senderLine;
      if (giftRoute) giftRoute.innerHTML = flagSvg(f.iso, 20, 13) + ' <span>' + cityName(f) + ' (' + f.iata + ')  →  </span>' + flagSvg(t.iso, 20, 13) + ' <span>' + cityName(t) + ' (' + t.iata + ')  •  ' + km + ' km</span>';
      if (giftNote) {
        if (state.msg) {
          giftNote.textContent = '“' + state.msg + '”';
          giftNote.style.display = 'block';
        } else {
          giftNote.style.display = 'none';
        }
      }
      giftOverlay.style.display = 'flex';
    }

    // ── WEB AUDIO ENGINE (100% RAM STREAM-ONLY + PROCEDURAL OCEAN ACT 2) ─────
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
      if (audioCtx.state === 'suspended') {
        return audioCtx.resume();
      }
      return Promise.resolve();
    }

    function fetchDecodedAnthem(cityId) {
      if (bufCache.has(cityId)) return Promise.resolve(bufCache.get(cityId));
      var url = streamBase + cityId + '.rem';
      return fetch(url, { credentials: 'same-origin', headers: { 'Range': 'bytes=0-' } })
        .then(function (res) {
          if (res.status === 200 || res.status === 206) return res.arrayBuffer();
          return fetch(url, { credentials: 'same-origin' }).then(function (r2) {
            if (!r2.ok) throw new Error('HTTP ' + r2.status);
            return r2.arrayBuffer();
          });
        })
        .then(function (rawBuf) {
          var payload = unmaskContainer(rawBuf, cityId);
          return new Promise(function (resolve, reject) {
            var p = audioCtx.decodeAudioData(payload, resolve, reject);
            if (p && typeof p.then === 'function') p.then(resolve, reject);
          });
        })
        .then(function (audioBuf) {
          if (bufCache.size >= 4) {
            var oldest = bufCache.keys().next().value;
            if (oldest) bufCache.delete(oldest);
          }
          bufCache.set(cityId, audioBuf);
          return audioBuf;
        });
    }

    function stopAllAudioNodes() {
      activeNodes.forEach(function (n) {
        try { if (typeof n.stop === 'function') n.stop(); } catch (_) {}
        try { if (typeof n.disconnect === 'function') n.disconnect(); } catch (_) {}
      });
      activeNodes = [];
    }

    // Procedural Act 2 Ocean Wave Swell + Shimmer Pad + Deep Whale Song (100% Web Audio)
    function scheduleOceanCrossing(t0, durSec, startOffset) {
      var actStart = durSec * 0.27;
      var actPeakA = durSec * 0.40;
      var actPeakB = durSec * 0.60;
      var actEnd = durSec * 0.74;
      if (startOffset >= actEnd) return;

      var relStart = Math.max(0, actStart - startOffset);
      var relEnd = Math.max(relStart + 0.5, actEnd - startOffset);
      var span = relEnd - relStart;

      // 1. Soft ocean surf (pink-filtered noise with slow wave LFO)
      var sr = audioCtx.sampleRate;
      var nLen = Math.floor(sr * 4);
      var nBuf = audioCtx.createBuffer(1, nLen, sr);
      var data = nBuf.getChannelData(0);
      var b0 = 0, b1 = 0, b2 = 0;
      for (var i = 0; i < nLen; i++) {
        var w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.015) * 0.45;
      }
      var nSrc = audioCtx.createBufferSource();
      nSrc.buffer = nBuf;
      nSrc.loop = true;

      var lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420, t0 + relStart);

      var lfo = audioCtx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.16;
      var lfoGain = audioCtx.createGain();
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);

      var oceanGain = audioCtx.createGain();
      oceanGain.gain.setValueAtTime(0.0001, t0 + relStart);
      if (actPeakA > startOffset) {
        oceanGain.gain.linearRampToValueAtTime(0.32, t0 + Math.max(relStart + 0.2, actPeakA - startOffset));
      } else {
        oceanGain.gain.linearRampToValueAtTime(0.32, t0 + 0.3);
      }
      if (actPeakB > startOffset) {
        oceanGain.gain.setValueAtTime(0.32, t0 + Math.max(relStart + 0.3, actPeakB - startOffset));
      }
      oceanGain.gain.linearRampToValueAtTime(0.0001, t0 + relEnd);

      nSrc.connect(lp);
      lp.connect(oceanGain);
      oceanGain.connect(masterGain);
      nSrc.start(t0 + relStart);
      nSrc.stop(t0 + relEnd + 0.1);
      lfo.start(t0 + relStart);
      lfo.stop(t0 + relEnd + 0.1);
      activeNodes.push(nSrc, lfo, oceanGain, lp, lfoGain);

      // 2. Warm Lydian sky shimmer pad (F3, C4, G4, A4)
      var padFreqs = [174.61, 261.63, 392.00, 440.00];
      var padBus = audioCtx.createGain();
      padBus.gain.setValueAtTime(0.0001, t0 + relStart);
      padBus.gain.linearRampToValueAtTime(0.11, t0 + relStart + Math.min(3.0, span * 0.35));
      padBus.gain.setValueAtTime(0.11, t0 + Math.max(relStart + 0.4, relEnd - 3.2));
      padBus.gain.linearRampToValueAtTime(0.0001, t0 + relEnd);
      var padLp = audioCtx.createBiquadFilter();
      padLp.type = 'lowpass';
      padLp.frequency.value = 1200;
      padBus.connect(padLp);
      padLp.connect(masterGain);
      activeNodes.push(padBus, padLp);

      padFreqs.forEach(function (hz) {
        var o = audioCtx.createOscillator();
        o.type = 'sine';
        o.frequency.value = hz;
        o.connect(padBus);
        o.start(t0 + relStart);
        o.stop(t0 + relEnd + 0.1);
        activeNodes.push(o);
      });

      // 3. Gentle ethereal whale call glissandos in the middle of the ocean crossing
      var whaleTimes = [durSec * 0.39, durSec * 0.51];
      whaleTimes.forEach(function (wt, idx) {
        if (wt + 3.2 < startOffset) return;
        var wStart = t0 + Math.max(0.05, wt - startOffset);
        var wDur = 3.2;
        var wo = audioCtx.createOscillator();
        wo.type = 'triangle';
        var baseF = idx === 0 ? 155 : 196;
        wo.frequency.setValueAtTime(baseF, wStart);
        wo.frequency.exponentialRampToValueAtTime(baseF * 1.48, wStart + 1.15);
        wo.frequency.exponentialRampToValueAtTime(baseF * 0.86, wStart + wDur);

        var wf = audioCtx.createBiquadFilter();
        wf.type = 'lowpass';
        wf.frequency.value = 520;
        wf.Q.value = 3.2;

        var wg = audioCtx.createGain();
        wg.gain.setValueAtTime(0.0001, wStart);
        wg.gain.linearRampToValueAtTime(0.12, wStart + 0.7);
        wg.gain.exponentialRampToValueAtTime(0.0001, wStart + wDur);

        wo.connect(wf);
        wf.connect(wg);
        wg.connect(masterGain);
        wo.start(wStart);
        wo.stop(wStart + wDur + 0.05);
        activeNodes.push(wo, wf, wg);
      });
    }

    function scheduleFlightAudio(bufFrom, bufTo, durSec, startOffset) {
      stopAllAudioNodes();
      var t0 = audioCtx.currentTime + 0.04;
      var off = Math.max(0, Math.min(durSec - 0.5, startOffset || 0));

      // Act 1: Departure City Real Wildlife Anthem (0% -> 46% with smooth fade-out)
      var fromEnd = durSec * 0.46;
      if (bufFrom && off < fromEnd) {
        var srcA = audioCtx.createBufferSource();
        srcA.buffer = bufFrom;
        var gA = audioCtx.createGain();
        var fadeOutStart = durSec * 0.31;
        var trackStartOff = (4 + off) % Math.max(10, bufFrom.duration - 2);
        var remainA = fromEnd - off;

        if (off < 1.5) {
          gA.gain.setValueAtTime(0.001, t0);
          gA.gain.linearRampToValueAtTime(0.95, t0 + (1.5 - off));
        } else {
          gA.gain.setValueAtTime(0.95, t0);
        }
        if (fadeOutStart > off) {
          gA.gain.setValueAtTime(0.95, t0 + (fadeOutStart - off));
          gA.gain.linearRampToValueAtTime(0.0001, t0 + remainA);
        } else {
          var frac = Math.max(0, 1 - (off - fadeOutStart) / Math.max(0.5, fromEnd - fadeOutStart));
          gA.gain.setValueAtTime(Math.max(0.01, frac * 0.95), t0);
          gA.gain.linearRampToValueAtTime(0.0001, t0 + remainA);
        }
        srcA.connect(gA);
        gA.connect(masterGain);
        srcA.start(t0, trackStartOff, remainA + 0.15);
        activeNodes.push(srcA, gA);
      }

      // Act 2: High-Altitude Ocean Crossing
      scheduleOceanCrossing(t0, durSec, off);

      // Act 3: Arrival City Real Wildlife Anthem (56% -> 100% + 7s gentle post-landing tail!)
      var toStart = durSec * 0.56;
      var toFull = durSec * 0.70;
      var toTailEnd = durSec + 7.5;
      if (bufTo && off < toTailEnd) {
        var srcB = audioCtx.createBufferSource();
        srcB.buffer = bufTo;
        var gB = audioCtx.createGain();
        var relDelay = Math.max(0, toStart - off);
        var playDurB = Math.max(1, toTailEnd - Math.max(off, toStart));
        var trackBOff = (off > toStart ? (4 + (off - toStart)) : 4) % Math.max(10, bufTo.duration - 2);

        if (off < toStart) {
          gB.gain.setValueAtTime(0.0001, t0 + relDelay);
          gB.gain.linearRampToValueAtTime(0.95, t0 + (toFull - off));
        } else if (off < toFull) {
          var fracB = (off - toStart) / Math.max(0.5, toFull - toStart);
          gB.gain.setValueAtTime(Math.max(0.01, fracB * 0.95), t0);
          gB.gain.linearRampToValueAtTime(0.95, t0 + (toFull - off));
        } else {
          gB.gain.setValueAtTime(0.95, t0);
        }
        var tailFadeStart = Math.max(relDelay + 0.5, (durSec + 2.5) - off);
        gB.gain.setValueAtTime(0.95, t0 + tailFadeStart);
        gB.gain.linearRampToValueAtTime(0.0001, t0 + Math.max(tailFadeStart + 0.5, toTailEnd - off));

        srcB.connect(gB);
        gB.connect(masterGain);
        srcB.start(t0 + relDelay, trackBOff, playDurB + 0.2);
        activeNodes.push(srcB, gB);
      }

      return t0 - off;
    }

    // ── CINEMA 4D FLIGHT CANVAS RENDERER ─────────────────────────────────────
    function drawFlightFrame(rawProgress) {
      var W = canvas.width;
      var H = canvas.height;
      var sf = Math.min(W, H) / 520;
      var fCity = getCity(state.fromId, 'chisinau');
      var tCity = getCity(state.toId, 'montreal');
      var rawP = Math.max(0, Math.min(1, rawProgress));
      // Cruise 0..0.92, smooth touchdown flare & landing hold 0.92..1.00
      var p = rawP <= 0.92 ? (rawP / 0.92) : 1;
      var landPhase = rawP > 0.92 ? Math.min(1, (rawP - 0.92) / 0.08) : 0;

      // 1. Deep aerospace night backdrop
      var bg = ctx2d.createRadialGradient(W * 0.5, H * 0.44, 24, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
      bg.addColorStop(0, '#0f2752');
      bg.addColorStop(0.55, '#07142e');
      bg.addColorStop(1, '#020612');
      ctx2d.fillStyle = bg;
      ctx2d.fillRect(0, 0, W, H);

      // Subtle latitude/longitude radar grid
      ctx2d.strokeStyle = 'rgba(56,189,248,0.09)';
      ctx2d.lineWidth = 1;
      for (var gi = 1; gi < 9; gi++) {
        ctx2d.beginPath(); ctx2d.moveTo((gi / 9) * W, 0); ctx2d.lineTo((gi / 9) * W, H); ctx2d.stroke();
      }
      for (var gj = 1; gj < 6; gj++) {
        ctx2d.beginPath(); ctx2d.moveTo(0, (gj / 6) * H); ctx2d.lineTo(W, (gj / 6) * H); ctx2d.stroke();
      }

      // Soft continent glows + twinkling starfield
      var blobs = [
        { cx: 0.16, cy: 0.34, rx: 0.14, ry: 0.12, rot: -0.2 },
        { cx: 0.24, cy: 0.65, rx: 0.08, ry: 0.13, rot: 0.15 },
        { cx: 0.50, cy: 0.28, rx: 0.11, ry: 0.09, rot: -0.1 },
        { cx: 0.53, cy: 0.54, rx: 0.09, ry: 0.14, rot: 0.12 },
        { cx: 0.77, cy: 0.34, rx: 0.15, ry: 0.12, rot: 0.08 },
        { cx: 0.84, cy: 0.64, rx: 0.08, ry: 0.07, rot: -0.1 }
      ];
      blobs.forEach(function (b) {
        var rg = ctx2d.createRadialGradient(b.cx * W, b.cy * H, 4, b.cx * W, b.cy * H, Math.max(b.rx * W, b.ry * H));
        rg.addColorStop(0, 'rgba(56,189,248,0.14)');
        rg.addColorStop(0.75, 'rgba(30,64,175,0.05)');
        rg.addColorStop(1, 'rgba(30,64,175,0)');
        ctx2d.fillStyle = rg;
        ctx2d.beginPath();
        ctx2d.ellipse(b.cx * W, b.cy * H, b.rx * W, b.ry * H, b.rot, 0, Math.PI * 2);
        ctx2d.fill();
      });

      for (var s = 0; s < 42; s++) {
        var sx = ((s * 173 + 41) % 997) / 997 * W;
        var sy = ((s * 311 + 83) % 991) / 991 * H;
        var tw = 0.15 + 0.22 * Math.abs(Math.sin(rawP * 14 + s));
        ctx2d.fillStyle = 'rgba(226,232,240,' + tw.toFixed(2) + ')';
        ctx2d.beginPath();
        ctx2d.arc(sx, sy, (0.7 + (s % 3) * 0.45) * sf, 0, Math.PI * 2);
        ctx2d.fill();
      }

      // Subtle atmospheric city photo vignettes on left (Departure) & right (Destination)
      var drawPhotoCard = function (cityId, x, y, w, h, alpha, borderCol) {
        var im = preloadCityPhoto(cityId);
        if (!im || !im.complete || !im.naturalWidth) return;
        ctx2d.save();
        ctx2d.globalAlpha = alpha;
        ctx2d.beginPath();
        if (ctx2d.roundRect) ctx2d.roundRect(x, y, w, h, 14 * sf);
        else ctx2d.rect(x, y, w, h);
        ctx2d.clip();
        var sc = Math.max(w / im.naturalWidth, h / im.naturalHeight);
        var dw = im.naturalWidth * sc;
        var dh = im.naturalHeight * sc;
        ctx2d.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
        var scrm = ctx2d.createLinearGradient(x, y, x, y + h);
        scrm.addColorStop(0, 'rgba(2,6,23,0.18)');
        scrm.addColorStop(1, 'rgba(2,6,23,0.72)');
        ctx2d.fillStyle = scrm;
        ctx2d.fillRect(x, y, w, h);
        ctx2d.restore();
        ctx2d.save();
        ctx2d.strokeStyle = borderCol;
        ctx2d.globalAlpha = Math.min(1, alpha + 0.22);
        ctx2d.lineWidth = 1.6 * sf;
        ctx2d.beginPath();
        if (ctx2d.roundRect) ctx2d.roundRect(x, y, w, h, 14 * sf);
        else ctx2d.rect(x, y, w, h);
        ctx2d.stroke();
        ctx2d.restore();
      };

      var leftAlpha = rawP < 0.36 ? 0.52 : 0.22;
      var rightAlpha = rawP > 0.62 ? (0.34 + Math.min(1, (rawP - 0.62) / 0.32) * 0.34) : 0.22;
      drawPhotoCard(fCity.id, W * 0.04, H * 0.16, W * 0.20, H * 0.24, leftAlpha, 'rgba(56,189,248,0.55)');
      drawPhotoCard(tCity.id, W * 0.76, H * 0.16, W * 0.20, H * 0.24, rightAlpha, 'rgba(52,211,153,0.65)');

      // Ocean wave shimmer lines in center
      ctx2d.save();
      ctx2d.strokeStyle = 'rgba(56,189,248,' + (rawP > 0.28 && rawP < 0.72 ? '0.28' : '0.13') + ')';
      ctx2d.lineWidth = 1.3 * sf;
      for (var r = 0; r < 4; r++) {
        var wy = H * (0.45 + r * 0.052);
        ctx2d.beginPath();
        for (var wx = W * 0.30; wx <= W * 0.70; wx += 14 * sf) {
          var sy2 = wy + Math.sin(wx * 0.04 + r + rawP * 12) * 3.2 * sf;
          if (wx === W * 0.30) ctx2d.moveTo(wx, sy2); else ctx2d.lineTo(wx, sy2);
        }
        ctx2d.stroke();
      }
      ctx2d.restore();

      // 2. Parabolic great-circle flight corridor (padded safely inside 16%..84%)
      var p0 = { x: W * 0.16, y: H * 0.59 };
      var p1 = { x: W * 0.50, y: H * 0.15 };
      var p2 = { x: W * 0.84, y: H * 0.59 };
      var qPt = function (t) {
        return {
          x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x,
          y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y
        };
      };
      var qDer = function (t) {
        return {
          dx: 2 * (1 - t) * (p1.x - p0.x) + 2 * t * (p2.x - p1.x),
          dy: 2 * (1 - t) * (p1.y - p0.y) + 2 * t * (p2.y - p1.y)
        };
      };

      // Dashed future corridor
      ctx2d.save();
      ctx2d.setLineDash([8 * sf, 8 * sf]);
      ctx2d.strokeStyle = 'rgba(148,163,184,0.34)';
      ctx2d.lineWidth = 2.2 * sf;
      ctx2d.beginPath();
      ctx2d.moveTo(p0.x, p0.y);
      ctx2d.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
      ctx2d.stroke();
      ctx2d.restore();

      // Traversed golden flight trail
      ctx2d.save();
      ctx2d.strokeStyle = '#fbbf24';
      ctx2d.lineWidth = 3.8 * sf;
      ctx2d.shadowColor = '#fbbf24';
      ctx2d.shadowBlur = 14 * sf;
      ctx2d.beginPath();
      var steps = Math.max(2, Math.floor(p * 68));
      for (var si = 0; si <= steps; si++) {
        var pt = qPt((si / 68) * (p > 0 ? 1 : 0));
        if (si === 0) ctx2d.moveTo(pt.x, pt.y); else ctx2d.lineTo(pt.x, pt.y);
      }
      ctx2d.stroke();
      ctx2d.restore();

      // Twin engine vapor contrails behind jet
      var trailStart = Math.max(0, p - 0.24);
      [-1, 1].forEach(function (side) {
        ctx2d.save();
        for (var k = 0; k < 20; k++) {
          var tA = trailStart + (k / 20) * (p - trailStart);
          var tB = trailStart + ((k + 1) / 20) * (p - trailStart);
          var aPt = qPt(tA), bPt = qPt(tB), dA = qDer(tA);
          var len = Math.hypot(dA.dx, dA.dy) || 1;
          var nx = -dA.dy / len, ny = dA.dx / len;
          var off = side * 6.5 * sf;
          ctx2d.strokeStyle = 'rgba(241,245,249,' + ((k / 20) * 0.45).toFixed(3) + ')';
          ctx2d.lineWidth = (1.4 + (1 - k / 20) * 2.0) * sf;
          ctx2d.beginPath();
          ctx2d.moveTo(aPt.x + nx * off, aPt.y + ny * off);
          ctx2d.lineTo(bPt.x + nx * off, bPt.y + ny * off);
          ctx2d.stroke();
        }
        ctx2d.restore();
      });

      // 3. Departure & Destination Airport Nodes (clamped safely inside frame)
      var drawNode = function (pt, city, col) {
        ctx2d.save();
        ctx2d.fillStyle = col;
        ctx2d.shadowColor = col;
        ctx2d.shadowBlur = 18 * sf;
        ctx2d.beginPath();
        ctx2d.arc(pt.x, pt.y, 10 * sf, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#ffffff';
        ctx2d.lineWidth = 2.2 * sf;
        ctx2d.stroke();
        ctx2d.shadowBlur = 0;

        var fw = 24 * sf, fh = 16 * sf;
        ctx2d.font = '900 ' + Math.round(18 * sf) + 'px system-ui, sans-serif';
        var label = cityName(city);
        var nameW = ctx2d.measureText(label).width;
        var totalW = fw + 8 * sf + nameW;
        var startX = Math.max(16 * sf, Math.min(W - totalW - 16 * sf, pt.x - totalW / 2));
        drawVectorFlag(ctx2d, city.iso, startX, pt.y + 18 * sf, fw, fh);
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillStyle = '#ffffff';
        ctx2d.fillText(label, startX + fw + 8 * sf, pt.y + 26 * sf);

        var wx = state.weather[city.id];
        var metaLine = city.iata + '  •  ' + getLocalTimeStr(city.tz) + (wx ? '  •  ' + wx.temp : '');
        ctx2d.textAlign = 'center';
        ctx2d.font = '800 ' + Math.round(12 * sf) + 'px monospace';
        ctx2d.fillStyle = col;
        ctx2d.fillText(metaLine, startX + totalW / 2, pt.y + 47 * sf);
        ctx2d.restore();
      };
      drawNode(p0, fCity, '#38bdf8');
      drawNode(p2, tCity, '#34d399');

      // Animated emerald landing radar ring on touchdown!
      if (landPhase > 0) {
        ctx2d.save();
        var ringR = (13 + landPhase * 34) * sf;
        ctx2d.strokeStyle = 'rgba(52,211,153,' + (0.95 - landPhase * 0.65).toFixed(2) + ')';
        ctx2d.lineWidth = 3 * sf;
        ctx2d.beginPath();
        ctx2d.arc(p2.x, p2.y, ringR, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.restore();
      }

      // 4. REMO Private Jet with altitude shadow & smooth landing flare
      var cur = qPt(p);
      var der = qDer(p);
      var cruiseAngle = Math.atan2(der.dy, der.dx) + Math.PI / 2;
      var angle = landPhase > 0 ? (cruiseAngle + (Math.PI / 2 - cruiseAngle) * Math.min(1, landPhase * 1.4)) : cruiseAngle;
      var altLift = Math.sin(p * Math.PI);
      var jetSize = (76 + altLift * 14 - landPhase * 12) * sf;

      // Shadow
      ctx2d.save();
      ctx2d.translate(cur.x + (7 + altLift * 12 - landPhase * 5) * sf, cur.y + (10 + altLift * 15 - landPhase * 7) * sf);
      ctx2d.rotate(angle);
      ctx2d.globalAlpha = 0.2;
      ctx2d.fillStyle = '#000000';
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, jetSize * 0.16, jetSize * 0.34, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();

      // Jet body
      ctx2d.save();
      ctx2d.translate(cur.x, cur.y);
      ctx2d.rotate(angle);
      drawLuxuryJet(ctx2d, jetSize, Math.floor((rawP * 32) % 2) === 0);
      ctx2d.restore();

      // 5. Top Title & Distance Pill
      var km = haversineKm(fCity, tCity);
      var titleText = state.forName
        ? ('✨ ' + state.forName + ' • ' + cityName(fCity) + ' → ' + cityName(tCity))
        : (cityName(fCity) + ' → ' + cityName(tCity) + ' • REMO Wildlife Flight');

      ctx2d.save();
      ctx2d.textAlign = 'center';
      ctx2d.font = '900 ' + Math.round(22 * sf) + 'px system-ui, sans-serif';
      ctx2d.fillStyle = '#fde047';
      ctx2d.shadowColor = 'rgba(0,0,0,0.85)';
      ctx2d.shadowBlur = 10;
      ctx2d.fillText(titleText, W / 2, H * 0.068, W * 0.90);
      ctx2d.shadowBlur = 0;

      ctx2d.font = '800 ' + Math.round(12.5 * sf) + 'px monospace';
      ctx2d.fillStyle = '#93c5fd';
      ctx2d.fillText(fCity.iata + ' → ' + tCity.iata + '  •  ' + km.toLocaleString('en-US') + ' km  •  ' + formatFlightTime(km) + '  •  TZ ' + formatTzDiff(fCity, tCity), W / 2, H * 0.115, W * 0.90);
      ctx2d.restore();

      // 6. Bottom Luxury Telemetry Bar + Live FFT Equalizer!
      var boxX = W * 0.05, boxY = H * 0.76, boxW = W * 0.90, boxH = 74 * sf;
      ctx2d.save();
      ctx2d.fillStyle = 'rgba(5,9,24,0.88)';
      ctx2d.strokeStyle = landPhase > 0 ? '#34d399' : '#fbbf24';
      ctx2d.lineWidth = 2 * sf;
      ctx2d.beginPath();
      if (ctx2d.roundRect) ctx2d.roundRect(boxX, boxY, boxW, boxH, 16 * sf);
      else ctx2d.rect(boxX, boxY, boxW, boxH);
      ctx2d.fill();
      ctx2d.stroke();

      // Live subtle audio FFT visualizer bars inside right side of telemetry bar
      var bars = 24;
      var eqW = 140 * sf;
      var eqX = boxX + boxW - eqW - 18 * sf;
      var eqMidY = boxY + boxH * 0.45;
      if (state.playing && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
      }
      for (var bi = 0; bi < bars; bi++) {
        var norm = (state.playing && freqData)
          ? Math.max(0.1, freqData[Math.min(freqData.length - 1, Math.floor((bi / bars) * 44))] / 255)
          : (0.12 + 0.08 * Math.abs(Math.sin(bi * 0.55 + rawP * 8)));
        var bh = Math.max(4 * sf, norm * 28 * sf);
        ctx2d.fillStyle = landPhase > 0 ? '#34d399' : (bi % 2 === 0 ? '#fbbf24' : '#38bdf8');
        ctx2d.fillRect(eqX + bi * (eqW / bars), eqMidY - bh / 2, Math.max(2, eqW / bars - 2.2), bh);
      }

      // Act status copy
      var actLabel, actSub;
      if (landPhase > 0) {
        actLabel = '🛬 ' + L.landedBanner + ' ' + cityName(tCity).toUpperCase() + '!';
        actSub = cityWildlife(tCity);
      } else if (rawP < 0.34) {
        actLabel = '🛫 ' + L.act1 + ': ' + cityName(fCity);
        actSub = cityWildlife(fCity);
      } else if (rawP < 0.66) {
        actLabel = '🐋 ' + L.act2;
        actSub = isFr ? 'Ondes océaniques 4D & chants des profondeurs' : '4D Atlantic/Pacific ocean swell & whale shimmer';
      } else {
        actLabel = '🛬 ' + L.act3 + ': ' + cityName(tCity);
        actSub = cityWildlife(tCity);
      }

      var textMaxW = boxW - eqW - 46 * sf;
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = '900 ' + Math.round(16 * sf) + 'px system-ui, sans-serif';
      ctx2d.fillStyle = landPhase > 0 ? '#6ee7b7' : '#ffffff';
      ctx2d.fillText(actLabel, boxX + 20 * sf, boxY + 24 * sf, textMaxW);

      ctx2d.font = '700 ' + Math.round(13 * sf) + 'px system-ui, sans-serif';
      ctx2d.fillStyle = '#93c5fd';
      ctx2d.fillText('🐦 ' + actSub, boxX + 20 * sf, boxY + 46 * sf, textMaxW);

      // Flight progress bar inside telemetry card
      var barX = boxX + 20 * sf, barY = boxY + boxH - 12 * sf, barW = boxW - 40 * sf, barH = 4.5 * sf;
      ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
      ctx2d.fillRect(barX, barY, barW, barH);
      var pg = ctx2d.createLinearGradient(barX, 0, barX + barW, 0);
      pg.addColorStop(0, '#38bdf8');
      pg.addColorStop(0.5, '#fbbf24');
      pg.addColorStop(1, '#34d399');
      ctx2d.fillStyle = pg;
      ctx2d.fillRect(barX, barY, barW * rawP, barH);

      // Footer
      ctx2d.textAlign = 'center';
      ctx2d.font = '800 ' + Math.round(11.5 * sf) + 'px monospace';
      ctx2d.fillStyle = '#7dd3fc';
      ctx2d.fillText('🌐 remoworld.com/flight  •  24 World Cities Stream-Only Original Wildlife Audio', W / 2, H * 0.955, W * 0.92);
      ctx2d.restore();
    }

    // ── FLIGHT LIFECYCLE (TAKE OFF / PAUSE / RESUME / LAND) ──────────────────
    function stopFlight(resetMid) {
      playToken++;
      state.playing = false;
      state.paused = false;
      if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = 0; }
      stopAllAudioNodes();
      if (resetMid) {
        state.landed = false;
        state.pausedElapsed = 0;
        state.progress = 0.46;
        if (postLandCard) postLandCard.style.display = 'none';
        if (btnTakeOff) { btnTakeOff.disabled = false; btnTakeOff.textContent = L.takeOff; }
        drawFlightFrame(state.progress);
      }
    }

    function onFlightLanded() {
      state.playing = false;
      state.paused = false;
      state.landed = true;
      state.progress = 1.0;
      if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = 0; }
      drawFlightFrame(1.0);
      var f = getCity(state.fromId, 'chisinau');
      var t = getCity(state.toId, 'montreal');
      if (btnTakeOff) { btnTakeOff.disabled = false; btnTakeOff.textContent = L.landed; }
      if (statusToast) statusToast.textContent = L.landedStatus.replace('{to}', cityName(t));
      if (postLandCard) {
        if (postLandHeading) {
          postLandHeading.textContent = isFr
            ? ('🛬 Bienvenue à ' + cityName(t) + ' ! (' + f.iata + ' → ' + t.iata + ')')
            : ('🛬 Welcome to ' + cityName(t) + '! (' + f.iata + ' → ' + t.iata + ')');
        }
        if (postLandSub) {
          postLandSub.textContent = isFr
            ? ('Partagez ce vol musical avec quelqu’un que vous aimez ou envoyez un vol retour ' + cityName(t) + ' → ' + cityName(f) + ' !')
            : ('Send this musical flight to someone you miss, or fly back ' + cityName(t) + ' → ' + cityName(f) + ' in 1 click!');
        }
        postLandCard.style.display = 'block';
      }
      if (typeof window.remoTrack === 'function') {
        try { window.remoTrack('wildlife_flight_landed', { from: state.fromId, to: state.toId, dur: state.durSec }); } catch (_) {}
      }
    }

    function startFlight(fromOffsetSec) {
      if (giftOverlay) giftOverlay.style.display = 'none';
      if (postLandCard) postLandCard.style.display = 'none';

      // Sync latest form inputs
      if (selFrom) state.fromId = selFrom.value;
      if (selTo) state.toId = selTo.value;
      if (state.fromId === state.toId) {
        state.toId = state.fromId === 'montreal' ? 'paris' : 'montreal';
        if (selTo) selTo.value = state.toId;
      }
      if (selDur) state.durSec = Number(selDur.value) || 45;
      if (inpFor) state.forName = cleanText(inpFor.value, 30);
      if (inpBy) state.byName = cleanText(inpBy.value, 30);
      if (inpMsg) state.msg = cleanText(inpMsg.value, 72);
      updateRouteMetricsUI();

      var myTok = ++playToken;
      state.playing = false;
      state.paused = false;
      state.landed = false;
      if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = 0; }
      stopAllAudioNodes();

      if (btnTakeOff) { btnTakeOff.disabled = true; btnTakeOff.textContent = L.loading; }

      // Unlock AudioContext immediately inside user gesture!
      var unlockP;
      try {
        unlockP = ensureAudioCtx();
      } catch (e) {
        if (btnTakeOff) { btnTakeOff.disabled = false; btnTakeOff.textContent = L.takeOff; }
        if (statusToast) statusToast.textContent = L.errAudio;
        return;
      }

      unlockP
        .then(function () {
          return Promise.all([
            fetchDecodedAnthem(state.fromId).catch(function () { return null; }),
            fetchDecodedAnthem(state.toId).catch(function () { return null; })
          ]);
        })
        .then(function (pair) {
          if (myTok !== playToken) return;
          var off = Math.max(0, fromOffsetSec || 0);
          state.startCtxTime = scheduleFlightAudio(pair[0], pair[1], state.durSec, off);
          state.playing = true;
          state.paused = false;
          if (btnTakeOff) { btnTakeOff.disabled = false; btnTakeOff.textContent = L.flying; }
          if (statusToast) statusToast.textContent = L.playingStatus;
          if (typeof window.remoTrack === 'function') {
            try { window.remoTrack('wildlife_flight_takeoff', { from: state.fromId, to: state.toId, dur: state.durSec }); } catch (_) {}
          }

          var tick = function () {
            if (!state.playing || !audioCtx) return;
            var elapsed = Math.max(0, audioCtx.currentTime - state.startCtxTime);
            var pNow = elapsed / state.durSec;
            state.progress = Math.min(1, pNow);
            drawFlightFrame(state.progress);
            if (pNow >= 1.0) {
              onFlightLanded();
              return;
            }
            state.rafId = window.requestAnimationFrame(tick);
          };
          tick();
        })
        .catch(function () {
          if (myTok !== playToken) return;
          if (btnTakeOff) { btnTakeOff.disabled = false; btnTakeOff.textContent = L.takeOff; }
          if (statusToast) statusToast.textContent = L.errAudio;
        });
    }

    function pauseFlight() {
      if (!state.playing || !audioCtx) return;
      state.pausedElapsed = Math.max(0, audioCtx.currentTime - state.startCtxTime);
      state.playing = false;
      state.paused = true;
      if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = 0; }
      stopAllAudioNodes();
      if (btnTakeOff) btnTakeOff.textContent = L.resume;
      drawFlightFrame(state.progress);
    }

    // ── VIRAL SHARING + 9:16 FLIGHT STORY PNG CARD (PURE IMAGE — ZERO AUDIO!) ──
    function copyPersonalLink(btn) {
      var url = buildShareUrl();
      var orig = btn ? (btn.getAttribute('data-orig') || btn.textContent) : '';
      if (btn) btn.setAttribute('data-orig', orig);
      var done = function () {
        if (btn) {
          btn.textContent = L.copied;
          setTimeout(function () { btn.textContent = orig; }, 2200);
        }
        if (statusToast) statusToast.textContent = L.copied + ' → ' + url;
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(done);
      } else {
        try {
          var ta = document.createElement('textarea');
          ta.value = url;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          done();
        } catch (_) {}
      }
      if (typeof window.remoTrack === 'function') {
        try { window.remoTrack('wildlife_flight_copy_link', { from: state.fromId, to: state.toId }); } catch (_) {}
      }
    }

    function shareToWhatsApp() {
      var f = getCity(state.fromId, 'chisinau');
      var t = getCity(state.toId, 'montreal');
      var url = buildShareUrl();
      var txt = L.waText
        .replace('{dur}', String(state.durSec))
        .replace('{from}', cityName(f))
        .replace('{to}', cityName(t)) + url;
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
      if (typeof window.remoTrack === 'function') {
        try { window.remoTrack('wildlife_flight_whatsapp', { from: state.fromId, to: state.toId }); } catch (_) {}
      }
    }

    function swapCitiesAndFlyBack(autoStart) {
      var oldFrom = state.fromId;
      state.fromId = state.toId;
      state.toId = oldFrom;
      var oldFor = state.forName;
      state.forName = state.byName;
      state.byName = oldFor;
      syncInputsFromState();
      updateRouteMetricsUI();
      if (autoStart) startFlight(0);
      else stopFlight(true);
    }

    function generateFlightStoryPng(btn) {
      var orig = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = L.storySaving; }
      var f = getCity(state.fromId, 'chisinau');
      var t = getCity(state.toId, 'montreal');
      var km = haversineKm(f, t);

      var loadImg = function (src) {
        return new Promise(function (resolve) {
          var im = new Image();
          im.crossOrigin = 'anonymous';
          im.onload = function () { resolve(im); };
          im.onerror = function () { resolve(null); };
          im.src = src;
        });
      };

      Promise.all([
        loadImg(cityImgBase + f.id + '.jpg'),
        loadImg(cityImgBase + t.id + '.jpg'),
        loadImg(logoImgSrc)
      ]).then(function (imgs) {
        var W = 1080, H = 1920;
        var sc = document.createElement('canvas');
        sc.width = W; sc.height = H;
        var g = sc.getContext('2d');

        // Deep background
        var bg = g.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#07122b');
        bg.addColorStop(0.5, '#050816');
        bg.addColorStop(1, '#091533');
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);

        // Outer gold border
        g.strokeStyle = 'rgba(251,191,36,0.45)';
        g.lineWidth = 4;
        g.beginPath();
        if (g.roundRect) g.roundRect(36, 36, W - 72, H - 72, 42);
        else g.rect(36, 36, W - 72, H - 72);
        g.stroke();

        // Top brand bar
        if (imgs[2]) {
          g.save();
          g.beginPath(); g.arc(124, 126, 42, 0, Math.PI * 2); g.clip();
          g.drawImage(imgs[2], 82, 84, 84, 84);
          g.restore();
        }
        g.fillStyle = '#ffffff';
        g.font = '900 34px system-ui, sans-serif';
        g.fillText('REMO WORLD', 184, 122);
        g.fillStyle = '#fbbf24';
        g.font = '800 22px monospace';
        g.fillText('4D WILDLIFE FLIGHT PASS', 184, 156);

        // Dual split city showcase
        var cardY = 215, cardH = 520, halfW = (W - 140) / 2;
        var drawSplitPhoto = function (img, x, city, badgeCol) {
          g.save();
          g.beginPath();
          if (g.roundRect) g.roundRect(x, cardY, halfW, cardH, 28);
          else g.rect(x, cardY, halfW, cardH);
          g.clip();
          if (img) {
            var r = Math.max(halfW / img.naturalWidth, cardH / img.naturalHeight);
            g.drawImage(img, x + (halfW - img.naturalWidth * r) / 2, cardY + (cardH - img.naturalHeight * r) / 2, img.naturalWidth * r, img.naturalHeight * r);
          } else {
            g.fillStyle = '#0f172a'; g.fillRect(x, cardY, halfW, cardH);
          }
          var ov = g.createLinearGradient(0, cardY, 0, cardY + cardH);
          ov.addColorStop(0, 'rgba(5,8,22,0.12)');
          ov.addColorStop(0.62, 'rgba(5,8,22,0.22)');
          ov.addColorStop(1, 'rgba(5,8,22,0.92)');
          g.fillStyle = ov;
          g.fillRect(x, cardY, halfW, cardH);
          g.restore();

          g.strokeStyle = badgeCol;
          g.lineWidth = 3;
          g.beginPath();
          if (g.roundRect) g.roundRect(x, cardY, halfW, cardH, 28);
          else g.rect(x, cardY, halfW, cardH);
          g.stroke();

          drawVectorFlag(g, city.iso, x + 26, cardY + cardH - 110, 44, 30);
          g.fillStyle = '#ffffff';
          g.font = '900 38px system-ui, sans-serif';
          g.fillText(cityName(city), x + 84, cardY + cardH - 82, halfW - 104);
          g.fillStyle = badgeCol;
          g.font = '800 24px monospace';
          g.fillText(city.iata + '  •  ' + cityCountry(city), x + 26, cardY + cardH - 36, halfW - 52);
        };
        drawSplitPhoto(imgs[0], 60, f, '#38bdf8');
        drawSplitPhoto(imgs[1], 80 + halfW, t, '#34d399');

        // Giant IATA Flight Header
        g.textAlign = 'center';
        g.fillStyle = '#fde047';
        g.font = '900 102px system-ui, sans-serif';
        g.fillText(f.iata + '  ✈  ' + t.iata, W / 2, 868);

        g.fillStyle = '#e2e8f0';
        g.font = '800 34px system-ui, sans-serif';
        g.fillText(cityName(f) + '  →  ' + cityName(t), W / 2, 926);

        // Parabolic glowing arc + jet
        var ap0 = { x: 160, y: 1120 }, ap1 = { x: W / 2, y: 970 }, ap2 = { x: W - 160, y: 1120 };
        g.save();
        g.strokeStyle = '#fbbf24'; g.lineWidth = 6; g.shadowColor = '#fbbf24'; g.shadowBlur = 18;
        g.beginPath(); g.moveTo(ap0.x, ap0.y); g.quadraticCurveTo(ap1.x, ap1.y, ap2.x, ap2.y); g.stroke();
        g.restore();
        g.save();
        g.translate(W / 2, 1044);
        g.rotate(Math.PI / 2);
        drawLuxuryJet(g, 92, true);
        g.restore();

        // Metrics row
        var pills = [
          { lbl: isFr ? 'DISTANCE' : 'DISTANCE', val: km.toLocaleString('en-US') + ' km', col: '#38bdf8' },
          { lbl: isFr ? 'TEMPS DE VOL' : 'FLIGHT TIME', val: formatFlightTime(km), col: '#fbbf24' },
          { lbl: isFr ? 'FUSEAU' : 'TIME SHIFT', val: formatTzDiff(f, t), col: '#34d399' }
        ];
        pills.forEach(function (pl, idx) {
          var pw = 296, px = 76 + idx * 316, py = 1170, ph = 128;
          g.fillStyle = 'rgba(15,23,42,0.92)';
          g.strokeStyle = pl.col;
          g.lineWidth = 2.5;
          g.beginPath();
          if (g.roundRect) g.roundRect(px, py, pw, ph, 22); else g.rect(px, py, pw, ph);
          g.fill(); g.stroke();
          g.fillStyle = '#94a3b8'; g.font = '800 21px monospace'; g.fillText(pl.lbl, px + pw / 2, py + 44);
          g.fillStyle = pl.col; g.font = '900 36px system-ui, sans-serif'; g.fillText(pl.val, px + pw / 2, py + 94);
        });

        // Wildlife audio credits card
        g.fillStyle = 'rgba(15,23,42,0.9)';
        g.strokeStyle = 'rgba(251,191,36,0.45)';
        g.lineWidth = 2.5;
        g.beginPath();
        if (g.roundRect) g.roundRect(76, 1340, W - 152, 260, 26); else g.rect(76, 1340, W - 152, 260);
        g.fill(); g.stroke();

        g.fillStyle = '#fde047';
        g.font = '900 28px system-ui, sans-serif';
        g.fillText(isFr ? '🐦 BANDE-SON FAUNE RÉELLE DU VOL' : '🐦 REAL WILDLIFE SOUNDTRACK ON THIS FLIGHT', W / 2, 1398);

        g.fillStyle = '#ffffff';
        g.font = '700 27px system-ui, sans-serif';
        g.fillText('🛫 ' + cityName(f) + ': ' + cityWildlife(f), W / 2, 1456, W - 200);
        g.fillStyle = '#7dd3fc';
        g.fillText(isFr ? '🐋 Océan: Vagues 4D & Baleines' : '🐋 Ocean Crossing: 4D Waves & Whales', W / 2, 1506, W - 200);
        g.fillStyle = '#6ee7b7';
        g.fillText('🛬 ' + cityName(t) + ': ' + cityWildlife(t), W / 2, 1556, W - 200);

        // Optional personal dedication
        if (state.forName || state.msg) {
          var ded = (state.forName ? ('✨ ' + state.forName + (state.byName ? ' (from ' + state.byName + ')' : '')) : '') +
            (state.msg ? (' — “' + state.msg + '”') : '');
          g.fillStyle = '#f8fafc';
          g.font = '800 28px system-ui, sans-serif';
          g.fillText(ded, W / 2, 1672, W - 160);
        }

        // Bottom CTA pill
        g.fillStyle = '#fbbf24';
        g.beginPath();
        if (g.roundRect) g.roundRect(190, 1730, W - 380, 92, 46); else g.rect(190, 1730, W - 380, 92);
        g.fill();
        g.fillStyle = '#050816';
        g.font = '900 36px system-ui, sans-serif';
        g.fillText('remoworld.com/flight', W / 2, 1788);

        g.fillStyle = '#94a3b8';
        g.font = '700 22px monospace';
        g.fillText('100% FREE  •  ZERO ADS  •  24 WORLD CITIES', W / 2, 1862);

        // Save PNG image ONLY (zero audio export!)
        var a = document.createElement('a');
        a.download = 'REMO_Flight_' + f.iata + '_to_' + t.iata + '.png';
        a.href = sc.toDataURL('image/png');
        a.click();

        if (btn) {
          btn.disabled = false;
          btn.textContent = L.storySaved;
          setTimeout(function () { btn.textContent = orig; }, 2400);
        }
        if (typeof window.remoTrack === 'function') {
          try { window.remoTrack('wildlife_flight_story_png', { from: state.fromId, to: state.toId }); } catch (_) {}
        }
      });
    }

    // ── WIRE UI EVENTS ───────────────────────────────────────────────────────
    populateSelects();
    var hasIncomingGift = readUrlParams();
    syncInputsFromState();
    updateRouteMetricsUI();
    drawFlightFrame(state.progress);
    if (hasIncomingGift) showGiftBannerIfPresent();

    var onRouteChanged = function () {
      state.fromId = selFrom ? selFrom.value : state.fromId;
      state.toId = selTo ? selTo.value : state.toId;
      if (state.fromId === state.toId) {
        state.toId = state.fromId === 'montreal' ? 'paris' : 'montreal';
        if (selTo) selTo.value = state.toId;
      }
      state.durSec = selDur ? Number(selDur.value) || 45 : 45;
      updateRouteMetricsUI();
      stopFlight(true);
    };

    if (selFrom) selFrom.addEventListener('change', onRouteChanged);
    if (selTo) selTo.addEventListener('change', onRouteChanged);
    if (selDur) selDur.addEventListener('change', onRouteChanged);

    var onPersonalChange = function () {
      state.forName = cleanText(inpFor ? inpFor.value : '', 30);
      state.byName = cleanText(inpBy ? inpBy.value : '', 30);
      state.msg = cleanText(inpMsg ? inpMsg.value : '', 72);
      if (!state.playing) drawFlightFrame(state.progress);
    };
    if (inpFor) inpFor.addEventListener('input', onPersonalChange);
    if (inpBy) inpBy.addEventListener('input', onPersonalChange);
    if (inpMsg) inpMsg.addEventListener('input', onPersonalChange);

    if (btnTakeOff) {
      btnTakeOff.addEventListener('click', function () {
        if (state.playing) pauseFlight();
        else if (state.paused) startFlight(state.pausedElapsed);
        else startFlight(0);
      });
    }
    if (btnGiftBoard) {
      btnGiftBoard.addEventListener('click', function () { startFlight(0); });
    }
    if (btnReplay) {
      btnReplay.addEventListener('click', function () { startFlight(0); });
    }
    if (btnSwap) {
      btnSwap.addEventListener('click', function () { swapCitiesAndFlyBack(false); });
    }
    if (btnSurprise) {
      btnSurprise.addEventListener('click', function () {
        var i1 = Math.floor(Math.random() * CITIES.length);
        var i2 = (i1 + 1 + Math.floor(Math.random() * (CITIES.length - 1))) % CITIES.length;
        state.fromId = CITIES[i1].id;
        state.toId = CITIES[i2].id;
        syncInputsFromState();
        updateRouteMetricsUI();
        startFlight(0);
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

    // Preset route chips
    root.querySelectorAll('[data-flight-preset]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var parts = String(chip.getAttribute('data-flight-preset') || '').split(':');
        if (parts.length === 2 && CITY_MAP[parts[0]] && CITY_MAP[parts[1]]) {
          state.fromId = parts[0];
          state.toId = parts[1];
          syncInputsFromState();
          updateRouteMetricsUI();
          startFlight(0);
        }
      });
    });

    if (btnWhatsApp) btnWhatsApp.addEventListener('click', shareToWhatsApp);
    if (btnWhatsAppTop) btnWhatsAppTop.addEventListener('click', shareToWhatsApp);
    if (btnCopyLink) btnCopyLink.addEventListener('click', function () { copyPersonalLink(btnCopyLink); });
    if (btnCopyTop) btnCopyTop.addEventListener('click', function () { copyPersonalLink(btnCopyTop); });
    if (btnFlyBack) btnFlyBack.addEventListener('click', function () { swapCitiesAndFlyBack(true); });
    if (btnStoryCard) btnStoryCard.addEventListener('click', function () { generateFlightStoryPng(btnStoryCard); });
    if (btnStoryTop) btnStoryTop.addEventListener('click', function () { generateFlightStoryPng(btnStoryTop); });

    // Refresh live clocks once every 30s
    setInterval(function () {
      updateRouteMetricsUI();
      if (!state.playing) drawFlightFrame(state.progress);
    }, 30000);

    // Redraw once city photos finish loading so initial preview looks rich immediately
    setTimeout(function () { if (!state.playing) drawFlightFrame(state.progress); }, 550);

    window.REMO_FLIGHT = {
      startFlight: startFlight,
      stopFlight: stopFlight,
      getRoute: function () { return { from: state.fromId, to: state.toId, durSec: state.durSec }; }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFlightApp);
  else initFlightApp();
})();
