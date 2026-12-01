/* REMO World — Lightweight PWA Registration & Discreet 1-Tap Install Pill for Landing Pages */
(function () {
  if (typeof window === 'undefined' || window.self !== window.top) return;
  if (!/^https?:$/i.test(window.location.protocol)) return;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
    });
  }

  var deferredPrompt = null;
  var isFr = (document.documentElement.lang || '').toLowerCase().indexOf('fr') === 0;

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function mountInstallPill() {
    if (!deferredPrompt || isStandalone() || document.getElementById('remoSeoPwaInstallBtn')) return;
    var nav = document.querySelector('.top-links');
    if (!nav) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'remoSeoPwaInstallBtn';
    btn.className = 'pill';
    btn.style.cssText = 'cursor:pointer;border-color:rgba(52,211,153,0.55);color:#6ee7b7;background:rgba(16,185,129,0.14);';
    btn.textContent = isFr ? '📱 Installer' : '📱 Install App';
    btn.onclick = function () {
      if (!deferredPrompt) return;
      var p = deferredPrompt;
      deferredPrompt = null;
      p.prompt();
      p.userChoice.then(function () {
        btn.remove();
      }).catch(function () {
        btn.remove();
      });
    };
    var launch = nav.querySelector('.pill.gold');
    if (launch && launch.parentNode === nav) nav.insertBefore(btn, launch);
    else nav.appendChild(btn);
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    mountInstallPill();
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    var btn = document.getElementById('remoSeoPwaInstallBtn');
    if (btn) btn.remove();
  });
})();
