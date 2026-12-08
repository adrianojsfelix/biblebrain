/* Aulas ilustradas de Química: unidades 5 e 6 (estequiometria e química orgânica). */
(() => {
  const COR = { H: ['#f4f4f6', '#222', '#8a8a96'], O: ['#e5484d', '#fff'], C: ['#3a3a46', '#fff', '#8a8a96'] };
  const at = (x, y, e, r = 16) => { const c = COR[e]; return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c[0]}"${c[2] ? ` stroke="${c[2]}" stroke-width="1.5"` : ''}/><text x="${x}" y="${y + (r < 13 ? 4 : 5)}" text-anchor="middle" style="fill:${c[1]};font-size:${r < 13 ? 10 : 13}px">${e}</text>`; };
  const lig = (x1, y1, x2, y2, n = 1) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), px = -dy / L * 5, py = dx / L * 5; let s = ''; for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2; s += `<path d="M${x1 + px * k} ${y1 + py * k}L${x2 + px * k} ${y2 + py * k}" stroke="#8a8a96" stroke-width="3"/>`; } return s; };
  const agua = (x, y, r = 12) => lig(x, y, x - 18, y + 12) + lig(x, y, x + 18, y + 12) + at(x, y, 'O', r) + at(x - 18, y + 12, 'H', 9) + at(x + 18, y + 12, 'H', 9);
  const h2 = (x, y) => lig(x, y, x + 22, y) + at(x, y, 'H', 10) + at(x + 22, y, 'H', 10);
  const o2 = (x, y) => lig(x, y, x + 26, y, 2) + at(x, y, 'O', 12) + at(x + 26, y, 'O', 12);
  const hexa = (cx, cy, r, extra = '') => { let p = ''; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; p += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); } return `<path d="${p}Z" ${extra}/>`; };
  const copo = (x, nivel, pontos, cor) => `<path d="M${x} 50l8 110h64l8-110" class="s" stroke-width="3"/><path d="M${x + 1 + (160 - nivel) * 0.07} ${nivel}L${x + 9} 158h62l${8 - (160 - nivel) * 0.07 - 1}-${158 - nivel}z" style="fill:${cor}" opacity=".55"/>` + pontos.map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="4" class="a"/>`).join('');

  Object.assign(window.FIG = window.FIG || {}, {
    'mol-duzia': `<svg viewBox="0 0 400 200" role="img" aria-label="Assim como uma dúzia são 12 ovos, um mol são 6,02 vezes 10 elevado a 23 partículas, a constante de Avogadro">
      <rect x="20" y="40" width="150" height="66" rx="10" fill="#b8a27a"/>
      ${[0, 1].map(j => [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${34 + i * 24.5}" cy="${58 + j * 30}" rx="10" ry="12" fill="#fbf3e4" stroke="#9c8660" stroke-width="1.5"/>`).join('')).join('')}
      <text x="95" y="136" text-anchor="middle" font-weight="800">1 dúzia = 12</text>
      <text x="230" y="60" font-weight="800">1 mol =</text>
      <text x="230" y="92" class="g c">6,02 × 10²³</text><text x="230" y="114" class="m">partículas</text>
      <text x="200" y="166" text-anchor="middle" class="m">602.000.000.000.000.000.000.000</text>
      <text x="200" y="188" text-anchor="middle" font-size="12">a constante de Avogadro: uma "dúzia" gigante</text></svg>`,
    'massa-molar': `<svg viewBox="0 0 400 200" role="img" aria-label="Massa molar: a água, H2O, tem 1 mais 1 mais 16, 18 gramas por mol; o gás carbônico, CO2, tem 12 mais 16 mais 16, 44 gramas por mol">
      <text x="14" y="42" font-weight="800">H₂O</text>
      <rect x="64" y="26" width="6" height="24" style="fill:#d9d9e0"/><rect x="71" y="26" width="6" height="24" style="fill:#d9d9e0"/><rect x="78" y="26" width="96" height="24" style="fill:#e5484d"/>
      <text x="184" y="44" class="c">= 18 g/mol</text><text x="64" y="68" class="m" font-size="11">H 1 + H 1 + O 16</text>
      <text x="14" y="116" font-weight="800">CO₂</text>
      <rect x="64" y="100" width="72" height="24" style="fill:#3a3a46" stroke="#8a8a96"/><rect x="137" y="100" width="96" height="24" style="fill:#e5484d"/><rect x="234" y="100" width="96" height="24" style="fill:#e5484d"/>
      <text x="340" y="118" class="c">= 44</text><text x="64" y="142" class="m" font-size="11">C 12 + O 16 + O 16</text>
      <text x="200" y="182" text-anchor="middle" class="m">H = 1 · C = 12 · O = 16 · Na = 23 · Cl = 35,5</text></svg>`,
    'proporcao-mol': `<svg viewBox="0 0 400 210" role="img" aria-label="Em 2 H2 mais O2 dão 2 H2O, a proporção é 2 para 1 para 2 em mol, e em massa 4 gramas mais 32 gramas dão 36 gramas">
      ${h2(46, 34)}${h2(46, 64)}${o2(176, 50)}${agua(292, 30)}${agua(350, 64)}
      <text x="132" y="56" class="g" text-anchor="middle">+</text><path d="M232 50h26m-7-6 7 6-7 6" class="s" stroke-width="2.5"/>
      <rect x="10" y="96" width="380" height="104" rx="12" class="so" stroke="var(--line)" stroke-width="1.5"/>
      <path d="M10 148H390" class="ln"/>
      <g text-anchor="middle" font-size="17" font-weight="900"><text x="80" y="130">2 mol</text><text x="190" y="130">1 mol</text><text x="315" y="130">2 mol</text>
      <text x="80" y="182">4 g</text><text x="190" y="182">32 g</text><text x="315" y="182" class="c">36 g</text></g>
      <g class="m" font-size="10" text-anchor="middle"><text x="80" y="110" class="m">H₂</text><text x="190" y="110" class="m">O₂</text><text x="315" y="110" class="m">H₂O</text></g></svg>`,
    'metano-massa': `<svg viewBox="0 0 400 200" role="img" aria-label="Na queima do metano, 16 gramas de metano mais 64 gramas de oxigênio formam 44 gramas de gás carbônico mais 36 gramas de água: 80 gramas de cada lado">
      <g font-size="12" text-anchor="middle" font-weight="800">
      <rect x="14" y="60" width="32" height="40" rx="4" style="fill:#3a3a46"/><text x="30" y="120">CH₄</text><text x="30" y="50">16 g</text>
      <rect x="54" y="60" width="128" height="40" rx="4" style="fill:#e5484d"/><text x="118" y="120">2 O₂</text><text x="118" y="50">64 g</text>
      <path d="M190 80h24m-7-6 7 6-7 6" class="s" stroke-width="2.5"/>
      <rect x="222" y="60" width="88" height="40" rx="4" style="fill:#8a8a96"/><text x="266" y="120">CO₂</text><text x="266" y="50">44 g</text>
      <rect x="318" y="60" width="72" height="40" rx="4" class="agua"/><text x="354" y="120">2 H₂O</text><text x="354" y="50">36 g</text></g>
      <text x="98" y="152" text-anchor="middle" class="c">80 g</text><text x="306" y="152" text-anchor="middle" class="c">80 g</text>
      <text x="200" y="186" text-anchor="middle" class="m">1 mol de CH₄ (16 g) forma 1 mol de CO₂ (44 g)</text></svg>`,
    'solucao': `<svg viewBox="0 0 400 210" role="img" aria-label="Soluto mais solvente dão uma solução homogênea; a concentração é a massa do soluto dividida pelo volume: 20 gramas em meio litro dão 40 gramas por litro">
      <g class="bg" stroke="var(--ink)" stroke-width="1.5"><rect x="26" y="96" width="18" height="18" rx="2"/><rect x="48" y="96" width="18" height="18" rx="2"/><rect x="37" y="76" width="18" height="18" rx="2"/></g>
      <text x="46" y="142" text-anchor="middle" font-size="12">soluto</text><text x="46" y="158" text-anchor="middle" class="m" font-size="11">20 g</text>
      <text x="88" y="104" text-anchor="middle" class="g">+</text>
      <path d="M112 50l6 90h60l6-90" class="s" stroke-width="3"/><path d="M114 74l4 64h60l4-64z" class="agua" opacity=".6"/>
      <text x="148" y="160" text-anchor="middle" font-size="12">solvente</text><text x="148" y="176" text-anchor="middle" class="m" font-size="11">água</text>
      <path d="M196 100h24m-7-6 7 6-7 6" class="s" stroke-width="2.5"/>
      <path d="M232 50l6 90h60l6-90" class="s" stroke-width="3"/><path d="M234 74l4 64h60l4-64z" style="fill:#7cc0e8" opacity=".75"/>
      <text x="268" y="160" text-anchor="middle" font-size="12">solução</text><text x="268" y="176" text-anchor="middle" class="m" font-size="11">0,5 L</text>
      <text x="316" y="80" font-weight="800">C = m ÷ V</text><text x="316" y="104" class="m">20 ÷ 0,5</text><text x="316" y="126" class="c">= 40 g/L</text>
      <text x="200" y="202" text-anchor="middle" class="m">soro fisiológico: 0,9% de NaCl, 9 g por litro</text></svg>`,
    'diluicao': `<svg viewBox="0 0 400 210" role="img" aria-label="Três copos: concentrado, com pouco solvente; diluído, com as mesmas partículas em mais água; saturado, com soluto que sobra no fundo">
      ${copo(20, 110, [[30, 130], [44, 142], [52, 124], [24, 148], [40, 118], [58, 148]], '#5aa9e6')}
      ${copo(150, 60, [[30, 140], [56, 90], [22, 104], [44, 120], [60, 146], [36, 76]], '#5aa9e6')}
      ${copo(280, 80, [[20, 100], [36, 112], [52, 96], [62, 120], [28, 126], [46, 136], [16, 150], [56, 108], [40, 92]], '#5aa9e6')}
      <path d="M290 158h60l2-12q-30-6-64 0z" style="fill:#e8e8ee" stroke="#8a8a96"/>
      <g text-anchor="middle"><text x="60" y="186">concentrada</text><text x="190" y="186">diluída</text><text x="320" y="186">saturada</text>
      <text x="60" y="203" class="m">pouco solvente</text><text x="190" y="203" class="m">+ água</text><text x="320" y="203" class="m">sobra no fundo</text></g></svg>`,
    'carbono-4': `<svg viewBox="0 0 400 200" role="img" aria-label="O carbono faz 4 ligações e forma cadeias retas, anéis e ramificações">
      ${lig(70, 90, 70, 44)}${lig(70, 90, 70, 136)}${lig(70, 90, 24, 90)}${lig(70, 90, 116, 90)}${at(70, 90, 'C', 18)}${at(70, 44, 'H', 11)}${at(70, 136, 'H', 11)}${at(24, 90, 'H', 11)}${at(116, 90, 'H', 11)}
      <text x="70" y="174" text-anchor="middle" font-weight="800">4 ligações</text>
      <path d="M150 100l20-18 20 18 20-18 20 18" class="s" stroke-width="3"/>${[150, 170, 190, 210, 230].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 82 : 100}" r="5" class="ink"/>`).join('')}
      ${hexa(290, 90, 24, 'class="s" stroke-width="3" fill="none"')}
      <path d="M332 112l14-14 14 14 14-14M346 98V74M360 112v22" class="s" stroke-width="3"/>
      <g text-anchor="middle"><text x="190" y="140">cadeia</text><text x="290" y="140">anel</text><text x="356" y="160">ramificação</text></g>
      <text x="230" y="186" text-anchor="middle" class="m">milhões de compostos possíveis</text></svg>`,
    'alotropos': `<svg viewBox="0 0 400 210" role="img" aria-label="Alótropos do carbono: o diamante, uma rede rígida em três dimensões; o grafite, camadas que deslizam; o grafeno, uma única camada de um átomo">
      <g class="s" stroke-width="2"><path d="M30 50l30 20 30-20M60 70v34M30 50v34l30 20 30-20V50M30 84l-0 0M60 104l-0 0M30 120l30 20 30-20M30 84v36M90 84v36M60 104v36"/></g>
      ${[[30, 50], [60, 70], [90, 50], [60, 104], [30, 84], [90, 84], [30, 120], [90, 120], [60, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="fill:#7fd3e6" stroke="#2b7f95"/>`).join('')}
      ${[0, 1, 2].map(k => [0, 1, 2].map(i => hexa(160 + i * 24 + (k % 2) * 12, 52 + k * 40, 14, 'class="s" stroke-width="1.6" fill="none"')).join('')).join('')}
      ${[0, 1].map(k => [0, 1, 2].map(i => hexa(290 + i * 26 + k * 13, 72 + k * 22, 15, 'class="sa" stroke-width="2" fill="none"')).join('')).join('')}
      <g text-anchor="middle"><text x="60" y="172" font-weight="800">diamante</text><text x="196" y="172" font-weight="800">grafite</text><text x="330" y="172" font-weight="800">grafeno</text>
      <text x="60" y="190" class="m">duríssimo</text><text x="196" y="190" class="m">camadas: lápis</text><text x="330" y="190" class="m">1 átomo de espessura</text></g></svg>`,
    'destilacao': `<svg viewBox="0 0 400 220" role="img" aria-label="Destilação fracionada do petróleo: na torre, cada fração condensa numa altura conforme seu ponto de ebulição; gás no topo, depois gasolina, querosene, diesel e, no fundo, óleos pesados e asfalto">
      <rect x="120" y="16" width="70" height="180" rx="14" class="so" stroke="var(--ink)" stroke-width="3"/>
      <g class="ln" stroke-width="2"><path d="M120 52h70M120 86h70M120 120h70M120 154h70"/></g>
      <g class="s" stroke-width="3"><path d="M190 34h40M190 70h40M190 104h40M190 138h40M190 176h40"/></g>
      <g font-size="13"><text x="238" y="38" font-weight="800">gás (GLP)</text><text x="238" y="74" font-weight="800">gasolina</text><text x="238" y="108" font-weight="800">querosene</text><text x="238" y="142" font-weight="800">diesel</text><text x="238" y="180" font-weight="800">óleos, asfalto</text></g>
      <path d="M60 196h60" stroke="#2a2a30" stroke-width="10"/><path d="M80 210q6-12 12 0 6-14 12 0" class="fogo"/>
      <text x="56" y="186" text-anchor="middle" font-size="12">petróleo</text><text x="56" y="172" text-anchor="middle" class="m" font-size="11">aquecido</text>
      <path d="M100 150V30m-6 8 6-8 6 8" class="sa" stroke-width="2.5"/><text x="96" y="90" text-anchor="end" class="c" font-size="12">mais</text><text x="96" y="106" text-anchor="end" class="c" font-size="12">frio</text></svg>`,
    'hidrocarbonetos': `<svg viewBox="0 0 400 210" role="img" aria-label="O metano, CH4, e o propano são hidrocarbonetos, só carbono e hidrogênio; o etanol tem oxigênio, por isso não é hidrocarboneto">
      ${lig(60, 80, 60, 50)}${lig(60, 80, 60, 110)}${lig(60, 80, 30, 80)}${lig(60, 80, 90, 80)}${at(60, 80, 'C', 14)}${at(60, 50, 'H', 9)}${at(60, 110, 'H', 9)}${at(30, 80, 'H', 9)}${at(90, 80, 'H', 9)}
      ${lig(140, 90, 170, 70)}${lig(170, 70, 200, 90)}${lig(140, 90, 128, 112)}${lig(140, 90, 122, 74)}${lig(170, 70, 170, 44)}${lig(200, 90, 212, 112)}${lig(200, 90, 218, 74)}${lig(140, 90, 152, 114)}${lig(170, 70, 186, 52)}${lig(200, 90, 192, 114)}
      ${at(140, 90, 'C', 13)}${at(170, 70, 'C', 13)}${at(200, 90, 'C', 13)}${[[128, 112], [122, 74], [170, 44], [212, 112], [218, 74], [152, 114], [186, 52], [192, 114]].map(([x, y]) => at(x, y, 'H', 8)).join('')}
      ${lig(270, 90, 300, 90)}${lig(300, 90, 330, 76)}${lig(330, 76, 356, 92)}${lig(270, 90, 270, 64)}${lig(270, 90, 248, 104)}${lig(270, 90, 270, 116)}${lig(300, 90, 300, 116)}${lig(300, 90, 300, 64)}
      <circle cx="330" cy="76" r="22" class="sa" stroke-dasharray="4 3" stroke-width="2"/>
      ${at(270, 90, 'C', 13)}${at(300, 90, 'C', 13)}${at(330, 76, 'O', 13)}${at(356, 92, 'H', 8)}${[[270, 64], [248, 104], [270, 116], [300, 116], [300, 64]].map(([x, y]) => at(x, y, 'H', 8)).join('')}
      <g text-anchor="middle"><text x="60" y="146" font-weight="800">metano</text><text x="170" y="146" font-weight="800">propano</text><text x="300" y="146" font-weight="800">etanol</text>
      <text x="60" y="164" class="m">CH₄, gás natural</text><text x="170" y="164" class="m">C₃H₈, GLP</text><text x="300" y="164" class="m">C₂H₅OH</text></g>
      <text x="115" y="196" text-anchor="middle" class="c">hidrocarbonetos: só C e H</text><text x="300" y="196" text-anchor="middle" class="c">tem O: não é</text></svg>`,
    'biomoleculas': `<svg viewBox="0 0 400 215" role="img" aria-label="As quatro moléculas da vida: carboidratos como a glicose, lipídios como os óleos, proteínas como a queratina e ácidos nucleicos como o DNA">
      <g class="a3" stroke="var(--c)" stroke-width="1.5"><rect x="10" y="12" width="88" height="150" rx="12"/><rect x="108" y="12" width="88" height="150" rx="12"/><rect x="206" y="12" width="88" height="150" rx="12"/><rect x="304" y="12" width="86" height="150" rx="12"/></g>
      ${hexa(36, 62, 12, 'style="fill:#f5b301"')}${hexa(58, 62, 12, 'style="fill:#f5b301"')}${hexa(80, 62, 12, 'style="fill:#f5b301"')}
      <g>${[0, 1, 2, 3, 4].map(i => `<circle cx="${124 + i * 14}" cy="48" r="6" style="fill:#e8b04a"/><path d="M${124 + i * 14} 54v22" stroke="#c98a2a" stroke-width="2"/><circle cx="${124 + i * 14}" cy="96" r="6" style="fill:#e8b04a"/><path d="M${124 + i * 14} 90v-12" stroke="#c98a2a" stroke-width="2"/>`).join('')}</g>
      <path d="M222 50q14-16 26 0t26 0q10 14-8 24t-24 14 4 18" stroke="#e5484d" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M322 30q40 20 0 40t0 40M362 30q-40 20 0 40t0 40" stroke="#3b82f6" stroke-width="3" fill="none"/><path d="M330 40h24M334 60h16M334 80h16M330 100h24" stroke="#8a8a96" stroke-width="2"/>
      <g text-anchor="middle" font-size="12" font-weight="800"><text x="54" y="132">carboidrato</text><text x="152" y="132">lipídio</text><text x="250" y="132">proteína</text><text x="347" y="132">ác. nucleico</text></g>
      <g text-anchor="middle" class="m" font-size="11"><text x="54" y="150" class="m">glicose</text><text x="152" y="150" class="m">óleos</text><text x="250" y="150" class="m">queratina</text><text x="347" y="150" class="m">DNA, RNA</text></g>
      <text x="200" y="196" text-anchor="middle" class="m">plásticos também são polímeros orgânicos</text></svg>`,
    'aminoacidos': `<svg viewBox="0 0 400 200" role="img" aria-label="Uma proteína é uma corrente de aminoácidos, de 20 tipos, que se dobra numa forma própria: músculos, cabelo e enzimas">
      ${['#e5484d', '#3b82f6', '#f5b301', '#1f9d55', '#7b4bd6', '#e5484d', '#0a9a9a', '#f5b301', '#3b82f6', '#c98a5a'].map((c, i) => `<circle cx="${24 + i * 18}" cy="90" r="8" style="fill:${c}"/>`).join('')}
      <path d="M210 90h30m-8-7 8 7-8 7" class="s" stroke-width="2.5"/>
      <path d="M270 60q40-30 70 0t-10 50-60 10 0-40 30-10" stroke="#8a8a96" stroke-width="3" fill="none"/>
      ${[[270, 60], [300, 44], [334, 56], [346, 88], [330, 112], [298, 124], [272, 108], [270, 84], [296, 74], [316, 86]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8" style="fill:${['#e5484d', '#3b82f6', '#f5b301', '#1f9d55', '#7b4bd6', '#e5484d', '#0a9a9a', '#f5b301', '#3b82f6', '#c98a5a'][i]}"/>`).join('')}
      <text x="105" y="126" text-anchor="middle" font-weight="800">aminoácidos</text><text x="105" y="144" text-anchor="middle" class="m">20 tipos</text>
      <text x="306" y="156" text-anchor="middle" font-weight="800">proteína dobrada</text>
      <text x="200" y="186" text-anchor="middle" class="m">músculos, queratina do cabelo, enzimas</text></svg>`
  });
})();

Object.assign(window.AULAS = window.AULAS || {}, {
  'qui-5-1': [
    { h: 'Contando átomos às dúzias', fig: 'mol-duzia', leg: 'Uma unidade de contagem.',
      txt: '<p>Átomos são pequenos demais para contar um a um, então os químicos usam o <b>mol</b>: <b>6,02 × 10²³</b> partículas, a <b>constante de Avogadro</b>. É como uma "dúzia" gigante.</p>' },
    { h: 'Massa molar', fig: 'massa-molar', leg: 'Somando as massas dos átomos.',
      txt: '<p>A <b>massa molar</b> é a massa de 1 mol, em g/mol. Use H = 1, C = 12, O = 16, Na = 23, Cl = 35,5.</p><p>Água: H₂O = 2·1 + 16 = <b>18 g/mol</b>. Gás carbônico: CO₂ = 12 + 2·16 = <b>44 g/mol</b>.</p><p>Cada substância tem sua massa molar: 1 mol de água pesa 18 g; 1 mol de CO₂, 44 g.</p>' },
    { h: 'De gramas para mols',
      txt: '<p style="text-align:center"><b>número de mols = massa ÷ massa molar</b></p><p><b>36 g</b> de água ÷ 18 g/mol = <b>2 mol</b>. 88 g de CO₂ ÷ 44 = 2 mol.</p>',
      nota: ['lembre', '1 mol = 6,02 × 10²³ partículas. H₂O = 18 g/mol; CO₂ = 44 g/mol. mols = massa ÷ massa molar.'] }
  ],
  'qui-5-2': [
    { h: 'Os coeficientes são uma receita', fig: 'proporcao-mol', leg: 'Proporção em mol e em massa.',
      txt: '<p>Os <b>coeficientes</b> de uma equação balanceada dão a <b>proporção em mol</b>. Em 2 H₂ + O₂ → 2 H₂O: <b>2 mol de H₂</b> reagem com <b>1 mol de O₂</b> e formam <b>2 mol de água</b>.</p><p>Em massa: 4 g de H₂ + 32 g de O₂ → 36 g de água. A massa se conserva.</p>' },
    { h: 'Regra de três',
      txt: '<p>Para formar <b>4 mol</b> de água, dobre tudo: 4 H₂ + <b>2 O₂</b> → 4 H₂O. São necessários <b>2 mol de O₂</b>.</p><p>A receita vale em qualquer escala, como dobrar uma receita de bolo.</p>' },
    { h: 'A queima do metano', fig: 'metano-massa', leg: 'Massas que fecham a conta.',
      txt: '<p>CH₄ + 2 O₂ → CO₂ + 2 H₂O. <b>16 g de metano</b> (1 mol) produzem <b>44 g de CO₂</b> (1 mol).</p>',
      nota: ['lembre', 'Coeficientes = proporção em mol. 2 H₂ : 1 O₂ : 2 H₂O. 16 g de CH₄ → 44 g de CO₂.'] }
  ],
  'qui-5-3': [
    { h: 'Soluto e solvente', fig: 'solucao', leg: 'Uma mistura homogênea.',
      txt: '<p>Uma <b>solução</b> é uma mistura homogênea de <b>soluto</b> (o que é dissolvido, como o açúcar no café) e <b>solvente</b> (o que dissolve). A água é chamada de <b>solvente universal</b>.</p><p><b>Concentração comum = massa do soluto ÷ volume da solução</b>, em g/L. 20 g em 0,5 L: <b>40 g/L</b>.</p>' },
    { h: 'Porcentagem',
      txt: '<p>O <b>soro fisiológico</b> tem <b>0,9% de NaCl</b>: 0,9 g a cada 100 mL, ou <b>9 g por litro</b>, a mesma concentração de sal do sangue.</p>' },
    { h: 'Diluir e saturar', fig: 'diluicao', leg: 'Mesmas partículas, mais ou menos água.',
      txt: '<p><b>Diluir</b> é acrescentar solvente: a concentração <b>diminui</b>. Uma solução <b>saturada</b> não consegue dissolver mais soluto naquela temperatura: o excesso fica no fundo.</p>',
      nota: ['lembre', 'Soluto: dissolvido; solvente: dissolve. C = m ÷ V. Soro: 0,9%. Diluir: + solvente. Saturada: não dissolve mais.'] }
  ],
  'qui-6-1': [
    { h: 'O átomo das mil formas', fig: 'carbono-4', leg: 'Quatro braços para ligar.',
      txt: '<p>A <b>química orgânica</b> estuda os compostos de carbono. O carbono faz <b>4 ligações</b> e forma cadeias longas, anéis e ramificações: por isso existem <b>milhões</b> de compostos orgânicos.</p>' },
    { h: 'O fim do vitalismo',
      txt: '<p>Até <b>1828</b>, achava-se que só seres vivos produziam esses compostos: o <b>vitalismo</b>. Então <b>Wöhler</b> sintetizou a <b>ureia</b> em laboratório, a partir de substâncias inorgânicas. Compostos orgânicos podem ser feitos em fábricas.</p>' },
    { h: 'Os alótropos', fig: 'alotropos', leg: 'Carbono puro, três materiais.',
      txt: '<p>O carbono puro tem formas diferentes, os <b>alótropos</b>: o <b>diamante</b>, duríssimo; o <b>grafite</b>, macio, usado na ponta do lápis; e o <b>grafeno</b>, uma camada de <b>um átomo</b> de espessura.</p>',
      nota: ['lembre', 'Carbono: 4 ligações. Wöhler, 1828: ureia, fim do vitalismo. Alótropos: diamante, grafite, grafeno.'] }
  ],
  'qui-6-2': [
    { h: 'Só carbono e hidrogênio', fig: 'hidrocarbonetos', leg: 'Três moléculas, uma diferença.',
      txt: '<p><b>Hidrocarbonetos</b> têm só C e H. O <b>metano (CH₄)</b> é o gás natural; <b>propano e butano</b> formam o <b>GLP</b>, o gás de cozinha; o <b>octano</b> é um dos componentes da gasolina.</p><p>O <b>etanol</b> (C₂H₅OH) <b>não é hidrocarboneto</b>: tem oxigênio.</p>' },
    { h: 'A refinaria', fig: 'destilacao', leg: 'Cada fração no seu andar.',
      txt: '<p>O <b>petróleo</b> é uma mistura de hidrocarbonetos, separada nas refinarias por <b>destilação fracionada</b>, aproveitando os diferentes <b>pontos de ebulição</b>: os leves sobem mais.</p>' },
    { h: 'O etanol brasileiro',
      txt: '<p>O etanol é feito da <b>cana-de-açúcar</b> no Brasil. O <b>Proálcool</b>, de <b>1975</b>, impulsionou seu uso como combustível, depois da crise do petróleo.</p>',
      nota: ['lembre', 'Metano: gás natural. GLP: propano e butano. Octano: gasolina. Destilação fracionada. Etanol tem O: não é hidrocarboneto.'] }
  ],
  'qui-6-3': [
    { h: 'Quatro grupos', fig: 'biomoleculas', leg: 'As moléculas que formam os seres vivos.',
      txt: '<ul><li><b>Carboidratos</b> dão energia e estrutura: glicose (C₆H₁₂O₆), amido e <b>celulose</b>.</li><li><b>Lipídios</b> (gorduras e óleos, como o de soja) guardam energia e formam as membranas.</li><li><b>Ácidos nucleicos</b> (DNA e RNA) guardam a informação genética.</li></ul>' },
    { h: 'As proteínas', fig: 'aminoacidos', leg: 'Uma corrente que se dobra.',
      txt: '<p><b>Proteínas</b> são cadeias de <b>aminoácidos</b> (são 20 tipos). Elas formam músculos, cabelo (<b>queratina</b>) e as <b>enzimas</b>, proteínas que catalisam as reações do corpo.</p><p>Muitos materiais do dia a dia também são polímeros orgânicos, como os plásticos.</p>',
      nota: ['lembre', 'Carboidratos: glicose, amido, celulose. Lipídios: gorduras, óleos. Proteínas: aminoácidos (enzimas, queratina). Ácidos nucleicos: DNA, RNA.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'qui-5-1': [
    { t: 'lacuna', frase: 'A massa molar do NaCl é ___.', o: ['58,5 g/mol', '35,5 g/mol', '23 g/mol', '46 g/mol'], c: 0, e: '23 + 35,5.' },
    { t: 'lacuna', frase: '9 g de água correspondem a ___.', o: ['0,5 mol', '2 mol', '1 mol', '9 mol'], c: 0, e: '9 ÷ 18.' }
  ],
  'qui-5-2': [
    { t: 'lacuna', frase: 'Em 2 H₂ + O₂ → 2 H₂O, 8 g de H₂ formam ___ de água.', o: ['72 g', '36 g', '18 g', '8 g'], c: 0, e: 'O dobro de 4 g → o dobro de 36 g.' },
    { t: 'ordem', p: 'Ordene os passos de um cálculo estequiométrico', itens: ['Balancear a equação', 'Converter a massa dada em mol', 'Usar a proporção dos coeficientes', 'Converter o resultado em massa'], e: 'Sempre passando pelo mol.' }
  ],
  'qui-5-3': [
    { t: 'lacuna', frase: '30 g de sal em 2 L de solução dão ___.', o: ['15 g/L', '60 g/L', '30 g/L', '32 g/L'], c: 0, e: '30 ÷ 2.' },
    { t: 'lacuna', frase: 'Na água com açúcar, a água é o ___.', o: ['solvente', 'soluto', 'precipitado', 'catalisador'], c: 0, e: 'A água dissolve; o açúcar é dissolvido.' }
  ],
  'qui-6-1': [
    { t: 'lacuna', frase: 'A ponta do lápis é feita de ___.', o: ['grafite', 'diamante', 'chumbo', 'grafeno'], c: 0, e: 'Apesar do nome popular, não há chumbo no lápis.' },
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Vitalismo: só a vida faz compostos orgânicos', 'Wöhler sintetiza a ureia', 'Isolamento do grafeno'], e: 'O vitalismo caiu em 1828; o grafeno foi isolado em 2004.' }
  ],
  'qui-6-2': [
    { t: 'lacuna', frase: 'Na torre de destilação, as frações mais leves saem ___.', o: ['no topo', 'no fundo', 'no meio', 'pelo lado'], c: 0, e: 'Têm pontos de ebulição mais baixos.' },
    { t: 'lacuna', frase: 'O etanol não é hidrocarboneto porque tem ___.', o: ['oxigênio', 'carbono', 'hidrogênio', 'enxofre'], c: 0, e: 'C₂H₅OH: o O está ali.' }
  ],
  'qui-6-3': [
    { t: 'lacuna', frase: 'O amido e a celulose são ___.', o: ['carboidratos', 'proteínas', 'lipídios', 'ácidos nucleicos'], c: 0, e: 'Ambos são feitos de glicose.' },
    { t: 'lacuna', frase: 'As proteínas são formadas por ___ tipos de aminoácidos.', o: ['20', '4', '2', '100'], c: 0, e: '4 é o número de bases do DNA.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'qui-5-1': { apos: 1, p: '1 mol de água pesa…', o: ['18 g', '1 g'], c: 0, e: '2·1 + 16.' },
  'qui-5-2': { apos: 0, p: 'Em 2 H₂ + O₂ → 2 H₂O, cada mol de O₂ reage com…', o: ['2 mol de H₂', '1 mol de H₂'], c: 0, e: 'Proporção 2 : 1.' },
  'qui-5-3': { apos: 0, p: 'No café adoçado, o açúcar é…', o: ['O soluto', 'O solvente'], c: 0, e: 'É o que é dissolvido.' },
  'qui-6-1': { apos: 0, p: 'O carbono costuma fazer…', o: ['4 ligações', '2 ligações'], c: 0, e: 'Por isso forma cadeias tão variadas.' },
  'qui-6-2': { apos: 0, p: 'O metano tem a fórmula…', o: ['CH₄', 'C₂H₅OH'], c: 0, e: 'C₂H₅OH é o etanol.' },
  'qui-6-3': { apos: 0, p: 'A glicose é um…', o: ['Carboidrato', 'Lipídio'], c: 0, e: 'Fonte de energia das células.' }
});
