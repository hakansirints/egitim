/* ==========================================================================
   Güvenli Alan — 6 Custom Topic Vector Illustrations (Synced with Figma)
   ========================================================================== */
(function () {
  const VECTORS = {
    boundary: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="18" y="24" width="76" height="50" rx="14" fill="#E8F3ED" stroke="#2D6A4F" stroke-width="2.5"/>
      <path d="M40 48C46 55 56 55 62 48" stroke="#2D6A4F" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="44" cy="40" r="2.5" fill="#2D6A4F"/><circle cx="58" cy="40" r="2.5" fill="#2D6A4F"/>
      <line x1="120" y1="16" x2="120" y2="124" stroke="#C87D1A" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>
      <circle cx="120" cy="70" r="14" fill="#FDF3E1" stroke="#C87D1A" stroke-width="2.5"/>
      <path d="M115 70H125" stroke="#C87D1A" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="146" y="64" width="76" height="50" rx="14" fill="#FBECE9" stroke="#C04A3A" stroke-width="2.5"/>
      <path d="M174 82L194 98M194 82L174 98" stroke="#C04A3A" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,

    iceberg: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="12" y="62" width="216" height="68" rx="12" fill="#18435C"/>
      <polygon points="120,14 156,62 84,62" fill="#FFFFFF" stroke="#256B8A" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="120,14 156,62 126,62" fill="#D2EAF5"/>
      <polygon points="84,62 156,62 184,96 146,124 94,124 56,96" fill="#3B89AD" stroke="#7CC2EB" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="126,62 156,62 184,96 146,124 122,124" fill="#256B8A"/>
      <path d="M12 62C42 56 72 68 102 62C132 56 162 68 192 62C206 59 218 61 228 62" stroke="#7CC2EB" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    detective: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="96" cy="54" r="30" fill="#E8F3ED" fill-opacity="0.88" stroke="#2D6A4F" stroke-width="2.2"/>
      <circle cx="136" cy="54" r="30" fill="#FDF3E1" fill-opacity="0.88" stroke="#C87D1A" stroke-width="2.2"/>
      <circle cx="116" cy="86" r="30" fill="#FBECE9" fill-opacity="0.88" stroke="#C04A3A" stroke-width="2.2"/>
      <circle cx="116" cy="65" r="9" fill="#1F2421"/>
      <circle cx="176" cy="84" r="22" fill="#FFFFFF" fill-opacity="0.92" stroke="#1F2421" stroke-width="3"/>
      <line x1="192" y1="100" x2="210" y2="118" stroke="#1F2421" stroke-width="5" stroke-linecap="round"/>
      <circle cx="176" cy="84" r="8" fill="#C87D1A"/>
    </svg>`,

    shield: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M120 14L174 34V72C174 102 150 120 120 130C90 120 66 102 66 72V34L120 14Z" fill="#F2ECF8" stroke="#6B4E8E" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M98 72L113 87L144 54" stroke="#2D6A4F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="38" cy="48" r="14" fill="#E8F3ED" stroke="#2D6A4F" stroke-width="2"/>
      <circle cx="202" cy="48" r="14" fill="#E7F2F7" stroke="#256B8A" stroke-width="2"/>
      <circle cx="38" cy="96" r="14" fill="#FDF3E1" stroke="#C87D1A" stroke-width="2"/>
      <circle cx="202" cy="96" r="14" fill="#FBECE9" stroke="#C04A3A" stroke-width="2"/>
    </svg>`,

    "help-rings": `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="120" cy="70" r="56" fill="#FBECE9" fill-opacity="0.72" stroke="#C04A3A" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="120" cy="70" r="38" fill="#FDF3E1" fill-opacity="0.92" stroke="#C87D1A" stroke-width="2"/>
      <circle cx="120" cy="70" r="20" fill="#2D6A4F"/>
      <circle cx="120" cy="70" r="6" fill="#FFFFFF"/>
      <circle cx="64" cy="70" r="7" fill="#C04A3A"/><circle cx="176" cy="70" r="7" fill="#C04A3A"/>
      <circle cx="120" cy="32" r="6" fill="#C87D1A"/><circle cx="120" cy="108" r="6" fill="#C87D1A"/>
    </svg>`,

    cyber: `<svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="86" y="14" width="68" height="112" rx="14" fill="#FFFFFF" stroke="#1F2421" stroke-width="2.5"/>
      <rect x="94" y="28" width="52" height="78" rx="6" fill="#E7F2F7"/>
      <circle cx="120" cy="116" r="4" fill="#1F2421"/>
      <rect x="100" y="38" width="34" height="12" rx="6" fill="#2D6A4F"/>
      <rect x="106" y="56" width="34" height="12" rx="6" fill="#C87D1A"/>
      <path d="M162 46L194 58V78C194 94 180 105 162 110C144 105 130 94 130 78V58L162 46Z" fill="#2D6A4F" stroke="#FFFFFF" stroke-width="2.5"/>
      <path d="M152 78L159 85L173 70" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  function mountVectors() {
    document.querySelectorAll("[data-vector]").forEach((el) => {
      const key = el.getAttribute("data-vector");
      if (VECTORS[key]) el.innerHTML = VECTORS[key];
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountVectors);
  } else {
    mountVectors();
  }
})();
