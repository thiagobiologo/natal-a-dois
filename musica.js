// Jukebox de Natal: Jingle Bells (domínio público) em vários ritmos, sintetizado no celular, em loop.
(() => {
const MELODIA = 'E E E2 E E E2 E G C D E4 F F F F F E E E E D D E D2 G2 E E E2 E E E2 E G C D E4 F F F F F E E E G G F D C4'.split(' ');
const GRAU = { C: 0, D: 2, E: 4, F: 5, G: 7 };
// bateria em 8 passos: b bumbo, c caixa, p palma, h chimbal, s surdo, a agogô/sino, t tabla, g gongo
const RITMOS = {
  Rock:      { bpm: 150, lider: 'guitarra', acorde: 'power', bat: ['bh', 'h', 'ch', 'h', 'bh', 'bh', 'ch', 'h'] },
  Funk:      { bpm: 130, lider: 'square', acorde: 'grave', bat: ['b', '', 'h', 'b', 'c', 'h', 'b', 'c'] },
  Pop:       { bpm: 120, lider: 'sine2', acorde: 'pad', bat: ['bh', 'h', 'ph', 'h', 'bh', 'h', 'ph', 'h'] },
  Pagode:    { bpm: 100, lider: 'cavaco', acorde: 'cavaco', bat: ['sh', 'h', 'ah', 'sh', 'h', 'ah', 'sh', 'ah'] },
  Sertanejo: { bpm: 112, lider: 'viola', acorde: 'sanfona', bat: ['bh', 'h', 'ch', 'h', 'bh', 'h', 'ch', 'ch'] },
  Indiano:   { bpm: 108, lider: 'citara', acorde: 'bordao', bat: ['ta', 't', 't', 'ta', 't', 't', 'ta', 't'] },
  Chinês:    { bpm: 96, lider: 'erhu', acorde: 'pluck', bat: ['g', '', 'a', '', 's', '', 'a', 'a'] },
  Forró:     { bpm: 128, lider: 'sanfona', acorde: 'sanfona', bat: ['sa', 'a', 'a', 'sh', 'h', 'a', 'sa', 'a'] },
  Samba:     { bpm: 140, lider: 'cavaco', acorde: 'cavaco', bat: ['sah', 'h', 'ch', 'ah', 'sh', 'ch', 'ah', 'ch'] },
  Axé:       { bpm: 136, lider: 'square', acorde: 'cavaco', bat: ['bt', 'h', 'ct', 't', 'bt', 't', 'cp', 't'] },
  Piseiro:   { bpm: 160, lider: 'sanfona', acorde: 'grave', bat: ['bh', 'h', 'ch', 'h', 'b', 'bh', 'c', 'h'] },
  Arrocha:   { bpm: 92, lider: 'teclado', acorde: 'sanfona', bat: ['b', 'h', 'h', 'c', '', 'h', 'b', 'c'] },
  Brega:     { bpm: 124, lider: 'teclado', acorde: 'cavaco', bat: ['bh', 'h', 'c', 'h', 'bh', 'b', 'c', 'h'] },
  Reggae:    { bpm: 84, lider: 'sine2', acorde: 'reggae', bat: ['h', '', 'h', '', 'bc', '', 'h', ''] },
  Trap:      { bpm: 140, lider: 'sino', acorde: 'grave', bat: ['bh', 'h', 'h', 'hh', 'ph', 'h', 'bh', 'hh'] },
  'Lo-fi':   { bpm: 76, lider: 'teclado', acorde: 'pad', bat: ['bh', '', 'h', '', 'ch', '', 'h', 'b'] },
  Disco:     { bpm: 120, lider: 'square', acorde: 'oitava', bat: ['bh', 'h', 'bph', 'h', 'bh', 'h', 'bph', 'h'] },
  Marchinha: { bpm: 144, lider: 'metais', acorde: 'sanfona', bat: ['s', '', 'c', '', 's', '', 'c', 'c'] },
  Bossa:     { bpm: 100, lider: 'sine2', acorde: 'bossa', bat: ['ba', 'h', 'h', 'ah', 'h', 'h', 'ah', 'h'] },
  Metal:     { bpm: 190, lider: 'guitarra', acorde: 'power', bat: ['bh', 'b', 'ch', 'b', 'bh', 'b', 'ch', 'b'] },
  Mariachi:  { bpm: 132, lider: 'metais', acorde: 'cavaco', bat: ['s', 'h', 'a', 'h', 's', 'h', 'a', 'a'] },
  Árabe:     { bpm: 112, lider: 'citara', acorde: 'bordao', bat: ['t', 'a', 'h', 't', 't', 'h', 'ca', 'h'] },
  '8 bits':  { bpm: 150, lider: 'chip', acorde: 'chip', bat: ['b', 'h', 'c', 'h', 'b', 'h', 'c', 'h'] },
  'Caixinha': { bpm: 90, lider: 'sino', acorde: 'pluck', bat: ['', '', '', '', '', '', '', ''] },
};
let ac = null, timer = null, atual = '';
function parar() { clearInterval(timer); ac?.close(); ac = null; atual = ''; }
function tocar(nome) {
  parar();
  const r = RITMOS[nome]; ac = new AudioContext(); atual = nome;
  const mestre = ac.createDynamicsCompressor(), vol = ac.createGain(); vol.gain.value = .55; vol.connect(mestre).connect(ac.destination);
  const dist = ac.createWaveShaper(), curva = new Float32Array(1024), filtro = ac.createBiquadFilter(), dv = ac.createGain();
  for (let i = 0; i < 1024; i++) curva[i] = Math.tanh((i / 512 - 1) * 12);
  dist.curve = curva; filtro.type = 'lowpass'; filtro.frequency.value = 3200; dv.gain.value = .2; dist.connect(filtro).connect(dv).connect(vol);
  const ruido = ac.createBuffer(1, ac.sampleRate * .4, ac.sampleRate); ruido.getChannelData(0).forEach((_, i, a) => a[i] = Math.random() * 2 - 1);
  const hz = semi => 523.25 * 2 ** (semi / 12);
  function nota(tipo, f, t, dur, v, saida = vol, o2 = {}) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(o2.de || f, t);
    if (o2.de) o.frequency.exponentialRampToValueAtTime(f, t + .09);
    if (o2.ate) o.frequency.exponentialRampToValueAtTime(o2.ate, t + dur);
    if (o2.vibra) { const l = ac.createOscillator(), a = ac.createGain(); l.frequency.value = 6; a.gain.value = f * o2.vibra; l.connect(a).connect(o.frequency); l.start(t); l.stop(t + dur); }
    g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(v, t + (o2.ataque || .008)); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(saida); o.start(t); o.stop(t + dur + .02);
  }
  function chiado(t, dur, v, corte, tipo = 'highpass') {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = ruido; f.type = tipo; f.frequency.value = corte;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(f).connect(g).connect(vol); s.start(t); s.stop(t + dur);
  }
  const BATERIA = {
    b: t => nota('sine', 150, t, .2, .9, vol, { ate: 45 }),
    s: t => nota('sine', 110, t, .35, .8, vol, { ate: 60 }),
    c: t => chiado(t, .18, .6, 1400),
    p: t => [0, .012, .025].forEach(d => chiado(t + d, .08, .45, 1200, 'bandpass')),
    h: t => chiado(t, .04, .22, 7500),
    a: t => { nota('square', 1250, t, .1, .07); nota('square', 1870, t, .1, .05); },
    t: t => nota('sine', 320, t, .16, .5, vol, { de: 180 }),
    g: t => [110, 163, 217, 291].forEach(f => nota('sine', f, t, 1.6, .16)),
  };
  function lider(semi, t, dur) {
    const f = hz(semi);
    if (r.lider === 'guitarra') { nota('sawtooth', f / 2, t, dur, .55, dist); nota('sawtooth', f / 2 * 1.005, t, dur, .3, dist); }
    else if (r.lider === 'square') { nota('square', f / 2, t, Math.min(dur, .2), .14); }
    else if (r.lider === 'sine2') { nota('sine', f, t, dur, .28); nota('triangle', f * 2, t, dur, .06); }
    else if (r.lider === 'cavaco') { for (let k = 0; k < dur / .11 - .5; k++) { nota('triangle', f, t + k * .11, .12, .22); nota('square', f, t + k * .11, .05, .04); } }
    else if (r.lider === 'viola') { nota('sawtooth', f / 2, t, dur, .1); nota('sawtooth', hz(semi - 8) / 2, t, dur, .08); nota('triangle', f, t, dur, .18); }
    else if (r.lider === 'citara') { nota('sawtooth', f, t, dur, .11, vol, { de: f * .89, vibra: .012 }); nota('square', f * 2, t, dur * .5, .025); }
    else if (r.lider === 'sanfona') { nota('square', f / 2, t, dur, .06, vol, { vibra: .006, ataque: .03 }); nota('sawtooth', f / 2 * 1.008, t, dur, .08, vol, { ataque: .03 }); }
    else if (r.lider === 'teclado') { nota('triangle', f, t, dur, .22, vol, { vibra: .004 }); nota('sine', f / 2, t, dur, .12); }
    else if (r.lider === 'sino') { nota('sine', f * 2, t, .9, .18); nota('sine', f * 5.4, t, .3, .04); }
    else if (r.lider === 'metais') { nota('sawtooth', f / 2, t, dur, .12, vol, { ataque: .04 }); nota('sawtooth', hz(semi - 5) / 2, t, dur, .08, vol, { ataque: .04 }); }
    else if (r.lider === 'chip') { nota('square', f, t, Math.min(dur, .12), .09); nota('square', f * 2, t + .06, .05, .04); }
    else { nota('triangle', f, t, dur, .3, vol, { vibra: .016, ataque: .07, de: f * .94 }); }
  }
  function harmonia(semi, t, passo, i) {
    const base = hz(semi) / 4;
    if (r.acorde === 'power' && i % 2 === 0) [base / 2, base * .75].forEach(f => nota('sawtooth', f, t, passo * 1.8, .25, dist));
    else if (r.acorde === 'grave' && [0, 3, 6].includes(i % 8)) nota('sine', base / 2, t, passo * 1.5, .7, vol, { ate: base / 2.4 });
    else if (r.acorde === 'pad' && i % 4 === 0) [1, 1.26, 1.5].forEach(k => nota('triangle', base * k, t, passo * 4, .07, vol, { ataque: .08 }));
    else if (r.acorde === 'cavaco') { if ([1, 2, 4, 6, 7].includes(i % 8)) [2, 2.52, 3].forEach(k => nota('triangle', base * k, t, .09, .07)); if (i % 4 === 0) nota('sine', base / 2, t, passo * 2, .5); }
    else if (r.acorde === 'sanfona') { if (i % 2) [1, 1.26, 1.5].forEach(k => nota('square', base * k * 2, t, passo * .7, .03)); else nota('sine', i % 4 ? base * .75 : base / 2, t, passo * 1.6, .45); }
    else if (r.acorde === 'bordao' && i % 8 === 0) [65.4, 98, 130.8].forEach(f => nota('sawtooth', f, t, passo * 8, .05, vol, { ataque: .2 }));
    else if (r.acorde === 'reggae' && i % 2) [1, 1.26, 1.5].forEach(k => nota('square', base * k * 2, t, .08, .06));
    else if (r.acorde === 'oitava') nota('sawtooth', i % 2 ? base : base / 2, t, passo * .8, .12);
    else if (r.acorde === 'bossa' && [0, 3, 6].includes(i % 8)) [1, 1.26, 1.5, 1.89].forEach(k => nota('triangle', base * k * 2, t, passo * 1.4, .05));
    else if (r.acorde === 'chip') nota('square', base * [1, 1.26, 1.5, 2][i % 4], t, passo * .7, .04);
    else if (r.acorde === 'pluck' && i % 2 === 0) nota('triangle', hz([0, 7, 9, 12][i / 2 % 4]), t, .5, .09);
  }
  const passo = 60 / r.bpm / 2;
  let t = ac.currentTime + .1, k = 0, i = 0;
  timer = setInterval(() => {
    while (t < ac.currentTime + .4) {
      const n = +MELODIA[k][1] || 1, semi = GRAU[MELODIA[k][0]];
      lider(semi, t, passo * n * .95);
      for (let q = 0; q < n; q++, i++) { const tq = t + q * passo; harmonia(semi, tq, passo, i); for (const x of r.bat[i % 8]) BATERIA[x](tq); }
      t += passo * n; k = (k + 1) % MELODIA.length;
    }
  }, 80);
}
window.Jukebox = { ritmos: Object.keys(RITMOS), tocar, parar, get atual() { return atual; } };
})();
