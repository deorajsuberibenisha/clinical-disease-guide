/* "Install app" button — always shown in the browser (hidden once the guide runs as an installed app).
   Chrome / Edge / Samsung Internet (Android, Windows, Mac, Chromebook, Linux): opens the browser's own install prompt.
   Everywhere else (iPhone/iPad, Mac Safari, Firefox, or before the browser is ready): shows step-by-step help for that device. */
(function () {
  const btn = document.getElementById("installBtn"), tip = document.getElementById("iosTip");
  if (!btn) return;
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (standalone || !/^https?:/.test(location.protocol)) return;
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const firefox = /Firefox|FxiOS/.test(ua);
  const edge = /Edg\//.test(ua);
  const samsung = /SamsungBrowser/.test(ua);
  const chromium = !firefox && (/Chrome|CriOS|Chromium/.test(ua) || edge);
  const macSafari = !ios && /Macintosh/.test(ua) && /Safari/.test(ua) && !chromium && !firefox;
  let deferred = null;
  btn.hidden = false;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; });
  addEventListener("appinstalled", () => { btn.hidden = true; deferred = null; if (tip) tip.hidden = true; });

  const SHARE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M12 15V3m0 0-4 4m4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  function help() {
    let title, steps, note = "The guide then opens in its own window from its own icon, and chapters you have opened work offline.";
    if (ios) {
      title = "Install on iPhone or iPad";
      steps = /CriOS|FxiOS|EdgiOS/.test(ua)
        ? ["Tap the <b>Share</b> button " + SHARE + " (in the address bar or the ⋯ menu).", "Choose <b>Add to Home Screen</b>, then <b>Add</b>.", "If you don't see it, open this page in <b>Safari</b> and do the same."]
        : ["Tap the <b>Share</b> button " + SHARE + " at the bottom (iPhone) or top (iPad) of Safari.", "Scroll down and choose <b>Add to Home Screen</b>.", "Tap <b>Add</b>."];
    } else if (android && firefox) {
      title = "Install on Android (Firefox)";
      steps = ["Tap the <b>⋮</b> menu.", "Choose <b>Install</b> or <b>Add to Home screen</b>.", "Confirm with <b>Add</b>."];
    } else if (android) {
      title = "Install on Android";
      steps = samsung
        ? ["Tap the <b>☰</b> menu at the bottom.", "Choose <b>Add page to</b> → <b>Home screen</b> (or tap the install icon in the address bar).", "Tap <b>Add</b>."]
        : ["Tap the <b>⋮</b> menu at the top right.", "Choose <b>Install app</b> (or <b>Add to Home screen</b> → <b>Install</b>).", "Tap <b>Install</b>."];
    } else if (macSafari) {
      title = "Install on Mac (Safari)";
      steps = ["In the menu bar choose <b>File</b> → <b>Add to Dock…</b> (or the Share button → <b>Add to Dock</b>).", "Click <b>Add</b>. The guide appears in your Dock and Launchpad."];
    } else if (firefox) {
      title = "Install on this computer";
      steps = ["Desktop Firefox can't install web apps.", "Open this page in <b>Chrome</b> or <b>Microsoft Edge</b>, then click <b>Install</b> again — or click the install icon <b>⊕</b> at the right end of the address bar."];
    } else if (chromium) {
      title = edge ? "Install on this computer (Edge)" : "Install on this computer";
      steps = edge
        ? ["Click the <b>App available</b> icon at the right end of the address bar, then <b>Install</b>.", "Or open the <b>⋯</b> menu → <b>Apps</b> → <b>Install this site as an app</b>."]
        : ["Click the install icon <b>⊕</b> at the right end of the address bar, then <b>Install</b>.", "Or open the <b>⋮</b> menu → <b>Cast, save and share</b> → <b>Install page as app…</b>"];
      note = "If the option is missing, reload the page once and try again. " + note;
    } else {
      title = "Install this guide";
      steps = ["Open this page in <b>Chrome</b>, <b>Edge</b> or (on iPhone/iPad) <b>Safari</b>.", "Use the browser menu: <b>Install app</b> / <b>Add to Home Screen</b>."];
    }
    return '<div class="ios-card"><b>' + title + "</b><ol>" + steps.map(s => "<li>" + s + "</li>").join("") + "</ol><p>" + note + '</p><button type="button" class="btn" data-close>Got it</button></div>';
  }
  if (tip) tip.setAttribute("aria-label", "How to install the guide");
  btn.addEventListener("click", async () => {
    if (deferred) {
      const d = deferred; deferred = null;
      d.prompt();
      const r = await d.userChoice.catch(() => null);
      if (r && r.outcome === "accepted") btn.hidden = true;
      return;
    }
    if (!tip) return;
    tip.innerHTML = help();
    tip.hidden = false;
  });
  tip?.addEventListener("click", e => { if (e.target.closest("[data-close]") || e.target === tip) tip.hidden = true; });
})();
