/* Bela Hotel · movimento: abertura fotográfica, cortina ligada ao scroll, revelações, números e transições.
   Catálogo e comparador usam transições curtas (180–280 ms) com cubic-bezier(.22,1,.36,1).
   Tudo respeita prefers-reduced-motion (sem abertura, sem cortina, sem zoom). */
(function () {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.22,1,.36,1)', EASE_IO = 'cubic-bezier(.65,0,.25,1)';
  const FAST = 240;

  /* ---------- abertura: dia → fim de tarde → noite ---------- */
  let T = [];
  function intro(scene, onEnd) {
    T.forEach(clearTimeout); T = [];
    const b = document.body, ui = document.querySelector('.h-ui');
    const fim = () => { T.forEach(clearTimeout); T = []; b.classList.remove('is-intro'); b.classList.add('intro-done'); if (scene.dataset.t !== 'day' && scene.dataset.t !== 'dusk') scene.dataset.t = 'night'; ui && ui.classList.add('go'); onEnd && onEnd(); };
    if (RM) { scene.dataset.t = 'night'; ui && ui.classList.add('go'); b.classList.remove('is-intro'); b.classList.add('intro-done'); onEnd && onEnd(); return fim; }
    scrollTo(0, 0);
    b.classList.remove('intro-done'); b.classList.add('is-intro');
    if (ui) { ui.classList.remove('go'); void ui.offsetWidth; requestAnimationFrame(() => ui.classList.add('go')); }
    scene.dataset.t = 'day';
    scene.classList.remove('kb'); void scene.offsetWidth; scene.classList.add('kb');
    T.push(setTimeout(() => { scene.dataset.t = 'dusk'; }, 1700));
    T.push(setTimeout(() => { scene.dataset.t = 'night'; }, 3500));
    T.push(setTimeout(fim, 5600));
    return fim;
  }

  /* ---------- título letra a letra / palavras ---------- */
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
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .06 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- hero: micro-parallax + cortina contínua até o manifesto ----------
     --p (0→1) é o progresso do scroll dentro do hero. A cortina do manifesto sobe com borda suave (mask),
     as fotos sobem e escurecem e o texto entra em linhas. Tudo sincronizado num só requestAnimationFrame. */
  function heroScroll(wrap, stage, onP) {
    if (RM) { onP && onP(0); return; }
    let tick = false, mx = 0, my = 0, cur = 0, tgt = 0;
    const move = stage.querySelector('.ph-move');
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    function read() { const r = wrap.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight); tgt = clamp(-r.top / span, 0, 1); }
    function frame() {
      cur += (tgt - cur) * .22; if (Math.abs(tgt - cur) < .0005) cur = tgt;
      stage.style.setProperty('--p', cur.toFixed(4));
      stage.style.setProperty('--c', clamp((cur - .08) / .55, 0, 1).toFixed(4));   // cortina
      stage.style.setProperty('--t', clamp((cur - .42) / .38, 0, 1).toFixed(4));   // texto do manifesto
      if (move) move.style.transform = `translate3d(${mx * -14}px,${my * -10 - cur * 90}px,0) scale(${1.04 + cur * .06})`;
      onP && onP(cur);
      if (cur !== tgt) requestAnimationFrame(frame); else tick = false;
    }
    const req = () => { read(); if (!tick) { tick = true; requestAnimationFrame(frame); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    if (matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e => { if (cur > .5) return; mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
    req();
  }

  /* ---------- números que deslizam (curtos) ---------- */
  const brl = v => (+v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  function num(el, to, fmt) {
    fmt = fmt || brl;
    const from = parseFloat(el.dataset.v);
    el.dataset.v = to;
    if (RM || isNaN(from) || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), d = 280;
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    (function f(t) { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------- FLIP com escalonamento curto ---------- */
  function flip(items, mutate) {
    if (RM) { mutate(); return; }
    const first = new Map(items.map(el => [el, el.getBoundingClientRect()]));
    mutate();
    let k = 0;
    items.concat([...document.querySelectorAll('.rm:not([hidden])')].filter(el => !first.has(el))).forEach(el => {
      if (el.hidden) return; const a = first.get(el), b = el.getBoundingClientRect();
      if (b.bottom < 0 || b.top > innerHeight) return;
      const delay = Math.min(k++, 4) * 40;
      if (!a || !a.height) { el.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay, easing: EASE, fill: 'backwards' }); return; }
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) + Math.abs(dy) > 1) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 280, delay, easing: EASE, fill: 'backwards' });
    });
  }

  /* ---------- ficha: abre a partir da foto do cartão ---------- */
  function rectInset(r) { const W = innerWidth, H = innerHeight; return `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px round 16px)`; }
  function abrir(panel, fromEl) {
    if (RM) return;
    const r = fromEl ? fromEl.getBoundingClientRect() : null;
    panel.animate([{ clipPath: r ? rectInset(r) : 'inset(6% 6% 6% 6% round 24px)', opacity: r ? 1 : 0 }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }], { duration: 380, easing: EASE_IO });
    panel.querySelectorAll('[data-in]').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 200 + i * 40, easing: EASE, fill: 'backwards' }));
  }
  function fechar(panel, toEl, done) {
    if (RM) return done();
    const r = toEl && toEl.getClientRects().length ? toEl.getBoundingClientRect() : null;
    const ok = r && r.bottom > 0 && r.top < innerHeight;
    const a = panel.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }, { clipPath: ok ? rectInset(r) : 'inset(40% 40% 40% 40% round 24px)', opacity: ok ? 1 : 0 }], { duration: 300, easing: EASE_IO });
    a.onfinish = done;
  }
  /* comparador: entra pela direita, colunas escalonadas */
  function lado(panel, sair, done) {
    if (RM) return done && done();
    const k = [{ transform: 'translateX(48px)', opacity: 0 }, { transform: 'none', opacity: 1 }];
    const a = panel.animate(sair ? k.slice().reverse() : k, { duration: sair ? 200 : 280, easing: EASE });
    if (!sair) panel.querySelectorAll('[data-col]').forEach(c => c.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 240, delay: 120 + (+c.dataset.col) * 50, easing: EASE, fill: 'backwards' }));
    if (done) a.onfinish = done;
  }
  /* troca de imagem: crossfade curto com leve deslize */
  function troca(stage, fn) { if (RM) return fn(); stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap'); fn(); }

  window.BelaMotion = { RM, EASE, FAST, intro, letras, palavras, reveal, heroScroll, num, flip, abrir, fechar, lado, troca };
})();
