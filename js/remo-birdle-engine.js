/* ════════════════════════════════════════════════════════════════════════════
   🐦 REMO Birdle — Daily 4D World Birdsong Geography Challenge (EN / FR)
   - Same secret world city worldwide every UTC day (starts at #1 on 2026-12-08)
   - Deterministic 24-day shuffled cycle: ZERO repeats within any 24-day cycle
     and guaranteed no back-to-back repeat across cycle boundaries!
   - 4 progressive clues:
       1) Real local birdsong & acoustic instruments (stream-only .rem in RAM)
       2) Live local clock + real-time Open-Meteo weather
       3) Vintage 1910 sepia blurred silhouette + region & instrument
       4) Blurred 2026 photo + local bird species hint
   - Haversine km distance + compass bearing arrow + inline SVG flags + confetti
   - Spoiler-free Wordle emoji grid share (Copy + WhatsApp)
   - Daily streak & stats in localStorage + unlimited Practice (Random) mode
   - 100% Stream-Only Protected Audio (REMOANT1 XOR vault in Web Audio RAM)
     Zero audio downloads · Zero Blob audio URLs · Zero tracking cookies
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var CITIES = [
    { id: 'montreal',   iata: 'YUL', iso: 'CA', reg_en: 'North America', reg_fr: 'Amérique du Nord', en: 'Montréal',       fr: 'Montréal',       c_en: 'Canada',         c_fr: 'Canada',         lat: 45.5017, lng: -73.5673, tz: 'America/Toronto',     bird_en: 'Québec Common Loon & Chickadee',   bird_fr: 'Huard du Québec & Mésange',         inst_en: 'Warm Rhodes',        inst_fr: 'Rhodes Chaleureux' },
    { id: 'chisinau',   iata: 'RMO', iso: 'MD', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Chișinău',       fr: 'Chișinău',       c_en: 'Moldova',        c_fr: 'Moldavie',       lat: 47.0105, lng: 28.8638,  tz: 'Europe/Chisinau',     bird_en: 'European Nightingale & Skylark',   bird_fr: 'Rossignol d’Europe & Alouette',     inst_en: 'Doina Strings',      inst_fr: 'Cordes Doina' },
    { id: 'paris',      iata: 'CDG', iso: 'FR', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Paris',          fr: 'Paris',          c_en: 'France',         c_fr: 'France',         lat: 48.8566, lng: 2.3522,   tz: 'Europe/Paris',        bird_en: 'Garden Blackbird & Robin',         bird_fr: 'Merle du Jardin & Rouge-Gorge',     inst_en: 'Parisian Rhodes',    inst_fr: 'Rhodes Parisien' },
    { id: 'tokyo',      iata: 'HND', iso: 'JP', reg_en: 'Asia',          reg_fr: 'Asie',             en: 'Tokyo',          fr: 'Tokyo',          c_en: 'Japan',          c_fr: 'Japon',          lat: 35.6762, lng: 139.6503, tz: 'Asia/Tokyo',          bird_en: 'Uguisu Bush Warbler & Cicadas',    bird_fr: 'Bouscarle Uguisu & Cigales',        inst_en: 'Plucked Koto',       inst_fr: 'Koto Japonais' },
    { id: 'bucharest',  iata: 'OTP', iso: 'RO', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Bucharest',      fr: 'Bucarest',       c_en: 'Romania',        c_fr: 'Roumanie',       lat: 44.4268, lng: 26.1025,  tz: 'Europe/Bucharest',    bird_en: 'Carpathian Skylark & Nightingale', bird_fr: 'Alouette des Carpates & Rossignol', inst_en: 'Strings & Harp',     inst_fr: 'Cordes & Harpe' },
    { id: 'newyork',    iata: 'JFK', iso: 'US', reg_en: 'North America', reg_fr: 'Amérique du Nord', en: 'New York',       fr: 'New York',       c_en: 'United States',  c_fr: 'États-Unis',     lat: 40.7128, lng: -74.0060, tz: 'America/New_York',    bird_en: 'Wood Thrush & Red-tailed Hawk',    bird_fr: 'Grive des Bois & Buse',             inst_en: 'Jazz Rhodes',        inst_fr: 'Rhodes Jazz' },
    { id: 'london',     iata: 'LHR', iso: 'GB', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'London',         fr: 'Londres',        c_en: 'United Kingdom', c_fr: 'Royaume-Uni',    lat: 51.5072, lng: -0.1276,  tz: 'Europe/London',       bird_en: 'Hyde Park European Robin',         bird_fr: 'Rouge-Gorge de Hyde Park',          inst_en: 'Felt Piano',         inst_fr: 'Piano Feutré' },
    { id: 'rome',       iata: 'FCO', iso: 'IT', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Rome',           fr: 'Rome',           c_en: 'Italy',          c_fr: 'Italie',         lat: 41.9028, lng: 12.4964,  tz: 'Europe/Rome',         bird_en: 'Roman Nightingale & Cicadas',      bird_fr: 'Rossignol Romain & Cigales',        inst_en: 'Mediterranean Harp', inst_fr: 'Harpe Méditerranéenne' },
    { id: 'dubai',      iata: 'DXB', iso: 'AE', reg_en: 'Middle East',   reg_fr: 'Moyen-Orient',     en: 'Dubai',          fr: 'Dubaï',          c_en: 'UAE',            c_fr: 'Émirats Arabes', lat: 25.2048, lng: 55.2708,  tz: 'Asia/Dubai',          bird_en: 'Desert Hawk & Oasis Songbirds',    bird_fr: 'Faucon du Désert & Oiseaux',        inst_en: 'Arabian Oud',        inst_fr: 'Oud Arabe' },
    { id: 'miami',      iata: 'MIA', iso: 'US', reg_en: 'North America', reg_fr: 'Amérique du Nord', en: 'Miami',          fr: 'Miami',          c_en: 'United States',  c_fr: 'États-Unis',     lat: 25.7617, lng: -80.1918, tz: 'America/New_York',    bird_en: 'Atlantic Whales & Sea Gulls',      bird_fr: 'Baleines Atlantiques & Goélands',   inst_en: 'Sunset Synthwave',   inst_fr: 'Synthé Couchant' },
    { id: 'barcelona',  iata: 'BCN', iso: 'ES', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Barcelona',      fr: 'Barcelone',      c_en: 'Spain',          c_fr: 'Espagne',        lat: 41.3874, lng: 2.1686,   tz: 'Europe/Madrid',       bird_en: 'Mediterranean Gulls & Cicadas',    bird_fr: 'Goélands & Cigales d’Été',          inst_en: 'Spanish Guitar',     inst_fr: 'Guitare Espagnole' },
    { id: 'toronto',    iata: 'YYZ', iso: 'CA', reg_en: 'North America', reg_fr: 'Amérique du Nord', en: 'Toronto',        fr: 'Toronto',        c_en: 'Canada',         c_fr: 'Canada',         lat: 43.6532, lng: -79.3832, tz: 'America/Toronto',     bird_en: 'Northern Cardinal & Lake Loon',    bird_fr: 'Cardinal Rouge & Huard',            inst_en: 'Dawn Piano',         inst_fr: 'Piano Aube' },
    { id: 'monaco',     iata: 'MCM', iso: 'MC', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Monaco',         fr: 'Monaco',         c_en: 'Monaco',         c_fr: 'Monaco',         lat: 43.7384, lng: 7.4246,   tz: 'Europe/Monaco',       bird_en: 'Riviera Sea Gulls & Waves',        bird_fr: 'Goélands de la Riviera & Vagues',   inst_en: 'Concert Harp',       inst_fr: 'Harpe de Concert' },
    { id: 'losangeles', iata: 'LAX', iso: 'US', reg_en: 'North America', reg_fr: 'Amérique du Nord', en: 'Los Angeles',    fr: 'Los Angeles',    c_en: 'United States',  c_fr: 'États-Unis',     lat: 34.0522, lng: -118.2437,tz: 'America/Los_Angeles', bird_en: 'Red-tailed Hawk & Pacific Orca',   bird_fr: 'Buse & Orques du Pacifique',        inst_en: 'Ocean Synth Pad',    inst_fr: 'Nappe Synthé Océan' },
    { id: 'seoul',      iata: 'ICN', iso: 'KR', reg_en: 'Asia',          reg_fr: 'Asie',             en: 'Seoul',          fr: 'Séoul',          c_en: 'South Korea',    c_fr: 'Corée du Sud',   lat: 37.5665, lng: 126.9780, tz: 'Asia/Seoul',          bird_en: 'Korean Magpie & Night Rain',       bird_fr: 'Pie Coréenne & Pluie Nocturne',     inst_en: 'Lo-Fi Koto',         inst_fr: 'Koto Lo-Fi' },
    { id: 'geneva',     iata: 'GVA', iso: 'CH', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Geneva',         fr: 'Genève',         c_en: 'Switzerland',    c_fr: 'Suisse',         lat: 46.2044, lng: 6.1432,   tz: 'Europe/Zurich',       bird_en: 'Alpine Skylark & Breeze',          bird_fr: 'Alouette Alpine & Brise',           inst_en: 'Lake Léman Harp',    inst_fr: 'Harpe du Lac Léman' },
    { id: 'singapore',  iata: 'SIN', iso: 'SG', reg_en: 'Asia',          reg_fr: 'Asie',             en: 'Singapore',      fr: 'Singapour',      c_en: 'Singapore',      c_fr: 'Singapour',      lat: 1.3521,  lng: 103.8198, tz: 'Asia/Singapore',      bird_en: 'Equatorial Songbirds & Cicadas',   bird_fr: 'Oiseaux Tropicaux & Cigales',       inst_en: 'Garden Harp',        inst_fr: 'Harpe des Jardins' },
    { id: 'sydney',     iata: 'SYD', iso: 'AU', reg_en: 'Oceania',       reg_fr: 'Océanie',          en: 'Sydney',         fr: 'Sydney',         c_en: 'Australia',      c_fr: 'Australie',      lat: -33.8688,lng: 151.2093, tz: 'Australia/Sydney',    bird_en: 'Laughing Kookaburra & Whales',     bird_fr: 'Kookaburra Rieur & Baleines',       inst_en: 'Oceanic Harp',       inst_fr: 'Harpe Océanique' },
    { id: 'rio',        iata: 'GIG', iso: 'BR', reg_en: 'South America', reg_fr: 'Amérique du Sud',  en: 'Rio de Janeiro', fr: 'Rio de Janeiro', c_en: 'Brazil',         c_fr: 'Brésil',         lat: -22.9068,lng: -43.1729, tz: 'America/Sao_Paulo',   bird_en: 'Brazilian Sabiá-laranjeira',       bird_fr: 'Sabiá-laranjeira Brésilien',        inst_en: 'Bossa Nova Guitar',  inst_fr: 'Guitare Bossa Nova' },
    { id: 'istanbul',   iata: 'IST', iso: 'TR', reg_en: 'Europe / Asia', reg_fr: 'Europe / Asie',    en: 'Istanbul',       fr: 'Istanbul',       c_en: 'Türkiye',        c_fr: 'Turquie',        lat: 41.0082, lng: 28.9784,  tz: 'Europe/Istanbul',     bird_en: 'Cat Purr & Bosphorus Gulls',       bird_fr: 'Ronron de Chat & Goélands',         inst_en: 'Bosphorus Oud',      inst_fr: 'Oud du Bosphore' },
    { id: 'berlin',     iata: 'BER', iso: 'DE', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Berlin',         fr: 'Berlin',         c_en: 'Germany',        c_fr: 'Allemagne',      lat: 52.5200, lng: 13.4050,  tz: 'Europe/Berlin',       bird_en: 'Tiergarten Nightingale & Rain',    bird_fr: 'Rossignol du Tiergarten & Pluie',   inst_en: 'Analog Synthwave',   inst_fr: 'Synthwave Analogique' },
    { id: 'amsterdam',  iata: 'AMS', iso: 'NL', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Amsterdam',      fr: 'Amsterdam',      c_en: 'Netherlands',    c_fr: 'Pays-Bas',       lat: 52.3676, lng: 4.9041,   tz: 'Europe/Amsterdam',    bird_en: 'Canal Robin & Sea Gulls',          bird_fr: 'Rouge-Gorge & Goélands',            inst_en: 'Morning Rhodes',     inst_fr: 'Rhodes Matinal' },
    { id: 'lisbon',     iata: 'LIS', iso: 'PT', reg_en: 'Europe',        reg_fr: 'Europe',           en: 'Lisbon',         fr: 'Lisbonne',       c_en: 'Portugal',       c_fr: 'Portugal',       lat: 38.7223, lng: -9.1393,  tz: 'Europe/Lisbon',       bird_en: 'Alfama Nightingale & Gulls',       bird_fr: 'Rossignol d’Alfama & Goélands',     inst_en: 'Fado Guitar',        inst_fr: 'Guitare Fado' },
    { id: 'cairo',      iata: 'CAI', iso: 'EG', reg_en: 'Africa',        reg_fr: 'Afrique',          en: 'Cairo',          fr: 'Le Caire',       c_en: 'Egypt',          c_fr: 'Égypte',         lat: 30.0444, lng: 31.2357,  tz: 'Africa/Cairo',        bird_en: 'Nile Songbirds & Desert Hawk',     bird_fr: 'Oiseaux du Nil & Faucon',           inst_en: 'Egyptian Oud',       inst_fr: 'Oud Égyptien' }
  ];

  var CITY_MAP = {};
  CITIES.forEach(function (c) { CITY_MAP[c.id] = c; });
  var DEG = Math.PI / 180;
  var STORAGE_KEY = 'remo_birdle_state_v1';
  var LAUNCH_EPOCH_UTC = Date.UTC(2026, 11, 8); // 2026-12-08 -> REMO Birdle #1!

  // ── CRISP INLINE SVG FLAGS (Zero raw "AE"/"CA"/"US" text on Windows!) ───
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

  // ── DETERMINISTIC 24-DAY ANTI-REPEAT DAILY CYCLE ────────────────────────
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getShuffledCycle(cycleIndex) {
    var ids = CITIES.map(function (c) { return c.id; });
    var rnd = mulberry32((cycleIndex + 1) * 0x9E3779B1 ^ 0x51C3A729);
    for (var i = ids.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp;
    }
    return ids;
  }

  function getDailyPuzzle(nowDate) {
    var d = nowDate || new Date();
    var dayUtc = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    var dayIdx = Math.max(0, Math.floor((dayUtc - LAUNCH_EPOCH_UTC) / 86400000));
    var cycle = Math.floor(dayIdx / CITIES.length);
    var pos = dayIdx % CITIES.length;
    var list = getShuffledCycle(cycle);
    if (cycle > 0) {
      var prevList = getShuffledCycle(cycle - 1);
      if (list[0] === prevList[prevList.length - 1]) {
        var sw = list[0]; list[0] = list[1]; list[1] = sw;
      }
    }
    var dateKey = d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
    return { num: dayIdx + 1, dateKey: dateKey, cityId: list[pos] };
  }

  function getUtcCountdownStr() {
    var now = new Date();
    var nextUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
    var sec = Math.max(0, Math.floor((nextUtc - now.getTime()) / 1000));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  // ── STREAM-ONLY PROTECTED RAM DECODER (REMOANT1 XOR VAULT) ──────────────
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
      if (bytes[m] !== magic.charCodeAt(m)) throw new Error('Invalid stream header');
    }
    var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var salt = dv.getUint32(8, true);
    var s = ((salt ^ cityHash32(cityId) ^ 0xA5C3F197) >>> 0) || 0x20260420;
    var len = bytes.length - 12;
    var out = new Uint8Array(len);
    var i = 0;
    while (i + 4 <= len) {
      s ^= (s << 13) >>> 0; s ^= (s >>> 17) >>> 0; s ^= (s << 5) >>> 0;
      var k = s >>> 0;
      out[i]     = bytes[12 + i]     ^ (k & 0xff);
      out[i + 1] = bytes[12 + i + 1] ^ ((k >>> 8) & 0xff);
      out[i + 2] = bytes[12 + i + 2] ^ ((k >>> 16) & 0xff);
      out[i + 3] = bytes[12 + i + 3] ^ ((k >>> 24) & 0xff);
      i += 4;
    }
    if (i < len) {
      s ^= (s << 13) >>> 0; s ^= (s >>> 17) >>> 0; s ^= (s << 5) >>> 0;
      var k2 = s >>> 0;
      for (var j = 0; i + j < len; j++) out[i + j] = bytes[12 + i + j] ^ ((k2 >>> (j * 8)) & 0xff);
    }
    return out.buffer;
  }

  // ── GEO & TIME HELPERS ──────────────────────────────────────────────────
  function haversineKm(a, b) {
    var R = 6371;
    var dLa = (b.lat - a.lat) * DEG;
    var dLo = (b.lng - a.lng) * DEG;
    var s = Math.sin(dLa / 2) * Math.sin(dLa / 2) +
      Math.cos(a.lat * DEG) * Math.cos(b.lat * DEG) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return Math.round(2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)));
  }

  function bearingArrow(from, to) {
    var dLo = (to.lng - from.lng) * DEG;
    var y = Math.sin(dLo) * Math.cos(to.lat * DEG);
    var x = Math.cos(from.lat * DEG) * Math.sin(to.lat * DEG) - Math.sin(from.lat * DEG) * Math.cos(to.lat * DEG) * Math.cos(dLo);
    var brg = ((Math.atan2(y, x) / DEG) + 360) % 360;
    var arr = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
    return arr[Math.round(brg / 45) % 8];
  }

  function getLocalTimeStr(tz) {
    try {
      return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    } catch (_) { return '--:--'; }
  }

  function wmoLabel(code, isFr) {
    var c = Number(code);
    if (c === 0) return isFr ? '☀️ Ciel clair' : '☀️ Clear';
    if (c <= 3) return isFr ? '⛅ Nuageux' : '⛅ Cloudy';
    if (c <= 48) return isFr ? '🌫️ Brume' : '🌫️ Foggy';
    if (c <= 67) return isFr ? '🌧️ Pluie' : '🌧️ Rain';
    if (c <= 77) return isFr ? '❄️ Neige' : '❄️ Snow';
    if (c <= 82) return isFr ? '🌦️ Averses' : '🌦️ Showers';
    return isFr ? '⛈️ Orage' : '⛈️ Storm';
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object') return p;
      }
    } catch (_) {}
    return { streak: 0, best: 0, played: 0, wins: 0, lastWinDay: '', daily: {} };
  }

  function saveStore(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  // ── MAIN BIRDLE APP ─────────────────────────────────────────────────────
  function initBirdleApp() {
    var root = document.getElementById('remoBirdleApp');
    if (!root || root.dataset.bound === '1') return;
    root.dataset.bound = '1';

    var isFr = (root.getAttribute('data-lang') || document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
    var prefix = root.getAttribute('data-asset-prefix') || '';
    var streamBase = prefix + 'audio/anthems/';
    var imgBase = prefix + 'img/cities/';

    var $ = function (id) { return document.getElementById(id); };
    var elBadge = $('birdleNumBadge');
    var elStreak = $('birdleStreakPill');
    var elBest = $('birdleBestPill');
    var elTimer = $('birdleCountdown');
    var elStagePhoto = $('birdleStagePhoto');
    var elStageQ = $('birdleStageQ');
    var elStageCap = $('birdleStageCap');
    var elStageTag = $('birdleStageTag');
    var elConfetti = $('birdleConfetti');
    var elEq = $('birdleEqCanvas');
    var eqCtx = elEq ? elEq.getContext('2d') : null;
    var btnPlay = $('btnBirdlePlay');
    var rngVol = $('rngBirdleVol');
    var btnDaily = $('btnBirdleDaily');
    var btnPractice = $('btnBirdlePractice');
    var btnHint = $('btnBirdleHint');
    var btnGiveUp = $('btnBirdleGiveUp');
    var elClues = $('birdleClues');
    var elSel = $('selBirdleCity');
    var btnGuess = $('btnBirdleGuess');
    var elQuickRail = $('birdleQuickRail');
    var elLog = $('birdleGuessLog');
    var elResult = $('birdleResultBox');
    var elResultTitle = $('birdleResultTitle');
    var elResultSub = $('birdleResultSub');
    var elResultGrid = $('birdleResultGrid');
    var btnCopy = $('btnBirdleCopy');
    var linkWa = $('linkBirdleWa');
    var btnNextPractice = $('btnBirdleNextPractice');
    var linkGlobe = $('birdleLinkGlobe');
    var linkFlight = $('birdleLinkFlight');
    var linkHist = $('birdleLinkHistory');
    var elStatus = $('birdleStatus');

    var cName = function (c) { return isFr ? c.fr : c.en; };
    var cCountry = function (c) { return isFr ? c.c_fr : c.c_en; };
    var cReg = function (c) { return isFr ? c.reg_fr : c.reg_en; };
    var cBird = function (c) { return isFr ? c.bird_fr : c.bird_en; };
    var cInst = function (c) { return isFr ? c.inst_fr : c.inst_en; };

    var L = isFr ? {
      play: '▶️ Écouter les Oiseaux',
      pause: '⏸️ Pause',
      loading: '⏳ Chargement sécurisé...',
      listenCap: 'Écoutez attentivement • 4 essais pour trouver la ville !',
      audioLive: 'Audio faune réelle en streaming protégé',
      dailyBadge: '🐦 REMO Birdle #{n} • Défi du Jour',
      pracBadge: '🎲 Mode Entraînement (Illimité)',
      streak: '🔥 Série : {s}',
      best: '🏆 Record : {b}',
      nextIn: 'Prochaine ville dans {t}',
      cl1t: 'INDICE 1 • CHANT DES OISEAUX',
      cl1v: 'Appuyez sur Écouter pour entendre la faune réelle de la ville !',
      cl2t: 'INDICE 2 • HEURE & MÉTÉO LIVE',
      cl3t: 'INDICE 3 • SILHOUETTE 1910 & RÉGION',
      cl4t: 'INDICE 4 • PHOTO 2026 & ESPÈCE',
      locked: '🔒 Débloqué à l’essai suivant (ou bouton Indice)',
      pickFirst: 'Choisissez d’abord une ville !',
      already: 'Vous avez déjà essayé cette ville.',
      spotOn: '✅ 0 km • PARFAIT !',
      wonTitle: '🔥 Bravo ! C’était {city} !',
      wonSub: 'Trouvé en {k}/4 essais • {bird} & {inst}',
      lostTitle: '🌍 C’était {city} ({country})',
      lostSub: 'Faune locale : {bird} & {inst}',
      copied: '✓ Score copié !',
      shareHeadDaily: '🐦 REMO Birdle #{n} — {score} 🔥{streak}',
      shareHeadPrac: '🐦 REMO Birdle (Entraînement) — {score}',
      shareFoot: 'Devinez la ville du jour au chant de ses oiseaux 👉 https://remoworld.com/fr/birdle.html',
      statusReady: '🎧 Cliquez « Écouter les Oiseaux » puis devinez la ville (même ville pour toute la planète chaque jour !)',
      tagAudio: '🎵 Indice 1 : Audio seul',
      tagClock: '🕒 Indice 2 : Heure & Météo',
      tag1910: '🏛️ Indice 3 : 1910 Sépia',
      tag2026: '📸 Indice 4 : 2026 Flou',
      tagWin: '✅ Trouvé !',
      tagReveal: '🌍 Révélé',
      emptySlot: 'Essai {i} / 4'
    } : {
      play: '▶️ Listen to Birdsong',
      pause: '⏸️ Pause',
      loading: '⏳ Loading protected stream...',
      listenCap: 'Listen closely • 4 guesses to find the city!',
      audioLive: 'Real local birdsong streaming live',
      dailyBadge: '🐦 REMO Birdle #{n} • Daily Challenge',
      pracBadge: '🎲 Practice Mode (Unlimited)',
      streak: '🔥 Streak: {s}',
      best: '🏆 Best: {b}',
      nextIn: 'Next city in {t}',
      cl1t: 'CLUE 1 • REAL BIRDSONG',
      cl1v: 'Hit Listen to hear this city’s real local wildlife & instruments!',
      cl2t: 'CLUE 2 • LIVE CLOCK & WEATHER',
      cl3t: 'CLUE 3 • 1910 SEPIA & REGION',
      cl4t: 'CLUE 4 • 2026 BLUR & SPECIES',
      locked: '🔒 Unlocks on next guess (or tap Hint)',
      pickFirst: 'Pick a city first!',
      already: 'You already guessed that city.',
      spotOn: '✅ 0 km • SPOT ON!',
      wonTitle: '🔥 Spot On! It was {city}!',
      wonSub: 'Solved in {k}/4 guesses • {bird} & {inst}',
      lostTitle: '🌍 It was {city} ({country})',
      lostSub: 'Local soundscape: {bird} & {inst}',
      copied: '✓ Score Copied!',
      shareHeadDaily: '🐦 REMO Birdle #{n} — {score} 🔥{streak}',
      shareHeadPrac: '🐦 REMO Birdle (Practice) — {score}',
      shareFoot: 'Guess today’s city by real birdsong 👉 https://remoworld.com/birdle.html',
      statusReady: '🎧 Press “Listen to Birdsong” then guess today’s city (same secret city worldwide every day!)',
      tagAudio: '🎵 Clue 1: Audio Only',
      tagClock: '🕒 Clue 2: Live Clock & Weather',
      tag1910: '🏛️ Clue 3: 1910 Sepia',
      tag2026: '📸 Clue 4: 2026 Blur',
      tagWin: '✅ Solved!',
      tagReveal: '🌍 Revealed',
      emptySlot: 'Guess {i} / 4'
    };

    var store = loadStore();
    var dailyPuzzle = getDailyPuzzle();
    var weatherCache = {};

    var state = {
      isDaily: true,
      num: dailyPuzzle.num,
      dateKey: dailyPuzzle.dateKey,
      secretId: dailyPuzzle.cityId,
      clue: 1,
      guesses: [],
      done: false,
      won: false,
      playing: false,
      frameT: 0
    };

    // Audio engine (strictly stream-only in Web Audio RAM)
    var audioCtx = null, masterGain = null, analyser = null, freqData = null;
    var activeSrc = null, activeGain = null, playTok = 0;
    var bufCache = new Map();

    function ensureAudio() {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error('Web Audio unsupported');
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = rngVol ? Number(rngVol.value) / 100 : 0.85;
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

    function fetchAnthem(cityId) {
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
          var dec = unmaskContainer(raw, cityId);
          return new Promise(function (resolve, reject) {
            var p = audioCtx.decodeAudioData(dec, resolve, reject);
            if (p && typeof p.then === 'function') p.then(resolve, reject);
          });
        })
        .then(function (buf) {
          if (bufCache.size >= 4) {
            var oldest = bufCache.keys().next().value;
            if (oldest) bufCache.delete(oldest);
          }
          bufCache.set(cityId, buf);
          return buf;
        });
    }

    function stopAudio() {
      playTok++;
      if (activeSrc && activeGain && audioCtx) {
        var os = activeSrc, og = activeGain, now = audioCtx.currentTime;
        try {
          og.gain.cancelScheduledValues(now);
          og.gain.setValueAtTime(Math.max(0.001, og.gain.value), now);
          og.gain.linearRampToValueAtTime(0.0001, now + 0.3);
          setTimeout(function () { try { os.stop(); os.disconnect(); og.disconnect(); } catch (_) {} }, 360);
        } catch (_) {}
      }
      activeSrc = null; activeGain = null;
      state.playing = false;
      if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.play; btnPlay.classList.remove('playing'); }
    }

    function playSecret() {
      var tok = ++playTok;
      if (btnPlay) { btnPlay.disabled = true; btnPlay.textContent = L.loading; }
      ensureAudio()
        .then(function () { return fetchAnthem(state.secretId); })
        .then(function (buf) {
          if (tok !== playTok) return;
          if (activeSrc && activeGain) {
            try { activeSrc.stop(); activeSrc.disconnect(); activeGain.disconnect(); } catch (_) {}
          }
          var s = audioCtx.createBufferSource();
          s.buffer = buf; s.loop = true;
          var g = audioCtx.createGain();
          var now = audioCtx.currentTime;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.95, now + 0.65);
          s.connect(g); g.connect(masterGain);
          s.start(now, Math.min(10, Math.max(0, buf.duration * 0.1)));
          activeSrc = s; activeGain = g;
          state.playing = true;
          if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.pause; btnPlay.classList.add('playing'); }
          if (elStatus) elStatus.textContent = '🔊 ' + L.audioLive;
        })
        .catch(function () {
          if (tok !== playTok) return;
          if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.play; btnPlay.classList.remove('playing'); }
        });
    }

    function fetchWeather(city) {
      if (weatherCache[city.id] !== undefined) return;
      weatherCache[city.id] = null;
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + city.lat + '&longitude=' + city.lng + '&current=temperature_2m,weather_code&timezone=auto';
      fetch(url).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.current && typeof d.current.temperature_2m === 'number') {
          weatherCache[city.id] = { temp: Math.round(d.current.temperature_2m) + '°C', lbl: wmoLabel(d.current.weather_code, isFr) };
          if (state.secretId === city.id) renderClues();
        }
      }).catch(function () {});
    }

    function burstConfetti() {
      if (!elConfetti) return;
      elConfetti.innerHTML = '';
      var cols = ['#fde047', '#34d399', '#38bdf8', '#f472b6', '#a78bfa'];
      for (var i = 0; i < 36; i++) {
        var sp = document.createElement('i');
        sp.style.left = (15 + Math.random() * 70) + '%';
        sp.style.background = cols[i % cols.length];
        sp.style.setProperty('--dx', ((Math.random() - 0.5) * 260).toFixed(0) + 'px');
        sp.style.setProperty('--dy', (-80 - Math.random() * 190).toFixed(0) + 'px');
        sp.style.setProperty('--rot', ((Math.random() - 0.5) * 720).toFixed(0) + 'deg');
        sp.style.animationDelay = (Math.random() * 0.16).toFixed(2) + 's';
        elConfetti.appendChild(sp);
      }
      setTimeout(function () { if (elConfetti) elConfetti.innerHTML = ''; }, 1600);
    }

    function getEmojiSquares() {
      var out = [];
      for (var i = 0; i < 4; i++) {
        var g = state.guesses[i];
        if (!g) out.push('⬜');
        else if (g.status === 'hit') out.push('🟩');
        else if (g.status === 'near') out.push('🟨');
        else out.push('🟥');
      }
      return out.join(' ');
    }

    function buildShareText() {
      var score = state.won ? (state.guesses.length + '/4') : 'X/4';
      var bestKm = state.guesses.length
        ? Math.min.apply(null, state.guesses.map(function (g) { return g.km; })).toLocaleString('en-US') + ' km'
        : '—';
      var head = state.isDaily
        ? L.shareHeadDaily.replace('{n}', String(state.num)).replace('{score}', score).replace('{streak}', String(store.streak))
        : L.shareHeadPrac.replace('{score}', score);
      return head + '\n🎧 ' + getEmojiSquares() + ' (' + bestKm + ')\n' + L.shareFoot;
    }

    function persistDaily() {
      if (!state.isDaily) return;
      store.daily[state.dateKey] = {
        clue: state.clue,
        guesses: state.guesses,
        done: state.done,
        won: state.won
      };
      // Keep only last 14 daily records to stay tiny
      var keys = Object.keys(store.daily).sort();
      while (keys.length > 14) { delete store.daily[keys.shift()]; }
      saveStore(store);
    }

    function renderStage() {
      var c = CITY_MAP[state.secretId];
      if (!elStagePhoto) return;
      var showPhoto = state.done || state.clue >= 3;
      if (showPhoto) {
        elStagePhoto.src = imgBase + c.id + '.jpg';
        elStagePhoto.alt = state.done ? cName(c) : 'Mystery City';
        elStagePhoto.style.opacity = '1';
        if (state.done) elStagePhoto.style.filter = 'none';
        else if (state.clue === 3) elStagePhoto.style.filter = 'sepia(1) blur(9px) contrast(1.22) brightness(0.62)';
        else elStagePhoto.style.filter = 'blur(18px) brightness(0.75)';
      } else {
        elStagePhoto.style.opacity = '0';
        elStagePhoto.style.filter = 'none';
      }
      if (elStageQ) elStageQ.style.display = state.done ? 'none' : 'flex';
      if (elStageCap) {
        if (state.done) {
          elStageCap.innerHTML = flagSvg(c.iso, 22, 15) + ' <strong>' + cName(c) + ' (' + c.iata + ')</strong> · ' + cCountry(c);
        } else {
          elStageCap.textContent = L.listenCap;
        }
      }
      if (elStageTag) {
        if (state.done) elStageTag.textContent = state.won ? L.tagWin : L.tagReveal;
        else if (state.clue === 1) elStageTag.textContent = L.tagAudio;
        else if (state.clue === 2) elStageTag.textContent = L.tagClock;
        else if (state.clue === 3) elStageTag.textContent = L.tag1910;
        else elStageTag.textContent = L.tag2026;
        elStageTag.className = 'stage-tag' + (state.done ? (state.won ? ' win' : ' done') : '');
      }
    }

    function renderClues() {
      if (!elClues) return;
      var c = CITY_MAP[state.secretId];
      var wx = weatherCache[c.id];
      var wxTxt = wx ? (' · ' + wx.lbl + ' ' + wx.temp) : '';
      var items = [
        { n: 1, t: L.cl1t, v: L.cl1v },
        { n: 2, t: L.cl2t, v: '🕒 ' + getLocalTimeStr(c.tz) + wxTxt },
        { n: 3, t: L.cl3t, v: '🗺️ ' + cReg(c) + ' · 🎼 ' + cInst(c) },
        { n: 4, t: L.cl4t, v: '🐦 ' + cBird(c) }
      ];
      elClues.innerHTML = items.map(function (it) {
        var open = state.done || state.clue >= it.n;
        return '<div class="clue-card' + (open ? ' open' : '') + (state.done ? ' solved' : '') + '">' +
          '<small>' + it.t + '</small>' +
          '<div>' + (open ? it.v : L.locked) + '</div></div>';
      }).join('');
    }

    function renderLog() {
      if (!elLog) return;
      var html = '';
      for (var i = 0; i < 4; i++) {
        var g = state.guesses[i];
        if (!g) {
          html += '<div class="guess-row empty"><span>' + L.emptySlot.replace('{i}', String(i + 1)) + '</span><span>⬜</span></div>';
          continue;
        }
        var c = CITY_MAP[g.id];
        var prox = Math.max(4, Math.min(100, Math.round(100 - (g.km / 16000) * 100)));
        var badge = g.km === 0 ? L.spotOn : (g.arrow + ' ' + g.km.toLocaleString('en-US') + ' km');
        html += '<div class="guess-row ' + g.status + '">' +
          '<span class="g-city"><b>#' + (i + 1) + '</b> ' + flagSvg(c.iso, 18, 12) + ' ' + cName(c) + '</span>' +
          '<span class="g-dist">' + badge + '</span>' +
          '<i class="g-bar" style="width:' + (g.km === 0 ? 100 : prox) + '%"></i></div>';
      }
      elLog.innerHTML = html;
    }

    function renderQuickRail() {
      if (!elQuickRail) return;
      var tried = {};
      state.guesses.forEach(function (g) { tried[g.id] = g.status; });
      var sorted = CITIES.slice().sort(function (a, b) { return cName(a).localeCompare(cName(b)); });
      elQuickRail.innerHTML = sorted.map(function (c) {
        var st = tried[c.id] || '';
        var dis = (state.done || Boolean(st)) ? ' disabled' : '';
        return '<button type="button" class="qchip' + (st ? ' tried-' + st : '') + '" data-bid="' + c.id + '"' + dis + '>' +
          flagSvg(c.iso, 15, 10) + ' <span>' + cName(c) + '</span></button>';
      }).join('');
    }

    function renderHeaderAndResult() {
      if (elBadge) {
        elBadge.textContent = state.isDaily
          ? L.dailyBadge.replace('{n}', String(state.num))
          : L.pracBadge;
      }
      if (elStreak) elStreak.textContent = L.streak.replace('{s}', String(store.streak));
      if (elBest) elBest.textContent = L.best.replace('{b}', String(store.best));
      if (btnDaily) btnDaily.classList.toggle('active', state.isDaily);
      if (btnPractice) btnPractice.classList.toggle('active', !state.isDaily);
      if (btnHint) btnHint.disabled = state.done || state.clue >= 4;
      if (btnGiveUp) btnGiveUp.disabled = state.done;
      if (btnGuess) btnGuess.disabled = state.done;
      if (elSel) elSel.disabled = state.done;

      if (elResult) {
        if (!state.done) {
          elResult.style.display = 'none';
        } else {
          var c = CITY_MAP[state.secretId];
          var other = c.id === 'montreal' ? 'paris' : 'montreal';
          elResult.style.display = 'block';
          if (elResultTitle) {
            elResultTitle.textContent = (state.won ? L.wonTitle : L.lostTitle)
              .replace('{city}', cName(c)).replace('{country}', cCountry(c));
          }
          if (elResultSub) {
            elResultSub.textContent = (state.won ? L.wonSub : L.lostSub)
              .replace('{k}', String(state.guesses.length))
              .replace('{bird}', cBird(c))
              .replace('{inst}', cInst(c));
          }
          if (elResultGrid) elResultGrid.textContent = buildShareText();
          if (linkWa) linkWa.href = 'https://wa.me/?text=' + encodeURIComponent(buildShareText());
          if (linkGlobe) linkGlobe.href = 'globe.html?city=' + c.id;
          if (linkFlight) linkFlight.href = 'flight.html?from=' + other + '&to=' + c.id;
          if (linkHist) linkHist.href = 'cities/' + c.id + '.html';
          if (btnNextPractice) btnNextPractice.style.display = 'inline-flex';
        }
      }
    }

    function renderAll() {
      renderStage();
      renderClues();
      renderLog();
      renderQuickRail();
      renderHeaderAndResult();
    }

    function loadDailyMode() {
      dailyPuzzle = getDailyPuzzle();
      var changed = state.secretId !== dailyPuzzle.cityId;
      state.isDaily = true;
      state.num = dailyPuzzle.num;
      state.dateKey = dailyPuzzle.dateKey;
      state.secretId = dailyPuzzle.cityId;
      var saved = store.daily && store.daily[dailyPuzzle.dateKey];
      if (saved && Array.isArray(saved.guesses)) {
        state.clue = Math.max(1, Math.min(4, Number(saved.clue || 1)));
        state.guesses = saved.guesses.slice(0, 4);
        state.done = Boolean(saved.done);
        state.won = Boolean(saved.won);
      } else {
        state.clue = 1; state.guesses = []; state.done = false; state.won = false;
      }
      fetchWeather(CITY_MAP[state.secretId]);
      renderAll();
      if (state.playing && changed) playSecret();
    }

    function startPracticeRound() {
      var pool = CITIES.filter(function (c) { return c.id !== state.secretId; });
      var pick = pool[Math.floor(Math.random() * pool.length)] || CITIES[0];
      state.isDaily = false;
      state.secretId = pick.id;
      state.clue = 1; state.guesses = []; state.done = false; state.won = false;
      fetchWeather(pick);
      renderAll();
      if (state.playing) playSecret();
    }

    function submitGuess(cityId) {
      if (state.done) return;
      if (!cityId || !CITY_MAP[cityId]) {
        if (elStatus) elStatus.textContent = '⚠️ ' + L.pickFirst;
        return;
      }
      if (state.guesses.some(function (g) { return g.id === cityId; })) {
        if (elStatus) elStatus.textContent = '⚠️ ' + L.already;
        return;
      }
      var picked = CITY_MAP[cityId];
      var secret = CITY_MAP[state.secretId];
      var km = cityId === secret.id ? 0 : haversineKm(picked, secret);
      var status = km === 0 ? 'hit' : (km < 1200 ? 'near' : 'far');
      state.guesses.push({ id: cityId, km: km, arrow: bearingArrow(picked, secret), status: status });

      if (km === 0) {
        state.done = true; state.won = true; state.clue = 4;
        if (state.isDaily) {
          store.played++; store.wins++;
          // Check consecutive UTC day streak
          var yest = new Date(Date.now() - 86400000);
          var yKey = yest.getUTCFullYear() + '-' + String(yest.getUTCMonth() + 1).padStart(2, '0') + '-' + String(yest.getUTCDate()).padStart(2, '0');
          if (store.lastWinDay === yKey) store.streak++;
          else if (store.lastWinDay !== state.dateKey) store.streak = 1;
          store.lastWinDay = state.dateKey;
          if (store.streak > store.best) store.best = store.streak;
        }
        burstConfetti();
        if (typeof window.remoTrack === 'function') {
          try { window.remoTrack('birdle_finish', { daily: state.isDaily, won: true, tries: state.guesses.length }); } catch (_) {}
        }
      } else if (state.guesses.length >= 4) {
        state.done = true; state.won = false; state.clue = 4;
        if (state.isDaily) { store.played++; store.streak = 0; }
        if (typeof window.remoTrack === 'function') {
          try { window.remoTrack('birdle_finish', { daily: state.isDaily, won: false, tries: 4 }); } catch (_) {}
        }
      } else {
        state.clue = Math.max(state.clue, state.guesses.length + 1);
      }
      persistDaily();
      renderAll();
    }

    // Animated equalizer bar loop
    function drawEq() {
      state.frameT += 0.02;
      if (eqCtx && elEq) {
        var w = elEq.width, h = elEq.height;
        eqCtx.clearRect(0, 0, w, h);
        if (state.playing && analyser && freqData) analyser.getByteFrequencyData(freqData);
        var bars = 28, gap = 3, bw = Math.max(2, (w - gap * (bars - 1)) / bars);
        for (var i = 0; i < bars; i++) {
          var v = (state.playing && freqData)
            ? Math.max(0.08, freqData[Math.min(freqData.length - 1, Math.floor((i / bars) * 42))] / 255)
            : (0.12 + 0.08 * Math.abs(Math.sin(state.frameT * 2 + i * 0.42)));
          var bh = Math.max(3, v * (h - 4));
          var x = i * (bw + gap), y = (h - bh) * 0.5;
          var g = eqCtx.createLinearGradient(0, y, 0, y + bh);
          g.addColorStop(0, '#fbbf24'); g.addColorStop(0.55, '#a78bfa'); g.addColorStop(1, '#34d399');
          eqCtx.fillStyle = g;
          eqCtx.fillRect(x, y, bw, bh);
        }
      }
      window.requestAnimationFrame(drawEq);
    }

    // Populate clean select (no raw emoji flags that turn into "AE" on Windows!)
    if (elSel) {
      var sorted = CITIES.slice().sort(function (a, b) { return cName(a).localeCompare(cName(b)); });
      elSel.innerHTML = '<option value="">' + (isFr ? '— Choisir une ville (24) —' : '— Choose a city (24) —') + '</option>' +
        sorted.map(function (c) {
          return '<option value="' + c.id + '">' + cName(c) + ' (' + c.iata + ') — ' + cCountry(c) + '</option>';
        }).join('');
    }

    // Events
    if (btnPlay) btnPlay.addEventListener('click', function () { if (state.playing) stopAudio(); else playSecret(); });
    if (rngVol) rngVol.addEventListener('input', function () {
      var v = Math.max(0, Math.min(1, Number(rngVol.value) / 100));
      if (masterGain && audioCtx) {
        try { masterGain.gain.setTargetAtTime(v, audioCtx.currentTime, 0.03); } catch (_) { masterGain.gain.value = v; }
      }
    });
    if (btnDaily) btnDaily.addEventListener('click', loadDailyMode);
    if (btnPractice) btnPractice.addEventListener('click', startPracticeRound);
    if (btnNextPractice) btnNextPractice.addEventListener('click', function () { startPracticeRound(); playSecret(); });
    if (btnHint) btnHint.addEventListener('click', function () {
      if (state.done || state.clue >= 4) return;
      state.clue++;
      persistDaily();
      renderStage(); renderClues(); renderHeaderAndResult();
    });
    if (btnGiveUp) btnGiveUp.addEventListener('click', function () {
      if (state.done) return;
      state.done = true; state.won = false; state.clue = 4;
      if (state.isDaily) { store.played++; store.streak = 0; }
      persistDaily();
      renderAll();
    });
    if (btnGuess) btnGuess.addEventListener('click', function () { submitGuess(elSel ? elSel.value : ''); });
    if (elQuickRail) elQuickRail.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-bid]');
      if (!b || b.disabled) return;
      var id = b.getAttribute('data-bid');
      if (elSel) elSel.value = id;
      submitGuess(id);
    });
    if (btnCopy) btnCopy.addEventListener('click', function () {
      var txt = buildShareText();
      var orig = btnCopy.getAttribute('data-orig') || btnCopy.textContent;
      btnCopy.setAttribute('data-orig', orig);
      var done = function () { btnCopy.textContent = L.copied; setTimeout(function () { btnCopy.textContent = orig; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(done);
      else done();
    });

    function tickCountdown() {
      if (elTimer) elTimer.textContent = '⏳ ' + L.nextIn.replace('{t}', getUtcCountdownStr());
    }

    // Boot
    if (elStatus) elStatus.textContent = L.statusReady;
    loadDailyMode();
    tickCountdown();
    setInterval(tickCountdown, 1000);
    drawEq();

    window.REMO_BIRDLE = {
      getDailyPuzzle: getDailyPuzzle,
      submitGuess: submitGuess,
      startPractice: startPracticeRound,
      loadDaily: loadDailyMode,
      buildShareText: buildShareText,
      getState: function () { return state; }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initBirdleApp);
  else initBirdleApp();
})();
