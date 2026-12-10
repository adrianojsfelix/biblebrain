/* Aulas ilustradas de A Arte da Guerra (Sun Tzu): figuras, aulas, exercícios extras e testes rápidos. */
(() => {
  const bon = (x, y, cls = 'a', k = 1) => `<circle cx="${x}" cy="${y}" r="${6 * k}" class="${cls}"/><path d="M${x - 10 * k} ${y + 22 * k}a${10 * k} ${11 * k} 0 0 1 ${20 * k} 0z" class="${cls}"/>`;
  const seta = (x1, y1, x2, y2, cls = 'sa') => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d, r) => `${(x2 - r * Math.cos(a + d)).toFixed(1)} ${(y2 - r * Math.sin(a + d)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.5, 9)}L${x2} ${y2}L${p(-0.5, 9)}" class="${cls}"/>`;
  };
  const bandeira = (x, y, cls = 'a') => `<path d="M${x} ${y}v-34" class="s"/><path d="M${x} ${y - 34}h20l-5 7 5 7h-20" class="${cls}"/>`;
  const chama = (x, y, k = 1) => `<path d="M${x} ${y}c-${9 * k} 0-${12 * k}-${8 * k}-${8 * k}-${16 * k}c${2 * k} ${5 * k} ${5 * k} ${5 * k} ${5 * k} ${5 * k}c0-${8 * k} ${3 * k}-${13 * k} ${8 * k}-${17 * k}c0 ${7 * k} ${8 * k} ${11 * k} ${8 * k} ${19 * k}c0 ${6 * k}-${5 * k} ${9 * k}-${13 * k} ${9 * k}z" class="fogo"/>`;
  const ponto = (x, y, t, cls = 'a') => `<circle cx="${x}" cy="${y}" r="34" class="${cls}"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="w" style="font-size:11px">${t}</text>`;

  Object.assign(window.FIG = window.FIG || {}, {
    'stz-concubinas': `<svg viewBox="0 0 400 200" role="img" aria-label="Sun Tzu diante de duas companhias de concubinas, cada uma liderada por uma das favoritas do rei, ao som do tambor">
      ${[0, 1].map(g => [0, 1, 2, 3].map(r => [0, 1, 2].map(c => bon(70 + g * 170 + c * 30, 50 + r * 30, r === 0 && c === 1 ? 'fogo' : 'mu', .6)).join('')).join('')).join('')}
      <text x="100" y="188" text-anchor="middle">1ª companhia</text><text x="270" y="188" text-anchor="middle">2ª companhia</text>
      <ellipse cx="200" cy="150" rx="16" ry="7" class="terra"/><rect x="184" y="150" width="32" height="16" class="terra"/><path d="M188 132l8 14M212 132l-8 14" class="s"/>
      <text x="200" y="22" text-anchor="middle" class="m">em laranja: as duas favoritas do rei, como líderes</text></svg>`,
    'stz-ordens': `<svg viewBox="0 0 400 200" role="img" aria-label="De quem é a culpa: se as ordens não são claras, do general; se são claras e não são cumpridas, das lideranças">
      <rect x="130" y="16" width="140" height="40" rx="10" class="a"/><text x="200" y="41" text-anchor="middle" class="w" font-weight="900">elas riram</text>
      ${seta(170, 58, 100, 96)}${seta(230, 58, 300, 96)}
      <rect x="20" y="100" width="160" height="44" rx="10" class="a3" stroke="var(--c)" stroke-width="2"/><text x="100" y="120" text-anchor="middle">ordens não claras?</text><text x="100" y="136" text-anchor="middle" class="c" font-weight="900">culpa do general</text>
      <rect x="220" y="100" width="160" height="44" rx="10" class="a3" stroke="var(--c)" stroke-width="2"/><text x="300" y="120" text-anchor="middle">claras e ignoradas?</text><text x="300" y="136" text-anchor="middle" class="c" font-weight="900">culpa das líderes</text>
      <text x="100" y="172" text-anchor="middle" class="m">explica de novo</text><text x="300" y="172" text-anchor="middle" class="m">cobra com firmeza</text></svg>`,
    'stz-fatores': `<svg viewBox="0 0 400 220" role="img" aria-label="Os cinco fatores da guerra: influência moral, tempo, terreno, comando e disciplina">
      ${[['influência', 'moral'], ['tempo', ''], ['terreno', ''], ['comando', ''], ['disciplina', '']].map(([t, t2], i) => {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = (200 + 80 * Math.cos(a)).toFixed(0), y = (112 + 80 * Math.sin(a)).toFixed(0);
        return `<path d="M200 112L${x} ${y}" class="sm"/><circle cx="${x}" cy="${y}" r="34" class="${i ? 'a2' : 'a'}"/><text x="${x}" y="${+y + (t2 ? 0 : 4)}" text-anchor="middle" ${i ? '' : 'class="w"'} style="font-size:12px">${t}</text>${t2 ? `<text x="${x}" y="${+y + 14}" text-anchor="middle" class="w" style="font-size:12px">${t2}</text>` : ''}`;
      }).join('')}
      <circle cx="200" cy="112" r="18" class="ouro"/><text x="200" y="117" text-anchor="middle" style="fill:#5a3d00">5</text></svg>`,
    'stz-virtudes': `<svg viewBox="0 0 400 180" role="img" aria-label="As cinco virtudes do general: sabedoria, sinceridade, humanidade, coragem e severidade">
      ${bon(200, 36, 'a', 1.4)}${bandeira(232, 80)}
      ${['sabedoria', 'sinceridade', 'humanidade', 'coragem', 'severidade'].map((t, i) => `<rect x="${8 + i * 78}" y="110" width="72" height="34" rx="17" class="a3" stroke="var(--c)" stroke-width="1.5"/><text x="${44 + i * 78}" y="132" text-anchor="middle" style="font-size:11px">${t}</text>`).join('')}
      <text x="200" y="172" text-anchor="middle" class="m">o comando, quarto fator, depende delas</text></svg>`,
    'stz-logro': `<svg viewBox="0 0 400 200" role="img" aria-label="O logro: o que você é e o que você aparenta. Capaz, parece incapaz; ativo, parece parado; perto, parece longe; forte, parece fraco">
      <text x="110" y="24" text-anchor="middle" font-weight="900">o que você é</text><text x="290" y="24" text-anchor="middle" font-weight="900">o que você mostra</text>
      ${[['capaz', 'incapaz'], ['ativo', 'parado'], ['perto', 'longe'], ['forte', 'fraco']].map(([a, b], i) => `<rect x="40" y="${38 + i * 38}" width="140" height="30" rx="8" class="a"/><text x="110" y="${58 + i * 38}" text-anchor="middle" class="w">${a}</text>
        ${seta(186, 53 + i * 38, 214, 53 + i * 38, 's')}<rect x="220" y="${38 + i * 38}" width="140" height="30" rx="8" class="li"/><text x="290" y="${58 + i * 38}" text-anchor="middle">${b}</text>`).join('')}</svg>`,
    'stz-vinte': `<svg viewBox="0 0 400 180" role="img" aria-label="Uma medida de cereal tomada do inimigo vale vinte das suas, que teriam de ser transportadas de longe">
      <path d="M50 120c-12 0-16-34 4-44l-4-10h28l-4 10c20 10 16 44 4 44z" class="ouro"/>
      <text x="64" y="146" text-anchor="middle" font-weight="900">1 do inimigo</text>
      <text x="138" y="104" text-anchor="middle" class="g">=</text>
      ${[...Array(20)].map((_, i) => `<path d="M${180 + (i % 10) * 20} ${100 + Math.floor(i / 10) * 30}c-6 0-8-17 2-22l-2-5h14l-2 5c10 5 8 22 2 22z" class="terra"/>`).join('')}
      <text x="280" y="146" text-anchor="middle" font-weight="900">20 suas</text>
      <text x="200" y="172" text-anchor="middle" class="m">o transporte de longe consome quase tudo no caminho</text></svg>`,
    'stz-alvos': `<svg viewBox="0 0 400 210" role="img" aria-label="Do melhor ao pior alvo: atacar a estratégia, romper as alianças, atacar o exército e, por último, as cidades">
      ${[['estratégia', 'melhor'], ['alianças', ''], ['exército', ''], ['cidades', 'pior']].map(([t, s], i) => `<rect x="${30 + i * 88}" y="${30 + i * 36}" width="84" height="${150 - i * 36}" rx="6" class="${['ok', 'a2', 'a2', 'bad'][i]}"/>
        <text x="${72 + i * 88}" y="${52 + i * 36}" text-anchor="middle" ${i === 0 || i === 3 ? 'class="w"' : ''}>${t}</text>
        ${s ? `<text x="${72 + i * 88}" y="198" text-anchor="middle" font-weight="900">${s}</text>` : ''}`).join('')}</svg>`,
    'stz-proporcoes': `<svg viewBox="0 0 400 210" role="img" aria-label="Proporção de forças e ação: dez para um, cercar; cinco para um, atacar; dois para um, dividir; iguais, lutar; mais fraco, retirar-se">
      ${[['10 : 1', 'cercar', 10], ['5 : 1', 'atacar', 5], ['2 : 1', 'dividir', 2], ['1 : 1', 'lutar', 1], ['1 : 2', 'retirar-se', .5]].map(([r, a, v], i) => `<text x="58" y="${36 + i * 38}" text-anchor="end" font-weight="900">${r}</text>
        <rect x="68" y="${22 + i * 38}" width="${v * 22}" height="20" rx="4" class="a"/><rect x="${70 + v * 22}" y="${22 + i * 38}" width="22" height="20" rx="4" class="mu"/>
        <text x="${100 + v * 22}" y="${37 + i * 38}" class="c" font-weight="900">${a}</text>`).join('')}
      <text x="390" y="204" text-anchor="end" class="m">cor: você · cinza: o inimigo</text></svg>`,
    'stz-conhecer': `<svg viewBox="0 0 400 210" role="img" aria-label="Tabela: conhecendo o inimigo e a si mesmo, nunca em perigo; só a si mesmo, uma vitória para cada derrota; nenhum dos dois, sempre em perigo">
      <text x="230" y="22" text-anchor="middle" font-weight="900">conhece o inimigo?</text>
      <text x="170" y="44" text-anchor="middle" class="m">sim</text><text x="300" y="44" text-anchor="middle" class="m">não</text>
      <text x="20" y="100" font-weight="900" transform="rotate(-90 20 100)" text-anchor="middle">a si mesmo?</text>
      <text x="60" y="96" text-anchor="middle" class="m">sim</text><text x="60" y="166" text-anchor="middle" class="m">não</text>
      <rect x="105" y="54" width="128" height="66" rx="8" class="ok"/><text x="169" y="84" text-anchor="middle" class="w">nunca em</text><text x="169" y="100" text-anchor="middle" class="w">perigo</text>
      <rect x="237" y="54" width="128" height="66" rx="8" class="ouro"/><text x="301" y="84" text-anchor="middle" style="fill:#5a3d00">vence uma,</text><text x="301" y="100" text-anchor="middle" style="fill:#5a3d00">perde outra</text>
      <rect x="105" y="124" width="128" height="66" rx="8" class="li"/><text x="169" y="161" text-anchor="middle" class="m">(raro)</text>
      <rect x="237" y="124" width="128" height="66" rx="8" class="bad"/><text x="301" y="154" text-anchor="middle" class="w">sempre em</text><text x="301" y="170" text-anchor="middle" class="w">perigo</text></svg>`,
    'stz-invencivel': `<svg viewBox="0 0 400 200" role="img" aria-label="Primeiro torne-se invencível, o que depende de você; depois espere a vulnerabilidade do inimigo, que depende dele">
      <path d="M30 160V80h20v-14h16v14h20v-14h16v14h20v-14h16v14h20v80z" class="a"/><rect x="82" y="120" width="34" height="40" rx="17" class="bg"/>
      <text x="99" y="186" text-anchor="middle" font-weight="900">1. invencível</text><text x="99" y="56" text-anchor="middle" class="m">depende de você</text>
      ${seta(180, 120, 228, 120, 's')}
      ${[0, 1, 2].map(i => bon(270 + i * 34, 120 + (i % 2) * 10, 'mu', .7)).join('')}<path d="M262 160c20-6 60 6 80-2" class="sm"/>
      <text x="304" y="186" text-anchor="middle" font-weight="900">2. espere a brecha</text><text x="304" y="96" text-anchor="middle" class="m">depende dele</text></svg>`,
    'stz-represa': `<svg viewBox="0 0 400 200" role="img" aria-label="O exército vitorioso é como água represada solta de repente: cai num abismo com toda a força acumulada">
      <path d="M20 60h150v40H20z" class="agua"/><rect x="170" y="40" width="14" height="70" class="ink"/>
      <path d="M170 110L240 180H390V110z" class="terra"/>
      <path d="M184 66c60 0 70 40 76 110h26c-4-70-30-120-102-120z" class="agua" opacity=".9"/>
      <text x="95" y="50" text-anchor="middle" font-weight="900">força acumulada</text>
      <text x="330" y="90" text-anchor="middle" class="c" font-weight="900">liberada de uma vez</text></svg>`,
    'stz-combina': `<svg viewBox="0 0 400 200" role="img" aria-label="Só cinco cores, e combinações infinitas: assim são as forças normal e extraordinária">
      ${['#e5484d', '#f6b400', '#1f9d55', '#3b82f6', '#9b2fae'].map((c, i) => `<circle cx="${40 + i * 40}" cy="50" r="16" style="fill:${c};stroke:var(--line);stroke-width:2"/>`).join('')}
      <text x="120" y="90" text-anchor="middle">5 cores</text>
      ${seta(220, 50, 252, 50, 's')}
      ${[...Array(30)].map((_, i) => { const p = ['#e5484d', '#f6b400', '#1f9d55', '#3b82f6', '#9b2fae', '#ff7a1a', '#0a9a9a', '#8a5a2b']; return `<rect x="${264 + (i % 6) * 21}" y="${22 + Math.floor(i / 6) * 13}" width="18" height="10" rx="2" style="fill:${p[(i * 7) % 8]}"/>`; }).join('')}
      <text x="326" y="100" text-anchor="middle">infinitas misturas</text>
      <rect x="60" y="124" width="120" height="40" rx="10" class="a2"/><text x="120" y="149" text-anchor="middle">normal: engaja</text>
      <rect x="220" y="124" width="140" height="40" rx="10" class="a"/><text x="290" y="149" text-anchor="middle" class="w">extraordinária: vence</text>
      <text x="200" y="190" text-anchor="middle" class="m">duas forças, combinações sem fim</text></svg>`,
    'stz-energia': `<svg viewBox="0 0 400 200" role="img" aria-label="Energia e momento: a balestra armada é o potencial, o gatilho é o momento; pedras redondas rolando ladeira abaixo ganham força do terreno">
      <path d="M40 100h120" class="s" stroke-width="5"/><path d="M110 50c30 20 30 80 0 100" class="s" stroke-width="4"/><path d="M110 50L60 100L110 150" class="sm"/>
      <path d="M60 100h-14" class="s"/><path d="M150 100l14-6v12z" class="ink"/>
      <text x="100" y="180" text-anchor="middle" font-weight="900">balestra armada</text><text x="100" y="196" text-anchor="middle" class="m">o gatilho é o momento</text>
      <path d="M220 40L380 170" class="s" stroke-width="3"/>
      ${[[248, 52, 12], [290, 86, 14], [338, 124, 16]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="mu"/>`).join('')}
      <text x="300" y="196" text-anchor="middle" font-weight="900">pedras na ladeira</text></svg>`,
    'stz-concentrar': `<svg viewBox="0 0 400 200" role="img" aria-label="Concentre-se enquanto o inimigo se divide: ele, preparado em todos os lados, fica fraco em todos; você ataca um ponto com toda a força">
      ${[[60, 40], [60, 160], [340, 40], [340, 160], [200, 170]].map(([x, y]) => `<rect x="${x - 22}" y="${y - 12}" width="44" height="24" rx="5" class="mu"/>`).join('')}
      <text x="200" y="22" text-anchor="middle" class="m">o inimigo, dividido em cinco pontos</text>
      <circle cx="200" cy="96" r="38" class="a"/><text x="200" y="100" text-anchor="middle" class="w" font-weight="900">você</text>
      ${seta(166, 80, 86, 48)}
      <text x="96" y="100" class="c" font-weight="900">tudo num</text><text x="96" y="116" class="c" font-weight="900">só ponto</text></svg>`,
    'stz-agua': `<svg viewBox="0 0 400 190" role="img" aria-label="Seja como a água: ela desvia das terras altas, desce pelas encostas e se junta nas partes baixas, mudando de forma conforme o terreno">
      <path d="M20 170L120 60L170 110L240 40L320 120L390 80V190H20z" class="terra" opacity=".7"/>
      <path d="M152 92L170 110L188 92z" class="agua"/><path d="M300 100L320 120L355 100z" class="agua"/>
      ${seta(126, 72, 150, 96, 'sa').replace(/class="sa"/, 'style="fill:none;stroke:#3b82f6;stroke-width:3;stroke-linecap:round"')}
      ${seta(232, 52, 196, 88, 'sa').replace(/class="sa"/, 'style="fill:none;stroke:#3b82f6;stroke-width:3;stroke-linecap:round"')}
      ${seta(250, 52, 294, 96, 'sa').replace(/class="sa"/, 'style="fill:none;stroke:#3b82f6;stroke-width:3;stroke-linecap:round"')}
      <text x="240" y="26" text-anchor="middle" font-weight="900">evita o alto</text>
      <text x="200" y="168" text-anchor="middle" class="w" font-weight="900">junta-se no baixo</text></svg>`,
    'stz-marcha': `<svg viewBox="0 0 400 200" role="img" aria-label="Marchas forçadas: em 100 li só um décimo chega; em 50 li, metade; em 30 li, dois terços">
      ${[['100 li', .1, '1/10'], ['50 li', .5, '1/2'], ['30 li', .667, '2/3']].map(([d, f, t], i) => `<text x="70" y="${54 + i * 50}" text-anchor="end" font-weight="900">${d}</text>
        <rect x="80" y="${36 + i * 50}" width="260" height="28" rx="6" class="li"/><rect x="80" y="${36 + i * 50}" width="${260 * f}" height="28" rx="6" class="a"/>
        <text x="${86 + 260 * f}" y="${55 + i * 50}" font-weight="900" ${f > .5 ? 'class="w" text-anchor="end" dx="-12"' : ''}>${t} chega</text>`).join('')}
      <text x="200" y="20" text-anchor="middle" class="m">parte do exército que chega ao destino</text></svg>`,
    'stz-vento': `<svg viewBox="0 0 400 180" role="img" aria-label="Rápido como o vento, majestoso como a floresta, ardente como o fogo, firme como a montanha">
      <g transform="translate(50 70)"><path d="M-30 -10h40a10 10 0 1 0-10-10M-30 4h52a10 10 0 1 1-10 10M-30 18h30" class="sa" style="stroke:#5aa9e6;stroke-width:4"/></g>
      <g>${[0, 1, 2].map(i => `<path d="M${130 + i * 20} 90l-14 0 14-40 14 40z" class="verde"/><rect x="${128 + i * 20}" y="90" width="4" height="8" class="terra"/>`).join('')}</g>
      ${chama(250, 96, 1.8)}
      <path d="M300 98L330 40L350 70L360 56L384 98z" class="mu"/><path d="M322 56l8-16 8 14" style="fill:#fff" opacity=".7"/>
      ${[['vento', 'rápido', 50], ['floresta', 'majestoso', 150], ['fogo', 'ardente', 250], ['montanha', 'firme', 342]].map(([n, q, x]) => `<text x="${x}" y="130" text-anchor="middle" font-weight="900">${n}</text><text x="${x}" y="148" text-anchor="middle" class="m">${q}</text>`).join('')}</svg>`,
    'stz-perigos': `<svg viewBox="0 0 400 220" role="img" aria-label="Os cinco traços perigosos do general e suas consequências: negligente, morto; covarde, capturado; impaciente, feito de tolo; honra delicada, caluniado; compassivo demais, atormentado">
      ${[['negligente', 'pode ser morto'], ['covarde', 'pode ser capturado'], ['impaciente', 'feito de tolo'], ['honra delicada', 'pode ser caluniado'], ['compassivo demais', 'atormentado']].map(([a, b], i) => `<rect x="20" y="${14 + i * 40}" width="160" height="30" rx="8" class="a2"/><text x="100" y="${34 + i * 40}" text-anchor="middle">${a}</text>
        ${seta(186, 29 + i * 40, 214, 29 + i * 40, 's')}<rect x="220" y="${14 + i * 40}" width="160" height="30" rx="8" class="bad"/><text x="300" y="${34 + i * 40}" text-anchor="middle" class="w">${b}</text>`).join('')}</svg>`,
    'stz-sinais': `<svg viewBox="0 0 400 210" role="img" aria-label="Ler os sinais: pássaros levantando voo indicam emboscada; poeira alta e reta indica carros; poeira baixa e espalhada indica infantaria">
      ${[40, 70, 100].map(x => `<path d="M${x} 140l-16 0 16-50 16 50z" class="verde"/>`).join('')}
      ${[[50, 60], [76, 44], [98, 66], [64, 32]].map(([x, y]) => `<path d="M${x - 8} ${y}q4-6 8 0q4-6 8 0" class="s"/>`).join('')}
      <text x="70" y="166" text-anchor="middle" font-weight="900">pássaros voam</text><text x="70" y="184" text-anchor="middle" class="c" font-weight="900">emboscada</text>
      <path d="M190 140c-6-30 10-60 0-110M210 140c6-30-10-60 0-110" class="sm" stroke-width="6"/><rect x="186" y="136" width="28" height="12" rx="3" class="ink"/>
      <text x="200" y="166" text-anchor="middle" font-weight="900">poeira alta e reta</text><text x="200" y="184" text-anchor="middle" class="c" font-weight="900">carros</text>
      <path d="M280 140c10-14 30-10 40-16s30 4 40-4" class="sm" stroke-width="6"/>${[0, 1, 2, 3].map(i => bon(292 + i * 22, 126, 'mu', .5)).join('')}
      <text x="330" y="166" text-anchor="middle" font-weight="900">poeira baixa</text><text x="330" y="184" text-anchor="middle" class="c" font-weight="900">infantaria</text></svg>`,
    'stz-terrenos': `<svg viewBox="0 0 400 220" role="img" aria-label="Os seis terrenos: acessível, enganoso, indeciso, estreito, íngreme e distante">
      ${[['acessível', 'M10 70H110'], ['enganoso', 'M10 50L60 70H110'], ['indeciso', 'M10 50Q60 90 110 50'], ['estreito', 'M10 40v30h40v-30M70 40v30h40v-30'], ['íngreme', 'M10 70L60 20L110 70'], ['distante', 'M10 70H110']].map(([n, d], i) => {
        const x = 20 + (i % 3) * 126, y = 20 + Math.floor(i / 3) * 100;
        return `<g transform="translate(${x} ${y})"><rect width="120" height="86" rx="10" class="a3"/><path d="${d}" class="s" stroke-width="3"/>
          ${i === 5 ? `<circle cx="16" cy="62" r="6" class="a"/><circle cx="104" cy="62" r="6" class="mu"/><path d="M28 62H92" class="sm"/>` : ''}
          ${i === 3 ? `<path d="M50 70h20" class="sa"/>` : ''}
          <text x="60" y="80" text-anchor="middle" font-weight="900" style="font-size:12px">${n}</text></g>`;
      }).join('')}</svg>`,
    'stz-serpente': `<svg viewBox="0 0 400 170" role="img" aria-label="A serpente do Monte Ch'ang: golpeada na cabeça, ataca com a cauda; na cauda, com a cabeça; no meio, com as duas">
      <path d="M40 110c40-60 80 40 120-10s80 40 120-10 50-30 70-10" class="sa" style="stroke-width:18"/>
      <circle cx="352" cy="90" r="14" class="a"/><circle cx="356" cy="86" r="3" class="bg"/><path d="M366 92l14 4-14 2" style="stroke:var(--bad);stroke-width:2;fill:none"/>
      ${seta(70, 40, 330, 60, 'sm')}${seta(330, 140, 60, 130, 'sm')}
      <text x="200" y="30" text-anchor="middle" class="m">golpe na cauda: a cabeça responde</text>
      <text x="200" y="164" text-anchor="middle" class="m">golpe na cabeça: a cauda responde</text></svg>`,
    'stz-barco': `<svg viewBox="0 0 400 190" role="img" aria-label="Homens de Wu e de Yüeh, que se odeiam, no mesmo barco numa tempestade, cooperam como a mão direita e a esquerda">
      <path d="M10 150c40-10 60 10 100 0s60 10 100 0 60 10 100 0 60 10 80 0V190H10z" class="agua"/>
      <path d="M90 130h220l-30 30H120z" class="terra"/><path d="M200 130V40" class="s"/><path d="M200 44l70 70h-70z" class="li"/>
      ${bon(130, 104, 'a', .8)}${bon(160, 104, 'a', .8)}${bon(240, 104, 'azul', .8)}${bon(275, 104, 'azul', .8)}
      <text x="145" y="90" text-anchor="middle" class="c" font-weight="900">Wu</text><text x="258" y="90" text-anchor="middle" font-weight="900" style="fill:#3b82f6">Yüeh</text>
      <path d="M40 30l20 30M330 20l20 40" class="sm"/><text x="200" y="20" text-anchor="middle" class="m">o perigo comum une os rivais</text></svg>`,
    'stz-fogo': `<svg viewBox="0 0 400 190" role="img" aria-label="Os cinco ataques com fogo: queimar as tropas, as provisões, os equipamentos, o arsenal, e lançar projéteis incendiados">
      ${['tropas', 'provisões', 'equipamentos', 'arsenal', 'projéteis'].map((t, i) => `<g transform="translate(${44 + i * 78} 0)">${chama(0, 96, 1.5)}<text x="0" y="128" text-anchor="middle" style="font-size:12px">${t}</text></g>`).join('')}
      <text x="200" y="168" text-anchor="middle" class="m">só com tempo seco e o vento certo</text></svg>`,
    'stz-espioes': `<svg viewBox="0 0 400 220" role="img" aria-label="Os cinco espiões, com o duplo no centro: é por ele que se recrutam o nativo e o interno, que se envia o dispensável e que se usa o ativo">
      ${[[80, 44], [320, 44], [80, 176], [320, 176]].map(([x, y]) => `<path d="M200 110L${x} ${y}" class="sa"/>`).join('')}
      ${ponto(200, 110, 'duplo', 'a')}
      ${[['nativo', 80, 44], ['interno', 320, 44], ['dispensável', 80, 176], ['ativo', 320, 176]].map(([t, x, y]) => ponto(x, y, t, 'mu')).join('')}
      <text x="200" y="160" text-anchor="middle" class="c" font-weight="900">o mais importante</text>
      <text x="200" y="22" text-anchor="middle" class="m">juntos: a "Divina Mistura"</text></svg>`,
    'stz-cavalos': `<svg viewBox="0 0 400 200" role="img" aria-label="As corridas de Sun Pin: o pior cavalo de T'ien Chi contra o melhor do rei, o melhor contra o segundo e o segundo contra o pior; perde uma e ganha duas">
      <text x="90" y="24" text-anchor="middle" font-weight="900">T’ien Chi</text><text x="310" y="24" text-anchor="middle" font-weight="900">o rei</text>
      ${['3º', '1º', '2º'].map((t, i) => `<rect x="50" y="${40 + i * 50}" width="80" height="34" rx="8" class="a2"/><text x="90" y="${62 + i * 50}" text-anchor="middle">${t}</text>`).join('')}
      ${['1º', '2º', '3º'].map((t, i) => `<rect x="270" y="${40 + i * 50}" width="80" height="34" rx="8" class="mu"/><text x="310" y="${62 + i * 50}" text-anchor="middle" class="w">${t}</text>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M134 ${57 + i * 50}H266" class="sm"/><text x="200" y="${52 + i * 50}" text-anchor="middle" font-weight="900" style="fill:${i ? 'var(--ok)' : 'var(--bad)'}">${i ? 'ganha' : 'perde'}</text>`).join('')}
      <text x="200" y="196" text-anchor="middle" class="c" font-weight="900">2 vitórias a 1, com os mesmos cavalos</text></svg>`,
    'stz-fogueiras': `<svg viewBox="0 0 400 200" role="img" aria-label="As fogueiras de Sun Pin: cem mil na primeira noite, cinquenta mil na segunda e trinta mil na terceira; o inimigo pensou que o exército desertava">
      <rect x="10" y="10" width="380" height="150" rx="12" style="fill:#1b1c24"/>
      ${[[10, 70], [5, 196], [3, 322]].map(([n, x]) => [...Array(n)].map((_, i) => chama(x - 40 + (i % 5) * 20, 74 + Math.floor(i / 5) * 36, .8)).join('')).join('')}
      <path d="M133 30v100M259 30v100" style="stroke:#ffffff;opacity:.25;stroke-width:2"/>
      ${['1ª noite', '2ª noite', '3ª noite'].map((t, i) => `<text x="${70 + i * 126}" y="146" text-anchor="middle" style="fill:#fff">${t}</text>`).join('')}
      ${['100 mil', '50 mil', '30 mil'].map((t, i) => `<text x="${70 + i * 126}" y="184" text-anchor="middle" font-weight="900">${t}</text>`).join('')}</svg>`
  });

  Object.assign(window.AULAS = window.AULAS || {}, {
    'stz-1-1': [
      { h: 'Quem foi Sun Tzu', txt: '<p><b>Sun Tzu</b> (também chamado Sun Zi ou Sun Wu) foi um estrategista chinês do século <b>V a.C.</b>, época em que a China era dividida em muitos pequenos Estados em guerra. Foi contemporâneo de <b>Confúcio</b>.</p><p>Seu livro chegou à Europa em <b>1782</b>, traduzido pelo jesuíta francês <b>Joseph Amiot</b>, e influenciou de <b>Napoleão</b> a <b>Mao Tsé-Tung</b>. Hoje é lido também em empresas, esportes e negociações.</p>',
        nota: ['curiosidade', 'A ideia central do livro não é lutar bem: é conseguir a vitória com o menor custo possível, de preferência sem lutar.'] },
      { h: 'O teste do rei', fig: 'stz-concubinas', leg: 'Duas companhias, duas favoritas na frente.',
        txt: '<p>O rei <b>Ho-lü, de Wu</b>, leu os capítulos e quis um teste: "Você seria capaz de treinar até mulheres?" Chamou suas <b>180 concubinas</b>. Sun Tzu as dividiu em duas companhias e pôs à frente as <b>duas favoritas</b> do rei. Explicou as ordens: frente, esquerda, direita, meia-volta.</p>' },
      { h: 'Ordens claras, cobrança firme', fig: 'stz-ordens', leg: 'A mesma falha, duas respostas diferentes.',
        txt: '<p>Ao som do tambor, elas <b>riram</b>. Sun Tzu disse: "Se as ordens não são claras, <b>a falha é do general</b>", e explicou tudo de novo. Riram outra vez. "Se as ordens são claras e não são cumpridas, <b>a falha é das líderes</b>." Mandou executar as duas favoritas, mesmo com o rei pedindo o contrário. Daí em diante, as companhias obedeceram sem errar.</p>',
        nota: ['pense', 'Antes de cobrar alguém, você se certificou de que sua instrução estava clara?'] }
    ],
    'stz-1-2': [
      { h: 'Cinco fatores', fig: 'stz-fatores', leg: 'O que se avalia antes de qualquer guerra.',
        txt: '<p>A guerra é assunto de vida ou morte para o Estado, e deve ser estudada. Sun Tzu lista <b>cinco fatores</b>:</p><p><b>Influência moral</b>: a harmonia entre o povo e os líderes. <b>Tempo</b>: clima, frio e calor, estações. <b>Terreno</b>: distâncias, passagens fáceis ou difíceis. <b>Comando</b>: as qualidades do general. <b>Disciplina</b>: organização, hierarquia e suprimentos.</p>' },
      { h: 'As virtudes do general', fig: 'stz-virtudes', leg: 'O quarto fator em detalhe.',
        txt: '<p>O bom general tem <b>sabedoria, sinceridade, humanidade, coragem e severidade</b>. Faltando uma, as outras não bastam: coragem sem sabedoria é imprudência; humanidade sem severidade vira bagunça.</p><p>Antes de partir, faz-se a conta no <b>templo</b>: comparam-se os dois lados fator por fator. <b>Quem soma mais cálculos favoráveis vence</b>; quem soma poucos, perde.</p>',
        nota: ['lembre', 'Fatores: moral, tempo, terreno, comando, disciplina. Virtudes: sabedoria, sinceridade, humanidade, coragem, severidade.'] }
    ],
    'stz-1-3': [
      { h: 'Toda guerra é logro', fig: 'stz-logro', leg: 'Mostre o contrário do que você é.',
        txt: '<p><b>"Toda guerra baseia-se no logro."</b> Quando capaz, finja incapacidade; quando ativo, pareça parado; quando perto, pareça longe. Ofereça uma <b>isca</b>; finja desordem e golpeie. Se o general inimigo é irritável, provoque-o; se é arrogante, finja fraqueza.</p>',
        nota: ['exemplo', 'O general Li Mu, de Chao, soltou rebanhos e fingiu uma retirada. O chefe dos hunos avançou confiante e foi esmagado pelas alas que Li Mu tinha escondido dos dois lados.'] },
      { h: 'Rápido e barato', fig: 'stz-vinte', leg: 'Uma medida tomada do inimigo vale vinte das suas.',
        txt: '<p>O essencial é a <b>vitória</b>, não operações <b>prolongadas</b>: nunca um Estado se beneficiou de uma guerra longa. Ela cega as armas, abate o moral, esvazia o tesouro, encarece tudo perto do exército, e os vizinhos aproveitam.</p><p>Por isso, alimente-se do inimigo: <b>uma medida</b> dele vale <b>vinte</b> das suas, porque transportar de longe consome quase tudo. E <b>trate bem os prisioneiros</b>: eles passam a reforçar o seu lado.</p>' }
    ],
    'stz-2-1': [
      { h: 'Vencer sem lutar', fig: 'stz-alvos', leg: 'Do melhor ao pior alvo.',
        txt: '<p><b>"Vencer cem vezes em cem batalhas não é o auge da habilidade; o auge é subjugar o inimigo sem lutar."</b> O melhor é tomar o Estado, o exército, até o esquadrão de cinco homens, <b>intactos</b>.</p><p>Por isso, ataque primeiro a <b>estratégia</b> do inimigo; depois, suas <b>alianças</b>; depois, seu <b>exército</b>. Sitiar <b>cidades</b> é a pior política: um general impaciente manda as tropas às muralhas "como formigas" e perde um terço delas.</p>' },
      { h: 'Conte as forças', fig: 'stz-proporcoes', leg: 'A ação depende da proporção.',
        txt: '<p>Com <b>10 para 1</b>, cerque. Com <b>5 para 1</b>, ataque. Com <b>2 para 1</b>, divida o inimigo. Com forças iguais, pode lutar. Se for mais fraco, saiba <b>se retirar</b>: uma força pequena que teima vira prêmio para a grande.</p>',
        nota: ['lembre', 'Melhor alvo: a estratégia. Pior: as cidades. Mais fraco? Retire-se.'] }
    ],
    'stz-2-2': [
      { h: 'Quem vence', txt: '<p>Há <b>cinco sinais</b> de que um lado vai vencer: sabe <b>quando lutar e quando não</b>; sabe usar forças <b>grandes e pequenas</b>; tem tropas <b>unidas</b> por um propósito; está <b>preparado</b> e espera o desprevenido; tem um general <b>capaz</b>, sem <b>interferência</b> do soberano.</p><p>O soberano atrapalha quando manda <b>avançar ou recuar</b> sem entender a situação, quando quer administrar o exército como um reino e quando divide o comando. Um exército confuso <b>dá a vitória</b> ao outro.</p>' },
      { h: 'A frase mais famosa', fig: 'stz-conhecer', leg: 'O que você sabe decide o resultado.',
        txt: '<p><b>"Conheça o inimigo e conheça a si mesmo; em cem batalhas nunca correrá perigo."</b> Quem conhece só a si, vence uma e perde outra. Quem não conhece nem o inimigo nem a si mesmo está <b>sempre em perigo</b>.</p>',
        nota: ['pense', 'Numa entrevista de emprego ou numa prova, o que seria "conhecer o inimigo e a si mesmo"?'] }
    ],
    'stz-2-3': [
      { h: 'Primeiro, invencível', fig: 'stz-invencivel', leg: 'Uma parte depende de você; a outra, do inimigo.',
        txt: '<p>Os guerreiros hábeis primeiro se tornavam <b>invencíveis</b> e depois esperavam o inimigo ficar <b>vulnerável</b>. A invencibilidade <b>depende de você</b>; a vulnerabilidade do inimigo <b>depende dele</b>. Por isso, é possível saber como vencer sem conseguir vencer ainda.</p><p><b>Defenda-se</b> quando sua força é insuficiente; <b>ataque</b> quando ela sobra.</p>' },
      { h: 'Vencer antes de lutar', fig: 'stz-represa', leg: 'A força que se acumula e se solta de uma vez.',
        txt: '<p><b>"O exército vitorioso vence antes do combate; o derrotado luta na esperança de vencer."</b> O mestre não ganha fama de herói, porque só luta quando a vitória já está garantida.</p><p>Os elementos: <b>medida</b> do espaço, <b>estimativa</b> de quantidades, <b>cálculo</b>, <b>comparação</b> e, por fim, a <b>vitória</b>. Pronto o cálculo, o general solta as tropas como <b>água represada</b> que cai num abismo.</p>',
        nota: ['lembre', 'Invencibilidade: depende de você. Vitória: espera a brecha do inimigo.'] }
    ],
    'stz-3-1': [
      { h: 'Organização', fig: 'stz-combina', leg: 'Poucos elementos, combinações sem fim.',
        txt: '<p>Comandar muitos é como comandar poucos: é questão de <b>organização</b>, de <b>formações e sinais</b>.</p><p>Na batalha, use a força <b>normal</b> (cheng) para engajar e a <b>extraordinária</b> (ch’i), a de surpresa, pelos flancos, para <b>vencer</b>. São só cinco notas, cinco cores, cinco sabores, e as combinações são infinitas. E uma pode virar a outra: o inimigo nunca sabe qual é qual.</p>' },
      { h: 'Energia e momento', fig: 'stz-energia', leg: 'Potencial e disparo.',
        txt: '<p>Pedras são levadas pela correnteza por causa do <b>impulso</b>; o falcão quebra a presa por causa da <b>sincronia</b>. A energia do bom general é como uma <b>balestra armada</b>; o momento, como o <b>gatilho</b>.</p><p>Ele não exige demais de cada soldado: usa a <b>situação</b>, como quem rola <b>pedras redondas</b> do alto de uma montanha. E a aparente desordem dele nasce da <b>ordem</b>: só quem é muito disciplinado consegue fingir confusão.</p>' }
    ],
    'stz-3-2': [
      { h: 'Cheio e vazio', fig: 'stz-concentrar', leg: 'Você junto, ele espalhado.',
        txt: '<p>Quem chega primeiro ao campo descansa; quem chega depois luta cansado. O hábil <b>faz o inimigo vir</b>: com uma isca, ou ameaçando algo que ele precisa defender.</p><p>Ataque onde ele <b>não defende</b>. Se ele não sabe onde você vai lutar, terá de se preparar em muitos lugares: <b>"quem se prepara em todos os lados fica fraco em todos"</b>. Você se concentra num ponto e ele se divide em dez: em cada ponto, você é dez contra um.</p>' },
      { h: 'Como a água', fig: 'stz-agua', leg: 'Sem forma fixa, sempre para baixo.',
        txt: '<p><b>"Seja como a água."</b> Ela foge das alturas e corre para as partes baixas; o exército evita o que é forte e ataca o que é fraco. A água muda de forma conforme o terreno; o exército, conforme o inimigo.</p><p>Por isso, <b>não repita</b> uma tática vitoriosa: responda às circunstâncias com variedade infinita.</p>',
        nota: ['exemplo', 'Na história do livro, Chu-ko Liang, com poucas tropas, baixou as bandeiras, calou os tambores e abriu os quatro portões da cidade. O inimigo, suspeitando de uma emboscada, fugiu para as montanhas.'] }
    ],
    'stz-4-1': [
      { h: 'Pressa custa caro', fig: 'stz-marcha', leg: 'Quanto mais longa a marcha forçada, menos gente chega.',
        txt: '<p>O mais difícil da manobra é tornar o <b>tortuoso em direto</b>: dar uma volta que engana o inimigo e ainda assim chegar primeiro. Mas cuidado com as <b>marchas forçadas</b>: em <b>100 li</b>, só <b>um décimo</b> chega; em 50, <b>metade</b>; em 30, <b>dois terços</b>. Um exército sem bagagem e comida está perdido.</p><p>E quem não usa <b>guias locais</b> não aproveita o terreno.</p>' },
      { h: 'Vento, floresta, fogo, montanha', fig: 'stz-vento', leg: 'Quatro imagens para quatro momentos.',
        txt: '<p>Seja <b>rápido como o vento</b> na marcha, <b>majestoso como a floresta</b> em repouso, <b>ardente como o fogo</b> no ataque e <b>firme como a montanha</b> na defesa.</p><p><b>Gongos, tambores, bandeiras</b> unem a tropa: o bravo não avança sozinho, o covarde não foge. E três conselhos: não persiga uma retirada fingida, <b>deixe uma saída</b> ao exército cercado e não pressione um inimigo desesperado.</p>',
        nota: ['curiosidade', 'No Japão, o senhor da guerra Takeda Shingen pôs a frase "vento, floresta, fogo, montanha" no seu estandarte.'] }
    ],
    'stz-4-2': [
      { h: 'Nove variáveis', txt: '<p>O general precisa conhecer as <b>nove variáveis</b>: não acampe em terras baixas; una-se aos aliados onde as estradas se cruzam; não fique em terreno desolado; seja engenhoso quando cercado; lute no terreno de morte. E há <b>estradas</b> que não se segue, <b>exércitos</b> que não se ataca, <b>cidades</b> que não se sitia e <b>ordens do soberano</b> que não se cumpre.</p><p>Não conte que o inimigo <b>não virá</b>: conte com a sua <b>prontidão</b>. "O cavalheiro mantém a espada ao lado, mesmo quando o mundo está em paz."</p>' },
      { h: 'Cinco traços perigosos', fig: 'stz-perigos', leg: 'Cada virtude em excesso vira uma fraqueza.',
        txt: '<p>O general <b>negligente</b> pode ser morto; o <b>covarde</b>, capturado; o <b>impaciente</b>, provocado e feito de tolo; o de <b>honra delicada</b>, caluniado até perder a cabeça; o <b>compassivo demais</b>, atormentado até errar. Estas cinco falhas levam à ruína do exército.</p>',
        nota: ['pense', 'Qual desses cinco traços mais aparece em você quando está sob pressão?'] }
    ],
    'stz-4-3': [
      { h: 'O campo fala', fig: 'stz-sinais', leg: 'Pássaros e poeira contam o que o inimigo esconde.',
        txt: '<p>No capítulo IX, Sun Tzu ensina a <b>ler sinais</b>. Pássaros que <b>levantam voo</b> de repente: há gente escondida, uma emboscada. Animais fugindo: o inimigo tenta surpreender. Poeira <b>alta e reta</b>: carros chegando; <b>baixa e espalhada</b>: infantaria.</p>' },
      { h: 'Palavras e atitudes', txt: '<p>Enviados <b>humildes</b> enquanto o inimigo se prepara: ele vai <b>avançar</b>. Trégua pedida sem acordo prévio: <b>conspiração</b>. Soldados apoiados nas armas: estão com <b>fome</b>. Carregadores que <b>bebem a água</b> antes de levá-la: <b>sede</b>. Pássaros pousando no acampamento: está <b>vazio</b>. Barulho à noite: <b>medo</b>. Muitas recompensas: recursos no fim.</p>',
        nota: ['lembre', 'Mais importante que o número de soldados é perceber o estado real do inimigo.'] }
    ],
    'stz-4-4': [
      { h: 'Seis terrenos', fig: 'stz-terrenos', leg: 'Cada terreno pede uma conduta.',
        txt: '<p><b>Acessível</b>: os dois lados passam fácil; ocupe primeiro o lugar alto e ensolarado. <b>Enganoso</b>: fácil de sair, difícil de voltar. <b>Indeciso</b>: ruim para quem entra; atraia o inimigo. <b>Estreito</b>: se chegou primeiro, bloqueie e espere. <b>Íngreme</b>: tome as alturas. <b>Distante</b>: com forças iguais, não provoque a luta.</p>' },
      { h: 'O general e os soldados', txt: '<p>Fugas, insubordinação, colapso e debandada <b>não são causas naturais</b>: são <b>falhas do general</b>. A <b>joia do Estado</b> é o general que avança sem buscar fama e recua sem temer castigo, só para proteger o povo.</p><p>Trate os soldados como <b>filhos amados</b>, e eles o seguirão aos vales mais profundos. Mas filhos <b>mimados</b>, que não obedecem, são inúteis. <b>"Conheça o terreno e o clima, e sua vitória será total."</b></p>',
        nota: ['exemplo', 'O general Wu Ch’i comia e se vestia como o soldado mais raso, não montava a cavalo na marcha e carregava a própria ração.'] }
    ],
    'stz-5-1': [
      { h: 'Nove territórios', txt: '<p>O capítulo XI descreve <b>nove territórios</b>: dispersivo, fronteiriço, chave, de comunicação, focal, profundo, difícil, cercado e de morte. No <b>dispersivo</b>, o próprio país, não lute; no <b>chave</b>, não ataque o inimigo que já o ocupa; no <b>cercado</b>, use a astúcia; no <b>de morte</b>, <b>lute</b>.</p><p>Tropas sem saída lutam com tudo. Por isso, alguns generais <b>queimavam os barcos</b> depois de atravessar um rio.</p>' },
      { h: 'A serpente e o barco', fig: 'stz-serpente', leg: 'Um exército que se defende inteiro.',
        txt: '<p>O bom exército é como a <b>serpente do Monte Ch’ang</b>: golpeada na cabeça, ataca com a cauda; na cauda, com a cabeça; no meio, com as duas.</p>' },
      { h: 'Inimigos no mesmo barco', fig: 'stz-barco', leg: 'O perigo comum une os rivais.',
        txt: '<p>Os homens de <b>Wu e Yüeh</b> se odiavam, mas, no mesmo barco numa tempestade, cooperariam como a mão direita e a esquerda. No começo da campanha, seja <b>tímido como uma donzela</b>, para o inimigo baixar a guarda; quando ele abrir uma brecha, seja <b>rápido como uma lebre</b>.</p>' }
    ],
    'stz-5-2': [
      { h: 'Cinco ataques com fogo', fig: 'stz-fogo', leg: 'Os alvos do fogo.',
        txt: '<p>Há <b>cinco ataques com fogo</b>: queimar as <b>tropas</b>, as <b>provisões</b>, os <b>equipamentos</b>, o <b>arsenal</b>, e lançar <b>projéteis incendiados</b>. É preciso tempo <b>seco</b> e o <b>vento</b> certo; nunca ataque contra o vento.</p><p>Se o fogo começa no campo inimigo e as tropas dele <b>ficam calmas</b>, espere: a calma pode ser uma armadilha.</p>' },
      { h: 'A raiva não é motivo', txt: '<p><b>"Um soberano não deve convocar um exército por estar enfurecido."</b> O homem irado pode voltar a ser feliz; o ressentido, a ficar satisfeito. Mas um Estado destruído não se refaz, e <b>os mortos não revivem</b>.</p><p>Só use as tropas quando houver <b>vantagem</b> e real interesse do Estado. O soberano iluminado é prudente, e o bom general, cauteloso.</p>',
        nota: ['pense', 'Que decisão você tomou com raiva e depois não pôde desfazer?'] }
    ],
    'stz-5-3': [
      { h: 'O preço da ignorância', txt: '<p>Um exército de <b>100 mil</b> homens custa <b>mil peças de ouro por dia</b> e perturba <b>700 mil lares</b>. Guerrear por anos e, por avareza, economizar no que revela a situação do inimigo é <b>falta de humanidade</b>.</p><p>A <b>previsão</b> não vem de espíritos, nem de deuses, nem de analogias com o passado: vem de <b>pessoas</b> que conhecem o inimigo.</p>' },
      { h: 'A Divina Mistura', fig: 'stz-espioes', leg: 'O duplo liga todos os outros.',
        txt: '<p>São <b>cinco espiões</b>: o <b>nativo</b> (gente do povo inimigo), o <b>interno</b> (oficiais do inimigo), o <b>duplo</b> (espiões inimigos que passam a nos servir), o <b>dispensável</b> (recebe informação falsa de propósito) e o <b>ativo</b> (volta vivo com notícias). Todos juntos, sem um saber do outro, formam a <b>"Divina Mistura"</b>.</p><p>O <b>duplo</b> é o mais importante: por meio dele se recrutam os outros. Deve ser tratado com a maior generosidade.</p>',
        nota: ['exemplo', 'Num dos textos complementares, um condenado engoliu uma bola de cera com uma carta falsa e foi enviado ao inimigo: um espião dispensável. O inimigo leu a carta e executou o próprio ministro.'] }
    ],
    'stz-5-4': [
      { h: 'O discípulo traído', txt: '<p>Cerca de cem anos depois de Sun Tzu, viveu seu descendente <b>Sun Pin</b>. Ele estudou estratégia com <b>P’ang Chüan</b>, que virou general do Estado de Wei e, com inveja, mandou cortar os pés de Sun Pin e marcar seu rosto. Sun Pin fugiu escondido para o Estado de <b>Ch’i</b>.</p>' },
      { h: 'As corridas de cavalos', fig: 'stz-cavalos', leg: 'Mesmos cavalos, outra combinação.',
        txt: '<p>Em Ch’i, o general <b>T’ien Chi</b> apostava corridas com o rei. Sun Pin notou que os cavalos dos dois eram parecidos, em três classes. Propôs: seu <b>pior</b> contra o <b>melhor</b> do rei, seu melhor contra o segundo, seu segundo contra o pior. Perdeu uma e <b>ganhou duas</b>, e mil peças de ouro.</p><p>Depois, quando Wei atacou Chao, Sun Pin não marchou para Chao: atacou a <b>capital de Wei</b>, desprotegida. Wei teve de voltar e foi derrotado.</p>' },
      { h: 'As fogueiras', fig: 'stz-fogueiras', leg: 'Fingir fraqueza para atrair o inimigo.',
        txt: '<p>Anos depois, diante de P’ang Chüan, Sun Pin mandou acender <b>100 mil</b> fogueiras na primeira noite, <b>50 mil</b> na segunda e <b>30 mil</b> na terceira. P’ang Chüan concluiu que os soldados de Ch’i desertavam, largou a infantaria pesada e correu atrás deles.</p><p>Na estrada estreita de <b>Ma Ling</b>, Sun Pin escreveu numa árvore: "P’ang Chüan morrerá debaixo desta árvore" e pôs arqueiros em volta. Quando P’ang Chüan acendeu uma tocha para ler, as flechas vieram. Foi a fama do discípulo.</p>',
        nota: ['lembre', 'Logro, ataque ao ponto desprotegido e combinação inteligente: Sun Pin usou o livro na prática.'] }
    ]
  });

  Object.assign(window.QEXTRA = window.QEXTRA || {}, {
    'stz-1-1': [
      { t: 'lacuna', frase: 'Se as ordens não são claras, a falha é do ___.', o: ['general', 'soldado', 'rei', 'tambor'], c: 0, e: 'Primeiro ele explica de novo.' },
      { t: 'ordem', p: 'Coloque a história em ordem', itens: ['O rei pede o teste', 'Sun Tzu explica as ordens', 'Elas riem e ele explica de novo', 'Elas riem outra vez', 'As duas líderes são executadas', 'Todas obedecem'], e: 'Clareza primeiro, cobrança depois.' }
    ],
    'stz-1-2': [
      { t: 'lacuna', frase: 'A influência moral é a harmonia entre o povo e seus ___.', o: ['líderes', 'inimigos', 'vizinhos', 'deuses'], c: 0, e: 'Com ela, todos seguem unidos.' },
      { t: 'lacuna', frase: 'Antes da guerra, quem tem mais ___ favoráveis vence.', o: ['cálculos', 'soldados', 'bandeiras', 'cavalos'], c: 0, e: 'A conta feita no templo.' }
    ],
    'stz-1-3': [
      { t: 'lacuna', frase: 'Quando perto, faça parecer que está ___.', o: ['longe', 'perto', 'parado', 'cansado'], c: 0, e: 'O logro inverte as aparências.' },
      { t: 'lacuna', frase: 'Nenhum Estado se beneficiou de uma guerra ___.', o: ['prolongada', 'rápida', 'vitoriosa', 'pequena'], c: 0, e: 'A vitória deve ser rápida.' }
    ],
    'stz-2-1': [
      { t: 'lacuna', frase: 'O auge da habilidade é subjugar o inimigo sem ___.', o: ['lutar', 'pensar', 'comer', 'falar'], c: 0, e: 'A frase mais famosa do livro.' },
      { t: 'lacuna', frase: 'Com o dobro de forças, ___ o inimigo.', o: ['divida', 'cerque', 'evite', 'imite'], c: 0, e: 'Com dez vezes mais, cerque; com cinco, ataque.' }
    ],
    'stz-2-2': [
      { t: 'lacuna', frase: 'Conheça o inimigo e conheça a si ___.', o: ['mesmo', 'pai', 'rei', 'exército'], c: 0, e: '"…em cem batalhas nunca correrá perigo."' },
      { t: 'ordem', p: 'Do mais seguro ao mais perigoso', itens: ['Conhecer o inimigo e a si mesmo', 'Conhecer só a si mesmo', 'Não conhecer nenhum dos dois'], e: 'Nunca em perigo; vence uma e perde outra; sempre em perigo.' }
    ],
    'stz-2-3': [
      { t: 'lacuna', frase: 'O exército vitorioso vence ___ do combate.', o: ['antes', 'depois', 'durante', 'longe'], c: 0, e: 'O derrotado luta esperando vencer.' },
      { t: 'lacuna', frase: 'A vulnerabilidade do inimigo depende ___.', o: ['dele', 'de você', 'do clima', 'do rei'], c: 0, e: 'Já a sua invencibilidade depende de você.' }
    ],
    'stz-3-1': [
      { t: 'lacuna', frase: 'A força normal engaja; a ___ vence.', o: ['extraordinária', 'pesada', 'cansada', 'menor'], c: 0, e: 'É a força de surpresa.' },
      { t: 'lacuna', frase: 'O falcão quebra a presa por causa da ___.', o: ['sincronia', 'cor', 'fome', 'altura'], c: 0, e: 'O golpe no momento exato.' }
    ],
    'stz-3-2': [
      { t: 'lacuna', frase: 'Quem se prepara em todos os lados fica ___ em todos.', o: ['fraco', 'forte', 'rico', 'seguro'], c: 0, e: 'Concentre-se; faça o inimigo se dividir.' },
      { t: 'lacuna', frase: 'A água não tem forma ___.', o: ['constante', 'líquida', 'azul', 'fria'], c: 0, e: 'Na guerra também não há condições constantes.' }
    ],
    'stz-4-1': [
      { t: 'lacuna', frase: 'Firme como a ___.', o: ['montanha', 'água', 'nuvem', 'lebre'], c: 0, e: 'Vento, floresta, fogo, montanha.' },
      { t: 'lacuna', frase: 'Ao exército cercado, deixe uma ___.', o: ['saída', 'carta', 'bandeira', 'fogueira'], c: 0, e: 'Sem saída, ele luta até a morte.' }
    ],
    'stz-4-2': [
      { t: 'lacuna', frase: 'O general covarde pode ser ___.', o: ['capturado', 'morto', 'caluniado', 'premiado'], c: 0, e: 'O negligente pode ser morto.' },
      { t: 'lacuna', frase: 'Não conte que o inimigo não virá; conte com a sua ___.', o: ['prontidão', 'sorte', 'fama', 'riqueza'], c: 0, e: 'Torne-se invencível antes.' }
    ],
    'stz-4-3': [
      { t: 'lacuna', frase: 'Pássaros pousando sobre o acampamento indicam que ele está ___.', o: ['vazio', 'cheio', 'em festa', 'em chamas'], c: 0, e: 'Ninguém está lá para espantá-los.' },
      { t: 'lacuna', frase: 'Pássaros levantando voo de repente indicam uma ___.', o: ['emboscada', 'chuva', 'trégua', 'vitória'], c: 0, e: 'Há gente escondida entre as árvores.' }
    ],
    'stz-4-4': [
      { t: 'lacuna', frase: 'O terreno ___ é fácil de sair e difícil de voltar.', o: ['enganoso', 'acessível', 'distante', 'íngreme'], c: 0, e: 'Se o ataque falhar, a volta é difícil.' },
      { t: 'lacuna', frase: 'Debandadas não são causas naturais: são falhas do ___.', o: ['general', 'clima', 'soberano', 'terreno'], c: 0, e: 'A responsabilidade é do comando.' }
    ],
    'stz-5-1': [
      { t: 'lacuna', frase: 'No terreno de morte, ___.', o: ['lute', 'fuja', 'acampe', 'espere'], c: 0, e: 'Não há outra saída.' },
      { t: 'pares', p: 'Associe', pares: [['Serpente do Monte Ch’ang', 'Todas as partes se apoiam'], ['Wu e Yüeh no barco', 'O perigo une rivais'], ['Donzela', 'Não se revelar no início'], ['Lebre', 'Rapidez na brecha']], e: 'Imagens do capítulo XI.' }
    ],
    'stz-5-2': [
      { t: 'lacuna', frase: 'Não convoque um exército por estar ___.', o: ['enfurecido', 'preparado', 'em paz', 'informado'], c: 0, e: 'A raiva passa; os mortos não revivem.' },
      { t: 'lacuna', frase: 'Os ataques com fogo pedem tempo ___.', o: ['seco', 'chuvoso', 'frio', 'nublado'], c: 0, e: 'E o vento certo.' }
    ],
    'stz-5-3': [
      { t: 'lacuna', frase: 'A previsão vem de ___ que conhecem o inimigo.', o: ['pessoas', 'espíritos', 'estrelas', 'livros'], c: 0, e: 'Nada de superstição.' },
      { t: 'lacuna', frase: 'O espião mais importante é o ___.', o: ['duplo', 'nativo', 'ativo', 'dispensável'], c: 0, e: 'Por ele se recrutam os demais.' }
    ],
    'stz-5-4': [
      { t: 'lacuna', frase: 'Sun Pin pôs o pior cavalo contra o ___ do rei.', o: ['melhor', 'pior', 'segundo', 'mais velho'], c: 0, e: 'Perdeu uma, ganhou duas.' },
      { t: 'lacuna', frase: 'A emboscada final aconteceu na estrada de ___.', o: ['Ma Ling', 'Ta Liang', 'Wu', 'Ch’ang'], c: 0, e: 'P’ang Chüan acendeu uma tocha para ler a árvore.' }
    ]
  });

  Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
    'stz-1-1': { apos: 1, p: 'Quantas concubinas o rei chamou?', o: ['180', '18'], c: 0, e: 'Divididas em duas companhias.' },
    'stz-1-2': { apos: 0, p: 'Qual fator trata do clima e das estações?', o: ['Tempo', 'Terreno'], c: 0, e: 'Terreno trata de distâncias e passagens.' },
    'stz-1-3': { apos: 0, p: 'Quando capaz, o que mostrar?', o: ['Incapacidade', 'Toda a força'], c: 0, e: 'O inimigo relaxa.' },
    'stz-2-1': { apos: 0, p: 'Qual é o pior alvo?', o: ['As cidades', 'A estratégia do inimigo'], c: 0, e: 'Sitiar cidades custa vidas e tempo.' },
    'stz-2-2': { apos: 0, p: 'O soberano deve mandar avançar e recuar no campo?', o: ['Não: atrapalha o exército', 'Sim, sempre'], c: 0, e: 'O general capaz deve agir sem interferência.' },
    'stz-2-3': { apos: 0, p: 'A sua invencibilidade depende…', o: ['De você', 'Do inimigo'], c: 0, e: 'A vulnerabilidade dele depende dele.' },
    'stz-3-1': { apos: 0, p: 'Qual força decide a vitória?', o: ['A extraordinária', 'A normal'], c: 0, e: 'A normal engaja.' },
    'stz-3-2': { apos: 0, p: 'Se você se concentra e o inimigo se divide em dez…', o: ['Em cada ponto você é dez contra um', 'Você perde'], c: 0, e: 'Muitos contra poucos no ponto escolhido.' },
    'stz-4-1': { apos: 0, p: 'Numa marcha forçada de 50 li, quanto chega?', o: ['Metade', 'Todos'], c: 0, e: 'Em 100 li, só um décimo.' },
    'stz-4-2': { apos: 0, p: 'O general deve presumir que o inimigo não virá?', o: ['Não: deve estar pronto', 'Sim'], c: 0, e: 'A espada fica ao lado, mesmo na paz.' },
    'stz-4-3': { apos: 0, p: 'Poeira alta e reta indica…', o: ['Carros', 'Infantaria'], c: 0, e: 'A infantaria levanta poeira baixa e espalhada.' },
    'stz-4-4': { apos: 0, p: 'No terreno estreito, se você chegou primeiro…', o: ['Bloqueie e espere', 'Avance logo'], c: 0, e: 'Quem guarda a passagem domina.' },
    'stz-5-1': { apos: 1, p: 'Golpeada na cabeça, a serpente ataca com…', o: ['A cauda', 'Nada'], c: 0, e: 'Todas as partes respondem.' },
    'stz-5-2': { apos: 0, p: 'O fogo começou no campo inimigo e ele está calmo. E agora?', o: ['Espere', 'Ataque já'], c: 0, e: 'A calma pode ser armadilha.' },
    'stz-5-3': { apos: 0, p: 'A previsão vem…', o: ['De pessoas que conhecem o inimigo', 'Dos espíritos'], c: 0, e: 'Sun Tzu rejeita a superstição.' },
    'stz-5-4': { apos: 1, p: 'Com a troca de ordem nas corridas, T’ien Chi…', o: ['Ganhou duas de três', 'Perdeu todas'], c: 0, e: 'Os mesmos cavalos, outra combinação.' }
  });
})();
