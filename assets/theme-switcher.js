/* Güvenli Alan — Sıcak Defter (Light / Dark) & Tam Ekran Kontrolü */
(function () {
  const STORAGE_KEY = "guvenli_alan_mode";

  const VECTORS = {
    light: `
      <svg width="340" height="340" viewBox="0 0 340 340" fill="none" style="top:54px;right:-60px;">
        <path d="M40 280C100 170 190 120 300 70" stroke="#2D6A4F" stroke-width="2" stroke-opacity="0.22" stroke-linecap="round"/>
        <path d="M90 310C150 220 220 180 310 150" stroke="#C87D1A" stroke-width="1.8" stroke-opacity="0.2" stroke-linecap="round"/>
        <circle cx="245" cy="95" r="36" fill="#E8F3ED" fill-opacity="0.7"/>
        <circle cx="170" cy="210" r="14" fill="#FDF3E1"/>
      </svg>
      <svg width="300" height="260" viewBox="0 0 300 260" fill="none" style="bottom:-40px;left:-40px;">
        <path d="M10 190C80 120 150 140 240 60" stroke="#C04A3A" stroke-width="2" stroke-opacity="0.18" stroke-linecap="round"/>
        <circle cx="95" cy="185" r="46" fill="#FBECE9" fill-opacity="0.55"/>
      </svg>
    `,
    dark: `
      <svg width="420" height="260" viewBox="0 0 420 260" fill="none" style="top:44px;right:-40px;">
        <path d="M30 220C110 120 210 100 360 55" stroke="#5EC2B7" stroke-width="2" stroke-opacity="0.22" stroke-linecap="round"/>
        <path d="M80 240C160 150 250 135 385 110" stroke="#F4B886" stroke-width="1.6" stroke-opacity="0.16" stroke-linecap="round"/>
      </svg>
      <svg width="320" height="220" viewBox="0 0 320 220" fill="none" style="bottom:-30px;left:-30px;">
        <path d="M10 160C90 95 170 115 270 45" stroke="#7CC2EB" stroke-width="2" stroke-opacity="0.18" stroke-linecap="round"/>
      </svg>
    `
  };

  const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const ICON_MAX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>';
  const ICON_MIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>';

  function getSavedMode() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    return "light";
  }

  function applyMode(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}

    const bgLayer = document.getElementById("gaBgVectors");
    if (bgLayer) bgLayer.innerHTML = VECTORS[mode] || VECTORS.light;

    const modeBtn = document.getElementById("gaModeBtn");
    if (modeBtn) {
      modeBtn.innerHTML = mode === "dark"
        ? `${ICON_SUN}<span>Açık Mod</span>`
        : `${ICON_MOON}<span>Koyu Mod</span>`;
    }
  }

  function updateFsButton() {
    const fsBtn = document.getElementById("gaFsBtn");
    if (!fsBtn) return;
    const isFs = !!document.fullscreenElement;
    fsBtn.innerHTML = isFs
      ? `${ICON_MIN}<span>Tam Ekrandan Çık</span>`
      : `${ICON_MAX}<span>Tam Ekran</span>`;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  // Apply immediately
  const initialMode = getSavedMode();
  document.documentElement.setAttribute("data-theme", initialMode);

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("gaBgVectors")) {
      const bg = document.createElement("div");
      bg.id = "gaBgVectors";
      bg.className = "ga-bg-vectors";
      bg.setAttribute("aria-hidden", "true");
      document.body.prepend(bg);
    }

    const path = (window.location.pathname || "").toLowerCase();
    const isHomePage = path === "/" || path.endsWith("/") || path.endsWith("/index.html") || path.endsWith("index.html");

    if (isHomePage && !document.querySelector(".ga-utility-bar")) {
      const bar = document.createElement("div");
      bar.className = "ga-utility-bar";
      bar.innerHTML = `
        <button type="button" class="ga-util-btn" id="gaModeBtn" aria-label="Açık veya koyu mod değiştir"></button>
        <button type="button" class="ga-util-btn" id="gaFsBtn" aria-label="Tam ekran aç veya kapat"></button>
      `;
      document.body.insertBefore(bar, document.body.children[1] || null);

      document.getElementById("gaModeBtn").addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyMode(current === "dark" ? "light" : "dark");
      });

      document.getElementById("gaFsBtn").addEventListener("click", toggleFullscreen);
      document.addEventListener("fullscreenchange", updateFsButton);
    }

    applyMode(initialMode);
    updateFsButton();
  });
})();
