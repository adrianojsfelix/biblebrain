/* Aulas ilustradas de História */
Object.assign(window.FIG = window.FIG || {}, {
  'linha-pre': `<svg viewBox="0 0 400 200" role="img" aria-label="Linha do tempo: Paleolítico desde 2,5 milhões de anos atrás, Neolítico a partir de 10 mil a.C., escrita por volta de 3200 a.C.">
    <rect x="20" y="80" width="230" height="32" rx="8" class="a2"/><rect x="250" y="80" width="110" height="32" class="a"/><rect x="360" y="80" width="22" height="32" rx="4" class="ouro"/>
    <path d="M166 76l7 8-7 8 7 8-7 8 7 8" fill="none" stroke="var(--soft)" stroke-width="6"/>
    <text x="100" y="101" text-anchor="middle">Paleolítico</text><text x="305" y="101" text-anchor="middle" class="w">Neolítico</text>
    <path d="M20 70v10M250 70v10M360 70v10" class="s"/>
    <text x="20" y="62" class="m">2,5 milhões de anos atrás</text><text x="250" y="62" text-anchor="middle" class="m">10.000 a.C.</text><text x="382" y="44" text-anchor="end" class="m">3200 a.C.</text><path d="M360 50v20" class="sm"/>
    <text x="100" y="136" text-anchor="middle" class="m">pedra lascada, nômades</text><text x="305" y="136" text-anchor="middle" class="m">agricultura, aldeias</text><text x="382" y="160" text-anchor="end" class="c">escrita →</text>
    <text x="200" y="190" text-anchor="middle" class="m">fora de escala: o Paleolítico ocupa mais de 99% desse tempo</text></svg>`,
  'mesopotamia': `<svg viewBox="0 0 400 220" role="img" aria-label="Mapa esquemático da Mesopotâmia, entre os rios Tigre e Eufrates, com Babilônia, Uruk e Ur, até o Golfo Pérsico">
    <path d="M105 20C130 70 155 105 200 130S275 175 300 190" fill="none" stroke="#3fae6a" stroke-width="44" stroke-linecap="round" opacity=".18"/>
    <path d="M290 202Q330 180 400 168V220H280z" class="agua" opacity=".5"/>
    <path d="M60 20C90 70 120 110 180 140S270 180 300 190" fill="none" stroke="#5aa9e6" stroke-width="4" stroke-linecap="round"/>
    <path d="M150 15C170 60 190 90 220 120S280 170 300 190" fill="none" stroke="#5aa9e6" stroke-width="4" stroke-linecap="round"/>
    <path d="M300 190l14 12" stroke="#5aa9e6" stroke-width="4" stroke-linecap="round"/>
    <g class="ink"><circle cx="140" cy="116" r="4.5"/><circle cx="240" cy="168" r="4.5"/><circle cx="272" cy="180" r="4.5"/></g>
    <text x="132" y="121" text-anchor="end">Babilônia</text><text x="232" y="186" text-anchor="end">Uruk</text><text x="268" y="204" text-anchor="end">Ur</text>
    <text x="58" y="70" class="m">Eufrates</text><text x="206" y="82" class="m">Tigre</text><text x="392" y="212" text-anchor="end" class="m">Golfo Pérsico</text>
    <text x="390" y="40" text-anchor="end" class="c g">Mesopotâmia</text><text x="390" y="58" text-anchor="end" class="m">"terra entre rios"</text></svg>`,
  'cuneiforme': `<svg viewBox="0 0 400 170" role="img" aria-label="Tabuinha de argila com escrita cuneiforme, feita com marcas em forma de cunha">
    <defs><pattern id="fig-cunha" x="56" y="38" width="22" height="20" patternUnits="userSpaceOnUse"><path d="M2 4l12 3-12 3zM15 12v6l-2-3z" fill="#5c3a1d"/></pattern></defs>
    <rect x="40" y="20" width="150" height="132" rx="20" fill="#c9a27a"/><rect x="40" y="20" width="150" height="132" rx="20" fill="none" stroke="#9b7550" stroke-width="3"/>
    <rect x="56" y="38" width="118" height="98" fill="url(#fig-cunha)"/>
    <text x="214" y="52" class="c g">cunhas na argila</text>
    <text x="214" y="76" class="m">cuneiforme vem do latim</text><text x="214" y="92" class="m"><tspan font-style="italic">cuneus</tspan>, "cunha"</text>
    <text x="214" y="118" class="m">primeiros usos: contar</text><text x="214" y="134" class="m">grãos, ovelhas e impostos</text></svg>`,
  'nilo': `<svg viewBox="0 0 400 230" role="img" aria-label="Mapa esquemático do Egito: o Nilo corre para o norte entre desertos, formando um delta antes do Mediterrâneo">
    <rect x="0" y="0" width="400" height="230" fill="#e8cf9b" opacity=".28"/>
    <rect x="0" y="0" width="400" height="30" class="agua" opacity=".45"/><text x="200" y="20" text-anchor="middle" class="m">Mar Mediterrâneo</text>
    <path d="M222 70L182 30H264z" fill="#3fae6a" opacity=".45"/>
    <path d="M232 230C250 190 250 170 240 150S215 110 222 70" fill="none" stroke="#3fae6a" stroke-width="28" opacity=".35"/>
    <path d="M232 230C250 190 250 170 240 150S215 110 222 70" fill="none" stroke="#5aa9e6" stroke-width="5" stroke-linecap="round"/>
    <circle cx="222" cy="76" r="5" class="ink"/><text x="212" y="81" text-anchor="end">Gizé</text>
    <circle cx="246" cy="182" r="5" class="ink"/><text x="256" y="187">Tebas</text>
    <text x="252" y="126" class="c">rio Nilo</text>
    <text x="90" y="130" text-anchor="middle" class="m">deserto</text><text x="340" y="110" text-anchor="middle" class="m">deserto</text>
    <path d="M268 222v-16m-5 5 5-5 5 5" class="s"/><text x="392" y="222" text-anchor="end" class="m">corre para o norte</text></svg>`,
  'piramide': `<svg viewBox="0 0 400 205" role="img" aria-label="A Grande Pirâmide, com 146 metros, ao lado do Cristo Redentor, com 38, na mesma escala">
    <path d="M30 180L139.5 41L249 180z" fill="#d9b36c"/><path d="M139.5 41L249 180H180z" fill="#b8924e"/>
    <rect x="294" y="172.4" width="12" height="7.6" class="ink"/><rect x="297" y="144" width="6" height="28.4" class="ink"/><rect x="286.7" y="148" width="26.6" height="3.5" class="ink"/><circle cx="300" cy="140.5" r="3.2" class="ink"/>
    <path d="M10 180H390" class="s"/>
    <path d="M150 41H372M310 140H372" class="sm"/><text x="380" y="45" text-anchor="end">146 m</text><text x="380" y="134" text-anchor="end">38 m</text>
    <text x="140" y="198" text-anchor="middle" class="m">Pirâmide de Quéops</text><text x="300" y="198" text-anchor="middle" class="m">Cristo Redentor</text></svg>`,
  'roseta': `<svg viewBox="0 0 400 220" role="img" aria-label="A Pedra de Roseta tem o mesmo texto em três escritas: hieróglifos, demótico e grego">
    <path d="M40 40L90 22L150 30L200 20L230 40V204H40z" fill="#4e4f5b"/>
    <g fill="none" stroke="#d6d6de" stroke-width="2" stroke-linecap="round">
      <path d="M64 50h8M84 46v10M96 52q5-6 10 0t10 0M126 48l6 8h-12zM146 50a4 4 0 1 0 0.1 0M164 46v10h8M184 52q5-6 10 0M206 46v10"/>
      <path d="M58 68a4 4 0 1 0 0.1 0M76 64l6 8h-12zM92 64v10M104 70q5-6 10 0t10 0M136 64v10h8M156 66a4 4 0 1 0 0.1 0M172 64l6 8h-12zM192 70q5-6 10 0"/>
      <path d="M56 104c6-6 10 6 16 0s10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 14 0"/>
      <path d="M56 118c6-6 10 6 16 0s10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0"/>
      <path d="M56 132c6-6 10 6 16 0s10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 16 0 10 6 14 0"/></g>
    <g fill="#d6d6de" style="font-size:10px;font-weight:700"><text style="fill:#d6d6de" x="54" y="160">ΒΑΣΙΛΕΥΟΝΤΟΣ ΤΟΥ ΝΕΟΥ</text><text style="fill:#d6d6de" x="54" y="174">ΚΑΙ ΠΑΡΑΛΑΒΟΝΤΟΣ ΤΗΝ</text><text style="fill:#d6d6de" x="54" y="188">ΒΑΣΙΛΕΙΑΝ ΠΑΡΑ ΤΟΥ</text></g>
    <path d="M40 86H230M40 144H230" stroke="var(--soft)" stroke-width="2" stroke-dasharray="3 4"/>
    <path d="M234 60h18M234 118h18M234 174h18" class="sm"/>
    <text x="258" y="58">hieróglifos</text><text x="258" y="74" class="m">escrita sagrada</text>
    <text x="258" y="116">demótico</text><text x="258" y="132" class="m">escrita do dia a dia</text>
    <text x="258" y="172">grego antigo</text><text x="258" y="188" class="m">língua do governo</text></svg>`,
  'democracia': `<svg viewBox="0 0 400 210" role="img" aria-label="De cada 100 habitantes de Atenas, só cerca de 15 eram cidadãos com direito a voto">
    <defs><pattern id="fig-gente0" x="40" y="10" width="16" height="30" patternUnits="userSpaceOnUse"><circle cx="8" cy="7" r="4.5" fill="var(--line)"/><path d="M2 26C2 14 14 14 14 26z" fill="var(--line)"/></pattern>
      <pattern id="fig-gente1" x="40" y="10" width="16" height="30" patternUnits="userSpaceOnUse"><circle cx="8" cy="7" r="4.5" fill="var(--c)"/><path d="M2 26C2 14 14 14 14 26z" fill="var(--c)"/></pattern></defs>
    <rect x="40" y="10" width="320" height="150" fill="url(#fig-gente0)"/><rect x="40" y="10" width="48" height="150" fill="url(#fig-gente1)"/>
    <circle cx="48" cy="181" r="6" class="a"/><text x="60" y="185">cidadãos com direito a voto (cerca de 15 em 100)</text>
    <circle cx="48" cy="201" r="6" class="li"/><text x="60" y="205" class="m">mulheres, escravizados, estrangeiros e crianças</text></svg>`,
  'roma-linha': `<svg viewBox="0 0 400 190" role="img" aria-label="Linha do tempo de Roma: Monarquia desde 753 a.C., República desde 509 a.C., Império desde 27 a.C., queda do Ocidente em 476 e de Constantinopla em 1453">
    <rect x="20" y="96" width="40" height="24" class="a3"/><rect x="60" y="96" width="78" height="24" class="a2"/><rect x="138" y="96" width="82" height="24" class="a"/><rect x="220" y="96" width="160" height="24" class="li"/>
    <path d="M40 92V76M99 92V56M179 92V76M300 92V76" class="sm"/>
    <text x="40" y="70" text-anchor="middle">Monarquia</text><text x="99" y="50" text-anchor="middle">República</text><text x="179" y="70" text-anchor="middle" class="c">Império</text><text x="300" y="70" text-anchor="middle">Império Bizantino</text>
    <path d="M20 124v8M60 124v26M138 124v8M220 124v26M380 124v8" class="s"/>
    <text x="20" y="146" class="m">753 a.C.</text><text x="60" y="166" text-anchor="middle" class="m">509 a.C.</text><text x="138" y="146" text-anchor="middle" class="m">27 a.C.</text><text x="220" y="166" text-anchor="middle" class="m">476</text><text x="380" y="146" text-anchor="end" class="m">1453</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'his-1-1': [
    { h: 'O período mais longo', fig: 'linha-pre', leg: 'A pré-história, do primeiro machado de pedra à escrita.',
      txt: '<p>Chamamos de <b>pré-história</b> o período anterior à escrita. Ele é imenso: os primeiros instrumentos de pedra têm mais de 2,5 milhões de anos, feitos por espécies humanas anteriores à nossa.</p><p>O <i>Homo sapiens</i> surgiu na África há uns <b>300 mil anos</b>. A escrita apareceu há pouco mais de 5 mil. Quase toda a aventura humana aconteceu antes dela.</p>',
      nota: ['atencao', '"Pré-história" não quer dizer "sem história". Povos sem escrita têm história; nós só a conhecemos por outras fontes, como ossos, ferramentas, pinturas e vestígios de fogueiras.'] },
    { h: 'Paleolítico: a pedra lascada',
      txt: '<p>No <b>Paleolítico</b> ("pedra antiga"), os grupos humanos eram em geral <b>nômades</b>: viviam da <b>caça, da pesca e da coleta</b> e se deslocavam atrás de comida. Faziam ferramentas de <b>pedra lascada</b>, osso e madeira.</p><p>Duas conquistas marcam o período: o <b>controle do fogo</b>, que trouxe calor, proteção e comida cozida, e a <b>arte rupestre</b>, pintada nas paredes de cavernas.</p>',
      nota: ['curiosidade', 'O Parque Nacional da Serra da Capivara, no Piauí, tem uma das maiores concentrações de pinturas rupestres das Américas, com milhares de anos de idade.'] },
    { h: 'A Revolução Neolítica',
      txt: '<p>Por volta de <b>10 mil a.C.</b>, no Oriente Médio, alguns grupos começaram a <b>plantar</b> (trigo, cevada) e a <b>criar animais</b> (cabras, ovelhas). Isso aconteceu de forma independente em vários lugares, como na China e na América.</p><p>Com comida garantida, muitos se tornaram <b>sedentários</b>: surgiram aldeias, a cerâmica, a pedra polida e o tecido. A população cresceu como nunca. É o <b>Neolítico</b> ("pedra nova").</p>',
      nota: ['pense', 'Chamamos de "revolução" uma mudança que levou milhares de anos. Por quê? Porque transformou, de modo definitivo, o jeito de viver da humanidade.'] },
    { h: 'Entre dois rios', fig: 'mesopotamia', leg: 'Mapa esquemático; hoje a região fica sobretudo no Iraque.',
      txt: '<p>A <b>Mesopotâmia</b>, palavra grega para "entre rios", fica entre o <b>Tigre</b> e o <b>Eufrates</b>. As cheias dos rios deixavam terras férteis, e os habitantes criaram canais de irrigação.</p><p>Ali os <b>sumérios</b> fundaram algumas das primeiras cidades do mundo, como <b>Uruk</b> e <b>Ur</b>, com templos, reis e comerciantes.</p>' },
    { h: 'A invenção da escrita', fig: 'cuneiforme', leg: 'Tabuinhas assim sobreviveram aos milhares.',
      txt: '<p>Por volta de <b>3200 a.C.</b>, os sumérios criaram a <b>escrita cuneiforme</b>: marcas em forma de cunha, feitas com um estilete sobre tabuinhas de argila mole. Ela nasceu para <b>registrar contas</b> e só depois passou a guardar leis, cartas e poemas.</p><p>Por convenção, o surgimento da escrita marca o <b>fim da pré-história</b>.</p>',
      nota: ['lembre', 'Paleolítico: pedra lascada, nômades, caça e coleta. Neolítico (c. 10.000 a.C.): agricultura, criação de animais, sedentarismo. Mesopotâmia: entre o Tigre e o Eufrates. Sumérios: escrita cuneiforme, c. 3200 a.C.'] }
  ],
  'his-1-2': [
    { h: 'Um presente do Nilo', fig: 'nilo', leg: 'Uma faixa verde no meio do deserto.',
      txt: '<p>"O Egito é uma dádiva do Nilo", escreveu o grego Heródoto. Quase não chove ali. Mas todo ano, no verão, o rio <b>transbordava</b> e, ao recuar, deixava nas margens um <b>lodo escuro e fértil</b>.</p><p>Os egípcios chamavam sua terra de <i>Kemet</i>, a "terra negra", por causa desse solo. Fora da faixa do rio ficava a "terra vermelha", o deserto.</p>',
      nota: ['curiosidade', 'O calendário egípcio de 365 dias foi organizado em torno das cheias: estação da inundação, do plantio e da colheita.'] },
    { h: 'O faraó, um rei-deus',
      txt: '<p>Por volta de <b>3100 a.C.</b>, o Alto e o Baixo Egito foram unificados sob um único rei. O <b>faraó</b> era visto como um <b>ser divino</b>, responsável por manter a ordem do mundo.</p><p>Abaixo dele vinham sacerdotes, <b>escribas</b> (poucos sabiam ler) e funcionários; a maioria eram camponeses. A religião dava enorme importância à <b>vida após a morte</b>, daí a mumificação.</p>' },
    { h: 'As pirâmides', fig: 'piramide', leg: 'As duas construções na mesma escala.',
      txt: '<p>As pirâmides de Gizé eram <b>tumbas reais</b>. A maior foi feita para o faraó <b>Quéops</b>, por volta de <b>2560 a.C.</b>, com cerca de 2,3 milhões de blocos de pedra. Tinha 146 m de altura e foi a construção mais alta do mundo por uns 3.800 anos.</p><p>Vestígios de vilas de trabalhadores mostram que ela foi erguida por equipes organizadas e alimentadas pelo Estado, não por multidões de escravizados como nos filmes.</p>',
      nota: ['curiosidade', 'Cleópatra viveu mais perto da nossa época do que da construção da Grande Pirâmide.'] },
    { h: 'Decifrando os hieróglifos', fig: 'roseta', leg: 'A Pedra de Roseta, hoje no Museu Britânico, em Londres.',
      txt: '<p>Por séculos ninguém sabia ler os <b>hieróglifos</b>. Em 1799, soldados da expedição de Napoleão ao Egito encontraram a <b>Pedra de Roseta</b>: um decreto de 196 a.C. gravado <b>três vezes</b>, em hieróglifos, em demótico e em grego.</p><p>Como o grego era conhecido, ele serviu de chave. Em <b>1822</b>, o francês <b>Jean-François Champollion</b> anunciou a decifração.</p>',
      nota: ['lembre', 'Egito: às margens do Nilo, cujas cheias fertilizavam o solo. Faraó: rei divino. Grande Pirâmide: Quéops, c. 2560 a.C. Hieróglifos: decifrados por Champollion em 1822, graças à Pedra de Roseta.'] }
  ],
  'his-1-3': [
    { h: 'Cidades-estado gregas',
      txt: '<p>A Grécia antiga não era um país, e sim centenas de <b>cidades-estado</b> (<i>pólis</i>) independentes, que tinham em comum a língua, os deuses e os Jogos Olímpicos, iniciados segundo a tradição em 776 a.C.</p><p>As duas mais famosas eram rivais. <b>Atenas</b> se destacou no comércio, na filosofia e no teatro. <b>Esparta</b> era <b>militarista</b>: os meninos deixavam a família aos 7 anos para um treinamento militar rígido.</p>' },
    { h: 'A democracia ateniense', fig: 'democracia', leg: 'Estimativa aproximada para o século V a.C.',
      txt: '<p>Com as reformas de <b>Clístenes</b>, em <b>508 a.C.</b>, nasceu em Atenas a <b>democracia</b> ("poder do povo"). Era <b>direta</b>: os cidadãos votavam pessoalmente as leis na assembleia, e muitos cargos eram preenchidos por <b>sorteio</b>.</p><p>Mas só eram cidadãos os <b>homens livres, filhos de pais atenienses</b>. Mulheres, escravizados e estrangeiros ficavam de fora.</p>',
      nota: ['curiosidade', 'No ostracismo, os atenienses escreviam num caco de cerâmica (<i>óstrakon</i>) o nome de alguém considerado perigoso. O mais votado era exilado por 10 anos.'] },
    { h: 'Roma: da lenda ao império', fig: 'roma-linha', leg: 'As três fases de Roma e o império que sobreviveu no Oriente.',
      txt: '<p>Segundo a lenda, Roma foi fundada em 753 a.C. pelos gêmeos Rômulo e Remo. Teve três fases:</p><ul><li><b>Monarquia</b>, com reis;</li><li><b>República</b> (a partir de <b>509 a.C.</b>), governada pelo Senado e por dois cônsules eleitos;</li><li><b>Império</b>, iniciado em <b>27 a.C.</b> por <b>Augusto</b>, sobrinho-neto de Júlio César.</li></ul>' },
    { h: 'O fim de um mundo',
      txt: '<p>Em 395, o império foi dividido em duas partes. O <b>Império Romano do Ocidente</b> caiu em <b>476</b>, quando um chefe germânico depôs o último imperador. Por convenção, essa data <b>encerra a Antiguidade</b>.</p><p>O <b>Império do Oriente</b>, ou Bizantino, com capital em Constantinopla, durou quase mil anos mais, até ser conquistado pelos otomanos em <b>1453</b>.</p>',
      nota: ['lembre', 'Atenas: democracia direta (508 a.C.), só para cidadãos homens. Esparta: militarista. Roma: Monarquia, República (509 a.C.), Império (27 a.C., Augusto). Queda do Ocidente: 476. Do Oriente: 1453.'] }
  ]
});
