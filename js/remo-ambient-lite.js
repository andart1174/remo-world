/* ════════════════════════════════════════════════════════════════════
   🎹 REMO ORIGINAL AMBIENT ENGINE (100% Copyright-Free Web Audio)
   12 Studio-Crafted Generative Music & Soundscape Channels
   Zero External Audio Servers · Instant Playback · True 100% Ad-Free
   ════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var CHANNELS = [
    {
      id: 'remo_midnight_lofi',
      icon: '☕',
      badge: 'LOFI STUDY',
      name_en: 'REMO Midnight Lo-Fi',
      name_fr: 'REMO Lo-Fi de Minuit',
      desc_en: 'Warm Rhodes chords, soft vinyl dust & mellow study beats',
      desc_fr: 'Accords Rhodes chaleureux, grain vinyle & beats d’étude doux',
      bpm: 76,
      wave: 'triangle',
      padWave: 'sine',
      cutoff: 1350,
      bass: true,
      kick: [1, 0, 0, 0, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0],
      hat: true,
      arp: 0.35,
      bed: 'vinyl',
      chords: [
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [293.66, 349.23, 440.00, 523.25], // Dm7
        [196.00, 246.94, 293.66, 349.23]  // G7
      ]
    },
    {
      id: 'remo_paris_cafe',
      icon: '🗼',
      badge: 'PARIS PIANO',
      name_en: 'Paris Café Piano',
      name_fr: 'Piano Café Parisien',
      desc_en: 'Warm felt piano voicings & soft boulevard morning calm',
      desc_fr: 'Piano feutré chaleureux & douceur des boulevards parisiens',
      bpm: 84,
      wave: 'sine',
      padWave: 'triangle',
      cutoff: 1850,
      bass: true,
      kick: [0, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0],
      hat: false,
      arp: 0.55,
      bed: 'cafe',
      chords: [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 329.63, 392.00]  // G6
      ]
    },
    {
      id: 'remo_tokyo_synth',
      icon: '🏯',
      badge: 'SYNTHWAVE',
      name_en: 'Tokyo Neon Synthwave',
      name_fr: 'Tokyo Néon Synthwave',
      desc_en: 'Lush analog Juno pads, Shibuya night arps & neon pulse',
      desc_fr: 'Nappes analogiques, arpèges nocturnes de Shibuya & néons',
      bpm: 102,
      wave: 'sawtooth',
      padWave: 'triangle',
      cutoff: 980,
      bass: true,
      kick: [1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 1, 0, 0, 0, 1, 0],
      hat: true,
      arp: 0.72,
      bed: 'vinyl',
      chords: [
        [220.00, 261.63, 329.63, 440.00], // Am
        [174.61, 220.00, 261.63, 349.23], // F
        [261.63, 329.63, 392.00, 523.25], // C
        [196.00, 246.94, 293.66, 392.00]  // G
      ]
    },
    {
      id: 'remo_montreal_winter',
      icon: '⚜️',
      badge: 'WINTER CHILL',
      name_en: 'Montréal Winter Ambient',
      name_fr: 'Ambiance Hiver Montréal',
      desc_en: 'Soft snow drift textures, warm Rhodes bells & cozy calm',
      desc_fr: 'Neige feutrée, cloches Rhodes douces & calme hivernal',
      bpm: 66,
      wave: 'sine',
      padWave: 'sine',
      cutoff: 1600,
      bass: true,
      kick: [0, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0],
      hat: false,
      arp: 0.45,
      bed: 'snow',
      chords: [
        [196.00, 246.94, 293.66, 369.99], // Gmaj7
        [164.81, 196.00, 246.94, 293.66], // Em7
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [146.83, 220.00, 293.66, 369.99]  // Dmaj7
      ]
    },
    {
      id: 'remo_velvet_jazz',
      icon: '🎷',
      badge: 'NIGHT JAZZ',
      name_en: 'Velvet Night Jazz',
      name_fr: 'Jazz de Minuit Velours',
      desc_en: 'Smoky minor-9th piano chords, soft walking bass & swing brush',
      desc_fr: 'Accords jazz feutrés, basse souple & balais de nuit',
      bpm: 74,
      wave: 'sine',
      padWave: 'triangle',
      cutoff: 1500,
      bass: true,
      kick: [1, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0],
      hat: true,
      arp: 0.42,
      bed: 'vinyl',
      chords: [
        [261.63, 311.13, 392.00, 466.16], // Cm7
        [233.08, 293.66, 349.23, 440.00], // Bbmaj7
        [207.65, 261.63, 311.13, 392.00], // Abmaj7
        [196.00, 246.94, 293.66, 349.23]  // G7
      ]
    },
    {
      id: 'remo_sunset_chill',
      icon: '🌅',
      badge: 'SUNSET CHILL',
      name_en: 'Sunset Balearic Chill',
      name_fr: 'Chill Coucher de Soleil',
      desc_en: 'Warm coastal sunset chords, ocean breeze & mellow house pulse',
      desc_fr: 'Accords côtiers chaleureux, brise marine & pulse détente',
      bpm: 112,
      wave: 'triangle',
      padWave: 'sine',
      cutoff: 1450,
      bass: true,
      kick: [1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0],
      hat: true,
      arp: 0.5,
      bed: 'ocean',
      chords: [
        [220.00, 261.63, 329.63, 392.00], // Am7
        [196.00, 246.94, 293.66, 392.00], // G6
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [164.81, 196.00, 246.94, 329.63]  // Em7
      ]
    },
    {
      id: 'remo_deep_focus',
      icon: '🧠',
      badge: 'DEEP FOCUS',
      name_en: 'Deep Focus 40Hz Flow',
      name_fr: 'Focus Profond 40Hz',
      desc_en: 'Pure calming harmonics & soft focus texture for zero distraction',
      desc_fr: 'Harmoniques apaisantes & texture douce pour étudier sans distraction',
      bpm: 60,
      wave: 'sine',
      padWave: 'sine',
      cutoff: 1200,
      bass: false,
      kick: [0, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0],
      hat: false,
      arp: 0.18,
      bed: 'brown',
      binauralHz: 40,
      chords: [
        [216.00, 324.00, 432.00],
        [192.00, 288.00, 384.00],
        [162.00, 243.00, 324.00],
        [192.00, 288.00, 384.00]
      ]
    },
    {
      id: 'remo_cosmic_space',
      icon: '🪐',
      badge: 'SPACE 4D',
      name_en: 'Deep Space Cosmos 4D',
      name_fr: 'Cosmos Spatial 4D',
      desc_en: 'Weightless atmospheric swells & distant starlight overtones',
      desc_fr: 'Nappes atmosphériques en apesanteur & éclats stellaires',
      bpm: 56,
      wave: 'sine',
      padWave: 'triangle',
      cutoff: 1100,
      bass: true,
      kick: [0, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0],
      hat: false,
      arp: 0.30,
      bed: 'snow',
      chords: [
        [146.83, 220.00, 293.66, 349.23], // Dm
        [130.81, 196.00, 261.63, 329.63], // Cmaj7
        [116.54, 174.61, 233.08, 293.66], // Bbmaj7
        [130.81, 196.00, 261.63, 392.00]  // C
      ]
    },
    {
      id: 'remo_rainy_study',
      icon: '🌧️',
      badge: 'RAINY LOFI',
      name_en: 'Rainy Window Study',
      name_fr: 'Pluie & Étude Fenêtre',
      desc_en: 'Gentle rain on glass blended with warm slow Lo-Fi keys',
      desc_fr: 'Pluie douce sur la vitre mêlée aux accords Lo-Fi apaisants',
      bpm: 70,
      wave: 'triangle',
      padWave: 'sine',
      cutoff: 1250,
      bass: true,
      kick: [1, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0],
      hat: false,
      arp: 0.32,
      bed: 'rain',
      chords: [
        [293.66, 349.23, 440.00, 523.25], // Dm7
        [196.00, 246.94, 349.23, 440.00], // G9
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00]  // Am7
      ]
    },
    {
      id: 'remo_morning_acoustic',
      icon: '☀️',
      badge: 'ACOUSTIC',
      name_en: 'Mediterranean Morning',
      name_fr: 'Matin Méditerranéen',
      desc_en: 'Sunlit plucked acoustic arpeggios & warm open harmonies',
      desc_fr: 'Arpèges acoustiques ensoleillés & harmonies lumineuses',
      bpm: 92,
      wave: 'triangle',
      padWave: 'sine',
      cutoff: 2100,
      bass: true,
      kick: [1, 0, 0, 0, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0],
      hat: false,
      arp: 0.78,
      bed: 'ocean',
      chords: [
        [261.63, 329.63, 392.00, 523.25], // C
        [196.00, 293.66, 392.00, 493.88], // G
        [220.00, 329.63, 440.00, 523.25], // Am7
        [174.61, 261.63, 349.23, 440.00]  // F
      ]
    },
    {
      id: 'remo_warm_folk',
      icon: '🎻',
      badge: 'WARM ACOUSTIC',
      name_en: 'Golden Acoustic Breeze',
      name_fr: 'Brise Acoustique Dorée',
      desc_en: 'Heartfelt acoustic strings, warm melody chimes & gentle groove',
      desc_fr: 'Cordes acoustiques chaleureuses, mélodie douce & rythme léger',
      bpm: 86,
      wave: 'triangle',
      padWave: 'sine',
      cutoff: 1900,
      bass: true,
      kick: [1, 0, 0, 0, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0],
      hat: false,
      arp: 0.65,
      bed: 'vinyl',
      chords: [
        [293.66, 369.99, 440.00, 587.33], // D
        [220.00, 277.18, 329.63, 440.00], // A
        [246.94, 293.66, 369.99, 493.88], // Bm7
        [196.00, 246.94, 293.66, 392.00]  // G
      ]
    },
    {
      id: 'remo_fireplace_brown',
      icon: '🔥',
      badge: 'COZY SLEEP',
      name_en: 'Fireplace & Brown Noise',
      name_fr: 'Cheminée & Bruit Brun',
      desc_en: 'Deep soothing brown noise, warm hearth crackle & soft cello pad',
      desc_fr: 'Bruit brun profond, crépitement de feu & nappe douce de repos',
      bpm: 54,
      wave: 'sine',
      padWave: 'sine',
      cutoff: 720,
      bass: false,
      kick: [0, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0],
      hat: false,
      arp: 0.0,
      bed: 'fire',
      chords: [
        [130.81, 196.00, 261.63],
        [146.83, 220.00, 293.66],
        [110.00, 164.81, 220.00],
        [130.81, 196.00, 261.63]
      ]
    }
  ];

  var CITY_MAP = {
    montreal: ['remo_montreal_winter', 'remo_paris_cafe', 'remo_midnight_lofi'],
    paris: ['remo_paris_cafe', 'remo_velvet_jazz', 'remo_rainy_study'],
    chisinau: ['remo_warm_folk', 'remo_morning_acoustic', 'remo_midnight_lofi'],
    bucharest: ['remo_warm_folk', 'remo_sunset_chill', 'remo_midnight_lofi'],
    newyork: ['remo_velvet_jazz', 'remo_midnight_lofi', 'remo_rainy_study'],
    tokyo: ['remo_tokyo_synth', 'remo_rainy_study', 'remo_midnight_lofi'],
    london: ['remo_rainy_study', 'remo_velvet_jazz', 'remo_midnight_lofi'],
    dubai: ['remo_cosmic_space', 'remo_sunset_chill', 'remo_tokyo_synth'],
    miami: ['remo_sunset_chill', 'remo_morning_acoustic', 'remo_tokyo_synth'],
    barcelona: ['remo_sunset_chill', 'remo_morning_acoustic', 'remo_paris_cafe'],
    rome: ['remo_morning_acoustic', 'remo_paris_cafe', 'remo_velvet_jazz'],
    toronto: ['remo_montreal_winter', 'remo_velvet_jazz', 'remo_deep_focus'],
    monaco: ['remo_paris_cafe', 'remo_sunset_chill', 'remo_velvet_jazz'],
    losangeles: ['remo_sunset_chill', 'remo_midnight_lofi', 'remo_tokyo_synth'],
    seoul: ['remo_midnight_lofi', 'remo_tokyo_synth', 'remo_rainy_study'],
    geneva: ['remo_paris_cafe', 'remo_montreal_winter', 'remo_deep_focus'],
    singapore: ['remo_tokyo_synth', 'remo_rainy_study', 'remo_cosmic_space'],
    sydney: ['remo_sunset_chill', 'remo_morning_acoustic', 'remo_deep_focus'],
    rio: ['remo_sunset_chill', 'remo_morning_acoustic', 'remo_velvet_jazz'],
    istanbul: ['remo_morning_acoustic', 'remo_warm_folk', 'remo_cosmic_space'],
    berlin: ['remo_tokyo_synth', 'remo_deep_focus', 'remo_midnight_lofi'],
    amsterdam: ['remo_rainy_study', 'remo_velvet_jazz', 'remo_paris_cafe'],
    lisbon: ['remo_morning_acoustic', 'remo_sunset_chill', 'remo_warm_folk'],
    cairo: ['remo_cosmic_space', 'remo_warm_folk', 'remo_fireplace_brown']
  };

  function getChannel(id) {
    for (var i = 0; i < CHANNELS.length; i++) {
      if (CHANNELS[i].id === id) return CHANNELS[i];
    }
    return CHANNELS[0];
  }

  function getCityChannels(cityId) {
    var ids = CITY_MAP[String(cityId || '').toLowerCase()] || ['remo_midnight_lofi', 'remo_deep_focus'];
    return ids.map(getChannel);
  }

  // Warm Web Audio Synthesizer Instance
  function RemoSynthEngine() {
    this.ctx = null;
    this.master = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.bedNodes = [];
    this.binauralNodes = [];
    this.timer = null;
    this.activeId = null;
    this.activeBtn = null;
    this.volume = 0.65;
    this.isPlaying = false;
    this._noiseBuf = null;
    this._brownBuf = null;
    this._tick = 0;
  }

  RemoSynthEngine.prototype._ensureCtx = function () {
    if (!this.ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;

      // Subtle warm stereo-like echo bus for studio fullness
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.24;
      var delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1400;
      var delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.22;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      delayFilter.connect(delayWet);
      delayWet.connect(this.master);

      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(function () {});
    }
    return this.ctx;
  };

  RemoSynthEngine.prototype._getWhiteNoise = function (ctx) {
    if (this._noiseBuf) return this._noiseBuf;
    var len = ctx.sampleRate * 2;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this._noiseBuf = buf;
    return buf;
  };

  RemoSynthEngine.prototype._getBrownNoise = function (ctx) {
    if (this._brownBuf) return this._brownBuf;
    var len = ctx.sampleRate * 3;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2;
    }
    this._brownBuf = buf;
    return buf;
  };

  RemoSynthEngine.prototype._stopBed = function () {
    for (var i = 0; i < this.bedNodes.length; i++) {
      try { this.bedNodes[i].stop && this.bedNodes[i].stop(); } catch (_) {}
      try { this.bedNodes[i].disconnect && this.bedNodes[i].disconnect(); } catch (_) {}
    }
    this.bedNodes = [];
    for (var j = 0; j < this.binauralNodes.length; j++) {
      try { this.binauralNodes[j].stop && this.binauralNodes[j].stop(); } catch (_) {}
      try { this.binauralNodes[j].disconnect && this.binauralNodes[j].disconnect(); } catch (_) {}
    }
    this.binauralNodes = [];
  };

  RemoSynthEngine.prototype._startBed = function (cfg) {
    this._stopBed();
    var ctx = this.ctx;
    if (!ctx || !this.master) return;

    // Ambient texture bed (rain, brown, fire, ocean, cafe, snow, vinyl)
    if (cfg.bed) {
      var src = ctx.createBufferSource();
      src.buffer = (cfg.bed === 'brown' || cfg.bed === 'fire' || cfg.bed === 'ocean' || cfg.bed === 'cafe')
        ? this._getBrownNoise(ctx)
        : this._getWhiteNoise(ctx);
      src.loop = true;

      var flt = ctx.createBiquadFilter();
      var g = ctx.createGain();
      if (cfg.bed === 'rain') {
        flt.type = 'bandpass'; flt.frequency.value = 1150; flt.Q.value = 0.55;
        g.gain.value = 0.075;
      } else if (cfg.bed === 'fire') {
        flt.type = 'lowpass'; flt.frequency.value = 460;
        g.gain.value = 0.22;
      } else if (cfg.bed === 'brown') {
        flt.type = 'lowpass'; flt.frequency.value = 340;
        g.gain.value = 0.16;
      } else if (cfg.bed === 'ocean') {
        flt.type = 'lowpass'; flt.frequency.value = 520;
        g.gain.value = 0.11;
      } else if (cfg.bed === 'snow') {
        flt.type = 'bandpass'; flt.frequency.value = 680; flt.Q.value = 0.7;
        g.gain.value = 0.032;
      } else if (cfg.bed === 'cafe') {
        flt.type = 'bandpass'; flt.frequency.value = 720; flt.Q.value = 0.9;
        g.gain.value = 0.06;
      } else {
        // subtle vinyl warmth
        flt.type = 'bandpass'; flt.frequency.value = 1900; flt.Q.value = 1.2;
        g.gain.value = 0.015;
      }

      src.connect(flt);
      flt.connect(g);
      g.connect(this.master);
      src.start();
      this.bedNodes.push(src, flt, g);
    }

    // Gentle 40Hz Focus harmonic pulse if enabled
    if (cfg.binauralHz) {
      var oL = ctx.createOscillator();
      var oR = ctx.createOscillator();
      var gB = ctx.createGain();
      oL.type = 'sine'; oL.frequency.value = 200;
      oR.type = 'sine'; oR.frequency.value = 200 + cfg.binauralHz;
      gB.gain.value = 0.016;
      oL.connect(gB); oR.connect(gB);
      gB.connect(this.master);
      oL.start(); oR.start();
      this.binauralNodes.push(oL, oR, gB);
    }
  };

  RemoSynthEngine.prototype._playNote = function (freq, durSec, wave, cutoff, vol, sendDelay) {
    var ctx = this.ctx;
    if (!ctx || !this.master) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var flt = ctx.createBiquadFilter();
    var g = ctx.createGain();
    osc.type = wave || 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(cutoff || 1400, now);
    g.gain.setValueAtTime(0.0008, now);
    g.gain.linearRampToValueAtTime(vol, now + Math.min(0.18, durSec * 0.22));
    g.gain.exponentialRampToValueAtTime(0.0006, now + durSec);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    if (sendDelay && this.delayNode) g.connect(this.delayNode);
    osc.start(now);
    osc.stop(now + durSec + 0.04);
  };

  RemoSynthEngine.prototype._playKick = function () {
    var ctx = this.ctx;
    if (!ctx || !this.master) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.21);
  };

  RemoSynthEngine.prototype._playSoftNoiseHit = function (freq, dur, vol) {
    var ctx = this.ctx;
    if (!ctx || !this.master) return;
    var now = ctx.currentTime;
    var src = ctx.createBufferSource();
    src.buffer = this._getWhiteNoise(ctx);
    var flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = freq;
    flt.Q.value = 1.4;
    var g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + dur + 0.02);
  };

  RemoSynthEngine.prototype.setVolume = function (val) {
    var v = Math.max(0, Math.min(1, Number(val)));
    if (isNaN(v)) v = 0.65;
    this.volume = v;
    if (this.master && this.ctx) {
      try { this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.04); } catch (_) { this.master.gain.value = v; }
    }
  };

  RemoSynthEngine.prototype.start = function (channelId) {
    var cfg = getChannel(channelId);
    var ctx = this._ensureCtx();
    if (!ctx) return false;
    this.stop(true);
    this.activeId = cfg.id;
    this.isPlaying = true;
    this._tick = 0;
    this.setVolume(this.volume);
    this._startBed(cfg);

    var self = this;
    var stepMs = Math.round((60 / cfg.bpm / 2) * 1000);
    var runStep = function () {
      if (!self.isPlaying || self.activeId !== cfg.id) return;
      try {
        var stepInBar = self._tick % 8;
        var barIdx = Math.floor(self._tick / 8);
        var chord = cfg.chords[barIdx % cfg.chords.length];
        var barDur = (stepMs * 7.8) / 1000;

        // Warm chord swell on beat 1 (with subtle detuned Rhodes doubling)
        if (stepInBar === 0) {
          for (var i = 0; i < chord.length; i++) {
            var baseVol = cfg.wave === 'sawtooth' ? 0.024 : 0.042;
            self._playNote(chord[i], barDur, cfg.wave, cfg.cutoff, baseVol, true);
            if (i === 0 || i === 2) {
              self._playNote(chord[i] * 1.003, barDur * 0.96, cfg.padWave || 'sine', cfg.cutoff * 0.85, baseVol * 0.45, false);
            }
          }
          // Soft sub-bass root an octave down
          if (cfg.bass && chord[0]) {
            self._playNote(chord[0] * 0.5, barDur * 0.92, 'sine', 320, 0.085, false);
          }
        }

        // Generative melodic motif sparkle (never sounds strictly mechanical)
        if (cfg.arp > 0 && Math.random() < cfg.arp) {
          var noteIdx = (self._tick + barIdx) % chord.length;
          var oct = (stepInBar % 3 === 0) ? 2 : 1;
          self._playNote(chord[noteIdx] * oct, Math.max(0.28, (stepMs * 2.2) / 1000), 'triangle', cfg.cutoff * 1.15, 0.028, true);
        }

        // Soft percussion
        if (cfg.kick && cfg.kick[stepInBar]) self._playKick();
        if (cfg.snare && cfg.snare[stepInBar]) self._playSoftNoiseHit(1350, 0.11, 0.036);
        if (cfg.hat && (stepInBar % 2 === 1)) self._playSoftNoiseHit(6200, 0.04, 0.014);

        // Occasional warm fireplace crackle pop
        if (cfg.bed === 'fire' && Math.random() < 0.25) {
          self._playSoftNoiseHit(2800 + Math.random() * 2000, 0.018, 0.022);
        }
      } catch (_) {}
      self._tick++;
    };

    runStep();
    this.timer = window.setInterval(runStep, stepMs);
    return true;
  };

  RemoSynthEngine.prototype.stop = function (keepBtn) {
    this.isPlaying = false;
    this.activeId = null;
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    this._stopBed();
    if (!keepBtn && this.activeBtn) {
      this.activeBtn.classList.remove('playing', 'on');
      if (this.activeBtn.dataset && this.activeBtn.dataset.playLbl) {
        this.activeBtn.textContent = this.activeBtn.dataset.playLbl;
      }
      this.activeBtn = null;
    }
  };

  RemoSynthEngine.prototype.toggleButton = function (channelId, btnEl) {
    if (this.isPlaying && this.activeId === channelId && (!btnEl || this.activeBtn === btnEl)) {
      this.stop(false);
      return false;
    }
    if (this.activeBtn && this.activeBtn !== btnEl) {
      this.activeBtn.classList.remove('playing', 'on');
      if (this.activeBtn.dataset && this.activeBtn.dataset.playLbl) {
        this.activeBtn.textContent = this.activeBtn.dataset.playLbl;
      }
    }
    this.start(channelId);
    if (btnEl) {
      this.activeBtn = btnEl;
      btnEl.classList.add('playing', 'on');
      if (btnEl.dataset && btnEl.dataset.stopLbl) {
        btnEl.textContent = btnEl.dataset.stopLbl;
      }
    }
    return true;
  };

  var sharedEngine = new RemoSynthEngine();

  window.REMO_ORIGINAL_CHANNELS = CHANNELS;
  window.REMO_CITY_SOUND_MAP = CITY_MAP;
  window.REMO_AMBIENT = {
    channels: CHANNELS,
    cityMap: CITY_MAP,
    getChannel: getChannel,
    getCityChannels: getCityChannels,
    createEngine: function () { return new RemoSynthEngine(); },
    start: function (id) { return sharedEngine.start(id); },
    stop: function () { return sharedEngine.stop(false); },
    setVolume: function (v) { return sharedEngine.setVolume(v); },
    toggle: function (id, btn) { return sharedEngine.toggleButton(id, btn); },
    isPlaying: function () { return sharedEngine.isPlaying; },
    getActiveId: function () { return sharedEngine.activeId; }
  };

  // Drop-in global helper for all public SEO landing pages (world-radio, cities, versus)
  window.playRemoSoundscape = function (channelId, btnEl) {
    return sharedEngine.toggleButton(channelId, btnEl);
  };
})();
