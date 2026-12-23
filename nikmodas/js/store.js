/* Nik Modas Sal da Terra · dados da loja (modo demonstração)
   Nesta versão os dados ficam salvos no navegador (localStorage).
   O painel /admin e o site leem o mesmo lugar, então o que for
   publicado no painel aparece no site do mesmo celular/computador.
   Produtos, preços e tamanhos tirados do catálogo do WhatsApp da loja. */
(function () {
  const KEY = 'nikmodas-demo-v1';

  const CONFIG = {
    whatsapp: '5512997695728',      // WhatsApp da loja (recebe os pedidos)
    whatsappDemo: '5512997695728',
    instagram: 'https://www.instagram.com/nikmodasloja/',
    pedidoMinimoPecas: 1,           // varejo: sem pedido mínimo
    pedidoMinimoValor: 0,
    endereco: 'Rua Prefeito Geraldo Junqueira da Cunha, 106 – Perequê, Ilhabela – SP',
    nap: { nome: 'Nik Modas Sal da Terra', rua: 'Rua Prefeito Geraldo Junqueira da Cunha, 106', bairro: 'Perequê', cidade: 'Ilhabela', uf: 'SP', cep: '11633-018', telefone: '+55 12 99769-5728', email: 'alejandratapariilha@gmail.com' },
    destaques: ['Loja', 'Biquínis', 'Dicas'],
    parcelas: 3,
    beneficios: [['card', 'Todos os cartões', 'e Pix na hora'], ['box', 'Monte seu biquíni', 'top e calcinha separados'], ['truck', 'Entrega em Ilhabela', 'e envio para todo o Brasil'], ['pix', 'Loja no Perequê', 'aberta das 9h às 19h']],
    sobre: 'Monte seu BIQUÍNI! Sua praia começa aqui ☀️ Na Nik Modas Sal da Terra você encontra moda praia pra toda a família: biquínis para montar do seu jeito, maiôs, saídas de praia, moda fitness com proteção UV, bolsas, chapéus e lembrancinhas de Ilhabela. Passe na loja no Perequê ou peça pelo site: entregamos em toda Ilhabela e enviamos para todo o Brasil. 🌴'
  };

  const CATEGORIAS = ['Biquínis', 'Monte seu biquíni', 'Maiôs', 'Saídas e vestidos', 'Fitness e UV', 'Masculino', 'Infantil', 'Bolsas e acessórios'];

  const PG = ['P', 'M', 'G', 'GG'], PEXG = ['P', 'M', 'G', 'GG', 'EXG'], U = ['Único'];
  let n = 0;
  const P = (nome, categoria, preco, foto, extra) => Object.assign({
    id: 'p' + (++n), nome, categoria, preco, precoAntigo: null, tamanhos: PG, cores: [],
    descricao: '', fotos: ['img/p/' + foto + '.webp'], status: 'publicado', promo: false, destaque: false,
    estoque: null, criado: Date.now() - n * 36e5
  }, extra || {});

  const SEED = {
    aviso: 'MONTE SEU BIQUÍNI · Entrega em toda Ilhabela · Enviamos para todo o Brasil · Aceitamos todos os cartões',
    produtos: [
      /* biquínis */
      P('Biquíni Asa Delta', 'Biquínis', 189, 'biquini-asa-delta', { destaque: true, descricao: 'Biquíni asa delta: cavado na medida e muito confortável. Peça queridinha do verão.' }),
      P('Biquíni Fita', 'Biquínis', 159, 'biquini-fita', { promo: true, descricao: 'Biquíni com detalhe em fita, estampa exclusiva.' }),
      P('Conjunto Bronze', 'Biquínis', 159.99, 'conjunto-bronze', { tamanhos: ['P', 'M', 'G'], destaque: true, descricao: 'Biquíni estampado ideal para pegar aquele bronze. Do P ao G.' }),
      P('Biquíni Top', 'Biquínis', 189, 'biquini-top', { descricao: 'Biquíni com top e calcinha estampados, estilo étnico.' }),
      P('Conjunto de Biquíni', 'Biquínis', 189.99, 'conjunto-biquini-lilas', { descricao: 'Conjunto de biquíni lilás. Do P ao GG.' }),
      P('Conjunto Biquíni', 'Biquínis', 189, 'conjunto-biquini-roxo', { destaque: true, descricao: 'Conjunto de biquíni roxo, cortininha com calcinha de laço. Do P ao GG.' }),
      P('Conjunto com bojo removível', 'Biquínis', 189, 'conjunto-bojo-removivel', { descricao: 'Conjunto com bojo removível: mais sustentação e conforto. Do P ao GG.' }),
      P('Conjuntos Modinha', 'Biquínis', 189, 'conjunto-modinha', { tamanhos: PEXG, descricao: 'Conjunto modinha com top de aro e calcinha. Do P ao EXG.' }),
      P('Conjunto Hot Pant', 'Biquínis', 189, 'conjunto-hot-pant', { tamanhos: PEXG, promo: true, descricao: 'Top com bojo + calcinha hot pant de cintura alta. Do P ao EXG.' }),
      P('Conjunto de Saia', 'Biquínis', 189, 'conjunto-de-saia', { descricao: 'Conjunto de saia com 3 peças inclusas.' }),
      P('Biquíni', 'Biquínis', 0, 'biquini-todos-tamanhos', { tamanhos: PEXG, descricao: 'Biquínis em todos os tamanhos. Consulte cores e modelos disponíveis.' }),
      /* monte seu biquíni */
      P('Curtininha Fixo', 'Monte seu biquíni', 89, 'curtininha-fixo', { destaque: true, descricao: 'Top cortininha fixo em várias cores. Combine com a calcinha que preferir. Do P ao GG.' }),
      P('Curtininha (Bojo Removível)', 'Monte seu biquíni', 79, 'curtininha-bojo-removivel', { promo: true, descricao: 'Top cortininha com bojo removível, várias cores. Do P ao GG.' }),
      P('Top', 'Monte seu biquíni', 0, 'top-biquini', { descricao: 'Tops de biquíni em várias cores e modelos. Do P ao GG.' }),
      P('Biquíni Superior', 'Monte seu biquíni', 0, 'biquini-superior', { descricao: 'Parte de cima do biquíni, para montar com a calcinha do seu tamanho.' }),
      P('Calcinha Fita', 'Monte seu biquíni', 69, 'calcinha-fita', { descricao: 'Calcinha de biquíni com fita. Do P ao GG.' }),
      P('Calcinha Fio', 'Monte seu biquíni', 69, 'calcinha-fio', { descricao: 'Calcinha fio dental. Do P ao GG.' }),
      P('Calcinha Bronze', 'Monte seu biquíni', 69, 'calcinha-bronze', { descricao: 'Calcinha de biquíni para marquinha perfeita. Do P ao GG.' }),
      P('Calcinha de regular', 'Monte seu biquíni', 0, 'calcinha-de-regular', { descricao: 'Calcinha com laterais de regular. Do P ao GG.' }),
      P('Calcinhas', 'Monte seu biquíni', 0, 'calcinhas', { descricao: 'Vários modelos de calcinha para montar seu biquíni.' }),
      /* maiôs */
      P('Maiô Engana Mamãe', 'Maiôs', 189, 'maio-engana-mamae', { destaque: true, descricao: 'Maiô engana mamãe estampado, com recortes que valorizam o corpo.' }),
      P('Maiô', 'Maiôs', 190, 'maio', { descricao: 'Maiô estampado de folhagens, frente única.' }),
      /* saídas e vestidos */
      P('Saída de praia', 'Saídas e vestidos', 169, 'saida-de-praia', { tamanhos: U, destaque: true, descricao: 'Saída de praia longa e leve. Tamanho único.' }),
      P('Vestido Seda Indiano', 'Saídas e vestidos', 189, 'vestido-seda-indiano', { tamanhos: U, descricao: 'Vestido em seda indiana, estampado e fresquinho.' }),
      P('Bata', 'Saídas e vestidos', 149, 'bata', { tamanhos: ['M', 'G', 'GG'], descricao: 'Bata leve para a praia ou para a cidade. Do M ao GG.' }),
      P('Canga Pompom', 'Saídas e vestidos', 79, 'canga-pompom', { tamanhos: U, promo: true, descricao: 'Canga estampada com acabamento de pompom.' }),
      P('Saia Fita', 'Saídas e vestidos', 69, 'saia-fita', { descricao: 'Saia com franzido em fita, no tecido de biquíni.' }),
      /* fitness e UV */
      P('Blusa UV', 'Fitness e UV', 99, 'blusa-uv', { tamanhos: ['P', 'M', 'G', 'GG'], destaque: true, descricao: 'Blusa adulta manga longa com proteção UV.' }),
      P('Shorts Elastano com UV', 'Fitness e UV', 89.99, 'shorts-elastano-uv', { tamanhos: PEXG, descricao: 'Shorts de elastano com proteção UV. Todos os tamanhos (P ao EXG) e cores.' }),
      P('Top canelado', 'Fitness e UV', 89.99, 'top-canelado', { descricao: 'Top canelado em várias cores. Do P ao GG.' }),
      P('Top com proteção solar', 'Fitness e UV', 89, 'top-protecao-solar', { descricao: 'Top com proteção solar.' }),
      P('Shorts', 'Fitness e UV', 0, 'shorts-fitness', { tamanhos: PEXG, descricao: 'Shorts fitness em várias cores. Do P ao EXG.' }),
      P('Moda Fitness', 'Fitness e UV', 0, 'moda-fitness', { descricao: 'Macaquinhos e conjuntos fitness. Consulte modelos e cores.' }),
      P('Corta Vento', 'Fitness e UV', 129, 'corta-vento', { descricao: 'Jaqueta corta vento leve, perfeita para os dias de vento na ilha.' }),
      P('Camiseta customizada', 'Fitness e UV', 79, 'camiseta-customizada', { descricao: 'Camiseta customizada.' }),
      /* masculino */
      P('Shorts Mash', 'Masculino', 149, 'shorts-mash', { tamanhos: PEXG, destaque: true, descricao: 'Shorts Mash estampado.' }),
      P('Shorts estampado', 'Masculino', 89, 'shorts-estampado', { tamanhos: PEXG, descricao: 'Shorts de praia estampado. Do P ao EXG.' }),
      P('Shorts', 'Masculino', 89, 'shorts-preto', { tamanhos: PEXG, descricao: 'Shorts liso para o dia a dia.' }),
      P('Sungas', 'Masculino', 0, 'sungas', { tamanhos: PEXG, descricao: 'Sungas em várias estampas. Do P ao EXG.' }),
      P('Shorts/Bermudas', 'Masculino', 0, 'shorts-bermudas', { tamanhos: PEXG, descricao: 'Shorts e bermudas. Consulte modelos e tamanhos.' }),
      /* infantil */
      P('Maiô Infantil', 'Infantil', 129, 'maio-infantil-floral', { tamanhos: U, descricao: 'Maiô infantil estampado. Consulte os tamanhos.' }),
      P('Maiô Infantil manga longa', 'Infantil', 0, 'maio-infantil-manga-longa', { tamanhos: U, descricao: 'Maiô infantil manga longa. Consulte os tamanhos.' }),
      P('Toalha Infantil Surf', 'Infantil', 69, 'toalha-infantil-surf', { tamanhos: U, descricao: 'Toalha infantil estampada.' }),
      P('Toalha Infantil Dinos', 'Infantil', 69, 'toalha-infantil-dinos', { tamanhos: U, promo: true, descricao: 'Toalha infantil de dinossauros.' }),
      /* bolsas e acessórios */
      P('Caixa Artesanal', 'Bolsas e acessórios', 20, 'caixa-artesanal', { tamanhos: U, promo: true, estoque: 5, destaque: true, descricao: 'Caixa presente artesanal. Últimas peças!' }),
      P('Bolsa Artesanal', 'Bolsas e acessórios', 89, 'bolsa-artesanal', { tamanhos: U, descricao: 'Lindas bolsas artesanais.' }),
      P('Bolsas', 'Bolsas e acessórios', 110, 'bolsas-olho-grego', { tamanhos: U, descricao: 'Bolsas lindas e coloridas.' }),
      P('Bolsa Palha', 'Bolsas e acessórios', 0, 'bolsa-palha', { tamanhos: U, descricao: 'Bolsa de palha para a praia.' }),
      P('Bolsa Impermeável', 'Bolsas e acessórios', 0, 'bolsa-impermeavel', { tamanhos: U, descricao: 'Bolsa impermeável, perfeita para praia e barco.' }),
      P('Bolsa de Praia', 'Bolsas e acessórios', 0, 'bolsa-de-praia', { tamanhos: U, descricao: 'Bolsa de praia espaçosa.' }),
      P('Bolsa listrada', 'Bolsas e acessórios', 0, 'bolsa-listrada', { tamanhos: U, descricao: 'Bolsa listrada colorida.' }),
      P('Chapéu/Bonés/Viseiras', 'Bolsas e acessórios', 39, 'chapeus-bones-viseiras', { tamanhos: ['Adulto', 'Infantil'], descricao: 'Chapéus, bonés e viseiras. Adulto e infantil.' }),
      P('Mochila', 'Bolsas e acessórios', 39, 'mochila', { tamanhos: U, descricao: 'Mochila saco leve.' }),
      P('Toca de Natação', 'Bolsas e acessórios', 0, 'toca-de-natacao', { tamanhos: U, descricao: 'Toca de natação em várias cores.' }),
      P('Capa de chuva', 'Bolsas e acessórios', 12, 'capa-de-chuva', { tamanhos: U, descricao: 'Capa de chuva descartável.' })
    ],
    pedidos: [
      { id: 'o1', num: 1001, data: Date.now() - 864e5, entrega: '', nome: 'Mariana (cliente exemplo)', cpf: '', tel: '(12) 98888-7777', cep: '11630-000', end: 'Rua do Exemplo', numero: '50', bairro: 'Perequê', cidade: 'Ilhabela - SP', forma: 'Entrega em Ilhabela', obs: 'Pedido de exemplo da demonstração',
        itens: [{ nome: 'Curtininha Fixo', cor: '', tam: 'M', qtd: 1, preco: 89 }, { nome: 'Calcinha Fita', cor: '', tam: 'G', qtd: 1, preco: 69 }, { nome: 'Saída de praia', cor: '', tam: 'Único', qtd: 1, preco: 169 }], status: 'novo' }
    ],
    seq: 1001,
    banners: [
      { id: 'b1', ativo: true, pronta: false, img: 'img/p/biquini-asa-delta.webp', l1: 'Monte seu', l2: 'Biquíni', sub: 'Sua praia começa aqui · Ilhabela', cupom: '', botao: 'Montar o meu', cat: 'Monte seu biquíni', fundo: 'mar', corTx: '' },
      { id: 'b2', ativo: true, pronta: false, modelo: 'vitrine', img: 'img/p/maio-engana-mamae.webp', imgs: ['img/p/maio-engana-mamae.webp', 'img/p/saida-de-praia.webp', 'img/p/conjunto-biquini-roxo.webp'], l1: 'Moda praia pra', l2: 'toda a família', sub: 'Biquínis, maiôs, saídas e infantil', cupom: '', botao: 'Ver maiôs', cat: 'Maiôs', fundo: 'ouro', corTx: '' },
      { id: 'b3', ativo: true, pronta: false, img: 'img/p/caixa-artesanal.webp', l1: 'Caixa', l2: 'Artesanal', sub: 'R$ 20,00 · Últimas peças 😉', cupom: '', botao: 'Garantir a minha', cat: 'Bolsas e acessórios', fundo: 'tif' },
      { id: 'b4', ativo: true, pronta: false, img: 'img/p/blusa-uv.webp', l1: 'Proteção', l2: 'UV', sub: '10% OFF com o cupom VERAO10', cupom: 'VERAO10', botao: 'Aproveitar', cat: 'Fitness e UV', fundo: 'pink' }
    ],
    faixas: [
      { id: 'f1', ativo: true, img: 'img/p/bolsa-palha.webp', l1: 'Bolsas de', l2: 'Praia', sub: 'Palha, artesanais e impermeáveis', cat: 'Bolsas e acessórios', fundo: 'ouro' },
      { id: 'f2', ativo: true, img: 'img/p/saida-de-praia.webp', l1: 'Saídas e', l2: 'Vestidos', sub: 'Leveza para a praia e para a vila', cat: 'Saídas e vestidos', fundo: 'mar' },
      { id: 'f3', ativo: true, img: 'img/p/maio-infantil-floral.webp', l1: 'Moda', l2: 'Infantil', sub: 'Maiôs e toalhas para os pequenos', cat: 'Infantil', fundo: 'tif' }
    ],
    cupons: [{ codigo: 'VERAO10', pct: 10, ativo: true }],
    videos: [
      { id: 'v1', titulo: 'Vem conhecer a Nik Modas', categoria: 'Loja', capa: 'img/videos/nik-fachada.webp', url: 'img/videos/nik-fachada.mp4', views: '', status: 'publicado' },
      { id: 'v2', titulo: 'A loja por dentro', categoria: 'Loja', capa: 'img/videos/nik-por-dentro.webp', url: 'img/videos/nik-por-dentro.mp4', views: '', status: 'publicado' },
      { id: 'v3', titulo: 'As bb quer sol e biquíni novo', categoria: 'Biquínis', capa: 'img/videos/nik-sol-biquini.webp', url: 'img/videos/nik-sol-biquini.mp4', views: '', status: 'publicado' },
      { id: 'v4', titulo: 'Repete comigo', categoria: 'Biquínis', capa: 'img/videos/nik-repete-comigo.webp', url: 'img/videos/nik-repete-comigo.mp4', views: '', status: 'publicado' },
      { id: 'v5', titulo: '5 motivos para comprar biquíni no pré-verão', categoria: 'Dicas', capa: 'img/videos/nik-5-motivos.webp', url: 'img/videos/nik-5-motivos.mp4', views: '', status: 'publicado' }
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
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240"><rect width="200" height="240" fill="#F1F6FB"/><g fill="#5B9BE6"><path d="M66 60c20 14 48 14 68 0l-8 30H74zM70 120h60l-14 30H84z"/></g></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function fotosDe(p) { return (p.fotos && p.fotos.filter(Boolean).length) ? p.fotos.filter(Boolean) : [ilustracao(p)]; }

  const brl = v => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const totalPed = p => { const v = (p.itens || []).reduce((a, i) => a + i.qtd * i.preco, 0); return Math.max(0, v - (p.desconto || 0)); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  window.CoralliStore = { KEY, CONFIG, CATEGORIAS, load, save, reset, fotosDe, ilustracao, brl, uid, totalPed };
})();
