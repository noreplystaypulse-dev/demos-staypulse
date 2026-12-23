/* Bela Hotel · fotos conceituais dos quartos (imagens geradas para a demo, DEMO / CONCEITO)
   Quando o hotel envia fotos reais pelo painel, elas substituem estas automaticamente.
   Cada item: [arquivo em img/q/ (sem extensão), nome da vista]. Há também a versão -t (miniatura). */
(function () {
  const BASE = 'img/q/';
  const MAP = {
    studio: [['r1', 'Quarto'], ['r1-poltrona', 'Canto de leitura'], ['noite-travesseiros', 'Detalhe'], ['vista-dia', 'Vista da piscina']],
    executiva: [['r2', 'Quarto'], ['r1-janela', 'Janela'], ['noite-abajur', 'À noite'], ['vista-noite', 'Vista']],
    familia: [['r1-m', 'Quarto'], ['r2-m', 'Segundo ambiente'], ['bokeh', 'Ambiente'], ['vista-jardim', 'Jardim e piscina']],
    loft: [['noite', 'Quarto'], ['r2-luz', 'Detalhe'], ['vista-tarde', 'Terraço ao entardecer'], ['vista-noite', 'Vista à noite']],
    acessivel: [['r2-frio', 'Quarto'], ['r1-poltrona-m', 'Circulação livre'], ['noite-travesseiros', 'Detalhe'], ['vista-dia', 'Vista']]
  };
  function of(q) {
    const L = MAP[q.id]; if (!L) return null;
    return L.map(([f, n]) => ({ k: 'img', src: BASE + f + '.webp', thumb: BASE + f + '-t.webp', nome: n, conc: true }));
  }
  function capa(q) {
    if (q.fotos && q.fotos[0]) return { src: q.fotos[0], thumb: q.fotos[0], conc: false };
    const L = of(q); return L ? L[0] : null;
  }
  window.BelaFotos = { of, capa, BASE };
})();
