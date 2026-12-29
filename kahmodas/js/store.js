/* Kah Modas · dados da loja (modo demonstração)
   Nesta versão os dados ficam salvos no navegador (localStorage) e os vídeos enviados pelo painel no IndexedDB.
   Na versão final: dados no Supabase e fotos/vídeos no Cloudflare R2 (até 50 vídeos ativos).
   Fotos e vídeos: do Instagram @kahmodasrg. PREÇOS ILUSTRATIVOS (a confirmar com a loja). */
(function () {
  const KEY = 'kahmodas-demo-v1';

  const CONFIG = {
    whatsapp: '5511975387719',      // DEMO: pedidos de teste chegam na StayPulse. Trocar pelo WhatsApp da Kah Modas.
    whatsappDemo: '5511975387719',
    instagram: 'https://www.instagram.com/kahmodasrg/',
    pedidoMinimoPecas: 1,
    pedidoMinimoValor: 0,
    endereco: 'Rua Dom Bosco, 375 – Rio Grande – RS',
    horario: 'Seg a sex: 10:30–12:30 e 14:00–20:00 · Sáb: 14:00–20:00',
    nap: { nome: 'Kah Modas', rua: 'Rua Dom Bosco, 375', bairro: '', cidade: 'Rio Grande', uf: 'RS', cep: '', telefone: '', email: '' },
    destaques: ['Vestidos', 'Conjuntos', 'Novidades'],
    parcelas: 6,
    limiteVideos: 50,
    /* entregas (valores de exemplo, editáveis no painel) */
    motoboy: [['Centro', 8], ['Cidade Nova', 10], ['Vila São Miguel', 10], ['Parque Marinha', 12], ['Cassino', 15]],
    hidroviaria: { valor: 15, destino: 'São José do Norte' },
    beneficios: [['card', 'Pague no site', 'Pix ou cartão em até 6x'], ['truck', 'Enviamos para todo o Brasil', 'frete calculado pelo CEP'], ['box', 'Motoboy na cidade', 'valor por bairro'], ['pix', 'Compra segura', 'Mercado Pago']],
    sobre: 'Na Kah Modas cada look é escolhido para você arrasar: vestidos, conjuntos, croppeds, shorts, saias e tênis que são tendência, com novidades toda semana. Vem conhecer a nossa loja na Dom Bosco ou compre pelo site: enviamos para todo o Brasil. 💖'
  };

  const CATEGORIAS = ['Vestidos', 'Conjuntos', 'Blusas e croppeds', 'Shorts e saias', 'Tênis'];

  const PMG = ['P', 'M', 'G'], U = ['Único'], PE = ['34', '35', '36', '37', '38', '39'];
  let n = 0;
  const F = a => a.map(x => 'img/p/' + x + '.webp');
  const V = x => ({ video: 'img/videos/' + x + '.mp4', poster: 'img/videos/' + x + '.webp' });
  const P = (nome, categoria, preco, fotos, extra) => Object.assign({
    id: 'p' + (++n), nome, categoria, preco, precoAntigo: null, tamanhos: PMG, cores: [],
    descricao: '', fotos: F(fotos), status: 'publicado', promo: false, destaque: false,
    estoque: null, criado: Date.now() - n * 36e5
  }, extra || {});

  const SEED = {
    aviso: 'NOVIDADES TODA SEMANA · ENVIAMOS PARA TODO O BRASIL · MOTOBOY NA CIDADE · PIX OU CARTÃO EM ATÉ 6X',
    produtos: [
      /* vestidos */
      P('Vestido Canelado Costas Abertas', 'Vestidos', 129.9, ['vestido-canelado-vermelho', 'vestido-canelado-branco', 'vestido-canelado-preto'], Object.assign(V('vestido-canelado-vermelho'), { cores: ['Vermelho', 'Branco', 'Preto'], corFoto: { Vermelho: 0, Branco: 1, Preto: 2 }, destaque: true, selo: 'Mais vendido', descricao: 'Vestido midi canelado com gola halter e recorte nas costas. Veste do 36 ao 42.' })),
      P('Vestido Recorte Frente Única', 'Vestidos', 139.9, ['vestido-recorte-vermelho', 'vestido-recorte-preto', 'vestido-recorte-branco', 'vestido-recorte-marinho'], { cores: ['Vermelho', 'Preto', 'Branco', 'Marinho'], corFoto: { Vermelho: 0, Preto: 1, Branco: 2, Marinho: 3 }, destaque: true, selo: 'Destaque', descricao: 'Vestido longo com amarração frente única e recortes laterais. Tecido com elastano.' }),
      P('Vestido Coqueiros', 'Vestidos', 149.9, ['vestido-coqueiros-rosa', 'vestido-coqueiros-azul', 'vestido-coqueiros-preto'], { cores: ['Rosa', 'Azul', 'Preto'], corFoto: { Rosa: 0, Azul: 1, Preto: 2 }, selo: 'Novidade', destaque: true, descricao: 'Vestido longo de alcinha com nó no busto e estampa de coqueiros.' }),
      P('Vestido Tubinho Tomara que Caia', 'Vestidos', 99.9, ['vestido-tubinho-vermelho', 'vestido-tubinho-azul', 'vestido-tubinho-preto', 'vestido-tubinho-branco'], { precoAntigo: 119.9, promo: true, cores: ['Vermelho', 'Azul', 'Preto', 'Branco'], corFoto: { Vermelho: 0, Azul: 1, Preto: 2, Branco: 3 }, descricao: 'Vestido midi tomara que caia com fenda. O vermelho acompanha corrente.' }),
      /* conjuntos */
      P('Conjunto Amarração Saia Longa', 'Conjuntos', 159.9, ['conjunto-amarracao-rosa', 'conjunto-amarracao-azul'], Object.assign(V('conjunto-amarracao-rosa'), { cores: ['Rosa', 'Azul'], corFoto: { Rosa: 0, Azul: 1 }, destaque: true, selo: 'Exclusivo', descricao: 'Cropped de amarração com babado + saia longa com fenda. Viralizou no nosso Instagram!' })),
      P('Conjunto Crochê e Saia Longa', 'Conjuntos', 169.9, ['conjunto-croche-branco-rosa'], Object.assign(V('conjunto-croche-branco-rosa'), { cores: ['Branco e rosa'], selo: 'Novidade', descricao: 'Top de crochê off-white com saia longa rosa e fenda atrás.' })),
      P('Conjunto Listrado Crochê', 'Conjuntos', 179.9, ['conjunto-listrado-croche'], { cores: ['Vermelho e branco'], descricao: 'Top e saia longa de crochê listrado com cordão na cintura.' }),
      P('Conjunto Capa', 'Conjuntos', 149.9, ['conjunto-capa-branco'], { cores: ['Branco'], descricao: 'Blusa capa de chiffon gola alta + saia curta.' }),
      P('Conjunto Argola', 'Conjuntos', 139.9, ['conjunto-argola-preto'], { cores: ['Preto'], descricao: 'Top faixa com argola + calça flare. Cinto de corrente não incluso.' }),
      /* blusas e croppeds */
      P('Blusa Ombro Único', 'Blusas e croppeds', 79.9, ['blusa-ombro-unico-branca'], { cores: ['Branco'], descricao: 'Blusa de um ombro só em chiffon, com caimento soltinho.' }),
      P('Blusa Amarração', 'Blusas e croppeds', 69.9, ['look-blusa-off-saia-preta'], { cores: ['Off-white'], descricao: 'Blusa de alcinha com amarração na frente.' }),
      P('Cropped Laço', 'Blusas e croppeds', 59.9, ['look-cropped-vermelho-short'], { cores: ['Vermelho'], promo: true, precoAntigo: 69.9, descricao: 'Cropped de alcinha com amarração e babado.' }),
      P('Top Tomara que Caia', 'Blusas e croppeds', 49.9, ['look-tomara-que-caia-jeans'], { cores: ['Off-white'], descricao: 'Top faixa básico, combina com tudo.' }),
      /* shorts e saias */
      P('Short Jeans Estampado', 'Shorts e saias', 119.9, ['look-body-preto-short-estampado'], { tamanhos: ['36', '38', '40', '42'], descricao: 'Short jeans cintura alta com estampa. Na foto com body preto.' }),
      P('Saia Jeans Strass', 'Shorts e saias', 129.9, ['look-top-off-saia-strass', 'look-body-off-saia-jeans'], { tamanhos: ['36', '38', '40', '42'], selo: 'Novidade', descricao: 'Saia jeans curta com aplicação de strass e barra desfiada.' }),
      P('Short Onça', 'Shorts e saias', 109.9, ['look-top-marinho-short-onca', 'look-cropped-preto-short-onca'], { tamanhos: ['36', '38', '40', '42'], cores: ['Azul', 'Preto'], corFoto: { Azul: 0, Preto: 1 }, descricao: 'Short jeans com estampa de onça e corrente de corações.' }),
      /* tênis */
      P('Tênis Plataforma', 'Tênis', 199.9, ['tenis-plataforma-branco'], { tamanhos: PE, cores: ['Branco'], destaque: true, descricao: 'Tênis branco com sola plataforma.' }),
      P('Tênis Camurça', 'Tênis', 219.9, ['tenis-camurca-bege'], { tamanhos: PE, cores: ['Bege'], selo: 'Novidade', descricao: 'Tênis de camurça com sola tratorada.' }),
      P('Tênis Skate', 'Tênis', 209.9, ['tenis-skate-preto'], { tamanhos: PE, cores: ['Preto'], descricao: 'Tênis estilo skate, preto com sola branca.' })
    ],
    pedidos: [
      { id: 'o1', num: 1001, data: Date.now() - 864e5, entrega: '', nome: 'Juliana (cliente exemplo)', cpf: '', tel: '(53) 98888-7777', cep: '', end: 'Rua Exemplo', numero: '50', bairro: 'Centro', cidade: 'Rio Grande - RS', forma: 'Motoboy · Centro', obs: 'Pedido de exemplo da demonstração',
        itens: [{ nome: 'Vestido Canelado Costas Abertas', cor: 'Vermelho', tam: 'M', qtd: 1, preco: 129.9 }, { nome: 'Tênis Plataforma', cor: 'Branco', tam: '36', qtd: 1, preco: 199.9 }], status: 'novo' }
    ],
    seq: 1001,
    banners: [
      { id: 'b1', ativo: true, pronta: false, img: 'img/videos/vestido-canelado-vermelho.webp', video: 'img/videos/vestido-canelado-vermelho.mp4', l1: 'Moda que marca', l2: 'seu estilo', sub: 'Looks incríveis, qualidade e tendências para você arrasar.', cupom: '', botao: 'Comprar looks', cat: 'Vestidos', fundo: 'pink', corTx: '' },
      { id: 'b2', ativo: true, pronta: false, modelo: 'vitrine', img: 'img/p/conjunto-amarracao-rosa.webp', imgs: ['img/p/conjunto-amarracao-rosa.webp', 'img/p/conjunto-croche-branco-rosa.webp', 'img/p/conjunto-listrado-croche.webp'], l1: 'Conjuntos', l2: 'que viralizam', sub: 'Os queridinhos do nosso Instagram', cupom: '', botao: 'Ver conjuntos', cat: 'Conjuntos', fundo: 'natal', corTx: '' },
      { id: 'b3', ativo: true, pronta: false, img: 'img/p/tenis-plataforma-branco.webp', l1: 'Tênis para', l2: 'todos os looks', sub: '10% OFF com o cupom KAH10', cupom: 'KAH10', botao: 'Ver tênis', cat: 'Tênis', fundo: 'mar' }
    ],
    faixas: [
      { id: 'f1', ativo: true, img: 'img/p/vestido-coqueiros-rosa.webp', l1: 'Vestidos', l2: 'longos', sub: 'Para todas as ocasiões', cat: 'Vestidos', fundo: 'rose' },
      { id: 'f2', ativo: true, img: 'img/p/conjunto-croche-branco-rosa.webp', l1: 'Conjuntos', l2: 'em alta', sub: 'Os mais pedidos da semana', cat: 'Conjuntos', fundo: 'natal' },
      { id: 'f3', ativo: true, img: 'img/p/look-top-off-saia-strass.webp', l1: 'Shorts', l2: 'e saias', sub: 'Jeans, strass e onça', cat: 'Shorts e saias', fundo: 'tif' }
    ],
    cupons: [{ codigo: 'KAH10', pct: 10, ativo: true }],
    videos: [
      { id: 'v1', titulo: 'Conjunto amarração rosa', categoria: 'Conjuntos', capa: 'img/videos/conjunto-amarracao-rosa.webp', url: 'img/videos/conjunto-amarracao-rosa.mp4', views: '', status: 'publicado' },
      { id: 'v2', titulo: 'Vestido canelado vermelho', categoria: 'Vestidos', capa: 'img/videos/vestido-canelado-vermelho.webp', url: 'img/videos/vestido-canelado-vermelho.mp4', views: '', status: 'publicado' },
      { id: 'v3', titulo: 'Crochê + saia longa', categoria: 'Novidades', capa: 'img/videos/conjunto-croche-branco-rosa.webp', url: 'img/videos/conjunto-croche-branco-rosa.mp4', views: '', status: 'publicado' }
    ]
  };

  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.produtos) { s.pedidos = s.pedidos || []; s.seq = s.seq || 1000; ['banners', 'faixas', 'cupons', 'videos'].forEach(k => { if (!s[k]) s[k] = JSON.parse(JSON.stringify(SEED[k])); }); return s; } } catch (e) {}
    return JSON.parse(JSON.stringify(SEED));
  }
  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch (e) { return false; }   // memória cheia (fotos ou vídeos demais)
  }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }

  /* ilustração quando o produto ainda não tem foto */
  function ilustracao() {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240"><rect width="200" height="240" fill="#FFF0F7"/><g fill="#F06BAE"><path d="M66 60c20 14 48 14 68 0l-8 30H74zM70 120h60l-14 30H84z"/></g></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function fotosDe(p) { return (p.fotos && p.fotos.filter(Boolean).length) ? p.fotos.filter(Boolean) : [ilustracao(p)]; }

  const brl = v => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const totalPed = p => { const v = (p.itens || []).reduce((a, i) => a + i.qtd * i.preco, 0); return Math.max(0, v - (p.desconto || 0)); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  window.CoralliStore = { KEY, CONFIG, CATEGORIAS, load, save, reset, fotosDe, ilustracao, brl, uid, totalPed };
})();
