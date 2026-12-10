/* Aulas ilustradas de As Seis Lições (Mises): figuras, aulas, exercícios extras e testes rápidos. */
(() => {
  // boneco simples: cabeça e tronco, com a classe de cor dada
  const bon = (x, y, cls = 'a', k = 1) => `<circle cx="${x}" cy="${y}" r="${6 * k}" class="${cls}"/><path d="M${x - 10 * k} ${y + 22 * k}a${10 * k} ${11 * k} 0 0 1 ${20 * k} 0z" class="${cls}"/>`;
  // seta de (x1,y1) a (x2,y2), com ponta
  const seta = (x1, y1, x2, y2, cls = 'sa') => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d, r) => `${(x2 - r * Math.cos(a + d)).toFixed(1)} ${(y2 - r * Math.sin(a + d)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.5, 9)}L${x2} ${y2}L${p(-0.5, 9)}" class="${cls}"/>`;
  };
  const moeda = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" class="ouro"/><text x="${x}" y="${y + 4}" text-anchor="middle" style="fill:#5a3d00;font-size:${r + 2}px">$</text>`;
  const fabrica = (x, y) => `<path d="M${x} ${y}v-40l22 14v-14l22 14v-14l22 14v26z" class="a"/><rect x="${x + 70}" y="${y - 62}" width="12" height="62" class="a"/><path d="M${x + 76} ${y - 66}c6-8 -4-12 4-20" class="sm"/>${[0, 22, 44].map(d => `<rect x="${x + 6 + d}" y="${y - 16}" width="10" height="9" class="ouro"/>`).join('')}`;
  const casa = (x, y, cls = 'a2') => `<path d="M${x - 14} ${y}v-18l14-12 14 12v18z" class="${cls}"/><rect x="${x - 4}" y="${y - 10}" width="8" height="10" class="bg"/>`;

  Object.assign(window.FIG = window.FIG || {}, {
    'mis-inglaterra': `<svg viewBox="0 0 400 200" role="img" aria-label="Inglaterra: em 1760, de 6 a 7 milhões de habitantes, com 1 a 2 milhões de indigentes; em 1830, a população dobrou">
      <text x="100" y="24" text-anchor="middle" class="c" font-weight="900">por volta de 1760</text>
      <text x="300" y="24" text-anchor="middle" class="c" font-weight="900">1830</text>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => bon(40 + (i % 4) * 40, 50 + Math.floor(i / 4) * 44, i > 4 ? 'mu' : 'a')).join('')}
      ${[...Array(14)].map((_, i) => bon(238 + (i % 5) * 31, 50 + Math.floor(i / 5) * 44, 'a', .8)).join('')}
      <path d="M200 40v130" class="ln"/>
      <text x="100" y="160" text-anchor="middle">6 a 7 milhões</text>
      <text x="100" y="178" text-anchor="middle" class="m">cinza: 1 a 2 milhões de indigentes</text>
      <text x="300" y="178" text-anchor="middle">a população dobrou</text></svg>`,
    'mis-massas': `<svg viewBox="0 0 400 200" role="img" aria-label="Produção em massa para as massas: a fábrica envia produtos baratos para muitas casas comuns, e não só para o castelo">
      ${fabrica(30, 130)}
      <text x="72" y="152" text-anchor="middle" font-weight="900">fábrica</text>
      ${[[190, 60], [190, 110], [190, 160], [260, 85], [260, 135], [330, 60], [330, 110], [330, 160]].map(([x, y]) => casa(x + 20, y)).join('')}
      ${seta(122, 104, 180, 60)}${seta(122, 110, 180, 106)}${seta(122, 116, 180, 152)}
      <text x="282" y="192" text-anchor="middle" class="c" font-weight="900">produtos baratos para muitos</text>
      <text x="200" y="22" text-anchor="middle" class="m">antes: luxo feito à mão para poucos</text></svg>`,
    'mis-rei': `<svg viewBox="0 0 400 210" role="img" aria-label="A pirâmide invertida: os consumidores, em cima, mandam com seu dinheiro; o rei do chocolate, embaixo, serve">
      <path d="M40 30H360L200 190z" class="a3" stroke="var(--c)" stroke-width="2"/>
      ${[80, 125, 170, 215, 260, 305].map((x, i) => bon(x + 8, 44, i % 2 ? 'a' : 'a2', .9)).join('')}
      <text x="200" y="22" text-anchor="middle" font-weight="900">consumidores</text>
      ${moeda(150, 98)}${moeda(200, 98)}${moeda(250, 98)}
      ${seta(200, 112, 200, 140)}
      <rect x="172" y="146" width="56" height="26" rx="4" class="terra"/><path d="M186 146v26M200 146v26M214 146v26M172 159h56" style="stroke:#7a4f28;stroke-width:1.5"/>
      <path d="M184 140l6-10 10 8 10-8 6 10z" class="ouro"/>
      <text x="300" y="168" class="c" font-weight="900">o "rei"</text><text x="300" y="186" class="m">serve, não manda</text></svg>`,
    'mis-carros': `<svg viewBox="0 0 400 190" role="img" aria-label="Um Cadillac e um Chevrolet levam o dono ao mesmo destino: a diferença entre rico e pobre diminuiu">
      <path d="M20 70H330M20 140H330" class="ln" stroke-width="16"/>
      <path d="M40 62h80l14-18h60l18 18h30v18H40z" class="a"/><circle cx="80" cy="82" r="10" class="ink"/><circle cx="210" cy="82" r="10" class="ink"/>
      <path d="M40 132h50l12-14h44l14 14h24v16H40z" class="a2"/><circle cx="70" cy="150" r="9" class="ink"/><circle cx="160" cy="150" r="9" class="ink"/>
      <text x="290" y="52" text-anchor="middle" font-weight="900">Cadillac</text><text x="250" y="124" text-anchor="middle" font-weight="900">Chevrolet</text>
      <path d="M340 40v130" class="s"/><path d="M340 40h34l-8 10 8 10h-34" class="ok"/>
      <text x="200" y="182" text-anchor="middle" class="c" font-weight="900">os dois chegam ao mesmo lugar</text></svg>`,
    'mis-capital': `<svg viewBox="0 0 400 215" role="img" aria-label="Mais capital por trabalhador, mais produção e salários maiores: das mãos nuas à ferramenta e à máquina">
      <text x="200" y="20" text-anchor="middle" class="m">produção e salário por hora</text>
      ${[[70, 'só as mãos', 22], [200, 'ferramenta', 56], [330, 'máquina', 104]].map(([x, t, h], i) => `
        <rect x="${x - 26}" y="${150 - h}" width="52" height="${h}" rx="4" class="a"/>
        <text x="${x}" y="${143 - h}" text-anchor="middle" class="c" font-weight="900">${['1×', '3×', '6×'][i]}</text>
        ${bon(x - (i ? 16 : 0), 162, 'a2', .7)}
        ${i === 1 ? `<path d="M${x - 2} 182l14-14M${x + 6} 164l10 8" class="s" stroke-width="3"/>` : ''}
        ${i === 2 ? `<rect x="${x - 2}" y="164" width="30" height="20" rx="4" class="mu"/><circle cx="${x + 13}" cy="174" r="5" class="ouro"/>` : ''}
        <text x="${x}" y="206" text-anchor="middle">${t}</text>`).join('')}</svg>`,
    'mis-mercado': `<svg viewBox="0 0 400 210" role="img" aria-label="O mercado não é um lugar, é um processo: uma rede de pessoas trocando bens e dinheiro">
      ${[[200, 34], [320, 80], [300, 170], [100, 170], [80, 80]].map(([x, y], i, a) => {
        const [x2, y2] = a[(i + 2) % 5];
        return `<path d="M${x} ${y + 10}L${x2} ${y2 + 10}" class="sm"/>`;
      }).join('')}
      ${[[200, 34], [320, 80], [300, 170], [100, 170], [80, 80]].map(([x, y], i, a) => {
        const [x2, y2] = a[(i + 1) % 5];
        return `<path d="M${x} ${y + 10}L${x2} ${y2 + 10}" class="sa"/>`;
      }).join('')}
      ${[[200, 34], [320, 80], [300, 170], [100, 170], [80, 80]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 10}" r="22" class="bg" stroke="var(--c)" stroke-width="2"/>${bon(x, y + 2, i % 2 ? 'a' : 'a2', .7)}`).join('')}
      ${moeda(260, 57, 8)}${moeda(140, 57, 8)}${moeda(200, 180, 8)}
      <text x="200" y="118" text-anchor="middle" font-weight="900" class="c">um processo,</text><text x="200" y="136" text-anchor="middle" font-weight="900" class="c">não um lugar</text></svg>`,
    'mis-status': `<svg viewBox="0 0 400 210" role="img" aria-label="Status contra classe: na sociedade de status, cada um fica preso na camada em que nasceu; no mercado, as pessoas sobem e descem">
      <text x="100" y="22" text-anchor="middle" font-weight="900">status</text><text x="300" y="22" text-anchor="middle" font-weight="900">classe</text>
      ${[0, 1, 2].map(i => `<rect x="${40 + i * 14}" y="${40 + i * 50}" width="${120 - i * 28 + i * 28}" height="40" rx="6" class="${['a', 'a2', 'a3'][i]}"/>`).join('')}
      ${['nobreza', 'servos livres', 'servos'].map((t, i) => `<text x="100" y="${65 + i * 50}" text-anchor="middle" ${i === 0 ? 'class="w"' : ''}>${t}</text>`).join('')}
      <path d="M36 84h128M36 134h128" style="stroke:var(--ink);stroke-width:3"/>
      <text x="100" y="200" text-anchor="middle" class="m">nasceu, ficou</text>
      <rect x="240" y="40" width="120" height="140" rx="8" class="a3"/>
      ${seta(270, 160, 270, 56)}${seta(330, 56, 330, 160, 's')}
      ${bon(270, 86, 'a', .8)}${bon(330, 110, 'mu', .8)}
      <text x="300" y="200" text-anchor="middle" class="m">sobe ou desce servindo</text></svg>`,
    'mis-planos': `<svg viewBox="0 0 400 200" role="img" aria-label="Não é plano ou não plano: são os planos de muitos indivíduos, cada um com sua direção, ou um único plano que todos seguem, como num exército">
      <text x="100" y="22" text-anchor="middle" font-weight="900">planos de cada um</text><text x="300" y="22" text-anchor="middle" font-weight="900">um único plano</text>
      ${[[40, 60, 70, 40], [110, 50, 150, 70], [60, 120, 30, 150], [130, 120, 170, 110], [90, 160, 120, 185]].map(([x, y, x2, y2]) => bon(x, y - 10, 'a', .7) + seta(x + 8, y + 8, x2, y2)).join('')}
      <path d="M200 30v160" class="ln"/>
      <path d="M300 40v40" class="s"/><path d="M300 40h30l-6 8 6 8h-30" class="bad"/>
      ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => bon(240 + c * 30, 100 + r * 22, 'mu', .55)).join('')).join('')}</svg>`,
    'mis-calculo': `<svg viewBox="0 0 400 200" role="img" aria-label="O cálculo econômico: com preços de mercado, dá para comparar aço e alumínio; sem eles, o planejador só tem pontos de interrogação">
      <text x="100" y="24" text-anchor="middle" font-weight="900">com mercado</text><text x="300" y="24" text-anchor="middle" font-weight="900">sem mercado</text>
      ${[['aço', '$ 80'], ['alumínio', '$ 210']].map(([n, p], i) => `<rect x="${30 + i * 76}" y="50" width="62" height="40" rx="6" class="a2"/><text x="${61 + i * 76}" y="75" text-anchor="middle">${n}</text>
        <path d="M${42 + i * 76} 100h40l10 12-10 12h-40z" class="ouro"/><text x="${60 + i * 76}" y="117" text-anchor="middle" style="fill:#5a3d00">${p}</text>`).join('')}
      <text x="100" y="160" text-anchor="middle" class="c" font-weight="900">dá para comparar</text>
      <path d="M200 40v150" class="ln"/>
      ${[['aço', 0], ['alumínio', 1]].map(([n, i]) => `<rect x="${230 + i * 76}" y="50" width="62" height="40" rx="6" class="li"/><text x="${261 + i * 76}" y="75" text-anchor="middle">${n}</text>
        <text x="${261 + i * 76}" y="122" text-anchor="middle" class="g" style="fill:var(--bad)">?</text>`).join('')}
      <text x="300" y="160" text-anchor="middle" style="fill:var(--bad)" font-weight="900">desperdício ou não?</text></svg>`,
    'mis-escudo': `<svg viewBox="0 0 400 200" role="img" aria-label="A função do governo é proteger: um escudo de segurança sobre o mercado livre, onde as pessoas trocam em paz">
      <path d="M200 20l120 26v40c0 50-50 84-120 100C130 170 80 136 80 86V46z" class="a3" stroke="var(--c)" stroke-width="3"/>
      <text x="200" y="50" text-anchor="middle" class="c" font-weight="900">produção de segurança</text>
      ${casa(150, 116)}${casa(250, 116)}${bon(185, 110, 'a', .7)}${bon(215, 110, 'a2', .7)}
      ${moeda(200, 92, 7)}
      <text x="200" y="150" text-anchor="middle">paz, vida e propriedade</text></svg>`,
    'mis-ladeira': `<svg viewBox="0 0 400 190" role="img" aria-label="A economia mista não é um terceiro sistema estável: como uma bola numa ladeira, cada intervenção leva a outra, rumo ao socialismo">
      <path d="M30 60L370 160" class="s" stroke-width="4"/>
      <text x="40" y="44" font-weight="900">mercado</text><text x="370" y="184" text-anchor="end" font-weight="900">controle de tudo</text>
      <circle cx="170" cy="90" r="16" class="a"/><text x="170" y="68" text-anchor="middle" class="c" font-weight="900">economia mista</text>
      ${seta(196, 108, 250, 124)}${seta(260, 128, 310, 143)}
      <text x="250" y="105" class="m">uma intervenção</text><text x="300" y="125" class="m">pede outra</text></svg>`,
    'mis-domino': `<svg viewBox="0 0 400 200" role="img" aria-label="A cadeia do preço máximo do leite: teto no leite, menos produtores, filas, tabela da ração, tabela dos salários e, por fim, controle de tudo">
      ${['leite', 'menos oferta', 'filas', 'ração', 'salários', 'tudo'].map((t, i) => `<g transform="rotate(${i < 5 ? 18 : 0} ${30 + i * 64} 150)"><rect x="${18 + i * 64}" y="70" width="26" height="80" rx="4" class="${i === 5 ? 'bad' : i ? 'a2' : 'a'}"/></g>
        <text x="${31 + i * 64}" y="178" text-anchor="middle" style="font-size:12px">${t}</text>`).join('')}
      <path d="M10 150H390" class="s"/>
      <text x="200" y="36" text-anchor="middle" class="c" font-weight="900">o governo tabela o preço do leite…</text></svg>`,
    'mis-aluguel': `<svg viewBox="0 0 400 200" role="img" aria-label="Viena, anos 1920: o aluguel tabelado de um apartamento valia o dobro de uma passagem de bonde, e ninguém construía casas novas">
      <rect x="30" y="50" width="90" height="120" class="a2"/>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${42 + c * 26}" y="${62 + r * 32}" width="14" height="18" class="bg"/>`).join('')).join('')}
      <text x="75" y="190" text-anchor="middle">aluguel</text>
      <text x="150" y="118" text-anchor="middle" class="g">=</text>
      ${[0, 1].map(i => `<rect x="${178 + i * 46}" y="92" width="38" height="26" rx="4" class="ouro"/><text x="${197 + i * 46}" y="110" text-anchor="middle" style="fill:#5a3d00;font-size:11px">bonde</text>`).join('')}
      <path d="M300 170V40h60M350 40v20" class="s"/><path d="M300 60h40" class="sm"/>
      <path d="M290 170h40v-30h-40z" class="li"/><text x="310" y="190" text-anchor="middle" class="m">obra parada</text></svg>`,
    'mis-caviar': `<svg viewBox="0 0 400 190" role="img" aria-label="O preço depende da quantidade: pouco caviar, preço alto; muita batata, preço baixo. Com o dinheiro é igual: quanto mais dinheiro, menos vale cada nota">
      ${[1, 2, 3].map(i => `<circle cx="${50 + i * 14}" cy="120" r="6" class="ink"/>`).join('')}
      <text x="78" y="160" text-anchor="middle" font-weight="900">pouco caviar</text><text x="78" y="178" text-anchor="middle" class="c" font-weight="900">caro</text>
      ${[...Array(12)].map((_, i) => `<ellipse cx="${160 + (i % 6) * 16}" cy="${110 + Math.floor(i / 6) * 14}" rx="8" ry="6" class="terra"/>`).join('')}
      <text x="200" y="160" text-anchor="middle" font-weight="900">muita batata</text><text x="200" y="178" text-anchor="middle" class="c" font-weight="900">barata</text>
      ${[...Array(10)].map((_, i) => `<rect x="${290 + (i % 5) * 18}" y="${96 + Math.floor(i / 5) * 18}" width="16" height="12" rx="2" class="ok"/>`).join('')}
      <text x="330" y="160" text-anchor="middle" font-weight="900">muito dinheiro</text><text x="330" y="178" text-anchor="middle" class="c" font-weight="900">vale menos</text>
      <text x="200" y="40" text-anchor="middle" class="m">o preço depende da quantidade disponível</text></svg>`,
    'mis-ondas': `<svg viewBox="0 0 400 210" role="img" aria-label="O dinheiro novo se espalha em ondas: quem recebe primeiro, como os fornecedores do governo, compra antes da alta; quem recebe por último, como professores e aposentados, perde">
      ${[90, 64, 38].map((r, i) => `<circle cx="200" cy="110" r="${r}" class="${['a3', 'a2', 'a'][i]}"/>`).join('')}
      ${moeda(200, 110, 14)}
      <text x="200" y="20" text-anchor="middle" font-weight="900">dinheiro novo</text>
      <text x="200" y="91" text-anchor="middle" class="w" style="font-size:12px">fornecedor</text>
      <text x="200" y="164" text-anchor="middle" style="font-size:12px">comerciante</text>
      <text x="306" y="96" font-weight="900" class="c">primeiro:</text><text x="306" y="112" class="m">ganha</text>
      <text x="10" y="180" font-weight="900" style="fill:var(--bad)">por último:</text><text x="10" y="196" class="m">professor, aposentado</text></svg>`,
    'mis-marco': `<svg viewBox="0 0 400 210" role="img" aria-label="Marcos por dólar na Alemanha: 4,20 em 1914 e 4,2 trilhões em novembro de 1923, em escala de potências de dez">
      <path d="M50 20V170H380" class="s"/>
      ${[['1914', 0.6], ['1919', 1.6], ['1921', 2.3], ['1922', 3.4], ['ago 1923', 6.7], ['nov 1923', 12.6]].map(([a, v], i) => `<rect x="${66 + i * 52}" y="${170 - v * 11.5}" width="34" height="${v * 11.5}" rx="3" class="${i === 5 ? 'bad' : 'a'}"/><text x="${83 + i * 52}" y="188" text-anchor="middle" style="font-size:11px">${a}</text>`).join('')}
      <text x="83" y="154" text-anchor="middle" class="c" font-weight="900">4,20</text>
      <text x="343" y="20" text-anchor="middle" style="fill:var(--bad)" font-weight="900">4,2 trilhões</text>
      <text x="200" y="206" text-anchor="middle" class="m">marcos por dólar (cada degrau multiplica muito)</text></svg>`,
    'mis-ouro': `<svg viewBox="0 0 400 190" role="img" aria-label="Padrão-ouro contra papel: o ouro não pode ser impresso pelo governo, a impressora pode gerar dinheiro sem limite">
      <path d="M50 120l20-30h80l20 30z" class="ouro"/><path d="M70 90l10-16h60l10 16" class="ouro" opacity=".7"/>
      <text x="110" y="150" text-anchor="middle" font-weight="900">ouro</text><text x="110" y="168" text-anchor="middle" class="m">não se imprime</text>
      <rect x="240" y="70" width="110" height="60" rx="8" class="a2"/><rect x="256" y="56" width="78" height="16" class="li"/>
      ${[0, 1, 2].map(i => `<rect x="${262 + i * 8}" y="${120 + i * 10}" width="60" height="24" rx="2" class="ok" opacity="${1 - i * .2}"/>`).join('')}
      <text x="295" y="182" text-anchor="middle" font-weight="900">papel sem limite</text>
      <text x="200" y="30" text-anchor="middle" class="c" font-weight="900">a moeda fora do alcance do governo</text></svg>`,
    'mis-sicilia': `<svg viewBox="0 0 400 200" role="img" aria-label="O mesmo trabalhador: na Sicília, com uma pá, produz pouco e ganha pouco; nos Estados Unidos, com uma máquina, produz e ganha muito mais">
      <text x="100" y="24" text-anchor="middle" font-weight="900">Sicília</text><text x="300" y="24" text-anchor="middle" font-weight="900">Estados Unidos</text>
      ${bon(80, 60)}<path d="M96 70l20 42" class="s" stroke-width="4"/><path d="M108 110l16-6 6 14-14 6z" class="mu"/>
      ${moeda(70, 150)}
      <path d="M200 30v160" class="ln"/>
      ${bon(250, 60)}<rect x="270" y="80" width="90" height="40" rx="8" class="a2"/><circle cx="290" cy="126" r="12" class="ink"/><circle cx="340" cy="126" r="12" class="ink"/>
      ${[0, 1, 2, 3, 4].map(i => moeda(250 + i * 22, 165)).join('')}
      <text x="200" y="196" text-anchor="middle" class="m">a diferença é o capital, não a pessoa</text></svg>`,
    'mis-ferrovias': `<svg viewBox="0 0 400 200" role="img" aria-label="No século XIX, capital poupado na Inglaterra financiou ferrovias e serviços em outros países, como a Argentina e a Índia">
      ${moeda(70, 70, 22)}<text x="70" y="114" text-anchor="middle" font-weight="900">Inglaterra</text><text x="70" y="130" text-anchor="middle" class="m">poupou</text>
      ${seta(100, 60, 230, 40)}${seta(100, 74, 230, 94)}${seta(100, 86, 230, 148)}
      ${['Argentina', 'Índia', 'Alemanha'].map((t, i) => `<text x="250" y="${40 + i * 54}" font-weight="900">${t}</text>
        <path d="M250 ${54 + i * 54}h120" class="s"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${254 + k * 20} ${50 + i * 54}v8" class="s"/>`).join('')}`).join('')}
      <text x="310" y="192" text-anchor="middle" class="c" font-weight="900">ferrovias, portos, gás</text></svg>`,
    'mis-imposto': `<svg viewBox="0 0 400 160" role="img" aria-label="De cada dólar de lucro, com os impostos, o acionista ficava com cerca de 7 centavos, e o governo com 93">
      <rect x="30" y="60" width="340" height="40" rx="6" class="li"/>
      <rect x="30" y="60" width="316" height="40" rx="6" style="fill:#5b6075"/><rect x="346" y="60" width="24" height="40" rx="4" class="ouro"/>
      <text x="188" y="86" text-anchor="middle" class="w" font-weight="900">93 centavos: governo</text>
      <text x="358" y="128" text-anchor="middle" class="c" font-weight="900">7 centavos</text><text x="358" y="144" text-anchor="middle" class="m">acionista</text>
      <text x="200" y="40" text-anchor="middle" font-weight="900">1 dólar de lucro</text></svg>`,
    'mis-acucar': `<svg viewBox="0 0 400 200" role="img" aria-label="Açúcar: talvez 1 em cada 500 americanos queira o preço alto; os outros 499 querem o preço baixo, mas o pequeno grupo organizado vence">
      ${[...Array(250)].map((_, i) => `<circle cx="${22 + (i % 25) * 14.5}" cy="${30 + Math.floor(i / 25) * 13}" r="4.5" class="${i === 137 ? 'bad' : 'a2'}"/>`).join('')}
      <circle cx="${22 + 12 * 14.5}" cy="${30 + 5 * 13}" r="8" fill="none" style="stroke:var(--bad);stroke-width:2"/>
      <text x="200" y="174" text-anchor="middle" font-weight="900"><tspan style="fill:var(--bad)">1</tspan> quer o açúcar caro (de cada 500)</text>
      <text x="200" y="192" text-anchor="middle" class="m">e ainda assim a tarifa passa</text></svg>`,
    'mis-pressao': `<svg viewBox="0 0 400 200" role="img" aria-label="Cada grupo de pressão puxa o orçamento para si; o rombo acaba coberto com dinheiro impresso, e vem a inflação">
      <rect x="150" y="70" width="100" height="60" rx="8" class="a"/><text x="200" y="105" text-anchor="middle" class="w" font-weight="900">orçamento</text>
      ${[[40, 40, 150, 80], [40, 160, 150, 120], [360, 40, 250, 80]].map(([x, y, x2, y2]) => `${bon(x, y - 14, 'a2')}` + seta(x2, y2, x + (x < 200 ? 16 : -16), y)).join('')}
      ${seta(250, 120, 320, 150)}<rect x="320" y="140" width="56" height="34" rx="6" class="bad"/><text x="348" y="162" text-anchor="middle" class="w" style="font-size:11px">inflação</text>
      <text x="200" y="30" text-anchor="middle" class="m">cada grupo quer um pedaço</text></svg>`,
    'mis-roma': `<svg viewBox="0 0 400 200" role="img" aria-label="Roma: com preços tabelados e moeda aviltada, as pessoas deixaram a cidade e foram para vilas rurais que produziam tudo para si; o comércio morreu">
      ${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 22}" y="70" width="10" height="70" class="mu" opacity=".55"/>`).join('')}<path d="M32 70l56-26 56 26z" class="mu" opacity=".55"/><rect x="32" y="140" width="112" height="10" class="mu" opacity=".55"/>
      <text x="88" y="172" text-anchor="middle" font-weight="900">cidade</text><text x="88" y="188" text-anchor="middle" class="m">comércio morre</text>
      ${seta(150, 100, 250, 100)}<text x="200" y="88" text-anchor="middle" class="m">fuga</text>
      ${casa(300, 110, 'a')}<path d="M262 120h80M266 132h72M272 144h60" class="ok" stroke-width="4" style="stroke:var(--ok)"/>
      <text x="300" y="172" text-anchor="middle" font-weight="900">villa rural</text><text x="300" y="188" text-anchor="middle" class="m">produz tudo para si</text></svg>`,
    'mis-ideias': `<svg viewBox="0 0 400 190" role="img" aria-label="Só as ideias iluminam a escuridão: uma lâmpada acesa num fundo escuro">
      <rect x="20" y="10" width="360" height="170" rx="14" style="fill:#1b1c24"/>
      <circle cx="200" cy="80" r="70" style="fill:#ffd15c" opacity=".18"/><circle cx="200" cy="80" r="44" style="fill:#ffd15c" opacity=".3"/>
      <path d="M200 46a26 26 0 0 0-15 47v10h30v-10a26 26 0 0 0-15-47z" style="fill:#ffd15c"/><rect x="187" y="106" width="26" height="10" rx="3" style="fill:#c9ccd6"/>
      <text x="200" y="152" text-anchor="middle" style="fill:#fff" font-weight="900">ideias, e somente ideias,</text>
      <text x="200" y="170" text-anchor="middle" style="fill:#fff" font-weight="900">podem iluminar a escuridão</text></svg>`
  });

  Object.assign(window.AULAS = window.AULAS || {}, {
    'mis-1-1': [
      { h: 'Seis palestras', txt: '<p>Em <b>1958</b>, pouco depois da queda de <b>Perón</b>, o economista austríaco <b>Ludwig von Mises</b> foi a <b>Buenos Aires</b> falar para estudantes. Sem jargão, ele explicou em seis palestras como funcionam o capitalismo, o socialismo, a intervenção do governo, a inflação e o investimento externo, e por que as <b>ideias</b> decidem tudo.</p><p>Sua esposa, <b>Margit von Mises</b>, transcreveu as gravações; daí nasceu este livro.</p>',
        nota: ['curiosidade', 'Mises foi professor em Viena e depois em Nova York. É uma das figuras centrais da chamada Escola Austríaca de economia.'] },
      { h: 'A Inglaterra do século XVIII', fig: 'mis-inglaterra', leg: 'Uma população que dobrou e, ainda assim, passou a viver melhor.',
        txt: '<p>Antes do capitalismo, a sociedade era de <b>status</b>: o nascimento decidia o destino. Na Inglaterra havia <b>6 ou 7 milhões</b> de pessoas, e <b>1 a 2 milhões</b> eram indigentes, sem lugar no sistema. A indústria de então fazia artigos de luxo para poucos.</p>' },
      { h: 'Produção em massa para as massas', fig: 'mis-massas', leg: 'A grande novidade: fábricas para o povo comum.',
        txt: '<p>As primeiras fábricas fizeram o contrário: <b>produtos baratos</b> para os pobres. Entre <b>1760 e 1830</b>, a população inglesa <b>dobrou</b>, e quem antes não tinha nada encontrou trabalho nelas.</p><p>Mises diz que os historiadores que pintaram só o lado sombrio das fábricas esqueceram a pergunta: <b>qual era a alternativa</b> para aquelas pessoas?</p>',
        nota: ['lembre', 'Capitalismo, para Mises, é produção em massa para atender às massas.'] }
    ],
    'mis-1-2': [
      { h: 'O rei que serve', fig: 'mis-rei', leg: 'No mercado, a pirâmide é invertida.',
        txt: '<p>Falamos em "rei do chocolate" ou "rei do aço". Mas esse rei <b>não manda</b> em ninguém: se os consumidores preferirem o chocolate de outro, ele perde a coroa. Quem decide é o <b>consumidor</b>, que "vota" com o dinheiro todos os dias.</p><p>Por isso, quem paga os salários, no fim, é o consumidor: o empresário só repassa o que os clientes aceitam pagar.</p>' },
      { h: 'Rico e pobre', fig: 'mis-carros', leg: 'A diferença existe, mas é bem menor que a de antes.',
        txt: '<p>Antes, rico e pobre eram nobre e servo. No capitalismo, a diferença virou a de um <b>Cadillac</b> e um <b>Chevrolet</b>: o mais barato presta quase o mesmo serviço.</p><p><b>Concorrência</b>, para Mises, não é copiar o outro, mas ter <b>liberdade</b> para tentar servir melhor, sem pedir licença a quem já está no mercado.</p>',
        nota: ['pense', 'Que produtos que você usa hoje eram luxo de reis há duzentos anos?'] }
    ],
    'mis-1-3': [
      { h: 'De onde vem o salário', fig: 'mis-capital', leg: 'Mais capital por trabalhador, mais produção por hora.',
        txt: '<p>O salário real sobe quando cada trabalhador tem <b>mais capital</b>: ferramentas, máquinas, fábricas. Esse capital vem de alguém que <b>poupou</b> em vez de consumir.</p><p>E repare na ordem: quando a fábrica nova abre, <b>trabalhadores e fornecedores recebem primeiro</b>. O investidor só lucra depois, e só se acertar.</p>' },
      { h: 'Ford e a "lei de ferro"', txt: '<p><b>Henry Ford</b> ficou famoso por pagar salários altos. Não era só generosidade: uma indústria nova precisa <b>atrair</b> trabalhadores de outros empregos, e o único jeito é pagar mais.</p><p>No século XIX, previa-se uma <b>"lei de ferro dos salários"</b>: o operário ganharia sempre o mínimo para não morrer. Onde o capital cresceu, os salários subiram muito acima disso. Onde falta capital, como na Índia daquela época, os salários ficam baixos, por mais que se trabalhe.</p>',
        nota: ['lembre', 'Salário alto = muito capital por trabalhador. O capital vem da poupança.'] }
    ],
    'mis-2-1': [
      { h: 'Um processo, não um lugar', fig: 'mis-mercado', leg: 'O mercado é a cooperação de muita gente.',
        txt: '<p>A economia livre é a <b>economia de mercado</b>. E o mercado não é um prédio: é o <b>processo</b> pelo qual milhões de pessoas cooperam, cada uma trocando o que faz pelo que precisa.</p><p>Para Mises, a liberdade econômica é a <b>base das outras</b>. Se o governo é dono de todas as gráficas, de todo o papel e de todos os empregos, quem vai imprimir uma crítica a ele?</p>' },
      { h: 'O direito de errar', fig: 'mis-status', leg: 'Status prende; classe muda com o mercado.',
        txt: '<p>Ser soberano inclui fazer escolhas <b>tolas</b>. Se o governo pode proibir uma bebida "para o seu bem", como na <b>Lei Seca</b> americana, por que não poderia proibir um livro ou uma ideia?</p><p>No capitalismo há <b>classes</b>, não castas: <b>Henry Ford</b> começou com algumas centenas de dólares emprestados. O sociólogo <b>Pareto</b> chamava isso de "circulação das elites".</p>',
        nota: ['exemplo', 'Uma família muito rica pode empobrecer em duas gerações se deixar de servir bem o público.'] }
    ],
    'mis-2-2': [
      { h: 'Plano de quem?', fig: 'mis-planos', leg: 'Muitos planos coordenados pelos preços, ou um plano para todos.',
        txt: '<p>Dizem: "precisamos de um plano". Mas <b>todo mundo planeja</b>. A questão é se cada um faz seu plano ou se um <b>único plano</b> do governo vale para todos. O socialismo organiza a sociedade como um <b>exército</b>: o comandante decide, os outros obedecem.</p><p>Quem decide o que é novo e bom? <b>Van Gogh</b> vendeu um só quadro em vida, mas pôde seguir pintando. Um comitê talvez o mandasse fazer outra coisa.</p>' },
      { h: 'O cálculo econômico', fig: 'mis-calculo', leg: 'Preços são a bússola da produção.',
        txt: '<p>Este é o argumento mais famoso de Mises. Para saber se um projeto vale a pena, é preciso comparar custos, e para isso são necessários <b>preços dos meios de produção</b>: terra, aço, máquinas. No socialismo, o governo é o único dono; ninguém compra nem vende esses bens, então <b>não há preço</b>.</p><p>Sem preço, o planejador não sabe se está desperdiçando. Os soviéticos contornavam isso usando os <b>preços do mundo capitalista</b>.</p>',
        nota: ['lembre', 'Sem mercado para os meios de produção, não há preços; sem preços, não há cálculo econômico.'] }
    ],
    'mis-3-1': [
      { h: 'Produção de segurança', fig: 'mis-escudo', leg: 'O governo como guarda, não como gerente.',
        txt: '<p>Mises não é contra o governo: ele o considera <b>indispensável</b> para proteger a paz, a vida e a propriedade. Chama isso de <b>produção de segurança</b>, um serviço que todos usam.</p><p>O problema começa quando o governo passa a <b>ordenar</b> como produzir, a que preço vender e quanto pagar. É o <b>intervencionismo</b>: a propriedade fica privada no papel, mas quem decide passa a ser o burocrata, e não o consumidor.</p>' },
      { h: 'A economia mista', fig: 'mis-ladeira', leg: 'Uma posição que não se sustenta sozinha.',
        txt: '<p>Muitos defendem um meio-termo, a "economia mista". Mises argumenta que ela não é um <b>terceiro sistema</b> estável: cada intervenção cria problemas que parecem pedir outra intervenção, e a soma delas leva ao <b>socialismo</b>.</p>',
        nota: ['pense', 'Se uma lei cria um problema, a resposta deve ser outra lei ou desfazer a primeira?'] }
    ],
    'mis-3-2': [
      { h: 'Uma história antiga', txt: '<p>Tabelar preços é velho como o Império Romano. <b>Diocleciano</b> puniu com a morte quem vendesse acima da tabela, e falhou. A <b>Revolução Francesa</b>, com a guilhotina, também falhou; quando <b>Robespierre</b> ia para a execução, o povo gritava "lá vai o bandido-mor!".</p><p>Não era falta de dureza. O problema está no próprio mecanismo.</p>' },
      { h: 'O leite', fig: 'mis-domino', leg: 'Cada intervenção derruba a peça seguinte.',
        txt: '<p>O governo quer leite barato para as crianças e fixa um <b>preço máximo</b>. Os produtores que tinham custo maior <b>param</b>. Agora há <b>menos</b> leite: filas, racionamento. Para baratear a produção, o governo tabela a <b>ração</b> do gado; depois os salários, depois as máquinas…</p><p>Ou o governo volta atrás, ou acaba controlando <b>tudo</b>. Foi o que fez o <b>Plano Hindenburg</b>, na Alemanha da Primeira Guerra.</p>' },
      { h: 'O aluguel em Viena', fig: 'mis-aluguel', leg: 'Aluguel tabelado, cidade sem casas novas.',
        txt: '<p>Nos anos 1920, em <b>Viena</b>, o aluguel de um apartamento médio tabelado valia o <b>dobro de uma passagem de bonde</b>. Ninguém se mudava, e ninguém construía. O resultado foi <b>falta de moradia</b>.</p>',
        nota: ['lembre', 'Preço máximo abaixo do mercado gera escassez; para "consertar", o governo amplia o controle.'] }
    ],
    'mis-4-1': [
      { h: 'Caviar e batata', fig: 'mis-caviar', leg: 'Quantidade e preço andam em sentidos opostos.',
        txt: '<p>Se houvesse tanto caviar quanto batata, o caviar seria barato. Com o dinheiro acontece o mesmo: se a <b>quantidade de dinheiro</b> aumenta, cada nota <b>compra menos</b>. E imprimir uma nota de 1000 custa o mesmo que imprimir uma de 1.</p><p>Se o governo paga um hospital com <b>impostos</b>, alguém deixa de gastar o que o governo gasta: não há inflação. Se paga com <b>dinheiro novo</b>, ninguém deixa de gastar, e os preços sobem.</p>' },
      { h: 'Quem ganha e quem perde', fig: 'mis-ondas', leg: 'Os preços sobem em ondas, não de uma vez.',
        txt: '<p>O dinheiro novo entra por algum lugar: digamos, um <b>fornecedor do governo</b>. Ele gasta antes de os preços subirem e <b>ganha</b>. Depois vêm os comerciantes de quem ele compra, e assim por diante. Quem recebe por último, como <b>professores e aposentados</b>, encontra tudo mais caro e <b>perde</b>.</p><p>Por isso Mises não gosta da expressão <b>"nível de preços"</b>: ela sugere um tanque que sobe por igual, e esconde essa transferência.</p>',
        nota: ['atencao', 'Inflação, para Mises, é o aumento da quantidade de dinheiro; a alta dos preços é a consequência.'] }
    ],
    'mis-4-2': [
      { h: 'Alemanha, 1923', fig: 'mis-marco', leg: 'Em nove anos, o marco virou pó.',
        txt: '<p>Em <b>1914</b>, um dólar valia <b>4,20 marcos</b>. Em <b>novembro de 1923</b>, valia <b>4,2 trilhões</b>. O governo não anunciou "vamos fazer inflação": pegou emprestado do banco central, e o banco central <b>imprimiu</b>.</p><p>Toda inflação acaba; a questão é se acaba por decisão ou em <b>catástrofe</b>.</p>' },
      { h: 'O longo prazo e o ouro', fig: 'mis-ouro', leg: 'Uma moeda que o governo não fabrica.',
        txt: '<p><b>Keynes</b> disse que "no longo prazo estaremos todos mortos" e chamou o ouro de <b>"relíquia bárbara"</b>. Mises responde com Madame de Pompadour: <b>"depois de nós, o dilúvio"</b>. O longo prazo chega, e alguém paga.</p><p>O <b>padrão-ouro</b> é bom justamente porque o ouro <b>não pode ser impresso</b>: protege o povo de governos gastadores. E a inflação não é um ato de Deus. É uma <b>política</b>, que acaba quando o governo <b>equilibra o orçamento</b>.</p>',
        nota: ['lembre', '1914: 4,20 marcos por dólar. 1923: 4,2 trilhões. Remédio: orçamento equilibrado.'] }
    ],
    'mis-5-1': [
      { h: 'O mesmo homem, outro salário', fig: 'mis-sicilia', leg: 'A pessoa é a mesma; o capital, não.',
        txt: '<p>Um trabalhador sai da <b>Sicília</b> e vai para os Estados Unidos. Faz o mesmo tipo de trabalho e passa a ganhar <b>muitas vezes mais</b>. Ele não ficou mais esperto na viagem: lá, há muito mais <b>capital investido por trabalhador</b>.</p><p>O salário tende a igualar o que o trabalhador <b>acrescenta</b> à produção, a sua <b>produtividade marginal</b>. Com mais e melhores máquinas, esse acréscimo é maior.</p>' },
      { h: 'Quem poupou primeiro', txt: '<p>A <b>Inglaterra</b> enriqueceu primeiro porque <b>poupou e investiu</b> antes dos outros. Para os demais países, há dois caminhos: poupar em casa, o que é lento, ou receber <b>capital de fora</b>. Leis, sindicatos e tarifas podem redistribuir, mas não criam capital.</p>',
        nota: ['exemplo', 'Mises lembra a United Fruit Company na Guatemala: quando ela chegou, os salários de toda a região tenderam a subir, porque os outros patrões tiveram de acompanhar.'] }
    ],
    'mis-5-2': [
      { h: 'O capital que viajou', fig: 'mis-ferrovias', leg: 'O grande acontecimento do século XIX.',
        txt: '<p>No século XIX, o capital inglês construiu <b>ferrovias</b>, portos e companhias de gás pelo mundo, inclusive na <b>Argentina</b>. Mises considera esse <b>investimento estrangeiro</b> o grande acontecimento econômico do século: levou capital para onde faltava.</p><p>Depois da Primeira Guerra veio a era das <b>expropriações</b>: governos tomaram empresas estrangeiras, e o capital parou de viajar.</p>' },
      { h: 'Impostos e atalhos', fig: 'mis-imposto', leg: 'O que sobra para virar novo investimento.',
        txt: '<p>Impostos pesados sobre o lucro também afugentam capital. Nos EUA, de cada dólar de lucro, o acionista chegou a ficar com uns <b>7 centavos</b>. Os 93 restantes, que poderiam virar fábricas, eram gastos pelo governo.</p><p>Por volta de <b>1840</b>, os alemães da <b>Suábia</b> achavam que nunca alcançariam os ingleses; décadas depois, alcançaram. A <b>Suíça</b>, sem carvão nem minérios, ficou rica com boas políticas. <b>"Não há atalhos para o paraíso terrestre"</b>, mas o caminho é mais curto do que se pensa.</p>' }
    ],
    'mis-6-1': [
      { h: 'Ideias contra privilégios', fig: 'mis-acucar', leg: 'Um pequeno grupo organizado vence 499 desatentos.',
        txt: '<p>No século XVIII, os partidos defendiam <b>ideias</b> para todos. No século XX, muitos viraram <b>grupos de pressão</b>: lutam por <b>privilégios</b> para si, pagos pelos outros.</p><p>Talvez <b>1 em cada 500</b> americanos lucre com açúcar caro. Os outros 499 perdem um pouco cada um e nem percebem. Resultado: a tarifa sobre o açúcar passa.</p>' },
      { h: 'Por que é tão difícil parar', fig: 'mis-pressao', leg: 'Somados, os privilégios estouram o orçamento.',
        txt: '<p>Cada grupo quer um gasto para si. O orçamento não fecha, e a saída mais fácil é <b>imprimir</b>. Por isso a inflação é tão difícil de deter: todos querem que o corte seja no gasto dos outros.</p><p>A ditadura <b>não é solução</b>, diz Mises. A saída é convencer as pessoas de que os privilégios de todos prejudicam a todos.</p>',
        nota: ['pense', 'Que vantagem concentrada em poucos é paga, aos centavos, por todos?'] }
    ],
    'mis-6-2': [
      { h: 'Civilizações não são plantas', fig: 'mis-roma', leg: 'Roma no século III: da cidade para a villa.',
        txt: '<p><b>Spengler</b> e <b>Toynbee</b> diziam que civilizações nascem, envelhecem e morrem como plantas. Mises discorda. <b>Roma</b> não morreu de velhice: morreu de <b>preços tabelados e moeda aviltada</b>. Comerciar ficou impossível, e as pessoas foram para a <b>villa</b>, a fazenda que produzia tudo para si. O comércio acabou, e o império com ele.</p>' },
      { h: 'Ideias, e somente ideias', fig: 'mis-ideias', leg: 'A frase com que Mises fecha as palestras.',
        txt: '<p>A chamada "revolta das massas" foi, na verdade, obra de <b>intelectuais</b>: <b>Marx</b> era filho de advogado e vivia com o apoio de Engels. As ideias que dominam uma época nascem nos livros e nas salas de aula.</p><p>Por isso há esperança: ideias ruins só podem ser vencidas por <b>ideias melhores</b>, como as de Adam Smith, Ricardo e Bastiat. <b>"Ideias, e somente ideias, podem iluminar a escuridão."</b></p>',
        nota: ['lembre', 'Para Mises, o destino de uma sociedade depende das ideias que ela adota, não de uma lei histórica.'] }
    ]
  });

  Object.assign(window.QEXTRA = window.QEXTRA || {}, {
    'mis-1-1': [
      { t: 'lacuna', frase: 'Capitalismo é produção em massa para as ___.', o: ['massas', 'elites', 'guerras', 'colônias'], c: 0, e: 'As fábricas fizeram produtos baratos para o povo.' },
      { t: 'lacuna', frase: 'Antes do capitalismo, a posição de cada um era dada pelo ___.', o: ['nascimento', 'mercado', 'voto', 'estudo'], c: 0, e: 'Era a sociedade de status.' }
    ],
    'mis-1-2': [
      { t: 'lacuna', frase: 'No mercado, o ___ é soberano.', o: ['consumidor', 'empresário', 'governo', 'banco'], c: 0, e: 'Ele decide com o dinheiro quem prospera.' },
      { t: 'lacuna', frase: 'A diferença entre rico e pobre virou a de um Cadillac e um ___.', o: ['Chevrolet', 'cavalo', 'trem', 'navio'], c: 0, e: 'Os dois carros prestam quase o mesmo serviço.' }
    ],
    'mis-1-3': [
      { t: 'ordem', p: 'Coloque em ordem: como sobe o salário', itens: ['Alguém poupa', 'Investe numa fábrica', 'Cada trabalhador tem mais máquinas', 'Cada hora produz mais', 'Salários sobem'], e: 'Poupança vira capital, capital vira produtividade.' },
      { t: 'lacuna', frase: 'A "lei de ferro dos salários" foi ___ pelos fatos.', o: ['refutada', 'confirmada', 'criada', 'aprovada'], c: 0, e: 'Os salários subiram onde o capital cresceu.' }
    ],
    'mis-2-1': [
      { t: 'lacuna', frase: 'O mercado não é um lugar, é um ___.', o: ['processo', 'prédio', 'ministério', 'contrato'], c: 0, e: 'A cooperação de muita gente por meio das trocas.' },
      { t: 'pares', p: 'Associe', pares: [['Lei Seca', 'Governo decidindo o que se bebe'], ['Pareto', 'Circulação das elites'], ['Gráficas do governo', 'Ameaça à imprensa livre'], ['Classe', 'Posição que muda']], e: 'Exemplos da segunda lição.' }
    ],
    'mis-2-2': [
      { t: 'lacuna', frase: 'Sem preços dos meios de produção, não há ___ econômico.', o: ['cálculo', 'trabalho', 'imposto', 'comércio exterior'], c: 0, e: 'É o argumento mais famoso de Mises contra o socialismo.' },
      { t: 'lacuna', frase: 'O socialismo organiza a sociedade como um ___.', o: ['exército', 'mercado', 'clube', 'jardim'], c: 0, e: 'Um comando central, os outros obedecem.' }
    ],
    'mis-3-1': [
      { t: 'lacuna', frase: 'Mises chama a proteção dada pelo governo de produção de ___.', o: ['segurança', 'riqueza', 'leis', 'moeda'], c: 0, e: 'Paz, vida e propriedade.' },
      { t: 'lacuna', frase: 'Para Mises, a economia mista não é um ___ sistema estável.', o: ['terceiro', 'primeiro', 'antigo', 'novo'], c: 0, e: 'Ela desliza para o socialismo.' }
    ],
    'mis-3-2': [
      { t: 'lacuna', frase: 'Um preço máximo abaixo do mercado gera ___.', o: ['escassez', 'abundância', 'riqueza', 'lucro'], c: 0, e: 'Quem produzia com custo maior para de produzir.' },
      { t: 'pares', p: 'Associe', pares: [['Diocleciano', 'Edito de preços em Roma'], ['Robespierre', 'Preços máximos na França'], ['Plano Hindenburg', 'Controle total na Alemanha'], ['Viena', 'Aluguel tabelado']], e: 'Exemplos históricos da terceira lição.' }
    ],
    'mis-4-1': [
      { t: 'lacuna', frase: 'Quem recebe o dinheiro novo ___ ganha com a inflação.', o: ['primeiro', 'por último', 'nunca', 'em ouro'], c: 0, e: 'Compra antes de os preços subirem.' },
      { t: 'ordem', p: 'Coloque em ordem o caminho do dinheiro novo', itens: ['Governo imprime', 'Fornecedor do governo recebe', 'Ele gasta com comerciantes', 'Preços sobem aos poucos', 'Professores e aposentados pagam mais'], e: 'Os preços sobem em ondas.' }
    ],
    'mis-4-2': [
      { t: 'lacuna', frase: 'Keynes chamou o ouro de "relíquia ___".', o: ['bárbara', 'sagrada', 'antiga', 'dourada'], c: 0, e: 'Mises discorda: o ouro protege o povo.' },
      { t: 'lacuna', frase: '"Depois de nós, o ___", frase de Madame de Pompadour.', o: ['dilúvio', 'deserto', 'silêncio', 'ouro'], c: 0, e: 'O descaso com o longo prazo.' }
    ],
    'mis-5-1': [
      { t: 'lacuna', frase: 'Salários são altos onde há muito ___ por trabalhador.', o: ['capital', 'imposto', 'feriado', 'sindicato'], c: 0, e: 'A pessoa é a mesma; as ferramentas não.' },
      { t: 'lacuna', frase: 'O salário tende à produtividade ___ do trabalho.', o: ['marginal', 'total', 'média', 'mínima'], c: 0, e: 'O que um trabalhador a mais acrescenta.' }
    ],
    'mis-5-2': [
      { t: 'lacuna', frase: '"Não há ___ para o paraíso terrestre."', o: ['atalhos', 'portas', 'mapas', 'pontes'], c: 0, e: 'Leva tempo e trabalho.' },
      { t: 'lacuna', frase: 'A Suíça ficou rica mesmo sem ___ naturais.', o: ['recursos', 'montanhas', 'pessoas', 'leis'], c: 0, e: 'Sem carvão e sem minérios.' }
    ],
    'mis-6-1': [
      { t: 'lacuna', frase: 'Um grupo de pressão busca ___ à custa dos outros.', o: ['privilégios', 'ideias', 'impostos', 'eleições'], c: 0, e: 'O ganho é concentrado; o custo, espalhado.' },
      { t: 'lacuna', frase: 'No exemplo do açúcar, 499 de cada 500 querem o preço ___.', o: ['baixo', 'alto', 'fixo', 'em ouro'], c: 0, e: 'E ainda assim o preço alto vence.' }
    ],
    'mis-6-2': [
      { t: 'lacuna', frase: 'Roma caiu por intervencionismo e ___.', o: ['inflação', 'velhice', 'chuva', 'excesso de comércio'], c: 0, e: 'Moeda aviltada e preços tabelados.' },
      { t: 'lacuna', frase: '"Ideias, e somente ideias, podem iluminar a ___."', o: ['escuridão', 'cidade', 'história', 'economia'], c: 0, e: 'A frase final das palestras.' }
    ]
  });

  Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
    'mis-1-1': { apos: 1, p: 'Para quem as primeiras fábricas produziam?', o: ['Para as massas', 'Para a nobreza'], c: 0, e: 'Produtos baratos para o povo comum.' },
    'mis-1-2': { apos: 0, p: 'Quem decide se o "rei do chocolate" continua rei?', o: ['Os consumidores', 'O governo'], c: 0, e: 'Se deixarem de comprar, ele perde a posição.' },
    'mis-1-3': { apos: 0, p: 'Na fábrica nova, quem recebe primeiro?', o: ['Trabalhadores e fornecedores', 'O investidor'], c: 0, e: 'O investidor só lucra depois, se acertar.' },
    'mis-2-1': { apos: 0, p: 'Se o governo for dono de todas as gráficas…', o: ['Controla o que se publica', 'A imprensa fica mais livre'], c: 0, e: 'A liberdade econômica sustenta as outras.' },
    'mis-2-2': { apos: 0, p: 'A escolha real, para Mises, é…', o: ['Planos de cada um ou um plano único', 'Planejar ou não planejar'], c: 0, e: 'Todo mundo planeja.' },
    'mis-3-1': { apos: 0, p: 'No intervencionismo, as empresas…', o: ['Continuam privadas, mas recebem ordens', 'Passam a ser do governo'], c: 0, e: 'Quem decide passa a ser o burocrata.' },
    'mis-3-2': { apos: 1, p: 'Com o teto no preço do leite, a quantidade de leite…', o: ['Diminui', 'Aumenta'], c: 0, e: 'Os produtores de custo mais alto param.' },
    'mis-4-1': { apos: 0, p: 'Um hospital pago com impostos causa inflação?', o: ['Não: alguém deixa de gastar', 'Sim, sempre'], c: 0, e: 'Só o dinheiro novo causa inflação.' },
    'mis-4-2': { apos: 0, p: 'Como o governo alemão conseguiu o dinheiro?', o: ['O banco central imprimiu', 'Aumentou impostos'], c: 0, e: 'Ninguém anunciou "vamos fazer inflação".' },
    'mis-5-1': { apos: 0, p: 'O siciliano ganha mais nos EUA porque…', o: ['Lá há mais capital por trabalhador', 'Ele trabalha mais'], c: 0, e: 'A pessoa é a mesma.' },
    'mis-5-2': { apos: 0, p: 'O que fez o capital parar de viajar no século XX?', o: ['As expropriações', 'As ferrovias'], c: 0, e: 'Quem investe teme perder tudo.' },
    'mis-6-1': { apos: 0, p: 'Por que os 499 não reagem ao preço do açúcar?', o: ['Cada um perde pouco e não se organiza', 'Porque gostam de açúcar caro'], c: 0, e: 'O ganho é concentrado; o custo, espalhado.' },
    'mis-6-2': { apos: 0, p: 'Para Mises, Roma caiu…', o: ['Por suas políticas', 'Por velhice natural'], c: 0, e: 'Preços tabelados e moeda aviltada.' }
  });
})();
