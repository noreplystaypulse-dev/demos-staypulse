/* Bela Hotel · cena editorial em camadas (ilustração conceitual, sem fotos reais)
   Três camadas para parallax: céu (back), hotel + piscina (mid) e vegetação (front).
   A luz muda pelo atributo data-t do container: "day" | "dusk" | "night" (cores em variáveis CSS animáveis). */
(function () {
  const VB = '0 0 1600 1000';
  const rnd = (s => () => { s = (s * 9301 + 49297) % 233280; return s / 233280; })(11);

  function sky() {
    let stars = '';
    for (let i = 0; i < 70; i++) stars += `<circle cx="${(rnd() * 1600).toFixed(0)}" cy="${(rnd() * 420).toFixed(0)}" r="${(rnd() * 1.4 + .4).toFixed(1)}"/>`;
    return `<svg viewBox="${VB}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset=".55" style="stop-color:var(--sky2)"/><stop offset="1" style="stop-color:var(--sky3)"/></linearGradient>
      <radialGradient id="sunG"><stop offset="0" stop-color="#FFF3D6"/><stop offset=".35" style="stop-color:var(--sun)"/><stop offset="1" style="stop-color:var(--sun)" stop-opacity="0"/></radialGradient></defs>
      <rect width="1600" height="1000" fill="url(#skyG)"/>
      <g class="sc-stars" fill="#FFFFFF">${stars}</g>
      <g class="sc-sun"><circle cx="1210" cy="300" r="190" fill="url(#sunG)"/><circle cx="1210" cy="300" r="46" fill="#FFF4DC" opacity=".95"/></g>
      <g class="sc-moon"><circle cx="1150" cy="300" r="26" fill="#F3EEDF"/><circle cx="1162" cy="291" r="24" style="fill:var(--sky1)"/></g>
      <g class="sc-cloud" opacity=".55"><ellipse cx="420" cy="260" rx="190" ry="26" style="fill:var(--cloud)"/><ellipse cx="520" cy="240" rx="120" ry="22" style="fill:var(--cloud)"/><ellipse cx="1320" cy="180" rx="160" ry="20" style="fill:var(--cloud)"/></g>
    </svg>`;
  }

  function cidade() {
    let s = '', x = -20;
    while (x < 1640) {
      const w = 40 + rnd() * 70, h = 70 + rnd() * 150, y = 640 - h;
      s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/>`;
      for (let wy = y + 12; wy < 620; wy += 16) for (let wx = x + 8; wx < x + w - 8; wx += 12) if (rnd() > .78) s += `<rect class="cl" x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="5" height="7"/>`;
      x += w + 4 + rnd() * 10;
    }
    return s;
  }

  function hotel() {
    const X = 360, W = 880, top = 190, fl = 6, fh = 64, base = top + fl * fh; // base = 574
    let s = `<g id="bldShape">`;
    // torre lateral em terracota
    s += `<rect x="${X + W - 250}" y="${top - 70}" width="250" height="${base - top + 70 + 90}" style="fill:var(--wall2)"/>`;
    for (let i = 0; i < 8; i++) s += `<rect x="${X + W - 250 + 20}" y="${top - 50 + i * 64}" width="210" height="36" rx="2" class="w"/>`;
    // corpo principal
    s += `<rect x="${X}" y="${top}" width="${W - 250}" height="${base - top + 90}" style="fill:var(--wall)"/>`;
    for (let f = 0; f < fl; f++) {
      const y = top + f * fh;
      for (let c = 0; c < 10; c++) s += `<rect x="${X + 16 + c * 61}" y="${y + 14}" width="50" height="40" class="w"/>`;
      s += `<rect x="${X - 14}" y="${y + 54}" width="${W - 250 + 28}" height="10" style="fill:var(--slab)"/>`;
      for (let c = 0; c < 11; c++) s += `<rect x="${X + 10 + c * 61}" y="${y + 10}" width="4" height="44" style="fill:var(--wood)"/>`;
      // floreiras com plantas pendentes
      for (let p = 0; p < 2; p++) { const px = X + 70 + p * 300 + (f % 2) * 120;
        s += `<path d="M${px} ${y + 54} q8 -16 22 -10 q10 -14 24 -2 q14 -8 20 10 v6 q-6 14 -10 22 q-4 -12 -8 -8 q-6 18 -12 4 q-6 12 -10 -2 q-8 10 -12 -6z" style="fill:var(--leaf)"/>`; }
    }
    // pergolado e plantas no topo
    s += `<rect x="${X}" y="${top - 16}" width="${W - 250}" height="16" style="fill:var(--slab)"/>`;
    for (let i = 0; i < 16; i++) s += `<rect x="${X + 20 + i * 40}" y="${top - 60}" width="6" height="44" style="fill:var(--wood)"/>`;
    s += `<rect x="${X + 10}" y="${top - 64}" width="${W - 270}" height="6" style="fill:var(--wood)"/>`;
    s += `<path d="M${X + 40} ${top - 16} q30 -60 70 -20 q30 -50 70 0 q40 -40 70 0z M${X + 460} ${top - 16} q30 -50 60 -16 q30 -44 66 0z" style="fill:var(--leaf)"/>`;
    // térreo / lobby
    s += `<rect x="${X}" y="${base}" width="${W - 250}" height="90" style="fill:var(--wall)"/>`;
    s += `<rect x="${X + 40}" y="${base + 14}" width="${W - 330}" height="76" class="w lobby"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${X + 40 + i * 69}" y="${base + 14}" width="3" height="76" style="fill:var(--wood)"/>`;
    s += `<rect x="${X + 180}" y="${base}" width="270" height="12" style="fill:var(--slab)"/>`;
    s += `<text x="${X + 315}" y="${base - 10}" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-size="34" style="fill:var(--sign)">Bela Hotel</text>`;
    s += `</g>`;
    return { svg: s, base: base + 90 };
  }

  function mid() {
    const H = hotel(), deck = H.base; // 664
    let ripples = '';
    for (let i = 0; i < 26; i++) { const y = deck + 30 + rnd() * 170, x = 300 + rnd() * 1000, w = 40 + rnd() * 140;
      ripples += `<rect class="rp" x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="2" rx="1" style="animation-delay:${(rnd() * -6).toFixed(2)}s"/>`; }
    let pl = ''; for (let i = 0; i < 6; i++) pl += `<circle class="pl" cx="${360 + i * 160}" cy="${deck + 48}" r="5"/>`;
    return `<svg viewBox="${VB}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="watG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--water1)"/><stop offset="1" style="stop-color:var(--water2)"/></linearGradient>
        <filter id="refl" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.4"/></filter>
        <clipPath id="poolClip"><rect x="250" y="${deck + 12}" width="1100" height="200"/></clipPath>
      </defs>
      <g class="sc-city" style="fill:var(--city)">${cidade()}</g>
      <path d="M0 650 q80 -40 160 -10 q60 -50 140 -8 q80 -30 160 6 L460 680 H0z M1180 660 q70 -50 150 -14 q80 -40 150 4 q60 -20 120 6 V700 H1180z" style="fill:var(--tree)"/>
      <g transform="translate(800 ${deck}) scale(.56) translate(-800 -${deck})">${H.svg}</g>
      <rect x="0" y="${deck}" width="1600" height="14" style="fill:var(--deck)"/>
      <rect x="250" y="${deck + 12}" width="1100" height="200" fill="url(#watG)"/>
      <g clip-path="url(#poolClip)" class="sc-refl"><g transform="translate(0 ${deck * 2 + 22}) scale(1 -1)" filter="url(#refl)" opacity=".42"><g transform="translate(800 ${deck}) scale(.56) translate(-800 -${deck})"><use href="#bldShape"/></g></g></g>
      <g clip-path="url(#poolClip)" class="sc-rip" fill="#FFFFFF">${ripples}</g>
      <g class="sc-pl">${pl}</g>
      <rect x="0" y="${deck + 212}" width="1600" height="200" style="fill:var(--deck)"/>
      <rect x="0" y="${deck + 212}" width="1600" height="6" style="fill:var(--slab)" opacity=".6"/>
    </svg>`;
  }

  function flor(x, y, s, rot) {
    let p = `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">`;
    for (let i = 0; i < 5; i++) p += `<path d="M0 0 C-14 -20 -8 -42 0 -46 C8 -42 14 -20 0 0Z" transform="rotate(${i * 72})" style="fill:var(--flower)"/>`;
    return p + `<circle r="5" fill="#F7D36B"/></g>`;
  }
  function palmeira(x, y, s, flip) {
    let f = '';
    for (let i = 0; i < 7; i++) { const a = -150 + i * 32;
      f += `<path d="M0 0 C40 -10 110 0 170 40 C110 20 50 16 0 8Z" transform="rotate(${a})" style="fill:var(--palm)"/>`; }
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-6 0 C-2 120 -20 260 -10 420 H12 C6 260 18 120 8 0Z" style="fill:var(--trunk)"/>${f}</g>`;
  }
  function front() {
    let fl = '';
    for (let i = 0; i < 14; i++) fl += flor(30 + rnd() * 220, 760 + rnd() * 200, .5 + rnd() * .5, rnd() * 90);
    for (let i = 0; i < 12; i++) fl += flor(1380 + rnd() * 220, 740 + rnd() * 220, .5 + rnd() * .5, rnd() * 90);
    return `<svg viewBox="${VB}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      ${palmeira(150, 580, 1.25, false)}${palmeira(1480, 560, 1.35, true)}${palmeira(1330, 640, .9, false)}
      <path d="M-40 1000 V760 q60 -70 140 -40 q40 -60 120 -20 q70 -30 110 40 q40 40 20 260z" style="fill:var(--leaf2)"/>
      <path d="M1640 1000 V740 q-60 -70 -150 -30 q-50 -50 -120 -10 q-70 -20 -100 50 q-30 60 -10 250z" style="fill:var(--leaf2)"/>
      <g class="sc-fl">${fl}</g>
      <g style="fill:var(--chair)"><path d="M560 930 l120 -10 l60 -60 l14 6 l-56 64 v34 h-12 v-26 l-114 10 v20 h-12z"/><path d="M880 930 l120 -10 l60 -60 l14 6 l-56 64 v34 h-12 v-26 l-114 10 v20 h-12z"/></g>
      <g class="sc-lamp"><circle cx="460" cy="900" r="70" fill="url(#lampG)"/><circle cx="1150" cy="900" r="70" fill="url(#lampG)"/></g>
      <defs><radialGradient id="lampG"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".9"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient></defs>
      <rect x="456" y="880" width="8" height="70" style="fill:var(--trunk)"/><rect x="1146" y="880" width="8" height="70" style="fill:var(--trunk)"/>
    </svg>`;
  }

  function mount(el) {
    el.innerHTML = `<div class="sc-l sc-back">${sky()}</div><div class="sc-l sc-mid">${mid()}</div><div class="sc-l sc-front">${front()}</div><div class="sc-glow"></div><div class="sc-grain"></div><div class="sc-vig"></div>`;
    return el;
  }
  /* acende as janelas em ordem aleatória */
  function luzes(el, on, ms) {
    const ws = [...el.querySelectorAll('.sc-mid .w, .sc-mid .cl')];
    ws.forEach(w => w.classList.remove('on'));
    if (!on) return [];
    const ts = [], ord = ws.map(w => [Math.random(), w]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    ord.forEach((w, i) => { if (Math.random() < (w.classList.contains('cl') ? .55 : .82) || w.classList.contains('lobby')) ts.push(setTimeout(() => w.classList.add('on'), (ms || 1400) * i / ord.length)); });
    return ts;
  }
  window.BelaScene = { mount, luzes };
})();
