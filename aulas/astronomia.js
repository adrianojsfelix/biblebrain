/* Aulas ilustradas de Astronomia */
Object.assign(window.FIG = window.FIG || {}, {
  'sol-camadas': `<svg viewBox="0 0 400 220" role="img" aria-label="Camadas do Sol: núcleo, zona radiativa, zona convectiva e fotosfera">
    <circle cx="140" cy="110" r="100" fill="#f08a24"/><circle cx="140" cy="110" r="78" fill="#ffb400"/><circle cx="140" cy="110" r="38" fill="#fff1b8"/>
    <path d="M70 60c8-6 14 6 22 0M60 150c8-6 14 6 22 0M190 175c8-6 14 6 22 0" fill="none" stroke="#c8650d" stroke-width="3" stroke-linecap="round"/>
    <g class="sm" style="stroke:var(--ink)"><path d="M222 53L258 44"/><path d="M227 91L258 86"/><path d="M198 125L258 126"/><path d="M155 122L258 166"/></g>
    <text x="262" y="48">fotosfera</text><text x="262" y="63" class="m">superfície, ~5.500 °C</text>
    <text x="262" y="90">zona convectiva</text><text x="262" y="105" class="m">o calor sobe e desce</text>
    <text x="262" y="130">zona radiativa</text><text x="262" y="145" class="m">a luz vagueia</text>
    <text x="262" y="170">núcleo</text><text x="262" y="185" class="m">15 milhões de °C</text></svg>`,
  'fusao': `<svg viewBox="0 0 400 160" role="img" aria-label="Fusão nuclear: quatro núcleos de hidrogênio formam um de hélio e liberam energia">
    <g class="bad"><circle cx="40" cy="50" r="13"/><circle cx="74" cy="50" r="13"/><circle cx="40" cy="96" r="13"/><circle cx="74" cy="96" r="13"/></g>
    <g class="w" text-anchor="middle"><text x="40" y="55">H</text><text x="74" y="55">H</text><text x="40" y="101">H</text><text x="74" y="101">H</text></g>
    <path d="M104 73h50m-9-8 9 8-9 8" class="s"/>
    <circle cx="190" cy="64" r="12" class="bad"/><circle cx="212" cy="82" r="12" class="bad"/><circle cx="212" cy="62" r="12" class="mu"/><circle cx="190" cy="84" r="12" class="mu"/>
    <text x="250" y="80" text-anchor="middle" class="g">+</text>
    <path d="M300 40l8 22 22-8-14 18 14 18-22-8-8 22-8-22-22 8 14-18-14-18 22 8z" class="ouro"/>
    <text x="57" y="140" text-anchor="middle" class="m">4 hidrogênios</text><text x="201" y="140" text-anchor="middle" class="m">1 hélio</text><text x="300" y="140" text-anchor="middle" class="m">energia: luz e calor</text></svg>`,
  'luz-8min': `<svg viewBox="0 0 400 150" role="img" aria-label="A luz do Sol percorre 150 milhões de quilômetros e leva 8 minutos e 20 segundos para chegar à Terra">
    <circle cx="-30" cy="75" r="90" class="ouro"/>
    <path d="M70 75H330" class="s" stroke-dasharray="7 6"/><path d="M322 67l9 8-9 8" class="s"/>
    <circle cx="352" cy="75" r="13" class="azul"/><path d="M345 70c4-3 8 0 7 4s-6 4-5 8" fill="none" stroke="#3fae6a" stroke-width="4" stroke-linecap="round"/>
    <text x="200" y="58" text-anchor="middle">150 milhões de km (1 UA)</text><text x="200" y="102" text-anchor="middle" class="c g">8 min 20 s</text><text x="352" y="110" text-anchor="middle" class="m">Terra</text></svg>`,
  'planetas': `<svg viewBox="0 0 400 210" role="img" aria-label="Os oito planetas em escala de tamanho: quatro rochosos pequenos, Júpiter e Saturno gigantes, Urano e Netuno médios">
    <circle cx="-128" cy="92" r="140" class="ouro" opacity=".9"/>
    <circle cx="32" cy="92" r="1.6" fill="#9a9aa6"/><circle cx="43" cy="92" r="3.4" fill="#e3bb76"/><circle cx="56" cy="92" r="3.6" fill="#3b82f6"/><circle cx="67" cy="92" r="2" fill="#d65a31"/>
    <circle cx="140" cy="92" r="39" fill="#d9a066"/><path d="M104 78h72M102 96h76M108 110h64" stroke="#b97a42" stroke-width="5" opacity=".7"/><ellipse cx="154" cy="104" rx="7" ry="4" fill="#b5532e"/>
    <ellipse cx="236" cy="92" rx="56" ry="11" fill="none" stroke="#cbb27a" stroke-width="5"/><circle cx="236" cy="92" r="33" fill="#e6c77f"/><path d="M180 92a56 11 0 0 0 112 0" fill="none" stroke="#cbb27a" stroke-width="5"/>
    <circle cx="316" cy="92" r="14" fill="#7fd3d8"/><circle cx="364" cy="92" r="13.6" fill="#3f6fd8"/>
    <path d="M26 112v6h46v-6" class="s"/>
    <text x="58" y="146" text-anchor="middle" class="m">Mercúrio, Vênus,</text><text x="58" y="161" text-anchor="middle" class="m">Terra, Marte</text>
    <text x="140" y="152" text-anchor="middle">Júpiter</text><text x="236" y="152" text-anchor="middle">Saturno</text><text x="316" y="152" text-anchor="middle">Urano</text><text x="366" y="152" text-anchor="middle">Netuno</text>
    <text x="52" y="196" text-anchor="middle" class="c">rochosos</text><text x="188" y="196" text-anchor="middle" class="c">gigantes gasosos</text><text x="340" y="196" text-anchor="middle" class="c">gigantes de gelo</text></svg>`,
  'estacoes': `<svg viewBox="0 0 400 210" role="img" aria-label="A inclinação do eixo da Terra causa as estações: em junho o norte está voltado para o Sol; em dezembro, o sul">
    <ellipse cx="200" cy="96" rx="155" ry="50" class="ln" stroke-dasharray="5 6"/>
    <circle cx="200" cy="96" r="26" class="ouro"/>
    <circle cx="45" cy="96" r="16" class="azul"/><path d="M45 80a16 16 0 0 0 0 32z" fill="#13141b" opacity=".45"/><path d="M55 74L35 118" class="s" stroke-width="2.5"/>
    <circle cx="355" cy="96" r="16" class="azul"/><path d="M355 80a16 16 0 0 1 0 32z" fill="#13141b" opacity=".45"/><path d="M365 74L345 118" class="s" stroke-width="2.5"/>
    <text x="396" y="66" text-anchor="end" class="m">23,5°</text>
    <text x="8" y="160">junho</text><text x="8" y="176" class="m">verão no norte,</text><text x="8" y="191" class="m">inverno no sul</text>
    <text x="392" y="160" text-anchor="end">dezembro</text><text x="392" y="176" text-anchor="end" class="m">verão no sul,</text><text x="392" y="191" text-anchor="end" class="m">inverno no norte</text></svg>`,
  'fases-lua': `<svg viewBox="0 0 400 225" role="img" aria-label="Fases da Lua vistas de cima: a Lua nova fica entre a Terra e o Sol; a cheia, do lado oposto">
    <defs><marker id="fig-seta-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mut)"/></marker></defs>
    <circle cx="-40" cy="112" r="60" class="ouro"/>
    <path d="M40 72h52M40 112h52M40 152h52M84 66l8 6-8 6M84 106l8 6-8 6M84 146l8 6-8 6" fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linecap="round"/>
    <text x="30" y="200" class="m">luz do Sol</text>
    <circle cx="232" cy="112" r="78" class="ln" stroke-dasharray="4 6"/>
    <path d="M170 160A78 78 0 0 0 196 181" fill="none" stroke="var(--mut)" stroke-width="2" marker-end="url(#fig-seta-a)"/>
    <circle cx="232" cy="112" r="18" class="azul"/><path d="M232 94a18 18 0 0 1 0 36z" fill="#13141b" opacity=".45"/>
    <g><circle cx="154" cy="112" r="11" fill="#3a3d4d"/><path d="M154 101a11 11 0 0 0 0 22z" fill="#f1f1f1"/>
    <circle cx="310" cy="112" r="11" fill="#3a3d4d"/><path d="M310 101a11 11 0 0 0 0 22z" fill="#f1f1f1"/>
    <circle cx="232" cy="190" r="11" fill="#3a3d4d"/><path d="M232 179a11 11 0 0 0 0 22z" fill="#f1f1f1"/>
    <circle cx="232" cy="34" r="11" fill="#3a3d4d"/><path d="M232 23a11 11 0 0 0 0 22z" fill="#f1f1f1"/></g>
    <text x="154" y="142" text-anchor="middle" class="m">Lua nova</text><text x="310" y="142" text-anchor="middle" class="m">Lua cheia</text>
    <text x="250" y="210" class="m">quarto crescente</text><text x="250" y="22" class="m">quarto minguante</text><text x="232" y="74" text-anchor="middle" class="m">Terra</text></svg>`,
  'eclipses': `<svg viewBox="0 0 400 200" role="img" aria-label="Eclipse solar: a Lua passa entre o Sol e a Terra. Eclipse lunar: a Terra fica entre o Sol e a Lua">
    <circle cx="30" cy="48" r="22" class="ouro"/><path d="M196 40L330 48L196 56z" fill="#13141b" opacity=".4"/>
    <circle cx="196" cy="48" r="8" fill="#b9bccb"/><circle cx="330" cy="48" r="16" class="azul"/>
    <text x="200" y="88" text-anchor="middle" class="c">Eclipse solar</text><text x="200" y="104" text-anchor="middle" class="m">a Lua passa entre o Sol e a Terra</text>
    <circle cx="30" cy="140" r="22" class="ouro"/><path d="M196 124L346 134V146L196 156z" fill="#13141b" opacity=".3"/>
    <circle cx="196" cy="140" r="16" class="azul"/><circle cx="330" cy="140" r="8" fill="#b4472a"/>
    <text x="200" y="180" text-anchor="middle" class="c">Eclipse lunar</text><text x="200" y="196" text-anchor="middle" class="m">a Terra fica entre o Sol e a Lua</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'ast-1-1': [
    { h: 'Nossa estrela',
      txt: '<p>O <b>Sol</b> é uma estrela comum: uma <b>anã amarela</b> de tipo G, com cerca de <b>4,6 bilhões de anos</b>. Comum para o Universo, gigante para nós.</p><ul><li>Concentra cerca de <b>99,8%</b> de toda a massa do Sistema Solar.</li><li>Tem uns 1,4 milhão de km de diâmetro, ou <b>109 Terras</b> enfileiradas.</li><li>Caberiam dentro dele cerca de 1,3 milhão de Terras.</li></ul>',
      nota: ['curiosidade', 'O Sol está mais ou menos na metade da vida. Daqui a uns 5 bilhões de anos, vai inchar e virar uma gigante vermelha.'] },
    { h: 'Por dentro do Sol', fig: 'sol-camadas', leg: 'Camadas do Sol, em corte.',
      txt: '<p>No <b>núcleo</b>, a temperatura chega a cerca de <b>15 milhões de °C</b>. A energia produzida ali atravessa a <b>zona radiativa</b> tão devagar, ricocheteando de partícula em partícula, que leva dezenas de milhares de anos para sair.</p><p>Depois, na <b>zona convectiva</b>, o gás quente sobe e o frio desce, como água fervendo. Por fim chega à <b>fotosfera</b>, a "superfície" que vemos brilhar.</p>' },
    { h: 'A fornalha nuclear', fig: 'fusao', leg: 'O processo é feito em etapas, mas o saldo é este.',
      txt: '<p>A energia do Sol vem da <b>fusão nuclear</b>: no núcleo, núcleos de <b>hidrogênio</b> se fundem e formam <b>hélio</b>. Nessa transformação, um pouquinho de massa some e vira energia, como previu Einstein com E = mc².</p><p>A cada segundo, o Sol converte cerca de <b>4 milhões de toneladas</b> de massa em energia.</p>',
      nota: ['atencao', 'O Sol não "pega fogo". Fogo é combustão, uma reação química que precisa de oxigênio. No Sol a reação é nuclear, muito mais poderosa.'] },
    { h: 'Olhar o Sol é olhar o passado', fig: 'luz-8min', leg: 'A distância média Terra–Sol se chama unidade astronômica (UA).',
      txt: '<p>A luz, a coisa mais rápida que existe, leva cerca de <b>8 minutos e 20 segundos</b> para vencer os 150 milhões de km até a Terra. Então vemos sempre o Sol como ele era há 8 minutos.</p>',
      nota: ['atencao', 'Nunca olhe diretamente para o Sol, muito menos com binóculo ou telescópio sem filtro próprio: o dano à retina pode ser permanente.'] },
    { h: 'Resumo da lição',
      txt: '<p>Toda a energia que move o clima, as plantas e, através delas, a nossa comida, começou como fusão no centro do Sol.</p>',
      nota: ['lembre', 'Sol: estrela anã amarela, 4,6 bilhões de anos, 99,8% da massa do Sistema Solar. Energia: fusão de hidrogênio em hélio. Luz até a Terra: 8 min 20 s.'] }
  ],
  'ast-1-2': [
    { h: 'Oito planetas', fig: 'planetas', leg: 'Tamanhos em escala; distâncias fora de escala.',
      txt: '<p>A partir do Sol: <b>Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno</b>.</p><p>Os quatro primeiros são pequenos e <b>rochosos</b>. Depois do cinturão de asteroides vêm os gigantes: <b>Júpiter</b> e <b>Saturno</b>, de gás; <b>Urano</b> e <b>Netuno</b>, de gelo.</p>',
      nota: ['curiosidade', 'Um jeito de decorar a ordem: "<b>M</b>inha <b>V</b>elha <b>T</b>raga <b>M</b>eu <b>J</b>antar: <b>S</b>opa, <b>U</b>va e <b>N</b>ozes".'] },
    { h: 'Os rochosos',
      txt: '<ul><li><b>Mercúrio</b>: o menor e o mais perto do Sol. Quase sem atmosfera, vai de −180 °C à noite a 430 °C de dia.</li><li><b>Vênus</b>: o <b>mais quente</b>, com cerca de 460 °C, por causa de uma atmosfera densa de gás carbônico que prende o calor (efeito estufa). Gira ao contrário dos outros.</li><li><b>Terra</b>: o único com água líquida na superfície e vida conhecida.</li><li><b>Marte</b>: o "<b>planeta vermelho</b>", cor dada pelo óxido de ferro (ferrugem) do solo. Tem o maior vulcão do Sistema Solar, o Monte Olimpo.</li></ul>',
      nota: ['atencao', 'Mercúrio é o mais próximo do Sol, mas não o mais quente. Vênus ganha por causa do efeito estufa.'] },
    { h: 'Os gigantes',
      txt: '<ul><li><b>Júpiter</b>: o <b>maior</b>, com 11 vezes o diâmetro da Terra. Sua Grande Mancha Vermelha é uma tempestade maior que o nosso planeta.</li><li><b>Saturno</b>: famoso pelos anéis de gelo e rocha. É tão pouco denso que boiaria numa banheira gigante.</li><li><b>Urano</b>: gira "deitado", com o eixo quase paralelo à órbita.</li><li><b>Netuno</b>: tem os ventos mais fortes do Sistema Solar e foi descoberto em 1846 por cálculo, antes de ser visto.</li></ul>' },
    { h: 'E Plutão?',
      txt: '<p>Em 2006, a <b>União Astronômica Internacional</b> definiu o que é um planeta: orbitar o Sol, ser arredondado pela própria gravidade e ter "limpado" a vizinhança da sua órbita.</p><p>Plutão cumpre os dois primeiros, mas divide a região com muitos outros corpos gelados do Cinturão de Kuiper. Foi reclassificado como <b>planeta anão</b>.</p>',
      nota: ['lembre', 'Mercúrio, Vênus, Terra, Marte (rochosos); Júpiter, Saturno (gasosos); Urano, Netuno (gelo). Maior: Júpiter. Mais quente: Vênus. Vermelho: Marte. Plutão: planeta anão desde 2006.'] }
  ],
  'ast-1-3': [
    { h: 'Por que existem estações?', fig: 'estacoes', leg: 'Vista de cima, fora de escala. O eixo aponta sempre para o mesmo lado.',
      txt: '<p>O eixo da Terra é <b>inclinado cerca de 23,5°</b>. Ao longo do ano, ora o hemisfério norte, ora o sul fica mais voltado para o Sol.</p><p>O hemisfério voltado para o Sol recebe a luz mais "de frente" e tem dias mais longos: é o <b>verão</b>. O outro recebe a luz mais inclinada e tem dias curtos: é o <b>inverno</b>.</p>' },
    { h: 'Um mito comum',
      txt: '<p>Muita gente acha que o verão acontece quando a Terra está mais perto do Sol. Não é isso. A órbita é quase circular, e a Terra fica <b>mais perto do Sol no começo de janeiro</b>.</p><p>Nessa época é verão no Brasil, mas inverno nos Estados Unidos. Se a distância fosse a causa, seria verão no planeta inteiro ao mesmo tempo.</p>',
      nota: ['atencao', 'Estações: inclinação do eixo, não distância do Sol.'] },
    { h: 'As fases da Lua', fig: 'fases-lua', leg: 'Vista de cima do polo norte, fora de escala.',
      txt: '<p>A Lua não tem luz própria: ela reflete a luz do Sol. Metade dela está sempre iluminada; o que muda é <b>quanto dessa metade nós vemos</b>, conforme ela gira em torno da Terra.</p><p>Na <b>Lua nova</b>, ela fica entre a Terra e o Sol e nos mostra o lado escuro. Na <b>cheia</b>, está do lado oposto e vemos a face toda acesa. O ciclo completo leva cerca de <b>29,5 dias</b>, a origem do nosso "mês".</p>' },
    { h: 'Eclipses', fig: 'eclipses', leg: 'Fora de escala.',
      txt: '<p>No <b>eclipse solar</b>, a Lua passa entre o Sol e a Terra e sua sombra cai sobre nós. Só acontece na Lua nova.</p><p>No <b>eclipse lunar</b>, a Terra fica entre o Sol e a Lua, que entra na nossa sombra. Só acontece na Lua cheia.</p><p>Não há eclipse todo mês porque a órbita da Lua é inclinada uns 5° em relação à da Terra: quase sempre ela passa um pouco acima ou abaixo do alinhamento.</p>',
      nota: ['curiosidade', 'No eclipse lunar, a Lua fica avermelhada ("lua de sangue"): a atmosfera da Terra desvia para dentro da sombra um pouco de luz vermelha, como num pôr do sol.'] },
    { h: 'A face que nunca vemos',
      txt: '<p>A Lua leva o mesmo tempo para girar em torno de si e para dar uma volta na Terra (cerca de 27 dias). Por isso ela nos mostra <b>sempre a mesma face</b>.</p><p>O "lado escuro da Lua" é um nome enganoso: o lado oculto recebe tanta luz do Sol quanto o outro. Ele só é escondido de nós.</p>',
      nota: ['lembre', 'Estações: eixo inclinado 23,5°. Fases: ciclo de 29,5 dias; Lua nova entre a Terra e o Sol. Eclipse solar: Lua no meio. Eclipse lunar: Terra no meio. Vemos sempre a mesma face.'] }
  ]
});
