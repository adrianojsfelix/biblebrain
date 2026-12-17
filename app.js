/* BibleBrain — motor da biblioteca gamificada.
   Os cursos ficam em cursos/*.js e se registram em window.CURSOS.
   Recursos opcionais (quando abertos no Claude): sincronização (db), tutor com IA (sample) e leitura em voz alta (tts). */
{
const CURSOS = window.CURSOS || [];
/* matérias ficam na estante; livros (tipo: 'livro', em livros/*.js) têm a aba própria */
const MATERIAS = CURSOS.filter(c => !c.tipo), LIVROS = CURSOS.filter(c => c.tipo === 'livro'), PREPS = CURSOS.filter(c => c.tipo === 'curso'), VIDS = CURSOS.filter(c => c.tipo === 'video');
/* cursos preparatórios (tipo: 'curso', em concursos/*.js): concurso › módulo › matéria (aula) */
/* vídeos (tipo: 'video', em videos/*.js): módulo › vídeo; campos modulo, canal, yt (id do YouTube), duracao */
const AULAS = window.AULAS || {}; // aulas ilustradas: aulas/<matéria>.js
const FIG = window.FIG || {};     // ilustrações em SVG, por nome
const QEX = window.QEXTRA || {}, CHK = window.CHECAGENS || {}; // exercícios interativos e testes rápidos: cursos/interativas.js
/* as perguntas extras entram no FIM da lição, para não mudar os índices do caderno de erros */
CURSOS.forEach(c => c.unidades.forEach(u => u.licoes.forEach(l => { if (QEX[l.id]) l.questoes = l.questoes.concat(QEX[l.id]); })));
const KEY = 'bb_estado_v1';
const MAX_COR = 5;               // corações
const REGEN_MS = 20 * 60 * 1000; // 1 coração a cada 20 min
const META = 30;                 // meta diária de XP
const TREINO_N = 8;              // perguntas por treino
const PROVA_N = 10;              // perguntas na prova da unidade
const PROVA_MAX_ERROS = 2;       // passa com 8 de 10
const INTERVALOS = [1, 3, 7, 16, 35]; // revisão espaçada, em dias

const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dia = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const hoje = () => dia(new Date());
const ontem = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dia(d); };
const emDias = n => { const d = new Date(); d.setDate(d.getDate() + n); return dia(d); };
const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const semTags = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };

/* ---------- ícones ---------- */
const I = {
  coluna: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9 16 3l11 6zM7 12h18M9 12v13M14 12v13M18 12v13M23 12v13M5 28h22"/></svg>',
  celula: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="11"/><circle cx="18" cy="15" r="4.5"/><path d="M8 11c2 1 3 3 2 5M9 22c2-1 4 0 5 1"/></svg>',
  pendulo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 4h24M16 4l6 17"/><circle cx="23" cy="24" r="4.5"/><path d="M16 4 9 20" stroke-dasharray="2 3" opacity=".6"/></svg>',
  pi: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M5 10c2-3 4-3 7-3h15M12 7c0 9-2 15-5 19M21 7c-1 8 0 14 3 18 1 1 3 1 4-1"/></svg>',
  frasco: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3h8M13 3v9L5 26a2 2 0 0 0 2 3h18a2 2 0 0 0 2-3l-8-14V3M9 20h14"/></svg>',
  planeta: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="16" cy="16" r="8"/><path d="M8.5 13C3 15 1.5 18 3 20c2 2.5 11 1 18-3s11-9 9-11.5c-1-1.3-3.5-1.3-6.5-.5"/></svg>',
  moeda: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="16" cy="9" rx="11" ry="4.5"/><path d="M5 9v7c0 2.5 5 4.5 11 4.5S27 18.5 27 16V9M5 16v7c0 2.5 5 4.5 11 4.5S27 25.5 27 23v-7"/></svg>',
  bandeira: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 29V3M7 5c6-3 10 3 18 0v13c-8 3-12-3-18 0"/><path d="M14 9.5l3 3-3 3M20 8.5v7" opacity=".7"/></svg>',
  codigo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 9 3 16l7 7M22 9l7 7-7 7M18.5 6l-5 20"/></svg>',
  letras: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 26 10.5 6 18 26M6 19h9"/><circle cx="24" cy="21" r="5"/><path d="M29 15v11"/></svg>',
  pergaminho: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5h17a3 3 0 0 1 0 6h-3v15a3 3 0 0 1-3 3H6a3 3 0 0 1 0-6h3V8a3 3 0 0 0-3-3zM13 13h6M13 18h6M9 23h10a3 3 0 0 1-3 6"/></svg>',
  chama: '<svg viewBox="0 0 24 24"><path fill="#ff6a1a" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4 0-6 1-9z"/><path fill="#ffc24a" d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 3-5z"/></svg>',
  chamaOff: '<svg viewBox="0 0 24 24"><path fill="currentColor" opacity=".3" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4 0-6 1-9z"/></svg>',
  xp: '<svg viewBox="0 0 24 24"><path fill="#ffb400" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  cor: '<svg viewBox="0 0 24 24"><path fill="#e5484d" d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/><path fill="#fff" opacity=".35" d="M7.5 7.5a2 2 0 0 1 2-1.5"/></svg>',
  corOff: '<svg viewBox="0 0 24 24"><path fill="currentColor" opacity=".25" d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/></svg>',
  estrela: '<svg viewBox="0 0 24 24"><path fill="#ffb400" d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  estrelaOff: '<svg viewBox="0 0 24 24"><path fill="currentColor" opacity=".22" d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  livro: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7c4-2 8-2 12 1 4-3 8-3 12-1v18c-4-2-8-2-12 1-4-3-8-3-12-1zM16 8v18"/></svg>',
  check: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m7 17 6 6 12-13"/></svg>',
  cadeado: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><rect x="7" y="14" width="18" height="13" rx="3"/><path d="M11 14V10a5 5 0 0 1 10 0v4"/></svg>',
  fechar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  engrenagem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
  falar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  faisca: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2 6.5L20.5 11 14 13.5 12 20l-2-6.5L3.5 11 10 8.5zM19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z"/></svg>',
  coroa: '<svg viewBox="0 0 32 32"><path fill="currentColor" d="M4 9.5l6.5 5.5L16 5l5.5 10L28 9.5 25.5 24h-19z"/><rect x="6.5" y="25.5" width="19" height="3.5" rx="1.75" fill="currentColor"/></svg>',
  relogio: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M27 16a11 11 0 1 1-3.2-7.8M27 5v6h-6"/><path d="M16 10v6l4 3"/></svg>',
  alvo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="7"/><circle cx="16" cy="16" r="2" fill="currentColor"/></svg>',
  bau: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M4 14a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v13H4zM4 15h24"/><rect x="13" y="12" width="6" height="7" rx="1.5" fill="currentColor"/></svg>',
  cartas: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><rect x="3" y="7" width="15" height="20" rx="3" transform="rotate(-8 10 17)"/><rect x="14" y="5" width="15" height="20" rx="3" transform="rotate(8 21 15)"/></svg>',
  tomada: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="16" cy="16" r="12"/><circle cx="11.5" cy="14" r="1.8"/><circle cx="20.5" cy="14" r="1.8"/><circle cx="16" cy="21" r="1.8"/></svg>',
  escudo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M16 3 5 7v8c0 7 5 12 11 14 6-2 11-7 11-14V7z"/><path d="m11 16 4 4 7-8"/></svg>',
  mic: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><rect x="11" y="3" width="10" height="16" rx="5"/><path d="M6 15a10 10 0 0 0 20 0M16 25v4M11 29h10"/></svg>',
  play: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="6" width="26" height="20" rx="5"/><path d="M13 11.5v9l8-4.5z" fill="currentColor"/></svg>',
  capelo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2 12 16 5l14 7-14 7z"/><path d="M8 15v7c4 4 12 4 16 0v-7M28 13v8"/></svg>',
  raio: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M18 3 6 18h9l-2 11 13-16h-9z"/></svg>',
  medalha: c => `<svg viewBox="0 0 40 40"><path d="M13 2h6l-3 12h-6zM21 2h6l3 12h-6z" fill="${c}" opacity=".55"/><circle cx="20" cy="25" r="12" fill="${c}"/><circle cx="20" cy="25" r="8" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/></svg>`
};

/* ---------- estado ---------- */
const padrao = () => ({ xp: 0, coracoes: MAX_COR, cTs: Date.now(), seq: 0, ultimoDia: null, diaXp: {}, licoes: {}, provas: {}, conquistas: [], erros: {}, som: true, upd: 0, recordes: {}, missao: null, baus: 0 });
let S = padrao();
let DOC = null, tSync = 0;
const gravarLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const salvar = () => {
  S.upd = Date.now(); gravarLocal();
  if (DOC) { clearTimeout(tSync); tSync = setTimeout(() => { DOC.set(JSON.parse(JSON.stringify(S))).catch(() => {}); }, 1500); }
};
const carregar = d => {
  let r = d && d.xp !== undefined ? d : null;
  if (!r) { try { r = JSON.parse(localStorage.getItem(KEY)); } catch (e) { r = null; } }
  S = Object.assign(padrao(), r || {});
};
const regen = () => {
  if (S.coracoes >= MAX_COR) { S.cTs = Date.now(); return; }
  const n = Math.floor((Date.now() - S.cTs) / REGEN_MS);
  if (n > 0) { S.coracoes = Math.min(MAX_COR, S.coracoes + n); S.cTs += n * REGEN_MS; }
};
const seqAtual = () => (S.ultimoDia === hoje() || S.ultimoDia === ontem()) ? S.seq : 0;
const nivel = () => Math.floor(Math.sqrt(S.xp / 40)) + 1;
const xpNivel = n => (n - 1) ** 2 * 40;
/* todo XP passa por aqui: soma no total, no dia e mantém a sequência */
const ganharXp = n => {
  const d = hoje();
  S.xp += n; S.diaXp[d] = (S.diaXp[d] || 0) + n;
  if (S.ultimoDia !== d) { S.seq = S.ultimoDia === ontem() ? S.seq + 1 : 1; S.ultimoDia = d; }
};

/* ---------- recursos do Claude (opcionais) ---------- */
let IA = null, VOZ = null, SYNC = 'local';
const usar = async nome => { try { return await window.claude?.use?.(nome) ?? null; } catch (e) { return null; } };
(async () => { IA = await usar('sample'); if (IA) document.body.classList.add('tem-ia'); })();
(async () => { VOZ = await usar('tts'); if (VOZ) document.body.classList.add('tem-voz'); })();
(async () => {
  const db = await usar('db'), user = await usar('user');
  if (!db || !user) return;
  try {
    const id = await user.id(); if (!id) return;
    const doc = db.doc('data/users/' + id + '/estado');
    const snap = await doc.get();
    if (!snap.exists && snap.metadata && snap.metadata.fromCache) return;
    const r = snap.exists ? snap.data() : null;
    if (r && (r.upd || 0) > (S.upd || 0)) { S = Object.assign(padrao(), JSON.parse(JSON.stringify(r))); gravarLocal(); if (!L) rota(); }
    DOC = doc; SYNC = 'conta';
    if (!r || (S.upd || 0) > (r.upd || 0)) DOC.set(JSON.parse(JSON.stringify(S))).catch(() => {});
  } catch (e) {}
})();
const falar = async (txt, btn) => {
  if (!VOZ) return;
  if (btn) btn.classList.add('on');
  try { await VOZ.speak(txt, { language: 'pt-BR' }); } catch (e) {}
  if (btn) btn.classList.remove('on');
};

/* ---------- sons ---------- */
let AC = null;
const som = tipo => {
  if (!S.som) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notas = { ok: [660, 880], erro: [220, 180], fim: [523, 659, 784, 1046] }[tipo];
    notas.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * 0.09;
      o.type = tipo === 'erro' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(tipo === 'erro' ? 0.05 : 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.25);
    });
  } catch (e) {}
};

/* ---------- estrutura dos cursos ---------- */
const licoesDe = c => c.unidades.flatMap((u, ui) => u.licoes.map((l, li) => ({ c, u, ui, l, li })));
const feita = l => !!S.licoes[l.id];
const progresso = c => { const t = licoesDe(c); return t.length ? t.filter(x => feita(x.l)).length / t.length : 0; };
const proxima = c => licoesDe(c).find(x => !feita(x.l));
const liberada = (c, id) => { const t = licoesDe(c); const i = t.findIndex(x => x.l.id === id); return i === 0 || (i > 0 && feita(t[i - 1].l)); };
const porRef = ref => { const [lid, qi] = ref.split('#'); for (const c of CURSOS) for (const x of licoesDe(c)) if (x.l.id === lid) return { c, l: x.l, q: x.l.questoes[+qi] }; return null; };
const nErros = () => Object.keys(S.erros).filter(porRef).length;
/* a aula de uma lição: telas ilustradas, se houver; senão, os cartões simples */
const telas = l => {
  const t = AULAS[l.id] || (l.cartoes || []).map(txt => ({ txt })), k = CHK[l.id];
  const j = jogoDe(l), fim = j && t.length ? [{ h: 'Minijogo', jogo: j }] : [];
  if (!k || !t.length) return t.concat(fim);
  const i = Math.min(Math.max(0, k.apos), t.length - 1) + 1;
  return [...t.slice(0, i), { h: 'Teste rápido', check: k }, ...t.slice(i), ...fim];
};
/* ---------- minijogos no fim da aula, para fixar antes das perguntas ----------
   JOGOS[id] (aulas/*.js) define um jogo: 'grupos' (classificar), 'erro' (caçar a palavra errada) ou 'memoria'.
   Sem definição, a lição ganha uma memória montada com os pares (ou perguntas curtas) dela mesma. */
const JOGOS = window.JOGOS || {};
const jogoAuto = l => {
  const p = l.questoes.find(q => q.t === 'pares' && q.pares.length >= 3 && q.pares.every(x => x[0].length <= 44 && x[1].length <= 52));
  if (p) return { t: 'memoria', p: 'Vire as cartas e junte cada par', pares: p.pares.slice(0, 4) };
  const mc = l.questoes.filter(q => q.t === 'mc' && q.p.length <= 72 && q.o[q.c].length <= 40).slice(0, 4);
  if (mc.length >= 3) return { t: 'memoria', p: 'Junte cada pergunta à sua resposta', pares: mc.map(q => [q.p, q.o[q.c]]) };
  return null;
};
const jogoDe = l => JOGOS[l.id] || jogoAuto(l);
const MJ_NOME = { grupos: 'Classifique', erro: 'Caça ao erro', memoria: 'Memória' };
const mjEstado = (j, ci) => {
  if (L.mj[ci]) return L.mj[ci];
  const s = { fim: false, ok: 0 };
  if (j.t === 'grupos') Object.assign(s, { ordem: embaralha(j.itens.map((_, i) => i)), i: 0, res: [], ult: null });
  if (j.t === 'erro') Object.assign(s, { i: 0, toque: null });
  if (j.t === 'memoria') Object.assign(s, { cartas: embaralha(j.pares.flatMap((p, k) => [{ k, txt: p[0], lado: 'a' }, { k, txt: p[1], lado: 'b' }])), abertas: [], feitas: [], jogadas: 0, bloq: false });
  return (L.mj[ci] = s);
};
const mjTotal = j => j.t === 'grupos' ? j.itens.length : j.t === 'erro' ? j.frases.length : j.pares.length;
const mjPalavras = f => f.split(' ');
const telaJogo = (t, ci, vivo) => {
  const j = t.jogo, cab = `<h3 class="tela-h">${I.cartas}Minijogo · ${MJ_NOME[j.t]}</h3><p class="chk-p">${esc(j.p)}</p>`;
  if (!vivo) { // no guia: o gabarito
    if (j.t === 'grupos') return cab + `<div class="mj-gab">${j.grupos.map((g, k) => `<div><b>${esc(g)}</b><span>${j.itens.filter(x => x[1] === k).map(x => esc(x[0])).join(' · ')}</span></div>`).join('')}</div>`;
    if (j.t === 'erro') return cab + `<ul class="mj-lista">${j.frases.map(f => `<li>${mjPalavras(f.f).map((w, i) => i === f.e ? `<s>${esc(w)}</s> <b>${esc(f.c)}</b>` : esc(w)).join(' ')}</li>`).join('')}</ul>`;
    return cab + `<ul class="mj-lista">${j.pares.map(p => `<li>${esc(p[0])} <b>${esc(p[1])}</b></li>`).join('')}</ul>`;
  }
  const s = mjEstado(j, ci), n = mjTotal(j);
  const placar = `<div class="mj-top"><span>${j.t === 'memoria' ? `${s.feitas.length} de ${n} pares · ${s.jogadas} ${s.jogadas === 1 ? 'jogada' : 'jogadas'}` : `${Math.min(s.i + 1, n)} de ${n}`}</span><span class="mj-pts">${I.check}${j.t === 'memoria' ? s.feitas.length : s.ok}</span></div><div class="mini mj-bar"><i style="width:${(j.t === 'memoria' ? s.feitas.length : s.fim ? n : s.i) / n * 100}%"></i></div>`;
  const fecho = () => { const perf = s.bonus > 0;
    return `<aside class="nota ${perf ? 'lembre' : 'exemplo'}"><b>${perf ? 'Perfeito! +5 XP' : 'Minijogo concluído'}</b><div>${j.t === 'memoria' ? `${n} pares em ${s.jogadas} jogadas.` : `Você acertou ${s.ok} de ${n}.`} ${perf ? '' : 'Repare nos que escaparam: eles costumam cair nas perguntas.'}</div></aside>`; };
  if (j.t === 'grupos') {
    if (s.fim) return cab + placar + `<div class="mj-gab">${j.grupos.map((g, k) => `<div><b>${esc(g)}</b><span>${s.res.filter(r => j.itens[r.i][1] === k).map(r => `<em class="${r.ok ? 'ok' : 'bad'}">${esc(j.itens[r.i][0])}</em>`).join(' ')}</span></div>`).join('')}</div>` + fecho();
    const it = j.itens[s.ordem[s.i]], u = s.ult;
    return cab + placar + `<div class="mj-item" aria-live="polite">${esc(it[0])}</div>
      <div class="mj-grupos g${j.grupos.length}">${j.grupos.map((g, k) => `<button class="opt" data-mj="g${k}">${esc(g)}</button>`).join('')}</div>
      ${u ? `<p class="mj-fb ${u.ok ? 'ok' : 'bad'}">${u.ok ? 'Certo' : 'Ops'}: “${esc(j.itens[u.i][0])}” é <b>${esc(j.grupos[j.itens[u.i][1]])}</b>${j.itens[u.i][2] ? `. ${esc(j.itens[u.i][2])}` : '.'}</p>` : '<p class="mut small">Toque no grupo certo para cada item. Não vale corações.</p>'}`;
  }
  if (j.t === 'erro') {
    if (s.fim) return cab + placar + `<ul class="mj-lista">${j.frases.map(f => `<li>${mjPalavras(f.f).map((w, i) => i === f.e ? `<s>${esc(w)}</s> <b>${esc(f.c)}</b>` : esc(w)).join(' ')}</li>`).join('')}</ul>` + fecho();
    const f = j.frases[s.i], r = s.toque;
    return cab + placar + `<div class="mj-frase">${mjPalavras(f.f).map((w, i) => `<button class="mj-w ${r === null ? '' : i === f.e ? 'good' : i === r ? 'wrong' : ''}" ${r === null ? `data-mj="w${i}"` : 'disabled'}>${esc(w)}</button>`).join('')}</div>
      ${r === null ? '<p class="mut small">Toque na palavra que está errada.</p>' : `<aside class="nota ${r === f.e ? 'lembre' : 'atencao'}"><b>${r === f.e ? 'Achou!' : 'Era outra'}</b><div>O certo é <b>${esc(f.c)}</b>. ${esc(f.x || '')}</div></aside>
      <div class="row"><button class="btn" data-mj="n">${s.i + 1 < n ? 'Próxima frase' : 'Ver resultado'}</button></div>`}`;
  }
  return cab + placar + `<div class="mem mj-mem">${s.cartas.map((c, i) => { const ab = s.abertas.includes(i), fe = s.feitas.includes(c.k);
    return `<button class="carta ${ab || fe ? 'vira' : ''} ${fe ? 'feita' : ''} ${c.lado}" style="--cc:var(--c)" ${fe || s.fim ? 'disabled' : `data-mj="c${i}"`} aria-label="${ab || fe ? esc(c.txt) : 'Carta virada'}"><span class="verso">?</span><span class="frente">${esc(c.txt)}</span></button>`; }).join('')}</div>
    ${s.fim ? fecho() : '<p class="mut small">Vire duas cartas por vez. Até ' + (n + 2) + ' jogadas é perfeito.</p>'}`;
};
const mjConclui = (s, perfeito) => {
  s.fim = true; som('fim');
  if (perfeito) { s.bonus = 5; ganharXp(5); salvar(); topo(); }
};
const mjToca = cod => {
  const ci = L.ci, t = L.cartoes[ci]; if (!t || !t.jogo) return;
  const j = t.jogo, s = mjEstado(j, ci), n = mjTotal(j); if (s.fim) return;
  const tipo = cod[0], v = +cod.slice(1);
  if (j.t === 'grupos' && tipo === 'g') {
    const i = s.ordem[s.i], ok = j.itens[i][1] === v;
    s.res.push({ i, ok }); s.ult = { i, ok }; if (ok) s.ok++; som(ok ? 'ok' : 'erro');
    s.i++; if (s.i >= n) mjConclui(s, s.ok === n);
  } else if (j.t === 'erro') {
    if (tipo === 'w' && s.toque === null) { s.toque = v; const ok = v === j.frases[s.i].e; if (ok) s.ok++; som(ok ? 'ok' : 'erro'); }
    else if (tipo === 'n' && s.toque !== null) { s.i++; s.toque = null; if (s.i >= n) mjConclui(s, s.ok === n); }
  } else if (j.t === 'memoria' && tipo === 'c') {
    const c = s.cartas[v];
    if (s.bloq || !c || s.feitas.includes(c.k) || s.abertas.includes(v)) return;
    s.abertas.push(v);
    if (s.abertas.length === 2) {
      s.jogadas++;
      const [x, y] = s.abertas.map(k => s.cartas[k]);
      if (x.k === y.k) { s.feitas.push(x.k); s.abertas = []; som('ok'); if (s.feitas.length === n) mjConclui(s, s.jogadas <= n + 2); }
      else { s.bloq = true; som('erro'); setTimeout(() => { if (L && L.mj[ci] === s) { s.abertas = []; s.bloq = false; if (L.ci === ci) desenha(); } }, 950); }
    }
  }
  desenha();
};
const pendente = ci => { const t = L.cartoes[ci]; return !!t && ((t.check && L.chk[ci] === undefined) || (t.jogo && !(L.mj[ci] && L.mj[ci].fim))); };
const ROTULO = { exemplo: 'Exemplo', curiosidade: 'Curiosidade', atencao: 'Cuidado', lembre: 'Para lembrar', pense: 'Pense nisso' };
/* teste rápido dentro da aula: estado em L.chk[índice da tela]; no guia aparece já respondido */
const telaCheck = (t, ci, vivo) => {
  const k = t.check, r = vivo ? L.chk[ci] : k.c;
  return `<h3 class="tela-h">${I.alvo}Teste rápido</h3><p class="chk-p">${esc(k.p)}</p><div class="chk-o">${k.o.map((o, i) => `<button class="opt ${r === undefined ? '' : i === k.c ? 'good' : i === r ? 'wrong' : ''}" ${vivo && r === undefined ? `data-chk="${i}"` : 'disabled'}>${esc(o)}</button>`).join('')}</div>
    ${r !== undefined ? `<aside class="nota ${r === k.c ? 'lembre' : 'atencao'}"><b>${r === k.c ? 'Isso!' : 'Ainda não'}</b><div>${esc(k.e)}</div></aside>` : '<p class="mut small">Não vale corações: é só para você conferir se entendeu.</p>'}`;
};
const tela = (t, ci, vivo) => t.check ? telaCheck(t, ci, vivo) : t.jogo ? telaJogo(t, ci, vivo) : `${t.h ? `<h3 class="tela-h">${t.h}</h3>` : ''}${t.fig && FIG[t.fig] ? `<figure class="fig">${FIG[t.fig]}${t.leg ? `<figcaption>${t.leg}</figcaption>` : ''}</figure>` : ''}<div class="tela-txt">${t.txt || ''}</div>${t.nota ? `<aside class="nota ${t.nota[0]}"><b>${ROTULO[t.nota[0]] || ''}</b><div>${t.nota[1]}</div></aside>` : ''}`;
const telaTexto = t => t.check ? `Teste rápido. ${t.check.p} ${t.check.o.join(' ou ')}?` : t.jogo ? `Minijogo: ${t.jogo.p}.` : semTags([t.h, t.txt, t.nota && (ROTULO[t.nota[0]] + '. ' + t.nota[1])].filter(Boolean).join('. '));
/* prova da unidade (coroa) */
const chaveProva = (c, ui) => c.id + '-' + ui;
const coroada = (c, ui) => !!(S.provas && S.provas[chaveProva(c, ui)]);
const nCoroas = c => c.unidades.filter((u, ui) => u.licoes.length && coroada(c, ui)).length;
/* revisão espaçada: cada lição volta depois de 1, 3, 7, 16 e 35 dias */
const vence = r => r.rev || (r.em ? dia(new Date(r.em + 864e5)) : hoje());
const aRevisar = () => CURSOS.flatMap(licoesDe).filter(x => feita(x.l) && vence(S.licoes[x.l.id]) <= hoje())
  .sort((a, b) => vence(S.licoes[a.l.id]).localeCompare(vence(S.licoes[b.l.id])));
const proxRevisao = () => CURSOS.flatMap(licoesDe).filter(x => feita(x.l)).map(x => vence(S.licoes[x.l.id])).sort()[0];

/* ---------- conquistas ---------- */
const MEDALHAS = [
  { id: 'primeira', nome: 'Primeiro passo', desc: 'Conclua uma lição', cor: '#1fa45a', ok: () => Object.keys(S.licoes).length >= 1 },
  { id: 'perfeita', nome: 'Sem erros', desc: 'Uma lição sem errar', cor: '#ffb400', ok: () => Object.values(S.licoes).some(x => x.estrelas === 3) },
  { id: 'seq3', nome: 'Constância', desc: '3 dias seguidos', cor: '#ff6a1a', ok: () => S.seq >= 3 },
  { id: 'seq7', nome: 'Semana cheia', desc: '7 dias seguidos', cor: '#e5484d', ok: () => S.seq >= 7 },
  { id: 'xp100', nome: 'Centena', desc: 'Junte 100 XP', cor: '#1d6fe0', ok: () => S.xp >= 100 },
  { id: 'xp500', nome: 'Erudito', desc: 'Junte 500 XP', cor: '#7b4bd6', ok: () => S.xp >= 500 },
  { id: 'xp2000', nome: 'Sábio', desc: 'Junte 2.000 XP', cor: '#2b3480', ok: () => S.xp >= 2000 },
  { id: 'curioso', nome: 'Curioso', desc: 'Estude 3 matérias', cor: '#0a9a9a', ok: () => MATERIAS.filter(c => licoesDe(c).some(x => feita(x.l))).length >= 3 },
  { id: 'unidade', nome: 'Capítulo fechado', desc: 'Termine uma unidade', cor: '#b87708', ok: () => CURSOS.some(c => c.unidades.some(u => u.licoes.length && u.licoes.every(feita))) },
  { id: 'treino', nome: 'Volta por cima', desc: 'Faça um treino de erros', cor: '#e0452b', ok: () => (S.treinos || 0) >= 1 },
  { id: 'polimata', nome: 'Polímata', desc: 'Estude as ' + MATERIAS.length + ' matérias', cor: '#5b6385', ok: () => MATERIAS.every(c => licoesDe(c).some(x => feita(x.l))) },
  { id: 'leitor', nome: 'Leitor', desc: 'Conclua todas as lições de um livro', cor: '#8a5a2b', ok: () => LIVROS.some(c => licoesDe(c).every(x => feita(x.l))) },
  { id: 'estrelas', nome: 'Constelação', desc: 'Junte 30 estrelas', cor: '#ffb400', ok: () => Object.values(S.licoes).reduce((s, x) => s + x.estrelas, 0) >= 30 },
  { id: 'coroa', nome: 'Coroado', desc: 'Passe numa prova de unidade', cor: '#d08a00', ok: () => Object.keys(S.provas || {}).length >= 1 },
  { id: 'memoria', nome: 'Memória longa', desc: 'Leve uma lição à revisão de 16 dias', cor: '#0f7c8c', ok: () => Object.values(S.licoes).some(x => (x.cx || 0) >= 3) },
  { id: 'raio', nome: 'Raio', desc: 'Faça 15 pontos no Relâmpago', cor: '#e8a100', ok: () => ((S.recordes || {}).rel || 0) >= 15 },
  { id: 'elefante', nome: 'Memória de elefante', desc: 'Vença a Memória em até 8 jogadas', cor: '#6c7a89', ok: () => !!(S.recordes || {}).mem && S.recordes.mem <= 8 },
  { id: 'missao', nome: 'Missão cumprida', desc: 'Abra o baú das missões do dia', cor: '#c2410c', ok: () => (S.baus || 0) >= 1 },
  { id: 'mestre', nome: 'Mestre', desc: 'Coroe todas as unidades de uma matéria', cor: '#9b2fae', ok: () => CURSOS.some(c => c.unidades.every((u, ui) => !u.licoes.length || coroada(c, ui))) }
];
const checaMedalhas = () => {
  const novas = MEDALHAS.filter(m => !S.conquistas.includes(m.id) && m.ok());
  novas.forEach(m => S.conquistas.push(m.id));
  return novas;
};

/* ---------- missões do dia: 3 sorteadas pela data; cada uma vale 15 XP, as três abrem o baú ---------- */
const MISSOES = {
  licoes2: { txt: 'Conclua 2 lições ou revisões', meta: 2, v: p => p.licoes },
  perfeita: { txt: 'Termine uma lição sem errar', meta: 1, v: p => p.perfeitas },
  combo5: { txt: 'Acerte 5 seguidas numa sessão', meta: 5, v: p => p.comboMax },
  xp60: { txt: 'Ganhe 60 XP hoje', meta: 60, v: () => S.diaXp[hoje()] || 0 },
  jogo: { txt: 'Jogue uma partida no Arcade', meta: 1, v: p => p.jogos },
  treino: { txt: 'Faça um treino ou um desafio', meta: 1, v: p => p.treinos },
  materias2: { txt: 'Estude 2 matérias diferentes', meta: 2, v: p => p.materias.length },
  revisar: { txt: 'Revise uma lição que venceu', meta: 1, v: p => p.revisoes }
};
const MISSAO_XP = 15, BAU_XP = 30;
const missao = () => {
  const d = hoje();
  if (!S.missao || S.missao.dia !== d) {
    let pool = Object.keys(MISSOES);
    if (!aRevisar().length) pool = pool.filter(x => x !== 'revisar');
    if (!Object.keys(S.licoes).length) pool = pool.filter(x => x !== 'treino');
    let h = 7; for (const ch of d) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const ids = [];
    while (ids.length < 3 && pool.length) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; ids.push(pool.splice((h >>> 8) % pool.length, 1)[0]); }
    S.missao = { dia: d, ids, prog: { licoes: 0, perfeitas: 0, comboMax: 0, jogos: 0, treinos: 0, materias: [], revisoes: 0 }, pagas: [], bau: false };
  }
  return S.missao;
};
/* aplica o progresso, paga as missões cumpridas e o baú; devolve o que foi pago */
const avancaMissao = f => {
  const m = missao(), out = { nomes: [], xp: 0, bau: false };
  if (f) f(m.prog);
  let mudou = true;
  while (mudou) { /* ganhar XP pode cumprir a missão de XP: repete até estabilizar */
    mudou = false;
    m.ids.forEach(id => {
      const x = MISSOES[id];
      if (x && !m.pagas.includes(id) && x.v(m.prog) >= x.meta) { m.pagas.push(id); ganharXp(MISSAO_XP); out.xp += MISSAO_XP; out.nomes.push(x.txt); mudou = true; }
    });
  }
  if (!m.bau && m.ids.length && m.ids.every(id => m.pagas.includes(id))) {
    m.bau = true; out.bau = true; ganharXp(BAU_XP); out.xp += BAU_XP;
    S.baus = (S.baus || 0) + 1; regen(); S.coracoes = Math.min(MAX_COR, S.coracoes + 1);
  }
  return out;
};
const missaoTexto = r => r.nomes.length ? `Missão cumprida: ${r.nomes.join('; ')} (+${r.nomes.length * MISSAO_XP} XP)${r.bau ? `. Baú aberto: +${BAU_XP} XP e +1 coração!` : ''}` : '';
const missoesPainel = () => {
  const m = missao(), feitas = m.pagas.length;
  return `<div class="panel missoes"><div class="treino"><div class="ico" style="background:#c2410c">${I.bau}</div><div style="flex:1">
    <h2>Missões do dia</h2><p class="mut">${m.bau ? 'Baú aberto. Novas missões amanhã.' : `Cada uma vale ${MISSAO_XP} XP. Cumpra as três para abrir o baú: +${BAU_XP} XP e +1 coração.`}</p></div></div>
    <ul class="mis">${m.ids.map(id => { const x = MISSOES[id]; if (!x) return ''; const v = Math.min(x.meta, x.v(m.prog)), ok = m.pagas.includes(id);
      return `<li class="${ok ? 'ok' : ''}"><i>${ok ? I.check : ''}</i><div><b>${x.txt}</b><span class="mini"><i style="width:${v / x.meta * 100}%"></i></span></div><small>${v}/${x.meta}</small></li>`; }).join('')}</ul>
    <div class="bau-linha ${m.bau ? 'aberto' : ''}">${I.bau}<span>${m.bau ? 'Baú aberto hoje' : `${feitas} de ${m.ids.length} para o baú`}</span></div></div>`;
};
const arcadePainel = () => {
  const r = S.recordes || {};
  return `<div class="panel arcade"><h2>Arcade</h2><p class="mut">Jogos rápidos com o que você já estudou. Valem XP e contam para as missões.</p>
    <div class="jogos">
      <button class="jogo" data-acao="relampago" style="--c:#e8a100"><span class="ico">${I.raio}</span><b>Relâmpago</b><small>60 segundos, quantas acertar. Errar tira 2 s.</small><em>${r.rel ? 'Recorde: ' + r.rel : 'Sem recorde ainda'}</em></button>
      <button class="jogo" data-acao="memoria" style="--c:#7b4bd6"><span class="ico">${I.cartas}</span><b>Memória</b><small>Vire as cartas e encontre os pares de conceitos.</small><em>${r.mem ? 'Melhor: ' + r.mem + ' jogadas' : 'Sem recorde ainda'}</em></button>
    </div></div>`;
};

/* ---------- barra superior ---------- */
const topo = () => {
  regen();
  const sq = seqAtual();
  $('#topbar').innerHTML = `<button class="brand" data-go="inicio">${I.livro}<span>BibleBrain</span></button>
    <span class="stat" title="Sequência de dias">${sq ? I.chama : I.chamaOff}${sq}</span>
    <span class="stat" title="XP total">${I.xp}${S.xp}</span>
    <span class="stat" title="Corações">${I.cor}${S.coracoes}</span>
    <span class="stat lvl" title="Nível">Nível ${nivel()}</span>
    <button class="ibtn" data-acao="ajustes" aria-label="Ajustes">${I.engrenagem}</button>`;
};

/* ---------- tela inicial ---------- */
const anel = (v, max) => {
  const r = 40, c = 2 * Math.PI * r, p = Math.min(1, v / max);
  return `<svg class="ring" viewBox="0 0 96 96" role="img" aria-label="${Math.min(v, max)} de ${max} XP hoje"><circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--line)" stroke-width="10"/>
    <circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--gold)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 48 48)"/>
    <text x="48" y="54" text-anchor="middle" font-weight="900" font-size="18" fill="currentColor">${Math.min(v, max)}/${max}</text></svg>`;
};
/* calendário de estudo: 12 semanas, uma cor (dourado) do claro ao escuro */
const calendario = () => {
  const fim = new Date(); fim.setHours(12, 0, 0, 0);
  const ini = new Date(fim); ini.setDate(ini.getDate() - fim.getDay() - 7 * 11);
  const nivelXp = x => !x ? 0 : x < 30 ? 1 : x < 70 ? 2 : x < 140 ? 3 : 4;
  const fmt = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });
  let cel = '', semana = 0, diasEstudo = 0;
  for (let d = new Date(ini); d <= fim; d.setDate(d.getDate() + 1)) {
    const k = dia(d), x = S.diaXp[k] || 0;
    if (x) diasEstudo++;
    if ((fim - d) / 864e5 < fim.getDay() + 1) semana += x;
    cel += `<i class="h${nivelXp(x)}" title="${fmt.format(d)}: ${x} XP" aria-label="${fmt.format(d)}: ${x} XP"></i>`;
  }
  return `<div class="cal-top"><h2>Seu ritmo</h2><span class="mut">${semana} XP nesta semana · ${diasEstudo} ${diasEstudo === 1 ? 'dia' : 'dias'} de estudo</span></div>
    <div class="cal-wrap"><div class="cal-dias"><span>D</span><span></span><span>T</span><span></span><span>Q</span><span></span><span>S</span></div><div class="cal">${cel}</div></div>
    <div class="cal-leg"><span>Menos</span><i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i><span>Mais</span></div>`;
};
const revisaoPainel = () => {
  const lista = aRevisar(), mostra = lista.slice(0, 4);
  const fmt = k => { const [a, m, d] = k.split('-').map(Number); return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' }).format(new Date(a, m - 1, d)); };
  const prox = proxRevisao();
  return `<div class="panel revisar"><div class="treino"><div class="ico" style="background:var(--teal)">${I.relogio}</div><div style="flex:1">
    <h2>Para revisar hoje</h2>
    <p class="mut">${lista.length ? `${lista.length} ${lista.length === 1 ? 'lição chegou' : 'lições chegaram'} na hora de revisar. Rever no momento certo é o que fixa a memória: cada revisão sem erro empurra a próxima para mais longe.` : `Tudo em dia. ${prox ? 'Próxima revisão: ' + fmt(prox).replace(/\.?$/, '.') : ''}`}</p></div></div>
    ${mostra.length ? `<ul class="rev-lista">${mostra.map(x => `<li style="--c:${x.c.cor}"><i></i><div><b>${esc(x.l.titulo)}</b><small class="mut">${esc(x.c.nome)}</small></div><button class="btn ghost" data-licao="${x.c.id}|${x.l.id}">Revisar</button></li>`).join('')}</ul>${lista.length > mostra.length ? `<p class="mut small">E mais ${lista.length - mostra.length}. Elas aparecem aqui conforme você revisa.</p>` : ''}` : ''}</div>`;
};
/* abas da estante: matérias e livros */
const abas = qual => `<nav class="abas" aria-label="Estante"><button data-go="inicio" class="${qual === 'materias' ? 'on' : ''}" ${qual === 'materias' ? 'aria-current="page"' : ''}>${I.coluna}Matérias <small>${MATERIAS.length}</small></button><button data-go="livros" class="${qual === 'livros' ? 'on' : ''}" ${qual === 'livros' ? 'aria-current="page"' : ''}>${I.livro}Livros <small>${LIVROS.length}</small></button><button data-go="cursos" class="${qual === 'cursos' ? 'on' : ''}" ${qual === 'cursos' ? 'aria-current="page"' : ''}>${I.capelo}Cursos <small>${PREPS.length}</small></button><button data-go="videos" class="${qual === 'videos' ? 'on' : ''}" ${qual === 'videos' ? 'aria-current="page"' : ''}>${I.play}Vídeos <small>${VIDS.length}</small></button></nav>`;
/* palavras do material de leitura: livro ou apostila */
const PAL = c => c.doc === 'apostila' ? { do: 'da apostila', no: 'Na apostila', tem: 'a apostila tem', lido: 'da apostila' } : { do: 'do livro', no: 'No livro', tem: 'o livro tem', lido: 'lido' };
/* a aba Livros: cada livro enviado vira uma área de estudo própria */
/* leitura do livro: trecho (capítulo e páginas) de cada lição e quanto do livro já foi estudado */
const trecho = (c, l) => c.trechos && c.trechos[l.id];
/* vídeos: tempos:{licaoId:[rótulo,'mm:ss','mm:ss']} dizem em que minutos do vídeo a lição aparece */
const tempo = (c, l) => c.tempos && c.tempos[l.id];
const seg = t => String(t).split(':').reduce((a, b) => a * 60 + +b, 0);
const ytEm = (c, t) => c.yt ? `https://www.youtube.com/watch?v=${encodeURIComponent(c.yt)}&t=${seg(t)}s` : '';
const trechoTxt = (c, l, curto) => { const r = trecho(c, l); return r ? `${curto ? r[0].replace('Capítulos', 'Caps.').replace('Capítulo', 'Cap.').replace(/ · .*/, '') : r[0]} · ${r[1] === r[2] ? 'p. ' + r[1] : `pp. ${r[1]}–${r[2]}`}` : ''; };
const leitura = c => {
  if (!c.capitulos) return null;
  const lidas = new Set();
  licoesDe(c).forEach(x => { const r = feita(x.l) && trecho(c, x.l); if (r) for (let pg = r[1]; pg <= r[2]; pg++) lidas.add(pg); });
  let tot = 0, lid = 0;
  const caps = c.capitulos.map(([nome, a, b, conta]) => { let k = 0; for (let pg = a; pg <= b; pg++) { tot++; if (lidas.has(pg)) { lid++; k++; } } return { nome, a, b, conta: conta !== false, feito: k === b - a + 1, parcial: k > 0 && k < b - a + 1 }; });
  const so = caps.filter(x => x.conta);
  return { tot, lid, pct: tot ? lid / tot : 0, caps, nCaps: so.length, capsFeitos: so.filter(x => x.feito).length, ini: c.capitulos[0][1], fim: c.capitulos[c.capitulos.length - 1][2] };
};
const blocoLeitura = (c, claro) => {
  const lr = leitura(c); if (!lr) return '';
  return `<div class="leitura ${claro ? 'claro' : ''}"><div class="leit-top">${I.livro}<b>${Math.round(lr.pct * 100)}% ${PAL(c).do} estudado</b></div>
    <div class="leit-bar"><i style="width:${lr.pct * 100}%"></i></div>
    <p>${lr.lid} de ${lr.tot} páginas de ${c.doc === 'apostila' ? 'teoria' : 'texto'} · ${lr.capsFeitos} de ${lr.nCaps} ${c.doc === 'apostila' ? 'partes completas' : 'capítulos completos'}${c.paginas ? ` · ${PAL(c).tem} ${c.paginas} páginas` : ''}</p>
    <ul class="leit-caps">${lr.caps.map(x => `<li class="${x.feito ? 'ok' : x.parcial ? 'meio' : ''}" title="${esc(x.nome)}: páginas ${x.a} a ${x.b}"><i>${x.feito ? I.check : ''}</i><span>${esc(x.nome)}</span><small>pp. ${x.a}–${x.b}</small></li>`).join('')}</ul></div>`;
};
const estanteLivros = () => {
  const capas = LIVROS.map(c => {
    const p = progresso(c), t = licoesDe(c), nx = proxima(c), fe = t.filter(x => feita(x.l)).length;
    return `<article class="capa" style="--c:${c.cor}">
      <button class="capa-livro" data-go="curso-${c.id}" aria-label="Abrir ${esc(c.nome)}, de ${esc(c.autor || '')}, ${Math.round(p * 100)}% concluído">
        <span class="capa-ico">${I[c.icone] || I.livro}</span><b>${esc(c.nome)}</b><small>${esc(c.autor || '')}</small>
        <span class="capa-fill"><i style="width:${p * 100}%"></i></span></button>
      <div class="capa-info"><p>${esc(c.descricao)}</p>
        ${(lr => lr ? `<p class="small capa-leit"><b>${Math.round(lr.pct * 100)}% lido</b> · ${lr.lid} de ${lr.tot} páginas · ${lr.capsFeitos} de ${lr.nCaps} capítulos${c.paginas ? ` · ${c.paginas} páginas no total` : ` · pp. ${lr.ini}–${lr.fim}`}</p>` : '')(leitura(c))}
        <p class="mut small">${c.unidades.length} partes · ${t.length} lições · ${fe} concluídas${nCoroas(c) ? ` · ${nCoroas(c)} ${nCoroas(c) === 1 ? 'coroa' : 'coroas'}` : ''}</p>
        <div class="row">${nx ? `<button class="btn" data-licao="${c.id}|${nx.l.id}">${fe ? 'Continuar' : 'Começar'}</button>` : ''}<button class="btn ghost" data-go="curso-${c.id}">Ver trilha</button></div></div></article>`;
  }).join('');
  $('#view').innerHTML = `<div class="wrap">
    <div class="hero"><div><h1>Seus livros</h1><p>Conhecimentos específicos: cada livro vira um curso só dele, com aulas ilustradas, perguntas, provas e jogos, na ordem dos capítulos.</p></div></div>
    ${abas('livros')}
    <div class="capas">${capas || '<p class="mut">Nenhum livro ainda.</p>'}</div>
    <div class="panel treino novo-livro"><div class="ico" style="--c:#8a5a2b">${I.livro}</div><div style="flex:1">
      <h2>Quer estudar outro livro?</h2>
      <p class="mut">Mande o PDF do livro ao Claude e peça para criar a área de estudo dele. Ele lê o livro inteiro e monta as aulas, as ilustrações, as perguntas e a prova de cada parte, como estes. O livro novo aparece aqui, ao lado dos outros.</p></div></div>
    <p class="mut small">As lições dos livros também entram na revisão espaçada, no treino e nos jogos do Arcade.</p>
  </div>`;
};
const estanteCursos = () => {
  const grupos = [];
  PREPS.forEach(c => { let g = grupos.find(x => x.nome === c.concurso); if (!g) grupos.push(g = { nome: c.concurso, mods: [] });
    let m = g.mods.find(x => x.nome === c.modulo); if (!m) g.mods.push(m = { nome: c.modulo, prof: c.prof, aulas: [] }); m.aulas.push(c); });
  const aula = c => {
    const p = progresso(c), t = licoesDe(c), nx = proxima(c), fe = t.filter(x => feita(x.l)).length, lr = leitura(c);
    return `<article class="aula-c" style="--c:${c.cor}"><button class="aula-ico" data-go="curso-${c.id}" aria-label="Abrir ${esc(c.nome)}">${I[c.icone] || I.capelo}</button>
      <div class="aula-info"><h4>${esc(c.nome)}${c.autor ? ` <small>${esc(c.autor)}</small>` : ''}</h4><p class="mut small">${esc(c.descricao)}</p>
        <div class="aula-bar"><i style="width:${p * 100}%"></i></div>
        <p class="small">${fe} de ${t.length} lições · ${c.unidades.length} unidades${lr ? ` · <b class="capa-leit">${Math.round(lr.pct * 100)}% ${PAL(c).do}</b> (${lr.lid} de ${lr.tot} pp. de teoria)` : ''}${nCoroas(c) ? ` · ${nCoroas(c)} ${nCoroas(c) === 1 ? 'coroa' : 'coroas'}` : ''}</p>
        <div class="row">${nx ? `<button class="btn" data-licao="${c.id}|${nx.l.id}">${fe ? 'Continuar' : 'Começar'}</button>` : ''}<button class="btn ghost" data-go="curso-${c.id}">Ver trilha</button></div></div></article>`;
  };
  const html = grupos.map(g => {
    const todas = g.mods.flatMap(m => m.aulas), tl = todas.flatMap(licoesDe), fe = tl.filter(x => feita(x.l)).length;
    return `<section class="concurso"><header><span class="conc-ico">${I.capelo}</span><div><small class="mut">Curso preparatório</small><h2>${esc(g.nome)}</h2>
      <p class="mut small">${g.mods.length} ${g.mods.length === 1 ? 'módulo' : 'módulos'} · ${todas.length} ${todas.length === 1 ? 'aula' : 'aulas'} · ${fe} de ${tl.length} lições feitas</p></div></header>
      ${g.mods.map(m => `<div class="modulo"><h3>${esc(m.nome)}${m.prof ? ` <small>${esc(m.prof)}</small>` : ''}</h3>${m.aulas.map(aula).join('')}</div>`).join('')}</section>`;
  }).join('');
  $('#view').innerHTML = `<div class="wrap">
    <div class="hero"><div><h1>Seus cursos</h1><p>Preparação para concursos: cada curso tem módulos (as disciplinas) e, dentro deles, as aulas da apostila viram trilhas com aulas ilustradas, questões no estilo da banca, provas e jogos.</p></div></div>
    ${abas('cursos')}
    ${html || '<p class="mut">Nenhum curso ainda.</p>'}
    <div class="panel treino novo-livro"><div class="ico" style="--c:#00739d">${I.capelo}</div><div style="flex:1">
      <h2>Chegou a próxima aula?</h2>
      <p class="mut">Mande o PDF da apostila ao Claude e diga em que curso e módulo ela entra (ou peça um curso novo). Ele lê a aula inteira e monta a trilha dela aqui, com a parte e as páginas de cada lição.</p></div></div>
    <p class="mut small">As lições dos cursos também entram na revisão espaçada, no treino e nos jogos do Arcade.</p>
  </div>`;
};
const estanteVideos = () => {
  const mods = [];
  VIDS.forEach(c => { let m = mods.find(x => x.nome === c.modulo); if (!m) mods.push(m = { nome: c.modulo || 'Vídeos', vids: [] }); m.vids.push(c); });
  const card = c => {
    const p = progresso(c), t = licoesDe(c), nx = proxima(c), fe = t.filter(x => feita(x.l)).length;
    return `<article class="aula-c" style="--c:${c.cor}"><button class="aula-ico" data-go="curso-${c.id}" aria-label="Abrir ${esc(c.nome)}">${I[c.icone] || I.play}</button>
      <div class="aula-info"><h4>${esc(c.nome)}${c.canal ? ` <small>${esc(c.canal)}</small>` : ''}</h4><p class="mut small">${esc(c.descricao)}</p>
        <div class="aula-bar"><i style="width:${p * 100}%"></i></div>
        <p class="small">${fe} de ${t.length} lições · ${c.unidades.length} unidades${c.duracao ? ` · vídeo de ${esc(c.duracao)}` : ''}${nCoroas(c) ? ` · ${nCoroas(c)} ${nCoroas(c) === 1 ? 'coroa' : 'coroas'}` : ''}</p>
        <div class="row">${nx ? `<button class="btn" data-licao="${c.id}|${nx.l.id}">${fe ? 'Continuar' : 'Começar'}</button>` : ''}<button class="btn ghost" data-go="curso-${c.id}">Ver trilha</button>${c.yt ? `<a class="btn ghost" href="https://www.youtube.com/watch?v=${encodeURIComponent(c.yt)}" target="_blank" rel="noopener">Assistir ↗</a>` : ''}</div></div></article>`;
  };
  const html = mods.map(m => { const tl = m.vids.flatMap(licoesDe), fe = tl.filter(x => feita(x.l)).length;
    return `<section class="concurso"><header><span class="conc-ico">${I.play}</span><div><small class="mut">Módulo em vídeo</small><h2>${esc(m.nome)}</h2>
      <p class="mut small">${m.vids.length} ${m.vids.length === 1 ? 'vídeo' : 'vídeos'} · ${fe} de ${tl.length} lições feitas</p></div></header>
      <div class="modulo">${m.vids.map(card).join('')}</div></section>`; }).join('');
  $('#view').innerHTML = `<div class="wrap">
    <div class="hero"><div><h1>Seus vídeos</h1><p>Vídeos do YouTube transformados em estudo: cada vídeo vira uma trilha com aulas ilustradas, questões e jogos, e cada lição diz em que trecho do vídeo (minutos) aquele assunto aparece.</p></div></div>
    ${abas('videos')}
    ${html || '<p class="mut">Nenhum vídeo ainda. O primeiro módulo aparece aqui assim que você mandar um link.</p>'}
    <div class="panel treino novo-livro"><div class="ico" style="--c:#c4302b">${I.play}</div><div style="flex:1">
      <h2>Tem um vídeo para estudar?</h2>
      <p class="mut">Mande o link do YouTube ao Claude e diga em que módulo ele entra (ou peça um módulo novo). Ele lê a transcrição do vídeo (as legendas, mesmo as automáticas), sintetiza o conteúdo e monta a trilha aqui, com os minutos de cada lição.</p></div></div>
    <p class="mut small">As lições dos vídeos também entram na revisão espaçada, no treino e nos jogos do Arcade.</p>
  </div>`;
};
const inicio = () => {
  const alturas = [240, 214, 252, 226, 244, 206, 232];
  const livros = MATERIAS.map((c, i) => {
    const p = progresso(c);
    return `<button class="book" style="--c:${c.cor};height:${alturas[i % 7]}px" data-go="curso-${c.id}" aria-label="${esc(c.nome)}, ${Math.round(p * 100)}% concluído">
      <span class="fill" style="height:${p * 100}%"></span><span class="bands"></span>
      ${I[c.icone] || I.livro}<span class="name">${esc(c.nome)}</span><span class="pct">${nCoroas(c) ? `<span class="crowns" title="Unidades coroadas">${I.coroa}${nCoroas(c)}</span>` : ''}${Math.round(p * 100)}%</span></button>`;
  }).join('');
  const recente = Object.entries(S.licoes).sort((a, b) => (b[1].em || 0) - (a[1].em || 0))[0];
  let alvo = null;
  if (recente) { const c = CURSOS.find(c => licoesDe(c).some(x => x.l.id === recente[0])); if (c && proxima(c)) alvo = c; }
  alvo = alvo || CURSOS.find(c => proxima(c)) || CURSOS[0];
  const nx = alvo && proxima(alvo);
  const xpHoje = S.diaXp[hoje()] || 0, n = nivel(), ne = nErros(), nFeitas = Object.keys(S.licoes).length;
  const pctNivel = Math.round((S.xp - xpNivel(n)) / (xpNivel(n + 1) - xpNivel(n)) * 100);
  $('#view').innerHTML = `<div class="wrap">
    <div class="hero"><div><h1>Sua biblioteca</h1><p>Escolha um livro da estante. Cada matéria é um curso em trilha, com lições de 3 a 5 minutos.</p></div>
      <div class="lvlbox"><b>Nível ${n}</b><div class="mini"><i style="width:${pctNivel}%"></i></div><small>${xpNivel(n + 1) - S.xp} XP para o nível ${n + 1}</small></div></div>
    ${abas('materias')}
    <div class="shelf">${livros}</div>
    <div class="grid2">
      <div class="panel next" style="--c:${alvo.cor}"><div class="ico">${I[alvo.icone] || I.livro}</div>
        <div style="flex:1"><small class="mut">${S.xp ? 'Continue de onde parou' : 'Comece por aqui'}</small>
        <h2>${nx ? esc(nx.l.titulo) : 'Curso concluído'}</h2><p>${esc(alvo.nome)}${nx ? ' · ' + esc(nx.u.titulo) : ''}</p></div>
        ${nx ? `<button class="btn" data-licao="${alvo.id}|${nx.l.id}">Começar</button>` : `<button class="btn" data-go="curso-${alvo.id}">Abrir</button>`}</div>
      <div class="panel goal">${anel(xpHoje, META)}<div><h2>Meta diária</h2><p class="mut">${xpHoje >= META ? 'Meta batida hoje. Bom trabalho.' : `Faça ${META} XP hoje para manter a sequência viva. Uma lição vale cerca de 70 XP.`}</p></div></div>
    </div>
    ${nFeitas ? revisaoPainel() : ''}
    <div class="grid2">${missoesPainel()}${arcadePainel()}</div>
    <div class="grid2">
      <div class="panel">${calendario()}</div>
      <div class="panel treino"><div class="ico" style="--c:var(--bad)">${I.alvo}</div><div style="flex:1">
        <h2>Treino de revisão</h2>
        <p class="mut">${nFeitas ? (ne ? `${ne} ${ne === 1 ? 'pergunta' : 'perguntas'} no seu caderno de erros. O treino mistura essas com outras das lições concluídas.` : 'Seu caderno de erros está vazio. O treino sorteia perguntas das lições concluídas.') : 'Conclua uma lição para liberar o treino.'} Não gasta corações e devolve 1.</p>
        <div class="row"><button class="btn" style="--c:var(--bad)" data-acao="treino" ${nFeitas ? '' : 'disabled'}>Treinar</button>
        <button class="btn ghost so-ia" data-acao="desafio" ${nFeitas ? '' : 'disabled'}>${I.faisca}Desafio com IA</button></div></div></div>
    </div>
    <h2>Conquistas <small class="mut">${S.conquistas.length} de ${MEDALHAS.length}</small></h2>
    <div class="medals">${MEDALHAS.map(m => `<div class="medal ${S.conquistas.includes(m.id) ? '' : 'off'}">${I.medalha(m.cor)}<div><b>${m.nome}</b><small>${m.desc}</small></div></div>`).join('')}</div>
  </div>`;
};

/* ---------- tela do curso: a trilha ---------- */
const curso = c => {
  const p = progresso(c), t = licoesDe(c);
  const atual = proxima(c);
  let k = 0;
  const und = c.unidades.map((u, ui) => {
    if (!u.licoes.length) return `<div class="unit soon"><small>Unidade ${ui + 1} · em breve</small><h2>${esc(u.titulo)}</h2>${u.topicos ? `<ul>${u.topicos.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
    const nos = u.licoes.map(l => {
      const dx = Math.round(Math.sin(k++ * 1.1) * 70);
      const ok = feita(l), lib = liberada(c, l.id), cur = atual && atual.l.id === l.id;
      const est = ok ? S.licoes[l.id].estrelas : 0, due = ok && vence(S.licoes[l.id]) <= hoje();
      return `<div class="node ${ok ? 'ok' : ''} ${lib ? '' : 'lock'} ${cur ? 'cur' : ''}" style="transform:translateX(${dx}px)">
        ${cur ? '<em class="balao">Começar</em>' : ''}${due ? `<i class="due" title="Hora de revisar">${I.relogio}</i>` : ''}
        <button ${lib ? `data-licao="${c.id}|${l.id}"` : 'disabled'} aria-label="${esc(l.titulo)}${ok ? ', concluída' : lib ? '' : ', bloqueada'}${due ? ', hora de revisar' : ''}">${ok ? I.check : lib ? I.estrela.replace('#ffb400', '#fff') : I.cadeado}</button>
        ${ok ? `<div class="stars">${[1, 2, 3].map(i => i <= est ? I.estrela : I.estrelaOff).join('')}</div>` : ''}
        <span>${esc(l.titulo)}${trecho(c, l) ? `<small class="pg">${trechoTxt(c, l, true)}</small>` : ''}</span></div>`;
    }).join('');
    const pu = u.licoes.filter(feita).length, tudo = pu === u.licoes.length, cr = coroada(c, ui);
    const dx = Math.round(Math.sin(k++ * 1.1) * 70);
    const trofeu = `<div class="node trofeu ${cr ? 'ok coroa' : ''} ${tudo ? '' : 'lock'}" style="transform:translateX(${dx}px)">
        ${tudo && !cr ? '<em class="balao">Prova</em>' : ''}
        <button ${tudo ? `data-prova="${c.id}|${ui}"` : 'disabled'} aria-label="Prova da unidade ${ui + 1}${cr ? ', coroada' : tudo ? '' : ', bloqueada até concluir as lições'}">${I.coroa}</button>
        <span>${cr ? 'Unidade coroada' : 'Prova da unidade'}</span></div>`;
    return `<div class="unit" id="u-${ui}"><div><small>Unidade ${ui + 1} · ${pu}/${u.licoes.length}${cr ? ' · coroada' : ''}${(rs => rs.length ? ` · pp. ${Math.min(...rs.map(r => r[1]))}–${Math.max(...rs.map(r => r[2]))}` : '')(u.licoes.map(l => trecho(c, l)).filter(Boolean))}${(ts => ts.length ? ` · vídeo ${ts.reduce((m, t) => seg(t[1]) < seg(m) ? t[1] : m, ts[0][1])}–${ts.reduce((m, t) => seg(t[2]) > seg(m) ? t[2] : m, ts[0][2])}` : '')(u.licoes.map(l => tempo(c, l)).filter(Boolean))}</small><h2>${esc(u.titulo)}</h2></div><button class="guia" data-guia="${c.id}|${ui}">${I.livro}Guia</button></div><div class="trail"><svg class="rail" aria-hidden="true"></svg>${nos}${trofeu}</div>`;
  }).join('');
  const temFeita = t.some(x => feita(x.l));
  $('#view').innerHTML = `<div class="band" style="--c:${c.cor}"><div class="wrap">
      ${c.tipo === 'livro' ? '<button class="back" data-go="livros">← Livros</button>' : c.tipo === 'curso' ? '<button class="back" data-go="cursos">← Cursos</button>' : c.tipo === 'video' ? '<button class="back" data-go="videos">← Vídeos</button>' : '<button class="back" data-go="inicio">← Estante</button>'}
      ${c.tipo === 'curso' ? `<p class="trilho-curso">${esc(c.concurso)} › ${esc(c.modulo)}${c.prof ? ` · ${esc(c.prof)}` : ''}</p>` : ''}
      ${c.tipo === 'video' ? `<p class="trilho-curso">${esc(c.modulo)}${c.canal ? ` · ${esc(c.canal)}` : ''}${c.duracao ? ` · ${esc(c.duracao)}` : ''}${c.yt ? ` · <a href="https://www.youtube.com/watch?v=${encodeURIComponent(c.yt)}" target="_blank" rel="noopener">Assistir no YouTube ↗</a>` : ''}</p>` : ''}
      <div class="band-row"><div>${c.autor ? `<small class="autor">${esc(c.autor)}</small>` : ''}<h1>${esc(c.nome)}</h1><p>${esc(c.descricao)}</p></div>
      <div class="band-ico">${I[c.icone] || I.livro}</div></div>
      <div class="bar"><i style="width:${p * 100}%"></i></div>
      <p style="font-size:14px">${t.filter(x => feita(x.l)).length} de ${t.length} lições disponíveis concluídas</p>
      ${blocoLeitura(c, true)}
      ${temFeita ? `<button class="btn light so-ia" data-desafio="${c.id}">${I.faisca}Desafio extra com IA</button>` : ''}</div></div>
    <nav class="jump" style="--c:${c.cor}" aria-label="Unidades"><div class="wrap"><div class="jump-in">${c.unidades.map((u, ui) => {
      const fe = u.licoes.filter(feita).length, n = u.licoes.length;
      return `<button data-pular="${ui}" class="${coroada(c, ui) ? 'cr' : n && fe === n ? 'ok' : ''}" title="${esc(u.titulo)}"><b>${ui + 1}</b><span>${esc(u.titulo)}</span>${coroada(c, ui) ? I.coroa : `<small>${fe}/${n}</small>`}</button>`;
    }).join('')}</div></div></nav>
    <div class="wrap" style="--c:${c.cor}"><div class="path">${und}</div></div>`;
  requestAnimationFrame(trilhos);
};
/* desenha a linha que liga as lições de cada unidade */
const trilhos = () => {
  document.querySelectorAll('.trail').forEach(tr => {
    const svg = tr.querySelector('.rail'), box = tr.getBoundingClientRect();
    const nos = [...tr.querySelectorAll('.node')];
    const pts = nos.map(n => { const r = n.querySelector('button').getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
    let d = '';
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], my = (y0 + y1) / 2;
      const cor = nos[i - 1].classList.contains('ok') ? 'var(--c)' : 'var(--line)';
      d += `<path d="M${x0} ${y0}C${x0} ${my} ${x1} ${my} ${x1} ${y1}" stroke="${cor}"/>`;
    }
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    svg.innerHTML = d;
  });
};

/* ---------- painel (guia, ajustes, tutor) ---------- */
const sheet = $('#sheet');
const abrirPainel = (titulo, html) => {
  sheet.innerHTML = `<div class="sheet-in" role="dialog" aria-modal="true" aria-label="${esc(titulo)}"><div class="sheet-top"><h2>${esc(titulo)}</h2><button class="x" data-acao="fechar-painel" aria-label="Fechar">${I.fechar}</button></div><div class="sheet-body">${html}</div></div>`;
  sheet.hidden = false;
  const b = sheet.querySelector('.x'); if (b) b.focus({ preventScroll: true });
};
const fecharPainel = () => { sheet.hidden = true; sheet.innerHTML = ''; if (VOZ) try { VOZ.stop(); } catch (e) {} };
const guia = (cid, ui) => {
  const c = CURSOS.find(x => x.id === cid), u = c && c.unidades[+ui]; if (!u) return;
  abrirPainel(`Guia: ${u.titulo}`, `<p class="mut">As aulas da unidade inteiras, para reler antes ou depois de praticar.</p>` +
    u.licoes.map(l => `<section class="gsec" style="--c:${c.cor}"><div class="gsec-top"><h3>${esc(l.titulo)}</h3><button class="ibtn so-voz" data-falar="${l.id}" aria-label="Ouvir">${I.falar}</button></div><div class="gsec-aula">${telas(l).map(t => tela(t)).join('')}</div></section>`).join(''));
};
const ajustes = () => {
  let codigo = '';
  try { codigo = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) {}
  abrirPainel('Ajustes', `
    <div class="setrow"><div><b>Sons</b><p class="mut">Efeitos ao acertar, errar e concluir.</p></div><button class="btn ${S.som ? '' : 'ghost'}" data-acao="som">${S.som ? 'Ligados' : 'Desligados'}</button></div>
    <div class="setrow"><div><b>Onde seu progresso fica</b><p class="mut">${SYNC === 'conta' ? 'Sincronizado com a sua conta Claude: abra em outro aparelho e ele estará lá.' : 'Salvo só neste navegador. Use a cópia de segurança abaixo para levar a outro aparelho.'}</p></div></div>
    <b>Cópia de segurança</b><p class="mut">Copie este código e guarde. Para restaurar, cole no campo de baixo.</p>
    <textarea id="bk-out" readonly rows="3">${esc(codigo)}</textarea>
    <div class="row"><button class="btn ghost" data-acao="copiar">Copiar código</button></div>
    <label for="bk-in"><b>Restaurar</b></label><textarea id="bk-in" rows="3" placeholder="Cole aqui o código da cópia de segurança"></textarea>
    <div class="row"><button class="btn ghost" data-acao="importar">Restaurar progresso</button></div>
    <div class="setrow danger"><div><b>Recomeçar do zero</b><p class="mut">Apaga XP, lições, conquistas e caderno de erros.</p></div><button class="btn" style="--c:var(--bad)" data-acao="zerar">Apagar progresso</button></div>`);
};

/* ---------- tutor com IA ---------- */
let abortar = null;
const descreveQ = q => q.t === 'pares' ? `Associação de pares: ${q.pares.map(p => p[0] + ' → ' + p[1]).join('; ')}` :
  q.t === 'ordem' ? `Exercício de ordenar: ${q.p}\nOrdem certa: ${q.itens.join(' → ')}` :
  q.t === 'lacuna' ? `Complete a frase: ${q.frase}\nOpções: ${q.o.join(' | ')}\nResposta certa: ${q.o[q.c]}` :
  `Pergunta: ${q.p}\nOpções: ${opcoes(q).join(' | ')}\nResposta certa: ${opcoes(q)[correta(q)]}`;
const explicar = async () => {
  if (!IA || !L) return;
  const it = L.qs[L.fila[0]], q = it.q;
  const minha = (q.t === 'mc' || q.t === 'vf' || q.t === 'lacuna') && L.escolha !== null ? opcoes(q)[L.escolha] : null;
  abrirPainel('Tutor', `<p class="tutor-q">${esc(q.p || q.frase || 'Associe os pares')}</p><div class="tutor" id="tutor">Pensando…</div><p class="mut small">Resposta gerada por IA. Confira em outras fontes se algo parecer estranho.</p>`);
  const el = $('#tutor');
  if (abortar) abortar.abort(); abortar = new AbortController();
  const prompt = `Você é um professor paciente explicando para um adulto que estuda por conta própria, em português do Brasil.\nMatéria: ${L.cursoNome}. Lição: ${L.titulo}.\n${descreveQ(q)}\n${minha ? `O aluno respondeu: ${minha}.` : ''}\nExplique em até 150 palavras, em texto simples sem markdown: por que a resposta certa está certa, ${minha && L.resp === 'erro' ? 'por que a escolha do aluno é um engano comum, ' : ''}e dê um exemplo ou uma imagem mental que ajude a lembrar.`;
  try { await IA(prompt, { signal: abortar.signal, onText: ({ text }) => { if (el.isConnected) el.textContent = text; } }); }
  catch (e) { if (el.isConnected) el.textContent = e && e.code === 'rate_limited' ? 'Muitas perguntas seguidas. Tente de novo em um minuto.' : e && e.code === 'not_granted' ? 'O tutor está desligado nas permissões desta página.' : 'Não foi possível falar com o tutor agora.'; }
};
const valida = x => x && typeof x.p === 'string' && Array.isArray(x.o) && x.o.length === 4 && x.o.every(o => typeof o === 'string' && o.trim()) && Number.isInteger(x.c) && x.c >= 0 && x.c < 4;
let gerando = false;
const desafio = async cid => {
  if (!IA || gerando) return;
  const feitas = CURSOS.filter(c => !cid || c.id === cid).flatMap(licoesDe).filter(x => feita(x.l));
  if (!feitas.length) return aviso('Conclua uma lição primeiro.');
  const x = feitas[Math.floor(Math.random() * feitas.length)];
  gerando = true; aviso(`Criando um desafio sobre "${x.l.titulo}"…`, 20000);
  const base = telas(x.l).map(telaTexto).join(' '), ja = x.l.questoes.map(q => q.p || q.frase).join(' / ');
  const prompt = `Crie 5 perguntas de múltipla escolha NOVAS, em português do Brasil, para revisar e aprofundar esta lição.\nMatéria: ${x.c.nome}. Lição: ${x.l.titulo}.\nConteúdo da lição: ${base}\nPerguntas que já existem (não repita): ${ja}\nRegras: fatos corretos e verificáveis; uma única opção certa; 4 opções curtas e plausíveis; dificuldade um pouco acima da lição; explicação de 1 a 2 frases.\nResponda só com JSON: {"questoes":[{"p":"pergunta","o":["a","b","c","d"],"c":0,"e":"explicação"}]} onde c é o índice da opção certa.`;
  try {
    const v = await IA.json(prompt);
    const arr = (Array.isArray(v) ? v : v && v.questoes) || [];
    const qs = arr.filter(valida).slice(0, 5).map(q => ({ q: { t: 'mc', p: q.p, o: q.o, c: q.c, e: typeof q.e === 'string' ? q.e : '' } }));
    if (qs.length < 3) throw new Error('poucas');
    $('.toast') && $('.toast').remove();
    sessao({ modo: 'ia', c: x.c, titulo: 'Desafio: ' + x.l.titulo, qs });
  } catch (e) { aviso(e && e.code === 'rate_limited' ? 'Muitos pedidos seguidos. Tente em um minuto.' : 'Não consegui criar o desafio agora.'); }
  gerando = false;
};

/* ---------- sessões: lição, revisão, treino, desafio ---------- */
let L = null, G = null, tG = 0; // L: sessão de perguntas; G: partida do Arcade
const play = $('#play');
const opcoes = q => q.t === 'vf' ? ['Verdadeiro', 'Falso'] : q.o;
const correta = q => q.t === 'vf' ? (q.c ? 0 : 1) : q.c;
const sessao = o => {
  L = Object.assign({ cartoes: [], fase: 'q', ci: 0, erros: 0, acertos: 0, escolha: null, resp: null, ordem: {}, pz: null, ord: null, chk: {}, mj: {}, combo: 0, comboMax: 0 }, o);
  L.cursoNome = o.c.nome; L.cor = o.c.cor;
  if (L.cartoes.length) L.fase = 'cartao';
  L.fila = o.modo === 'treino' ? L.qs.map((_, i) => i) : embaralha(L.qs.map((_, i) => i));
  L.total = L.qs.length;
  play.hidden = false; play.style.setProperty('--c', L.cor); document.body.style.overflow = 'hidden';
  desenha();
};
const iniciar = (cid, lid) => {
  regen();
  const c = CURSOS.find(x => x.id === cid); if (!c) return;
  const it = licoesDe(c).find(x => x.l.id === lid); if (!it || !liberada(c, lid)) return;
  const revisao = feita(it.l);
  if (!revisao && S.coracoes <= 0) { aviso('Sem corações. Faça um treino ou revise uma lição concluída para ganhar 1, ou espere: volta 1 a cada 20 minutos.'); return; }
  sessao({ modo: revisao ? 'revisao' : 'licao', c, it, titulo: it.l.titulo, unidade: it.u.titulo, cartoes: revisao ? [] : telas(it.l), qs: it.l.questoes.map((q, i) => ({ q, ref: it.l.id + '#' + i })) });
};
const treino = () => {
  const feitas = CURSOS.flatMap(licoesDe).filter(x => feita(x.l));
  if (!feitas.length) return aviso('Conclua uma lição para liberar o treino.');
  const errosRefs = Object.keys(S.erros).filter(porRef).sort((a, b) => S.erros[b] - S.erros[a]).slice(0, TREINO_N);
  const resto = embaralha(feitas.flatMap(x => x.l.questoes.map((_, i) => x.l.id + '#' + i)).filter(r => !errosRefs.includes(r)));
  const refs = embaralha(errosRefs.concat(resto.slice(0, TREINO_N - errosRefs.length)));
  const qs = refs.map(ref => { const p = porRef(ref); return { q: p.q, ref, curso: p.c.nome }; });
  sessao({ modo: 'treino', c: { nome: 'Várias matérias', cor: '#e5484d' }, titulo: 'Treino de revisão', qs });
};
const prova = (cid, ui) => {
  const c = CURSOS.find(x => x.id === cid), u = c && c.unidades[+ui];
  if (!u || !u.licoes.length) return;
  if (!u.licoes.every(feita)) return aviso('Conclua todas as lições da unidade para liberar a prova.');
  const qs = embaralha(u.licoes.flatMap(l => l.questoes.map((q, i) => ({ q, ref: l.id + '#' + i })))).slice(0, PROVA_N);
  sessao({ modo: 'prova', c, ui: +ui, titulo: 'Prova: ' + u.titulo, unidade: u.titulo, qs });
};
const limpa = () => { L = null; G = null; clearInterval(tG); play.hidden = true; document.body.style.overflow = ''; };
const fechar = () => { limpa(); rota(); };

const desenhaPares = (q, qi) => {
  if (!L.pz || L.pz.qi !== qi) L.pz = { qi, l: null, r: null, feitos: [], errou: false, flash: null, esq: embaralha(q.pares.map((_, i) => i)), dir: embaralha(q.pares.map((_, i) => i)) };
  const z = L.pz;
  const b = (lado, i, txt) => {
    const done = z.feitos.includes(i), sel = z[lado] === i, fl = z.flash && z.flash[lado] === i;
    return `<button class="opt par ${done ? 'good' : fl ? 'wrong' : sel ? 'sel' : ''}" data-par="${lado}${i}" ${done || L.resp ? 'disabled' : ''}>${esc(txt)}</button>`;
  };
  return `<div class="pares"><div>${z.esq.map(i => b('l', i, q.pares[i][0])).join('')}</div><div>${z.dir.map(i => b('r', i, q.pares[i][1])).join('')}</div></div>`;
};
/* ordenar: toque nos itens na ordem certa; tocar num item já posto devolve-o */
const desenhaOrdem = (q, qi) => {
  if (!L.ord || L.ord.qi !== qi) {
    let pool = q.itens.map((_, i) => i);
    do pool = embaralha(pool); while (pool.every((v, k) => v === k));
    L.ord = { qi, pool, resp: [] };
  }
  const z = L.ord, n = q.itens.length;
  const slots = Array.from({ length: n }, (_, k) => {
    const v = z.resp[k];
    if (v === undefined) return `<span class="ord-slot"><kbd>${k + 1}</kbd></span>`;
    const cls = L.resp ? (v === k ? 'good' : 'wrong') : '';
    return `<button class="opt ord-it ${cls}" data-ord="r${k}" ${L.resp ? 'disabled' : ''}><kbd>${k + 1}</kbd><span>${esc(q.itens[v])}</span></button>`;
  }).join('');
  const pool = z.pool.filter(i => !z.resp.includes(i));
  return `<div class="ord-resp">${slots}</div>${pool.length ? `<div class="ord-pool">${pool.map(i => `<button class="opt chip" data-ord="p${i}">${esc(q.itens[i])}</button>`).join('')}</div>` : ''}`;
};
const tocaOrdem = cod => {
  const z = L && L.ord; if (!z || L.resp) return;
  const i = +cod.slice(1);
  if (cod[0] === 'p') { if (!z.resp.includes(i)) z.resp.push(i); }
  else z.resp.splice(i, 1);
  desenha();
};
const frase = (q, txt, cls) => esc(q.frase).replace('___', `<span class="slot ${cls}">${txt ? esc(txt) : '&nbsp;'}</span>`);
const desenha = () => {
  if (!L) return;
  const nCart = L.cartoes.length, passos = nCart + L.total;
  const feitos = L.fase === 'cartao' ? L.ci : L.fase === 'fim' || L.fase === 'falhou' ? passos : nCart + (L.total - L.fila.length);
  const contaCor = L.modo === 'licao';
  const cab = `<div class="phead"><button class="x" data-acao="sair" aria-label="Sair">${I.fechar}</button>
    <div class="pbar"><i style="width:${feitos / passos * 100}%"></i></div>
    <span class="stat">${contaCor ? I.cor + S.coracoes : `<small class="mut">${{ revisao: 'Revisão', treino: 'Treino', ia: 'Desafio', prova: `Prova · ${L.erros} ${L.erros === 1 ? "erro" : "erros"} (máx. ${PROVA_MAX_ERROS})` }[L.modo]}</small>`}</span></div>`;
  let corpo = '', pe = '';
  if (L.fase === 'cartao') {
    corpo = `<span class="tag">${esc(L.unidade)} · aula</span><h2 class="q">${esc(L.titulo)}</h2>${L.it && trecho(L.c, L.it.l) ? `<p class="pg-ref">${I.livro}<span>${PAL(L.c).no}: <b>${esc(trechoTxt(L.c, L.it.l))}</b></span></p>` : ''}${L.it && tempo(L.c, L.it.l) ? (t => `<p class="pg-ref">${I.play}<span>No vídeo: <b>${esc(t[0])} · ${t[1]}–${t[2]}</b>${L.c.yt ? ` · <a href="${ytEm(L.c, t[1])}" target="_blank" rel="noopener">assistir este trecho ↗</a>` : ''}</span></p>`)(tempo(L.c, L.it.l)) : ''}
      <div class="card aula"><div class="card-num"><span class="pontos">${L.cartoes.map((_, i) => `<i class="${i < L.ci ? 'f' : i === L.ci ? 'a' : ''}"></i>`).join('')}</span>Tela ${L.ci + 1} de ${nCart}</div>${tela(L.cartoes[L.ci], L.ci, true)}<button class="ibtn so-voz card-voz" data-acao="ouvir" aria-label="Ouvir esta tela">${I.falar}</button></div>`;
    pe = `<div class="pfoot"><div class="in">${L.ci > 0 ? '<button class="btn ghost" data-acao="voltar">Voltar</button>' : '<span></span>'}${pendente(L.ci) ? `<button class="btn" disabled>${L.cartoes[L.ci].jogo ? 'Termine o minijogo' : 'Responda para seguir'}</button>` : `<button class="btn" data-acao="seguir">${L.ci === nCart - 1 ? 'Ir para as perguntas' : 'Continuar'}</button>`}</div></div>`;
  } else if (L.fase === 'q') {
    const qi = L.fila[0], it = L.qs[qi], q = it.q;
    const tag = { pares: 'Associe os pares', vf: 'Verdadeiro ou falso?', ordem: 'Coloque em ordem', lacuna: 'Complete a frase' }[q.t] || 'Escolha a resposta certa';
    const origem = it.curso ? `<span class="tag mut">${esc(it.curso)}</span> ` : '';
    const repetida = it.ref && S.erros[it.ref] && L.modo !== 'licao' ? ' <span class="tag rep">do seu caderno de erros</span>' : '';
    if (q.t === 'pares') {
      corpo = `${origem}<span class="tag">${tag}</span>${repetida}<h2 class="q">${esc(q.p || 'Toque em um item de cada coluna')}</h2>${desenhaPares(q, qi)}`;
      if (!L.resp) pe = `<div class="pfoot"><div class="in"><span class="mut">Toque em um item à esquerda e no par dele à direita.</span></div></div>`;
    } else if (q.t === 'ordem') {
      corpo = `${origem}<span class="tag">${tag}</span>${repetida}<h2 class="q">${esc(q.p)}</h2>${desenhaOrdem(q, qi)}`;
      if (!L.resp) pe = `<div class="pfoot"><div class="in"><span class="mut">${L.ord.resp.length ? 'Toque num item posto para devolvê-lo.' : 'Toque nos itens na ordem certa.'}</span><button class="btn" data-acao="verificar" ${L.ord.resp.length < q.itens.length ? 'disabled' : ''}>Verificar</button></div></div>`;
    } else {
      if (!L.ordem[qi]) L.ordem[qi] = q.t === 'vf' ? [0, 1] : embaralha(q.o.map((_, i) => i));
      const ops = opcoes(q), cor = correta(q);
      const lac = q.t === 'lacuna';
      const h2 = lac ? frase(q, L.resp ? ops[cor] : L.escolha !== null ? ops[L.escolha] : '', L.resp ? (L.resp === 'ok' ? 'good' : 'wrong') : L.escolha !== null ? 'cheio' : '') : esc(q.p);
      corpo = `${origem}<span class="tag">${tag}</span>${repetida}<h2 class="q ${lac ? 'frase' : ''}">${h2}</h2>
        <div class="opts ${q.t === 'vf' ? 'vf' : lac ? 'chips' : ''}">${L.ordem[qi].map((oi, n) => {
          let cls = '';
          if (L.resp) cls = oi === cor ? 'good' : oi === L.escolha ? 'wrong' : '';
          else if (oi === L.escolha) cls = 'sel';
          return `<button class="opt ${cls}" data-op="${oi}" ${L.resp ? 'disabled' : ''}><kbd>${n + 1}</kbd><span>${esc(ops[oi])}</span></button>`;
        }).join('')}</div>`;
      if (!L.resp) pe = `<div class="pfoot"><div class="in"><span></span><button class="btn" data-acao="verificar" ${L.escolha === null ? 'disabled' : ''}>Verificar</button></div></div>`;
    }
    if (L.resp) {
      const ok = L.resp === 'ok';
      const titulo = ok ? ['Isso mesmo!', 'Muito bem!', 'Certíssimo!', 'Mandou bem!'][L.acertos % 4] : q.t === 'pares' ? 'Quase: houve trocas no caminho' : q.t === 'ordem' ? 'Ordem certa: ' + q.itens.map(esc).join(' → ') : 'Resposta certa: ' + esc(opcoes(q)[correta(q)]);
      const lid = !ok && it.ref && L.modo !== 'prova' ? it.ref.split('#')[0] : null;
      const combo = ok && L.combo >= 3 ? `<span class="combo">${I.chama}${L.combo} seguidas!</span>` : '';
      pe = `<div class="pfoot ${ok ? 'ok' : 'bad'}"><div class="in"><div class="fb"><b>${titulo}</b>${combo}${q.e ? `<p>${esc(q.e)}</p>` : ''}</div>
        <div class="row">${lid ? `<button class="btn ghost" data-rever="${lid}">${I.livro}Rever a aula</button>` : ''}<button class="btn ghost so-ia" data-acao="explicar">${I.faisca}Explicar melhor</button><button class="btn" data-acao="seguir">Continuar</button></div></div></div>`;
    }
  } else if (L.fase === 'fim') {
    const r = L.res, lic = L.modo === 'licao' || L.modo === 'revisao';
    corpo = `<div class="done"><div class="confete" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * 0.08}s;--h:${(i * 53) % 360}"></i>`).join('')}</div>
      <div class="big ${L.modo === 'prova' ? (r.passou ? 'coroa-big' : 'coroa-off') : ''}">${L.modo === 'prova' ? I.coroa : r.estrelas === 3 ? I.medalha('#ffb400') : I.medalha(L.cor)}</div><h1>${L.modo === 'prova' ? (r.passou ? 'Unidade coroada!' : 'Quase lá') : { licao: 'Lição concluída!', revisao: 'Revisão concluída!', treino: 'Treino concluído!', ia: 'Desafio concluído!' }[L.modo]}</h1>
      ${L.modo === 'prova' ? `<p class="mut">${r.passou ? `Você acertou ${L.total - L.erros} de ${L.total}. A coroa fica na trilha e na lombada do livro.` : `Você acertou ${L.total - L.erros} de ${L.total}; a coroa pede ${L.total - PROVA_MAX_ERROS}. Releia o guia da unidade e tente de novo: as perguntas mudam a cada vez.`}</p>` : ''}
      ${lic && L.it && trecho(L.c, L.it.l) ? (lr => `<div class="nova">${I.livro}<div><small class="mut">Você estudou ${esc(trechoTxt(L.c, L.it.l))}</small><b>${Math.round(lr.pct * 100)}% ${PAL(L.c).do} · ${lr.lid} de ${lr.tot} páginas</b></div></div>`)(leitura(L.c)) : ''}
      ${r.rev ? `<p class="mut">Esta lição volta para revisão ${r.rev === 1 ? 'amanhã' : `em ${r.rev} dias`}.</p>` : ''}
      ${lic ? `<div class="stars big-stars">${[1, 2, 3].map(i => i <= r.estrelas ? I.estrela : I.estrelaOff).join('')}</div>` : ''}
      ${r.nivel ? `<div class="levelup"><b>Nível ${r.nivel}!</b><span>Você subiu de nível.</span></div>` : ''}
      <div class="tiles t4"><div class="tile"><small>XP ganho</small><b>+${r.xp}</b></div><div class="tile"><small>Precisão</small><b>${r.prec}%</b></div><div class="tile"><small>Maior combo</small><b>${r.combo}</b></div><div class="tile"><small>Sequência</small><b>${S.seq} ${S.seq === 1 ? 'dia' : 'dias'}</b></div></div>
      ${r.bonus ? `<p class="mut">Inclui +${r.bonus} XP de bônus por ${r.combo} acertos seguidos.</p>` : ''}
      ${r.missao ? `<div class="nova mis-ok">${I.bau}<div><small class="mut">Missões do dia</small><b>${esc(r.missao)}</b></div></div>` : ''}
      ${r.medalhas.length ? `<div class="nova">${I.medalha(r.medalhas[0].cor)}<div><small class="mut">Nova conquista</small><b>${r.medalhas.map(m => esc(m.nome)).join(', ')}</b></div></div>` : ''}
      ${L.modo !== 'licao' ? '<p class="mut">+1 coração por praticar.</p>' : ''}</div>`;
    const nx = lic || L.modo === 'prova' ? proxima(L.c) : null;
    pe = `<div class="pfoot"><div class="in"><button class="btn ghost" data-acao="sair">${lic ? 'Voltar à trilha' : 'Voltar'}</button>
      <div class="row">${lic ? `<button class="btn ghost so-ia" data-desafio="${L.c.id}">${I.faisca}Desafio extra</button>` : ''}${L.modo === 'prova' && !r.passou ? `<button class="btn ghost" data-guia="${L.c.id}|${L.ui}">${I.livro}Ler o guia</button><button class="btn" data-prova="${L.c.id}|${L.ui}">Tentar de novo</button>` : nx ? `<button class="btn" data-licao="${L.c.id}|${nx.l.id}">Próxima lição</button>` : ''}</div></div></div>`;
  } else if (L.fase === 'falhou') {
    corpo = `<div class="done"><div class="big" style="color:var(--mut)">${I.corOff}</div><h1>Acabaram os corações</h1>
      <p class="mut">Errar faz parte. Faça um treino de revisão para ganhar 1 coração, ou volte em 20 minutos.</p></div>`;
    pe = `<div class="pfoot"><div class="in"><button class="btn ghost" data-acao="sair">Voltar</button><button class="btn" style="--c:var(--bad)" data-acao="treino">Treinar agora</button></div></div>`;
  }
  play.innerHTML = cab + `<div class="pbody"><div class="pin">${corpo}</div></div>` + pe;
  const foco = play.querySelector('.pfoot .btn:not([disabled]):last-child') || play.querySelector('.pfoot .btn:not([disabled])');
  if (foco && (L.fase !== 'q' || L.resp)) foco.focus({ preventScroll: true });
};
const registrar = ok => {
  const it = L.qs[L.fila[0]];
  if (ok) {
    L.resp = 'ok'; L.acertos++; L.combo++; L.comboMax = Math.max(L.comboMax, L.combo);
    if (it.ref && S.erros[it.ref] && L.modo !== 'licao') { if (--S.erros[it.ref] <= 0) delete S.erros[it.ref]; }
  } else {
    L.resp = 'erro'; L.erros++; L.combo = 0;
    if (it.ref) S.erros[it.ref] = (S.erros[it.ref] || 0) + 1;
    if (L.modo === 'licao') { regen(); S.coracoes = Math.max(0, S.coracoes - 1); }
  }
  salvar(); som(ok ? 'ok' : 'erro'); desenha();
};
const verificar = () => {
  if (!L || L.fase !== 'q' || L.resp) return;
  const q = L.qs[L.fila[0]].q;
  if (q.t === 'ordem') { const z = L.ord; if (z && z.resp.length === q.itens.length) registrar(z.resp.every((v, k) => v === k)); return; }
  if (L.escolha !== null) registrar(L.escolha === correta(q));
};
const tocaPar = cod => {
  const z = L.pz; if (!z || L.resp) return;
  const lado = cod[0], i = +cod.slice(1);
  z.flash = null; z[lado] = z[lado] === i ? null : i;
  if (z.l !== null && z.r !== null) {
    if (z.l === z.r) { z.feitos.push(z.l); som('ok'); }
    else { z.errou = true; z.flash = { l: z.l, r: z.r }; som('erro'); setTimeout(() => { if (L && L.pz === z) { z.flash = null; desenha(); } }, 650); }
    z.l = z.r = null;
  }
  if (z.feitos.length === L.qs[L.fila[0]].q.pares.length) return registrar(!z.errou);
  desenha();
};
const seguir = () => {
  if (!L) return;
  if (L.fase === 'cartao') { if (pendente(L.ci)) return; L.ci++; if (L.ci >= L.cartoes.length) L.fase = 'q'; return desenha(); }
  if (L.fase !== 'q' || !L.resp) return;
  const qi = L.fila.shift();
  if (L.resp === 'erro' && L.qs[qi].q.t !== 'pares' && L.modo !== 'prova') L.fila.push(qi);
  L.resp = null; L.escolha = null; L.pz = null; L.ord = null;
  if (L.modo === 'licao' && S.coracoes <= 0 && L.fila.length) { L.fase = 'falhou'; topo(); return desenha(); }
  if (!L.fila.length) concluir();
  desenha();
};
const concluir = () => {
  const perf = L.erros === 0;
  const estrelas = perf ? 3 : L.erros <= 2 ? 2 : 1;
  const base = L.total * 10 + 20 + (perf ? 10 : 0);
  const passou = L.modo === 'prova' && L.erros <= PROVA_MAX_ERROS;
  const bonus = L.comboMax >= 5 ? 10 : L.comboMax >= 3 ? 5 : 0;
  const ganho = (L.modo === 'licao' ? base : L.modo === 'revisao' ? Math.round(base / 2) : L.modo === 'prova' ? (passou ? 80 + (perf ? 20 : 0) : 20) : L.total * 5 + 10) + bonus;
  const nv0 = nivel(), d = hoje();
  ganharXp(ganho);
  let rev = 0, venceuRev = false;
  if (L.it) {
    const id = L.it.l.id, ant = S.licoes[id];
    /* caixa de Leitner: sobe quando a revisão vencida sai sem erro, desce quando erra */
    const cx0 = ant ? (ant.cx || 0) : 0, venceu = ant && vence(ant) <= d;
    venceuRev = L.modo === 'revisao' && !!venceu;
    const cx = L.modo === 'licao' ? 0 : perf ? (venceu ? Math.min(cx0 + 1, INTERVALOS.length - 1) : cx0) : Math.max(0, cx0 - 1);
    rev = INTERVALOS[cx];
    S.licoes[id] = { estrelas: Math.max(estrelas, ant ? ant.estrelas : 0), vezes: (ant ? ant.vezes : 0) + 1, em: Date.now(), cx, rev: emDias(rev) };
  }
  if (passou) { S.provas = S.provas || {}; S.provas[chaveProva(L.c, L.ui)] = { acertos: L.total - L.erros, em: Date.now() }; }
  if (L.modo !== 'licao') S.coracoes = Math.min(MAX_COR, S.coracoes + 1);
  if (L.modo === 'treino') S.treinos = (S.treinos || 0) + 1;
  const lic = L.modo === 'licao' || L.modo === 'revisao', cm = L.comboMax, cid = L.c.id;
  const mi = avancaMissao(p => {
    p.comboMax = Math.max(p.comboMax, cm);
    if (lic) { p.licoes++; if (perf) p.perfeitas++; }
    if (venceuRev) p.revisoes++;
    if (L.modo === 'treino' || L.modo === 'ia') p.treinos++;
    if (cid && (lic || L.modo === 'prova' || L.modo === 'ia') && !p.materias.includes(cid)) p.materias.push(cid);
  });
  const medalhas = checaMedalhas();
  salvar(); topo(); som('fim');
  L.fase = 'fim';
  L.res = { bonus, combo: L.comboMax, missao: missaoTexto(mi), nivel: nivel() > nv0 ? nivel() : 0, estrelas, xp: ganho + mi.xp, prec: Math.round((L.modo === 'prova' ? (L.total - L.erros) / L.total : L.total / (L.total + L.erros)) * 100), medalhas, passou, rev };
};

/* ---------- Arcade: Relâmpago e Memória ---------- */
const REL_MS = 60000;
const abrePlay = cor => { play.hidden = false; play.style.setProperty('--c', cor); document.body.style.overflow = 'hidden'; };
const estudadas = () => { const f = CURSOS.flatMap(licoesDe).filter(x => feita(x.l)); return f.length ? f : CURSOS.map(c => licoesDe(c)[0]).filter(Boolean); };
const relampago = () => {
  limpa();
  const qs = embaralha(estudadas().flatMap(x => x.l.questoes.map((q, i) => ({ q, ref: feita(x.l) ? x.l.id + '#' + i : null, curso: x.c.nome }))).filter(o => ['mc', 'vf', 'lacuna'].includes(o.q.t)));
  if (!qs.length) return aviso('Ainda não há perguntas para o Relâmpago.');
  G = { jogo: 'rel', fim: Date.now() + REL_MS, pts: 0, qs, i: 0, ordem: null, flash: null, perdidas: [], acabou: false };
  abrePlay('#e8a100'); desenhaJogo();
  tG = setInterval(() => {
    if (!G || G.jogo !== 'rel' || G.acabou) return clearInterval(tG);
    const resta = G.fim - Date.now();
    if (resta <= 0) return terminaJogo();
    const b = play.querySelector('.tbar i'), t = play.querySelector('.tseg');
    if (b) b.style.width = (resta / REL_MS * 100) + '%';
    if (t) t.textContent = Math.ceil(resta / 1000) + ' s';
  }, 200);
};
const relResponde = oi => {
  if (!G || G.jogo !== 'rel' || G.flash || G.acabou) return;
  const it = G.qs[G.i % G.qs.length], q = it.q, cor = correta(q);
  if (oi === cor) { G.pts++; som('ok'); G.i++; G.ordem = null; return desenhaJogo(); }
  som('erro'); G.fim -= 2000; G.flash = { oi, cor };
  if (it.ref) { S.erros[it.ref] = (S.erros[it.ref] || 0) + 1; salvar(); }
  G.perdidas.push({ p: q.p || q.frase.replace('___', '…'), r: opcoes(q)[cor] });
  desenhaJogo();
  setTimeout(() => { if (G && G.jogo === 'rel' && !G.acabou) { G.flash = null; G.i++; G.ordem = null; desenhaJogo(); } }, 750);
};
const memoria = () => {
  limpa();
  const vistos = new Set(), pares = [];
  const fontes = [estudadas(), CURSOS.flatMap(licoesDe)];
  for (const fonte of fontes) {
    for (const o of embaralha(fonte.flatMap(x => x.l.questoes.filter(q => q.t === 'pares').flatMap(q => q.pares.map(p => ({ a: p[0], b: p[1], c: x.c })))))) {
      if (pares.length >= 6) break;
      if (vistos.has(o.a) || vistos.has(o.b) || o.a.length > 40 || o.b.length > 40) continue;
      vistos.add(o.a); vistos.add(o.b); pares.push(o);
    }
    if (pares.length >= 6) break;
  }
  if (pares.length < 3) return aviso('Ainda não há pares para a Memória.');
  const cartas = embaralha(pares.flatMap((p, k) => [{ k, txt: p.a, lado: 'a', cor: p.c.cor }, { k, txt: p.b, lado: 'b', cor: p.c.cor }]));
  G = { jogo: 'mem', pares, cartas, abertas: [], feitas: [], jogadas: 0, bloq: false, acabou: false };
  abrePlay('#7b4bd6'); desenhaJogo();
};
const memToca = i => {
  if (!G || G.jogo !== 'mem' || G.bloq || G.acabou) return;
  const c = G.cartas[i];
  if (!c || G.feitas.includes(c.k) || G.abertas.includes(i)) return;
  G.abertas.push(i);
  if (G.abertas.length === 2) {
    G.jogadas++;
    const [x, y] = G.abertas.map(j => G.cartas[j]);
    if (x.k === y.k) { G.feitas.push(x.k); G.abertas = []; som('ok'); if (G.feitas.length === G.pares.length) { desenhaJogo(); return setTimeout(terminaJogo, 500); } }
    else { G.bloq = true; som('erro'); setTimeout(() => { if (G && G.jogo === 'mem') { G.abertas = []; G.bloq = false; desenhaJogo(); } }, 950); }
  }
  desenhaJogo();
};
const terminaJogo = () => {
  if (!G || G.acabou) return;
  clearInterval(tG); G.acabou = true;
  S.recordes = S.recordes || {};
  const nv0 = nivel();
  let xp, novo = false;
  if (G.jogo === 'rel') {
    xp = Math.min(60, G.pts * 2);
    if (G.pts > (S.recordes.rel || 0)) { novo = G.pts > 0; S.recordes.rel = G.pts; }
  } else {
    G.estrelas = G.jogadas <= 9 ? 3 : G.jogadas <= 13 ? 2 : 1;
    xp = 15 + G.estrelas * 5;
    if (!S.recordes.mem || G.jogadas < S.recordes.mem) { novo = true; S.recordes.mem = G.jogadas; }
  }
  if (xp) ganharXp(xp);
  const mi = avancaMissao(p => { p.jogos++; });
  G.res = { xp: xp + mi.xp, novo, missao: missaoTexto(mi), medalhas: checaMedalhas(), nivel: nivel() > nv0 ? nivel() : 0 };
  salvar(); topo(); som('fim'); desenhaJogo();
};
const desenhaJogo = () => {
  if (!G) return;
  const rel = G.jogo === 'rel';
  let cab = '', corpo = '', pe = '';
  if (G.acabou) {
    const r = G.res;
    cab = `<div class="phead"><button class="x" data-acao="sair" aria-label="Sair">${I.fechar}</button><div class="pbar"><i style="width:100%"></i></div><span class="stat"><small class="mut">${rel ? 'Relâmpago' : 'Memória'}</small></span></div>`;
    corpo = `<div class="done"><div class="big" style="color:var(--c)">${rel ? I.raio : I.cartas}</div>
      <h1>${rel ? `${G.pts} ${G.pts === 1 ? 'ponto' : 'pontos'}` : `${G.jogadas} jogadas`}</h1>
      <p class="mut">${r.novo ? 'Novo recorde!' : rel ? `Recorde: ${S.recordes.rel || 0} pontos.` : `Melhor marca: ${S.recordes.mem} jogadas.`}</p>
      ${rel ? '' : `<div class="stars big-stars">${[1, 2, 3].map(i => i <= G.estrelas ? I.estrela : I.estrelaOff).join('')}</div>`}
      ${r.nivel ? `<div class="levelup"><b>Nível ${r.nivel}!</b><span>Você subiu de nível.</span></div>` : ''}
      <div class="tiles"><div class="tile"><small>XP ganho</small><b>+${r.xp}</b></div><div class="tile"><small>${rel ? 'Erros' : 'Pares'}</small><b>${rel ? G.perdidas.length : G.pares.length}</b></div><div class="tile"><small>Sequência</small><b>${S.seq} ${S.seq === 1 ? 'dia' : 'dias'}</b></div></div>
      ${r.missao ? `<div class="nova mis-ok">${I.bau}<div><small class="mut">Missões do dia</small><b>${esc(r.missao)}</b></div></div>` : ''}
      ${r.medalhas.length ? `<div class="nova">${I.medalha(r.medalhas[0].cor)}<div><small class="mut">Nova conquista</small><b>${r.medalhas.map(m => esc(m.nome)).join(', ')}</b></div></div>` : ''}
      ${rel && G.perdidas.length ? `<div class="revista"><b>Para rever</b><ul>${G.perdidas.slice(0, 8).map(x => `<li>${esc(x.p)} <span>${esc(x.r)}</span></li>`).join('')}</ul><small class="mut">Elas foram para o seu caderno de erros.</small></div>` : ''}
      ${!rel ? `<div class="revista"><b>Os pares</b><ul>${G.pares.map(x => `<li>${esc(x.a)} <span>${esc(x.b)}</span></li>`).join('')}</ul></div>` : ''}</div>`;
    pe = `<div class="pfoot"><div class="in"><button class="btn ghost" data-acao="sair">Voltar</button><button class="btn" data-acao="${rel ? 'relampago' : 'memoria'}">Jogar de novo</button></div></div>`;
  } else if (rel) {
    const resta = Math.max(0, G.fim - Date.now()), it = G.qs[G.i % G.qs.length], q = it.q;
    if (!G.ordem) G.ordem = q.t === 'vf' ? [0, 1] : embaralha(q.o.map((_, i) => i));
    const ops = opcoes(q), f = G.flash;
    cab = `<div class="phead"><button class="x" data-acao="sair" aria-label="Sair">${I.fechar}</button><div class="pbar tbar"><i style="width:${resta / REL_MS * 100}%"></i></div><span class="stat"><b class="tseg">${Math.ceil(resta / 1000)} s</b></span></div>`;
    corpo = `<div class="rel-top"><span class="tag mut">${esc(it.curso)}</span><span class="rel-pts">${I.raio}${G.pts}</span></div>
      <h2 class="q ${q.t === 'lacuna' ? 'frase' : ''}">${q.t === 'lacuna' ? frase(q, f ? ops[f.cor] : '', f ? 'good' : '') : esc(q.p)}</h2>
      <div class="opts ${q.t === 'vf' ? 'vf' : q.t === 'lacuna' ? 'chips' : ''}">${G.ordem.map((oi, n) => `<button class="opt ${f ? (oi === f.cor ? 'good' : oi === f.oi ? 'wrong' : '') : ''}" data-rop="${oi}" ${f ? 'disabled' : ''}><kbd>${n + 1}</kbd><span>${esc(ops[oi])}</span></button>`).join('')}</div>`;
    pe = `<div class="pfoot"><div class="in"><span class="mut">Acerte o máximo que puder. Cada erro custa 2 segundos.</span><button class="btn ghost" data-acao="parar-jogo">Encerrar</button></div></div>`;
  } else {
    cab = `<div class="phead"><button class="x" data-acao="sair" aria-label="Sair">${I.fechar}</button><div class="pbar"><i style="width:${G.feitas.length / G.pares.length * 100}%"></i></div><span class="stat"><small class="mut">${G.jogadas} ${G.jogadas === 1 ? 'jogada' : 'jogadas'}</small></span></div>`;
    corpo = `<span class="tag">Memória</span><h2 class="q">Encontre os ${G.pares.length} pares</h2>
      <div class="mem">${G.cartas.map((c, i) => { const aberta = G.abertas.includes(i), feita = G.feitas.includes(c.k);
        return `<button class="carta ${aberta || feita ? 'vira' : ''} ${feita ? 'feita' : ''} ${c.lado}" style="--cc:${c.cor}" data-carta="${i}" aria-label="${aberta || feita ? esc(c.txt) : 'Carta virada'}" ${feita ? 'disabled' : ''}><span class="verso">?</span><span class="frente">${esc(c.txt)}</span></button>`; }).join('')}</div>`;
    pe = `<div class="pfoot"><div class="in"><span class="mut">Cada par junta um termo e o que ele significa. Até 9 jogadas: 3 estrelas.</span></div></div>`;
  }
  play.innerHTML = cab + `<div class="pbody"><div class="pin">${corpo}</div></div>` + pe;
  if (G.acabou) { const b = play.querySelector('.pfoot .btn:last-child'); if (b) b.focus({ preventScroll: true }); }
};
const reverAula = lid => {
  const x = CURSOS.flatMap(licoesDe).find(y => y.l.id === lid); if (!x) return;
  abrirPainel('Rever: ' + x.l.titulo, `<section class="gsec" style="--c:${x.c.cor}"><div class="gsec-aula">${telas(x.l).map(t => tela(t)).join('')}</div></section>`);
};

/* ---------- avisos, rotas e eventos ---------- */
let tAviso;
const aviso = (msg, ms) => {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; clearTimeout(tAviso); tAviso = setTimeout(() => t.remove(), ms || 4200);
};
const rota = () => {
  topo();
  const h = location.hash.slice(1);
  const c = h.startsWith('curso-') && CURSOS.find(x => 'curso-' + x.id === h);
  if (c) curso(c); else if (h === 'livros') estanteLivros(); else if (h === 'cursos') estanteCursos(); else if (h === 'videos') estanteVideos(); else inicio();
};
const ir = alvo => { if (location.hash.slice(1) === alvo) rota(); else location.hash = alvo; window.scrollTo(0, 0); };
let confirmaZerar = false;
const acoes = {
  sair: fechar, verificar, seguir,
  voltar: () => { if (L && L.ci > 0) { L.ci--; desenha(); } },
  ouvir: b => L && falar(telaTexto(L.cartoes[L.ci]), b),
  explicar, treino: () => { limpa(); treino(); },
  relampago, memoria, 'parar-jogo': terminaJogo,
  desafio: () => desafio(null),
  ajustes, 'fechar-painel': fecharPainel,
  som: () => { S.som = !S.som; salvar(); ajustes(); },
  copiar: () => { const t = $('#bk-out'); navigator.clipboard.writeText(t.value).then(() => aviso('Código copiado.'), () => { t.select(); aviso('Selecionei o código: copie com Ctrl+C.'); }); },
  importar: () => {
    try {
      const r = JSON.parse(decodeURIComponent(escape(atob($('#bk-in').value.trim()))));
      if (typeof r.xp !== 'number' || typeof r.licoes !== 'object') throw 0;
      S = Object.assign(padrao(), r); salvar(); fecharPainel(); rota(); aviso('Progresso restaurado.');
    } catch (e) { aviso('Esse código não parece uma cópia de segurança válida.'); }
  },
  zerar: b => {
    if (!confirmaZerar) { confirmaZerar = true; b.textContent = 'Toque de novo para confirmar'; setTimeout(() => { confirmaZerar = false; }, 4000); return; }
    confirmaZerar = false; const som0 = S.som; S = padrao(); S.som = som0; salvar(); fecharPainel(); rota(); aviso('Progresso apagado. Bom recomeço!');
  }
};
document.addEventListener('click', e => {
  if (e.target === sheet) return fecharPainel();
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) { if (L || G) limpa(); fecharPainel(); return ir(b.dataset.go); }
  if (b.dataset.licao) { const [cid, lid] = b.dataset.licao.split('|'); return iniciar(cid, lid); }
  if (b.dataset.desafio) { if (L || G) fechar(); return desafio(b.dataset.desafio); }
  if (b.dataset.prova) { limpa(); const [cid, ui] = b.dataset.prova.split('|'); return prova(cid, ui); }
  if (b.dataset.pular) { const u = document.getElementById('u-' + b.dataset.pular); if (u) u.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
  if (b.dataset.guia) { const [cid, ui] = b.dataset.guia.split('|'); return guia(cid, ui); }
  if (b.dataset.falar) { const p = CURSOS.flatMap(licoesDe).find(x => x.l.id === b.dataset.falar); return p && falar(p.l.titulo + '. ' + telas(p.l).map(telaTexto).join(' '), b); }
  if (b.dataset.par && L) return tocaPar(b.dataset.par);
  if (b.dataset.ord && L) return tocaOrdem(b.dataset.ord);
  if (b.dataset.chk !== undefined && L && L.fase === 'cartao' && L.chk[L.ci] === undefined) { const k = L.cartoes[L.ci].check, i = +b.dataset.chk; L.chk[L.ci] = i; som(i === k.c ? 'ok' : 'erro'); return desenha(); }
  if (b.dataset.mj !== undefined && L && L.fase === 'cartao') return mjToca(b.dataset.mj);
  if (b.dataset.rever) return reverAula(b.dataset.rever);
  if (b.dataset.rop !== undefined) return relResponde(+b.dataset.rop);
  if (b.dataset.carta !== undefined) return memToca(+b.dataset.carta);
  if (b.dataset.op !== undefined && L && !L.resp) { L.escolha = +b.dataset.op; return desenha(); }
  const f = acoes[b.dataset.acao]; if (f) f(b);
});
document.addEventListener('keydown', e => {
  if (!sheet.hidden) { if (e.key === 'Escape') fecharPainel(); return; }
  if (G) {
    if (e.key === 'Escape') return fechar();
    if (G.jogo === 'rel' && !G.acabou && /^[1-4]$/.test(e.key)) { const b = play.querySelectorAll('.opt[data-rop]')[+e.key - 1]; if (b && !b.disabled) relResponde(+b.dataset.rop); }
    return;
  }
  if (!L) return;
  if (e.target.closest && e.target.closest('textarea')) return;
  if (e.key === 'Escape') return fechar();
  if (L.fase === 'q' && !L.resp && /^[1-9]$/.test(e.key)) {
    const b = play.querySelectorAll('.opt[data-op]')[+e.key - 1]; if (b) { L.escolha = +b.dataset.op; desenha(); }
    const o = play.querySelectorAll('[data-ord^="p"]')[+e.key - 1]; if (o) tocaOrdem(o.dataset.ord);
  }
  if (L.fase === 'cartao' && /^[1-2]$/.test(e.key)) { const b = play.querySelectorAll('[data-chk]')[+e.key - 1]; if (b) b.click(); }
  if (e.key === 'Enter') {
    if (e.target.closest && e.target.closest('button') && e.target.closest('.pfoot')) return; /* o próprio botão responde */
    e.preventDefault();
    if (L.fase === 'q' && !L.resp) verificar(); else if (L.fase === 'fim' || L.fase === 'falhou') fechar(); else seguir();
  }
});
window.addEventListener('hashchange', () => { if (L || G) limpa(); fecharPainel(); rota(); });
let tRes;
window.addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(() => { if (document.querySelector('.trail')) trilhos(); }, 120); });

const start = d => { carregar(d); checaMedalhas(); gravarLocal(); rota(); setInterval(() => { if (!L && !G) topo(); }, 60000); };
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
