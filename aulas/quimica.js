/* Aulas ilustradas de Química */
Object.assign(window.FIG = window.FIG || {}, {
  'estados': `<svg viewBox="0 0 400 205" role="img" aria-label="Partículas no sólido (organizadas e juntas), no líquido (juntas e soltas) e no gás (afastadas e rápidas)">
    <defs><pattern id="fig-solido" x="18" y="34" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="7.5" fill="var(--c)"/></pattern></defs>
    <rect x="8" y="20" width="120" height="122" rx="10" class="bg" stroke="var(--line)" stroke-width="3"/><rect x="18" y="34" width="100" height="100" fill="url(#fig-solido)"/>
    <rect x="140" y="20" width="120" height="122" rx="10" class="bg" stroke="var(--line)" stroke-width="3"/>
    <rect x="144" y="76" width="112" height="62" rx="6" class="agua" opacity=".22"/>
    <g class="a"><circle cx="156" cy="128" r="7.5"/><circle cx="173" cy="126" r="7.5"/><circle cx="191" cy="129" r="7.5"/><circle cx="208" cy="125" r="7.5"/><circle cx="226" cy="128" r="7.5"/><circle cx="243" cy="126" r="7.5"/><circle cx="162" cy="110" r="7.5"/><circle cx="182" cy="108" r="7.5"/><circle cx="199" cy="112" r="7.5"/><circle cx="218" cy="109" r="7.5"/><circle cx="238" cy="110" r="7.5"/><circle cx="170" cy="92" r="7.5"/><circle cx="192" cy="93" r="7.5"/><circle cx="214" cy="91" r="7.5"/><circle cx="234" cy="94" r="7.5"/></g>
    <rect x="272" y="20" width="120" height="122" rx="10" class="bg" stroke="var(--line)" stroke-width="3"/>
    <g class="a"><circle cx="294" cy="44" r="7.5"/><circle cx="350" cy="38" r="7.5"/><circle cx="372" cy="80" r="7.5"/><circle cx="318" cy="88" r="7.5"/><circle cx="292" cy="120" r="7.5"/><circle cx="352" cy="124" r="7.5"/></g>
    <path d="M304 50l10 6M340 44l-10 6M362 86l-8 8M308 94l-10 6M300 114l8-6M362 118l8-6" class="sm" stroke-dasharray="0"/>
    <text x="68" y="164" text-anchor="middle" class="c">Sólido</text><text x="200" y="164" text-anchor="middle" class="c">Líquido</text><text x="332" y="164" text-anchor="middle" class="c">Gasoso</text>
    <text x="68" y="182" text-anchor="middle" class="m">forma fixa</text><text x="200" y="182" text-anchor="middle" class="m">volume fixo,</text><text x="332" y="182" text-anchor="middle" class="m">ocupa todo</text>
    <text x="68" y="198" text-anchor="middle" class="m">volume fixo</text><text x="200" y="198" text-anchor="middle" class="m">forma do frasco</text><text x="332" y="198" text-anchor="middle" class="m">o espaço</text></svg>`,
  'mudancas': `<svg viewBox="0 0 400 215" role="img" aria-label="Mudanças de estado: fusão, solidificação, vaporização, condensação, sublimação e ressublimação">
    <defs><marker id="fig-seta-q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs>
    <g class="s" marker-end="url(#fig-seta-q)"><path d="M70 150L142 56"/><path d="M152 64L80 158"/><path d="M330 150L258 56"/><path d="M248 64L320 158"/><path d="M116 170H282"/><path d="M284 184H118"/></g>
    <rect x="150" y="20" width="100" height="32" rx="16" class="a3"/><text x="200" y="41" text-anchor="middle" class="c">Gás</text>
    <rect x="12" y="160" width="100" height="32" rx="16" class="a"/><text x="62" y="181" text-anchor="middle" class="w">Sólido</text>
    <rect x="288" y="160" width="100" height="32" rx="16" class="a2"/><text x="338" y="181" text-anchor="middle">Líquido</text>
    <text x="98" y="98" text-anchor="end" class="m">sublimação</text><text x="128" y="112" class="m">ressublimação</text>
    <text x="302" y="98" class="m">vaporização</text><text x="272" y="136" text-anchor="end" class="m">condensação</text>
    <text x="200" y="162" text-anchor="middle" class="m">fusão</text><text x="200" y="206" text-anchor="middle" class="m">solidificação</text></svg>`,
  'atomo': `<svg viewBox="0 0 400 220" role="img" aria-label="Modelo simplificado do átomo de carbono: núcleo com 6 prótons e 6 nêutrons, e 6 elétrons ao redor">
    <circle cx="130" cy="110" r="40" class="ln" stroke-dasharray="4 5"/><circle cx="130" cy="110" r="80" class="ln" stroke-dasharray="4 5"/>
    <g class="bad"><circle cx="124" cy="104" r="7"/><circle cx="136" cy="116" r="7"/><circle cx="118" cy="116" r="7"/><circle cx="142" cy="104" r="7"/><circle cx="130" cy="94" r="7"/><circle cx="130" cy="126" r="7"/></g>
    <g class="mu"><circle cx="136" cy="104" r="7"/><circle cx="124" cy="116" r="7"/><circle cx="118" cy="98" r="7"/><circle cx="142" cy="122" r="7"/><circle cx="148" cy="112" r="7"/><circle cx="112" cy="108" r="7"/></g>
    <g fill="#3b82f6"><circle cx="170" cy="110" r="6"/><circle cx="90" cy="110" r="6"/><circle cx="130" cy="30" r="6"/><circle cx="210" cy="110" r="6"/><circle cx="130" cy="190" r="6"/><circle cx="50" cy="110" r="6"/></g>
    <text x="130" y="214" text-anchor="middle" class="m">eletrosfera</text>
    <circle cx="262" cy="60" r="9" class="bad"/><text x="280" y="58">próton</text><text x="280" y="74" class="m">carga +</text>
    <circle cx="262" cy="110" r="9" class="mu"/><text x="280" y="108">nêutron</text><text x="280" y="124" class="m">sem carga</text>
    <circle cx="262" cy="160" r="8" fill="#3b82f6"/><text x="280" y="158">elétron</text><text x="280" y="174" class="m">carga −</text></svg>`,
  'notacao': `<svg viewBox="0 0 400 170" role="img" aria-label="Notação do carbono 12: número de massa 12 em cima, número atômico 6 embaixo">
    <text x="94" y="70" text-anchor="end" style="font-size:30px">12</text><text x="94" y="130" text-anchor="end" class="c" style="font-size:30px">6</text>
    <text x="98" y="130" class="c" style="font-size:84px">C</text>
    <path d="M100 60Q140 30 200 40M100 124Q150 150 200 114" class="sm"/>
    <text x="206" y="44">A = 12</text><text x="206" y="62" class="m">número de massa</text><text x="206" y="77" class="m">prótons + nêutrons</text>
    <text x="206" y="116" class="c">Z = 6</text><text x="206" y="134" class="m">número atômico</text><text x="206" y="149" class="m">quantidade de prótons</text></svg>`,
  'tabela': `<svg viewBox="0 0 400 210" role="img" aria-label="Formato da tabela periódica, com 7 períodos e 18 grupos; destaque para o grupo 1 e o grupo 18">
    <defs><pattern id="fig-tp0" x="40" y="22" width="19" height="22" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="17" height="20" rx="3" fill="var(--line)"/></pattern>
      <pattern id="fig-tp1" x="40" y="22" width="19" height="22" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="17" height="20" rx="3" fill="var(--c)"/></pattern>
      <pattern id="fig-tp2" x="40" y="22" width="19" height="22" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="17" height="20" rx="3" fill="var(--gold)"/></pattern></defs>
    <g fill="url(#fig-tp0)"><rect x="40" y="22" width="19" height="22"/><rect x="40" y="44" width="38" height="44"/><rect x="268" y="44" width="114" height="44"/><rect x="40" y="88" width="342" height="88"/></g>
    <rect x="40" y="44" width="19" height="132" fill="url(#fig-tp1)"/><rect x="363" y="22" width="19" height="154" fill="url(#fig-tp2)"/>
    <text x="49.5" y="38" text-anchor="middle" style="font-size:10px">H</text>
    <g class="m" text-anchor="end"><text x="32" y="37">1</text><text x="32" y="59">2</text><text x="32" y="81">3</text><text x="32" y="103">4</text><text x="32" y="125">5</text><text x="32" y="147">6</text><text x="32" y="169">7</text></g>
    <text x="49.5" y="14" text-anchor="middle" class="m">1</text><text x="372.5" y="14" text-anchor="middle" class="m">18</text>
    <text x="40" y="200" class="c">grupo 1: metais alcalinos</text><text x="382" y="200" text-anchor="end">grupo 18: gases nobres</text></svg>`,
  'ar': `<svg viewBox="0 0 400 150" role="img" aria-label="Composição do ar seco: 78% nitrogênio, 21% oxigênio, 1% outros gases">
    <rect x="20" y="40" width="281" height="48" rx="10" class="a"/><rect x="301" y="40" width="75" height="48" class="ouro"/><rect x="376" y="40" width="4" height="48" class="ink"/>
    <text x="160" y="70" text-anchor="middle" class="w">nitrogênio (N₂) 78%</text><text x="338" y="70" text-anchor="middle">O₂ 21%</text>
    <path d="M378 92v20" class="sm"/><text x="380" y="128" text-anchor="end" class="m">argônio, CO₂ e outros: 1%</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'qui-1-1': [
    { h: 'Três estados da matéria', fig: 'estados', leg: 'O mesmo tipo de partícula, organizada de três jeitos.',
      txt: '<p>Toda matéria é feita de partículas minúsculas em movimento. O <b>estado físico</b> depende de quão presas elas estão umas às outras.</p><ul><li><b>Sólido</b>: partículas juntas e organizadas, só vibram. Forma e volume definidos.</li><li><b>Líquido</b>: juntas, mas deslizam umas sobre as outras. Volume definido, forma do recipiente.</li><li><b>Gasoso</b>: afastadas e rápidas. Ocupam todo o espaço disponível.</li></ul>' },
    { h: 'Mudanças de estado', fig: 'mudancas', leg: 'Indo para cima, a matéria ganha energia; descendo, perde.',
      txt: '<p>Com calor, as partículas se agitam mais: o gelo derrete (<b>fusão</b>), a água ferve (<b>vaporização</b>). Perdendo calor, o caminho se inverte: <b>condensação</b> e <b>solidificação</b>.</p><p>Algumas substâncias pulam o líquido: passam direto do sólido ao gás (<b>sublimação</b>) ou do gás ao sólido (<b>ressublimação</b>).</p>',
      nota: ['exemplo', 'As gotas do lado de fora de um copo gelado vêm do vapor d’água do ar, que esfria no vidro: condensação. E o gelo seco (CO₂ sólido, a −78 °C) faz aquela fumaça porque sublima.'] },
    { h: 'Ferver depende do lugar',
      txt: '<p>Ao nível do mar, a água ferve a <b>100 °C</b>. Mas o ponto de ebulição depende da pressão do ar. Em lugares altos, a pressão é menor e a água ferve antes: cerca de 88 °C em La Paz, na Bolívia, e uns 70 °C no topo do Everest.</p><p>A <b>panela de pressão</b> faz o contrário: aumenta a pressão e a água passa de 100 °C, chegando a uns 120 °C. Por isso cozinha mais rápido.</p>',
      nota: ['atencao', 'Evaporar não é o mesmo que ferver. A evaporação acontece devagar, só na superfície e em qualquer temperatura, como a roupa secando no varal. A ebulição forma bolhas no líquido todo.'] },
    { h: 'E o quarto estado?',
      txt: '<p>Em temperaturas altíssimas, os átomos perdem elétrons e formam o <b>plasma</b>, um gás eletricamente carregado. É o estado do Sol, dos relâmpagos e da luz das lâmpadas de neônio. Ele é o estado mais comum da matéria visível do Universo.</p>',
      nota: ['lembre', 'Sólido: forma e volume fixos. Líquido: volume fixo. Gás: nada fixo. Fusão, solidificação, vaporização, condensação, sublimação. A água ferve a 100 °C só ao nível do mar.'] }
  ],
  'qui-1-2': [
    { h: 'Dentro do átomo', fig: 'atomo', leg: 'Átomo de carbono, num modelo simplificado (fora de escala).',
      txt: '<p>O átomo tem duas regiões. No centro, o <b>núcleo</b>, com <b>prótons</b> (carga positiva) e <b>nêutrons</b> (sem carga). Ao redor, a <b>eletrosfera</b>, onde ficam os <b>elétrons</b> (carga negativa).</p><p>A atração entre prótons e elétrons é o que mantém o átomo inteiro.</p>',
      nota: ['atencao', 'O desenho de "órbitas" é um modelo antigo, o de Bohr, útil para começar. Hoje se sabe que o elétron não percorre um caminho fixo: ele ocupa regiões de probabilidade, os orbitais.'] },
    { h: 'Um átomo é quase todo vazio',
      txt: '<p>O núcleo é cerca de <b>100 mil vezes menor</b> que o átomo. Se o átomo fosse do tamanho de um estádio de futebol, o núcleo seria uma bolinha de gude no centro do campo.</p><p>Mesmo assim, quase toda a massa está ali: um próton tem cerca de <b>1.836 vezes</b> a massa de um elétron.</p>' },
    { h: 'Número atômico e de massa', fig: 'notacao', leg: 'Como se escreve um átomo de carbono-12.',
      txt: '<p>O <b>número atômico (Z)</b> é a quantidade de prótons. Ele é a "identidade" do elemento: todo átomo com 6 prótons é carbono; com 8, oxigênio.</p><p>O <b>número de massa (A)</b> soma prótons e nêutrons: <b>A = Z + n</b>. O carbono-12 tem 6 prótons e 6 nêutrons.</p>',
      nota: ['exemplo', 'Num átomo neutro, o número de elétrons é igual ao de prótons. O oxigênio (Z = 8) neutro tem 8 elétrons.'] },
    { h: 'Isótopos e íons',
      txt: '<p><b>Isótopos</b> são átomos do mesmo elemento (mesmo Z) com números diferentes de nêutrons. O carbono-14 tem 8 nêutrons; como ele se desintegra num ritmo conhecido, serve para datar fósseis e objetos antigos.</p><p>Quando um átomo ganha ou perde elétrons, vira um <b>íon</b>. Perdendo, fica positivo (<b>cátion</b>, como o Na⁺); ganhando, fica negativo (<b>ânion</b>, como o Cl⁻). O sal de cozinha é feito dos dois.</p>',
      nota: ['lembre', 'Prótons (+) e nêutrons (0) no núcleo; elétrons (−) na eletrosfera. Z = prótons. A = Z + nêutrons. Átomo neutro: elétrons = prótons.'] }
  ],
  'qui-1-3': [
    { h: 'A aposta de Mendeleev',
      txt: '<p>Em <b>1869</b>, o químico russo <b>Dmitri Mendeleev</b> organizou os cerca de 60 elementos conhecidos numa tabela, agrupando os de propriedades parecidas.</p><p>O lance genial: ele deixou <b>lacunas</b> e previu que ali entrariam elementos ainda desconhecidos, descrevendo até suas propriedades. O gálio (1875) e o germânio (1886) foram descobertos depois e encaixaram quase perfeitamente.</p>' },
    { h: 'Como ler a tabela', fig: 'tabela', leg: 'Cada quadradinho é um elemento.',
      txt: '<p>A tabela moderna ordena os elementos pelo <b>número atômico</b>. Hoje são <b>118</b>.</p><ul><li>As <b>linhas horizontais</b> são os <b>períodos</b> (7).</li><li>As <b>colunas</b> são os <b>grupos</b> ou <b>famílias</b> (18). Elementos do mesmo grupo têm propriedades químicas parecidas.</li></ul>',
      nota: ['atencao', 'Linha = período; coluna = grupo. É fácil trocar.'] },
    { h: 'Algumas famílias',
      txt: '<ul><li><b>Grupo 1, metais alcalinos</b> (sódio, potássio): muito reativos; o sódio puro chega a explodir em contato com a água.</li><li><b>Grupo 17, halogênios</b> (flúor, cloro): também muito reativos; o cloro desinfeta a água das piscinas.</li><li><b>Grupo 18, gases nobres</b> (hélio, neônio, argônio): quase não reagem com nada. O hélio enche balões; o neônio brilha em letreiros.</li></ul><p>A maior parte da tabela, à esquerda e no meio, é de <b>metais</b>.</p>' },
    { h: 'Símbolos que vêm do latim',
      txt: '<p>Alguns símbolos não batem com o nome em português, porque vêm do latim:</p><ul><li><b>Au</b>, ouro (<i>aurum</i>)</li><li><b>Ag</b>, prata (<i>argentum</i>, que deu nome à Argentina)</li><li><b>Na</b>, sódio (<i>natrium</i>)</li><li><b>Fe</b>, ferro (<i>ferrum</i>)</li><li><b>Pb</b>, chumbo (<i>plumbum</i>)</li></ul>',
      nota: ['curiosidade', 'Os romanos faziam canos de chumbo. Por isso "encanador" em inglês é <i>plumber</i>, de <i>plumbum</i>.'] },
    { h: 'O ar que respiramos', fig: 'ar', leg: 'Composição do ar seco, em volume.',
      txt: '<p>O gás mais abundante da atmosfera não é o oxigênio: é o <b>nitrogênio</b> (N₂), com cerca de 78%. O oxigênio fica com 21%, e o restante inclui argônio e gás carbônico.</p>',
      nota: ['lembre', 'Tabela ordenada por Z. Períodos = linhas; grupos = colunas. Grupo 1: alcalinos, muito reativos. Grupo 18: gases nobres, quase inertes. Au, Ag, Na e Fe vêm do latim.'] }
  ]
});
