/* MoraWell article 03 sharing. No analytics. */
(function () {
  'use strict';
  const title = "Beyond Logic: What Sets Humans Apart from Machines?";
  const url = "https://morawell.com/articles/beyond-logic.html";
  const shareButton = document.getElementById('mw-share-native');
  const copyButton = document.getElementById('mw-copy-link');
  const status = document.getElementById('mw-share-status');
  if (!shareButton || !copyButton || !status) return;
  function updateStatus(message) { status.textContent = message; }
  async function copyLink() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const temporary = document.createElement('textarea');
        temporary.value = url;
        temporary.style.position = 'fixed';
        temporary.style.opacity = '0';
        document.body.appendChild(temporary);
        try { temporary.select(); if (!document.execCommand('copy')) throw new Error('Copy unavailable'); }
        finally { temporary.remove(); copyButton.focus(); }
      }
      updateStatus('Article link copied.');
    } catch (_error) {
      updateStatus('Copy unavailable. Share this URL: ' + url);
    }
  }
  copyButton.addEventListener('click', copyLink);
  shareButton.addEventListener('click', async function () {
    if (typeof navigator.share === 'function') {
      try { await navigator.share({title, url}); updateStatus('Article shared.'); }
      catch (error) { if (!error || error.name !== 'AbortError') await copyLink(); }
    } else { await copyLink(); }
  });
})();
