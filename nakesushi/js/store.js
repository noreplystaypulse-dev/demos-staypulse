/* Nakê Premium Sushi · site de demonstração (StayPulse)
   Nesta demo tudo fica salvo no aparelho (localStorage).
   Na versão oficial vai para a nuvem e aparece na hora para todos os clientes. */
(function () {
  const KEY = 'nake-demo-v1';

  const CONFIG = {
    whatsapp: '',                        // WhatsApp de reservas (vazio = StayPulse, demo)
    whatsappDemo: '5511975387719',
    telefone: '(11) 2116-3813',
    instagram: 'nakepremiumsushi',
    endereco: 'Av. Vila Ema, 1606',
    bairro: 'Vila Ema · São Paulo - SP',
    // horários: domingo (0) a sábado (6). Vários turnos separados por espaço.
    horarios: ['12:00-23:00', '12:00-15:00 19:00-23:00', '12:00-15:00 19:00-23:00', '12:00-15:00 19:00-23:00', '12:00-15:00 19:00-23:00', '12:00-15:00 19:00-00:00', '12:00-00:00'],
    feriado: '12:00-23:00',
    rodizio: {
      tradicional: [
        { nome: 'Almoço', quando: 'Seg. a sex. (exceto feriados)', preco: 82.9 },
        { nome: 'Jantar', quando: 'Todos os dias', preco: 119.9 },
        { nome: 'Almoço e jantar', quando: 'Sábado, domingo e feriado', preco: 119.9 }
      ],
      premium: [
        { nome: 'Almoço', quando: 'Seg. a sex. (exceto feriados)', preco: 102.9 },
        { nome: 'Jantar', quando: 'Todos os dias', preco: 132.9 },
        { nome: 'Almoço e jantar', quando: 'Sábado, domingo e feriado', preco: 132.9 }
      ]
    },
    logo: '',                            // vazio = img/logo.png (pode trocar pelo painel)
    pdf: 'cardapio-nake.pdf',            // cardápio em PDF (o painel pode trocar)
    pdfNome: 'Cardápio à la carte Nakê.pdf'
  };

  const CATS = ['Entradas', 'Sushis', 'Duplas de sushi', 'Makisushis', 'Sashimis', 'Combinados', 'Temakis', 'Especialidades quentes', 'Teppaniakys', 'Tempurás', 'Porções', 'Bebidas', 'Saquês', 'Cervejas', 'Coquetéis', 'Destilados e licores', 'Vinhos e espumantes'];
  const COMIDA = CATS.slice(0, 11);

  let n = 0;
  const I = (cat, nome, preco, qtd, desc, extra) => Object.assign({ id: 'n' + (++n), cat, nome, preco, qtd: qtd || '', desc: desc || '', foto: '', badge: '', destaque: false, ativo: true }, extra || {});
  const F = f => ({ foto: 'img/' + f });

  const SEED = {
    itens: [
      I('Entradas', 'Guioza', 24.9, '6 unid.', 'Pastéis recheados com legumes e carne bovina.'),
      I('Entradas', 'Harumaki', 25.9, '6 unid.', 'Pastéis recheados com queijo.', F('m/harumaki.webp')),
      I('Entradas', 'Shimeji', 37.9, '', 'Cogumelos pequenos.', F('m/shimeji.webp')),

      I('Sushis', 'Sushi Simples', 39.9, '16 unid.', '8 sushis, 2 kappas, 2 uramakis califórnia, 2 salmonmakis e 2 jhous.'),
      I('Sushis', 'Sushi Salmão', 39.9, '14 unid.', '6 sushis, 6 salmonmakis e 2 jhous.'),
      I('Sushis', 'Sushi Atum', 42.9, '12 unid.', '8 sushis e 4 tekkas.'),
      I('Sushis', 'Sushi Especial', 45.9, '21 unid.', '10 sushis, 3 jhous, 2 tekkas, 2 kappas, 2 uramakis califórnia e 2 salmonmakis.'),
      I('Sushis', 'Sushi Jhou', 35.9, '8 unid.', 'Sushi de salmão picadinho com cebolinha e maionese.', Object.assign(F('f/jhou.webp'), { destaque: true, badge: 'Queridinho' })),
      I('Sushis', 'Sushi Skin', 25.9, '10 unid.', '5 sushis e 5 uramakis skin.'),
      I('Sushis', 'Jhou Light', 27.9, '8 unid.', 'Bolinho de arroz e pepino recheado com salmão picadinho, cebolinha e maionese.'),

      I('Duplas de sushi', 'Salmão', 13.9, '2 unid.', ''),
      I('Duplas de sushi', 'Atum', 14.9, '2 unid.', ''),
      I('Duplas de sushi', 'Peixe branco', 13.9, '2 unid.', ''),
      I('Duplas de sushi', 'Camarão', 14.9, '2 unid.', '', F('m/dupla-camarao.webp')),
      I('Duplas de sushi', 'Polvo', 12.9, '2 unid.', ''),
      I('Duplas de sushi', 'Sushi Skin', 12.9, '2 unid.', ''),
      I('Duplas de sushi', 'Kani', 12.9, '2 unid.', ''),
      I('Duplas de sushi', 'Jhou', 13.9, '2 unid.', ''),

      I('Makisushis', 'Uramaki Califórnia', 22.9, '8 unid.', '', F('m/uramaki-california.webp')),
      I('Makisushis', 'Uramaki Salmão', 24.9, '8 unid.', ''),
      I('Makisushis', 'Uramaki Skin', 22.9, '8 unid.', ''),
      I('Makisushis', 'Kanimaki', 21.9, '16 unid.', ''),
      I('Makisushis', 'Kappamaki', 20.9, '16 unid.', ''),
      I('Makisushis', 'Tekkamaki', 24.9, '16 unid.', ''),
      I('Makisushis', 'Salmonmaki', 22.5, '16 unid.', ''),
      I('Makisushis', 'Ebiten Uramaki', 24.9, '8 unid.', ''),
      I('Makisushis', 'Hot Roll', 32.9, '8 unid.', 'Makisushis de kani, salmão empanado, arroz e molho tarê.', Object.assign(F('f/hot-roll.webp'), { destaque: true, badge: 'Mais pedido' })),
      I('Makisushis', 'Romeu e Julieta', 26.9, '8 unid.', 'Makisushis de goiabada, banana e arroz.'),
      I('Makisushis', 'Acelgamaki', 26.9, '8 unid.', 'Salmão grelhado com cebolinha e maionese enrolado na acelga, com pitada de pimenta.'),

      I('Sashimis', 'Sashimi Simples', 42.9, '16 fatias', ''),
      I('Sashimis', 'Sashimi de Salmão', 42.9, '8 fatias', '', Object.assign(F('f/plate-salmao.webp'), { destaque: true })),
      I('Sashimis', 'Sashimi de Atum', 44.9, '16 fatias', ''),
      I('Sashimis', 'Sashimi de Polvo', 45.9, '16 fatias', ''),
      I('Sashimis', 'Sashimi Especial', 54.9, '16 fatias', ''),

      I('Combinados', 'Combinado', 48.9, '18 unid.', '6 sashimis, 4 sushis, 2 jhous, 2 kappas, 2 uramakis califórnia e 2 salmonmakis.'),
      I('Combinados', 'Combinado Salmão', 48.9, '15 unid.', '6 sashimis, 3 sushis, 3 salmonmakis e 3 jhous.'),
      I('Combinados', 'Combinado', 78.9, '32 unid.', '12 sashimis, 6 sushis, 4 salmonmakis, 4 kappas, 4 uramakis califórnia e 2 jhous.'),
      I('Combinados', 'Combinado Salmão', 78.9, '34 unid.', '12 sashimis, 8 sushis, 4 uramakis salmão, 4 salmonmakis e 6 jhous.'),
      I('Combinados', 'Combinado', 89.9, '42 unid.', '16 sashimis, 8 sushis, 3 salmonmakis, 3 kappas, 3 jhous, 3 uramakis califórnia, 3 uramakis skin e 3 hot rolls.'),
      I('Combinados', 'Combinado Salmão', 89.9, '44 unid.', '16 sashimis, 10 sushis, 6 jhous, 8 salmonmakis e 4 uramakis salmão.'),
      I('Combinados', 'Combinado Super Especial', 124.9, '52 unid.', '20 sashimis, 10 sushis, 4 jhous, 4 kappas, 4 salmonmakis, 4 hot rolls, 2 uramakis skin e 4 uramakis califórnia. Acompanha camarão e sashimi de polvo.'),
      I('Combinados', 'Combinado Nakê', 124.9, '66 unid.', '24 sashimis, 16 sushis, 6 jhous, 4 tekkas, 4 kappas, 4 uramakis califórnia, 4 salmonmakis e 4 hot rolls.', Object.assign(F('f/barco.webp'), { destaque: true, badge: 'Da casa' })),

      I('Temakis', 'Salmão', 32.9, '1 unid.', 'Enrolado em forma de cone.', F('m/temaki-salmao.webp')),
      I('Temakis', 'Atum', 33.9, '1 unid.', 'Enrolado em forma de cone.'),
      I('Temakis', 'Kani', 24.9, '1 unid.', 'Enrolado em forma de cone.'),
      I('Temakis', 'Califórnia', 24.9, '1 unid.', 'Enrolado em forma de cone.'),
      I('Temakis', 'Salmonskin', 24.9, '1 unid.', 'Enrolado em forma de cone.'),
      I('Temakis', 'Camarão', 34.9, '1 unid.', 'Enrolado em forma de cone.'),
      I('Temakis', 'Polvo', 34.9, '1 unid.', 'Enrolado em forma de cone.'),
      I('Temakis', 'Filadélfia', 32.9, '1 unid.', 'Enrolado em forma de cone.'),

      I('Especialidades quentes', 'Yakissoba Simples', 32.9, '', 'Macarrão, carne bovina, frango e legumes.', F('m/yakissoba.webp')),
      I('Especialidades quentes', 'Yakissoba Especial', 42.9, '', 'Macarrão, carne bovina, frango, frutos do mar e legumes.'),
      I('Especialidades quentes', 'Yakissoba Vegetariano', 32.9, '', 'Yakissoba, shimeji e legumes.'),
      I('Especialidades quentes', 'Yakissoba Camarão', 49.9, '', 'Macarrão, camarão e legumes.'),

      I('Teppaniakys', 'Teppan de Salmão', 49.9, '', 'Grelhado com legumes. Acompanha arroz e missoshiru.', F('m/teppan-salmao.webp')),
      I('Teppaniakys', 'Teppan de Lula', 47.9, '', 'Grelhado com legumes. Acompanha arroz e missoshiru.'),
      I('Teppaniakys', 'Teppan de Frutos do Mar', 52.9, '', 'Grelhado com legumes. Acompanha arroz e missoshiru.'),
      I('Teppaniakys', 'Teppan de Camarão', 54.9, '', 'Grelhado com legumes. Acompanha arroz e missoshiru.'),
      I('Teppaniakys', 'Teppan de Filé de Frango', 39.9, '', 'Grelhado com legumes. Acompanha arroz e missoshiru.'),
      I('Teppaniakys', 'Teppan de Picanha', 50.9, '', 'Grelhado com legumes. Acompanha arroz e missoshiru.'),

      I('Tempurás', 'Tempurá de Legumes', 33.9, '', '', F('m/tempura-legumes.webp')),
      I('Tempurás', 'Tempurá de Camarão', 55.9, '', ''),
      I('Tempurás', 'Tempurá Misto', 50.9, '', ''),

      I('Porções', 'Missoshiru', 9.9, '', ''),
      I('Porções', 'Gohan', 12.9, '', 'Arroz branco.', F('f/gohan.webp')),
      I('Porções', 'Batata frita', 21.9, '', ''),

      I('Bebidas', 'Água', 7.9, '', ''),
      I('Bebidas', 'Refrigerantes', 10.9, '', ''),
      I('Bebidas', 'Schweppes Citrus / H2Oh!', 10.9, '', ''),
      I('Bebidas', 'Suco', 11.9, '', ''),
      I('Bebidas', 'Suco misto', 14.9, '', ''),
      I('Bebidas', 'Sucos especiais', 16.9, '', ''),
      I('Bebidas', 'Ban Chá', 6.9, 'copo', ''),
      I('Bebidas', 'Feel Good', 12.9, '', 'Chá gelado.'),
      I('Bebidas', 'Café', 5.3, '', ''),

      I('Saquês', 'Saquê nacional · dose', 25.9, '', ''),
      I('Saquês', 'Saquê nacional · garrafa', 79.9, '740 ml', ''),
      I('Saquês', 'Saquê importado · dose', 31.9, '', ''),
      I('Saquês', 'Saquê importado · garrafa', 210.9, '740 ml', ''),

      I('Cervejas', 'Heineken long neck', 15.9, '', ''),
      I('Cervejas', 'Stella Artois long neck', 15.9, '', ''),
      I('Cervejas', 'Corona long neck', 15.9, '', ''),
      I('Cervejas', 'Original garrafa', 20.9, '600 ml', ''),
      I('Cervejas', 'Heineken garrafa', 23.9, '600 ml', ''),

      I('Coquetéis', 'Caipirinha', 25.9, '', ''),
      I('Coquetéis', 'Caipirinha Espírito de Minas', 32.9, '', ''),
      I('Coquetéis', 'Caipirosca', 28.9, '', ''),
      I('Coquetéis', 'Caipirissíma', 28.9, '', ''),
      I('Coquetéis', 'Saquerinha', 32.9, '', 'Kiwi e morango.', F('m/saquerinhas.webp')),
      I('Coquetéis', 'Saquerinha importada', 36.9, '', ''),

      I('Destilados e licores', 'Whisky 8 anos', 27.9, 'dose', ''),
      I('Destilados e licores', 'Whisky 12 anos', 35.9, 'dose', ''),
      I('Destilados e licores', 'Espírito de Minas', 15.9, 'dose', ''),
      I('Destilados e licores', 'Domecq', 14.9, 'dose', ''),
      I('Destilados e licores', 'Campari', 14.1, 'dose', ''),
      I('Destilados e licores', 'Tequila', 17.9, 'dose', ''),
      I('Destilados e licores', 'Cointreau', 17.9, 'dose', ''),
      I('Destilados e licores', 'St. Remy', 14.9, 'dose', ''),

      I('Vinhos e espumantes', 'Terrazas Alto Malbec', 99.9, '750 ml', ''),
      I('Vinhos e espumantes', 'Miolo Reserva Cabernet', 99.9, '750 ml', ''),
      I('Vinhos e espumantes', 'Cabernet', 94.9, '750 ml', ''),
      I('Vinhos e espumantes', 'Cabbelli Tinto', 94.9, '750 ml', ''),
      I('Vinhos e espumantes', 'Chandon Passion', 149.9, '', ''),
      I('Vinhos e espumantes', 'Chandon Reserve Brut', 139.9, '', '')
    ],
    config: {}
  };

  function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.itens) return s; } catch (e) {} return JSON.parse(JSON.stringify(SEED)); }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }
  const brl = v => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',');
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const cfg = d => { const c = Object.assign({}, CONFIG, (d && d.config) || {}); c.rodizio = Object.assign({}, CONFIG.rodizio, c.rodizio || {}); return c; };

  /* horários: "aberto agora?" */
  const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + (m || 0); };
  const turnos = s => String(s || '').trim().split(/\s+/).filter(Boolean).map(r => { const [a, b] = r.split('-'); let fa = mins(a), fb = mins(b); if (fb <= fa) fb += 1440; return [fa, fb, a, b]; });
  const hh = t => t.replace(/^00:00$/, '00h').replace(/:00$/, 'h');
  function status(c, now) {
    now = now || new Date(); const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    for (const [a, b, , fb] of turnos(c.horarios[d])) if (m >= a && m < b) return { aberto: true, txt: 'Aberto agora · fecha às ' + hh(fb) };
    const ontem = turnos(c.horarios[(d + 6) % 7]).find(([, b]) => b > 1440 && m < b - 1440);
    if (ontem) return { aberto: true, txt: 'Aberto agora · fecha às ' + hh(ontem[3]) };
    for (let k = 0; k < 7; k++) { const dd = (d + k) % 7; const t = turnos(c.horarios[dd]).find(([a]) => k > 0 || a > m);
      if (t) return { aberto: false, txt: 'Fechado agora · abre ' + (k === 0 ? 'hoje' : k === 1 ? 'amanhã' : DIAS[dd].toLowerCase()) + ' às ' + hh(t[2]) }; }
    return { aberto: false, txt: 'Fechado' };
  }
  const fmtH = s => turnos(s).map(t => hh(t[2]) + ' às ' + hh(t[3])).join(' · ') || 'Fechado';

  window.NakeStore = { KEY, CONFIG, CATS, COMIDA, DIAS, load, save, reset, brl, uid, cfg, status, fmtH, turnos };
})();
