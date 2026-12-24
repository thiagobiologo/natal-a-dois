const $ = id => document.getElementById(id);
const NOMES = ['', 'Thiago', 'Bianca'];
const pedir = (u, o) => Rede.pedir(u, o);
const mandar = (u, d) => pedir(u, { method: 'POST', body: JSON.stringify(d) });
const cria = (tag, texto, classe) => Object.assign(document.createElement(tag), { textContent: texto, className: classe || '' });
const embaralhar = l => { for (let i = l.length - 1; i > 0; i--) { const k = Math.random() * (i + 1) | 0; [l[i], l[k]] = [l[k], l[i]]; } return l; };
Object.values(JOGOS).forEach(j => embaralhar(j.cartas));
let atual = '', relogio;
function tela(nome) {
  atual = nome; document.querySelectorAll('.tela').forEach(t => t.style.display = t.id === nome ? 'block' : 'none'); scrollTo(0, 0);
  clearInterval(relogio); if (nome === 'placar') { verPlacar(); relogio = setInterval(verPlacar, 1500); }
}
document.querySelectorAll('.voltar').forEach(b => b.onclick = () => tela('menu'));

// ---------- quem sou e ligação ----------
function situacao() {
  const outro = NOMES[3 - Rede.eu];
  $('situacao').textContent = Rede.ligado ? `${NOMES[Rede.eu]}, ligado com ${outro}` : `${NOMES[Rede.eu]}, esperando ${outro} abrir o site…`;
}
Rede.aviso = situacao;
function sou(n) { localStorage.setItem('eu', n); Rede.sou(n); tela('menu'); situacao(); }
$('eu1').onclick = () => sou(1);
$('eu2').onclick = () => sou(2);
$('trocar').onclick = () => tela('entrada');

// ---------- jogos ----------
const quadro = $('quadro');
window.fecharJogo = (avisar = true) => { if (avisar) Rede.chamar(''); Rede.soltar(); quadro.style.display = 'none'; quadro.src = 'about:blank'; document.body.style.overflow = ''; };
const abrir = url => { quadro.style.display = 'block'; document.body.style.overflow = 'hidden'; quadro.src = url; };
Rede.aoAbrir = url => url ? abrir(url) : fecharJogo(false);
document.querySelectorAll('[data-abre]').forEach(b => b.onclick = () => {
  const url = b.dataset.abre;
  if (!/^(historias|barraco|viagem)/.test(url) && !Rede.ligado) return tela('falta');
  abrir(url); Rede.chamar(url);
});

// ---------- jukebox ----------
function marcarRitmo() { [...$('ritmos').children].forEach(b => b.classList.toggle('sel', b.textContent === Jukebox.atual)); }
$('ritmos').append(...Jukebox.ritmos.map(r => { const b = cria('button', r); b.onclick = () => { Jukebox.atual === r ? Jukebox.parar() : Jukebox.tocar(r); marcarRitmo(); }; return b; }));

// ---------- cartas ----------
let jogo, n = 0;
function mostrar() { const c = JOGOS[jogo].cartas; $('carta').replaceChildren(cria('em', `${n + 1} de ${c.length}`), cria('div', c[n][0])); }
document.querySelectorAll('[data-jogo]').forEach(b => b.onclick = () => { jogo = b.dataset.jogo; n = 0; $('regra').textContent = JOGOS[jogo].regra; mostrar(); tela('cartas'); });
for (const [id, d] of [['prox', 1], ['ant', -1]]) $(id).onclick = () => { const t = JOGOS[jogo].cartas.length; n = (n + d + t) % t; mostrar(); };

// ---------- missões: uma vez de cada um ----------
let vez = 1, m = 0;
function missao() {
  $('vezMissao').textContent = `Missão d${vez === 1 ? 'o' : 'a'} ${NOMES[vez]}`;
  $('vezMissao').style.color = vez === 1 ? '#7cd4ff' : '#ff9ec9';
  $('carta2').textContent = JOGOS.missao.cartas[m % JOGOS.missao.cartas.length][0];
}
const passarVez = () => { vez = 3 - vez; m++; };
$('abrirMissoes').onclick = () => { missao(); tela('missoes'); };
$('cumpri').onclick = () => { mandar('/placar', { j: vez - 1, v: 1 }); passarVez(); missao(); };
$('arregou').onclick = () => { $('prenda').textContent = `${NOMES[vez]} arregou. Sorteie o castigo.`; passarVez(); missao(); tela('prendas'); };

// ---------- placar ----------
async function verPlacar() {
  const d = await (await pedir('/placar')).json();
  // só redesenha quando muda: senão o botão some no meio do toque
  if ($('pontos').dataset.v === d.join()) return;
  $('pontos').dataset.v = d.join();
  $('pontos').replaceChildren(...d.map((v, j) => {
    const caixa = cria('div', '', 'caixa ' + (j ? 'b2' : 't'));
    const mais = cria('button', '+1 ganhei'), menos = cria('button', 'tirar 1', 'menos');
    mais.onclick = () => mandar('/placar', { j, v: 1 }).then(verPlacar);
    menos.onclick = () => mandar('/placar', { j, v: -1 }).then(verPlacar);
    caixa.append(cria('h3', NOMES[j + 1]), cria('strong', v), cria('p', v >= 10 ? 'Venceu a noite!' : `faltam ${10 - v}`), mais, menos);
    return caixa;
  }));
}
$('abrirPlacar').onclick = () => tela('placar');
$('zerar').onclick = () => { if (confirm('Zerar o placar da noite?')) mandar('/placar', { zerar: true }).then(verPlacar); };

// ---------- prendas ----------
let saco = [];
$('abrirPrendas').onclick = () => tela('prendas');
$('sortear').onclick = () => { if (!saco.length) saco = embaralhar([...PRENDAS]); $('prenda').textContent = saco.pop(); };

// ---------- metas ----------
const AREAS = [
  ['Uma vitória de 2026', ['Sobrevivi', 'Paguei uma dívida', 'Me livrei de gente ruim', 'Aprendi a dizer não']],
  ['Amor', ['Beijar mais', 'Parar de voltar pro ex', 'Namorar sério', 'Curtir solteiro']],
  ['Dinheiro', ['Guardar todo mês', 'Sair do vermelho', 'Fazer renda extra', 'Comprar menos besteira']],
  ['Trabalho e estudo', ['Emprego melhor', 'Terminar um curso', 'Ganhar mais', 'Abrir algo meu']],
  ['Viagem', ['Praia', 'Outro estado', 'Outro país', 'Um show grande']],
  ['Corpo e saúde', ['Academia 3x', 'Dormir direito', 'Beber água', 'Fazer exames']],
  ['Vou largar', ['Procrastinar', 'Sofrer por quem não liga', 'Responder na hora', 'Reclamar sem agir']],
  ['Juntos em 2027', ['Uma viagem', 'Jantar todo mês', 'Noite de jogos', 'Um show']],
];
let quem = 1;
$('campos').append(...AREAS.map(([nome, dicas]) => {
  const bloco = cria('section', '', 'area'), fichas = cria('div', '', 'fichas'), txt = cria('input', '', 'm');
  txt.maxLength = 200; txt.placeholder = 'escreva do seu jeito'; txt.setAttribute('aria-label', nome);
  fichas.append(...dicas.map(d => {
    const b = cria('button', d); b.type = 'button';
    b.onclick = () => { const l = txt.value.split(', ').filter(Boolean), i = l.indexOf(d); i < 0 ? l.push(d) : l.splice(i, 1); txt.value = l.join(', '); b.classList.toggle('sel', i < 0); };
    return b;
  }));
  bloco.append(cria('h3', nome), fichas, txt); return bloco;
}));
const campos = [...document.querySelectorAll('.m')];
const lerMetas = async () => (await pedir('/metas')).json();
async function escolherMetas(k) {
  quem = k;
  document.querySelectorAll('[data-quem]').forEach(b => b.classList.toggle('sel', +b.dataset.quem === k));
  $('editar').style.display = k ? 'block' : 'none';
  $('dosdois').style.display = k ? 'none' : 'grid';
  $('status').textContent = '';
  const d = await lerMetas();
  if (k) {
    $('deQuem').textContent = `Metas d${k === 1 ? 'o Thiago' : 'a Bianca'}. Toque nas opções ou escreva.`;
    campos.forEach((c, i) => {
      c.value = d[k]?.metas[i] || '';
      c.previousElementSibling.querySelectorAll('button').forEach(b => b.classList.toggle('sel', c.value.split(', ').includes(b.textContent)));
    });
  } else {
    $('dosdois').replaceChildren(...[1, 2].map(j => {
      const col = cria('div', '', j === 1 ? 't' : 'b2'); col.append(cria('h3', NOMES[j]));
      const itens = (d[j]?.metas || []).map((v, i) => [v, AREAS[i]?.[0]]).filter(([v]) => v);
      col.append(...(itens.length ? itens.map(([v, a]) => { const p = cria('p', v); p.prepend(cria('small', a)); return p; }) : [cria('p', 'Ainda não escreveu.')]));
      return col;
    }));
  }
}
document.querySelectorAll('[data-quem]').forEach(b => b.onclick = () => escolherMetas(+b.dataset.quem));
$('abrirMetas').onclick = () => { tela('metas'); escolherMetas(Rede.eu); };
$('salvar').onclick = async () => {
  await mandar('/metas', { j: quem, nome: NOMES[quem], metas: campos.map(c => c.value) });
  $('status').textContent = Rede.ligado || Rede.eu === 1 ? 'Guardado.' : 'Guardado neste celular. Vai para o outro quando ligar.';
};

const salvo = +localStorage.getItem('eu');
if (salvo === 1 || salvo === 2) sou(salvo); else tela('entrada');
