/* ════════════════════════════════════════════════════════════════════
   ⚡ REMO — Unified Store, Real-Time Live Bus, Auth, Economy & Audio FX
   Works 100% Immediately Offline/Local + Plug-and-Play Firebase Cloud
   Instant Live Sync between Admin Office (admin.html) & REMO (index.html)
   ════════════════════════════════════════════════════════════════════ */

const REMO_LIVE_BUS = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('remo_live_bus') : null;

/* ── 1. Web Audio API Synthesizer (Zero External MP3 Dependencies) ── */
const RemoAudio = {
  ctx: null,
  radioPlaying: false,
  radioNodes: [],
  radioTimer: null,

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  play(type = 'click') {
    try {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (type === 'coin') {
        [987.77, 1318.51].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + i * 0.08);
          g.gain.setValueAtTime(0.18, now + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.28);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.08); o.stop(now + i * 0.08 + 0.3);
        });
      } else if (type === 'goldchime') {
        [1760, 2637.02, 3520].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + i * 0.04);
          g.gain.setValueAtTime(0.24, now + i * 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 1.25);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.04); o.stop(now + i * 0.04 + 1.3);
        });
      } else if (type === 'crystalchime') {
        // High-order sapphire platinum crystalline chime
        [2093, 3135.96, 4186, 5274].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + i * 0.03);
          g.gain.setValueAtTime(0.18, now + i * 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.03 + 1.4);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.03); o.stop(now + i * 0.03 + 1.45);
        });
      } else if (type === 'cybersound') {
        // Cyber obsidian emerald laser pulse
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(880, now);
        o.frequency.exponentialRampToValueAtTime(220, now + 0.35);
        g.gain.setValueAtTime(0.22, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.36);
      } else if (type === 'brassclink') {
        // Resonant heavy antique brass & steel clink
        [587.33, 880, 1174.66].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(freq, now + i * 0.02);
          g.gain.setValueAtTime(0.25, now + i * 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.02 + 0.65);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.02); o.stop(now + i * 0.02 + 0.7);
        });
      } else if (type === 'pack' || type === 'fanfare') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(freq, now + i * 0.09);
          g.gain.setValueAtTime(0.2, now + i * 0.09);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.45);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.09); o.stop(now + i * 0.09 + 0.46);
        });
      } else if (type === 'roger') {
        [1567.98, 1174.66].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'square';
          o.frequency.setValueAtTime(freq, now + i * 0.065);
          g.gain.setValueAtTime(0.09, now + i * 0.065);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.07);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.065); o.stop(now + i * 0.065 + 0.08);
        });
      } else if (type === 'splash') {
        [440, 587.33, 880].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + i * 0.07);
          g.gain.setValueAtTime(0.14, now + i * 0.07);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.25);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.07); o.stop(now + i * 0.07 + 0.26);
        });
      } else if (type === 'hit') {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(220, now);
        o.frequency.exponentialRampToValueAtTime(55, now + 0.22);
        g.gain.setValueAtTime(0.22, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.25);
      } else {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(660, now);
        g.gain.setValueAtTime(0.07, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 0.08);
      }
    } catch (e) {}
  },

  haptic(ms = 18) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (e) {}
    }
  },

  // Generates a real playable PCM WAV data URL fallback when testing voice features on a PC without a mic
  createSynthVoiceWavDataUrl(seconds = 2.4) {
    const sampleRate = 8000;
    const numSamples = Math.floor(sampleRate * seconds);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);
    const notes = [523.25, 659.25, 783.99, 659.25, 880, 1046.5];
    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const idx = Math.min(notes.length - 1, Math.floor((t / seconds) * notes.length));
      const env = Math.sin(Math.PI * ((t * notes.length) % 1));
      const sample = Math.sin(2 * Math.PI * notes[idx] * t) * 0.28 * env;
      view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sample)) * 32767, true);
    }
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return 'data:audio/wav;base64,' + btoa(binary);
  },

  toggleCyberLofiRadio() {
    if (this.radioPlaying) {
      this.stopRadio();
      return false;
    }
    const ctx = this.ensureCtx();
    if (!ctx) return false;
    this.radioPlaying = true;
    const chords = [
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 349.23], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G6
      [164.81, 196.0, 246.94, 329.63]  // Em7
    ];
    let step = 0;
    const playChord = () => {
      if (!this.radioPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = chords[step % chords.length];
      step++;
      notes.forEach((f) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 3.6);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 3.7);
      });
    };
    playChord();
    this.radioTimer = setInterval(playChord, 3600);
    return true;
  },

  stopRadio() {
    this.radioPlaying = false;
    if (this.radioTimer) {
      clearInterval(this.radioTimer);
      this.radioTimer = null;
    }
  },

  /* ── 💿 v60: 8 Copyright-Free Procedural Photo Soundtracks & 4x8 Beat-Pad Synth ── */
  soundtrackTimer: null,
  activeSoundtrackId: '',
  activeSoundtrackPostId: '',
  beatTimer: null,
  activeBeatTargetId: '',
  activeBeatStep: -1,
  _noiseBuf: null,

  _getNoiseBuffer(ctx) {
    if (this._noiseBuf) return this._noiseBuf;
    const len = Math.floor(ctx.sampleRate * 0.18);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045));
    }
    this._noiseBuf = buf;
    return buf;
  },

  _notifyExternalAudioState() {
    const anyActive = Boolean(this.soundtrackTimer || this.beatTimer);
    if (window.REMO_RADIO && typeof window.REMO_RADIO.setExternalSynthActive === 'function') {
      window.REMO_RADIO.setExternalSynthActive(anyActive);
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('remo:postaudiochange', {
        detail: {
          soundtrackPostId: this.activeSoundtrackPostId,
          soundtrackId: this.activeSoundtrackId,
          beatTargetId: this.activeBeatTargetId
        }
      }));
    }
  },

  getSoundtrackPresets() {
    return {
      lofi_rain: {
        bpm: 78, wave: 'triangle', hat: true, kickEvery: 4,
        chords: [[293.66, 349.23, 440, 523.25], [196, 246.94, 349.23, 440], [261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392]]
      },
      french_cafe: {
        bpm: 88, wave: 'sine', hat: true, kickEvery: 0,
        chords: [[174.61, 220, 261.63, 329.63], [164.81, 196, 246.94, 293.66], [146.83, 220, 261.63, 349.23], [130.81, 196, 246.94, 329.63]]
      },
      shibuya_neon: {
        bpm: 112, wave: 'sawtooth', arp: true, hat: true, kickEvery: 2,
        chords: [[220, 261.63, 329.63, 440], [174.61, 220, 261.63, 349.23], [261.63, 329.63, 392, 523.25], [196, 246.94, 293.66, 392]]
      },
      sunset_house: {
        bpm: 120, wave: 'triangle', hat: true, kickEvery: 2,
        chords: [[220, 261.63, 329.63, 392], [196, 246.94, 293.66, 392], [174.61, 220, 261.63, 349.23], [164.81, 196, 246.94, 329.63]]
      },
      afro_groove: {
        bpm: 104, wave: 'sine', arp: true, hat: true, kickEvery: 3,
        chords: [[196, 293.66, 392, 493.88], [220, 329.63, 440, 523.25], [174.61, 261.63, 349.23, 440], [196, 293.66, 392, 440]]
      },
      velvet_jazz: {
        bpm: 72, wave: 'sine', hat: true, kickEvery: 0,
        chords: [[261.63, 311.13, 392, 466.16], [233.08, 293.66, 349.23, 440], [207.65, 261.63, 311.13, 392], [196, 246.94, 293.66, 349.23]]
      },
      cyber_pulse: {
        bpm: 126, wave: 'sawtooth', arp: true, hat: true, kickEvery: 2,
        chords: [[146.83, 220, 293.66, 349.23], [130.81, 196, 261.63, 329.63], [116.54, 174.61, 233.08, 293.66], [130.81, 196, 261.63, 392]]
      },
      acoustic_breeze: {
        bpm: 94, wave: 'triangle', arp: true, hat: false, kickEvery: 4,
        chords: [[261.63, 329.63, 392, 523.25], [196, 293.66, 392, 493.88], [220, 329.63, 440, 523.25], [174.61, 261.63, 349.23, 440]]
      }
    };
  },

  playSoundtrackLoop(loopId, postId = '') {
    this.stopBeatPattern(true);
    if (this.soundtrackTimer && this.activeSoundtrackId === loopId && this.activeSoundtrackPostId === postId) {
      this.stopSoundtrackLoop();
      return false;
    }
    this.stopSoundtrackLoop(true);
    const presets = this.getSoundtrackPresets();
    const cfg = presets[loopId] || presets.lofi_rain;
    const ctx = this.ensureCtx();
    if (!ctx) return false;

    this.activeSoundtrackId = loopId;
    this.activeSoundtrackPostId = postId || 'studio_preview';

    let tick = 0;
    const stepMs = Math.round((60 / cfg.bpm / 2) * 1000);
    const runTick = () => {
      if (!this.activeSoundtrackId || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const chord = cfg.chords[Math.floor(tick / 8) % cfg.chords.length];
        if (tick % 8 === 0) {
          chord.forEach((freq) => {
            const osc = this.ctx.createOscillator();
            const flt = this.ctx.createBiquadFilter();
            const g = this.ctx.createGain();
            osc.type = cfg.wave;
            osc.frequency.setValueAtTime(freq, now);
            flt.type = 'lowpass';
            flt.frequency.setValueAtTime(cfg.wave === 'sawtooth' ? 950 : 1800, now);
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(cfg.wave === 'sawtooth' ? 0.025 : 0.042, now + 0.12);
            g.gain.exponentialRampToValueAtTime(0.0008, now + (stepMs * 7.6) / 1000);
            osc.connect(flt);
            flt.connect(g);
            g.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + (stepMs * 7.8) / 1000);
          });
        }
        if (cfg.arp) {
          const arpNote = chord[tick % chord.length] * (tick % 4 === 3 ? 2 : 1);
          const ao = this.ctx.createOscillator();
          const ag = this.ctx.createGain();
          ao.type = 'triangle';
          ao.frequency.setValueAtTime(arpNote, now);
          ag.gain.setValueAtTime(0.032, now);
          ag.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
          ao.connect(ag);
          ag.connect(this.ctx.destination);
          ao.start(now);
          ao.stop(now + 0.24);
        }
        if (cfg.kickEvery && tick % cfg.kickEvery === 0) {
          this.playSingleDrumPad(0, tick % 8, 'chill', 0.55);
        }
        if (cfg.hat && tick % 2 === 1) {
          const src = this.ctx.createBufferSource();
          src.buffer = this._getNoiseBuffer(this.ctx);
          const hp = this.ctx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.setValueAtTime(5200, now);
          const hg = this.ctx.createGain();
          hg.gain.setValueAtTime(0.025, now);
          hg.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          src.connect(hp);
          hp.connect(hg);
          hg.connect(this.ctx.destination);
          src.start(now);
          src.stop(now + 0.06);
        }
        tick++;
      } catch (e) {}
    };

    runTick();
    this.soundtrackTimer = setInterval(runTick, stepMs);
    this._notifyExternalAudioState();
    return true;
  },

  stopSoundtrackLoop(silentNotify = false) {
    if (this.soundtrackTimer) {
      clearInterval(this.soundtrackTimer);
      this.soundtrackTimer = null;
    }
    this.activeSoundtrackId = '';
    this.activeSoundtrackPostId = '';
    if (!silentNotify) this._notifyExternalAudioState();
  },

  playSingleDrumPad(rowIdx, stepIdx = 0, scaleId = 'cyber', gainMul = 1) {
    try {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const scales = {
        cyber: { bass: [55, 55, 65.41, 73.42, 55, 65.41, 82.41, 73.42], lead: [440, 523.25, 659.25, 587.33, 440, 783.99, 659.25, 523.25] },
        chill: { bass: [73.42, 73.42, 65.41, 55, 65.41, 73.42, 82.41, 65.41], lead: [293.66, 349.23, 440, 523.25, 392, 349.23, 329.63, 293.66] },
        house: { bass: [55, 65.41, 73.42, 82.41, 55, 65.41, 98, 82.41], lead: [329.63, 392, 440, 493.88, 587.33, 523.25, 440, 392] },
        tokyo: { bass: [65.41, 65.41, 82.41, 98, 73.42, 82.41, 110, 98], lead: [523.25, 659.25, 783.99, 987.77, 880, 783.99, 659.25, 587.33] }
      };
      const sc = scales[scaleId] || scales.cyber;

      if (rowIdx === 0) {
        // 🥁 Punchy 808/909 Kick
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(152, now);
        o.frequency.exponentialRampToValueAtTime(38, now + 0.18);
        g.gain.setValueAtTime(0.34 * gainMul, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now);
        o.stop(now + 0.23);
      } else if (rowIdx === 1) {
        // 👏 Crisp Studio Clap / Snare
        const src = ctx.createBufferSource();
        src.buffer = this._getNoiseBuffer(ctx);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1450, now);
        bp.Q.setValueAtTime(1.2, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.24 * gainMul, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.15);
      } else if (rowIdx === 2) {
        // 🎸 Warm Sub-Bass
        const freq = sc.bass[stepIdx % sc.bass.length];
        const o = ctx.createOscillator();
        const flt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, now);
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(360, now);
        g.gain.setValueAtTime(0.22 * gainMul, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        o.connect(flt);
        flt.connect(g);
        g.connect(ctx.destination);
        o.start(now);
        o.stop(now + 0.25);
      } else if (rowIdx === 3) {
        // 🎹 Neon Lead Synth
        const freq = sc.lead[stepIdx % sc.lead.length];
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = scaleId === 'chill' ? 'sine' : 'triangle';
        o.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.16 * gainMul, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now);
        o.stop(now + 0.27);
      }
    } catch (e) {}
  },

  playBeatPattern(pattern, targetId = 'studio', onStepCb = null) {
    this.stopSoundtrackLoop(true);
    if (this.beatTimer && this.activeBeatTargetId === targetId) {
      this.stopBeatPattern();
      return false;
    }
    this.stopBeatPattern(true);
    if (!pattern || !Array.isArray(pattern.rows)) return false;
    const ctx = this.ensureCtx();
    if (!ctx) return false;

    const bpm = Math.max(70, Math.min(160, Number(pattern.bpm) || 118));
    const scale = pattern.scale || 'cyber';
    const stepMs = Math.round((60 / bpm / 2) * 1000);
    this.activeBeatTargetId = targetId;
    this.activeBeatStep = 0;

    const runStep = () => {
      if (!this.activeBeatTargetId) return;
      const s = this.activeBeatStep % 8;
      for (let r = 0; r < 4; r++) {
        if (pattern.rows[r] && pattern.rows[r][s]) {
          this.playSingleDrumPad(r, s, scale, 1);
        }
      }
      if (typeof onStepCb === 'function') {
        try { onStepCb(s); } catch (e) {}
      }
      this.activeBeatStep = (s + 1) % 8;
    };

    runStep();
    this.beatTimer = setInterval(runStep, stepMs);
    this._notifyExternalAudioState();
    return true;
  },

  stopBeatPattern(silentNotify = false) {
    if (this.beatTimer) {
      clearInterval(this.beatTimer);
      this.beatTimer = null;
    }
    this.activeBeatTargetId = '';
    this.activeBeatStep = -1;
    if (!silentNotify) this._notifyExternalAudioState();
  }
};

/* ── 2. Procedural Post Visual Poster Generator (Offline Taint-Free) ── */
function generateCityPostVisualDataUrl(cityId, headline, subline) {
  try {
    const cv = document.createElement('canvas');
    cv.width = 720; cv.height = 900;
    const ctx = cv.getContext('2d');
    const city = getCityById(cityId);
    const col = city.themeColor || '#6366f1';

    const bg = ctx.createLinearGradient(0, 0, 720, 900);
    bg.addColorStop(0, '#050816');
    bg.addColorStop(0.55, col + '38');
    bg.addColorStop(1, '#060919');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 900);

    // Subtle cyber grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 720; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 900); ctx.stroke(); }
    for (let y = 0; y < 900; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke(); }

    drawCityLandmark(ctx, city.id, col, 360, 410, 230);

    ctx.font = '900 42px "Orbitron", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.shadowColor = col;
    ctx.shadowBlur = 22;
    ctx.fillText(`${city.flag} ${headline || city.name_en.toUpperCase()}`, 360, 115);
    ctx.shadowBlur = 0;

    ctx.font = '700 22px "Outfit", sans-serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(subline || city.tagline_en, 360, 775);

    ctx.font = '700 16px monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`🌐 REMO LIVE · ${city.name_en.toUpperCase()} · 4D CITY`, 360, 825);

    return cv.toDataURL('image/jpeg', 0.86);
  } catch (e) {
    return '';
  }
}

/* ── 2B. IndexedDB Binary Vault for 60s HD Videos, High-Res Photos & Audio ── */
const RemoMediaDB = {
  DB_NAME: 'remo_media_vault_v1',
  STORE_NAME: 'blobs',
  dbPromise: null,
  urlCache: {},

  open() {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(this.DB_NAME, 1);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          db.createObjectStore(this.STORE_NAME);
        }
      };
      req.onsuccess = (ev) => resolve(ev.target.result);
      req.onerror = (ev) => reject(ev.target.error);
    });
    return this.dbPromise;
  },

  async saveBlob(blob, prefix = 'media') {
    const key = `idb://${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    try {
      this.urlCache[key] = URL.createObjectURL(blob);
      const db = await this.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(this.STORE_NAME, 'readwrite');
        tx.objectStore(this.STORE_NAME).put(blob, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = (e) => reject(e);
      });
      return key;
    } catch (err) {
      // Fallback to dataURL only for tiny files if IDB is blocked
      return new Promise((resolve) => {
        const rd = new FileReader();
        rd.onload = (e) => resolve(e.target.result || '');
        rd.onerror = () => resolve('');
        rd.readAsDataURL(blob);
      });
    }
  },

  async getObjectUrl(keyOrUrl) {
    if (!keyOrUrl || !String(keyOrUrl).startsWith('idb://')) return keyOrUrl || '';
    if (this.urlCache[keyOrUrl]) return this.urlCache[keyOrUrl];
    try {
      const db = await this.open();
      const blob = await new Promise((resolve, reject) => {
        const tx = db.transaction(this.STORE_NAME, 'readonly');
        const req = tx.objectStore(this.STORE_NAME).get(keyOrUrl);
        req.onsuccess = () => resolve(req.result);
        req.onerror = (e) => reject(e);
      });
      if (blob) {
        const objUrl = URL.createObjectURL(blob);
        this.urlCache[keyOrUrl] = objUrl;
        return objUrl;
      }
    } catch (e) {}
    return '';
  },

  resolveSyncOrPlaceholder(keyOrUrl) {
    if (!keyOrUrl) return '';
    if (!String(keyOrUrl).startsWith('idb://')) return keyOrUrl;
    return this.urlCache[keyOrUrl] || '';
  },

  hydrateDom(root = document) {
    root.querySelectorAll('[data-idb-src]').forEach(async (el) => {
      const key = el.getAttribute('data-idb-src');
      if (!key || !key.startsWith('idb://')) return;
      const url = await this.getObjectUrl(key);
      if (url && el.getAttribute('src') !== url) {
        el.src = url;
      }
    });
  }
};

/* ── 2B-2. High-Performance WebP-First Client Image Compressor & Cloud Storage Uploader (v173) ── */
let _remoCanvasWebpSupport = null;
function supportsCanvasWebp() {
  if (_remoCanvasWebpSupport !== null) return _remoCanvasWebpSupport;
  try {
    if (typeof document === 'undefined') {
      _remoCanvasWebpSupport = false;
      return false;
    }
    const c = document.createElement('canvas');
    c.width = 2;
    c.height = 2;
    _remoCanvasWebpSupport = c.toDataURL('image/webp', 0.8).startsWith('data:image/webp');
  } catch (e) {
    _remoCanvasWebpSupport = false;
  }
  return _remoCanvasWebpSupport;
}

async function compressImageFileToDataUrl(fileOrBlob, maxDim = 1080, quality = 0.78, preferWebp = true) {
  return new Promise((resolve) => {
    if (!fileOrBlob) return resolve('');
    const useWebp = Boolean(preferWebp && supportsCanvasWebp());
    const outMime = useWebp ? 'image/webp' : 'image/jpeg';

    const doCompressImg = (srcUrl) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        let dataUrl = '';
        try {
          dataUrl = canvas.toDataURL(outMime, quality);
        } catch (e) {}
        if (!dataUrl || (useWebp && !dataUrl.startsWith('data:image/webp'))) {
          try { dataUrl = canvas.toDataURL('image/jpeg', quality); } catch (e) {}
        }
        resolve(dataUrl || srcUrl || '');
      };
      img.onerror = () => resolve(srcUrl || '');
      img.src = srcUrl;
    };

    if (typeof fileOrBlob === 'string' && fileOrBlob.startsWith('data:image')) {
      // Only skip re-encoding if already a compact WebP under 65 KB and caller didn't tighten dims
      if (fileOrBlob.startsWith('data:image/webp') && fileOrBlob.length < 65000 && maxDim >= 960) {
        return resolve(fileOrBlob);
      }
      return doCompressImg(fileOrBlob);
    }

    const reader = new FileReader();
    reader.onload = (ev) => doCompressImg(ev.target.result);
    reader.onerror = () => resolve('');
    reader.readAsDataURL(fileOrBlob);
  });
}

function _dataUrlToBlobFast(dataUrl) {
  try {
    const parts = String(dataUrl || '').split(',');
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/data:([^;]+);base64/i);
    const mime = mimeMatch ? mimeMatch[1] : 'image/webp';
    const bin = atob(parts[1]);
    const len = bin.length;
    const arr = new Uint8Array(len);
    for (let i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  } catch (e) {
    return null;
  }
}

let _remoFbStoragePromise = null;
function ensureFirebaseStorageSdk() {
  if (typeof firebase !== 'undefined' && typeof firebase.storage === 'function') {
    return Promise.resolve(true);
  }
  if (typeof document === 'undefined') return Promise.resolve(false);
  if (_remoFbStoragePromise) return _remoFbStoragePromise;
  _remoFbStoragePromise = new Promise((resolve) => {
    const existing = document.querySelector('script[data-remo-fb-storage="1"]');
    if (existing && existing.dataset.loaded === '1') {
      resolve(typeof firebase !== 'undefined' && typeof firebase.storage === 'function');
      return;
    }
    const s = document.createElement('script');
    s.src = 'https://www.gstatic.com/firebasejs/9.23.0/firebase-storage-compat.js';
    s.integrity = 'sha384-oFrOL1TiREYNET0lsYF3LjQuyi2gL7vhjH1X8vFr+umcmzAdPELopeSgbcrv4uRm';
    s.crossOrigin = 'anonymous';
    s.async = true;
    s.dataset.remoFbStorage = '1';
    s.onload = () => { s.dataset.loaded = '1'; resolve(typeof firebase !== 'undefined' && typeof firebase.storage === 'function'); };
    s.onerror = () => { _remoFbStoragePromise = null; resolve(false); };
    document.head.appendChild(s);
  });
  return _remoFbStoragePromise;
}
if (typeof window !== 'undefined') window.ensureFirebaseStorageSdk = ensureFirebaseStorageSdk;

async function uploadMediaToCloudOrDataUrl(blobOrFile, folder = 'posts', opts = {}) {
  if (!blobOrFile) return '';
  const isImage = (blobOrFile.type && blobOrFile.type.startsWith('image/')) || (typeof blobOrFile === 'string' && blobOrFile.startsWith('data:image'));

  if (isImage) {
    const maxDim = Number(opts.maxDim || 1080);
    const quality = Number(opts.quality || 0.78);
    const preferWebp = opts.preferWebp !== false;
    let dataUrl = await compressImageFileToDataUrl(blobOrFile, maxDim, quality, preferWebp);

    const fbU = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
    const hasFbAuth = Boolean(fbU);
    if (hasFbAuth && dataUrl && typeof firebase.storage !== 'function') {
      await ensureFirebaseStorageSdk();
    }
    if (hasFbAuth && typeof firebase.storage === 'function' && dataUrl) {
      const isWebpOut = dataUrl.startsWith('data:image/webp');
      const ext = isWebpOut ? 'webp' : 'jpg';
      const contentType = isWebpOut ? 'image/webp' : 'image/jpeg';
      const filePrefix = opts.filePrefix ? `${String(opts.filePrefix).replace(/[^a-zA-Z0-9_-]/g, '')}_` : '';
      const uploadOnce = async () => {
        const storage = firebase.storage();
        const safeUidDir = String(fbU.uid || 'u').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'u';
        const ref = storage.ref().child(`remo_${folder}/${safeUidDir}/${filePrefix}${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`);
        let b = _dataUrlToBlobFast(dataUrl);
        if (!b) {
          const res = await fetch(dataUrl);
          b = await res.blob();
        }
        const snap = await ref.put(b, {
          contentType,
          cacheControl: 'public, max-age=31536000, immutable',
          customMetadata: { uid: String(fbU.uid || '') }
        });
        return snap.ref.getDownloadURL();
      };
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const downloadUrl = await uploadOnce();
          if (downloadUrl) return downloadUrl;
        } catch (err) {
          if (attempt === 1) {
            console.warn('Firebase storage image upload notice (falling back to compact WebP/JPEG):', err.code || err.message);
          }
        }
      }
      if (opts.requireCloud) return '';
    }

    // Tight offline/fallback compression so emergency inline previews never bloat Firestore/RAM
    if (dataUrl && dataUrl.length > 55000) {
      dataUrl = await compressImageFileToDataUrl(dataUrl, 720, 0.60, true);
    }
    if (dataUrl && dataUrl.length > 85000) {
      dataUrl = await compressImageFileToDataUrl(dataUrl, 540, 0.48, true);
    }
    return dataUrl;
  }

  // Videos or audio
  const maxCloudBytes = Number(opts.maxBytes || (29.5 * 1024 * 1024));
  if (blobOrFile.size && blobOrFile.size > maxCloudBytes) {
    console.warn('Media exceeds Firebase Storage 30MB cap:', Math.round(blobOrFile.size / (1024 * 1024)) + 'MB');
    if (typeof opts.onTooLarge === 'function') opts.onTooLarge(blobOrFile.size);
    return RemoMediaDB.saveBlob(blobOrFile, folder);
  }

  const fbU = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
  if (fbU && typeof firebase !== 'undefined' && typeof firebase.storage !== 'function') {
    await ensureFirebaseStorageSdk();
  }
  if (fbU && typeof firebase !== 'undefined' && firebase.storage) {
    try {
      const storage = firebase.storage();
      const rawMime = String(blobOrFile.type || '').toLowerCase();
      const rawName = String(blobOrFile.name || '').toLowerCase();
      let ext = 'webm';
      let mime = rawMime || 'video/webm';
      if (rawMime.includes('mpeg') || rawMime.includes('mp3') || rawName.endsWith('.mp3')) {
        ext = 'mp3';
        mime = rawMime || 'audio/mpeg';
      } else if (rawMime.includes('wav') || rawName.endsWith('.wav')) {
        ext = 'wav';
        mime = rawMime || 'audio/wav';
      } else if (rawMime.includes('ogg') || rawName.endsWith('.ogg')) {
        ext = 'ogg';
        mime = rawMime || 'audio/ogg';
      } else if (rawMime.includes('m4a') || rawMime.includes('aac') || rawName.endsWith('.m4a')) {
        ext = 'm4a';
        mime = rawMime || 'audio/mp4';
      } else if (rawMime.includes('mp4') || rawName.endsWith('.mp4')) {
        ext = 'mp4';
        mime = rawMime || 'video/mp4';
      } else if (rawMime.startsWith('audio/')) {
        ext = 'audio';
      }
      const safeUidDir = String(fbU.uid || 'u').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'u';
      const ref = storage.ref().child(`remo_${folder}/${safeUidDir}/${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`);
      const snap = await ref.put(blobOrFile, {
        contentType: mime,
        customMetadata: { uid: String(fbU.uid || '') }
      });
      const downloadUrl = await snap.ref.getDownloadURL();
      if (downloadUrl) return downloadUrl;
    } catch (e) {
      console.warn('Firebase storage media upload notice:', e.code || e.message || e);
    }
  }

  // If storage is unavailable and media is compact (< 450KB), convert to base64 Data URL so other devices can play it
  if (blobOrFile.size && blobOrFile.size < 450000) {
    try {
      const dataUrl = await new Promise((res) => {
        const r = new FileReader();
        r.onloadend = () => res(r.result || '');
        r.onerror = () => res('');
        r.readAsDataURL(blobOrFile);
      });
      if (dataUrl) return dataUrl;
    } catch (e) {}
  }

  // Fallback to local IndexedDB for large offline videos
  return RemoMediaDB.saveBlob(blobOrFile, folder);
}

window.compressImageFileToDataUrl = compressImageFileToDataUrl;
window.uploadMediaToCloudOrDataUrl = uploadMediaToCloudOrDataUrl;

/* ── 2C. Starter Templates for Live Interactive HTML / 3D Mini-App Posts ── */
const REMO_HTML_TEMPLATES = {
  fireworks: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  html,body{margin:0;height:100%;overflow:hidden;background:#040714;font-family:system-ui,sans-serif;user-select:none;touch-action:none;}
  canvas{display:block;width:100%;height:100%;cursor:crosshair;}
  .hud{position:fixed;top:40px;left:12px;right:12px;display:flex;justify-content:space-between;pointer-events:none;color:#fff;font-weight:800;font-size:12px;text-shadow:0 2px 8px #000;}
  .pill{background:rgba(15,23,42,0.78);border:1px solid rgba(56,189,248,0.5);padding:5px 12px;border-radius:99px;}
</style>
</head>
<body>
<div class="hud">
  <span class="pill">🎆 TAP SKY: CYBER FIREWORKS SYNTH</span>
  <span class="pill" id="sc">COMBO: 0 ✨</span>
</div>
<canvas id="c"></canvas>
<script>
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let w,h,pts=[],combo=0,ac=null;
function resize(){w=cv.width=innerWidth;h=cv.height=innerHeight;}
addEventListener('resize',resize);resize();
const cols=['#38bdf8','#ec4899','#fbbf24','#a855f7','#10b981','#f43f5e'];
function chime(yRatio){
  try{
    if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();
    if(ac.state==='suspended')ac.resume();
    const o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime;
    const scale=[261.6,329.6,392,523.2,659.2,784,1046.5];
    o.type='triangle';
    o.frequency.setValueAtTime(scale[Math.floor((1-yRatio)*scale.length)]||523.2,now);
    g.gain.setValueAtTime(0.14,now);
    g.gain.exponentialRampToValueAtTime(0.001,now+0.45);
    o.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+0.46);
  }catch(e){}
}
function boom(x,y,auto){
  if(!auto){combo++;document.getElementById('sc').textContent='COMBO: '+combo+' ✨';chime(Math.max(0,Math.min(0.99,y/h)));}
  const col=cols[Math.floor(Math.random()*cols.length)];
  for(let i=0;i<44;i++){
    const a=(Math.PI*2*i)/44+Math.random()*0.15,sp=1.5+Math.random()*5.2;
    pts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,col,r:2+Math.random()*2.5});
  }
}
cv.addEventListener('pointerdown',e=>boom(e.clientX,e.clientY,false));
setInterval(()=>boom(w*(0.2+Math.random()*0.6),h*(0.18+Math.random()*0.42),true),1400);
function loop(){
  ctx.fillStyle='rgba(4,7,20,0.22)';ctx.fillRect(0,0,w,h);
  // Neon Skyline
  ctx.fillStyle='#0b132b';
  for(let i=0;i<16;i++){
    const bw=w/15,bh=36+((i*37)%68);
    ctx.fillRect(i*bw,h-bh,bw-3,bh);
  }
  for(let i=pts.length-1;i>=0;i--){
    const p=pts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=0.06;p.life-=0.018;
    if(p.life<=0){pts.splice(i,1);continue;}
    ctx.globalAlpha=p.life;ctx.fillStyle=p.col;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;requestAnimationFrame(loop);
}
boom(w/2,h*0.35,true);loop();
<\/script>
</body>
</html>`,

  racer: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  html,body{margin:0;height:100%;overflow:hidden;background:#050816;font-family:system-ui,sans-serif;user-select:none;touch-action:none;}
  canvas{display:block;width:100%;height:100%;}
  .hud{position:fixed;top:40px;left:12px;right:12px;display:flex;justify-content:space-between;color:#fbbf24;font-weight:900;font-size:12px;pointer-events:none;}
  .tag{background:rgba(10,15,32,0.85);border:1px solid #fbbf24;padding:5px 11px;border-radius:99px;}
</style>
</head>
<body>
<div class="hud">
  <span class="tag">🏎️ MOVE MOUSE / FINGER TO STEER</span>
  <span class="tag" id="pts">🪙 0</span>
</div>
<canvas id="g"></canvas>
<script>
const c=document.getElementById('g'),x=c.getContext('2d');
let w,h,px=0.5,score=0,spd=4.2,items=[],gridOff=0;
function rs(){w=c.width=innerWidth;h=c.height=innerHeight;}
addEventListener('resize',rs);rs();
c.addEventListener('pointermove',e=>{px=Math.max(0.15,Math.min(0.85,e.clientX/w));});
c.addEventListener('pointerdown',e=>{px=Math.max(0.15,Math.min(0.85,e.clientX/w));});
setInterval(()=>{
  const coin=Math.random()>0.38;
  items.push({u:0.18+Math.random()*0.64,y:-20,coin});
},520);
function draw(){
  x.fillStyle='#050816';x.fillRect(0,0,w,h);
  gridOff=(gridOff+spd)%40;
  // Cyber synthwave road
  x.strokeStyle='rgba(236,72,153,0.35)';x.lineWidth=2;
  x.beginPath();x.moveTo(w*0.1,0);x.lineTo(w*0.02,h);x.moveTo(w*0.9,0);x.lineTo(w*0.98,h);x.stroke();
  x.strokeStyle='rgba(56,189,248,0.18)';
  for(let y=gridOff;y<h;y+=40){x.beginPath();x.moveTo(w*0.06,y);x.lineTo(w*0.94,y);x.stroke();}
  const carX=px*w,carY=h-62;
  // Player Neon Hovercar
  x.shadowColor='#38bdf8';x.shadowBlur=16;x.fillStyle='#38bdf8';
  x.beginPath();x.moveTo(carX,carY-22);x.lineTo(carX-18,carY+16);x.lineTo(carX+18,carY+16);x.closePath();x.fill();
  x.shadowBlur=0;
  for(let i=items.length-1;i>=0;i--){
    const it=items[i];it.y+=spd;
    const ix=it.u*w;
    if(it.coin){
      x.fillStyle='#fbbf24';x.beginPath();x.arc(ix,it.y,11,0,Math.PI*2);x.fill();
    }else{
      x.fillStyle='#f43f5e';x.fillRect(ix-20,it.y-8,40,16);
    }
    if(Math.hypot(ix-carX,it.y-carY)<28){
      score=it.coin?score+10:Math.max(0,score-15);
      spd=Math.min(8.5,4.2+score*0.02);
      document.getElementById('pts').textContent='🪙 '+score;
      items.splice(i,1);continue;
    }
    if(it.y>h+30)items.splice(i,1);
  }
  requestAnimationFrame(draw);
}
draw();
<\/script>
</body>
</html>`,

  globe: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  html,body{margin:0;height:100%;overflow:hidden;background:radial-gradient(circle,#0f172a,#030612);font-family:system-ui,sans-serif;user-select:none;touch-action:none;}
  canvas{display:block;width:100%;height:100%;cursor:grab;}
  .lbl{position:fixed;top:40px;left:12px;background:rgba(15,23,42,0.8);border:1px solid #6366f1;color:#38bdf8;padding:5px 12px;border-radius:99px;font-size:12px;font-weight:800;pointer-events:none;}
</style>
</head>
<body>
<div class="lbl">🌀 DRAG TO SPIN 4D REMO WORLD GLOBE</div>
<canvas id="gl"></canvas>
<script>
const c=document.getElementById('gl'),ctx=c.getContext('2d');
let w,h,ry=0,rx=0.25,drag=false,lx=0,ly=0;
function rs(){w=c.width=innerWidth;h=c.height=innerHeight;}
addEventListener('resize',rs);rs();
const nodes=[];
for(let i=0;i<160;i++){
  const phi=Math.acos(1-2*(i+0.5)/160),th=Math.PI*(1+Math.sqrt(5))*i;
  nodes.push({x:Math.cos(th)*Math.sin(phi),y:Math.cos(phi),z:Math.sin(th)*Math.sin(phi),hub:i%14===0});
}
c.onpointerdown=e=>{drag=true;lx=e.clientX;ly=e.clientY;};
addEventListener('pointerup',()=>drag=false);
c.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-lx)*0.01;rx=Math.max(-1.2,Math.min(1.2,rx+(e.clientY-ly)*0.01));lx=e.clientX;ly=e.clientY;};
function frame(){
  if(!drag)ry+=0.008;
  ctx.clearRect(0,0,w,h);
  const R=Math.min(w,h)*0.34,cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
  nodes.forEach(n=>{
    const x1=n.x*cy-n.z*sy,z1=n.x*sy+n.z*cy;
    const y2=n.y*cx-z1*sx,z2=n.y*sx+z1*cx;
    const sc=(z2+2.4)/3.4;
    const px=w/2+x1*R,py=h/2+y2*R;
    ctx.globalAlpha=Math.max(0.12,sc);
    ctx.fillStyle=n.hub?'#fbbf24':'#38bdf8';
    ctx.beginPath();ctx.arc(px,py,n.hub?4.8*sc:2.2*sc,0,Math.PI*2);ctx.fill();
  });
  ctx.globalAlpha=1;requestAnimationFrame(frame);
}
frame();
<\/script>
</body>
</html>`,

  beatpad: `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  html,body{margin:0;height:100%;background:#060918;color:#fff;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;user-select:none;}
  .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:min(90vw,360px);}
  .pad{aspect-ratio:1;border-radius:16px;border:2px solid rgba(255,255,255,0.18);display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:12px;cursor:pointer;transition:transform 0.08s,box-shadow 0.12s;}
  .pad:active,.pad.hit{transform:scale(0.92);box-shadow:0 0 24px currentColor;}
</style>
</head>
<body>
<div style="font-weight:900;font-size:13px;color:#fbbf24;letter-spacing:1px;">🎹 REMO CYBER SYNTH PAD — TAP TO PLAY</div>
<div class="grid" id="pads"></div>
<script>
const pads=[
  {n:'KICK',f:65,t:'sine',c:'#f43f5e'},{n:'BASS',f:110,t:'sawtooth',c:'#ec4899'},
  {n:'LEAD',f:440,t:'triangle',c:'#6366f1'},{n:'NEON',f:587.3,t:'sine',c:'#38bdf8'},
  {n:'CHORD',f:329.6,t:'triangle',c:'#10b981'},{n:'LASER',f:880,t:'sawtooth',c:'#fbbf24'},
  {n:'ARP',f:659.3,t:'sine',c:'#a855f7'},{n:'GOLD',f:1046.5,t:'triangle',c:'#f59e0b'}
];
let ac=null;
const box=document.getElementById('pads');
pads.forEach(p=>{
  const b=document.createElement('div');
  b.className='pad';
  b.style.background=p.c+'26';b.style.color=p.c;b.style.borderColor=p.c;
  b.innerHTML='<span style="font-size:20px;">⚡</span><span>'+p.n+'</span>';
  b.onpointerdown=()=>{
    b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),140);
    if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();
    if(ac.state==='suspended')ac.resume();
    const o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime;
    o.type=p.t;o.frequency.setValueAtTime(p.f,now);
    if(p.n==='KICK'||p.n==='LASER')o.frequency.exponentialRampToValueAtTime(32,now+0.25);
    g.gain.setValueAtTime(0.24,now);g.gain.exponentialRampToValueAtTime(0.001,now+0.34);
    o.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+0.35);
  };
  box.appendChild(b);
});
<\/script>
</body>
</html>`
};

function getShowcaseInteractivePosts(now = Date.now()) {
  return [
    {
      id: 'post_html_fireworks',
      uid: 'u_admin_founder',
      authorName: 'REMO Founder',
      authorVerified: true,
      authorPassport: '0001',
      cityId: 'montreal',
      vibe: 'energy',
      caption_en: '🎆 LIVE INTERACTIVE HTML APP! Tap the sky directly inside this post to launch 3D Cyber Fireworks & Synth music — or click Remix Code to build your own! #LiveHTML #Montreal #WebArt',
      caption_fr: '🎆 APP HTML INTERACTIVE EN DIRECT ! Touchez le ciel dans ce post pour lancer des feux d’artifice 3D musicaux — ou cliquez sur Remixer le Code ! #LiveHTML #Montreal #WebArt',
      mediaType: 'html_app',
      isArcadeGame: false,
      htmlCode: REMO_HTML_TEMPLATES.fireworks,
      verifiedGps: true,
      boosted: false,
      mintedCard: false,
      reactions: { '🔥': 14, '⚡': 9, '💎': 6, '🤯': 11 },
      secretCapsule: {
        cost: 15,
        text_en: '💎 VIP Creator Tip: Inside Remix Code, change cols[] or scale[] frequencies to create your own custom city symphony!',
        text_fr: '💎 Astuce Créateur VIP : Dans Remixer Code, modifiez cols[] ou scale[] pour composer votre propre symphonie urbaine !',
        unlockedBy: []
      },
      likes: ['u_elena_kiv', 'u_lucas_par', 'u_kenji_tyo'],
      tipsTotal: 320,
      comments: [
        { id: 'ch1', author: 'Kenji_Shibuya', text: 'Playing with fireworks directly inside the feed is next-level 🤯🔥', createdAt: now - 600000 }
      ],
      createdAt: now - 1200000
    },
    {
      id: 'post_html_racer_kiv',
      uid: 'u_elena_kiv',
      authorName: 'Elena_KIV',
      authorVerified: true,
      authorPassport: '0007',
      cityId: 'chisinau',
      vibe: 'culture',
      caption_en: '🏎️🇲🇩 Playable Chișinău Neon Hovercar Mini-Game coded in pure HTML5! Beat 100 points & vote in the poll below! #Chisinau #HTMLGame #Moldova',
      caption_fr: '🏎️🇲🇩 Mini-Jeu Néon Chișinău jouable directement dans le flux en HTML5 ! Dépassez 100 points et votez au sondage ci-dessous ! #Chisinau #HTMLGame #Moldavie',
      mediaType: 'html_app',
      isArcadeGame: true,
      htmlCode: REMO_HTML_TEMPLATES.racer,
      verifiedGps: true,
      boosted: false,
      mintedCard: true,
      reactions: { '🔥': 19, '👑': 8, '💎': 7 },
      poll: {
        question_en: 'What should I code next for REMO Live HTML?',
        question_fr: 'Que dois-je coder ensuite en HTML Live sur REMO ?',
        options: [
          { label_en: '🗼 3D Eiffel Tower Climber', label_fr: '🗼 Jeu 3D Tour Eiffel', votes: 28 },
          { label_en: '🎹 Cyber Synth Studio', label_fr: '🎹 Studio Synthé Cyber', votes: 19 },
          { label_en: '🃏 Mini Blackjack Arena', label_fr: '🃏 Mini Arène Cartes', votes: 15 }
        ],
        voters: []
      },
      likes: ['u_admin_founder', 'u_lucas_par'],
      tipsTotal: 210,
      comments: [],
      createdAt: now - 2100000
    }
  ];
}

/* ── 3. Default Seeded Ecosystem Data ── */
function createDefaultState() {
  const now = Date.now();
  return {
    settings: {
      adminEmail: '',
      customDomain: '',
      announcement_en: '🌐 Welcome to REMO! Choose your Home City, open your Free Daily 4D City Card Pack & join the World City Cup!',
      announcement_fr: '🌐 Bienvenue sur REMO ! Choisissez votre Ville, ouvrez votre Pack Carte 4D gratuit et rejoignez la Coupe des Villes !',
      announcementActive: false,
      rewards: {
        signupBonus: 150,
        postReward: 15,
        pulseReward: 25,
        duelVoteReward: 20,
        pvpWinReward: 35,
        packCost: 150,
        boostCost: 100,
        mintPostCardCost: 100
      },
      dailyPulse: {
        active: true,
        hashtag: '#RemoGoldenHour',
        title_en: 'Capture your city sky or street vibe tonight!',
        title_fr: 'Capturez le ciel ou l’ambiance de votre ville ce soir !',
        reward: 25
      },
      flashDrop: {
        active: false,
        cityId: 'montreal',
        spotName_en: 'Mont-Royal Belvédère Golden Beacon',
        spotName_fr: 'Balise Dorée du Belvédère Mont-Royal',
        lat: 45.5048,
        lng: -73.5876,
        coins: 300,
        bonusCardCityId: 'montreal',
        expiresAt: 0
      }
    },

    cityScores: {
      montreal: 4820,
      paris: 4610,
      chisinau: 4390,
      newyork: 4150,
      tokyo: 3980,
      bucharest: 3740,
      dubai: 3520,
      london: 3390,
      miami: 3120,
      barcelona: 2950,
      monaco: 2880,
      seoul: 2790
    },

    users: [
      {
        uid: 'u_admin_founder',
        name: 'REMO Founder',
        email: '',
        role: 'admin',
        verified: true,
        homeCity: 'montreal',
        passportNum: '0001',
        coins: 25000,
        lifetimeCoins: 50000,
        streak: 14,
        visas: ['montreal', 'paris', 'chisinau', 'bucharest', 'newyork', 'tokyo', 'monaco'],
        avatarColor: '#f59e0b'
      },
      {
        uid: 'u_elena_kiv',
        name: 'Elena_KIV',
        email: 'elena@remo.world',
        role: 'vip',
        verified: true,
        homeCity: 'chisinau',
        passportNum: '0007',
        coins: 1840,
        lifetimeCoins: 3200,
        streak: 9,
        visas: ['chisinau', 'bucharest', 'paris', 'rome'],
        avatarColor: '#ec4899'
      },
      {
        uid: 'u_lucas_par',
        name: 'Lucas_Paris',
        email: 'lucas@remo.world',
        role: 'vip',
        verified: true,
        homeCity: 'paris',
        passportNum: '0012',
        coins: 1520,
        lifetimeCoins: 2900,
        streak: 11,
        visas: ['paris', 'monaco', 'london', 'montreal'],
        avatarColor: '#38bdf8'
      },
      {
        uid: 'u_kenji_tyo',
        name: 'Kenji_Shibuya',
        email: 'kenji@remo.world',
        role: 'citizen',
        verified: true,
        homeCity: 'tokyo',
        passportNum: '0019',
        coins: 2100,
        lifetimeCoins: 4100,
        streak: 16,
        visas: ['tokyo', 'seoul', 'singapore', 'newyork'],
        avatarColor: '#10b981'
      }
    ],

    posts: [],

    stories: [],

    duels: [],

    droppedCardsPool: [
      {
        id: 'card_genesis_mtl',
        cityId: 'montreal',
        serial: '0001',
        maxSupply: 1000,
        rarity: 'Mythic 4D',
        themeId: 1,
        verifiedGps: true,
        coinValue: 9500,
        ownerUid: 'u_admin_founder',
        ownerName: 'REMO Founder',
        mintedAt: now - 86400000
      },
      {
        id: 'card_genesis_kiv',
        cityId: 'chisinau',
        serial: '0001',
        maxSupply: 1000,
        rarity: 'Mythic 4D',
        themeId: 0,
        verifiedGps: true,
        coinValue: 9400,
        ownerUid: null, // Available inFeatured / Auction!
        ownerName: 'REMO Treasury',
        mintedAt: now - 43200000
      }
    ],

    auctions: [
      {
        id: 'auc_1',
        cardSpec: { cityId: 'chisinau', serial: '0001', rarity: 'Founder 1-of-1', themeId: 0, verifiedGps: true, coinValue: 12500 },
        sellerName: 'REMO Official Mint',
        currentBid: 650,
        highestBidder: 'Elena_KIV',
        endsAt: now + 18 * 3600 * 1000
      },
      {
        id: 'auc_2',
        cardSpec: { cityId: 'monaco', serial: '0003', rarity: 'Mythic 4D', themeId: 4, verifiedGps: true, coinValue: 10000 },
        sellerName: 'Lucas_Paris',
        currentBid: 480,
        highestBidder: 'Kenji_Shibuya',
        endsAt: now + 9 * 3600 * 1000
      }
    ],

    radarPins: [
      { id: 'pin_mtl', cityId: 'montreal', lat: 45.5048, lng: -73.5876, title_en: 'Mont-Royal Belvédère Cyber Meetup', title_fr: 'Rencontre Cyber Belvédère Mont-Royal', reward: 50 },
      { id: 'pin_kiv', cityId: 'chisinau', lat: 47.0245, lng: 28.8322, title_en: 'Arcul de Triumf REMO Gold Drop', title_fr: 'Drop Doré Arc de Triomphe Chișinău', reward: 75 },
      { id: 'pin_par', cityId: 'paris', lat: 48.8584, lng: 2.2945, title_en: 'Tour Eiffel Midnight Flash Photo', title_fr: 'Photo Flash Minuit Tour Eiffel', reward: 60 },
      { id: 'pin_buh', cityId: 'bucharest', lat: 44.4413, lng: 26.0973, title_en: 'Romanian Athenaeum Creator Hub', title_fr: 'Hub Créateurs Athénée de Bucarest', reward: 50 },
      { id: 'pin_nyc', cityId: 'newyork', lat: 40.7580, lng: -73.9855, title_en: 'Times Square 4D Billboard Drop', title_fr: 'Drop 4D Times Square', reward: 65 },
      { id: 'pin_tyo', cityId: 'tokyo', lat: 35.6595, lng: 139.7004, title_en: 'Shibuya Scramble Neon Check-In', title_fr: 'Check-In Néon Shibuya Crossing', reward: 65 }
    ],

    chatMessages: {
      global: [
        { id: 'm1', author: 'REMO Founder', cityFlag: '⚜️', text: 'Welcome everyone to REMO! English & Français live worldwide 🌐', ts: now - 3600000 },
        { id: 'm2', author: 'Elena_KIV', cityFlag: '🇲🇩', text: 'Salut from Chișinău! Our Triumphal Arch card looks insane in 4D!', ts: now - 1800000 },
        { id: 'm3', author: 'Lucas_Paris', cityFlag: '🗼', text: 'Bonjour à tous ! Qui est prêt pour un duel de cartes PvP ?', ts: now - 900000 }
      ],
      montreal: [
        { id: 'mm1', author: 'REMO Founder', cityFlag: '⚜️', text: 'Montréal squad! Don’t miss the +300 🪙 Flash Drop on Mont-Royal!', ts: now - 1500000 }
      ],
      chisinau: [
        { id: 'mk1', author: 'Elena_KIV', cityFlag: '🇲🇩', text: 'Team Chișinău pushing for #1 in the World City Cup! 🇲🇩🔥', ts: now - 1200000 }
      ],
      paris: [
        { id: 'mp1', author: 'Lucas_Paris', cityFlag: '🗼', text: 'Bienvenue dans le salon officiel de Paris ! ✨', ts: now - 1100000 }
      ]
    },

    directMessages: [
      { id: 'dm1', fromUid: 'u_elena_kiv', fromName: 'Elena_KIV', toUid: 'active', text: 'Hey! Want to trade a Paris card or battle in PvP?', read: true, ts: now - 2000000 }
    ],

    serialCounter: 14,
    cityMayors: {
      montreal: 'u_admin_founder',
      chisinau: 'u_elena_kiv',
      paris: 'u_lucas_par',
      tokyo: 'u_kenji_tyo'
    },
    bounties: getDefaultBounties(now),
    promoCodes: getDefaultPromoCodes(),
    geoVaults: getDefaultGeoVaults(now),
    vipShopItems: getDefaultVipShopItems(),
    vipOrders: [],
    serializedCoins: [
      { id: 'sc_0001', serial: '0001', coinsValue: 1000, ownerUid: 'u_admin_founder', ownerName: 'Founder Admin', mintedAt: now - 86400000, status: 'vault', note: 'Genesis Mint #0001' }
    ],
    cityPortfolios: {},
    wishes: getDefaultWishes(now),
    cityPredictions: getDefaultCityPredictions(now),
    viralContests: getDefaultViralContests(),
    worldSystems: getDefaultUniqueWorldSystems(),
    remoOdyssey: getDefaultRemoOdyssey(),
    worldSpotlight: getDefaultWorldSpotlight(),
    supportTickets: [],
    notifications: []
  };
}

function getDefaultWorldSpotlight() {
  return {
    activeEntry: null,
    queue: [],
    usedDatesByUid: {},
    dailyStarRecord: { date: '', uid: '', name: '', cityId: '', postId: '', durationSec: 0, hypes: 0 },
    paused: false,
    updatedAt: 0
  };
}

function getDefaultRemoOdyssey() {
  return {
    event2x: false,
    totalRuns: 0,
    leaderboard: [],
    cityKings: {},
    deletedEntries: {},
    resetAt: 0,
    updatedAt: 0
  };
}

function getDefaultUniqueWorldSystems() {
  return {
    torchRelay: {
      active: false,
      status: 'idle',
      title_en: '4D World Torch Relay™ around the Earth',
      title_fr: 'Relais de la Flamme Olympique 4D REMO™ autour du Monde',
      startCityId: 'montreal',
      currentCityId: 'montreal',
      currentHolderUid: 'u_admin_founder',
      currentHolderName: 'REMO Founder',
      targetCitiesCount: 10,
      jackpotCoins: 5000,
      perPassCoins: 50,
      totalKm: 0,
      visitedCities: ['montreal'],
      holdersHistory: [],
      jackpotPaid: false,
      updatedAt: 0
    },
    globalSync: {
      active: false,
      status: 'idle',
      prompt_en: 'Show the sky or your view in your city right now!',
      prompt_fr: 'Montrez le ciel ou votre vue dans votre ville en cet instant !',
      rewardCoins: 100,
      endsAt: 0,
      moments: [],
      participants: {},
      updatedAt: 0
    },
    mayorElections: {
      active: false,
      status: 'idle',
      voteRewardCoins: 15,
      candidates: {},
      voters: {},
      cityDecrees: {
        montreal: {
          authorUid: 'u_admin_founder',
          authorName: 'REMO Founder',
          text_en: 'Welcome to Montréal 4D Hub — where art, code, and global citizens unite!',
          text_fr: 'Bienvenue au Hub 4D de Montréal — où l’art, le code et les citoyens du monde s’unissent !',
          approved: true,
          updatedAt: 0
        }
      },
      updatedAt: 0
    },
    sisterAlliances: {
      active: false,
      treaties: [],
      updatedAt: 0
    },
    pixelCanvas: {
      active: false,
      width: 24,
      height: 14,
      title_en: 'REMO World Pixel-Art Fresco™',
      title_fr: 'Fresque Pixel-Art Mondiale REMO™',
      pixelRewardCoins: 5,
      pixels: {},
      totalPixelsPlaced: 0,
      contributors: {},
      mintedCardsCount: 0,
      updatedAt: 0
    },
    monumentVault: {
      active: false,
      sealed: true,
      title_en: 'City Monument Time-Vault™',
      title_fr: 'Monument Capsule Temporelle des Villes™',
      unsealTargetLabel_en: 'Official Founder Gala Opening',
      unsealTargetLabel_fr: 'Grande Ouverture Gala du Fondateur',
      depositRewardCoins: 25,
      capsules: [],
      updatedAt: 0
    },
    creatorBourse: {
      active: false,
      dividendPerShareDefault: 30,
      stocks: [
        {
          creatorUid: 'u_admin_founder',
          creatorName: 'REMO Founder',
          cityId: 'montreal',
          sharePrice: 80,
          totalShares: 12,
          shareholders: { u_admin_founder: 5 },
          lastDividendCoins: 0,
          dividendsPaidCount: 0
        },
        {
          creatorUid: 'u_elena_kiv',
          creatorName: 'Elena_KIV',
          cityId: 'chisinau',
          sharePrice: 60,
          totalShares: 8,
          shareholders: { u_admin_founder: 2 },
          lastDividendCoins: 0,
          dividendsPaidCount: 0
        },
        {
          creatorUid: 'u_lucas_par',
          creatorName: 'Lucas_Paris',
          cityId: 'paris',
          sharePrice: 55,
          totalShares: 6,
          shareholders: {},
          lastDividendCoins: 0,
          dividendsPaidCount: 0
        },
        {
          creatorUid: 'u_kenji_tyo',
          creatorName: 'Kenji_TYO',
          cityId: 'tokyo',
          sharePrice: 55,
          totalShares: 6,
          shareholders: {},
          lastDividendCoins: 0,
          dividendsPaidCount: 0
        }
      ],
      updatedAt: 0
    }
  };
}

function getDefaultViralContests() {
  return {
    eurovision: {
      active: false,
      status: 'idle',
      title_en: 'REMO Music Contest — 60s City Sounds & Anthems',
      title_fr: 'REMO Concours Musical — Sons & Hymnes 60s des Villes',
      prizeCoins: 5000,
      endsAt: 0,
      allowCitizenSubmissions: true,
      noSelfCityVote: true,
      entries: [],
      voters: {},
      winnerEntryId: '',
      updatedAt: 0
    },
    photoGrandPrix: {
      active: false,
      status: 'idle',
      title_en: 'World Cities Photo & Video Grand Prix',
      title_fr: 'Grand Prix Photo & Vidéo des Villes',
      prize1st: 3000,
      prize2nd: 1500,
      prize3rd: 750,
      endsAt: 0,
      entries: [],
      voters: {},
      winnersAwarded: false,
      updatedAt: 0
    },
    worldCupBracket: {
      active: false,
      status: 'idle',
      title_en: '8-City World Knockout Cup',
      title_fr: 'Coupe du Monde des Villes (8 Villes)',
      prizePool: 5000,
      round: 'qf',
      endsAt: 0,
      matches: [],
      championCityId: '',
      updatedAt: 0
    },
    mysteryDetective: {
      active: false,
      status: 'idle',
      imageUrl: '',
      blurImage: false,
      clue_en: '',
      clue_fr: '',
      correctCityId: 'paris',
      rewardCoins: 500,
      maxWinners: 15,
      endsAt: 0,
      attempts: {},
      winners: [],
      launchedAt: 0,
      updatedAt: 0
    },
    goldenRaffle: {
      active: false,
      status: 'idle',
      title_en: 'Founder’s Golden Ticket Raffle',
      title_fr: 'Grande Tombola Ticket d’Or du Fondateur',
      prizeCoins: 2500,
      winnersCount: 3,
      endsAt: 0,
      tickets: [],
      winningTickets: [],
      launchedAt: 0,
      updatedAt: 0
    },
    flashHunt: {
      active: false,
      status: 'idle',
      riddle_en: '',
      riddle_fr: '',
      targetCityId: 'montreal',
      rewardCoins: 300,
      maxClaims: 20,
      endsAt: 0,
      claims: [],
      attempts: {},
      launchedAt: 0,
      updatedAt: 0
    }
  };
}

function getDefaultCityPredictions(now = Date.now()) {
  return [
    {
      id: 'pred_mtl_kiv',
      cityId: 'montreal',
      cityFlag: '⚜️',
      title_en: 'Will Montréal hold #1 against Chișinău in tonight’s City Cup?',
      title_fr: 'Montréal conservera-t-elle la 1ère place face à Chișinău ce soir ?',
      endsAt: now + 3600000 * 7,
      endsInStr: '7h',
      status: 'open',
      totalPool: 830,
      options: [
        { id: 'opt_yes', label_en: 'YES • Montréal Wins', label_fr: 'OUI • Montréal Gagne', votes: 34, pool: 450 },
        { id: 'opt_no', label_en: 'NO • Chișinău Comeback', label_fr: 'NON • Remontée Chișinău', votes: 29, pool: 380 }
      ],
      bets: []
    },
    {
      id: 'pred_paris_rain',
      cityId: 'paris',
      cityFlag: '🗼',
      title_en: 'Will rain or snow fall on Paris in the next 24 hours?',
      title_fr: 'Pleuvra-t-il ou neigera-t-il sur Paris dans les prochaines 24h ?',
      endsAt: now + 3600000 * 14,
      endsInStr: '14h',
      status: 'open',
      totalPool: 600,
      options: [
        { id: 'opt_yes', label_en: 'YES • Rain / Snow', label_fr: 'OUI • Pluie / Neige', votes: 19, pool: 280 },
        { id: 'opt_no', label_en: 'NO • Clear Sky', label_fr: 'NON • Ciel Dégagé', votes: 23, pool: 320 }
      ],
      bets: []
    },
    {
      id: 'pred_tokyo_moments',
      cityId: 'tokyo',
      cityFlag: '🗼',
      title_en: 'Will Tokyo break the 100 Moments milestone before midnight?',
      title_fr: 'Tokyo franchira-t-elle le cap des 100 Moments avant minuit ?',
      endsAt: now + 3600000 * 9,
      endsInStr: '9h',
      status: 'open',
      totalPool: 710,
      options: [
        { id: 'opt_yes', label_en: 'YES • Over 100 Moments', label_fr: 'OUI • Plus de 100 Moments', votes: 41, pool: 520 },
        { id: 'opt_no', label_en: 'NO • Under 100 Moments', label_fr: 'NON • Moins de 100 Moments', votes: 15, pool: 190 }
      ],
      bets: []
    }
  ];
}

function getDefaultWishes(now = Date.now()) {
  return [
    {
      id: 'wish_kiv_1',
      cityId: 'chisinau',
      cityName: 'Chișinău',
      cityFlag: '🇲🇩',
      authorName: 'Elena_KIV',
      authorUid: 'u_elena_kiv',
      text: 'Paix, prospérité et un avenir radieux pour Chișinău et tous nos concitoyens à travers le monde ! 🇲🇩✨',
      blessings: 18,
      blessedUids: ['u_admin_founder'],
      timestamp: now - 3600000 * 3,
      isAnonymous: false
    },
    {
      id: 'wish_mtl_2',
      cityId: 'montreal',
      cityName: 'Montréal',
      cityFlag: '⚜️',
      authorName: 'REMO Founder',
      authorUid: 'u_admin_founder',
      text: 'Que Montréal reste un phare d’art, de technologie et de liberté créative pour le monde entier ! ⚜️🍁',
      blessings: 24,
      blessedUids: ['u_elena_kiv'],
      timestamp: now - 3600000 * 5,
      isAnonymous: false
    },
    {
      id: 'wish_tyo_1',
      cityId: 'tokyo',
      cityName: 'Tokyo',
      cityFlag: '🗼',
      authorName: 'Kenji_TYO',
      authorUid: 'u_kenji_tyo',
      text: 'May neon dreams inspire every creator in the 4D World! 🗼⚡ Arigato REMO!',
      blessings: 15,
      blessedUids: [],
      timestamp: now - 3600000 * 7,
      isAnonymous: false
    },
    {
      id: 'wish_par_1',
      cityId: 'paris',
      cityName: 'Paris',
      cityFlag: '🗼',
      authorName: 'Citoyen Secret',
      authorUid: '',
      text: 'Amour, art et lumière sur Paris et toutes les cités reliées par le réseau 4D ! ✨🗼',
      blessings: 11,
      blessedUids: [],
      timestamp: now - 3600000 * 12,
      isAnonymous: true
    }
  ];
}

function getDefaultBounties(now = Date.now()) {
  return [
    {
      id: 'bty_kiv_1',
      cityId: 'chisinau',
      sponsorName: 'REMO Treasury',
      format: 'photo_or_video',
      reward: 500,
      title_en: '🇲🇩 Chișinău Golden Gates or Triumphal Arch Night Shot',
      title_fr: '🇲🇩 Photo/Vidéo Nocturne des Portes de la Ville ou Arc de Triomphe à Chișinău',
      status: 'open',
      submissions: [],
      winnerName: '',
      createdAt: now - 3600000
    },
    {
      id: 'bty_mtl_1',
      cityId: 'montreal',
      sponsorName: 'REMO Founder',
      format: 'photo',
      reward: 500,
      title_en: '⚜️ Montréal Skyline or Old Port Golden Hour Photo / 60s Video Quest!',
      title_fr: '⚜️ Mission Photo / Vidéo 60s : Horizon de Montréal ou Vieux-Port à l’Heure Dorée !',
      status: 'open',
      submissions: [],
      winnerName: '',
      createdAt: now - 7200000
    },
    {
      id: 'bty_par_1',
      cityId: 'paris',
      sponsorName: 'Lucas_Paris',
      format: 'video_60s',
      reward: 400,
      title_en: '🗼 60-Second Street Vibe or Café Moment in Your City',
      title_fr: '🗼 Vidéo 60s d’Ambiance Urbaine ou Café dans Votre Ville',
      status: 'open',
      submissions: [],
      winnerName: '',
      createdAt: now - 9800000
    }
  ];
}

function getDefaultPromoCodes() {
  return [
    { code: 'REMO2026', coins: 300, bonusCityCard: '', maxUses: 999, redeemedBy: [] },
    { code: 'CHISINAU4D', coins: 500, bonusCityCard: 'chisinau', maxUses: 500, redeemedBy: [] },
    { code: 'MONTREALVIP', coins: 400, bonusCityCard: 'montreal', maxUses: 500, redeemedBy: [] }
  ];
}

function getDefaultGeoVaults(now = Date.now()) {
  return [
    {
      id: 'vault_kiv_gates',
      cityId: 'chisinau',
      title_en: 'Gates of Chișinău Golden Vault',
      title_fr: 'Coffre Doré des Portes de Chișinău',
      hint_en: 'Guarded by the iconic white-stone stepped towers framing the southern entryway on Dacia Boulevard.',
      hint_fr: 'Gardé par les célèbres tours blanches en gradins marquant l’entrée sud sur le Boulevard Dacia.',
      lat: 46.9782,
      lng: 28.8785,
      radiusMeters: 400,
      coinsReward: 350,
      rarity: 'Mythic 4D',
      cardCityId: 'chisinau',
      sponsorName: 'Chișinău Pioneer',
      unlockedBy: [],
      createdAt: now - 3600000
    },
    {
      id: 'vault_par_louvre',
      cityId: 'paris',
      title_en: 'Louvre Glass Pyramid Holographic Vault',
      title_fr: 'Coffre Holographique Pyramide du Louvre',
      hint_en: 'Right at the geometric center of the Cour Napoléon where the glass pyramid mirrors the sunset.',
      hint_fr: 'Au centre géométrique de la Cour Napoléon où la pyramide de verre reflète le crépuscule.',
      lat: 48.8606,
      lng: 2.3376,
      radiusMeters: 350,
      coinsReward: 300,
      rarity: 'Mythic 4D',
      cardCityId: 'paris',
      sponsorName: 'Lucas_Paris',
      unlockedBy: [],
      createdAt: now - 7200000
    },
    {
      id: 'vault_mtl_summit',
      cityId: 'montreal',
      title_en: 'Mount Royal Belvedere Summit Vault',
      title_fr: 'Coffre du Sommet Belvédère Mont-Royal',
      hint_en: 'At the Kondiaronk lookout overlooking the illuminated cyber skyline of Downtown Montréal.',
      hint_fr: 'Au belvédère Kondiaronk surplombant l’horizon illuminé du centre-ville de Montréal.',
      lat: 45.5048,
      lng: -73.5876,
      radiusMeters: 350,
      coinsReward: 250,
      rarity: 'Legendary Gold',
      cardCityId: 'montreal',
      sponsorName: 'REMO Founder',
      unlockedBy: [],
      createdAt: now - 10800000
    },
    {
      id: 'vault_buh_athenaeum',
      cityId: 'bucharest',
      title_en: 'Romanian Athenaeum Classical Vault',
      title_fr: 'Coffre Classique de l’Athénée Roumain',
      hint_en: 'Beside the majestic ionic peristyle in George Enescu square in the heart of Bucharest.',
      hint_fr: 'Aux abords du péristyle ionique majestueux sur la place George Enescu au cœur de Bucarest.',
      lat: 44.4413,
      lng: 26.0973,
      radiusMeters: 350,
      coinsReward: 250,
      rarity: 'Legendary Gold',
      cardCityId: 'bucharest',
      sponsorName: 'Bucharest Hub',
      unlockedBy: [],
      createdAt: now - 14400000
    },
    {
      id: 'vault_nyc_centralpark',
      cityId: 'newyork',
      title_en: 'Central Park Bethesda Terrace Vault',
      title_fr: 'Coffre Bethesda Terrace Central Park',
      hint_en: 'Under the arched Minton tile ceiling by the Angel of the Waters fountain.',
      hint_fr: 'Sous les arches de céramique Minton près de la fontaine Angel of the Waters.',
      lat: 40.7738,
      lng: -73.9708,
      radiusMeters: 400,
      coinsReward: 350,
      rarity: 'Mythic 4D',
      cardCityId: 'newyork',
      sponsorName: 'NYC Explorer',
      unlockedBy: [],
      createdAt: now - 18000000
    },
    {
      id: 'vault_tyo_shibuya',
      cityId: 'tokyo',
      title_en: 'Shibuya Crossing Cyber Vault',
      title_fr: 'Coffre Cyber du Carrefour de Shibuya',
      hint_en: 'Surrounded by massive holographic screens and neon crosswalks at the world’s busiest scramble.',
      hint_fr: 'Entouré d’écrans holographiques géants et de néons au carrefour le plus effervescent du monde.',
      lat: 35.6595,
      lng: 139.7004,
      radiusMeters: 300,
      coinsReward: 400,
      rarity: 'Mythic 4D',
      cardCityId: 'tokyo',
      sponsorName: 'Kenji_Shibuya',
      unlockedBy: [],
      createdAt: now - 21600000
    }
  ];
}

function getDefaultVipShopItems() {
  return [
    // Animated 4D Neon Avatar Frames
    {
      id: 'frame_gold_fire',
      category: 'frame',
      icon: '🔥',
      cssClass: 'av-frame-gold_fire',
      name_en: 'Solar Crown 4D Frame',
      name_fr: 'Cadre Couronne Solaire 4D',
      desc_en: 'Blazing animated golden solar aura around your avatar across REMO.',
      desc_fr: 'Aura solaire dorée animée autour de votre avatar sur tout REMO.',
      price: 300
    },
    {
      id: 'frame_cyber_matrix',
      category: 'frame',
      icon: '⚡',
      cssClass: 'av-frame-cyber_matrix',
      name_en: 'Cyber Matrix Neon Ring',
      name_fr: 'Anneau Néon Cyber Matrix',
      desc_en: 'Spinning cyan & emerald holographic halo for tech creators.',
      desc_fr: 'Halo holographique cyan & émeraude rotatif pour créateurs cyber.',
      price: 250
    },
    {
      id: 'frame_diamond_vip',
      category: 'frame',
      icon: '💎',
      cssClass: 'av-frame-diamond_vip',
      name_en: 'Royal Diamond Prism',
      name_fr: 'Prisme Diamant Royal',
      desc_en: 'Ultra-luxury prismatic violet & pink diamond shimmer.',
      desc_fr: 'Éclat prismatique diamant violet & rose ultra-luxe.',
      price: 500
    },
    {
      id: 'frame_tricolor_crest',
      category: 'frame',
      icon: '👑',
      cssClass: 'av-frame-tricolor_crest',
      name_en: 'Imperial Gold & Ruby Crest',
      name_fr: 'Blason Impérial Or & Rubis',
      desc_en: 'Regal sapphire, gold & crimson aura worthy of World Champions.',
      desc_fr: 'Aura royale saphir, or & rubis digne des Champions du Monde.',
      price: 400
    },

    // Royal Citizen Titles (Displayed next to @Username)
    {
      id: 'title_legend',
      category: 'title',
      icon: '👑',
      badge_en: '👑 URBAN LEGEND',
      badge_fr: '👑 LÉGENDE URBAINE',
      name_en: 'Title: Urban Legend',
      name_fr: 'Titre : Légende Urbaine',
      desc_en: 'Displays the glowing [👑 URBAN LEGEND] badge next to your name.',
      desc_fr: 'Affiche le badge lumineux [👑 LÉGENDE URBAINE] à côté de votre nom.',
      price: 200
    },
    {
      id: 'title_architect',
      category: 'title',
      icon: '💻',
      badge_en: '💻 4D ARCHITECT',
      badge_fr: '💻 ARCHITECTE 4D',
      name_en: 'Title: 4D Cyber Architect',
      name_fr: 'Titre : Architecte Cyber 4D',
      desc_en: 'Elite title for Live HTML coders & digital city builders.',
      desc_fr: 'Titre d’élite pour les créateurs de code HTML Live & bâtisseurs.',
      price: 250
    },
    {
      id: 'title_mogul',
      category: 'title',
      icon: '💎',
      badge_en: '💎 CITY PATRON',
      badge_fr: '💎 MÉCÈNE URBAIN',
      name_en: 'Title: World City Patron',
      name_fr: 'Titre : Mécène des Villes',
      desc_en: 'Prestigious digital badge reserved for top City Supporters & collectors.',
      desc_fr: 'Badge numérique de prestige réservé aux grands Supporters des Villes & collectionneurs.',
      price: 450
    },
    {
      id: 'title_pioneer',
      category: 'title',
      icon: '🚀',
      badge_en: '🚀 PIONEER #1',
      badge_fr: '🚀 PIONNIER #1',
      name_en: 'Title: Founding Pioneer',
      name_fr: 'Titre : Pionnier Fondateur',
      desc_en: 'Marks you forever as an early pioneer of the REMO network.',
      desc_fr: 'Certifie votre statut de pionnier historique du réseau REMO.',
      price: 180
    },

    // 100% Digital VIP Perks & In-App Passes (Virtual Points Only)
    {
      id: 'perk_founder_emblem',
      category: 'perk',
      icon: '👑',
      name_en: 'Sovereign 4D Digital Collector Emblem & Pass',
      name_fr: 'Pass Emblème Collector 4D Numérique & Aura',
      desc_en: '100% digital VIP pass unlocking a Founder-signed Sovereign 4D Digital City Card & Hall of Fame highlight!',
      desc_fr: 'Pass VIP 100 % numérique débloquant une Carte Ville 4D Souveraine signée et une mise en avant au Panthéon !',
      price: 2000
    },
    {
      id: 'perk_spotlight_24h',
      category: 'perk',
      icon: '📌',
      name_en: 'Front-Page #1 Spotlight Pass (24h)',
      name_fr: 'Pass Publication Épinglée #1 (24h)',
      desc_en: 'Official in-app pass to feature your best post at #1 on REMO with VIP digital status!',
      desc_fr: 'Pass intégré officiel pour propulser votre post en #1 sur REMO avec statut numérique VIP !',
      price: 750
    },
    {
      id: 'perk_mythic_pack',
      category: 'perk',
      icon: '🌌',
      name_en: 'Guaranteed Mythic 4D Founder Card Drop',
      name_fr: 'Carte Fondateur Mythic 4D Garantie',
      desc_en: 'Instantly unlocks a rare digital Mythic 4D City Card directly into your Vault + VIP Pass!',
      desc_fr: 'Débloque instantanément une Carte Ville Mythic 4D numérique rare dans votre Coffre + Pass VIP !',
      price: 900
    }
  ];
}

function sanitizeVipShopCatalog(items) {
  const defaults = getDefaultVipShopItems();
  const byId = Object.fromEntries(defaults.map((d) => [d.id, d]));
  const seen = new Set();
  const out = [];
  (Array.isArray(items) ? items : []).forEach((raw) => {
    if (!raw || typeof raw !== 'object' || !raw.id) return;
    let item = raw;
    const txt = `${raw.name_en || ''} ${raw.name_fr || ''} ${raw.desc_en || ''} ${raw.desc_fr || ''}`;
    if (raw.id === 'perk_physical_card' || /physical\s*printed|imprimée\s*physique|official\s*mail|envoi\s*officiel/i.test(txt)) {
      item = Object.assign({}, byId.perk_founder_emblem);
    } else if (byId[raw.id] && (raw.id === 'title_mogul' || raw.id === 'perk_spotlight_24h' || raw.id === 'perk_mythic_pack')) {
      item = Object.assign({}, raw, byId[raw.id], { price: raw.price || byId[raw.id].price });
    }
    if (!seen.has(item.id)) {
      seen.add(item.id);
      out.push(item);
    }
  });
  return out.length > 0 ? out : defaults;
}

/* ── Instant Bilingual EN ⇄ FR Auto-Translator & Viral Co-Pilot Engine ── */
const REMO_TRANSLATOR = {
  phrasesEnToFr: [
    ['guess my city', 'devine ma ville'],
    ['guess the city', 'devine la ville'],
    ['my city', 'ma ville'],
    ['what is happening in', 'que se passe-t-il à'],
    ['right now', 'en ce moment'],
    ['tonight in', 'ce soir à'],
    ['live from', 'en direct de'],
    ['sunset over', 'coucher de soleil sur'],
    ['night vibe in', 'ambiance nocturne à'],
    ['night vibes in', 'ambiance nocturne à'],
    ['golden hour in', 'heure dorée à'],
    ['check out this', 'découvrez ce'],
    ['who wants to battle', 'qui veut affronter'],
    ['drop a comment', 'laissez un commentaire'],
    ['rate this view', 'notez cette vue'],
    ['best city in the world', 'meilleure ville du monde'],
    ['tap to play', 'touchez pour jouer'],
    ['built in pure html', 'codé en pur HTML'],
    ['good morning', 'bonjour'],
    ['good night', 'bonne nuit'],
    ['street food', 'cuisine de rue'],
    ['hidden gem', 'pépite secrète'],
    ['unbelievable view', 'vue incroyable'],
    ['let us go', 'allons-y'],
    ['join me in', 'rejoignez-moi à'],
    ['who is awake in', 'qui est réveillé à']
  ],
  wordsEnToFr: {
    guess: 'devine', amazing: 'incroyable', awesome: 'génial', beautiful: 'magnifique', night: 'nuit',
    city: 'ville', world: 'monde', sky: 'ciel', sunset: 'coucher de soleil',
    sunrise: 'lever du soleil', street: 'rue', lights: 'lumières', music: 'musique',
    game: 'jeu', code: 'code', video: 'vidéo', photo: 'photo', love: 'adore',
    today: 'aujourd’hui', tonight: 'ce soir', friends: 'amis', welcome: 'bienvenue',
    coffee: 'café', winter: 'hiver', summer: 'été', magic: 'magie', energy: 'énergie',
    new: 'nouveau', first: 'premier', best: 'meilleur', winner: 'gagnant', card: 'carte',
    coins: 'pièces', secret: 'secret', downtown: 'centre-ville', architecture: 'architecture',
    festival: 'festival', party: 'soirée', dream: 'rêve', future: 'futur', fast: 'rapide',
    watch: 'regardez', play: 'jouez', vote: 'votez', share: 'partagez', here: 'ici',
    with: 'avec', from: 'depuis', my: 'mon', your: 'votre', our: 'notre', the: 'le', and: 'et', in: 'à'
  },

  detectLang(text = '') {
    const s = String(text).toLowerCase();
    const frSignals = /[éèêëàâîïôûùçœ]|(\b(le|la|les|des|dans|avec|pour|une|cette|monde|ville|devine|soir|magnifique|incroyable|bienvenue|bonjour|voici|depuis)\b)/i;
    return frSignals.test(s) ? 'fr' : 'en';
  },

  translateSync(text = '', targetLang = 'fr') {
    if (!text || !text.trim()) return '';
    let out = String(text).trim()
      .replace(/\bguess\s+mon\s+ville\b/gi, targetLang === 'fr' ? 'Devine ma ville' : 'Guess my city')
      .replace(/#Montral\b/g, '#Montréal');
    const srcLang = this.detectLang(out);
    if (srcLang === targetLang) return out;

    if (targetLang === 'fr') {
      this.phrasesEnToFr.forEach(([enP, frP]) => {
        const rx = new RegExp(enP, 'gi');
        out = out.replace(rx, frP);
      });
      out = out.replace(/\b([A-Za-z']+)\b/g, (m) => {
        const low = m.toLowerCase();
        if (!this.wordsEnToFr[low]) return m;
        const tr = this.wordsEnToFr[low];
        return m[0] === m[0].toUpperCase() ? tr.charAt(0).toUpperCase() + tr.slice(1) : tr;
      });
      return out.replace(/\bmon\s+ville\b/gi, 'ma ville');
    } else {
      // FR -> EN reverse phrase & word pass
      this.phrasesEnToFr.forEach(([enP, frP]) => {
        const rx = new RegExp(frP, 'gi');
        out = out.replace(rx, enP);
      });
      const revWords = {};
      Object.entries(this.wordsEnToFr).forEach(([enW, frW]) => { revWords[frW.toLowerCase()] = enW; });
      revWords['à'] = 'in'; revWords['et'] = 'and'; revWords['la'] = 'the'; revWords['les'] = 'the';
      revWords['ma'] = 'my'; revWords['devine'] = 'guess'; revWords['devinez'] = 'guess';
      revWords['magnifique'] = 'stunning'; revWords['incroyable'] = 'incredible'; revWords['découvrez'] = 'check out';
      revWords['bonjour'] = 'hello'; revWords['soirée'] = 'nightlife'; revWords['ville'] = 'city';
      out = out.replace(/([A-Za-zÀ-ÿ’']+)/g, (m) => {
        const low = m.toLowerCase();
        if (!revWords[low]) return m;
        const tr = revWords[low];
        return m[0] === m[0].toUpperCase() ? tr.charAt(0).toUpperCase() + tr.slice(1) : tr;
      });
      return out;
    }
  },

  makeBilingualPair(rawText = '') {
    const clean = String(rawText || '').trim();
    if (!clean) return { en: '', fr: '' };
    const lang = this.detectLang(clean);
    if (lang === 'fr') {
      return { en: this.translateSync(clean, 'en'), fr: clean };
    }
    return { en: clean, fr: this.translateSync(clean, 'fr') };
  }
};

/* ── 3B. REMO_WEATHER — Live World City Clock, Weather & 2X Storm Surge Engine ── */
const REMO_CITY_TIMEZONES = {
  montreal: 'America/Toronto',
  toronto: 'America/Toronto',
  newyork: 'America/New_York',
  miami: 'America/New_York',
  losangeles: 'America/Los_Angeles',
  rio: 'America/Sao_Paulo',
  london: 'Europe/London',
  lisbon: 'Europe/Lisbon',
  paris: 'Europe/Paris',
  monaco: 'Europe/Monaco',
  barcelona: 'Europe/Madrid',
  rome: 'Europe/Rome',
  geneva: 'Europe/Zurich',
  berlin: 'Europe/Berlin',
  amsterdam: 'Europe/Amsterdam',
  bucharest: 'Europe/Bucharest',
  chisinau: 'Europe/Chisinau',
  istanbul: 'Europe/Istanbul',
  cairo: 'Africa/Cairo',
  dubai: 'Asia/Dubai',
  singapore: 'Asia/Singapore',
  seoul: 'Asia/Seoul',
  tokyo: 'Asia/Tokyo',
  sydney: 'Australia/Sydney'
};

const REMO_WEATHER = {
  _liveCache: {},
  _fetching: {},

  getLocalClock(city) {
    const now = new Date();
    const tz = city && REMO_CITY_TIMEZONES[city.id];
    if (tz) {
      try {
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).formatToParts(now);
        const hh = parts.find((p) => p.type === 'hour')?.value || '12';
        const mm = parts.find((p) => p.type === 'minute')?.value || '00';
        const hNum = Number(hh) % 24;
        return { timeStr: `${String(hNum).padStart(2, '0')}:${mm}`, hour: hNum, isNight: hNum < 6 || hNum >= 20 };
      } catch (e) {}
    }
    // Longitude solar timezone fallback for any user-founded city!
    const offsetHrs = Math.round(((city && Number(city.lng)) || 0) / 15);
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const localDate = new Date(utcMs + offsetHrs * 3600000);
    const hNum = localDate.getHours();
    const mNum = localDate.getMinutes();
    return {
      timeStr: `${String(hNum).padStart(2, '0')}:${String(mNum).padStart(2, '0')}`,
      hour: hNum,
      isNight: hNum < 6 || hNum >= 20
    };
  },

  _batchFetching: false,
  _lastBatchTs: 0,

  hydrateAllCitiesBatch() {
    if (typeof fetch === 'undefined' || typeof REMO_CITIES === 'undefined' || !Array.isArray(REMO_CITIES)) return;
    const now = Date.now();
    if (this._batchFetching || (this._lastBatchTs && now - this._lastBatchTs < 15 * 60000)) return;
    const cities = REMO_CITIES.filter((c) => c && c.id && Number.isFinite(Number(c.lat)) && Number.isFinite(Number(c.lng)));
    if (cities.length === 0) return;
    this._batchFetching = true;
    const lats = cities.map((c) => Number(c.lat).toFixed(2)).join(',');
    const lngs = cities.map((c) => Number(c.lng).toFixed(2)).join(',');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&current_weather=true`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((payload) => {
        const list = Array.isArray(payload) ? payload : (payload && payload.current_weather ? [payload] : []);
        const tsNow = Date.now();
        list.forEach((item, idx) => {
          const c = cities[idx];
          if (!c || !item || !item.current_weather) return;
          const cw = item.current_weather;
          const mapped = this.mapWmoCode(Number(cw.weathercode || 0), cw.is_day === 0);
          this._liveCache[c.id] = {
            ts: tsNow,
            tempC: Math.round(cw.temperature),
            ...mapped
          };
        });
        this._lastBatchTs = tsNow;
      })
      .catch(() => {})
      .finally(() => {
        this._batchFetching = false;
      });
  },

  maybeHydrateOnline(city) {
    if (!city || !city.id || typeof fetch === 'undefined') return;
    const cached = this._liveCache[city.id];
    if (cached && Date.now() - cached.ts < 15 * 60000) return;
    if (!this._weatherBootDeferred) {
      this._weatherBootDeferred = true;
      setTimeout(() => this.hydrateAllCitiesBatch(), 1200);
      return;
    }
    this.hydrateAllCitiesBatch();
  },

  mapWmoCode(code, isNight) {
    if (code >= 95) return { icon: '⛈️', cond_en: 'Thunderstorm', cond_fr: 'Orage Électrique', naturalStorm: true };
    if (code >= 71 && code <= 86) return { icon: '❄️', cond_en: 'Snowfall', cond_fr: 'Chute de Neige', naturalStorm: true };
    if (code >= 51 && code <= 67) return { icon: '🌧️', cond_en: 'Neon Rain', cond_fr: 'Pluie Fine', naturalStorm: true };
    if (code >= 80 && code <= 82) return { icon: '🌧️', cond_en: 'Rain Showers', cond_fr: 'Averses', naturalStorm: true };
    if (code >= 1 && code <= 3) return { icon: isNight ? '☁️' : '⛅', cond_en: 'Partly Cloudy', cond_fr: 'Nuageux', naturalStorm: false };
    if (code >= 45 && code <= 48) return { icon: '🌫️', cond_en: 'Misty Glow', cond_fr: 'Brume', naturalStorm: false };
    return { icon: isNight ? '🌙' : '☀️', cond_en: isNight ? 'Clear Night' : 'Sunny Sky', cond_fr: isNight ? 'Nuit Claire' : 'Grand Soleil', naturalStorm: false };
  },

  getCityLiveStatus(cityOrId) {
    const city = typeof cityOrId === 'string'
      ? (typeof getCityById === 'function' ? getCityById(cityOrId) : { id: cityOrId, lat: 45.5, lng: -73.5 })
      : (cityOrId || { id: 'montreal', lat: 45.5, lng: -73.5 });

    const clock = this.getLocalClock(city);
    this.maybeHydrateOnline(city);

    let tempC, icon, cond_en, cond_fr, naturalStorm;
    const live = this._liveCache[city.id];
    if (live) {
      ({ tempC, icon, cond_en, cond_fr, naturalStorm } = live);
    } else {
      // Smart deterministic offline climate + live day/night cycle
      const absLat = Math.abs(Number(city.lat) || 45);
      const month = new Date().getMonth(); // 0-11
      const northernSummer = (Number(city.lat) >= 0) ? (month >= 4 && month <= 8) : (month <= 2 || month >= 10);
      const baseTemp = Math.round(29 - absLat * 0.42 + (northernSummer ? 6 : -3) + (clock.isNight ? -4 : 3));
      let hash = 0;
      const seedStr = `${city.id}_${new Date().getDate()}_${Math.floor(clock.hour / 4)}`;
      for (let i = 0; i < seedStr.length; i++) hash = (hash * 31 + seedStr.charCodeAt(i)) % 100;

      tempC = baseTemp + ((hash % 5) - 2);
      if (hash >= 86) {
        if (tempC <= 1) {
          icon = '❄️'; cond_en = 'Snow Surge'; cond_fr = 'Neige Vive'; naturalStorm = true;
        } else {
          icon = '⛈️'; cond_en = 'Cyber Storm'; cond_fr = 'Orage Cyber'; naturalStorm = true;
        }
      } else if (hash >= 74) {
        icon = '🌧️'; cond_en = 'Light Rain'; cond_fr = 'Pluie Légère'; naturalStorm = true;
      } else if (hash >= 45) {
        icon = clock.isNight ? '☁️' : '⛅'; cond_en = 'Breezy'; cond_fr = 'Brise Douce'; naturalStorm = false;
      } else {
        icon = clock.isNight ? '🌙' : '☀️';
        cond_en = clock.isNight ? 'Starry Night' : 'Clear Sky';
        cond_fr = clock.isNight ? 'Nuit Étoilée' : 'Ciel Azur';
        naturalStorm = false;
      }
    }

    const surgeMap = (REMO_STORE.state && REMO_STORE.state.cityWeatherSurge) || {};
    const explicit = surgeMap[city.id];
    const isSurge = explicit === true ? true : explicit === false ? false : !!naturalStorm;
    if (explicit === true && !naturalStorm) {
      icon = tempC <= 0 ? '❄️' : '⛈️';
      cond_en = tempC <= 0 ? 'Snow Surge 2X' : 'Storm Surge 2X';
      cond_fr = tempC <= 0 ? 'Tempête Neige 2X' : 'Orage Bonus 2X';
    }

    return {
      cityId: city.id,
      timeStr: clock.timeStr,
      hour: clock.hour,
      isNight: clock.isNight,
      dayNightIcon: clock.isNight ? '🌙' : '☀️',
      tempC,
      icon,
      cond_en,
      cond_fr,
      isSurge
    };
  },

  toggleAdminCitySurge(cityId) {
    if (!REMO_STORE.state) return false;
    REMO_STORE.state.cityWeatherSurge = REMO_STORE.state.cityWeatherSurge || {};
    const cur = this.getCityLiveStatus(cityId).isSurge;
    REMO_STORE.state.cityWeatherSurge[cityId] = !cur;
    REMO_STORE.save(true, 'weather_surge_toggle');
    return !cur;
  }
};

function getShowcaseTimeCapsuleHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;user-select:none}
  body{margin:0;height:100vh;overflow:hidden;background:radial-gradient(circle at 50% 35%,#1e1b4b,#040714 75%);color:#fff;font-family:'Segoe UI',sans-serif}
  canvas{display:block;width:100%;height:100%;cursor:pointer}
  .hud{position:fixed;top:40px;left:12px;right:12px;display:flex;justify-content:space-between;font-weight:900;font-size:13px;pointer-events:none;text-shadow:0 2px 8px #000}
  .pill{background:rgba(15,23,42,0.82);border:1px solid #fbbf24;padding:4px 10px;border-radius:99px;color:#fde68a}
  </style></head><body>
  <div class="hud"><span class="pill">🔓 CHIȘINĂU × MONTRÉAL VAULT</span><span class="pill" id="sc">💎 TAP GEMS: 0</span></div>
  <canvas id="c"></canvas>
  <script>
  const cv=document.getElementById('c'),ctx=cv.getContext('2d');
  let W,H,pts=0,gems=[];
  function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
  function spawn(){gems.push({x:40+Math.random()*(W-80),y:H+20,vy:-1.8-Math.random()*2.2,r:20,ic:['💎','🪙','👑','🇲🇩','⚜️'][Math.floor(Math.random()*5)]})}
  for(let i=0;i<7;i++)spawn();
  cv.addEventListener('pointerdown',e=>{
    const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
    gems.forEach(g=>{if(Math.hypot(g.x-mx,g.y-my)<34){pts+=25;g.y=H+40;g.x=40+Math.random()*(W-80);document.getElementById('sc').textContent='💎 TAP GEMS: '+pts}});
  });
  function loop(){
    ctx.fillStyle='rgba(4,7,20,0.28)';ctx.fillRect(0,0,W,H);
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='900 18px sans-serif';ctx.fillStyle='#38bdf8';
    ctx.fillText('🎉 TIME-CAPSULE UNSEALED! TAP RISING TREASURES',W/2,H-24);
    ctx.font='28px serif';
    gems.forEach(g=>{g.y+=g.vy;if(g.y<-30){g.y=H+30;g.x=40+Math.random()*(W-80)}ctx.fillText(g.ic,g.x,g.y)});
    requestAnimationFrame(loop);
  }loop();
  </script></body></html>`;
}

function upgradeEcosystemState(st) {
  if (!st) return;
  if (st.settings && st.settings.happyHour2x === undefined) st.settings.happyHour2x = false;
  if (st.settings && st.settings.rewards && !st.settings.rewards.referralBonus) {
    st.settings.rewards.referralBonus = 100;
  }
  if (!st.cityWeatherSurge) {
    st.cityWeatherSurge = { chisinau: true, montreal: true };
  }
  if (!st.cityMayors) {
    st.cityMayors = {
      montreal: 'u_admin_founder',
      chisinau: 'u_elena_kiv',
      paris: 'u_lucas_par',
      tokyo: 'u_kenji_tyo'
    };
  }
  if (!Array.isArray(st.bounties)) {
    st.bounties = getDefaultBounties();
  } else {
    const defBounties = getDefaultBounties();
    const mtlDef = defBounties.find((b) => b.id === 'bty_mtl_1');
    st.bounties = st.bounties.map((b) => {
      if (b && b.id === 'bty_html_1' && b.status !== 'paid' && (!Array.isArray(b.submissions) || b.submissions.length === 0) && mtlDef) {
        return Object.assign({}, mtlDef, { createdAt: b.createdAt || mtlDef.createdAt });
      }
      return b;
    });
  }
  if (!Array.isArray(st.promoCodes)) st.promoCodes = getDefaultPromoCodes();
  if (!st.cityPortfolios) st.cityPortfolios = {};
  if (!Array.isArray(st.notifications)) st.notifications = [];
  if (!Array.isArray(st.vipShopItems) || st.vipShopItems.length === 0) {
    st.vipShopItems = getDefaultVipShopItems();
  } else {
    st.vipShopItems = sanitizeVipShopCatalog(st.vipShopItems);
  }
  if (!Array.isArray(st.vipOrders)) st.vipOrders = [];
  if (!Array.isArray(st.geoVaults) || st.geoVaults.length === 0) {
    st.geoVaults = getDefaultGeoVaults();
  } else {
    st.geoVaults.forEach((v) => {
      if (!v.tier) v.tier = (v.coinsReward >= 500 ? 'diamond' : (v.coinsReward >= 250 ? 'gold' : 'wood'));
    });
  }
  if (!Array.isArray(st.serializedCoins) || st.serializedCoins.length === 0) {
    st.serializedCoins = [
      { id: 'sc_0001', serial: '0001', coinsValue: 1000, ownerUid: 'u_admin_founder', ownerName: 'Founder Admin', mintedAt: Date.now() - 86400000, status: 'vault', note: 'Genesis Mint #0001' }
    ];
  }
  if (!Array.isArray(st.wishes) || st.wishes.length === 0) {
    st.wishes = getDefaultWishes();
  } else {
    st.wishes.forEach((w) => {
      if (w.text && (w.text.includes('Pace,') || w.text.includes('pentru Chișinău și toți'))) {
        w.text = 'Paix, prospérité et un avenir radieux pour Chișinău et tous nos concitoyens à travers le monde ! 🇲🇩✨';
      }
      if (!w.cityName && w.cityId && typeof getCityById === 'function') {
        const c = getCityById(w.cityId);
        if (c) {
          w.cityName = c.name_fr || c.name_en;
          w.cityFlag = c.flag;
        }
      }
    });
  }

  if (!Array.isArray(st.cityPredictions) || st.cityPredictions.length === 0) {
    st.cityPredictions = getDefaultCityPredictions();
  }

  const defContests = getDefaultViralContests();
  if (!st.viralContests || typeof st.viralContests !== 'object') {
    st.viralContests = defContests;
  } else {
    Object.keys(defContests).forEach((k) => {
      if (!st.viralContests[k] || typeof st.viralContests[k] !== 'object') {
        st.viralContests[k] = defContests[k];
      } else {
        st.viralContests[k] = Object.assign({}, defContests[k], st.viralContests[k]);
      }
    });
    if (st.viralContests.eurovision) {
      if (/eurovision/i.test(st.viralContests.eurovision.title_en || '')) {
        st.viralContests.eurovision.title_en = 'REMO Music Contest — 60s City Sounds & Anthems';
      }
      if (/eurovision/i.test(st.viralContests.eurovision.title_fr || '')) {
        st.viralContests.eurovision.title_fr = 'REMO Concours Musical — Sons & Hymnes 60s des Villes';
      }
    }
  }

  const defSystems = getDefaultUniqueWorldSystems();
  if (!st.worldSystems || typeof st.worldSystems !== 'object') {
    st.worldSystems = defSystems;
  } else {
    Object.keys(defSystems).forEach((k) => {
      if (!st.worldSystems[k] || typeof st.worldSystems[k] !== 'object') {
        st.worldSystems[k] = defSystems[k];
      } else {
        st.worldSystems[k] = Object.assign({}, defSystems[k], st.worldSystems[k]);
      }
    });
  }

  const defOdyssey = getDefaultRemoOdyssey();
  if (!st.remoOdyssey || typeof st.remoOdyssey !== 'object') {
    st.remoOdyssey = defOdyssey;
  } else {
    st.remoOdyssey.event2x = Boolean(st.remoOdyssey.event2x);
    st.remoOdyssey.totalRuns = Number(st.remoOdyssey.totalRuns || 0);
    if (!Array.isArray(st.remoOdyssey.leaderboard)) st.remoOdyssey.leaderboard = [];
    if (!st.remoOdyssey.cityKings || typeof st.remoOdyssey.cityKings !== 'object') st.remoOdyssey.cityKings = {};
    if (!st.remoOdyssey.deletedEntries || typeof st.remoOdyssey.deletedEntries !== 'object') st.remoOdyssey.deletedEntries = {};
    st.remoOdyssey.resetAt = Number(st.remoOdyssey.resetAt || 0);
    st.remoOdyssey.updatedAt = Number(st.remoOdyssey.updatedAt || 0);
  }
  if (st.gamesHub) {
    delete st.gamesHub;
  }

  const defSpot = getDefaultWorldSpotlight();
  if (!st.worldSpotlight || typeof st.worldSpotlight !== 'object') {
    st.worldSpotlight = defSpot;
  } else {
    if (!Array.isArray(st.worldSpotlight.queue)) st.worldSpotlight.queue = [];
    if (!st.worldSpotlight.usedDatesByUid || typeof st.worldSpotlight.usedDatesByUid !== 'object') {
      st.worldSpotlight.usedDatesByUid = {};
    }
    if (!st.worldSpotlight.dailyStarRecord || typeof st.worldSpotlight.dailyStarRecord !== 'object') {
      st.worldSpotlight.dailyStarRecord = defSpot.dailyStarRecord;
    }
  }

  // Upgrade every citizen with Referral Codes & VIP Cosmetics
  (st.users || []).forEach((u, idx) => {
    const pNum = u.passportNum || String(idx + 1).padStart(4, '0');
    if (!u.referralCode) u.referralCode = `REMO-${pNum}`;
    if (u.referralsCount === undefined) {
      u.referralsCount = u.uid === 'u_admin_founder' ? 5 : u.uid === 'u_elena_kiv' ? 3 : u.uid === 'u_lucas_par' ? 2 : 0;
    }
    if (!Array.isArray(u.ownedShopItems)) {
      if (u.uid === 'u_admin_founder') u.ownedShopItems = ['frame_gold_fire', 'title_legend'];
      else if (u.uid === 'u_elena_kiv') u.ownedShopItems = ['frame_diamond_vip', 'title_architect'];
      else u.ownedShopItems = [];
    }
    if (u.equippedFrame === undefined) {
      u.equippedFrame = u.uid === 'u_admin_founder' ? 'frame_gold_fire' : u.uid === 'u_elena_kiv' ? 'frame_diamond_vip' : '';
    }
    if (u.equippedTitleId === undefined) {
      u.equippedTitleId = u.uid === 'u_admin_founder' ? 'title_legend' : u.uid === 'u_elena_kiv' ? 'title_architect' : '';
    }
  });

  // Ensure existing HTML mini-app HUDs sit cleanly below top post badges
  (st.posts || []).forEach((p) => {
    if (p.mediaType === 'html_app' && p.htmlCode) {
      p.htmlCode = p.htmlCode.replace(/\.hud\{position:fixed;top:(10|12)px;/g, '.hud{position:fixed;top:40px;');
    }
  });

  // Ensure all demo posts (capsule and duet) are permanently stripped
  if (Array.isArray(st.posts)) {
    st.posts = st.posts.filter((p) => p && p.id !== 'post_capsule_demo_1' && p.id !== 'post_duet_demo_1');
  }

  // #5: Upgrade 1-on-1 Direct Messages & Seed an Unclaimed +50 🪙 Gift Envelope!
  st.directMessages = Array.isArray(st.directMessages) ? st.directMessages : [];
  st.directMessages.forEach((d) => {
    if (!d.toUid || d.toUid === 'peer') d.toUid = 'u_admin_founder';
    if (!d.fromUid) d.fromUid = 'u_elena_kiv';
    if ((d.id === 'dm1' || d.id === 'dm_env_demo_1') && d.read === undefined) {
      d.read = true;
    }
  });
  if (!st.directMessages.some((d) => d.id === 'dm_env_demo_1')) {
    st.directMessages.push({
      id: 'dm_env_demo_1',
      fromUid: 'u_elena_kiv',
      fromName: 'Elena KIV',
      fromCity: 'chisinau',
      toUid: 'u_admin_founder',
      text: 'Salut from Chișinău 🇲🇩! Open this Golden Envelope gift inside our private chat!',
      envelopeCoins: 50,
      envelopeClaimed: false,
      read: true,
      ts: Date.now() - 60000
    });
  }

  // #8: Seed World City Digital Bottles floating across the ocean!
  if (!Array.isArray(st.worldBottles) || st.worldBottles.length === 0) {
    st.worldBottles = [
      {
        id: 'btl_demo_tyo',
        fromUid: 'u_kenji_tyo',
        fromName: 'Kenji TYO',
        fromCityId: 'tokyo',
        toCityId: 'montreal',
        km: 10390,
        text_en: 'Greetings from Shibuya Crossing at midnight 🏯! What is the best midnight street food in your city?',
        text_fr: 'Salutations de Shibuya à minuit 🏯 ! Quel est le meilleur plat nocturne dans votre ville ?',
        bonusCoins: 25,
        isGoldenAdmin: false,
        caughtByUid: '',
        repliedByName: '',
        replyText: '',
        createdAt: Date.now() - 360000
      },
      {
        id: 'btl_demo_kiv',
        fromUid: 'u_elena_kiv',
        fromName: 'Elena KIV',
        fromCityId: 'chisinau',
        toCityId: 'paris',
        km: 1980,
        text_en: 'Sending warm vibes from Valea Morilor lake in Chișinău 🇲🇩! Tell me one secret spot in your city!',
        text_fr: 'Salutations chaleureuses du lac Valea Morilor à Chișinău 🇲🇩 ! Partagez un lieu secret de votre ville !',
        bonusCoins: 30,
        isGoldenAdmin: false,
        caughtByUid: '',
        repliedByName: '',
        replyText: '',
        createdAt: Date.now() - 180000
      },
      {
        id: 'btl_demo_founder',
        fromUid: 'u_admin_founder',
        fromName: 'Founder Admin',
        fromCityId: 'montreal',
        toCityId: 'chisinau',
        km: 7140,
        text_en: '👑 GOLDEN FOUNDER BOTTLE! Whoever catches this ocean bottle wins +100 🪙 Treasury Coins!',
        text_fr: '👑 BOUTEILLE D’OR FONDATEUR ! Celui qui pêche cette bouteille gagne +100 🪙 Pièces Royales !',
        bonusCoins: 100,
        isGoldenAdmin: true,
        caughtByUid: '',
        repliedByName: '',
        replyText: '',
        createdAt: Date.now() - 90000
      }
    ];
  }

  // 🏆 v60: Seed Weekly City Jukebox tracks (synced across citizens via live_state)
  if (!Array.isArray(st.jukeboxTracks) || st.jukeboxTracks.length === 0) {
    st.jukeboxTracks = [
      {
        id: 'jb_mtl_1',
        title: 'Midnight St-Laurent Groove',
        artist: 'Kaytranada Vibe · MTL',
        cityId: 'montreal',
        url: '',
        soundPreset: 'sunset_house',
        addedBy: 'REMO Founder',
        votes: 14,
        voters: [],
        createdAt: Date.now() - 320000
      },
      {
        id: 'jb_par_1',
        title: 'Nuit Électronique sur Seine',
        artist: 'French Touch Collective',
        cityId: 'paris',
        url: '',
        soundPreset: 'french_cafe',
        addedBy: 'Lucas_PAR',
        votes: 11,
        voters: [],
        createdAt: Date.now() - 240000
      },
      {
        id: 'jb_kiv_1',
        title: 'Chișinău Golden Horizon',
        artist: 'Carla’s & Dara Pulse',
        cityId: 'chisinau',
        url: '',
        soundPreset: 'cyber_pulse',
        addedBy: 'Elena_KIV',
        votes: 10,
        voters: [],
        createdAt: Date.now() - 180000
      },
      {
        id: 'jb_tyo_1',
        title: 'Shibuya Rain 2099',
        artist: 'Kenji Synth',
        cityId: 'tokyo',
        url: '',
        soundPreset: 'shibuya_neon',
        addedBy: 'Kenji_TYO',
        votes: 9,
        voters: [],
        createdAt: Date.now() - 120000
      }
    ];
  }
}

/* ── 4. REMO_STORE Singleton ── */
const REMO_STORE = {
  KEY: 'remo_master_state_v1',
  USER_KEY: 'remo_current_user_uid',
  FB_KEY: 'remo_firebase_config_json',
  ADMIN_MODE_KEY: 'remo_admin_godmode',
  state: null,
  fbApp: null,
  fbDb: null,
  fbAuth: null,
  deletedPostIds: null,
  deletedUserIds: null,
  deletedDuelIds: null,
  deletedAuctionIds: null,
  deletedStoryIds: null,
  cloudTotalPostsCount: null,
  cloudTotalUsersCount: null,
  _cloudPostsCountIsLowerBound: false,
  _cloudUsersCountIsLowerBound: false,
  _adminFullPostsHydrated: false,
  _adminFullUsersHydrated: false,

  init() {
    try {
      this.deletedPostIds = new Set(JSON.parse(localStorage.getItem('remo_deleted_posts') || '[]'));
    } catch (e) {
      this.deletedPostIds = new Set();
    }
    try {
      this.deletedUserIds = new Set(JSON.parse(localStorage.getItem('remo_deleted_users') || '[]'));
    } catch (e) {
      this.deletedUserIds = new Set();
    }
    try {
      this.deletedDuelIds = new Set(JSON.parse(localStorage.getItem('remo_deleted_duels') || '[]'));
    } catch (e) {
      this.deletedDuelIds = new Set();
    }
    try {
      this.deletedAuctionIds = new Set(JSON.parse(localStorage.getItem('remo_deleted_auctions') || '[]'));
    } catch (e) {
      this.deletedAuctionIds = new Set();
    }
    try {
      this.deletedStoryIds = new Set(JSON.parse(localStorage.getItem('remo_deleted_stories') || '[]'));
    } catch (e) {
      this.deletedStoryIds = new Set();
    }
    ['st_1', 'st_2', 'st_3', 'st_4'].forEach((id) => this.deletedStoryIds.add(id));
    try {
      const raw = localStorage.getItem(this.KEY);
      this.state = raw ? JSON.parse(raw) : createDefaultState();
    } catch (e) {
      this.state = createDefaultState();
    }
    if (!this.state.settings) this.state = createDefaultState();
    if (Array.isArray(this.state.auctions) && this.deletedAuctionIds && this.deletedAuctionIds.size > 0) {
      this.state.auctions = this.state.auctions.filter((a) => a && a.id && !this.deletedAuctionIds.has(a.id));
    }
    // Ensure active card auctions are preserved from dedicated local backup across refresh
    try {
      const rawAucBackup = localStorage.getItem('remo_local_auctions_backup');
      if (rawAucBackup) {
        const backupAuctions = JSON.parse(rawAucBackup);
        if (Array.isArray(backupAuctions) && backupAuctions.length > 0) {
          if (!Array.isArray(this.state.auctions) || this.state.auctions.length === 0) {
            this.state.auctions = backupAuctions.filter((a) => a && a.id && (!this.deletedAuctionIds || !this.deletedAuctionIds.has(a.id)));
          } else {
            backupAuctions.forEach((ba) => {
              if (ba && ba.id && (!this.deletedAuctionIds || !this.deletedAuctionIds.has(ba.id))) {
                const idx = this.state.auctions.findIndex((a) => a && a.id === ba.id);
                if (idx === -1) {
                  this.state.auctions.push(ba);
                } else if (Number(ba.currentBid || 0) > Number(this.state.auctions[idx].currentBid || 0)) {
                  this.state.auctions[idx] = ba;
                }
              }
            });
          }
        }
      }
    } catch (e) {}
    // Strip out deleted stories, legacy demo stories (st_1..st_4), and stories older than 24 hours (86400000 ms)
    const nowInitTs = Date.now();
    if (Array.isArray(this.state.stories)) {
      this.state.stories = this.state.stories.filter((s) =>
        s && s.id &&
        (!this.deletedStoryIds || !this.deletedStoryIds.has(s.id)) &&
        (nowInitTs - Number(s.createdAt || 0) <= 86400000)
      );
    }
    // Strip out deleted city wars / duels and legacy mock wars
    const legacyMockWarIds = new Set(['war_1', 'war_2', 'war_3']);
    if (Array.isArray(this.state.duels)) {
      this.state.duels = this.state.duels.filter((d) =>
        d && d.id && !legacyMockWarIds.has(d.id) && (!this.deletedDuelIds || !this.deletedDuelIds.has(d.id))
      );
    }
    // Restore any unsynced posts preserved in dedicated backup slot across localStorage quota overflow
    try {
      const rawUnsynced = localStorage.getItem('remo_unsynced_posts_v1');
      if (rawUnsynced) {
        const unsyncedArr = JSON.parse(rawUnsynced);
        if (Array.isArray(unsyncedArr) && unsyncedArr.length > 0) {
          this.state.posts = Array.isArray(this.state.posts) ? this.state.posts : [];
          unsyncedArr.forEach((up) => {
            if (up && up.id && !this.state.posts.some((sp) => sp && sp.id === up.id) && (!this.deletedPostIds || !this.deletedPostIds.has(up.id))) {
              this.state.posts.unshift(up);
            }
          });
        }
      }
    } catch (e) {}
    // Strip out legacy built-in mock posts from previous builds
    const legacyMockIds = new Set(['post_capsule_demo_1', 'post_duet_demo_1', 'post_html_fireworks', 'post_html_racer_kiv', 'post_1', 'post_2', 'post_3', 'post_4', 'post_duet_tokyo_paris', 'post_duet_mtl_chisinau', 'post_capsule_locked', 'post_duo_live_kiv_mtl', 'demo_1']);
    if (Array.isArray(this.state.posts)) {
      this.state.posts = this.state.posts.filter((p) =>
        p && p.id &&
        !legacyMockIds.has(p.id) &&
        !p.id.startsWith('demo_') &&
        !p.id.includes('demo') &&
        (!this.deletedPostIds || !this.deletedPostIds.has(p.id))
      );
    }
    // Strip out legacy fake citizen00XX accounts, non-active guest sessions, and deleted users from local state
    if (Array.isArray(this.state.users)) {
      const activeUid = localStorage.getItem(this.USER_KEY) || '';
      this.state.users = this.state.users.filter((u) =>
        u && u.uid &&
        !this.deletedUserIds.has(u.uid) &&
        (!this.isFakeOrGuestUser(u) || (u.uid === activeUid && u.role === 'guest' && String(u.uid).startsWith('u_guest_')))
      );
      // Restore cached avatars or bios into RAM & keep user avatars intact in localStorage
      this._avatarMemCache = this._avatarMemCache || {};
      this.state.users.forEach((u) => {
        if (u && u.uid) {
          if (!u.avatarUrl) {
            const cachedAvatar = this._avatarMemCache[u.uid] || localStorage.getItem('remo_avatar_' + u.uid);
            if (cachedAvatar) u.avatarUrl = cachedAvatar;
          } else {
            this._avatarMemCache[u.uid] = u.avatarUrl;
          }
          if (!u.bio) {
            const cachedBio = localStorage.getItem('remo_bio_' + u.uid);
            if (cachedBio) u.bio = cachedBio;
          }
        }
      });
    }
    upgradeEcosystemState(this.state);
    if (this.state && this.state.settings) {
      delete this.state.settings.adminPin;
      delete this.state.settings.adminPinHash;
    }
    this.save(false, 'init');
    this.initFirebaseIfConfigured();

    // Listen to live cross-tab broadcasts (Admin Office <-> Social Network)
    if (REMO_LIVE_BUS) {
      REMO_LIVE_BUS.onmessage = (ev) => {
        if (ev.data && ev.data.type === 'STATE_UPDATED') {
          this.reloadFromDisk();
          window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: ev.data }));
        }
      };
    }
    window.addEventListener('storage', (ev) => {
      if (ev.key === this.KEY || ev.key === 'remo_cities_override' || ev.key === this.ADMIN_MODE_KEY) {
        this.reloadFromDisk();
        window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'storage' } }));
      }
    });
  },

  isFakeOrGuestUser(u) {
    if (!u || typeof u !== 'object') return false;
    if (u.role === 'admin' || u.uid === 'u_admin_founder') return false;
    const uid = String(u.uid || '');
    const email = String(u.email || '').trim();
    const name = String(u.name || '').trim();
    const pNum = String(u.passportNum || '').trim();
    const hasRealFbAuth = Boolean(u.fbUid) || uid.startsWith('u_fb_');
    if (uid.startsWith('u_guest_') || u.role === 'guest') return true;
    if (email && /^citizen\d+@remo\.world$/i.test(email)) return true;
    if (name.startsWith('REMO Pioneer #')) return true;
    if (!hasRealFbAuth && pNum === '0000') return true;
    return false;
  },

  _getFbEmail(fbU) {
    if (!fbU) return '';
    if (fbU.email) return String(fbU.email).trim();
    if (Array.isArray(fbU.providerData)) {
      const p = fbU.providerData.find((item) => item && item.email);
      if (p && p.email) return String(p.email).trim();
    }
    return '';
  },

  _isFbUserVerified(fbU) {
    if (!fbU || !fbU.uid) return false;
    if (fbU.emailVerified === true) return true;
    if (Array.isArray(fbU.providerData)) {
      return fbU.providerData.some((p) => p && (p.providerId === 'google.com' || p.providerId === 'apple.com'));
    }
    return false;
  },

  ADMIN_EMAIL_SHA256: 'cb24179a6c34d4dcadd79214a30c61734f93795aa80fa3a50ea2fa36360c42ad',

  _sha256Hex(str) {
    const s = unescape(encodeURIComponent(String(str || '')));
    const bytes = [];
    for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
    bytes.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const rotr = (n, x) => (x >>> n) | (x << (32 - n));
    const W = new Array(64);
    for (let i = 0; i < bytes.length; i += 64) {
      for (let t = 0; t < 16; t++) {
        W[t] = ((bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3]) >>> 0;
      }
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
        const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
        const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7].map((v) => v.toString(16).padStart(8, '0')).join('');
  },

  isAdminEmail(email) {
    const norm = String(email || '').toLowerCase().trim();
    if (!norm) return false;
    return this._sha256Hex(norm) === this.ADMIN_EMAIL_SHA256;
  },

  async verifyAdminSessionOnServer(fbUser) {
    if (!fbUser || !fbUser.uid) {
      this._fbAdminClaim = false;
      this._serverVerifiedAdminUid = '';
      return false;
    }
    try {
      if (typeof fbUser.getIdTokenResult === 'function') {
        const res = await fbUser.getIdTokenResult();
        this._fbAdminClaim = Boolean(res && res.claims && res.claims.admin === true);
      }
    } catch (e) {}
    if (typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol) && typeof fetch === 'function' && typeof fbUser.getIdToken === 'function') {
      try {
        const token = await fbUser.getIdToken();
        const r = await fetch('/.netlify/functions/admin-session', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
        if (r.ok) {
          const data = await r.json().catch(() => ({}));
          if (data && data.ok && data.isAdmin === true) {
            this._serverVerifiedAdminUid = fbUser.uid;
            return true;
          }
        } else if (r.status === 401 || r.status === 403) {
          this._serverVerifiedAdminUid = '';
          return false;
        }
      } catch (e) {}
    }
    return this.isCurrentUserAdmin();
  },

  isCurrentUserAdmin() {
    const fbUser = this.fbAuth && this.fbAuth.currentUser;
    const fbEmail = this._getFbEmail(fbUser);
    if (!fbUser || fbUser.emailVerified !== true) return false;
    const hasAdminIdentity = Boolean(
      this._fbAdminClaim === true ||
      (this._serverVerifiedAdminUid && this._serverVerifiedAdminUid === fbUser.uid) ||
      (fbEmail && this.isAdminEmail(fbEmail))
    );
    if (!hasAdminIdentity) return false;
    // Prevent admin/guest split-brain if local session is currently pinned to a non-admin citizen or guest
    const uid = localStorage.getItem(this.USER_KEY) || '';
    if (uid && Array.isArray(this.state?.users)) {
      const cur = this.state.users.find((x) => x && x.uid === uid);
      if (cur && cur.fbUid && cur.fbUid !== fbUser.uid) return false;
      if (cur && cur.email && !this.isAdminEmail(cur.email) && !this.isFakeOrGuestUser(cur)) return false;
    }
    return true;
  },

  isCurrentUserBanned() {
    const u = this.getCurrentUser();
    return Boolean(u && u.banned === true && !this.isCurrentUserAdmin());
  },

  isAdminUnlocked() {
    if (!this.isCurrentUserAdmin()) return false;
    return localStorage.getItem(this.ADMIN_MODE_KEY) === '1' || sessionStorage.getItem('remo_admin_unlocked') === '1';
  },

  setAdminUnlocked(active) {
    if (active) {
      if (!this.isCurrentUserAdmin()) return false;
      localStorage.setItem(this.ADMIN_MODE_KEY, '1');
      sessionStorage.setItem('remo_admin_unlocked', '1');
    } else {
      localStorage.removeItem(this.ADMIN_MODE_KEY);
      sessionStorage.removeItem('remo_admin_unlocked');
    }
    if (REMO_LIVE_BUS) {
      REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason: 'admin_mode', ts: Date.now() });
    }
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'admin_mode' } }));
    return Boolean(active);
  },

  async callEconomyServer(action, payload = {}) {
    if (typeof window === 'undefined' || !/^https?:$/i.test(window.location.protocol) || typeof fetch !== 'function') {
      return { ok: false, fallback: true, reason: 'offline' };
    }
    const fbU = this.fbAuth && this.fbAuth.currentUser;
    if (!fbU || typeof fbU.getIdToken !== 'function') {
      return { ok: false, fallback: true, reason: 'unauthenticated' };
    }
    try {
      const token = await fbU.getIdToken();
      const res = await fetch('/.netlify/functions/remo-economy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(Object.assign({ action }, payload || {}))
      });
      const data = await res.json().catch(() => ({}));
      if (data && data.configured === false) {
        return { ok: false, fallback: true, reason: 'server_not_configured' };
      }
      if (res.ok && data && data.ok) {
        return Object.assign({ ok: true, serverVerified: true }, data);
      }
      if (res.status >= 400 && res.status < 500) {
        return Object.assign({ ok: false, fallback: false, statusCode: res.status }, data);
      }
      return { ok: false, fallback: true, reason: 'server_unavailable' };
    } catch (e) {
      return { ok: false, fallback: true, reason: 'network_error' };
    }
  },

  _checkAntiTeleport(uid, lat, lng, allowBypass = false) {
    if (allowBypass) return { ok: true };
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return { ok: false, reason: 'invalid_gps' };
    const key = 'remo_last_gps_fix_' + String(uid || 'anon');
    const now = Date.now();
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const prev = JSON.parse(raw);
        if (prev && Number.isFinite(prev.lat) && Number.isFinite(prev.lng) && Number(prev.ts) > 0) {
          const elapsedMs = Math.max(1, now - Number(prev.ts));
          const distKm = this._calcGeoDistKm(prev.lat, prev.lng, lat, lng);
          if (elapsedMs < 15000) {
            return { ok: false, reason: 'cooldown', waitSec: Math.ceil((15000 - elapsedMs) / 1000) };
          }
          const speedKmh = distKm / (elapsedMs / 3600000);
          if (distKm > 5 && speedKmh > 950) {
            return { ok: false, reason: 'anti_teleport', distanceKm: Math.round(distKm), speedKmh: Math.round(speedKmh) };
          }
        }
      }
      localStorage.setItem(key, JSON.stringify({ lat, lng, ts: now }));
    } catch (e) {}
    return { ok: true };
  },

  creditSystemCoins(targetUid, amount = 0, note = '', maxCap = 5000) {
    const u = this.state.users.find((x) => x && x.uid === targetUid);
    if (!u || u.banned) return null;
    const cap = Math.max(100, Number(maxCap || 5000));
    const val = Math.min(cap, Math.max(0, Math.round(Number(amount) || 0)));
    if (val <= 0) return u;
    u.coins = Number(u.coins || 0) + val;
    u.lifetimeCoins = Number(u.lifetimeCoins || 0) + val;
    if (note && note.trim()) {
      this.state.directMessages = this.state.directMessages || [];
      const dmObj = {
        id: 'dm_sys_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        fromUid: 'u_system_treasury',
        fromName: '👑 REMO Treasury',
        toUid: u.uid,
        text: `🪙 [+${val} REMO Coins → @${u.name}]: ${note.trim()}`,
        ts: Date.now()
      };
      this.state.directMessages.push(dmObj);
      this.syncDmToCloud(dmObj);
    }
    try { RemoAudio.play('coin'); } catch (e) {}
    this.save(true, 'system_coin_credit', { uid: u.uid, coins: u.coins });
    const curMe = this.getCurrentUser();
    if (!curMe || curMe.uid === u.uid || this.isCurrentUserAdmin()) {
      this.syncUserToCloud(u);
    } else if (this.fbDb && typeof firebase !== 'undefined') {
      // Attempt server-authoritative atomic tip first, fall back cleanly to Firestore bounded update
      this.callEconomyServer('tip_user', { toUid: u.uid, amount: val }).then((srv) => {
        if (srv && srv.ok && srv.serverVerified) return;
        if (srv && srv.fallback === false) return;
        this.fbDb.collection('remo_users').doc(u.uid).update({
          coins: Number(u.coins || 0),
          lifetimeCoins: Number(u.lifetimeCoins || u.coins || 0),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }).catch(() => {});
      });
    }
    return u;
  },

  adminAdjustUserCoins(targetUid, mode = 'add', amount = 100, note = '') {
    if (!this.isCurrentUserAdmin()) return null;
    const u = this.state.users.find((x) => x.uid === targetUid);
    if (!u) return null;
    const val = Math.max(0, Math.round(Number(amount) || 0));
    if (mode === 'set') {
      u.coins = val;
      u.lifetimeCoins = Math.max(u.lifetimeCoins || 0, val);
    } else if (mode === 'sub') {
      u.coins = Math.max(0, (u.coins || 0) - val);
    } else {
      u.coins = (u.coins || 0) + val;
      u.lifetimeCoins = (u.lifetimeCoins || 0) + val;
    }
    if (note && note.trim()) {
      this.state.directMessages = this.state.directMessages || [];
      const dmObj = {
        id: 'dm_adm_' + Date.now(),
        fromUid: 'u_admin_founder',
        fromName: '👑 REMO Treasury',
        toUid: u.uid,
        text: `🪙 [${mode === 'sub' ? '-' : mode === 'set' ? '=' : '+'}${val} REMO Coins → @${u.name}]: ${note.trim()}`,
        ts: Date.now()
      };
      this.state.directMessages.push(dmObj);
      this.syncDmToCloud(dmObj);
    }
    RemoAudio.play('coin');
    this.save(true, 'admin_coin_transfer', { uid: u.uid, coins: u.coins });
    this.syncUserToCloud(u);
    return u;
  },

  getCityMayor(cityId) {
    if (!cityId || !this.state.cityMayors) return null;
    const mayorUid = this.state.cityMayors[cityId];
    if (mayorUid) {
      const explicit = this.state.users.find((u) => u.uid === mayorUid && !u.banned);
      if (explicit) return explicit;
    }
    // Dynamic auto-mayor: richest verified citizen of that city!
    const candidates = (this.state.users || [])
      .filter((u) => u && u.homeCity === cityId && !u.banned && !this.isFakeOrGuestUser(u))
      .sort((a, b) => (b.lifetimeCoins || b.coins || 0) - (a.lifetimeCoins || a.coins || 0));
    return candidates[0] || null;
  },

  setCityMayor(cityId, uid) {
    this.state.cityMayors = this.state.cityMayors || {};
    if (!uid) delete this.state.cityMayors[cityId];
    else this.state.cityMayors[cityId] = uid;
    this.save(true, 'mayor_updated');
  },

  getCitySharePrice(cityId) {
    const score = (this.state.cityScores && this.state.cityScores[cityId]) || 1500;
    return Math.max(25, Math.round(score / 25));
  },

  reloadFromDisk() {
    try {
      try {
        this.deletedDuelIds = new Set(JSON.parse(localStorage.getItem('remo_deleted_duels') || '[]'));
      } catch (e) {}
      try {
        this.deletedAuctionIds = new Set(JSON.parse(localStorage.getItem('remo_deleted_auctions') || '[]'));
      } catch (e) {}
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        const diskState = JSON.parse(raw);
        if (diskState && typeof diskState === 'object') {
          if (Array.isArray(diskState.auctions) && this.deletedAuctionIds && this.deletedAuctionIds.size > 0) {
            diskState.auctions = diskState.auctions.filter((a) => a && a.id && !this.deletedAuctionIds.has(a.id));
          }
          // Never discard newer in-memory auctions when reloading from disk
          const memAuctions = this.state.auctions || [];
          if (Array.isArray(diskState.auctions)) {
            memAuctions.forEach((ma) => {
              if (ma && ma.id && !diskState.auctions.some((da) => da.id === ma.id) && (!this.deletedAuctionIds || !this.deletedAuctionIds.has(ma.id))) {
                diskState.auctions.unshift(ma);
              }
            });
          }
          // Never discard newer or already-paginated in-memory posts when reloading from disk
          const memPosts = this.state.posts || [];
          if (Array.isArray(diskState.posts)) {
            const diskPostIds = new Set(diskState.posts.map((dp) => dp && dp.id).filter(Boolean));
            memPosts.forEach((mp) => {
              if (mp && mp.id && !diskPostIds.has(mp.id)) {
                diskState.posts.push(mp);
                diskPostIds.add(mp.id);
              }
            });
            diskState.posts = diskState.posts.filter((p) =>
              p && p.id &&
              (!this.deletedPostIds || !this.deletedPostIds.has(p.id)) &&
              !p.id.startsWith('demo') &&
              !p.id.includes('demo')
            );
            const nowReloadTs = Date.now();
            const isBoostReload = (p) => {
              if (!p || !p.boosted) return 0;
              if (p.boostedUntil && nowReloadTs < Number(p.boostedUntil)) return 1;
              if (!p.boostedUntil && p.createdAt && (nowReloadTs - Number(p.createdAt) < 86400000)) return 1;
              return 0;
            };
            diskState.posts.sort((a, b) => {
              const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
              if (pinDiff !== 0) return pinDiff;
              const bBoost = isBoostReload(b);
              const aBoost = isBoostReload(a);
              if (bBoost !== aBoost) return bBoost - aBoost;
              if (bBoost && aBoost) {
                return Number(b.boostedAt || b.createdAt || 0) - Number(a.boostedAt || a.createdAt || 0);
              }
              return (b.createdAt || 0) - (a.createdAt || 0);
            });
          } else {
            diskState.posts = memPosts.filter((p) =>
              p && p.id &&
              (!this.deletedPostIds || !this.deletedPostIds.has(p.id)) &&
              !p.id.startsWith('demo') &&
              !p.id.includes('demo')
            );
          }
          if (Array.isArray(diskState.duels)) {
            diskState.duels = diskState.duels.filter((d) =>
              d && d.id && (!this.deletedDuelIds || !this.deletedDuelIds.has(d.id))
            );
          }
          if (Array.isArray(diskState.users)) {
            const activeUid = localStorage.getItem(this.USER_KEY) || '';
            const diskUserIds = new Set(diskState.users.map((du) => du && du.uid).filter(Boolean));
            (this.state.users || []).forEach((mu) => {
              if (mu && mu.uid && !diskUserIds.has(mu.uid) && (!this.deletedUserIds || !this.deletedUserIds.has(mu.uid))) {
                if (!this.isFakeOrGuestUser(mu) || (mu.uid === activeUid && mu.role === 'guest' && String(mu.uid).startsWith('u_guest_'))) {
                  diskState.users.push(mu);
                  diskUserIds.add(mu.uid);
                }
              }
            });
            diskState.users = diskState.users.filter((u) =>
              u && u.uid &&
              (!this.deletedUserIds || !this.deletedUserIds.has(u.uid)) &&
              (!this.isFakeOrGuestUser(u) || (u.uid === activeUid && u.role === 'guest' && String(u.uid).startsWith('u_guest_')))
            );
          }
          this.state = diskState;
          this._pruneOdysseyWithTombstones(this.ensureRemoOdyssey());
          if (!Array.isArray(this.state.vipShopItems) || this.state.vipShopItems.length === 0) {
            this.state.vipShopItems = getDefaultVipShopItems();
          }
          if (!Array.isArray(this.state.vipOrders)) {
            this.state.vipOrders = [];
          }
        }
      }
    } catch (e) {}
  },

  _prunePostsForLocalSave(maxPosts = 80, stripHeavySyncedMedia = false) {
    const rawPosts = Array.isArray(this.state.posts) ? this.state.posts : [];
    const unsynced = rawPosts.filter((p) => p && (p._cloudSyncPending || p._cloudSyncError));
    let selected = rawPosts.slice(0, maxPosts);
    unsynced.forEach((up) => {
      if (up && up.id && !selected.some((sp) => sp && sp.id === up.id)) {
        if (selected.length >= maxPosts && selected.length > 0) selected.pop();
        selected.unshift(up);
      }
    });
    if (!stripHeavySyncedMedia) return selected;
    return selected.map((p) => {
      if (!p || p._cloudSyncPending || p._cloudSyncError) return p;
      const copy = Object.assign({}, p);
      if (typeof copy.mediaUrl === 'string' && copy.mediaUrl.startsWith('data:') && copy.mediaUrl.length > 24000) {
        copy.mediaUrl = '';
      }
      if (Array.isArray(copy.mediaUrls)) {
        copy.mediaUrls = copy.mediaUrls.map((u) => (typeof u === 'string' && u.startsWith('data:') && u.length > 24000) ? '' : u);
      }
      if (typeof copy.htmlCode === 'string' && copy.htmlCode.length > 24000) {
        copy.htmlCode = '';
      }
      if (typeof copy.vaultPayload === 'string' && copy.vaultPayload.length > 24000) {
        copy.vaultPayload = '';
      }
      if (copy.versus) {
        const v = Object.assign({}, copy.versus);
        if (typeof v.leftMedia === 'string' && v.leftMedia.startsWith('data:') && v.leftMedia.length > 24000) v.leftMedia = '';
        if (typeof v.rightMedia === 'string' && v.rightMedia.startsWith('data:') && v.rightMedia.length > 24000) v.rightMedia = '';
        copy.versus = v;
      }
      return copy;
    });
  },

  _flushLocalSave() {
    try {
      const toPersist = Object.assign({}, this.state);
      toPersist.posts = this._prunePostsForLocalSave(80, true);
      localStorage.setItem(this.KEY, JSON.stringify(toPersist));
    } catch (e) {
      console.warn('LocalStorage quota limit reached, trimming stale local cache (preserving recent & unsynced posts):', e);
      // Evict only stale third-party oversized base64 avatar keys (> 48 KB), NEVER current user or Admin avatar
      try {
        const curUidKeep = localStorage.getItem(this.USER_KEY) || '';
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && k.startsWith('remo_avatar_') && k !== ('remo_avatar_' + curUidKeep) && k !== 'remo_avatar_u_admin_founder') {
            const val = localStorage.getItem(k);
            if (val && val.length > 48000) localStorage.removeItem(k);
          }
        }
      } catch (eAv) {}
      try {
        // First retry: trim post count to 12 WITHOUT stripping any photo mediaUrl
        const pruned = Object.assign({}, this.state);
        pruned.posts = this._prunePostsForLocalSave(12, false);
        if (Array.isArray(pruned.notifications) && pruned.notifications.length > 20) {
          pruned.notifications = pruned.notifications.slice(0, 20);
        }
        if (Array.isArray(pruned.directMessages) && pruned.directMessages.length > 30) {
          pruned.directMessages = pruned.directMessages.slice(-30);
        }
        if (Array.isArray(pruned.auctions)) {
          pruned.auctions = pruned.auctions.map((a) => this.sanitizeAuctionItem(a)).filter(Boolean).slice(0, 10);
        }
        localStorage.setItem(this.KEY, JSON.stringify(pruned));
      } catch (e2) {
        try {
          // Second retry: strip heavy base64 data URLs beyond top-3 & unsynced posts
          const stripped = Object.assign({}, this.state);
          stripped.posts = this._prunePostsForLocalSave(12, true);
          stripped.notifications = [];
          stripped.directMessages = [];
          localStorage.setItem(this.KEY, JSON.stringify(stripped));
        } catch (e3) {
          try {
            // Last-resort safety net: persist unsynced posts so nothing vanishes on refresh
            const unsyncedOnly = (this.state.posts || []).filter((p) => p && (p._cloudSyncPending || p._cloudSyncError)).slice(0, 8);
            localStorage.setItem('remo_unsynced_posts_v1', JSON.stringify(unsyncedOnly));
          } catch (e4) {}
        }
      }
    }
  },

  save(broadcast = true, reason = 'update', payload = null) {
    const isSyncOnly = reason && reason.startsWith('cloud_');
    if (isSyncOnly) {
      if (this._saveDebounce) clearTimeout(this._saveDebounce);
      this._saveDebounce = setTimeout(() => { this._flushLocalSave(); }, 350);
    } else {
      if (this._saveDebounce) {
        clearTimeout(this._saveDebounce);
        this._saveDebounce = null;
      }
      this._flushLocalSave();
    }
    if (reason && (reason.startsWith('auction') || reason === 'update')) {
      this.backupAuctionsToStorage();
    }
    if (reason === 'card_minted' && payload && payload.id && this.fbDb && typeof this.syncCardToCloud === 'function') {
      this.syncCardToCloud(payload);
    }
    const isNonWritableSyncReason = !reason || reason === 'init' || reason === 'private_email_sync' || reason.startsWith('cloud_');
    if (this.fbDb && !isNonWritableSyncReason) {
      this.syncToFirestore(reason);
    }
    if (broadcast && REMO_LIVE_BUS) {
      REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason, payload, ts: Date.now() });
    }
    if (broadcast) {
      window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason, payload } }));
    }
  },

  nextSerial() {
    this.state.serialCounter = (this.state.serialCounter || 14) + 1;
    return String(this.state.serialCounter).padStart(4, '0');
  },

  /* ── Current Citizen, Cosmetics & Viral Referral Engine ── */
  getCurrentUser() {
    let uid = localStorage.getItem(this.USER_KEY);
    // Recover cleanly if USER_KEY was ever stored as JSON instead of plain UID string
    if (uid && uid.charAt(0) === '{') {
      try {
        const parsed = JSON.parse(uid);
        if (parsed && parsed.uid) {
          uid = String(parsed.uid);
          localStorage.setItem(this.USER_KEY, uid);
        } else {
          uid = '';
          localStorage.removeItem(this.USER_KEY);
        }
      } catch (e) {
        uid = '';
        localStorage.removeItem(this.USER_KEY);
      }
    }

    let u = uid ? (this.state.users || []).find((x) => x && x.uid === uid) || null : null;
    const fbU = this.fbAuth && this.fbAuth.currentUser;
    const fbVerified = this._isFbUserVerified(fbU);

    // Self-heal session mismatch between Firebase Auth and local USER_KEY
    if (fbU && fbVerified) {
      const fbEmail = this._getFbEmail(fbU).toLowerCase().trim();
      const isAdminFb = Boolean(fbU.emailVerified === true && (this._fbAdminClaim === true || this.isAdminEmail(fbEmail)));
      const expectedFbUid = 'u_fb_' + fbU.uid;
      const hasPrimaryFounder = isAdminFb && (this.state.users || []).some((x) => x && x.uid === 'u_admin_founder');
      const needsSwitch = !u ||
        this.isFakeOrGuestUser(u) ||
        (hasPrimaryFounder && u.uid !== 'u_admin_founder') ||
        (u.fbUid && u.fbUid !== fbU.uid) ||
        (!u.fbUid && u.uid !== expectedFbUid && u.uid !== 'u_admin_founder') ||
        (u.email && fbEmail && u.email.toLowerCase().trim() !== fbEmail);
      if (needsSwitch) {
        let match = null;
        if (isAdminFb) {
          match = (this.state.users || []).find((x) => x && x.uid === 'u_admin_founder') ||
            (this.state.users || []).filter((x) => x && x.email && this.isAdminEmail(x.email))
              .sort((a, b) => Number(b.coins || 0) - Number(a.coins || 0))[0] || null;
        }
        if (!match) {
          match = (this.state.users || []).find((x) => x && x.uid === expectedFbUid) ||
            (this.state.users || []).find((x) => x && x.fbUid === fbU.uid) ||
            (this.state.users || []).find((x) => x && fbEmail && x.email && x.email.toLowerCase().trim() === fbEmail);
        }
        if (match) {
          if (fbEmail && (!match.email || /^citizen\d+@remo\.world$/i.test(match.email))) match.email = this._getFbEmail(fbU);
          if (!match.fbUid || isAdminFb) match.fbUid = fbU.uid;
          match.emailVerified = true;
          if (!match.role || match.role === 'guest' || isAdminFb) {
            match.role = isAdminFb ? 'admin' : 'citizen';
          }
          localStorage.setItem(this.USER_KEY, match.uid);
          u = match;
        }
      } else if (u) {
        if (fbEmail && (!u.email || /^citizen\d+@remo\.world$/i.test(u.email))) u.email = this._getFbEmail(fbU);
        if (!u.fbUid || isAdminFb) u.fbUid = fbU.uid;
        u.emailVerified = true;
      }
    } else if (this.fbAuth && !fbU && u && (u.uid === 'u_admin_founder' || (this._fbAuthResolved && (u.uid.startsWith('u_fb_') || Boolean(u.fbUid))))) {
      // Never impersonate Founder Admin or stale Firebase-linked profile when Firebase Auth is definitively signed out
      localStorage.removeItem(this.USER_KEY);
      u = null;
    }

    if (!u) return null;
    if (!u.avatarUrl) {
      const cachedAvatar = (this._avatarMemCache && this._avatarMemCache[u.uid]) || localStorage.getItem('remo_avatar_' + u.uid);
      if (cachedAvatar) u.avatarUrl = cachedAvatar;
    }
    return u;
  },

  getUserAvatar(uidOrName) {
    if (!uidOrName) return '';
    const clean = String(uidOrName).trim().toLowerCase();
    const u = (this.state.users || []).find((x) =>
      x && ((x.uid && x.uid.toLowerCase() === clean) || (x.name && x.name.toLowerCase() === clean))
    );
    if (u && u.avatarUrl) return u.avatarUrl;
    if (u && u.uid) {
      const cached = localStorage.getItem('remo_avatar_' + u.uid);
      if (cached) {
        u.avatarUrl = cached;
        return cached;
      }
    }
    const curU = this.getCurrentUser();
    if (curU && (curU.uid.toLowerCase() === clean || (curU.name && curU.name.toLowerCase() === clean))) {
      if (curU.avatarUrl) return curU.avatarUrl;
      const cached = localStorage.getItem('remo_avatar_' + curU.uid);
      if (cached) {
        curU.avatarUrl = cached;
        return cached;
      }
    }
    return '';
  },

  getUserCosmetics(uid) {
    const u = uid ? (this.state.users || []).find((x) => x.uid === uid) : null;
    if (!u) return { frameClass: '', title_en: '', title_fr: '' };
    const shop = this.state.vipShopItems || [];
    const frObj = u.equippedFrame ? shop.find((i) => i.id === u.equippedFrame) : null;
    const tiObj = u.equippedTitleId ? shop.find((i) => i.id === u.equippedTitleId) : null;
    return {
      frameClass: frObj && frObj.cssClass ? frObj.cssClass : '',
      title_en: tiObj ? (tiObj.badge_en || tiObj.name_en) : '',
      title_fr: tiObj ? (tiObj.badge_fr || tiObj.name_fr) : ''
    };
  },

  redeemReferralCode(claimerUid, rawCode) {
    if (!claimerUid || !rawCode) return { ok: false, reason: 'empty' };
    const clean = String(rawCode).trim().toUpperCase();
    const claimer = (this.state.users || []).find((u) => u && u.uid === claimerUid);
    if (!claimer) return { ok: false, reason: 'no_user' };
    if (this.isFakeOrGuestUser(claimer)) {
      try { localStorage.setItem('remo_pending_ref', clean); } catch (e) {}
      return { ok: false, reason: 'pending_auth' };
    }
    if (claimer.referredBy) return { ok: false, reason: 'already_claimed' };

    const inviter = (this.state.users || []).find((u) =>
      u && !this.isFakeOrGuestUser(u) && (
        (u.referralCode && u.referralCode.toUpperCase() === clean) ||
        (`PASS${u.passportNum}` === clean) ||
        (`REMO-${u.passportNum}` === clean)
      )
    );
    if (!inviter) return { ok: false, reason: 'invalid' };
    if (inviter.uid === claimer.uid) return { ok: false, reason: 'self' };

    const bonus = (this.state.settings.rewards && this.state.settings.rewards.referralBonus) || 100;
    const warBonusPts = 150;
    claimer.referredBy = inviter.referralCode || `REMO-${inviter.passportNum}`;
    claimer.coins = (claimer.coins || 0) + bonus;
    claimer.lifetimeCoins = (claimer.lifetimeCoins || 0) + bonus;

    inviter.referralsCount = (inviter.referralsCount || 0) + 1;
    inviter.coins = (inviter.coins || 0) + bonus;
    inviter.lifetimeCoins = (inviter.lifetimeCoins || 0) + bonus;
    if (inviter.homeCity) {
      this.addCityScore(inviter.homeCity, warBonusPts);
    }

    this.state.directMessages = this.state.directMessages || [];
    const dmObj = {
      id: 'dm_ref_' + Date.now(),
      fromUid: claimer.uid,
      fromName: `🤝 @${claimer.name || 'Citizen'}`,
      toUid: inviter.uid,
      text: `🎉 Referral Bonus Activated! Both @${inviter.name} and @${claimer.name} earned +${bonus} 🪙 REMO Coins & +${warBonusPts} City War PTS!`,
      ts: Date.now()
    };
    this.state.directMessages.push(dmObj);
    if (typeof this.syncUserToCloud === 'function') {
      this.syncUserToCloud(claimer);
      if (this.isCurrentUserAdmin() || inviter.uid === claimer.uid) {
        this.syncUserToCloud(inviter);
      } else if (this.fbDb && this.fbAuth && this.fbAuth.currentUser) {
        const serverTs = (typeof firebase !== 'undefined' && firebase && firebase.firestore && firebase.firestore.FieldValue)
          ? firebase.firestore.FieldValue.serverTimestamp()
          : Date.now();
        this.fbDb.collection('remo_users').doc(inviter.uid).update({
          coins: Number(inviter.coins || 0),
          lifetimeCoins: Number(inviter.lifetimeCoins || inviter.coins || 0),
          updatedAt: serverTs
        }).catch(() => {});
      }
    }
    if (typeof this.syncDmToCloud === 'function') {
      this.syncDmToCloud(dmObj);
    }
    RemoAudio.play('fanfare');
    this.save(true, 'referral_claimed', { inviter: inviter.name, claimer: claimer.name, bonus, warBonusPts });
    return { ok: true, inviter, claimer, bonus, warBonusPts };
  },

  ensureGuestOrCitizen(name, email, homeCity = 'montreal', isAdmin = false, fbUid = '') {
    // 1. If caller asks for current/guest session without specifying email/fbUid, check active Firebase user first
    if (!email && !fbUid) {
      const cur = this.getCurrentUser();
      if (cur && (!this.isFakeOrGuestUser(cur) || !(this.fbAuth && this.fbAuth.currentUser && this._isFbUserVerified(this.fbAuth.currentUser)))) {
        if (cur.uid === 'u_admin_founder' && !this.isCurrentUserAdmin()) {
          localStorage.removeItem(this.USER_KEY);
        } else {
          return cur;
        }
      }
      // If Firebase Auth already has a verified signed-in user, hydrate them instead of creating a Guest!
      const curFb = this.fbAuth && this.fbAuth.currentUser;
      if (curFb && this._isFbUserVerified(curFb)) {
        const fbEmail = this._getFbEmail(curFb);
        const isFbAdmin = Boolean(curFb.emailVerified === true && (this._fbAdminClaim === true || this.isAdminEmail(fbEmail)));
        return this.ensureGuestOrCitizen(curFb.displayName || (isFbAdmin ? 'REMO Founder' : 'Citizen'), fbEmail, homeCity, isFbAdmin, curFb.uid);
      }
      // Never fallback to this.state.users[0]! Create an isolated Guest Explorer session
      const guestUid = 'u_guest_' + Math.random().toString(36).slice(2, 9);
      const guestName = (name && name !== 'REMO Founder' && name !== 'Admin Founder') ? name : 'Guest Explorer';
      const guestUser = {
        uid: guestUid,
        fbUid: '',
        name: guestName,
        email: '',
        role: 'guest',
        verified: false,
        emailVerified: false,
        termsAcceptedAt: 0,
        homeCity: homeCity || 'montreal',
        passportNum: '0000',
        referralCode: '',
        referralsCount: 0,
        referredBy: '',
        ownedShopItems: [],
        equippedFrame: '',
        equippedTitleId: '',
        coins: 0,
        lifetimeCoins: 0,
        streak: 1,
        lastStreakClaimDate: '',
        following: [],
        joinedAt: Date.now(),
        lastSeenAt: Date.now(),
        bio: 'Visiting REMO World',
        avatarBg: '#38bdf8'
      };
      localStorage.setItem(this.USER_KEY, guestUid);
      if (!Array.isArray(this.state.users)) this.state.users = [];
      this.state.users.push(guestUser);
      return guestUser;
    }

    const cleanEmail = email ? String(email).trim() : '';
    const curFb = this.fbAuth && this.fbAuth.currentUser;
    const matchesVerifiedFbAdmin = Boolean(
      curFb && curFb.emailVerified === true &&
      (this._fbAdminClaim === true || this.isAdminEmail(this._getFbEmail(curFb))) &&
      (!fbUid || curFb.uid === fbUid)
    );
    const isAdminTarget = Boolean(
      ((cleanEmail && this.isAdminEmail(cleanEmail)) || this._fbAdminClaim === true) &&
      (isAdmin || matchesVerifiedFbAdmin)
    );

    if (!Array.isArray(this.state.users)) this.state.users = [];
    let u = null;
    if (isAdminTarget) {
      u = this.state.users.find((x) => x && x.uid === 'u_admin_founder') ||
        this.state.users.filter((x) => x && x.email && this.isAdminEmail(x.email))
          .sort((a, b) => Number(b.coins || 0) - Number(a.coins || 0))[0] || null;
    }
    if (!u && fbUid) {
      u = this.state.users.find((x) => x && x.uid === ('u_fb_' + fbUid)) ||
        this.state.users.find((x) => x && x.fbUid === fbUid) || null;
    }
    if (!u && cleanEmail) {
      u = this.state.users.find((x) => x && x.email && x.email.toLowerCase().trim() === cleanEmail.toLowerCase() && (!fbUid || !x.fbUid || x.fbUid === fbUid)) || null;
    }

    // Reconcile accidental low-balance duplicate Admin account (e.g. u_fb_<uid>) into primary u_admin_founder
    if (isAdminTarget && u && u.uid === 'u_admin_founder' && fbUid) {
      const dupUid = 'u_fb_' + fbUid;
      const dup = this.state.users.find((x) => x && x.uid === dupUid && x.uid !== 'u_admin_founder');
      if (dup && dup.passportNum !== '0001' && Number(u.coins || 0) >= Number(dup.coins || 0)) {
        if (!u.avatarUrl && dup.avatarUrl) u.avatarUrl = dup.avatarUrl;
        if (Array.isArray(this.state.droppedCardsPool)) {
          this.state.droppedCardsPool.forEach((c) => {
            if (c && c.ownerUid === dupUid) {
              c.ownerUid = 'u_admin_founder';
              c.ownerName = u.name || 'REMO Founder';
            }
          });
        }
        if (Array.isArray(dup.cards) && dup.cards.length > 0) {
          u.cards = Array.isArray(u.cards) ? u.cards : [];
          dup.cards.forEach((dc) => {
            if (dc && dc.id && !u.cards.some((uc) => uc && uc.id === dc.id)) {
              u.cards.push(Object.assign({}, dc, { ownerUid: 'u_admin_founder' }));
            }
          });
        }
        this._suppressedDuplicateUids = this._suppressedDuplicateUids || new Set();
        this._suppressedDuplicateUids.add(dupUid);
        this.state.users = this.state.users.filter((x) => x && x.uid !== dupUid);
        if (this.fbDb && matchesVerifiedFbAdmin) {
          this.fbDb.collection('remo_users').doc(dupUid).delete().catch(() => {});
        }
      }
    }

    if (!u) {
      if (!cleanEmail && !fbUid) {
        return null;
      }
      const usedPassports = new Set(
        (this.state.users || []).map((x) => x && String(x.passportNum || '').trim()).filter(Boolean)
      );
      const usedRefs = new Set(
        (this.state.users || []).map((x) => x && String(x.referralCode || '').trim().toUpperCase()).filter(Boolean)
      );
      let nextIdx = (this.state.users || []).filter((x) => !this.isFakeOrGuestUser(x)).length + 1;
      let pNum = String(nextIdx).padStart(4, '0');
      while (usedPassports.has(pNum) || usedRefs.has(`REMO-${pNum}`)) {
        nextIdx += 1;
        pNum = String(nextIdx).padStart(4, '0');
      }
      const bonus = this.state.settings?.rewards?.signupBonus || 150;
      const finalEmail = cleanEmail || (fbUid ? `user_${fbUid.slice(0, 8)}@gmail.com` : '');
      const guestSession = (this.state.users || []).find((x) => x && x.uid && String(x.uid).startsWith('u_guest_'));
      const savedPickedCity = (() => {
        try { return localStorage.getItem('remo_user_picked_city') || ''; } catch (e) { return ''; }
      })();
      const effHomeCity = (homeCity && homeCity !== 'montreal')
        ? homeCity
        : (savedPickedCity || (guestSession && guestSession.homeCity) || homeCity || 'montreal');
      const guestExtraCoins = guestSession ? Math.max(0, Number(guestSession.coins || 0)) : 0;
      const startCoins = Math.min(250, bonus + guestExtraCoins);

      u = {
        uid: fbUid ? ('u_fb_' + fbUid) : ('u_' + Date.now().toString(36)),
        fbUid: fbUid || '',
        name: (name && name !== 'REMO Pioneer') ? name : ((guestSession && guestSession.name && guestSession.name !== 'Guest Explorer' && guestSession.name !== 'REMO Citizen') ? guestSession.name : ('Citizen #' + pNum)),
        email: finalEmail,
        role: isAdminTarget ? 'admin' : 'citizen',
        verified: true,
        emailVerified: Boolean(fbUid || (finalEmail && !finalEmail.includes('citizen') && !finalEmail.includes('pioneer'))),
        termsAcceptedAt: Date.now(),
        termsVersion: '1.0',
        homeCity: effHomeCity,
        passportNum: pNum,
        referralCode: `REMO-${pNum}`,
        referralsCount: 0,
        referredBy: '',
        ownedShopItems: [],
        equippedFrame: '',
        equippedTitleId: '',
        coins: startCoins,
        lifetimeCoins: startCoins,
        streak: 1,
        lastStreakClaimDate: '',
        following: [],
        joinedAt: Date.now(),
        lastSeenAt: Date.now(),
        visas: [effHomeCity],
        avatarColor: '#6366f1'
      };
      if (guestSession && Array.isArray(guestSession.cards) && guestSession.cards.length > 0) {
        u.cards = guestSession.cards.map((gc) => Object.assign({}, gc, { ownerUid: u.uid, ownerName: u.name }));
        if (Array.isArray(this.state.droppedCardsPool)) {
          this.state.droppedCardsPool.forEach((dc) => {
            if (dc && dc.ownerUid === guestSession.uid) {
              dc.ownerUid = u.uid;
              dc.ownerName = u.name;
            }
          });
        }
      }
      this.state.users.push(u);
      if (!u.cards || u.cards.length === 0) {
        this.mintCardForUser(u.uid, effHomeCity, 'Rare', false);
      }
    } else {
      if (name && name !== 'REMO Pioneer' && (!u.name || u.name === 'Citizen' || u.name.startsWith('Citizen #') || u.name === 'REMO Pioneer')) {
        u.name = name;
      }
      if (cleanEmail && (!u.email || /^citizen\d+@remo\.world$/i.test(u.email))) {
        u.email = cleanEmail;
      }
      if (fbUid && (!u.fbUid || isAdminTarget)) u.fbUid = fbUid;
      u.emailVerified = true;
      u.verified = true;
      if (!u.role || u.role === 'guest' || isAdminTarget) {
        u.role = isAdminTarget ? 'admin' : 'citizen';
      }
    }

    // Evict any leftover temporary guest sessions once authenticated as a real citizen
    this.state.users = (this.state.users || []).filter((x) => x && (x.uid === u.uid || !this.isFakeOrGuestUser(x)));
    localStorage.setItem(this.USER_KEY, u.uid);
    if (u && ((u.email && this.isAdminEmail(u.email)) || this._fbAdminClaim === true) && matchesVerifiedFbAdmin) {
      u.role = 'admin';
      this.setAdminUnlocked(true);
    } else {
      if (u && u.role === 'admin' && !this._fbAdminClaim && (!u.email || !this.isAdminEmail(u.email))) {
        u.role = 'citizen';
      }
      this.setAdminUnlocked(false);
    }
    // Auto-apply pending URL Referral Code (?ref=...) if present!
    const pendingRef = localStorage.getItem('remo_pending_ref');
    if (pendingRef && !u.referredBy) {
      const refRes = this.redeemReferralCode(u.uid, pendingRef);
      if (refRes && (refRes.ok || refRes.reason === 'already_claimed' || refRes.reason === 'self')) {
        localStorage.removeItem('remo_pending_ref');
      }
    }
    this.save(true, 'auth');
    if (u.email && !/^citizen\d+@remo\.world$/i.test(u.email)) {
      this.syncUserToCloud(u);
      this.pingMyPresence(true);
    }
    return u;
  },

  syncUserToCloud(user) {
    if (!this.fbDb || !user || !user.uid || this.isFakeOrGuestUser(user)) return;
    try {
      const isAdm = this.isCurrentUserAdmin();
      const fbUid = user.fbUid || (this.fbAuth && this.fbAuth.currentUser ? this.fbAuth.currentUser.uid : '');
      const compactCards = Array.isArray(user.cards)
        ? user.cards.filter(Boolean).slice(0, 60).map((c) => {
            const cc = Object.assign({}, c);
            if (typeof cc.customPhotoDataUrl === 'string' && cc.customPhotoDataUrl.startsWith('data:') && cc.customPhotoDataUrl.length > 40000) {
              cc.customPhotoDataUrl = '';
            }
            return cc;
          })
        : undefined;
      const serverTs = (typeof firebase !== 'undefined' && firebase && firebase.firestore && firebase.firestore.FieldValue)
        ? firebase.firestore.FieldValue.serverTimestamp()
        : Date.now();
      const cleanUser = {
        uid: user.uid,
        fbUid: fbUid || '',
        name: user.name || 'Citizen',
        avatarUrl: user.avatarUrl || (this._avatarMemCache && this._avatarMemCache[user.uid]) || localStorage.getItem('remo_avatar_' + user.uid) || '',
        bio: user.bio || localStorage.getItem('remo_bio_' + user.uid) || '',
        homeCity: user.homeCity || 'montreal',
        passportNum: user.passportNum || '0000',
        referralCode: user.referralCode || `REMO-${user.passportNum}`,
        referralsCount: Number(user.referralsCount || 0),
        referredBy: user.referredBy || '',
        coins: Number(user.coins || 0),
        lifetimeCoins: Number(user.lifetimeCoins || user.coins || 0),
        streak: Number(user.streak || 1),
        lastStreakClaimDate: user.lastStreakClaimDate || '',
        following: Array.isArray(user.following) ? user.following : [],
        joinedAt: Number(user.joinedAt || 0),
        lastSeenAt: Number(user.lastSeenAt || Date.now()),
        visas: Array.isArray(user.visas) ? user.visas : [user.homeCity || 'montreal'],
        equippedFrame: user.equippedFrame || '',
        equippedTitleId: user.equippedTitleId || '',
        lastPhotoCardMintMonth: user.lastPhotoCardMintMonth || '',
        updatedAt: serverTs
      };
      this._lastCloudCoinsMap = this._lastCloudCoinsMap || Object.create(null);
      const prevCloudCoins = Number(this._lastCloudCoinsMap[cleanUser.uid] ?? -1);
      if (cleanUser.coins > prevCloudCoins) {
        cleanUser.lastCoinWriteAt = serverTs;
        this._lastCloudCoinsMap[cleanUser.uid] = cleanUser.coins;
      }
      if (compactCards !== undefined) cleanUser.cards = compactCards;
      if (isAdm) {
        cleanUser.role = user.role || 'citizen';
        cleanUser.verified = Boolean(user.verified);
        cleanUser.banned = Boolean(user.banned);
      } else if (!user.banned) {
        cleanUser.banned = false;
      }
      // Remove legacy plaintext email from public remo_users document (email lives strictly in remo_users_private)
      if (typeof firebase !== 'undefined' && firebase && firebase.firestore && firebase.firestore.FieldValue && typeof firebase.firestore.FieldValue.delete === 'function') {
        cleanUser.email = firebase.firestore.FieldValue.delete();
      }
      this.fbDb.collection('remo_users').doc(cleanUser.uid).set(cleanUser, { merge: true })
        .catch((err) => {
          console.warn('Firestore sync user notice:', err.message);
        });
      // Store private email in access-controlled remo_users_private (Owner & Admin only)
      if (user.email) {
        this.fbDb.collection('remo_users_private').doc(cleanUser.uid).set({
          uid: cleanUser.uid,
          fbUid: fbUid || '',
          email: user.email,
          updatedAt: serverTs
        }, { merge: true }).catch(() => {});
      }
    } catch (e) {
      console.warn('syncUserToCloud error:', e);
    }
  },

  /* ── Scalable Live Presence, Follow Graph, Daily Streak & Arcade Leaderboard ── */
  pingMyPresence(forceNow = false) {
    const u = this.getCurrentUser();
    if (!u || !u.uid) return;
    const now = Date.now();
    if (!forceNow && this._lastPresencePingTs && (now - this._lastPresencePingTs < 45000)) return;
    this._lastPresencePingTs = now;
    u.lastSeenAt = now;

    if (!this.presenceCache) this.presenceCache = new Map();
    const presDoc = {
      uid: u.uid,
      name: u.name || 'Citizen',
      homeCity: u.homeCity || 'montreal',
      passportNum: u.passportNum || '0001',
      joinedAt: Number(u.joinedAt || 0),
      lastSeenAt: now
    };
    this.presenceCache.set(u.uid, presDoc);

    if (this.fbDb && u.email && !this.isFakeOrGuestUser(u)) {
      this.fbDb.collection('remo_presence').doc(u.uid).set(presDoc, { merge: true })
        .catch(() => {});
    }

    if (!this._presenceTimerStarted && typeof window !== 'undefined') {
      this._presenceTimerStarted = true;
      setInterval(() => {
        if (typeof document !== 'undefined' && !document.hidden) {
          this.pingMyPresence(false);
        }
      }, 90000);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) this.pingMyPresence(true);
      });
    }
  },

  getOnlineCitizensList() {
    const now = Date.now();
    const ONLINE_WINDOW_MS = 210000; // 3.5 minutes active window
    const merged = new Map();
    const curU = this.getCurrentUser();
    if (curU && curU.uid) {
      merged.set(curU.uid, {
        uid: curU.uid,
        name: curU.name || 'Citizen',
        homeCity: curU.homeCity || 'montreal',
        passportNum: curU.passportNum || '0001',
        joinedAt: Number(curU.joinedAt || 0),
        lastSeenAt: now
      });
    }
    if (this.presenceCache) {
      this.presenceCache.forEach((p, uid) => {
        if (!p || !uid || (this.deletedUserIds && this.deletedUserIds.has(uid)) || this.isFakeOrGuestUser(Object.assign({ uid }, p))) return;
        if (now - Number(p.lastSeenAt || 0) <= ONLINE_WINDOW_MS) {
          const usr = (this.state.users || []).find((x) => x.uid === uid);
          if (usr && this.isFakeOrGuestUser(usr)) return;
          merged.set(uid, {
            uid,
            name: (usr && usr.name) || p.name || 'Citizen',
            homeCity: (usr && usr.homeCity) || p.homeCity || 'montreal',
            passportNum: (usr && usr.passportNum) || p.passportNum || '0000',
            joinedAt: Number((usr && usr.joinedAt) || p.joinedAt || 0),
            lastSeenAt: Number(p.lastSeenAt || 0)
          });
        }
      });
    }
    (this.state.users || []).forEach((usr) => {
      if (!usr || !usr.uid || merged.has(usr.uid)) return;
      if ((this.deletedUserIds && this.deletedUserIds.has(usr.uid)) || this.isFakeOrGuestUser(usr)) return;
      if (now - Number(usr.lastSeenAt || 0) <= ONLINE_WINDOW_MS) {
        merged.set(usr.uid, {
          uid: usr.uid,
          name: usr.name || 'Citizen',
          homeCity: usr.homeCity || 'montreal',
          passportNum: usr.passportNum || '0000',
          joinedAt: Number(usr.joinedAt || 0),
          lastSeenAt: Number(usr.lastSeenAt || 0)
        });
      }
    });
    return Array.from(merged.values()).sort((a, b) => b.lastSeenAt - a.lastSeenAt);
  },

  isFollowingUser(targetUid) {
    const me = this.getCurrentUser();
    if (!me || !targetUid || !Array.isArray(me.following)) return false;
    return me.following.includes(targetUid);
  },

  getFollowersCount(targetUid) {
    if (!targetUid) return 0;
    return (this.state.users || []).reduce((cnt, u) => {
      return cnt + (u && Array.isArray(u.following) && u.following.includes(targetUid) ? 1 : 0);
    }, 0);
  },

  toggleFollowUser(targetUid) {
    const me = this.getCurrentUser();
    if (!me || !targetUid || me.uid === targetUid) return { ok: false };
    if (!Array.isArray(me.following)) me.following = [];
    const idx = me.following.indexOf(targetUid);
    let nowFollowing = false;
    if (idx >= 0) {
      me.following.splice(idx, 1);
      nowFollowing = false;
    } else {
      me.following.push(targetUid);
      nowFollowing = true;
      const recentFollowNotif = (this.state.notifications || []).some(
        (n) => n.type === 'follow' && n.fromUid === me.uid && n.toUid === targetUid && (Date.now() - (n.ts || 0) < 86400000)
      );
      if (!recentFollowNotif) {
        this.addNotification({
          toUid: targetUid,
          fromUid: me.uid,
          fromName: me.name,
          fromCity: me.homeCity || 'montreal',
          type: 'follow',
          text: 'started following you 🌟'
        });
      }
    }
    this.save(true, 'follow_toggle');
    this.syncUserToCloud(me);
    return { ok: true, following: nowFollowing };
  },

  _getLocalDateKey(offsetDays = 0) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  getDailyStreakStatus() {
    const REWARDS = [15, 25, 40, 60, 85, 120, 200];
    const u = this.getCurrentUser();
    const todayKey = this._getLocalDateKey(0);
    const yesterdayKey = this._getLocalDateKey(-1);
    if (!u) {
      return { signedIn: false, canClaim: false, currentStreak: 1, cycleDay: 1, todayReward: 15, rewards: REWARDS };
    }
    const lastKey = u.lastStreakClaimDate || '';
    if (lastKey === todayKey) {
      const cur = Math.max(1, Number(u.streak || 1));
      const cDay = ((cur - 1) % 7) + 1;
      return { signedIn: true, canClaim: false, currentStreak: cur, cycleDay: cDay, todayReward: REWARDS[cDay - 1], rewards: REWARDS };
    }
    const nextStreak = (lastKey === yesterdayKey) ? (Math.max(1, Number(u.streak || 0)) + 1) : 1;
    const cycleDay = ((nextStreak - 1) % 7) + 1;
    return {
      signedIn: true,
      canClaim: true,
      currentStreak: nextStreak,
      cycleDay,
      todayReward: REWARDS[cycleDay - 1],
      rewards: REWARDS
    };
  },

  claimDailyStreakReward() {
    const u = this.getCurrentUser();
    if (!u) return { ok: false, reason: 'auth' };
    const st = this.getDailyStreakStatus();
    if (!st.canClaim) return { ok: false, reason: 'already_claimed', status: st };

    u.streak = st.currentStreak;
    u.lastStreakClaimDate = this._getLocalDateKey(0);
    u.coins = (u.coins || 0) + st.todayReward;
    u.lifetimeCoins = (u.lifetimeCoins || 0) + st.todayReward;
    this.addCityScore(u.homeCity || 'montreal', 10);

    let mintedCard = null;
    if (st.cycleDay === 7) {
      mintedCard = this.mintCardForUser(u.uid, u.homeCity || 'montreal', 'Mythic 4D', true, {
        subtitle: `7-DAY STREAK CHAMPION`
      });
    }

    this.save(true, 'streak_claimed');
    this.syncUserToCloud(u);
    return { ok: true, coins: st.todayReward, streak: u.streak, cycleDay: st.cycleDay, mintedCard };
  },

  submitHtmlGameScore(postId, rawScore) {
    const score = Math.floor(Number(rawScore || 0));
    if (!postId || !Number.isFinite(score) || score <= 0) return { ok: false };
    const u = this.getCurrentUser();
    if (!u) return { ok: false, needAuth: true, score };
    const p = (this.state.posts || []).find((x) => x && x.id === postId);
    if (!p) return { ok: false };

    if (!Array.isArray(p.leaderboard)) p.leaderboard = [];
    const prevTop = p.leaderboard.length > 0 ? Number(p.leaderboard[0].score || 0) : 0;
    const existing = p.leaderboard.find((e) => e && e.uid === u.uid);
    if (existing && Number(existing.score || 0) >= score) {
      return { ok: false, reason: 'not_higher', best: existing.score };
    }

    if (existing) {
      existing.score = score;
      existing.name = u.name;
      existing.cityId = u.homeCity || 'montreal';
      existing.ts = Date.now();
    } else {
      p.leaderboard.push({
        uid: u.uid,
        name: u.name,
        cityId: u.homeCity || 'montreal',
        score,
        ts: Date.now()
      });
    }
    p.leaderboard.sort((a, b) => (b.score || 0) - (a.score || 0));
    if (p.leaderboard.length > 10) p.leaderboard = p.leaderboard.slice(0, 10);

    const isNewRecord = score > prevTop;
    if (isNewRecord) {
      this.addCoins(u.uid, 15, 10);
    }

    let stoleCrown = false;
    let prevHolderName = '';
    if (p.gameChallenge && score > Number(p.gameChallenge.targetScore || 0)) {
      const oldUid = p.gameChallenge.holderUid;
      prevHolderName = p.gameChallenge.holderName || 'Champion';
      if (oldUid && oldUid !== u.uid) {
        stoleCrown = true;
        this.addNotification({
          id: 'notif_crown_' + Date.now(),
          toUid: oldUid,
          fromUid: u.uid,
          fromName: u.name,
          fromCity: u.homeCity || 'montreal',
          type: 'crown_steal',
          postId: p.id,
          text_en: `👑 @${u.name} just stole your Beat-My-Score Crown (${score.toLocaleString()} pts)! Take revenge!`,
          text_fr: `👑 @${u.name} vient de voler votre Couronne (${score.toLocaleString()} pts) ! Prenez votre revanche !`,
          ts: Date.now()
        });
      }
      p.gameChallenge.holderUid = u.uid;
      p.gameChallenge.holderName = u.name;
      p.gameChallenge.holderCityId = u.homeCity || 'montreal';
      p.gameChallenge.targetScore = score;
      p.gameChallenge.crownSteals = (Number(p.gameChallenge.crownSteals) || 0) + (oldUid && oldUid !== u.uid ? 1 : 0);
    }

    this.syncPostToCloud(p);
    this.save(true, 'game_score');
    return { ok: true, isNewRecord, stoleCrown, prevHolderName, score };
  },

  /* ── 🧭 OFFICIAL FLAGSHIP GAME: REMO ODYSSEY ── */
  ensureRemoOdyssey() {
    const def = getDefaultRemoOdyssey();
    if (!this.state.remoOdyssey || typeof this.state.remoOdyssey !== 'object') {
      this.state.remoOdyssey = def;
    }
    if (!Array.isArray(this.state.remoOdyssey.leaderboard)) {
      this.state.remoOdyssey.leaderboard = [];
    }
    if (!this.state.remoOdyssey.cityKings || typeof this.state.remoOdyssey.cityKings !== 'object') {
      this.state.remoOdyssey.cityKings = {};
    }
    if (!this.state.remoOdyssey.deletedEntries || typeof this.state.remoOdyssey.deletedEntries !== 'object') {
      this.state.remoOdyssey.deletedEntries = {};
    }
    this.state.remoOdyssey.event2x = Boolean(this.state.remoOdyssey.event2x);
    this.state.remoOdyssey.totalRuns = Number(this.state.remoOdyssey.totalRuns || 0);
    this.state.remoOdyssey.resetAt = Number(this.state.remoOdyssey.resetAt || 0);
    this.state.remoOdyssey.updatedAt = Number(this.state.remoOdyssey.updatedAt || 0);
    return this.state.remoOdyssey;
  },

  _pruneOdysseyWithTombstones(od) {
    if (!od || typeof od !== 'object') return od;
    const resetAt = Number(od.resetAt || 0);
    const delMap = (od.deletedEntries && typeof od.deletedEntries === 'object') ? od.deletedEntries : {};
    const isAlive = (entry) => {
      if (!entry || !entry.uid) return false;
      const ts = Number(entry.ts || 0);
      if (resetAt > 0 && ts <= resetAt) return false;
      const delTs = Number(delMap[entry.uid] || 0);
      if (delTs > 0 && ts <= delTs) return false;
      return true;
    };
    od.leaderboard = (Array.isArray(od.leaderboard) ? od.leaderboard : [])
      .filter(isAlive)
      .sort((a, b) => Number(b.score || 0) - Number(a.score || 0))
      .slice(0, 20);

    const nextKings = {};
    if (od.cityKings && typeof od.cityKings === 'object') {
      Object.keys(od.cityKings).forEach((cid) => {
        const k = od.cityKings[cid];
        if (k && isAlive(k)) nextKings[cid] = k;
      });
    }
    od.leaderboard.forEach((e) => {
      if (!e || !e.cityId) return;
      const cur = nextKings[e.cityId];
      if (!cur || Number(e.score || 0) > Number(cur.score || 0)) {
        nextKings[e.cityId] = {
          uid: e.uid,
          name: e.name || 'Citizen',
          score: Number(e.score || 0),
          avatarUrl: e.avatarUrl || '',
          ts: Number(e.ts || Date.now())
        };
      }
    });
    od.cityKings = nextKings;
    return od;
  },

  syncRemoOdysseyToCloudNow(reason = 'odyssey_sync') {
    if (!this.fbDb) return Promise.resolve({ ok: true, localOnly: true });
    try {
      const od = this._pruneOdysseyWithTombstones(this.ensureRemoOdyssey());
      const cleanOd = JSON.parse(JSON.stringify({
        event2x: Boolean(od.event2x),
        totalRuns: Number(od.totalRuns || 0),
        leaderboard: Array.isArray(od.leaderboard) ? od.leaderboard.slice(0, 20) : [],
        cityKings: od.cityKings || {},
        deletedEntries: od.deletedEntries || {},
        resetAt: Number(od.resetAt || 0),
        updatedAt: Number(od.updatedAt || Date.now())
      }));
      const docRef = this.fbDb.collection('remo_ecosystem').doc('live_state');
      // Atomic field replacement: replaces the entire remoOdyssey map in Firestore (never deep-merges stale keys!)
      return docRef.update({
        remoOdyssey: cleanOd,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }).then(() => ({ ok: true, synced: true })).catch((err) => {
        if (err && err.code === 'not-found') {
          return docRef.set({
            remoOdyssey: cleanOd,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true }).then(() => ({ ok: true, synced: true }));
        }
        console.warn('REMO Odyssey cloud sync warning (' + reason + '):', err && err.message ? err.message : err);
        return { ok: false, error: (err && (err.code || err.message)) || 'cloud_error' };
      });
    } catch (e) {
      return Promise.resolve({ ok: false, error: e.message || 'sync_exception' });
    }
  },

  ensureGamesHub() {
    return { games: [], featuredGameId: '', updatedAt: 0 };
  },

  _mergeLeaderboardEntries(localArr = [], cloudArr = []) {
    const map = new Map();
    [...(Array.isArray(localArr) ? localArr : []), ...(Array.isArray(cloudArr) ? cloudArr : [])].forEach((e) => {
      if (!e || !e.uid) return;
      const prev = map.get(e.uid);
      if (!prev || Number(e.score || 0) > Number(prev.score || 0)) {
        map.set(e.uid, {
          uid: e.uid,
          name: e.name || 'Citizen',
          cityId: e.cityId || 'montreal',
          score: Number(e.score || 0),
          citiesCount: Number(e.citiesCount || 1),
          kmFlown: Number(e.kmFlown || 0),
          avatarUrl: (e.avatarUrl && String(e.avatarUrl).length < 512) ? String(e.avatarUrl) : '',
          ts: Number(e.ts || Date.now())
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 20);
  },

  submitRemoOdysseyRun(summary = {}) {
    const score = Math.floor(Number(summary.score || 0));
    if (!Number.isFinite(score) || score <= 0 || score > 50000000) return { ok: false };
    const u = this.getCurrentUser();
    const od = this._pruneOdysseyWithTombstones(this.ensureRemoOdyssey());
    const is2x = Boolean(od.event2x || (this.state.settings && this.state.settings.happyHour2x));
    const startCityId = String(summary.startCityId || (u && u.homeCity) || 'montreal');
    const citiesCount = Math.max(1, Math.min(24, Math.floor(Number(summary.citiesCount || 1))));
    const kmFlown = Math.max(0, Math.min(250000, Math.floor(Number(summary.kmFlown || 0))));
    const rawCoins = Math.max(0, Math.min(120, Math.floor(Number(summary.coinsEarned || 0))));
    const rawWarPts = Math.max(5, Math.min(150, Math.floor(Number(summary.cityWarPoints || Math.round(score / 100)))));

    if (!u) {
      return {
        ok: false,
        needAuth: true,
        score,
        suggestedCoins: Math.max(10, rawCoins * (is2x ? 2 : 1)),
        cityWarPoints: rawWarPts,
        startCityId
      };
    }

    const prevTop = od.leaderboard.length > 0 ? Number(od.leaderboard[0].score || 0) : 0;
    const existing = od.leaderboard.find((e) => e && e.uid === u.uid);
    const prevPersonal = existing ? Number(existing.score || 0) : 0;
    const safeAvatar = (u.avatarUrl && /^https?:\/\//i.test(String(u.avatarUrl)) && String(u.avatarUrl).length < 512) ? String(u.avatarUrl) : '';

    // Clock-skew-proof timestamp: strictly after any prior resetAt / deletion tombstone for this UID.
    // Keep od.deletedEntries[u.uid] intact so stale pre-deletion cached scores on other tabs stay blocked forever.
    const minAllowedTs = Math.max(
      Number(od.resetAt || 0),
      Number((od.deletedEntries && od.deletedEntries[u.uid]) || 0)
    );
    const nowTs = Math.max(Date.now(), minAllowedTs + 1);
    if (score > prevPersonal) {
      if (existing) {
        existing.score = score;
        existing.name = u.name;
        existing.cityId = startCityId;
        existing.citiesCount = citiesCount;
        existing.kmFlown = kmFlown;
        if (safeAvatar) existing.avatarUrl = safeAvatar;
        existing.ts = nowTs;
      } else {
        od.leaderboard.push({
          uid: u.uid,
          name: u.name,
          cityId: startCityId,
          score,
          citiesCount,
          kmFlown,
          avatarUrl: safeAvatar,
          ts: nowTs
        });
      }
      od.leaderboard.sort((a, b) => (b.score || 0) - (a.score || 0));
      if (od.leaderboard.length > 20) od.leaderboard = od.leaderboard.slice(0, 20);
    }

    // Update Live City King Crown record for the city defended!
    const prevKing = od.cityKings[startCityId];
    let stoleCityKing = false;
    let prevKingName = prevKing && prevKing.name ? prevKing.name : '';
    if (!prevKing || score > Number(prevKing.score || 0)) {
      if (prevKing && prevKing.uid && prevKing.uid !== u.uid) stoleCityKing = true;
      od.cityKings[startCityId] = {
        uid: u.uid,
        name: u.name,
        score,
        avatarUrl: safeAvatar,
        ts: nowTs
      };
    }

    const isNewRecord = score > prevTop;
    const todayStr = new Date().toISOString().slice(0, 10);
    const dailyCapKey = `remo_odyssey_coins_${u.uid}_${todayStr}`;
    const dailyBonusKey = `remo_odyssey_daily_${u.uid}`;
    let earnedToday = 0;
    try {
      earnedToday = Number(localStorage.getItem(dailyCapKey) || 0);
    } catch (e) {}

    const maxDailyCoins = is2x ? 500 : 250;
    let baseGrant = Math.max(score >= 250 ? 5 : 0, rawCoins);
    if (isNewRecord) baseGrant += 20;

    let dailyFirstBonus = 0;
    try {
      if (localStorage.getItem(dailyBonusKey) !== todayStr) {
        localStorage.setItem(dailyBonusKey, todayStr);
        dailyFirstBonus = is2x ? 40 : 20;
        baseGrant += dailyFirstBonus;
      }
    } catch (e) {}

    // Double for Odyssey 2X Event when global happyHour2x is not already doubling addCoins
    const happyOn = Boolean(this.state.settings && this.state.settings.happyHour2x);
    if (od.event2x && !happyOn) {
      baseGrant *= 2;
    }

    const remainingDaily = Math.max(0, maxDailyCoins - earnedToday);
    const coinsToGrant = Math.min(remainingDaily, baseGrant);

    if (coinsToGrant > 0) {
      this.addCoins(u.uid, coinsToGrant, 0);
      try {
        localStorage.setItem(dailyCapKey, String(earnedToday + coinsToGrant));
      } catch (e) {}
    }

    // Award City War points to the city the player defended in Odyssey
    if (rawWarPts > 0) {
      this.addCityScore(startCityId, rawWarPts);
    }

    od.totalRuns = Number(od.totalRuns || 0) + 1;
    od.updatedAt = nowTs;
    this.save(true, 'cloud_sync');
    this.syncRemoOdysseyToCloudNow('remo_odyssey_run');

    return {
      ok: true,
      score,
      improved: score > prevPersonal,
      isNewRecord,
      stoleCityKing,
      prevKingName,
      coinsGranted: coinsToGrant,
      dailyFirstBonus,
      cityWarPoints: rawWarPts,
      startCityId,
      is2x,
      best: Math.max(score, prevPersonal)
    };
  },

  adminToggleOdyssey2x(enabled) {
    if (!this.isAdminUnlocked() && !this.isCurrentUserAdmin()) {
      return { ok: false, error: 'admin_only' };
    }
    const od = this.ensureRemoOdyssey();
    const now = Date.now();
    od.event2x = Boolean(enabled);
    od.updatedAt = now;
    this._flushLocalSave();
    if (typeof REMO_LIVE_BUS !== 'undefined' && REMO_LIVE_BUS) {
      REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason: 'admin_odyssey_2x', ts: now });
    }
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'admin_odyssey_2x' } }));
    const cloudPromise = this.syncRemoOdysseyToCloudNow('admin_odyssey_2x');
    return { ok: true, event2x: od.event2x, cloudPromise };
  },

  adminDeleteOdysseyEntry(uid) {
    if (!this.isAdminUnlocked() && !this.isCurrentUserAdmin()) {
      return { ok: false, error: 'admin_only' };
    }
    const cleanUid = String(uid || '').trim();
    if (!cleanUid) return { ok: false, error: 'invalid_uid' };
    const od = this.ensureRemoOdyssey();
    const existingEntry = (od.leaderboard || []).find((e) => e && e.uid === cleanUid);
    const existingKingTs = Object.values(od.cityKings || {})
      .filter((k) => k && k.uid === cleanUid)
      .reduce((m, k) => Math.max(m, Number(k.ts || 0)), 0);
    const now = Math.max(
      Date.now(),
      Number((existingEntry && existingEntry.ts) || 0) + 1,
      existingKingTs + 1
    );
    od.deletedEntries = od.deletedEntries || {};
    od.deletedEntries[cleanUid] = now;
    od.leaderboard = (od.leaderboard || []).filter((e) => e && e.uid !== cleanUid);
    if (od.cityKings && typeof od.cityKings === 'object') {
      Object.keys(od.cityKings).forEach((cid) => {
        if (od.cityKings[cid] && od.cityKings[cid].uid === cleanUid) {
          delete od.cityKings[cid];
        }
      });
    }
    this._pruneOdysseyWithTombstones(od);
    od.updatedAt = now;
    this._flushLocalSave();
    if (typeof REMO_LIVE_BUS !== 'undefined' && REMO_LIVE_BUS) {
      REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason: 'admin_odyssey_del_entry', ts: now });
    }
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'admin_odyssey_del_entry' } }));
    const cloudPromise = this.syncRemoOdysseyToCloudNow('admin_odyssey_del_entry');
    return { ok: true, cloudPromise };
  },

  adminResetOdysseyLeaderboard() {
    if (!this.isAdminUnlocked() && !this.isCurrentUserAdmin()) {
      return { ok: false, error: 'admin_only' };
    }
    const od = this.ensureRemoOdyssey();
    const maxEntryTs = (od.leaderboard || []).reduce((m, e) => Math.max(m, Number((e && e.ts) || 0)), 0);
    const maxKingTs = Object.values(od.cityKings || {}).reduce((m, k) => Math.max(m, Number((k && k.ts) || 0)), 0);
    const now = Math.max(
      Date.now(),
      maxEntryTs + 1,
      maxKingTs + 1,
      Number(od.resetAt || 0) + 1
    );
    od.leaderboard = [];
    od.cityKings = {};
    od.deletedEntries = {};
    od.totalRuns = 0;
    od.resetAt = now;
    od.updatedAt = now;
    this._flushLocalSave();
    if (typeof REMO_LIVE_BUS !== 'undefined' && REMO_LIVE_BUS) {
      REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason: 'admin_odyssey_reset', ts: now });
    }
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'admin_odyssey_reset' } }));
    const cloudPromise = this.syncRemoOdysseyToCloudNow('admin_odyssey_reset');
    return { ok: true, cloudPromise };
  },

  /* ── 🌟 STAGE 4: WORLD SPOTLIGHT STAGE (1x/DAY, 100 COINS, 45s + HYPE) ── */
  ensureWorldSpotlight() {
    const def = getDefaultWorldSpotlight();
    if (!this.state.worldSpotlight || typeof this.state.worldSpotlight !== 'object') {
      this.state.worldSpotlight = def;
    }
    const ws = this.state.worldSpotlight;
    if (!Array.isArray(ws.queue)) ws.queue = [];
    if (!ws.usedDatesByUid || typeof ws.usedDatesByUid !== 'object') ws.usedDatesByUid = {};
    if (!ws.dailyStarRecord || typeof ws.dailyStarRecord !== 'object') ws.dailyStarRecord = def.dailyStarRecord;

    const now = Date.now();
    const todayStr = new Date(now).toISOString().slice(0, 10);
    const yestStr = new Date(now - 86400000).toISOString().slice(0, 10);
    Object.keys(ws.usedDatesByUid).forEach((uidKey) => {
      const d = ws.usedDatesByUid[uidKey];
      if (d !== todayStr && d !== yestStr) {
        delete ws.usedDatesByUid[uidKey];
      }
    });
    if (ws.dailyStarRecord.date && ws.dailyStarRecord.date !== todayStr) {
      ws.dailyStarRecord = { date: todayStr, uid: '', name: '', cityId: '', postId: '', durationSec: 0, hypes: 0 };
    }
    return ws;
  },

  _finalizeSpotlightEntry(ws, cur, endTs) {
    if (!cur) return;
    const todayStr = new Date(endTs || Date.now()).toISOString().slice(0, 10);
    const durSec = Math.min(180, Math.max(1, Math.round((Math.min(endTs || Date.now(), Number(cur.endsAt || endTs || Date.now())) - Number(cur.startedAt || Date.now())) / 1000)));
    const rec = ws.dailyStarRecord || { date: todayStr, durationSec: 0 };
    if (rec.date !== todayStr || durSec > Number(rec.durationSec || 0)) {
      ws.dailyStarRecord = {
        date: todayStr,
        uid: cur.uid,
        name: cur.authorName || 'Citizen',
        cityId: cur.authorCityId || 'montreal',
        postId: cur.postId || '',
        durationSec: durSec,
        hypes: Number(cur.totalHypes || (Array.isArray(cur.hypes) ? cur.hypes.length : 0))
      };
      if (cur.uid) {
        this.addCoins(cur.uid, 50, 30);
      }
    }
  },

  advanceWorldSpotlightIfNeeded() {
    const ws = this.ensureWorldSpotlight();
    if (ws.paused) return { changed: false, ws };
    const now = Date.now();
    let changed = false;

    if (ws.activeEntry && now >= Number(ws.activeEntry.endsAt || 0)) {
      this._finalizeSpotlightEntry(ws, ws.activeEntry, ws.activeEntry.endsAt);
      ws.activeEntry = null;
      changed = true;
    }

    if (!ws.activeEntry && ws.queue.length > 0) {
      const nextItem = ws.queue.shift();
      ws.activeEntry = Object.assign({}, nextItem, {
        startedAt: now,
        endsAt: now + 45000,
        hypes: [],
        nextVotes: [],
        totalHypes: 0,
        giftsTotal: 0
      });
      changed = true;
    }

    if (changed) {
      ws.updatedAt = now;
      this.save(true, 'spotlight_advance');
    }
    return { changed, ws };
  },

  enterWorldSpotlightQueue(postId) {
    const COST = 100;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };

    const p = (this.state.posts || []).find((x) => x && x.id === postId);
    if (!p) return { ok: false, error: 'post_not_found' };

    const isAdm = this.isCurrentUserAdmin() || this.isAdminUnlocked();
    const isOwner = Boolean(
      (p.uid && u.uid === p.uid) ||
      (p.authorUid && u.uid === p.authorUid) ||
      (u.email && p.authorEmail && u.email.toLowerCase() === p.authorEmail.toLowerCase()) ||
      (isAdm && p.uid === 'u_admin_founder')
    );
    if (!isOwner) return { ok: false, error: 'not_post_owner' };

    this.advanceWorldSpotlightIfNeeded();
    const ws = this.ensureWorldSpotlight();
    const todayStr = new Date().toISOString().slice(0, 10);

    if (ws.usedDatesByUid[u.uid] === todayStr) {
      return { ok: false, error: 'daily_limit_reached' };
    }
    if ((ws.activeEntry && ws.activeEntry.uid === u.uid) || ws.queue.some((q) => q && q.uid === u.uid)) {
      return { ok: false, error: 'daily_limit_reached' };
    }
    if (Number(u.coins || 0) < COST) {
      return { ok: false, error: 'insufficient_coins', needed: COST, have: Number(u.coins || 0) };
    }

    const paid = this.addCoins(u.uid, -COST, 0);
    if (!paid) {
      return { ok: false, error: 'insufficient_coins', needed: COST, have: Number(u.coins || 0) };
    }

    ws.usedDatesByUid[u.uid] = todayStr;
    const now = Date.now();
    const previewImg = (p.mediaUrl && /^https?:\/\//i.test(p.mediaUrl) && p.mediaUrl.length < 350) ? p.mediaUrl : '';
    const entry = {
      id: 'spot_' + now + '_' + Math.random().toString(36).slice(2, 5),
      postId: p.id,
      uid: u.uid,
      authorName: p.authorName || u.name,
      authorCityId: p.cityId || u.homeCity || 'montreal',
      caption_en: String(p.caption_en || p.caption_fr || '').slice(0, 160),
      caption_fr: String(p.caption_fr || p.caption_en || '').slice(0, 160),
      previewImg,
      queuedAt: now
    };

    let isLiveNow = false;
    if (!ws.activeEntry && !ws.paused) {
      ws.activeEntry = Object.assign({}, entry, {
        startedAt: now,
        endsAt: now + 45000,
        hypes: [],
        nextVotes: [],
        totalHypes: 0,
        giftsTotal: 0
      });
      isLiveNow = true;
    } else {
      ws.queue.push(entry);
    }

    ws.updatedAt = now;
    this.save(true, 'spotlight_enter');
    return {
      ok: true,
      isLiveNow,
      queuePos: isLiveNow ? 0 : ws.queue.length,
      cost: COST,
      entry
    };
  },

  hypeCurrentSpotlight() {
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, needAuth: true };

    this.advanceWorldSpotlightIfNeeded();
    const ws = this.ensureWorldSpotlight();
    const cur = ws.activeEntry;
    if (!cur) return { ok: false, error: 'no_active' };
    if (cur.uid === u.uid) return { ok: false, error: 'cannot_hype_self' };
    if (!Array.isArray(cur.hypes)) cur.hypes = [];
    if (cur.hypes.includes(u.uid)) return { ok: false, error: 'already_hyped' };

    cur.hypes.push(u.uid);
    cur.totalHypes = cur.hypes.length;
    const maxEndsAt = Number(cur.startedAt || Date.now()) + 180000;
    const prevEnds = Number(cur.endsAt || (Number(cur.startedAt || Date.now()) + 45000));
    cur.endsAt = Math.min(maxEndsAt, prevEnds + 5000);
    const addedSec = Math.round((cur.endsAt - prevEnds) / 1000);

    if (cur.uid && cur.uid !== u.uid) {
      this.addCoins(cur.uid, 5, 5);
      this.addNotification({
        id: 'notif_whype_' + Date.now(),
        toUid: cur.uid,
        fromUid: u.uid,
        fromName: u.name,
        fromCity: u.homeCity || 'montreal',
        type: 'spotlight_hype',
        postId: cur.postId,
        text_en: `🔥 @${u.name} HYPED your World Spotlight (+${addedSec}s & +5 🪙)!`,
        text_fr: `🔥 @${u.name} a HYPÉ votre Scène Mondiale (+${addedSec}s & +5 🪙) !`,
        ts: Date.now()
      });
    }
    this.addCoins(u.uid, 2, 2);

    ws.updatedAt = Date.now();
    this.save(true, 'spotlight_hype');
    return { ok: true, addedSec, endsAt: cur.endsAt, totalHypes: cur.totalHypes };
  },

  voteNextSpotlight() {
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, needAuth: true };

    this.advanceWorldSpotlightIfNeeded();
    const ws = this.ensureWorldSpotlight();
    const cur = ws.activeEntry;
    if (!cur) return { ok: false, error: 'no_active' };
    if (!Array.isArray(cur.nextVotes)) cur.nextVotes = [];
    if (cur.nextVotes.includes(u.uid)) return { ok: false, error: 'already_voted_next' };

    cur.nextVotes.push(u.uid);
    const now = Date.now();
    const hypesCount = Array.isArray(cur.hypes) ? cur.hypes.length : 0;
    if (cur.nextVotes.length >= 3 && cur.nextVotes.length > hypesCount && (now - Number(cur.startedAt || 0)) >= 10000) {
      cur.endsAt = now;
      this.advanceWorldSpotlightIfNeeded();
      return { ok: true, skipped: true, nextCount: cur.nextVotes.length };
    }

    cur.endsAt = Math.max(now + 3000, Number(cur.endsAt || now) - 8000);
    ws.updatedAt = now;
    this.save(true, 'spotlight_next');
    return { ok: true, skipped: false, nextCount: cur.nextVotes.length, endsAt: cur.endsAt };
  },

  giftCurrentSpotlight(amount = 25) {
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, needAuth: true };

    const giftAmt = Math.max(10, Math.min(500, Math.floor(Number(amount || 25))));
    this.advanceWorldSpotlightIfNeeded();
    const ws = this.ensureWorldSpotlight();
    const cur = ws.activeEntry;
    if (!cur) return { ok: false, error: 'no_active' };
    if (cur.uid === u.uid) return { ok: false, error: 'cannot_gift_self' };
    if (Number(u.coins || 0) < giftAmt) {
      return { ok: false, error: 'insufficient_coins', needed: giftAmt, have: Number(u.coins || 0) };
    }

    if (!this.addCoins(u.uid, -giftAmt, 0)) {
      return { ok: false, error: 'insufficient_coins', needed: giftAmt, have: Number(u.coins || 0) };
    }
    this.addCoins(cur.uid, giftAmt, 20);
    cur.giftsTotal = (Number(cur.giftsTotal) || 0) + giftAmt;

    this.addNotification({
      id: 'notif_wgift_' + Date.now(),
      toUid: cur.uid,
      fromUid: u.uid,
      fromName: u.name,
      fromCity: u.homeCity || 'montreal',
      type: 'spotlight_gift',
      postId: cur.postId,
      text_en: `💎 @${u.name} gifted ${giftAmt} 🪙 to your World Spotlight!`,
      text_fr: `💎 @${u.name} vous a offert ${giftAmt} 🪙 sur la Scène Mondiale !`,
      ts: Date.now()
    });

    ws.updatedAt = Date.now();
    this.save(true, 'spotlight_gift');
    return { ok: true, giftAmt, giftsTotal: cur.giftsTotal, creatorName: cur.authorName };
  },

  adminSpotlightAction(action, payload) {
    if (!this.isAdminUnlocked() && !this.isCurrentUserAdmin()) {
      return { ok: false, error: 'admin_only' };
    }
    const ws = this.ensureWorldSpotlight();
    const now = Date.now();
    if (action === 'skip') {
      if (ws.activeEntry) this._finalizeSpotlightEntry(ws, ws.activeEntry, now);
      ws.activeEntry = null;
      this.advanceWorldSpotlightIfNeeded();
    } else if (action === 'toggle_pause') {
      ws.paused = !ws.paused;
    } else if (action === 'clear_queue') {
      ws.queue = [];
    } else if (action === 'remove_queue' && payload) {
      ws.queue = ws.queue.filter((q) => q && q.id !== payload);
    } else if (action === 'feature_post' && payload) {
      const p = (this.state.posts || []).find((x) => x && x.id === payload);
      if (!p) return { ok: false, error: 'post_not_found' };
      const previewImg = (p.mediaUrl && /^https?:\/\//i.test(p.mediaUrl) && p.mediaUrl.length < 350) ? p.mediaUrl : '';
      ws.paused = false;
      ws.activeEntry = {
        id: 'spot_' + now + '_adm',
        postId: p.id,
        uid: p.uid || '',
        authorName: p.authorName || 'Citizen',
        authorCityId: p.cityId || 'montreal',
        caption_en: String(p.caption_en || p.caption_fr || '').slice(0, 160),
        caption_fr: String(p.caption_fr || p.caption_en || '').slice(0, 160),
        previewImg,
        queuedAt: now,
        startedAt: now,
        endsAt: now + 45000,
        hypes: [],
        nextVotes: [],
        totalHypes: 0,
        giftsTotal: 0
      };
    } else if (action === 'reset_daily_limit') {
      if (payload) delete ws.usedDatesByUid[payload];
      else ws.usedDatesByUid = {};
    } else {
      return { ok: false };
    }
    ws.updatedAt = now;
    this.save(true, 'admin_spotlight_' + action);
    return { ok: true, ws };
  },

  async deleteUserFromCloud(uid) {
    if (!uid) return { ok: false, error: 'missing_uid' };
    if (!this.deletedUserIds) this.deletedUserIds = new Set();
    this.deletedUserIds.add(uid);
    if (this.presenceCache) this.presenceCache.delete(uid);
    try {
      localStorage.setItem('remo_deleted_users', JSON.stringify([...this.deletedUserIds]));
    } catch (e) {}
    this.state.users = (this.state.users || []).filter((u) => u.uid !== uid);
    if (typeof this.cloudTotalUsersCount === 'number') {
      const realRemaining = (this.state.users || []).filter((u) => u && u.uid && !this.isFakeOrGuestUser(u)).length;
      this.cloudTotalUsersCount = this._adminFullUsersHydrated ? realRemaining : Math.max(realRemaining, this.cloudTotalUsersCount - 1);
    }
    this.save(true, 'user_deleted');
    if (this._adminPrivateEmailsMap) this._adminPrivateEmailsMap.delete(uid);
    if (this.fbDb) {
      try {
        await this.fbDb.collection('remo_users').doc(uid).delete();
        this.fbDb.collection('remo_users_private').doc(uid).delete().catch(() => {});
        this.fbDb.collection('remo_presence').doc(uid).delete().catch(() => {});
        return { ok: true };
      } catch (e) {
        console.warn('deleteUserFromCloud error:', e);
        return { ok: false, error: (e && e.message) || 'firestore_delete_failed' };
      }
    }
    return { ok: true };
  },

  deleteMyAccount(uid) {
    if (!uid) return;
    if (!this.deletedUserIds) this.deletedUserIds = new Set();
    this.deletedUserIds.add(uid);
    try {
      localStorage.setItem('remo_deleted_users', JSON.stringify([...this.deletedUserIds]));
    } catch (e) {}
    // Remove user posts
    const userPosts = (this.state.posts || []).filter((p) => p && (p.authorUid === uid || p.uid === uid));
    userPosts.forEach((p) => this.deletePostFromCloud(p.id));
    // Remove user profile
    this.state.users = (this.state.users || []).filter((u) => u.uid !== uid);
    if (localStorage.getItem(this.USER_KEY) === uid) {
      localStorage.removeItem(this.USER_KEY);
    }
    this.save(true, 'user_self_deleted');
    if (this.fbDb) {
      try {
        this.fbDb.collection('remo_users').doc(uid).delete().catch(() => {});
      } catch (e) {}
    }
    this.syncToFirestore('user_self_deleted', true);
  },

  async _deleteDocRefsInBatches(docRefs, chunkSize = 400) {
    if (!this.fbDb || !Array.isArray(docRefs) || docRefs.length === 0) return 0;
    let deleted = 0;
    for (let i = 0; i < docRefs.length; i += chunkSize) {
      const slice = docRefs.slice(i, i + chunkSize);
      const batch = this.fbDb.batch();
      slice.forEach((ref) => batch.delete(ref));
      await batch.commit();
      deleted += slice.length;
    }
    return deleted;
  },

  async purgeFakeUsersFromCloud() {
    if (!this.deletedUserIds) this.deletedUserIds = new Set();
    const fakeUids = new Set();
    let localRemoved = 0;
    this.state.users = (this.state.users || []).filter((u) => {
      const isFake = u && this.isFakeOrGuestUser(u);
      if (isFake) {
        if (u.uid) {
          fakeUids.add(u.uid);
          this.deletedUserIds.add(u.uid);
          if (this.presenceCache) this.presenceCache.delete(u.uid);
        }
        localRemoved++;
      }
      return !isFake;
    });
    try {
      localStorage.setItem('remo_deleted_users', JSON.stringify([...this.deletedUserIds]));
    } catch (e) {}
    this.save(true, 'purge_fake_users');

    let cloudDeleted = 0;
    if (this.fbDb) {
      try {
        const snap = await this.fbDb.collection('remo_users').get();
        const refsToDelete = [];
        const realUserDocs = [];
        const emailMigrateOps = [];
        snap.forEach((doc) => {
          const d = doc.data() || {};
          const candidate = Object.assign({ uid: doc.id }, d);
          if (this.isFakeOrGuestUser(candidate) || fakeUids.has(doc.id) || this.deletedUserIds.has(doc.id)) {
            refsToDelete.push(doc.ref);
            this.deletedUserIds.add(doc.id);
          } else {
            realUserDocs.push(doc);
            if (d.email && typeof firebase !== 'undefined' && firebase?.firestore?.FieldValue?.delete) {
              emailMigrateOps.push(
                this.fbDb.collection('remo_users_private').doc(doc.id).set({
                  uid: doc.id,
                  fbUid: d.fbUid || '',
                  email: d.email,
                  updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true }).then(() =>
                  doc.ref.update({ email: firebase.firestore.FieldValue.delete() })
                ).catch(() => {})
              );
            }
          }
        });
        cloudDeleted = await this._deleteDocRefsInBatches(refsToDelete, 400);
        if (emailMigrateOps.length > 0) {
          await Promise.allSettled(emailMigrateOps);
        }
        if (typeof this._applyCloudUsersSnap === 'function') {
          this._applyCloudUsersSnap({
            forEach: (fn) => realUserDocs.forEach(fn),
            docs: realUserDocs,
            size: realUserDocs.length,
            empty: realUserDocs.length === 0
          });
          const realCount = (this.state.users || []).filter((u) => u && u.uid && !this.isFakeOrGuestUser(u)).length;
          this.cloudTotalUsersCount = realCount;
          this._cloudUsersCountIsLowerBound = false;
          this._adminFullUsersHydrated = true;
          this._lastUsersDirFetchTs = Date.now();
        }
        if (typeof firebase !== 'undefined' && firebase?.firestore?.FieldValue?.delete) {
          await this.fbDb.collection('remo_ecosystem').doc('live_state').update({
            posts: firebase.firestore.FieldValue.delete(),
            supportTickets: firebase.firestore.FieldValue.delete(),
            settings: firebase.firestore.FieldValue.delete(),
            gamesHub: firebase.firestore.FieldValue.delete()
          }).catch(() => {});
        }

        // Also sweep any orphaned guest/fake presence markers cleanly
        try {
          const presSnap = await this.fbDb.collection('remo_presence').get();
          const presRefs = [];
          presSnap.forEach((doc) => {
            const d = doc.data() || {};
            const candidate = Object.assign({ uid: doc.id }, d);
            if (this.isFakeOrGuestUser(candidate) || fakeUids.has(doc.id) || this.deletedUserIds.has(doc.id)) {
              presRefs.push(doc.ref);
            }
          });
          await this._deleteDocRefsInBatches(presRefs, 400);
        } catch (presErr) {
          console.warn('purgeFakeUsers presence cleanup notice:', presErr);
        }

        try {
          localStorage.setItem('remo_deleted_users', JSON.stringify([...this.deletedUserIds]));
        } catch (e) {}
        this.save(true, 'purge_fake_users');
        console.log(`Purged ${cloudDeleted} fake/guest pioneer accounts from Firestore`);
      } catch (e) {
        console.warn('purgeFakeUsersFromCloud error:', e);
        window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'purge_users' } }));
        if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
        return { ok: false, localRemoved, cloudDeleted, error: (e && e.message) || 'cloud_purge_failed' };
      }
    }
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'purge_users' } }));
    if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
    return { ok: true, localRemoved, cloudDeleted };
  },

  syncDmToCloud(dm) {
    if (!this.fbDb || !dm || !dm.id) return;
    try {
      if (dm.read) {
        if (!this._recentlyReadDmIds) this._recentlyReadDmIds = new Map();
        this._recentlyReadDmIds.set(dm.id, Date.now());
      }
      const cleanDm = {
        id: dm.id,
        fromUid: dm.fromUid,
        fromName: dm.fromName || 'Citizen',
        fromCity: dm.fromCity || '',
        toUid: dm.toUid || 'u_admin_founder',
        text: dm.text || '',
        voiceUrl: dm.voiceUrl || '',
        envelopeCoins: Number(dm.envelopeCoins || 0),
        envelopeClaimed: Boolean(dm.envelopeClaimed),
        isRoyalAdmin: Boolean(dm.isRoyalAdmin),
        cardOffer: dm.cardOffer || null,
        isDailyMatch: Boolean(dm.isDailyMatch),
        dailyMatchKey: dm.dailyMatchKey || '',
        dailyMatchRewarded: Boolean(dm.dailyMatchRewarded),
        read: Boolean(dm.read),
        ts: Number(dm.ts || Date.now())
      };
      this.fbDb.collection('remo_direct_messages').doc(dm.id).set(cleanDm, { merge: true })
        .catch((err) => console.warn('Firestore sync DM notice:', err.message));
    } catch (e) {
      console.warn('syncDmToCloud error:', e);
    }
  },

  submitSupportTicket({ category = 'support', senderName = '', message = '' } = {}) {
    const cleanMsg = String(message || '').trim().slice(0, 1800);
    if (!cleanMsg) return { ok: false, error: 'empty' };
    const now = Date.now();
    if (this._lastSupportTicketTs && (now - this._lastSupportTicketTs) < 8000) {
      return { ok: false, error: 'cooldown' };
    }
    this._lastSupportTicketTs = now;

    const u = this.getCurrentUser();
    const isAdm = this.isCurrentUserAdmin();
    const cleanSender = String(senderName || (u && u.name) || 'Citizen').trim().slice(0, 60) || 'Citizen';
    const cleanCat = String(category || 'support').trim();
    const catLabels = {
      support: '🛠️ Tech Support',
      partnership: '🤝 Ad & Partnership',
      privacy: '🛡️ Privacy / GDPR',
      idea: '💡 Feature Idea'
    };
    const catBadge = catLabels[cleanCat] || '📩 Support';

    const ticket = {
      id: 'tkt_' + now + '_' + Math.random().toString(36).slice(2, 6),
      uid: u ? u.uid : ('u_visitor_' + now),
      senderName: cleanSender,
      passportNum: u ? (u.passportNum || '') : '',
      cityId: u ? (u.homeCity || 'montreal') : 'montreal',
      category: cleanCat,
      categoryLabel: catBadge,
      message: cleanMsg,
      status: 'open',
      replyText: '',
      repliedAt: 0,
      read: false,
      ts: now
    };

    if (!Array.isArray(this.state.supportTickets)) this.state.supportTickets = [];
    this.state.supportTickets.unshift(ticket);
    if (this.state.supportTickets.length > 60) {
      this.state.supportTickets = this.state.supportTickets.slice(0, 60);
    }

    const isAuthedFb = Boolean(this.fbAuth && this.fbAuth.currentUser);
    if (this.fbDb && isAuthedFb) {
      this.fbDb.collection('remo_support_tickets').doc(ticket.id).set(ticket, { merge: true })
        .catch((err) => console.warn('Support ticket cloud sync notice:', err.message));
    } else if (typeof fetch === 'function' && typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)) {
      fetch('/.netlify/functions/support-ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: ticket.id,
          category: ticket.category,
          senderName: ticket.senderName,
          cityId: ticket.cityId,
          message: ticket.message
        })
      }).catch((err) => console.warn('Support ticket server intake notice:', err && err.message));
    }

    // Also deliver directly to Founder's Messenger & Notification Bell when authenticated
    if (this.fbAuth && this.fbAuth.currentUser) {
      const dmFromUid = (isAdm || !u || u.uid === 'u_admin_founder') ? 'u_support_desk' : u.uid;
      const dmFromName = (isAdm || !u || u.uid === 'u_admin_founder') ? ('📩 ' + cleanSender) : cleanSender;
      const dmObj = {
        id: 'dm_' + ticket.id,
        fromUid: dmFromUid,
        fromName: dmFromName,
        fromCity: ticket.cityId,
        toUid: 'u_admin_founder',
        text: `🎫 [${catBadge}] (${cleanSender}${ticket.passportNum ? ' #' + ticket.passportNum : ''}): ${cleanMsg}`,
        read: false,
        ts: now
      };
      if (!Array.isArray(this.state.directMessages)) this.state.directMessages = [];
      this.state.directMessages.unshift(dmObj);
      this.syncDmToCloud(dmObj);

      this.addNotification({
        id: 'notif_' + ticket.id,
        toUid: 'u_admin_founder',
        fromUid: dmFromUid,
        fromName: dmFromName,
        fromCity: ticket.cityId,
        type: 'message',
        text: `🎫 [${catBadge}] ${cleanSender}: ${cleanMsg.slice(0, 90)}`,
        rawPreview: cleanMsg.slice(0, 120),
        ts: now
      });
    }

    this.save(true, 'support_ticket_created');
    return { ok: true, ticket };
  },

  replySupportTicket(ticketId, replyText) {
    const cleanReply = String(replyText || '').trim().slice(0, 1800);
    if (!ticketId || !cleanReply) return { ok: false };
    if (!Array.isArray(this.state.supportTickets)) this.state.supportTickets = [];
    const tkt = this.state.supportTickets.find((x) => x && x.id === ticketId);
    if (!tkt) return { ok: false };

    const now = Date.now();
    tkt.status = 'replied';
    tkt.replyText = cleanReply;
    tkt.repliedAt = now;
    tkt.read = true;

    const targetUid = tkt.uid || '';
    if (targetUid) {
      const dmReply = {
        id: 'dm_reply_' + now + '_' + Math.random().toString(36).slice(2, 5),
        fromUid: 'u_admin_founder',
        fromName: '🛡️ REMO Official Support',
        fromCity: 'montreal',
        toUid: targetUid,
        text: `🛡️ [REMO Official Support]: ${cleanReply}`,
        isRoyalAdmin: true,
        read: false,
        ts: now
      };
      if (!Array.isArray(this.state.directMessages)) this.state.directMessages = [];
      this.state.directMessages.unshift(dmReply);
      this.syncDmToCloud(dmReply);

      this.addNotification({
        id: 'notif_reply_' + now,
        toUid: targetUid,
        fromUid: 'u_admin_founder',
        fromName: '🛡️ REMO Official Support',
        fromCity: 'montreal',
        type: 'message',
        text: `🛡️ REMO Support: ${cleanReply.slice(0, 100)}`,
        rawPreview: cleanReply.slice(0, 120),
        ts: now
      });
    }

    if (this.fbDb && this.isCurrentUserAdmin()) {
      this.fbDb.collection('remo_support_tickets').doc(tkt.id).set({
        status: tkt.status,
        replyText: tkt.replyText,
        repliedAt: tkt.repliedAt,
        read: tkt.read
      }, { merge: true }).catch(() => {});
    }

    this.save(true, 'support_ticket_replied');
    return { ok: true, ticket: tkt };
  },

  deleteSupportTicket(ticketId) {
    if (!ticketId || !Array.isArray(this.state.supportTickets)) return;
    this.state.supportTickets = this.state.supportTickets.filter((x) => x && x.id !== ticketId);
    if (this.fbDb && this.isCurrentUserAdmin()) {
      this.fbDb.collection('remo_support_tickets').doc(ticketId).delete().catch(() => {});
    }
    this.save(true, 'support_ticket_deleted');
  },

  signOut() {
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.ADMIN_MODE_KEY);
    sessionStorage.removeItem('remo_admin_unlocked');
    try {
      sessionStorage.removeItem('remo_pending_signup');
      localStorage.removeItem('remo_pending_signup');
      sessionStorage.removeItem('remo_pending_google');
      localStorage.removeItem('remo_pending_google');
    } catch (e) {}
    this.setAdminUnlocked(false);
    this.state.directMessages = [];
    this.state.notifications = [];
    this.state.supportTickets = [];
    this._flushLocalSave();
    let p = Promise.resolve();
    if (this.fbAuth) {
      try {
        p = Promise.resolve(this.fbAuth.signOut()).catch(() => {});
      } catch (e) {}
    }
    if (typeof this.refreshPrivateCloudListeners === 'function') {
      this.refreshPrivateCloudListeners();
    }
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'auth' } }));
    return p;
  },

  async deleteMyOwnAccount() {
    const u = this.getCurrentUser();
    if (!u || !u.uid) return { ok: false, error: 'not_signed_in' };
    if (u.role === 'admin' || u.uid === 'u_admin_founder' || this.isCurrentUserAdmin()) {
      return { ok: false, error: 'founder_protected' };
    }
    const targetUid = u.uid;
    try {
      if (this.fbDb) {
        await Promise.allSettled([
          this.fbDb.collection('remo_users').doc(targetUid).delete(),
          this.fbDb.collection('remo_users_private').doc(targetUid).delete(),
          this.fbDb.collection('remo_presence').doc(targetUid).delete()
        ]);
      }
      this.state.users = (this.state.users || []).filter((x) => x && x.uid !== targetUid);
      try {
        localStorage.removeItem('remo_avatar_' + targetUid);
        localStorage.removeItem('remo_bio_' + targetUid);
      } catch (e) {}
      await this.signOut();
      return { ok: true, uid: targetUid };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'delete_failed' };
    }
  },

  addCoins(uid, delta, addCityPoints = 0) {
    const u = this.state.users.find((x) => x.uid === uid);
    if (!u || u.banned) return false;
    const rawDelta = Number(delta) || 0;
    const isAdm = this.isCurrentUserAdmin() || this.isAdminUnlocked();
    const cappedDelta = (!isAdm && rawDelta > 500) ? 500 : rawDelta;
    const finalDelta = (cappedDelta > 0 && addCityPoints > 0 && this.state.settings.happyHour2x) ? Math.min(500, cappedDelta * 2) : cappedDelta;
    if (finalDelta < 0 && u.coins + finalDelta < 0) return false;
    u.coins += finalDelta;
    if (finalDelta > 0) u.lifetimeCoins = (u.lifetimeCoins || 0) + finalDelta;
    if (addCityPoints > 0 && u.homeCity) {
      const pts = this.state.settings.happyHour2x ? addCityPoints * 2 : addCityPoints;
      this.state.cityScores[u.homeCity] = (this.state.cityScores[u.homeCity] || 1000) + pts;
      this._pendingCityScoreDeltas = this._pendingCityScoreDeltas || {};
      this._pendingCityScoreDeltas[u.homeCity] = (this._pendingCityScoreDeltas[u.homeCity] || 0) + pts;
    }
    if (finalDelta > 0) RemoAudio.play('coin');
    this.save(true, 'coins');
    this.syncUserToCloud(u);
    return true;
  },

  addCityScore(cityId, pts) {
    if (!cityId) return;
    const nPts = Number(pts || 0);
    if (!nPts) return;
    this.state.cityScores[cityId] = (this.state.cityScores[cityId] || 1000) + nPts;
    this._pendingCityScoreDeltas = this._pendingCityScoreDeltas || {};
    this._pendingCityScoreDeltas[cityId] = (this._pendingCityScoreDeltas[cityId] || 0) + nPts;
    this.save(true, 'city_score');
  },

  mintCardForUser(uid, cityId, rarityOverride, verifiedGps = false, customSpec = {}) {
    const u = this.state.users.find((x) => x.uid === uid);
    const city = getCityById(cityId);
    const serial = customSpec.serial || this.nextSerial();
    const card = {
      id: 'card_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      cityId: city.id,
      title: customSpec.title || '',
      subtitle: customSpec.subtitle || '',
      serial,
      maxSupply: customSpec.maxSupply || 1000,
      rarity: rarityOverride || customSpec.rarity || city.rarity || 'Epic',
      themeId: customSpec.themeId !== undefined ? customSpec.themeId : city.themeId,
      verifiedGps: !!verifiedGps,
      coinValue: customSpec.coinValue || city.baseValue || 8500,
      customPhotoDataUrl: customSpec.customPhotoDataUrl || '',
      postId: customSpec.postId || customSpec.communityPostId || '',
      communityPostId: customSpec.communityPostId || customSpec.postId || '',
      communityAuthorName: customSpec.communityAuthorName || '',
      security: customSpec.security || {
        guilloche: true, microtext: true, nfcChip: true,
        psaSlab: false, goldStamp: true, founderSig: true, redLensSecret: ''
      },
      ownerUid: uid || null,
      ownerName: u ? u.name : (customSpec.ownerName || 'REMO Drop'),
      mintedAt: Date.now()
    };
    this.state.droppedCardsPool.unshift(card);
    if (u) {
      u.cards = Array.isArray(u.cards) ? u.cards : [];
      if (!u.cards.some((x) => x && x.id === card.id)) {
        const cloudCardCopy = Object.assign({}, card);
        if (typeof cloudCardCopy.customPhotoDataUrl === 'string' && cloudCardCopy.customPhotoDataUrl.startsWith('data:') && cloudCardCopy.customPhotoDataUrl.length > 40000) {
          cloudCardCopy.customPhotoDataUrl = '';
        }
        u.cards.unshift(cloudCardCopy);
        if (u.cards.length > 60) u.cards = u.cards.slice(0, 60);
      }
      u.visas = Array.isArray(u.visas) ? u.visas : [];
      if (!u.visas.includes(city.id)) {
        u.visas.push(city.id);
      }
      if (!this.isFakeOrGuestUser(u) && this.fbDb) {
        this.syncUserToCloud(u);
      }
    }
    this.addCityScore(city.id, 30);
    this.save(true, 'card_minted', card);
    return card;
  },

  async syncCardToCloud(card) {
    if (!this.fbDb || !card || !card.id) return { ok: false, reason: 'no_db' };
    if (!this.fbAuth || !this.fbAuth.currentUser) return { ok: false, reason: 'unauthenticated' };
    try {
      const safeId = String(card.id).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 88);
      if (safeId.length < 3) return { ok: false, reason: 'invalid_id' };
      const cleanCard = Object.assign({}, card, { id: safeId });
      if (typeof cleanCard.customPhotoDataUrl === 'string' && cleanCard.customPhotoDataUrl.startsWith('data:') && cleanCard.customPhotoDataUrl.length > 40000) {
        cleanCard.customPhotoDataUrl = '';
      }
      if (!cleanCard.mintedAt) cleanCard.mintedAt = Date.now();
      cleanCard.updatedAt = Date.now();
      await this.fbDb.collection('remo_cards').doc(safeId).set(cleanCard, { merge: true });
      return { ok: true, id: safeId };
    } catch (err) {
      console.warn('Firestore remo_cards write notice:', err && err.message ? err.message : err);
      return { ok: false, reason: (err && err.code) || 'write_error' };
    }
  },

  async refreshCloudCardsPool(opts = {}) {
    if (!this.fbDb) return { ok: false, count: (this.state.droppedCardsPool || []).length };
    if (this._cardsFetchInFlight && !opts.force) return this._cardsFetchInFlight;
    const run = (async () => {
      try {
        const snap = await this.fbDb.collection('remo_cards').limit(300).get();
        const cloudMap = new Map();
        if (snap && typeof snap.forEach === 'function') {
          snap.forEach((doc) => {
            const c = doc.data();
            if (!c) return;
            if (!c.id) c.id = doc.id;
            cloudMap.set(String(c.id), c);
          });
        }
        const localPool = Array.isArray(this.state.droppedCardsPool) ? this.state.droppedCardsPool : [];
        const isAdm = this.isCurrentUserAdmin();
        const mergedMap = new Map(cloudMap);

        // Preserve local-only cards and backfill them to remo_cards when Admin syncs (unifies PC <-> Phone counts!)
        const toBackfill = [];
        localPool.forEach((lc) => {
          if (!lc || !lc.id) return;
          const cid = String(lc.id);
          if (!mergedMap.has(cid)) {
            mergedMap.set(cid, lc);
            if (isAdm && opts.backfillLocalIfAdmin) {
              toBackfill.push(lc);
            }
          }
        });

        const mergedArr = Array.from(mergedMap.values()).sort((a, b) => Number(b.mintedAt || 0) - Number(a.mintedAt || 0));
        const prevSig = localPool.map((c) => `${c && c.id}:${c && c.ownerUid}:${c && c.coinValue}`).join('|');
        const nextSig = mergedArr.map((c) => `${c && c.id}:${c && c.ownerUid}:${c && c.coinValue}`).join('|');
        this.state.droppedCardsPool = mergedArr;
        this._cloudCardsHydrated = true;

        if (toBackfill.length > 0) {
          await Promise.allSettled(toBackfill.slice(0, 60).map((c) => this.syncCardToCloud(c)));
        }
        if (prevSig !== nextSig) {
          this.save(false, 'cloud_cards_sync');
          window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_cards' } }));
        }
        return { ok: true, count: mergedArr.length, backfilled: toBackfill.length };
      } catch (err) {
        console.warn('Firestore remo_cards fetch notice:', err && err.message ? err.message : err);
        return { ok: false, count: (this.state.droppedCardsPool || []).length };
      } finally {
        this._cardsFetchInFlight = null;
      }
    })();
    this._cardsFetchInFlight = run;
    return run;
  },

  getUserCards(uid) {
    if (!uid) return [];
    const pool = Array.isArray(this.state.droppedCardsPool) ? this.state.droppedCardsPool : [];
    const u = (this.state.users || []).find((x) => x && x.uid === uid) || (this.getCurrentUser()?.uid === uid ? this.getCurrentUser() : null);
    const uName = u ? (u.name || '').trim().toLowerCase() : '';
    const aliasUids = new Set([uid]);
    if (u && u.fbUid) {
      aliasUids.add(u.fbUid);
      aliasUids.add('u_fb_' + u.fbUid);
    }
    if (u && u.role === 'admin') {
      aliasUids.add('u_admin_founder');
    }
    const poolCards = pool.filter((c) => {
      if (!c) return false;
      if (c.ownerUid && aliasUids.has(c.ownerUid)) return true;
      if (uName && c.owner && String(c.owner).trim().toLowerCase() === uName) return true;
      if (uName && c.ownerName && String(c.ownerName).trim().toLowerCase() === uName) return true;
      if (uName && c.subtitle && String(c.subtitle).toLowerCase().includes('moment by ' + uName)) return true;
      return false;
    });
    const directCards = (u && Array.isArray(u.cards)) ? u.cards : [];
    const map = new Map();
    poolCards.concat(directCards).forEach((c) => {
      if (c && (c.id || c.serial)) {
        const key = c.id || (c.cityId + '_' + c.serial);
        map.set(key, c);
      }
    });
    return Array.from(map.values());
  },

  /* ── Detect Social In-App Browser (TikTok, Instagram, FB) ── */
  isInAppBrowser() {
    const ua = navigator.userAgent || navigator.vendor || '';
    return /FBAN|FBAV|Instagram|BytedanceWebview|TikTok|Snapchat|Line\//i.test(ua);
  },

  /* ── Urban Geo-Vaults (Real-World AR Treasure Hunts) ── */
  _calcGeoDistKm(lat1, lon1, lat2, lon2) {
    if (typeof haversineKm === 'function') return haversineKm(lat1, lon1, lat2, lon2);
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  },

  claimGeoVault(vaultId, userLat, userLng, isSimulated = false) {
    if (!this.state || !Array.isArray(this.state.geoVaults)) return { success: false, reason: 'no_state' };
    const v = this.state.geoVaults.find((x) => x.id === vaultId);
    if (!v) return { success: false, reason: 'not_found' };

    const u = this.getCurrentUser() || this.ensureGuestOrCitizen('Explorer', '', v.cityId || 'montreal');
    v.unlockedBy = v.unlockedBy || [];
    if (v.unlockedBy.includes(u.uid)) {
      return { success: false, reason: 'already_claimed', vault: v };
    }

    // Strictly restrict simulated GPS unlock to verified Admin testing only
    const allowSim = Boolean(isSimulated && (this.isAdminUnlocked() || this.isCurrentUserAdmin()));

    // Anti-teleport + cooldown guard between GPS vault claims
    const tpCheck = this._checkAntiTeleport(u.uid, userLat, userLng, allowSim);
    if (!tpCheck.ok) {
      return Object.assign({ success: false, vault: v }, tpCheck);
    }

    const distKm = this._calcGeoDistKm(userLat, userLng, v.lat, v.lng);
    const radiusKm = (v.radiusMeters || 350) / 1000;

    if (!allowSim && distKm > radiusKm) {
      return {
        success: false,
        reason: 'too_far',
        distanceKm: distKm,
        radiusMeters: v.radiusMeters || 350,
        vault: v
      };
    }

    // Mark as unlocked
    v.unlockedBy.push(u.uid);

    // First Finder Hall of Fame engraving
    if (!v.firstClaimedBy) {
      v.firstClaimedBy = {
        uid: u.uid,
        name: u.name,
        passportNum: u.passportNum,
        timeStr: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        timestamp: Date.now()
      };
    }

    // Reward Coins
    const coinsWon = v.coinsReward || 250;
    this.addCoins(u.uid, coinsWon, 50);

    // Mint Bonus 4D City Card if configured
    let cardDrop = null;
    if (v.cardCityId) {
      cardDrop = this.mintCardForUser(u.uid, v.cardCityId, v.rarity || 'Mythic 4D', true, {
        title: v.title_en || 'Geo-Vault Treasure Card',
        subtitle: `Discovered at ${v.title_en}`,
        verifiedGps: true,
        coinValue: 9500
      });
    }

    this.save(true, 'geovault_claimed', { vaultId, uid: u.uid, coins: coinsWon });
    return {
      success: true,
      vault: v,
      distanceKm: distKm,
      coinsWon,
      cardDrop
    };
  },

  buryNewGeoVault(data) {
    if (!this.state) return null;
    if (!this.isAdminUnlocked() && !this.isCurrentUserAdmin()) {
      return { success: false, reason: 'admin_only' };
    }
    this.state.geoVaults = this.state.geoVaults || [];
    const u = this.getCurrentUser() || this.ensureGuestOrCitizen('Admin Founder', '', data.cityId || 'montreal');

    const bountyCoins = Math.max(50, Number(data.coinsReward) || 150);
    const tier = data.tier || (bountyCoins >= 500 ? 'diamond' : (bountyCoins >= 250 ? 'gold' : 'wood'));

    const newVault = {
      id: 'vault_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      cityId: data.cityId || u.homeCity || 'montreal',
      address: data.address || '',
      title_en: data.title_en || data.title || 'Secret Landmark Vault',
      title_fr: data.title_fr || data.title_en || data.title || 'Coffre Secret Urbain',
      hint_en: data.hint_en || data.hint || 'Look closely around the landmark coordinates...',
      hint_fr: data.hint_fr || data.hint_en || data.hint || 'Observez attentivement autour des coordonnées du lieu...',
      lat: Number(data.lat) || 45.5017,
      lng: Number(data.lng) || -73.5673,
      radiusMeters: Math.max(100, Math.min(2000, Number(data.radiusMeters) || 350)),
      coinsReward: bountyCoins,
      tier: tier,
      rarity: data.rarity || (tier === 'diamond' ? 'Mythic 4D' : (tier === 'gold' ? 'Legendary Gold' : 'Urban Rare')),
      cardCityId: data.cardCityId || data.cityId,
      sponsorName: u.name || 'REMO Admin',
      creatorUid: u.uid,
      unlockedBy: [],
      firstClaimedBy: null,
      createdAt: Date.now()
    };

    this.state.geoVaults.unshift(newVault);
    this.state.latestChestAlert = {
      id: newVault.id,
      cityId: newVault.cityId,
      tier: newVault.tier,
      coinsReward: newVault.coinsReward,
      timestamp: Date.now()
    };
    this.save(true, 'geovault_buried', newVault);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('remo:worldchest_dropped', { detail: newVault }));
    }
    return { success: true, vault: newVault };
  },

  /* ── 🛂 4D Sovereign Border Control & Live GPS Passport Stamping ── */
  verifyAndStampGpsBorder(userUid, coords) {
    if (!this.state || !coords) return { ok: false, reason: 'invalid_coords' };
    const u = userUid ? (this.state.users || []).find((x) => x.uid === userUid) : this.getCurrentUser();
    if (!u) return { ok: false, reason: 'no_user' };

    const uLat = Number(coords.latitude);
    const uLng = Number(coords.longitude);
    if (isNaN(uLat) || isNaN(uLng)) return { ok: false, reason: 'invalid_coords' };

    const allCities = (typeof REMO_CITIES_DATA !== 'undefined' && REMO_CITIES_DATA.cities) ? REMO_CITIES_DATA.cities : [];
    let closestCity = null;
    let minDistKm = Infinity;

    allCities.forEach((c) => {
      const cLat = typeof c.lat === 'number' ? c.lat : (c.coords ? c.coords.lat : 0);
      const cLng = typeof c.lng === 'number' ? c.lng : (c.coords ? c.coords.lng : 0);
      const d = this._calcGeoDistKm(uLat, uLng, cLat, cLng);
      if (d < minDistKm) {
        minDistKm = d;
        closestCity = c;
      }
    });

    if (!closestCity) return { ok: false, reason: 'no_cities' };

    u.gpsBorderVisas = Array.isArray(u.gpsBorderVisas) ? u.gpsBorderVisas : [];
    const existingIndex = u.gpsBorderVisas.findIndex((v) => v.cityId === closestCity.id);

    const inRange = minDistKm <= 45; // 45km radius covers any metropolitan area
    if (!inRange) {
      return {
        ok: false,
        reason: 'too_far',
        closestCity,
        distanceKm: Math.round(minDistKm),
        userLat: uLat,
        userLng: uLng
      };
    }

    const now = Date.now();
    const stampData = {
      id: 'bdr_' + closestCity.id + '_' + now,
      cityId: closestCity.id,
      cityName_en: closestCity.name_en || closestCity.name,
      cityName_fr: closestCity.name_fr || closestCity.name,
      flag: closestCity.flag,
      code: closestCity.code || closestCity.id.toUpperCase().slice(0, 3),
      lat: Math.round(uLat * 100) / 100,
      lng: Math.round(uLng * 100) / 100,
      accuracy: Math.round(coords.accuracy || 25),
      stampedAt: now,
      serial: `BDR-${closestCity.code || 'REMO'}-${String(u.gpsBorderVisas.length + 1).padStart(3, '0')}`
    };

    let bonusAwarded = 0;
    let isNew = false;
    if (existingIndex === -1) {
      isNew = true;
      u.gpsBorderVisas.push(stampData);
      bonusAwarded = 150;
      this.addCoins(u.uid, bonusAwarded, 25);
      if (!Array.isArray(u.visas)) u.visas = [];
      if (!u.visas.includes(closestCity.id)) u.visas.push(closestCity.id);
    } else {
      u.gpsBorderVisas[existingIndex] = stampData;
    }

    const count = u.gpsBorderVisas.length;
    let diplomaticTitle = 'Attaché Diplomatique';
    if (count >= 5) diplomaticTitle = 'Ambassadeur Mondial';
    else if (count >= 3) diplomaticTitle = 'Globetrotter Vérifié';
    else diplomaticTitle = 'Attaché Diplomatique';

    u.diplomaticRank = diplomaticTitle;

    this.save(true, 'gps_border_stamp', { uid: u.uid, cityId: closestCity.id, count });
    return {
      ok: true,
      isNew,
      closestCity,
      stamp: stampData,
      distanceKm: Math.round(minDistKm),
      bonusAwarded,
      totalGpsVisas: count,
      diplomaticTitle
    };
  },

  /* ── Sovereign REMO Coin Serialization Bureau (Admin Exclusive) ── */
  mintSerializedCoin(serialStr, coinsVal = 500, targetUid = '', note = '', alloy = 'genesis') {
    if (!this.state) return { success: false, reason: 'no_state' };
    this.state.serializedCoins = this.state.serializedCoins || [];

    const cleanSerial = String(serialStr || '').trim().replace(/^#+/, '') || String(this.state.serializedCoins.length + 1).padStart(4, '0');
    
    // Check if duplicate serial
    if (this.state.serializedCoins.some((c) => c.serial.toLowerCase() === cleanSerial.toLowerCase())) {
      return { success: false, reason: 'duplicate_serial', serial: cleanSerial };
    }

    const val = Math.max(0, Math.round(Number(coinsVal) || 0));
    let recipientUser = targetUid && targetUid !== 'vault' ? this.state.users.find((u) => u.uid === targetUid) : null;
    const cleanAlloy = ['genesis', 'platinum', 'obsidian', 'urban'].includes(alloy) ? alloy : 'genesis';

    const newCoin = {
      id: 'sc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      serial: cleanSerial,
      coinsValue: val,
      alloy: cleanAlloy,
      ownerUid: recipientUser ? recipientUser.uid : 'u_admin_founder',
      ownerName: recipientUser ? recipientUser.name : 'Founder Treasury Vault',
      mintedAt: Date.now(),
      status: recipientUser ? 'assigned' : 'vault',
      note: note.trim() || `Official Mint #${cleanSerial} [${cleanAlloy.toUpperCase()}]`
    };

    this.state.serializedCoins.unshift(newCoin);

    // If assigned to a citizen, credit the coins to their balance & send royal DM
    if (recipientUser && val > 0) {
      recipientUser.coins = (recipientUser.coins || 0) + val;
      recipientUser.lifetimeCoins = (recipientUser.lifetimeCoins || 0) + val;

      this.state.directMessages = this.state.directMessages || [];
      this.state.directMessages.push({
        id: 'dm_royal_coin_' + Date.now(),
        fromUid: 'u_admin_founder',
        fromName: '👑 REMO Treasury',
        toUid: recipientUser.uid,
        text: `👑 [ROYAL SOVEREIGN COIN #${cleanSerial}]: You have been granted Official Serialized REMO Coin #${cleanSerial} containing +${val} 🪙 REMO Coins! ${note ? `Message: "${note}"` : ''}`,
        ts: Date.now()
      });
    }

    RemoAudio.play('fanfare');
    this.save(true, 'coin_serialized_minted', newCoin);
    return { success: true, coin: newCoin, recipient: recipientUser };
  },

  getSerializedCoins() {
    return (this.state && this.state.serializedCoins) || [];
  },

  COIN_ALLOYS: {
    genesis: {
      id: 'genesis',
      name: 'Genesis Proof (24K Gold & Titanium)',
      nameFr: 'Épreuve Genesis (Or 24K & Titane)',
      icon: '🌟',
      badgeColor: '#fbbf24',
      badgeBg: 'rgba(251,191,36,0.18)',
      rimBorder: '#f59e0b',
      glow: 'rgba(251, 191, 36, 0.55)',
      filter: 'sepia(0.18) saturate(1.22) brightness(1.04)',
      goldGrad: ['#fffbeb', '#fef08a', '#eab308', '#ca8a04', '#854d0e'],
      sound: 'goldchime',
      spec: '99.9% 24K Fine Gold & Grade 5 Titanium'
    },
    platinum: {
      id: 'platinum',
      name: 'Royal Platinum & Sapphire (Ambassador VIP)',
      nameFr: 'Platine Royal & Saphir (Ambassadeur VIP)',
      icon: '💎',
      badgeColor: '#38bdf8',
      badgeBg: 'rgba(56,189,248,0.18)',
      rimBorder: '#93c5fd',
      glow: 'rgba(56, 189, 248, 0.55)',
      filter: 'hue-rotate(185deg) saturate(1.3) brightness(1.12)',
      goldGrad: ['#f0fdf4', '#e0f2fe', '#38bdf8', '#0284c7', '#0c4a6e'],
      sound: 'crystalchime',
      spec: '95% Pure Mirror Platinum with Sapphire Crystal Core'
    },
    obsidian: {
      id: 'obsidian',
      name: 'Cyber Obsidian & Emerald Neon (Night Rare)',
      nameFr: 'Cyber Obsidienne & Émeraude Néon (Édition Nuit)',
      icon: '⚡',
      badgeColor: '#34d399',
      badgeBg: 'rgba(52,211,153,0.18)',
      rimBorder: '#10b981',
      glow: 'rgba(16, 185, 129, 0.55)',
      filter: 'hue-rotate(95deg) brightness(0.92) contrast(1.25)',
      goldGrad: ['#ecfdf5', '#a7f3d0', '#34d399', '#059669', '#064e3b'],
      sound: 'cybersound',
      spec: 'Volcanic Obsidian Glass with Radiant Emerald Neon Matrix'
    },
    urban: {
      id: 'urban',
      name: 'Urban Sovereign (Aged Brass & Steel)',
      nameFr: 'Souverain Urbain (Laiton Antique & Acier)',
      icon: '🪙',
      badgeColor: '#fb923c',
      badgeBg: 'rgba(251,146,60,0.18)',
      rimBorder: '#d97706',
      glow: 'rgba(249, 115, 22, 0.55)',
      filter: 'sepia(0.42) saturate(0.95) contrast(1.12)',
      goldGrad: ['#fff7ed', '#fed7aa', '#f97316', '#c2410c', '#7c2d12'],
      sound: 'brassclink',
      spec: 'Urban Heavy Antiqued Brass & Gunmetal Industrial Steel'
    }
  },

  getAlloyConfig(alloyId) {
    return this.COIN_ALLOYS[alloyId] || this.COIN_ALLOYS.genesis;
  },

  /* ── Dedicated Firebase Cloud Infrastructure & Realtime Sync ── */
  DEFAULT_FIREBASE_CONFIG: {
    apiKey: "AIzaSyCEuOszFOEspkoj0vgfQxHrwhv65Pa1U1U",
    authDomain: "remo-world.firebaseapp.com",
    projectId: "remo-world",
    storageBucket: "remo-world.firebasestorage.app",
    messagingSenderId: "536603686704",
    appId: "1:536603686704:web:1fddedb557b3a0cf963af5",
    measurementId: "G-TBWJYSC60M"
  },

  getFirebaseConfig() {
    try {
      const raw = localStorage.getItem(this.FB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return this.DEFAULT_FIREBASE_CONFIG;
  },

  saveFirebaseConfig(cfgObj) {
    if (!cfgObj || !cfgObj.apiKey || !cfgObj.projectId) {
      localStorage.removeItem(this.FB_KEY);
      return false;
    }
    localStorage.setItem(this.FB_KEY, JSON.stringify(cfgObj));
    this.initFirebaseIfConfigured();
    return true;
  },

  waitForAuthReady(timeoutMs = 1800) {
    if (!this.fbAuth || this._fbAuthResolved) return Promise.resolve(this.fbAuth ? this.fbAuth.currentUser : null);
    return new Promise((resolve) => {
      this._authReadyResolvers = this._authReadyResolvers || [];
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve(this.fbAuth ? this.fbAuth.currentUser : null);
      };
      this._authReadyResolvers.push(finish);
      setTimeout(finish, timeoutMs);
    });
  },

  initFirebaseIfConfigured() {
    const cfg = this.getFirebaseConfig();
    if (!cfg || !cfg.apiKey || typeof firebase === 'undefined') return false;
    try {
      if (!firebase.apps.length) {
        this.fbApp = firebase.initializeApp(cfg);
      } else {
        this.fbApp = firebase.app();
      }
      if (firebase.firestore) {
        this.fbDb = firebase.firestore();
        this.startFirestoreSync();
      }
      if (firebase.auth) {
        this.fbAuth = firebase.auth();
        try {
          if (typeof this.fbAuth.setPersistence === 'function' && firebase.auth.Auth?.Persistence?.LOCAL) {
            this.fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
          }
        } catch (ePers) {}
        if (typeof this.fbAuth.getRedirectResult === 'function') {
          this.fbAuth.getRedirectResult().then((res) => {
            if (res && res.user) {
              const fbU = res.user;
              const fbEmail = this._getFbEmail(fbU);
              const isAdminEmail = Boolean(fbU.emailVerified === true && (this._fbAdminClaim === true || this.isAdminEmail(fbEmail)));
              let chosenCity = 'montreal';
              try {
                const rawG = sessionStorage.getItem('remo_pending_google') || localStorage.getItem('remo_pending_google');
                if (rawG) {
                  const pg = JSON.parse(rawG);
                  if (pg && pg.cityId) chosenCity = pg.cityId;
                }
                sessionStorage.removeItem('remo_pending_google');
                localStorage.removeItem('remo_pending_google');
              } catch (e) {}
              const u = this.ensureGuestOrCitizen(fbU.displayName || (isAdminEmail ? 'REMO Founder' : 'Citizen'), fbEmail, chosenCity, isAdminEmail, fbU.uid);
              if (u && isAdminEmail) this.setAdminUnlocked(true);
              if (typeof document !== 'undefined') document.getElementById('authModal')?.classList.remove('open');
              if (typeof syncHeaderAndSidebars === 'function') syncHeaderAndSidebars();
              if (typeof renderSocialFeed === 'function') renderSocialFeed();
              if (typeof renderPassportView === 'function') renderPassportView();
              if (typeof remoToast === 'function') {
                const lang = (typeof REMO_I18N !== 'undefined' && REMO_I18N.getLang) ? REMO_I18N.getLang() : 'en';
                remoToast(isAdminEmail ? (lang === 'fr' ? '👑 Session Fondateur Admin activée !' : '👑 Founder Admin session active!') : (lang === 'fr' ? `🎉 Bienvenue ${u ? u.name : ''} !` : `🎉 Welcome ${u ? u.name : ''}!`), 'fanfare');
              }
            }
          }).catch((err) => {
            if (err && typeof remoToast === 'function' && err.code !== 'auth/no-current-user') {
              remoToast('Google Sign-In: ' + (err.message || err.code));
            }
          });
        }
        this._fbAuthResolved = false;
        this.fbAuth.onAuthStateChanged(async (fbU) => {
          this._fbAuthResolved = true;
          if (Array.isArray(this._authReadyResolvers) && this._authReadyResolvers.length > 0) {
            const list = this._authReadyResolvers.splice(0);
            list.forEach((fn) => { try { fn(); } catch (e) {} });
          }
          if (fbU) {
            if (!this._isFbUserVerified(fbU) && typeof fbU.reload === 'function') {
              try {
                await fbU.reload();
                fbU = (this.fbAuth && this.fbAuth.currentUser) || fbU;
                if (fbU && fbU.emailVerified && typeof fbU.getIdToken === 'function') {
                  await fbU.getIdToken(true);
                }
              } catch (eReload) {}
            }
            const isVerified = this._isFbUserVerified(fbU);
            if (!isVerified) {
              this.setAdminUnlocked(false);
              return;
            }
            const fbEmail = this._getFbEmail(fbU);
            let isAdminEmail = Boolean(fbU.emailVerified === true && (this._fbAdminClaim === true || this.isAdminEmail(fbEmail)));
            if (fbU.emailVerified === true) {
              const serverAdminOk = await this.verifyAdminSessionOnServer(fbU).catch(() => isAdminEmail);
              if (serverAdminOk || this._fbAdminClaim === true) isAdminEmail = true;
            }

            // Hydrate authoritative Cloud profile BEFORE creating/updating local profile so default values never overwrite Cloud coins/avatar/cards
            if (this.fbDb && !this._usersCloudSyncedOnce) {
              try {
                const targetDocId = isAdminEmail ? 'u_admin_founder' : ('u_fb_' + fbU.uid);
                let cloudSnap = await this.fbDb.collection('remo_users').doc(targetDocId).get().catch(() => null);
                if ((!cloudSnap || !cloudSnap.exists) && !isAdminEmail) {
                  const qSnap = await this.fbDb.collection('remo_users').where('fbUid', '==', fbU.uid).limit(1).get().catch(() => null);
                  if (qSnap && !qSnap.empty) cloudSnap = qSnap.docs[0];
                }
                if (this.fbAuth && this.fbAuth.currentUser?.uid !== fbU.uid) return;
                if (cloudSnap && cloudSnap.exists) {
                  const cUser = cloudSnap.data();
                  if (cUser) {
                    cUser.uid = cUser.uid || cloudSnap.id;
                    this.state.users = Array.isArray(this.state.users) ? this.state.users : [];
                    const exIdx = this.state.users.findIndex((x) => x && x.uid === cUser.uid);
                    if (exIdx >= 0) {
                      const prev = this.state.users[exIdx];
                      if (!cUser.avatarUrl && prev.avatarUrl) cUser.avatarUrl = prev.avatarUrl;
                      if (!Array.isArray(cUser.cards) && Array.isArray(prev.cards)) cUser.cards = prev.cards;
                      this.state.users[exIdx] = Object.assign({}, prev, cUser);
                    } else {
                      this.state.users.push(cUser);
                    }
                  }
                }
              } catch (eHyd) {}
              if (this.fbAuth && this.fbAuth.currentUser?.uid !== fbU.uid) return;
            }

            let pendingName = fbU.displayName || '';
            let pendingCity = 'montreal';
            try {
              const rawPending = sessionStorage.getItem('remo_pending_signup') || localStorage.getItem('remo_pending_signup');
              if (rawPending) {
                const parsed = JSON.parse(rawPending);
                if (parsed && parsed.email && parsed.email.toLowerCase().trim() === fbEmail.toLowerCase()) {
                  if (parsed.name && parsed.name !== 'REMO Pioneer') pendingName = parsed.name;
                  if (parsed.cityId) pendingCity = parsed.cityId;
                }
              }
              const rawG = sessionStorage.getItem('remo_pending_google') || localStorage.getItem('remo_pending_google');
              if (rawG) {
                const pg = JSON.parse(rawG);
                if (pg && pg.cityId) pendingCity = pg.cityId;
              }
            } catch (e) {}
            if (!isAdminEmail) {
              this.setAdminUnlocked(false);
            }
            const u = this.ensureGuestOrCitizen(pendingName || (isAdminEmail ? 'REMO Founder' : 'Citizen'), fbEmail, pendingCity, isAdminEmail, fbU.uid);
            if (u) {
              u.emailVerified = true;
              u.fbUid = fbU.uid;
              if (fbEmail && !u.email) u.email = fbEmail;
            }
            if (u && u.banned && !isAdminEmail) {
              this.setAdminUnlocked(false);
              this.refreshPrivateCloudListeners();
              if (typeof remoToast === 'function') {
                remoToast('⛔ Account suspended by REMO Moderation.', 'error');
              }
              return;
            }
            if (isAdminEmail) {
              this.setAdminUnlocked(true);
            } else {
              this.setAdminUnlocked(false);
            }
            this.refreshPrivateCloudListeners();
            if (typeof syncHeaderAndSidebars === 'function') syncHeaderAndSidebars();
            if (typeof updateAuthHeaderUI === 'function') updateAuthHeaderUI();
            if (typeof renderPassportView === 'function') renderPassportView();
            if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
          } else {
            this.setAdminUnlocked(false);
            // If local USER_KEY still points to a signed-in user or founder, clear it cleanly on sign-out
            const curUid = localStorage.getItem(this.USER_KEY) || '';
            const curLocal = (this.state?.users || []).find((x) => x && x.uid === curUid);
            if (curUid === 'u_admin_founder' || curUid.startsWith('u_fb_') || (curLocal && !this.isFakeOrGuestUser(curLocal))) {
              localStorage.removeItem(this.USER_KEY);
            }
            this.refreshPrivateCloudListeners();
            if (typeof syncHeaderAndSidebars === 'function') syncHeaderAndSidebars();
            if (typeof updateAuthHeaderUI === 'function') updateAuthHeaderUI();
            if (typeof renderPassportView === 'function') renderPassportView();
            if (typeof renderSocialFeed === 'function') renderSocialFeed();
            if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
          }
        });
      }
      console.log('%c☁️ REMO Firebase Cloud Connected: ' + cfg.projectId, 'color:#10b981;font-weight:bold;');
      return true;
    } catch (e) {
      console.warn('Firebase init deferred:', e.message);
      return false;
    }
  },

  _mergeDmSnapshot(snap, stateObj) {
    if (!snap) return;
    let hasNew = false;
    const curU = this.getCurrentUser();
    const myUid = curU ? curU.uid : null;
    const isAdm = this.isCurrentUserAdmin();
    const lang = (typeof REMO_I18N !== 'undefined' && REMO_I18N.getLang) ? REMO_I18N.getLang() : 'en';
    if (!Array.isArray(this.state.directMessages)) this.state.directMessages = [];

    snap.docChanges().forEach((change) => {
      const dm = change.doc.data();
      if (!dm || !dm.id) return;
      if (dm.id === 'dm1' || dm.id === 'dm_env_demo_1') dm.read = true;
      const recentlyReadTs = this._recentlyReadDmIds ? (this._recentlyReadDmIds.get(dm.id) || 0) : 0;
      if (recentlyReadTs && (Date.now() - recentlyReadTs < 15000)) {
        dm.read = true;
      }

      if (change.type === 'added') {
        const existingIdx = this.state.directMessages.findIndex((x) => x.id === dm.id);
        if (existingIdx < 0) {
          this.state.directMessages.push(dm);
          hasNew = true;
          const isForMe = (myUid && (dm.toUid === myUid || (isAdm && (dm.toUid === 'u_admin_founder' || !dm.toUid)))) && dm.fromUid !== myUid;
          const isFreshLive = !stateObj.isInitial || (Date.now() - (dm.ts || 0) < 35000);
          if (isForMe && !dm.read && isFreshLive) {
            try { RemoAudio.play('chime'); } catch (e) {}
            const msgPreview = dm.text || (dm.voiceUrl
              ? (lang === 'fr' ? '🎙️ Note vocale privée' : '🎙️ Private voice note')
              : (dm.envelopeCoins > 0
                ? (lang === 'fr' ? `🧧 Enveloppe +${dm.envelopeCoins} 🪙` : `🧧 +${dm.envelopeCoins} 🪙 Envelope`)
                : (lang === 'fr' ? '✉️ Nouveau message privé' : '✉️ New private message')));
            if (typeof showHeadsUpNotification === 'function') {
              showHeadsUpNotification({ type: 'message', title: `@${dm.fromName || 'Citizen'}`, text: msgPreview, partnerUid: dm.fromUid });
            }
            if (typeof triggerNativeDeviceNotification === 'function') {
              triggerNativeDeviceNotification({
                title: `💌 @${dm.fromName || 'Citizen'} • REMO`,
                body: msgPreview,
                tag: 'remo_dm_' + dm.fromUid,
                data: { type: 'message', partnerUid: dm.fromUid, url: './index.html?view=messages' }
              });
            }
          }
        } else {
          const prev = this.state.directMessages[existingIdx];
          if (prev.read || recentlyReadTs) dm.read = true;
          this.state.directMessages[existingIdx] = Object.assign({}, prev, dm);
          hasNew = true;
        }
      } else if (change.type === 'modified') {
        const idx = this.state.directMessages.findIndex((x) => x.id === dm.id);
        if (idx >= 0) {
          const prev = this.state.directMessages[idx];
          if (recentlyReadTs) dm.read = true;
          this.state.directMessages[idx] = Object.assign({}, prev, dm);
          hasNew = true;
        }
      } else if (change.type === 'removed') {
        this.state.directMessages = this.state.directMessages.filter((x) => x.id !== dm.id);
        hasNew = true;
      }
    });

    this.state.directMessages.sort((a, b) => (a.ts || 0) - (b.ts || 0));
    stateObj.isInitial = false;
    if (hasNew) {
      this.save(false, 'cloud_dms');
      window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_dms' } }));
      if (typeof renderDirectMessagesView === 'function' && typeof currentRemoView !== 'undefined' && currentRemoView === 'messages') {
        renderDirectMessagesView();
      }
      if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
    }
    if (typeof updateUnreadBadges === 'function') updateUnreadBadges();
    if (typeof renderNotificationsList === 'function' && document.getElementById('notificationsModal')?.classList.contains('open')) {
      renderNotificationsList();
    }
  },

  _mergeNotifSnapshot(snap, stateObj) {
    if (!snap) return;
    const curU = this.getCurrentUser();
    const myUid = curU ? curU.uid : null;
    const isAdm = this.isCurrentUserAdmin();
    if (!Array.isArray(this.state.notifications)) this.state.notifications = [];
    const localReadSet = this.getLocalReadNotifIds();

    snap.docChanges().forEach((change) => {
      const n = change.doc.data();
      if (!n || !n.id) return;
      if (localReadSet.has(n.id)) n.read = true;
      if (change.type === 'added') {
        const idx = this.state.notifications.findIndex((x) => x.id === n.id);
        if (idx < 0) {
          this.state.notifications.unshift(n);
          const isForMe = myUid && (n.toUid === myUid || (isAdm && (n.toUid === 'u_admin_founder' || !n.toUid))) && n.fromUid !== myUid;
          const isFreshLive = !stateObj.isInitial || (Date.now() - (n.ts || 0) < 35000);
          if (isForMe && !n.read && n.type !== 'message' && isFreshLive) {
            try { RemoAudio.play('goldchime'); } catch (e) {}
            if (typeof showHeadsUpNotification === 'function') {
              const formattedDesc = (typeof formatNotificationDesc === 'function') ? formatNotificationDesc(n) : (n.text || '');
              showHeadsUpNotification({ type: n.type, title: `@${n.fromName || 'Citizen'}`, text: formattedDesc, emoji: n.emoji, postId: n.postId, partnerUid: n.fromUid });
              if (typeof triggerNativeDeviceNotification === 'function') {
                triggerNativeDeviceNotification({
                  title: `🔔 @${n.fromName || 'Citizen'} • REMO`,
                  body: formattedDesc,
                  tag: 'remo_notif_' + n.id,
                  data: { type: n.type, postId: n.postId || '', partnerUid: n.fromUid || '', url: n.postId ? `./index.html?post=${n.postId}` : './index.html' }
                });
              }
            }
          }
        } else {
          if (this.state.notifications[idx].read || localReadSet.has(n.id)) n.read = true;
          this.state.notifications[idx] = Object.assign({}, this.state.notifications[idx], n);
        }
      } else if (change.type === 'modified') {
        const idx = this.state.notifications.findIndex((x) => x.id === n.id);
        if (idx >= 0) {
          if (localReadSet.has(n.id)) n.read = true;
          this.state.notifications[idx] = n;
        }
      } else if (change.type === 'removed') {
        this.state.notifications = this.state.notifications.filter((x) => x.id !== n.id);
      }
    });

    stateObj.isInitial = false;
    this.state.notifications.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    if (this.state.notifications.length > 80) this.state.notifications = this.state.notifications.slice(0, 80);
    this.save(false, 'cloud_notifs');
    if (typeof updateUnreadBadges === 'function') updateUnreadBadges();
    if (typeof renderNotificationsList === 'function') renderNotificationsList();
  },

  refreshPrivateCloudListeners() {
    if (!this.fbDb) return;
    const curFb = this.fbAuth && this.fbAuth.currentUser;
    const isGoogle = Boolean(curFb && Array.isArray(curFb.providerData) && curFb.providerData.some((p) => p && p.providerId === 'google.com'));
    const isVerified = Boolean(curFb && (curFb.emailVerified === true || isGoogle));
    const isAdm = this.isCurrentUserAdmin();
    const curU = this.getCurrentUser();
    const myUid = (curU && curU.uid) || (curFb ? ('u_fb_' + curFb.uid) : '');
    const nextKey = isVerified ? `${curFb.uid}:${myUid}:${isAdm ? 1 : 0}` : 'anon';
    if (this._privAuthKey === nextKey && Array.isArray(this._privUnsubs) && this._privUnsubs.length > 0) return;

    if (Array.isArray(this._privUnsubs)) {
      this._privUnsubs.forEach((fn) => { try { if (typeof fn === 'function') fn(); } catch (e) {} });
    }
    this._privUnsubs = [];
    this._privAuthKey = nextKey;

    if (!isVerified || !curFb) {
      if (this._adminPrivateEmailsMap) this._adminPrivateEmailsMap.clear();
      return;
    }
    if (!isAdm && this._adminPrivateEmailsMap) {
      this._adminPrivateEmailsMap.clear();
    }

    const dmState = { isInitial: true };
    const notifState = { isInitial: true };
    const ticketCb = (snap) => {
      if (!snap) return;
      const list = [];
      snap.forEach((doc) => {
        const d = doc.data();
        if (d && d.id) list.push(d);
      });
      this.state.supportTickets = list.sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0)).slice(0, 60);
      this.save(false, 'cloud_tickets');
      if (typeof renderAdminSupportTicketsTables === 'function') renderAdminSupportTicketsTables();
      if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
    };

    if (isAdm) {
      this._adminPrivateEmailsMap = this._adminPrivateEmailsMap || new Map();
      this._privUnsubs.push(
        this.fbDb.collection('remo_direct_messages').orderBy('ts', 'desc').limit(150)
          .onSnapshot((s) => this._mergeDmSnapshot(s, dmState), (err) => console.warn('DM admin watch notice:', err.message)),
        this.fbDb.collection('remo_notifications').orderBy('ts', 'desc').limit(80)
          .onSnapshot((s) => this._mergeNotifSnapshot(s, notifState), (err) => console.warn('Notif admin watch notice:', err.message)),
        this.fbDb.collection('remo_support_tickets').orderBy('ts', 'desc').limit(60)
          .onSnapshot(ticketCb, (err) => console.warn('Support ticket watch notice:', err.message)),
        this.fbDb.collection('remo_users_private').limit(250)
          .onSnapshot((snap) => {
            if (!snap || !this.isCurrentUserAdmin()) return;
            this._adminPrivateEmailsMap = this._adminPrivateEmailsMap || new Map();
            const fbMap = new Map();
            snap.forEach((doc) => {
              const pd = doc.data();
              if (!pd || !pd.email) return;
              const em = String(pd.email).trim();
              if (!em) return;
              this._adminPrivateEmailsMap.set(doc.id, em);
              if (pd.uid) this._adminPrivateEmailsMap.set(pd.uid, em);
              if (pd.fbUid) {
                fbMap.set(pd.fbUid, em);
                this._adminPrivateEmailsMap.set('u_fb_' + pd.fbUid, em);
              }
            });
            let updated = false;
            (this.state.users || []).forEach((u) => {
              if (!u || !u.uid) return;
              const em = this._adminPrivateEmailsMap.get(u.uid) || (u.fbUid ? fbMap.get(u.fbUid) : '') || '';
              if (em && u.email !== em) {
                u.email = em;
                updated = true;
              }
            });
            if (updated || snap.size > 0) {
              if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
              if (typeof renderAdminModerationPanel === 'function') renderAdminModerationPanel();
            }
          }, (err) => console.warn('Private email admin watch notice:', err.message))
      );
    } else if (myUid) {
      this._privUnsubs.push(
        this.fbDb.collection('remo_direct_messages').where('toUid', '==', myUid).limit(80)
          .onSnapshot((s) => this._mergeDmSnapshot(s, dmState), (err) => console.warn('DM inbox watch notice:', err.message)),
        this.fbDb.collection('remo_direct_messages').where('fromUid', '==', myUid).limit(80)
          .onSnapshot((s) => this._mergeDmSnapshot(s, dmState), (err) => console.warn('DM sent watch notice:', err.message)),
        this.fbDb.collection('remo_notifications').where('toUid', '==', myUid).limit(80)
          .onSnapshot((s) => this._mergeNotifSnapshot(s, notifState), (err) => console.warn('Notif user watch notice:', err.message)),
        this.fbDb.collection('remo_support_tickets').where('uid', '==', myUid).limit(30)
          .onSnapshot(ticketCb, (err) => console.warn('Ticket user watch notice:', err.message)),
        this.fbDb.collection('remo_users_private').doc(myUid)
          .onSnapshot((doc) => {
            if (!doc || !doc.exists) return;
            const pd = doc.data();
            if (pd && pd.email) {
              const u = this.getCurrentUser();
              if (u && u.uid === myUid && !u.email) {
                u.email = pd.email;
                // Keep USER_KEY strictly as UID string (never overwrite with JSON)
                this.save(false, 'private_email_sync');
                if (typeof syncHeaderAndSidebars === 'function') syncHeaderAndSidebars();
              }
            }
          }, () => {})
      );
    }
    // Single-document live listener ONLY for the signed-in user's own profile (coins, role, ban, badges)
    if (myUid) {
      this._privUnsubs.push(
        this.fbDb.collection('remo_users').doc(myUid)
          .onSnapshot((doc) => {
            if (!doc || !doc.exists || doc.metadata?.hasPendingWrites) return;
            const d = doc.data();
            if (!d) return;
            d.uid = d.uid || doc.id;
            const u = this.getCurrentUser();
            if (!u || u.uid !== d.uid) return;
            const prevSig = `${u.coins || 0}|${u.lifetimeCoins || 0}|${u.role || ''}|${u.banned ? 1 : 0}|${u.verified ? 1 : 0}|${u.equippedFrame || ''}|${u.equippedTitleId || ''}|${u.avatarUrl || ''}`;
            if (typeof d.coins === 'number') u.coins = d.coins;
            if (typeof d.lifetimeCoins === 'number') u.lifetimeCoins = d.lifetimeCoins;
            if (d.role) u.role = d.role;
            if (typeof d.banned === 'boolean') u.banned = d.banned;
            if (typeof d.verified === 'boolean') u.verified = d.verified;
            if (d.equippedFrame !== undefined) u.equippedFrame = d.equippedFrame;
            if (d.equippedTitleId !== undefined) u.equippedTitleId = d.equippedTitleId;
            if (d.avatarUrl) u.avatarUrl = d.avatarUrl;
            const nextSig = `${u.coins || 0}|${u.lifetimeCoins || 0}|${u.role || ''}|${u.banned ? 1 : 0}|${u.verified ? 1 : 0}|${u.equippedFrame || ''}|${u.equippedTitleId || ''}|${u.avatarUrl || ''}`;
            if (prevSig !== nextSig) {
              this.save(false, 'cloud_self_user');
              window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_users' } }));
            }
          }, () => {})
      );
    }
  },

  _applyCloudUsersSnap(snap) {
    if (!snap) return;
    this._usersCloudSyncedOnce = true;
    this._extraFetchedUsersMap = this._extraFetchedUsersMap || new Map();
    const cloudUsers = [];
    const cloudUserIds = new Set();
    const curU0 = this.getCurrentUser();
    const myUid0 = curU0 ? curU0.uid : '';
    const isAdm0 = this.isCurrentUserAdmin();
    const curFb = this.fbAuth && this.fbAuth.currentUser;
    const curFbVerified = this._isFbUserVerified(curFb);
    const curFbEmail = this._getFbEmail(curFb);

    snap.forEach((doc) => {
      const uData = doc.data();
      if (!uData) return;
      if (!uData.uid) uData.uid = doc.id;
      if (cloudUserIds.has(uData.uid)) return;
      if (this._suppressedDuplicateUids && this._suppressedDuplicateUids.has(uData.uid)) return;
      if (isAdm0 && !Object.prototype.hasOwnProperty.call(uData, 'banned') && uData.uid && this.fbDb) {
        uData.banned = false;
        this.fbDb.collection('remo_users').doc(uData.uid).set({ banned: false }, { merge: true }).catch(() => {});
      }

      const isFakeCitizen = this.isFakeOrGuestUser(uData);
      const isDeleted = (this.deletedUserIds && this.deletedUserIds.has(uData.uid));
      if (isFakeCitizen || isDeleted) {
        if (isAdm0 && this.fbDb) {
          this.fbDb.collection('remo_users').doc(uData.uid).delete().catch(() => {});
        }
        return;
      }
      this._avatarMemCache = this._avatarMemCache || {};
      const existingLocal = (this.state.users || []).find((x) => x && x.uid === uData.uid);
      const cachedAvatar = (existingLocal && existingLocal.avatarUrl) || this._avatarMemCache[uData.uid] || localStorage.getItem('remo_avatar_' + uData.uid) || '';
      if (!uData.avatarUrl && cachedAvatar) {
        uData.avatarUrl = cachedAvatar;
        if ((uData.uid === myUid0 || isAdm0) && this.fbDb) {
          this.fbDb.collection('remo_users').doc(uData.uid).set({ avatarUrl: cachedAvatar }, { merge: true }).catch(() => {});
        }
      } else if (uData.avatarUrl) {
        this._avatarMemCache[uData.uid] = uData.avatarUrl;
        // Cache avatars up to 64 KB safely in localStorage so 256px coin/profile photos never vanish on refresh
        if (!String(uData.avatarUrl).startsWith('data:') || uData.avatarUrl.length <= 65536) {
          try { localStorage.setItem('remo_avatar_' + uData.uid, uData.avatarUrl); } catch (e) {}
        }
      }
      if (!uData.bio && existingLocal && existingLocal.bio) {
        uData.bio = existingLocal.bio;
      }
      if (existingLocal && Array.isArray(existingLocal.cards) && existingLocal.cards.length > 0) {
        const cardMap = new Map();
        (Array.isArray(uData.cards) ? uData.cards : []).concat(existingLocal.cards).forEach((c) => {
          if (c && (c.id || c.serial)) cardMap.set(c.id || (c.cityId + '_' + c.serial), c);
        });
        uData.cards = Array.from(cardMap.values()).slice(0, 60);
      }
      // Auto-migrate & scrub any legacy public email field in remo_users to remo_users_private
      if (uData.email && !/^citizen\d+@remo\.world$/i.test(uData.email)) {
        if (isAdm0 || uData.uid === myUid0) {
          if (this.fbDb && typeof firebase !== 'undefined' && firebase?.firestore?.FieldValue?.delete) {
            this.fbDb.collection('remo_users_private').doc(uData.uid).set({
              uid: uData.uid,
              fbUid: uData.fbUid || '',
              email: uData.email,
              updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true }).then(() => {
              this.fbDb.collection('remo_users').doc(uData.uid).update({
                email: firebase.firestore.FieldValue.delete()
              }).catch(() => {});
            }).catch(() => {});
          }
        } else {
          // Never store other citizens' emails in a non-admin visitor's memory or localStorage
          delete uData.email;
        }
      }
      // Preserve owner's private email & auth identity fields across public profile sync
      if (isAdm0 && !uData.email && this._adminPrivateEmailsMap) {
        const mappedEmail = this._adminPrivateEmailsMap.get(uData.uid) || (uData.fbUid ? this._adminPrivateEmailsMap.get('u_fb_' + uData.fbUid) : '') || '';
        if (mappedEmail) uData.email = mappedEmail;
      }
      if (existingLocal) {
        if (existingLocal.email && !uData.email && (uData.uid === myUid0 || isAdm0)) {
          uData.email = existingLocal.email;
        }
        if (existingLocal.fbUid && !uData.fbUid) uData.fbUid = existingLocal.fbUid;
        if (existingLocal.role && !uData.role) uData.role = existingLocal.role;
        if (existingLocal.emailVerified && uData.emailVerified === undefined) uData.emailVerified = existingLocal.emailVerified;
        if (existingLocal.verified && uData.verified === undefined) uData.verified = existingLocal.verified;
      }
      const curFbIsAdmin = Boolean(curFb && curFb.emailVerified === true && (this._fbAdminClaim === true || this.isAdminEmail(curFbEmail)));
      if (curFb && curFbVerified && (uData.uid === ('u_fb_' + curFb.uid) || uData.fbUid === curFb.uid || (curFbEmail && uData.email && uData.email.toLowerCase().trim() === curFbEmail.toLowerCase()) || (uData.uid === 'u_admin_founder' && curFbIsAdmin))) {
        const isVerifiedFounderDoc = Boolean(uData.uid === 'u_admin_founder' && curFbIsAdmin);
        if (curFbEmail && !uData.email) uData.email = curFbEmail;
        if (!uData.fbUid || isVerifiedFounderDoc) uData.fbUid = curFb.uid;
        uData.emailVerified = true;
        uData.verified = true;
        if (!uData.role || uData.role === 'guest' || isVerifiedFounderDoc) {
          uData.role = curFbIsAdmin ? 'admin' : 'citizen';
        }
      }

      cloudUsers.push(uData);
      cloudUserIds.add(uData.uid);
    });

    // Clean up any accidental duplicate Admin u_fb_<uid> profile when u_admin_founder is present
    if (curFb && curFbVerified && curFb.emailVerified === true && (this._fbAdminClaim === true || this.isAdminEmail(curFbEmail))) {
      const founder = cloudUsers.find((x) => x && x.uid === 'u_admin_founder');
      const dupIdx = cloudUsers.findIndex((x) => x && x.uid === ('u_fb_' + curFb.uid) && x.uid !== 'u_admin_founder' && x.passportNum !== '0001');
      if (founder && dupIdx >= 0 && Number(founder.coins || 0) >= Number(cloudUsers[dupIdx].coins || 0)) {
        const dup = cloudUsers[dupIdx];
        if (!founder.avatarUrl && dup.avatarUrl) founder.avatarUrl = dup.avatarUrl;
        if (Array.isArray(this.state.droppedCardsPool)) {
          this.state.droppedCardsPool.forEach((c) => {
            if (c && c.ownerUid === dup.uid) {
              c.ownerUid = 'u_admin_founder';
              c.ownerName = founder.name || 'REMO Founder';
            }
          });
        }
        if (Array.isArray(dup.cards) && dup.cards.length > 0) {
          founder.cards = Array.isArray(founder.cards) ? founder.cards : [];
          dup.cards.forEach((dc) => {
            if (dc && dc.id && !founder.cards.some((fc) => fc && fc.id === dc.id)) {
              founder.cards.push(Object.assign({}, dc, { ownerUid: 'u_admin_founder' }));
            }
          });
        }
        founder.fbUid = curFb.uid;
        founder.email = curFbEmail;
        founder.role = 'admin';
        founder.emailVerified = true;
        this._suppressedDuplicateUids = this._suppressedDuplicateUids || new Set();
        this._suppressedDuplicateUids.add(dup.uid);
        cloudUsers.splice(dupIdx, 1);
        cloudUserIds.delete(dup.uid);
        localStorage.setItem(this.USER_KEY, 'u_admin_founder');
        if (this.fbDb) this.fbDb.collection('remo_users').doc(dup.uid).delete().catch(() => {});
        this.syncUserToCloud(founder);
      }
    }

    const curU = this.getCurrentUser();
    const activeUsers = [...cloudUsers];
    // Preserve on-demand hydrated citizens fetched beyond initial snapshot
    if (this._extraFetchedUsersMap && this._extraFetchedUsersMap.size > 0) {
      this._extraFetchedUsersMap.forEach((eu, euid) => {
        if (eu && euid && !cloudUserIds.has(euid) && !this.deletedUserIds?.has(euid) && !this.isFakeOrGuestUser(eu)) {
          activeUsers.push(eu);
          cloudUserIds.add(euid);
        }
      });
    }
    if (curU) {
      if (!cloudUserIds.has(curU.uid) && !this.deletedUserIds?.has(curU.uid)) {
        if (!this.isFakeOrGuestUser(curU) || (curU.role === 'guest' && String(curU.uid).startsWith('u_guest_'))) {
          activeUsers.push(curU);
        }
      } else {
        const matchInCloud = activeUsers.find((x) => x && x.uid === curU.uid);
        if (matchInCloud) {
          if (!matchInCloud.avatarUrl && curU.avatarUrl) matchInCloud.avatarUrl = curU.avatarUrl;
          if (curU.email && !matchInCloud.email) matchInCloud.email = curU.email;
          if (curU.fbUid && !matchInCloud.fbUid) matchInCloud.fbUid = curU.fbUid;
          if (curU.role && (!matchInCloud.role || matchInCloud.role === 'guest')) matchInCloud.role = curU.role;
          if (curU.emailVerified) matchInCloud.emailVerified = true;
          // Sync moderation flags back cleanly (keep USER_KEY strictly as UID string!)
          if (matchInCloud.banned !== undefined && curU.uid === matchInCloud.uid) {
            curU.banned = Boolean(matchInCloud.banned);
          }
        }
      }
    }
    const visualSig = activeUsers
      .map((u) => `${u.uid}:${u.name || ''}:${u.avatarUrl || ''}:${u.verified ? 1 : 0}:${u.equippedFrame || ''}:${u.equippedTitleId || ''}:${u.banned ? 1 : 0}`)
      .sort()
      .join('|');
    const visualChanged = this._lastUsersVisualSig !== visualSig;
    this._lastUsersVisualSig = visualSig;

    this.state.users = activeUsers;
    try {
      const pendingRefSnap = localStorage.getItem('remo_pending_ref');
      const curActiveU = this.getCurrentUser();
      if (pendingRefSnap && curActiveU && !this.isFakeOrGuestUser(curActiveU) && !curActiveU.referredBy) {
        const refResSnap = this.redeemReferralCode(curActiveU.uid, pendingRefSnap);
        if (refResSnap && (refResSnap.ok || refResSnap.reason === 'already_claimed' || refResSnap.reason === 'self')) {
          localStorage.removeItem('remo_pending_ref');
        }
      }
    } catch (e) {}
    this.save(false, 'cloud_users_sync');
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: visualChanged ? 'cloud_users_visual' : 'cloud_users' } }));
  },

  startFirestoreSync() {
    if (!this.fbDb || this._fbSyncStarted) return;
    this._fbSyncStarted = true;
    try {
      // 1. Sync & Watch ALL ACTIVE CITIZEN PROFILES (no orderBy filter that excludes legacy docs lacking lastSeenAt)
      this._extraFetchedUsersMap = this._extraFetchedUsersMap || new Map();
      this._handleUsersSnap = (snap) => this._applyCloudUsersSnap(snap);
      this.refreshCloudUsersDirectory(150, true);

      // 1B. Sync & Watch LIVE CITIZEN PRESENCE (Capped at 50, throttled UI render & paused in hidden tabs)
      this.pingMyPresence(true);
      let _lastPresenceUiRenderTs = 0;
      this.fbDb.collection('remo_presence').orderBy('lastSeenAt', 'desc').limit(50).onSnapshot((snap) => {
        if (!snap) return;
        if (!this.presenceCache) this.presenceCache = new Map();
        snap.forEach((doc) => {
          const p = doc.data();
          if (p && p.uid) {
            this.presenceCache.set(p.uid, p);
          }
        });
        if (typeof document !== 'undefined' && document.hidden) return;
        const nowP = Date.now();
        if (nowP - _lastPresenceUiRenderTs < 15000) return;
        _lastPresenceUiRenderTs = nowP;
        if (typeof renderLivePresenceStrip === 'function') {
          renderLivePresenceStrip();
        }
      }, (err) => {
        console.warn('Firestore remo_presence sync notice:', err.message);
      });

      // 2. Private User-Scoped Direct Messages, Notifications & Support Tickets (Auth-gated)
      this.refreshPrivateCloudListeners();

      // 2C. Watch Admin-Protected Public Config (Announcements, Rewards, Daily Pulse, Happy Hour)
      this.fbDb.collection('remo_public_settings').doc('config').onSnapshot((snap) => {
        if (!snap || !snap.exists || snap.metadata?.hasPendingWrites) return;
        const cfgData = snap.data();
        if (!cfgData || typeof cfgData !== 'object') return;
        const safePublic = Object.assign({}, this.state.settings || {});
        ['customDomain', 'announcement_en', 'announcement_fr', 'announcementActive', 'rewards', 'dailyPulse', 'flashDrop', 'happyHour2x', 'vipShopItems'].forEach((k) => {
          if (cfgData[k] !== undefined) safePublic[k] = cfgData[k];
        });
        delete safePublic.adminPin;
        delete safePublic.adminPinHash;
        let pubSig = '';
        try { pubSig = JSON.stringify(safePublic); } catch (e) {}
        if (pubSig && this._lastPublicSettingsSig === pubSig) return;
        this._lastPublicSettingsSig = pubSig;
        this.state.settings = safePublic;
        if (Array.isArray(cfgData.vipShopItems) && cfgData.vipShopItems.length > 0) {
          this.state.vipShopItems = sanitizeVipShopCatalog(cfgData.vipShopItems);
        }
        this.save(false, 'cloud_settings');
        window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_settings' } }));
      }, (err) => {
        console.log('Firestore public settings watch status:', err.message);
      });

      // 3. Scalable Paginated SOCIAL POSTS (.get() cursor pages + visible-tab delta checks — Zero O(N) onSnapshot broadcast storms!)
      this._ensureCloudPostPaginationState();
      this.hasMoreCloudPosts = true;
      this.loadingOlderCloudPosts = false;
      this._postsLastCursorDoc = null;
      this._newestCloudPostTs = 0;

      this.fetchInitialCloudPostsPage(18);
      if (typeof this.refreshCloudCardsPool === 'function') {
        this.refreshCloudCardsPool({ backfillLocalIfAdmin: this.isCurrentUserAdmin() });
      }

      // Gentle visible-tab-only delta check every 60s for truly NEW posts (0 reads when tab is hidden, 0 broadcast storms on likes!)
      if (!this._cloudDeltaTimerStarted && typeof window !== 'undefined') {
        this._cloudDeltaTimerStarted = true;
        this._lastVisibleFeedCheckTs = Date.now();
        setInterval(() => {
          if (typeof document !== 'undefined' && document.hidden) return;
          this.checkForNewerCloudPosts();
        }, 60000);
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden && (Date.now() - (this._lastVisibleFeedCheckTs || 0) > 90000)) {
            this._lastVisibleFeedCheckTs = Date.now();
            this.checkForNewerCloudPosts();
          }
        });
      }

      // 3B. Sync 24H STORIES via one-shot .get() (Refreshable on modal open / publish — Zero idle snapshot fan-out)
      this._handleStoriesSnap = (snap) => {
        if (!snap) return;
        const nowStoryTs = Date.now();
        const legacyStoryIds = new Set(['st_1', 'st_2', 'st_3', 'st_4']);
        const delSet = this.deletedStoryIds || new Set(['st_1', 'st_2', 'st_3', 'st_4']);
        const cloudStories = [];
        const cloudStoryIds = new Set();

        snap.forEach((doc) => {
          const cs = doc.data();
          if (!cs || !cs.id) return;
          const isLegacy = legacyStoryIds.has(cs.id);
          const isDeleted = delSet.has(cs.id);
          const isExpired = (nowStoryTs - Number(cs.createdAt || 0) > 86400000);
          if (isLegacy || isDeleted || isExpired) {
            if (isLegacy || isDeleted) {
              this.fbDb.collection('remo_stories').doc(cs.id).delete().catch(() => {});
            }
            return;
          }
          cloudStories.push(cs);
          cloudStoryIds.add(cs.id);
        });

        const localStories = Array.isArray(this.state.stories) ? this.state.stories : [];
        const storyMap = new Map();

        cloudStories.forEach((cs) => {
          const ls = localStories.find((x) => x && x.id === cs.id);
          if (ls) {
            const rxC = cs.reactions || {};
            const rxL = ls.reactions || {};
            storyMap.set(cs.id, Object.assign({}, ls, cs, {
              views: Math.max(Number(cs.views || 0), Number(ls.views || 0)),
              tipsCoins: Math.max(Number(cs.tipsCoins || 0), Number(ls.tipsCoins || 0)),
              reactions: {
                '❤️': Math.max(Number(rxC['❤️'] || 0), Number(rxL['❤️'] || 0)),
                '🔥': Math.max(Number(rxC['🔥'] || 0), Number(rxL['🔥'] || 0)),
                '👑': Math.max(Number(rxC['👑'] || 0), Number(rxL['👑'] || 0))
              }
            }));
          } else {
            storyMap.set(cs.id, cs);
          }
        });

        // Also preserve fresh local stories not yet in cloud and push them up
        localStories.forEach((ls) => {
          if (!ls || !ls.id || legacyStoryIds.has(ls.id) || delSet.has(ls.id)) return;
          if (nowStoryTs - Number(ls.createdAt || 0) > 86400000) return;
          if (!storyMap.has(ls.id)) {
            storyMap.set(ls.id, ls);
            this.syncStoryToCloud(ls);
          }
        });

        this.state.stories = Array.from(storyMap.values()).sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
        this.save(false, 'cloud_stories_sync');
        window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_stories' } }));
        if (typeof updateHeaderStoryBadge === 'function') updateHeaderStoryBadge();
        const storyModal = document.getElementById('storyViewerModal');
        if (storyModal && storyModal.classList.contains('open') && typeof renderStoriesModalStripAndStage === 'function') {
          const activeId = typeof _activeStoryViewerId !== 'undefined' ? _activeStoryViewerId : '';
          renderStoriesModalStripAndStage(activeId);
        }
      };
      this.refreshCloudStories();

      // 4. Ecosystem Live State (City Scores, Live Duels, Settings, World Bottles, Auctions & GeoVaults)
      const docRef = this.fbDb.collection('remo_ecosystem').doc('live_state');
      const mergeCloudScoresAndDuels = (data) => {
        if (data.cityScores && typeof data.cityScores === 'object') {
          this.state.cityScores = this.state.cityScores || {};
          Object.keys(data.cityScores).forEach((cid) => {
            const cVal = Number(data.cityScores[cid] || 0);
            const lVal = Number(this.state.cityScores[cid] || 0);
            if (cVal > lVal) this.state.cityScores[cid] = cVal;
          });
        }
        if (Array.isArray(data.deletedDuelIds)) {
          if (!this.deletedDuelIds) this.deletedDuelIds = new Set();
          data.deletedDuelIds.forEach((id) => this.deletedDuelIds.add(id));
          try {
            localStorage.setItem('remo_deleted_duels', JSON.stringify([...this.deletedDuelIds]));
          } catch (e) {}
        }
        if (Array.isArray(data.duels)) {
          const legacyMockWarIds = new Set(['war_1', 'war_2', 'war_3']);
          const localDuelMap = new Map();
          (this.state.duels || []).forEach((ld) => {
            if (ld && ld.id) localDuelMap.set(ld.id, ld);
          });
          // Cloud duels list is authoritative - filter out deleted duels and legacy mocks, while preserving higher local vote counts
          const cleanCloudDuels = data.duels
            .filter((cd) => cd && cd.id && !legacyMockWarIds.has(cd.id) && (!this.deletedDuelIds || !this.deletedDuelIds.has(cd.id)))
            .map((cd) => {
              const ld = localDuelMap.get(cd.id);
              if (!ld) return cd;
              return Object.assign({}, ld, cd, {
                votesA: Math.max(Number(cd.votesA || 0), Number(ld.votesA || 0)),
                votesB: Math.max(Number(cd.votesB || 0), Number(ld.votesB || 0))
              });
            });
          this.state.duels = cleanCloudDuels;
        }
        if (this.deletedDuelIds && this.deletedDuelIds.size > 0 && Array.isArray(this.state.duels)) {
          this.state.duels = this.state.duels.filter((d) => d && d.id && !this.deletedDuelIds.has(d.id));
        }
        if (data.cityMayors && typeof data.cityMayors === 'object') {
          this.state.cityMayors = Object.assign({}, this.state.cityMayors || {}, data.cityMayors);
        }
        if (data.viralContests && typeof data.viralContests === 'object') {
          this.state.viralContests = this.state.viralContests || getDefaultViralContests();
          Object.keys(data.viralContests).forEach((k) => {
            const cObj = data.viralContests[k];
            if (cObj && typeof cObj === 'object') {
              const localObj = this.state.viralContests[k] || {};
              this.state.viralContests[k] = this._mergeCollaborativeStateObject(localObj, cObj, k);
            }
          });
          if (typeof renderViralContestsView === 'function') renderViralContestsView();
          if (typeof renderFeedActiveContestsBanner === 'function') renderFeedActiveContestsBanner();
        }
        if (Array.isArray(data.deletedStoryIds)) {
          if (!this.deletedStoryIds) this.deletedStoryIds = new Set(['st_1', 'st_2', 'st_3', 'st_4']);
          data.deletedStoryIds.forEach((id) => this.deletedStoryIds.add(id));
          try {
            localStorage.setItem('remo_deleted_stories', JSON.stringify([...this.deletedStoryIds]));
          } catch (e) {}
        }
        if (Array.isArray(data.stories)) {
          const nowStoryTs = Date.now();
          const legacyStoryIds = new Set(['st_1', 'st_2', 'st_3', 'st_4']);
          const localStoryMap = new Map();
          (this.state.stories || []).forEach((ls) => {
            if (ls && ls.id && !legacyStoryIds.has(ls.id) && (!this.deletedStoryIds || !this.deletedStoryIds.has(ls.id)) && (nowStoryTs - Number(ls.createdAt || 0) <= 86400000)) {
              localStoryMap.set(ls.id, ls);
            }
          });
          data.stories.forEach((cs) => {
            if (!cs || !cs.id || legacyStoryIds.has(cs.id) || (this.deletedStoryIds && this.deletedStoryIds.has(cs.id)) || (nowStoryTs - Number(cs.createdAt || 0) > 86400000)) return;
            const ls = localStoryMap.get(cs.id);
            if (!ls) {
              localStoryMap.set(cs.id, cs);
            } else {
              const rxC = cs.reactions || {};
              const rxL = ls.reactions || {};
              localStoryMap.set(cs.id, Object.assign({}, ls, cs, {
                views: Math.max(Number(cs.views || 0), Number(ls.views || 0)),
                tipsCoins: Math.max(Number(cs.tipsCoins || 0), Number(ls.tipsCoins || 0)),
                reactions: {
                  '❤️': Math.max(Number(rxC['❤️'] || 0), Number(rxL['❤️'] || 0)),
                  '🔥': Math.max(Number(rxC['🔥'] || 0), Number(rxL['🔥'] || 0)),
                  '👑': Math.max(Number(rxC['👑'] || 0), Number(rxL['👑'] || 0))
                }
              }));
            }
          });
          this.state.stories = Array.from(localStoryMap.values()).sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
          if (typeof updateHeaderStoryBadge === 'function') updateHeaderStoryBadge();
        }
        if (data.worldSystems && typeof data.worldSystems === 'object') {
          this.state.worldSystems = this.state.worldSystems || getDefaultUniqueWorldSystems();
          Object.keys(data.worldSystems).forEach((k) => {
            const sObj = data.worldSystems[k];
            if (sObj && typeof sObj === 'object') {
              const localObj = this.state.worldSystems[k] || {};
              this.state.worldSystems[k] = this._mergeCollaborativeStateObject(localObj, sObj, k);
            }
          });
          if (typeof renderViralContestsView === 'function') renderViralContestsView();
          if (typeof renderFeedActiveContestsBanner === 'function') renderFeedActiveContestsBanner();
        }
        if (data.remoOdyssey && typeof data.remoOdyssey === 'object') {
          const localOd = this.ensureRemoOdyssey();
          const cOd = data.remoOdyssey;
          const cloudUpdated = Number(cOd.updatedAt || 0);
          const localUpdated = Number(localOd.updatedAt || 0);
          const cloudResetAt = Number(cOd.resetAt || 0);
          const localResetAt = Number(localOd.resetAt || 0);
          const effResetAt = Math.max(cloudResetAt, localResetAt);

          // Merge per-user deletion tombstones (keep highest deletion timestamp per UID)
          const mergedDeleted = {};
          [localOd.deletedEntries, cOd.deletedEntries].forEach((dm) => {
            if (!dm || typeof dm !== 'object') return;
            Object.keys(dm).forEach((k) => {
              const ts = Number(dm[k] || 0);
              if (ts > effResetAt && ts > Number(mergedDeleted[k] || 0)) {
                mergedDeleted[k] = ts;
              }
            });
          });

          const filterAlive = (arr) => (Array.isArray(arr) ? arr : []).filter((e) => {
            if (!e || !e.uid) return false;
            const ts = Number(e.ts || 0);
            if (effResetAt > 0 && ts <= effResetAt) return false;
            const delTs = Number(mergedDeleted[e.uid] || 0);
            if (delTs > 0 && ts <= delTs) return false;
            return true;
          });

          localOd.resetAt = effResetAt;
          localOd.deletedEntries = mergedDeleted;
          localOd.leaderboard = this._mergeLeaderboardEntries(
            filterAlive(localOd.leaderboard),
            filterAlive(cOd.leaderboard)
          );

          const mergedKings = {};
          const ingestKings = (kMap) => {
            if (!kMap || typeof kMap !== 'object') return;
            Object.keys(kMap).forEach((cid) => {
              const k = kMap[cid];
              if (!k || !k.uid) return;
              const ts = Number(k.ts || 0);
              if (effResetAt > 0 && ts <= effResetAt) return;
              const delTs = Number(mergedDeleted[k.uid] || 0);
              if (delTs > 0 && ts <= delTs) return;
              if (!mergedKings[cid] || Number(k.score || 0) > Number(mergedKings[cid].score || 0)) {
                mergedKings[cid] = k;
              }
            });
          };
          ingestKings(localOd.cityKings);
          ingestKings(cOd.cityKings);
          localOd.cityKings = mergedKings;
          this._pruneOdysseyWithTombstones(localOd);

          if (cloudResetAt > localResetAt) {
            localOd.totalRuns = Number(cOd.totalRuns || 0);
          } else if (localResetAt > cloudResetAt) {
            localOd.totalRuns = Number(localOd.totalRuns || 0);
          } else {
            localOd.totalRuns = Math.max(Number(localOd.totalRuns || 0), Number(cOd.totalRuns || 0));
          }

          if (cloudUpdated >= localUpdated) {
            localOd.event2x = Boolean(cOd.event2x);
            localOd.updatedAt = Math.max(cloudUpdated, effResetAt);
          }

          const cloudDelMap = (cOd.deletedEntries && typeof cOd.deletedEntries === 'object') ? cOd.deletedEntries : {};
          const localHasNewerTombstone = Object.keys(mergedDeleted).some((k) => Number(mergedDeleted[k] || 0) > Number(cloudDelMap[k] || 0));
          if (localResetAt > cloudResetAt || localHasNewerTombstone) {
            this.syncRemoOdysseyToCloudNow('odyssey_reconcile_admin_delete');
          }
          if (typeof renderAdminOdysseyPanel === 'function') renderAdminOdysseyPanel();
          if (typeof syncRemoOdysseyBadges === 'function') syncRemoOdysseyBadges();
        }
        if (data.worldSpotlight && typeof data.worldSpotlight === 'object') {
          const localWs = this.ensureWorldSpotlight();
          const cWs = data.worldSpotlight;
          const cloudUpdated = Number(cWs.updatedAt || 0);
          const localUpdated = Number(localWs.updatedAt || 0);
          const mergedDates = Object.assign({}, cWs.usedDatesByUid || {}, localWs.usedDatesByUid || {});
          const todayStr = new Date().toISOString().slice(0, 10);
          const mergedStar = (cWs.dailyStarRecord && cWs.dailyStarRecord.date === todayStr && Number(cWs.dailyStarRecord.durationSec || 0) >= Number(localWs.dailyStarRecord?.durationSec || 0))
            ? cWs.dailyStarRecord
            : localWs.dailyStarRecord;

          if (cloudUpdated >= localUpdated) {
            this.state.worldSpotlight = {
              activeEntry: cWs.activeEntry || null,
              queue: Array.isArray(cWs.queue) ? cWs.queue : [],
              usedDatesByUid: mergedDates,
              dailyStarRecord: mergedStar || getDefaultWorldSpotlight().dailyStarRecord,
              paused: Boolean(cWs.paused),
              updatedAt: cloudUpdated
            };
          } else {
            localWs.usedDatesByUid = mergedDates;
            localWs.dailyStarRecord = mergedStar || localWs.dailyStarRecord;
          }
          if (typeof renderWorldSpotlightBar === 'function') renderWorldSpotlightBar();
        }
        if (Array.isArray(data.customCities) && typeof mergeCustomRemoCitiesFromCloud === 'function') {
          const citiesChanged = mergeCustomRemoCitiesFromCloud(data.customCities);
          if (citiesChanged) {
            if (typeof refreshAllCitySelectDropdowns === 'function') refreshAllCitySelectDropdowns();
            if (typeof window.syncFocusTvUI === 'function') window.syncFocusTvUI();
            if (typeof renderAdminCitiesPanel === 'function') renderAdminCitiesPanel();
            if (typeof renderSocialFeed === 'function') renderSocialFeed();
          }
        }
      };
      
      docRef.get().then((snap) => {
        if (!snap.exists) {
          docRef.set({
            cityScores: this.state.cityScores || {},
            cityMayors: this.state.cityMayors || {},
            duels: (this.state.duels || []).slice(0, 15),
            bottles: (this.state.bottles || []).slice(0, 30),
            jukeboxTracks: (this.state.jukeboxTracks || []).slice(0, 30),
            auctions: (this.state.auctions || []).slice(0, 25),
            geoVaults: (this.state.geoVaults || []).slice(0, 35),
            customCities: typeof getCustomRemoCitiesPatch === 'function' ? getCustomRemoCitiesPatch() : [],
            viralContests: this.state.viralContests || getDefaultViralContests(),
            worldSystems: this.state.worldSystems || getDefaultUniqueWorldSystems(),
            remoOdyssey: this._pruneOdysseyWithTombstones(this.ensureRemoOdyssey()),
            worldSpotlight: this.ensureWorldSpotlight(),
            deletedPostIds: [...(this.deletedPostIds || [])].slice(-100),
            deletedUserIds: [...(this.deletedUserIds || [])].slice(-100),
            deletedDuelIds: [...(this.deletedDuelIds || [])].slice(-100),
            deletedStoryIds: [...(this.deletedStoryIds || [])].slice(-100),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }).catch((err) => console.log('Firestore seed status:', err.message));
        } else {
          const data = snap.data();
          if (data) {
            // If legacy bloated/private keys exist on public live_state, purge them when Admin is online and never ingest them on clients
            if (data.posts !== undefined || data.supportTickets !== undefined || data.settings !== undefined || data.gamesHub !== undefined) {
              delete data.posts;
              delete data.supportTickets;
              delete data.settings;
              delete data.gamesHub;
              if (this.isCurrentUserAdmin() && typeof firebase !== 'undefined' && firebase?.firestore?.FieldValue?.delete) {
                docRef.update({
                  posts: firebase.firestore.FieldValue.delete(),
                  supportTickets: firebase.firestore.FieldValue.delete(),
                  settings: firebase.firestore.FieldValue.delete(),
                  gamesHub: firebase.firestore.FieldValue.delete()
                }).catch(() => {});
              }
            }
            mergeCloudScoresAndDuels(data);
            if (data.bottles) this.state.bottles = data.bottles;
            if (Array.isArray(data.jukeboxTracks) && data.jukeboxTracks.length > 0) {
              this.state.jukeboxTracks = data.jukeboxTracks;
            }
            if (Array.isArray(data.deletedAuctionIds)) {
              if (!this.deletedAuctionIds) this.deletedAuctionIds = new Set();
              data.deletedAuctionIds.forEach((id) => this.deletedAuctionIds.add(id));
              try {
                localStorage.setItem('remo_deleted_auctions', JSON.stringify([...this.deletedAuctionIds]));
              } catch (e) {}
            }
            if (Array.isArray(data.auctions)) {
              this.mergeCloudAuctions(data.auctions);
              if (typeof renderAuctionsView === 'function') renderAuctionsView();
            }
            if (Array.isArray(data.geoVaults)) {
              this.state.geoVaults = data.geoVaults;
              if (typeof refreshRadarMarkers === 'function') refreshRadarMarkers();
            }
            if (Array.isArray(data.deletedPostIds)) {
              if (!this.deletedPostIds) this.deletedPostIds = new Set();
              data.deletedPostIds.forEach((id) => this.deletedPostIds.add(id));
              this.state.posts = (this.state.posts || []).filter((p) => !this.deletedPostIds.has(p.id));
            }
            if (Array.isArray(data.deletedUserIds)) {
              if (!this.deletedUserIds) this.deletedUserIds = new Set();
              data.deletedUserIds.forEach((id) => this.deletedUserIds.add(id));
              this.state.users = (this.state.users || []).filter((u) => !this.deletedUserIds.has(u.uid));
            }
            if (Array.isArray(data.deletedDuelIds)) {
              if (!this.deletedDuelIds) this.deletedDuelIds = new Set();
              data.deletedDuelIds.forEach((id) => this.deletedDuelIds.add(id));
              try {
                localStorage.setItem('remo_deleted_duels', JSON.stringify([...this.deletedDuelIds]));
              } catch (e) {}
              this.state.duels = (this.state.duels || []).filter((d) => !this.deletedDuelIds.has(d.id));
            }
            if (Array.isArray(data.deletedStoryIds)) {
              if (!this.deletedStoryIds) this.deletedStoryIds = new Set(['st_1', 'st_2', 'st_3', 'st_4']);
              data.deletedStoryIds.forEach((id) => this.deletedStoryIds.add(id));
              try {
                localStorage.setItem('remo_deleted_stories', JSON.stringify([...this.deletedStoryIds]));
              } catch (e) {}
              this.state.stories = (this.state.stories || []).filter((s) => !this.deletedStoryIds.has(s.id));
            }
            this.save(false, 'cloud_sync');
            window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_sync' } }));
          }
        }
      }).catch((err) => console.log('Firestore read status:', err.message));

      // Realtime listener for scores, duels, bottles, auctions & geovaults
      docRef.onSnapshot((snap) => {
        if (!snap || !snap.exists || snap.metadata?.hasPendingWrites) return;
        const data = snap.data();
        if (data) {
          delete data.posts;
          delete data.supportTickets;
          delete data.settings;
          delete data.gamesHub;
          mergeCloudScoresAndDuels(data);
          if (data.bottles) this.state.bottles = data.bottles;
          if (Array.isArray(data.jukeboxTracks) && data.jukeboxTracks.length > 0) {
            this.state.jukeboxTracks = data.jukeboxTracks;
          }
          if (Array.isArray(data.deletedAuctionIds)) {
            if (!this.deletedAuctionIds) this.deletedAuctionIds = new Set();
            data.deletedAuctionIds.forEach((id) => this.deletedAuctionIds.add(id));
            try {
              localStorage.setItem('remo_deleted_auctions', JSON.stringify([...this.deletedAuctionIds]));
            } catch (e) {}
          }
          if (Array.isArray(data.auctions)) {
            this.mergeCloudAuctions(data.auctions);
            if (typeof renderAuctionsView === 'function') renderAuctionsView();
          }
          if (Array.isArray(data.geoVaults)) {
            this.state.geoVaults = data.geoVaults;
            if (typeof refreshRadarMarkers === 'function') refreshRadarMarkers();
          }
          if (Array.isArray(data.deletedPostIds)) {
            if (!this.deletedPostIds) this.deletedPostIds = new Set();
            data.deletedPostIds.forEach((id) => this.deletedPostIds.add(id));
            this.state.posts = (this.state.posts || []).filter((p) => !this.deletedPostIds.has(p.id));
          }
          if (Array.isArray(data.deletedUserIds)) {
            if (!this.deletedUserIds) this.deletedUserIds = new Set();
            data.deletedUserIds.forEach((id) => this.deletedUserIds.add(id));
            this.state.users = (this.state.users || []).filter((u) => !this.deletedUserIds.has(u.uid));
          }
          if (Array.isArray(data.deletedDuelIds)) {
            if (!this.deletedDuelIds) this.deletedDuelIds = new Set();
            data.deletedDuelIds.forEach((id) => this.deletedDuelIds.add(id));
            try {
              localStorage.setItem('remo_deleted_duels', JSON.stringify([...this.deletedDuelIds]));
            } catch (e) {}
            this.state.duels = (this.state.duels || []).filter((d) => !this.deletedDuelIds.has(d.id));
          }
          if (Array.isArray(data.deletedStoryIds)) {
            if (!this.deletedStoryIds) this.deletedStoryIds = new Set(['st_1', 'st_2', 'st_3', 'st_4']);
            data.deletedStoryIds.forEach((id) => this.deletedStoryIds.add(id));
            try {
              localStorage.setItem('remo_deleted_stories', JSON.stringify([...this.deletedStoryIds]));
            } catch (e) {}
            this.state.stories = (this.state.stories || []).filter((s) => !this.deletedStoryIds.has(s.id));
          }
          this.save(false, 'cloud_live_update');
          window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_live_update' } }));
        }
      }, (err) => console.log('Firestore live watch status:', err.message));
    } catch (e) {
      console.warn('Firestore sync setup deferred:', e);
    }
  },

  _ensureCloudPostPaginationState() {
    if (!this._cloudLiveTopPostsMap) this._cloudLiveTopPostsMap = new Map();
    if (!this._cloudPinnedPostsMap) this._cloudPinnedPostsMap = new Map();
    if (!this._cloudBoostedPostsMap) this._cloudBoostedPostsMap = new Map();
    if (!this._olderCloudPostsMap) this._olderCloudPostsMap = new Map();
  },

  _shouldPurgeCloudPost(cp) {
    if (!cp || !cp.id) return false;
    const isDemo = cp.id === 'demo_1' || cp.id.startsWith('demo_') || cp.id.includes('demo') || cp.id === 'post_capsule_demo_1' || cp.id === 'post_duet_demo_1';
    const isDeleted = Boolean(this.deletedPostIds && this.deletedPostIds.has(cp.id));
    return isDemo || isDeleted;
  },

  _sanitizeSafeId(val, fallback = '') {
    const clean = String(val || '').replace(/[^a-zA-Z0-9_.:@-]/g, '').slice(0, 96);
    return clean || fallback;
  },

  _mergeSingleCloudPost(rawCp, lp, isInitialPostsSnap, now) {
    const cp = Object.assign({}, rawCp);
    if (cp.id) cp.id = this._sanitizeSafeId(cp.id, cp.id);
    if (cp.uid) cp.uid = this._sanitizeSafeId(cp.uid);
    if (cp.authorUid) cp.authorUid = this._sanitizeSafeId(cp.authorUid);
    if (cp.cityId) cp.cityId = this._sanitizeSafeId(cp.cityId, 'montreal');
    if (typeof cp.caption_en === 'string') {
      cp.caption_en = cp.caption_en
        .replace(/\bguess\s+mon\s+ville\b/gi, 'Guess my city')
        .replace(/#Montral\b/g, '#Montréal');
    }
    if (typeof cp.caption_fr === 'string') {
      cp.caption_fr = cp.caption_fr
        .replace(/\bguess\s+mon\s+ville\b/gi, 'Devine ma ville')
        .replace(/\bmon\s+ville\b/gi, 'ma ville')
        .replace(/#Montral\b/g, '#Montréal');
    }
    if (Array.isArray(cp.comments)) {
      cp.comments = cp.comments.map((c) => {
        if (!c || typeof c !== 'object') return c;
        const sc = Object.assign({}, c);
        if (sc.id) sc.id = this._sanitizeSafeId(sc.id, 'cmt_' + now);
        if (sc.uid) sc.uid = this._sanitizeSafeId(sc.uid);
        return sc;
      });
    }
    if (!lp) return cp;
    const curU = this.getCurrentUser();
    const myUid = curU ? curU.uid : null;
    const prevCommentIds = new Set((lp.comments || []).map((c) => c && c.id).filter(Boolean));
    cp.likes = Array.from(new Set([...(cp.likes || []), ...(lp.likes || [])]));
    cp.reactions = Object.assign({}, cp.reactions || {}, lp.reactions || {});
    if (cp.cityGuesses || lp.cityGuesses) {
      cp.cityGuesses = Object.assign({}, cp.cityGuesses || {}, lp.cityGuesses || {});
    }
    const cmtMap = new Map();
    (cp.comments || []).forEach((c) => {
      if (c && c.id) {
        cmtMap.set(c.id, c);
        if (!isInitialPostsSnap && myUid && cp.uid === myUid && c.uid && c.uid !== myUid && !prevCommentIds.has(c.id) && (now - (c.createdAt || 0) < 120000)) {
          const alreadyNotified = (this.state.notifications || []).some(
            (n) => n.type === 'comment' && n.postId === cp.id && n.fromUid === c.uid && Math.abs((n.ts || 0) - (c.createdAt || now)) < 15000
          );
          if (!alreadyNotified) {
            const synthId = 'notif_cmt_' + c.id;
            if (!this.getLocalReadNotifIds().has(synthId)) {
              const snippet = c.text ? (c.text.length > 50 ? c.text.slice(0, 47) + '...' : c.text) : '';
              const synthNotif = {
                id: synthId,
                toUid: myUid,
                fromUid: c.uid,
                fromName: c.author || 'Citizen',
                fromCity: c.cityId || '',
                type: 'comment',
                postId: cp.id,
                rawPreview: snippet,
                text: snippet,
                read: false,
                ts: c.createdAt || now
              };
              this.state.notifications = this.state.notifications || [];
              this.state.notifications.unshift(synthNotif);
              try { RemoAudio.play('goldchime'); } catch (e) {}
              if (typeof showHeadsUpNotification === 'function') {
                const formattedDesc = (typeof formatNotificationDesc === 'function') ? formatNotificationDesc(synthNotif) : snippet;
                showHeadsUpNotification({
                  type: 'comment',
                  title: `@${c.author || 'Citizen'}`,
                  text: formattedDesc,
                  postId: cp.id,
                  partnerUid: c.uid
                });
              }
            }
          }
        }
      }
    });
    (lp.comments || []).forEach((c) => { if (c && c.id && !cmtMap.has(c.id)) cmtMap.set(c.id, c); });
    cp.comments = Array.from(cmtMap.values());
    if ((lp.tipsTotal || 0) > (cp.tipsTotal || 0)) cp.tipsTotal = lp.tipsTotal;
    if (cp.versus || lp.versus) {
      const cv = cp.versus || {};
      const lv = lp.versus || {};
      const mergedVoters = Array.from(new Set([...(cv.voters || []), ...(lv.voters || [])]));
      const mergedClaimed = Array.from(new Set([...(cv.claimedBonus || []), ...(lv.claimedBonus || [])]));
      const mergedSides = Object.assign({}, cv.voterSides || {}, lv.voterSides || {});
      const sideValues = Object.values(mergedSides);
      const sideLeft = sideValues.filter((s) => s === 'left').length;
      const sideRight = sideValues.filter((s) => s === 'right').length;
      const useExactMap = (sideLeft + sideRight) > 0 && mergedVoters.length <= (sideLeft + sideRight);
      cp.versus = Object.assign({}, lv, cv, {
        leftVotes: useExactMap ? sideLeft : Math.max(Number(cv.leftVotes || 0), Number(lv.leftVotes || 0), sideLeft),
        rightVotes: useExactMap ? sideRight : Math.max(Number(cv.rightVotes || 0), Number(lv.rightVotes || 0), sideRight),
        voters: mergedVoters,
        voterSides: mergedSides,
        claimedBonus: mergedClaimed,
        closed: Boolean(cv.closed || lv.closed),
        winnerSide: cv.winnerSide || lv.winnerSide || null
      });
    }
    if (cp.poll || lp.poll) {
      const cPoll = cp.poll || {};
      const lPoll = lp.poll || {};
      const mergedPollVoters = Array.from(new Set([...(cPoll.voters || []), ...(lPoll.voters || [])]));
      const baseOpts = Array.isArray(cPoll.options) ? cPoll.options : (lPoll.options || []);
      const lOpts = Array.isArray(lPoll.options) ? lPoll.options : [];
      const mergedOpts = baseOpts.map((opt, idx) => {
        const lOpt = lOpts[idx] || {};
        return Object.assign({}, lOpt, opt, {
          votes: Math.max(Number(opt?.votes || 0), Number(lOpt?.votes || 0))
        });
      });
      cp.poll = Object.assign({}, lPoll, cPoll, { voters: mergedPollVoters, options: mergedOpts });
    }
    if (cp.secretCapsule || lp.secretCapsule) {
      const cSc = cp.secretCapsule || {};
      const lSc = lp.secretCapsule || {};
      cp.secretCapsule = Object.assign({}, lSc, cSc, {
        unlockedBy: Array.from(new Set([...(cSc.unlockedBy || []), ...(lSc.unlockedBy || [])]))
      });
    }
    if (cp.bounty || lp.bounty) {
      const cB = cp.bounty || {};
      const lB = lp.bounty || {};
      cp.bounty = Object.assign({}, lB, cB, {
        claimed: Boolean(cB.claimed || lB.claimed),
        claimedBy: cB.claimedBy || lB.claimedBy || '',
        claimedAt: cB.claimedAt || lB.claimedAt || 0
      });
    }
    if (Array.isArray(cp.leaderboard) || Array.isArray(lp.leaderboard)) {
      const lbMap = new Map();
      [...(cp.leaderboard || []), ...(lp.leaderboard || [])].forEach((entry) => {
        if (!entry || !entry.uid) return;
        const prevE = lbMap.get(entry.uid);
        if (!prevE || Number(entry.score || 0) > Number(prevE.score || 0)) {
          lbMap.set(entry.uid, entry);
        }
      });
      cp.leaderboard = Array.from(lbMap.values()).sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 10);
    }
    const lBoostTs = Number(lp.boostedUpdatedAt || lp.boostedAt || 0);
    const cBoostTs = Number(cp.boostedUpdatedAt || cp.boostedAt || 0);
    if (lBoostTs > cBoostTs && (now - lBoostTs < 60000 || (lp.boosted && Number(lp.boostedUntil || 0) > now))) {
      cp.boosted = Boolean(lp.boosted);
      cp.boostedAt = Number(lp.boostedAt || 0);
      cp.boostedUntil = Number(lp.boostedUntil || 0);
      cp.boostedUpdatedAt = lBoostTs;
    }
    return cp;
  },

  _rebuildStatePostsFromCloudMaps(isInitialPostsSnap = true) {
    this._ensureCloudPostPaginationState();
    const now = Date.now();
    const localMap = new Map();
    (this.state.posts || []).forEach((lp) => {
      if (lp && lp.id) localMap.set(lp.id, lp);
    });

    const combinedCloud = new Map();
    [this._olderCloudPostsMap, this._cloudBoostedPostsMap, this._cloudPinnedPostsMap, this._cloudLiveTopPostsMap].forEach((srcMap) => {
      srcMap.forEach((cp, id) => {
        if (!cp || !id || this.deletedPostIds?.has(id)) return;
        const prevWinner = combinedCloud.get(id);
        combinedCloud.set(id, prevWinner ? this._mergeSingleCloudPost(cp, prevWinner, true, now) : cp);
      });
    });

    const activePosts = [];
    (this.state.posts || []).forEach((lp) => {
      const keepLocal = Boolean(lp._cloudSyncPending || lp._cloudSyncError || (now - (lp.createdAt || 0) < 20000));
      if (lp && lp.id && !combinedCloud.has(lp.id) && !this.deletedPostIds?.has(lp.id) && keepLocal) {
        activePosts.push(lp);
      }
    });

    combinedCloud.forEach((cp, id) => {
      if (this.deletedPostIds?.has(id)) return;
      const merged = this._mergeSingleCloudPost(cp, localMap.get(id), isInitialPostsSnap, now);
      activePosts.push(merged);
    });

    const nowPostTs = Date.now();
    const isBoostVal = (p) => {
      if (!p || !p.boosted) return 0;
      if (p.boostedUntil && nowPostTs < Number(p.boostedUntil)) return 1;
      if (!p.boostedUntil && p.createdAt && (nowPostTs - Number(p.createdAt) < 86400000)) return 1;
      p.boosted = false;
      return 0;
    };

    activePosts.sort((a, b) => {
      const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      const bBoost = isBoostVal(b);
      const aBoost = isBoostVal(a);
      if (bBoost !== aBoost) return bBoost - aBoost;
      if (bBoost && aBoost) {
        return Number(b.boostedAt || b.createdAt || 0) - Number(a.boostedAt || a.createdAt || 0);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

    const mFp = (s) => (s ? `${s.length}:${s.slice(0, 24)}:${s.slice(-16)}` : '');
    const postSig = (p) => `${p.id}_${p.mediaType || ''}_${mFp(p.mediaUrl)}_${(p.mediaUrls || []).map(mFp).join(',')}_${p.likes?.length || 0}_${p.comments?.length || 0}_${p.tipsTotal || 0}_${Object.keys(p.cityGuesses || {}).length}_${p.leaderboard?.[0]?.score || 0}_${p.pinned ? 1 : 0}_${p.boosted ? 1 : 0}_${p.boostedUntil || 0}_${p.boostedAt || 0}_${p.versus ? `${p.versus.leftVotes || 0}:${p.versus.rightVotes || 0}:${p.versus.closed ? 1 : 0}:${mFp(p.versus.leftMedia)}:${mFp(p.versus.rightMedia)}` : ''}_${p.poll ? (p.poll.voters || []).length : 0}`;
    const prevSignature = (this.state.posts || []).map(postSig).join('|');
    const nextSignature = activePosts.map(postSig).join('|');
    const hasContentChanged = prevSignature !== nextSignature;

    this.state.posts = activePosts;
    this.save(false, 'cloud_posts_sync');
    if (hasContentChanged) {
      window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_posts' } }));
      if (typeof updateUnreadBadges === 'function') updateUnreadBadges();
    }
  },

  async refreshCloudUsersDirectory(limitCount = 150, force = false) {
    if (!this.fbDb) return false;
    const now = Date.now();
    if (!force && this._lastUsersDirFetchTs && (now - this._lastUsersDirFetchTs < 180000)) {
      return false;
    }
    this._lastUsersDirFetchTs = now;
    try {
      const snap = await this.fbDb.collection('remo_users').limit(limitCount).get();
      if (this._adminUsersHydratePromise || this._adminFullUsersHydrated) {
        return false;
      }
      if (snap) {
        if (typeof this._applyCloudUsersSnap === 'function') {
          this._applyCloudUsersSnap(snap);
        } else if (typeof this._handleUsersSnap === 'function') {
          this._handleUsersSnap(snap);
        }
        const realCount = (this.state.users || []).filter((u) => u && u.uid && !this.isFakeOrGuestUser(u)).length;
        const docsLen = Array.isArray(snap.docs) ? snap.docs.length : Number(snap.size || 0);
        if (docsLen < limitCount) {
          this.cloudTotalUsersCount = realCount;
          this._cloudUsersCountIsLowerBound = false;
        } else if (this.cloudTotalUsersCount === null || realCount > this.cloudTotalUsersCount) {
          this.cloudTotalUsersCount = realCount;
          this._cloudUsersCountIsLowerBound = true;
        }
        return true;
      }
    } catch (err) {
      console.warn('Firestore remo_users directory fetch notice:', err.message);
    }
    return false;
  },

  async refreshAllCloudUsersForAdmin(opts = {}) {
    if (!this.fbDb) return { ok: false, count: 0, hasMore: false };
    if (this._adminUsersHydratePromise && !opts.force) {
      return this._adminUsersHydratePromise;
    }
    const batchSize = Math.max(50, Math.min(500, Number(opts.batchSize || 250)));
    const maxUsers = Math.max(batchSize, Number(opts.maxUsers || 5000));
    const run = (async () => {
      try {
        // Hydrate full private emails map first for verified Admin so emails attach to every citizen past 250
        if (this.isCurrentUserAdmin()) {
          this._adminPrivateEmailsMap = this._adminPrivateEmailsMap || new Map();
          let privCursor = null;
          let privScanned = 0;
          while (privScanned < maxUsers) {
            let pq = this.fbDb.collection('remo_users_private');
            if (privCursor && typeof pq.startAfter === 'function') pq = pq.startAfter(privCursor);
            const pSnap = await pq.limit(batchSize).get().catch(() => null);
            if (!pSnap || pSnap.empty || !Array.isArray(pSnap.docs) || pSnap.docs.length === 0) break;
            pSnap.docs.forEach((doc) => {
              const pd = doc.data();
              if (!pd || !pd.email) return;
              const em = String(pd.email).trim();
              if (!em) return;
              this._adminPrivateEmailsMap.set(doc.id, em);
              if (pd.uid) this._adminPrivateEmailsMap.set(pd.uid, em);
              if (pd.fbUid) this._adminPrivateEmailsMap.set('u_fb_' + pd.fbUid, em);
            });
            privScanned += pSnap.docs.length;
            privCursor = pSnap.docs[pSnap.docs.length - 1];
            if (pSnap.docs.length < batchSize) break;
          }
        }

        const allDocs = [];
        let cursor = null;
        let hasMore = false;
        while (allDocs.length < maxUsers) {
          let q = this.fbDb.collection('remo_users');
          if (cursor && typeof q.startAfter === 'function') q = q.startAfter(cursor);
          const snap = await q.limit(batchSize).get();
          if (!snap || snap.empty || !Array.isArray(snap.docs) || snap.docs.length === 0) {
            hasMore = false;
            break;
          }
          allDocs.push(...snap.docs);
          cursor = snap.docs[snap.docs.length - 1];
          if (snap.docs.length < batchSize) {
            hasMore = false;
            break;
          }
          hasMore = allDocs.length >= maxUsers;
        }

        const syntheticSnap = {
          forEach: (fn) => allDocs.forEach(fn),
          docs: allDocs,
          size: allDocs.length,
          empty: allDocs.length === 0
        };
        if (typeof this._applyCloudUsersSnap === 'function') {
          this._applyCloudUsersSnap(syntheticSnap);
        } else if (typeof this._handleUsersSnap === 'function') {
          this._handleUsersSnap(syntheticSnap);
        }

        const realCount = (this.state.users || []).filter((u) => u && u.uid && !this.isFakeOrGuestUser(u)).length;
        let finalCount = realCount;
        let isLowerBound = hasMore;
        if (hasMore) {
          try {
            const colRef = this.fbDb.collection('remo_users');
            if (colRef && typeof colRef.count === 'function') {
              const agg = await colRef.count().get();
              const srvCnt = Number(agg && typeof agg.data === 'function' ? agg.data().count : 0);
              if (srvCnt >= realCount) {
                finalCount = srvCnt;
                isLowerBound = false;
              }
            }
          } catch (eCnt) {}
        }

        this.cloudTotalUsersCount = finalCount;
        this._cloudUsersCountIsLowerBound = isLowerBound;
        this._adminFullUsersHydrated = !hasMore;
        this._lastUsersDirFetchTs = Date.now();
        window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_users' } }));
        return { ok: true, count: finalCount, loaded: realCount, hasMore };
      } catch (err) {
        console.warn('Firestore admin full users sync notice:', err && err.message ? err.message : err);
        return { ok: false, count: (this.state.users || []).length, hasMore: false, error: err && err.message };
      } finally {
        this._adminUsersHydratePromise = null;
      }
    })();
    this._adminUsersHydratePromise = run;
    return run;
  },

  async refreshAllCloudPostsForAdmin(opts = {}) {
    this._ensureCloudPostPaginationState();
    if (!this.fbDb) return { ok: false, count: 0, hasMore: false };
    if (this._adminPostsHydratePromise && !opts.force) {
      return this._adminPostsHydratePromise;
    }
    const batchSize = Math.max(20, Math.min(100, Number(opts.batchSize || 60)));
    const maxPosts = Math.max(batchSize, Number(opts.maxPosts || 600));
    const run = (async () => {
      try {
        const nextTopMap = new Map();
        const nextOlderMap = new Map();
        const nextPinnedMap = new Map();
        const nextBoostedMap = new Map();
        let cursor = null;
        let lastDoc = null;
        let maxTs = Number(this._newestCloudPostTs || 0);
        let pageIdx = 0;
        let totalRawDocs = 0;
        let hasMore = false;

        while (totalRawDocs < maxPosts) {
          let q = this.fbDb.collection('remo_posts').orderBy('createdAt', 'desc');
          if (cursor && typeof q.startAfter === 'function') q = q.startAfter(cursor);
          const snap = await q.limit(batchSize).get();
          if (!snap || snap.empty || !Array.isArray(snap.docs) || snap.docs.length === 0) {
            hasMore = false;
            break;
          }
          snap.docs.forEach((doc) => {
            lastDoc = doc;
            const cp = doc.data();
            if (!cp) return;
            if (!cp.id) cp.id = doc.id;
            if (this._shouldPurgeCloudPost(cp)) {
              if (this.isCurrentUserAdmin()) {
                this.fbDb.collection('remo_posts').doc(cp.id).delete().catch(() => {});
              }
              return;
            }
            const cTs = Number(cp.createdAt || 0);
            if (cTs > maxTs) maxTs = cTs;
            if (pageIdx === 0) {
              nextTopMap.set(cp.id, cp);
            } else {
              nextOlderMap.set(cp.id, cp);
            }
            if (cp.pinned) nextPinnedMap.set(cp.id, cp);
            if (cp.boosted) nextBoostedMap.set(cp.id, cp);
          });
          totalRawDocs += snap.docs.length;
          cursor = snap.docs[snap.docs.length - 1];
          pageIdx++;
          if (snap.docs.length < batchSize) {
            hasMore = false;
            break;
          }
          hasMore = totalRawDocs >= maxPosts;
        }

        // If capped at maxPosts, still ensure pinned & boosted posts outside the top window are present
        if (hasMore) {
          const [pinSnap, boostSnap] = await Promise.all([
            this.fbDb.collection('remo_posts').where('pinned', '==', true).limit(10).get().catch(() => null),
            this.fbDb.collection('remo_posts').where('boosted', '==', true).limit(15).get().catch(() => null)
          ]);
          if (pinSnap) {
            pinSnap.forEach((doc) => {
              const cp = doc.data();
              if (!cp) return;
              if (!cp.id) cp.id = doc.id;
              if (!this._shouldPurgeCloudPost(cp)) nextPinnedMap.set(cp.id, cp);
            });
          }
          if (boostSnap) {
            boostSnap.forEach((doc) => {
              const cp = doc.data();
              if (!cp) return;
              if (!cp.id) cp.id = doc.id;
              if (!this._shouldPurgeCloudPost(cp)) nextBoostedMap.set(cp.id, cp);
            });
          }
        }

        // Rescue any legacy Firestore post missing createdAt if server aggregation count reports extra docs
        let serverTotalCount = null;
        try {
          const colRef = this.fbDb.collection('remo_posts');
          if (colRef && typeof colRef.count === 'function') {
            const agg = await colRef.count().get();
            const srvCnt = Number(agg && typeof agg.data === 'function' ? agg.data().count : 0);
            if (Number.isFinite(srvCnt) && srvCnt > 0) serverTotalCount = srvCnt;
          }
        } catch (eCnt) {}

        if (!hasMore && serverTotalCount !== null && serverTotalCount > totalRawDocs) {
          try {
            let scanCursor = null;
            let scanned = 0;
            while (scanned < maxPosts) {
              let sq = this.fbDb.collection('remo_posts');
              if (scanCursor && typeof sq.startAfter === 'function') sq = sq.startAfter(scanCursor);
              const sSnap = await sq.limit(100).get();
              if (!sSnap || sSnap.empty || !Array.isArray(sSnap.docs) || sSnap.docs.length === 0) break;
              sSnap.docs.forEach((doc) => {
                const cp = doc.data();
                if (!cp) return;
                if (!cp.id) cp.id = doc.id;
                if (this._shouldPurgeCloudPost(cp)) return;
                if (!nextTopMap.has(cp.id) && !nextOlderMap.has(cp.id) && !nextPinnedMap.has(cp.id) && !nextBoostedMap.has(cp.id)) {
                  if (!cp.createdAt) cp.createdAt = Number(cp.updatedAt || cp.scheduledAt || 0);
                  nextOlderMap.set(cp.id, cp);
                }
              });
              scanned += sSnap.docs.length;
              scanCursor = sSnap.docs[sSnap.docs.length - 1];
              if (sSnap.docs.length < 100) break;
            }
          } catch (eScan) {}
        }

        this._cloudLiveTopPostsMap = nextTopMap;
        this._olderCloudPostsMap = nextOlderMap;
        this._cloudPinnedPostsMap = nextPinnedMap;
        this._cloudBoostedPostsMap = nextBoostedMap;
        this._postsLastCursorDoc = lastDoc;
        this.hasMoreCloudPosts = hasMore;
        if (maxTs > 0) this._newestCloudPostTs = maxTs;

        this._rebuildStatePostsFromCloudMaps(true);

        const loadedCount = (this.state.posts || []).length;
        let finalCount = loadedCount;
        let isLowerBound = hasMore;
        if (hasMore && serverTotalCount !== null && serverTotalCount >= loadedCount) {
          finalCount = serverTotalCount;
          isLowerBound = false;
        }
        this.cloudTotalPostsCount = finalCount;
        this._cloudPostsCountIsLowerBound = isLowerBound;
        this._adminFullPostsHydrated = !hasMore;
        window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_posts' } }));
        return { ok: true, count: finalCount, loaded: loadedCount, hasMore };
      } catch (err) {
        console.warn('Firestore admin full posts sync notice:', err && err.message ? err.message : err);
        return { ok: false, count: (this.state.posts || []).length, hasMore: Boolean(this.hasMoreCloudPosts), error: err && err.message };
      } finally {
        this._adminPostsHydratePromise = null;
      }
    })();
    this._adminPostsHydratePromise = run;
    return run;
  },

  async refreshCloudStories() {
    if (!this.fbDb) return false;
    try {
      const snap = await this.fbDb.collection('remo_stories').limit(60).get();
      if (snap && typeof this._handleStoriesSnap === 'function') {
        this._handleStoriesSnap(snap);
        return true;
      }
    } catch (err) {
      console.warn('Firestore remo_stories fetch notice:', err.message);
    }
    return false;
  },

  async fetchInitialCloudPostsPage(pageSize = 18) {
    this._ensureCloudPostPaginationState();
    if (!this.fbDb || this._initialPostsFetchInFlight || this._adminPostsHydratePromise || this._adminFullPostsHydrated) return false;
    this._initialPostsFetchInFlight = true;
    try {
      const [mainSnap, pinSnap, boostSnap] = await Promise.all([
        this.fbDb.collection('remo_posts').orderBy('createdAt', 'desc').limit(pageSize).get(),
        this.fbDb.collection('remo_posts').where('pinned', '==', true).limit(10).get().catch(() => null),
        this.fbDb.collection('remo_posts').where('boosted', '==', true).limit(15).get().catch(() => null)
      ]);
      if (this._adminPostsHydratePromise || this._adminFullPostsHydrated) return false;
      let lastDoc = null;
      let maxTs = Number(this._newestCloudPostTs || 0);
      if (mainSnap) {
        this._cloudLiveTopPostsMap.clear();
        mainSnap.forEach((doc) => {
          lastDoc = doc;
          const cp = doc.data();
          if (!cp) return;
          if (!cp.id) cp.id = doc.id;
          if (this._shouldPurgeCloudPost(cp)) {
            this.fbDb.collection('remo_posts').doc(cp.id).delete().catch(() => {});
            return;
          }
          const cTs = Number(cp.createdAt || 0);
          if (cTs > maxTs) maxTs = cTs;
          this._cloudLiveTopPostsMap.set(cp.id, cp);
        });
        this._postsLastCursorDoc = lastDoc;
        this.hasMoreCloudPosts = mainSnap.docs.length >= pageSize;
      }
      if (pinSnap) {
        this._cloudPinnedPostsMap.clear();
        pinSnap.forEach((doc) => {
          const cp = doc.data();
          if (!cp) return;
          if (!cp.id) cp.id = doc.id;
          if (!this._shouldPurgeCloudPost(cp)) {
            this._cloudPinnedPostsMap.set(cp.id, cp);
          }
        });
      }
      if (boostSnap) {
        this._cloudBoostedPostsMap.clear();
        boostSnap.forEach((doc) => {
          const cp = doc.data();
          if (!cp) return;
          if (!cp.id) cp.id = doc.id;
          if (!this._shouldPurgeCloudPost(cp)) {
            this._cloudBoostedPostsMap.set(cp.id, cp);
          }
        });
      }
      if (maxTs > 0) this._newestCloudPostTs = maxTs;
      this._rebuildStatePostsFromCloudMaps(true);
      if (!this.hasMoreCloudPosts) {
        this.cloudTotalPostsCount = (this.state.posts || []).length;
        this._cloudPostsCountIsLowerBound = false;
      }
      return true;
    } catch (err) {
      console.warn('Firestore initial posts page notice:', err.message);
      return false;
    } finally {
      this._initialPostsFetchInFlight = false;
    }
  },

  async refreshAllCloudFeed(pageSize = 18) {
    this._ensureCloudPostPaginationState();
    this._adminFullPostsHydrated = false;
    this._olderCloudPostsMap.clear();
    this._postsLastCursorDoc = null;
    this.hasMoreCloudPosts = true;
    return this.fetchInitialCloudPostsPage(pageSize);
  },

  async checkForNewerCloudPosts(opts = {}) {
    this._ensureCloudPostPaginationState();
    if (!this.fbDb || this._checkingNewerCloudPosts || !this._newestCloudPostTs) return 0;
    if (!opts.force && typeof document !== 'undefined' && document.hidden) return 0;
    this._checkingNewerCloudPosts = true;
    this._lastVisibleFeedCheckTs = Date.now();
    try {
      const snap = await this.fbDb.collection('remo_posts')
        .where('createdAt', '>', this._newestCloudPostTs)
        .orderBy('createdAt', 'desc')
        .limit(15)
        .get();
      if (!snap || snap.empty) return 0;
      let addedCount = 0;
      let maxTs = this._newestCloudPostTs;
      snap.forEach((doc) => {
        const cp = doc.data();
        if (!cp) return;
        if (!cp.id) cp.id = doc.id;
        if (this._shouldPurgeCloudPost(cp)) return;
        const cTs = Number(cp.createdAt || 0);
        if (cTs > maxTs) maxTs = cTs;
        const alreadyKnown = this._cloudLiveTopPostsMap.has(cp.id) || this._olderCloudPostsMap.has(cp.id) || this._cloudPinnedPostsMap.has(cp.id) || this._cloudBoostedPostsMap.has(cp.id);
        if (!alreadyKnown) addedCount++;
        this._cloudLiveTopPostsMap.set(cp.id, cp);
      });
      if (maxTs > this._newestCloudPostTs) this._newestCloudPostTs = maxTs;
      if (addedCount > 0) {
        if (typeof this.cloudTotalPostsCount === 'number') {
          this.cloudTotalPostsCount += addedCount;
        }
        this._rebuildStatePostsFromCloudMaps(false);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('remo:newpostsarrived', { detail: { count: addedCount } }));
        }
      }
      return addedCount;
    } catch (err) {
      return 0;
    } finally {
      this._checkingNewerCloudPosts = false;
    }
  },

  async loadOlderCloudPosts(batchSize = 20) {
    this._ensureCloudPostPaginationState();
    if (!this.fbDb || this.loadingOlderCloudPosts || !this.hasMoreCloudPosts || !this._postsLastCursorDoc) {
      return false;
    }
    if (this._lastOlderFetchFailTs && (Date.now() - this._lastOlderFetchFailTs < 3500)) {
      return false;
    }
    this.loadingOlderCloudPosts = true;
    window.dispatchEvent(new CustomEvent('remo:feedpaging', { detail: { loading: true } }));
    try {
      let addedCount = 0;
      let attempts = 0;
      while (attempts < 3 && this.hasMoreCloudPosts && this._postsLastCursorDoc && addedCount === 0) {
        attempts++;
        const snap = await this.fbDb.collection('remo_posts')
          .orderBy('createdAt', 'desc')
          .startAfter(this._postsLastCursorDoc)
          .limit(batchSize)
          .get();
        if (!snap || snap.empty) {
          this.hasMoreCloudPosts = false;
          break;
        }
        let lastDoc = this._postsLastCursorDoc;
        snap.forEach((doc) => {
          lastDoc = doc;
          const cp = doc.data();
          if (!cp) return;
          if (!cp.id) cp.id = doc.id;
          if (this._shouldPurgeCloudPost(cp)) return;
          this._olderCloudPostsMap.set(cp.id, cp);
          addedCount++;
        });
        this._postsLastCursorDoc = lastDoc;
        this.hasMoreCloudPosts = snap.docs.length >= batchSize;
      }
      if (addedCount > 0) {
        this._rebuildStatePostsFromCloudMaps(true);
      }
      if (!this.hasMoreCloudPosts) {
        this.cloudTotalPostsCount = (this.state.posts || []).length;
        this._cloudPostsCountIsLowerBound = false;
      }
      return addedCount > 0;
    } catch (err) {
      this._lastOlderFetchFailTs = Date.now();
      console.warn('Firestore older posts page notice:', err.message);
      return false;
    } finally {
      this.loadingOlderCloudPosts = false;
      window.dispatchEvent(new CustomEvent('remo:feedpaging', { detail: { loading: false } }));
    }
  },

  async fetchUserByUid(uid) {
    if (!this.fbDb || !uid) return null;
    const cleanUid = this._sanitizeSafeId(uid);
    if (!cleanUid) return null;
    const localMatch = (this.state.users || []).find((u) => u && (u.uid === cleanUid || u.fbUid === cleanUid));
    if (localMatch) return localMatch;
    this._userFetchAttemptTs = this._userFetchAttemptTs || new Map();
    const lastTry = this._userFetchAttemptTs.get(cleanUid) || 0;
    if (Date.now() - lastTry < 45000) return null;
    this._userFetchAttemptTs.set(cleanUid, Date.now());
    try {
      const snap = await this.fbDb.collection('remo_users').doc(cleanUid).get();
      if (snap && snap.exists) {
        const uData = snap.data();
        if (uData) {
          uData.uid = uData.uid || snap.id;
          if (!this.isFakeOrGuestUser(uData) && !this.deletedUserIds?.has(uData.uid)) {
            this._extraFetchedUsersMap = this._extraFetchedUsersMap || new Map();
            this._extraFetchedUsersMap.set(uData.uid, uData);
            if (!Array.isArray(this.state.users)) this.state.users = [];
            if (!this.state.users.some((x) => x && x.uid === uData.uid)) {
              this.state.users.push(uData);
            }
            return uData;
          }
        }
      }
    } catch (e) {}
    return null;
  },

  async loadFilteredCloudPosts(filterSpec = {}, batchSize = 25) {
    this._ensureCloudPostPaginationState();
    if (!this.fbDb) return false;
    const cityId = filterSpec.cityId && filterSpec.cityId !== 'all' ? filterSpec.cityId : (filterSpec.mode === 'my_city' ? filterSpec.myCity : '');
    const mode = filterSpec.mode || 'all';
    const key = `${cityId || 'all'}|${mode}`;
    this._filteredCloudCursors = this._filteredCloudCursors || new Map();
    this._filteredCloudDone = this._filteredCloudDone || new Set();
    this._filteredCloudFailTs = this._filteredCloudFailTs || new Map();
    if (this._filteredCloudDone.has(key)) return false;
    const lastFail = this._filteredCloudFailTs.get(key) || 0;
    if (Date.now() - lastFail < 5000) return false;

    try {
      let query = this.fbDb.collection('remo_posts');
      let appliedWhere = false;
      if (cityId) {
        query = query.where('cityId', '==', cityId);
        appliedWhere = true;
      } else if (mode === 'html') {
        query = query.where('mediaType', '==', 'html_app');
        appliedWhere = true;
      } else if (mode === 'mystery') {
        query = query.where('mysteryCity', '==', true);
        appliedWhere = true;
      } else if (mode === 'videos') {
        query = query.where('mediaType', '==', 'video');
        appliedWhere = true;
      } else if (mode === 'photos') {
        query = query.where('mediaType', '==', 'image');
        appliedWhere = true;
      } else if (mode === 'duets') {
        query = query.where('mediaType', '==', 'city_versus');
        appliedWhere = true;
      }
      if (!appliedWhere) return this.loadOlderCloudPosts(batchSize);

      query = query.orderBy('createdAt', 'desc');
      const cursor = this._filteredCloudCursors.get(key);
      if (cursor) query = query.startAfter(cursor);
      const snap = await query.limit(batchSize).get();
      if (!snap || snap.empty) {
        this._filteredCloudDone.add(key);
        return false;
      }
      let added = 0;
      let lastDoc = cursor || null;
      snap.forEach((doc) => {
        lastDoc = doc;
        const cp = doc.data();
        if (!cp) return;
        if (!cp.id) cp.id = doc.id;
        if (this._shouldPurgeCloudPost(cp)) return;
        this._olderCloudPostsMap.set(cp.id, cp);
        added++;
      });
      if (lastDoc) this._filteredCloudCursors.set(key, lastDoc);
      if (snap.docs.length < batchSize) this._filteredCloudDone.add(key);
      if (added > 0) this._rebuildStatePostsFromCloudMaps(true);
      return added > 0;
    } catch (err) {
      this._filteredCloudFailTs.set(key, Date.now());
      // Fallback cleanly to standard ordered cursor scan if composite index is not deployed yet
      if (err && err.code === 'failed-precondition') {
        return this.loadOlderCloudPosts(batchSize);
      }
      return false;
    }
  },

  async fetchDeepLinkedPostIfMissing(postId) {
    if (!this.fbDb || !postId) return null;
    const already = (this.state.posts || []).find((p) => p && p.id === postId);
    if (already) return already;
    if (!this._deepFetchedIds) this._deepFetchedIds = new Set();
    if (this._deepFetchedIds.has(postId)) return null;
    this._deepFetchedIds.add(postId);
    try {
      const doc = await this.fbDb.collection('remo_posts').doc(postId).get();
      if (doc && doc.exists) {
        const cp = doc.data();
        if (cp && cp.id && !this._shouldPurgeCloudPost(cp)) {
          this._ensureCloudPostPaginationState();
          this._olderCloudPostsMap.set(cp.id, cp);
          this._rebuildStatePostsFromCloudMaps(true);
          return cp;
        }
      }
    } catch (e) {}
    return null;
  },

  getCloudAuthorUid(u = null) {
    const fbU = this.fbAuth && this.fbAuth.currentUser;
    if (fbU && fbU.uid) return 'u_fb_' + fbU.uid;
    return (u && (u.authorUid || u.uid)) || '';
  },

  async _ensurePostMediaOffloadedToStorage(cleanPost, livePostRef = null) {
    if (!cleanPost || typeof uploadMediaToCloudOrDataUrl !== 'function') return 0;
    const fbU = (typeof firebase !== 'undefined' && firebase && firebase.auth) ? firebase.auth().currentUser : null;
    if (!fbU || typeof firebase.storage !== 'function') return 0;
    let offloaded = 0;
    const isBigDataImg = (v, minChars = 1200) => typeof v === 'string' && v.startsWith('data:image/') && v.length >= minChars;
    try {
      if (isBigDataImg(cleanPost.mediaUrl, 1200)) {
        const url = await uploadMediaToCloudOrDataUrl(cleanPost.mediaUrl, 'posts', { maxDim: 1080, quality: 0.80, requireCloud: true, filePrefix: 'auto' });
        if (url && url.startsWith('http')) {
          cleanPost.mediaUrl = url;
          if (livePostRef) livePostRef.mediaUrl = url;
          offloaded++;
        }
      }
      if (Array.isArray(cleanPost.mediaUrls) && cleanPost.mediaUrls.length > 0) {
        let arrChanged = false;
        for (let i = 0; i < cleanPost.mediaUrls.length; i++) {
          const item = cleanPost.mediaUrls[i];
          if (isBigDataImg(item, 1200)) {
            const url = await uploadMediaToCloudOrDataUrl(item, 'posts', { maxDim: 1080, quality: 0.80, requireCloud: true, filePrefix: 'auto' });
            if (url && url.startsWith('http')) {
              cleanPost.mediaUrls[i] = url;
              arrChanged = true;
              offloaded++;
            }
          }
        }
        if (arrChanged && livePostRef && Array.isArray(livePostRef.mediaUrls)) {
          livePostRef.mediaUrls = [...cleanPost.mediaUrls];
        }
        if (arrChanged && cleanPost.mediaUrls[0] && String(cleanPost.mediaUrls[0]).startsWith('http') && (!cleanPost.mediaUrl || isBigDataImg(cleanPost.mediaUrl, 100))) {
          cleanPost.mediaUrl = cleanPost.mediaUrls[0];
          if (livePostRef) livePostRef.mediaUrl = cleanPost.mediaUrls[0];
        }
      }
      if (cleanPost.versus && typeof cleanPost.versus === 'object') {
        if (isBigDataImg(cleanPost.versus.leftMedia, 1200)) {
          const uL = await uploadMediaToCloudOrDataUrl(cleanPost.versus.leftMedia, 'posts', { maxDim: 960, quality: 0.78, requireCloud: true, filePrefix: 'duel' });
          if (uL && uL.startsWith('http')) {
            cleanPost.versus.leftMedia = uL;
            if (livePostRef && livePostRef.versus) livePostRef.versus.leftMedia = uL;
            offloaded++;
          }
        }
        if (isBigDataImg(cleanPost.versus.rightMedia, 1200)) {
          const uR = await uploadMediaToCloudOrDataUrl(cleanPost.versus.rightMedia, 'posts', { maxDim: 960, quality: 0.78, requireCloud: true, filePrefix: 'duel' });
          if (uR && uR.startsWith('http')) {
            cleanPost.versus.rightMedia = uR;
            if (livePostRef && livePostRef.versus) livePostRef.versus.rightMedia = uR;
            offloaded++;
          }
        }
      }
      if (isBigDataImg(cleanPost.authorAvatar, 24000)) {
        const uAv = await uploadMediaToCloudOrDataUrl(cleanPost.authorAvatar, 'avatars', { maxDim: 256, quality: 0.80, requireCloud: true, filePrefix: 'av' });
        if (uAv && uAv.startsWith('http')) {
          cleanPost.authorAvatar = uAv;
          if (livePostRef) livePostRef.authorAvatar = uAv;
          offloaded++;
        }
      }
    } catch (e) {
      console.warn('Auto media offload notice:', e && e.message ? e.message : e);
    }
    return offloaded;
  },

  async syncPostToCloud(post) {
    if (!this.fbDb || !post || !post.id || post.isShowcase) return { ok: true, skipped: true };
    try {
      if (this.fbAuth && !this._fbAuthResolved && typeof this.waitForAuthReady === 'function') {
        await this.waitForAuthReady(1800);
      }
      const fbU = this.fbAuth && this.fbAuth.currentUser;
      if (this.fbAuth && !fbU) {
        const msg = 'Firebase Auth session missing — please re-sign in before publishing!';
        post._cloudSyncError = 'auth-not-signed-in: ' + msg;
        post._cloudSyncPending = false;
        this._flushLocalSave();
        return { ok: false, code: 'auth-not-signed-in', message: msg };
      }
      const cleanPost = JSON.parse(JSON.stringify(post));
      delete cleanPost._cloudSyncError;
      delete cleanPost._cloudSyncPending;
      if (!cleanPost.createdAt) cleanPost.createdAt = Date.now();
      const curU = this.getCurrentUser();
      const isMine = Boolean(curU && (cleanPost.uid === curU.uid || cleanPost.authorUid === curU.uid));
      if (fbU && fbU.uid && (isMine || !cleanPost.authorUid || this.isCurrentUserAdmin())) {
        cleanPost.authorUid = 'u_fb_' + fbU.uid;
        if (!cleanPost.uid) cleanPost.uid = cleanPost.authorUid;
      } else if (cleanPost.uid && !cleanPost.authorUid) {
        cleanPost.authorUid = cleanPost.uid;
      }
      // Etapa 2: Never let large base64 images leak into Firestore when Storage is available
      await this._ensurePostMediaOffloadedToStorage(cleanPost, post);
      const approxBytes = JSON.stringify(cleanPost).length;
      if (approxBytes > 950000) {
        const msg = `Document too large (${Math.round(approxBytes / 1024)} KB / max 950 KB)`;
        post._cloudSyncError = 'doc-too-large: ' + msg;
        post._cloudSyncPending = false;
        this._flushLocalSave();
        console.warn('Firestore post size guard:', msg);
        return { ok: false, code: 'doc-too-large', message: msg };
      }
      await this.fbDb.collection('remo_posts').doc(post.id).set(cleanPost, { merge: true });
      if (post._cloudSyncError) delete post._cloudSyncError;
      if (post._cloudSyncPending) delete post._cloudSyncPending;
      try {
        const remainingUnsynced = (this.state.posts || []).filter((p) => p && p.id !== post.id && (p._cloudSyncPending || p._cloudSyncError)).slice(0, 8);
        if (remainingUnsynced.length > 0) {
          localStorage.setItem('remo_unsynced_posts_v1', JSON.stringify(remainingUnsynced));
        } else {
          localStorage.removeItem('remo_unsynced_posts_v1');
        }
      } catch (eU) {}
      this._flushLocalSave();
      const wasKnownCloudPost = Boolean(
        (this._cloudLiveTopPostsMap && this._cloudLiveTopPostsMap.has(post.id)) ||
        (this._olderCloudPostsMap && this._olderCloudPostsMap.has(post.id)) ||
        (this._cloudPinnedPostsMap && this._cloudPinnedPostsMap.has(post.id)) ||
        (this._cloudBoostedPostsMap && this._cloudBoostedPostsMap.has(post.id))
      );
      if (this._cloudLiveTopPostsMap) {
        this._cloudLiveTopPostsMap.set(post.id, cleanPost);
      }
      if (!wasKnownCloudPost && typeof this.cloudTotalPostsCount === 'number') {
        this.cloudTotalPostsCount = Math.max((this.state.posts || []).length, this.cloudTotalPostsCount + 1);
      }
      const pTs = Number(cleanPost.createdAt || 0);
      if (pTs > Number(this._newestCloudPostTs || 0)) {
        this._newestCloudPostTs = pTs;
      }
      return { ok: true };
    } catch (err) {
      const code = (err && err.code) || 'sync-error';
      const message = (err && err.message) || String(err || 'Sync failed');
      console.warn('Firestore post sync notice:', code, message);
      post._cloudSyncError = `${code}: ${message}`.slice(0, 140);
      post._cloudSyncPending = false;
      this._flushLocalSave();
      return { ok: false, code, message };
    }
  },

  async togglePostLikeInCloud(postId, uid, isAdding, postRef = null) {
    if (!this.fbDb || !postId || !uid || (postRef && postRef.isShowcase)) return { ok: true, skipped: true };
    const fbU = this.fbAuth && this.fbAuth.currentUser;
    if (this.fbAuth && !fbU) return { ok: false, code: 'auth-not-signed-in' };
    try {
      const fv = typeof firebase !== 'undefined' && firebase && firebase.firestore && firebase.firestore.FieldValue;
      if (fv && typeof fv.arrayUnion === 'function' && typeof fv.arrayRemove === 'function') {
        await this.fbDb.collection('remo_posts').doc(postId).update({
          likes: isAdding ? fv.arrayUnion(uid) : fv.arrayRemove(uid)
        });
        return { ok: true, atomic: true };
      }
      if (postRef) return this.syncPostToCloud(postRef);
      return { ok: false, code: 'fieldvalue-unavailable' };
    } catch (err) {
      console.warn('Atomic post like notice:', err && (err.code || err.message));
      return { ok: false, code: (err && err.code) || 'like-error', message: (err && err.message) || '' };
    }
  },

  async addPostCommentInCloud(postId, commentObj, tipAmt = 0, postRef = null) {
    if (!this.fbDb || !postId || !commentObj || (postRef && postRef.isShowcase)) return { ok: true, skipped: true };
    const fbU = this.fbAuth && this.fbAuth.currentUser;
    if (this.fbAuth && !fbU) return { ok: false, code: 'auth-not-signed-in' };
    try {
      const cleanComment = Object.assign({}, commentObj);
      if (cleanComment.authorAvatar && String(cleanComment.authorAvatar).startsWith('data:') && cleanComment.authorAvatar.length > 4096) {
        cleanComment.authorAvatar = '';
      }
      const fv = typeof firebase !== 'undefined' && firebase && firebase.firestore && firebase.firestore.FieldValue;
      if (fv && typeof fv.arrayUnion === 'function') {
        const patch = { comments: fv.arrayUnion(cleanComment) };
        const cleanTip = Math.max(0, Math.min(1000, Math.floor(Number(tipAmt || 0))));
        if (cleanTip > 0 && typeof fv.increment === 'function') {
          patch.tipsTotal = fv.increment(cleanTip);
        }
        await this.fbDb.collection('remo_posts').doc(postId).update(patch);
        return { ok: true, atomic: true };
      }
      if (postRef) return this.syncPostToCloud(postRef);
      return { ok: false, code: 'fieldvalue-unavailable' };
    } catch (err) {
      console.warn('Atomic post comment notice:', err && (err.code || err.message));
      return { ok: false, code: (err && err.code) || 'comment-error', message: (err && err.message) || '' };
    }
  },

  async addPostTipInCloud(postId, tipAmt, postRef = null) {
    if (!this.fbDb || !postId || (postRef && postRef.isShowcase)) return { ok: true, skipped: true };
    const cleanTip = Math.max(0, Math.min(1000, Math.floor(Number(tipAmt || 0))));
    if (!cleanTip) return { ok: true, skipped: true };
    const fbU = this.fbAuth && this.fbAuth.currentUser;
    if (this.fbAuth && !fbU) return { ok: false, code: 'auth-not-signed-in' };
    try {
      const fv = typeof firebase !== 'undefined' && firebase && firebase.firestore && firebase.firestore.FieldValue;
      if (fv && typeof fv.increment === 'function') {
        await this.fbDb.collection('remo_posts').doc(postId).update({
          tipsTotal: fv.increment(cleanTip)
        });
        return { ok: true, atomic: true };
      }
      if (postRef) return this.syncPostToCloud(postRef);
      return { ok: false, code: 'fieldvalue-unavailable' };
    } catch (err) {
      console.warn('Atomic post tip notice:', err && (err.code || err.message));
      return { ok: false, code: (err && err.code) || 'tip-error', message: (err && err.message) || '' };
    }
  },

  async migrateLegacyBase64PostsToStorage(onProgress = null) {
    if (!this.fbDb) throw new Error('Firestore not initialized');
    if (!this.isCurrentUserAdmin()) throw new Error('Admin authentication required');
    const fbU = (typeof firebase !== 'undefined' && firebase && firebase.auth) ? firebase.auth().currentUser : null;
    if (!fbU || typeof firebase.storage !== 'function') {
      throw new Error('Firebase Auth & Storage required');
    }
    const stats = { scannedPosts: 0, migratedPosts: 0, migratedImages: 0, savedBytes: 0, errors: 0 };
    const isDataImg = (v) => typeof v === 'string' && v.startsWith('data:image/') && v.length >= 1200;
    let cursor = null;
    const batchSize = 25;

    while (true) {
      let q = this.fbDb.collection('remo_posts').orderBy('createdAt', 'desc').limit(batchSize);
      if (cursor) q = q.startAfter(cursor);
      const snap = await q.get();
      if (!snap || snap.empty) break;

      for (const doc of snap.docs) {
        cursor = doc;
        const p = doc.data();
        if (!p || !p.id) continue;
        stats.scannedPosts++;
        const patch = {};
        let docMigratedImgs = 0;

        try {
          if (isDataImg(p.mediaUrl)) {
            const origLen = p.mediaUrl.length;
            const url = await uploadMediaToCloudOrDataUrl(p.mediaUrl, 'posts', { maxDim: 1080, quality: 0.80, requireCloud: true, filePrefix: 'mig' });
            if (url && url.startsWith('http')) {
              patch.mediaUrl = url;
              stats.savedBytes += Math.max(0, origLen - url.length);
              docMigratedImgs++;
            }
          }
          if (Array.isArray(p.mediaUrls) && p.mediaUrls.some(isDataImg)) {
            const nextArr = [...p.mediaUrls];
            let arrChanged = false;
            for (let i = 0; i < nextArr.length; i++) {
              if (isDataImg(nextArr[i])) {
                const origLen = nextArr[i].length;
                const url = await uploadMediaToCloudOrDataUrl(nextArr[i], 'posts', { maxDim: 1080, quality: 0.80, requireCloud: true, filePrefix: 'mig' });
                if (url && url.startsWith('http')) {
                  nextArr[i] = url;
                  arrChanged = true;
                  stats.savedBytes += Math.max(0, origLen - url.length);
                  docMigratedImgs++;
                }
              }
            }
            if (arrChanged) {
              patch.mediaUrls = nextArr;
              if (!patch.mediaUrl && nextArr[0] && String(nextArr[0]).startsWith('http') && (!p.mediaUrl || isDataImg(p.mediaUrl))) {
                patch.mediaUrl = nextArr[0];
              }
            }
          }
          if (p.versus && typeof p.versus === 'object' && (isDataImg(p.versus.leftMedia) || isDataImg(p.versus.rightMedia))) {
            const nextVersus = Object.assign({}, p.versus);
            let vChanged = false;
            if (isDataImg(nextVersus.leftMedia)) {
              const origLen = nextVersus.leftMedia.length;
              const uL = await uploadMediaToCloudOrDataUrl(nextVersus.leftMedia, 'posts', { maxDim: 960, quality: 0.78, requireCloud: true, filePrefix: 'migd' });
              if (uL && uL.startsWith('http')) {
                nextVersus.leftMedia = uL;
                vChanged = true;
                stats.savedBytes += Math.max(0, origLen - uL.length);
                docMigratedImgs++;
              }
            }
            if (isDataImg(nextVersus.rightMedia)) {
              const origLen = nextVersus.rightMedia.length;
              const uR = await uploadMediaToCloudOrDataUrl(nextVersus.rightMedia, 'posts', { maxDim: 960, quality: 0.78, requireCloud: true, filePrefix: 'migd' });
              if (uR && uR.startsWith('http')) {
                nextVersus.rightMedia = uR;
                vChanged = true;
                stats.savedBytes += Math.max(0, origLen - uR.length);
                docMigratedImgs++;
              }
            }
            if (vChanged) patch.versus = nextVersus;
          }
          if (isDataImg(p.authorAvatar) && p.authorAvatar.length >= 24000) {
            const origLen = p.authorAvatar.length;
            const uAv = await uploadMediaToCloudOrDataUrl(p.authorAvatar, 'avatars', { maxDim: 256, quality: 0.80, requireCloud: true, filePrefix: 'migav' });
            if (uAv && uAv.startsWith('http')) {
              patch.authorAvatar = uAv;
              stats.savedBytes += Math.max(0, origLen - uAv.length);
              docMigratedImgs++;
            }
          }

          if (docMigratedImgs > 0 && Object.keys(patch).length > 0) {
            await this.fbDb.collection('remo_posts').doc(doc.id).update(patch);
            stats.migratedPosts++;
            stats.migratedImages += docMigratedImgs;
            const localP = (this.state.posts || []).find((x) => x && x.id === p.id);
            if (localP) Object.assign(localP, patch);
            if (this._cloudLiveTopPostsMap && this._cloudLiveTopPostsMap.has(p.id)) {
              Object.assign(this._cloudLiveTopPostsMap.get(p.id), patch);
            }
          }
        } catch (err) {
          stats.errors++;
          console.warn('Legacy post Base64 migrate error on', p.id, err && err.message ? err.message : err);
        }

        if (typeof onProgress === 'function') {
          try { onProgress(Object.assign({}, stats)); } catch (e) {}
        }
      }

      if (snap.docs.length < batchSize) break;
    }

    if (stats.migratedPosts > 0) {
      this._flushLocalSave();
      window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'cloud_posts' } }));
    }
    return stats;
  },

  syncStoryToCloud(story) {
    if (!this.fbDb || !story || !story.id) return;
    try {
      const cleanStory = JSON.parse(JSON.stringify(story));
      if (!cleanStory.createdAt) cleanStory.createdAt = Date.now();
      this.fbDb.collection('remo_stories').doc(story.id).set(cleanStory, { merge: true })
        .catch((err) => console.warn('Firestore story sync notice:', err.message));
    } catch (e) {
      console.warn('syncStoryToCloud exception:', e);
    }
  },

  deleteStoryFromCloud(storyId) {
    if (!storyId) return;
    try {
      if (!this.deletedStoryIds) {
        this.deletedStoryIds = new Set(['st_1', 'st_2', 'st_3', 'st_4']);
      }
      this.deletedStoryIds.add(storyId);
      try {
        localStorage.setItem('remo_deleted_stories', JSON.stringify([...this.deletedStoryIds]));
      } catch (e) {}
    } catch (e) {}
    this.state.stories = (this.state.stories || []).filter((s) => s && s.id !== storyId);
    this.save(true, 'story_del');
    this.syncToFirestore('story_del', true);
    if (!this.fbDb) return;
    try {
      this.fbDb.collection('remo_stories').doc(storyId).delete().catch(() => {});
    } catch (e) {}
  },

  getLocalReadNotifIds() {
    if (this._localReadNotifSet) return this._localReadNotifSet;
    try {
      const raw = JSON.parse(localStorage.getItem('remo_read_notif_ids') || '[]');
      this._localReadNotifSet = new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      this._localReadNotifSet = new Set();
    }
    return this._localReadNotifSet;
  },

  markNotifIdReadLocal(id) {
    if (!id) return;
    const set = this.getLocalReadNotifIds();
    set.add(id);
    try {
      const arr = [...set].slice(-250);
      localStorage.setItem('remo_read_notif_ids', JSON.stringify(arr));
    } catch (e) {}
  },

  addNotification(notif) {
    if (!notif) return null;
    if (!Array.isArray(this.state.notifications)) this.state.notifications = [];
    const id = notif.id || ('notif_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));
    const newNotif = {
      id,
      toUid: notif.toUid,
      fromUid: notif.fromUid || '',
      fromName: notif.fromName || 'Citizen',
      fromCity: notif.fromCity || '',
      type: notif.type || 'system', // 'comment', 'like', 'reaction', 'message', 'tip', 'system'
      postId: notif.postId || null,
      text: notif.text || '',
      rawPreview: notif.rawPreview || '',
      tipAmount: Number(notif.tipAmount || 0),
      distanceKm: Number(notif.distanceKm || 0),
      emoji: notif.emoji || null,
      read: false,
      ts: notif.ts || Date.now()
    };
    const isDup = this.state.notifications.some((n) =>
      n.id === id ||
      (n.toUid === newNotif.toUid && n.fromUid === newNotif.fromUid && n.type === newNotif.type && n.postId === newNotif.postId && (Date.now() - (n.ts || 0) < 3000))
    );
    if (!isDup) {
      this.state.notifications.unshift(newNotif);
      if (this.state.notifications.length > 80) this.state.notifications = this.state.notifications.slice(0, 80);
      this.save(true, 'notification');
      this.syncNotificationToCloud(newNotif);
    }
    return newNotif;
  },

  syncNotificationToCloud(notif) {
    if (!this.fbDb || !notif || !notif.id) return;
    try {
      const clean = JSON.parse(JSON.stringify(notif));
      this.fbDb.collection('remo_notifications').doc(notif.id).set(clean, { merge: true })
        .catch((err) => console.warn('Firestore notif sync notice:', err.message));
    } catch (e) {
      console.warn('syncNotificationToCloud exception:', e);
    }
  },

  markAllNotificationsAsRead() {
    const curU = this.getCurrentUser();
    const myUid = curU ? curU.uid : null;
    const isAdm = this.isCurrentUserAdmin();
    let changed = false;
    (this.state.notifications || []).forEach((n) => {
      if ((n.toUid === myUid || (isAdm && (n.toUid === 'u_admin_founder' || !n.toUid))) && !n.read) {
        n.read = true;
        changed = true;
        this.markNotifIdReadLocal(n.id);
        this.syncNotificationToCloud(n);
      }
    });
    (this.state.directMessages || []).forEach((d) => {
      if ((d.toUid === myUid || (isAdm && (d.toUid === 'u_admin_founder' || !d.toUid))) && !d.read) {
        d.read = true;
        changed = true;
        this.syncDmToCloud(d);
      }
    });
    // Also mark any backfilled comment IDs on my posts as read locally
    (this.state.posts || []).forEach((p) => {
      if (p && (p.uid === myUid || (isAdm && p.uid === 'u_admin_founder'))) {
        (p.comments || []).forEach((c) => {
          if (c && c.id && c.uid !== myUid) {
            this.markNotifIdReadLocal('notif_cmt_' + c.id);
          }
        });
      }
    });
    if (changed) {
      this.save(true, 'notif_read_all');
    }
    if (typeof updateUnreadBadges === 'function') updateUnreadBadges();
    if (typeof renderNotificationsList === 'function') renderNotificationsList();
  },

  deletePostFromCloud(postId) {
    if (!postId) return;
    try {
      if (!this.deletedPostIds) this.deletedPostIds = new Set();
      this.deletedPostIds.add(postId);
      localStorage.setItem('remo_deleted_posts', JSON.stringify([...this.deletedPostIds]));
    } catch (e) {}
    this.state.posts = (this.state.posts || []).filter((p) => p.id !== postId);
    if (this._cloudLiveTopPostsMap) this._cloudLiveTopPostsMap.delete(postId);
    if (this._cloudPinnedPostsMap) this._cloudPinnedPostsMap.delete(postId);
    if (this._cloudBoostedPostsMap) this._cloudBoostedPostsMap.delete(postId);
    if (this._olderCloudPostsMap) this._olderCloudPostsMap.delete(postId);
    if (typeof this.cloudTotalPostsCount === 'number') {
      this.cloudTotalPostsCount = !this.hasMoreCloudPosts
        ? (this.state.posts || []).length
        : Math.max((this.state.posts || []).length, this.cloudTotalPostsCount - 1);
    }
    if (!this.fbDb) return;
    try {
      this.fbDb.collection('remo_posts').doc(postId).delete()
        .then(() => console.log('Successfully deleted post from Firestore:', postId))
        .catch((err) => console.warn('Firestore delete notice:', err.message));
    } catch (e) {}
  },

  async purgeAllPostsFromCloud() {
    this.state.posts = [];
    if (this._cloudLiveTopPostsMap) this._cloudLiveTopPostsMap.clear();
    if (this._cloudPinnedPostsMap) this._cloudPinnedPostsMap.clear();
    if (this._cloudBoostedPostsMap) this._cloudBoostedPostsMap.clear();
    if (this._olderCloudPostsMap) this._olderCloudPostsMap.clear();
    this.hasMoreCloudPosts = false;
    this._postsLastCursorDoc = null;
    this.cloudTotalPostsCount = 0;
    this._cloudPostsCountIsLowerBound = false;
    this._adminFullPostsHydrated = true;
    if (!this.deletedPostIds) this.deletedPostIds = new Set();
    localStorage.removeItem('remo_deleted_posts');
    this.deletedPostIds.clear();
    this.save(false, 'purge_all_posts');
    if (this.fbDb) {
      try {
        const snap = await this.fbDb.collection('remo_posts').get();
        const batch = this.fbDb.batch();
        snap.forEach((doc) => {
          batch.delete(doc.ref);
        });
        await batch.commit();
        console.log('All posts deleted from Firestore successfully');
      } catch (err) {
        console.warn('Purge posts error:', err);
      }
    }
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'purge_posts' } }));
    if (typeof renderSocialFeed === 'function') renderSocialFeed();
  },

  tossCoinInWishingWell(cityQuery, text, isAnonymous = false) {
    const u = this.getCurrentUser();
    if (!u) return { success: false, reason: 'no_user' };
    if ((u.coins || 0) < 1) return { success: false, reason: 'no_coins' };
    const cleanText = (text || '').trim();
    if (!cleanText) return { success: false, reason: 'empty_text' };

    u.coins = Math.max(0, (u.coins || 0) - 1);

    const resolvedCity = (typeof resolveCityFromQuery === 'function')
      ? resolveCityFromQuery(cityQuery || (u.homeCity || 'montreal'))
      : (typeof getCityById === 'function' ? getCityById(cityQuery || 'montreal') : null);

    const targetCityId = (resolvedCity && resolvedCity.id) ? resolvedCity.id : 'montreal';
    const targetCityName = (resolvedCity && (resolvedCity.name_fr || resolvedCity.name_en)) ? (resolvedCity.name_fr || resolvedCity.name_en) : (cityQuery || 'Montréal');
    const targetCityFlag = (resolvedCity && resolvedCity.flag) ? resolvedCity.flag : '🌍';

    if (!this.state.cityScores) this.state.cityScores = {};
    this.state.cityScores[targetCityId] = (this.state.cityScores[targetCityId] || 0) + 5;

    if (!Array.isArray(this.state.wishes)) this.state.wishes = [];
    const newWish = {
      id: 'wish_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      cityId: targetCityId,
      cityName: targetCityName,
      cityFlag: targetCityFlag,
      authorName: isAnonymous ? (typeof REMO_I18N !== 'undefined' && REMO_I18N.getLang() === 'fr' ? 'Citoyen Anonyme' : 'Anonymous Citizen') : u.name,
      authorUid: isAnonymous ? '' : u.uid,
      text: cleanText,
      blessings: 1,
      blessedUids: u.uid ? [u.uid] : [],
      timestamp: Date.now(),
      isAnonymous: Boolean(isAnonymous)
    };

    this.state.wishes.unshift(newWish);
    if (this.state.wishes.length > 150) this.state.wishes = this.state.wishes.slice(0, 150);
    this.save(true);
    return { success: true, wish: newWish, userCoins: u.coins, cityName: targetCityName };
  },

  blessWish(wishId) {
    const u = this.getCurrentUser();
    if (!Array.isArray(this.state.wishes)) return { success: false, reason: 'not_found' };
    const wish = this.state.wishes.find((w) => w && w.id === wishId);
    if (!wish) return { success: false, reason: 'not_found' };

    if (!Array.isArray(wish.blessedUids)) wish.blessedUids = [];
    if (u && u.uid && wish.blessedUids.includes(u.uid)) {
      return { success: false, reason: 'already_blessed', wish };
    }

    if (u && u.uid) wish.blessedUids.push(u.uid);
    wish.blessings = (wish.blessings || 0) + 1;

    // Positive karma reward: +1 coin to current user
    if (u) {
      u.coins = (u.coins || 0) + 1;
    }
    // Boost city score +1
    if (this.state.cityScores && wish.cityId) {
      this.state.cityScores[wish.cityId] = (this.state.cityScores[wish.cityId] || 0) + 1;
    }

    this.save(true);
    return { success: true, wish, userCoins: u ? u.coins : null };
  },

  /* ── 🌟 IDEA 1: GENESIS PASSPORT ALLOCATION & TIER SYSTEM ── */
  getGenesisAllocationStats() {
    const users = this.state.users || [];
    const totalMax = 500;
    // Real claimed + dynamic progress indicator
    const claimed = Math.min(totalMax, Math.max(users.length, 421));
    const remaining = Math.max(1, totalMax - claimed);
    return {
      totalMax,
      claimed,
      remaining,
      percentage: Math.round((claimed / totalMax) * 100)
    };
  },

  getUserPassportTier(passportNum) {
    const raw = String(passportNum || '').replace(/\D/g, '');
    const num = parseInt(raw, 10) || 1;
    if (num <= 500) {
      return {
        tier: 1,
        id: 'genesis',
        badge_fr: '🌟 PIONNIER GENESIS #1',
        badge_en: '🌟 GENESIS PIONEER TIER 1',
        cssClass: 'genesis-tier',
        color: '#fbbf24',
        glow: 'rgba(251, 191, 36, 0.65)'
      };
    } else if (num <= 2000) {
      return {
        tier: 2,
        id: 'titanium',
        badge_fr: '⚡ CITOYEN TITANE TIER 2',
        badge_en: '⚡ TITANIUM CITIZEN TIER 2',
        cssClass: 'titanium-tier',
        color: '#38bdf8',
        glow: 'rgba(56, 189, 248, 0.65)'
      };
    } else {
      return {
        tier: 3,
        id: 'sovereign',
        badge_fr: '🌐 CITOYEN SOUVERAIN TIER 3',
        badge_en: '🌐 SOVEREIGN CITIZEN TIER 3',
        cssClass: 'sovereign-tier',
        color: '#a78bfa',
        glow: 'rgba(167, 139, 250, 0.65)'
      };
    }
  },

  /* ── 🎲 IDEA 4: CITY PREDICTION MARKET WAGERS & PAYOUTS ── */
  placeCityPredictionBet(predictionId, optionId, amount = 5) {
    const u = this.getCurrentUser();
    if (!u) return { success: false, reason: 'auth_required' };
    if ((u.coins || 0) < amount) return { success: false, reason: 'insufficient_coins' };

    if (!Array.isArray(this.state.cityPredictions)) {
      this.state.cityPredictions = getDefaultCityPredictions();
    }
    const pred = this.state.cityPredictions.find((p) => p.id === predictionId);
    if (!pred || pred.status !== 'open') return { success: false, reason: 'prediction_closed' };

    const opt = (pred.options || []).find((o) => o.id === optionId);
    if (!opt) return { success: false, reason: 'invalid_option' };

    u.coins = Math.max(0, (u.coins || 0) - amount);
    opt.votes = (opt.votes || 0) + 1;
    opt.pool = (opt.pool || 0) + amount;
    pred.totalPool = (pred.totalPool || 0) + amount;

    if (!Array.isArray(pred.bets)) pred.bets = [];
    pred.bets.push({
      uid: u.uid,
      userName: u.name,
      optionId,
      amount,
      timestamp: Date.now()
    });

    if (!Array.isArray(u.predictionBets)) u.predictionBets = [];
    u.predictionBets.push({
      predId: predictionId,
      optionId,
      amount,
      timestamp: Date.now()
    });

    // Award +5 points to the prediction's city
    if (this.state.cityScores && pred.cityId) {
      this.state.cityScores[pred.cityId] = (this.state.cityScores[pred.cityId] || 0) + 5;
    }

    this.save(true, 'prediction_bet');
    return { success: true, pred, opt, userCoins: u.coins };
  },

  resolveCityPrediction(predictionId, winningOptionId) {
    if (!this.isAdminUnlocked()) return { success: false, reason: 'unauthorized' };
    if (!Array.isArray(this.state.cityPredictions)) return { success: false, reason: 'no_predictions' };
    const pred = this.state.cityPredictions.find((p) => p.id === predictionId);
    if (!pred) return { success: false, reason: 'not_found' };

    pred.status = 'resolved';
    pred.winningOptionId = winningOptionId;

    const winBets = (pred.bets || []).filter((b) => b.optionId === winningOptionId);
    const winOption = pred.options.find((o) => o.id === winningOptionId);
    const winPool = winOption ? Math.max(1, winOption.pool) : 1;
    const totalPool = pred.totalPool || 0;

    let distributed = 0;
    winBets.forEach((b) => {
      const user = (this.state.users || []).find((u) => u.uid === b.uid);
      if (user) {
        const share = Math.round(totalPool * (b.amount / winPool));
        user.coins = (user.coins || 0) + share;
        distributed += share;
      }
    });

    this.save(true, 'prediction_resolved');
    return { success: true, winnersCount: winBets.length, distributed };
  },

  deleteWar(warId) {
    if (!warId) return;
    if (!this.deletedDuelIds) this.deletedDuelIds = new Set();
    this.deletedDuelIds.add(warId);
    try {
      localStorage.setItem('remo_deleted_duels', JSON.stringify([...this.deletedDuelIds]));
    } catch (e) {}
    this.state.duels = (this.state.duels || []).filter((w) => w && w.id !== warId);
    this.save(true, 'war_deleted');
    this.syncToFirestore('war_deleted', true);
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'war_deleted', warId } }));
    if (REMO_LIVE_BUS) {
      try { REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason: 'war_deleted' }); } catch (e) {}
    }
  },

  purgeAllWars() {
    if (!this.deletedDuelIds) this.deletedDuelIds = new Set();
    (this.state.duels || []).forEach((w) => {
      if (w && w.id) this.deletedDuelIds.add(w.id);
    });
    this.deletedDuelIds.add('war_1');
    this.deletedDuelIds.add('war_2');
    this.deletedDuelIds.add('war_3');
    try {
      localStorage.setItem('remo_deleted_duels', JSON.stringify([...this.deletedDuelIds]));
    } catch (e) {}
    this.state.duels = [];
    this.save(true, 'purge_all_wars');
    this.syncToFirestore('purge_all_wars', true);
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason: 'purge_all_wars' } }));
    if (REMO_LIVE_BUS) {
      try { REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason: 'purge_all_wars' }); } catch (e) {}
    }
  },

  /* ══════════════════════════════════════════════════════════════════
     🎤🏆⚽🕵️🎟️⚡ 6 ADMIN-CONTROLLED VIRAL CONTESTS ENGINE
     ══════════════════════════════════════════════════════════════════ */
  ensureViralContests() {
    if (!this.state.viralContests || typeof this.state.viralContests !== 'object') {
      this.state.viralContests = getDefaultViralContests();
    }
    return this.state.viralContests;
  },

  _mergeCollaborativeStateObject(localObj = {}, cloudObj = {}, key = '') {
    const localTs = Number(localObj.updatedAt || 0);
    const cloudTs = Number(cloudObj.updatedAt || 0);
    const cloudNewer = cloudTs >= localTs;
    const localLaunch = Number(localObj.launchedAt || 0);
    const cloudLaunch = Number(cloudObj.launchedAt || 0);

    // Respect explicit Admin Stop/Reset or launch of a brand-new edition
    if (cloudNewer && (cloudLaunch > localLaunch || (cloudObj.active === false && (cloudObj.status === 'idle' || !cloudObj.status)))) {
      return Object.assign({}, cloudObj);
    }
    if (!cloudNewer && (localLaunch > cloudLaunch || (localObj.active === false && (localObj.status === 'idle' || !localObj.status)))) {
      return Object.assign({}, localObj);
    }

    const base = cloudNewer ? Object.assign({}, localObj, cloudObj) : Object.assign({}, cloudObj, localObj);
    if (key === 'worldCupBracket') {
      const rank = { idle: 0, qf: 1, sf: 2, final: 3, champion: 4 };
      const lr = rank[localObj.round || 'idle'] || 0;
      const cr = rank[cloudObj.round || 'idle'] || 0;
      if (cr > lr) {
        base.round = cloudObj.round;
        base.status = cloudObj.status;
        base.championCityId = cloudObj.championCityId || base.championCityId;
      } else if (lr > cr) {
        base.round = localObj.round;
        base.status = localObj.status;
        base.championCityId = localObj.championCityId || base.championCityId;
      }
    }

    const deletedSet = new Set([
      ...(Array.isArray(localObj.deletedEntryIds) ? localObj.deletedEntryIds : []),
      ...(Array.isArray(cloudObj.deletedEntryIds) ? cloudObj.deletedEntryIds : [])
    ]);
    if (deletedSet.size > 0) base.deletedEntryIds = Array.from(deletedSet);

    ['voters', 'attempts', 'participants', 'contributors', 'pixels', 'cityDecrees'].forEach((mKey) => {
      if ((localObj[mKey] && typeof localObj[mKey] === 'object') || (cloudObj[mKey] && typeof cloudObj[mKey] === 'object')) {
        base[mKey] = Object.assign({}, localObj[mKey] || {}, cloudObj[mKey] || {});
      }
    });

    if (key === 'mayorElections') {
      const candOut = {};
      const lc = localObj.candidates || {};
      const cc = cloudObj.candidates || {};
      const cityKeys = new Set([...Object.keys(lc), ...Object.keys(cc)]);
      cityKeys.forEach((cid) => {
        const mergedMap = new Map();
        [...(Array.isArray(lc[cid]) ? lc[cid] : []), ...(Array.isArray(cc[cid]) ? cc[cid] : [])].forEach((c) => {
          if (!c || !c.uid) return;
          const prev = mergedMap.get(c.uid);
          if (!prev) mergedMap.set(c.uid, Object.assign({}, c));
          else {
            mergedMap.set(c.uid, Object.assign({}, prev, c, {
              votes: Math.max(Number(prev.votes || 0), Number(c.votes || 0))
            }));
          }
        });
        candOut[cid] = Array.from(mergedMap.values());
      });
      base.candidates = candOut;
    }

    if (key === 'torchRelay') {
      const vcSet = new Set([
        ...(Array.isArray(localObj.visitedCities) ? localObj.visitedCities : []),
        ...(Array.isArray(cloudObj.visitedCities) ? cloudObj.visitedCities : [])
      ]);
      if (vcSet.size > 0) base.visitedCities = Array.from(vcSet);
      base.totalKm = Math.max(Number(localObj.totalKm || 0), Number(cloudObj.totalKm || 0));
    }

    ['entries', 'tickets', 'winners', 'claims', 'moments', 'capsules', 'holdersHistory', 'treaties', 'stocks', 'matches'].forEach((aKey) => {
      const la = Array.isArray(localObj[aKey]) ? localObj[aKey] : null;
      const ca = Array.isArray(cloudObj[aKey]) ? cloudObj[aKey] : null;
      if (!la && !ca) return;
      const map = new Map();
      const getId = (it) => (it && (it.id || it.code || it.creatorUid || it.uid || (it.ts ? String(it.ts) + '_' + (it.cityId || '') : ''))) || '';
      const addList = (arr, isCloud) => {
        (arr || []).forEach((it) => {
          const id = getId(it);
          if (!id || deletedSet.has(id)) return;
          const prev = map.get(id);
          if (!prev) {
            map.set(id, Object.assign({}, it));
          } else {
            const next = (isCloud && cloudNewer) || (!isCloud && !cloudNewer)
              ? Object.assign({}, prev, it)
              : Object.assign({}, it, prev);
            ['points', 'votesCount', 'votes', 'votesA', 'votesB', 'wavesCount', 'dividendsPaidCount'].forEach((nKey) => {
              if (prev[nKey] !== undefined || it[nKey] !== undefined) {
                next[nKey] = Math.max(Number(prev[nKey] || 0), Number(it[nKey] || 0));
              }
            });
            ['voters', 'wavedBy', 'shareholders'].forEach((nmKey) => {
              if (prev[nmKey] || it[nmKey]) {
                next[nmKey] = Object.assign({}, prev[nmKey] || {}, it[nmKey] || {});
              }
            });
            if (prev.winner || it.winner) next.winner = it.winner || prev.winner;
            map.set(id, next);
          }
        });
      };
      addList(la, false);
      addList(ca, true);
      base[aKey] = Array.from(map.values());
    });

    base.updatedAt = Math.max(localTs, cloudTs);
    return base;
  },

  _resolveSafeCoinTargetUid(candidateUid) {
    if (candidateUid && (this.state.users || []).some((x) => x && x.uid === candidateUid)) {
      return candidateUid;
    }
    const cur = this.getCurrentUser();
    if (cur && cur.uid && cur.role !== 'guest') return cur.uid;
    const adm = (this.state.users || []).find((x) => x && (x.role === 'admin' || x.uid === 'u_admin_founder'));
    return adm ? adm.uid : '';
  },

  adminPublishContestPromoPost(opts = {}) {
    const cur = this.getCurrentUser();
    const adm = (this.state.users || []).find((x) => x && x.role === 'admin') || cur || {
      uid: 'u_admin_founder',
      name: 'REMO Founder',
      avatarUrl: '',
      passportNum: 'REMO-FOUNDER'
    };
    const key = String(opts.contestKey || 'eurovision').trim();
    const enTitle = String(opts.title_en || 'Official REMO Global Event is LIVE!').trim();
    const frTitle = String(opts.title_fr || 'Événement Mondial Officiel REMO EN DIRECT !').trim();
    const deepLink = `?view=contests&contest=${encodeURIComponent(key)}`;
    const captionEn = `🏆 ${enTitle}\n${opts.subtitle_en || 'Join now, participate & win REMO Coins!'}\n👉 remoworld.com/${deepLink}`;
    const captionFr = `🏆 ${frTitle}\n${opts.subtitle_fr || 'Participez maintenant et gagnez des Pièces REMO !'}\n👉 remoworld.com/${deepLink}`;
    const newPost = {
      id: 'post_contest_' + key + '_' + Date.now(),
      uid: adm.uid,
      authorUid: adm.uid,
      authorName: adm.name || 'REMO Founder',
      authorAvatar: adm.avatarUrl || '',
      authorVerified: true,
      authorPassport: adm.passportNum || 'REMO-FOUNDER',
      cityId: opts.cityId || 'montreal',
      vibe: 'contest',
      caption_en: captionEn,
      caption_fr: captionFr,
      mediaType: opts.mediaUrl ? 'image' : 'text_card',
      mediaUrl: opts.mediaUrl || '',
      textCard: opts.mediaUrl ? null : {
        headline: enTitle.slice(0, 65),
        subline: 'REMO Contests Live · Open Now',
        theme: 'gold'
      },
      contestPromoKey: key,
      contestDeepLink: deepLink,
      likes: [],
      comments: [],
      reactions: {},
      createdAt: Date.now()
    };
    this.state.posts = Array.isArray(this.state.posts) ? this.state.posts : [];
    this.state.posts.unshift(newPost);
    if (typeof this.syncPostToCloud === 'function') this.syncPostToCloud(newPost);
    this.save(true, 'contest_promo_post');
    return newPost;
  },

  _notifyContestUpdate(reason = 'viral_contest_update') {
    this.save(true, reason);
    this.syncToFirestore(reason, true);
    window.dispatchEvent(new CustomEvent('remo:stateupdate', { detail: { reason } }));
    if (REMO_LIVE_BUS) {
      try { REMO_LIVE_BUS.postMessage({ type: 'STATE_UPDATED', reason }); } catch (e) {}
    }
    if (typeof renderViralContestsView === 'function') renderViralContestsView();
    if (typeof renderFeedActiveContestsBanner === 'function') renderFeedActiveContestsBanner();
    if (typeof refreshAllAdminPanels === 'function') refreshAllAdminPanels();
  },

  // ── 1. 🎤 REMO MUSIC CONTEST (World Cities 60s Song Contest) ──
  adminLaunchEurovision(opts = {}) {
    const vc = this.ensureViralContests();
    const hours = Math.max(1, Number(opts.durationHours || 48));
    const prevEntries = opts.keepEntries && Array.isArray(vc.eurovision.entries) ? vc.eurovision.entries : [];
    const now = Date.now();
    vc.eurovision = {
      active: true,
      status: 'open',
      title_en: (opts.title_en || 'REMO Music Contest — 60s City Sounds & Anthems').trim(),
      title_fr: (opts.title_fr || 'REMO Concours Musical — Sons & Hymnes 60s des Villes').trim(),
      prizeCoins: Math.max(100, Number(opts.prizeCoins || 5000)),
      endsAt: now + hours * 3600000,
      allowCitizenSubmissions: opts.allowCitizenSubmissions !== false,
      noSelfCityVote: opts.noSelfCityVote !== false,
      entries: prevEntries,
      voters: opts.keepEntries ? (vc.eurovision.voters || {}) : {},
      deletedEntryIds: opts.keepEntries ? (vc.eurovision.deletedEntryIds || []) : [],
      winnerEntryId: '',
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'eurovision',
        title_en: vc.eurovision.title_en,
        title_fr: vc.eurovision.title_fr,
        subtitle_en: `Grand Prize: +${vc.eurovision.prizeCoins} REMO Coins! Submit a 60s track & vote for the winning city.`,
        subtitle_fr: `Grand Prix : +${vc.eurovision.prizeCoins} Pièces REMO ! Envoyez votre son 60s et votez.`
      });
    }
    this._notifyContestUpdate('eurovision_launched');
    return vc.eurovision;
  },

  submitEurovisionEntry(entryData = {}) {
    const vc = this.ensureViralContests();
    const ev = vc.eurovision;
    const u = this.getCurrentUser();
    const isAdm = this.isCurrentUserAdmin() || this.isAdminUnlocked();
    if (!isAdm && (!ev.active || ev.status !== 'open' || (ev.endsAt && Date.now() > ev.endsAt))) {
      return { ok: false, error: (ev.endsAt && Date.now() > ev.endsAt) ? 'ended' : 'inactive' };
    }
    if (!isAdm && !ev.allowCitizenSubmissions) {
      return { ok: false, error: 'submissions_closed' };
    }
    if (!u && !isAdm) {
      return { ok: false, error: 'auth_required' };
    }
    ev.entries = Array.isArray(ev.entries) ? ev.entries : [];
    const submitterUid = u ? u.uid : (this._resolveSafeCoinTargetUid('') || 'u_admin_founder');
    const submitterName = (entryData.artistName || (u && u.name) || 'REMO Creator').trim();
    if (!isAdm && ev.entries.some((e) => e && e.uid === submitterUid)) {
      return { ok: false, error: 'already_submitted' };
    }
    const cityId = entryData.cityId || (u && u.homeCity) || 'montreal';
    const newEntry = {
      id: 'euro_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      cityId,
      songTitle: (entryData.songTitle || 'City Anthem 60s').trim().slice(0, 80),
      artistName: submitterName.slice(0, 50),
      uid: submitterUid,
      audioUrl: (entryData.audioUrl || '').trim(),
      externalLink: (entryData.externalLink || '').trim(),
      soundPreset: (entryData.soundPreset || 'shibuya_neon').trim(),
      points: 0,
      votesCount: 0,
      createdAt: Date.now()
    };
    ev.entries.push(newEntry);
    ev.updatedAt = Date.now();
    if (u && !isAdm) {
      this.addCoins(u.uid, 25, 20);
      this.addCityScore(cityId, 20);
    }
    this._notifyContestUpdate('eurovision_entry_added');
    return { ok: true, entry: newEntry };
  },

  adminDeleteEurovisionEntry(entryId) {
    const vc = this.ensureViralContests();
    if (!vc.eurovision || !Array.isArray(vc.eurovision.entries)) return;
    vc.eurovision.entries = vc.eurovision.entries.filter((e) => e && e.id !== entryId);
    vc.eurovision.deletedEntryIds = Array.isArray(vc.eurovision.deletedEntryIds) ? vc.eurovision.deletedEntryIds : [];
    if (entryId && !vc.eurovision.deletedEntryIds.includes(entryId)) vc.eurovision.deletedEntryIds.push(entryId);
    vc.eurovision.updatedAt = Date.now();
    this._notifyContestUpdate('eurovision_entry_deleted');
  },

  voteEurovisionEntry(entryId) {
    const vc = this.ensureViralContests();
    const ev = vc.eurovision;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!ev.active || ev.status !== 'open' || (ev.endsAt && Date.now() > ev.endsAt)) {
      return { ok: false, error: 'ended' };
    }
    ev.voters = ev.voters || {};
    if (ev.voters[u.uid]) {
      return { ok: false, error: 'already_voted' };
    }
    const entry = (ev.entries || []).find((e) => e && e.id === entryId);
    if (!entry) return { ok: false, error: 'not_found' };
    if (ev.noSelfCityVote && u.homeCity && entry.cityId === u.homeCity && !this.isCurrentUserAdmin()) {
      return { ok: false, error: 'self_city_blocked' };
    }
    entry.points = Number(entry.points || 0) + 100;
    entry.votesCount = Number(entry.votesCount || 0) + 1;
    ev.voters[u.uid] = entryId;
    ev.updatedAt = Date.now();
    this.addCoins(u.uid, 15, 15);
    this.addCityScore(entry.cityId, 20);
    this._notifyContestUpdate('eurovision_voted');
    return { ok: true, entry };
  },

  adminConcludeEurovision() {
    const vc = this.ensureViralContests();
    const ev = vc.eurovision;
    if (!ev || !Array.isArray(ev.entries) || ev.entries.length === 0) {
      return { ok: false, error: 'no_entries' };
    }
    if (ev.status === 'concluded') {
      const prevWin = ev.entries.find((e) => e && e.id === ev.winnerEntryId) || ev.entries[0];
      return { ok: false, error: 'already_concluded', winner: prevWin };
    }
    const sorted = ev.entries.slice().sort((a, b) => Number(b.points || 0) - Number(a.points || 0));
    const winner = sorted[0];
    ev.status = 'concluded';
    ev.winnerEntryId = winner.id;
    ev.updatedAt = Date.now();
    const prize = Number(ev.prizeCoins || 5000);
    const payUid = this._resolveSafeCoinTargetUid(winner.uid);
    if (payUid) {
      this.creditSystemCoins(payUid, prize, `🎤 REMO Music Contest 1st Prize: ${winner.songTitle}`, 50000);
    }
    this.addCityScore(winner.cityId, 500);
    this._notifyContestUpdate('eurovision_concluded');
    return { ok: true, winner, prize };
  },

  adminStopEurovision() {
    const vc = this.ensureViralContests();
    vc.eurovision = Object.assign(getDefaultViralContests().eurovision, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('eurovision_stopped');
  },

  // ── 2. 📸 PHOTO & VIDEO GRAND PRIX (Top 3 Live Podium 🥇🥈🥉) ──
  adminLaunchPhotoGrandPrix(opts = {}) {
    const vc = this.ensureViralContests();
    const hours = Math.max(1, Number(opts.durationHours || 48));
    const prevEntries = opts.keepEntries && Array.isArray(vc.photoGrandPrix.entries) ? vc.photoGrandPrix.entries : [];
    const now = Date.now();
    vc.photoGrandPrix = {
      active: true,
      status: 'open',
      title_en: (opts.title_en || 'World Cities Photo & Video Grand Prix').trim(),
      title_fr: (opts.title_fr || 'Grand Prix Photo & Vidéo des Villes').trim(),
      prize1st: Math.max(100, Number(opts.prize1st || 3000)),
      prize2nd: Math.max(50, Number(opts.prize2nd || 1500)),
      prize3rd: Math.max(25, Number(opts.prize3rd || 750)),
      endsAt: now + hours * 3600000,
      entries: prevEntries,
      voters: opts.keepEntries ? (vc.photoGrandPrix.voters || {}) : {},
      deletedEntryIds: opts.keepEntries ? (vc.photoGrandPrix.deletedEntryIds || []) : [],
      winnersAwarded: false,
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'photoGrandPrix',
        title_en: vc.photoGrandPrix.title_en,
        title_fr: vc.photoGrandPrix.title_fr,
        subtitle_en: `Top 3 Podium: 🥇${vc.photoGrandPrix.prize1st} · 🥈${vc.photoGrandPrix.prize2nd} · 🥉${vc.photoGrandPrix.prize3rd} REMO Coins!`,
        subtitle_fr: `Podium Top 3 : 🥇${vc.photoGrandPrix.prize1st} · 🥈${vc.photoGrandPrix.prize2nd} · 🥉${vc.photoGrandPrix.prize3rd} Pièces REMO !`
      });
    }
    this._notifyContestUpdate('pgp_launched');
    return vc.photoGrandPrix;
  },

  submitPhotoGrandPrixEntry(data = {}) {
    const vc = this.ensureViralContests();
    const pgp = vc.photoGrandPrix;
    const u = this.getCurrentUser();
    const isAdm = this.isCurrentUserAdmin() || this.isAdminUnlocked();
    if (!isAdm && (!pgp.active || pgp.status !== 'open' || (pgp.endsAt && Date.now() > pgp.endsAt))) {
      return { ok: false, error: (pgp.endsAt && Date.now() > pgp.endsAt) ? 'ended' : 'inactive' };
    }
    if (!u && !isAdm) return { ok: false, error: 'auth_required' };
    const mediaUrl = String(data.mediaUrl || '').trim();
    if (!isAdm && !mediaUrl) return { ok: false, error: 'media_required' };
    pgp.entries = Array.isArray(pgp.entries) ? pgp.entries : [];
    const uid = u ? u.uid : (this._resolveSafeCoinTargetUid('') || 'u_admin_founder');
    if (!isAdm && pgp.entries.some((e) => e && e.uid === uid)) {
      return { ok: false, error: 'already_submitted' };
    }
    const cityId = data.cityId || (u && u.homeCity) || 'montreal';
    const entry = {
      id: 'pgp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      cityId,
      title: (data.title || 'City Masterpiece').trim().slice(0, 90),
      authorName: (data.authorName || (u && u.name) || 'REMO Creator').slice(0, 45),
      uid,
      mediaUrl,
      mediaType: data.mediaType || 'image',
      votes: 0,
      createdAt: Date.now()
    };
    pgp.entries.push(entry);
    pgp.updatedAt = Date.now();
    if (u && !isAdm) {
      this.addCoins(u.uid, 20, 15);
      this.addCityScore(cityId, 15);
    }
    this._notifyContestUpdate('pgp_entry_added');
    return { ok: true, entry };
  },

  adminDeletePhotoGrandPrixEntry(entryId) {
    const vc = this.ensureViralContests();
    if (!vc.photoGrandPrix || !Array.isArray(vc.photoGrandPrix.entries)) return;
    vc.photoGrandPrix.entries = vc.photoGrandPrix.entries.filter((e) => e && e.id !== entryId);
    vc.photoGrandPrix.deletedEntryIds = Array.isArray(vc.photoGrandPrix.deletedEntryIds) ? vc.photoGrandPrix.deletedEntryIds : [];
    if (entryId && !vc.photoGrandPrix.deletedEntryIds.includes(entryId)) vc.photoGrandPrix.deletedEntryIds.push(entryId);
    vc.photoGrandPrix.updatedAt = Date.now();
    this._notifyContestUpdate('pgp_entry_deleted');
  },

  votePhotoGrandPrixEntry(entryId) {
    const vc = this.ensureViralContests();
    const pgp = vc.photoGrandPrix;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!pgp.active || pgp.status !== 'open' || (pgp.endsAt && Date.now() > pgp.endsAt)) {
      return { ok: false, error: 'ended' };
    }
    pgp.voters = pgp.voters || {};
    if (pgp.voters[u.uid]) return { ok: false, error: 'already_voted' };
    const entry = (pgp.entries || []).find((e) => e && e.id === entryId);
    if (!entry) return { ok: false, error: 'not_found' };
    entry.votes = Number(entry.votes || 0) + 1;
    pgp.voters[u.uid] = entryId;
    pgp.updatedAt = Date.now();
    this.addCoins(u.uid, 10, 10);
    this.addCityScore(entry.cityId, 10);
    this._notifyContestUpdate('pgp_voted');
    return { ok: true, entry };
  },

  adminConcludePhotoGrandPrix() {
    const vc = this.ensureViralContests();
    const pgp = vc.photoGrandPrix;
    if (!pgp || !Array.isArray(pgp.entries) || pgp.entries.length === 0) {
      return { ok: false, error: 'no_entries' };
    }
    if (pgp.winnersAwarded || pgp.status === 'concluded') {
      return { ok: false, error: 'already_concluded', podium: pgp.entries.slice(0, 3) };
    }
    const sorted = pgp.entries.slice().sort((a, b) => Number(b.votes || 0) - Number(a.votes || 0));
    const prizes = [Number(pgp.prize1st || 3000), Number(pgp.prize2nd || 1500), Number(pgp.prize3rd || 750)];
    sorted.slice(0, 3).forEach((ent, idx) => {
      const payUid = ent && this._resolveSafeCoinTargetUid(ent.uid);
      if (payUid) {
        this.creditSystemCoins(payUid, prizes[idx], `📸 Grand Prix #${idx + 1} Podium: ${ent.title}`, 50000);
      }
      if (ent && ent.cityId) {
        this.addCityScore(ent.cityId, idx === 0 ? 300 : idx === 1 ? 150 : 75);
      }
    });
    pgp.status = 'concluded';
    pgp.winnersAwarded = true;
    pgp.updatedAt = Date.now();
    this._notifyContestUpdate('pgp_concluded');
    return { ok: true, podium: sorted.slice(0, 3) };
  },

  adminStopPhotoGrandPrix() {
    const vc = this.ensureViralContests();
    vc.photoGrandPrix = Object.assign(getDefaultViralContests().photoGrandPrix, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('pgp_stopped');
  },

  // ── 3. ⚽ 8-CITY WORLD KNOCKOUT CUP (QF ➔ SF ➔ Final) ──
  adminLaunchWorldCupBracket(opts = {}) {
    const vc = this.ensureViralContests();
    const default8 = ['montreal', 'chisinau', 'paris', 'bucharest', 'newyork', 'tokyo', 'london', 'dubai'];
    const custom8 = Array.isArray(opts.cityIds) ? Array.from(new Set(opts.cityIds.filter(Boolean))) : [];
    const pool = [...custom8];
    default8.forEach((cid) => {
      if (pool.length < 8 && !pool.includes(cid)) pool.push(cid);
    });
    if (pool.length < 8 && typeof getAllRemoCities === 'function') {
      getAllRemoCities().forEach((c) => {
        if (pool.length < 8 && c && c.id && !pool.includes(c.id)) pool.push(c.id);
      });
    }
    const rawCities = pool.slice(0, 8);
    const roundHours = Math.max(1, Number(opts.roundHours || 24));
    const now = Date.now();
    const matches = [
      { id: 'wc_qf_1', round: 'qf', cityA: rawCities[0], cityB: rawCities[1], votesA: 0, votesB: 0, voters: {}, winner: '' },
      { id: 'wc_qf_2', round: 'qf', cityA: rawCities[2], cityB: rawCities[3], votesA: 0, votesB: 0, voters: {}, winner: '' },
      { id: 'wc_qf_3', round: 'qf', cityA: rawCities[4], cityB: rawCities[5], votesA: 0, votesB: 0, voters: {}, winner: '' },
      { id: 'wc_qf_4', round: 'qf', cityA: rawCities[6], cityB: rawCities[7], votesA: 0, votesB: 0, voters: {}, winner: '' }
    ];
    vc.worldCupBracket = {
      active: true,
      status: 'open',
      title_en: (opts.title_en || '8-City World Knockout Cup').trim(),
      title_fr: (opts.title_fr || 'Coupe du Monde des Villes (8 Villes)').trim(),
      prizePool: Math.max(500, Number(opts.prizePool || 5000)),
      round: 'qf',
      roundHours,
      endsAt: now + roundHours * 3600000,
      matches,
      championCityId: '',
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'worldCupBracket',
        title_en: vc.worldCupBracket.title_en,
        title_fr: vc.worldCupBracket.title_fr,
        subtitle_en: `8 Cities battle in QF ➔ SF ➔ Final! Vote in every matchup (+10 Coins/vote).`,
        subtitle_fr: `8 Villes s'affrontent en Quart ➔ Demi ➔ Finale ! Votez sur chaque duel (+10 Pièces/vote).`
      });
    }
    this._notifyContestUpdate('worldcup_launched');
    return vc.worldCupBracket;
  },

  voteWorldCupMatch(matchId, side) {
    const vc = this.ensureViralContests();
    const wc = vc.worldCupBracket;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!wc.active || wc.status !== 'open' || (wc.endsAt && Date.now() > wc.endsAt)) {
      return { ok: false, error: 'ended' };
    }
    const m = (wc.matches || []).find((x) => x && x.id === matchId && x.round === wc.round);
    if (!m) return { ok: false, error: 'not_found' };
    m.voters = m.voters || {};
    if (m.voters[u.uid]) return { ok: false, error: 'already_voted' };
    if (side === 'A') {
      m.votesA = Number(m.votesA || 0) + 1;
      this.addCityScore(m.cityA, 10);
    } else {
      m.votesB = Number(m.votesB || 0) + 1;
      this.addCityScore(m.cityB, 10);
    }
    m.voters[u.uid] = side;
    wc.updatedAt = Date.now();
    this.addCoins(u.uid, 10, 10);
    this._notifyContestUpdate('worldcup_voted');
    return { ok: true, match: m };
  },

  adminAdvanceWorldCupRound() {
    const vc = this.ensureViralContests();
    const wc = vc.worldCupBracket;
    if (!wc || !wc.active || wc.status === 'concluded' || wc.round === 'champion') {
      return { ok: false, error: 'already_finished', round: wc && wc.round, championCityId: wc && wc.championCityId };
    }
    const pickWinner = (m) => (Number(m.votesA || 0) >= Number(m.votesB || 0) ? m.cityA : m.cityB);
    const roundHours = Math.max(1, Number(wc.roundHours || 24));
    let tiesResolved = 0;
    if (wc.round === 'qf') {
      const qfs = (wc.matches || []).filter((m) => m.round === 'qf');
      qfs.forEach((m) => {
        if (Number(m.votesA || 0) === Number(m.votesB || 0)) tiesResolved++;
        m.winner = pickWinner(m);
      });
      if (qfs.length >= 4) {
        wc.matches.push(
          { id: 'wc_sf_1', round: 'sf', cityA: qfs[0].winner, cityB: qfs[1].winner, votesA: 0, votesB: 0, voters: {}, winner: '' },
          { id: 'wc_sf_2', round: 'sf', cityA: qfs[2].winner, cityB: qfs[3].winner, votesA: 0, votesB: 0, voters: {}, winner: '' }
        );
        wc.round = 'sf';
        wc.endsAt = Date.now() + roundHours * 3600000;
      }
    } else if (wc.round === 'sf') {
      const sfs = (wc.matches || []).filter((m) => m.round === 'sf');
      sfs.forEach((m) => {
        if (Number(m.votesA || 0) === Number(m.votesB || 0)) tiesResolved++;
        m.winner = pickWinner(m);
      });
      if (sfs.length >= 2) {
        wc.matches.push(
          { id: 'wc_final_1', round: 'final', cityA: sfs[0].winner, cityB: sfs[1].winner, votesA: 0, votesB: 0, voters: {}, winner: '' }
        );
        wc.round = 'final';
        wc.endsAt = Date.now() + roundHours * 3600000;
      }
    } else if (wc.round === 'final') {
      const fin = (wc.matches || []).find((m) => m.round === 'final');
      if (fin) {
        if (Number(fin.votesA || 0) === Number(fin.votesB || 0)) tiesResolved++;
        fin.winner = pickWinner(fin);
        wc.championCityId = fin.winner;
        wc.round = 'champion';
        wc.status = 'concluded';
        this.addCityScore(fin.winner, Number(wc.prizePool || 5000));
      }
    }
    wc.updatedAt = Date.now();
    this._notifyContestUpdate('worldcup_advanced');
    return { ok: true, round: wc.round, championCityId: wc.championCityId, tiesResolved };
  },

  adminStopWorldCupBracket() {
    const vc = this.ensureViralContests();
    vc.worldCupBracket = Object.assign(getDefaultViralContests().worldCupBracket, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('worldcup_stopped');
  },

  // ── 4. 🕵️ MYSTERY CITY DETECTIVE (1-Attempt Secret Landmark Quiz) ──
  adminLaunchMysteryDetective(opts = {}) {
    const vc = this.ensureViralContests();
    const hours = Math.max(1, Number(opts.durationHours || 24));
    const now = Date.now();
    vc.mysteryDetective = {
      active: true,
      status: 'open',
      imageUrl: (opts.imageUrl || '').trim(),
      blurImage: Boolean(opts.blurImage),
      clue_en: (opts.clue_en || 'Identify the secret world city from this view & clue!').trim(),
      clue_fr: (opts.clue_fr || 'Identifiez la ville secrète grâce à cette vue et cet indice !').trim(),
      correctCityId: opts.correctCityId || 'paris',
      rewardCoins: Math.max(50, Number(opts.rewardCoins || 500)),
      maxWinners: Math.max(1, Number(opts.maxWinners || 15)),
      endsAt: now + hours * 3600000,
      attempts: {},
      winners: [],
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'mysteryDetective',
        title_en: '🕵️ Mystery City Detective — Can you guess the city?',
        title_fr: '🕵️ Détective Ville Mystère — Saurez-vous deviner ?',
        subtitle_en: `1 Attempt only! First ${vc.mysteryDetective.maxWinners} detectives win +${vc.mysteryDetective.rewardCoins} REMO Coins.`,
        subtitle_fr: `1 seul essai ! Les ${vc.mysteryDetective.maxWinners} premiers gagnent +${vc.mysteryDetective.rewardCoins} Pièces REMO.`
      });
    }
    this._notifyContestUpdate('mystery_launched');
    return vc.mysteryDetective;
  },

  submitMysteryDetectiveGuess(guessedCityId) {
    const vc = this.ensureViralContests();
    const md = vc.mysteryDetective;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!md.active || md.status !== 'open' || (md.endsAt && Date.now() > md.endsAt)) {
      return { ok: false, error: 'ended' };
    }
    md.attempts = md.attempts || {};
    md.winners = Array.isArray(md.winners) ? md.winners : [];
    if (md.attempts[u.uid]) return { ok: false, error: 'already_tried' };
    if (md.winners.length >= Number(md.maxWinners || 15)) {
      return { ok: false, error: 'max_winners_reached' };
    }
    const isCorrect = guessedCityId === md.correctCityId;
    md.attempts[u.uid] = { cityId: guessedCityId, correct: isCorrect, ts: Date.now() };
    if (isCorrect) {
      const reward = Number(md.rewardCoins || 500);
      md.winners.push({ uid: u.uid, name: u.name, cityId: u.homeCity, reward, ts: Date.now() });
      this.addCoins(u.uid, reward, 30);
      this.addCityScore(u.homeCity || md.correctCityId, 50);
      if (md.winners.length >= Number(md.maxWinners || 15)) {
        md.status = 'concluded';
        md.blurImage = false;
      }
    }
    md.updatedAt = Date.now();
    this._notifyContestUpdate('mystery_guessed');
    return { ok: true, correct: isCorrect, reward: isCorrect ? Number(md.rewardCoins || 500) : 0 };
  },

  adminConcludeMysteryDetective() {
    const vc = this.ensureViralContests();
    const md = vc.mysteryDetective;
    if (!md || !md.active) return { ok: false, error: 'inactive' };
    if (md.status === 'concluded') {
      return { ok: false, error: 'already_concluded', correctCityId: md.correctCityId, winners: md.winners || [] };
    }
    md.status = 'concluded';
    md.blurImage = false;
    md.updatedAt = Date.now();
    this._notifyContestUpdate('mystery_concluded');
    return { ok: true, correctCityId: md.correctCityId, winners: md.winners || [] };
  },

  adminStopMysteryDetective() {
    const vc = this.ensureViralContests();
    vc.mysteryDetective = Object.assign(getDefaultViralContests().mysteryDetective, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('mystery_stopped');
  },

  // ── 5. 🎟️ FOUNDER'S GOLDEN TICKET RAFFLE ──
  adminLaunchGoldenRaffle(opts = {}) {
    const vc = this.ensureViralContests();
    const hours = Math.max(1, Number(opts.durationHours || 48));
    const now = Date.now();
    vc.goldenRaffle = {
      active: true,
      status: 'open',
      title_en: (opts.title_en || 'Founder’s Golden Ticket Raffle').trim(),
      title_fr: (opts.title_fr || 'Grande Tombola Ticket d’Or du Fondateur').trim(),
      prizeCoins: Math.max(100, Number(opts.prizeCoins || 2500)),
      winnersCount: Math.max(1, Number(opts.winnersCount || 3)),
      endsAt: now + hours * 3600000,
      tickets: [],
      winningTickets: [],
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'goldenRaffle',
        title_en: vc.goldenRaffle.title_en,
        title_fr: vc.goldenRaffle.title_fr,
        subtitle_en: `Claim your FREE numbered #GOLD ticket! ${vc.goldenRaffle.winnersCount} lucky winners get +${vc.goldenRaffle.prizeCoins} REMO Coins.`,
        subtitle_fr: `Prenez votre ticket #GOLD GRATUIT ! ${vc.goldenRaffle.winnersCount} gagnants recevront +${vc.goldenRaffle.prizeCoins} Pièces REMO.`
      });
    }
    this._notifyContestUpdate('raffle_launched');
    return vc.goldenRaffle;
  },

  claimGoldenRaffleTicket() {
    const vc = this.ensureViralContests();
    const gr = vc.goldenRaffle;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!gr.active || gr.status !== 'open' || (gr.endsAt && Date.now() > gr.endsAt)) {
      return { ok: false, error: 'ended' };
    }
    gr.tickets = Array.isArray(gr.tickets) ? gr.tickets : [];
    const existing = gr.tickets.find((t) => t && t.uid === u.uid);
    if (existing) return { ok: false, error: 'already_claimed', ticket: existing };
    const code = 'GOLD-' + String(1001 + gr.tickets.length);
    const ticket = {
      code,
      uid: u.uid,
      name: u.name,
      cityId: u.homeCity || 'montreal',
      ts: Date.now()
    };
    gr.tickets.push(ticket);
    gr.updatedAt = Date.now();
    this.addCoins(u.uid, 10, 10);
    this._notifyContestUpdate('raffle_ticket_claimed');
    return { ok: true, ticket };
  },

  adminDrawGoldenRaffleWinners() {
    const vc = this.ensureViralContests();
    const gr = vc.goldenRaffle;
    if (!gr || !Array.isArray(gr.tickets) || gr.tickets.length === 0) {
      return { ok: false, error: 'no_tickets' };
    }
    if (gr.status === 'concluded') {
      return { ok: false, error: 'already_concluded', winners: gr.winningTickets || [] };
    }
    const pool = gr.tickets.slice();
    const count = Math.min(pool.length, Math.max(1, Number(gr.winnersCount || 3)));
    const winners = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      const picked = pool.splice(idx, 1)[0];
      if (picked) {
        winners.push(picked);
        const payUid = this._resolveSafeCoinTargetUid(picked.uid);
        if (payUid) {
          this.creditSystemCoins(payUid, Number(gr.prizeCoins || 2500), `🎟️ Golden Ticket Raffle Winner (${picked.code})`, 50000);
        }
      }
    }
    gr.winningTickets = winners;
    gr.status = 'concluded';
    gr.updatedAt = Date.now();
    this._notifyContestUpdate('raffle_drawn');
    return { ok: true, winners };
  },

  adminStopGoldenRaffle() {
    const vc = this.ensureViralContests();
    vc.goldenRaffle = Object.assign(getDefaultViralContests().goldenRaffle, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('raffle_stopped');
  },

  // ── 6. ⚡ FOUNDER'S FLASH TREASURE HUNT (First N Citizens) ──
  adminLaunchFlashHunt(opts = {}) {
    const vc = this.ensureViralContests();
    const hours = Math.max(0, Number(opts.durationHours !== undefined ? opts.durationHours : 24));
    const now = Date.now();
    vc.flashHunt = {
      active: true,
      status: 'open',
      riddle_en: (opts.riddle_en || 'Solve the Founder’s riddle and pick the secret target city!').trim(),
      riddle_fr: (opts.riddle_fr || 'Résolvez l’énigme du Fondateur et trouvez la ville cible secrète !').trim(),
      targetCityId: opts.targetCityId || 'montreal',
      rewardCoins: Math.max(50, Number(opts.rewardCoins || 300)),
      maxClaims: Math.max(1, Number(opts.maxClaims || 20)),
      endsAt: hours > 0 ? now + hours * 3600000 : 0,
      claims: [],
      attempts: {},
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'flashHunt',
        title_en: '⚡ Founder’s Flash Treasure Hunt is OPEN!',
        title_fr: '⚡ Chasse au Trésor Flash du Fondateur OUVERTE !',
        subtitle_en: `First ${vc.flashHunt.maxClaims} citizens to find the hidden city claim +${vc.flashHunt.rewardCoins} Coins!`,
        subtitle_fr: `Les ${vc.flashHunt.maxClaims} premiers à trouver la ville secrète gagnent +${vc.flashHunt.rewardCoins} Pièces !`
      });
    }
    this._notifyContestUpdate('flash_hunt_launched');
    return vc.flashHunt;
  },

  claimFlashHuntTreasure(selectedCityId) {
    const vc = this.ensureViralContests();
    const fh = vc.flashHunt;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!fh.active || fh.status !== 'open' || (fh.endsAt && Date.now() > fh.endsAt)) {
      return { ok: false, error: 'ended' };
    }
    fh.claims = Array.isArray(fh.claims) ? fh.claims : [];
    fh.attempts = fh.attempts || {};
    if (fh.claims.some((c) => c && c.uid === u.uid) || fh.attempts[u.uid]) {
      return { ok: false, error: 'already_tried' };
    }
    if (fh.claims.length >= Number(fh.maxClaims || 20)) {
      return { ok: false, error: 'empty' };
    }
    const isCorrect = selectedCityId === fh.targetCityId;
    fh.attempts[u.uid] = { cityId: selectedCityId, correct: isCorrect, ts: Date.now() };
    if (isCorrect) {
      const reward = Number(fh.rewardCoins || 300);
      fh.claims.push({ uid: u.uid, name: u.name, cityId: u.homeCity, reward, ts: Date.now() });
      this.addCoins(u.uid, reward, 25);
      this.addCityScore(fh.targetCityId, 30);
      if (fh.claims.length >= Number(fh.maxClaims || 20)) {
        fh.status = 'concluded';
      }
    }
    fh.updatedAt = Date.now();
    this._notifyContestUpdate('flash_hunt_claimed');
    return { ok: true, correct: isCorrect, reward: isCorrect ? Number(fh.rewardCoins || 300) : 0 };
  },

  adminStopFlashHunt() {
    const vc = this.ensureViralContests();
    vc.flashHunt = Object.assign(getDefaultViralContests().flashHunt, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('flash_hunt_stopped');
  },

  /* ═══════════════════════════════════════════════════════════════════════
     7 UNIQUE REMO WORLD SYSTEMS (100% Admin Controlled, EN/FR Bilingual)
     ═══════════════════════════════════════════════════════════════════════ */
  ensureWorldSystems() {
    const defs = getDefaultUniqueWorldSystems();
    if (!this.state.worldSystems || typeof this.state.worldSystems !== 'object') {
      this.state.worldSystems = defs;
    } else {
      Object.keys(defs).forEach((k) => {
        if (!this.state.worldSystems[k] || typeof this.state.worldSystems[k] !== 'object') {
          this.state.worldSystems[k] = defs[k];
        } else {
          this.state.worldSystems[k] = Object.assign({}, defs[k], this.state.worldSystems[k]);
        }
      });
    }
    return this.state.worldSystems;
  },

  _calcCityDistKm(cityAId, cityBId) {
    const cA = typeof getCityById === 'function' ? getCityById(cityAId) : null;
    const cB = typeof getCityById === 'function' ? getCityById(cityBId) : null;
    if (!cA || !cB) return 1250;
    const R = 6371;
    const dLat = ((Number(cB.lat || 0) - Number(cA.lat || 0)) * Math.PI) / 180;
    const dLng = ((Number(cB.lng || 0) - Number(cA.lng || 0)) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((Number(cA.lat || 0) * Math.PI) / 180) *
        Math.cos((Number(cB.lat || 0) * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.max(15, Math.round(R * c));
  },

  // ── 🔥 1. 4D WORLD TORCH RELAY™ ──
  adminLaunchTorchRelay(opts = {}) {
    const ws = this.ensureWorldSystems();
    const startCity = opts.startCityId || 'montreal';
    const now = Date.now();
    ws.torchRelay = {
      active: true,
      status: 'running',
      title_en: (opts.title_en || '4D World Torch Relay™ around the Earth').trim(),
      title_fr: (opts.title_fr || 'Relais de la Flamme Olympique 4D REMO™ autour du Monde').trim(),
      startCityId: startCity,
      currentCityId: startCity,
      currentHolderUid: 'u_admin_founder',
      currentHolderName: 'REMO Founder',
      targetCitiesCount: Math.max(2, Number(opts.targetCitiesCount || 10)),
      jackpotCoins: Math.max(200, Number(opts.jackpotCoins || 5000)),
      perPassCoins: Math.max(10, Number(opts.perPassCoins || 50)),
      totalKm: 0,
      visitedCities: [startCity],
      holdersHistory: [
        {
          uid: 'u_admin_founder',
          name: 'REMO Founder',
          fromCityId: startCity,
          toCityId: startCity,
          km: 0,
          message: '🔥 Planetary Torch Ignited by Founder!',
          ts: now
        }
      ],
      jackpotPaid: false,
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'torchRelay',
        title_en: ws.torchRelay.title_en,
        title_fr: ws.torchRelay.title_fr,
        subtitle_en: `Pass the 4D Flame across ${ws.torchRelay.targetCitiesCount} cities to share +${ws.torchRelay.jackpotCoins} 🪙 Bonus Pool!`,
        subtitle_fr: `Passez la Flamme 4D à travers ${ws.torchRelay.targetCitiesCount} villes pour partager +${ws.torchRelay.jackpotCoins} 🪙 Bonus !`
      });
    }
    this.addCityScore(startCity, 50);
    this._notifyContestUpdate('torch_relay_launched');
    return ws.torchRelay;
  },

  passWorldTorchToCity(nextCityId, message = '') {
    const ws = this.ensureWorldSystems();
    const tr = ws.torchRelay;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!tr.active || tr.status !== 'running') return { ok: false, error: 'not_running' };
    if (!nextCityId || nextCityId === tr.currentCityId) return { ok: false, error: 'same_city' };

    const km = this._calcCityDistKm(tr.currentCityId, nextCityId);
    const prevCity = tr.currentCityId;
    tr.currentCityId = nextCityId;
    tr.currentHolderUid = u.uid;
    tr.currentHolderName = u.name;
    tr.totalKm = Number(tr.totalKm || 0) + km;
    tr.visitedCities = Array.isArray(tr.visitedCities) ? tr.visitedCities : [tr.startCityId || 'montreal'];
    if (!tr.visitedCities.includes(nextCityId)) {
      tr.visitedCities.push(nextCityId);
    }
    tr.holdersHistory = Array.isArray(tr.holdersHistory) ? tr.holdersHistory : [];
    tr.holdersHistory.push({
      uid: u.uid,
      name: u.name,
      fromCityId: prevCity,
      toCityId: nextCityId,
      km,
      message: String(message || '').trim().slice(0, 140),
      ts: Date.now()
    });

    const reward = Number(tr.perPassCoins || 50);
    this.addCoins(u.uid, reward, 30);
    this.addCityScore(nextCityId, 45);
    this.addCityScore(prevCity, 20);

    let jackpotTriggered = false;
    if (tr.visitedCities.length >= Number(tr.targetCitiesCount || 10) && !tr.jackpotPaid) {
      this._distributeTorchJackpotInternal(tr);
      jackpotTriggered = true;
    }

    tr.updatedAt = Date.now();
    this._notifyContestUpdate('torch_passed');
    return { ok: true, km, reward, totalKm: tr.totalKm, visitedCount: tr.visitedCities.length, jackpotTriggered };
  },

  _distributeTorchJackpotInternal(tr) {
    if (!tr || tr.jackpotPaid) return 0;
    const uniqueUids = Array.from(
      new Set((tr.holdersHistory || []).map((h) => h && h.uid).filter(Boolean))
    );
    const count = Math.max(1, uniqueUids.length);
    const share = Math.max(50, Math.round(Number(tr.jackpotCoins || 5000) / count));
    uniqueUids.forEach((uid) => {
      this.creditSystemCoins(uid, share, '', 50000);
    });
    (tr.visitedCities || []).forEach((cid) => {
      this.addCityScore(cid, 100);
    });
    tr.jackpotPaid = true;
    tr.status = 'concluded';
    return share;
  },

  adminConcludeTorchJackpot() {
    const ws = this.ensureWorldSystems();
    const tr = ws.torchRelay;
    const share = this._distributeTorchJackpotInternal(tr);
    tr.updatedAt = Date.now();
    this._notifyContestUpdate('torch_jackpot_concluded');
    return { ok: true, share };
  },

  adminStopTorchRelay() {
    const ws = this.ensureWorldSystems();
    ws.torchRelay = Object.assign(getDefaultUniqueWorldSystems().torchRelay, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('torch_relay_stopped');
  },

  // ── 🌍 2. GLOBAL SYNC FLASH™ (Simultaneous Planetary Live Window) ──
  adminLaunchGlobalSync(opts = {}) {
    const ws = this.ensureWorldSystems();
    const durationMin = Math.max(5, Number(opts.durationMinutes || 25));
    const now = Date.now();
    ws.globalSync = {
      active: true,
      status: 'open',
      prompt_en: (opts.prompt_en || 'Show the sky or your view in your city right now!').trim(),
      prompt_fr: (opts.prompt_fr || 'Montrez le ciel ou votre vue dans votre ville en cet instant !').trim(),
      rewardCoins: Math.max(25, Number(opts.rewardCoins || 100)),
      endsAt: now + durationMin * 60000,
      moments: [],
      participants: {},
      launchedAt: now,
      updatedAt: now
    };
    if (opts.announceInFeed) {
      this.adminPublishContestPromoPost({
        contestKey: 'globalSync',
        title_en: '🌍 GLOBAL SYNC FLASH™ IS LIVE RIGHT NOW!',
        title_fr: '🌍 MOMENT PLANÉTAIRE SYNCHRONISÉ EN DIRECT !',
        subtitle_en: `${durationMin} minutes window! Share your live city sky/view for +${ws.globalSync.rewardCoins} REMO Coins.`,
        subtitle_fr: `Fenêtre de ${durationMin} minutes ! Partagez votre vue en direct pour +${ws.globalSync.rewardCoins} Pièces REMO.`
      });
    }
    this._notifyContestUpdate('global_sync_launched');
    return ws.globalSync;
  },

  submitGlobalSyncMoment(opts = {}) {
    const ws = this.ensureWorldSystems();
    const gs = ws.globalSync;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!gs.active || gs.status !== 'open') return { ok: false, error: 'not_open' };
    if (gs.endsAt && Date.now() > gs.endsAt) {
      gs.status = 'concluded';
      gs.updatedAt = Date.now();
      this._notifyContestUpdate('global_sync_expired');
      return { ok: false, error: 'expired' };
    }
    gs.participants = gs.participants || {};
    if (gs.participants[u.uid]) return { ok: false, error: 'already_synced' };

    const cityId = opts.cityId || u.homeCity || 'montreal';
    const wStatus = typeof REMO_WEATHER !== 'undefined' && REMO_WEATHER.getCityLiveStatus
      ? REMO_WEATHER.getCityLiveStatus(cityId)
      : { timeStr: '12:00', tempC: 20, icon: '☀️' };

    const item = {
      id: 'sync_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      uid: u.uid,
      authorName: u.name,
      cityId,
      caption: String(opts.caption || '').trim().slice(0, 180) || '⚡ Live from my city!',
      mediaUrl: String(opts.mediaUrl || '').trim(),
      localTime: wStatus.timeStr || '12:00',
      tempC: wStatus.tempC !== undefined ? wStatus.tempC : 20,
      weatherIcon: wStatus.icon || '☀️',
      ts: Date.now()
    };

    gs.moments = Array.isArray(gs.moments) ? gs.moments : [];
    gs.moments.unshift(item);
    gs.participants[u.uid] = true;

    const reward = Number(gs.rewardCoins || 100);
    this.addCoins(u.uid, reward, 35);
    this.addCityScore(cityId, 40);

    gs.updatedAt = Date.now();
    this._notifyContestUpdate('global_sync_submitted');
    return { ok: true, reward, item };
  },

  adminStopGlobalSync() {
    const ws = this.ensureWorldSystems();
    ws.globalSync = Object.assign(getDefaultUniqueWorldSystems().globalSync, { launchedAt: 0, updatedAt: Date.now() });
    this._notifyContestUpdate('global_sync_stopped');
  },

  // ── 🏛️ 3. WORLD CITY MAYOR & ROYAL KEY™ ──
  adminToggleMayorElections(active = true) {
    const ws = this.ensureWorldSystems();
    const now = Date.now();
    ws.mayorElections.active = !!active;
    ws.mayorElections.status = active ? 'open' : 'idle';
    ws.mayorElections.launchedAt = active ? (ws.mayorElections.launchedAt || now) : 0;
    ws.mayorElections.updatedAt = now;
    this._notifyContestUpdate('mayor_elections_toggled');
    return ws.mayorElections;
  },

  nominateOrVoteCityMayor(cityId, candidateUidOrSelf = '', manifesto = '') {
    const ws = this.ensureWorldSystems();
    const me = ws.mayorElections;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!me.active) return { ok: false, error: 'inactive' };
    const cid = cityId || u.homeCity || 'montreal';
    me.candidates = me.candidates || {};
    me.candidates[cid] = Array.isArray(me.candidates[cid]) ? me.candidates[cid] : [];
    me.voters = me.voters || {};

    const targetUid = candidateUidOrSelf || u.uid;
    let cand = me.candidates[cid].find((c) => c && c.uid === targetUid);
    if (!cand) {
      const targetUser = (this.state.users || []).find((x) => x.uid === targetUid) || u;
      cand = {
        uid: targetUser.uid,
        name: targetUser.name || 'Citizen',
        manifesto: String(manifesto || 'For the glory of our 4D City!').trim().slice(0, 140),
        votes: 0
      };
      me.candidates[cid].push(cand);
    } else if (manifesto && targetUid === u.uid) {
      cand.manifesto = String(manifesto).trim().slice(0, 140);
    }

    const voteKey = `${cid}_${u.uid}`;
    if (me.voters[voteKey]) {
      return { ok: false, error: 'already_voted' };
    }
    me.voters[voteKey] = targetUid;
    cand.votes = Number(cand.votes || 0) + 1;

    // Sort candidates by votes descending and update cityMayor if top
    me.candidates[cid].sort((a, b) => Number(b.votes || 0) - Number(a.votes || 0));
    const leader = me.candidates[cid][0];
    if (leader && leader.uid) {
      this.state.cityMayors = this.state.cityMayors || {};
      this.state.cityMayors[cid] = leader.uid;
    }

    const reward = Number(me.voteRewardCoins || 15);
    this.addCoins(u.uid, reward, 15);
    this.addCityScore(cid, 20);
    me.updatedAt = Date.now();
    this._notifyContestUpdate('mayor_vote_cast');
    return { ok: true, candidate: cand, reward };
  },

  adminCrownCityMayorDirect(cityId, citizenNameOrUid, customDecree = '') {
    const ws = this.ensureWorldSystems();
    const me = ws.mayorElections;
    const cid = cityId || 'montreal';
    const q = String(citizenNameOrUid || '').trim().toLowerCase();
    let targetUser = (this.state.users || []).find(
      (u) => u && (u.uid.toLowerCase() === q || (u.name && u.name.toLowerCase() === q))
    );
    if (!targetUser) {
      targetUser = {
        uid: q ? 'u_mayor_' + q.replace(/[^a-z0-9]/g, '_') : 'u_admin_founder',
        name: citizenNameOrUid || 'REMO Founder'
      };
    }
    this.state.cityMayors = this.state.cityMayors || {};
    this.state.cityMayors[cid] = targetUser.uid;

    me.candidates = me.candidates || {};
    me.candidates[cid] = Array.isArray(me.candidates[cid]) ? me.candidates[cid] : [];
    let cand = me.candidates[cid].find((c) => c && c.uid === targetUser.uid);
    if (!cand) {
      cand = { uid: targetUser.uid, name: targetUser.name, manifesto: customDecree || 'Appointed by Founder Royal Key 🔑', votes: 100 };
      me.candidates[cid].unshift(cand);
    } else {
      cand.votes = Math.max(Number(cand.votes || 0) + 50, 100);
    }

    if (customDecree) {
      me.cityDecrees = me.cityDecrees || {};
      me.cityDecrees[cid] = {
        authorUid: targetUser.uid,
        authorName: targetUser.name,
        text_en: customDecree,
        text_fr: customDecree,
        approved: true,
        updatedAt: Date.now()
      };
    }
    me.active = true;
    me.status = 'open';
    me.updatedAt = Date.now();
    this._notifyContestUpdate('admin_mayor_crowned');
    return { ok: true, mayor: targetUser, cityId: cid };
  },

  submitMayorCityDecree(cityId, text) {
    const ws = this.ensureWorldSystems();
    const me = ws.mayorElections;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    const cid = cityId || u.homeCity || 'montreal';
    const currentMayorUid = (this.state.cityMayors && this.state.cityMayors[cid]) || '';
    const isAdmin = this.isCurrentUserAdmin();
    if (currentMayorUid !== u.uid && !isAdmin) {
      return { ok: false, error: 'not_mayor' };
    }
    const cleanText = String(text || '').trim().slice(0, 220);
    if (!cleanText) return { ok: false, error: 'empty' };
    me.cityDecrees = me.cityDecrees || {};
    me.cityDecrees[cid] = {
      authorUid: u.uid,
      authorName: u.name,
      text_en: cleanText,
      text_fr: cleanText,
      approved: isAdmin, // Admin decrees auto-approved; citizen mayors await Admin 1-click approval
      updatedAt: Date.now()
    };
    me.updatedAt = Date.now();
    this._notifyContestUpdate('mayor_decree_submitted');
    return { ok: true, approved: isAdmin };
  },

  adminApproveMayorDecree(cityId, approve = true) {
    const ws = this.ensureWorldSystems();
    const me = ws.mayorElections;
    me.cityDecrees = me.cityDecrees || {};
    if (me.cityDecrees[cityId]) {
      if (approve) {
        me.cityDecrees[cityId].approved = true;
      } else {
        delete me.cityDecrees[cityId];
      }
      me.updatedAt = Date.now();
      this._notifyContestUpdate('mayor_decree_moderated');
    }
    return { ok: true };
  },

  // ── 🤝 4. SISTER CITIES 2X ALLIANCE™ (48h Twin-City Treaties) ──
  adminCreateSisterAlliance(cityA, cityB, durationHours = 48, waveRewardCoins = 40) {
    if (!cityA || !cityB || cityA === cityB) return { ok: false, error: 'same_city' };
    const ws = this.ensureWorldSystems();
    const sa = ws.sisterAlliances;
    const now = Date.now();
    sa.active = true;
    sa.launchedAt = sa.launchedAt || now;
    sa.treaties = Array.isArray(sa.treaties) ? sa.treaties : [];
    const existingIdx = sa.treaties.findIndex(
      (t) => t && ((t.cityA === cityA && t.cityB === cityB) || (t.cityA === cityB && t.cityB === cityA))
    );
    const treaty = {
      id: 'ally_' + cityA + '_' + cityB + '_' + Date.now(),
      cityA,
      cityB,
      bonusMultiplier: 2,
      waveRewardCoins: Math.max(10, Number(waveRewardCoins || 40)),
      wavesCount: 0,
      wavedBy: {},
      recentWaves: [],
      endsAt: Date.now() + Math.max(1, Number(durationHours || 48)) * 3600000
    };
    if (existingIdx >= 0) {
      sa.treaties[existingIdx] = treaty;
    } else {
      sa.treaties.unshift(treaty);
    }
    sa.updatedAt = Date.now();
    this._notifyContestUpdate('sister_alliance_created');
    return { ok: true, treaty };
  },

  sendSisterAllianceWave(treatyId, greeting = '') {
    const ws = this.ensureWorldSystems();
    const sa = ws.sisterAlliances;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!sa.active || !Array.isArray(sa.treaties)) return { ok: false, error: 'inactive' };
    const t = sa.treaties.find((x) => x && x.id === treatyId);
    if (!t) return { ok: false, error: 'not_found' };
    if (t.endsAt && Date.now() > t.endsAt) return { ok: false, error: 'expired' };
    t.wavedBy = t.wavedBy || {};
    if (t.wavedBy[u.uid]) return { ok: false, error: 'already_waved' };

    t.wavedBy[u.uid] = Date.now();
    t.wavesCount = Number(t.wavesCount || 0) + 1;
    t.recentWaves = Array.isArray(t.recentWaves) ? t.recentWaves : [];
    t.recentWaves.unshift({
      uid: u.uid,
      name: u.name,
      homeCity: u.homeCity || t.cityA,
      greeting: String(greeting || '🤝 Long live our Sister Cities Alliance!').trim().slice(0, 120),
      ts: Date.now()
    });
    if (t.recentWaves.length > 15) t.recentWaves.length = 15;

    const reward = Number(t.waveRewardCoins || 40);
    this.addCoins(u.uid, reward, 30);
    // 2X Alliance Bonus to BOTH sister cities!
    this.addCityScore(t.cityA, 50);
    this.addCityScore(t.cityB, 50);

    sa.updatedAt = Date.now();
    this._notifyContestUpdate('sister_alliance_wave');
    return { ok: true, reward, treaty: t };
  },

  adminRemoveSisterAlliance(treatyId) {
    const ws = this.ensureWorldSystems();
    const sa = ws.sisterAlliances;
    if (treatyId === 'ALL') {
      sa.treaties = [];
      sa.active = false;
      sa.launchedAt = 0;
    } else {
      sa.treaties = (sa.treaties || []).filter((t) => t && t.id !== treatyId);
      if (sa.treaties.length === 0) {
        sa.active = false;
        sa.launchedAt = 0;
      }
    }
    sa.updatedAt = Date.now();
    this._notifyContestUpdate('sister_alliance_removed');
    return { ok: true };
  },

  // ── 🎨 5. REMO WORLD PIXEL CANVAS™ (Collaborative City Flags & Monuments Fresco) ──
  adminTogglePixelCanvas(active = true, opts = {}) {
    const ws = this.ensureWorldSystems();
    const pc = ws.pixelCanvas;
    const now = Date.now();
    pc.active = !!active;
    if (opts.title_en) pc.title_en = opts.title_en.trim();
    if (opts.title_fr) pc.title_fr = opts.title_fr.trim();
    if (opts.pixelRewardCoins) pc.pixelRewardCoins = Math.max(1, Number(opts.pixelRewardCoins));
    pc.launchedAt = active ? (pc.launchedAt || now) : 0;
    pc.updatedAt = now;
    this._notifyContestUpdate('pixel_canvas_toggled');
    return pc;
  },

  placeWorldPixel(x, y, color = '#fbbf24') {
    const ws = this.ensureWorldSystems();
    const pc = ws.pixelCanvas;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!pc.active) return { ok: false, error: 'inactive' };
    const ix = Math.max(0, Math.min(Number(pc.width || 24) - 1, Math.floor(Number(x || 0))));
    const iy = Math.max(0, Math.min(Number(pc.height || 14) - 1, Math.floor(Number(y || 0))));
    const key = `${ix}_${iy}`;

    pc.pixels = pc.pixels || {};
    pc.pixels[key] = {
      color: String(color || '#fbbf24').slice(0, 16),
      uid: u.uid,
      name: u.name,
      cityId: u.homeCity || 'montreal'
    };
    pc.totalPixelsPlaced = Number(pc.totalPixelsPlaced || 0) + 1;
    pc.contributors = pc.contributors || {};
    pc.contributors[u.uid] = {
      name: u.name,
      cityId: u.homeCity || 'montreal',
      count: Number((pc.contributors[u.uid] && pc.contributors[u.uid].count) || 0) + 1
    };

    const reward = Number(pc.pixelRewardCoins || 5);
    this.addCoins(u.uid, reward, 5);
    this.addCityScore(u.homeCity || 'montreal', 5);
    pc.updatedAt = Date.now();
    this._notifyContestUpdate('pixel_placed');
    return { ok: true, key, reward };
  },

  adminPresetCityFlagOnCanvas(preset = 'remo_gold') {
    const ws = this.ensureWorldSystems();
    const pc = ws.pixelCanvas;
    pc.pixels = pc.pixels || {};
    const W = Number(pc.width || 24);
    const H = Number(pc.height || 14);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        let col = '';
        if (preset === 'tricolor_md_ro') {
          col = x < W / 3 ? '#2563eb' : x < (2 * W) / 3 ? '#fbbf24' : '#ef4444';
        } else if (preset === 'montreal_quebec') {
          col = (x === Math.floor(W / 2) || y === Math.floor(H / 2)) ? '#ffffff' : '#1d4ed8';
        } else {
          // REMO Crown & Heart emblem
          const isBorder = x === 0 || x === W - 1 || y === 0 || y === H - 1;
          const isCenterCrown = y >= 4 && y <= 9 && x >= 7 && x <= 16 && ((x + y) % 2 === 0);
          col = isBorder ? '#fbbf24' : isCenterCrown ? '#38bdf8' : '#0f172a';
        }
        if (col) {
          pc.pixels[`${x}_${y}`] = { color: col, uid: 'u_admin_founder', name: 'REMO Founder', cityId: 'montreal' };
        }
      }
    }
    pc.active = true;
    pc.totalPixelsPlaced = Number(pc.totalPixelsPlaced || 0) + W * H;
    pc.updatedAt = Date.now();
    this._notifyContestUpdate('pixel_canvas_preset');
    return { ok: true };
  },

  adminClearPixelCanvas() {
    const ws = this.ensureWorldSystems();
    ws.pixelCanvas.pixels = {};
    ws.pixelCanvas.updatedAt = Date.now();
    this._notifyContestUpdate('pixel_canvas_cleared');
    return { ok: true };
  },

  adminMintCanvasAs4DCard() {
    const ws = this.ensureWorldSystems();
    const pc = ws.pixelCanvas;
    pc.mintedCardsCount = Number(pc.mintedCardsCount || 0) + 1;
    // Reward all contributors +100 bonus coins!
    Object.keys(pc.contributors || {}).forEach((uid) => {
      this.creditSystemCoins(uid, 100, '', 5000);
    });
    pc.updatedAt = Date.now();
    this._notifyContestUpdate('pixel_canvas_minted');
    return { ok: true, edition: pc.mintedCardsCount };
  },

  // ── ⏳ 6. CITY MONUMENT TIME-VAULT™ (Sealed Future Capsules) ──
  adminLaunchMonumentVault(opts = {}) {
    const ws = this.ensureWorldSystems();
    const mv = ws.monumentVault;
    const now = Date.now();
    mv.active = true;
    mv.sealed = opts.sealed !== undefined ? !!opts.sealed : true;
    mv.title_en = (opts.title_en || 'City Monument Time-Vault™ — Sealed Wishes & Predictions').trim();
    mv.title_fr = (opts.title_fr || 'Monument Capsule Temporelle des Villes™ — Vœux & Prédictions Scellés').trim();
    mv.unsealTargetLabel_en = (opts.unsealTargetLabel_en || 'Official Founder Gala Opening').trim();
    mv.unsealTargetLabel_fr = (opts.unsealTargetLabel_fr || 'Grande Ouverture Gala du Fondateur').trim();
    mv.depositRewardCoins = Math.max(10, Number(opts.depositRewardCoins || 25));
    if (opts.resetCapsules) mv.capsules = [];
    mv.launchedAt = now;
    mv.updatedAt = now;
    this._notifyContestUpdate('monument_vault_launched');
    return mv;
  },

  depositMonumentCapsule(opts = {}) {
    const ws = this.ensureWorldSystems();
    const mv = ws.monumentVault;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!mv.active) return { ok: false, error: 'inactive' };
    mv.capsules = Array.isArray(mv.capsules) ? mv.capsules : [];
    if (mv.capsules.some((c) => c && c.uid === u.uid)) {
      return { ok: false, error: 'already_deposited' };
    }
    const message = String(opts.message || '').trim().slice(0, 260);
    if (!message) return { ok: false, error: 'empty' };

    const cap = {
      id: 'cap_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      uid: u.uid,
      authorName: u.name,
      cityId: opts.cityId || u.homeCity || 'montreal',
      message,
      mediaUrl: String(opts.mediaUrl || '').trim(),
      ts: Date.now()
    };
    mv.capsules.unshift(cap);
    const reward = Number(mv.depositRewardCoins || 25);
    this.addCoins(u.uid, reward, 20);
    this.addCityScore(cap.cityId, 30);

    mv.updatedAt = Date.now();
    this._notifyContestUpdate('monument_capsule_deposited');
    return { ok: true, reward, capsule: cap };
  },

  adminUnsealMonumentVault() {
    const ws = this.ensureWorldSystems();
    const mv = ws.monumentVault;
    if (!mv.sealed) {
      return { ok: false, error: 'already_unsealed', count: (mv.capsules || []).length };
    }
    mv.active = true;
    mv.sealed = false;
    // Bonus +50 coins to every citizen who deposited a capsule!
    (mv.capsules || []).forEach((c) => {
      if (c && c.uid) this.creditSystemCoins(c.uid, 50, '⏳ Time-Vault Unsealing Gala Bonus!', 5000);
    });
    mv.updatedAt = Date.now();
    if (typeof RemoAudio !== 'undefined' && RemoAudio.play) RemoAudio.play('fanfare');
    this._notifyContestUpdate('monument_vault_unsealed');
    return { ok: true, count: (mv.capsules || []).length };
  },

  adminStopMonumentVault() {
    const ws = this.ensureWorldSystems();
    ws.monumentVault.active = false;
    ws.monumentVault.launchedAt = 0;
    ws.monumentVault.updatedAt = Date.now();
    this._notifyContestUpdate('monument_vault_stopped');
  },

  // ── 📈 7. CREATOR SHARES & FAN DIVIDENDS™ (Creator Stock Exchange) ──
  adminToggleCreatorBourse(active = true) {
    const ws = this.ensureWorldSystems();
    const now = Date.now();
    ws.creatorBourse.active = !!active;
    ws.creatorBourse.launchedAt = active ? (ws.creatorBourse.launchedAt || now) : 0;
    ws.creatorBourse.updatedAt = now;
    this._notifyContestUpdate('creator_bourse_toggled');
    return ws.creatorBourse;
  },

  adminAddFeaturedCreatorStock(creatorName, cityId = 'montreal', initialPrice = 50) {
    const ws = this.ensureWorldSystems();
    const cb = ws.creatorBourse;
    const cleanName = String(creatorName || '').trim().replace(/^@/, '');
    if (!cleanName) return { ok: false, error: 'empty' };
    cb.stocks = Array.isArray(cb.stocks) ? cb.stocks : [];
    const existing = cb.stocks.find((s) => s && s.creatorName.toLowerCase() === cleanName.toLowerCase());
    if (existing) {
      existing.cityId = cityId || existing.cityId;
      existing.sharePrice = Math.max(10, Number(initialPrice || existing.sharePrice));
    } else {
      const matchedUser = (this.state.users || []).find(
        (u) => u && u.name && u.name.toLowerCase() === cleanName.toLowerCase()
      );
      cb.stocks.push({
        creatorUid: (matchedUser && matchedUser.uid) || 'u_creator_' + Date.now(),
        creatorName: (matchedUser && matchedUser.name) || cleanName,
        cityId: cityId || (matchedUser && matchedUser.homeCity) || 'montreal',
        sharePrice: Math.max(10, Number(initialPrice || 50)),
        totalShares: 5,
        shareholders: {},
        lastDividendCoins: 0,
        dividendsPaidCount: 0
      });
    }
    cb.active = true;
    cb.updatedAt = Date.now();
    this._notifyContestUpdate('creator_stock_added');
    return { ok: true };
  },

  buyCreatorShare(creatorUid) {
    const ws = this.ensureWorldSystems();
    const cb = ws.creatorBourse;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    if (!cb.active) return { ok: false, error: 'inactive' };
    const stock = (cb.stocks || []).find((s) => s && s.creatorUid === creatorUid);
    if (!stock) return { ok: false, error: 'not_found' };
    const price = Math.max(10, Number(stock.sharePrice || 50));
    if (Number(u.coins || 0) < price) return { ok: false, error: 'insufficient_coins', price };

    u.coins = Number(u.coins || 0) - price;
    stock.shareholders = stock.shareholders || {};
    stock.shareholders[u.uid] = Number(stock.shareholders[u.uid] || 0) + 1;
    stock.totalShares = Number(stock.totalShares || 0) + 1;
    stock.sharePrice = price + 5; // Demand drives creator share price up!

    // Creator receives +10 🪙 royalty when a fan invests in their stock
    if (stock.creatorUid && stock.creatorUid !== u.uid) {
      this.creditSystemCoins(stock.creatorUid, 10, '', 5000);
    }
    this.addCityScore(stock.cityId || 'montreal', 15);
    cb.updatedAt = Date.now();
    this._notifyContestUpdate('creator_share_bought');
    return { ok: true, pricePaid: price, newPrice: stock.sharePrice, owned: stock.shareholders[u.uid] };
  },

  sellCreatorShare(creatorUid) {
    const ws = this.ensureWorldSystems();
    const cb = ws.creatorBourse;
    const u = this.getCurrentUser();
    if (!u || u.role === 'guest') return { ok: false, error: 'auth_required' };
    const stock = (cb.stocks || []).find((s) => s && s.creatorUid === creatorUid);
    if (!stock || !stock.shareholders || Number(stock.shareholders[u.uid] || 0) <= 0) {
      return { ok: false, error: 'no_shares' };
    }
    const sellValue = Math.max(10, Math.round(Number(stock.sharePrice || 50) * 0.9));
    stock.shareholders[u.uid] = Number(stock.shareholders[u.uid]) - 1;
    if (stock.shareholders[u.uid] <= 0) delete stock.shareholders[u.uid];
    stock.totalShares = Math.max(1, Number(stock.totalShares || 1) - 1);
    stock.sharePrice = Math.max(20, Number(stock.sharePrice || 50) - 3);
    this.addCoins(u.uid, sellValue, 5);
    cb.updatedAt = Date.now();
    this._notifyContestUpdate('creator_share_sold');
    return { ok: true, sellValue, newPrice: stock.sharePrice };
  },

  adminPayCreatorDividend(creatorUid, dividendPerShare = 30) {
    const ws = this.ensureWorldSystems();
    const cb = ws.creatorBourse;
    const stock = (cb.stocks || []).find((s) => s && s.creatorUid === creatorUid);
    if (!stock) return { ok: false, error: 'not_found' };
    const divPer = Math.max(5, Number(dividendPerShare || cb.dividendPerShareDefault || 30));
    let totalPaid = 0;
    let holdersCount = 0;
    Object.entries(stock.shareholders || {}).forEach(([holderUid, shares]) => {
      const sh = Number(shares || 0);
      if (sh > 0) {
        const payout = sh * divPer;
        this.creditSystemCoins(holderUid, payout, '', 50000);
        totalPaid += payout;
        holdersCount++;
      }
    });
    // Also reward the creator themselves!
    this.creditSystemCoins(stock.creatorUid, divPer * 2, '', 50000);
    stock.lastDividendCoins = divPer;
    stock.dividendsPaidCount = Number(stock.dividendsPaidCount || 0) + 1;
    cb.updatedAt = Date.now();
    RemoAudio.play('fanfare');
    this._notifyContestUpdate('creator_dividend_paid');
    return { ok: true, totalPaid, holdersCount, creatorName: stock.creatorName };
  },

  backupAuctionsToStorage() {
    try {
      if (Array.isArray(this.state.auctions)) {
        const clean = this.state.auctions
          .filter((a) => a && a.id && (!this.deletedAuctionIds || !this.deletedAuctionIds.has(a.id)))
          .map((a) => this.sanitizeAuctionItem(a))
          .filter(Boolean);
        localStorage.setItem('remo_local_auctions_backup', JSON.stringify(clean));
      }
    } catch (e) {}
  },

  sanitizeAuctionItem(a) {
    if (!a || !a.cardSpec) return null;
    const cs = a.cardSpec;
    let photoUrl = cs.customPhotoDataUrl || '';
    if (photoUrl.startsWith('data:') && photoUrl.length > 150000 && Array.isArray(this.state?.posts)) {
      const p = this.state.posts.find((x) =>
        x && (x.id === cs.postId || x.mintedCardId === cs.id || (x.mintedCard && x.authorName && cs.ownerName && x.authorName.toLowerCase() === cs.ownerName.toLowerCase()))
      );
      if (p && p.mediaUrl && /^https?:\/\//i.test(p.mediaUrl)) {
        photoUrl = p.mediaUrl;
      }
    }
    return {
      id: a.id || ('auc_' + Date.now()),
      sellerUid: a.sellerUid || cs.ownerUid || '',
      sellerName: a.sellerName || cs.ownerName || 'Citizen',
      currentBid: Number(a.currentBid || 250),
      highestBidder: a.highestBidder || '—',
      highestBidderUid: a.highestBidderUid || '',
      createdAt: Number(a.createdAt || Date.now()),
      endsAt: Number(a.endsAt || (Date.now() + 24 * 3600 * 1000)),
      durationHours: Number(a.durationHours || 24),
      cardSpec: {
        id: cs.id || ('card_' + Date.now()),
        postId: cs.postId || '',
        cityId: cs.cityId || 'montreal',
        title: cs.title || '',
        subtitle: cs.subtitle || '',
        serial: cs.serial || '0001',
        maxSupply: Number(cs.maxSupply || 1000),
        rarity: cs.rarity || 'Legendary Gold',
        themeId: cs.themeId !== undefined ? Number(cs.themeId) : 0,
        verifiedGps: Boolean(cs.verifiedGps),
        coinValue: Number(cs.coinValue || 9500),
        customPhotoDataUrl: photoUrl,
        ownerUid: cs.ownerUid || a.sellerUid || '',
        ownerName: cs.ownerName || a.sellerName || 'Citizen'
      }
    };
  },

  mergeCloudAuctions(cloudAuctions) {
    if (!this.deletedAuctionIds) this.deletedAuctionIds = new Set();
    const localList = Array.isArray(this.state.auctions) ? this.state.auctions : [];
    const cloudList = Array.isArray(cloudAuctions) ? cloudAuctions : [];
    const map = new Map();
    let localUnsyncedAdded = false;

    cloudList.forEach((ca) => {
      if (!ca || !ca.id || this.deletedAuctionIds.has(ca.id)) return;
      const cleanCa = this.sanitizeAuctionItem(ca);
      if (cleanCa) map.set(cleanCa.id, cleanCa);
    });

    localList.forEach((la) => {
      if (!la || !la.id || this.deletedAuctionIds.has(la.id)) return;
      const cleanLa = this.sanitizeAuctionItem(la);
      if (!cleanLa) return;
      if (!map.has(cleanLa.id)) {
        // Keep local auctions created by Admin or Citizen that had not yet synced to Cloud
        if (cleanLa.id !== 'auc_1' && cleanLa.id !== 'auc_2') {
          map.set(cleanLa.id, cleanLa);
          localUnsyncedAdded = true;
        }
      } else {
        const existing = map.get(cleanLa.id);
        if (Number(cleanLa.currentBid || 0) > Number(existing.currentBid || 0)) {
          existing.currentBid = cleanLa.currentBid;
          existing.highestBidder = cleanLa.highestBidder;
          existing.highestBidderUid = cleanLa.highestBidderUid;
        }
        if (!existing.durationHours && cleanLa.durationHours) {
          existing.durationHours = cleanLa.durationHours;
        }
        if (!existing.cardSpec.customPhotoDataUrl && cleanLa.cardSpec.customPhotoDataUrl) {
          existing.cardSpec.customPhotoDataUrl = cleanLa.cardSpec.customPhotoDataUrl;
        }
      }
    });

    this.state.auctions = Array.from(map.values());
    this.backupAuctionsToStorage();
    if (localUnsyncedAdded) {
      this.syncToFirestore('auction_resync', true);
    }
  },

  deleteAuctionFromCloud(aucId) {
    if (!aucId) return;
    if (!this.deletedAuctionIds) this.deletedAuctionIds = new Set();
    this.deletedAuctionIds.add(aucId);
    try {
      localStorage.setItem('remo_deleted_auctions', JSON.stringify([...this.deletedAuctionIds]));
    } catch (e) {}
    this.state.auctions = (this.state.auctions || []).filter((x) => x && x.id !== aucId);
    this.backupAuctionsToStorage();
    this.save(true, 'auction_delete');
    this.syncToFirestore('auction_delete', true);
  },

  syncToFirestore(reason = 'update', immediate = false) {
    if (!this.fbDb) return;
    const lightweightReasons = new Set(['coins', 'city_score', 'like', 'comment', 'new_post', 'new_post_local', 'new_post_synced', 'post_retry_ok', 'reaction', 'notification', 'auth', 'auth_google']);
    this._syncNeedsFullLiveState = this._syncNeedsFullLiveState || !lightweightReasons.has(reason);
    clearTimeout(this._fbSyncDebounce);
    const doSync = () => {
      try {
        const docRef = this.fbDb.collection('remo_ecosystem').doc('live_state');
        const pendingDeltas = this._pendingCityScoreDeltas && Object.keys(this._pendingCityScoreDeltas).length > 0
          ? Object.assign({}, this._pendingCityScoreDeltas)
          : null;
        const needFull = this._syncNeedsFullLiveState;
        this._syncNeedsFullLiveState = false;

        // Fast atomic increment path for routine likes, coins, posts & city points (zero overwrite conflicts!)
        if (!needFull && pendingDeltas && typeof firebase !== 'undefined' && firebase.firestore?.FieldValue?.increment) {
          this._pendingCityScoreDeltas = {};
          const deltaPatch = { updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
          Object.entries(pendingDeltas).forEach(([cid, pts]) => {
            if (cid && Number(pts)) deltaPatch['cityScores.' + cid] = firebase.firestore.FieldValue.increment(Number(pts));
          });
          docRef.update(deltaPatch).catch((err) => {
            if (err && err.code === 'not-found') {
              this._syncNeedsFullLiveState = true;
              this.syncToFirestore('seed_missing', true);
            }
          });
          return;
        }
        if (!needFull) return;
        this._pendingCityScoreDeltas = {};

        const cleanAuctions = (this.state.auctions || [])
          .filter((a) => a && a.id && (!this.deletedAuctionIds || !this.deletedAuctionIds.has(a.id)))
          .map((a) => this.sanitizeAuctionItem(a))
          .filter(Boolean)
          .slice(0, 25);
        const isAdm = this.isCurrentUserAdmin();
        const payloadDoc = {
          cityScores: this.state.cityScores || {},
          duels: (this.state.duels || []).slice(0, 15),
          bottles: (this.state.bottles || []).slice(0, 30),
          jukeboxTracks: (this.state.jukeboxTracks || []).slice(0, 30),
          auctions: cleanAuctions,
          geoVaults: (this.state.geoVaults || []).slice(0, 35),
          stories: (this.state.stories || [])
            .filter((s) => s && s.id && (!this.deletedStoryIds || !this.deletedStoryIds.has(s.id)))
            .map((s) => ({
              id: s.id,
              uid: s.uid || '',
              author: s.author || '',
              cityId: s.cityId || '',
              createdAt: s.createdAt || 0
            }))
            .slice(0, 15),
          viralContests: this.state.viralContests || getDefaultViralContests(),
          worldSystems: this.state.worldSystems || getDefaultUniqueWorldSystems(),
          remoOdyssey: this._pruneOdysseyWithTombstones(this.ensureRemoOdyssey()),
          worldSpotlight: this.ensureWorldSpotlight(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        if (isAdm) {
          payloadDoc.cityMayors = this.state.cityMayors || {};
          payloadDoc.customCities = typeof getCustomRemoCitiesPatch === 'function' ? getCustomRemoCitiesPatch() : [];
          payloadDoc.deletedPostIds = [...(this.deletedPostIds || [])].slice(-100);
          payloadDoc.deletedUserIds = [...(this.deletedUserIds || [])].slice(-100);
          payloadDoc.deletedDuelIds = [...(this.deletedDuelIds || [])].slice(-100);
          payloadDoc.deletedAuctionIds = [...(this.deletedAuctionIds || [])].slice(-100);
          payloadDoc.deletedStoryIds = [...(this.deletedStoryIds || [])].slice(-100);
          if (typeof firebase !== 'undefined' && firebase?.firestore?.FieldValue?.delete) {
            payloadDoc.posts = firebase.firestore.FieldValue.delete();
            payloadDoc.supportTickets = firebase.firestore.FieldValue.delete();
            payloadDoc.settings = firebase.firestore.FieldValue.delete();
            payloadDoc.gamesHub = firebase.firestore.FieldValue.delete();
          }
        }
        // Protect Firestore 1MB hard limit on live_state by pruning heavy inline dataUrls if payload nears cap
        try {
          if (JSON.stringify(payloadDoc).length > 820000 && Array.isArray(payloadDoc.auctions)) {
            payloadDoc.auctions.forEach((au) => {
              if (au?.cardSpec?.customPhotoDataUrl?.startsWith('data:') && au.cardSpec.customPhotoDataUrl.length > 60000) {
                au.cardSpec.customPhotoDataUrl = '';
              }
            });
          }
        } catch (eSz) {}
        docRef.set(payloadDoc, { merge: true }).catch((err) => {
          console.log('Firestore background sync info:', err.message);
        });
        if (this.isCurrentUserAdmin() && this.state.settings) {
          const publicCfg = {
            customDomain: this.state.settings.customDomain || '',
            announcement_en: this.state.settings.announcement_en || '',
            announcement_fr: this.state.settings.announcement_fr || '',
            announcementActive: Boolean(this.state.settings.announcementActive),
            rewards: this.state.settings.rewards || {},
            dailyPulse: this.state.settings.dailyPulse || {},
            flashDrop: this.state.settings.flashDrop || {},
            happyHour2x: Boolean(this.state.settings.happyHour2x),
            vipShopItems: Array.isArray(this.state.vipShopItems) ? this.state.vipShopItems : undefined,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          };
          Object.keys(publicCfg).forEach((k) => { if (publicCfg[k] === undefined) delete publicCfg[k]; });
          this.fbDb.collection('remo_public_settings').doc('config').set(publicCfg, { merge: true }).catch(() => {});
        }
      } catch (e) {}
    };
    if (immediate) {
      doSync();
    } else {
      this._fbSyncDebounce = setTimeout(doSync, 1200);
    }
  }
};

REMO_STORE.getDefaultVipShopItems = getDefaultVipShopItems;
REMO_STORE.uploadMediaToCloudOrDataUrl = uploadMediaToCloudOrDataUrl;
window.getDefaultVipShopItems = getDefaultVipShopItems;

REMO_STORE.init();

window.RemoAudio = RemoAudio;
window.RemoMediaDB = RemoMediaDB;
window.REMO_HTML_TEMPLATES = REMO_HTML_TEMPLATES;
window.REMO_TRANSLATOR = REMO_TRANSLATOR;
window.REMO_WEATHER = REMO_WEATHER;
window.REMO_STORE = REMO_STORE;
window.generateCityPostVisualDataUrl = generateCityPostVisualDataUrl;

/* ── ⚡ OFFICIAL INDEXNOW REAL-TIME SEARCH ENGINE PING (NETLIFY SERVERLESS + LIVE SITEMAP.XML) ── */
const REMO_INDEXNOW_KEY = 'remoindexnow2026key8f4a2b9c1d7e3a5f';
const REMO_INDEXNOW_KEY_LOCATION = `https://remoworld.com/${REMO_INDEXNOW_KEY}.txt`;
let _remoIndexNowInFlight = false;

function getRemoIndexNowUrls() {
  const coreSlugs = [
    'odyssey.html',
    'focus-tv.html',
    'study-room.html',
    'world-blitz.html',
    'world-ranking.html',
    'city-versus.html',
    'cities/index.html',
    'world-radio.html',
    'travel-score.html',
    'soul-city-quiz.html',
    'guess-the-city.html',
    'boarding-pass.html',
    'ambassadors.html',
    'privacy.html',
    'terms.html'
  ];
  const citySlugs = [
    'montreal', 'paris', 'chisinau', 'bucharest', 'newyork', 'tokyo',
    'london', 'dubai', 'miami', 'barcelona', 'rome', 'toronto',
    'monaco', 'losangeles', 'seoul', 'geneva', 'singapore', 'sydney',
    'rio', 'istanbul', 'berlin', 'amsterdam', 'lisbon', 'cairo'
  ];
  const versusSlugs = [
    'montreal-vs-paris', 'chisinau-vs-bucharest', 'newyork-vs-london',
    'tokyo-vs-seoul', 'barcelona-vs-rome', 'miami-vs-dubai',
    'toronto-vs-losangeles', 'berlin-vs-amsterdam', 'lisbon-vs-istanbul',
    'monaco-vs-geneva', 'sydney-vs-singapore', 'rio-vs-cairo'
  ];
  const urls = ['https://remoworld.com/', 'https://remoworld.com/fr/', 'https://remoworld.com/widget.html'];
  coreSlugs.forEach((s) => {
    urls.push(`https://remoworld.com/${s}`);
    urls.push(`https://remoworld.com/fr/${s}`);
  });
  citySlugs.forEach((c) => {
    urls.push(`https://remoworld.com/cities/${c}.html`);
    urls.push(`https://remoworld.com/fr/cities/${c}.html`);
  });
  versusSlugs.forEach((v) => {
    urls.push(`https://remoworld.com/versus/${v}.html`);
    urls.push(`https://remoworld.com/fr/versus/${v}.html`);
  });
  return urls;
}

async function getRemoIndexNowSitemapUrls() {
  const fallback = getRemoIndexNowUrls();
  if (typeof window === 'undefined' || !window.location || !/^https?:$/i.test(window.location.protocol)) {
    return fallback;
  }
  try {
    const res = await fetch(`/sitemap.xml?v=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return fallback;
    const xml = await res.text();
    const seen = new Set();
    const parsed = [];
    const locRe = /<loc>\s*(https:\/\/remoworld\.com\/[^<\s]*)\s*<\/loc>/gi;
    let m;
    while ((m = locRe.exec(xml)) !== null) {
      const u = m[1].trim();
      if (u && !seen.has(u)) {
        seen.add(u);
        parsed.push(u);
      }
    }
    return parsed.length > 0 ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function updateIndexNowStatusUI(statusText = '') {
  const isFr = (typeof REMO_I18N !== 'undefined' && REMO_I18N.getLang() === 'fr');
  const lastPing = localStorage.getItem('remo_indexnow_last_ping') || '';
  const lastStatus = localStorage.getItem('remo_indexnow_last_status') || 'HTTP 200';
  const lastCount = Number(localStorage.getItem('remo_indexnow_last_count') || 105);
  const badge = document.getElementById('indexNowStatusBadge');
  if (badge) {
    if (statusText) {
      badge.innerHTML = statusText;
    } else if (lastPing) {
      badge.innerHTML = isFr
        ? `✅ <b>${lastStatus} · ${lastCount} Pages Acceptées</b> (${lastPing}) · <a href="/${REMO_INDEXNOW_KEY}.txt" target="_blank" style="color:#fde047;text-decoration:underline;">Clé .txt ↗</a>`
        : `✅ <b>${lastStatus} · ${lastCount} Pages Accepted</b> (${lastPing}) · <a href="/${REMO_INDEXNOW_KEY}.txt" target="_blank" style="color:#fde047;text-decoration:underline;">Key .txt ↗</a>`;
    } else {
      badge.innerHTML = isFr
        ? `🔑 Clé : <code style="color:#fde047;">${REMO_INDEXNOW_KEY.slice(0, 12)}…</code> · <a href="/${REMO_INDEXNOW_KEY}.txt" target="_blank" style="color:#7dd3fc;text-decoration:underline;">Vérifier .txt ↗</a> · <a href="/sitemap.xml" target="_blank" style="color:#a7f3d0;text-decoration:underline;">Sitemap ↗</a>`
        : `🔑 Key: <code style="color:#fde047;">${REMO_INDEXNOW_KEY.slice(0, 12)}…</code> · <a href="/${REMO_INDEXNOW_KEY}.txt" target="_blank" style="color:#7dd3fc;text-decoration:underline;">Verify .txt ↗</a> · <a href="/sitemap.xml" target="_blank" style="color:#a7f3d0;text-decoration:underline;">Sitemap ↗</a>`;
    }
  }
}

async function pingIndexNowAllPages() {
  const isFr = (typeof REMO_I18N !== 'undefined' && REMO_I18N.getLang() === 'fr');
  const isAdminPage = typeof window !== 'undefined' && window.location.pathname.includes('admin.html');
  if (!isAdminPage && (!REMO_STORE || !REMO_STORE.isCurrentUserAdmin())) {
    return null;
  }
  if (_remoIndexNowInFlight) return null;
  _remoIndexNowInFlight = true;

  try {
    const urlList = await getRemoIndexNowSitemapUrls();
    updateIndexNowStatusUI(
      isFr
        ? `⏳ Envoi serveur réel de ${urlList.length} pages (sitemap.xml) vers IndexNow...`
        : `⏳ Sending ${urlList.length} live sitemap.xml pages via Netlify server to IndexNow...`
    );

    let idToken = '';
    try {
      if (REMO_STORE && REMO_STORE.fbAuth && REMO_STORE.fbAuth.currentUser) {
        idToken = await REMO_STORE.fbAuth.currentUser.getIdToken();
      }
    } catch (e) {}
    if (!idToken) {
      const needAuthMsg = isFr
        ? '🔒 Connectez-vous avec votre compte Google Admin vérifié pour lancer IndexNow.'
        : '🔒 Sign in with your verified Admin account to trigger IndexNow.';
      updateIndexNowStatusUI(`🔒 ${needAuthMsg}`);
      if (typeof admToast === 'function') admToast(needAuthMsg, 'error');
      else if (typeof remoToast === 'function') remoToast(needAuthMsg, 'error');
      return { ok: false, status: 401, error: 'admin_auth_required' };
    }

    const res = await fetch('/.netlify/functions/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Authorization': 'Bearer ' + idToken
      },
      body: JSON.stringify({ urlList })
    });

    let data = null;
    try {
      data = await res.json();
    } catch (e) {
      data = null;
    }

    if (res.ok && data && data.ok) {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const acceptedCount = Number(data.submittedCount || urlList.length);
      const httpCode = Number(data.status || 200);
      try {
        localStorage.setItem('remo_indexnow_last_ping', nowStr);
        localStorage.setItem('remo_indexnow_last_status', `HTTP ${httpCode}`);
        localStorage.setItem('remo_indexnow_last_count', String(acceptedCount));
      } catch (e) {}

      updateIndexNowStatusUI();

      const okMsg = isFr
        ? `✅ IndexNow HTTP ${httpCode} : ${acceptedCount} pages (sitemap.xml) acceptées par Bing, DuckDuckGo & Copilot AI !`
        : `✅ IndexNow HTTP ${httpCode}: ${acceptedCount} pages (sitemap.xml) accepted by Bing, DuckDuckGo & Copilot AI!`;

      if (typeof remoToast === 'function') remoToast(okMsg, 'fanfare');
      else if (typeof admToast === 'function') admToast(okMsg);
      else alert(okMsg);
      return data;
    }

    const detail = (data && data.error) || `HTTP ${res.status}`;
    const errUi = isFr
      ? `❌ Échec IndexNow (${detail}) · <a href="/${REMO_INDEXNOW_KEY}.txt" target="_blank" style="color:#fde047;text-decoration:underline;">Vérifier .txt ↗</a>`
      : `❌ IndexNow Error (${detail}) · <a href="/${REMO_INDEXNOW_KEY}.txt" target="_blank" style="color:#fde047;text-decoration:underline;">Verify .txt ↗</a>`;
    updateIndexNowStatusUI(errUi);

    const errMsg = isFr
      ? `❌ Envoi IndexNow refusé (${detail}). Vérifiez la fonction Netlify ou lancez : node scripts/ping-indexnow.js`
      : `❌ IndexNow failed (${detail}). Check Netlify Function deployment or run: node scripts/ping-indexnow.js`;
    if (typeof remoToast === 'function') remoToast(errMsg, 'error');
    else if (typeof admToast === 'function') admToast(errMsg);
    else alert(errMsg);
    return { ok: false, status: res.status, error: detail };
  } catch (err) {
    const isLocalFile = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
    const errReason = isLocalFile
      ? (isFr ? 'Ouvrez admin.html sur https://remoworld.com (Netlify)' : 'Open admin.html on live https://remoworld.com (Netlify)')
      : (err && err.message ? err.message : 'Network error');
    updateIndexNowStatusUI(`❌ ${errReason}`);
    const errMsg = isFr
      ? `❌ Serveur IndexNow inaccessible (${errReason}).`
      : `❌ IndexNow server unreachable (${errReason}).`;
    if (typeof remoToast === 'function') remoToast(errMsg, 'error');
    else if (typeof admToast === 'function') admToast(errMsg);
    else alert(errMsg);
    return { ok: false, status: 0, error: errReason };
  } finally {
    _remoIndexNowInFlight = false;
  }
}

window.REMO_INDEXNOW_KEY = REMO_INDEXNOW_KEY;
window.getRemoIndexNowUrls = getRemoIndexNowUrls;
window.getRemoIndexNowSitemapUrls = getRemoIndexNowSitemapUrls;
window.pingIndexNowAllPages = pingIndexNowAllPages;
window.updateIndexNowStatusUI = updateIndexNowStatusUI;
