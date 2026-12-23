/* Brasa Burger · dados do site (DEMO / CONCEITO)
   Tudo aqui é fictício: nomes, preços, horários, endereço e avaliações servem só para demonstração.
   Para uma hamburgueria real: troque CONFIG e MENU pelos dados do cliente (ou ajuste pelo painel em /admin). */
(function () {
  const KEY = 'brasaburger-demo-v1';

  const CONFIG = {
    nome: 'Brasa Burger',
    whatsapp: '',                       // ← WhatsApp da loja (ex.: 5511999999999). Vazio = StayPulse (demo)
    whatsappDemo: '5511975387719',
    endereco: 'Rua Exemplo, 123',
    cidade: 'São Paulo - SP',
    abre: '18:00', fecha: '23:00',      // todos os dias (exemplo)
    taxaEntrega: 6.9,
    tempoEntrega: '35–50 min',
    comboPreco: 49.9,
    instagram: ''
  };

  /* categorias na ordem do storyboard */
  const CATS = [
    { id: 'smash', nome: 'Smash' },
    { id: 'artesanais', nome: 'Artesanais' },
    { id: 'combos', nome: 'Combos' },
    { id: 'porcoes', nome: 'Batatas & Porções' },
    { id: 'bebidas', nome: 'Bebidas' },
    { id: 'sobremesas', nome: 'Sobremesas' }
  ];

  /* grupos de opções reaproveitados */
  const PONTO = { id: 'ponto', nome: 'Ponto da carne', tipo: 'um', padrao: 'ao', itens: [['mal', 'Mal passada', 0], ['ao', 'Ao ponto', 0], ['bem', 'Bem passada', 0]] };
  const ADIC = { id: 'adic', nome: 'Adicionais', tipo: 'varios', itens: [['bacon', 'Bacon', 5], ['cheddar', 'Cheddar', 5], ['ovo', 'Ovo', 4], ['cebola', 'Cebola caramelizada', 4], ['carne', 'Carne extra', 12]] };
  const ADIC_V = { id: 'adic', nome: 'Adicionais', tipo: 'varios', itens: [['cheddarv', 'Cheddar vegano', 6], ['cebola', 'Cebola caramelizada', 4], ['picles', 'Picles da casa', 3]] };
  const TAM = (m, g) => ({ id: 'tam', nome: 'Tamanho', tipo: 'um', padrao: 'm', itens: [['p', 'Pequena', 0], ['m', 'Média', m], ['g', 'Grande', g]] });

  /* foto: arquivo em img/ ou "art:<nome>" para ilustração (ver art.js) · pos: enquadramento */
  const MENU = [
    /* SMASH */
    { id: 'smash', cat: 'smash', nome: 'Smash Burger', desc: 'Duas carnes, muito sabor.', longa: 'Dois smashes de 90g prensados na chapa bem quente, cheddar derretido, cebola e molho da casa no pão brioche.', preco: 39.9, foto: 'smash', pos: '50% 50%', opc: [PONTO, ADIC], badge: '' },
    { id: 'smash-s', cat: 'smash', nome: 'Smash Simples', desc: 'Um smash, cheddar e picles.', longa: 'Um smash de 90g com crosta caramelizada, cheddar, picles e molho da casa.', preco: 29.9, foto: 'smash', pos: '50% 20%', zoom: 1.25, opc: [PONTO, ADIC] },
    { id: 'smash-t', cat: 'smash', nome: 'Smash Triplo', desc: 'Três carnes para quem tem fome.', longa: 'Três smashes de 90g, cheddar triplo, cebola na chapa e molho da casa.', preco: 49.9, foto: 'smash', pos: '50% 62%', zoom: 1.12, opc: [PONTO, ADIC], badge: 'Novo' },
    { id: 'smash-b', cat: 'smash', nome: 'Smash Bacon', desc: 'Smash duplo com bacon crocante.', longa: 'Dois smashes, cheddar, bacon crocante e maionese defumada.', preco: 42.9, foto: 'b-duplo', pos: '50% 50%', opc: [PONTO, ADIC] },
    /* ARTESANAIS */
    { id: 'classico', cat: 'artesanais', nome: 'Brasa Clássico', desc: 'Blend 180g, queijo cheddar, alface e tomate.', longa: 'Blend bovino de 180g na brasa, cheddar, alface americana, tomate e cebola roxa no pão brioche.', preco: 34.9, foto: 'b-classico', pos: '50% 50%', opc: [PONTO, ADIC], badge: 'Mais pedido', top: 1 },
    { id: 'duplo', cat: 'artesanais', nome: 'Brasa Duplo', desc: 'Dois blends, cheddar, bacon e molho da casa.', longa: 'Dois blends de 150g, cheddar duplo, bacon crocante e molho da casa.', preco: 44.9, foto: 'b-duplo', pos: '50% 50%', opc: [PONTO, ADIC], badge: 'Duplo', top: 2 },
    { id: 'fire', cat: 'artesanais', nome: 'Brasa Fire', desc: 'Blend, cheddar, jalapeño e molho picante.', longa: 'Blend de 180g, cheddar, jalapeños, cebola crispy e molho picante da casa.', preco: 39.9, foto: 'b-fire', pos: '50% 50%', opc: [PONTO, ADIC], badge: 'Picante', top: 3 },
    { id: 'verde', cat: 'artesanais', nome: 'Brasa Verde', desc: 'Hambúrguer vegetal, alface e tomate.', longa: 'Hambúrguer 100% vegetal grelhado, alface, tomate, cebola roxa e maionese vegana.', preco: 36.9, foto: 'b-verde', pos: '50% 50%', opc: [ADIC_V], badge: 'Vegano', top: 4 },
    { id: 'melt', cat: 'artesanais', nome: 'Brasa Cheddar Melt', desc: 'Cheddar escorrendo e cebola roxa.', longa: 'Blend de 180g com cheddar cremoso, cebola roxa, tomate e alface no brioche selado.', preco: 41.9, foto: 'hero-m', pos: '52% 55%', zoom: 1.15, opc: [PONTO, ADIC] },
    /* COMBOS */
    { id: 'c-classico', cat: 'combos', nome: 'Combo Clássico', desc: 'Brasa Clássico + batata + refri.', longa: 'Brasa Clássico, batata rústica média e refrigerante lata.', preco: 49.9, foto: 'art:combo', opc: [PONTO, { id: 'beb', nome: 'Bebida', tipo: 'um', padrao: 'refri', itens: [['refri', 'Refrigerante lata', 0], ['suco', 'Suco natural', 4], ['shake', 'Milkshake', 10]] }] },
    { id: 'c-duplo', cat: 'combos', nome: 'Combo Duplo', desc: 'Brasa Duplo + batata cheddar + refri.', longa: 'Brasa Duplo, batata com cheddar e bacon e refrigerante lata.', preco: 64.9, foto: 'art:combo2', opc: [PONTO, { id: 'beb', nome: 'Bebida', tipo: 'um', padrao: 'refri', itens: [['refri', 'Refrigerante lata', 0], ['suco', 'Suco natural', 4], ['shake', 'Milkshake', 10]] }] },
    { id: 'c-casal', cat: 'combos', nome: 'Combo Casal', desc: '2 burgers + 2 batatas + 2 bebidas.', longa: 'Dois artesanais à escolha da casa, duas batatas rústicas médias e duas bebidas lata.', preco: 99.9, foto: 'art:casal', opc: [], badge: 'Para dividir' },
    /* PORÇÕES */
    { id: 'batata', cat: 'porcoes', nome: 'Batata Rústica', desc: 'Com casca, alecrim e flor de sal.', longa: 'Batatas rústicas com casca, alecrim e flor de sal. Acompanha maionese da casa.', preco: 19.9, foto: 'art:fries', opc: [TAM(6, 10)] },
    { id: 'batata-cb', cat: 'porcoes', nome: 'Batata Cheddar & Bacon', desc: 'Cheddar cremoso e bacon crocante.', longa: 'Batata frita coberta com cheddar cremoso e bacon crocante.', preco: 27.9, foto: 'art:friesc', opc: [TAM(6, 10)], badge: 'Mais pedido' },
    { id: 'onion', cat: 'porcoes', nome: 'Onion Rings', desc: 'Anéis de cebola empanados.', longa: 'Anéis de cebola empanados e crocantes com molho barbecue.', preco: 22.9, foto: 'art:rings', opc: [] },
    { id: 'nuggets', cat: 'porcoes', nome: 'Nuggets da casa', desc: '10 unidades com molho.', longa: 'Dez nuggets de frango empanados na casa, com molho à escolha.', preco: 24.9, foto: 'art:nuggets', opc: [{ id: 'molho', nome: 'Molho', tipo: 'um', padrao: 'bbq', itens: [['bbq', 'Barbecue', 0], ['mostarda', 'Mostarda e mel', 0], ['casa', 'Molho da casa', 0]] }] },
    /* BEBIDAS */
    { id: 'refri', cat: 'bebidas', nome: 'Refrigerante lata', desc: '350 ml bem gelado.', longa: 'Lata de 350 ml. Sabores conforme disponibilidade.', preco: 7.9, foto: 'art:can', opc: [{ id: 'sab', nome: 'Sabor', tipo: 'um', padrao: 'cola', itens: [['cola', 'Cola', 0], ['cola0', 'Cola zero', 0], ['guarana', 'Guaraná', 0], ['laranja', 'Laranja', 0]] }] },
    { id: 'suco', cat: 'bebidas', nome: 'Suco natural', desc: 'Feito na hora, 400 ml.', longa: 'Suco natural de 400 ml feito na hora.', preco: 11.9, foto: 'art:juice', opc: [{ id: 'sab', nome: 'Sabor', tipo: 'um', padrao: 'laranja', itens: [['laranja', 'Laranja', 0], ['limao', 'Limonada', 0], ['abacaxi', 'Abacaxi com hortelã', 0]] }] },
    { id: 'shake', cat: 'bebidas', nome: 'Milkshake', desc: '400 ml cremoso.', longa: 'Milkshake cremoso de 400 ml com chantilly.', preco: 19.9, foto: 'art:shake', opc: [{ id: 'sab', nome: 'Sabor', tipo: 'um', padrao: 'choc', itens: [['choc', 'Chocolate', 0], ['morango', 'Morango', 0], ['ovomaltine', 'Ovomaltine', 3]] }], badge: 'Novo' },
    { id: 'agua', cat: 'bebidas', nome: 'Água mineral', desc: '500 ml, com ou sem gás.', longa: 'Água mineral de 500 ml.', preco: 5, foto: 'art:water', opc: [{ id: 'gas', nome: 'Tipo', tipo: 'um', padrao: 'sem', itens: [['sem', 'Sem gás', 0], ['com', 'Com gás', 0]] }] },
    /* SOBREMESAS */
    { id: 'brownie', cat: 'sobremesas', nome: 'Brownie com sorvete', desc: 'Brownie quente e sorvete de creme.', longa: 'Brownie de chocolate meio amargo servido quente com uma bola de sorvete de creme.', preco: 18.9, foto: 'art:brownie', opc: [] },
    { id: 'petit', cat: 'sobremesas', nome: 'Petit gâteau', desc: 'Recheio cremoso e sorvete.', longa: 'Petit gâteau de chocolate com recheio cremoso e sorvete de creme.', preco: 21.9, foto: 'art:petit', opc: [] },
    { id: 'cookie', cat: 'sobremesas', nome: 'Cookie gigante', desc: 'Gotas de chocolate, saído do forno.', longa: 'Cookie de 120g com gotas de chocolate, servido morno.', preco: 9.9, foto: 'art:cookie', opc: [] }
  ];

  /* montador de combo (bloco "Monte seu combo") */
  const COMBO = {
    burger: ['classico', 'duplo', 'fire', 'verde', 'smash'],
    batata: [['rustica', 'Batata rústica', 0], ['cheddar', 'Batata cheddar & bacon', 6], ['rings', 'Onion rings', 3]],
    bebida: [['refri', 'Refrigerante lata', 0], ['suco', 'Suco natural', 4], ['shake', 'Milkshake', 10]],
    extraBurger: { duplo: 8, smash: 4 }   // diferença cobrada por burgers mais caros
  };

  const AVALIACOES = [
    { nome: 'Cliente exemplo', txt: 'Excelente burger! Super recomendo!', nota: 5 },
    { nome: 'Cliente exemplo', txt: 'Smash crocante e batata sequinha. Chegou quentinho.', nota: 5 },
    { nome: 'Cliente exemplo', txt: 'Pedi pelo site e caiu direto no WhatsApp, muito prático.', nota: 5 }
  ];

  /* painel: guarda só o que mudou (preço, disponível, destaque, config) */
  function load() {
    let o = {};
    try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { o = {}; }
    const cfg = Object.assign({}, CONFIG, o.config || {});
    const menu = MENU.map(m => {
      const x = (o.itens || {})[m.id] || {};
      return Object.assign({}, m, {
        preco: x.preco != null ? +x.preco : m.preco,
        ativo: x.ativo != null ? !!x.ativo : true,
        top: x.top != null ? x.top : m.top,
        badge: x.badge != null ? x.badge : (m.badge || '')
      });
    });
    return { config: cfg, menu, raw: o };
  }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }

  const brl = v => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',');

  window.BrasaStore = { KEY, CONFIG, CATS, MENU, COMBO, AVALIACOES, load, save, reset, brl };
})();
