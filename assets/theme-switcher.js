/* Güvenli Alan — 3'lü Tasarım Düzeni Seçici & Vektör Zemin Motoru */
(function () {
  const STORAGE_KEY = "guvenli_alan_theme";
  const THEMES = [
    { id: "defter", name: "Sıcak Defter", swatch: "#2D6A4F" },
    { id: "zine", name: "Gençlik Zine", swatch: "#E1523D" },
    { id: "gece", name: "Sakin Gece", swatch: "#5EC2B7" }
  ];

  const VECTORS = {
    defter: `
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
    zine: `
      <svg width="260" height="260" viewBox="0 0 260 260" fill="none" style="top:64px;right:18px;">
        <rect x="160" y="24" width="46" height="46" rx="8" fill="#FEF3C7" stroke="#141414" stroke-width="2" opacity="0.55"/>
        <circle cx="215" cy="110" r="22" fill="#DBEAFE" stroke="#141414" stroke-width="2" opacity="0.55"/>
        <polygon points="145,105 168,148 122,148" fill="#FEE2E2" stroke="#141414" stroke-width="2" opacity="0.55"/>
      </svg>
      <svg width="220" height="200" viewBox="0 0 220 200" fill="none" style="bottom:16px;left:16px;">
        <circle cx="52" cy="145" r="30" fill="#DCFCE7" stroke="#141414" stroke-width="2" opacity="0.5"/>
        <rect x="96" y="130" width="34" height="34" rx="6" fill="#EDE9FE" stroke="#141414" stroke-width="2" opacity="0.5"/>
      </svg>
    `,
    gece: `
      <svg width="520" height="240" viewBox="0 0 520 240" fill="none" style="top:40px;right:-40px;">
        <path d="M20 170C120 90 220 90 320 150C400 200 460 180 510 110" stroke="#5EC2B7" stroke-width="2" stroke-opacity="0.22" stroke-linecap="round"/>
        <path d="M40 120C140 40 240 40 340 100C420 150 470 130 515 70" stroke="#F4B886" stroke-width="1.6" stroke-opacity="0.16" stroke-linecap="round"/>
      </svg>
      <svg width="460" height="220" viewBox="0 0 460 220" fill="none" style="bottom:-20px;left:-30px;">
        <path d="M10 150C110 80 210 110 310 170C370 205 420 190 455 130" stroke="#7CC2EB" stroke-width="2" stroke-opacity="0.18" stroke-linecap="round"/>
      </svg>
    `
  };

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (THEMES.some(t => t.id === saved)) return saved;
    } catch (e) {}
    return "defter";
  }

  function applyTheme(id) {
    document.documentElement.setAttribute("data-theme", id);
    try { localStorage.setItem(STORAGE_KEY, id); } catch (e) {}
    document.querySelectorAll(".ga-theme-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.themeId === id);
    });
    const bgLayer = document.getElementById("gaBgVectors");
    if (bgLayer) bgLayer.innerHTML = VECTORS[id] || VECTORS.defter;
  }

  // Apply immediately before paint
  const initial = getSavedTheme();
  document.documentElement.setAttribute("data-theme", initial);

  document.addEventListener("DOMContentLoaded", () => {
    // 1. Insert decorative SVG background container
    if (!document.getElementById("gaBgVectors")) {
      const bg = document.createElement("div");
      bg.id = "gaBgVectors";
      bg.className = "ga-bg-vectors";
      bg.setAttribute("aria-hidden", "true");
      document.body.prepend(bg);
    }

    // 2. Insert slim top theme switcher bar ONLY on homepage (index.html or root /)
    const path = (window.location.pathname || "").toLowerCase();
    const isHomePage = path === "/" || path.endsWith("/") || path.endsWith("/index.html") || path.endsWith("index.html");

    if (isHomePage && !document.querySelector(".ga-theme-bar")) {
      const bar = document.createElement("div");
      bar.className = "ga-theme-bar";
      bar.innerHTML = `
        <span class="ga-theme-label">Tasarım Düzeni:</span>
        <div class="ga-theme-pills" role="group" aria-label="Tasarım düzeni seç">
          ${THEMES.map(t => `
            <button type="button" class="ga-theme-btn" data-theme-id="${t.id}">
              <span class="ga-swatch" style="background:${t.swatch};"></span>
              <span>${t.name}</span>
            </button>
          `).join("")}
        </div>
      `;
      bar.querySelectorAll(".ga-theme-btn").forEach(btn => {
        btn.addEventListener("click", () => applyTheme(btn.dataset.themeId));
      });
      document.body.insertBefore(bar, document.body.children[1] || null);
    }

    applyTheme(initial);
  });
})();
