/**
 * Generates an authentic vintage cinema poster SVG data URI as a fallback
 * when external poster images are unavailable or blocked.
 */
export function getVintagePosterFallback(title = 'Classic Cinema', year = '1950') {
  const safeTitle = String(title).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeYear = String(year).replace(/&/g, '&amp;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#24201C"/>
        <stop offset="50%" stop-color="#171513"/>
        <stop offset="100%" stop-color="#2E1916"/>
      </linearGradient>
    </defs>
    <rect width="500" height="750" fill="url(#bg)"/>
    <rect x="20" y="20" width="460" height="710" fill="none" stroke="#C5A46D" stroke-width="2" opacity="0.65"/>
    <rect x="30" y="30" width="440" height="690" fill="none" stroke="#C5A46D" stroke-width="1" opacity="0.35"/>
    <circle cx="250" cy="250" r="95" fill="none" stroke="#C5A46D" stroke-width="2" opacity="0.4"/>
    <circle cx="250" cy="250" r="78" fill="none" stroke="#C5A46D" stroke-width="1" stroke-dasharray="8 6" opacity="0.5"/>
    <text x="250" y="245" text-anchor="middle" fill="#C5A46D" font-family="Georgia, serif" font-size="18" letter-spacing="6">RETROFLIX</text>
    <text x="250" y="275" text-anchor="middle" fill="#A69B89" font-family="Georgia, serif" font-size="13" letter-spacing="4">ARCHIVE EDITION</text>
    <text x="250" y="450" text-anchor="middle" fill="#F2EBDD" font-family="Georgia, serif" font-size="28" font-weight="bold">${safeTitle.slice(0, 26)}</text>
    <text x="250" y="495" text-anchor="middle" fill="#C5A46D" font-family="Georgia, serif" font-size="20" letter-spacing="4">${safeYear}</text>
    <line x1="120" y1="535" x2="380" y2="535" stroke="#C5A46D" stroke-width="1" opacity="0.4"/>
    <text x="250" y="665" text-anchor="middle" fill="#A69B89" font-family="sans-serif" font-size="12" letter-spacing="3">RESTORED 4K MASTER</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
