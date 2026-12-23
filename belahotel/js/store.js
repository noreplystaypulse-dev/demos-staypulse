/* Bela Hotel · dados do site (DEMO / CONCEITO)
   Tudo aqui é fictício e serve só para demonstração: nomes de quartos, preços, horários e políticas.
   Para um hotel real: troque CONFIG, QUARTOS e TARIFAS pelos dados do cliente (ou use o painel em /admin). */
(function () {
  const KEY = 'belahotel-demo-v1';

  const CONFIG = {
    nome: 'Bela Hotel',
    whatsapp: '',                         // ← WhatsApp da recepção (ex.: 5511999999999). Vazio = StayPulse (demo)
    whatsappDemo: '5511975387719',
    email: 'reservas@belahotel.exemplo',  // exemplo
    endereco: 'Endereço do hotel · cidade - UF (exemplo)',
    checkin: '14:00', checkout: '12:00',
    cafe: '06:00 às 10:00',
    cafeAdulto: 35, cafeCrianca: 0,        // por pessoa / noite (crianças até 6 anos sem custo)
    fimDeSemana: 10,                       // % a mais nas noites de sexta e sábado
    estacionamento: 'Sujeito à disponibilidade, por ordem de chegada',
    cancelamento: 48                       // horas antes do check-in para cancelar sem custo (Tarifa Direta)
  };

  const TARIFAS = [
    { id: 'direta', nome: 'Tarifa Direta Garantida', curto: 'Direta', fator: 1, cafe: false,
      desc: 'O menor preço do Bela Hotel, só reservando direto. Cancelamento sem custo até 48h antes.' },
    { id: 'cafe', nome: 'Café da manhã incluído', curto: 'Com café', fator: 1, cafe: true,
      desc: 'Tarifa Direta + café da manhã para todos os hóspedes do quarto.' },
    { id: 'flex', nome: 'Flexível', curto: 'Flexível', fator: 1.12, cafe: true,
      desc: 'Com café e cancelamento sem custo até 18h do dia da chegada.' }
  ];

  const EXTRAS = [
    { id: 'early', nome: 'Early check-in', desc: 'Entrada a partir das 10h, sujeita à disponibilidade', valor: 60, por: 'estadia' },
    { id: 'late', nome: 'Late check-out', desc: 'Saída até as 16h, sujeita à disponibilidade', valor: 60, por: 'estadia' },
    { id: 'transfer', nome: 'Transfer', desc: 'Aeroporto ou rodoviária, por trecho', valor: 120, por: 'estadia' },
    { id: 'garagem', nome: 'Vaga de garagem', desc: 'Sujeita à disponibilidade', valor: 30, por: 'noite' }
  ];

  const AMEN = {
    wifi: 'Wi-Fi rápido', ar: 'Ar-condicionado', mesa: 'Mesa de trabalho', frigobar: 'Frigobar', chuveiro: 'Chuveiro a gás',
    tv: 'Smart TV', cofre: 'Cofre', blackout: 'Cortina blackout', varanda: 'Terraço privativo', acessivel: 'Acessível (PcD)',
    sofa: 'Sofá-cama', cafeteira: 'Cafeteira', berco: 'Berço sob pedido', banheira: 'Ducha ampla'
  };

  const QUARTOS = [
    { id: 'studio', nome: 'Studio Urbano Bela', resumo: 'Compacto, silencioso e pensado para quem chega, trabalha e descansa.',
      area: 18, camas: '1 cama queen', cap: 2, base: 239, unidades: 12, vista: 'Rua interna', ativo: true,
      perfil: ['Corporativo', 'Saúde'], amen: ['wifi', 'ar', 'mesa', 'frigobar', 'chuveiro', 'tv', 'blackout'],
      tema: { parede: '#E9E2D8', acento: '#B9744F', piso: '#C9A983', luz: 'manha' }, plano: 'studio', fotos: [], fechado: [] },
    { id: 'executiva', nome: 'Suíte Executiva Luz', resumo: 'Mais espaço, cama king e mesa ampla perto da janela.',
      area: 26, camas: '1 cama king', cap: 2, base: 329, unidades: 6, vista: 'Cidade', ativo: true,
      perfil: ['Corporativo', 'Turismo'], amen: ['wifi', 'ar', 'mesa', 'frigobar', 'chuveiro', 'tv', 'cofre', 'blackout', 'cafeteira'],
      tema: { parede: '#E4E7E3', acento: '#4F6B63', piso: '#B89270', luz: 'tarde' }, plano: 'executiva', fotos: [], fechado: [] },
    { id: 'familia', nome: 'Quarto Família Jardim', resumo: 'Cama de casal e duas de solteiro, voltado para o jardim interno.',
      area: 32, camas: '1 casal + 2 solteiro', cap: 4, base: 389, unidades: 4, vista: 'Jardim interno', ativo: true,
      perfil: ['Turismo', 'Saúde', 'Grupos'], amen: ['wifi', 'ar', 'frigobar', 'chuveiro', 'tv', 'blackout', 'berco'],
      tema: { parede: '#EEE6D6', acento: '#6E8B5B', piso: '#CDAE86', luz: 'manha' }, plano: 'familia', fotos: [], fechado: [] },
    { id: 'loft', nome: 'Loft Terraço', resumo: 'Pé-direito alto, sofá-cama e terraço privativo com vista aberta.',
      area: 38, camas: '1 cama king + sofá-cama', cap: 3, base: 459, unidades: 2, vista: 'Terraço privativo', ativo: true,
      perfil: ['Turismo', 'Corporativo'], amen: ['wifi', 'ar', 'mesa', 'frigobar', 'banheira', 'tv', 'cofre', 'blackout', 'varanda', 'sofa', 'cafeteira'],
      tema: { parede: '#E7E1DA', acento: '#A35D3B', piso: '#A98262', luz: 'por' }, plano: 'loft', fotos: [], fechado: [] },
    { id: 'acessivel', nome: 'Quarto Acessível Bela', resumo: 'Circulação livre, barras de apoio e banheiro adaptado.',
      area: 24, camas: '1 cama queen', cap: 2, base: 249, unidades: 2, vista: 'Rua interna', ativo: true,
      perfil: ['Saúde', 'Corporativo'], amen: ['wifi', 'ar', 'acessivel', 'frigobar', 'chuveiro', 'tv', 'blackout'],
      tema: { parede: '#E8E4DC', acento: '#5E7A8A', piso: '#C3A385', luz: 'manha' }, plano: 'acessivel', fotos: [], fechado: [] }
  ];

  const SEED = { config: CONFIG, tarifas: TARIFAS, extras: EXTRAS, quartos: QUARTOS, avaliacoes: [], metricas: { consultas: 0, porQuarto: {} } };

  const clone = o => JSON.parse(JSON.stringify(o));
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.quartos) {
        const d = clone(SEED);
        return Object.assign(d, s, { config: Object.assign(d.config, s.config || {}), metricas: Object.assign(d.metricas, s.metricas || {}) });
      }
    } catch (e) {}
    return clone(SEED);
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} return clone(SEED); }

  const brl = v => (+v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const uid = () => Math.random().toString(36).slice(2, 9);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const noites = (a, b) => { if (!a || !b) return []; const out = []; const d = parse(a), f = parse(b); while (d < f && out.length < 60) { out.push(iso(d)); d.setDate(d.getDate() + 1); } return out; };

  /* preço de uma estadia: soma noite a noite (sexta e sábado com acréscimo) × fator da tarifa + café por pessoa */
  function cotar(db, q, ci, co, adultos, criancas, tarifaId, extrasIds) {
    const t = db.tarifas.find(x => x.id === tarifaId) || db.tarifas[0], ns = noites(ci, co), C = db.config;
    let diarias = 0;
    ns.forEach(n => { const dow = parse(n).getDay(); diarias += q.base * (dow === 5 || dow === 6 ? 1 + (+C.fimDeSemana || 0) / 100 : 1); });
    diarias = Math.round(diarias * t.fator * 100) / 100;
    const cafe = t.cafe ? ns.length * (adultos * (+C.cafeAdulto || 0) + criancas * (+C.cafeCrianca || 0)) : 0;
    const ex = (db.extras || []).filter(e => (extrasIds || []).includes(e.id)).map(e => ({ nome: e.nome, valor: e.por === 'noite' ? e.valor * ns.length : e.valor }));
    const extras = ex.reduce((a, e) => a + e.valor, 0);
    const indisponivel = ns.some(n => (q.fechado || []).includes(n));
    return { noites: ns.length, diarias, cafe, extras, ex, total: diarias + cafe + extras, porNoite: ns.length ? (diarias + cafe) / ns.length : q.base * t.fator, tarifa: t, indisponivel };
  }

  window.BelaStore = { KEY, AMEN, load, save, reset, brl, uid, iso, parse, noites, cotar };
})();
