/* ════════════════════════════════════════════════════════════════════════════
   🎼 REMO World — Stream-Only Protected City Signature Anthem Player (v1)
   - Zero <audio> tags, zero download buttons, zero Blob URLs, zero raw .mp3 links
   - Decodes XOR-masked REMOANT1 binary stream strictly in Web Audio API RAM
   - Live 32-bar Gold/Cyan spectrum visualizer, interactive seek bar & volume
   - Seamless mutual exclusion with existing REMO Original Soundscapes (zero overlap)
   - Strict Bilingual EN / FR · © 2026 REMO World (remoworld.com)
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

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
      if (bytes[m] !== magic.charCodeAt(m)) throw new Error('Protected stream verification failed');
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

  function fmtTime(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function initPlayer() {
    var card = document.getElementById('remoCityAnthemCard');
    if (!card || card.dataset.bound === '1') return;
    card.dataset.bound = '1';

    var cityId = String(card.getAttribute('data-city') || '').toLowerCase().trim();
    var streamUrl = String(card.getAttribute('data-stream') || '').trim();
    var isFr = (card.getAttribute('data-lang') || document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
    if (!cityId || !streamUrl) return;

    // UI copy-deterrence on the protected anthem card
    card.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    card.addEventListener('dragstart', function (e) { e.preventDefault(); });

    var btnPlay = document.getElementById('remoAnthemPlayBtn');
    var seekWrap = document.getElementById('remoAnthemSeekWrap');
    var seekFill = document.getElementById('remoAnthemSeekFill');
    var timeLbl = document.getElementById('remoAnthemTime');
    var statusLbl = document.getElementById('remoAnthemStatus');
    var volSlider = document.getElementById('remoAnthemVol');
    var canvas = document.getElementById('remoAnthemViz');
    var ctx2d = canvas ? canvas.getContext('2d') : null;

    var L = isFr ? {
      play: '▶️ Écouter l’Hymne',
      pause: '⏸️ Pause',
      loading: '⏳ Chargement sécurisé...',
      ready: '🛡️ Streaming protégé • 100% Original REMO BioSynth',
      playing: '🔊 Lecture en cours — Voix réelles de la faune & instruments acoustiques',
      paused: '⏸️ En pause — cliquez pour reprendre',
      err: '⚠️ Impossible de charger le flux audio. Réessayez.'
    } : {
      play: '▶️ Play City Anthem',
      pause: '⏸️ Pause',
      loading: '⏳ Loading protected stream...',
      ready: '🛡️ Stream-Only Protected • 100% Original REMO BioSynth',
      playing: '🔊 Now Playing — Real Local Wildlife & Acoustic Instruments',
      paused: '⏸️ Paused — click to resume',
      err: '⚠️ Unable to load audio stream. Please try again.'
    };

    var audioCtx = null;
    var gainNode = null;
    var analyser = null;
    var decodedBuffer = null;
    var sourceNode = null;
    var isPlaying = false;
    var isLoading = false;
    var startedAt = 0;
    var pausedOffset = 0;
    var rafId = 0;
    var freqData = null;
    var idlePhase = 0;

    function ensureAudioCtx() {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error('Web Audio unsupported');
        audioCtx = new AC();
        gainNode = audioCtx.createGain();
        gainNode.gain.value = volSlider ? Number(volSlider.value) / 100 : 0.85;
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.78;
        gainNode.connect(analyser);
        analyser.connect(audioCtx.destination);
        freqData = new Uint8Array(analyser.frequencyBinCount);
      }
      if (audioCtx.state === 'suspended') {
        return audioCtx.resume();
      }
      return Promise.resolve();
    }

    function fetchProtectedStream() {
      if (decodedBuffer) return Promise.resolve(decodedBuffer);
      // Request with Range: bytes=0- so Service Worker skips persistent disk caching of 2MB binary streams
      return fetch(streamUrl, {
        credentials: 'same-origin',
        headers: { 'Range': 'bytes=0-' }
      }).then(function (res) {
        if (res.status === 200 || res.status === 206) return res.arrayBuffer();
        return fetch(streamUrl, { credentials: 'same-origin' }).then(function (r2) {
          if (!r2.ok) throw new Error('HTTP ' + r2.status);
          return r2.arrayBuffer();
        });
      }).then(function (rawBuf) {
        var mp3Buf = unmaskContainer(rawBuf, cityId);
        // decodeAudioData consumes & detaches mp3Buf cleanly in browser RAM!
        return new Promise(function (resolve, reject) {
          var p = audioCtx.decodeAudioData(mp3Buf, resolve, reject);
          if (p && typeof p.then === 'function') p.then(resolve, reject);
        });
      }).then(function (audioBuf) {
        decodedBuffer = audioBuf;
        return audioBuf;
      });
    }

    function currentPosition() {
      if (!decodedBuffer) return 0;
      if (isPlaying && audioCtx) {
        return Math.min(decodedBuffer.duration, Math.max(0, pausedOffset + (audioCtx.currentTime - startedAt)));
      }
      return Math.min(decodedBuffer.duration, Math.max(0, pausedOffset));
    }

    function stopSourceOnly() {
      if (sourceNode) {
        try { sourceNode.onended = null; sourceNode.stop(); } catch (_) {}
        try { sourceNode.disconnect(); } catch (_) {}
        sourceNode = null;
      }
    }

    function pausePlayback(silentStatus) {
      if (!isPlaying) return;
      pausedOffset = currentPosition();
      isPlaying = false;
      stopSourceOnly();
      if (btnPlay) {
        btnPlay.classList.remove('playing');
        btnPlay.textContent = L.play;
      }
      if (statusLbl && !silentStatus) statusLbl.textContent = L.paused;
      updateTimeUI();
    }

    function startAt(offsetSec) {
      if (!decodedBuffer || !audioCtx) return;
      // Stop any generative REMO Soundscape so two tracks never clash!
      try {
        if (window.REMO_AMBIENT && typeof window.REMO_AMBIENT.stop === 'function') {
          window.REMO_AMBIENT.stop();
        }
      } catch (_) {}

      stopSourceOnly();
      var off = Math.max(0, Math.min(decodedBuffer.duration - 0.05, offsetSec || 0));
      var src = audioCtx.createBufferSource();
      src.buffer = decodedBuffer;
      src.connect(gainNode);
      src.onended = function () {
        if (sourceNode !== src) return;
        isPlaying = false;
        pausedOffset = 0;
        sourceNode = null;
        if (btnPlay) {
          btnPlay.classList.remove('playing');
          btnPlay.textContent = L.play;
        }
        if (statusLbl) statusLbl.textContent = L.ready;
        updateTimeUI();
      };
      sourceNode = src;
      pausedOffset = off;
      startedAt = audioCtx.currentTime;
      isPlaying = true;
      src.start(0, off);

      if (btnPlay) {
        btnPlay.classList.add('playing');
        btnPlay.textContent = L.pause;
      }
      if (statusLbl) statusLbl.textContent = L.playing;
      ensureVizLoop();
    }

    function updateTimeUI() {
      var dur = decodedBuffer ? decodedBuffer.duration : 0;
      var pos = currentPosition();
      var pct = dur > 0 ? Math.min(100, (pos / dur) * 100) : 0;
      if (seekFill) seekFill.style.width = pct.toFixed(2) + '%';
      if (timeLbl) {
        timeLbl.textContent = fmtTime(pos) + ' / ' + (dur > 0 ? fmtTime(dur) : (card.getAttribute('data-dur') || '2:00'));
      }
    }

    function drawViz() {
      if (!ctx2d || !canvas) return;
      var w = canvas.width;
      var h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      var bars = 36;
      var gap = 4;
      var barW = Math.max(3, (w - gap * (bars - 1)) / bars);

      if (isPlaying && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        updateTimeUI();
      } else {
        idlePhase += 0.035;
      }

      for (var i = 0; i < bars; i++) {
        var norm;
        if (isPlaying && freqData) {
          var bin = Math.min(freqData.length - 1, Math.floor((i / bars) * (freqData.length * 0.78)));
          norm = Math.max(0.08, freqData[bin] / 255);
        } else {
          norm = 0.14 + 0.10 * Math.sin(idlePhase + i * 0.34) * Math.sin(i * 0.15);
        }
        var bh = Math.max(4, norm * (h - 8));
        var x = i * (barW + gap);
        var y = (h - bh) * 0.5;
        var grad = ctx2d.createLinearGradient(0, y, 0, y + bh);
        if (isPlaying) {
          grad.addColorStop(0, '#fbbf24');
          grad.addColorStop(0.55, '#38bdf8');
          grad.addColorStop(1, '#8b5cf6');
        } else {
          grad.addColorStop(0, 'rgba(251,191,36,0.45)');
          grad.addColorStop(1, 'rgba(56,189,248,0.28)');
        }
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        if (ctx2d.roundRect) ctx2d.roundRect(x, y, barW, bh, 3);
        else ctx2d.rect(x, y, barW, bh);
        ctx2d.fill();
      }

      if (isPlaying) {
        rafId = window.requestAnimationFrame(drawViz);
      } else {
        rafId = 0;
      }
    }

    function ensureVizLoop() {
      if (!rafId && ctx2d) {
        rafId = window.requestAnimationFrame(drawViz);
      }
    }

    // Draw initial calm waveform bars immediately
    drawViz();

    if (btnPlay) {
      btnPlay.addEventListener('click', function () {
        if (isLoading) return;
        if (isPlaying) {
          pausePlayback(false);
          return;
        }
        isLoading = true;
        btnPlay.disabled = true;
        btnPlay.textContent = L.loading;
        if (statusLbl) statusLbl.textContent = L.loading;

        ensureAudioCtx()
          .then(fetchProtectedStream)
          .then(function () {
            isLoading = false;
            btnPlay.disabled = false;
            startAt(pausedOffset >= (decodedBuffer.duration - 0.25) ? 0 : pausedOffset);
            if (typeof window.remoTrack === 'function') {
              try { window.remoTrack('city_anthem_play', { city_id: cityId }); } catch (_) {}
            }
          })
          .catch(function () {
            isLoading = false;
            btnPlay.disabled = false;
            btnPlay.classList.remove('playing');
            btnPlay.textContent = L.play;
            if (statusLbl) statusLbl.textContent = L.err;
          });
      });
    }

    if (seekWrap) {
      seekWrap.addEventListener('click', function (e) {
        if (!decodedBuffer) return;
        var rect = seekWrap.getBoundingClientRect();
        var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
        var targetSec = ratio * decodedBuffer.duration;
        if (isPlaying) {
          startAt(targetSec);
        } else {
          pausedOffset = targetSec;
          updateTimeUI();
        }
      });
    }

    if (volSlider) {
      volSlider.addEventListener('input', function () {
        var v = Math.max(0, Math.min(1, Number(volSlider.value) / 100));
        if (gainNode && audioCtx) {
          try { gainNode.gain.setTargetAtTime(v, audioCtx.currentTime, 0.03); } catch (_) { gainNode.gain.value = v; }
        }
      });
    }

    // Cleanly pause anthem if user clicks one of the existing REMO generative soundscape buttons!
    function hookExistingSoundscapes() {
      if (typeof window.playRemoSoundscape === 'function' && !window.playRemoSoundscape.__anthemHooked) {
        var orig = window.playRemoSoundscape;
        var wrapped = function () {
          pausePlayback(true);
          return orig.apply(this, arguments);
        };
        wrapped.__anthemHooked = true;
        window.playRemoSoundscape = wrapped;
      }
    }
    hookExistingSoundscapes();
    window.addEventListener('load', hookExistingSoundscapes);

    window.REMO_CITY_ANTHEM = {
      cityId: cityId,
      pause: function () { pausePlayback(false); },
      isPlaying: function () { return isPlaying; }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPlayer);
  } else {
    initPlayer();
  }
})();
