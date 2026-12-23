/* Bela Hotel · movimento: abertura, cena com scroll, revelações, números animados, transições de fichas.
   Tudo respeita prefers-reduced-motion (sem abertura, sem Ken Burns, sem máscaras). */
(function () {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.22,.8,.18,1)', EASE_IO = 'cubic-bezier(.65,0,.25,1)';
  const $ = id => document.getElementById(id);

  /* ---------- abertura ---------- */
  let T = [];
  function intro(scene, onEnd) {
    T.forEach(clearTimeout); T = [];
    const b = document.body;
    const fim = () => { T.forEach(clearTimeout); T = []; b.classList.remove('is-intro'); b.classList.add('intro-done'); scene.dataset.t = scene.dataset.t === 'day' ? 'day' : 'night'; if (!scene.querySelector('.w.on')) T = T.concat(BelaScene.luzes(scene, true, 300)); onEnd && onEnd(); };
    if (RM) { const u = document.querySelector('.h-ui'); u && u.classList.add('go'); scene.dataset.t = 'night'; BelaScene.luzes(scene, true, 1); b.classList.remove('is-intro'); b.classList.add('intro-done'); onEnd && onEnd(); return fim; }
    scrollTo(0, 0);
    const ui = document.querySelector('.h-ui'); if (ui) { ui.classList.remove('go'); void ui.offsetWidth; requestAnimationFrame(() => ui.classList.add('go')); }
    b.classList.remove('intro-done'); b.classList.add('is-intro');
    BelaScene.luzes(scene, false);
    scene.dataset.t = 'day';
    scene.classList.remove('kb'); void scene.offsetWidth; scene.classList.add('kb');
    T.push(setTimeout(() => { scene.dataset.t = 'dusk'; }, 700));
    T.push(setTimeout(() => { scene.dataset.t = 'night'; T = T.concat(BelaScene.luzes(scene, true, 1700)); }, 2300));
    T.push(setTimeout(fim, 5000));
    return fim;
  }

  /* ---------- título letra a letra ---------- */
  function letras(el) {
    if (el.dataset.split) return; el.dataset.split = 1;
    const t = el.textContent; el.setAttribute('aria-label', t);
    el.innerHTML = [...t].map((c, i) => c === ' ' ? '<span class="ch sp"> </span>' : `<span class="ch" aria-hidden="true" style="--i:${i}"><span>${c}</span></span>`).join('');
  }
  function palavras(el) {
    if (el.dataset.split) return; el.dataset.split = 1;
    el.innerHTML = el.innerHTML.split(/(\s+|<[^>]+>)/).map(p => /^\s+$/.test(p) || /^</.test(p) || !p ? p : `<span class="wd"><span>${p}</span></span>`).join('');
    el.querySelectorAll('.wd').forEach((w, i) => w.style.setProperty('--i', i));
  }

  /* ---------- revelar ao rolar ---------- */
  function reveal(root) {
    const els = (root || document).querySelectorAll('[data-rv]:not(.in)');
    els.forEach(el => { if (el.dataset.rv === 'words') palavras(el); });
    if (RM || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: .08 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- hero com scroll: zoom, parallax e íris ---------- */
  function heroScroll(wrap, scene, iris, ui, onP) {
    if (RM) { iris && iris.style.setProperty('--r', '0%'); return; }
    let tick = false, mx = 0, my = 0;
    const back = scene.querySelector('.sc-back'), mid = scene.querySelector('.sc-mid'), front = scene.querySelector('.sc-front');
    function upd() {
      tick = false;
      const r = wrap.getBoundingClientRect(), vh = innerHeight, span = Math.max(1, r.height - vh), p = Math.min(1, Math.max(0, -r.top / span));
      scene.style.setProperty('--p', p.toFixed(4));
      back.style.transform = `translate3d(${mx * -6}px,${p * 40 + my * -4}px,0)`;
      mid.style.transform = `translate3d(${mx * -14}px,${p * 90 + my * -8}px,0) scale(${1 + p * .06})`;
      front.style.transform = `translate3d(${mx * -30}px,${p * 160 + my * -14}px,0) scale(${1 + p * .14})`;
      if (iris) iris.style.setProperty('--r', (Math.max(0, (p - .18) / .82) * 140).toFixed(2) + '%');
      if (ui) { ui.style.opacity = Math.max(0, 1 - p * 3.2); ui.style.transform = `translateY(${-p * 80}px)`; }
      onP && onP(p);
    }
    const req = () => { if (!tick) { tick = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    if (matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; req(); }, { passive: true });
    upd();
  }

  /* ---------- números que deslizam ---------- */
  const brl = v => (+v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  function num(el, to, fmt) {
    fmt = fmt || brl;
    const from = parseFloat(el.dataset.v);
    el.dataset.v = to;
    if (RM || isNaN(from) || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), d = 650;
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    (function f(t) { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------- FLIP: reordenar cartões com peso ---------- */
  function flip(items, mutate) {
    if (RM) { mutate(); return; }
    const first = new Map(items.map(el => [el, el.getBoundingClientRect()]));
    mutate();
    items.forEach(el => {
      if (el.hidden) return; const a = first.get(el), b = el.getBoundingClientRect();
      if (!a || !a.height) { el.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 650, easing: EASE }); return; }
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) + Math.abs(dy) > 1) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 700, easing: EASE });
    });
  }

  /* ---------- abrir/fechar ficha a partir do cartão ---------- */
  function abrir(panel, fromEl) {
    if (RM) return;
    const r = fromEl ? fromEl.getBoundingClientRect() : null, W = innerWidth, H = innerHeight;
    const ini = r ? `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px round 18px)` : 'inset(8% 8% 8% 8% round 24px)';
    panel.animate([{ clipPath: ini, opacity: r ? 1 : 0 }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }], { duration: 820, easing: EASE_IO });
    panel.querySelectorAll('[data-in]').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 360 + i * 70, easing: EASE, fill: 'backwards' }));
  }
  function fechar(panel, toEl, done) {
    if (RM) return done();
    const r = toEl && toEl.getClientRects().length ? toEl.getBoundingClientRect() : null, W = innerWidth, H = innerHeight;
    const fin = r && r.bottom > 0 && r.top < H ? `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px round 18px)` : 'inset(50% 50% 50% 50% round 24px)';
    const a = panel.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }, { clipPath: fin, opacity: r ? 1 : 0 }], { duration: 560, easing: EASE_IO });
    a.onfinish = done;
  }
  function lado(panel, sair, done) {
    if (RM) return done && done();
    const k = [{ transform: 'translateX(100%)', opacity: .4 }, { transform: 'none', opacity: 1 }];
    const a = panel.animate(sair ? k.reverse() : k, { duration: sair ? 420 : 720, easing: EASE_IO });
    if (!sair) panel.querySelectorAll('[data-col]').forEach(c => c.animate([{ opacity: 0, transform: 'translateX(40px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 280 + (+c.dataset.col) * 110, easing: EASE, fill: 'backwards' }));
    if (done) a.onfinish = done;
  }
  /* troca de cena com cortina diagonal */
  function troca(stage, fn) {
    if (RM) return fn();
    stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap'); fn();
  }

  window.BelaMotion = { RM, EASE, intro, letras, palavras, reveal, heroScroll, num, flip, abrir, fechar, lado, troca };
})();
