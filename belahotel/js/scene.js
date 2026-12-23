/* Bela Hotel · hero fotográfico em camadas (imagens conceituais geradas, DEMO / CONCEITO)
   Três fotos da fachada (dia, fim de tarde, noite) em crossfade, com brilho quente progressivo
   e micro-parallax. A luz é controlada pelo atributo data-t do container: "day" | "dusk" | "night".
   Para um hotel real: troque img/hero-dia.webp, img/hero-tarde.webp e img/hero-noite.webp pelas fotos do cliente. */
(function () {
  const FOTOS = [
    { t: 'day', src: 'img/hero-dia', alt: 'Fachada do Bela Hotel de dia, com piscina e palmeiras (imagem conceitual)' },
    { t: 'dusk', src: 'img/hero-tarde', alt: 'Fachada do Bela Hotel ao entardecer (imagem conceitual)' },
    { t: 'night', src: 'img/hero-noite', alt: 'Fachada do Bela Hotel à noite, com luzes acesas refletidas na piscina (imagem conceitual)' }
  ];
  function mount(el) {
    el.innerHTML = `<div class="ph-move">${FOTOS.map((f, i) => `<picture class="ph" data-t="${f.t}"><source media="(max-width:760px)" srcset="${f.src}-m.webp"><img src="${f.src}.webp" alt="${f.alt}" ${i ? '' : 'fetchpriority="high"'} decoding="async"></picture>`).join('')}</div>
      <div class="ph-glow"></div><div class="ph-grain"></div><div class="ph-vig"></div><span class="ph-tag">Imagem conceitual · DEMO</span>`;
    return el;
  }
  /* compatibilidade com a versão ilustrada: a luz agora vem das próprias fotos */
  function luzes() { return []; }
  window.BelaScene = { mount, luzes, FOTOS };
})();
