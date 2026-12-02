/* StayMenu · Alicia Bar — dados do cardápio (usados pelo cardápio e pelo painel).
   Nesta demo, o que o lojista salva no painel fica neste aparelho (localStorage);
   vídeos enviados pelo painel ficam no IndexedDB do aparelho. */
(function () {
  const DEFAULT = {
  nome:"Alicia Bar Restaurante", instagram:"aliciabarrestaurante", logo:"assets/alicia-logo.png",
  endereco:"Rua Domingos de Morais, 556", horario:"Todos os dias · 06h às 22h",
  categorias:[
    { nome:"Espetinhos", hot:true, nota:"Acompanham vinagrete, farofa e pão.", pratos:[
      { nome:"Espetinho de Carne", preco:"R$ 18,90", desc:"Espetinho de carne na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#5a2412,#190b06)", likes:214, video:"assets/v/espetinho-de-carne.mp4" },
      { nome:"Espetinho Misto", preco:"R$ 18,90", desc:"Mix de carnes na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#4e2110,#170a06)", likes:176, video:"assets/v/espetinho-misto.mp4" },
      { nome:"Espetinho de Frango", preco:"R$ 14,90", desc:"Frango suculento na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#6a5014,#1c1507)", likes:158, video:"assets/v/espetinho-de-frango.mp4" },
      { nome:"Espetinho de Calabresa", preco:"R$ 14,90", desc:"Calabresa defumada na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#5a2016,#180808)", likes:149, video:"assets/v/espetinho-de-calabresa.mp4" },
      { nome:"Espetinho de Coração", preco:"R$ 15,90", desc:"Coração temperado na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#4a1510,#160707)", likes:132, video:"assets/v/espetinho-de-coracao.mp4" },
      { nome:"Espetinho de Tulipa", preco:"R$ 15,90", desc:"Tulipa de frango na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#5e4512,#1a1306)", likes:121, video:"assets/v/espetinho-de-tulipa.mp4" },
      { nome:"Pão de Alho", preco:"R$ 14,90", desc:"Pão de alho grelhado, dourado e crocante.", accent:"linear-gradient(160deg,#6a5a1e,#1e1808)", likes:118, video:"assets/v/pao-de-alho.mp4" },
      { nome:"Espetinho de Costela", preco:"R$ 17,90", desc:"Costela macia na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#512013,#170807)", likes:140, video:"assets/v/espetinho-de-costela.mp4" },
      { nome:"Espetinho de Kafta", preco:"R$ 14,90", desc:"Kafta temperada na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#55281a,#180a07)", likes:109, video:"assets/v/espetinho-de-kafta.mp4" },
      { nome:"Espetinho de Calabresa Apimentada", preco:"R$ 14,90", desc:"Calabresa apimentada na brasa. Acompanha vinagrete, farofa e pão.", accent:"linear-gradient(160deg,#601a14,#1a0706)", likes:127, video:"assets/v/espetinho-de-calabresa-apimentada.mp4" },
    ]},
    { nome:"Combos e Porções", pratos:[
      { nome:"Chapa de Espetinho", preco:"R$ 99,90", desc:"2 carne, 2 linguiça, 2 frango e 1 coração. Pra dividir na mesa.", accent:"linear-gradient(160deg,#5a2a12,#180b06)", likes:98, video:"assets/v/chapa-de-espetinho.mp4" },
      { nome:"Porção Mix Alicia", preco:"R$ 95,90", desc:"Contra filé, frango, calabresa, bacon e fritas.", accent:"linear-gradient(160deg,#5a3a12,#191206)", likes:112, video:"assets/v/porcao-mix-alicia.mp4" },
      { nome:"Top Burguer Alicia Combo", preco:"R$ 49,90", desc:"Hambúrguer 180g, cheddar, bacon, salada, queijo, fritas e Coca-Cola KS.", accent:"linear-gradient(160deg,#4a2a12,#150b06)", likes:187, video:"assets/v/top-burguer-alicia-combo.mp4" },
      { nome:"Camarão Empanado", preco:"R$ 84,90", desc:"Camarão empanado crocante com molho da casa.", accent:"linear-gradient(160deg,#6a4a14,#1c1406)", likes:103, video:"assets/v/camarao-empanado.mp4" },
    ]},
    { nome:"Bebidas", pratos:[
      { nome:"Chopp Brahma", preco:"R$ 11,90", desc:"Chopp Brahma gelado, puxado na hora.", accent:"linear-gradient(160deg,#8a6a10,#2a2006)", likes:94, video:"assets/v/chopp-brahma.mp4" },
    ]},
    { nome:"Drinks", pratos:[
      { nome:"Gim Tropical Alicia", preco:"R$ 39,90", desc:"Gin Bombay, Red Bull tropical, limão siciliano, maracujá e espuma de limão siciliano.", accent:"linear-gradient(160deg,#166a4a,#06241a)", likes:131, video:"assets/v/gim-tropical-alicia.mp4" },
    ]},
  ]
};

  const KEY = 'sm_menu_alicia_v2';
  function load() {
    try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.categorias) return o; } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT));
  }
  function save(m) { localStorage.setItem(KEY, JSON.stringify(m)); }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }

  /* vídeos enviados pelo painel: guardados no aparelho (IndexedDB) e citados como "idb:<id>" */
  const DB = 'sm_alicia_videos';
  function idb() { return new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('v'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
  async function putVideo(file) { const id = 'idb:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); const d = await idb();
    await new Promise((ok, no) => { const t = d.transaction('v', 'readwrite'); t.objectStore('v').put(file, id); t.oncomplete = ok; t.onerror = () => no(t.error); }); return id; }
  async function getVideo(id) { const d = await idb(); return new Promise(ok => { const r = d.transaction('v').objectStore('v').get(id); r.onsuccess = () => ok(r.result || null); r.onerror = () => ok(null); }); }
  const urls = {};
  async function videoUrl(v) { if (!v || !v.startsWith('idb:')) return v || ''; if (urls[v]) return urls[v]; const b = await getVideo(v); return b ? (urls[v] = URL.createObjectURL(b)) : ''; }

  window.AliciaMenu = { DEFAULT, KEY, load, save, reset, putVideo, videoUrl };
})();
