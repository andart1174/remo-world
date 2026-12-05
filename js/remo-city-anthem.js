/* ════════════════════════════════════════════════════════════════════════════
   🎼 REMO World — Stream-Only Protected City Signature Anthem Player (v2)
   - Supports BOTH single-city cards (#remoCityAnthemCard) AND 24-city Album (#remoAnthemAlbum)
   - Zero <audio> tags, zero download buttons, zero Blob URLs, zero raw .mp3 links
   - Decodes XOR-masked REMOANT1 binary stream strictly in Web Audio API RAM
   - Live 36-bar Gold/Cyan spectrum visualizer, interactive seek bar, volume & Share link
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

  function shareAnthemUrl(btn, title, url, isFr) {
    var origTxt = btn.getAttribute('data-orig-lbl') || btn.textContent;
    btn.setAttribute('data-orig-lbl', origTxt);
    var copiedLbl = isFr ? '✓ Lien copié !' : '✓ Link Copied!';
    if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || '')) {
      navigator.share({ title: title || document.title, url: url || window.location.href }).catch(function () {});
      return;
    }
    var target = url || window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(target).then(function () {
        btn.textContent = copiedLbl;
        setTimeout(function () { btn.textContent = origTxt; }, 2200);
      }).catch(function () {});
    } else {
      try {
        var ta = document.createElement('textarea');
        ta.value = target;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        btn.textContent = copiedLbl;
        setTimeout(function () { btn.textContent = origTxt; }, 2200);
      } catch (_) {}
    }
  }

  // Shared Web Audio RAM decoder & buffer cache (capped at 4 decoded tracks for mobile RAM safety)
  var _audioCtx = null;
  var _gainNode = null;
  var _analyser = null;
  var _freqData = null;
  var _bufCache = new Map();

  function ensureSharedAudioCtx(initVol) {
    if (!_audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) throw new Error('Web Audio unsupported');
      _audioCtx = new AC();
      _gainNode = _audioCtx.createGain();
      _gainNode.gain.value = initVol !== undefined ? initVol : 0.85;
      _analyser = _audioCtx.createAnalyser();
      _analyser.fftSize = 128;
      _analyser.smoothingTimeConstant = 0.78;
      _gainNode.connect(_analyser);
      _analyser.connect(_audioCtx.destination);
      _freqData = new Uint8Array(_analyser.frequencyBinCount);
    }
    if (_audioCtx.state === 'suspended') {
      return _audioCtx.resume();
    }
    return Promise.resolve();
  }

  function fetchDecodedStream(cityId, streamUrl) {
    if (_bufCache.has(cityId)) return Promise.resolve(_bufCache.get(cityId));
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
      return new Promise(function (resolve, reject) {
        var p = _audioCtx.decodeAudioData(mp3Buf, resolve, reject);
        if (p && typeof p.then === 'function') p.then(resolve, reject);
      });
    }).then(function (audioBuf) {
      if (_bufCache.size >= 4) {
        var oldest = _bufCache.keys().next().value;
        if (oldest) _bufCache.delete(oldest);
      }
      _bufCache.set(cityId, audioBuf);
      return audioBuf;
    });
  }

  function drawSpectrumBars(ctx2d, canvas, active, phase) {
    if (!ctx2d || !canvas) return;
    var w = canvas.width;
    var h = canvas.height;
    ctx2d.clearRect(0, 0, w, h);

    var bars = 36;
    var gap = 4;
    var barW = Math.max(3, (w - gap * (bars - 1)) / bars);

    if (active && _analyser && _freqData) {
      _analyser.getByteFrequencyData(_freqData);
    }

    for (var i = 0; i < bars; i++) {
      var norm;
      if (active && _freqData) {
        var bin = Math.min(_freqData.length - 1, Math.floor((i / bars) * (_freqData.length * 0.78)));
        norm = Math.max(0.08, _freqData[bin] / 255);
      } else {
        norm = 0.14 + 0.10 * Math.sin(phase + i * 0.34) * Math.sin(i * 0.15);
      }
      var bh = Math.max(4, norm * (h - 8));
      var x = i * (barW + gap);
      var y = (h - bh) * 0.5;
      var grad = ctx2d.createLinearGradient(0, y, 0, y + bh);
      if (active) {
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
  }

  // ── MODE 1: SINGLE CITY ANTHEM CARD (ALL 48 CITY PAGES) ──────────────────
  function initSingleCityPlayer() {
    var card = document.getElementById('remoCityAnthemCard');
    if (!card || card.dataset.bound === '1') return;
    card.dataset.bound = '1';

    var cityId = String(card.getAttribute('data-city') || '').toLowerCase().trim();
    var streamUrl = String(card.getAttribute('data-stream') || '').trim();
    var isFr = (card.getAttribute('data-lang') || document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
    if (!cityId || !streamUrl) return;

    card.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    card.addEventListener('dragstart', function (e) { e.preventDefault(); });

    var btnPlay = document.getElementById('remoAnthemPlayBtn');
    var btnShare = document.getElementById('remoAnthemShareBtn');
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

    var decodedBuffer = null;
    var sourceNode = null;
    var isPlaying = false;
    var isLoading = false;
    var startedAt = 0;
    var pausedOffset = 0;
    var rafId = 0;
    var idlePhase = 0;

    function currentPosition() {
      if (!decodedBuffer) return 0;
      if (isPlaying && _audioCtx) {
        return Math.min(decodedBuffer.duration, Math.max(0, pausedOffset + (_audioCtx.currentTime - startedAt)));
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

    function updateTimeUI() {
      var dur = decodedBuffer ? decodedBuffer.duration : 0;
      var pos = currentPosition();
      var pct = dur > 0 ? Math.min(100, (pos / dur) * 100) : 0;
      if (seekFill) seekFill.style.width = pct.toFixed(2) + '%';
      if (timeLbl) {
        timeLbl.textContent = fmtTime(pos) + ' / ' + (dur > 0 ? fmtTime(dur) : (card.getAttribute('data-dur') || '2:00'));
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

    function vizTick() {
      if (isPlaying) updateTimeUI();
      else idlePhase += 0.035;
      drawSpectrumBars(ctx2d, canvas, isPlaying, idlePhase);
      if (isPlaying) rafId = window.requestAnimationFrame(vizTick);
      else rafId = 0;
    }

    function startAt(offsetSec) {
      if (!decodedBuffer || !_audioCtx) return;
      try {
        if (window.REMO_AMBIENT && typeof window.REMO_AMBIENT.stop === 'function') window.REMO_AMBIENT.stop();
      } catch (_) {}

      stopSourceOnly();
      var off = Math.max(0, Math.min(decodedBuffer.duration - 0.05, offsetSec || 0));
      var src = _audioCtx.createBufferSource();
      src.buffer = decodedBuffer;
      src.connect(_gainNode);
      src.onended = function () {
        if (sourceNode !== src) return;
        isPlaying = false;
        pausedOffset = 0;
        sourceNode = null;
        if (btnPlay) { btnPlay.classList.remove('playing'); btnPlay.textContent = L.play; }
        if (statusLbl) statusLbl.textContent = L.ready;
        updateTimeUI();
      };
      sourceNode = src;
      pausedOffset = off;
      startedAt = _audioCtx.currentTime;
      isPlaying = true;
      src.start(0, off);

      if (btnPlay) { btnPlay.classList.add('playing'); btnPlay.textContent = L.pause; }
      if (statusLbl) statusLbl.textContent = L.playing;
      if (!rafId && ctx2d) rafId = window.requestAnimationFrame(vizTick);
    }

    drawSpectrumBars(ctx2d, canvas, false, 0);

    if (btnPlay) {
      btnPlay.addEventListener('click', function () {
        if (isLoading) return;
        if (isPlaying) { pausePlayback(false); return; }
        isLoading = true;
        btnPlay.disabled = true;
        btnPlay.textContent = L.loading;
        if (statusLbl) statusLbl.textContent = L.loading;

        var initVol = volSlider ? Number(volSlider.value) / 100 : 0.85;
        ensureSharedAudioCtx(initVol)
          .then(function () { return fetchDecodedStream(cityId, streamUrl); })
          .then(function (buf) {
            decodedBuffer = buf;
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

    if (btnShare) {
      btnShare.addEventListener('click', function () {
        shareAnthemUrl(btnShare, document.title, window.location.href, isFr);
      });
    }

    if (seekWrap) {
      seekWrap.addEventListener('click', function (e) {
        if (!decodedBuffer) return;
        var rect = seekWrap.getBoundingClientRect();
        var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
        var targetSec = ratio * decodedBuffer.duration;
        if (isPlaying) startAt(targetSec);
        else { pausedOffset = targetSec; updateTimeUI(); }
      });
    }

    if (volSlider) {
      volSlider.addEventListener('input', function () {
        var v = Math.max(0, Math.min(1, Number(volSlider.value) / 100));
        if (_gainNode && _audioCtx) {
          try { _gainNode.gain.setTargetAtTime(v, _audioCtx.currentTime, 0.03); } catch (_) { _gainNode.gain.value = v; }
        }
      });
    }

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

  // ── MODE 2: 24-CITY WILDLIFE ALBUM HUB (city-anthems.html & fr/city-anthems.html)
  function initAlbumPlayer() {
    var root = document.getElementById('remoAnthemAlbum');
    if (!root || root.dataset.bound === '1') return;
    root.dataset.bound = '1';

    var isFr = (root.getAttribute('data-lang') || document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
    var streamBase = String(root.getAttribute('data-stream-base') || 'audio/anthems/');

    root.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    root.addEventListener('dragstart', function (e) { e.preventDefault(); });

    var nowTitle = document.getElementById('albumNowTitle');
    var nowSub = document.getElementById('albumNowSub');
    var btnMainPlay = document.getElementById('albumMainPlay');
    var seekWrap = document.getElementById('albumSeekWrap');
    var seekFill = document.getElementById('albumSeekFill');
    var timeLbl = document.getElementById('albumTime');
    var volSlider = document.getElementById('albumVol');
    var canvas = document.getElementById('albumViz');
    var ctx2d = canvas ? canvas.getContext('2d') : null;

    var L = isFr ? {
      play: '▶️ Écouter',
      pause: '⏸️ Pause',
      loading: '⏳ Chargement...'
    } : {
      play: '▶️ Play',
      pause: '⏸️ Pause',
      loading: '⏳ Loading...'
    };

    var activeCity = '';
    var activeBuf = null;
    var activeSrc = null;
    var isPlaying = false;
    var startedAt = 0;
    var pausedOffset = 0;
    var playToken = 0;
    var rafId = 0;

    function getTrackCard(cid) {
      return root.querySelector('[data-track-city="' + cid + '"]');
    }

    function syncRowButtons() {
      var rows = root.querySelectorAll('[data-track-city]');
      rows.forEach(function (row) {
        var cid = row.getAttribute('data-track-city');
        var b = row.querySelector('[data-album-play]');
        var isCur = cid === activeCity;
        row.classList.toggle('is-active', isCur && isPlaying);
        if (b) {
          b.classList.toggle('playing', isCur && isPlaying);
          if (!b.disabled) b.textContent = (isCur && isPlaying) ? L.pause : L.play;
        }
      });
      if (btnMainPlay) {
        btnMainPlay.classList.toggle('playing', isPlaying);
        btnMainPlay.textContent = isPlaying ? L.pause : L.play;
      }
    }

    function currentPos() {
      if (!activeBuf) return 0;
      if (isPlaying && _audioCtx) return Math.min(activeBuf.duration, Math.max(0, pausedOffset + (_audioCtx.currentTime - startedAt)));
      return Math.min(activeBuf.duration, Math.max(0, pausedOffset));
    }

    function updateAlbumTime() {
      var dur = activeBuf ? activeBuf.duration : 0;
      var pos = currentPos();
      if (seekFill) seekFill.style.width = (dur > 0 ? Math.min(100, (pos / dur) * 100) : 0).toFixed(2) + '%';
      if (timeLbl) timeLbl.textContent = fmtTime(pos) + ' / ' + (dur > 0 ? fmtTime(dur) : '2:00');
    }

    function stopSrc() {
      if (activeSrc) {
        try { activeSrc.onended = null; activeSrc.stop(); } catch (_) {}
        try { activeSrc.disconnect(); } catch (_) {}
        activeSrc = null;
      }
    }

    function pauseAlbum() {
      if (!isPlaying) return;
      pausedOffset = currentPos();
      isPlaying = false;
      stopSrc();
      syncRowButtons();
      updateAlbumTime();
    }

    function vizTick() {
      if (isPlaying) updateAlbumTime();
      drawSpectrumBars(ctx2d, canvas, isPlaying, 0.4);
      if (isPlaying) rafId = window.requestAnimationFrame(vizTick);
      else rafId = 0;
    }

    function startBufAt(offsetSec) {
      if (!activeBuf || !_audioCtx) return;
      stopSrc();
      var off = Math.max(0, Math.min(activeBuf.duration - 0.05, offsetSec || 0));
      var src = _audioCtx.createBufferSource();
      src.buffer = activeBuf;
      src.connect(_gainNode);
      src.onended = function () {
        if (activeSrc !== src) return;
        // Auto-advance seamlessly to the next visible city anthem in the 24-city album!
        var visible = Array.prototype.slice.call(root.querySelectorAll('[data-track-city]'))
          .filter(function (el) { return el.style.display !== 'none'; });
        var idx = visible.findIndex(function (el) { return el.getAttribute('data-track-city') === activeCity; });
        if (idx >= 0 && idx + 1 < visible.length) {
          playTrack(visible[idx + 1].getAttribute('data-track-city'));
        } else {
          isPlaying = false;
          pausedOffset = 0;
          activeSrc = null;
          syncRowButtons();
          updateAlbumTime();
        }
      };
      activeSrc = src;
      pausedOffset = off;
      startedAt = _audioCtx.currentTime;
      isPlaying = true;
      src.start(0, off);
      syncRowButtons();
      if (!rafId && ctx2d) rafId = window.requestAnimationFrame(vizTick);
    }

    function playTrack(cid) {
      if (!cid) return;
      if (cid === activeCity && isPlaying) { pauseAlbum(); return; }
      if (cid === activeCity && activeBuf) {
        ensureSharedAudioCtx(volSlider ? Number(volSlider.value) / 100 : 0.85).then(function () {
          startBufAt(pausedOffset >= activeBuf.duration - 0.25 ? 0 : pausedOffset);
        });
        return;
      }

      var card = getTrackCard(cid);
      var rowBtn = card ? card.querySelector('[data-album-play]') : null;
      var tok = ++playToken;
      stopSrc();
      isPlaying = false;
      activeCity = cid;
      activeBuf = null;
      pausedOffset = 0;

      if (card) {
        if (nowTitle) nowTitle.textContent = card.getAttribute('data-track-title') || cid;
        if (nowSub) nowSub.textContent = card.getAttribute('data-track-sub') || '';
      }
      if (rowBtn) { rowBtn.disabled = true; rowBtn.textContent = L.loading; }
      if (btnMainPlay) { btnMainPlay.disabled = true; btnMainPlay.textContent = L.loading; }

      var initVol = volSlider ? Number(volSlider.value) / 100 : 0.85;
      ensureSharedAudioCtx(initVol)
        .then(function () { return fetchDecodedStream(cid, streamBase + cid + '.rem'); })
        .then(function (buf) {
          if (tok !== playToken) return;
          activeBuf = buf;
          if (rowBtn) rowBtn.disabled = false;
          if (btnMainPlay) btnMainPlay.disabled = false;
          startBufAt(0);
          if (typeof window.remoTrack === 'function') {
            try { window.remoTrack('album_city_anthem_play', { city_id: cid }); } catch (_) {}
          }
        })
        .catch(function () {
          if (tok !== playToken) return;
          if (rowBtn) { rowBtn.disabled = false; rowBtn.textContent = L.play; }
          if (btnMainPlay) { btnMainPlay.disabled = false; btnMainPlay.textContent = L.play; }
        });
    }

    drawSpectrumBars(ctx2d, canvas, false, 0);

    root.addEventListener('click', function (e) {
      var playBtn = e.target.closest('[data-album-play]');
      if (playBtn) {
        var row = playBtn.closest('[data-track-city]');
        if (row) playTrack(row.getAttribute('data-track-city'));
        return;
      }
      var shareBtn = e.target.closest('[data-album-share]');
      if (shareBtn) {
        var url = shareBtn.getAttribute('data-share-url') || window.location.href;
        var title = shareBtn.getAttribute('data-share-title') || document.title;
        shareAnthemUrl(shareBtn, title, url, isFr);
      }
    });

    if (btnMainPlay) {
      btnMainPlay.addEventListener('click', function () {
        if (isPlaying) pauseAlbum();
        else playTrack(activeCity || 'montreal');
      });
    }
    if (seekWrap) {
      seekWrap.addEventListener('click', function (e) {
        if (!activeBuf) return;
        var rect = seekWrap.getBoundingClientRect();
        var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
        var target = ratio * activeBuf.duration;
        if (isPlaying) startBufAt(target);
        else { pausedOffset = target; updateAlbumTime(); }
      });
    }
    if (volSlider) {
      volSlider.addEventListener('input', function () {
        var v = Math.max(0, Math.min(1, Number(volSlider.value) / 100));
        if (_gainNode && _audioCtx) {
          try { _gainNode.gain.setTargetAtTime(v, _audioCtx.currentTime, 0.03); } catch (_) { _gainNode.gain.value = v; }
        }
      });
    }

    window.REMO_ANTHEM_ALBUM = {
      playTrack: playTrack,
      pause: pauseAlbum,
      isPlaying: function () { return isPlaying; },
      getActiveCity: function () { return activeCity; }
    };
  }

  function boot() {
    initSingleCityPlayer();
    initAlbumPlayer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
