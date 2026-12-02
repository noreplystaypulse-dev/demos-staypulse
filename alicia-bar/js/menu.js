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

  /* métricas: o cardápio registra neste aparelho o que o cliente vê, quanto tempo fica em cada prato,
     curtidas, compartilhamentos e horários. Na versão oficial isso vai para a nuvem e soma todas as mesas. */
  const SKEY = 'sm_stats_alicia';
  const vazio = () => ({ pratos: {}, horas: Array(24).fill(0), dias: Array(7).fill(0), aberturas: 0 });
  function stats() { try { const o = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (o && o.pratos) return o; } catch (e) {} return vazio(); }
  function track(tipo, nome, extra) {
    const st = stats(), now = new Date();
    if (tipo === 'open') { st.aberturas++; st.horas[now.getHours()]++; st.dias[now.getDay()]++; }
    else if (nome) {
      const p = st.pratos[nome] || (st.pratos[nome] = { v: 0, t: 0, l: 0, s: 0, m: 0, q: 0 });
      if (tipo === 'view') p.v++;
      if (tipo === 'time') { const ms = Math.min(+extra || 0, 120000); p.t += ms; if (ms >= 8000) p.q++; }
      if (tipo === 'like') p.l++;
      if (tipo === 'unlike') p.l = Math.max(0, p.l - 1);
      if (tipo === 'share') p.s++;
      if (tipo === 'more') p.m++;
    }
    try { localStorage.setItem(SKEY, JSON.stringify(st)); } catch (e) {}
  }
  function resetStats() { try { localStorage.removeItem(SKEY); } catch (e) {} }
  /* números de exemplo (30 dias) para a demonstração não começar vazia */
  function exemplo() {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const st = vazio(), H = [0,0,0,0,0,0,2,3,4,5,8,14,30,34,18,8,7,10,18,32,40,36,22,8], D = [62,34,38,41,48,70,88];
    H.forEach((v, i) => st.horas[i] = Math.round(v * 9)); D.forEach((v, i) => st.dias[i] = v * 4); st.aberturas = st.horas.reduce((a, b) => a + b, 0);
    DEFAULT.categorias.forEach(c => c.pratos.forEach(p => {
      const base = p.likes || 80, k = .7 + rnd() * .7, v = Math.round(base * 6.2 * k);
      st.pratos[p.nome] = { v, t: Math.round(v * (3200 + base * 22 + rnd() * 3500)), l: Math.round(base * (.8 + rnd() * .4)), s: Math.round(base * .09 * k), m: Math.round(v * (.12 + rnd() * .1)), q: Math.round(v * (.05 + rnd() * .12)) };
    }));
    return st;
  }
  function juntar(a, b) { const o = vazio(); [a, b].forEach(x => { x.horas.forEach((v, i) => o.horas[i] += v); x.dias.forEach((v, i) => o.dias[i] += v); o.aberturas += x.aberturas;
      Object.entries(x.pratos).forEach(([n, p]) => { const t = o.pratos[n] || (o.pratos[n] = { v: 0, t: 0, l: 0, s: 0, m: 0, q: 0 }); Object.keys(t).forEach(k => t[k] += p[k] || 0); }); }); return o; }

  window.AliciaMenu = { DEFAULT, KEY, load, save, reset, putVideo, videoUrl, track, stats, resetStats, exemplo, juntar };
})();
