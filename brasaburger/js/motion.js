/* Brasa Burger · motor de movimento
   - abertura cinematográfica (Web Animations API, pulável e repetível)
   - scroll que conduz a narrativa: variáveis --p/--sd/--sdp num único rAF (fallback de animation-timeline)
   - FLIP para filtros, troca de produto e mudança de layout
   - números vivos, inclinação magnética, botões magnéticos, brasas no canvas
   Tudo respeita prefers-reduced-motion. */
(function () {
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const FINE = matchMedia('(hover: hover) and (pointer: fine)');
  const E = { out: 'cubic-bezier(.16,1,.3,1)', out2: 'cubic-bezier(.22,1,.36,1)', in: 'cubic-bezier(.55,0,.75,.2)', cut: 'cubic-bezier(.77,0,.18,1)', cam: 'cubic-bezier(.33,0,.12,1)' };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduced = () => RM.matches;
  const SDT = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
  document.documentElement.classList.add(SDT ? 'sdt' : 'no-sdt');

  /* ---------- letras ---------- */
  function split(el) {
    if (el.dataset.done) return el.querySelectorAll('.ch');
    const t = el.textContent; el.textContent = '';
    [...t].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? '\u00a0' : c; el.appendChild(s); });
    el.dataset.done = 1;
    return el.querySelectorAll('.ch');
  }

  /* ---------- brasas (canvas leve, pausa fora da tela) ---------- */
  function embers(cv) {
    const ctx = cv.getContext('2d'); let W = 0, H = 0, dpr = 1, on = false, raf = 0, ps = [], power = 0, target = 0;
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const N = () => innerWidth < 760 ? 26 : 46;
    const spawn = (p, init) => {
      p.x = W * (innerWidth < 760 ? .2 + Math.random() * .6 : .42 + Math.random() * .5);
      p.y = init ? Math.random() * H : H * (.75 + Math.random() * .3);
      p.vy = -(.25 + Math.random() * .9); p.vx = (Math.random() - .5) * .3; p.r = .6 + Math.random() * 1.8;
      p.life = 0; p.max = 160 + Math.random() * 260; p.w = Math.random() * 6.28; return p;
    };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      power += (target - power) * .05;
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
      for (const p of ps) {
        p.life++; p.w += .03; p.x += p.vx + Math.sin(p.w) * .35; p.y += p.vy;
        const k = p.life / p.max; if (k >= 1 || p.y < -10) { spawn(p); continue; }
        const a = Math.sin(Math.PI * k) * .85 * power;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(255,210,120,${a})`); g.addColorStop(.4, `rgba(255,120,30,${a * .55})`); g.addColorStop(1, 'rgba(255,80,0,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.29); ctx.fill();
      }
    };
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? start() : stop()));
    function start() { if (on || reduced()) return; on = true; size(); if (!ps.length) ps = Array.from({ length: N() }, () => spawn({}, true)); tick(); }
    function stop() { on = false; cancelAnimationFrame(raf); }
    addEventListener('resize', () => on && size());
    io.observe(cv);
    return { set(v) { target = v; }, start, stop };
  }

  /* ---------- abertura ---------- */
  function intro(o) {
    const { stage, img, photo, glow, title, ins, extras, fire, onDone } = o;
    let anims = [], done = false, tm = [];
    const chars = [];
    title.querySelectorAll('[data-split]').forEach((w, li) => split(w).forEach((c, i) => chars.push([c, li, i])));
    function finish() {
      if (done) return; done = true;
      document.body.classList.remove('intro-on');
      anims.forEach(a => { try { a.cancel(); } catch (e) {} }); anims = [];
      tm.forEach(clearTimeout); tm = [];
      fire && fire.set(1);
      onDone && onDone();
    }
    function play() {
      done = false; anims = [];
      document.body.classList.add('intro-on');
      if (reduced()) { finish(); return; }
      const A = (el, kf, op) => { const a = el.animate(kf, Object.assign({ fill: 'both' }, op)); anims.push(a); return a; };
      A(photo, [{ opacity: 0 }, { opacity: 1 }], { duration: 1100, easing: E.out2 });
      const cam = A(img, [
        { transform: 'scale(1.42) translate3d(-4%,5%,0)', filter: 'brightness(.12) saturate(.5) contrast(1.2)' },
        { transform: 'scale(1.18) translate3d(-1.5%,2%,0)', filter: 'brightness(.8) saturate(1.05) contrast(1.08)', offset: .48 },
        { transform: 'scale(1) translate3d(0,0,0)', filter: 'brightness(1) saturate(1) contrast(1)' }
      ], { duration: 3400, easing: E.cam });
      A(glow, [{ opacity: 0 }, { opacity: 1 }], { duration: 1600, delay: 500, easing: E.out2 });
      tm.push(setTimeout(() => fire && fire.set(1), 650));
      chars.forEach(([c, li, i]) => A(c, [{ transform: 'translate3d(0,110%,0) rotate(6deg)' }, { transform: 'translate3d(0,0,0) rotate(0)' }], { duration: 1000, delay: 1050 + li * 170 + i * 30, easing: E.out }));
      ins.forEach((el, i) => A(el, [{ opacity: 0, transform: 'translate3d(0,18px,0)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: [700, 1750, 1950, 2150][i] || 2200, easing: E.out }));
      extras.forEach(el => A(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, delay: 2500, easing: E.out2 }));
      cam.finished.then(finish).catch(() => {});
    }
    return { play, skip() { anims.forEach(a => { try { a.finish(); } catch (e) {} }); finish(); }, get done() { return done; } };
  }

  /* ---------- scroll: um único rAF ---------- */
  const jobs = [];
  let running = false, lastY = -1;
  function loop() {
    const y = scrollY, vh = innerHeight; let busy = false;
    for (const j of jobs) if (j(y, vh, y !== lastY)) busy = true;
    lastY = y;
    if (busy || running) requestAnimationFrame(loop); else ticking = false;
  }
  let ticking = false;
  const kick = () => { if (!ticking) { ticking = true; requestAnimationFrame(loop); } };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  function onScroll(fn) { jobs.push(fn); kick(); }

  /* hero: --p suavizado + parallax do mouse */
  function hero(wrap, stage) {
    let p = 0, mx = 0, my = 0, tx = 0, ty = 0;
    if (FINE.matches) stage.addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; kick(); });
    stage.addEventListener('pointerleave', () => { tx = ty = 0; kick(); });
    onScroll((y, vh) => {
      if (reduced()) { stage.style.setProperty('--p', 0); return false; }
      const range = Math.max(1, wrap.offsetHeight - vh);
      const t = clamp(y / range);
      const k = innerWidth < 760 ? .22 : .12;
      p += (t - p) * k; mx += (tx - mx) * .08; my += (ty - my) * .08;
      stage.style.setProperty('--p', p.toFixed(4)); stage.style.setProperty('--mx', mx.toFixed(4)); stage.style.setProperty('--my', my.toFixed(4));
      return Math.abs(t - p) > .0005 || Math.abs(tx - mx) > .001 || Math.abs(ty - my) > .001;
    });
  }

  /* parallax assimétrico: cada elemento com sua velocidade */
  function depth(get, speedOf) {
    onScroll((y, vh) => {
      const els = typeof get === 'function' ? get() : get;
      if (reduced() || innerWidth < 761) { els.forEach(el => el.style.setProperty('--py', '0px')); return false; }
      const rs = els.map(el => el.getBoundingClientRect());
      rs.forEach((r, i) => { const d = (r.top + r.height / 2 - vh / 2) / vh; els[i].style.setProperty('--py', (d * speedOf(els[i], i)).toFixed(1) + 'px'); });
      return false;
    });
  }

  /* fallback das animações por scroll (navegadores sem animation-timeline) */
  function sdFallback() {
    if (SDT) return;
    const cur = [...document.querySelectorAll('.sd-curtain')], wip = [...document.querySelectorAll('.sd-wipe')], par = [...document.querySelectorAll('.sd-par')];
    onScroll((y, vh) => {
      if (reduced()) return false;
      const a = cur.map(e => e.getBoundingClientRect()), b = wip.map(e => e.getBoundingClientRect()), c = par.map(e => e.getBoundingClientRect());
      a.forEach((r, i) => cur[i].style.setProperty('--sd', clamp((vh - r.top) / (vh * .85)).toFixed(4)));
      b.forEach((r, i) => wip[i].style.setProperty('--sd', clamp((vh * .98 - r.top) / (vh * .45)).toFixed(4)));
      c.forEach((r, i) => par[i].style.setProperty('--sdp', clamp((vh - r.top) / (vh + r.height)).toFixed(4)));
      return false;
    });
  }

  /* revelações por IntersectionObserver */
  function reveal(root = document) {
    const els = [...root.querySelectorAll('[data-rv]:not(.in)')];
    if (reduced() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    els.forEach((e, i) => { if (!e.style.getPropertyValue('--d')) e.style.setProperty('--d', (i % 4) * .07 + 's'); io.observe(e); });
  }

  /* ---------- FLIP ---------- */
  function snap(els) { const m = new Map(); els.forEach(el => m.set(el.dataset.key || el, el.getBoundingClientRect())); return m; }
  function flip(container, mutate, o = {}) {
    const sel = o.sel || '[data-key]';
    const before = snap([...container.querySelectorAll(sel)]);
    mutate();
    if (reduced()) return;
    const after = [...container.querySelectorAll(sel)];
    let n = 0;
    after.forEach(el => {
      const r0 = before.get(el.dataset.key), r1 = el.getBoundingClientRect();
      if (r0) {
        const dx = r0.left - r1.left, dy = r0.top - r1.top, sx = r0.width / r1.width, sy = r0.height / r1.height;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < .01) return;
        el.animate([{ transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: o.dur || 620, easing: E.out });
      } else {
        el.animate([{ opacity: 0, transform: 'translate3d(0,26px,0) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: Math.min(n++, 10) * 45, easing: E.out, fill: 'backwards' });
      }
    });
  }
  /* sai antes de trocar (para filtros) */
  function leave(els) {
    if (reduced() || !els.length) return Promise.resolve();
    return Promise.all(els.map((el, i) => el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate3d(0,-12px,0) scale(.97)' }], { duration: 220, delay: Math.min(i, 6) * 18, easing: E.in, fill: 'forwards' }).finished.catch(() => {})));
  }
  /* elemento compartilhado: uma imagem "voa" de A para B */
  function shared(fromImg, toImg, o = {}) {
    if (reduced() || !fromImg || !toImg) return Promise.resolve();
    const a = fromImg.getBoundingClientRect(), b = toImg.getBoundingClientRect();
    if (!a.width || !b.width) return Promise.resolve();
    const f = document.createElement('div'); f.className = 'flyer';
    f.style.cssText = `left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px;border-radius:${o.r1 || 16}px`;
    const im = new Image(); im.src = toImg.currentSrc || toImg.src; im.style.objectPosition = getComputedStyle(toImg).objectPosition; im.style.transform = toImg.style.transform || ''; f.appendChild(im);
    document.body.appendChild(f);
    toImg.style.visibility = 'hidden';
    const an = f.animate([
      { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, borderRadius: (o.r0 || 14) + 'px', transformOrigin: '0 0' },
      { transform: 'none', borderRadius: (o.r1 || 16) + 'px', transformOrigin: '0 0' }
    ], { duration: o.dur || 680, easing: E.out });
    return an.finished.catch(() => {}).then(() => { toImg.style.visibility = ''; f.remove(); });
  }
  /* produto voando até o carrinho */
  function toCart(img, target) {
    if (reduced() || !img || !target) return Promise.resolve();
    const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    if (!a.width) return Promise.resolve();
    const s = Math.min(a.width, a.height, 140);
    const f = document.createElement('div'); f.className = 'flyer';
    f.style.cssText = `left:${a.left + a.width / 2 - s / 2}px;top:${a.top + a.height / 2 - s / 2}px;width:${s}px;height:${s}px;border-radius:50%`;
    const im = new Image(); im.src = img.currentSrc || img.src; f.appendChild(im); document.body.appendChild(f);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const an = f.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * .55}px,${dy * .55 - 90}px) scale(.55)`, opacity: 1, offset: .55 },
      { transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: .3 }
    ], { duration: 820, easing: E.out2 });
    return an.finished.catch(() => {}).then(() => f.remove());
  }

  /* ---------- números vivos ---------- */
  const fmtBRL = v => 'R$ ' + v.toFixed(2).replace('.', ',');
  function count(el, to, fmt = fmtBRL, dur = 520) {
    const from = +el.dataset.v || 0; el.dataset.v = to;
    if (reduced() || from === to || !el.isConnected) { el.textContent = fmt(to); return; }
    const t0 = performance.now(); cancelAnimationFrame(el._raf);
    const step = t => { const k = clamp((t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(from + (to - from) * e); if (k < 1) el._raf = requestAnimationFrame(step); };
    el._raf = requestAnimationFrame(step);
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)', offset: .3 }, { transform: 'scale(1)' }], { duration: 480, easing: E.out });
  }

  /* ---------- tato: inclinação e magnetismo ---------- */
  function tilt(el, max = 7) {
    if (!FINE.matches) return;
    let r = null;
    el.addEventListener('pointerenter', () => { r = el.getBoundingClientRect(); el.classList.add('tilting'); });
    el.addEventListener('pointermove', e => {
      if (reduced()) return; r = r || el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((x - .5) * max).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * max).toFixed(2) + 'deg');
      el.style.setProperty('--lx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--ly', (y * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', () => { el.classList.remove('tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); r = null; });
  }
  function magnet(el, k = .22) {
    if (!FINE.matches) return;
    el.addEventListener('pointermove', e => {
      if (reduced()) return; const r = el.getBoundingClientRect();
      el.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * k).toFixed(1) + 'px'); el.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * k).toFixed(1) + 'px');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--bx', '0px'); el.style.setProperty('--by', '0px'); });
  }
  /* micro-feedback: carregando → ok → volta */
  function feedback(btn, okText) {
    if (btn._fb) return Promise.resolve();
    btn._fb = 1; const lbl = btn.querySelector('.lbl'); const old = lbl ? lbl.textContent : null;
    btn.classList.add('is-busy');
    return new Promise(res => setTimeout(() => {
      btn.classList.remove('is-busy'); btn.classList.add('is-ok'); if (lbl && okText) lbl.textContent = okText;
      res();
      setTimeout(() => { btn.classList.remove('is-ok'); if (lbl && old != null) lbl.textContent = old; btn._fb = 0; }, 1100);
    }, reduced() ? 60 : 380));
  }

  window.BrasaMotion = { E, RM, FINE, SDT, reduced, clamp, split, embers, intro, hero, depth, sdFallback, reveal, flip, leave, shared, toCart, count, tilt, magnet, feedback, onScroll, kick };
})();
