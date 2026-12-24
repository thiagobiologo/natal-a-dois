// Som neste celular e gravação da história. Tudo fica no aparelho: nada é enviado.
(() => {
const el = (tag, texto = '', classe = '') => Object.assign(document.createElement(tag), { textContent: texto, className: classe });
const botaoSom = document.getElementById('som'), volume = document.getElementById('volume'), botaoGravar = document.getElementById('gravar');
const folha = document.getElementById('folha'), aviso = document.getElementById('aviso'), lista = document.getElementById('gravacoes');
const ler = k => { try { return localStorage.getItem(k); } catch { return null; } };
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

let ac, saida, mistura, paraGravar, camada, relogio;
let ligado = (ler('somAqui') ?? (parent.Rede.eu === 1 ? '1' : '0')) === '1', ouvindo = 0;
let historia = -1, fala = -1, titulo = '';
let gravando = null;
volume.value = ler('somVolume') ?? 50;

// ---------- som ambiente ----------
function preparar() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    mistura = ac.createGain(); saida = ac.createGain(); saida.gain.value = 0; mistura.connect(saida).connect(ac.destination);
    relogio = setInterval(() => camada?.agendar(ac.currentTime + 1.5, ac.currentTime), 250);
  }
  if (ac.state !== 'running') ac.resume().then(atualizar, () => {});
}
const calarJukebox = () => { parent.Jukebox?.parar(); parent.marcarRitmo?.(); };
function atualizar() {
  botaoSom.textContent = !ligado ? 'Som neste celular: desligado' : historia >= 0 && ac?.state !== 'running' ? 'Toque aqui para começar o som' : 'Som neste celular: ligado';
  botaoSom.classList.toggle('on', ligado); volume.disabled = !ligado;
  if (!ac) return;
  saida.gain.setTargetAtTime(ligado && !ouvindo ? volume.value / 60 : 0, ac.currentTime, .15);
  const quer = historia >= 0 && (ligado || gravando) && ac.state === 'running' ? Sons.cenaDe(historia, fala).nome : 'silencio';
  if ((camada?.nome || 'silencio') === quer) return;
  camada?.sumir();
  camada = quer === 'silencio' ? null : Sons.ambiente(ac, mistura, quer);
  camada?.agendar(ac.currentTime + 1.5, ac.currentTime);
}
// o navegador só deixa o áudio começar depois de um toque
let travado = false;
addEventListener('click', () => { travado = ac?.state !== 'running'; if (ligado && historia >= 0) { preparar(); atualizar(); } }, true);
botaoSom.onclick = () => { if (ligado && travado && historia >= 0) return; ligado = !ligado; guardar('somAqui', ligado ? '1' : '0'); if (ligado) { calarJukebox(); preparar(); } atualizar(); };
volume.oninput = () => { guardar('somVolume', volume.value); atualizar(); };

// chamado a cada mudança de fala; h = -1 quando está na escolha
function cena(h, k, nome) {
  const avancou = h === historia && k === fala + 1;
  if (h < 0 && historia >= 0) parar();
  historia = h; fala = k; titulo = nome;
  if (h >= 0 && ligado) calarJukebox();
  atualizar();
  const fx = h >= 0 && Sons.cenaDe(h, k).fx;
  if (avancou && fx && ac?.state === 'running' && (ligado || gravando)) Sons.efeito(ac, mistura, fx);
  if (h < 0) mostrarLista();
}

// ---------- banco no aparelho: a gravação vai sendo guardada de segundo em segundo ----------
let banco;
const abrirBanco = () => banco ||= new Promise((ok, erro) => {
  const p = indexedDB.open('babado-gravacoes', 1);
  p.onupgradeneeded = () => { p.result.createObjectStore('gravacoes', { keyPath: 'id' }); p.result.createObjectStore('pedacos'); };
  p.onsuccess = () => ok(p.result); p.onerror = () => erro(p.error);
});
async function banca(lojas, modo, fazer) {
  const t = (await abrirBanco()).transaction(lojas, modo), r = fazer(t);
  return new Promise((ok, erro) => { t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => erro(t.error); });
}
const daGravacao = id => IDBKeyRange.bound([id, 0], [id, Infinity]);
async function carregar(g) {
  const partes = await banca('pedacos', 'readonly', t => t.objectStore('pedacos').getAll(daGravacao(g.id)));
  return partes.length ? new Blob(partes, { type: g.tipo }) : null;
}
const apagar = id => banca(['gravacoes', 'pedacos'], 'readwrite', t => { t.objectStore('gravacoes').delete(id); t.objectStore('pedacos').delete(daGravacao(id)); });

// ---------- gravar ----------
const relogioTexto = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
function avisar(texto) { aviso.textContent = texto; aviso.classList.toggle('oculto', !texto); }
let pedindo = false;
async function comecar() {
  if (gravando || pedindo || historia < 0) return;
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return avisar('Este navegador não grava áudio. Abra o site no Chrome ou no Safari.');
  pedindo = true; let mic;
  try {
    avisar(''); calarJukebox(); preparar();
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch {}
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    if (historia < 0) return mic.getTracks().forEach(t => t.stop());
    await ac.resume();
    paraGravar = ac.createMediaStreamDestination();
    // os sons entram direto na gravação, num volume fixo, mesmo com o alto-falante desligado
    const voz = ac.createMediaStreamSource(mic), fundo = ac.createGain(); fundo.gain.value = .8;
    voz.connect(paraGravar); mistura.connect(fundo).connect(paraGravar);
    const tipo = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t));
    const gravador = new MediaRecorder(paraGravar.stream, { ...(tipo && { mimeType: tipo }), audioBitsPerSecond: 96000 });
    const meta = { id: Date.now(), titulo, tipo: gravador.mimeType || tipo || 'audio/mp4', dur: 0 };
    await banca('gravacoes', 'readwrite', t => t.objectStore('gravacoes').put(meta));
    let n = 0, fila = Promise.resolve();
    const g = gravando = { gravador, meta, inicio: Date.now() };
    g.fim = new Promise(ok => gravador.onstop = () => fila.then(ok));
    gravador.ondataavailable = e => {
      if (!e.data.size) return;
      meta.dur = Math.round((Date.now() - g.inicio) / 1000);
      const parte = n++;
      fila = fila.then(() => banca(['gravacoes', 'pedacos'], 'readwrite', t => { t.objectStore('pedacos').put(e.data, [meta.id, parte]); t.objectStore('gravacoes').put(meta); }))
        .catch(() => avisar('Sem espaço para guardar. Pare a gravação e salve o que já foi.'));
    };
    gravador.onerror = () => parar();
    mic.getAudioTracks()[0].onended = () => parar();
    g.desligar = () => { mic.getTracks().forEach(t => t.stop()); voz.disconnect(); mistura.disconnect(fundo); g.trava?.then(t => t.release(), () => {}); try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch {} };
    gravador.start(1000);
    g.trava = navigator.wakeLock?.request('screen'); g.trava?.catch(() => {});
    g.tique = setInterval(marcarTempo, 500); marcarTempo(); atualizar();
  } catch (e) {
    mic?.getTracks().forEach(t => t.stop()); gravando = null;
    avisar(e.name === 'NotAllowedError' ? 'O microfone foi bloqueado. Libere o microfone para este site e toque em gravar de novo.' : 'Não consegui ligar o microfone.');
  } finally { pedindo = false; }
}
function marcarTempo() {
  botaoGravar.classList.toggle('rec', !!gravando);
  botaoGravar.textContent = gravando ? `Parar ${relogioTexto((Date.now() - gravando.inicio) / 1000 | 0)}` : 'Gravar a história';
}
async function parar() {
  const g = gravando; if (!g) return;
  gravando = null; clearInterval(g.tique); marcarTempo();
  if (g.gravador.state !== 'inactive') g.gravador.stop();
  await g.fim; g.desligar(); atualizar();
  const blob = await carregar(g.meta);
  if (!blob) { await apagar(g.meta.id); return avisar('Não saiu som nessa gravação.'); }
  if (historia < 0) return mostrarLista();
  const fechar = el('button', 'Fechar'); fechar.onclick = () => { folha.querySelectorAll('audio').forEach(a => a.pause()); ouvindo = 0; folha.classList.add('oculto'); atualizar(); };
  folha.replaceChildren(el('b', 'Gravação guardada neste celular'), cartao(g.meta, blob, fechar.onclick), fechar); folha.classList.remove('oculto');
}
botaoGravar.onclick = () => gravando ? parar() : comecar();
addEventListener('pagehide', () => { if (gravando?.gravador.state === 'recording') gravando.gravador.stop(); });

// ---------- ouvir, salvar, compartilhar, apagar ----------
function cartao(g, blob, aoApagar) {
  const caixa = el('div', '', 'gravacao'), acoes = el('div', '', 'acoes');
  const quando = new Date(g.id).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const ext = /mp4/.test(g.tipo) ? 'm4a' : /ogg/.test(g.tipo) ? 'ogg' : 'webm';
  const nome = `babado-${g.titulo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${g.id}.${ext}`;
  const url = URL.createObjectURL(blob);
  const ouvir = el('button', 'Ouvir'), salvar = el('a', 'Salvar no celular'), excluir = el('button', 'Apagar');
  Object.assign(salvar, { href: url, download: nome });
  ouvir.onclick = () => {
    let a = caixa.querySelector('audio');
    if (!a) {
      a = el('audio'); a.controls = true; a.src = url;
      a.onplay = () => { ouvindo = 1; atualizar(); }; a.onpause = a.onended = () => { ouvindo = 0; atualizar(); };
      caixa.append(a);
    }
    a.play().catch(() => {});
  };
  acoes.append(ouvir, salvar);
  const arquivo = new File([blob], nome, { type: g.tipo.split(';')[0] });
  if (navigator.canShare?.({ files: [arquivo] })) {
    const enviar = el('button', 'Compartilhar');
    enviar.onclick = () => navigator.share({ files: [arquivo], title: g.titulo }).catch(e => { if (e.name !== 'AbortError') avisar('Não deu para compartilhar. Use Salvar no celular.'); });
    acoes.append(enviar);
  }
  let armado;
  excluir.onclick = async () => {
    if (!armado) { excluir.textContent = 'Toque de novo para apagar'; excluir.classList.add('rec'); armado = setTimeout(() => { armado = 0; excluir.textContent = 'Apagar'; excluir.classList.remove('rec'); }, 3000); return; }
    clearTimeout(armado); caixa.querySelector('audio')?.pause(); await apagar(g.id); URL.revokeObjectURL(url); ouvindo = 0; atualizar(); caixa.remove(); aoApagar?.();
  };
  acoes.append(excluir);
  caixa.append(el('strong', g.titulo), el('small', `${quando}, ${relogioTexto(g.dur)}`), acoes);
  return caixa;
}
let vez = 0;
async function mostrarLista() {
  const minha = ++vez;
  folha.classList.add('oculto'); folha.replaceChildren(); ouvindo = 0;
  try {
    const todas = (await banca('gravacoes', 'readonly', t => t.objectStore('gravacoes').getAll())).reverse();
    const cartoes = [];
    for (const g of todas) {
      if (g.id === gravando?.meta.id) continue;
      const blob = await carregar(g);
      if (blob) cartoes.push(cartao(g, blob, mostrarLista));
    }
    if (minha === vez) lista.replaceChildren(...(cartoes.length ? [el('h2', 'Nossas gravações'), ...cartoes] : []));
  } catch {}
}

atualizar(); mostrarLista();
window.Gravar = { cena, estado: () => ({ ligado, ambiente: camada?.nome || 'silencio', audio: ac?.state || 'parado', gravando: !!gravando }) };
})();
