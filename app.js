/* BibleBrain — motor da biblioteca gamificada.
   Os cursos ficam em cursos/*.js e se registram em window.CURSOS. */
{
const CURSOS = window.CURSOS || [];
const KEY = 'bb_estado_v1';
const MAX_COR = 5;               // corações
const REGEN_MS = 20 * 60 * 1000; // 1 coração a cada 20 min
const META = 30;                 // meta diária de XP
const XP_ACERTO = 10, XP_FIM = 20, XP_PERFEITA = 10;

const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dia = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const hoje = () => dia(new Date());
const ontem = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dia(d); };
const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- ícones (SVG desenhados à mão) ---------- */
const I = {
  coluna: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9 16 3l11 6zM7 12h18M9 12v13M14 12v13M18 12v13M23 12v13M5 28h22"/></svg>',
  celula: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><ellipse cx="16" cy="16" rx="13" ry="11"/><circle cx="18" cy="15" r="4.5"/><path d="M8 11c2 1 3 3 2 5M9 22c2-1 4 0 5 1"/></svg>',
  pendulo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 4h24M16 4l6 17"/><circle cx="23" cy="24" r="4.5"/><path d="M16 4 9 20" stroke-dasharray="2 3" opacity=".6"/></svg>',
  pi: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M5 10c2-3 4-3 7-3h15M12 7c0 9-2 15-5 19M21 7c-1 8 0 14 3 18 1 1 3 1 4-1"/></svg>',
  frasco: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3h8M13 3v9L5 26a2 2 0 0 0 2 3h18a2 2 0 0 0 2-3l-8-14V3M9 20h14"/></svg>',
  planeta: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="16" cy="16" r="8"/><path d="M8.5 13C3 15 1.5 18 3 20c2 2.5 11 1 18-3s11-9 9-11.5c-1-1.3-3.5-1.3-6.5-.5"/></svg>',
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
  medalha: c => `<svg viewBox="0 0 40 40"><path d="M13 2h6l-3 12h-6zM21 2h6l3 12h-6z" fill="${c}" opacity=".55"/><circle cx="20" cy="25" r="12" fill="${c}"/><circle cx="20" cy="25" r="8" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/></svg>`
};

/* ---------- estado ---------- */
const padrao = () => ({ xp: 0, coracoes: MAX_COR, cTs: Date.now(), seq: 0, ultimoDia: null, diaXp: {}, licoes: {}, conquistas: [] });
let S = padrao();
const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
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

/* ---------- estrutura dos cursos ---------- */
const licoesDe = c => c.unidades.flatMap((u, ui) => u.licoes.map((l, li) => ({ c, u, ui, l, li })));
const feita = l => !!S.licoes[l.id];
const progresso = c => { const t = licoesDe(c); return t.length ? t.filter(x => feita(x.l)).length / t.length : 0; };
const proxima = c => licoesDe(c).find(x => !feita(x.l));
const liberada = (c, id) => { const t = licoesDe(c); const i = t.findIndex(x => x.l.id === id); return i === 0 || (i > 0 && feita(t[i - 1].l)); };

/* ---------- conquistas ---------- */
const MEDALHAS = [
  { id: 'primeira', nome: 'Primeiro passo', desc: 'Conclua uma lição', cor: '#1fa45a', ok: () => Object.keys(S.licoes).length >= 1 },
  { id: 'perfeita', nome: 'Sem erros', desc: 'Uma lição sem errar', cor: '#ffb400', ok: () => Object.values(S.licoes).some(x => x.estrelas === 3) },
  { id: 'seq3', nome: 'Constância', desc: '3 dias seguidos', cor: '#ff6a1a', ok: () => S.seq >= 3 },
  { id: 'seq7', nome: 'Semana cheia', desc: '7 dias seguidos', cor: '#e5484d', ok: () => S.seq >= 7 },
  { id: 'xp100', nome: 'Centena', desc: 'Junte 100 XP', cor: '#1d6fe0', ok: () => S.xp >= 100 },
  { id: 'xp500', nome: 'Erudito', desc: 'Junte 500 XP', cor: '#7b4bd6', ok: () => S.xp >= 500 },
  { id: 'curioso', nome: 'Curioso', desc: 'Estude 3 matérias', cor: '#0aa5a5', ok: () => CURSOS.filter(c => licoesDe(c).some(x => feita(x.l))).length >= 3 },
  { id: 'unidade', nome: 'Capítulo fechado', desc: 'Termine uma unidade', cor: '#c98a12', ok: () => CURSOS.some(c => c.unidades.some(u => u.licoes.length && u.licoes.every(feita))) },
  { id: 'polimata', nome: 'Polímata', desc: 'Estude as 7 matérias', cor: '#232a6e', ok: () => CURSOS.every(c => licoesDe(c).some(x => feita(x.l))) }
];
const checaMedalhas = () => {
  const novas = MEDALHAS.filter(m => !S.conquistas.includes(m.id) && m.ok());
  novas.forEach(m => S.conquistas.push(m.id));
  return novas;
};

/* ---------- barra superior ---------- */
const topo = () => {
  regen();
  const sq = seqAtual(), n = nivel();
  $('#topbar').innerHTML = `<button class="brand" data-go="inicio">BibleBrain</button>
    <span class="stat" title="Sequência de dias">${sq ? I.chama : I.chamaOff}${sq}</span>
    <span class="stat" title="XP total">${I.xp}${S.xp}</span>
    <span class="stat" title="Corações">${I.cor}${S.coracoes}</span>
    <span class="stat lvl" title="Nível">Nível ${n}</span>`;
};

/* ---------- tela inicial: a estante ---------- */
const anel = (v, max) => {
  const r = 40, c = 2 * Math.PI * r, p = Math.min(1, v / max);
  return `<svg class="ring" viewBox="0 0 96 96"><circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--line)" stroke-width="10"/>
    <circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--gold)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 48 48)"/>
    <text x="48" y="54" text-anchor="middle" font-weight="900" font-size="18" fill="currentColor">${Math.min(v, max)}/${max}</text></svg>`;
};
const inicio = () => {
  const alturas = [240, 214, 252, 226, 244, 206, 232];
  const livros = CURSOS.map((c, i) => {
    const p = progresso(c);
    return `<button class="book" style="--c:${c.cor};height:${alturas[i % 7]}px" data-go="curso-${c.id}" aria-label="${esc(c.nome)}, ${Math.round(p * 100)}% concluído">
      <span class="fill" style="height:${p * 100}%"></span><span class="bands"></span>
      ${I[c.icone] || I.livro}<span class="name">${esc(c.nome)}</span><span class="pct">${Math.round(p * 100)}%</span></button>`;
  }).join('');
  const recente = Object.entries(S.licoes).sort((a, b) => (b[1].em || 0) - (a[1].em || 0))[0];
  let alvo = null;
  if (recente) { const c = CURSOS.find(c => licoesDe(c).some(x => x.l.id === recente[0])); if (c) alvo = proxima(c) ? c : null; }
  alvo = alvo || CURSOS.find(c => proxima(c)) || CURSOS[0];
  const nx = alvo && proxima(alvo);
  const xpHoje = S.diaXp[hoje()] || 0, n = nivel();
  $('#view').innerHTML = `<div class="wrap">
    <div class="hero"><div><h1>Sua biblioteca</h1><p>Escolha um livro da estante. Cada matéria é um curso em trilha, com lições de 3 a 5 minutos.</p></div>
      <div class="stat lvl" style="display:flex">Nível ${n} · faltam ${xpNivel(n + 1) - S.xp} XP</div></div>
    <div class="shelf">${livros}</div>
    <div class="grid2">
      <div class="panel next" style="--c:${alvo.cor}"><div class="ico">${I[alvo.icone] || I.livro}</div>
        <div style="flex:1"><small style="color:var(--mut)">${S.xp ? 'Continue de onde parou' : 'Comece por aqui'}</small>
        <h2>${nx ? esc(nx.l.titulo) : 'Curso concluído'}</h2><p>${esc(alvo.nome)}${nx ? ' · ' + esc(nx.u.titulo) : ''}</p></div>
        ${nx ? `<button class="btn" data-licao="${alvo.id}|${nx.l.id}">Começar</button>` : `<button class="btn" data-go="curso-${alvo.id}">Abrir</button>`}</div>
      <div class="panel goal">${anel(xpHoje, META)}<div><h2>Meta diária</h2><p style="margin:4px 0 0;color:var(--mut)">${xpHoje >= META ? 'Meta batida hoje. Bom trabalho.' : `Faça ${META} XP hoje para manter o ritmo. Uma lição vale cerca de 70 XP.`}</p></div></div>
    </div>
    <h2>Conquistas</h2>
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
      const est = ok ? S.licoes[l.id].estrelas : 0;
      return `<div class="node ${lib ? '' : 'lock'} ${cur ? 'cur' : ''}" style="transform:translateX(${dx}px)">
        <button ${lib ? `data-licao="${c.id}|${l.id}"` : 'disabled'} aria-label="${esc(l.titulo)}${ok ? ', concluída' : lib ? '' : ', bloqueada'}">${ok ? I.check : lib ? I.estrela.replace('#ffb400', '#fff') : I.cadeado}</button>
        ${ok ? `<div class="stars">${[1, 2, 3].map(i => i <= est ? I.estrela : I.estrelaOff).join('')}</div>` : ''}
        <span>${esc(l.titulo)}</span></div>`;
    }).join('');
    return `<div class="unit"><small>Unidade ${ui + 1}</small><h2>${esc(u.titulo)}</h2></div>${nos}`;
  }).join('');
  $('#view').innerHTML = `<div class="band" style="--c:${c.cor}"><div class="wrap">
      <button class="back" data-go="inicio">← Estante</button>
      <h1>${esc(c.nome)}</h1><p>${esc(c.descricao)}</p>
      <div class="bar"><i style="width:${p * 100}%"></i></div>
      <p style="font-size:14px">${t.filter(x => feita(x.l)).length} de ${t.length} lições disponíveis concluídas</p></div></div>
    <div class="wrap" style="--c:${c.cor}"><div class="path">${und}</div></div>`;
};

/* ---------- lição ---------- */
let L = null;
const play = $('#play');
const iniciar = (cid, lid) => {
  regen();
  const c = CURSOS.find(x => x.id === cid); if (!c) return;
  const it = licoesDe(c).find(x => x.l.id === lid); if (!it || !liberada(c, lid)) return;
  const revisao = feita(it.l);
  if (!revisao && S.coracoes <= 0) { aviso('Sem corações. Revise uma lição já concluída para ganhar 1, ou espere: volta 1 a cada 20 minutos.'); return; }
  L = { c, it, revisao, fase: it.l.cartoes && it.l.cartoes.length ? 'cartao' : 'q', ci: 0, fila: embaralha(it.l.questoes.map((_, i) => i)), total: it.l.questoes.length, erros: 0, acertos: 0, escolha: null, resp: null, ordem: {} };
  play.hidden = false; play.style.setProperty('--c', c.cor); document.body.style.overflow = 'hidden';
  desenha();
};
const fechar = () => { L = null; play.hidden = true; document.body.style.overflow = ''; rota(); };
const opcoes = q => q.t === 'vf' ? ['Verdadeiro', 'Falso'] : q.o;
const correta = q => q.t === 'vf' ? (q.c ? 0 : 1) : q.c;
const desenha = () => {
  if (!L) return;
  const { c, it } = L, l = it.l;
  const nCart = (l.cartoes || []).length;
  const passos = nCart + L.total;
  const feitos = L.fase === 'cartao' ? L.ci : L.fase === 'fim' || L.fase === 'falhou' ? passos : nCart + (L.total - L.fila.length);
  const cab = `<div class="phead"><button class="x" data-acao="sair" aria-label="Sair da lição">${I.fechar}</button>
    <div class="pbar"><i style="width:${feitos / passos * 100}%"></i></div>
    <span class="stat">${L.revisao ? '<small style="color:var(--mut)">Revisão</small>' : I.cor + S.coracoes}</span></div>`;
  let corpo = '', pe = '';
  if (L.fase === 'cartao') {
    corpo = `<span class="tag">${esc(it.u.titulo)} · aprenda</span><h2 class="q">${esc(l.titulo)}</h2><div class="card">${l.cartoes[L.ci]}</div>`;
    pe = `<div class="pfoot"><div class="in"><span style="color:var(--mut)">Cartão ${L.ci + 1} de ${nCart}</span><button class="btn" data-acao="seguir">Continuar</button></div></div>`;
  } else if (L.fase === 'q') {
    const qi = L.fila[0], q = l.questoes[qi];
    if (!L.ordem[qi]) L.ordem[qi] = q.t === 'vf' ? [0, 1] : embaralha(q.o.map((_, i) => i));
    const ops = opcoes(q), cor = correta(q);
    corpo = `<span class="tag">${q.t === 'vf' ? 'Verdadeiro ou falso?' : 'Escolha a resposta certa'}</span><h2 class="q">${esc(q.p)}</h2>
      <div class="opts">${L.ordem[qi].map((oi, n) => {
        let cls = '';
        if (L.resp) cls = oi === cor ? 'good' : oi === L.escolha ? 'wrong' : '';
        else if (oi === L.escolha) cls = 'sel';
        return `<button class="opt ${cls}" data-op="${oi}" ${L.resp ? 'disabled' : ''}><kbd>${n + 1}</kbd><span>${esc(ops[oi])}</span></button>`;
      }).join('')}</div>`;
    if (!L.resp) pe = `<div class="pfoot"><div class="in"><span></span><button class="btn" data-acao="verificar" ${L.escolha === null ? 'disabled' : ''}>Verificar</button></div></div>`;
    else {
      const ok = L.resp === 'ok';
      pe = `<div class="pfoot ${ok ? 'ok' : 'bad'}"><div class="in"><div class="fb"><b>${ok ? 'Isso mesmo!' : 'Resposta certa: ' + esc(ops[cor])}</b>${q.e ? `<p>${esc(q.e)}</p>` : ''}</div><button class="btn" data-acao="seguir">Continuar</button></div></div>`;
    }
  } else if (L.fase === 'fim') {
    const r = L.res;
    corpo = `<div class="done"><div class="big">${r.estrelas === 3 ? I.medalha('#ffb400') : I.medalha(c.cor)}</div><h1>Lição concluída!</h1>
      <div class="stars" style="justify-content:center;margin-top:10px">${[1, 2, 3].map(i => i <= r.estrelas ? I.estrela : I.estrelaOff).join('').replace(/<svg /g, '<svg style="width:34px;height:34px" ')}</div>
      <div class="tiles"><div class="tile"><small>XP ganho</small><b>+${r.xp}</b></div><div class="tile"><small>Precisão</small><b>${r.prec}%</b></div><div class="tile"><small>Sequência</small><b>${S.seq} ${S.seq === 1 ? 'dia' : 'dias'}</b></div></div>
      ${r.medalhas.length ? `<p>Nova conquista: <b>${r.medalhas.map(m => esc(m.nome)).join(', ')}</b></p>` : ''}
      ${L.revisao ? '<p style="color:var(--mut)">Revisão concluída: +1 coração.</p>' : ''}</div>`;
    const nx = proxima(c);
    pe = `<div class="pfoot"><div class="in"><button class="btn ghost" data-acao="sair">Voltar à trilha</button>${nx ? `<button class="btn" data-licao="${c.id}|${nx.l.id}">Próxima lição</button>` : ''}</div></div>`;
  } else if (L.fase === 'falhou') {
    corpo = `<div class="done"><div class="big" style="color:var(--mut)">${I.corOff.replace('<svg ', '<svg style="width:120px;height:120px" ')}</div><h1>Acabaram os corações</h1>
      <p style="color:var(--mut)">Errar faz parte. Revise uma lição já concluída para ganhar 1 coração, ou volte em 20 minutos.</p></div>`;
    pe = `<div class="pfoot"><div class="in"><span></span><button class="btn" data-acao="sair">Voltar à trilha</button></div></div>`;
  }
  play.innerHTML = cab + `<div class="pbody"><div class="pin">${corpo}</div></div>` + pe;
  const foco = play.querySelector('.pfoot .btn:not([disabled])') || play.querySelector('.opt');
  if (foco && L.fase !== 'q') foco.focus({ preventScroll: true });
};
const verificar = () => {
  if (!L || L.fase !== 'q' || L.resp || L.escolha === null) return;
  const q = L.it.l.questoes[L.fila[0]];
  if (L.escolha === correta(q)) { L.resp = 'ok'; L.acertos++; }
  else { L.resp = 'erro'; L.erros++; if (!L.revisao) { regen(); S.coracoes = Math.max(0, S.coracoes - 1); salvar(); } }
  desenha();
};
const seguir = () => {
  if (!L) return;
  if (L.fase === 'cartao') { L.ci++; if (L.ci >= L.it.l.cartoes.length) L.fase = 'q'; return desenha(); }
  if (L.fase !== 'q' || !L.resp) return;
  const qi = L.fila.shift();
  if (L.resp === 'erro') L.fila.push(qi);
  L.resp = null; L.escolha = null;
  if (!L.revisao && S.coracoes <= 0 && L.fila.length) { L.fase = 'falhou'; topo(); return desenha(); }
  if (!L.fila.length) concluir();
  desenha();
};
const concluir = () => {
  const l = L.it.l;
  const estrelas = L.erros === 0 ? 3 : L.erros <= 2 ? 2 : 1;
  const xp = L.total * XP_ACERTO + XP_FIM + (L.erros === 0 ? XP_PERFEITA : 0);
  const ganho = L.revisao ? Math.round(xp / 2) : xp;
  S.xp += ganho;
  const d = hoje();
  S.diaXp[d] = (S.diaXp[d] || 0) + ganho;
  if (S.ultimoDia !== d) { S.seq = S.ultimoDia === ontem() ? S.seq + 1 : 1; S.ultimoDia = d; }
  const ant = S.licoes[l.id];
  S.licoes[l.id] = { estrelas: Math.max(estrelas, ant ? ant.estrelas : 0), vezes: (ant ? ant.vezes : 0) + 1, em: Date.now() };
  if (L.revisao) S.coracoes = Math.min(MAX_COR, S.coracoes + 1);
  const medalhas = checaMedalhas();
  salvar(); topo();
  L.fase = 'fim';
  L.res = { estrelas, xp: ganho, prec: Math.round(L.total / (L.total + L.erros) * 100), medalhas };
};

/* ---------- avisos, rotas e eventos ---------- */
let tAviso;
const aviso = msg => {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; clearTimeout(tAviso); tAviso = setTimeout(() => t.remove(), 4200);
};
const rota = () => {
  topo();
  const h = location.hash.slice(1);
  const c = h.startsWith('curso-') && CURSOS.find(x => 'curso-' + x.id === h);
  if (c) curso(c); else inicio();
};
const ir = alvo => { if (location.hash.slice(1) === alvo) rota(); else location.hash = alvo; window.scrollTo(0, 0); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) { if (L) fechar(); return ir(b.dataset.go); }
  if (b.dataset.licao) { const [cid, lid] = b.dataset.licao.split('|'); return iniciar(cid, lid); }
  if (b.dataset.op !== undefined && L && !L.resp) { L.escolha = +b.dataset.op; return desenha(); }
  const a = b.dataset.acao;
  if (a === 'sair') fechar(); else if (a === 'verificar') verificar(); else if (a === 'seguir') seguir();
});
document.addEventListener('keydown', e => {
  if (!L) return;
  if (e.key === 'Escape') return fechar();
  if (L.fase === 'q' && !L.resp && /^[1-4]$/.test(e.key)) { const b = play.querySelectorAll('.opt')[+e.key - 1]; if (b) { L.escolha = +b.dataset.op; desenha(); } }
  if (e.key === 'Enter') { e.preventDefault(); if (L.fase === 'q' && !L.resp) verificar(); else if (L.fase === 'fim' || L.fase === 'falhou') fechar(); else seguir(); }
});
window.addEventListener('hashchange', () => { if (L) { L = null; play.hidden = true; document.body.style.overflow = ''; } rota(); });

const start = d => { carregar(d); checaMedalhas(); salvar(); rota(); setInterval(topo, 60000); };
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
