// Som ambiente do "Babado da noite": marcas por cena e ambientes sintetizados em WebAudio (sem arquivos).
(() => {
// Uma lista por história, na ordem do episodios.js: [índice da fala, ambiente, começo da fala (conferência), efeito]
// ambiente '' = não troca, só toca o efeito
const MARCAS = [
  [[0, 'rua', 'Quem mandou essa'], [10, 'noite', 'Na sexta, onze'], [15, 'tensao', 'A tela mostrou', 'surpresa'], [31, 'gente', 'Primeira sexta'],
   [51, 'romance', 'Quarta sexta'], [61, 'carro', 'Ela escolheu seguir'], [64, '', 'O Gol para na', 'surpresa'], [68, 'emocao', 'A Neide devia'],
   [85, 'cozinha', 'A Neide não somou'], [96, 'tensao', 'Chega a décima'], [107, 'emocao', 'Ela abriu em casa'], [113, 'natal', 'Ela foi. De chinelo']],
  [[0, 'rua', 'O homem dessa'], [8, 'emocao', 'Quando a Jéssica era'], [12, 'tensao', 'A Jéssica cresceu'], [29, 'gente', 'Barriga ele'],
   [47, 'misterio', 'Aí a menina ficou', 'surpresa'], [57, 'cozinha', 'Naquela noite ele'], [67, 'gente', 'Dia vinte e um'], [72, '', 'NÃO ACREDITO', 'surpresa'],
   [83, 'tensao', 'A primeira reação'], [96, 'emocao', 'Ele sentou também'], [108, 'tensao', 'Quem abriu foi'], [126, 'natal', 'Ela abriu o suficiente']],
  [[0, 'misterio', 'Essa aqui é pesada'], [8, 'carro', 'Em março desse ano'], [12, 'emocao', 'Eu enterrei um caixão'], [19, 'misterio', 'Dia três de dezembro', 'plim'],
   [34, 'tensao', 'A Sueli ampliou', 'surpresa'], [41, 'noite', 'Naquela noite ela não'], [64, 'rua', 'No dia seguinte, ela vai'], [72, 'tensao', 'Depois de falar com a Sueli'],
   [76, '', 'Para tudo', 'surpresa'], [84, 'cozinha', 'Ela fez o pernil'], [86, 'tensao', 'A Kauane foi dormir'], [95, 'silencio', 'Ela pôs o celular'], [103, 'emocao', 'Saiu dali algemado']],
  [[0, 'cozinha', 'Essa é da Tatiane'], [15, 'misterio', 'A Tati começa'], [18, '', 'Uma noite, o celular', 'plim'], [23, 'emocao', 'A Michele segurou'],
   [40, 'misterio', 'Ela abriu a gaveta'], [45, 'emocao', 'Calma. Vira'], [55, 'cozinha', 'A Tati ligou'], [64, 'natal', 'Agora presta atenção'],
   [74, 'carro', 'Oito da noite'], [75, 'festa', 'A porta abre', 'surpresa'], [85, '', 'NOCAUTE', 'surpresa'], [90, 'carro', 'Na volta, ficou'],
   [99, 'emocao', 'Em março, a Michele'], [106, 'rua', 'Em junho']],
  [[0, 'festa', 'Esta chegou'], [18, 'gente', 'Primeira degustação'], [28, 'romance', 'Foi na degustação'], [42, 'chuva', 'Outubro, sítio'],
   [56, 'misterio', 'No dia seguinte, o Henrique'], [61, '', 'Três dias depois', 'surpresa'], [65, 'tensao', 'Ela chegou uma hora', 'surpresa'], [83, 'noite', 'Ele achou'],
   [95, 'cozinha', 'Ela não foi nem'], [97, 'festa', 'Vinte e três de dezembro'], [101, 'tensao', 'Apaga a luz', 'surpresa'], [112, 'romance', 'Sentou no para-choque'],
   [129, 'natal', 'Vinte e três de dezembro do ano']],
  [[0, 'escritorio', 'Pra fechar'], [8, 'misterio', 'Aí desce a tela', 'surpresa'], [18, 'rua', 'Na quinta seguinte'], [22, '', 'NÃO.', 'surpresa'],
   [25, 'romance', 'A Adriana engasgou'], [35, 'cozinha', 'Antes de decidir'], [43, 'emocao', 'Eu passei cinquenta'], [49, 'misterio', 'A Adriana prometeu'],
   [58, 'emocao', 'Ela subiu de novo'], [74, 'tensao', 'Dia vinte e quatro'], [85, '', 'A campainha', 'campainha'], [92, 'emocao', 'O velho foi'],
   [96, 'noite', 'Ele pegou a chave'], [104, 'natal', 'Voltaram quinze']],
  [[0,"escritorio","Quem escreveu foi a De"],[5,"cozinha","Dri, assina essa atual"],[12,"misterio","Toda quarta. Quarta el","surpresa"],[21,"rua","Boa tarde, o senhor nã"],[25,"gente","Marcaram numa padaria"],[35,"rua","Na outra, pra comparar"],[44,"tensao","Tive uma ideia. A gent"],[50,"romance","Quarta, duas e meia. Q"],[57,"misterio","Cinco e dez. Saíram pe"],[59,"tensao","A porta abre no térreo","surpresa"],[74,"emocao","Mandou mensagem pro Sé"],[78,"escritorio","Matrícula, Denise. Pen"],[84,"tensao","Ele ia esvaziar a loja","surpresa"],[97,"rua","E o Sérgio?"]],
  [[0,"rua","Essa é da Sandra, cinq"],[6,"cozinha","Voltava no domingo à n"],[15,"misterio","\"Meu amor, força ne"],[22,"misterio","Na segunda, antes de j","surpresa"],[33,"gente","Sorocaba? Eu levo! Eu"],[40,"tensao","\"Domingo tem almoço pr","surpresa"],[46,"carro","Domingo, onze da manhã"],[52,"emocao","A Sandra escreveu que"],[55,"tensao","Quem abriu foi a Lurdi"],[59,"tensao","Mas... a senhora morre","surpresa"],[81,"emocao","Toninho, e os dezoito"],[89,"cozinha","Você tem os comprovant"],[97,"noite","E a Lurdinha?"]],
  [[0,"escritorio","A Fabiana tem quarenta"],[10,"gente","Hoje ela é noiva do Ot"],[16,"cozinha","Num domingo de agosto,"],[20,"romance","A luz piscou. Ela leva"],[26,"misterio","Eu não paro de pensar."],[36,"emocao","Escolhi a música da en"],[45,"carro","A família reunida na e"],[47,"misterio","Enquanto isso, em Sant"],[53,"tensao","Bruna, desculpa te lig"],[59,"tensao","Farol aceso na cortina","surpresa"],[72,"tensao","O cartório recusou o n","surpresa"],[84,"emocao","Fabi, pensa bem. Isso"],[92,"rua","Pro Otávio, ela contou"]],
  [[0,"carro","Quem conta é o Anderso"],[8,"rua","Numa terça de setembro"],[16,"noite","Ela descia?"],[27,"romance","Conversavam de tudo. E"],[38,"chuva","Em outubro choveu gran"],[43,"romance","O beijo começou tímido"],[50,"gente","Contou tudo pro Dirceu"],[56,"cozinha","Amor, você anda estran"],[65,"tensao","Onze e dez, frente do"],[68,"tensao","Aumenta o ar também, q","surpresa"],[75,"silencio","Ele dirigiu dois quilô"],[84,"tensao","E só então caiu a fich"],[88,"misterio","Eu achei a foto dela n","surpresa"],[96,"emocao","Ela ficou muito tempo"],[100,"noite","A Kelly pediu pra volt"],[103,"carro","Em março, sete da noit"]],
];

const acaso = (a, b) => a + Math.random() * (b - a);
const ruidos = new WeakMap();
function ruidoDe(ac) {
  let b = ruidos.get(ac);
  if (!b) {
    b = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate);
    const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    ruidos.set(ac, b);
  }
  return b;
}

// peças de montar; "fontes" guarda o que é contínuo para desligar depois
function kit(ac, saida, fontes) {
  const ganho = (v, destino = saida) => { const g = ac.createGain(); g.gain.value = v; g.connect(destino); return g; };
  const filtro = (tipo, f, q, destino) => { const n = ac.createBiquadFilter(); n.type = tipo; n.frequency.value = f; n.Q.value = q; n.connect(destino); return n; };
  const envelope = (t, v, ataque, dur, destino) => {
    const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(destino); return g;
  };
  const chiado = () => { const s = ac.createBufferSource(); s.buffer = ruidoDe(ac); s.loop = true; return s; };
  const balanco = (param, hz, amp, t) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz; g.gain.value = amp; o.connect(g).connect(param); o.start(t); fontes.push(o); };
  return {
    // ruído contínuo filtrado; onda = [hz, quanto o volume balança]
    fundo(t, tipo, f, q, v, onda, destino = saida) { const g = ganho(v, destino), s = chiado(); s.connect(filtro(tipo, f, q, g)); s.start(t, acaso(0, 3)); fontes.push(s); if (onda) balanco(g.gain, onda[0], v * onda[1], t); },
    zumbido(t, f, v, tipo = 'sine', onda, destino = saida) { const g = ganho(v, destino), o = ac.createOscillator(); o.type = tipo; o.frequency.value = f; o.connect(g); o.start(t); fontes.push(o); if (onda) balanco(g.gain, onda[0], v * onda[1], t); },
    nota(t, f, dur, v, o2 = {}) {
      const o = ac.createOscillator(); o.type = o2.tipo || 'sine'; o.frequency.setValueAtTime(f, t);
      if (o2.ate) o.frequency.exponentialRampToValueAtTime(o2.ate, t + dur);
      o.connect(envelope(t, v, o2.ataque || .006, dur, o2.destino || saida)); o.start(t); o.stop(t + dur + .02);
    },
    estalo(t, dur, v, tipo, f, q = 1, o2 = {}) {
      const s = chiado(), n = filtro(tipo, f, q, envelope(t, v, o2.ataque || .004, dur, o2.destino || saida));
      if (o2.ate) { n.frequency.setValueAtTime(f, t); n.frequency.exponentialRampToValueAtTime(o2.ate, t + dur); }
      s.connect(n); s.start(t, acaso(0, 3)); s.stop(t + dur + .02);
    },
  };
}

// cada "relógio" repete um evento; devolve a função que agenda tudo até o instante pedido
function relogios(t0, lista) {
  const prox = lista.map(([atraso]) => t0 + atraso);
  let n = lista.map(() => 0);
  return (ate, agora = 0) => lista.forEach(([, fazer], k) => {
    if (prox[k] < agora) prox[k] = agora; // aba dormiu: não toca o atrasado todo de uma vez
    while (prox[k] < ate) prox[k] += fazer(prox[k], n[k]++);
  });
}
const sino = (K, t, f, v, dur = 1.6) => { K.nota(t, f, dur, v); K.nota(t, f * 2.76, dur * .45, v * .3); K.nota(t, f * 5.4, dur * .2, v * .12); };
const tecla = (K, t, f, v, dur = 1.8) => { K.nota(t, f, dur, v); K.nota(t, f * 2, dur * .6, v * .28, { tipo: 'triangle' }); };
const tilintar = (K, t, v) => { const f = acaso(2100, 3100); K.nota(t, f, .25, v); K.nota(t, f * 1.51, .18, v * .6); };
// burburinho: vozes sem palavras, em sílabas
function vozes(K, quantas, v) {
  return Array.from({ length: quantas }, (_, k) => {
    const tom = 115 + k * 190 / quantas + acaso(0, 25);
    return [k * .23, t => {
      let p = t; const silabas = 2 + Math.random() * 6 | 0;
      for (let i = 0; i < silabas; i++) {
        const d = acaso(.09, .2), f = tom * acaso(.9, 1.15);
        const s = K.formante(); K.nota(p, f, d, v, { tipo: 'sawtooth', ate: f * acaso(.85, 1.1), ataque: .03, destino: s }); p += d;
      }
      return p - t + acaso(.2, 1.3);
    }];
  });
}

const AMBIENTES = {
  silencio: () => [],
  misterio(K, t, ac) {
    K.zumbido(t, 146.8, .05, 'triangle', [.11, .5]); K.zumbido(t, 220.7, .03, 'sine', [.07, .7]); K.zumbido(t, 293.0, .016, 'sine', [.19, .9]);
    K.fundo(t, 'bandpass', 600, 4, .06, [.09, .9]);
    const notas = [587.3, 698.5, 880, 932.3, 659.3];
    return [[1.2, p => { sino(K, p, notas[Math.random() * notas.length | 0], .05, 2.8); return acaso(3, 5.5); }]];
  },
  tensao(K, t) {
    K.zumbido(t, 220, .022, 'triangle', [.13, .6]); K.zumbido(t, 233.1, .018, 'triangle', [.17, .6]);
    const bate = (p, v) => { K.nota(p, 150, .2, v, { ate: 55, tipo: 'triangle' }); K.estalo(p, .09, v * .7, 'lowpass', 420); };
    return [[.3, p => { bate(p, .36); bate(p + .24, .22); return .92; }]];
  },
  chuva(K, t) {
    K.fundo(t, 'lowpass', 5200, .5, .075, [.13, .15]); K.fundo(t, 'bandpass', 1100, .6, .09, [.08, .35]);
    return [[.1, p => { K.estalo(p, acaso(.02, .05), acaso(.02, .09), 'bandpass', acaso(1800, 4500), 6); return acaso(.03, .12); }]];
  },
  rua(K, t) {
    K.fundo(t, 'lowpass', 420, .7, .2, [.1, .4]); K.fundo(t, 'bandpass', 1400, .5, .018, [.06, .5]);
    return [[1, p => { K.estalo(p, 2.8, .17, 'bandpass', 300, 1.2, { ataque: 1.3, ate: acaso(800, 1300) }); return acaso(4, 8); }],
      [5, p => { for (const d of [0, .24]) { K.nota(p + d, 392, .17, .022, { tipo: 'square', ataque: .02 }); K.nota(p + d, 494, .17, .018, { tipo: 'square', ataque: .02 }); } return acaso(11, 17); }]];
  },
  gente(K, t) {
    K.fundo(t, 'bandpass', 500, .8, .04, [.21, .3]);
    return [...vozes(K, 6, .085), [1, p => { tilintar(K, p, .03); if (Math.random() < .5) tilintar(K, p + .12, .02); return acaso(1.6, 4); }]];
  },
  festa(K, t) {
    K.fundo(t, 'bandpass', 700, .7, .035, [.31, .3]);
    const tons = [523.3, 659.3, 784, 659.3, 587.3, 698.5, 880, 698.5];
    return [...vozes(K, 7, .06), [1.5, p => { tilintar(K, p, .035); tilintar(K, p + .05, .03); return acaso(2, 4.5); }],
      [.2, (p, n) => { K.nota(p, tons[n % 8], .32, .045, { tipo: 'triangle' }); if (n % 2 === 0) K.nota(p, n % 8 < 4 ? 130.8 : 146.8, .3, .08, { tipo: 'triangle' }); K.estalo(p + .2, .05, .025, 'highpass', 7000); return .4; }]];
  },
  cozinha(K, t) {
    K.fundo(t, 'highpass', 4200, .5, .025, [.23, .4]);
    return [[.1, p => { K.estalo(p, .03, acaso(.02, .07), 'bandpass', acaso(2500, 6000), 2); return acaso(.04, .2); }],
      [.8, p => { for (let i = 0; i < 6; i++) K.estalo(p + i * .19, .06, .15, 'bandpass', 800, 1.5); return acaso(3.5, 6); }],
      [2, p => { tilintar(K, p, .035); return acaso(2.2, 4.5); }]];
  },
  noite(K, t) {
    K.fundo(t, 'lowpass', 500, .6, .05, [.07, .6]);
    const grilo = (p, f, v) => { for (let i = 0; i < 4; i++) K.nota(p + i * .045, f, .032, v, { ataque: .008 }); };
    return [[.2, p => { grilo(p, 4300, .05); return acaso(.65, .9); }], [.55, p => { grilo(p, 3850, .022); return acaso(1, 1.6); }]];
  },
  carro(K, t) {
    K.fundo(t, 'lowpass', 260, .7, .28, [7, .12]); K.fundo(t, 'bandpass', 900, .5, .03, [.15, .4]);
    K.zumbido(t, 82, .045, 'sawtooth', [11, .25]); K.zumbido(t, 164, .014, 'triangle', [.2, .5]);
    return [[2.5, p => { K.estalo(p, 1.6, .06, 'bandpass', 400, 1, { ataque: .8, ate: 1600 }); return acaso(5, 9); }]];
  },
  escritorio(K, t) {
    K.fundo(t, 'lowpass', 700, .5, .045); K.zumbido(t, 180, .008);
    return [[.5, p => { const n = 4 + Math.random() * 10 | 0; let d = 0; for (let i = 0; i < n; i++) { d += acaso(.08, .2); K.estalo(p + d, .03, acaso(.07, .14), 'bandpass', acaso(1800, 3600), 2); } return d + acaso(.8, 2.6); }],
      [.2, (p, n) => { K.estalo(p, .025, .06, 'bandpass', n % 2 ? 2200 : 2900, 9); return 1; }]];
  },
  romance(K, t) {
    const acordes = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 261.6, 329.6, 440], [196, 293.7, 392, 493.9]];
    return [[0, (p, n) => { for (const f of acordes[n % 4]) { K.nota(p, f, 5.2, .032, { ataque: 1.4 }); K.nota(p, f * 1.004, 5.2, .016, { tipo: 'triangle', ataque: 1.8 }); } return 4.4; }],
      [1.6, p => { const a = acordes[Math.random() * 4 | 0]; sino(K, p, a[Math.random() * 4 | 0] * 2, .022, 2.2); return acaso(2.4, 4); }]];
  },
  emocao(K) {
    const acordes = [[220, 329.6, 440, 523.3], [174.6, 261.6, 349.2, 440], [261.6, 329.6, 392, 523.3], [196, 293.7, 392, 493.9]];
    return [[.2, (p, n) => { tecla(K, p, acordes[(n >> 3) % 4][[0, 1, 2, 3, 2, 1, 2, 1][n % 8]], .085); return .55; }]];
  },
  natal(K, t) {
    // Noite Feliz (domínio público) em sininhos: [nota, tempos]
    const m = [[392, 1.5], [440, .5], [392, 1], [329.6, 3], [392, 1.5], [440, .5], [392, 1], [329.6, 3], [587.3, 2], [587.3, 1], [493.9, 3], [523.3, 2], [523.3, 1], [392, 3],
      [440, 2], [440, 1], [523.3, 1.5], [493.9, .5], [440, 1], [392, 1.5], [440, .5], [392, 1], [329.6, 3]];
    K.fundo(t, 'lowpass', 400, .5, .02, [.08, .6]);
    return [[.4, (p, n) => { const [f, d] = m[n % m.length]; sino(K, p, f * 2, .055, d * .55 + .7); return d * .55 + (n % m.length === m.length - 1 ? 2 : 0); }],
      [.2, (p, n) => { for (const d of [0, .03, .07]) K.estalo(p + d, .07, n % 2 ? .02 : .035, 'bandpass', acaso(6500, 8500), 8); return .55; }]];
  },
};

const EFEITOS = {
  surpresa(K, t) {
    K.estalo(t, .45, .13, 'bandpass', 300, 2, { ataque: .35, ate: 3500 });
    for (const f of [311.1, 370, 440, 622.3]) K.nota(t + .42, f, 1.1, .065, { tipo: 'triangle' });
    K.nota(t + .42, 140, .5, .22, { ate: 60, tipo: 'triangle' });
  },
  plim(K, t) { sino(K, t, 1318.5, .1, .5); sino(K, t + .13, 1760, .1, 1); },
  campainha(K, t) { sino(K, t, 659.3, .16, 1.2); sino(K, t + .55, 523.3, .16, 1.8); },
};
// volume de cada ambiente, medido para todos soarem parecidos e baixos
const NIVEL = { misterio: .9, tensao: 1.2, chuva: .65, rua: 1.25, gente: 2.8, festa: 1.1, cozinha: 1.2, noite: 2.2, carro: 1.15, escritorio: 2.4, romance: 1.5, emocao: .9, natal: 1.3 };

// liga um ambiente dentro de uma camada própria: subir(), agendar(ate, agora), sumir()
function ambiente(ac, destino, nome, t = ac.currentTime, fade = 1.6) {
  const camada = ac.createGain(), fontes = [];
  camada.gain.setValueAtTime(0, t); camada.gain.linearRampToValueAtTime(NIVEL[nome] ?? 1, t + fade); camada.connect(destino);
  const K = kit(ac, camada, fontes);
  // formantes fixos, divididos entre as vozes
  let formas, i = 0;
  K.formante = () => {
    formas ||= [480, 700, 950, 1250].map(f => { const n = ac.createBiquadFilter(); n.type = 'bandpass'; n.frequency.value = f; n.Q.value = 4; n.connect(camada); return n; });
    return formas[i++ % formas.length];
  };
  const agendar = relogios(t, AMBIENTES[nome](K, t, ac));
  return {
    nome, agendar,
    sumir() {
      const agora = ac.currentTime;
      camada.gain.cancelScheduledValues(agora); camada.gain.setValueAtTime(camada.gain.value, agora); camada.gain.linearRampToValueAtTime(0, agora + fade);
      setTimeout(() => { fontes.forEach(f => f.stop()); camada.disconnect(); }, fade * 1000 + 200);
    },
  };
}
function efeito(ac, destino, nome, t = ac.currentTime + .05) { EFEITOS[nome](kit(ac, destino, []), t); }

// qual ambiente vale na fala k (e o efeito daquela fala)
function cenaDe(h, k) {
  let nome = 'silencio', fx = '';
  for (const [i, amb, , e] of MARCAS[h] || []) { if (i > k) break; if (amb) nome = amb; if (i === k) fx = e || ''; }
  return { nome, fx };
}

window.Sons = { MARCAS, AMBIENTES: Object.keys(AMBIENTES), EFEITOS: Object.keys(EFEITOS), NIVEL, ambiente, efeito, cenaDe };
})();
