/* Santa Lucci · story de abertura + movimento guiado pelo scroll (StayPulse)
   O story é um MP4 16:9 (img/story/story.mp4) gerado dos 12 quadros do storyboard, com trilha própria a 150 BPM.
   Para trocar pelo vídeo final da pizzaria: substitua story.mp4 (mesmo nome) e, se a duração mudar, ajuste STORY.t abaixo. */
(function () {
  const STORY = {
    src: 'img/story/story.mp4',
    // início de cada quadro (segundos) e nome do storyboard
    t: [0, .8, 1.6, 2.4, 3.2, 4.0, 4.8, 5.6, 6.4, 7.2, 8.0, 8.8],
    fim: 10,
    nomes: ['Close macro', 'Clove grip', 'Lift start', 'Olive detail', 'Cheese pull', 'Stretch peak', 'Threads', 'Pull back', 'Crust angle', 'Full slice', 'Table scene', 'Cada fatia é uma tentação'],
    pt: ['Queijo dourado de perto', 'A luva preta segura a fatia', 'A fatia começa a subir', 'A azeitona em detalhe', 'O queijo começa a puxar', 'O ponto mais alto do puxa-puxa', 'Fios de mussarela', 'A câmera se afasta', 'A borda vista de lado', 'A fatia inteira', 'A pizza na mesa', 'Aqui, cada fatia é uma tentação']
  };
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const SDT = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
  document.documentElement.classList.add(SDT ? 'sdt' : 'no-sdt');

  /* ---------- player ---------- */
  const v = $('#sv'), hero = $('#inicio'), segs = $('#segs'), lab = $('#segL'), fin = $('#finImg');
  const idxAt = t => { let i = 0; STORY.t.forEach((s, k) => { if (t >= s - .01) i = k; }); return i; };
  segs.innerHTML = STORY.t.map((s, i) => `<button class="sg" data-i="${i}" aria-label="Quadro ${String(i + 1).padStart(2, '0')}: ${STORY.nomes[i]}"><i></i><span>${String(i + 1).padStart(2, '0')} · ${STORY.nomes[i]}</span></button>`).join('');
  const sgs = $$('#segs .sg');
  let cur = -1, ended = false;
  function paint(t) {
    const i = idxAt(t);
    sgs.forEach((b, k) => {
      const a = STORY.t[k], z = STORY.t[k + 1] || STORY.fim;
      b.style.setProperty('--f', k < i ? 1 : k > i ? 0 : clamp((t - a) / (z - a)).toFixed(3));
      b.classList.toggle('on', k === i);
    });
    if (i !== cur) {
      cur = i; lab.textContent = `${String(i + 1).padStart(2, '0')} · ${STORY.nomes[i]}`;
      hero.dataset.f = i + 1;
      hero.classList.toggle('fin', i === 11);
      /* palavras da chamada acendem no ritmo do cheese pull (quadros 05–07) */
      $$('.kw b').forEach((w, k) => w.classList.toggle('lit', i >= 4 + k));
    }
  }
  let raf = 0;
  const loop = () => { paint(v.currentTime); if (!v.paused && !v.ended) raf = requestAnimationFrame(loop); };
  v.addEventListener('play', () => { ended = false; hero.classList.remove('ended', 'still'); $('#rep').classList.remove('hot'); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); setPlayIcon(); });
  v.addEventListener('pause', () => { paint(v.currentTime); setPlayIcon(); });
  v.addEventListener('ended', () => { ended = true; paint(STORY.fim); hero.classList.add('ended'); $('#rep').classList.add('hot'); setPlayIcon(); });
  v.addEventListener('seeked', () => paint(v.currentTime));
  segs.addEventListener('click', e => {
    const b = e.target.closest('.sg'); if (!b) return;
    const wasEnded = v.ended || ended;
    v.currentTime = STORY.t[+b.dataset.i] + .02; paint(v.currentTime);
    if (v.paused && !RM.matches) { const go = () => v.play().catch(() => {}); if (wasEnded) v.addEventListener('seeked', go, { once: true }); else go(); }
  });
  /* teclado na timeline: ← → troca de quadro */
  segs.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault(); const n = clamp(cur + (e.key === 'ArrowRight' ? 1 : -1), 0, 11);
    v.currentTime = STORY.t[n] + .02; paint(v.currentTime); sgs[n].focus();
  });
  $('#rep').addEventListener('click', () => { v.currentTime = 0; v.play().catch(() => {}); });
  $('#skp').addEventListener('click', () => { v.pause(); v.currentTime = STORY.fim - .05; paint(STORY.fim); hero.classList.add('ended'); $('#rep').classList.add('hot'); });
  const setPlayIcon = () => { const p = $('#ply'); p.setAttribute('aria-label', v.paused ? 'Reproduzir story' : 'Pausar story'); p.classList.toggle('paused', v.paused); };
  $('#ply').addEventListener('click', () => { if (v.paused) { if (ended) v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); });
  const mute = $('#mut');
  const setMute = m => { v.muted = m; mute.classList.toggle('on', !m); mute.setAttribute('aria-label', m ? 'Ativar som' : 'Desativar som'); mute.setAttribute('aria-pressed', !m); };
  mute.addEventListener('click', () => { setMute(!v.muted); if (!v.muted && v.paused) v.play().catch(() => {}); });

  /* autoplay sempre mudo; movimento reduzido = quadro final parado, com play manual */
  function start() {
    setMute(true);
    if (RM.matches) { v.removeAttribute('autoplay'); v.pause(); v.currentTime = STORY.fim - .05; hero.classList.add('ended', 'still'); paint(STORY.fim); setPlayIcon(); return; }
    const p = v.play(); if (p) p.catch(() => { hero.classList.add('still'); paint(0); setPlayIcon(); });
  }
  v.addEventListener('error', () => { hero.classList.add('novideo', 'ended'); });
  /* só toca quando está na tela (economiza bateria) */
  let wasPlaying = false;
  new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting && !v.paused) { wasPlaying = true; v.pause(); }
    else if (e.isIntersecting && wasPlaying && !RM.matches) { wasPlaying = false; v.play().catch(() => {}); }
  }), { threshold: .25 }).observe(v);
  if (v.readyState >= 1) start(); else v.addEventListener('loadedmetadata', start, { once: true });
  setTimeout(() => { if (v.readyState < 1) { hero.classList.add('still'); paint(0); } }, 2500);

  /* ---------- scroll: um único rAF ---------- */
  const jobs = []; let tick = false;
  const run = () => { tick = false; const y = scrollY, vh = innerHeight; jobs.forEach(j => j(y, vh)); };
  const kick = () => { if (!tick) { tick = true; requestAnimationFrame(run); } };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);

  /* hero: o story vira um cartão e a próxima seção sobe */
  const stg = $('#stg');
  let sp = 0;
  jobs.push((y, vh) => {
    const r = hero.getBoundingClientRect();
    document.body.classList.toggle('past', r.bottom < vh * .5);
    if (RM.matches) return;
    const range = Math.max(1, hero.offsetHeight - stg.offsetHeight);
    const t = clamp(-r.top / range); sp += (t - sp) * .35; if (Math.abs(t - sp) > .001) kick();
    stg.style.setProperty('--p', sp.toFixed(4));
  });

  /* filme horizontal dos 12 quadros */
  const fw = $('#filmW'), tr = $('#film');
  jobs.push((y, vh) => {
    if (RM.matches || innerWidth < 861) { tr.style.transform = ''; return; }
    const r = fw.getBoundingClientRect(), range = Math.max(1, fw.offsetHeight - vh);
    const t = clamp(-r.top / range), max = tr.scrollWidth - innerWidth + Math.max(32, (innerWidth - 1180) / 2) * 2;
    tr.style.transform = `translate3d(${(-t * max).toFixed(1)}px,0,0)`;
    $('#filmBar').style.setProperty('--t', t.toFixed(4));
    $$('#film .fr').forEach(f => { const b = f.getBoundingClientRect(), c = (b.left + b.width / 2 - innerWidth / 2) / innerWidth; f.style.setProperty('--c', clamp(c, -1, 1).toFixed(3)); });
  });

  /* fallback das animações por scroll */
  if (!SDT) {
    const wipe = $$('.sd-wipe'), cur2 = $$('.sd-curtain');
    jobs.push((y, vh) => {
      if (RM.matches) return;
      wipe.forEach(el => { const r = el.getBoundingClientRect(); el.style.setProperty('--sd', clamp((vh * .98 - r.top) / (vh * .5)).toFixed(3)); });
      cur2.forEach(el => { const r = el.getBoundingClientRect(); el.style.setProperty('--sd', clamp((vh - r.top) / (vh * .8)).toFixed(3)); });
    });
  }
  kick();

  /* ---------- micro-interações ---------- */
  /* botões magnéticos (só mouse) */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', e => {
      const b = e.target.closest('.btn'); if (!b || RM.matches) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px'); b.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * .25).toFixed(1) + 'px');
    });
    document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('.btn'); if (b && !b.contains(e.relatedTarget)) { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); } });
  }
  /* números vivos */
  window.LucciCount = function (el, to, dur = 900) {
    if (RM.matches) { el.textContent = to; return; }
    const t0 = performance.now(), from = 0;
    const st = t => { const k = clamp((t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st);
  };
  window.LucciStory = STORY;
})();
