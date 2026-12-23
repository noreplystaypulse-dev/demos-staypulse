/* Bela Hotel · motor de reserva, catálogo, comparador, favoritos, extras e WhatsApp (DEMO) */
(() => {
const S = window.BelaStore, A = window.BelaArt, M = window.BelaMotion, F = window.BelaFotos, $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let DB = S.load();
const C = () => DB.config;
const fmtD = s => s ? S.parse(s).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '—';
const fmtDs = s => s ? S.parse(s).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }).replace(/\./g, '') : '—';
const add = (s, n) => { const d = S.parse(s); d.setDate(d.getDate() + n); return S.iso(d); };
const hoje = S.iso(new Date());
let FAV = new Set(); try { FAV = new Set(JSON.parse(localStorage.getItem('belahotel-fav') || '[]')); } catch (e) {}
const st = { ci: add(hoje, 14), co: add(hoje, 16), ad: 2, cr: 0, tar: 'direta', q: '', f: new Set(), sort: 'preco', soFav: false, cmp: [], cur: null, ex: new Set(), img: 0 };
const ICO = {
  area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 18V8M21 18v-5a3 3 0 0 0-3-3H8v5"/><path d="M3 15h18"/><circle cx="6" cy="11.5" r="1.5"/></svg>',
  ppl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m5 12 5 5L20 7"/></svg>',
  wa: '<svg class="wa" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a14 14 0 0 1 20 0"/><circle cx="12" cy="19" r="1"/></svg>',
  mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  cal: '<svg class="fi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
};
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('show'), 2200); }
const wnum = () => String(C().whatsapp || C().whatsappDemo).replace(/\D/g, '');
const waLink = m => 'https://wa.me/' + wnum() + '?text=' + encodeURIComponent(m);
const gLabel = () => `${st.ad} adulto${st.ad > 1 ? 's' : ''}${st.cr ? ` · ${st.cr} criança${st.cr > 1 ? 's' : ''}` : ''}`;
function setWa() { document.querySelectorAll('.js-wa').forEach(a => { a.href = waLink('Olá, Bela Hotel! Vim pelo site e gostaria de falar com a recepção.'); a.target = '_blank'; a.rel = 'noopener'; }); }
setWa();

/* ===== abertura e cena ===== */
let heroP = 0;
const scene = BelaScene.mount($('scene'));
M.letras($('hTitle'));
let skipIntro = M.intro(scene, () => dockUpd());
$('skip').onclick = () => skipIntro();
$('replay').onclick = () => { closeAll(); skipIntro = M.intro(scene, () => dockUpd()); syncLight('night'); };
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('is-intro')) skipIntro(); });
function syncLight(t) { document.querySelectorAll('.lightsw button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); }
document.querySelector('.lightsw').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const t = b.dataset.t;
  scene.dataset.t = t; syncLight(t);
};
M.heroScroll($('heroWrap'), $('stage'), p => {
  heroP = p;
  $('hFoot').style.pointerEvents = p > .25 ? 'none' : '';
  document.querySelector('.lightsw').style.pointerEvents = p > .2 ? 'none' : '';
  dockUpd();
});
function dockUpd() {
  const pastHero = $('heroWrap').getBoundingClientRect().bottom < innerHeight * .6;
  const show = document.body.classList.contains('intro-done') && (heroP > .22 || pastHero) && !document.querySelector('.sheet.open');
  $('dock').classList.toggle('show', show);
  document.body.classList.toggle('docked', show);
  if (!show && $('dock').classList.contains('open')) dockClose();
  $('top').classList.toggle('solid', $('heroWrap').getBoundingClientRect().bottom < 80);
}
addEventListener('scroll', dockUpd, { passive: true });

/* ===== barra de reserva + doca ===== */
function fillTar() { $('tarSel').innerHTML = DB.tarifas.map(t => `<option value="${t.id}">${esc(t.nome)}</option>`).join(''); $('tarSel').value = st.tar; }
fillTar();
$('ci').min = hoje; $('ci').value = st.ci; $('co').value = st.co; $('co').min = add(st.ci, 1);
$('gBtn').onclick = e => { e.stopPropagation(); const o = $('gPop').classList.toggle('open'); $('gBtn').setAttribute('aria-expanded', o); };
document.addEventListener('click', e => {
  if (!e.target.closest('#gFld')) { $('gPop').classList.remove('open'); $('gBtn').setAttribute('aria-expanded', 'false'); }
  if ($('dock').classList.contains('open') && !e.target.closest('#dock')) dockClose();
});
function guests(k, d) { st[k] = Math.max(k === 'ad' ? 1 : 0, Math.min(k === 'ad' ? 8 : 6, st[k] + d)); $('adN').textContent = st.ad; $('crN').textContent = st.cr; $('gBtn').textContent = gLabel(); render(); }
$('gPop').addEventListener('click', e => { const b = e.target.closest('button[data-g]'); if (!b) return; e.stopPropagation(); guests(b.dataset.g, +b.dataset.d); });
$('ci').onchange = () => { st.ci = $('ci').value || st.ci; if (!st.co || st.co <= st.ci) { st.co = add(st.ci, 1); $('co').value = st.co; } $('co').min = add(st.ci, 1); render(); };
$('co').onchange = () => { const v = $('co').value; if (v && v > st.ci) st.co = v; else { $('co').value = st.co; toast('O check-out precisa ser depois do check-in'); } render(); };
$('tarSel').onchange = () => { st.tar = $('tarSel').value; render(); };
$('goBtn').onclick = () => { dockClose(); $('quartos').scrollIntoView({ behavior: M.RM ? 'auto' : 'smooth' }); };
function dockOpen() { $('dockPanel').appendChild($('bk')); $('dock').classList.add('open'); }
function dockClose() { if ($('bk').parentNode !== $('bkHome')) $('bkHome').appendChild($('bk')); $('dock').classList.remove('open'); }
$('dockEdit').onclick = e => { e.stopPropagation(); $('dock').classList.contains('open') ? dockClose() : dockOpen(); };
$('dockTx').onclick = e => { e.stopPropagation(); $('dock').classList.contains('open') ? dockClose() : dockOpen(); };
$('dockGo').onclick = () => dockClose();

/* ===== filtros ===== */
const FILT = [['mesa', 'Mesa de trabalho'], ['varanda', 'Terraço'], ['acessivel', 'Acessível'], ['sofa', 'Sofá-cama'], ['cafeteira', 'Cafeteira'], ['berco', 'Berço']];
$('fchips').innerHTML = FILT.map(([k, n]) => `<button class="chip" data-f="${k}" aria-pressed="false">${n}</button>`).join('') + `<button class="chip" data-f="cabe" aria-pressed="false">Só os que cabem o grupo</button>`;
$('fchips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; const k = b.dataset.f; st.f.has(k) ? st.f.delete(k) : st.f.add(k); b.classList.toggle('on'); b.setAttribute('aria-pressed', st.f.has(k)); render(); };
let qT; $('q').oninput = () => { clearTimeout(qT); qT = setTimeout(() => { st.q = $('q').value.trim().toLowerCase(); render(); }, 160); };
$('sort').onchange = () => { st.sort = $('sort').value; render(); };
$('favOnly').onclick = () => { st.soFav = !st.soFav; $('favOnly').classList.toggle('on', st.soFav); $('favOnly').setAttribute('aria-pressed', st.soFav); render(); };
$('clearF').onclick = () => { st.f.clear(); st.q = ''; st.soFav = false; $('q').value = ''; $('favOnly').classList.remove('on'); document.querySelectorAll('#fchips .chip').forEach(c => c.classList.remove('on')); render(); };

/* ===== dados de cada quarto ===== */
/* fotos reais do painel substituem as conceituais; sem nenhuma foto, usa as ilustrações; a planta vem sempre por último */
function vistas(q) {
  const reais = (q.fotos || []).map((src, i) => ({ k: 'img', src, thumb: src, nome: i ? 'Foto ' + (i + 1) : 'Capa' }));
  const base = reais.length ? reais : (F.of(q) || A.VIEWS.map(v => ({ k: 'svg', v: v.id, nome: v.nome, conc: true })));
  return base.concat([{ k: 'plan', nome: 'Planta' }]);
}
function vHTML(q, it, th) { return it.k === 'img' ? `<img src="${esc(th ? it.thumb || it.src : it.src)}" alt="${esc(q.nome)} · ${esc(it.nome)}" loading="lazy" decoding="async">` : it.k === 'plan' ? A.planSVG(q) : A.roomSVG(q, it.v); }
function capaHTML(q) { const c = F.capa(q); return c ? `<img src="${esc(c.thumb || c.src)}" alt="" loading="lazy">` : A.roomSVG(q, 'quarto'); }
const isConc = q => !(q.fotos && q.fotos.length);
function cot(q, tar, ex) { return S.cotar(DB, q, st.ci, st.co, st.ad, st.cr, tar || st.tar, ex ? [...ex] : []); }
function status(q) {
  const c = cot(q);
  if (c.indisponivel) return { k: 'no', t: 'Esgotado nessas datas' };
  if (st.ad + st.cr > q.cap) return { k: 'no', t: `Até ${q.cap} hóspedes` };
  if (q.unidades <= 2) return { k: 'low', t: 'Poucas unidades' };
  return { k: 'ok', t: 'Disponível' };
}
function lista() {
  let L = DB.quartos.filter(q => q.ativo);
  if (st.q) L = L.filter(q => [q.nome, q.resumo, q.camas, q.vista, ...(q.perfil || []), ...(q.amen || []).map(a => S.AMEN[a])].join(' ').toLowerCase().includes(st.q));
  st.f.forEach(k => { L = k === 'cabe' ? L.filter(q => st.ad + st.cr <= q.cap) : L.filter(q => (q.amen || []).includes(k)); });
  if (st.soFav) L = L.filter(q => FAV.has(q.id));
  const P = q => cot(q).porNoite;
  L.sort((a, b) => st.sort === 'area' ? b.area - a.area : st.sort === 'cap' ? b.cap - a.cap : P(a) - P(b));
  return L;
}

/* ===== cartões (criados uma vez, atualizados no lugar) ===== */
const CARDS = new Map();
function setLayer(stage, i, curtain) {
  const ls = stage.querySelectorAll('.lyr'); if (!ls[i]) return;
  const go = () => ls.forEach((l, j) => l.classList.toggle('on', j === i));
  curtain ? M.troca(stage, go) : go();
}
function buildCard(q) {
  const V = vistas(q), el = document.createElement('article');
  el.className = 'rm'; el.dataset.id = q.id; el.dataset.sel = 0;
  el.innerHTML = `<div class="rm-info">
      <span class="rno"></span>
      <h3>${esc(q.nome)}</h3>
      <p class="rs">${esc(q.resumo)}</p>
      <div class="meta"><span>${ICO.area}${q.area} m²</span><span>${ICO.bed}${esc(q.camas)}</span><span>${ICO.ppl}até ${q.cap}</span><span>${ICO.wifi}Wi-Fi</span></div>
      <div class="price"><div class="pn"><span class="pv"></span> <small>/ noite</small></div><div class="tt"><span class="tn"></span><b class="tv"></b></div></div>
      <div class="r-act"><button class="btn b-ink" data-open>Ver detalhes</button><button class="btn b-terra" data-book>Reservar <span class="arr">→</span></button><button class="btn b-line cmpb" data-cmp aria-pressed="false">${ICO.mark}Comparar</button></div>
    </div>
    <div class="rm-media">
      <div class="rm-stage" data-open>${V.map((it, i) => `<div class="lyr${it.k === 'plan' ? ' plan' : ''}${i === 0 ? ' on' : ''}">${vHTML(q, it)}</div>`).join('')}
        <div class="r-badges"><span class="bdg"><i></i><span class="bt"></span></span></div>
        <button class="fav" data-fav aria-label="Salvar nos favoritos">${ICO.heart}</button>
        <span class="concept">${isConc(q) ? 'Imagem conceitual · DEMO' : 'Foto do hotel'}</span>
      </div>
      <div class="strip">${V.slice(0, 5).map((it, i) => `<button type="button" data-v="${i}" class="${i === 0 ? 'on' : ''}${it.k === 'plan' ? ' pl' : ''}" aria-label="${esc(it.nome)}">${vHTML(q, it, true)}<span>${esc(it.nome)}</span></button>`).join('')}</div>
    </div>`;
  const stage = el.querySelector('.rm-stage');
  el.querySelector('.strip').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; const i = +b.dataset.v; el.dataset.sel = i;
    el.querySelectorAll('.strip button').forEach(x => x.classList.toggle('on', x === b)); setLayer(stage, i, true); });
  el.addEventListener('click', e => {
    if (e.target.closest('[data-fav]')) { e.stopPropagation(); return togFav(q.id); }
    if (e.target.closest('[data-book]')) return openRoom(q.id, true);
    if (e.target.closest('[data-cmp]')) return togCmp(q.id);
    if (e.target.closest('[data-open]') && !e.target.closest('.strip')) return openRoom(q.id);
  });
  CARDS.set(q.id, el);
  return el;
}
function togCmp(id) {
  if (st.cmp.includes(id)) st.cmp = st.cmp.filter(x => x !== id);
  else { if (st.cmp.length >= 3) return toast('Compare até 3 quartos'); st.cmp.push(id); }
  CARDS.forEach((el, k) => { const b = el.querySelector('[data-cmp]'); b.classList.toggle('on', st.cmp.includes(k)); b.setAttribute('aria-pressed', st.cmp.includes(k)); });
  tray();
}
function updCard(el, q, i) {
  const c = cot(q), s = status(q), b = el.querySelector('.bdg');
  b.className = 'bdg ' + s.k; el.querySelector('.bt').textContent = s.t;
  el.classList.toggle('off', s.k === 'no');
  el.classList.toggle('alt', i % 2 === 1);
  el.querySelector(".rno").textContent = String(i + 1).padStart(2, '0');
  const f = el.querySelector('[data-fav]'); f.classList.toggle('on', FAV.has(q.id)); f.setAttribute('aria-label', FAV.has(q.id) ? 'Remover dos favoritos' : 'Salvar nos favoritos');
  M.num(el.querySelector('.pv'), c.porNoite);
  el.querySelector('.tn').textContent = `${c.noites} noite${c.noites > 1 ? 's' : ''}`;
  M.num(el.querySelector('.tv'), c.total);
  const bk = el.querySelector('[data-book]'); bk.classList.toggle('dis', s.k === 'no');
  const cb = el.querySelector('[data-cmp]'); cb.classList.toggle('on', st.cmp.includes(q.id)); cb.setAttribute('aria-pressed', st.cmp.includes(q.id));
}
function rebuildCards() { CARDS.forEach(el => el.remove()); CARDS.clear(); }

function render() {
  const ns = S.noites(st.ci, st.co).length, t = DB.tarifas.find(x => x.id === st.tar) || DB.tarifas[0];
  const disp = DB.quartos.filter(q => q.ativo && status(q).k !== 'no');
  const menor = disp.length ? Math.min(...disp.map(q => cot(q).total)) : 0;
  $('bkSum').innerHTML = `<span><b>${ns} noite${ns > 1 ? 's' : ''}</b> · ${fmtDs(st.ci)} → ${fmtDs(st.co)} · ${gLabel()}</span><span>${disp.length ? `Estadia a partir de <b id="sumP"></b> · ${esc(t.nome)}` : 'Sem quartos para esse grupo nessas datas'}</span>`;
  if ($('sumP')) { $('sumP').dataset.v = render.lastMin || menor; M.num($('sumP'), menor); }
  $('dockTx').innerHTML = `<b>${fmtDs(st.ci)} → ${fmtDs(st.co)}</b><span>${gLabel()} · ${esc(t.curto)}${disp.length ? ` · a partir de <span class="p" id="dockP"></span>` : ''}</span>`;
  if ($('dockP')) { $('dockP').dataset.v = render.lastMin || menor; M.num($('dockP'), menor); }
  render.lastMin = menor;
  const L = lista(), box = $('rooms');
  $('noRooms').hidden = !!L.length;
  $('favN').textContent = FAV.size ? `(${FAV.size})` : '';
  $('roomN').textContent = String(L.length).padStart(2, '0');
  const all = DB.quartos.map(q => CARDS.get(q.id) || buildCard(q));
  M.flip(all.filter(el => el.isConnected && !el.hidden), () => {
    const keep = new Set(L.map(q => q.id));
    DB.quartos.forEach(q => { const el = CARDS.get(q.id); if (!keep.has(q.id)) el.hidden = true; });
    L.forEach((q, i) => { const el = CARDS.get(q.id); el.hidden = false; box.appendChild(el); updCard(el, q, i); });
  });
  tray();
  if (st.cur) resv();
}
function togFav(id) {
  FAV.has(id) ? FAV.delete(id) : FAV.add(id);
  try { localStorage.setItem('belahotel-fav', JSON.stringify([...FAV])); } catch (e) {}
  toast(FAV.has(id) ? 'Salvo nos favoritos' : 'Removido dos favoritos'); render();
  if (st.cur === id) $('rmFav').classList.toggle('on', FAV.has(id));
}

/* ===== comparação ===== */
function tray() {
  $('tray').classList.toggle('show', st.cmp.length > 0 && !document.querySelector('.sheet.open'));
  $('trayTh').innerHTML = st.cmp.map(id => { const q = DB.quartos.find(x => x.id === id); return q ? `<span>${capaHTML(q)}</span>` : ''; }).join('');
  $('trayTx').textContent = st.cmp.length + (st.cmp.length > 1 ? ' quartos' : ' quarto');
  $('cmpGo').classList.toggle('dis', st.cmp.length < 2);
}
$('cmpClr').onclick = () => { st.cmp = []; render(); };
$('cmpGo').onclick = () => {
  const Q = st.cmp.map(id => DB.quartos.find(x => x.id === id)).filter(Boolean); if (Q.length < 2) return;
  const cs = Q.map(q => cot(q)), ok = cs.filter((c, i) => status(Q[i]).k !== 'no'), menor = ok.length ? Math.min(...ok.map(c => c.total)) : -1;
  const amen = [...new Set(Q.flatMap(q => q.amen))];
  const row = (k, f) => `<div class="k">${k}</div>` + Q.map((q, i) => `<div data-col="${i}">${f(q, i)}</div>`).join('');
  $('cmpBody').innerHTML = `<div class="cmp" style="--n:${Q.length}">
    <div></div>${Q.map((q, i) => `<div data-col="${i}" style="border:0"><div class="ci">${capaHTML(q)}</div><h4>${esc(q.nome)}</h4></div>`).join('')}
    ${row('Situação', q => { const s = status(q); return `<span class="bdg ${s.k}" style="background:var(--paper2)"><i></i>${s.t}</span>`; })}
    ${row('Por noite', (q, i) => `<b>${S.brl(cs[i].porNoite)}</b>`)}
    ${row(`Total (${cs[0].noites} noite${cs[0].noites > 1 ? 's' : ''})`, (q, i) => `<b class="${cs[i].total === menor ? 'best' : ''}">${S.brl(cs[i].total)}</b>${cs[i].total === menor ? '<br><small class="best">menor total</small>' : ''}`)}
    ${row('Área', q => q.area + ' m²')}${row('Camas', q => esc(q.camas))}${row('Hóspedes', q => 'até ' + q.cap)}${row('Vista', q => esc(q.vista))}
    ${amen.map(a => row(esc(S.AMEN[a]), q => q.amen.includes(a) ? '<span class="yes">✓</span>' : '<span class="no">—</span>')).join('')}
    <div class="k"></div>${Q.map((q, i) => `<div data-col="${i}" style="border:0"><button class="btn b-ink" data-cmpbook="${q.id}" style="width:100%">Escolher <span class="arr">→</span></button></div>`).join('')}
  </div><p class="muted" style="font-size:.8rem;margin:1rem 0 0">Valores de teste (DEMO), calculados para ${fmtD(st.ci)} a ${fmtD(st.co)}, ${gLabel()}, ${esc((DB.tarifas.find(t => t.id === st.tar) || {}).nome)}.</p>`;
  open('shCmp'); M.lado($('cmpPn'));
};
$('cmpBody').addEventListener('click', e => { const b = e.target.closest('[data-cmpbook]'); if (b) { close('shCmp', () => openRoom(b.dataset.cmpbook, true)); } });

/* ===== folhas ===== */
function open(id) { $(id).classList.add('open'); document.body.style.overflow = 'hidden'; dockUpd(); tray(); }
function close(id, then) {
  const sh = $(id); if (!sh.classList.contains('open')) return then && then();
  const done = () => { sh.classList.remove('open'); if (!document.querySelector('.sheet.open')) document.body.style.overflow = ''; if (id === 'shRoom') st.cur = null; dockUpd(); tray(); then && then(); };
  if (id === 'shRoom') { const el = CARDS.get(st.cur); M.fechar($('rmPn'), el && !el.hidden ? el.querySelector('.rm-stage') : null, done); }
  else M.lado($('cmpPn'), true, done);
}
function closeAll() { document.querySelectorAll('.sheet.open').forEach(s => { s.classList.remove('open'); }); document.body.style.overflow = ''; st.cur = null; }
document.querySelectorAll('.sheet').forEach(s => s.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(s.id); }));
addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.sheet.open').forEach(s => close(s.id)); });

/* ===== ficha do quarto + reserva ===== */
function openRoom(id, foco) {
  const q = DB.quartos.find(x => x.id === id); if (!q) return;
  st.cur = id; st.ex = new Set(); resv.prev = null;
  const card = CARDS.get(id); st.img = card ? +card.dataset.sel : 0;
  $('rmT').textContent = q.nome; $('rmFav').classList.toggle('on', FAV.has(id));
  const V = vistas(q);
  $('galStage').innerHTML = V.map((it, i) => `<div class="lyr${it.k === 'plan' ? ' plan' : ''}${i === st.img ? ' on' : ''}">${vHTML(q, it)}</div>`).join('') + `<span class="concept">${isConc(q) ? 'Imagens conceituais · DEMO' : 'Fotos do hotel'}</span><button class="gal-nav l" aria-label="Imagem anterior">‹</button><button class="gal-nav r" aria-label="Próxima imagem">›</button>`;
  $('galStrip').innerHTML = V.map((it, i) => `<button type="button" data-v="${i}" class="${i === st.img ? 'on' : ''}${it.k === 'plan' ? ' pl' : ''}" aria-label="${esc(it.nome)}">${vHTML(q, it, true)}<span>${esc(it.nome)}</span></button>`).join('');
  $('galStrip').style.gridTemplateColumns = `repeat(${Math.max(5, V.length)},1fr)`;
  $('pSobre').innerHTML = `<p class="lead">${esc(q.resumo)}</p>
    <div class="meta"><span>${ICO.area}${q.area} m²</span><span>${ICO.bed}${esc(q.camas)}</span><span>${ICO.ppl}até ${q.cap} hóspedes</span><span>Vista: ${esc(q.vista)}</span></div>
    <p class="muted" style="margin:16px 0 0;font-size:.9rem">Indicado para: ${(q.perfil || []).map(esc).join(', ')}.</p>
    <p style="margin:14px 0 0"><span class="tag">Quarto conceito · ${isConc(q) ? 'imagens geradas' : 'fotos do hotel'} e planta esquemática</span></p>`;
  $('pAmen').innerHTML = (q.amen || []).map(a => `<div>${ICO.ok}${esc(S.AMEN[a] || a)}</div>`).join('');
  $('pPol').innerHTML = polHTML();
  document.querySelectorAll('#shRoom .dtabs button').forEach((b, i) => b.classList.toggle('on', i === 0));
  document.querySelectorAll('#shRoom .pane').forEach((p, i) => p.classList.toggle('on', i === 0));
  resv(); open('shRoom'); $('rmPn').scrollTop = 0;
  M.abrir($('rmPn'), card && !card.hidden ? card.querySelector('.rm-stage') : null);
  if (foco && innerWidth < 960) setTimeout(() => $('resv').scrollIntoView({ behavior: M.RM ? 'auto' : 'smooth', block: 'start' }), 420);
}
function galGo(i) {
  const q = DB.quartos.find(x => x.id === st.cur), n = vistas(q).length; st.img = (i + n) % n;
  setLayer($('galStage'), st.img, true);
  $('galStrip').querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === st.img));
  const b = $('galStrip').children[st.img]; b && b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}
$('galStage').addEventListener('click', e => { const b = e.target.closest('.gal-nav'); if (b) galGo(st.img + (b.classList.contains('r') ? 1 : -1)); });
$('galStrip').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) galGo(+b.dataset.v); });
(() => { let x0 = null; $('galStage').addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  $('galStage').addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) galGo(st.img + (dx < 0 ? 1 : -1)); }); })();
$('rmFav').onclick = () => st.cur && togFav(st.cur);
document.querySelector('#shRoom .dtabs').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#shRoom .dtabs button').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('#shRoom .pane').forEach(p => p.classList.toggle('on', p.dataset.p === b.dataset.t)); };

function resv() {
  const q = DB.quartos.find(x => x.id === st.cur); if (!q) return;
  const c = cot(q, st.tar, st.ex), s = status(q), nome = $('rvNome') ? $('rvNome').value : '', obs = $('rvObs') ? $('rvObs').value : '';
  const prevKeys = resv.keys || ''; const t0 = c.tarifa; const keys = c.ex.map(e => e.nome).join('|') + (c.cafe ? '|cafe' : '') + '|' + [t0.cafe ? 'Café da manhã incluído' : 'Café da manhã (pode pedir na recepção)', 'Wi-Fi gratuito', t0.id === 'flex' ? 'Cancelamento grátis até 18h do dia' : `Cancelamento grátis até ${C().cancelamento}h antes`, 'Sem cadastro e sem pagar agora'].map(n => 't:' + n).join('|');
  const t = c.tarifa, inc = [['Wi-Fi gratuito', true], [t.cafe ? 'Café da manhã incluído' : 'Café da manhã (pode pedir na recepção)', !!t.cafe],
    [t.id === 'flex' ? 'Cancelamento grátis até 18h do dia' : `Cancelamento grátis até ${C().cancelamento}h antes`, true], ['Sem cadastro e sem pagar agora', true]];
  $('resv').innerHTML = `<h4>Sua reserva</h4>
    <div class="rv-dates"><div class="fld">${ICO.cal}<div><label for="rvCi">Check-in</label><input type="date" id="rvCi" value="${st.ci}" min="${hoje}"></div></div><div class="fld">${ICO.cal}<div><label for="rvCo">Check-out</label><input type="date" id="rvCo" value="${st.co}" min="${add(st.ci, 1)}"></div></div></div>
    <div class="rv-g"><div><span class="lb">Hóspedes</span><b class="v">${gLabel()}</b></div><div class="c"><small>ad.</small><button type="button" data-rg="ad" data-d="-1" aria-label="Menos adultos">−</button><button type="button" data-rg="ad" data-d="1" aria-label="Mais adultos">+</button><small>cr.</small><button type="button" data-rg="cr" data-d="-1" aria-label="Menos crianças">−</button><button type="button" data-rg="cr" data-d="1" aria-label="Mais crianças">+</button></div></div>
    ${s.k === 'no' ? `<div class="note bad">${s.t === 'Esgotado nessas datas' ? 'Este quarto está esgotado em alguma noite dessas datas. Tente outras datas ou outro quarto.' : `Este quarto acomoda até ${q.cap} hóspedes. Para o seu grupo, veja o Quarto Família ou peça 2 quartos.`}</div>` : `<div class="note ok">✓ Disponível de ${fmtDs(st.ci)} a ${fmtDs(st.co)} (teste)</div>`}
    <div class="tarl">${DB.tarifas.map(tt => { const ct = cot(q, tt.id); return `<label class="${tt.id === st.tar ? 'on' : ''}"><input type="radio" name="rvTar" value="${tt.id}" ${tt.id === st.tar ? 'checked' : ''}><span><b>${esc(tt.nome)}</b><small>${esc(tt.desc)}</small></span><span class="pp">${S.brl(ct.diarias + ct.cafe)}<small><br>${ct.noites} noite${ct.noites > 1 ? 's' : ''}</small></span></label>`; }).join('')}</div>
    <div class="inc">${inc.map(([n, y]) => `<div class="${prevKeys.includes('t:' + n) ? '' : 'rowin'}"><span>${n}</span><span class="${y ? 'y' : 'n'}">${y ? '✓' : 'opcional'}</span></div>`).join('')}</div>
    <div class="sub">Extras</div>
    <div class="ex">${DB.extras.map(e => `<label><input type="checkbox" value="${e.id}" ${st.ex.has(e.id) ? 'checked' : ''}><span>${esc(e.nome)}<small>${esc(e.desc)}</small></span><span class="v">${S.brl(e.valor)}${e.por === 'noite' ? '<small class="muted">/noite</small>' : ''}</span></label>`).join('')}</div>
    <div class="brk">
      <div><span>${c.noites} diária${c.noites > 1 ? 's' : ''} · ${esc(c.tarifa.curto)}</span><span>${S.brl(c.diarias)}</span></div>
      ${c.cafe ? `<div class="${prevKeys.includes('cafe') ? '' : 'rowin'}"><span>Café da manhã</span><span>${S.brl(c.cafe)}</span></div>` : ''}
      ${c.ex.map(e => `<div class="${prevKeys.split('|').includes(e.nome) ? '' : 'rowin'}"><span>${esc(e.nome)}</span><span>${S.brl(e.valor)}</span></div>`).join('')}
      <div class="tot"><span>Total estimado</span><span id="rvTot"></span></div>
      <small class="muted">Sextas e sábados com ${C().fimDeSemana}% a mais. Valor de teste (DEMO), confirmado pela recepção.</small>
    </div>
    <input class="inp" id="rvNome" placeholder="Seu nome (opcional)" value="${esc(nome)}" autocomplete="name">
    <input class="inp" id="rvObs" placeholder="Pedido especial (opcional): andar alto, berço..." value="${esc(obs)}" style="margin-top:8px">
    <a class="btn b-terra${s.k === 'no' ? ' dis' : ''}" id="rvWa" target="_blank" rel="noopener" style="width:100%;margin-top:14px;padding:1.1rem;font-size:1.02rem">${ICO.wa}Enviar pedido no WhatsApp <span class="arr">→</span></a>
    <button class="btn b-line" id="rvCopy" style="width:100%;margin-top:8px">Copiar mensagem para a recepção</button>`;
  resv.keys = keys;
  const tot = $('rvTot'); if (resv.prev != null) tot.dataset.v = resv.prev; M.num(tot, c.total); resv.prev = c.total;
  const wa = $('rvWa'), upd = () => { wa.href = waLink(msg(q)); }; upd();
  $('rvNome').oninput = upd; $('rvObs').oninput = upd;
  wa.onclick = () => { conta(q.id); toast('Abrindo o WhatsApp da recepção'); };
  $('rvCopy').onclick = async () => { try { await navigator.clipboard.writeText(msg(q)); toast('Mensagem copiada'); conta(q.id); } catch (e) { toast('Não deu para copiar'); } };
  $('rvCi').onchange = e => { $('ci').value = e.target.value; $('ci').onchange(); };
  $('rvCo').onchange = e => { $('co').value = e.target.value; $('co').onchange(); };
  $('resv').querySelectorAll('input[name=rvTar]').forEach(r => r.onchange = () => { st.tar = r.value; $('tarSel').value = st.tar; render(); });
  $('resv').querySelectorAll('.ex input').forEach(x => x.onchange = () => { x.checked ? st.ex.add(x.value) : st.ex.delete(x.value); resv(); });
  $('resv').querySelectorAll('[data-rg]').forEach(b => b.onclick = () => guests(b.dataset.rg, +b.dataset.d));
}
function msg(q) {
  const c = cot(q, st.tar, st.ex), nome = ($('rvNome') || {}).value, obs = ($('rvObs') || {}).value;
  return [`Olá, ${C().nome}! Gostaria de reservar:`, ``,
    `🛏 ${q.nome}`, `📅 Check-in ${fmtD(st.ci)} (a partir das ${C().checkin}) · Check-out ${fmtD(st.co)} (até ${C().checkout})`, `🌙 ${c.noites} noite${c.noites > 1 ? 's' : ''}`,
    `👥 ${gLabel()}`, `💳 Tarifa: ${c.tarifa.nome}`, c.ex.length ? `➕ Extras: ${c.ex.map(e => e.nome).join(', ')}` : null,
    `💰 Total estimado no site: ${S.brl(c.total)}`, obs ? `📝 Pedido especial: ${obs}` : null, nome ? `🙋 Nome: ${nome}` : null, ``, `Pode confirmar a disponibilidade?`].filter(l => l !== null).join('\n');
}
function conta(id) { DB = S.load(); DB.metricas.consultas = (DB.metricas.consultas || 0) + 1; DB.metricas.porQuarto[id] = (DB.metricas.porQuarto[id] || 0) + 1; S.save(DB); }

/* ===== blocos do hotel ===== */
function polHTML() {
  const c = C();
  return `<div><b>Check-in e check-out</b>Entrada a partir das ${c.checkin}, saída até as ${c.checkout}. Documento com foto de todos os hóspedes.</div>
    <div><b>Cancelamento</b>Tarifa Direta: sem custo até ${c.cancelamento}h antes. Flexível: até as 18h do dia da chegada. Depois disso, cobra-se 1 diária.</div>
    <div><b>Crianças</b>Até 6 anos não pagam café da manhã. Menores de 18 acompanhados dos pais ou com autorização.</div>
    <div><b>Pagamento</b>Combinado com a recepção na confirmação (Pix, cartão ou no check-in).</div>
    <div class="dm"><b>DEMO / CONCEITO</b>Políticas de exemplo. No site real entram as regras do hotel.</div>`;
}
function ops() {
  const c = C();
  $('cafeH').textContent = c.cafe; $('inoutH').textContent = `Check-in ${c.checkin} · Check-out ${c.checkout}`;
  $('estTx').textContent = c.estacionamento + '.';
  const g = DB.extras.find(e => e.id === 'garagem'); $('garV').textContent = g ? S.brl(g.valor) : '—';
  $('ftMail').textContent = c.email; $('ftEnd').textContent = c.endereco;
  $('polList').innerHTML = polHTML();
  const P = [['Corporativo', 'Mesa de trabalho, Wi-Fi e nota para a empresa.', 'Olá! Preciso de uma cotação corporativa para hospedagem.'],
    ['Saúde', 'Acompanhantes de pacientes e tratamentos: estadias longas.', 'Olá! Preciso de hospedagem para acompanhar um tratamento de saúde. Vocês têm tarifa para estadias longas?'],
    ['Turismo', 'Café da manhã e dicas da recepção para passear.', 'Olá! Vou viajar a passeio e quero saber das tarifas com café da manhã.'],
    ['Grupos', 'Equipes, eventos e famílias: vários quartos.', 'Olá! Gostaria de uma cotação para grupo (quantidade de quartos e datas a combinar).']];
  $('prof').innerHTML = P.map(([t, d, m]) => `<button data-m="${esc(m)}"><b>${t}</b><small>${d}</small><span>Pedir cotação →</span></button>`).join('');
  const faq = [['O café da manhã está incluído?', 'Depende da tarifa: “Com café” e “Flexível” incluem; na “Tarifa Direta” ele pode ser pedido na recepção.'],
    ['Posso fazer check-in antes das ' + c.checkin + '?', 'Sim, como extra “Early check-in”, sujeito à disponibilidade do quarto no dia.'],
    ['Tem estacionamento?', c.estacionamento + '. Peça a vaga como extra na reserva para a recepção já anotar.'],
    ['Como cancelo?', `Na Tarifa Direta, sem custo até ${c.cancelamento}h antes do check-in. Na Flexível, até as 18h do dia da chegada.`],
    ['Preciso pagar agora?', 'Não. O pedido vai para a recepção pelo WhatsApp, que confirma disponibilidade, valor e forma de pagamento.'],
    ['Aceitam crianças e pets?', 'Crianças sim (berço sob pedido no Quarto Família). Pets: consulte a recepção.']];
  $('faq').innerHTML = faq.map(([p, r]) => `<details><summary>${esc(p)}</summary><p>${esc(r)}</p></details>`).join('');
  revs();
}
$('prof').addEventListener('click', e => { const b = e.target.closest('button'); if (b) window.open(waLink(b.dataset.m + `\nDatas: ${fmtD(st.ci)} a ${fmtD(st.co)} · ${gLabel()}`), '_blank', 'noopener'); });
function revs() {
  const R = (DB.avaliacoes || []).filter(r => r.publicada !== false);
  $('revBox').innerHTML = R.length
    ? `<div class="revs">${R.map(r => `<div class="rev"><div class="st">${'★'.repeat(r.nota || 5)}${'☆'.repeat(5 - (r.nota || 5))}</div><p style="margin:.6rem 0">${esc(r.texto)}</p><b>${esc(r.autor)}</b><div class="src">${esc(r.origem || 'Origem não informada')}${r.data ? ' · ' + esc(r.data) : ''}${r.verificada ? ' · ✓ verificada pelo hotel' : ' · não verificada'}</div></div>`).join('')}</div>`
    : `<div class="emptyrev"><b>Ainda não há avaliações publicadas.</b>No site real, as avaliações vêm do Google ou de hóspedes que ficaram no hotel, sempre com a origem indicada.</div>
      <div class="revs">${[1, 2, 3].map(() => `<div class="rev ex"><span class="tag">Exemplo de layout · não é avaliação real</span><div class="st" style="margin-top:.7rem;color:#D8CFC2">★★★★★</div><p style="margin:.6rem 0;color:var(--muted)">Aqui aparece o texto de uma avaliação verdadeira, cadastrada no painel.</p><b style="color:var(--muted)">Nome do hóspede</b><div class="src">Origem (ex.: Google) · data</div></div>`).join('')}</div>`;
}

/* mapa ilustrativo (noturno) */
const NEAR = [{ x: 150, y: 120, n: 'Estação de metrô', t: '~6 min a pé' }, { x: 470, y: 90, n: 'Hospital (região)', t: '~10 min de carro' },
  { x: 520, y: 290, n: 'Centro de convenções', t: '~15 min de carro' }, { x: 90, y: 300, n: 'Aeroporto', t: '~35 min de carro' }];
function map() {
  let s = `<svg viewBox="0 0 600 375" xmlns="http://www.w3.org/2000/svg"><rect width="600" height="375" fill="#162238"/>`;
  [[0, 70, 600, 70], [0, 200, 600, 230], [0, 330, 600, 300], [120, 0, 140, 375], [300, 0, 300, 375], [460, 0, 430, 375]].forEach(([a, b, c, d]) => s += `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#24345A" stroke-width="14" stroke-linecap="round"/>`);
  s += `<path d="M0 150 Q200 110 300 160 T600 140" stroke="#E9A35E" stroke-opacity=".5" stroke-width="6" fill="none"/><rect x="330" y="230" width="90" height="56" rx="12" fill="#1F3A35"/><text x="375" y="263" font-size="11" text-anchor="middle" fill="#7FA88C" font-family="sans-serif">parque</text>`;
  s += `<path id="route" d="" stroke="#E9A35E" stroke-width="3" fill="none" opacity="0"/>`;
  NEAR.forEach((p, i) => s += `<g class="pin" data-i="${i}" tabindex="0"><circle class="r" cx="${p.x}" cy="${p.y}" r="11" fill="#F4EEE4"/><circle cx="${p.x}" cy="${p.y}" r="4" fill="#0F1A2E"/></g>`);
  s += `<g><circle cx="300" cy="190" r="26" fill="#B65F3A" opacity=".25"><animate attributeName="r" values="18;32;18" dur="2.6s" repeatCount="indefinite"/></circle><circle cx="300" cy="190" r="16" fill="#B65F3A"/><text x="300" y="196" font-size="16" font-style="italic" text-anchor="middle" fill="#fff" font-family="Georgia,serif">B</text></g>`;
  s += `<text x="12" y="362" font-size="11" fill="rgba(255,255,255,.5)" font-family="sans-serif">Mapa ilustrativo · DEMO</text></svg>`;
  $('map').innerHTML = s;
  $('near').innerHTML = NEAR.map((p, i) => `<button data-i="${i}"><b>${p.n}</b><span>${p.t} (exemplo)</span></button>`).join('');
  const pick = i => { document.querySelectorAll('.pin').forEach(g => g.classList.toggle('on', +g.dataset.i === i)); document.querySelectorAll('#near button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    const r = $('route'), p = NEAR[i]; r.setAttribute('d', `M${p.x} ${p.y} Q${(p.x + 300) / 2} ${Math.min(p.y, 190) - 40} 300 190`); r.setAttribute('opacity', 1); };
  $('map').addEventListener('click', e => { const g = e.target.closest('.pin'); if (g) pick(+g.dataset.i); });
  $('near').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
}
/* painel aberto em outra aba: atualiza na hora */
addEventListener('storage', e => { if (e.key === S.KEY) { DB = S.load(); fillTar(); setWa(); rebuildCards(); ops(); render(); } });

$('yr').textContent = new Date().getFullYear();
$('gBtn').textContent = gLabel();
ops(); map(); render();
M.reveal();
dockUpd();
})();
