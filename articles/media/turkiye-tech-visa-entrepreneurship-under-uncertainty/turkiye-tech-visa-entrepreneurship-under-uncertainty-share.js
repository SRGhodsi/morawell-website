/* MoraWell article-only sharing. No analytics. */
(() => {
  "use strict";
  const title = document.querySelector("h1").textContent.trim();
  const url = document.querySelector('link[rel="canonical"]').href;
  const share = document.getElementById("mw-share-native");
  const copy = document.getElementById("mw-copy-link");
  const status = document.getElementById("mw-share-status");
  if (!share || !copy || !status) return;
  async function copyLink() {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(url);
      else {
        const temporary = document.createElement("textarea");
        temporary.value = url;
        temporary.setAttribute("aria-hidden", "true");
        temporary.style.position = "fixed";
        temporary.style.opacity = "0";
        document.body.appendChild(temporary);
        temporary.select();
        const ok = document.execCommand("copy");
        temporary.remove();
        if (!ok) throw new Error("copy unavailable");
      }
      status.textContent = "Article link copied.";
    } catch (_) {
      status.textContent = "Copy unavailable. Use the article URL in the address bar.";
    }
  }
  copy.addEventListener("click", copyLink);
  share.addEventListener("click", async () => {
    if (typeof navigator.share === "function") {
      try { await navigator.share({title, url}); status.textContent = "Article shared."; }
      catch (e) { if (e && e.name !== "AbortError") await copyLink(); }
    } else await copyLink();
  });
})();
