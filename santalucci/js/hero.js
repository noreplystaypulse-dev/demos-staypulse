/* Santa Lucci · vídeo de abertura + movimento guiado pelo scroll (StayPulse)
   Vídeo: assets/santa-lucci-story.mp4 (10s, 16:9, com áudio). Pôster: último quadro (assets/santa-lucci-story-poster.jpg).
   Para trocar o vídeo: substitua os dois arquivos com o mesmo nome. Se o texto final do vídeo aparecer em outro
   momento, ajuste TEXTO_NO_VIDEO (segundos) para o título do site sair de cena na hora certa. */
(function () {
  const TEXTO_NO_VIDEO = 8.45;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const SDT = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
  document.documentElement.classList.add(SDT ? 'sdt' : 'no-sdt');

  /* ---------- vídeo ---------- */
  const v = $('#sv'), hero = $('#inicio'), mut = $('#mut');
  const still = () => { hero.classList.add('still'); v.pause(); v.removeAttribute('autoplay'); };
  const setMute = m => {
    v.muted = m; mut.classList.toggle('on', !m);
    mut.setAttribute('aria-pressed', String(!m)); mut.setAttribute('aria-label', m ? 'Ativar som' : 'Silenciar');
    $('#mutT').textContent = m ? 'Som' : 'Silenciar';
  };
  setMute(true);
  if (RM.matches) still();
  else { const p = v.play(); if (p) p.catch(() => {}); }   // autoplay mudo; se o navegador bloquear, fica o pôster
  v.addEventListener('error', still, true);
  v.querySelector('source').addEventListener('error', still);
  /* o título do site sai quando o próprio vídeo mostra a frase final (sem texto duplicado) */
  v.addEventListener('timeupdate', () => hero.classList.toggle('vt', v.currentTime >= TEXTO_NO_VIDEO));
  mut.addEventListener('click', () => {
    if (hero.classList.contains('still')) { hero.classList.remove('still'); }
    setMute(!v.muted); v.play().catch(() => {});
  });
  $('#rep').addEventListener('click', () => {
    if (hero.classList.contains('still')) hero.classList.remove('still');
    v.currentTime = 0; hero.classList.remove('vt'); v.play().catch(() => {});
  });
  RM.addEventListener && RM.addEventListener('change', e => { if (e.matches) still(); });
  /* só toca quando está na tela */
  let auto = false;
  new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting && !v.paused) { auto = true; v.pause(); }
    else if (e.isIntersecting && auto && !hero.classList.contains('still')) { auto = false; v.play().catch(() => {}); }
  }), { threshold: .2 }).observe(v);

  /* ---------- scroll: um único rAF ---------- */
  const jobs = []; let tick = false;
  const run = () => { tick = false; const vh = innerHeight; jobs.forEach(j => j(vh)); };
  const kick = () => { if (!tick) { tick = true; requestAnimationFrame(run); } };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);

  /* o vídeo vira um cartão e o conteúdo sobe por cima (só no computador) */
  const stg = $('#stg'); let sp = 0;
  jobs.push(vh => {
    const r = hero.getBoundingClientRect();
    document.body.classList.toggle('past', r.bottom < vh * .55);
    if (RM.matches || innerWidth < 881) { stg.style.setProperty('--p', 0); return; }
    const range = Math.max(1, hero.offsetHeight - stg.offsetHeight);
    const t = clamp(-r.top / range); sp += (t - sp) * .35; if (Math.abs(t - sp) > .001) kick();
    stg.style.setProperty('--p', sp.toFixed(4));
  });
  if (!SDT) {
    const wipe = $$('.sd-wipe'), cur = $$('.sd-curtain');
    jobs.push(vh => {
      if (RM.matches) return;
      wipe.forEach(el => { const r = el.getBoundingClientRect(); el.style.setProperty('--sd', clamp((vh * .98 - r.top) / (vh * .5)).toFixed(3)); });
      cur.forEach(el => { const r = el.getBoundingClientRect(); el.style.setProperty('--sd', clamp((vh - r.top) / (vh * .8)).toFixed(3)); });
    });
  }
  kick();

  /* ---------- micro-interações ---------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', e => {
      const b = e.target.closest && e.target.closest('.btn'); if (!b || RM.matches) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px'); b.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * .25).toFixed(1) + 'px');
    });
    document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('.btn'); if (b && !b.contains(e.relatedTarget)) { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); } });
  }
  window.LucciCount = function (el, to, dur = 900) {
    if (RM.matches) { el.textContent = to; return; }
    const t0 = performance.now();
    const st = t => { const k = clamp((t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st);
  };
})();
