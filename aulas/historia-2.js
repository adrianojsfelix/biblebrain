/* Aulas ilustradas de História: unidades 2 a 4 (Idade Média, Idade Moderna, Brasil Colônia). */
(() => {
  // linha do tempo: [x, ano, título, subtítulo, acima?]
  const linha = (itens, y = 100) => `<path d="M14 ${y}H386" class="s" stroke-width="3"/>` + itens.map(([x, ano, t, sub, cima]) => {
    const d = cima ? -1 : 1;
    return `<circle cx="${x}" cy="${y}" r="7" class="a"/><path d="M${x} ${y + d * 8}v${d * 6}" class="s"/>` +
      `<text x="${x}" y="${y + (cima ? -20 : 30)}" text-anchor="middle" font-weight="900" font-size="13" class="c">${ano}</text>` +
      `<text x="${x}" y="${y + (cima ? -37 : 47)}" text-anchor="middle" font-size="12">${t}</text>` +
      (sub ? `<text x="${x}" y="${y + (cima ? -53 : 63)}" text-anchor="middle" class="m" font-size="11">${sub}</text>` : '');
  }).join('');
  const casa = (x, y, s = 1) => `<path d="M${x} ${y}h${16 * s}v-${12 * s}l-${8 * s}-${8 * s}-${8 * s} ${8 * s}z" class="terra" stroke="var(--ink)" stroke-width="1.2"/>`;
  const mar = 'M20 128Q80 108 140 124T260 116T330 134Q346 154 320 164T200 156T60 166Z';

  Object.assign(window.FIG = window.FIG || {}, {
    'piramide-feudal': `<svg viewBox="0 0 400 210" role="img" aria-label="A sociedade feudal em três ordens: o clero, os que rezam; a nobreza, os que guerreiam; os servos, a grande maioria, os que trabalham">
      <path d="M140 20L180 20L196 72H124z" class="a"/><path d="M122 78H198L216 136H104z" class="a2"/><path d="M102 142H218L240 196H80z" class="a3" stroke="var(--c)" stroke-width="2"/>
      <text x="160" y="56" text-anchor="middle" class="w" font-size="12">clero</text><text x="160" y="114" text-anchor="middle" font-size="13">nobreza</text><text x="160" y="176" text-anchor="middle" font-size="13">servos</text>
      <g class="m" font-size="12"><text x="250" y="52" class="m">os que rezam</text><text x="250" y="112" class="m">os que guerreiam</text><text x="250" y="172" class="m">os que trabalham</text></g>
      <path d="M204 48h40M222 108h22M246 168h-2" class="sm"/></svg>`,
    'feudo': `<svg viewBox="0 0 400 215" role="img" aria-label="Um feudo visto de cima: o castelo do senhor, a igreja, a aldeia dos servos, as terras do senhor e as terras dos servos, a floresta e o moinho junto ao rio">
      <rect x="10" y="10" width="380" height="195" rx="14" class="verde" opacity=".25"/>
      <path d="M290 10q-10 60 20 100t-10 95" style="stroke:#5aa9e6;stroke-width:10;fill:none"/>
      <g transform="translate(40 30)"><rect x="0" y="20" width="60" height="40" class="mu"/><rect x="-6" y="4" width="18" height="56" class="mu"/><rect x="48" y="4" width="18" height="56" class="mu"/><path d="M-6 4h6v-6h6v6h6M48 4h6v-6h6v6h6" class="s" stroke-width="1.2"/><rect x="22" y="40" width="16" height="20" rx="8" class="ink"/></g>
      <g transform="translate(150 40)"><rect x="0" y="16" width="34" height="30" class="bg" stroke="var(--ink)" stroke-width="1.5"/><path d="M-4 16l21-16 21 16z" class="a"/><path d="M17 -14v14M11 -8h12" class="s"/></g>
      ${casa(150, 140)}${casa(172, 150)}${casa(194, 138)}${casa(160, 172)}${casa(186, 176)}
      <g style="stroke:#c9a14a;stroke-width:3"><path d="M30 120h90M30 132h90M30 144h90M30 156h90M30 168h90M30 180h90"/></g>
      <g style="stroke:#8fb85a;stroke-width:3"><path d="M220 60h60M220 72h60M220 84h60M220 96h60"/><path d="M320 150h56M320 162h56M320 174h56M320 186h56"/></g>
      <g class="verde"><circle cx="340" cy="40" r="12"/><circle cx="364" cy="52" r="12"/><circle cx="340" cy="66" r="11"/><circle cx="370" cy="80" r="10"/></g>
      <g transform="translate(298 112)"><circle r="12" class="bg" stroke="var(--ink)" stroke-width="1.5"/><path d="M0-12v24M-12 0h24" class="s" stroke-width="1.5"/></g>
      <g font-size="11" font-weight="800"><text x="70" y="104" text-anchor="middle">castelo</text><text x="167" y="102" text-anchor="middle">igreja</text><text x="178" y="200" text-anchor="middle">aldeia</text>
      <text x="75" y="198" text-anchor="middle">terras do senhor</text><text x="250" y="116" text-anchor="middle">dos servos</text><text x="352" y="104" text-anchor="middle">floresta</text><text x="306" y="140" text-anchor="middle">moinho</text></g></svg>`,
    'copista': `<svg viewBox="0 0 400 200" role="img" aria-label="Um monge copista num mosteiro, copiando à mão um livro à luz de vela">
      <rect x="10" y="10" width="380" height="180" rx="14" style="fill:#3b2f25"/>
      <path d="M40 30h70v90H40z" style="fill:#5b4a3a"/><path d="M48 38h26v74H48zM78 38h26v74H78z" style="fill:#c9d8f0;opacity:.35"/>
      <path d="M170 170V86q30-34 60 0v84z" style="fill:#7a5a3c"/><circle cx="200" cy="80" r="22" style="fill:#7a5a3c"/><ellipse cx="206" cy="86" rx="12" ry="14" style="fill:#e7c39b"/>
      <path d="M216 110l52 22" style="stroke:#7a5a3c;stroke-width:14;stroke-linecap:round"/>
      <path d="M230 140h120l-10 10H240z" style="fill:#8a6a48"/><path d="M250 128l40-6 40 6v12h-80z" style="fill:#f4ead2" stroke="#b9a37a"/>
      <path d="M268 132l22-36" style="stroke:#f4ead2;stroke-width:2.5"/>
      <rect x="346" y="104" width="10" height="34" style="fill:#f4ead2"/><path d="M351 104q-8-12 0-22 8 10 0 22z" style="fill:#ffb347"/><circle cx="351" cy="96" r="20" style="fill:#ffb347;opacity:.18"/>
      <path d="M262 134h16M262 137h22" style="stroke:#3b2f25;stroke-width:1"/>
      <text x="290" y="180" text-anchor="middle" style="fill:#f4ead2;font-size:12px">cada livro, copiado à mão</text></svg>`,
    'cruzadas': `<svg viewBox="0 0 400 215" role="img" aria-label="Mapa esquemático das Cruzadas: exércitos saem da Europa ocidental, passam por Constantinopla e seguem até Jerusalém; outras vão por mar">
      <rect x="10" y="10" width="380" height="195" rx="14" class="terra" opacity=".35"/>
      <path d="${mar}" style="fill:#7cc0e8"/><path d="M250 60q30-10 60 0t20 20-60 0z" style="fill:#7cc0e8"/>
      <circle cx="80" cy="50" r="5" class="ink"/><circle cx="160" cy="104" r="5" class="ink"/><circle cx="292" cy="98" r="5" class="ink"/><circle cx="350" cy="150" r="7" class="a"/>
      <path d="M86 52Q200 40 288 94" class="sa" stroke-width="3" stroke-dasharray="7 5"/><path d="M296 104Q330 116 346 142" class="sa" stroke-width="3" stroke-dasharray="7 5"/>
      <path d="M164 112Q260 150 340 150" style="stroke:#3b82f6;stroke-width:2.5;stroke-dasharray:3 4;fill:none"/>
      <g font-size="12" font-weight="800"><text x="80" y="40" text-anchor="middle">França</text><text x="160" y="96" text-anchor="middle">Roma</text><text x="292" y="120" text-anchor="middle" font-size="11">Constantinopla</text><text x="368" y="176" text-anchor="end" class="c">Jerusalém</text></g>
      <text x="200" y="196" text-anchor="middle" class="m">1096–1291 · o comércio no Mediterrâneo reabriu</text></svg>`,
    'expansao-isla': `<svg viewBox="0 0 400 215" role="img" aria-label="Mapa esquemático da expansão islâmica: em 622 Maomé vai de Meca para Medina, a Hégira; depois o Islã se espalha pelo norte da África e chega à Península Ibérica em 711">
      <rect x="10" y="10" width="380" height="195" rx="14" class="terra" opacity=".35"/>
      <path d="${mar}" style="fill:#7cc0e8"/><path d="M330 150q20 20 30 50h-20q-10-30-24-46z" style="fill:#7cc0e8"/>
      <circle cx="360" cy="178" r="6" class="a"/><circle cx="372" cy="150" r="5" class="a"/>
      <path d="M362 172l8-16" class="s" stroke-width="2.5"/><path d="M364 160l6-4 1 8" class="s" stroke-width="2"/>
      <path d="M340 178Q200 196 50 176Q36 150 54 112" class="sa" stroke-width="3" stroke-dasharray="7 5"/><path d="M48 120l6-10 6 10" class="sa" stroke-width="3"/>
      <path d="M380 140Q392 100 380 60" class="sa" stroke-width="3" stroke-dasharray="7 5"/>
      <g font-size="12" font-weight="800"><text x="350" y="196" text-anchor="end">Meca</text><text x="366" y="140" text-anchor="end">Medina</text><text x="62" y="96">Península Ibérica, <tspan class="c">711</tspan></text></g>
      <text x="308" y="164" text-anchor="end" class="c" font-size="12">Hégira, 622</text>
      <text x="200" y="50" text-anchor="middle" class="m">o calendário islâmico começa na Hégira</text></svg>`,
    'algarismos': `<svg viewBox="0 0 400 200" role="img" aria-label="Algarismos romanos contra indo-arábicos: MMXXVI é 2026; com o zero e o valor posicional, contas ficam fáceis. Álgebra vem de al-jabr e algoritmo de al-Khwarizmi">
      <rect x="20" y="20" width="160" height="60" rx="12" class="so" stroke="var(--line)" stroke-width="2"/><rect x="220" y="20" width="160" height="60" rx="12" class="a3" stroke="var(--c)" stroke-width="2"/>
      <text x="100" y="60" text-anchor="middle" style="font-family:Georgia,serif;font-size:26px;font-weight:700">MMXXVI</text><text x="300" y="62" text-anchor="middle" style="font-size:30px;font-weight:900">2026</text>
      <text x="100" y="98" text-anchor="middle" class="m">romanos</text><text x="300" y="98" text-anchor="middle" class="c">indo-arábicos, com o zero</text>
      <path d="M186 50h28m-8-6 8 6-8 6" class="s"/>
      <text x="40" y="140" font-weight="800">al-jabr</text><text x="110" y="140" class="m">→ álgebra</text>
      <text x="220" y="140" font-weight="800">al-Khwarizmi</text><text x="320" y="140" class="m">→ algoritmo</text>
      <text x="200" y="182" text-anchor="middle" class="m">a ciência do mundo islâmico chegou à Europa</text></svg>`,
    'teo-antropo': `<svg viewBox="0 0 400 200" role="img" aria-label="Do teocentrismo medieval, com Deus no centro, ao antropocentrismo do Renascimento, com o ser humano no centro das atenções">
      <circle cx="100" cy="90" r="64" class="so" stroke="var(--line)" stroke-width="2"/><circle cx="300" cy="90" r="64" class="a3" stroke="var(--c)" stroke-width="2"/>
      <circle cx="100" cy="90" r="20" class="ouro"/><path d="M100 64v-8M100 116v8M74 90h-8M126 90h8M82 72l-6-6M118 72l6-6M82 108l-6 6M118 108l6 6" stroke="var(--gold)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="300" cy="66" r="10" class="a"/><path d="M300 76v30M300 84l-18 10M300 84l18 10M300 106l-12 20M300 106l12 20" class="sa" stroke-width="4"/>
      <path d="M176 90h48m-8-7 8 7-8 7" class="s" stroke-width="2.5"/>
      <text x="100" y="180" text-anchor="middle" font-weight="800">teocentrismo</text><text x="300" y="180" text-anchor="middle" class="c">antropocentrismo</text>
      <text x="100" y="196" text-anchor="middle" class="m" font-size="11">Deus no centro</text><text x="300" y="196" text-anchor="middle" class="m" font-size="11">o ser humano no centro</text></svg>`,
    'prensa': `<svg viewBox="0 0 400 210" role="img" aria-label="A prensa de tipos móveis de Gutenberg, por volta de 1450: letras de metal montadas, entintadas e prensadas sobre o papel">
      <rect x="60" y="20" width="14" height="170" class="terra"/><rect x="186" y="20" width="14" height="170" class="terra"/><rect x="54" y="14" width="152" height="18" class="terra"/>
      <path d="M130 32v40" class="s" stroke-width="6"/><path d="M110 46h40" class="s" stroke-width="4"/><path d="M150 46l30-14" class="s" stroke-width="4"/>
      <rect x="92" y="72" width="76" height="16" class="mu"/><rect x="80" y="120" width="100" height="10" class="bg" stroke="var(--ink)"/><rect x="74" y="130" width="112" height="14" class="terra"/>
      <rect x="54" y="186" width="152" height="10" class="terra"/>
      <g font-family="Georgia,serif" font-weight="700" font-size="16"><rect x="240" y="40" width="22" height="26" rx="2" class="mu"/><text x="251" y="60" text-anchor="middle" class="w">L</text><rect x="264" y="40" width="22" height="26" rx="2" class="mu"/><text x="275" y="60" text-anchor="middle" class="w">I</text>
      <rect x="288" y="40" width="22" height="26" rx="2" class="mu"/><text x="299" y="60" text-anchor="middle" class="w">V</text><rect x="312" y="40" width="22" height="26" rx="2" class="mu"/><text x="323" y="60" text-anchor="middle" class="w">R</text><rect x="336" y="40" width="22" height="26" rx="2" class="mu"/><text x="347" y="60" text-anchor="middle" class="w">O</text></g>
      <text x="300" y="88" text-anchor="middle" class="m">tipos móveis de metal</text>
      <text x="300" y="130" text-anchor="middle" class="c">Gutenberg, ~1450</text><text x="300" y="150" text-anchor="middle" class="m">livros mais baratos,</text><text x="300" y="166" text-anchor="middle" class="m">ideias mais rápidas</text></svg>`,
    'arvore-igrejas': `<svg viewBox="0 0 400 215" role="img" aria-label="As divisões do cristianismo: em 1054 o Cisma separa católicos e ortodoxos; no século XVI a Reforma faz surgir luteranos, calvinistas e anglicanos">
      <path d="M30 108H130" class="s" stroke-width="5"/><path d="M130 108Q150 108 160 40H210M130 108H210M130 108Q150 108 160 176H190" class="s" stroke-width="4"/>
      <path d="M210 108Q230 108 240 60H260M210 108H260M210 108Q230 108 240 156H260" class="sa" stroke-width="3.5"/>
      <g font-size="12" font-weight="800"><text x="30" y="96">cristianismo</text><text x="214" y="44">ortodoxa</text><text x="196" y="180">católica</text>
      <text x="266" y="64">luterana, 1517</text><text x="266" y="112">calvinista</text><text x="266" y="160">anglicana, 1534</text></g>
      <text x="138" y="128" class="c" font-size="12">1054</text><text x="214" y="96" class="c" font-size="11">Reforma</text>
      <text x="200" y="206" text-anchor="middle" class="m">a católica responde com a Contrarreforma (Trento)</text></svg>`,
    'teses': `<svg viewBox="0 0 400 205" role="img" aria-label="As 95 teses de Lutero, em 1517, contra a venda de indulgências, o perdão de pecados em troca de dinheiro">
      <path d="M70 190V84a60 60 0 0 1 120 0v106z" class="terra" stroke="var(--ink)" stroke-width="2.5"/><path d="M130 190V24" class="s" stroke-width="1.5" opacity=".4"/>
      <rect x="96" y="76" width="68" height="84" style="fill:#f8f1dc" stroke="#9c8660"/>
      <g style="stroke:#9c8660;stroke-width:1.5"><path d="M104 96h52M104 106h52M104 116h52M104 126h46M104 136h52M104 146h40"/></g>
      <text x="130" y="88" text-anchor="middle" style="fill:#5a4520;font-size:9px;font-weight:900">95 TESES</text>
      <circle cx="268" cy="70" r="26" class="ouro"/><text x="268" y="77" text-anchor="middle" font-weight="900">$</text>
      <path d="M242 96l52 52M294 96l-52 52" stroke="var(--bad)" stroke-width="5"/>
      <text x="268" y="176" text-anchor="middle" font-weight="800">indulgências</text><text x="268" y="194" text-anchor="middle" class="m">perdão vendido</text>
      <text x="130" y="16" text-anchor="middle" class="c">Lutero, 1517</text></svg>`,
    'rotas': `<svg viewBox="0 0 400 235" role="img" aria-label="Rotas das grandes navegações: Bartolomeu Dias contorna o Cabo da Boa Esperança em 1488, Colombo chega à América em 1492, Vasco da Gama chega à Índia em 1498 e Cabral ao Brasil em 1500; Tordesilhas divide as terras em 1494">
      <rect x="10" y="10" width="380" height="215" rx="14" style="fill:#7cc0e8" opacity=".45"/>
      <g class="terra" opacity=".85"><path d="M150 20L262 20L272 60L202 72L176 64L160 46Z"/><path d="M190 82L272 76L302 122L272 162L244 212L228 212L216 162L200 122Z"/>
      <path d="M70 100L122 110L142 136L122 182L96 220L86 214L80 162L60 126Z"/><path d="M20 20L92 20L82 60L52 80L30 72Z"/><path d="M340 70L384 70L372 122L356 132Z"/></g>
      <path d="M104 14V222" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4"/>
      <path d="M170 62Q112 56 68 84" style="stroke:#e5484d;stroke-width:3;fill:none"/>
      <path d="M172 66Q166 160 232 218" style="stroke:#3b82f6;stroke-width:3;fill:none"/>
      <path d="M174 66Q148 190 240 222Q330 204 352 112" style="stroke:#b87708;stroke-width:3;fill:none;stroke-dasharray:8 4"/>
      <path d="M172 68Q130 96 136 132" style="stroke:#2f9e55;stroke-width:3;fill:none"/>
      <g font-size="11" font-weight="800"><text x="60" y="96" style="fill:#e5484d">Colombo 1492</text><text x="212" y="222" text-anchor="end" style="fill:#3b82f6">Dias 1488</text><text x="384" y="140" text-anchor="end" style="fill:#e0a020">Gama 1498</text><text x="146" y="146" style="fill:#2f9e55">Cabral 1500</text>
      <text x="16" y="232">Tordesilhas 1494</text></g></svg>`,
    'caravela': `<svg viewBox="0 0 400 210" role="img" aria-label="A caravela portuguesa, com velas triangulares que permitiam navegar contra o vento, e os instrumentos de navegação: a bússola e o astrolábio">
      <path d="M10 170q40-10 80 0t80 0 80 0" style="stroke:#5aa9e6;stroke-width:4;fill:none"/>
      <path d="M30 140h170l-20 28H56z" class="terra" stroke="var(--ink)" stroke-width="2"/>
      <path d="M80 140V30M140 140V44" class="s" stroke-width="3"/>
      <path d="M80 34L40 130H80z" class="bg" stroke="var(--ink)" stroke-width="2"/><path d="M140 48L100 130H140z" class="bg" stroke="var(--ink)" stroke-width="2"/>
      <path d="M62 84h12M68 78v12M122 92h12M128 86v12" stroke="#e5484d" stroke-width="3"/>
      <circle cx="280" cy="70" r="30" class="bg" stroke="var(--ink)" stroke-width="2.5"/><path d="M280 46l6 24h-12z" fill="#e5484d"/><path d="M280 94l6-24h-12z" class="mu"/>
      <circle cx="350" cy="70" r="28" fill="none" stroke="#c98a2a" stroke-width="4"/><path d="M326 70h48M350 46v48" stroke="#c98a2a" stroke-width="2"/><path d="M332 56l36 28" class="s" stroke-width="2.5"/><circle cx="350" cy="36" r="5" fill="none" stroke="#c98a2a" stroke-width="2"/>
      <g text-anchor="middle" font-size="12"><text x="115" y="196">caravela</text><text x="280" y="124">bússola</text><text x="350" y="124">astrolábio</text></g>
      <text x="315" y="160" text-anchor="middle" class="m" font-size="11">Portugal: pioneiro no mar</text></svg>`,
    'escambo': `<svg viewBox="0 0 400 200" role="img" aria-label="Escambo: os indígenas cortavam e carregavam o pau-brasil e recebiam em troca objetos como machados, facas, espelhos e tecidos">
      <rect x="40" y="40" width="22" height="110" rx="4" style="fill:#a8432c"/><circle cx="51" cy="40" r="32" class="verde"/><circle cx="30" cy="56" r="20" class="verde"/><circle cx="74" cy="58" r="20" class="verde"/>
      <g style="fill:#a8432c"><rect x="80" y="134" width="70" height="12" rx="6"/><rect x="86" y="120" width="70" height="12" rx="6"/><rect x="92" y="106" width="64" height="12" rx="6"/></g>
      <path d="M170 84h60m-8-7 8 7-8 7M230 120h-60m8-7-8 7 8 7" class="sa" stroke-width="3"/>
      <path d="M270 70l30 30" class="s" stroke-width="5"/><path d="M262 62l20-8 4 12-16 8z" class="mu"/>
      <rect x="320" y="58" width="26" height="34" rx="12" style="fill:#c9e6f7" stroke="var(--ink)" stroke-width="2"/>
      <path d="M290 130h56l-6 20h-44z" fill="#e5484d" opacity=".8"/>
      <text x="96" y="176" text-anchor="middle" font-weight="800">pau-brasil</text><text x="96" y="192" text-anchor="middle" class="m" font-size="11">tinta vermelha</text>
      <text x="318" y="176" text-anchor="middle" font-weight="800">ferramentas, espelhos</text><text x="318" y="192" text-anchor="middle" class="m" font-size="11">tecidos</text>
      <text x="200" y="62" text-anchor="middle" class="c">escambo: troca</text></svg>`,
    'capitanias': `<svg viewBox="0 0 400 220" role="img" aria-label="Esquema das capitanias hereditárias de 1534: faixas de terra do litoral até a linha de Tordesilhas; em 1549 o governo-geral funda Salvador, a primeira capital">
      <path d="M90 14V206" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const y = 18 + i * 23, xc = [300, 330, 340, 334, 320, 300, 276, 250][i], xn = [330, 340, 334, 320, 300, 276, 250, 226][i]; return `<path d="M90 ${y}H${xc}L${xn} ${y + 23}H90z" class="${i % 2 ? 'a3' : 'a2'}" stroke="var(--c)" stroke-width="1"/>`; }).join('')}
      <path d="M300 18L330 41L340 64L334 87L320 110L300 133L276 156L250 179L226 202" class="s" stroke-width="3"/>
      <path d="M330 41L380 30" class="sm"/>
      <circle cx="322" cy="104" r="7" class="ink"/><text x="310" y="109" text-anchor="end" font-size="12" font-weight="800">Salvador, 1549</text>
      <text x="86" y="200" text-anchor="end" class="m" font-size="11">Tordesilhas</text><text x="360" y="22" class="m" font-size="11">oceano</text>
      <text x="190" y="214" text-anchor="middle" class="c" font-size="12">capitanias hereditárias, 1534</text></svg>`,
    'engenho': `<svg viewBox="0 0 400 200" role="img" aria-label="O engenho de açúcar: a cana é moída na moenda, o caldo é fervido nas caldeiras, purgado e vira açúcar exportado para a Europa">
      <g class="verde"><rect x="20" y="40" width="6" height="80" rx="2"/><rect x="32" y="30" width="6" height="90" rx="2"/><rect x="44" y="44" width="6" height="76" rx="2"/></g>
      <path d="M70 80h22m-7-6 7 6-7 6" class="s" stroke-width="2.5"/>
      <circle cx="118" cy="66" r="14" class="mu"/><circle cx="118" cy="96" r="14" class="mu"/><path d="M132 66h6M132 96h6" class="s"/>
      <path d="M150 80h22m-7-6 7 6-7 6" class="s" stroke-width="2.5"/>
      <path d="M184 70h52l-6 36h-40z" class="mu"/><path d="M188 112q6-14 12 0 6-16 12 0 6-12 12 0 6-14 12 0" class="fogo"/>
      <path d="M248 80h22m-7-6 7 6-7 6" class="s" stroke-width="2.5"/>
      <path d="M284 58h36l-6 52h-24z" class="bg" stroke="var(--ink)" stroke-width="2"/><path d="M290 64h24l-4 40h-16z" style="fill:#d8a65a"/>
      <path d="M332 80h22m-7-6 7 6-7 6" class="s" stroke-width="2.5"/>
      <path d="M362 70q14-10 28 0v40h-28z" class="bg" stroke="var(--ink)" stroke-width="2"/>
      <g text-anchor="middle" font-size="12"><text x="36" y="144">cana</text><text x="118" y="144">moenda</text><text x="210" y="144">caldeiras</text><text x="302" y="144">purgar</text><text x="376" y="144">açúcar</text></g>
      <text x="200" y="182" text-anchor="middle" class="m">Pernambuco e Bahia, séculos XVI e XVII</text></svg>`,
    'atlantico': `<svg viewBox="0 0 400 215" role="img" aria-label="O tráfico atlântico: cerca de 4,8 milhões de africanos escravizados foram trazidos à força para o Brasil, o maior destino; o açúcar ia para a Europa">
      <rect x="10" y="10" width="380" height="195" rx="14" style="fill:#7cc0e8" opacity=".35"/>
      <g class="terra" opacity=".9"><path d="M30 70L120 60L150 100L120 170L90 200L70 150L40 110Z"/><path d="M250 80L340 74L380 120L350 170L320 200L300 150L270 120Z"/><path d="M220 14L320 14L310 44L240 50Z"/></g>
      <path d="M262 120Q200 150 148 126" stroke="#e5484d" stroke-width="5" fill="none"/><path d="M158 118l-12 8 14 4" stroke="#e5484d" stroke-width="4" fill="none"/>
      <path d="M130 86Q170 40 228 38" class="sa" stroke-width="3"/><path d="M220 32l10 6-10 6" class="sa" stroke-width="3"/>
      <g font-size="12" font-weight="800"><text x="90" y="112" text-anchor="middle">Brasil</text><text x="320" y="130" text-anchor="middle">África</text><text x="270" y="34" text-anchor="middle">Europa</text></g>
      <text x="206" y="166" text-anchor="middle" style="fill:#e5484d;font-weight:900">~4,8 milhões</text><text x="206" y="182" text-anchor="middle" class="m" font-size="11">africanos escravizados</text>
      <text x="160" y="58" text-anchor="end" class="c" font-size="12">açúcar</text></svg>`,
    'quinto': `<svg viewBox="0 0 400 200" role="img" aria-label="O quinto: de cada cinco partes de ouro, uma, ou seja 20 por cento, ia para a Coroa portuguesa">
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${40 + i * 56} 110h44l-8-26h-28z" class="${i === 4 ? 'a' : 'ouro'}" stroke="var(--ink)" stroke-width="1.5"/>`).join('')}
      <path d="M254 76q20-40 70-36" class="sa" stroke-width="3"/><path d="M318 34l8 6-10 4" class="sa" stroke-width="3"/>
      <path d="M330 52l10-18 10 12 10-12 10 18z" class="a"/><rect x="330" y="52" width="40" height="8" class="a"/>
      <text x="350" y="80" text-anchor="middle" font-weight="800">Coroa</text>
      <text x="152" y="140" text-anchor="middle" font-weight="800">4/5 ficavam</text><text x="264" y="140" text-anchor="middle" class="c">1/5 = 20%</text>
      <text x="200" y="176" text-anchor="middle" class="m">atrasou? vinha a derrama, a cobrança forçada</text></svg>`,
    'linha-ouro': `<svg viewBox="0 0 400 200" role="img" aria-label="Linha do tempo do ouro: bandeirantes acham ouro em Minas no fim do século XVII; a capital vai para o Rio em 1763; a Inconfidência Mineira em 1789; Tiradentes é enforcado em 1792">
      ${linha([[50, '~1690', 'ouro em Minas', 'bandeirantes', 1], [150, '1763', 'capital no Rio', '', 0], [260, '1789', 'Inconfidência', 'delatada', 1], [350, '1792', 'Tiradentes', '21 de abril', 0]])}</svg>`
  });
})();

Object.assign(window.AULAS = window.AULAS || {}, {
  'his-2-1': [
    { h: 'Um mundo rural',
      txt: '<p>Depois de <b>476</b>, na Europa ocidental, o comércio e as cidades encolheram. A principal riqueza passou a ser <b>a terra</b>, organizada em <b>feudos</b>.</p>' },
    { h: 'O feudo', fig: 'feudo', leg: 'Uma pequena economia quase fechada.',
      txt: '<p>Os <b>servos</b> trabalhavam a terra e <b>não podiam deixá-la</b> livremente. Deviam obrigações ao senhor, como a <b>corveia</b> (dias de trabalho gratuito nas terras dele) e a <b>talha</b> (parte da produção).</p>' },
    { h: 'As três ordens', fig: 'piramide-feudal', leg: 'Uma sociedade quase sem mobilidade.',
      txt: '<p>Entre nobres havia laços de <b>suserania e vassalagem</b>: o <b>suserano</b> concedia terra e o <b>vassalo</b> jurava fidelidade e ajuda militar.</p><p>A sociedade se dividia em <b>clero</b> (os que rezam), <b>nobreza</b> (os que guerreiam) e <b>servos</b> (os que trabalham).</p>',
      nota: ['lembre', 'Riqueza: a terra. Corveia: trabalho grátis; talha: parte da produção. Suserano dá terra; vassalo jura fidelidade. Clero, nobreza, servos.'] }
  ],
  'his-2-2': [
    { h: 'Guardiões dos livros', fig: 'copista', leg: 'Antes da imprensa, tudo à mão.',
      txt: '<p>A <b>Igreja Católica</b> foi a instituição mais poderosa da Idade Média. Nos mosteiros, <b>monges copistas</b> reproduziam à mão e preservavam textos antigos.</p>' },
    { h: 'O Cisma',
      txt: '<p>Em <b>1054</b>, o <b>Cisma do Oriente</b> separou a Igreja de Roma (católica) da de Constantinopla (ortodoxa). Antes, em <b>476</b>, caíra Roma do Ocidente; Constantinopla só cairia em <b>1453</b>.</p>' },
    { h: 'As Cruzadas', fig: 'cruzadas', leg: 'Caminhos até a Terra Santa.',
      txt: '<p>As <b>Cruzadas</b> (1096–1291) foram expedições militares cristãs para tomar <b>Jerusalém e a Terra Santa</b>. A primeira partiu em <b>1096</b>. Fracassaram no objetivo final, mas ajudaram a <b>reabrir o comércio</b> entre Europa e Oriente pelo Mediterrâneo.</p>',
      nota: ['lembre', '476: queda de Roma. 1054: Cisma (católica × ortodoxa). 1096: 1ª Cruzada. 1453: queda de Constantinopla. Cruzadas reabriram o comércio.'] }
  ],
  'his-2-3': [
    { h: 'O Islã', fig: 'expansao-isla', leg: 'Da Arábia à Península Ibérica.',
      txt: '<p>O <b>Islã</b> surgiu na Arábia com o profeta <b>Maomé</b>. Em <b>622</b>, ele saiu de Meca para Medina: é a <b>Hégira</b>, marco inicial do calendário islâmico. Em <b>711</b>, os muçulmanos chegaram à Península Ibérica.</p>' },
    { h: 'Ciência islâmica', fig: 'algarismos', leg: 'Palavras e números que herdamos.',
      txt: '<p>O mundo islâmico medieval foi um centro de ciência. De <b>al-Khwarizmi</b> vêm as palavras <b>"álgebra"</b> (de al-jabr) e "algoritmo". Os algarismos <b>indo-arábicos</b> que usamos chegaram à Europa por eles.</p>' },
    { h: 'Bizâncio',
      txt: '<p>No Oriente, o <b>Império Bizantino</b> continuou Roma, com capital em <b>Constantinopla</b>. O imperador <b>Justiniano</b> reuniu as leis romanas num código e ergueu a Hagia Sophia. Em <b>1453</b>, os turcos <b>otomanos</b> tomaram a cidade, hoje Istambul.</p>',
      nota: ['lembre', 'Maomé; Hégira em 622. 711: Península Ibérica. al-Khwarizmi: álgebra. Algarismos indo-arábicos. Bizâncio: Constantinopla, Justiniano; 1453.'] }
  ],
  'his-3-1': [
    { h: 'Renascer a Antiguidade',
      txt: '<p>O <b>Renascimento</b> (séculos XIV a XVI) começou na <b>Itália</b>, sobretudo em Florença, com o apoio de <b>mecenas</b> como a família <b>Médici</b>. Retomava a arte e o pensamento da Antiguidade grega e romana.</p>' },
    { h: 'O ser humano no centro', fig: 'teo-antropo', leg: 'Uma mudança de foco.',
      txt: '<p>O <b>humanismo</b> e o <b>antropocentrismo</b> colocavam o <b>ser humano no centro</b> das atenções. Grandes nomes: <b>Leonardo da Vinci</b> (Mona Lisa), <b>Michelangelo</b> (teto da Capela Sistina) e Rafael.</p>' },
    { h: 'A prensa', fig: 'prensa', leg: 'A revolução da informação.',
      txt: '<p>Por volta de <b>1450</b>, <b>Gutenberg</b> criou a prensa de tipos móveis na Europa. Os livros ficaram mais baratos e as ideias passaram a circular muito mais rápido.</p>',
      nota: ['lembre', 'Itália, Florença, Médici. Antropocentrismo. Da Vinci: Mona Lisa; Michelangelo: Capela Sistina. Gutenberg: prensa, ~1450.'] }
  ],
  'his-3-2': [
    { h: 'As 95 teses', fig: 'teses', leg: 'O protesto que dividiu a Europa.',
      txt: '<p>Em <b>1517</b>, o monge <b>Martinho Lutero</b> publicou suas <b>95 teses</b>, criticando a <b>venda de indulgências</b> (o perdão de pecados em troca de dinheiro). Defendia a salvação pela fé e traduziu a Bíblia para o alemão; a prensa espalhou suas ideias.</p>' },
    { h: 'Novas igrejas', fig: 'arvore-igrejas', leg: 'Os galhos do cristianismo.',
      txt: '<p><b>João Calvino</b>, em Genebra, pregou a <b>predestinação</b>. Na Inglaterra, <b>Henrique VIII</b> rompeu com o papa e criou a <b>Igreja Anglicana</b> (1534).</p>' },
    { h: 'A Contrarreforma',
      txt: '<p>A Igreja Católica respondeu com a <b>Contrarreforma</b>: o <b>Concílio de Trento</b> (1545–1563) e a <b>Companhia de Jesus</b> (os jesuítas), de <b>Inácio de Loyola</b>, que teve papel central no Brasil colonial.</p>',
      nota: ['lembre', 'Lutero, 1517: 95 teses contra indulgências. Calvino: predestinação. Henrique VIII: anglicana. Trento e jesuítas (Loyola).'] }
  ],
  'his-3-3': [
    { h: 'Portugal no mar', fig: 'caravela', leg: 'Tecnologia de ponta no século XV.',
      txt: '<p>Portugal foi pioneiro, com a <b>caravela</b>, a <b>bússola</b> e o <b>astrolábio</b>. Em <b>1488</b>, <b>Bartolomeu Dias</b> contornou o <b>Cabo da Boa Esperança</b>, no sul da África.</p>' },
    { h: 'Novos caminhos', fig: 'rotas', leg: 'Rotas esquemáticas.',
      txt: '<p>Em <b>1492</b>, <b>Colombo</b>, a serviço da Espanha, chegou à América. Em <b>1494</b>, o <b>Tratado de Tordesilhas</b> dividiu as terras entre Portugal e Espanha. Em <b>1498</b>, <b>Vasco da Gama</b> chegou à <b>Índia por mar</b>, e em <b>1500</b> <b>Cabral</b> chegou ao Brasil.</p>' },
    { h: 'A volta ao mundo',
      txt: '<p>A expedição de <b>Fernão de Magalhães</b> (1519–1522) fez a primeira volta ao mundo. Magalhães <b>morreu nas Filipinas</b>; quem completou a viagem foi <b>Elcano</b>, com só 18 dos cerca de 240 homens.</p>',
      nota: ['lembre', 'Dias 1488 (Boa Esperança). Colombo 1492 (América). Tordesilhas 1494. Gama 1498 (Índia). Cabral 1500. Magalhães morreu; Elcano completou.'] }
  ],
  'his-4-1': [
    { h: 'Antes de 1500',
      txt: '<p>Antes de 1500, viviam aqui milhões de <b>indígenas</b>, de centenas de povos, de grandes troncos como o <b>Tupi</b> e o <b>Macro-Jê</b>. As estimativas variam, mas falam em alguns milhões de pessoas.</p>' },
    { h: 'A chegada', fig: 'escambo', leg: 'A primeira riqueza.',
      txt: '<p>A frota de Cabral chegou em <b>22 de abril de 1500</b>, no litoral da Bahia. A carta de <b>Pero Vaz de Caminha</b> ao rei é chamada de "certidão de nascimento" do Brasil.</p><p>A primeira riqueza explorada foi o <b>pau-brasil</b>, obtido por <b>escambo</b> (troca) com os indígenas.</p>' },
    { h: 'Ocupar a terra', fig: 'capitanias', leg: 'Faixas doadas a particulares.',
      txt: '<p>Para ocupar a terra, vieram as <b>capitanias hereditárias</b> (<b>1534</b>) e depois o <b>governo-geral</b> (1549), com <b>Tomé de Sousa</b>, primeiro governador-geral, fundando <b>Salvador</b>, a primeira capital.</p>',
      nota: ['lembre', '22/4/1500. Caminha: certidão de nascimento. Pau-brasil por escambo. Capitanias: 1534. Tomé de Sousa: Salvador, 1549.'] }
  ],
  'his-4-2': [
    { h: 'O açúcar', fig: 'engenho', leg: 'Da cana ao açúcar.',
      txt: '<p>Nos séculos XVI e XVII, o açúcar produzido nos <b>engenhos</b> do Nordeste, sobretudo em Pernambuco e na Bahia, era a grande riqueza da colônia.</p>' },
    { h: 'A escravidão', fig: 'atlantico', leg: 'A maior migração forçada da história.',
      txt: '<p>Essa economia se apoiou na <b>escravidão</b>. Cerca de <b>4,8 milhões</b> de africanos escravizados desembarcaram no Brasil, o <b>maior destino</b> do tráfico atlântico.</p><p>Muitos resistiram e fugiram para os <b>quilombos</b>. O maior foi <b>Palmares</b>, liderado por <b>Zumbi</b>, morto em <b>20 de novembro de 1695</b>, hoje Dia da Consciência Negra.</p>' },
    { h: 'Os holandeses',
      txt: '<p>Os <b>holandeses</b> ocuparam <b>Pernambuco</b> de 1630 a 1654, com destaque para o governo de <b>Maurício de Nassau</b>, que trouxe artistas e cientistas a Recife.</p>',
      nota: ['lembre', 'Engenhos: açúcar no Nordeste. ~4,8 milhões de escravizados: maior destino. Palmares e Zumbi (20/11). Nassau: Pernambuco holandês.'] }
  ],
  'his-4-3': [
    { h: 'A corrida do ouro', fig: 'linha-ouro', leg: 'O século XVIII em Minas.',
      txt: '<p>No fim do século XVII, os <b>bandeirantes</b>, em expedições pelo interior, encontraram ouro em Minas Gerais. Cidades como Vila Rica (hoje Ouro Preto) cresceram, e em <b>1763</b> a capital passou de Salvador para o <b>Rio de Janeiro</b>.</p>' },
    { h: 'O quinto', fig: 'quinto', leg: 'A parte da Coroa.',
      txt: '<p>A Coroa cobrava o <b>quinto</b> (20% do ouro). Quando a cobrança atrasava, havia a <b>derrama</b>, a cobrança forçada. Nas igrejas mineiras brilhou o barroco de <b>Aleijadinho</b>, escultor e arquiteto.</p>' },
    { h: 'A Inconfidência',
      txt: '<p>Contra os impostos, a <b>Inconfidência Mineira</b> (1789) planejou uma revolta, mas foi delatada. <b>Tiradentes</b> foi enforcado em <b>21 de abril de 1792</b>.</p>',
      nota: ['lembre', 'Bandeirantes acham ouro. 1763: capital no Rio. Quinto = 20%; derrama. Aleijadinho: barroco. Inconfidência (1789); Tiradentes (1792).'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'his-2-1': [
    { t: 'lacuna', frase: 'O nobre que recebia terra e jurava fidelidade era o ___.', o: ['vassalo', 'suserano', 'servo', 'clérigo'], c: 0, e: 'O suserano concedia a terra.' },
    { t: 'ordem', p: 'Ordene, do topo à base da sociedade feudal', itens: ['Clero', 'Nobreza', 'Servos'], e: 'Os que rezam, os que guerreiam, os que trabalham.' }
  ],
  'his-2-2': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Queda de Roma do Ocidente', 'Cisma do Oriente', 'Primeira Cruzada', 'Queda de Constantinopla'], e: '476, 1054, 1096 e 1453.' },
    { t: 'lacuna', frase: 'Depois do Cisma, a Igreja de Constantinopla ficou conhecida como ___.', o: ['ortodoxa', 'católica', 'anglicana', 'luterana'], c: 0, e: 'A de Roma é a católica.' }
  ],
  'his-2-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Hégira', 'Muçulmanos na Península Ibérica', 'Cisma do Oriente', 'Otomanos tomam Constantinopla'], e: '622, 711, 1054 e 1453.' },
    { t: 'lacuna', frase: 'Hoje, Constantinopla se chama ___.', o: ['Istambul', 'Atenas', 'Cairo', 'Meca'], c: 0, e: 'Fica na Turquia.' }
  ],
  'his-3-1': [
    { t: 'lacuna', frase: 'Os ___ financiavam artistas, como os Médici em Florença.', o: ['mecenas', 'vassalos', 'copistas', 'servos'], c: 0, e: 'Mecenato: apoio às artes.' },
    { t: 'lacuna', frase: 'A Mona Lisa foi pintada por ___.', o: ['Leonardo da Vinci', 'Michelangelo', 'Rafael', 'Gutenberg'], c: 0, e: 'Michelangelo pintou a Capela Sistina.' }
  ],
  'his-3-2': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['95 teses de Lutero', 'Igreja Anglicana', 'Início do Concílio de Trento'], e: '1517, 1534 e 1545.' },
    { t: 'lacuna', frase: 'Os jesuítas pertenciam à Companhia de ___.', o: ['Jesus', 'Trento', 'Genebra', 'Roma'], c: 0, e: 'Fundada por Inácio de Loyola.' }
  ],
  'his-3-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Bartolomeu Dias', 'Colombo', 'Tordesilhas', 'Vasco da Gama', 'Cabral'], e: '1488, 1492, 1494, 1498 e 1500.' },
    { t: 'lacuna', frase: 'Quem completou a primeira volta ao mundo foi ___.', o: ['Elcano', 'Magalhães', 'Colombo', 'Cabral'], c: 0, e: 'Magalhães morreu nas Filipinas.' }
  ],
  'his-4-1': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Chegada de Cabral', 'Capitanias hereditárias', 'Governo-geral e Salvador'], e: '1500, 1534 e 1549.' },
    { t: 'lacuna', frase: 'Os grandes troncos linguísticos indígenas incluem o Tupi e o ___.', o: ['Macro-Jê', 'Latim', 'Banto', 'Quéchua'], c: 0, e: 'São centenas de povos.' }
  ],
  'his-4-2': [
    { t: 'lacuna', frase: 'O Dia da Consciência Negra, 20 de novembro, lembra ___.', o: ['Zumbi', 'Nassau', 'Tiradentes', 'Cabral'], c: 0, e: 'Líder de Palmares, morto em 1695.' },
    { t: 'ordem', p: 'Ordene a produção do açúcar', itens: ['Cortar a cana', 'Moer na moenda', 'Ferver o caldo nas caldeiras', 'Purgar e embalar o açúcar'], e: 'Do canavial ao porto.' }
  ],
  'his-4-3': [
    { t: 'lacuna', frase: 'Vila Rica é a atual ___.', o: ['Ouro Preto', 'Salvador', 'Recife', 'Mariana'], c: 0, e: 'Cidade do barroco mineiro.' },
    { t: 'lacuna', frase: 'O quinto correspondia a ___ do ouro.', o: ['20%', '5%', '50%', '10%'], c: 0, e: 'Um quinto = 1/5.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'his-2-1': { apos: 1, p: 'A corveia era…', o: ['Trabalho gratuito nas terras do senhor', 'Um imposto em dinheiro ao rei'], c: 0, e: 'A talha era a parte da produção.' },
  'his-2-2': { apos: 1, p: 'O Cisma de 1054 separou…', o: ['Católicos e ortodoxos', 'Católicos e protestantes'], c: 0, e: 'Os protestantes vieram em 1517.' },
  'his-2-3': { apos: 0, p: 'A Hégira marca…', o: ['O início do calendário islâmico', 'A queda de Constantinopla'], c: 0, e: 'Foi em 622.' },
  'his-3-1': { apos: 1, p: 'Antropocentrismo significa…', o: ['O ser humano no centro', 'Deus no centro'], c: 0, e: 'Deus no centro é o teocentrismo.' },
  'his-3-2': { apos: 0, p: 'Lutero criticou…', o: ['A venda de indulgências', 'A prensa de Gutenberg'], c: 0, e: 'A prensa, aliás, espalhou suas ideias.' },
  'his-3-3': { apos: 1, p: 'Quem chegou à Índia por mar em 1498?', o: ['Vasco da Gama', 'Colombo'], c: 0, e: 'Colombo chegou à América.' },
  'his-4-1': { apos: 1, p: 'O pau-brasil era obtido por…', o: ['Escambo com os indígenas', 'Compra em moeda'], c: 0, e: 'Troca por objetos.' },
  'his-4-2': { apos: 1, p: 'O maior quilombo foi…', o: ['Palmares', 'Vila Rica'], c: 0, e: 'Liderado por Zumbi.' },
  'his-4-3': { apos: 1, p: 'A derrama era…', o: ['Cobrança forçada de impostos atrasados', 'Uma festa religiosa'], c: 0, e: 'Foi o estopim da Inconfidência.' }
});
