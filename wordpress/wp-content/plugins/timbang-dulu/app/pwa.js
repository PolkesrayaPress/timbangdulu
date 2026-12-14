(function () {
  'use strict';
  let installPrompt = null;
  let registration = null;
  let reloadRequested = false;
  let updateDismissed = false;
  let lastCheck = 0;

  const embedded = new URLSearchParams(location.search).get('embed') === '1';
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installButton = () => document.getElementById('installApp');
  const updateBanner = () => document.getElementById('pwaUpdate');

  function refreshInstall() {
    const button = installButton();
    if (!button) return;
    button.hidden = embedded || standalone();
    if (!button.hidden) button.textContent = installPrompt ? 'Pasang aplikasi' : ios() ? 'Cara memasang di iPhone' : 'Cara memasang';
  }

  window.addEventListener('beforeinstallprompt', event => {
    if (embedded) return;
    event.preventDefault();
    installPrompt = event;
    refreshInstall();
  });
  window.addEventListener('appinstalled', () => { installPrompt = null; refreshInstall(); });

  function showUpdate() {
    if (!embedded && !updateDismissed && registration && registration.waiting && navigator.serviceWorker.controller) updateBanner().hidden = false;
  }

  function checkUpdate(force) {
    if (!registration || !navigator.onLine) return;
    const now = Date.now();
    if (!force && now - lastCheck < 60000) return;
    lastCheck = now;
    registration.update().then(showUpdate).catch(() => {});
  }

  function init() {
    const button = installButton();
    button.addEventListener('click', async () => {
      if (installPrompt) {
        const prompt = installPrompt;
        installPrompt = null;
        refreshInstall();
        try { await prompt.prompt(); await prompt.userChoice; } catch (_) {}
        return;
      }
      const help = document.getElementById('installHelp');
      help.open = true;
      help.scrollIntoView({behavior: 'smooth', block: 'center'});
    });
    refreshInstall();

    document.getElementById('laterUpdate').addEventListener('click', () => {
      updateDismissed = true;
      updateBanner().hidden = true;
    });
    document.getElementById('applyUpdate').addEventListener('click', () => {
      if (window.TimbangDuluQA && document.getElementById('sheetLabel').textContent !== 'SIMULASI ANGKA AWAL' &&
          !window.confirm('Isian yang belum disimpan dapat hilang. Simpan di browser atau cetak dahulu. Tetap muat versi baru?')) return;
      reloadRequested = true;
      updateBanner().hidden = true;
      if (registration && registration.waiting) registration.waiting.postMessage({type: 'SKIP_WAITING'});
      else location.reload();
    });

    if (!('serviceWorker' in navigator) || (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1')) return;
    const initiallyControlled = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloadRequested) location.reload();
      else if (initiallyControlled) showUpdate();
    });
    navigator.serviceWorker.register('./sw.js', {scope: './', updateViaCache: 'none'}).then(reg => {
      registration = reg;
      showUpdate();
      reg.addEventListener('updatefound', () => {
        const worker = reg.installing;
        if (worker) worker.addEventListener('statechange', () => { if (worker.state === 'installed') showUpdate(); });
      });
      window.setTimeout(() => checkUpdate(true), 2500);
    }).catch(() => {});

    window.addEventListener('online', () => checkUpdate(true));
    window.addEventListener('pageshow', () => { refreshInstall(); checkUpdate(false); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
