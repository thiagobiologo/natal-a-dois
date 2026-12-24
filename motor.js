// Sala entre dois celulares, sem computador: o celular que cria a sala roda o jogo, o outro só manda os comandos.
(() => {
const L = 100, VIDRO = 26, RUA = 360;
const FASES = [
  { nome: 'Rua calma', moveis: [[26,292,9,'taxi'],[76,248,9,'caminhao'],[30,196,6,'placa'],[70,148,10,'onibus'],[24,96,9,'betoneira'],[74,70,7,'cone']], bichos: [[120,18,4,'moto']] },
  { nome: 'Avenida', moveis: [[18,304,10,'onibus'],[80,290,9,'taxi'],[50,246,9,'betoneira'],[16,190,9,'caminhao'],[84,176,9,'taxi'],[30,124,10,'onibus'],[72,104,9,'caminhao'],[48,58,6,'placa']], bichos: [[268,30,4,'carro'],[214,-34,4,'moto'],[90,22,4,'noel']] },
  { nome: 'Véspera no centro', moveis: [[28,310,9,'arvore'],[74,274,10,'onibus'],[24,232,8,'cone'],[62,196,9,'betoneira'],[20,150,10,'caminhao'],[82,138,9,'taxi'],[50,104,7,'placa'],[18,66,9,'arvore'],[80,62,10,'onibus']], bichos: [[290,-36,4,'carro'],[254,24,4,'noel'],[172,40,4,'carro'],[122,-26,4,'moto'],[84,30,4,'carro']] },
];
const AVENTURA = [
  { nome: 'Telhado', dica: 'Subam e peguem os presentes', inicio: [[12,150],[22,150]], plat: [[0,150,100],[10,136,34],[52,122,36],[12,108,34],[52,94,44]], presentes: [[20,136],[70,122],[22,108]], saida: [86,94] },
  { nome: 'Chaminé', dica: 'Alto demais? Suba na cabeça do outro', inicio: [[10,150],[22,150]], plat: [[0,150,100],[60,128,40],[4,114,46]], botoes: [[84,128,1]], pontes: [[36,139,18,1]], presentes: [[92,128],[45,150],[38,114]], saida: [12,114] },
  { nome: 'Fábrica', dica: 'Um segura o botão para o outro passar', inicio: [[10,150],[20,150]], plat: [[0,150,100],[62,136,30]], botoes: [[32,150,1],[66,150,1]], portas: [[48,90,4,60,1]], presentes: [[4,150],[80,136],[94,150]], saida: [86,150], bolas: [[78,150,16]] },
];
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const hip = Math.hypot;

function novo(modo, placar, fase = 0) {
  const j = { modo, fase, t: 0, aviso: '', pausa: 2, placar: placar || [0, 0] };
  if (modo === 'aventura') {
    const f = AVENTURA[fase];
    Object.assign(j, { p: f.inicio.map(([x, y]) => [x, y, 0, 0, 1]), pegos: [], nome: f.nome, plat: f.plat, botoes: f.botoes || [], pontes: f.pontes || [], portas: f.portas || [], presentes: f.presentes, saida: f.saida, bolas: (f.bolas || []).map(b => [...b]), pisados: [], tempo: 0, aviso: f.dica });
  } else if (modo === 'vidro') {
    const f = FASES[fase];
    Object.assign(j, { p: [[50, RUA - 41, 0, 0], [50, RUA - 15, 0, 0]], trincas: 0, invencivel: 0, nome: f.nome, moveis: f.moveis, bichos: f.bichos.map(([y, v, r, t]) => [10 + Math.random() * 80, y, v, r, t]), tempo: 0, aviso: 'Levem o vidro até o caminhão' });
  } else {
    Object.assign(j, { p: [[32, 80, 0, 0], [68, 80, 0, 0]], raio: 46, carga: [0, 0], cascas: [], prox: 4, escorrega: [0, 0], aviso: 'Derrube o outro' });
  }
  return j;
}
function distSeg(cx, cy, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = lim(((cx - a[0]) * dx + (cy - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return hip(cx - a[0] - t * dx, cy - a[1] - t * dy);
}
function mover(p, e, dt, forca, atrito) {
  p[2] += e.x * forca * dt; p[3] += e.y * forca * dt;
  const freio = Math.exp(-atrito * dt); p[2] *= freio; p[3] *= freio; p[0] += p[2] * dt; p[1] += p[3] * dt;
}
function passoAventura(j, com, dt) {
  j.tempo += dt;
  j.pisados = [...new Set(j.botoes.filter(([bx, by]) => j.p.some(p => Math.abs(p[0] - bx) < 5 && Math.abs(p[1] - by) < 1.5)).map(b => b[2]))];
  const chao = [...j.plat, ...j.pontes.filter(q => j.pisados.includes(q[3]))];
  const paredes = j.portas.filter(q => !j.pisados.includes(q[4]));
  j.p.forEach((p, n) => {
    const e = com[n + 1], outro = j.p[1 - n];
    p[2] = e.x * 36;
    if (e.acao && p[4]) { p[3] = -86; p[4] = 0; }
    p[3] = Math.min(140, p[3] + 220 * dt);
    const ax = p[0], ay = p[1];
    p[0] = lim(p[0] + p[2] * dt, 3.2, 96.8);
    for (const [x, y, w, h] of paredes) if (p[0] > x - 3.2 && p[0] < x + w + 3.2 && y < p[1] && p[1] - 9 < y + h) p[0] = ax < x + w / 2 ? x - 3.2 : x + w + 3.2;
    p[1] += p[3] * dt; p[4] = 0;
    if (p[3] >= 0) {
      const apoios = chao.filter(([x, , w]) => p[0] >= x - 2 && p[0] <= x + w + 2).map(c => c[1]);
      if (Math.abs(p[0] - outro[0]) < 6.4) apoios.push(outro[1] - 9);
      for (const y of apoios.sort((a, b) => a - b)) if (ay <= y + 1.2 && p[1] >= y) { p[1] = y; p[3] = 0; p[4] = 1; break; }
    }
  });
  for (const b of j.bolas) {
    b[0] += b[2] * dt;
    if (!(b[0] > 56 && b[0] < 96)) b[2] *= -1;
    if (j.p.some(p => Math.abs(p[0] - b[0]) < 5 && p[1] > b[1] - 5 && p[1] - 9 < b[1])) { j.p = AVENTURA[j.fase].inicio.map(([x, y]) => [x, y, 0, 0, 1]); break; }
  }
  j.presentes.forEach(([x, y], i) => { if (!j.pegos.includes(i) && j.p.some(p => Math.abs(p[0] - x) < 5 && Math.abs(p[1] - y) < 4)) j.pegos.push(i); });
  return j.pegos.length === j.presentes.length && j.p.every(p => Math.abs(p[0] - j.saida[0]) < 9 && Math.abs(p[1] - j.saida[1]) < 12);
}

const entradas = { 1: { x: 0, y: 0, acao: false, visto: 0 }, 2: { x: 0, y: 0, acao: false, visto: 0 } };
const E = { jogo: novo('vidro'), placar: JSON.parse(localStorage.getItem('placar') || '[0,0]'), leitura: { h: -1, i: 0 }, puzzle: null, duelo: {}, metas: JSON.parse(localStorage.getItem('metas') || '{}') };

function passo(dt) {
  const j = E.jogo, agora = Date.now() / 1000, vivo = n => agora - entradas[n].visto < 1;
  const com = { 1: vivo(1) ? entradas[1] : { x: 0, y: 0 }, 2: vivo(2) ? entradas[2] : { x: 0, y: 0 } };
  j.t += dt;
  if (j.pausa > 0) {
    j.pausa -= dt;
    if (j.pausa <= 0) { if (j.fim) E.jogo = novo(j.modo, j.fim !== 'partida' ? j.placar : null, j.proxima || 0); else j.aviso = ''; }
    return;
  }
  if (!(vivo(1) && vivo(2))) { j.aviso = 'Esperando o outro celular'; return; }
  j.aviso = '';
  if (j.modo === 'aventura') {
    const fim = passoAventura(j, com, dt);
    entradas[1].acao = entradas[2].acao = false;
    if (fim) { const prox = (j.fase + 1) % AVENTURA.length; Object.assign(j, { fim: prox ? 'fase' : 'partida', proxima: prox, pausa: 3.5, aviso: prox ? `Passaram! ${j.tempo.toFixed(0)} s` : 'Natal salvo!' }); }
    return;
  }
  const [a, b] = j.p;
  if (j.modo === 'vidro') {
    j.tempo += dt; j.invencivel -= dt;
    j.p.forEach((p, n) => {
      mover(p, com[n + 1], dt, 90, 3.2);
      p[0] = lim(p[0], 4, L - 4); p[1] = lim(p[1], 4, RUA - 4);
      for (const [x, y, r] of j.moveis) { const d = hip(p[0] - x, p[1] - y); if (d > 0 && d < r + 3.5) { p[0] = x + (p[0] - x) / d * (r + 3.5); p[1] = y + (p[1] - y) / d * (r + 3.5); p[2] = p[3] = 0; } }
    });
    const dx = b[0] - a[0], dy = b[1] - a[1], d = hip(dx, dy) || 1, puxa = (d - VIDRO) * 3.5 * dt;
    for (const [p, s] of [[a, 1], [b, -1]]) { p[2] += dx / d * puxa * s * 4; p[3] += dy / d * puxa * s * 4; }
    for (const c of j.bichos) { c[0] += c[2] * dt; if (c[0] < -25 || c[0] > L + 25) c[0] = c[2] > 0 ? -25 : L + 25; }
    const bateu = j.moveis.some(([x, y, r]) => distSeg(x, y, a, b) < r) || j.bichos.some(([x, y, , r]) => distSeg(x, y, a, b) < r);
    if ((bateu || Math.abs(d - VIDRO) > 5) && j.invencivel <= 0) { j.trincas++; j.invencivel = 1.5; }
    if (j.trincas >= 3) Object.assign(j, { fim: 'fase', proxima: j.fase, pausa: 3, aviso: 'ESPATIFOU! De novo' });
    else if ((a[1] + b[1]) / 2 < 26 && Math.abs((a[0] + b[0]) / 2 - 50) < 20) {
      const prox = (j.fase + 1) % FASES.length;
      Object.assign(j, { fim: prox ? 'fase' : 'partida', proxima: prox, pausa: 3.5, aviso: `${prox ? 'Entregue!' : 'Mudança completa!'} ${j.tempo.toFixed(0)} s, ${j.trincas} trincas` });
    }
    return;
  }
  j.raio = Math.max(20, j.raio - dt * .9); j.prox -= dt;
  if (j.prox <= 0) { const ang = Math.random() * 6.28, r = Math.random() * j.raio * .8; j.cascas = [...j.cascas, [50 + Math.cos(ang) * r, 80 + Math.sin(ang) * r]].slice(-4); j.prox = 3.5; }
  j.p.forEach((p, n) => {
    const e = com[n + 1];
    j.carga[n] = Math.max(0, j.carga[n] - dt); j.escorrega[n] = Math.max(0, j.escorrega[n] - dt);
    const liso = j.escorrega[n] > 0;
    if (e.acao && j.carga[n] <= 0 && !liso) {
      const m = hip(e.x, e.y), o = j.p[1 - n], vx = m > .2 ? e.x / m : o[0] - p[0], vy = m > .2 ? e.y / m : o[1] - p[1], k = hip(vx, vy) || 1;
      p[2] += vx / k * 75; p[3] += vy / k * 75; j.carga[n] = 1.6;
    }
    entradas[n + 1].acao = false;
    mover(p, e, dt, liso ? 0 : 110, liso ? .3 : 2.6);
    const i = j.cascas.findIndex(c => hip(p[0] - c[0], p[1] - c[1]) < 6);
    if (i >= 0) { j.cascas.splice(i, 1); j.escorrega[n] = 1.1; }
  });
  const dx = b[0] - a[0], dy = b[1] - a[1], d = hip(dx, dy) || 1;
  if (d < 12) {
    const nx = dx / d, ny = dy / d, imp = Math.max(0, (a[2] - b[2]) * nx + (a[3] - b[3]) * ny) * 1.15 + 6;
    a[0] -= nx * (12 - d) / 2; a[1] -= ny * (12 - d) / 2; b[0] += nx * (12 - d) / 2; b[1] += ny * (12 - d) / 2;
    a[2] -= nx * imp; a[3] -= ny * imp; b[2] += nx * imp; b[3] += ny * imp;
  }
  const caiu = j.p.map(p => hip(p[0] - 50, p[1] - 80) > j.raio);
  if (caiu[0] || caiu[1]) {
    if (!(caiu[0] && caiu[1])) j.placar[caiu[1] ? 0 : 1]++;
    const campeao = j.placar[0] >= 5 ? 1 : j.placar[1] >= 5 ? 2 : 0;
    Object.assign(j, { fim: campeao ? 'partida' : 'fase', pausa: campeao ? 4 : 1.8, aviso: campeao ? `Jogador ${campeao} venceu!` : caiu[0] && caiu[1] ? 'Os dois caíram' : 'Caiu!' });
  }
}

// ---------- o que as páginas pedem ----------
function aplicar(caminho, d) {
  if (!d || typeof d !== 'object') return;
  if (caminho === '/entrada' && entradas[d.j]) { const e = entradas[d.j]; e.x = lim(+d.x || 0, -1, 1); e.y = lim(+d.y || 0, -1, 1); e.acao = e.acao || !!d.acao; e.visto = Date.now() / 1000; }
  else if (caminho === '/modo' && ['vidro', 'sumo', 'aventura'].includes(d.modo)) E.jogo = novo(d.modo);
  else if (caminho === '/placar') { if (d.zerar) E.placar = [0, 0]; else if ((d.j === 0 || d.j === 1) && (d.v === 1 || d.v === -1)) E.placar[d.j] = Math.max(0, E.placar[d.j] + d.v); localStorage.setItem('placar', JSON.stringify(E.placar)); }
  else if (caminho === '/puzzle') E.puzzle = d;
  else if (caminho === '/duelo' && (d.j === 1 || d.j === 2) && typeof d.jogo === 'string') E.duelo = { ...E.duelo, [d.jogo]: { ...E.duelo[d.jogo], [d.j]: d.dados } };
  else if (caminho === '/leitura') E.leitura = { h: lim(d.h | 0, -1, 199), i: lim(d.i | 0, 0, 200) };
  else if (caminho === '/metas' && (d.j == 1 || d.j == 2) && Array.isArray(d.metas)) { E.metas[d.j] = { nome: String(d.nome).slice(0, 30), metas: d.metas.slice(0, 12).map(m => String(m).slice(0, 240)) }; localStorage.setItem('metas', JSON.stringify(E.metas)); }
}
const ouvintes = new Set();
const fila = []; // o que a Bianca marcou antes de ligar
let conexao = null, peer = null;
const Rede = window.Rede = {
  eu: 1, sala: '', ligado: false, aviso: () => {},
  pedir(caminho, opcoes) {
    const chave = caminho.slice(1);
    if (opcoes?.method === 'POST') {
      const d = JSON.parse(opcoes.body);
      if (Rede.eu === 1) { aplicar(caminho, d); espalhar(); }
      else { if (conexao?.open) conexao.send({ caminho, d }); else if (caminho !== '/entrada' && caminho !== '/duelo') fila.push({ caminho, d }); if (caminho !== '/entrada' && caminho !== '/modo') aplicar(caminho, d); }
    }
    return Promise.resolve(new Response(JSON.stringify(E[chave] ?? {})));
  },
  vestir(janela) { // troca o fetch e o EventSource da página do jogo pela sala
    janela.fetch = (u, o) => Rede.pedir(u, o);
    janela.EventSource = function () { const eu = { janela, onmessage: null, close() { ouvintes.delete(eu); } }; ouvintes.add(eu); return eu; };
  },
  soltar() { ouvintes.clear(); },
  solo: false,
  aoAbrir: () => {},
  // chama o outro celular para o mesmo jogo ('' = voltar ao menu)
  chamar(url) { if (conexao?.open) conexao.send({ abrir: url }); },
  treinar() { peer?.destroy(); conexao = null; Object.assign(Rede, { eu: 1, sala: '', ligado: false, solo: true }); },
  // sem código: o celular do Thiago recebe e o da Bianca procura, sempre no mesmo endereço
  sou(numero) { if (numero === 1) Rede.criar('tb-q7x2m9'); else Rede.entrar('tb-q7x2m9'); },
  criar(codigo) { Rede.solo = false; Rede.eu = 1; Rede.sala = codigo || String(10000 + Math.random() * 90000 | 0); abrirAnfitriao(); },
  entrar(codigo) { Rede.solo = false; Rede.eu = 2; Rede.sala = codigo; abrirConvidado(); },
};
const chamado = url => { if (url === '' || /^[a-z]+\.html(\?modo=[a-z]+)?$/.test(url)) Rede.aoAbrir(url); };
const nomeSala = () => 'natal-a-dois-' + Rede.sala;
const estado = texto => { Rede.ligado = texto === 'ligado'; Rede.aviso(texto); };
function abrirAnfitriao() {
  peer?.destroy(); estado('criando');
  peer = new Peer(nomeSala());
  peer.on('open', () => estado('esperando'));
  peer.on('connection', c => {
    conexao?.close(); conexao = c;
    c.on('open', () => { estado('ligado'); espalhar(); });
    c.on('data', m => { if (typeof m.abrir === 'string') return chamado(m.abrir); aplicar(m.caminho, m.d); if (m.caminho !== '/entrada') espalhar(); });
    c.on('close', () => { if (conexao === c) estado('esperando'); });
  });
  peer.on('error', e => { if (e.type === 'unavailable-id') setTimeout(abrirAnfitriao, 2500); else estado('erro'); });
}
function abrirConvidado() {
  peer?.destroy(); estado('entrando');
  peer = new Peer();
  const tentar = () => {
    if (peer.destroyed || Rede.eu !== 2) return;
    const c = peer.connect(nomeSala());
    if (!c) return setTimeout(tentar, 2000);
    conexao = c;
    c.on('open', () => { fila.splice(0).forEach(m => c.send(m)); estado('ligado'); if (E.metas[2]) c.send({ caminho: '/metas', d: { j: 2, ...E.metas[2] } }); });
    c.on('data', m => typeof m.abrir === 'string' ? chamado(m.abrir) : Object.assign(E, m));
    c.on('close', () => { estado('entrando'); setTimeout(tentar, 2000); });
  };
  peer.on('open', tentar);
  peer.on('error', e => { if (e.type === 'peer-unavailable') { estado('sem-sala'); setTimeout(tentar, 2500); } else estado('erro'); });
}
function espalhar() { if (Rede.eu === 1 && conexao?.open) conexao.send(E); }
// parceiro de treino: faz o jogador 2 quando se está sozinho
function robo() {
  const j = E.jogo, [a, b] = j.p, e = entradas[2], dx = a[0] - b[0], dy = a[1] - b[1], d = hip(dx, dy) || 1;
  e.visto = Date.now() / 1000;
  if (j.modo === 'sumo') { e.x = dx / d * .7; e.y = dy / d * .7; e.acao = d < 25 && Math.random() < .03; }
  else if (j.modo === 'vidro') { const f = lim((d - VIDRO) / 3, -1, 1); e.x = dx / d * f; e.y = dy / d * f; }
  else { e.x = Math.abs(dx) > 8 ? Math.sign(dx) : 0; e.acao = dy < -6 && b[4] === 1; }
}
let antes = performance.now(), sobra = 0, n = 0;
setInterval(() => {
  const agora = performance.now();
  sobra = Math.min(.25, sobra + (agora - antes) / 1000); antes = agora;
  if (Rede.solo) robo();
  if (Rede.eu === 1) while (sobra >= 1 / 60) { passo(1 / 60); sobra -= 1 / 60; }
  if (++n % 2 === 0) {
    if (Rede.eu === 1 && conexao?.open) conexao.send({ jogo: E.jogo, ...(n % 30 === 0 && { placar: E.placar, leitura: E.leitura, puzzle: E.puzzle, duelo: E.duelo, metas: E.metas }) });
    for (const o of ouvintes) o.onmessage?.({ data: JSON.stringify(E.jogo) });
  }
}, 1000 / 60);
})();
