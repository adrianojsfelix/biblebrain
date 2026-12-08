/* Aulas ilustradas de Química: unidades 2 a 4 (ligações, reações, ácidos e bases). */
(() => {
  // cores fixas dos átomos (iguais no modo claro e escuro): fundo, texto, contorno
  const COR = { H: ['#f4f4f6', '#222', '#8a8a96'], O: ['#e5484d', '#fff'], C: ['#3a3a46', '#fff', '#8a8a96'], N: ['#3b82f6', '#fff'], Na: ['#7b4bd6', '#fff'], Cl: ['#1f9d55', '#fff'], Mg: ['#c98a5a', '#fff'] };
  const at = (x, y, e, r = 16, rot = '') => { const c = COR[e]; return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c[0]}"${c[2] ? ` stroke="${c[2]}" stroke-width="1.5"` : ''}/><text x="${x}" y="${y + (r < 13 ? 4 : 5)}" text-anchor="middle" style="fill:${c[1]};font-size:${r < 13 ? 10 : 13}px">${rot || e}</text>`; };
  const lig = (x1, y1, x2, y2, n = 1) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), px = -dy / L * 5, py = dx / L * 5; let s = ''; for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2; s += `<path d="M${x1 + px * k} ${y1 + py * k}L${x2 + px * k} ${y2 + py * k}" stroke="#8a8a96" stroke-width="3"/>`; } return s; };
  const seta = (x, y, w = 36) => `<path d="M${x} ${y}h${w}m-8-7 8 7-8 7" class="s" stroke-width="2.5"/>`;
  const grade = (x, y, n, cols, t, cl) => { let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${x + (i % cols) * (t + 1)}" y="${y + Math.floor(i / cols) * (t + 1)}" width="${t}" height="${t}" rx="1.5" class="${cl}"/>`; return s; };
  const tubo = (x, y, h, cor, rot) => `<path d="M${x} ${y}v${h}a14 14 0 0 0 28 0v-${h}" class="so" stroke="var(--ink)" stroke-width="2"/><path d="M${x + 2} ${y + h * .35}v${h * .65}a12 12 0 0 0 24 0v-${h * .65}z" style="fill:${cor}"/>` + (rot ? `<text x="${x + 14}" y="${y + h + 34}" text-anchor="middle" font-size="11">${rot}</text>` : '');

  Object.assign(window.FIG = window.FIG || {}, {
    'octeto': `<svg viewBox="0 0 400 210" role="img" aria-label="O sódio tem 1 elétron na última camada e o cloro tem 7: o sódio cede seu elétron ao cloro, e os dois ficam com camadas completas, como íons Na mais e Cl menos">
      <text x="200" y="22" text-anchor="middle" class="c">octeto: 8 elétrons na última camada</text>
      <circle cx="90" cy="105" r="46" class="sm"/><circle cx="290" cy="105" r="46" class="sm"/>
      ${at(90, 105, 'Na', 24)}${at(290, 105, 'Cl', 24)}
      <circle cx="122" cy="72" r="7" class="ouro"/>
      <g fill="var(--ink)"><circle cx="336" cy="105" r="6"/><circle cx="322.5" cy="72.5" r="6"/><circle cx="290" cy="59" r="6"/><circle cx="257.5" cy="72.5" r="6"/><circle cx="257.5" cy="137.5" r="6"/><circle cx="290" cy="151" r="6"/><circle cx="322.5" cy="137.5" r="6"/></g>
      <circle cx="244" cy="105" r="7" class="sa" stroke-dasharray="3 2" stroke-width="2"/>
      <path d="M130 66Q190 30 238 94" class="sa" stroke-width="2.5"/><path d="M228 90l10 6 2-12" class="sa" stroke-width="2.5"/>
      <text x="90" y="178" text-anchor="middle" font-weight="800">perde 1 e⁻</text><text x="90" y="196" text-anchor="middle" class="c">Na⁺ (cátion)</text>
      <text x="290" y="178" text-anchor="middle" font-weight="800">ganha 1 e⁻</text><text x="290" y="196" text-anchor="middle" class="c">Cl⁻ (ânion)</text></svg>`,
    'reticulo': `<svg viewBox="0 0 400 190" role="img" aria-label="No sal de cozinha, íons de sódio positivos e de cloro negativos se alternam num retículo cristalino, presos pela atração elétrica">
      ${[0, 1, 2, 3].map(j => [0, 1, 2, 3, 4].map(i => ((i + j) % 2 ? at(36 + i * 36, 36 + j * 38, 'Na', 11, '+') : at(36 + i * 36, 36 + j * 38, 'Cl', 16, '−'))).join('')).join('')}
      ${at(236, 40, 'Na', 11, '+')}<text x="254" y="44" font-size="13">Na⁺ cátion</text>
      ${at(236, 76, 'Cl', 16, '−')}<text x="258" y="81" font-size="13">Cl⁻ ânion</text>
      <text x="222" y="118" class="m">opostos se atraem</text><text x="222" y="140" class="c">sólido: não conduz</text><text x="222" y="158" class="m">fundido ou dissolvido</text><text x="222" y="174" class="m">em água: conduz</text></svg>`,
    'agua-covalente': `<svg viewBox="0 0 400 200" role="img" aria-label="Na molécula de água, o oxigênio compartilha um par de elétrons com cada hidrogênio: duas ligações covalentes">
      <circle cx="200" cy="96" r="44" class="a3"/><circle cx="132" cy="146" r="30" class="a3"/><circle cx="268" cy="146" r="30" class="a3"/>
      ${at(200, 96, 'O', 28)}${at(132, 146, 'H', 20)}${at(268, 146, 'H', 20)}
      <g class="ouro"><circle cx="160" cy="118" r="5"/><circle cx="170" cy="128" r="5"/><circle cx="240" cy="118" r="5"/><circle cx="230" cy="128" r="5"/></g>
      <path d="M150 112L104 70" class="sm"/><text x="100" y="60" text-anchor="middle" class="c">par compartilhado</text>
      <text x="320" y="70" class="m">entre ametais</text><text x="320" y="86" class="m">e hidrogênio</text>
      <text x="200" y="194" text-anchor="middle">H₂O: duas ligações covalentes</text></svg>`,
    'ligacoes-123': `<svg viewBox="0 0 400 215" role="img" aria-label="Ligações covalentes simples no H2, dupla no O2, tripla no N2, e duas duplas no CO2">
      ${lig(50, 30, 96, 30)}${at(50, 30, 'H', 14)}${at(96, 30, 'H', 14)}
      ${lig(50, 82, 100, 82, 2)}${at(50, 82, 'O')}${at(100, 82, 'O')}
      ${lig(50, 134, 100, 134, 3)}${at(50, 134, 'N')}${at(100, 134, 'N')}
      ${lig(40, 186, 90, 186, 2)}${lig(90, 186, 140, 186, 2)}${at(40, 186, 'O')}${at(90, 186, 'C')}${at(140, 186, 'O')}
      <g font-weight="800"><text x="170" y="35">H₂</text><text x="170" y="87">O₂</text><text x="170" y="139">N₂</text><text x="170" y="191">CO₂</text></g>
      <text x="216" y="35" class="c">simples: 1 par</text><text x="216" y="87" class="c">dupla: 2 pares</text><text x="216" y="139" class="c">tripla: 3 pares</text><text x="216" y="191" class="c">duas duplas</text></svg>`,
    'mar-eletrons': `<svg viewBox="0 0 400 190" role="img" aria-label="Ligação metálica: cátions fixos mergulhados num mar de elétrons livres, que conduzem calor e eletricidade">
      <rect x="14" y="14" width="230" height="160" rx="14" class="a3"/>
      ${[0, 1, 2].map(j => [0, 1, 2, 3, 4].map(i => `<circle cx="${40 + i * 45}" cy="${44 + j * 50}" r="15" class="a"/><text x="${40 + i * 45}" y="${50 + j * 50}" text-anchor="middle" class="w">+</text>`).join('')).join('')}
      <g class="ouro">${[[62, 30], [108, 68], [150, 24], [196, 70], [228, 40], [24, 74], [84, 112], [128, 104], [174, 118], [222, 112], [40, 160], [104, 160], [150, 150], [196, 160], [62, 132], [232, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
      <text x="260" y="44" class="c">cátions fixos</text><text x="260" y="70" class="c">elétrons livres</text>
      <text x="260" y="104" class="m">conduzem calor</text><text x="260" y="120" class="m">e eletricidade;</text><text x="260" y="136" class="m">metais são</text><text x="260" y="152" class="m">maleáveis</text></svg>`,
    'agua-oleo': `<svg viewBox="0 0 400 210" role="img" aria-label="A água é polar, com o lado do oxigênio mais negativo; o óleo é apolar e por isso não se mistura com ela, ficando por cima">
      ${lig(80, 90, 44, 124)}${lig(80, 90, 116, 124)}${at(80, 90, 'O', 24)}${at(44, 124, 'H', 15)}${at(116, 124, 'H', 15)}
      <text x="80" y="54" text-anchor="middle" class="c">δ−</text><text x="20" y="150" class="c">δ+</text><text x="126" y="156" class="c">δ+</text>
      <text x="80" y="190" text-anchor="middle" font-weight="800">água: polar</text>
      <path d="M220 30v150a14 14 0 0 0 14 14h112a14 14 0 0 0 14-14V30" class="s" stroke-width="3"/>
      <rect x="223" y="60" width="134" height="40" style="fill:#f2c94c" opacity=".85"/><path d="M223 100h134v80a12 12 0 0 1-12 12H235a12 12 0 0 1-12-12z" class="agua" opacity=".7"/>
      <text x="290" y="85" text-anchor="middle" style="fill:#5a4500">óleo (apolar)</text><text x="290" y="150" text-anchor="middle" style="fill:#0b3b5a">água (polar)</text>
      <text x="200" y="22" text-anchor="middle" class="m">semelhante dissolve semelhante</text></svg>`,
    'lavoisier': `<svg viewBox="0 0 400 210" role="img" aria-label="Lei de Lavoisier: num frasco fechado, a massa antes e depois da reação é a mesma, 10 gramas">
      <g><path d="M78 40h24v34l30 56H48l30-56z" class="so" stroke="var(--ink)" stroke-width="2.5"/><rect x="74" y="30" width="32" height="12" rx="3" class="mu"/><path d="M56 116l14-26h40l14 26z" fill="#3b82f6" opacity=".7"/></g>
      <g><path d="M298 40h24v34l30 56h-84l30-56z" class="so" stroke="var(--ink)" stroke-width="2.5"/><rect x="294" y="30" width="32" height="12" rx="3" class="mu"/><path d="M276 116l14-26h40l14 26z" fill="#e5484d" opacity=".7"/>
      <g class="bg" stroke="var(--ink)"><circle cx="306" cy="68" r="4"/><circle cx="316" cy="56" r="3"/><circle cx="302" cy="50" r="3"/></g></g>
      <rect x="40" y="134" width="100" height="26" rx="6" style="fill:#1c1c24"/><rect x="260" y="134" width="100" height="26" rx="6" style="fill:#1c1c24"/>
      <text x="90" y="152" text-anchor="middle" style="fill:#7CFFB2;font-family:monospace">10,0 g</text><text x="310" y="152" text-anchor="middle" style="fill:#7CFFB2;font-family:monospace">10,0 g</text>
      ${seta(170, 90, 56)}<text x="198" y="76" text-anchor="middle" class="m">reação</text>
      <text x="90" y="182" text-anchor="middle">reagentes</text><text x="310" y="182" text-anchor="middle">produtos</text>
      <text x="200" y="204" text-anchor="middle" class="c">nada se cria, nada se perde, tudo se transforma</text></svg>`,
    'sinais-reacao': `<svg viewBox="0 0 400 200" role="img" aria-label="Sinais de reação química: liberação de gás, mudança de cor, calor ou luz e formação de um sólido, o precipitado">
      ${tubo(40, 40, 70, '#5aa9e6', '')}<g class="bg" stroke="var(--ink)"><circle cx="50" cy="92" r="4"/><circle cx="60" cy="78" r="3"/><circle cx="52" cy="62" r="3"/><circle cx="58" cy="46" r="2.5"/></g>
      ${tubo(130, 40, 70, '#3b82f6', '')}${seta(164, 90, 24)}${tubo(196, 40, 70, '#e86aa8', '')}
      <path d="M300 128q-26-24-6-56q4 18 14 18q-2-22 14-36q-4 30 12 44q12 24-8 30z" class="fogo"/>
      ${tubo(350, 40, 70, '#cde8f7', '')}<path d="M352 112h24v8a12 12 0 0 1-24 0z" class="mu"/>
      <g text-anchor="middle"><text x="54" y="162">gás</text><text x="180" y="162">cor</text><text x="306" y="162">calor/luz</text><text x="364" y="162" font-size="11">sólido</text></g>
      <text x="200" y="190" text-anchor="middle" class="m">ferver ou derreter não conta: é transformação física</text></svg>`,
    'balanceamento': `<svg viewBox="0 0 400 200" role="img" aria-label="Equação balanceada: 2 H2 mais O2 dão 2 H2O; dos dois lados há 4 átomos de hidrogênio e 2 de oxigênio">
      ${lig(30, 50, 56, 50)}${at(30, 50, 'H', 12)}${at(56, 50, 'H', 12)}${lig(30, 96, 56, 96)}${at(30, 96, 'H', 12)}${at(56, 96, 'H', 12)}
      <text x="88" y="80" text-anchor="middle" class="g">+</text>
      ${lig(114, 73, 152, 73, 2)}${at(114, 73, 'O')}${at(152, 73, 'O')}
      ${seta(180, 73)}
      ${lig(270, 50, 248, 64)}${lig(270, 50, 292, 64)}${at(270, 50, 'O')}${at(248, 64, 'H', 12)}${at(292, 64, 'H', 12)}
      ${lig(270, 100, 248, 114)}${lig(270, 100, 292, 114)}${at(270, 100, 'O')}${at(248, 114, 'H', 12)}${at(292, 114, 'H', 12)}
      <text x="200" y="150" text-anchor="middle" class="g"><tspan class="c">2</tspan> H₂ + O₂ → <tspan class="c">2</tspan> H₂O</text>
      <text x="96" y="182" text-anchor="middle" class="m">4 H · 2 O</text><text x="270" y="182" text-anchor="middle" class="m">4 H · 2 O</text>
      <text x="388" y="80" text-anchor="end" class="m" font-size="11">muda só o</text><text x="388" y="94" text-anchor="end" class="m" font-size="11">coeficiente</text></svg>`,
    'metano-queima': `<svg viewBox="0 0 400 200" role="img" aria-label="Queima do metano: CH4 mais 2 O2 dão CO2 mais 2 H2O; um carbono, quatro hidrogênios e quatro oxigênios de cada lado">
      ${lig(40, 70, 40, 48)}${lig(40, 70, 40, 92)}${lig(40, 70, 18, 70)}${lig(40, 70, 62, 70)}${at(40, 70, 'C', 13)}${at(40, 48, 'H', 9)}${at(40, 92, 'H', 9)}${at(18, 70, 'H', 9)}${at(62, 70, 'H', 9)}
      <text x="80" y="76" text-anchor="middle" class="g">+</text>
      ${lig(104, 52, 134, 52, 2)}${at(104, 52, 'O', 12)}${at(134, 52, 'O', 12)}${lig(104, 90, 134, 90, 2)}${at(104, 90, 'O', 12)}${at(134, 90, 'O', 12)}
      ${seta(156, 70, 30)}
      ${lig(206, 70, 236, 70, 2)}${lig(236, 70, 266, 70, 2)}${at(206, 70, 'O', 12)}${at(236, 70, 'C', 12)}${at(266, 70, 'O', 12)}
      <text x="290" y="76" text-anchor="middle" class="g">+</text>
      ${lig(340, 46, 322, 58)}${lig(340, 46, 358, 58)}${at(340, 46, 'O', 12)}${at(322, 58, 'H', 9)}${at(358, 58, 'H', 9)}
      ${lig(340, 90, 322, 102)}${lig(340, 90, 358, 102)}${at(340, 90, 'O', 12)}${at(322, 102, 'H', 9)}${at(358, 102, 'H', 9)}
      <text x="200" y="146" text-anchor="middle" class="g">CH₄ + <tspan class="c">2</tspan> O₂ → CO₂ + <tspan class="c">2</tspan> H₂O</text>
      <text x="200" y="176" text-anchor="middle" class="m">de cada lado: 1 C · 4 H · 4 O</text></svg>`,
    'tipos-reacao': `<svg viewBox="0 0 400 210" role="img" aria-label="Tipos de reação: síntese, A mais B dá AB; decomposição, AB dá A mais B; simples troca, AB mais C dá AC mais B; dupla troca, AB mais CD dá AD mais CB">
      <g font-weight="800" font-size="13"><text x="10" y="40">síntese</text><text x="10" y="90">decomposição</text><text x="10" y="140">simples troca</text><text x="10" y="190">dupla troca</text></g>
      <g font-size="11" font-weight="900" text-anchor="middle">
      ${[
        [[['A'], ['B']], [['A', 'B']]],
        [[['A', 'B']], [['A'], ['B']]],
        [[['A', 'B'], ['C']], [['A', 'C'], ['B']]],
        [[['A', 'B'], ['C', 'D']], [['A', 'D'], ['C', 'B']]]
      ].map((r, j) => { const y = 35 + j * 50, cor = { A: '#e5484d', B: '#3b82f6', C: '#f5b301', D: '#1f9d55' }; let x = 120; const lado = g => g.map((m, k) => { let s = (k ? `<text x="${x + 11}" y="${y + 5}" style="font-size:16px">+</text>` : ''); if (k) x += 22; m.forEach(e => { s += `<circle cx="${x + 11}" cy="${y}" r="11" style="fill:${cor[e]}"/><text x="${x + 11}" y="${y + 4}" style="fill:#fff">${e}</text>`; x += 22; }); return s; }).join(''); const a = lado(r[0]); const s2 = `<path d="M${x + 8} ${y}h26m-7-6 7 6-7 6" class="s" stroke-width="2"/>`; x += 44; return a + s2 + lado(r[1]); }).join('')}</g></svg>`,
    'energia-reacao': `<svg viewBox="0 0 400 215" role="img" aria-label="Gráfico de energia de uma reação exotérmica: os produtos têm menos energia que os reagentes e o calor é liberado; o catalisador abaixa a barreira e acelera a reação">
      <path d="M40 190H250M40 190V20" class="s"/>
      <path d="M40 100H80Q130 -10 170 140H250" class="sa" stroke-width="3"/>
      <path d="M80 100Q130 40 170 140" class="sm" stroke-width="2.5"/>
      <text x="60" y="118" text-anchor="middle" font-size="11">reagentes</text><text x="210" y="158" text-anchor="middle" font-size="11">produtos</text>
      <text x="128" y="30" class="c" font-size="12">sem catalisador</text><text x="125" y="98" text-anchor="middle" class="m" font-size="11">com</text>
      <path d="M232 104v26m-6-8 6 8 6-8" stroke="#e5484d" stroke-width="2.5" fill="none"/><text x="224" y="124" text-anchor="end" font-size="11" style="fill:#e5484d">calor</text>
      <text x="270" y="40" font-weight="800">aceleram:</text>
      <g class="m" font-size="12"><text x="270" y="64" class="m">temperatura ↑</text><text x="270" y="84" class="m">concentração ↑</text><text x="270" y="104" class="m">superfície ↑</text><text x="270" y="124" class="m">catalisador</text><text x="270" y="144" class="m">(enzimas)</text></g>
      <text x="270" y="180" font-size="12">geladeira: frio</text><text x="270" y="196" font-size="12">desacelera</text>
      <text x="40" y="208" class="m" font-size="11">exotérmica: libera calor</text></svg>`,
    'arrhenius': `<svg viewBox="0 0 400 200" role="img" aria-label="Arrhenius: em água, o ácido clorídrico libera íons H mais; o hidróxido de sódio, uma base, libera íons OH menos">
      <path d="M30 40v110a12 12 0 0 0 12 12h116a12 12 0 0 0 12-12V40" class="s" stroke-width="3"/><path d="M33 70h134v80a10 10 0 0 1-10 10H43a10 10 0 0 1-10-10z" class="agua" opacity=".45"/>
      <path d="M230 40v110a12 12 0 0 0 12 12h116a12 12 0 0 0 12-12V40" class="s" stroke-width="3"/><path d="M233 70h134v80a10 10 0 0 1-10 10H243a10 10 0 0 1-10-10z" class="agua" opacity=".45"/>
      ${at(66, 96, 'H', 13, 'H⁺')}${at(130, 120, 'H', 13, 'H⁺')}${at(110, 90, 'Cl', 15, 'Cl⁻')}${at(60, 136, 'Cl', 15, 'Cl⁻')}
      ${at(270, 96, 'Na', 15, 'Na⁺')}${at(330, 132, 'Na', 15, 'Na⁺')}
      ${lig(320, 92, 342, 92)}${at(320, 92, 'O', 13, 'O')}${at(342, 92, 'H', 9)}${lig(266, 138, 288, 138)}${at(266, 138, 'O', 13, 'O')}${at(288, 138, 'H', 9)}
      <text x="100" y="30" text-anchor="middle" class="c">ácido: libera H⁺</text><text x="300" y="30" text-anchor="middle" class="c">base: libera OH⁻</text>
      <text x="100" y="190" text-anchor="middle">HCl em água</text><text x="300" y="190" text-anchor="middle">NaOH em água</text></svg>`,
    'acidos-casa': `<svg viewBox="0 0 400 210" role="img" aria-label="Ácidos e bases em casa: limão e vinagre são ácidos, de sabor azedo; sabão e leite de magnésia são bases, escorregadias e adstringentes">
      <ellipse cx="56" cy="80" rx="34" ry="26" fill="#f5d000"/><ellipse cx="56" cy="80" rx="22" ry="15" fill="#fff59a"/><path d="M56 66v28M42 72l28 16M42 88l28-16" stroke="#f5d000" stroke-width="2"/>
      <path d="M130 40h16v14l8 10v56a6 6 0 0 1-6 6h-20a6 6 0 0 1-6-6V64l8-10z" fill="#c7a36a" stroke="var(--ink)" stroke-width="2"/>
      <rect x="230" y="70" width="60" height="34" rx="10" fill="#9ad7f0" stroke="var(--ink)" stroke-width="2"/><g class="bg" stroke="var(--ink)"><circle cx="236" cy="62" r="7"/><circle cx="250" cy="56" r="5"/><circle cx="284" cy="60" r="6"/></g>
      <path d="M330 38h24v14l6 8v62a6 6 0 0 1-6 6h-24a6 6 0 0 1-6-6V60l6-8z" fill="#f4f4fb" stroke="var(--ink)" stroke-width="2"/><rect x="324" y="76" width="36" height="22" fill="#3b82f6"/>
      <g text-anchor="middle" font-size="12"><text x="56" y="128">limão</text><text x="138" y="146">vinagre</text><text x="260" y="128">sabão</text><text x="342" y="146">leite de magnésia</text>
      <text x="56" y="144" class="m">ácido cítrico</text><text x="138" y="162" class="m">ácido acético</text><text x="260" y="144" class="m">base</text><text x="342" y="162" class="m">Mg(OH)₂</text></g>
      <path d="M14 178H180M220 178H386" stroke-width="6" stroke-linecap="round" style="stroke:#e5484d"/><path d="M220 178H386" stroke-width="6" stroke-linecap="round" style="stroke:#7b4bd6"/>
      <text x="97" y="200" text-anchor="middle" style="fill:#e5484d">ácidos: azedos</text><text x="303" y="200" text-anchor="middle" style="fill:#7b4bd6">bases: escorregadias</text></svg>`,
    'escala-ph': `<svg viewBox="0 0 400 200" role="img" aria-label="A escala de pH vai de 0 a 14: suco gástrico cerca de 1,5, limão 2, café 5, água pura 7, sangue 7,4, sabão 10, água sanitária 12">
      <defs><linearGradient id="fig-ph" x1="0" x2="1"><stop offset="0" stop-color="#e5484d"/><stop offset=".25" stop-color="#f5a524"/><stop offset=".45" stop-color="#f5d000"/><stop offset=".5" stop-color="#3bbf6a"/><stop offset=".7" stop-color="#2b8fd6"/><stop offset="1" stop-color="#6b3fc4"/></linearGradient></defs>
      <rect x="30" y="74" width="336" height="26" rx="8" fill="url(#fig-ph)"/>
      <g font-size="11" text-anchor="middle" class="m">${Array.from({ length: 15 }, (_, n) => `<text x="${30 + n * 24}" y="114" class="m">${n}</text>`).join('')}</g>
      <g class="sm"><path d="M66 74V56M150 74V56M207 74V56M318 74V56M78 120v20M198 120v20M270 120v20"/></g>
      <g font-size="12" text-anchor="middle"><text x="52" y="50">estômago</text><text x="150" y="50">café</text><text x="214" y="50">sangue 7,4</text><text x="322" y="50">sanitária</text>
      <text x="78" y="154">limão</text><text x="198" y="154">água pura</text><text x="270" y="154">sabão</text></g>
      <g text-anchor="middle"><text x="100" y="186" style="fill:#e5484d">ácido &lt; 7</text><text x="198" y="186" style="fill:#2f9e55">neutro 7</text><text x="300" y="186" style="fill:#6b3fc4">básico &gt; 7</text></g></svg>`,
    'ph-log': `<svg viewBox="0 0 400 200" role="img" aria-label="A escala de pH é logarítmica: pH 4 é 10 vezes mais ácido que pH 5, e pH 3 é 100 vezes mais ácido">
      ${grade(50, 130, 1, 1, 8, 'a')}${grade(108, 122, 10, 5, 8, 'a')}${grade(220, 50, 100, 10, 8, 'a')}
      <g text-anchor="middle"><text x="54" y="166" font-weight="800">pH 5</text><text x="130" y="166" font-weight="800">pH 4</text><text x="265" y="166" font-weight="800">pH 3</text>
      <text x="54" y="184" class="m">1×</text><text x="130" y="184" class="m">10×</text><text x="265" y="184" class="c">100×</text></g>
      <text x="80" y="60" class="m">cada unidade a menos:</text><text x="80" y="78" class="c">10 vezes mais ácido</text></svg>`,
    'neutralizacao': `<svg viewBox="0 0 400 200" role="img" aria-label="Neutralização: ácido clorídrico mais hidróxido de sódio formam cloreto de sódio, um sal, e água">
      ${lig(30, 70, 58, 70)}${at(30, 70, 'H', 12)}${at(58, 70, 'Cl', 15)}
      <text x="92" y="76" text-anchor="middle" class="g">+</text>
      ${lig(120, 70, 146, 70)}${lig(146, 70, 170, 70)}${at(120, 70, 'Na', 15)}${at(146, 70, 'O', 13)}${at(170, 70, 'H', 11)}
      ${seta(190, 70)}
      ${at(250, 70, 'Na', 15)}${at(278, 70, 'Cl', 15)}
      <text x="306" y="76" text-anchor="middle" class="g">+</text>
      ${lig(350, 62, 330, 78)}${lig(350, 62, 370, 78)}${at(350, 62, 'O', 13)}${at(330, 78, 'H', 11)}${at(370, 78, 'H', 11)}
      <g text-anchor="middle" class="c"><text x="44" y="114" class="c">ácido</text><text x="146" y="114" class="c">base</text><text x="264" y="114" class="c">sal</text><text x="350" y="114" class="c">água</text></g>
      <text x="200" y="152" text-anchor="middle" class="g">HCl + NaOH → NaCl + H₂O</text>
      <text x="200" y="182" text-anchor="middle" class="m">é o que um antiácido faz no estômago</text></svg>`,
    'indicadores': `<svg viewBox="0 0 400 210" role="img" aria-label="Indicadores: a fenolftaleína fica incolor no ácido e rosa na base; o papel de tornassol azul fica vermelho no ácido">
      ${tubo(40, 30, 90, '#eef3f7', 'ácido')}${tubo(100, 30, 90, '#e86aa8', 'base')}
      <text x="84" y="190" text-anchor="middle" class="c">fenolftaleína</text>
      <rect x="200" y="40" width="26" height="100" rx="3" fill="#3b82f6"/><rect x="250" y="40" width="26" height="100" rx="3" fill="#3b82f6"/><rect x="250" y="90" width="26" height="50" rx="3" fill="#e5484d"/>
      <text x="213" y="160" text-anchor="middle" font-size="11">antes</text><text x="263" y="160" text-anchor="middle" font-size="11">no ácido</text>
      <text x="238" y="190" text-anchor="middle" class="c">tornassol azul</text>
      <g><rect x="310" y="40" width="14" height="100" style="fill:#e5484d"/><rect x="324" y="40" width="14" height="100" style="fill:#b84fc4"/><rect x="338" y="40" width="14" height="100" style="fill:#3b82f6"/><rect x="352" y="40" width="14" height="100" style="fill:#2f9e55"/><rect x="366" y="40" width="14" height="100" style="fill:#d6c100"/></g>
      <text x="345" y="160" text-anchor="middle" font-size="11">repolho roxo</text><text x="345" y="190" text-anchor="middle" class="m">ácido → básico</text></svg>`
  });
})();

Object.assign(window.AULAS = window.AULAS || {}, {
  'qui-2-1': [
    { h: 'A regra do octeto', fig: 'octeto', leg: 'Um elétron que muda de dono.',
      txt: '<p>Pela <b>regra do octeto</b>, muitos átomos ficam estáveis com <b>8 elétrons na última camada</b>, como os gases nobres. Para isso, eles <b>perdem, ganham ou compartilham</b> elétrons.</p><p>O <b>sódio</b> tem 1 elétron sobrando e tende a <b>perder</b>; o <b>cloro</b> tem 7 e tende a <b>ganhar</b> 1.</p>' },
    { h: 'A ligação iônica',
      txt: '<p>Na ligação iônica, um <b>metal doa</b> elétrons e um <b>ametal recebe</b>. Formam-se <b>íons</b>: o <b>cátion</b> (positivo) e o <b>ânion</b> (negativo), que se atraem.</p><p>Ao perder 1 elétron, o sódio vira <b>Na⁺, um cátion</b>; o cloro vira <b>Cl⁻, um ânion</b>.</p>' },
    { h: 'O sal de cozinha', fig: 'reticulo', leg: 'Íons empilhados num cristal.',
      txt: '<p>O <b>NaCl</b> é um composto <b>iônico</b>. Compostos iônicos derretem a temperaturas altas e <b>só conduzem eletricidade fundidos ou dissolvidos em água</b>, quando os íons ficam livres para andar. O sal sólido não conduz bem.</p>',
      nota: ['lembre', 'Octeto: 8 na última camada. Iônica: metal doa, ametal recebe. Cátion +, ânion −. Sal sólido não conduz; dissolvido, sim.'] }
  ],
  'qui-2-2': [
    { h: 'Dividir em vez de doar', fig: 'agua-covalente', leg: 'Pares que pertencem aos dois átomos.',
      txt: '<p>Na <b>ligação covalente</b>, os átomos <b>compartilham pares de elétrons</b>: ninguém transfere nada. Ela ocorre entre <b>ametais</b> e o hidrogênio, formando <b>moléculas</b>.</p><p>A <b>água</b> (H₂O) tem duas ligações covalentes, entre o oxigênio e cada hidrogênio.</p>' },
    { h: 'Simples, dupla, tripla', fig: 'ligacoes-123', leg: 'Quantos pares são divididos.',
      txt: '<ul><li><b>Simples</b>: 1 par, como no <b>H₂</b>.</li><li><b>Dupla</b>: 2 pares, como no <b>O₂</b>.</li><li><b>Tripla</b>: 3 pares, como no <b>N₂</b>.</li></ul><p>O <b>CO₂</b> tem duas ligações duplas. Já o NaCl, como vimos, é iônico.</p>',
      nota: ['lembre', 'Iônica: transfere elétrons (metal + ametal). Covalente: compartilha (ametais). H₂ simples, O₂ dupla, N₂ tripla.'] }
  ],
  'qui-2-3': [
    { h: 'O mar de elétrons', fig: 'mar-eletrons', leg: 'Os metais por dentro.',
      txt: '<p>Na <b>ligação metálica</b>, os átomos ficam num "mar" de <b>elétrons livres</b>. Por isso os metais, como o cobre, <b>conduzem eletricidade e calor</b> e são <b>maleáveis</b>: as camadas deslizam sem se romper.</p>' },
    { h: 'Eletronegatividade e polaridade',
      txt: '<p>Quando um átomo <b>atrai mais</b> os elétrons da ligação (é mais <b>eletronegativo</b>), a molécula pode ficar <b>polar</b>, com um lado mais negativo. O elemento mais eletronegativo de todos é o <b>flúor</b>.</p>' },
    { h: 'Água e óleo', fig: 'agua-oleo', leg: 'Por que não se misturam.',
      txt: '<p>A <b>água é polar</b>; o <b>óleo é apolar</b>. Vale a regra <b>"semelhante dissolve semelhante"</b>: polar se mistura com polar, apolar com apolar. Por isso o óleo fica por cima da água, e o sal (iônico) se dissolve nela.</p>',
      nota: ['lembre', 'Metálica: elétrons livres (conduz). Flúor: o mais eletronegativo. Água polar, óleo apolar: semelhante dissolve semelhante.'] }
  ],
  'qui-3-1': [
    { h: 'Química ou física?', fig: 'sinais-reacao', leg: 'Pistas de que algo novo se formou.',
      txt: '<p>Numa <b>reação química</b>, <b>reagentes</b> viram <b>produtos</b>: substâncias novas. Sinais típicos: mudança de cor, <b>liberação de gás</b>, de calor ou de luz, e formação de um sólido (precipitado).</p><p>Numa <b>transformação física</b> a substância continua a mesma: derreter gelo, <b>ferver água</b> ou dissolver açúcar não criam substâncias novas.</p>' },
    { h: 'Exemplos',
      txt: '<ul><li>Ferro enferrujando: química.</li><li>Papel queimando: <b>combustão</b>, química.</li><li>Gelo derretendo: física.</li><li>Açúcar dissolvendo: física.</li></ul>' },
    { h: 'Lavoisier', fig: 'lavoisier', leg: 'O frasco fechado.',
      txt: '<p><b>Lavoisier</b> mostrou que, num sistema fechado, a <b>massa total não muda</b>: a <b>conservação da massa</b>. 10 g de reagentes formam <b>10 g</b> de produtos.</p><p>"Na natureza nada se cria, nada se perde, tudo se transforma."</p>',
      nota: ['lembre', 'Química: substância nova (gás, cor, calor, precipitado). Física: mesma substância. Lavoisier: a massa se conserva.'] }
  ],
  'qui-3-2': [
    { h: 'Átomos não somem', fig: 'balanceamento', leg: 'Contando os átomos de cada lado.',
      txt: '<p>Uma equação precisa ter o <b>mesmo número de átomos</b> de cada elemento <b>nos dois lados</b>. Balancear garante a conservação dos átomos (e da massa).</p><p>Mude só os <b>coeficientes</b> (os números da frente), <b>nunca os índices</b>: trocar H₂O por H₂O₂ mudaria a substância.</p>' },
    { h: 'O metano', fig: 'metano-queima', leg: 'Conferindo elemento por elemento.',
      txt: '<p>CH₄ + <b>2</b> O₂ → CO₂ + 2 H₂O: 1 C, 4 H e 4 O de cada lado.</p>' },
    { h: 'Mais dois exemplos',
      txt: '<p>N₂ + 3 H₂ → <b>2</b> NH₃: 2 N e 6 H de cada lado.</p><p><b>2</b> Na + Cl₂ → 2 NaCl: 2 Na e 2 Cl de cada lado.</p><p>Dica: comece pelo elemento que aparece em menos substâncias e deixe H e O para o fim.</p>',
      nota: ['lembre', 'Mesmo número de átomos dos dois lados. Mude só coeficientes. CH₄ + 2 O₂; N₂ + 3 H₂ → 2 NH₃; 2 Na + Cl₂.'] }
  ],
  'qui-3-3': [
    { h: 'Quatro tipos', fig: 'tipos-reacao', leg: 'Quem se junta, quem se separa, quem troca.',
      txt: '<p><b>Síntese</b> (A + B → AB), <b>decomposição</b> (AB → A + B), <b>simples troca</b> e <b>dupla troca</b>. A <b>combustão</b> é uma reação com oxigênio que libera energia.</p>' },
    { h: 'Calor que sai, calor que entra',
      txt: '<p>Reações <b>exotérmicas liberam calor</b>, como a combustão. <b>Endotérmicas absorvem calor</b>, como a bolsa de gelo instantâneo, que esfria ao ser apertada.</p>' },
    { h: 'A velocidade', fig: 'energia-reacao', leg: 'O catalisador abaixa a barreira.',
      txt: '<p>A velocidade aumenta com <b>temperatura</b>, <b>concentração</b>, <b>superfície de contato</b> (o comprimido em pó dissolve mais rápido) e <b>catalisadores</b>, que <b>aceleram a reação sem ser consumidos</b>. As <b>enzimas</b> são os catalisadores do corpo.</p><p>Na <b>geladeira</b>, o frio deixa as reações mais lentas, e os alimentos duram mais.</p>',
      nota: ['lembre', 'Síntese junta; decomposição separa. Exo libera calor; endo absorve. Aceleram: calor, concentração, superfície, catalisador.'] }
  ],
  'qui-4-1': [
    { h: 'A definição de Arrhenius', fig: 'arrhenius', leg: 'O que cada um solta na água.',
      txt: '<p>Para <b>Arrhenius</b>, <b>ácido</b> é o que libera íons <b>H⁺</b> em água, e <b>base</b> é o que libera <b>OH⁻</b>.</p>' },
    { h: 'Na cozinha e no corpo', fig: 'acidos-casa', leg: 'Química dentro de casa.',
      txt: '<p><b>Ácidos</b> têm sabor azedo: o limão tem <b>ácido cítrico</b>, o vinagre tem <b>ácido acético</b> e o suco do estômago tem <b>ácido clorídrico (HCl)</b>. O ácido sulfúrico (H₂SO₄) está nas baterias de carro.</p><p><b>Bases</b> são adstringentes e escorregadias, como o sabão: a <b>soda cáustica</b> (NaOH, hidróxido de sódio) e o leite de magnésia (Mg(OH)₂).</p>',
      nota: ['lembre', 'Ácido libera H⁺; base libera OH⁻. HCl clorídrico, H₂SO₄ sulfúrico, NaOH hidróxido de sódio, NaCl cloreto de sódio (sal).'] }
  ],
  'qui-4-2': [
    { h: 'De 0 a 14', fig: 'escala-ph', leg: 'Onde fica cada coisa.',
      txt: '<p>O <b>pH</b> mede a acidez numa escala que, a 25 °C, vai de 0 a 14: <b>abaixo de 7 é ácido</b>, <b>7 é neutro</b> e <b>acima de 7 é básico</b>.</p><p>Referências: suco gástrico ~1–2, <b>limão ~2</b>, café ~5, <b>água pura 7</b>, <b>sangue ~7,4</b> (levemente básico), sabão ~10, <b>água sanitária ~12</b>.</p>' },
    { h: 'Uma escala que multiplica', fig: 'ph-log', leg: 'Cada passo vale 10 vezes.',
      txt: '<p>A escala é <b>logarítmica</b>: cada unidade a menos significa <b>10 vezes mais ácido</b>. Por isso pH 3 é <b>100 vezes</b> mais ácido que pH 5 (10 × 10).</p>',
      nota: ['lembre', '< 7 ácido; 7 neutro; > 7 básico. Cada unidade = 10×. Sangue ~7,4; limão ~2; sanitária ~12.'] }
  ],
  'qui-4-3': [
    { h: 'Neutralização', fig: 'neutralizacao', leg: 'Ácido e base se anulam.',
      txt: '<p><b>Ácido + base → sal + água</b>: HCl + NaOH → NaCl + H₂O. Os <b>antiácidos</b> neutralizam o excesso de ácido do estômago.</p>' },
    { h: 'Indicadores', fig: 'indicadores', leg: 'Substâncias que mudam de cor.',
      txt: '<p>Indicadores mudam de cor conforme o pH. A <b>fenolftaleína</b> fica <b>incolor em ácido</b> e <b>rosa em base</b>. O papel de <b>tornassol azul fica vermelho em ácido</b>. Até o suco de <b>repolho roxo</b> funciona, com várias cores.</p>' },
    { h: 'Chuva ácida',
      txt: '<p>A <b>chuva ácida</b> se forma quando <b>óxidos de enxofre e de nitrogênio</b>, liberados pela queima de combustíveis, reagem com a água do ar. Ela corrói monumentos e prejudica rios e florestas.</p>',
      nota: ['lembre', 'Ácido + base → sal + água. Fenolftaleína: rosa na base. Tornassol azul: vermelho no ácido. Chuva ácida: óxidos de S e N.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'qui-2-1': [
    { t: 'lacuna', frase: 'Ao ganhar 1 elétron, o cloro vira ___.', o: ['Cl⁻', 'Cl⁺', 'Cl₂', 'Na⁺'], c: 0, e: 'Ganhar elétron (negativo) deixa o íon negativo: ânion.' },
    { t: 'ordem', p: 'Ordene a formação do NaCl', itens: ['Sódio tem 1 elétron na última camada', 'Sódio cede o elétron ao cloro', 'Formam-se Na⁺ e Cl⁻', 'Os íons opostos se atraem'], e: 'Transferência e depois atração.' }
  ],
  'qui-2-2': [
    { t: 'lacuna', frase: 'No O₂, os átomos compartilham ___ pares de elétrons.', o: ['2', '1', '3', '4'], c: 0, e: 'Ligação dupla.' },
    { t: 'lacuna', frase: 'Na ligação covalente, os elétrons são ___.', o: ['compartilhados', 'transferidos', 'destruídos', 'livres num mar'], c: 0, e: 'Transferidos é a iônica; mar de elétrons, a metálica.' }
  ],
  'qui-2-3': [
    { t: 'pares', p: 'Associe cada ligação', pares: [['Iônica', 'Transferência de elétrons'], ['Covalente', 'Compartilhamento de pares'], ['Metálica', 'Mar de elétrons'], ['Polar', 'Um lado mais negativo']], e: 'Três ligações e uma propriedade.' },
    { t: 'lacuna', frase: 'O sal se dissolve na água porque ambos são ___.', o: ['polares (ou iônicos)', 'apolares', 'metálicos', 'gasosos'], c: 0, e: 'Semelhante dissolve semelhante.' }
  ],
  'qui-3-1': [
    { t: 'lacuna', frase: 'Queimar 5 g de papel num frasco fechado com 2 g de oxigênio gera ___ de produtos.', o: ['7 g', '5 g', '3 g', '2 g'], c: 0, e: 'Num sistema fechado, a massa se conserva.' },
    { t: 'lacuna', frase: 'Dissolver açúcar no café é uma transformação ___.', o: ['física', 'química', 'nuclear', 'exotérmica'], c: 0, e: 'O açúcar continua sendo açúcar.' }
  ],
  'qui-3-2': [
    { t: 'ordem', p: 'Ordene os passos para balancear', itens: ['Escrever reagentes e produtos', 'Contar os átomos de cada lado', 'Ajustar os coeficientes', 'Conferir elemento por elemento'], e: 'Nunca mexa nos índices.' },
    { t: 'lacuna', frase: 'Em 2 H₂ + O₂ → 2 H₂O, há ___ átomos de hidrogênio de cada lado.', o: ['4', '2', '6', '8'], c: 0, e: '2 × 2 = 4.' }
  ],
  'qui-3-3': [
    { t: 'lacuna', frase: 'A bolsa de gelo instantâneo usa uma reação ___.', o: ['endotérmica', 'exotérmica', 'de combustão', 'nuclear'], c: 0, e: 'Ela absorve calor, por isso esfria.' },
    { t: 'pares', p: 'Associe o fator à situação', pares: [['Temperatura', 'Comida dura mais na geladeira'], ['Superfície de contato', 'Comprimido em pó dissolve mais rápido'], ['Catalisador', 'Enzimas na digestão'], ['Concentração', 'Mais reagente, reação mais rápida']], e: 'Todos mudam a velocidade da reação.' }
  ],
  'qui-4-1': [
    { t: 'lacuna', frase: 'O ácido cítrico está no ___.', o: ['limão', 'sabão', 'leite de magnésia', 'sal'], c: 0, e: 'Por isso o limão é azedo.' },
    { t: 'pares', p: 'Ácido ou base?', pares: [['Vinagre', 'Ácido acético'], ['Soda cáustica', 'Base (NaOH)'], ['Suco gástrico', 'Ácido clorídrico'], ['Leite de magnésia', 'Base (Mg(OH)₂)']], e: 'Ácidos são azedos; bases, escorregadias.' }
  ],
  'qui-4-2': [
    { t: 'ordem', p: 'Do mais ácido ao mais básico', itens: ['Suco gástrico', 'Limão', 'Café', 'Água pura', 'Sabão', 'Água sanitária'], e: '~1,5; 2; 5; 7; 10; 12.' },
    { t: 'lacuna', frase: 'pH 2 é ___ vezes mais ácido que pH 5.', o: ['1.000', '3', '30', '100'], c: 0, e: '10 × 10 × 10.' }
  ],
  'qui-4-3': [
    { t: 'lacuna', frase: 'HCl + NaOH → NaCl + ___', o: ['H₂O', 'H₂', 'O₂', 'HCl'], c: 0, e: 'Ácido + base → sal + água.' },
    { t: 'lacuna', frase: 'Num meio ácido, a fenolftaleína fica ___.', o: ['incolor', 'rosa', 'azul', 'verde'], c: 0, e: 'Rosa só em meio básico.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'qui-2-1': { apos: 0, p: 'O sódio, com 1 elétron na última camada, tende a…', o: ['Perder esse elétron', 'Ganhar 7 elétrons'], c: 0, e: 'É mais fácil perder 1 do que ganhar 7.' },
  'qui-2-2': { apos: 0, p: 'Na água, os átomos…', o: ['Compartilham elétrons', 'Transferem elétrons'], c: 0, e: 'É uma ligação covalente.' },
  'qui-2-3': { apos: 0, p: 'Os metais conduzem eletricidade porque têm…', o: ['Elétrons livres', 'Íons presos'], c: 0, e: 'O mar de elétrons.' },
  'qui-3-1': { apos: 0, p: 'Ferver água é uma transformação…', o: ['Física', 'Química'], c: 0, e: 'O vapor ainda é água.' },
  'qui-3-2': { apos: 0, p: 'Para balancear, pode-se mudar…', o: ['Os coeficientes', 'Os índices'], c: 0, e: 'Mudar índices muda a substância.' },
  'qui-3-3': { apos: 1, p: 'A combustão é…', o: ['Exotérmica', 'Endotérmica'], c: 0, e: 'Ela libera calor.' },
  'qui-4-1': { apos: 0, p: 'Uma substância que libera OH⁻ em água é…', o: ['Uma base', 'Um ácido'], c: 0, e: 'Ácidos liberam H⁺.' },
  'qui-4-2': { apos: 0, p: 'Uma solução de pH 9 é…', o: ['Básica', 'Ácida'], c: 0, e: 'Acima de 7.' },
  'qui-4-3': { apos: 1, p: 'A fenolftaleína fica rosa em meio…', o: ['Básico', 'Ácido'], c: 0, e: 'No ácido, fica incolor.' }
});
