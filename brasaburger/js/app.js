/* Brasa Burger · site (DEMO StayPulse) */
(function () {
  const S = window.BrasaStore, M = window.BrasaMotion, ART = window.BrasaArt;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const brl = S.brl;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CK = 'brasaburger-cart', CLI = 'brasaburger-cli';
  const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  let DB = S.load(), C = DB.config;
  const byId = id => DB.menu.find(m => m.id === id);
  let cat = 'smash', featId = null, featSt = null, view = 'grid';
  let cart = ls.get(CK, []);
  let cli = Object.assign({ tipo: 'entrega', nome: '', end: '', num: '', bairro: '', pag: 'Pix', troco: '', obs: '' }, ls.get(CLI, {}));
  let enviado = false;

  /* ---------- utilidades de produto ---------- */
  const src = m => m.foto.startsWith('art:') ? ART.url(m.foto.slice(4)) : 'img/' + m.foto + '.webp';
  const imgAttrs = m => `src="${src(m)}" alt="${esc(m.nome)} (imagem ilustrativa)" style="object-position:${m.pos || '50% 50%'};--z:${m.zoom || 1}" decoding="async"`;
  const badgeCls = b => ({ 'Picante': 'picante', 'Vegano': 'vegano', 'Novo': 'novo' }[b] || '');
  const badge = b => b ? `<span class="badge ${badgeCls(b)}">${esc(b)}${b === 'Picante' ? ' 🔥' : b === 'Vegano' ? ' 🌱' : ''}</span>` : '';
  function stDefault(m) {
    const sel = {};
    (m.opc || []).forEach(g => { sel[g.id] = g.tipo === 'um' ? (g.padrao || g.itens[0][0]) : []; });
    return { id: m.id, sel, qty: 1 };
  }
  function unit(m, st) {
    let v = m.preco;
    (m.opc || []).forEach(g => {
      const s = st.sel[g.id];
      g.itens.forEach(([k, , p]) => { if (g.tipo === 'um' ? s === k : s.includes(k)) v += p; });
    });
    return v;
  }
  function resumo(m, st) {
    const out = [];
    (m.opc || []).forEach(g => {
      const s = st.sel[g.id];
      if (g.tipo === 'um') { const it = g.itens.find(i => i[0] === s); if (it) out.push(it[1]); }
      else g.itens.filter(i => s.includes(i[0])).forEach(i => out.push('+ ' + i[1]));
    });
    return out.join(' · ');
  }
  function optsHTML(m, st) {
    return (m.opc || []).map(g => {
      if (g.tipo === 'um') return `<div class="og"><h4>${esc(g.nome)}:</h4><div class="chips" role="radiogroup" aria-label="${esc(g.nome)}">${g.itens.map(([k, n, p]) => `<button type="button" class="chip${st.sel[g.id] === k ? ' on' : ''}" role="radio" aria-checked="${st.sel[g.id] === k}" data-g="${g.id}" data-v="${k}">${esc(n)}${p ? ` (+${brl(p)})` : ''}</button>`).join('')}</div></div>`;
      return `<div class="og"><h4>${esc(g.nome)}:</h4><div class="cks">${g.itens.map(([k, n, p]) => `<label class="ck"><input type="checkbox" data-g="${g.id}" data-v="${k}"${st.sel[g.id].includes(k) ? ' checked' : ''}><span class="bx"></span>${esc(n)}<em>+${brl(p).replace('R$ ', 'R$ ')}</em></label>`).join('')}</div></div>`;
    }).join('');
  }
  function productBody(m, st, ctx) {
    const off = !m.ativo;
    return `${badge(m.badge)}<h3 id="${ctx}T">${esc(m.nome)}</h3><p class="f-d">${esc(m.desc)}</p><p class="f-l">${esc(m.longa || '')}</p>
      <p class="f-price"><span data-price data-v="${unit(m, st) * st.qty}">${brl(unit(m, st) * st.qty)}</span>${st.qty > 1 ? `<small>${st.qty} × ${brl(unit(m, st))}</small>` : '<small></small>'}</p>
      ${optsHTML(m, st)}
      <p class="f-sum" data-sum>${esc(resumo(m, st))}</p>
      <div class="f-buy"><div class="qty" aria-label="Quantidade"><button type="button" data-q="-1" aria-label="Diminuir">−</button><b data-qty>${st.qty}</b><button type="button" data-q="1" aria-label="Aumentar">+</button></div>
      <button class="btn btn-y" data-buy${off ? ' disabled style="opacity:.5"' : ''}><span class="lbl">${off ? 'Esgotado hoje' : 'Adicionar ao pedido'}</span>${off ? '' : ' <span aria-hidden="true">→</span>'}</button></div>`;
  }
  function refreshBody(root, m, st) {
    const total = unit(m, st) * st.qty;
    M.count($('[data-price]', root), total);
    const sm = $('.f-price small', root); if (sm) sm.textContent = st.qty > 1 ? `${st.qty} × ${brl(unit(m, st))}` : '';
    $('[data-qty]', root).textContent = st.qty;
    $('[data-sum]', root).textContent = resumo(m, st);
  }

  /* ---------- carrinho ---------- */
  const lineKey = (id, st) => id + '|' + JSON.stringify(st ? st.sel : {});
  function addLine(l) {
    const ex = cart.find(x => x.key === l.key);
    if (ex) ex.qty += l.qty; else cart.push(l);
    enviado = false; saveCart();
  }
  function addProduct(m, st, img, btn) {
    if (!m.ativo) return;
    st = st || stDefault(m);
    const p = btn ? M.feedback(btn, 'Adicionado ✓') : Promise.resolve();
    M.toCart(img, cartTarget());
    p.then(() => {
      addLine({ key: lineKey(m.id, st), id: m.id, nome: m.nome, det: resumo(m, st), unit: unit(m, st), qty: st.qty, img: src(m) });
      toast(`${st.qty > 1 ? st.qty + '× ' : ''}${m.nome} no pedido`);
    });
  }
  const cartTarget = () => innerWidth < 761 && !$('#mbar').classList.contains('hide') ? $('#mbarBtn') : $('#cartBtn');
  const tot = () => cart.reduce((a, l) => a + l.unit * l.qty, 0);
  const nItens = () => cart.reduce((a, l) => a + l.qty, 0);
  function saveCart() { ls.set(CK, cart); cartUI(true); if (!$('#drawer').hidden) renderDrawer(); }
  function cartUI(bump) {
    const n = nItens(), b = $('#cartBtn');
    $('#cartN').textContent = n; b.classList.toggle('has', n > 0);
    if (bump && n) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    $('#mbarTx').textContent = n ? `Ver pedido · ${n} ${n === 1 ? 'item' : 'itens'}` : 'Pedir Agora';
    const v = $('#mbarV'); if (n) M.count(v, tot()); else { v.textContent = '→'; v.dataset.v = 0; }
  }

  /* ---------- OS MAIS PEDIDOS ---------- */
  function renderTops() {
    const tops = DB.menu.filter(m => m.top).sort((a, b) => a.top - b.top).slice(0, 4);
    $('#tops').innerHTML = tops.map(m => `<article class="tcard" data-id="${m.id}" tabindex="0" aria-label="${esc(m.nome)}, ${brl(m.preco)}">
      ${badge(m.badge)}<div class="ph"><img ${imgAttrs(m)} loading="lazy" width="612" height="328"></div>
      <h3>${esc(m.nome)}</h3><p>${esc(m.desc)}</p>
      <div class="tc-f"><span class="price">${brl(m.preco)}</span><button class="add" data-add="${m.id}"${m.ativo ? '' : ' disabled'}>${m.ativo ? '+ Adicionar' : 'Esgotado'}</button></div></article>`).join('');
    $$('#tops .tcard').forEach(el => { M.tilt(el); });
  }
  $('#tops').addEventListener('click', e => {
    const card = e.target.closest('.tcard'); if (!card) return;
    const m = byId(card.dataset.id);
    if (e.target.closest('[data-add]')) { e.stopPropagation(); addProduct(m, null, $('img', card), e.target.closest('[data-add]')); return; }
    openSheet(m, $('img', card));
  });
  $('#tops').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('tcard')) openSheet(byId(e.target.dataset.id), $('img', e.target)); });

  /* ---------- CARDÁPIO ---------- */
  function renderTabs() {
    $('#tabs').innerHTML = '<span class="pill" id="pill" aria-hidden="true"></span>' + S.CATS.map(c => `<button class="tab${c.id === cat ? ' on' : ''}" role="tab" aria-selected="${c.id === cat}" data-cat="${c.id}">${esc(c.nome)}</button>`).join('');
    requestAnimationFrame(() => movePill(false));
  }
  function movePill(anim = true) {
    const t = $('.tab.on'), p = $('#pill'); if (!t || !p) return;
    if (!anim) p.style.transition = 'none';
    p.style.width = t.offsetWidth + 'px'; p.style.transform = `translateX(${t.offsetLeft}px)`;
    if (!anim) { void p.offsetWidth; p.style.transition = ''; }
    const tabs = $('#tabs'); if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: t.offsetLeft - tabs.clientWidth / 2 + t.offsetWidth / 2, behavior: M.reduced() ? 'auto' : 'smooth' });
  }
  const itemsOf = c => DB.menu.filter(m => m.cat === c);
  function itemHTML(m) {
    return `<article class="it${m.id === featId ? ' sel' : ''}${m.ativo ? '' : ' off'}" data-key="${m.id}" data-id="${m.id}" tabindex="0" aria-label="${esc(m.nome)}">
      ${badge(m.badge)}<div class="ph"><img ${imgAttrs(m)} loading="lazy"></div>
      <div class="meta"><h4>${esc(m.nome)}</h4><p>${esc(m.desc)}</p>
      <div class="tc-f"><span class="price">${brl(m.preco)}</span><button class="add" data-add="${m.id}"${m.ativo ? '' : ' disabled'}>+ Adicionar</button></div></div></article>`;
  }
  async function setCat(c, o = {}) {
    if (c === cat && !o.force) return;
    const old = $$('#items .it');
    cat = c;
    $$('.tab').forEach(t => { const on = t.dataset.cat === c; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); });
    movePill();
    $('#listT').textContent = S.CATS.find(x => x.id === c).nome;
    const first = itemsOf(c).find(m => m.ativo) || itemsOf(c)[0];
    if (!o.keepFeat) setFeat(first.id, { dir: 1 });
    await M.leave(old);
    M.flip($('#items'), () => { $('#items').innerHTML = itemsOf(c).map(itemHTML).join(''); });
  }
  $('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) setCat(t.dataset.cat); });
  $('#tabs').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const ts = $$('.tab'), i = ts.findIndex(t => t.classList.contains('on')), n = ts[(i + (e.key === 'ArrowRight' ? 1 : ts.length - 1)) % ts.length];
    n.focus(); setCat(n.dataset.cat);
  });
  $('#items').addEventListener('click', e => {
    const it = e.target.closest('.it'); if (!it) return;
    const m = byId(it.dataset.id);
    if (e.target.closest('[data-add]')) { addProduct(m, null, $('img', it), e.target.closest('[data-add]')); return; }
    const fromImg = $('img', it);
    setFeat(m.id, { fromImg });
    if (innerWidth < 1101) $('#feat').scrollIntoView({ behavior: M.reduced() ? 'auto' : 'smooth', block: 'start' });
  });
  $('#items').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('it')) e.target.click(); });
  $$('.view button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.view === view) return; view = b.dataset.view;
    $$('.view button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    M.flip($('#items'), () => { $('#items').className = 'items ' + view; }, { dur: 700 });
  }));

  /* produto em destaque (ficha fixa ao lado do combo) */
  function setFeat(id, o = {}) {
    const m = byId(id), feat = $('#feat');
    const first = !featId;
    featId = id; featSt = stDefault(m);
    $$('#items .it').forEach(x => x.classList.toggle('sel', x.dataset.id === id));
    const build = () => {
      feat.classList.toggle('out', !m.ativo);
      feat.innerHTML = `<div class="f-media"><img ${imgAttrs(m)} width="1020" height="792"><span class="f-glow"></span></div><div class="f-body">${productBody(m, featSt, 'f')}</div>`;
    };
    if (first || M.reduced()) { build(); return; }
    const body = $('.f-body', feat);
    if (body) body.classList.add('swap-out');
    setTimeout(() => {
      build();
      const nb = $('.f-body', feat); nb.classList.add('swap-in'); setTimeout(() => nb.classList.remove('swap-in'), 600);
      const im = $('.f-media img', feat);
      if (o.fromImg && o.fromImg.getBoundingClientRect().bottom > 0) M.shared(o.fromImg, im, { r0: 12, r1: 16 });
      else im.animate([{ opacity: 0, transform: `scale(${(m.zoom || 1) * 1.08})`, filter: 'brightness(.4)' }, { opacity: 1, transform: `scale(${m.zoom || 1})`, filter: 'brightness(1)' }], { duration: 760, easing: M.E.out });
    }, 200);
  }
  const feat = $('#feat');
  feat.addEventListener('click', e => {
    const m = byId(featId), st = featSt;
    const ch = e.target.closest('.chip[data-g]');
    if (ch) { st.sel[ch.dataset.g] = ch.dataset.v; $$(`.chip[data-g="${ch.dataset.g}"]`, feat).forEach(b => { const on = b === ch; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); refreshBody(feat, m, st); }
    const q = e.target.closest('[data-q]');
    if (q) { st.qty = Math.max(1, Math.min(20, st.qty + +q.dataset.q)); refreshBody(feat, m, st); }
    const buy = e.target.closest('[data-buy]');
    if (buy) { addProduct(m, JSON.parse(JSON.stringify(st)), $('.f-media img', feat), buy); featSt.qty = 1; setTimeout(() => refreshBody(feat, m, featSt), 400); }
  }, true);
  feat.addEventListener('change', e => {
    const c = e.target.closest('input[type=checkbox][data-g]'); if (!c) return;
    const arr = featSt.sel[c.dataset.g], i = arr.indexOf(c.dataset.v);
    if (c.checked && i < 0) arr.push(c.dataset.v); if (!c.checked && i >= 0) arr.splice(i, 1);
    refreshBody(feat, byId(featId), featSt);
  });

  /* ---------- MONTE SEU COMBO ---------- */
  const combo = { burger: S.COMBO.burger[0], batata: S.COMBO.batata[0][0], bebida: S.COMBO.bebida[0][0] };
  const comboPreco = () => {
    const ex = S.COMBO.extraBurger[combo.burger] || 0;
    const ba = S.COMBO.batata.find(x => x[0] === combo.batata)[2], be = S.COMBO.bebida.find(x => x[0] === combo.bebida)[2];
    return C.comboPreco + ex + ba + be;
  };
  function renderCombo() {
    const bs = S.COMBO.burger.map(id => byId(id)).filter(Boolean);
    const grp = (k, t, its) => `<div class="c-step"><h4>${t}</h4><div class="chips">${its.map(([v, n, p]) => `<button type="button" class="chip${combo[k] === v ? ' on' : ''}" data-ck="${k}" data-v="${v}">${esc(n)}${p ? ` +${brl(p).replace('R$ ', '')}` : ''}</button>`).join('')}</div></div>`;
    $('#cSteps').innerHTML = grp('burger', '1 · Burger', bs.map(m => [m.id, m.nome.replace('Brasa ', ''), S.COMBO.extraBurger[m.id] || 0])) + grp('batata', '2 · Batata', S.COMBO.batata) + grp('bebida', '3 · Bebida', S.COMBO.bebida);
    M.count($('#cPrice'), comboPreco());
  }
  $('#cSteps').addEventListener('click', e => {
    const c = e.target.closest('[data-ck]'); if (!c) return;
    combo[c.dataset.ck] = c.dataset.v;
    $$(`[data-ck="${c.dataset.ck}"]`).forEach(b => b.classList.toggle('on', b === c));
    const ic = $(`.ci[data-ci="${c.dataset.ck}"]`); ic.animate([{ transform: 'translateY(-3px) scale(1)' }, { transform: 'translateY(-8px) scale(1.12)' }, { transform: 'translateY(-3px) scale(1)' }], { duration: 520, easing: M.E.out });
    M.count($('#cPrice'), comboPreco());
  });
  $('#cAdd').addEventListener('click', () => {
    const b = byId(combo.burger), ba = S.COMBO.batata.find(x => x[0] === combo.batata), be = S.COMBO.bebida.find(x => x[0] === combo.bebida);
    M.feedback($('#cAdd'), 'Combo no pedido ✓').then(() => {
      addLine({ key: 'combo|' + combo.burger + combo.batata + combo.bebida, id: 'combo', nome: 'Combo · ' + b.nome, det: `${ba[1]} · ${be[1]}`, unit: comboPreco(), qty: 1, img: ART.url('combo') });
      toast('Combo adicionado ao pedido');
    });
    M.toCart($('.ci[data-ci="burger"]'), cartTarget());
  });
  /* ícones acendem em sequência quando o bloco aparece */
  new IntersectionObserver((es, io) => es.forEach(e => {
    if (!e.isIntersecting) return; io.disconnect();
    $$('.ci').forEach((c, i) => setTimeout(() => c.classList.add('on'), M.reduced() ? 0 : 250 + i * 260));
  }), { threshold: .4 }).observe($('#combos'));
  $$('.ci').forEach((c, i) => i && c.classList.remove('on'));

  /* ---------- FICHA (modal com elemento compartilhado) ---------- */
  let shM = null, shSt = null, lastFocus = null;
  function lock(on) { document.documentElement.style.overflow = on ? 'hidden' : ''; $('#mbar').classList.toggle('hide', on); }
  function openSheet(m, fromImg) {
    shM = m; shSt = stDefault(m); lastFocus = document.activeElement;
    const sh = $('#sheet'), img = $('#shImg');
    img.src = src(m); img.alt = m.nome + ' (imagem ilustrativa)'; img.style.objectPosition = m.pos || '50% 50%'; img.style.setProperty('--z', m.zoom || 1);
    $('#shBody').innerHTML = productBody(m, shSt, 'sh');
    sh.setAttribute('aria-labelledby', 'shT');
    $('#scrim').hidden = false; sh.hidden = false; sh.classList.remove('ready'); lock(true);
    requestAnimationFrame(() => $('#scrim').classList.add('on'));
    if (!M.reduced()) sh.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: M.E.out2 });
    M.shared(fromImg, img, { r0: 14, r1: 0, dur: 720 });
    setTimeout(() => { sh.classList.add('ready'); $('#shX').focus({ preventScroll: true }); }, M.reduced() ? 0 : 180);
  }
  function closeSheet() {
    const sh = $('#sheet'); if (sh.hidden) return;
    $('#scrim').classList.remove('on');
    const fin = () => { sh.hidden = true; if ($('#drawer').hidden) { $('#scrim').hidden = true; lock(false); } lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); };
    if (M.reduced()) fin(); else sh.animate([{ opacity: 1, transform: getComputedStyle(sh).transform }, { opacity: 0, transform: (innerWidth < 861 ? 'translateY(40px)' : 'translate(-50%,-48%) scale(.97)') }], { duration: 260, easing: M.E.in }).finished.then(fin);
  }
  $('#shX').addEventListener('click', closeSheet);
  $('#sheet').addEventListener('click', e => {
    if (!shM) return;
    const ch = e.target.closest('.chip[data-g]');
    if (ch) { shSt.sel[ch.dataset.g] = ch.dataset.v; $$(`.chip[data-g="${ch.dataset.g}"]`, $('#sheet')).forEach(b => { const on = b === ch; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); refreshBody($('#shBody'), shM, shSt); }
    const q = e.target.closest('[data-q]'); if (q) { shSt.qty = Math.max(1, Math.min(20, shSt.qty + +q.dataset.q)); refreshBody($('#shBody'), shM, shSt); }
    const buy = e.target.closest('[data-buy]');
    if (buy) { addProduct(shM, JSON.parse(JSON.stringify(shSt)), $('#shImg'), buy); setTimeout(closeSheet, M.reduced() ? 100 : 900); }
  });
  $('#sheet').addEventListener('change', e => {
    const c = e.target.closest('input[type=checkbox][data-g]'); if (!c || !shM) return;
    const arr = shSt.sel[c.dataset.g], i = arr.indexOf(c.dataset.v);
    if (c.checked && i < 0) arr.push(c.dataset.v); if (!c.checked && i >= 0) arr.splice(i, 1);
    refreshBody($('#shBody'), shM, shSt);
  });

  /* ---------- PEDIDO (drawer) ---------- */
  function openDrawer() {
    lastFocus = document.activeElement;
    const d = $('#drawer'); renderDrawer();
    $('#scrim').hidden = false; d.hidden = false; lock(true);
    requestAnimationFrame(() => { $('#scrim').classList.add('on'); d.classList.add('on'); });
    setTimeout(() => $('#drX').focus({ preventScroll: true }), 80);
  }
  function closeDrawer() {
    const d = $('#drawer'); if (d.hidden) return;
    d.classList.remove('on'); if ($('#sheet').hidden) $('#scrim').classList.remove('on');
    setTimeout(() => { d.hidden = true; if ($('#sheet').hidden) { $('#scrim').hidden = true; lock(false); } lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }, M.reduced() ? 0 : 520);
  }
  const taxa = () => cli.tipo === 'entrega' ? C.taxaEntrega : 0;
  function renderDrawer() {
    const body = $('#drBody'), foot = $('#drF');
    if (enviado) {
      body.innerHTML = `<div class="empty"><svg viewBox="0 0 48 40"><use href="#i-burger"/></svg><p style="font:800 1.2rem Montserrat,sans-serif;color:var(--tx);margin:0 0 .4rem">Pedido enviado!</p><p>Confira a mensagem no WhatsApp e envie para a loja. O valor é confirmado no atendimento.</p></div>`;
      foot.innerHTML = `<button class="btn btn-y btn-block" id="novo">Fazer novo pedido</button>`;
      $('#novo').onclick = () => { cart = []; enviado = false; saveCart(); renderDrawer(); };
      return;
    }
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><svg viewBox="0 0 48 40"><use href="#i-burger"/></svg><p>Seu pedido está vazio.</p><p class="tiny">Escolha um burger, um combo ou uma porção.</p></div>`;
      foot.innerHTML = `<a class="btn btn-y btn-block" href="#cardapio" id="toMenu">Ver cardápio <span aria-hidden="true">→</span></a>`;
      $('#toMenu').onclick = closeDrawer; return;
    }
    body.innerHTML = cart.map((l, i) => `<div class="ln-it" data-i="${i}"><div class="th"><img src="${l.img}" alt=""></div><div><b>${esc(l.nome)}</b>${l.det ? `<small>${esc(l.det)}</small>` : ''}</div>
      <div class="r"><span class="price">${brl(l.unit * l.qty)}</span><div class="qty sm"><button data-lq="-1" aria-label="Diminuir ${esc(l.nome)}">${l.qty === 1 ? '🗑' : '−'}</button><b>${l.qty}</b><button data-lq="1" aria-label="Aumentar ${esc(l.nome)}">+</button></div></div></div>`).join('') + `
      <div class="fld"><span>Como você quer receber?</span><div class="seg${cli.tipo === 'retirada' ? ' r' : ''}" id="seg"><i></i><button data-t="entrega" class="${cli.tipo === 'entrega' ? 'on' : ''}">Entrega · ${C.tempoEntrega}</button><button data-t="retirada" class="${cli.tipo === 'retirada' ? 'on' : ''}">Retirar no balcão</button></div></div>
      <div class="fld"><label for="cNome">Seu nome</label><input id="cNome" autocomplete="name" value="${esc(cli.nome)}" placeholder="Como te chamamos?"></div>
      <div id="endBox"${cli.tipo === 'entrega' ? '' : ' hidden'}><div class="fld"><label for="cEnd">Endereço</label><input id="cEnd" autocomplete="street-address" value="${esc(cli.end)}" placeholder="Rua e número"></div>
      <div class="fld"><label for="cBai">Bairro e complemento</label><input id="cBai" value="${esc(cli.bairro)}" placeholder="Bairro, apto, referência"></div></div>
      <div class="fld"><span>Pagamento na entrega</span><div class="chips" id="pags">${['Pix', 'Cartão', 'Dinheiro'].map(p => `<button type="button" class="chip${cli.pag === p ? ' on' : ''}" data-pag="${p}">${p}</button>`).join('')}</div></div>
      <div class="fld" id="trocoBox"${cli.pag === 'Dinheiro' ? '' : ' hidden'}><label for="cTroco">Troco para</label><input id="cTroco" inputmode="decimal" value="${esc(cli.troco)}" placeholder="Ex.: 100"></div>
      <div class="fld"><label for="cObs">Observações</label><textarea id="cObs" placeholder="Ex.: sem cebola, campainha quebrada">${esc(cli.obs)}</textarea></div>`;
    foot.innerHTML = `<div class="tot"><div><span>Subtotal</span><span id="tSub">${brl(tot())}</span></div><div><span>Entrega</span><span id="tTx">${cli.tipo === 'entrega' ? brl(taxa()) : 'Grátis'}</span></div><div class="g"><span>Total</span><span id="tTot" data-v="${tot() + taxa()}">${brl(tot() + taxa())}</span></div></div>
      <button class="btn btn-y btn-block" id="send"><span class="lbl">Enviar pedido no WhatsApp</span> <span aria-hidden="true">→</span></button><p class="err" id="err"></p><p class="tiny" style="text-align:center">Valores ilustrativos · pedido demo vai para a StayPulse</p>`;
    $('#send').onclick = enviar;
  }
  function totals() {
    const s = $('#tSub'); if (!s) return;
    s.textContent = brl(tot()); $('#tTx').textContent = cli.tipo === 'entrega' ? brl(taxa()) : 'Grátis';
    M.count($('#tTot'), tot() + taxa());
  }
  $('#drawer').addEventListener('click', e => {
    const lq = e.target.closest('[data-lq]');
    if (lq) {
      const row = lq.closest('.ln-it'), i = +row.dataset.i, l = cart[i];
      l.qty += +lq.dataset.lq;
      if (l.qty <= 0) { row.classList.add('rm'); setTimeout(() => { cart.splice(i, 1); saveCart(); }, M.reduced() ? 0 : 320); return; }
      ls.set(CK, cart); cartUI(false);
      $('b', lq.parentNode).textContent = l.qty; $('.price', row).textContent = brl(l.unit * l.qty);
      lq.parentNode.firstElementChild.textContent = l.qty === 1 ? '🗑' : '−';
      totals(); return;
    }
    const t = e.target.closest('#seg button');
    if (t) { cli.tipo = t.dataset.t; ls.set(CLI, cli); $('#seg').classList.toggle('r', cli.tipo === 'retirada'); $$('#seg button').forEach(b => b.classList.toggle('on', b === t)); $('#endBox').hidden = cli.tipo !== 'entrega'; totals(); return; }
    const p = e.target.closest('[data-pag]');
    if (p) { cli.pag = p.dataset.pag; ls.set(CLI, cli); $$('#pags .chip').forEach(b => b.classList.toggle('on', b === p)); $('#trocoBox').hidden = cli.pag !== 'Dinheiro'; }
  });
  $('#drawer').addEventListener('input', e => {
    const map = { cNome: 'nome', cEnd: 'end', cBai: 'bairro', cTroco: 'troco', cObs: 'obs' };
    if (map[e.target.id]) { cli[map[e.target.id]] = e.target.value; ls.set(CLI, cli); e.target.style.borderColor = ''; }
  });
  function enviar() {
    const err = $('#err'); err.textContent = '';
    const need = [['cNome', cli.nome]].concat(cli.tipo === 'entrega' ? [['cEnd', cli.end]] : []);
    const miss = need.find(([, v]) => !String(v || '').trim());
    if (miss) { const el = $('#' + miss[0]); el.style.borderColor = '#FF8A80'; el.focus(); err.textContent = miss[0] === 'cNome' ? 'Informe seu nome.' : 'Informe o endereço de entrega.'; el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 320 }); return; }
    const linhas = cart.map(l => `${l.qty}x ${l.nome} — ${brl(l.unit * l.qty)}${l.det ? `\n   ${l.det}` : ''}`).join('\n');
    const msg = `*Pedido · ${C.nome}* (site demo StayPulse)\n\n${linhas}\n\nSubtotal: ${brl(tot())}\n${cli.tipo === 'entrega' ? `Entrega: ${brl(taxa())}` : 'Retirada no balcão'}\n*Total: ${brl(tot() + taxa())}*\n\n*Nome:* ${cli.nome.trim()}\n${cli.tipo === 'entrega' ? `*Endereço:* ${cli.end.trim()}${cli.bairro ? ' · ' + cli.bairro.trim() : ''}\n` : ''}*Pagamento:* ${cli.pag}${cli.pag === 'Dinheiro' && cli.troco ? ` (troco para R$ ${cli.troco})` : ''}${cli.obs.trim() ? `\n*Obs.:* ${cli.obs.trim()}` : ''}`;
    const url = 'https://wa.me/' + (C.whatsapp || C.whatsappDemo) + '?text=' + encodeURIComponent(msg);
    const w = window.open('about:blank', '_blank');
    M.feedback($('#send'), 'Abrindo WhatsApp…').then(() => {
      if (w) w.location.href = url; else location.href = url;
      enviado = true; setTimeout(renderDrawer, 900);
    });
  }
  $('#drX').addEventListener('click', closeDrawer);
  $('#cartBtn').addEventListener('click', openDrawer);
  $('#mbarBtn').addEventListener('click', () => { if (nItens()) openDrawer(); else $('#cardapio').scrollIntoView({ behavior: M.reduced() ? 'auto' : 'smooth' }); });
  $('#scrim').addEventListener('click', () => { closeSheet(); closeDrawer(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#sheet').hidden) closeSheet(); else closeDrawer(); } });
  $$('[data-pedir]').forEach(a => a.addEventListener('click', e => { if (nItens()) { e.preventDefault(); openDrawer(); } }));
  $$('[data-cat-link]').forEach(a => a.addEventListener('click', () => setCat(a.dataset.catLink, { keepFeat: false })));

  /* ---------- toast ---------- */
  let tt; function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2200); }

  /* ---------- horários, contato, avaliações ---------- */
  const hm = s => { const [h, m] = s.split(':').map(Number); return h * 60 + (m || 0); };
  const hh = s => s.replace(':00', 'h').replace(':', 'h');
  function horario() {
    const d = new Date(), now = d.getHours() * 60 + d.getMinutes(), a = hm(C.abre), f = hm(C.fecha);
    const aberto = f > a ? now >= a && now < f : now >= a || now < f;
    $('#iHora').textContent = `Seg a Dom · das ${hh(C.abre)} às ${hh(C.fecha)}`;
    const lv = $('#iLive'); lv.className = 'live ' + (aberto ? 'on' : 'off'); lv.textContent = aberto ? `● Aberto agora · fecha às ${hh(C.fecha)}` : `● Fechado agora · abre às ${hh(C.abre)}`;
    $('#openDot').classList.toggle('off', !aberto); $('#openTx').textContent = aberto ? 'Aberto agora' : `Abre hoje às ${hh(C.abre)}`;
    $('#hTempo').textContent = C.tempoEntrega;
    $('#iEnd').textContent = `${C.endereco} · ${C.cidade}`;
    $('#waBtn').href = 'https://wa.me/' + (C.whatsapp || C.whatsappDemo) + '?text=' + encodeURIComponent(`Olá, ${C.nome}! Vim pelo site (demo StayPulse).`);
  }
  let ri = 0, rt;
  function reviews() {
    const tr = $('#revTrack'), ds = $('#revDots');
    tr.innerHTML = S.AVALIACOES.map((r, i) => `<div class="rv${i ? '' : ' on'}" aria-hidden="${!!i}"><div class="who"><span class="av"></span>${esc(r.nome)}</div><div class="st5" aria-label="${r.nota} de 5">★★★★★</div><q>${esc(r.txt)}</q><small>Exemplo de layout — não é avaliação real</small></div>`).join('');
    ds.innerHTML = S.AVALIACOES.map((r, i) => `<button class="${i ? '' : 'on'}" aria-label="Avaliação ${i + 1}"></button>`).join('');
    const go = n => { const rs = $$('.rv', tr), bs = $$('button', ds); rs[ri].classList.remove('on'); rs[ri].classList.add('out'); rs[ri].setAttribute('aria-hidden', true); const o = rs[ri]; setTimeout(() => o.classList.remove('out'), 700); ri = (n + rs.length) % rs.length; rs[ri].classList.add('on'); rs[ri].setAttribute('aria-hidden', false); bs.forEach((b, i) => b.classList.toggle('on', i === ri)); };
    ds.onclick = e => { const b = e.target.closest('button'); if (b) { go($$('button', ds).indexOf(b)); auto(); } };
    const auto = () => { clearInterval(rt); if (!M.reduced()) rt = setInterval(() => go(ri + 1), 5000); };
    tr.onmouseenter = () => clearInterval(rt); tr.onmouseleave = auto;
    let sx = 0; tr.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    tr.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(ri + (dx < 0 ? 1 : -1)); auto(); } });
    auto();
  }

  /* ---------- header ---------- */
  function headerH() { document.documentElement.style.setProperty('--hh', $('#top').offsetHeight + 'px'); }
  M.onScroll((y, vh) => { document.body.classList.toggle('scrolled', y > 30); document.body.classList.toggle('past', y > vh * .9); return false; });
  const secs = ['cardapio', 'sobre', 'contato'].map(id => document.getElementById(id));
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' }).observe(secs[0]);
  secs.slice(1).forEach(s => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' }).observe(s));
  $$('.btn').forEach(b => M.magnet(b));

  /* ---------- abertura ---------- */
  const stage = $('#stage');
  const fire = M.embers($('#embers'));
  const op = M.intro({
    stage, img: $('#hImg'), photo: $('.h-photo'), glow: $('.h-glow'), title: $('.h-title'),
    ins: $$('[data-in]'), extras: [$('.scroll-cue'), $('.demo-tag')], fire,
    onDone: () => { $('#skip').hidden = true; $('#replay').hidden = false; try { sessionStorage.setItem('brasa-intro', 1); } catch (e) {} }
  });
  $('#skip').addEventListener('click', () => op.skip());
  $('#replay').addEventListener('click', () => {
    scrollTo({ top: 0, behavior: 'auto' });
    $('#replay').hidden = true; $('#skip').hidden = false; op.play();
  });
  /* pular com scroll/tecla também (não prende a pessoa na abertura) */
  const early = () => { if (!op.done && scrollY > 40) op.skip(); };
  addEventListener('scroll', early, { passive: true });
  M.hero($('#hero'), stage);

  /* ---------- painel → site em tempo real ---------- */
  addEventListener('storage', e => {
    if (e.key !== S.KEY) return;
    DB = S.load(); C = DB.config;
    renderTops(); renderCombo(); horario();
    if (!byId(featId)) featId = null;
    const keep = featId; setCat(cat, { force: true, keepFeat: true }); if (keep) setFeat(keep);
    toast('Cardápio atualizado pelo painel');
  });

  /* ---------- início ---------- */
  headerH(); addEventListener('resize', () => { headerH(); movePill(false); });
  renderTops(); renderTabs(); renderCombo(); horario(); reviews();
  $('#items').innerHTML = itemsOf(cat).map(itemHTML).join('');
  setFeat(itemsOf(cat)[0].id);
  $('#items').className = 'items ' + view;
  $$('#items .it').forEach(x => x.classList.toggle('sel', x.dataset.id === featId));
  cartUI(false);
  M.depth(() => $$('#tops .tcard'), (el, i) => [0, -46, -14, -60][i] || 0);
  M.depth(() => $$('.st'), el => -60 * (+el.dataset.depth || 1));
  M.sdFallback(); M.reveal();
  /* quem volta na mesma sessão não precisa rever a abertura inteira */
  let seen = false; try { seen = !!sessionStorage.getItem('brasa-intro'); } catch (e) {}
  op.play(); if (seen || location.hash) op.skip();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { headerH(); movePill(false); });
})();
