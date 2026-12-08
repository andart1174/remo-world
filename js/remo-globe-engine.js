/* ════════════════════════════════════════════════════════════════════════════
   🌍 REMO World — Interactive 4D Wildlife Sound Globe Engine (v1)
   - Spin a live 3D Earth with REAL-TIME solar Day / Night terminator
   - Click/tap any of 24 glowing world cities to instantly stream its real
     local birdsong & acoustic wildlife anthem (100% Stream-Only in RAM!)
   - Smooth audio crossfade between cities + optional 4D soft rain layer
   - Auto-Tour World Hop, Random City spin, Live Open-Meteo weather & clocks
   - Direct links to Wildlife Flight (flight.html), 4D Focus TV & 1910 vs 2026
   - Zero heavy 3D libraries · Zero <audio> tags · Zero audio downloads
   - Strict Bilingual EN / FR · © 2026 REMO World (remoworld.com)
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var CITIES = [
    { id: 'montreal',   iata: 'YUL', flag: '🇨🇦', reg: 'americas', en: 'Montréal',       fr: 'Montréal',       c_en: 'Canada',         c_fr: 'Canada',         lat: 45.5017, lng: -73.5673, tz: 'America/Toronto',     col: '#a78bfa', wl_en: 'Black-capped Chickadee, Québec Common Loon & Rhodes',     wl_fr: 'Mésange à Tête Noire, Huard du Québec & Rhodes' },
    { id: 'chisinau',   iata: 'RMO', flag: '🇲🇩', reg: 'europe',   en: 'Chișinău',       fr: 'Chișinău',       c_en: 'Moldova',        c_fr: 'Moldavie',       lat: 47.0105, lng: 28.8638,  tz: 'Europe/Chisinau',     col: '#fbbf24', wl_en: 'European Nightingale, Skylark & Moldovan Doina Strings',  wl_fr: 'Rossignol d’Europe, Alouette & Cordes Doina' },
    { id: 'paris',      iata: 'CDG', flag: '🇫🇷', reg: 'europe',   en: 'Paris',          fr: 'Paris',          c_en: 'France',         c_fr: 'France',         lat: 48.8566, lng: 2.3522,   tz: 'Europe/Paris',        col: '#f59e0b', wl_en: 'Luxembourg Garden Blackbird, Robin & Parisian Rhodes',    wl_fr: 'Merle du Luxembourg, Rouge-Gorge & Rhodes Parisien' },
    { id: 'tokyo',      iata: 'HND', flag: '🇯🇵', reg: 'asia',     en: 'Tokyo',          fr: 'Tokyo',          c_en: 'Japan',          c_fr: 'Japon',          lat: 35.6762, lng: 139.6503, tz: 'Asia/Tokyo',          col: '#ec4899', wl_en: 'Japanese Bush Warbler (Uguisu), Cicadas & Plucked Koto',  wl_fr: 'Bouscarle Uguisu, Cigales & Koto Japonais' },
    { id: 'bucharest',  iata: 'OTP', flag: '🇷🇴', reg: 'europe',   en: 'Bucharest',      fr: 'Bucarest',       c_en: 'Romania',        c_fr: 'Roumanie',       lat: 44.4268, lng: 26.1025,  tz: 'Europe/Bucharest',    col: '#38bdf8', wl_en: 'Carpathian Skylark, Nightingale, Bowed Strings & Harp',   wl_fr: 'Alouette des Carpates, Rossignol, Cordes & Harpe' },
    { id: 'newyork',    iata: 'JFK', flag: '🇺🇸', reg: 'americas', en: 'New York',       fr: 'New York',       c_en: 'United States',  c_fr: 'États-Unis',     lat: 40.7128, lng: -74.0060, tz: 'America/New_York',    col: '#06b6d4', wl_en: 'Central Park Wood Thrush, Red-tailed Hawk & Jazz Rhodes', wl_fr: 'Grive de Central Park, Buse & Rhodes Jazz' },
    { id: 'london',     iata: 'LHR', flag: '🇬🇧', reg: 'europe',   en: 'London',         fr: 'Londres',        c_en: 'United Kingdom', c_fr: 'Royaume-Uni',    lat: 51.5072, lng: -0.1276,  tz: 'Europe/London',       col: '#818cf8', wl_en: 'Hyde Park European Robin, Soft Drizzle & Felt Piano',     wl_fr: 'Rouge-Gorge de Hyde Park, Bruine & Piano Feutré' },
    { id: 'rome',       iata: 'FCO', flag: '🇮🇹', reg: 'europe',   en: 'Rome',           fr: 'Rome',           c_en: 'Italy',          c_fr: 'Italie',         lat: 41.9028, lng: 12.4964,  tz: 'Europe/Rome',         col: '#fb923c', wl_en: 'Roman Nightingale, Cicadas & Mediterranean Harp',         wl_fr: 'Rossignol Romain, Cigales & Harpe Méditerranéenne' },
    { id: 'dubai',      iata: 'DXB', flag: '🇦🇪', reg: 'asia',     en: 'Dubai',          fr: 'Dubaï',          c_en: 'UAE',            c_fr: 'Émirats Arabes', lat: 25.2048, lng: 55.2708,  tz: 'Asia/Dubai',          col: '#eab308', wl_en: 'Soaring Desert Hawk, Oasis Songbirds & Arabian Oud',      wl_fr: 'Faucon du Désert, Oiseaux d’Oasis & Oud Arabe' },
    { id: 'miami',      iata: 'MIA', flag: '🇺🇸', reg: 'americas', en: 'Miami',          fr: 'Miami',          c_en: 'United States',  c_fr: 'États-Unis',     lat: 25.7617, lng: -80.1918, tz: 'America/New_York',    col: '#f43f5e', wl_en: 'Atlantic Humpback Whales, Sea Gulls & Sunset Synthwave',  wl_fr: 'Baleines Atlantiques, Goélands & Synthé Couchant' },
    { id: 'barcelona',  iata: 'BCN', flag: '🇪🇸', reg: 'europe',   en: 'Barcelona',      fr: 'Barcelone',      c_en: 'Spain',          c_fr: 'Espagne',        lat: 41.3874, lng: 2.1686,   tz: 'Europe/Madrid',       col: '#f97316', wl_en: 'Mediterranean Sea Gulls, Cicadas & Spanish Nylon Guitar', wl_fr: 'Goélands, Cigales d’Été & Guitare Espagnole' },
    { id: 'toronto',    iata: 'YYZ', flag: '🇨🇦', reg: 'americas', en: 'Toronto',        fr: 'Toronto',        c_en: 'Canada',         c_fr: 'Canada',         lat: 43.6532, lng: -79.3832, tz: 'America/Toronto',     col: '#60a5fa', wl_en: 'Northern Cardinal, Lake Ontario Loon & Dawn Piano',       wl_fr: 'Cardinal Rouge, Huard du Lac Ontario & Piano Aube' },
    { id: 'monaco',     iata: 'MCM', flag: '🇲🇨', reg: 'europe',   en: 'Monaco',         fr: 'Monaco',         c_en: 'Monaco',         c_fr: 'Monaco',         lat: 43.7384, lng: 7.4246,   tz: 'Europe/Monaco',       col: '#fde047', wl_en: 'Riviera Sea Gulls, Coastal Waves & Concert Harp',         wl_fr: 'Goélands de la Riviera, Vagues & Harpe' },
    { id: 'losangeles', iata: 'LAX', flag: '🇺🇸', reg: 'americas', en: 'Los Angeles',    fr: 'Los Angeles',    c_en: 'United States',  c_fr: 'États-Unis',     lat: 34.0522, lng: -118.2437,tz: 'America/Los_Angeles', col: '#c084fc', wl_en: 'Red-tailed Hawk, Pacific Orca & Humpback Whales',         wl_fr: 'Buse Californienne & Baleines du Pacifique' },
    { id: 'seoul',      iata: 'ICN', flag: '🇰🇷', reg: 'asia',     en: 'Seoul',          fr: 'Séoul',          c_en: 'South Korea',    c_fr: 'Corée du Sud',   lat: 37.5665, lng: 126.9780, tz: 'Asia/Seoul',          col: '#2dd4bf', wl_en: 'Korean Magpie, Han River Night Rain & Plucked Koto',      wl_fr: 'Pie Coréenne, Pluie Nocturne & Koto Lo-Fi' },
    { id: 'geneva',     iata: 'GVA', flag: '🇨🇭', reg: 'europe',   en: 'Geneva',         fr: 'Genève',         c_en: 'Switzerland',    c_fr: 'Suisse',         lat: 46.2044, lng: 6.1432,   tz: 'Europe/Zurich',       col: '#22d3ee', wl_en: 'Alpine Skylark, Mountain Breeze & Lake Léman Harp',       wl_fr: 'Alouette Alpine, Brise & Harpe du Lac Léman' },
    { id: 'singapore',  iata: 'SIN', flag: '🇸🇬', reg: 'asia',     en: 'Singapore',      fr: 'Singapour',      c_en: 'Singapore',      c_fr: 'Singapour',      lat: 1.3521,  lng: 103.8198, tz: 'Asia/Singapore',      col: '#34d399', wl_en: 'Equatorial Songbirds, Tropical Cicadas & Garden Harp',    wl_fr: 'Oiseaux Tropicaux, Cigales & Harpe des Jardins' },
    { id: 'sydney',     iata: 'SYD', flag: '🇦🇺', reg: 'asia',     en: 'Sydney',         fr: 'Sydney',         c_en: 'Australia',      c_fr: 'Australie',      lat: -33.8688,lng: 151.2093, tz: 'Australia/Sydney',    col: '#0ea5e9', wl_en: 'Laughing Kookaburra, Harbour Whales & Oceanic Harp',      wl_fr: 'Kookaburra Rieur, Baleines & Harpe Océanique' },
    { id: 'rio',        iata: 'GIG', flag: '🇧🇷', reg: 'americas', en: 'Rio de Janeiro', fr: 'Rio de Janeiro', c_en: 'Brazil',         c_fr: 'Brésil',         lat: -22.9068,lng: -43.1729, tz: 'America/Sao_Paulo',   col: '#facc15', wl_en: 'Brazilian Sabiá-laranjeira & Bossa Nova Nylon Guitar',    wl_fr: 'Sabiá Brésilien & Guitare Bossa Nova' },
    { id: 'istanbul',   iata: 'IST', flag: '🇹🇷', reg: 'europe',   en: 'Istanbul',       fr: 'Istanbul',       c_en: 'Türkiye',        c_fr: 'Turquie',        lat: 41.0082, lng: 28.9784,  tz: 'Europe/Istanbul',     col: '#f59e0b', wl_en: 'Healing Istanbul Cat Purr, Bosphorus Gulls & Oud',        wl_fr: 'Ronron d’Istanbul, Goélands & Oud du Bosphore' },
    { id: 'berlin',     iata: 'BER', flag: '🇩🇪', reg: 'europe',   en: 'Berlin',         fr: 'Berlin',         c_en: 'Germany',        c_fr: 'Allemagne',      lat: 52.5200, lng: 13.4050,  tz: 'Europe/Berlin',       col: '#a3e635', wl_en: 'Tiergarten Nightingale, Night Rain & Analog Synthwave',   wl_fr: 'Rossignol du Tiergarten, Pluie & Synthwave' },
    { id: 'amsterdam',  iata: 'AMS', flag: '🇳🇱', reg: 'europe',   en: 'Amsterdam',      fr: 'Amsterdam',      c_en: 'Netherlands',    c_fr: 'Pays-Bas',       lat: 52.3676, lng: 4.9041,   tz: 'Europe/Amsterdam',    col: '#fb923c', wl_en: 'Canal Robin, Sea Gulls, Morning Rhodes & Guitar',         wl_fr: 'Rouge-Gorge des Canaux, Goélands & Rhodes' },
    { id: 'lisbon',     iata: 'LIS', flag: '🇵🇹', reg: 'europe',   en: 'Lisbon',         fr: 'Lisbonne',       c_en: 'Portugal',       c_fr: 'Portugal',       lat: 38.7223, lng: -9.1393,  tz: 'Europe/Lisbon',       col: '#fbbf24', wl_en: 'Alfama Nightingale, Atlantic Gulls & Fado Cello Guitar',  wl_fr: 'Rossignol d’Alfama, Goélands & Guitare Fado' },
    { id: 'cairo',      iata: 'CAI', flag: '🇪🇬', reg: 'africa',   en: 'Cairo',          fr: 'Le Caire',       c_en: 'Egypt',          c_fr: 'Égypte',         lat: 30.0444, lng: 31.2357,  tz: 'Africa/Cairo',        col: '#f59e0b', wl_en: 'Nile Songbirds, Desert Hawk & Egyptian Plucked Oud',      wl_fr: 'Oiseaux du Nil, Faucon & Oud Égyptien' }
  ];

  var CITY_MAP = {};
  CITIES.forEach(function (c) { CITY_MAP[c.id] = c; });

  // Clean, lightweight world continent polygons [lat, lng] (zero external GeoJSON/CDN!)
  var LAND_POLYGONS = [
    // North America
    [[70,-162],[70,-135],[68,-115],[63,-95],[58,-78],[52,-56],[45,-62],[41,-70],[35,-76],[25,-80],[29,-84],[29,-95],[21,-97],[16,-88],[10,-84],[8,-78],[14,-91],[20,-105],[28,-111],[32,-117],[40,-124],[49,-125],[58,-136],[60,-148],[56,-160],[63,-165]],
    // Greenland
    [[82,-30],[76,-18],[66,-36],[60,-44],[68,-54],[77,-68],[82,-52]],
    // South America
    [[11,-74],[10,-62],[5,-52],[0,-49],[-6,-35],[-14,-39],[-23,-43],[-34,-53],[-42,-64],[-54,-68],[-55,-73],[-44,-74],[-32,-72],[-18,-71],[-5,-81],[4,-77]],
    // Europe (Mainland)
    [[36,-9],[43,-9],[44,-2],[48,-5],[51,2],[54,8],[57,10],[59,6],[64,10],[70,22],[69,32],[61,30],[55,21],[54,14],[46,14],[41,17],[38,16],[44,9],[43,3],[37,-2]],
    // UK & Ireland
    [[58,-5],[57,-2],[51,1],[50,-5],[54,-5]],
    // Africa
    [[36,-6],[37,10],[32,15],[31,32],[22,37],[12,44],[11,51],[2,45],[-10,40],[-26,33],[-34,25],[-34,18],[-22,14],[-6,12],[4,9],[5,-4],[14,-17],[26,-14]],
    // Madagascar
    [[-13,49],[-18,50],[-25,47],[-24,44],[-16,45]],
    // Asia
    [[69,34],[71,65],[73,100],[70,135],[66,170],[59,162],[52,141],[43,134],[39,128],[35,129],[31,122],[22,114],[18,108],[10,106],[2,103],[8,98],[16,96],[22,90],[15,80],[8,77],[22,69],[25,62],[26,56],[22,59],[13,45],[28,35],[36,36],[41,28],[46,32],[47,39],[55,40]],
    // Japan
    [[44,145],[41,141],[36,140],[33,131],[35,135],[40,140]],
    // Indonesia / Borneo / Sumatra
    [[5,96],[-5,105],[-8,115],[-6,108],[1,102]],
    [[6,117],[1,118],[-3,115],[-2,110],[3,111]],
    // Australia
    [[-12,131],[-12,136],[-16,145],[-26,153],[-35,151],[-38,145],[-35,137],[-32,126],[-34,115],[-22,114],[-16,123]],
    // New Zealand
    [[-35,173],[-41,175],[-46,168],[-42,171]]
  ];

  var DEG = Math.PI / 180;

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

  // ── REAL-TIME SOLAR POSITION (SUBSOLAR LAT / LNG FROM CURRENT UTC) ───────
  function getSubsolarPoint() {
    var now = new Date();
    var start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
    var dayOfYear = Math.floor((now - start) / 86400000);
    // Approximate solar declination in degrees (-23.44 to +23.44)
    var decl = -23.44 * Math.cos(((360 / 365) * (dayOfYear + 10)) * DEG);
    var utcHours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
    // Subsolar longitude: 12:00 UTC -> 0 deg, moves -15 deg/hour
    var subLng = (12 - utcHours) * 15;
    while (subLng > 180) subLng -= 360;
    while (subLng < -180) subLng += 360;
    return { lat: decl, lng: subLng };
  }

  function latLngToVec3(latDeg, lngDeg) {
    var la = latDeg * DEG;
    var lo = lngDeg * DEG;
    var cl = Math.cos(la);
    return {
      x: cl * Math.sin(lo),
      y: Math.sin(la),
      z: cl * Math.cos(lo)
    };
  }

  function getSunDot(latDeg, lngDeg, sunVec) {
    var v = latLngToVec3(latDeg, lngDeg);
    return v.x * sunVec.x + v.y * sunVec.y + v.z * sunVec.z;
  }

  function getLocalTimeStr(tz) {
    try {
      return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    } catch (_) {
      return '--:--';
    }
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

  // ── MAIN 3D GLOBE & AUDIO CONTROLLER ─────────────────────────────────────
  function initGlobeApp() {
    var root = document.getElementById('remoGlobeApp');
    if (!root || root.dataset.bound === '1') return;
    root.dataset.bound = '1';

    var isFr = (root.getAttribute('data-lang') || document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
    var assetPrefix = root.getAttribute('data-asset-prefix') || '';
    var streamBase = assetPrefix + 'audio/anthems/';
    var cityImgBase = assetPrefix + 'img/cities/';

    var $ = function (id) { return document.getElementById(id); };
    var canvas = $('globeStageCanvas');
    var ctx = canvas ? canvas.getContext('2d') : null;
    if (!canvas || !ctx) return;

    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    canvas.addEventListener('dragstart', function (e) { e.preventDefault(); });

    var eqCanvas = $('globeEqCanvas');
    var eqCtx = eqCanvas ? eqCanvas.getContext('2d') : null;

    var btnPlay = $('btnGlobePlay');
    var btnRandom = $('btnGlobeRandom');
    var btnTour = $('btnGlobeTour');
    var btnRain = $('btnGlobeRain');
    var btnDayNight = $('btnGlobeDayNight');
    var volRange = $('rngGlobeVol');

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
      playing: '🔊 En lecture — Faune réelle & instruments acoustiques (Streaming protégé)',
      paused: '⏸️ En pause — cliquez sur une ville sur le globe pour l’écouter',
      tourOn: '⏹️ Stop Auto-Tour',
      tourOff: '✨ Auto-Tour Mondial',
      rainOn: '🌧️ Pluie 4D : ON',
      rainOff: '🌧️ Ajouter Pluie 4D',
      day: '☀️ Jour',
      night: '🌙 Nuit',
      copied: '✓ Lien copié !',
      dragHint: '👆 Glissez le globe pour le faire tourner • Touchez un point lumineux pour écouter la ville !'
    } : {
      play: '▶️ Listen to City',
      pause: '⏸️ Pause',
      loading: '⏳ Loading protected stream...',
      playing: '🔊 Streaming Live — Real Local Wildlife & Acoustic Instruments (Stream-Only)',
      paused: '⏸️ Paused — click any glowing city on Earth to tune in',
      tourOn: '⏹️ Stop World Tour',
      tourOff: '✨ Auto-Tour Earth',
      rainOn: '🌧️ 4D Rain: ON',
      rainOff: '🌧️ Layer 4D Rain',
      day: '☀️ Daytime',
      night: '🌙 Nighttime',
      copied: '✓ Link Copied!',
      dragHint: '👆 Drag to spin Earth • Click any glowing city to hear its real local birdsong!'
    };

    // State
    var sp = new URLSearchParams(window.location.search || '');
    var initCityId = (sp.get('city') || 'montreal').toLowerCase();
    if (!CITY_MAP[initCityId]) initCityId = 'montreal';

    var state = {
      activeId: initCityId,
      prevId: null,
      arcAnim: 0,
      rotLng: -CITY_MAP[initCityId].lng,
      rotLat: CITY_MAP[initCityId].lat * 0.65,
      targetLng: -CITY_MAP[initCityId].lng,
      targetLat: CITY_MAP[initCityId].lat * 0.65,
      velLng: 0,
      velLat: 0,
      dragging: false,
      dragMoved: false,
      lastX: 0,
      lastY: 0,
      zoom: 1.0,
      showDayNight: true,
      autoTour: false,
      tourTimer: 0,
      playing: false,
      rainOn: false,
      hoveredId: null,
      filter: 'all',
      weather: {},
      projected: [], // screen-space city positions for click hit-testing
      frameTime: 0
    };

    // Audio RAM engine (zero download, zero <audio>, zero Blob)
    var audioCtx = null;
    var masterGain = null;
    var analyser = null;
    var freqData = null;
    var bufCache = new Map();
    var currentSrc = null;
    var currentGain = null;
    var rainNodes = [];
    var playToken = 0;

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
          if (bufCache.size >= 4) {
            var oldest = bufCache.keys().next().value;
            if (oldest) bufCache.delete(oldest);
          }
          bufCache.set(cityId, buf);
          return buf;
        });
    }

    function fadeOutCurrentTrack(fadeSec) {
      if (!currentSrc || !currentGain || !audioCtx) return;
      var oldSrc = currentSrc;
      var oldGain = currentGain;
      currentSrc = null;
      currentGain = null;
      try {
        var now = audioCtx.currentTime;
        oldGain.gain.cancelScheduledValues(now);
        oldGain.gain.setValueAtTime(Math.max(0.001, oldGain.gain.value), now);
        oldGain.gain.linearRampToValueAtTime(0.0001, now + (fadeSec || 0.7));
        setTimeout(function () {
          try { oldSrc.stop(); } catch (_) {}
          try { oldSrc.disconnect(); oldGain.disconnect(); } catch (_) {}
        }, Math.round(((fadeSec || 0.7) + 0.1) * 1000));
      } catch (_) {}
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
        var src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        var bp = audioCtx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1450;
        bp.Q.value = 0.6;
        var g = audioCtx.createGain();
        g.gain.setValueAtTime(0.001, audioCtx.currentTime);
        g.gain.linearRampToValueAtTime(0.24, audioCtx.currentTime + 0.8);
        src.connect(bp);
        bp.connect(g);
        g.connect(masterGain);
        src.start();
        rainNodes.push(src, bp, g);
      }).catch(function () {});
    }

    function playCityStream(cityId) {
      var myTok = ++playToken;
      if (btnPlay) { btnPlay.disabled = true; btnPlay.textContent = L.loading; }
      ensureAudioCtx()
        .then(function () { return fetchDecodedAnthem(cityId); })
        .then(function (buf) {
          if (myTok !== playToken) return;
          fadeOutCurrentTrack(0.75);
          var src = audioCtx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          var g = audioCtx.createGain();
          var now = audioCtx.currentTime;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.95, now + 0.9);
          src.connect(g);
          g.connect(masterGain);
          src.start(now, 0);
          currentSrc = src;
          currentGain = g;
          state.playing = true;
          if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.pause; btnPlay.classList.add('playing'); }
          if (statusTxt) statusTxt.textContent = L.playing;
          if (typeof window.remoTrack === 'function') {
            try { window.remoTrack('sound_globe_city_play', { city_id: cityId }); } catch (_) {}
          }
        })
        .catch(function () {
          if (myTok !== playToken) return;
          if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.play; btnPlay.classList.remove('playing'); }
        });
    }

    function pauseStream() {
      playToken++;
      fadeOutCurrentTrack(0.45);
      state.playing = false;
      if (btnPlay) { btnPlay.disabled = false; btnPlay.textContent = L.play; btnPlay.classList.remove('playing'); }
      if (statusTxt) statusTxt.textContent = L.paused;
    }

    // ── WEATHER + CITY INSPECTOR SYNC ────────────────────────────────────────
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

    function selectCity(cityId, autoPlay) {
      var city = CITY_MAP[cityId];
      if (!city) return;
      if (state.activeId !== cityId) {
        state.prevId = state.activeId;
        state.arcAnim = 1.0;
      }
      state.activeId = cityId;
      state.targetLng = -city.lng;
      state.targetLat = Math.max(-55, Math.min(55, city.lat * 0.72));
      state.velLng = 0;
      state.velLat = 0;
      fetchWeather(city);
      updateInspectorUI();
      syncRailActive();
      if (autoPlay) playCityStream(cityId);
    }

    function updateInspectorUI() {
      var c = CITY_MAP[state.activeId] || CITIES[0];
      var sun = getSubsolarPoint();
      var sunVec = latLngToVec3(sun.lat, sun.lng);
      var isDay = getSunDot(c.lat, c.lng, sunVec) > -0.05;
      var wx = state.weather[c.id];
      var other = c.id === 'montreal' ? 'paris' : (c.id === 'chisinau' ? 'montreal' : 'tokyo');

      if (cardPhoto) {
        cardPhoto.src = cityImgBase + c.id + '.jpg';
        cardPhoto.alt = cityName(c) + ' — REMO World';
      }
      if (cardDayBadge) {
        cardDayBadge.textContent = (isDay ? L.day : L.night) + ' · ' + getLocalTimeStr(c.tz);
        cardDayBadge.style.borderColor = isDay ? 'rgba(251,191,36,0.65)' : 'rgba(56,189,248,0.65)';
        cardDayBadge.style.color = isDay ? '#fde047' : '#7dd3fc';
      }
      if (cardTitle) cardTitle.textContent = c.flag + ' ' + cityName(c) + ' (' + c.iata + ')';
      if (cardMeta) {
        cardMeta.textContent = cityCountry(c) + ' • ' + getLocalTimeStr(c.tz) + (wx ? (' • ' + wx.icon + ' ' + wx.temp) : '');
      }
      if (cardWildlife) cardWildlife.textContent = '🐦 ' + cityWildlife(c);

      var homeBase = isFr ? '../' : './';
      var langParam = isFr ? 'fr' : 'en';
      if (linkFlight) linkFlight.href = 'flight.html?from=' + c.id + '&to=' + other;
      if (linkFocus) linkFocus.href = homeBase + '?tv=' + c.id + '&lang=' + langParam + '&from=globe';
      if (linkHistory) linkHistory.href = 'cities/' + c.id + '.html';
    }

    function renderCityRail() {
      if (!cityRail) return;
      var sun = getSubsolarPoint();
      var sunVec = latLngToVec3(sun.lat, sun.lng);
      var filtered = CITIES.filter(function (c) {
        if (state.filter === 'all') return true;
        if (state.filter === 'day') return getSunDot(c.lat, c.lng, sunVec) > -0.05;
        if (state.filter === 'night') return getSunDot(c.lat, c.lng, sunVec) <= -0.05;
        return c.reg === state.filter;
      });
      cityRail.innerHTML = filtered.map(function (c) {
        var isDay = getSunDot(c.lat, c.lng, sunVec) > -0.05;
        var active = c.id === state.activeId ? ' active' : '';
        return '<button type="button" class="city-chip' + active + '" data-globe-city="' + c.id + '">' +
          c.flag + ' ' + cityName(c) + ' <span style="opacity:0.75;font-size:0.72rem;">' + (isDay ? '☀️' : '🌙') + '</span></button>';
      }).join('');
    }

    function syncRailActive() {
      if (!cityRail) return;
      cityRail.querySelectorAll('.city-chip').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-globe-city') === state.activeId);
      });
    }

    // ── 3D ORTHOGRAPHIC PROJECTION & 60 FPS RENDERER ─────────────────────────
    function project3D(latDeg, lngDeg, cx, cy, R) {
      var la = latDeg * DEG;
      var dLng = (lngDeg + state.rotLng) * DEG;
      var x0 = Math.cos(la) * Math.sin(dLng);
      var y0 = Math.sin(la);
      var z0 = Math.cos(la) * Math.cos(dLng);

      var tilt = state.rotLat * DEG;
      var cosT = Math.cos(tilt);
      var sinT = Math.sin(tilt);
      var y1 = y0 * cosT - z0 * sinT;
      var z1 = y0 * sinT + z0 * cosT;

      return {
        x: cx + x0 * R,
        y: cy - y1 * R,
        z: z1,
        visible: z1 > 0
      };
    }

    function renderEqBar() {
      if (!eqCtx || !eqCanvas) return;
      var w = eqCanvas.width, h = eqCanvas.height;
      eqCtx.clearRect(0, 0, w, h);
      var bars = 32;
      var gap = 3;
      var bw = Math.max(2, (w - gap * (bars - 1)) / bars);
      if (state.playing && analyser && freqData) analyser.getByteFrequencyData(freqData);
      for (var i = 0; i < bars; i++) {
        var norm = (state.playing && freqData)
          ? Math.max(0.08, freqData[Math.min(freqData.length - 1, Math.floor((i / bars) * 44))] / 255)
          : (0.12 + 0.08 * Math.abs(Math.sin(state.frameTime * 2 + i * 0.4)));
        var bh = Math.max(3, norm * (h - 4));
        var x = i * (bw + gap);
        var y = (h - bh) * 0.5;
        var g = eqCtx.createLinearGradient(0, y, 0, y + bh);
        g.addColorStop(0, '#fbbf24');
        g.addColorStop(0.55, '#38bdf8');
        g.addColorStop(1, '#34d399');
        eqCtx.fillStyle = g;
        eqCtx.fillRect(x, y, bw, bh);
      }
    }

    function drawGlobe() {
      state.frameTime += 0.016;
      var W = canvas.width;
      var H = canvas.height;
      var cx = W * 0.5;
      var cy = H * 0.5;
      var R = Math.min(W, H) * 0.415 * state.zoom;

      // Smooth rotation easing toward target or gentle ambient spin
      if (!state.dragging) {
        if (Math.abs(state.velLng) > 0.02 || Math.abs(state.velLat) > 0.02) {
          state.rotLng += state.velLng;
          state.rotLat = Math.max(-68, Math.min(68, state.rotLat + state.velLat));
          state.velLng *= 0.93;
          state.velLat *= 0.93;
          state.targetLng = state.rotLng;
          state.targetLat = state.rotLat;
        } else {
          // Shortest angular delta to target
          var dL = ((state.targetLng - state.rotLng + 540) % 360) - 180;
          state.rotLng += dL * 0.08;
          state.rotLat += (state.targetLat - state.rotLat) * 0.08;
        }
      }

      if (state.arcAnim > 0) state.arcAnim = Math.max(0, state.arcAnim - 0.012);

      // Compute audio energy (0..1) for subtle halo/beacon pulse
      var audioEnergy = 0;
      if (state.playing && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        var sum = 0;
        for (var fi = 0; fi < 20; fi++) sum += freqData[fi];
        audioEnergy = sum / (20 * 255);
      }

      // 1. Deep space starfield backdrop
      var spaceBg = ctx.createRadialGradient(cx, cy, R * 0.5, cx, cy, Math.max(W, H) * 0.78);
      spaceBg.addColorStop(0, '#0c1c3e');
      spaceBg.addColorStop(0.55, '#050a1b');
      spaceBg.addColorStop(1, '#02040d');
      ctx.fillStyle = spaceBg;
      ctx.fillRect(0, 0, W, H);

      for (var s = 0; s < 75; s++) {
        var sx = ((s * 197 + 31) % 997) / 997 * W;
        var sy = ((s * 353 + 67) % 991) / 991 * H;
        var tw = 0.16 + 0.30 * Math.abs(Math.sin(state.frameTime * 1.4 + s));
        ctx.fillStyle = 'rgba(226,232,240,' + tw.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(sx, sy, 0.7 + (s % 3) * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Outer atmospheric halo (reacts gently to live birdsong!)
      var haloR = R * (1.13 + audioEnergy * 0.05);
      var halo = ctx.createRadialGradient(cx, cy, R * 0.88, cx, cy, haloR);
      halo.addColorStop(0, 'rgba(56,189,248,0.42)');
      halo.addColorStop(0.55, 'rgba(56,189,248,0.14)');
      halo.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.fill();

      // 3. Earth Ocean Sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      var ocean = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.1, cx, cy, R * 1.05);
      ocean.addColorStop(0, '#133a75');
      ocean.addColorStop(0.58, '#091f47');
      ocean.addColorStop(1, '#040c21');
      ctx.fillStyle = ocean;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Subtle latitude / longitude graticule lines
      ctx.strokeStyle = 'rgba(125,211,252,0.11)';
      ctx.lineWidth = 1;
      for (var lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        var started = false;
        for (var lng = -180; lng <= 180; lng += 6) {
          var gp = project3D(lat, lng, cx, cy, R);
          if (gp.z > 0) {
            if (!started) { ctx.moveTo(gp.x, gp.y); started = true; }
            else ctx.lineTo(gp.x, gp.y);
          } else { started = false; }
        }
        ctx.stroke();
      }
      for (var ml = -150; ml <= 180; ml += 30) {
        ctx.beginPath();
        var mStarted = false;
        for (var mLat = -84; mLat <= 84; mLat += 6) {
          var mp = project3D(mLat, ml, cx, cy, R);
          if (mp.z > 0) {
            if (!mStarted) { ctx.moveTo(mp.x, mp.y); mStarted = true; }
            else ctx.lineTo(mp.x, mp.y);
          } else { mStarted = false; }
        }
        ctx.stroke();
      }

      // 4. Simplified 3D Continents (lit differently by real-time Sun!)
      var sun = getSubsolarPoint();
      var sunVec = latLngToVec3(sun.lat, sun.lng);

      LAND_POLYGONS.forEach(function (poly) {
        var pts = [];
        var visCount = 0;
        var sumDot = 0;
        for (var i = 0; i < poly.length; i++) {
          var pt = project3D(poly[i][0], poly[i][1], cx, cy, R);
          if (pt.z > -0.08) visCount++;
          sumDot += getSunDot(poly[i][0], poly[i][1], sunVec);
          // Clamp slightly back-facing vertices to horizon limb so polygons don't invert wildly
          if (pt.z < 0) {
            var dx = pt.x - cx, dy = pt.y - cy;
            var d = Math.hypot(dx, dy) || 1;
            pts.push({ x: cx + (dx / d) * R, y: cy + (dy / d) * R });
          } else {
            pts.push({ x: pt.x, y: pt.y });
          }
        }
        if (visCount < 3) return;
        var avgSun = sumDot / poly.length;
        var sunlit = state.showDayNight ? Math.max(0, Math.min(1, (avgSun + 0.25) / 0.85)) : 0.6;
        var rCol = Math.round(16 + sunlit * 32);
        var gCol = Math.round(48 + sunlit * 86);
        var bCol = Math.round(78 + sunlit * 48);
        ctx.fillStyle = 'rgba(' + rCol + ',' + gCol + ',' + bCol + ',0.78)';
        ctx.strokeStyle = 'rgba(125,211,252,' + (0.28 + sunlit * 0.24).toFixed(2) + ')';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        pts.forEach(function (p, idx) {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // 5. Real-Time Solar Day / Night Terminator Shading Overlay!
      if (state.showDayNight) {
        var sunScreen = project3D(sun.lat, sun.lng, cx, cy, R);
        // Subtle warm golden sunlight glow on the day hemisphere
        if (sunScreen.z > -0.35) {
          var dayG = ctx.createRadialGradient(sunScreen.x, sunScreen.y, R * 0.05, sunScreen.x, sunScreen.y, R * 1.45);
          dayG.addColorStop(0, 'rgba(253,224,71,0.16)');
          dayG.addColorStop(0.55, 'rgba(56,189,248,0.06)');
          dayG.addColorStop(1, 'rgba(2,6,23,0.42)');
          ctx.fillStyle = dayG;
          ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
        } else {
          // Viewing mostly night side -> deep velvety midnight overlay
          ctx.fillStyle = 'rgba(2,6,23,0.34)';
          ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
        }
      }

      // 6. Shooting-star Golden Arc from previous city to newly selected city
      if (state.prevId && state.arcAnim > 0 && CITY_MAP[state.prevId] && CITY_MAP[state.activeId]) {
        var ca = CITY_MAP[state.prevId], cb = CITY_MAP[state.activeId];
        ctx.save();
        ctx.strokeStyle = 'rgba(251,191,36,' + (state.arcAnim * 0.85).toFixed(2) + ')';
        ctx.lineWidth = 2.6;
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        var arcStarted = false;
        for (var ai = 0; ai <= 28; ai++) {
          var t = ai / 28;
          var iLat = ca.lat + (cb.lat - ca.lat) * t;
          var dLon = ((cb.lng - ca.lng + 540) % 360) - 180;
          var iLng = ca.lng + dLon * t;
          var lift = 1 + Math.sin(t * Math.PI) * 0.14;
          var ap = project3D(iLat, iLng, cx, cy, R * lift);
          if (ap.z > 0) {
            if (!arcStarted) { ctx.moveTo(ap.x, ap.y); arcStarted = true; }
            else ctx.lineTo(ap.x, ap.y);
          } else { arcStarted = false; }
        }
        ctx.stroke();
        ctx.restore();
      }

      // Inner atmospheric rim vignette
      var rim = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R);
      rim.addColorStop(0, 'rgba(56,189,248,0)');
      rim.addColorStop(0.85, 'rgba(56,189,248,0.16)');
      rim.addColorStop(1, 'rgba(125,211,252,0.52)');
      ctx.fillStyle = rim;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.restore(); // end Earth clip

      // Crisp sphere outline
      ctx.strokeStyle = 'rgba(125,211,252,0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 7. Draw All 24 Interactive City Beacons (back-to-front sorted by z!)
      state.projected = [];
      var visibleCities = [];
      CITIES.forEach(function (c) {
        var pr = project3D(c.lat, c.lng, cx, cy, R);
        if (pr.z > 0.04) {
          var isDay = getSunDot(c.lat, c.lng, sunVec) > -0.05;
          var entry = { city: c, x: pr.x, y: pr.y, z: pr.z, isDay: isDay };
          state.projected.push(entry);
          visibleCities.push(entry);
        }
      });
      visibleCities.sort(function (a, b) { return a.z - b.z; });

      visibleCities.forEach(function (it) {
        var c = it.city;
        var isAct = c.id === state.activeId;
        var isHov = c.id === state.hoveredId;
        var baseR = isAct ? 7.5 : (isHov ? 6.5 : 4.6);

        ctx.save();
        // Expanding radar pulse for active playing city!
        if (isAct) {
          var pulse = (state.frameTime * (state.playing ? 1.5 : 0.8)) % 1;
          ctx.strokeStyle = 'rgba(251,191,36,' + (0.9 - pulse * 0.85).toFixed(2) + ')';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(it.x, it.y, 10 + pulse * (24 + audioEnergy * 16), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Glow beacon dot (gold at night, bright cyan/amber by day)
        var dotCol = isAct ? '#fde047' : (it.isDay ? '#38bdf8' : '#fbbf24');
        ctx.fillStyle = dotCol;
        ctx.shadowColor = dotCol;
        ctx.shadowBlur = isAct ? 18 : 10;
        ctx.beginPath();
        ctx.arc(it.x, it.y, baseR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = isAct ? 2.2 : 1.2;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Crisp label pill for active, hovered, or well-centered front cities
        if (isAct || isHov || it.z > 0.62) {
          var lbl = cityName(c);
          ctx.font = (isAct ? '900 13px' : '700 11px') + ' system-ui, sans-serif';
          var tw = ctx.measureText(lbl).width;
          var px = it.x + 10;
          var py = it.y - 10;
          if (px + tw + 14 > W - 12) px = it.x - tw - 20;
          ctx.fillStyle = isAct ? 'rgba(5,8,22,0.92)' : 'rgba(5,8,22,0.72)';
          ctx.strokeStyle = isAct ? '#fbbf24' : 'rgba(125,211,252,0.35)';
          ctx.lineWidth = isAct ? 1.6 : 1;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(px - 5, py - 9, tw + 12, 20, 7);
          else ctx.rect(px - 5, py - 9, tw + 12, 20);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isAct ? '#fde047' : '#f1f5f9';
          ctx.textBaseline = 'middle';
          ctx.fillText(lbl, px + 1, py + 1);
        }
        ctx.restore();
      });

      // Top-left live UTC / Solar badge directly on canvas
      ctx.save();
      ctx.fillStyle = 'rgba(5,8,22,0.75)';
      ctx.strokeStyle = 'rgba(56,189,248,0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(14, 14, 244, 30, 15); else ctx.rect(14, 14, 244, 30);
      ctx.fill();
      ctx.stroke();
      ctx.font = '800 11.5px monospace';
      ctx.fillStyle = '#7dd3fc';
      ctx.textBaseline = 'middle';
      ctx.fillText('🌍 LIVE EARTH • ' + getLocalTimeStr('UTC') + ' UTC • 24 CITIES', 26, 29);
      ctx.restore();

      renderEqBar();
      window.requestAnimationFrame(drawGlobe);
    }

    // ── POINTER / TOUCH DRAG + CLICK HIT-TEST ────────────────────────────────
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
      var best = null, bestD = 26;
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
      state.lastX = pt.x;
      state.lastY = pt.y;
      state.velLng = 0;
      state.velLat = 0;
    };

    var onMove = function (ev) {
      var pt = getCanvasPos(ev);
      if (!state.dragging) {
        var hit = hitTestCity(pt.x, pt.y);
        state.hoveredId = hit ? hit.id : null;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        return;
      }
      var dx = pt.x - state.lastX;
      var dy = pt.y - state.lastY;
      if (Math.hypot(dx, dy) > 3) state.dragMoved = true;
      state.rotLng += dx * 0.34;
      state.rotLat = Math.max(-68, Math.min(68, state.rotLat + dy * 0.28));
      state.targetLng = state.rotLng;
      state.targetLat = state.rotLat;
      state.velLng = dx * 0.24;
      state.velLat = dy * 0.18;
      state.lastX = pt.x;
      state.lastY = pt.y;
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
          selectCity(hit.id, true);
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
      state.zoom = Math.max(0.82, Math.min(1.45, state.zoom - ev.deltaY * 0.0008));
    }, { passive: false });

    // ── CONTROLS BINDING ─────────────────────────────────────────────────────
    if (btnPlay) {
      btnPlay.addEventListener('click', function () {
        if (state.playing) pauseStream();
        else playCityStream(state.activeId);
      });
    }

    if (btnRandom) {
      btnRandom.addEventListener('click', function () {
        var choices = CITIES.filter(function (c) { return c.id !== state.activeId; });
        var pick = choices[Math.floor(Math.random() * choices.length)];
        if (pick) selectCity(pick.id, true);
      });
    }

    if (btnTour) {
      btnTour.addEventListener('click', function () {
        state.autoTour = !state.autoTour;
        btnTour.textContent = state.autoTour ? L.tourOn : L.tourOff;
        btnTour.classList.toggle('active', state.autoTour);
        if (state.tourTimer) { clearInterval(state.tourTimer); state.tourTimer = 0; }
        if (state.autoTour) {
          if (!state.playing) playCityStream(state.activeId);
          state.tourTimer = setInterval(function () {
            var idx = CITIES.findIndex(function (c) { return c.id === state.activeId; });
            var next = CITIES[(idx + 1) % CITIES.length];
            selectCity(next.id, true);
          }, 22000);
        }
      });
    }

    if (btnRain) {
      btnRain.addEventListener('click', function () { toggleRainLayer(!state.rainOn); });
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

    if (btnShareCity) {
      btnShareCity.addEventListener('click', function () {
        var u = new URL(window.location.origin + window.location.pathname);
        u.searchParams.set('city', state.activeId);
        var url = u.toString();
        var orig = btnShareCity.getAttribute('data-orig') || btnShareCity.textContent;
        btnShareCity.setAttribute('data-orig', orig);
        var done = function () {
          btnShareCity.textContent = L.copied;
          setTimeout(function () { btnShareCity.textContent = orig; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(done);
        } else {
          done();
        }
      });
    }

    if (cityRail) {
      cityRail.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-globe-city]');
        if (btn) selectCity(btn.getAttribute('data-globe-city'), true);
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
    renderCityRail();
    selectCity(state.activeId, false);
    if (statusTxt) statusTxt.textContent = L.dragHint;
    drawGlobe();

    setInterval(function () {
      updateInspectorUI();
      renderCityRail();
    }, 30000);

    window.REMO_SOUND_GLOBE = {
      selectCity: selectCity,
      pause: pauseStream,
      getActiveCity: function () { return state.activeId; }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGlobeApp);
  else initGlobeApp();
})();
