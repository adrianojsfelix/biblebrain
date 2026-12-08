/* Aulas ilustradas de História: unidades 5 a 7 (Revoluções, Brasil Império e República, Século XX). */
(() => {
  // linha do tempo: [x, ano, título, subtítulo, acima?]
  const linha = (itens, y = 100) => `<path d="M14 ${y}H386" class="s" stroke-width="3"/>` + itens.map(([x, ano, t, sub, cima]) => {
    const d = cima ? -1 : 1;
    return `<circle cx="${x}" cy="${y}" r="7" class="a"/><path d="M${x} ${y + d * 8}v${d * 6}" class="s"/>` +
      `<text x="${x}" y="${y + (cima ? -20 : 30)}" text-anchor="middle" font-weight="900" font-size="13" class="c">${ano}</text>` +
      `<text x="${x}" y="${y + (cima ? -37 : 47)}" text-anchor="middle" font-size="12">${t}</text>` +
      (sub ? `<text x="${x}" y="${y + (cima ? -53 : 63)}" text-anchor="middle" class="m" font-size="11">${sub}</text>` : '');
  }).join('');
  const pessoa = (x, y, pele, roupa) => `<path d="M${x - 11} ${y + 22}a11 11 0 0 1 22 0z" style="fill:${roupa}"/><circle cx="${x}" cy="${y + 4}" r="7" style="fill:${pele}"/>`;
  const PELES = ['#b07a4f', '#7a5230', '#e0b48a', '#5a3a22', '#c98d5e'];
  const ROUPAS = ['#f6c90e', '#1f9d55', '#3b82f6', '#e5484d', '#f6c90e', '#ffffff'];
  const predio = (x, w, h, cor) => {
    let s = `<rect x="${x}" y="${170 - h}" width="${w}" height="${h}" style="fill:${cor}"/>`;
    for (let yy = 180 - h; yy < 160; yy += 16) for (let xx = x + 6; xx < x + w - 8; xx += 14) s += `<rect x="${xx}" y="${yy}" width="7" height="8" style="fill:#f3d58a"/>`;
    return s;
  };

  Object.assign(window.FIG = window.FIG || {}, {
    'tres-poderes': `<svg viewBox="0 0 400 212" role="img" aria-label="A divisão em três poderes proposta por Montesquieu em 1748: o Executivo governa, o Legislativo faz as leis e o Judiciário julga">
      <path d="M60 62L200 18L340 62z" class="a2" stroke="var(--c)" stroke-width="2"/>
      <text x="200" y="52" text-anchor="middle" font-weight="900" font-size="12">Montesquieu, 1748</text>
      <rect x="54" y="62" width="292" height="10" class="a"/>
      ${[90, 175, 260].map(x => `<rect x="${x}" y="72" width="50" height="90" class="a3" stroke="var(--c)" stroke-width="1.5"/><path d="M${x + 13} 78v78M${x + 25} 78v78M${x + 37} 78v78" class="sa" opacity=".45"/>`).join('')}
      <rect x="44" y="162" width="312" height="10" class="a"/>
      <g text-anchor="middle" font-weight="800" font-size="13"><text x="115" y="192">Executivo</text><text x="200" y="192">Legislativo</text><text x="285" y="192">Judiciário</text></g>
      <g text-anchor="middle" class="m" font-size="11"><text x="115" y="207" class="m">governa</text><text x="200" y="207" class="m">faz as leis</text><text x="285" y="207" class="m">julga</text></g></svg>`,
    'iluministas': `<svg viewBox="0 0 400 215" role="img" aria-label="Os iluministas e suas ideias, em volta da luz da razão: Montesquieu, os três poderes; Voltaire, a tolerância; Rousseau, a soberania popular; Adam Smith, o liberalismo econômico">
      <path d="M154 52L176 86M246 52L224 86M154 162L176 128M246 162L224 128" class="sm"/>
      <g style="stroke:#f6b400;stroke-width:3;stroke-linecap:round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<path d="M${(200 + 36 * Math.cos(r)).toFixed(1)} ${(107 + 36 * Math.sin(r)).toFixed(1)}L${(200 + 46 * Math.cos(r)).toFixed(1)} ${(107 + 46 * Math.sin(r)).toFixed(1)}"/>`; }).join('')}</g>
      <circle cx="200" cy="107" r="30" class="ouro"/><text x="200" y="112" text-anchor="middle" font-weight="900" style="fill:#1c1c24">razão</text>
      ${[[14, 14, 'Montesquieu', 'três poderes'], [246, 14, 'Voltaire', 'tolerância e liberdade'], [14, 138, 'Rousseau', 'soberania popular'], [246, 138, 'Adam Smith', 'liberalismo, 1776']].map(([x, y, n, i]) =>
        `<rect x="${x}" y="${y}" width="140" height="62" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/><text x="${x + 70}" y="${y + 27}" text-anchor="middle" font-weight="900" font-size="13">${n}</text><text x="${x + 70}" y="${y + 46}" text-anchor="middle" class="m" font-size="11">${i}</text>`).join('')}</svg>`,
    'linha-revolucoes': `<svg viewBox="0 0 400 200" role="img" aria-label="Linha do tempo: independência dos EUA em 1776, queda da Bastilha em 1789, o Terror em 1793 e 1794, golpe de Napoleão em 1799, Napoleão imperador em 1804 e derrota em Waterloo em 1815">
      ${linha([[48, '1776', 'dos EUA', 'Independência', true], [120, '1789', 'Bastilha', '14 de julho', false], [200, '1799', 'de Napoleão', 'golpe', true], [280, '1804', 'Napoleão', 'imperador', false], [356, '1815', 'Waterloo', 'derrota em', true]])}
      <path d="M166 106V172" style="stroke:var(--bad);stroke-width:2;stroke-dasharray:4 3"/><circle cx="166" cy="100" r="5" style="fill:var(--bad)"/>
      <text x="166" y="188" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--bad)">Terror, 1793–94</text></svg>`,
    'lema': `<svg viewBox="0 0 400 205" role="img" aria-label="A bandeira tricolor da França e o lema da Revolução Francesa: Liberdade, Igualdade, Fraternidade">
      <rect x="80" y="16" width="80" height="110" style="fill:#2453a6"/><rect x="160" y="16" width="80" height="110" style="fill:#f5f5f5"/><rect x="240" y="16" width="80" height="110" style="fill:#d9363e"/>
      <rect x="80" y="16" width="240" height="110" fill="none" style="stroke:#9a9aa6;stroke-width:1"/>
      <g text-anchor="middle" font-weight="900" font-size="13"><text x="120" y="152">Liberdade</text><text x="200" y="152">Igualdade</text><text x="280" y="152">Fraternidade</text></g>
      <text x="200" y="182" text-anchor="middle" class="m" font-size="11">Bastilha, 14/7/1789 · Declaração dos Direitos do Homem</text></svg>`,
    'fabrica': `<svg viewBox="0 0 400 215" role="img" aria-label="Uma fábrica inglesa por volta de 1760, com chaminés soltando fumaça, e a cadeia da máquina a vapor: o carvão aquece a água, o vapor move as máquinas">
      <g style="fill:#9aa0ad" opacity=".7"><circle cx="70" cy="30" r="10"/><circle cx="84" cy="20" r="12"/><circle cx="160" cy="20" r="10"/><circle cx="176" cy="12" r="11"/></g>
      <rect x="60" y="40" width="16" height="70" style="fill:#6b6b78"/><rect x="152" y="30" width="16" height="80" style="fill:#6b6b78"/>
      <path d="M30 180V110L70 90V110L110 90V110L150 90V110L190 90V180z" class="terra" stroke="var(--ink)" stroke-width="1.5"/>
      ${[44, 84, 124, 164].map(x => `<rect x="${x}" y="124" width="14" height="16" class="ouro"/><rect x="${x}" y="150" width="14" height="16" class="ouro"/>`).join('')}
      <path d="M14 180H210" class="s" stroke-width="2"/>
      <path d="M276 62l5-12 11-2 7 9-4 7zM290 70l6-10 10 1 3 9-8 5z" style="fill:#55555f;stroke:#9aa0ad;stroke-width:1"/>
      <path d="M290 78v14" class="sa" stroke-width="2"/><path d="M285 88l5 6 5-6" class="sa" stroke-width="2" fill="none"/>
      <g style="fill:#c9ccd6"><circle cx="282" cy="112" r="9"/><circle cx="293" cy="106" r="11"/><circle cx="302" cy="114" r="8"/></g>
      <path d="M290 126v14" class="sa" stroke-width="2"/><path d="M285 136l5 6 5-6" class="sa" stroke-width="2" fill="none"/>
      <circle cx="292" cy="164" r="15" fill="none" stroke="var(--c)" stroke-width="7" stroke-dasharray="5 4"/><circle cx="292" cy="164" r="12" class="a"/><circle cx="292" cy="164" r="4" class="bg"/>
      <g font-size="12" font-weight="800"><text x="322" y="68">carvão</text><text x="322" y="116">vapor</text><text x="322" y="132" class="m" font-size="10">(Watt)</text><text x="322" y="169">máquinas</text></g>
      <text x="110" y="204" text-anchor="middle" class="m" font-size="11">Inglaterra, ~1760: fábricas têxteis</text></svg>`,
    'duas-revolucoes': `<svg viewBox="0 0 400 212" role="img" aria-label="As duas fases da Revolução Industrial: a primeira, por volta de 1760, com carvão, vapor e tecidos; a segunda, no fim do século XIX, com eletricidade, petróleo e aço">
      <rect x="14" y="10" width="180" height="168" rx="14" fill="none" stroke="var(--c)" stroke-width="2"/><rect x="206" y="10" width="180" height="168" rx="14" fill="none" stroke="var(--c)" stroke-width="2"/>
      <text x="104" y="36" text-anchor="middle" font-weight="900" class="c">1ª fase, ~1760</text><text x="296" y="36" text-anchor="middle" font-weight="900" class="c">2ª fase, fim do séc. XIX</text>
      <path d="M36 100l6-14 12-2 8 10-4 8zM48 108l6-11 11 1 3 10-9 5z" style="fill:#55555f;stroke:#9aa0ad;stroke-width:1"/>
      <g style="fill:#c9ccd6"><circle cx="96" cy="96" r="10"/><circle cx="108" cy="88" r="12"/><circle cx="118" cy="98" r="9"/></g>
      <rect x="146" y="74" width="24" height="6" class="terra"/><rect x="146" y="106" width="24" height="6" class="terra"/><rect x="150" y="80" width="16" height="26" style="fill:#e5484d"/><path d="M150 86h16M150 93h16M150 100h16" style="stroke:#b3262c;stroke-width:1"/>
      <path d="M242 62v-8M224 70l-6-5M260 70l6-5" class="sa" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="242" cy="86" r="14" class="ouro"/><rect x="236" y="100" width="12" height="10" style="fill:#8b8f9c"/>
      <path d="M296 70C306 86 312 94 312 102a16 16 0 0 1-32 0c0-8 6-16 16-32z" style="fill:#3a3a44;stroke:#9aa0ad;stroke-width:1.5"/>
      <path d="M332 76h36v7h-14v20h14v7h-36v-7h14v-20h-14z" style="fill:#8b8f9c"/>
      <g text-anchor="middle" font-size="11" font-weight="800"><text x="50" y="146">carvão</text><text x="106" y="146">vapor</text><text x="158" y="146">tecidos</text><text x="236" y="146" style="font-size:11px">eletricidade</text><text x="300" y="146" style="font-size:11px">petróleo</text><text x="350" y="146">aço</text></g>
      <text x="200" y="202" text-anchor="middle" class="m" font-size="11">mais energia, fábricas maiores, produção em massa</text></svg>`,

    'linha-imperio': `<svg viewBox="0 0 400 200" role="img" aria-label="Linha do tempo do Brasil Império: família real chega em 1808, independência em 1822, Constituição de 1824 com o Poder Moderador, Regência de 1831 a 1840, Guerra do Paraguai de 1864 a 1870 e fim do Império em 1889">
      ${linha([[44, '1808', 'chega ao Rio', 'família real', true], [106, '1822', 'Independência', '7 de setembro', false], [168, '1824', 'Poder Moderador', 'Constituição', true], [230, '1831', 'Regência', 'até 1840', false], [292, '1864', 'do Paraguai', 'Guerra', true], [356, '1889', 'fim do', 'Império', false]])}</svg>`,
    'quatro-poderes': `<svg viewBox="0 0 400 212" role="img" aria-label="Os quatro poderes da Constituição de 1824: o Poder Moderador, exclusivo do imperador, acima do Executivo, do Legislativo e do Judiciário">
      <path d="M176 40L180 14L190 28L200 10L210 28L220 14L224 40z" class="ouro"/><rect x="176" y="40" width="48" height="8" class="ouro"/>
      <text x="200" y="68" text-anchor="middle" font-weight="900" class="c">Poder Moderador</text><text x="200" y="83" text-anchor="middle" class="m" font-size="11">só do imperador</text>
      <path d="M200 90L85 116M200 90V116M200 90L315 116" class="sm"/>
      ${[[30, 'Executivo'], [145, 'Legislativo'], [260, 'Judiciário']].map(([x, t]) => `<rect x="${x}" y="118" width="110" height="46" rx="10" class="a3" stroke="var(--c)" stroke-width="1.5"/><text x="${x + 55}" y="146" text-anchor="middle" font-weight="800" font-size="13">${t}</text>`).join('')}
      <text x="200" y="196" text-anchor="middle" class="m" font-size="11">Constituição de 1824, outorgada por D. Pedro I</text></svg>`,
    'leis-abolicao': `<svg viewBox="0 0 400 222" role="img" aria-label="Escada das leis abolicionistas: Eusébio de Queirós em 1850 acaba com o tráfico, Ventre Livre em 1871, Sexagenários em 1885 e Lei Áurea em 13 de maio de 1888">
      ${[[18, 150, '1850', .35], [106, 120, '1871', .55], [194, 90, '1885', .75], [282, 50, '1888', 1]].map(([x, t, a, o]) => `<rect x="${x}" y="${t}" width="86" height="${180 - t}" class="a" opacity="${o}"/><text x="${x + 43}" y="${t - 8}" text-anchor="middle" font-weight="900" font-size="13" class="c">${a}</text>`).join('')}
      <text x="325" y="80" text-anchor="middle" class="w" font-weight="800" font-size="12">13 de maio</text>
      <g text-anchor="middle" font-size="10" font-weight="800"><text x="60" y="196" style="font-size:11px">Eusébio de Queirós</text><text x="149" y="196">Ventre Livre</text><text x="237" y="196">Sexagenários</text><text x="325" y="196">Lei Áurea</text></g>
      <g text-anchor="middle" class="m" font-size="10"><text x="61" y="211" class="m">fim do tráfico</text><text x="149" y="211" class="m">filhos livres</text><text x="237" y="211" class="m">maiores de 60</text><text x="325" y="211" class="m">abolição</text></g></svg>`,
    'abolicionistas': `<svg viewBox="0 0 400 212" role="img" aria-label="Quatro abolicionistas: Joaquim Nabuco, político; José do Patrocínio, jornalista; André Rebouças, engenheiro; Luís Gama, advogado que libertou centenas de pessoas">
      ${[[52, 'Joaquim|Nabuco', 'político', '#e0b48a'], [150, 'José do|Patrocínio', 'jornalista', '#7a5230'], [248, 'André|Rebouças', 'engenheiro', '#8a5a3a'], [346, 'Luís|Gama', 'advogado', '#5a3a22']].map(([x, n, p, pele]) =>
        `<path d="M${x - 28} 122a28 28 0 0 1 56 0z" class="a"/><path d="M${x - 6} 96l6 10 6-10" style="fill:#f5f5f5"/><circle cx="${x}" cy="76" r="18" style="fill:${pele}"/>
        <text x="${x}" y="142" text-anchor="middle" font-weight="900" font-size="12">${n.split('|')[0]}</text><text x="${x}" y="156" text-anchor="middle" font-weight="900" font-size="12">${n.split('|')[1]}</text><text x="${x}" y="171" text-anchor="middle" class="m" font-size="10.5">${p}</text>`).join('')}
      <text x="346" y="185" text-anchor="middle" class="c" font-weight="800" font-size="10.5">libertou centenas</text>
      <text x="200" y="206" text-anchor="middle" class="m" font-size="11">a abolição foi conquistada com muita luta</text></svg>`,
    'cafe-com-leite': `<svg viewBox="0 0 400 205" role="img" aria-label="A política do café com leite na República Velha: as elites de São Paulo, do café, e de Minas Gerais, do leite, se revezavam na presidência">
      <path d="M84 60h72v40a36 36 0 0 1-72 0z" style="fill:#6b4226;stroke:#3a2414;stroke-width:2"/><path d="M156 72a12 12 0 0 1 0 24" fill="none" style="stroke:#3a2414;stroke-width:4"/>
      <path d="M244 60h72v40a36 36 0 0 1-72 0z" style="fill:#f4efe4;stroke:#b9b2a2;stroke-width:2"/><path d="M316 72a12 12 0 0 1 0 24" fill="none" style="stroke:#b9b2a2;stroke-width:4"/>
      <ellipse cx="120" cy="140" rx="50" ry="6" style="fill:#c9ccd6"/><ellipse cx="280" cy="140" rx="50" ry="6" style="fill:#c9ccd6"/>
      <path d="M170 54Q200 28 230 54" class="sa" stroke-width="2.5" fill="none"/><path d="M222 46l8 8-11 2" class="sa" stroke-width="2.5" fill="none"/>
      <path d="M230 118Q200 144 170 118" class="sa" stroke-width="2.5" fill="none"/><path d="M178 126l-8-8 11-2" class="sa" stroke-width="2.5" fill="none"/>
      <text x="200" y="22" text-anchor="middle" class="m" font-size="10.5">revezamento</text>
      <g text-anchor="middle"><text x="120" y="164" font-weight="900">café</text><text x="120" y="179" class="m" font-size="11">São Paulo</text><text x="280" y="164" font-weight="900">leite</text><text x="280" y="179" class="m" font-size="11">Minas Gerais</text></g>
      <text x="200" y="200" text-anchor="middle" class="m" font-size="11">República Velha, 1889–1930: os coronéis controlavam o voto</text></svg>`,
    'linha-vargas': `<svg viewBox="0 0 400 200" role="img" aria-label="Linha do tempo da Era Vargas: Revolução de 1930, Estado Novo de 1937 a 1945, salário mínimo em 1940, CLT em 1943, volta eleito em 1951, Petrobras em 1953 e morte em 1954">
      <path d="M14 110H386" class="s" stroke-width="3"/>
      <rect x="110" y="96" width="120" height="28" rx="6" class="a2" stroke="var(--c)" stroke-width="1.5"/>
      ${[40, 110, 150, 190, 230, 290, 330, 362].map(x => `<circle cx="${x}" cy="110" r="6" class="a"/>`).join('')}
      <path d="M40 102v-8M190 102v-8M330 102v-8M150 96V52M110 118v8M230 118v8M290 118v8M362 118v8" class="s"/>
      <g text-anchor="middle" font-weight="900" font-size="13" class="c"><text x="40" y="86" class="c">1930</text><text x="190" y="86" class="c">1943</text><text x="330" y="86" class="c">1953</text><text x="150" y="44" class="c">1940</text>
      <text x="110" y="142" class="c">1937</text><text x="230" y="142" class="c">1945</text><text x="170" y="142" style="fill:var(--ink)" font-size="12">Estado Novo</text><text x="290" y="142" class="c">1951</text><text x="362" y="142" class="c">1954</text></g>
      <g text-anchor="middle" font-size="12"><text x="40" y="68">Revolução</text><text x="190" y="68">CLT</text><text x="330" y="68">Petrobras</text><text x="150" y="27">salário mínimo</text>
      <text x="290" y="158">volta eleito</text><text x="362" y="158">morte</text></g>
      <text x="200" y="190" text-anchor="middle" class="m" font-size="11">Vargas no poder: 1930–1945 e 1951–1954</text></svg>`,

    'trincheira': `<svg viewBox="0 0 400 205" role="img" aria-label="Corte de duas trincheiras da Primeira Guerra Mundial, de 1914 a 1918, com soldados nas valas e arame farpado na terra de ninguém entre elas">
      <text x="200" y="26" text-anchor="middle" font-weight="900">1914–1918: a guerra das trincheiras</text>
      <text x="200" y="44" text-anchor="middle" class="m" font-size="11">estopim: o assassinato de Francisco Ferdinando, em Sarajevo</text>
      <path d="M0 100H60V150H110V100H290V150H340V100H400V205H0z" class="terra"/>
      ${[72, 98].map(x => `<path d="M${x - 10} 116a10 8 0 0 1 20 0z" style="fill:#4f5d3a"/><rect x="${x - 6}" y="116" width="12" height="34" style="fill:#4f5d3a" opacity=".8"/>`).join('')}
      ${[302, 328].map(x => `<path d="M${x - 10} 116a10 8 0 0 1 20 0z" style="fill:#6b6b78"/><rect x="${x - 6}" y="116" width="12" height="34" style="fill:#6b6b78" opacity=".8"/>`).join('')}
      <path d="M140 94l10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8" fill="none" style="stroke:#8b8f9c;stroke-width:2"/>
      ${[150, 190, 230].map(x => `<path d="M${x - 5} 84l10 12M${x + 5} 84l-10 12" style="stroke:#8b8f9c;stroke-width:2"/>`).join('')}
      <text x="200" y="76" text-anchor="middle" class="m" font-size="11">terra de ninguém</text>
      <g text-anchor="middle" class="w" font-size="12" font-weight="800"><text x="85" y="178" class="w">trincheira</text><text x="315" y="178" class="w">trincheira</text></g></svg>`,
    'linha-guerras': `<svg viewBox="0 0 400 205" role="img" aria-label="Linha do tempo de 1910 a 1950: Primeira Guerra de 1914 a 1918, Tratado de Versalhes em 1919, Segunda Guerra de 1939 a 1945 e criação da ONU em 1945">
      <path d="M20 110H380" class="s" stroke-width="3"/>
      <text x="20" y="128" text-anchor="middle" class="m" font-size="10">1910</text><text x="380" y="128" text-anchor="middle" class="m" font-size="10">1950</text>
      <rect x="56" y="96" width="36" height="14" class="a2" stroke="var(--c)" stroke-width="1.5"/><rect x="281" y="96" width="54" height="14" class="a"/>
      <g text-anchor="middle"><text x="74" y="84" font-weight="900" font-size="12">1ª Guerra Mundial</text><text x="74" y="68" class="m" font-size="11">1914–1918</text>
      <text x="308" y="84" font-weight="900" font-size="12">2ª Guerra Mundial</text><text x="308" y="68" class="m" font-size="11">1939–1945</text></g>
      <path d="M101 112v24M281 112v24M335 112v24" class="s"/>
      <g text-anchor="middle" font-weight="900" font-size="13"><text x="101" y="152" class="c">1919</text><text x="268" y="152" class="c">1939</text><text x="342" y="152" class="c">1945</text></g>
      <g text-anchor="middle" font-size="11"><text x="101" y="168">Versalhes</text><text x="268" y="168">Polônia</text><text x="342" y="168">ONU</text></g>
      <text x="200" y="196" text-anchor="middle" class="m" font-size="11">entre as guerras: crise de 1929 e ascensão do nazifascismo</text></svg>`,
    'dois-blocos': `<svg viewBox="0 0 400 210" role="img" aria-label="Os dois blocos da Guerra Fria: os EUA capitalistas, com a OTAN, e a URSS socialista, com o Pacto de Varsóvia; entre eles, as guerras indiretas da Coreia e do Vietnã e a crise dos mísseis em Cuba">
      <circle cx="78" cy="95" r="62" style="fill:#3b82f6;fill-opacity:.18;stroke:#3b82f6;stroke-width:2"/><circle cx="322" cy="95" r="62" style="fill:#e5484d;fill-opacity:.18;stroke:#e5484d;stroke-width:2"/>
      <g text-anchor="middle"><text x="78" y="80" font-weight="900" font-size="16">EUA</text><text x="78" y="99" font-size="12">capitalismo</text><text x="78" y="118" font-weight="800" font-size="12" style="fill:#3b82f6">OTAN</text>
      <text x="322" y="80" font-weight="900" font-size="16">URSS</text><text x="322" y="99" font-size="12">socialismo</text><text x="322" y="118" font-weight="800" font-size="11" style="fill:#e5484d">Pacto de Varsóvia</text></g>
      ${[[52, 'Coreia, 1950–53', ''], [97, 'Cuba, 1962', 'crise dos mísseis'], [148, 'Vietnã', '']].map(([y, t, s]) => `<circle cx="200" cy="${y - 18}" r="6" class="fogo"/><text x="200" y="${y}" text-anchor="middle" font-weight="800" font-size="11">${t}</text>${s ? `<text x="200" y="${y + 14}" text-anchor="middle" class="m" font-size="10">${s}</text>` : ''}`).join('')}
      <text x="200" y="196" text-anchor="middle" class="m" font-size="11">Guerra Fria, 1947–1991: disputa sem guerra direta</text></svg>`,
    'muro-berlim': `<svg viewBox="0 0 400 210" role="img" aria-label="O Muro de Berlim, de 1961 a 1989, dividindo a cidade em Berlim Ocidental e Berlim Oriental; caiu em 9 de novembro de 1989">
      <text x="200" y="26" text-anchor="middle" font-weight="900" class="c">Muro de Berlim, 1961–1989</text>
      <text x="200" y="44" text-anchor="middle" class="m" font-size="11">caiu em 9 de novembro de 1989</text>
      ${predio(20, 44, 80, '#9aa0ad')}${predio(70, 50, 104, '#7d8494')}${predio(126, 46, 66, '#9aa0ad')}
      ${predio(228, 46, 70, '#7d8494')}${predio(280, 50, 96, '#9aa0ad')}${predio(336, 44, 76, '#7d8494')}
      <rect x="186" y="96" width="28" height="74" style="fill:#d6d8e0;stroke:#6b6b78;stroke-width:1.5"/><path d="M186 120h28M186 145h28" style="stroke:#6b6b78;stroke-width:1"/>
      <path d="M200 96l-4 14 6 10-5 14 4 12-3 10" fill="none" style="stroke:#1c1c24;stroke-width:2"/>
      <path d="M10 170H390" class="s" stroke-width="2"/>
      <g text-anchor="middle" font-size="12" font-weight="800"><text x="96" y="192">Berlim Ocidental</text><text x="304" y="192">Berlim Oriental</text></g></svg>`,
    'linha-ditadura': `<svg viewBox="0 0 400 205" role="img" aria-label="Linha do tempo de 1964 a 1989: golpe militar em 1964, AI-5 em 1968, Lei da Anistia em 1979, Diretas Já em 1984, Tancredo eleito indiretamente em 1985, Constituição Cidadã em 1988 e eleição direta em 1989">
      ${linha([[34, '1964', 'militar', 'golpe', true], [86, '1968', 'AI-5', 'censura', false], [138, '1979', 'Anistia', '', true], [190, '1984', 'Diretas Já', 'nas ruas', false], [242, '1985', 'indireto', 'Tancredo', true], [300, '1988', 'Constituição', 'Cidadã', false], [362, '1989', 'direta', 'eleição', true]], 105)}
      <text x="200" y="198" text-anchor="middle" class="m" font-size="11">21 anos de ditadura militar (1964–1985)</text></svg>`,
    'diretas-ja': `<svg viewBox="0 0 400 212" role="img" aria-label="Multidão nas ruas em 1984 com cartazes pedindo Diretas Já; a emenda foi rejeitada e a eleição direta para presidente só veio em 1989">
      <text x="200" y="24" text-anchor="middle" font-weight="900">1984: milhões nas ruas</text>
      <text x="200" y="42" text-anchor="middle" class="m" font-size="11">a emenda foi rejeitada; o voto direto só voltou em 1989</text>
      ${[80, 200, 320].map(x => `<path d="M${x} 90v46" style="stroke:#8a5a3a;stroke-width:3"/><rect x="${x - 46}" y="58" width="92" height="32" rx="4" style="fill:#f6c90e"/><text x="${x}" y="79" text-anchor="middle" font-weight="900" font-size="13" style="fill:#1c1c24">DIRETAS JÁ</text>`).join('')}
      ${[0, 1, 2].map(r => Array.from({ length: 17 }, (_, i) => pessoa(14 + i * 22 + (r % 2) * 11, 132 + r * 26, PELES[(i + r * 2) % 5], ROUPAS[(i * 2 + r) % 6])).join('')).join('')}</svg>`
  });
})();

Object.assign(window.AULAS = window.AULAS || {}, {
  'his-5-1': [
    { h: 'O Século das Luzes', fig: 'iluministas', leg: 'A razão como luz.',
      txt: '<p>No século XVIII, o <b>Iluminismo</b> queria iluminar com a <b>razão</b> as "trevas" da ignorância. Criticava o <b>absolutismo</b> (o rei com poder total), a intolerância religiosa e os <b>privilégios</b> do clero e da nobreza.</p>' },
    { h: 'Os três poderes', fig: 'tres-poderes', leg: 'Um poder limita o outro.',
      txt: '<p><b>Montesquieu</b> (<i>O Espírito das Leis</i>, 1748) propôs separar o poder em <b>três</b>: o <b>Executivo</b> governa, o <b>Legislativo</b> faz as leis e o <b>Judiciário</b> julga. É o modelo do Brasil de hoje.</p><p><b>Voltaire</b> lutou pela tolerância religiosa e pela liberdade de expressão. <b>Rousseau</b> defendeu a <b>soberania popular</b>: o poder vem do povo.</p>' },
    { h: 'Enciclopédia e mercado',
      txt: '<p><b>Diderot</b> e <b>d\'Alembert</b> organizaram a <b>Enciclopédia</b>, que queria reunir todo o conhecimento da época. Na economia, <b>Adam Smith</b> (<i>A Riqueza das Nações</i>, 1776) defendeu o <b>liberalismo econômico</b>: mercado livre, com pouca interferência do Estado. Essas ideias inspiraram as revoluções que vieram depois.</p>',
      nota: ['lembre', 'Montesquieu: três poderes. Voltaire: tolerância. Rousseau: soberania popular. Diderot e d\'Alembert: Enciclopédia. Adam Smith: liberalismo, 1776.'] }
  ],
  'his-5-2': [
    { h: 'A independência americana', fig: 'linha-revolucoes', leg: 'Quarenta anos que mudaram o mundo.',
      txt: '<p>Em <b>4 de julho de 1776</b>, as <b>treze colônias</b> inglesas declararam a independência dos <b>Estados Unidos</b>, revoltadas com impostos cobrados sem que tivessem representantes no Parlamento. Nasceu uma república com Constituição e três poderes.</p>' },
    { h: 'Liberdade, Igualdade, Fraternidade', fig: 'lema', leg: 'As três cores e o lema.',
      txt: '<p>Na França havia dívidas, fome e privilégios: só o <b>Terceiro Estado</b> (o povo e a burguesia) pagava impostos. Em <b>14 de julho de 1789</b>, o povo tomou a <b>Bastilha</b>, prisão símbolo do absolutismo.</p><p>Veio a <b>Declaração dos Direitos do Homem e do Cidadão</b>: todos nascem livres e iguais em direitos.</p>' },
    { h: 'Do Terror a Napoleão',
      txt: '<p>A fase mais violenta foi o <b>Terror</b> (1793–1794), sob <b>Robespierre</b>: milhares foram à guilhotina, inclusive o rei Luís XVI e, no fim, o próprio Robespierre.</p><p>Em <b>1799</b>, <b>Napoleão</b> deu um golpe; em <b>1804</b> coroou-se imperador e espalhou o Código Civil pela Europa. Foi derrotado de vez em <b>Waterloo</b>, em <b>1815</b>.</p>',
      nota: ['lembre', '1776: EUA. 14/7/1789: Bastilha. Lema: Liberdade, Igualdade, Fraternidade. Terror: Robespierre. 1799: golpe. 1804: imperador. 1815: Waterloo.'] }
  ],
  'his-5-3': [
    { h: 'O vapor e a fábrica', fig: 'fabrica', leg: 'Carvão, vapor e máquinas.',
      txt: '<p>A <b>Revolução Industrial</b> começou na <b>Inglaterra</b>, por volta de <b>1760</b>. O país tinha carvão e ferro, dinheiro do comércio e gente expulsa do campo. <b>James Watt</b> aperfeiçoou a <b>máquina a vapor</b>, movida a <b>carvão</b>, e a produção de tecidos saiu das casas para as <b>fábricas</b>.</p>' },
    { h: 'A vida operária',
      txt: '<p>Houve <b>êxodo rural</b>, cidades superlotadas e poluídas, jornadas de <b>mais de 14 horas</b> e <b>trabalho infantil</b>. Os <b>ludistas</b> quebravam máquinas em protesto; depois vieram os <b>sindicatos</b> e as greves.</p><p>Em <b>1848</b>, <b>Marx e Engels</b> publicaram o <b>Manifesto Comunista</b>: "Trabalhadores do mundo, uni-vos!"</p>' },
    { h: 'A segunda onda', fig: 'duas-revolucoes', leg: 'Duas fases, duas fontes de energia.',
      txt: '<p>A <b>Segunda Revolução Industrial</b>, no fim do século XIX, trouxe a <b>eletricidade</b>, o <b>petróleo</b> e o <b>aço</b>: a lâmpada, o motor a combustão e, logo depois, a linha de montagem. Estados Unidos e Alemanha passaram a liderar.</p>',
      nota: ['lembre', 'Inglaterra, ~1760. Watt: vapor e carvão. Ludistas quebravam máquinas. 1848: Manifesto Comunista. 2ª fase: eletricidade, petróleo e aço.'] }
  ],
  'his-6-1': [
    { h: 'A corte no Rio', fig: 'linha-imperio', leg: 'Da colônia ao Império.',
      txt: '<p>Fugindo da invasão de <b>Napoleão</b>, a família real portuguesa chegou ao Brasil em <b>1808</b>. D. João <b>abriu os portos</b> ao comércio, criou o Banco do Brasil e a Imprensa Régia. Em <b>1815</b>, o Brasil virou <b>Reino Unido</b> a Portugal.</p>' },
    { h: 'Independência ou morte', fig: 'quatro-poderes', leg: 'Um poder acima dos outros.',
      txt: '<p>Quando D. João voltou a Portugal, as cortes portuguesas quiseram recolonizar o Brasil. <b>D. Pedro I</b> ficou e proclamou a independência em <b>7 de setembro de 1822</b>.</p><p>A <b>Constituição de 1824</b>, imposta por ele, criou além dos três poderes o <b>Poder Moderador</b>, exclusivo do imperador. O voto era censitário: só votava quem tinha renda.</p>' },
    { h: 'Regência e Segundo Reinado',
      txt: '<p>Em 1831, D. Pedro I abdicou; seu filho tinha 5 anos. No <b>Período Regencial</b> (1831–1840) houve revoltas como a Cabanagem e a Farroupilha. Em 1840, o <b>golpe da maioridade</b> fez <b>D. Pedro II</b> imperador aos <b>14 anos</b>. Ele governou até 1889; no seu reinado houve a <b>Guerra do Paraguai</b> (1864–1870), e o café virou o grande produto do país.</p>',
      nota: ['lembre', '1808: corte no Rio. 1815: Reino Unido. 7/9/1822: independência. 1824: Poder Moderador. Regência 1831–40. Maioridade: Pedro II aos 14. Paraguai 1864–70.'] }
  ],
  'his-6-2': [
    { h: 'Uma abolição em etapas', fig: 'leis-abolicao', leg: 'Quatro leis em 38 anos.',
      txt: '<p>O fim da escravidão foi <b>gradual</b> e muito disputado, sob pressão inglesa e com a resistência dos próprios escravizados. A Lei <b>Eusébio de Queirós</b> (<b>1850</b>) proibiu o tráfico de africanos; a do <b>Ventre Livre</b> (<b>1871</b>) libertou os filhos de escravizadas nascidos dali em diante; a dos <b>Sexagenários</b> (<b>1885</b>), os maiores de 60 anos, que eram poucos.</p>' },
    { h: '13 de maio de 1888',
      txt: '<p>A <b>Lei Áurea</b>, assinada pela <b>Princesa Isabel</b>, aboliu a escravidão em <b>13 de maio de 1888</b>. O Brasil foi o <b>último país das Américas</b> a fazer isso.</p><p>Os libertos não receberam terra, escola nem apoio: a desigualdade que nasceu daí ainda marca o país.</p>' },
    { h: 'Quem lutou', fig: 'abolicionistas', leg: 'Vozes da abolição.',
      txt: '<p>Entre os abolicionistas estavam <b>Joaquim Nabuco</b>, <b>José do Patrocínio</b>, <b>André Rebouças</b> e <b>Luís Gama</b>, ex-escravizado que, como advogado, <b>libertou centenas de pessoas</b> na Justiça. Fugas, quilombos e os jangadeiros do Ceará, que se recusavam a embarcar escravizados, também pressionaram.</p>',
      nota: ['lembre', '1850: Eusébio de Queirós. 1871: Ventre Livre. 1885: Sexagenários. 13/5/1888: Lei Áurea. Nabuco, Patrocínio, Rebouças, Luís Gama.'] }
  ],
  'his-6-3': [
    { h: 'Café com leite', fig: 'cafe-com-leite', leg: 'São Paulo e Minas se revezavam.',
      txt: '<p>A <b>República</b> foi proclamada em <b>15 de novembro de 1889</b> pelo marechal <b>Deodoro da Fonseca</b>. Na <b>República Velha</b> (1889–1930), a política do <b>café com leite</b> alternava no poder as elites de <b>São Paulo</b> e <b>Minas Gerais</b>. No interior, os <b>coronéis</b> controlavam o voto, que era aberto: o "voto de cabresto".</p>' },
    { h: 'A Era Vargas', fig: 'linha-vargas', leg: 'Quinze anos seguidos, e mais quatro.',
      txt: '<p>A <b>Revolução de 1930</b> levou <b>Getúlio Vargas</b> ao poder. Em <b>1937</b> ele instaurou uma ditadura, o <b>Estado Novo</b> (até 1945), com censura e Congresso fechado.</p><p>Ao mesmo tempo criou o <b>salário mínimo</b> (<b>1940</b>) e a <b>CLT</b> (<b>1943</b>), que reuniu as leis trabalhistas: carteira de trabalho, férias, jornada de 8 horas.</p>' },
    { h: 'A volta e o fim',
      txt: '<p>Deposto em 1945, Vargas <b>voltou eleito em 1951</b>. Com a campanha "O petróleo é nosso", criou a <b>Petrobras</b> (<b>1953</b>). Em meio a uma grave crise, <b>suicidou-se em 1954</b>, deixando uma carta com a frase "saio da vida para entrar na História".</p>',
      nota: ['lembre', '15/11/1889: Deodoro. Café com leite: SP e MG. Coronéis. 1930: Vargas. Estado Novo 1937–45. 1940: salário mínimo. 1943: CLT. 1953: Petrobras. 1954.'] }
  ],
  'his-7-1': [
    { h: 'A guerra das trincheiras', fig: 'trincheira', leg: 'Anos parados na lama.',
      txt: '<p>A <b>Primeira Guerra Mundial</b> (<b>1914–1918</b>) nasceu da disputa entre potências por colônias, do nacionalismo e de alianças rivais. O estopim foi o assassinato do arquiduque austríaco <b>Francisco Ferdinando</b>, em <b>Sarajevo</b>. Soldados passavam meses em <b>trincheiras</b>, sob metralhadoras e gás.</p>' },
    { h: 'De uma guerra a outra', fig: 'linha-guerras', leg: 'Vinte anos de intervalo.',
      txt: '<p>O <b>Tratado de Versalhes</b> (<b>1919</b>) puniu duramente a Alemanha: perdeu territórios e teve de pagar indenizações. Com a crise de 1929, cresceram o <b>nazismo</b> (Hitler) e o fascismo (Mussolini).</p><p>A <b>Segunda Guerra</b> (<b>1939–1945</b>) começou com a <b>invasão da Polônia</b>. No <b>Holocausto</b>, cerca de <b>6 milhões de judeus</b> foram assassinados, além de ciganos, pessoas com deficiência e outros grupos.</p>' },
    { h: 'O fim e a ONU',
      txt: '<p>Os <b>Aliados</b> (EUA, URSS, Reino Unido) enfrentaram o <b>Eixo</b> (Alemanha, Itália, Japão). O Brasil enviou a <b>FEB</b> para lutar na <b>Itália</b>. A guerra terminou depois das bombas atômicas em <b>Hiroshima e Nagasaki</b> (agosto de 1945). No mesmo ano foi criada a <b>ONU</b>, para evitar novas guerras.</p>',
      nota: ['lembre', '1914–18: Francisco Ferdinando, trincheiras. 1919: Versalhes. 1939–45: Polônia, Holocausto. FEB na Itália. Hiroshima e Nagasaki. 1945: ONU.'] }
  ],
  'his-7-2': [
    { h: 'Dois blocos', fig: 'dois-blocos', leg: 'Capitalismo contra socialismo.',
      txt: '<p>Depois de 1945, o mundo se dividiu entre os <b>EUA</b> (capitalismo) e a <b>URSS</b> (socialismo). Foi a <b>Guerra Fria</b> (<b>1947–1991</b>): por medo das bombas atômicas, os dois <b>nunca lutaram diretamente</b>, mas disputaram armas, influência e o espaço.</p>' },
    { h: 'Alianças e crises',
      txt: '<p>Cada lado tinha sua aliança militar: a <b>OTAN</b>, dos EUA, e o <b>Pacto de Varsóvia</b>, da URSS. Houve guerras indiretas, como na <b>Coreia</b> e no <b>Vietnã</b>. O momento mais perigoso foi a <b>Crise dos Mísseis em Cuba</b> (<b>1962</b>), quando a URSS instalou mísseis perto dos EUA.</p><p>Na corrida espacial, o soviético Gagárin foi o primeiro no espaço (1961), e os americanos pisaram na Lua (1969).</p>' },
    { h: 'O Muro', fig: 'muro-berlim', leg: 'Uma cidade cortada ao meio.',
      txt: '<p>A Alemanha e sua antiga capital, Berlim, foram divididas. O <b>Muro de Berlim</b> (<b>1961</b>) impedia a fuga para o lado ocidental e virou o símbolo da divisão. Sua <b>queda, em 1989</b>, e o <b>fim da URSS, em 1991</b>, encerraram a Guerra Fria.</p>',
      nota: ['lembre', 'Guerra Fria 1947–91. OTAN × Pacto de Varsóvia. Coreia, Vietnã. Cuba 1962. Muro 1961–89. URSS acaba em 1991.'] }
  ],
  'his-7-3': [
    { h: 'O golpe de 1964', fig: 'linha-ditadura', leg: 'De 1964 a 1989.',
      txt: '<p>Em <b>1964</b>, um <b>golpe militar</b> derrubou o presidente <b>João Goulart</b>. Generais se sucederam na presidência, e só dois partidos eram permitidos. O <b>AI-5</b>, de <b>1968</b>, endureceu o regime: fechou o Congresso, instituiu a <b>censura</b> e suspendeu garantias.</p>' },
    { h: 'Anos de chumbo',
      txt: '<p>Houve <b>prisões, tortura e mortes</b> de opositores; muitos foram para o exílio. A abertura foi <b>lenta</b>: a <b>Lei da Anistia</b> (<b>1979</b>) permitiu a volta dos exilados.</p>' },
    { h: 'Diretas Já', fig: 'diretas-ja', leg: 'As ruas pediam o voto.',
      txt: '<p>Em <b>1984</b>, o movimento <b>Diretas Já</b> encheu as ruas, mas a emenda Dante de Oliveira, das eleições diretas, foi rejeitada. Em <b>1985</b>, <b>Tancredo Neves</b> foi eleito de forma indireta e morreu antes da posse; assumiu <b>José Sarney</b>.</p><p>A <b>Constituição Cidadã</b> veio em <b>1988</b>, e a primeira eleição direta para presidente aconteceu em <b>1989</b>.</p>',
      nota: ['lembre', '1964: golpe. 1968: AI-5. 1979: Anistia. 1984: Diretas Já. 1985: Tancredo (indireto), Sarney. 1988: Constituição. 1989: eleição direta.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'his-5-1': [
    { t: 'lacuna', frase: 'Para Rousseau, o poder vem do ___.', o: ['povo', 'rei', 'clero', 'mercado'], c: 0, e: 'É a soberania popular.' },
    { t: 'lacuna', frase: 'O regime em que o rei tem poder total é o ___.', o: ['absolutismo', 'liberalismo', 'feudalismo', 'iluminismo'], c: 0, e: 'Foi o alvo das críticas iluministas.' }
  ],
  'his-5-2': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Independência dos EUA', 'Queda da Bastilha', 'Napoleão imperador', 'Waterloo'], e: '1776, 1789, 1804 e 1815.' },
    { t: 'lacuna', frase: 'A Declaração diz que todos nascem livres e ___ em direitos.', o: ['iguais', 'ricos', 'súditos', 'nobres'], c: 0, e: 'Declaração dos Direitos do Homem e do Cidadão, 1789.' }
  ],
  'his-5-3': [
    { t: 'ordem', p: 'Ordene o funcionamento da máquina a vapor', itens: ['Queimar o carvão', 'Ferver a água', 'O vapor empurra o pistão', 'As máquinas giram'], e: 'Calor vira movimento.' },
    { t: 'lacuna', frase: 'A ida em massa do campo para a cidade é o ___ rural.', o: ['êxodo', 'escambo', 'ciclo', 'feudo'], c: 0, e: 'Encheu as cidades industriais.' }
  ],
  'his-6-1': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Chegada da família real', 'Reino Unido a Portugal', 'Independência', 'Golpe da maioridade'], e: '1808, 1815, 1822 e 1840.' },
    { t: 'lacuna', frase: 'Na Guerra do Paraguai, o Brasil se aliou à Argentina e ao ___.', o: ['Uruguai', 'Chile', 'Peru', 'México'], c: 0, e: 'Era a Tríplice Aliança.' }
  ],
  'his-6-2': [
    { t: 'lacuna', frase: 'A Lei Áurea foi assinada pela Princesa ___.', o: ['Isabel', 'Leopoldina', 'Maria', 'Teresa'], c: 0, e: 'Filha de D. Pedro II.' },
    { t: 'lacuna', frase: 'Os libertos de 1888 não receberam ___ nem escola.', o: ['terra', 'nomes', 'roupas', 'documentos'], c: 0, e: 'Sem apoio, a desigualdade continuou.' }
  ],
  'his-6-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Proclamação da República', 'Revolução de 1930', 'Estado Novo', 'Criação da Petrobras'], e: '1889, 1930, 1937 e 1953.' },
    { t: 'lacuna', frase: 'O voto controlado pelos coronéis era o voto de ___.', o: ['cabresto', 'censo', 'protesto', 'urna'], c: 0, e: 'O voto era aberto, sem sigilo.' }
  ],
  'his-7-1': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Assassinato de Francisco Ferdinando', 'Tratado de Versalhes', 'Invasão da Polônia', 'Bombas em Hiroshima e Nagasaki'], e: '1914, 1919, 1939 e 1945.' },
    { t: 'lacuna', frase: 'Alemanha, Itália e Japão formavam o ___.', o: ['Eixo', 'Aliados', 'Pacto', 'Bloco'], c: 0, e: 'Contra os Aliados.' }
  ],
  'his-7-2': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Construção do Muro de Berlim', 'Crise dos Mísseis', 'Chegada à Lua', 'Queda do Muro', 'Fim da URSS'], e: '1961, 1962, 1969, 1989 e 1991.' },
    { t: 'lacuna', frase: 'O primeiro ser humano no espaço, em 1961, foi o soviético ___.', o: ['Gagárin', 'Armstrong', 'Sputnik', 'Laika'], c: 0, e: 'Armstrong pisou na Lua em 1969.' }
  ],
  'his-7-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Golpe militar', 'AI-5', 'Lei da Anistia', 'Diretas Já', 'Constituição Cidadã'], e: '1964, 1968, 1979, 1984 e 1988.' },
    { t: 'lacuna', frase: 'Em 1985, Tancredo morreu antes da posse e assumiu ___.', o: ['José Sarney', 'João Goulart', 'Ulysses Guimarães', 'Getúlio Vargas'], c: 0, e: 'Sarney era o vice.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'his-5-1': { apos: 1, p: 'Para Montesquieu, quem faz as leis é o…', o: ['Legislativo', 'Judiciário'], c: 0, e: 'O Judiciário julga; o Executivo governa.' },
  'his-5-2': { apos: 1, p: 'A Bastilha era…', o: ['Uma prisão, símbolo do absolutismo', 'O palácio de Napoleão'], c: 0, e: 'Caiu em 14 de julho de 1789.' },
  'his-5-3': { apos: 0, p: 'A máquina a vapor era movida a…', o: ['Carvão', 'Eletricidade'], c: 0, e: 'A eletricidade veio na segunda fase.' },
  'his-6-1': { apos: 1, p: 'O Poder Moderador era exercido…', o: ['Pelo imperador', 'Pelo Congresso'], c: 0, e: 'Ficava acima dos outros três.' },
  'his-6-2': { apos: 0, p: 'A Lei do Ventre Livre (1871) libertava…', o: ['Os filhos de escravizadas nascidos dali em diante', 'Os maiores de 60 anos'], c: 0, e: 'Os de 60 vieram em 1885.' },
  'his-6-3': { apos: 1, p: 'A CLT, de 1943, reuniu…', o: ['As leis trabalhistas', 'As leis eleitorais'], c: 0, e: 'Consolidação das Leis do Trabalho.' },
  'his-7-1': { apos: 0, p: 'A Primeira Guerra ficou marcada pela guerra…', o: ['das trincheiras', 'relâmpago'], c: 0, e: 'A guerra-relâmpago foi tática alemã na Segunda.' },
  'his-7-2': { apos: 0, p: 'Por que "fria"?', o: ['EUA e URSS nunca lutaram diretamente', 'Aconteceu só no inverno'], c: 0, e: 'O medo das bombas atômicas evitava o choque direto.' },
  'his-7-3': { apos: 1, p: 'A Lei da Anistia (1979)…', o: ['Permitiu a volta dos exilados', 'Fechou o Congresso'], c: 0, e: 'Quem fechou o Congresso foi o AI-5.' }
});
