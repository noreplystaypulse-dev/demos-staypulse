/* Kah Modas · vídeos enviados pelo painel (modo demonstração)
   O arquivo do vídeo fica guardado no próprio navegador (IndexedDB), e a loja
   guarda só a referência "idb:<id>". Na versão final eles vão para a nuvem. */
(function () {
  const DBN = 'kahmodas-videos', ST = 'v';
  const abrir = () => new Promise((ok, err) => {
    const r = indexedDB.open(DBN, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST);
    r.onsuccess = () => ok(r.result); r.onerror = () => err(r.error);
  });
  const tx = (modo, fn) => abrir().then(db => new Promise((ok, err) => {
    const t = db.transaction(ST, modo), req = fn(t.objectStore(ST));
    t.oncomplete = () => ok(req && req.result); t.onerror = () => err(t.error);
  }));
  const put = file => { const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return tx('readwrite', s => s.put(file, id)).then(() => 'idb:' + id); };
  const get = ref => tx('readonly', s => s.get(String(ref).slice(4)));
  const del = ref => tx('readwrite', s => s.delete(String(ref).slice(4))).catch(() => {});
  const cache = {};
  const url = ref => cache[ref] ? Promise.resolve(cache[ref]) : get(ref).then(b => b ? (cache[ref] = URL.createObjectURL(b)) : '');
  /* troca as referências idb: por endereços que o <video> consegue tocar */
  function resolver(DB) {
    const vs = (DB.videos || []).filter(v => /^idb:/.test(v.url || ''));
    const ps = (DB.produtos || []).filter(p => /^idb:/.test(p.video || ''));
    if ((!vs.length && !ps.length) || !window.indexedDB) return Promise.resolve(DB);
    return Promise.all(vs.map(v => url(v.url).then(u => { if (u) v.url = u; else v.status = 'oculto'; }).catch(() => { v.status = 'oculto'; }))
      .concat(ps.map(p => url(p.video).then(u => { p.video = u || ''; }).catch(() => { p.video = ''; })))).then(() => DB);
  }
  /* tira uma foto do vídeo para usar como capa */
  function capaDe(file, w) {
    return new Promise(ok => {
      const v = document.createElement('video'), u = URL.createObjectURL(file);
      v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = u;
      const fim = r => { URL.revokeObjectURL(u); ok(r); };
      v.onloadeddata = () => { v.currentTime = Math.min(1.5, (v.duration || 2) / 3); };
      v.onseeked = () => {
        const s = Math.min(1, (w || 540) / v.videoWidth), c = document.createElement('canvas');
        c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        fim(c.toDataURL('image/jpeg', .78));
      };
      v.onerror = () => fim('');
      setTimeout(() => fim(''), 8000);
    });
  }
  window.NikVid = { put, get, del, url, resolver, capaDe };
})();
