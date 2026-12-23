/* Bela Hotel · ilustrações conceituais em SVG (geradas no navegador, sem fotos reais)
   Para um hotel real, estas ilustrações são trocadas pelas fotos do cliente (painel → Quartos → Fotos). */
(function () {
  const VIEWS = [
    { id: 'quarto', nome: 'Quarto' }, { id: 'detalhe', nome: 'Detalhe' },
    { id: 'banho', nome: 'Banheiro' }, { id: 'vista', nome: 'Vista' }
  ];
  const CEU = {
    manha: ['#CFE3EE', '#F3ECE0', '#FFFFFF'], tarde: ['#E8D9C0', '#F7EBD6', '#FFF8EC'], por: ['#F3B48C', '#C98A8E', '#6C5B7B']
  };
  const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b);
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  let n = 0;

  function cidade(x, y, w, h, cor, luz) {
    let s = '', cx = x; const r = (i => () => { i = (i * 9301 + 49297) % 233280; return i / 233280; })(7);
    while (cx < x + w) { const bw = 18 + r() * 34, bh = h * (0.35 + r() * 0.6);
      s += `<rect x="${cx.toFixed(1)}" y="${(y + h - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${cor}"/>`;
      if (luz) for (let wy = y + h - bh + 8; wy < y + h - 6; wy += 12) for (let wx = cx + 5; wx < cx + bw - 6; wx += 9) if (r() > .55) s += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="4" height="5" fill="#FFD98A" opacity=".85"/>`;
      cx += bw + 3; }
    return s;
  }
  function janela(id, x, y, w, h, luz, urbano) {
    const c = CEU[luz] || CEU.manha;
    return `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient></defs>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#${id}s)"/>
      ${luz === 'por' ? `<circle cx="${x + w * .7}" cy="${y + h * .62}" r="${w * .09}" fill="#FFD7A0" opacity=".9"/>` : `<circle cx="${x + w * .75}" cy="${y + h * .25}" r="${w * .07}" fill="#FFF6DC" opacity=".9"/>`}
      ${urbano ? cidade(x + 4, y + h * .45, w - 8, h * .55 - 4, luz === 'por' ? '#4D4459' : '#AFB9BF', luz === 'por') : `<path d="M${x} ${y + h * .78} q${w * .25} -${h * .18} ${w * .5} -${h * .06} t${w * .5} -${h * .04} V${y + h} H${x}Z" fill="#9DB48C"/><path d="M${x} ${y + h * .88} q${w * .3} -${h * .12} ${w} -${h * .08} V${y + h} H${x}Z" fill="#7F9A70"/>`}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="#FFFFFF" stroke-width="10"/>
      <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="#FFFFFF" stroke-width="6"/>`;
  }
  function piso(T, y) {
    let s = `<rect x="0" y="${y}" width="800" height="${560 - y}" fill="${T.piso}"/>`;
    for (let i = 0; i < 9; i++) { const yy = y + 12 + i * i * 2.6; s += `<line x1="0" y1="${yy}" x2="800" y2="${yy}" stroke="${mix(T.piso, '#000000', .12)}" stroke-width="1" opacity=".5"/>`; }
    return s;
  }
  function luzAmb(id, T) {
    return `<defs><radialGradient id="${id}g" cx=".18" cy=".3" r=".9"><stop offset="0" stop-color="#FFF8E8" stop-opacity=".55"/><stop offset="1" stop-color="#FFF8E8" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE2A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE2A8" stop-opacity="0"/></radialGradient></defs>`;
  }
  function abajur(id, x, y) {
    return `<circle cx="${x}" cy="${y - 34}" r="46" fill="url(#${id}l)"/><rect x="${x - 3}" y="${y - 30}" width="6" height="30" fill="#5C5248"/><path d="M${x - 20} ${y - 30} L${x - 13} ${y - 58} H${x + 13} L${x + 20} ${y - 30}Z" fill="#F4E6CC"/>`;
  }
  function planta(x, y, s) {
    s = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 L-16 -44 H16 L22 0Z" fill="#CDBBA6"/>
      <path d="M0 -44 C-40 -70 -44 -120 -10 -150 C-6 -110 -4 -80 0 -44Z" fill="#6E8B5B"/><path d="M0 -44 C34 -66 46 -116 16 -146 C10 -104 6 -78 0 -44Z" fill="#5C7A4C"/>
      <path d="M0 -44 C-10 -90 4 -130 0 -170 C14 -130 12 -84 0 -44Z" fill="#7E9C68"/></g>`;
  }
  function cama(T, x, w, y, king) {
    const dark = mix(T.acento, '#2A2420', .25), cab = mix(T.parede, '#6A5A4C', .28);
    let s = `<rect x="${x - 20}" y="${y - 150}" width="${w + 40}" height="160" rx="14" fill="${cab}"/>`;
    s += `<rect x="${x - 14}" y="${y - 140}" width="${w + 28}" height="140" rx="10" fill="${mix(cab, '#FFFFFF', .12)}"/>`;
    s += `<path d="M${x - 30} ${y} H${x + w + 30} L${x + w + 52} ${y + 92} H${x - 52}Z" fill="#FBFAF7"/>`;
    s += `<path d="M${x - 46} ${y + 70} H${x + w + 46} L${x + w + 52} ${y + 92} H${x - 52}Z" fill="${mix('#FBFAF7', '#000000', .06)}"/>`;
    s += `<path d="M${x - 40} ${y + 38} H${x + w + 40} L${x + w + 46} ${y + 62} H${x - 46}Z" fill="${T.acento}"/>`;
    s += `<rect x="${x - 52}" y="${y + 92}" width="${w + 104}" height="18" rx="4" fill="${dark}"/>`;
    const np = king ? 3 : 2, pw = (w - 20) / np;
    for (let i = 0; i < np; i++) s += `<rect x="${x + 10 + i * pw + 4}" y="${y - 34}" width="${pw - 8}" height="40" rx="14" fill="#FFFFFF" stroke="${mix('#FFFFFF', '#000000', .08)}"/>`;
    s += `<rect x="${x + w / 2 - 50}" y="${y - 22}" width="100" height="30" rx="12" fill="${mix(T.acento, '#FFFFFF', .45)}"/>`;
    return s;
  }
  function quadro(T, x, y, w, h) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#FFFFFF" stroke="${mix(T.parede, '#000000', .2)}" stroke-width="3"/>
      <circle cx="${x + w * .38}" cy="${y + h * .55}" r="${h * .26}" fill="${mix(T.acento, '#FFFFFF', .3)}"/><rect x="${x + w * .5}" y="${y + h * .3}" width="${w * .3}" height="${h * .45}" fill="${mix(T.parede, '#000000', .25)}" opacity=".6"/>`;
  }

  function quarto(q, id) {
    const T = q.tema, king = /king/i.test(q.camas), urb = /cidade|terra/i.test(q.vista);
    let s = luzAmb(id, T) + `<rect width="800" height="560" fill="${T.parede}"/>` + piso(T, 390);
    s += `<rect x="0" y="380" width="800" height="12" fill="${mix(T.parede, '#000000', .1)}"/>`;
    s += janela(id, 46, 70, 190, 250, T.luz, urb);
    s += `<path d="M30 56 H86 V350 Q60 340 30 350Z" fill="${mix(T.acento, '#FFFFFF', .55)}"/><path d="M196 56 H252 V350 Q226 340 196 350Z" fill="${mix(T.acento, '#FFFFFF', .55)}"/><rect x="24" y="50" width="236" height="8" rx="4" fill="#6A5D52"/>`;
    s += quadro(T, 418, 92, 170, 96);
    s += `<ellipse cx="500" cy="500" rx="300" ry="44" fill="${mix(T.acento, T.piso, .6)}" opacity=".55"/>`;
    const w = king ? 300 : 250; s += cama(T, 500 - w / 2, w, 352, king);
    s += `<rect x="${500 - w / 2 - 96}" y="330" width="60" height="64" rx="6" fill="${mix(T.piso, '#3A2F27', .35)}"/>` + abajur(id, 500 - w / 2 - 66, 330);
    s += `<rect x="${500 + w / 2 + 36}" y="330" width="60" height="64" rx="6" fill="${mix(T.piso, '#3A2F27', .35)}"/>` + abajur(id, 500 + w / 2 + 66, 330);
    if (q.cap >= 4) s += `<rect x="690" y="300" width="96" height="120" rx="10" fill="${mix(T.parede, '#6A5A4C', .2)}"/><rect x="684" y="388" width="110" height="40" rx="8" fill="#FBFAF7"/><rect x="684" y="400" width="110" height="14" fill="${T.acento}"/>`;
    else s += planta(735, 470, 1);
    s += `<rect width="800" height="560" fill="url(#${id}g)"/>`;
    return s;
  }
  function detalhe(q, id) {
    const T = q.tema;
    let s = luzAmb(id, T) + `<rect width="800" height="560" fill="${T.parede}"/>` + piso(T, 420);
    if (q.plano === 'familia') {
      s += janela(id, 300, 60, 200, 220, T.luz, false);
      [120, 520].forEach(x => { s += cama(T, x, 160, 360, false); });
      s += `<rect x="370" y="330" width="60" height="70" rx="6" fill="${mix(T.piso, '#3A2F27', .35)}"/>` + abajur(id, 400, 330);
      s += `<g transform="translate(560 470)"><rect x="0" y="0" width="70" height="40" rx="10" fill="${mix(T.acento, '#FFFFFF', .5)}"/><circle cx="18" cy="-8" r="12" fill="#F2C5A0"/><circle cx="52" cy="-8" r="12" fill="#BFD3E6"/></g>`;
    } else if (q.plano === 'loft') {
      s = luzAmb(id, T) + janela(id, 0, 0, 800, 380, 'por', true);
      s += `<rect x="0" y="330" width="800" height="230" fill="${mix(T.piso, '#5A4A3E', .2)}"/>`;
      for (let x = 0; x < 800; x += 40) s += `<line x1="${x}" y1="330" x2="${x - 60}" y2="560" stroke="${mix(T.piso, '#000000', .25)}" opacity=".4"/>`;
      s += `<rect x="0" y="300" width="800" height="12" fill="#FFFFFF" opacity=".85"/>`; for (let x = 20; x < 800; x += 46) s += `<rect x="${x}" y="300" width="4" height="40" fill="#FFFFFF" opacity=".85"/>`;
      s += `<g transform="translate(250 470)"><rect x="-70" y="-40" width="140" height="40" rx="14" fill="#F6EFE6"/><rect x="-70" y="-80" width="30" height="80" rx="10" fill="#F6EFE6"/><rect x="40" y="-80" width="30" height="80" rx="10" fill="#F6EFE6"/><rect x="-60" y="-52" width="120" height="16" rx="8" fill="${T.acento}"/></g>`;
      s += `<g transform="translate(470 470)"><ellipse cx="0" cy="-40" rx="56" ry="14" fill="#E8DDCF"/><rect x="-4" y="-40" width="8" height="40" fill="#6A5D52"/><rect x="-16" y="-62" width="12" height="18" rx="3" fill="#FFFFFF"/><circle cx="20" cy="-52" r="8" fill="#E5A07C"/></g>`;
      s += planta(640, 520, 1.2) + planta(110, 530, .9);
      return s + `<rect width="800" height="560" fill="url(#${id}g)" opacity=".6"/>`;
    } else if (q.plano === 'acessivel') {
      s += janela(id, 500, 70, 220, 250, T.luz, false);
      s += `<rect x="60" y="300" width="300" height="20" rx="6" fill="${mix(T.piso, '#3A2F27', .3)}"/><rect x="70" y="320" width="10" height="110" fill="${mix(T.piso, '#3A2F27', .3)}"/><rect x="340" y="320" width="10" height="110" fill="${mix(T.piso, '#3A2F27', .3)}"/>`;
      s += `<g transform="translate(210 430)" fill="none" stroke="#3E5563" stroke-width="10" stroke-linecap="round"><circle cx="0" cy="-30" r="58"/><path d="M-40 -150 V-60 H30 L50 0"/></g><circle cx="168" cy="250" r="16" fill="#3E5563"/>`;
      s += `<rect x="40" y="180" width="340" height="10" rx="5" fill="#9AA7AF"/><text x="210" y="168" font-family="sans-serif" font-size="18" fill="#3E5563" text-anchor="middle">circulação livre de 1,50 m</text>`;
    } else {
      s += janela(id, 470, 60, 260, 270, T.luz, true);
      s += `<rect x="70" y="300" width="380" height="18" rx="6" fill="${mix(T.piso, '#3A2F27', .3)}"/><rect x="86" y="318" width="12" height="120" fill="${mix(T.piso, '#3A2F27', .4)}"/><rect x="422" y="318" width="12" height="120" fill="${mix(T.piso, '#3A2F27', .4)}"/>`;
      s += `<path d="M170 300 L190 236 H300 L320 300Z" fill="#2E2B28"/><rect x="196" y="242" width="98" height="52" fill="#8FB3C7"/><rect x="150" y="296" width="190" height="6" rx="3" fill="#3A3633"/>`;
      s += `<rect x="360" y="270" width="26" height="30" rx="4" fill="#FFFFFF"/><path d="M386 278 q12 4 0 14" fill="none" stroke="#FFFFFF" stroke-width="4"/><path d="M366 262 q4 -10 0 -18 M376 262 q4 -10 0 -18" stroke="#B8A898" stroke-width="2" fill="none"/>`;
      s += abajur(id, 110, 300);
      s += `<g transform="translate(260 450)"><rect x="-60" y="-70" width="120" height="16" rx="8" fill="${T.acento}"/><rect x="-54" y="-150" width="108" height="86" rx="18" fill="${mix(T.acento, '#FFFFFF', .2)}"/><rect x="-4" y="-56" width="8" height="40" fill="#3A3633"/><path d="M-40 0 L0 -16 L40 0" stroke="#3A3633" stroke-width="6" fill="none"/></g>`;
    }
    return s + `<rect width="800" height="560" fill="url(#${id}g)"/>`;
  }
  function banho(q, id) {
    const T = q.tema, tile = mix(T.parede, '#FFFFFF', .45);
    let s = luzAmb(id, T) + `<rect width="800" height="560" fill="${tile}"/>`;
    for (let y = 0; y < 430; y += 40) s += `<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="${mix(tile, '#000000', .07)}"/>`;
    for (let x = 0; x < 800; x += 80) s += `<line x1="${x}" y1="0" x2="${x}" y2="430" stroke="${mix(tile, '#000000', .07)}"/>`;
    s += `<rect x="0" y="430" width="800" height="130" fill="${mix(T.piso, '#7A7A7A', .5)}"/>`;
    s += `<rect x="70" y="90" width="230" height="190" rx="100" fill="#DCE6EA" stroke="${mix(T.acento, '#000000', .2)}" stroke-width="6"/><rect x="84" y="104" width="202" height="162" rx="88" fill="#EEF4F6"/>`;
    s += `<rect x="40" y="300" width="290" height="40" rx="8" fill="${mix(T.piso, '#3A2F27', .25)}"/><rect x="60" y="340" width="250" height="90" rx="8" fill="${mix(T.piso, '#3A2F27', .4)}"/><ellipse cx="185" cy="306" rx="70" ry="10" fill="#FFFFFF"/><rect x="180" y="270" width="10" height="30" rx="4" fill="#9AA0A3"/>`;
    s += `<rect x="440" y="40" width="300" height="390" rx="6" fill="#E9F2F5" opacity=".7" stroke="#CFDDE2" stroke-width="4"/><circle cx="600" cy="90" r="34" fill="#C7CED1"/>`;
    for (let i = 0; i < 14; i++) s += `<line x1="${580 + (i % 7) * 7}" y1="${130 + Math.floor(i / 7) * 14}" x2="${560 + (i % 7) * 10}" y2="${330}" stroke="#BFD8E2" stroke-width="2" opacity=".6"/>`;
    if (q.plano === 'acessivel') s += `<rect x="470" y="250" width="200" height="10" rx="5" fill="#9AA7AF"/><rect x="470" y="300" width="90" height="16" rx="4" fill="#F2EFEA"/><rect x="480" y="316" width="8" height="60" fill="#9AA7AF"/><rect x="545" y="316" width="8" height="60" fill="#9AA7AF"/>`;
    s += `<rect x="350" y="330" width="44" height="100" rx="6" fill="${T.acento}" opacity=".85"/><rect x="356" y="318" width="32" height="14" rx="4" fill="#FFFFFF"/>`;
    s += planta(400, 300, .6);
    return s + `<rect width="800" height="560" fill="url(#${id}g)" opacity=".7"/>`;
  }
  function vista(q, id) {
    const T = q.tema, urb = !/jardim/i.test(q.vista);
    let s = luzAmb(id, T) + `<rect width="800" height="560" fill="${mix(T.parede, '#000000', .06)}"/>`;
    s += janela(id, 90, 50, 620, 400, q.plano === 'loft' ? 'por' : (T.luz === 'manha' ? 'tarde' : T.luz), urb);
    s += `<rect x="70" y="450" width="660" height="22" rx="6" fill="#FFFFFF"/><rect x="0" y="472" width="800" height="88" fill="${T.piso}"/>`;
    s += `<g transform="translate(560 452)"><rect x="-6" y="-26" width="30" height="26" rx="4" fill="#FFFFFF"/><circle cx="-30" cy="-10" r="10" fill="${T.acento}"/></g>`;
    s += `<path d="M40 30 H140 V470 Q100 455 40 470Z" fill="${mix(T.acento, '#FFFFFF', .55)}" opacity=".95"/><path d="M660 30 H760 V470 Q720 455 660 470Z" fill="${mix(T.acento, '#FFFFFF', .55)}" opacity=".95"/>`;
    return s;
  }

  function roomSVG(q, view, opt) {
    opt = opt || {};
    const id = 'r' + (++n);
    const f = { quarto, detalhe, banho, vista }[view] || quarto;
    return `<svg viewBox="0 0 800 560" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${q.nome} · ilustração conceitual (${view})" class="${opt.cls || ''}">${f(q, id)}</svg>`;
  }

  /* planta esquemática: proporção pela área, zonas por tipo de quarto */
  function planSVG(q) {
    const W = 560, H = 380, a = Math.max(14, +q.area || 20), ratio = q.plano === 'loft' ? 1.7 : 1.35;
    const w = Math.min(W - 60, Math.sqrt(a * ratio) * 62), h = Math.min(H - 80, w / ratio), x = (W - w) / 2, y = 40;
    const c = '#2B2824', soft = '#EDE8E1', ac = q.tema.acento;
    let s = `<rect width="${W}" height="${H}" fill="#FAF8F5"/>`;
    for (let i = 0; i < W; i += 20) s += `<line x1="${i}" y1="0" x2="${i}" y2="${H}" stroke="#EEEAE4"/>`;
    for (let i = 0; i < H; i += 20) s += `<line x1="0" y1="${i}" x2="${W}" y2="${i}" stroke="#EEEAE4"/>`;
    if (q.plano === 'loft') s += `<rect x="${x + w * .66}" y="${y}" width="${w * .34}" height="${h}" fill="#EEF3EA" stroke="${c}" stroke-dasharray="6 5" stroke-width="2"/><text x="${x + w * .83}" y="${y + h / 2}" font-size="13" text-anchor="middle" fill="#5C6B55" font-family="sans-serif">Terraço</text>`;
    const rw = q.plano === 'loft' ? w * .66 : w;
    s += `<rect x="${x}" y="${y}" width="${rw}" height="${h}" fill="#FFFFFF" stroke="${c}" stroke-width="6"/>`;
    s += `<line x1="${x + rw * .25}" y1="${y}" x2="${x + rw * .75}" y2="${y}" stroke="#9CC3D5" stroke-width="6"/><line x1="${x + rw * .25}" y1="${y + 4}" x2="${x + rw * .75}" y2="${y + 4}" stroke="#FFFFFF" stroke-width="2"/>`;
    const bw = rw * .34, bh = h * .42, bx = x, by = y + h - bh;
    s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${soft}" stroke="${c}" stroke-width="3"/>`;
    s += `<rect x="${bx + 6}" y="${by + 6}" width="${bw * .42}" height="${bh * .45}" fill="none" stroke="#7FA6B8" stroke-width="2"/><text x="${bx + 6 + bw * .21}" y="${by + 6 + bh * .27}" font-size="10" text-anchor="middle" fill="#557887" font-family="sans-serif">ducha</text>`;
    s += `<ellipse cx="${bx + bw * .78}" cy="${by + bh * .3}" rx="10" ry="13" fill="#FFFFFF" stroke="${c}" stroke-width="2"/><rect x="${bx + bw * .5}" y="${by + bh - 22}" width="${bw * .42}" height="16" rx="3" fill="#FFFFFF" stroke="${c}" stroke-width="2"/>`;
    const dx = bx + bw + 8; s += `<path d="M${dx} ${y + h} A40 40 0 0 1 ${dx + 40} ${y + h - 40}" fill="none" stroke="${c}" stroke-width="2"/><line x1="${dx + 40}" y1="${y + h}" x2="${dx + 40}" y2="${y + h - 40}" stroke="${c}" stroke-width="2"/>`;
    s += `<text x="${dx + 20}" y="${y + h + 18}" font-size="11" text-anchor="middle" fill="#6B6760" font-family="sans-serif">entrada</text>`;
    const king = /king/i.test(q.camas), bedW = (king ? 0.34 : 0.3) * rw, bedH = h * .42, bedX = x + rw * .5 - bedW / 2 + rw * .08, bedY = y + 14;
    const bed = (X, Y, Wd, Hd) => `<rect x="${X}" y="${Y}" width="${Wd}" height="${Hd}" rx="6" fill="${ac}" opacity=".16" stroke="${c}" stroke-width="2"/><rect x="${X + 6}" y="${Y + 6}" width="${Wd / 2 - 9}" height="14" rx="4" fill="#FFFFFF" stroke="${c}"/><rect x="${X + Wd / 2 + 3}" y="${Y + 6}" width="${Wd / 2 - 9}" height="14" rx="4" fill="#FFFFFF" stroke="${c}"/>`;
    if (q.plano === 'familia') { s += bed(x + rw * .4, bedY, rw * .28, bedH); s += bed(x + rw * .76, bedY, rw * .18, bedH * .9); s += bed(x + rw * .76, bedY + bedH + 10, rw * .18, bedH * .9); }
    else s += bed(bedX, bedY, bedW, bedH);
    if ((q.amen || []).includes('mesa')) s += `<rect x="${x + rw - 22 - rw * .12}" y="${y + h * .6}" width="${rw * .12}" height="${h * .3}" rx="3" fill="#F3EDE5" stroke="${c}" stroke-width="2"/><text x="${x + rw - 22 - rw * .06}" y="${y + h * .6 - 6}" font-size="10" text-anchor="middle" fill="#6B6760" font-family="sans-serif">mesa</text>`;
    if ((q.amen || []).includes('sofa')) s += `<rect x="${x + rw * .45}" y="${y + h * .74}" width="${rw * .26}" height="${h * .16}" rx="8" fill="#F3EDE5" stroke="${c}" stroke-width="2"/><text x="${x + rw * .58}" y="${y + h * .74 - 6}" font-size="10" text-anchor="middle" fill="#6B6760" font-family="sans-serif">sofá-cama</text>`;
    if (q.plano === 'acessivel') s += `<circle cx="${x + rw * .62}" cy="${y + h * .72}" r="${Math.min(h * .2, 46)}" fill="none" stroke="#5E7A8A" stroke-dasharray="4 4" stroke-width="2"/><text x="${x + rw * .62}" y="${y + h * .72 + 4}" font-size="10" text-anchor="middle" fill="#3E5563" font-family="sans-serif">giro 1,50 m</text>`;
    s += `<text x="${W / 2}" y="${H - 14}" font-size="13" text-anchor="middle" fill="#2B2824" font-family="sans-serif">${q.area} m² · planta esquemática, fora de escala</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planta esquemática de ${q.nome}">${s}</svg>`;
  }

  window.BelaArt = { VIEWS, roomSVG, planSVG };
})();
