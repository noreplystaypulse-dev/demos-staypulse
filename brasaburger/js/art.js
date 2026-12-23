/* Brasa Burger · ilustrações para itens sem foto (porções, bebidas, sobremesas, combos)
   Traço amarelo da marca sobre fundo escuro, no mesmo estilo dos ícones do storyboard. */
(function () {
  const Y = '#FFC107', W = '#F5EFE6', O = '#FF8A1F';
  const S = `fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const fundo = id => `<defs>
    <radialGradient id="g${id}" cx="50%" cy="58%" r="70%"><stop offset="0" stop-color="#3A2A18"/><stop offset=".55" stop-color="#1E1915"/><stop offset="1" stop-color="#121110"/></radialGradient>
    <linearGradient id="a${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD34D"/><stop offset="1" stop-color="#E08A00"/></linearGradient>
    <radialGradient id="l${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFB547" stop-opacity=".35"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>
  </defs><rect width="600" height="400" fill="url(#g${id})"/><ellipse cx="300" cy="212" rx="250" ry="150" fill="url(#l${id})"/>
  <ellipse cx="300" cy="338" rx="190" ry="20" fill="#000" opacity=".45"/>`;

  const burger = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" ${S} stroke="${Y}" stroke-width="7">
    <path d="M-80 -8c0-48 36-74 80-74s80 26 80 74z" fill="url(#a$)" fill-opacity=".18"/>
    <path d="M-30 -48h.1M0 -58h.1M28 -46h.1M-52 -26h.1M52 -28h.1" stroke="${W}" stroke-width="9"/>
    <path d="M-92 10c20 14 40-8 60 4s40-10 62 2 40-8 62 2" stroke="${O}"/>
    <rect x="-86" y="22" width="172" height="26" rx="13" fill="#5A2E14" stroke="${W}" stroke-width="6"/>
    <path d="M-80 60h160c0 26-30 36-80 36s-80-10-80-36z" fill="url(#a$)" fill-opacity=".18"/></g>`;
  const fries = (x, y, s, chs) => `<g transform="translate(${x} ${y}) scale(${s})" ${S} stroke-width="7">
    <path d="M-48 -70l-8-60M-22 -72l-4-74M4 -72l4-70M30 -70l10-62M-34 -72l-22-50M18 -72l24-54" stroke="${Y}" stroke-width="12"/>
    ${chs ? `<path d="M-62 -70c18-16 30 6 46-6s30 8 46-4 26 6 34 2" stroke="${O}" stroke-width="12"/><path d="M-20 -86h.1M14 -90h.1M36 -82h.1" stroke="#C0392B" stroke-width="12"/>` : ''}
    <path d="M-66 -70h132l-16 120h-100z" fill="#C8102E" fill-opacity=".25" stroke="${W}"/>
    <path d="M-30 -20c0 18 60 18 60 0" stroke="${Y}"/><circle cx="0" cy="8" r="10" stroke="${Y}"/></g>`;
  const can = (x, y, s, cor) => `<g transform="translate(${x} ${y}) scale(${s})" ${S} stroke-width="7">
    <rect x="-44" y="-96" width="88" height="170" rx="18" fill="${cor || '#B3121D'}" fill-opacity=".35" stroke="${W}"/>
    <path d="M-44 -70h88M-44 50h88" stroke="${W}"/><path d="M-20 -110h40" stroke="${W}"/>
    <path d="M-24 -20c10-16 38-16 48 0s-38 34-48 0" stroke="${Y}"/><path d="M30 -60l6 6M22 10l8 4" stroke="${W}" stroke-width="5" opacity=".7"/></g>`;
  const cup = (x, y, s, liq, top) => `<g transform="translate(${x} ${y}) scale(${s})" ${S} stroke-width="7">
    ${top === 'shake' ? `<path d="M-56 -76c0-40 112-40 112 0" fill="${W}" fill-opacity=".9" stroke="${W}"/><circle cx="0" cy="-116" r="12" fill="#C8102E" stroke="#C8102E"/>` : ''}
    <path d="M10 -150l-12 70" stroke="${Y}" stroke-width="9"/>
    <path d="M-60 -76h120l-14 156h-92z" fill="${liq}" fill-opacity=".55" stroke="${W}"/>
    <path d="M-64 -84h128" stroke="${W}" stroke-width="9"/>
    ${top === 'juice' ? `<circle cx="52" cy="-86" r="26" fill="${Y}" fill-opacity=".3" stroke="${Y}"/><path d="M52 -112v52M26 -86h52" stroke="${Y}" stroke-width="4"/>` : ''}
    <path d="M-34 -40h.1M-12 10h.1M20 -24h.1" stroke="${W}" stroke-width="9" opacity=".7"/></g>`;

  const peca = {
    fries: () => fries(300, 250, 1.25),
    friesc: () => fries(300, 250, 1.25, true),
    rings: () => `<g ${S} stroke-width="8">${[[220, 230], [300, 200], [380, 236], [262, 288], [344, 292]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${58 - i * 2}" ry="${40 - i}" stroke="${Y}" fill="url(#a$)" fill-opacity=".14" transform="rotate(${i * 17 - 20} ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="${26}" ry="${16}" stroke="${W}" stroke-width="5" transform="rotate(${i * 17 - 20} ${x} ${y})"/>`).join('')}<path d="M440 300c22-4 34 10 26 26" stroke="${O}"/></g>`,
    nuggets: () => `<g ${S} stroke-width="7"><ellipse cx="300" cy="300" rx="170" ry="34" stroke="${W}"/>${[[220, 258], [292, 244], [366, 260], [250, 214], [334, 208], [300, 280]].map(([x, y], i) => `<path d="M${x - 36} ${y}c-6-24 16-40 40-36s42 18 32 38-20 24-40 22-28-6-32-24z" fill="url(#a$)" fill-opacity=".25" stroke="${Y}"/>`).join('')}<path d="M470 262c0-24 40-24 40 0v30h-40z" fill="#8B2F12" fill-opacity=".5" stroke="${O}"/></g>`,
    can: () => can(300, 230, 1.15),
    juice: () => cup(300, 248, 1.05, '#FF9A1F', 'juice'),
    shake: () => cup(300, 262, 1, '#B07A55', 'shake'),
    water: () => `<g ${S} stroke-width="7"><path d="M266 96h68v26c30 16 40 34 40 60v150c0 12-10 20-22 20H248c-12 0-22-8-22-20V182c0-26 10-44 40-60z" fill="#7CC4EE" fill-opacity=".22" stroke="${W}"/><path d="M226 210h148M226 300h148" stroke="${Y}"/><path d="M262 82h76" stroke="${Y}" stroke-width="12"/></g>`,
    brownie: () => `<g ${S} stroke-width="7"><ellipse cx="300" cy="300" rx="170" ry="38" stroke="${W}"/><path d="M200 240l40-46h150l-30 46z" fill="#5A2E14" fill-opacity=".8" stroke="${Y}"/><path d="M200 240v50h160v-50M360 240l30-46v46l-30 50" fill="#3E1F0E" stroke="${Y}"/><path d="M306 190c-24-6-30-44 0-56 30-12 60 14 46 42-6 12-24 18-46 14z" fill="${W}" fill-opacity=".9" stroke="${W}"/><path d="M230 200c20 10 40-4 60 6" stroke="${O}"/></g>`,
    petit: () => `<g ${S} stroke-width="7"><ellipse cx="300" cy="304" rx="170" ry="36" stroke="${W}"/><path d="M226 292c0-70 24-104 70-104s70 34 70 104z" fill="#3E1F0E" stroke="${Y}"/><path d="M296 250c10 20 6 42-14 50 30 6 52-6 58-20" fill="#5A2E14" stroke="${O}"/><circle cx="410" cy="270" r="34" fill="${W}" fill-opacity=".9" stroke="${W}"/><path d="M384 244c10-16 40-16 52 0" stroke="${Y}"/></g>`,
    cookie: () => `<g ${S} stroke-width="7"><circle cx="300" cy="228" r="110" fill="url(#a$)" fill-opacity=".22" stroke="${Y}"/><path d="M262 180h.1M330 172h.1M300 230h.1M248 252h.1M348 248h.1M292 290h.1M352 204h.1" stroke="#3E1F0E" stroke-width="22"/><path d="M380 160c16 10 26 26 28 44" stroke="${W}" opacity=".5"/></g>`,
    combo: () => burger(220, 250, .95) + fries(390, 262, .85) + can(495, 258, .62),
    combo2: () => burger(220, 236, .78) + burger(220, 300, .62).replace('scale(0.62)', 'scale(0.62)') + fries(390, 262, .85, true) + can(495, 258, .62, '#0B5E2A'),
    casal: () => burger(170, 230, .7) + burger(310, 230, .7) + fries(430, 268, .62) + can(500, 270, .48) + can(545, 274, .44, '#0B5E2A')
  };

  let n = 0;
  function svg(nome) {
    const id = 'r' + (++n);
    const corpo = (peca[nome] ? peca[nome]() : peca.combo()).replace(/url\(#a\$\)/g, `url(#a${id})`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" role="img">${fundo(id)}${corpo}</svg>`;
  }
  const cache = {};
  /* data: URL para usar em <img> (mesmo comportamento das fotos: object-fit, FLIP etc.) */
  function url(nome) {
    return cache[nome] || (cache[nome] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(nome)));
  }
  window.BrasaArt = { svg, url };
})();
