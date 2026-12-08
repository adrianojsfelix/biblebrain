/* Aulas ilustradas de Biologia */
Object.assign(window.FIG = window.FIG || {}, {
  'vida-sinais': `<svg viewBox="0 0 400 220" role="img" aria-label="Características dos seres vivos: células, metabolismo, reprodução, resposta a estímulos e evolução">
    <path d="M200 108L75 36M200 108L325 36M200 108L62 136M200 108L338 136M200 108V190" class="ln" stroke-width="3"/>
    <circle cx="200" cy="108" r="40" class="a"/><text x="200" y="113" text-anchor="middle" class="w">Ser vivo</text>
    <rect x="15" y="13" width="120" height="46" rx="14" class="a3"/><text x="75" y="33" text-anchor="middle" class="c">Células</text><text x="75" y="49" text-anchor="middle" class="m">unidade da vida</text>
    <rect x="265" y="13" width="120" height="46" rx="14" class="a3"/><text x="325" y="33" text-anchor="middle" class="c">Metabolismo</text><text x="325" y="49" text-anchor="middle" class="m">usa energia</text>
    <rect x="2" y="113" width="120" height="46" rx="14" class="a3"/><text x="62" y="133" text-anchor="middle" class="c">Reprodução</text><text x="62" y="149" text-anchor="middle" class="m">gera descendentes</text>
    <rect x="278" y="113" width="120" height="46" rx="14" class="a3"/><text x="338" y="133" text-anchor="middle" class="c">Estímulos</text><text x="338" y="149" text-anchor="middle" class="m">reage a luz, toque…</text>
    <rect x="140" y="170" width="120" height="46" rx="14" class="a3"/><text x="200" y="190" text-anchor="middle" class="c">Evolução</text><text x="200" y="206" text-anchor="middle" class="m">muda nas gerações</text></svg>`,
  'cortica': `<svg viewBox="0 0 400 220" role="img" aria-label="O microscópio de Hooke e as células da cortiça">
    <defs><pattern id="fig-cortica" width="30" height="40" patternUnits="userSpaceOnUse"><path d="M0 0H30M0 20H30M0 0V20M15 20V40" fill="none" stroke="var(--c)" stroke-width="2.5"/></pattern></defs>
    <rect x="40" y="178" width="96" height="12" rx="6" class="ink"/>
    <path d="M112 178C112 140 122 112 100 82" fill="none" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>
    <g transform="rotate(-18 70 80)"><rect x="60" y="40" width="20" height="72" rx="4" class="a"/><rect x="57" y="26" width="26" height="16" rx="4" class="ink"/><rect x="64" y="110" width="12" height="14" rx="2" class="ink"/></g>
    <rect x="46" y="138" width="72" height="7" rx="3" class="ink"/>
    <path d="M150 105h36m-8-8 8 8-8 8" class="s"/>
    <circle cx="290" cy="100" r="86" class="a3"/><circle cx="290" cy="100" r="86" fill="url(#fig-cortica)"/><circle cx="290" cy="100" r="86" fill="none" stroke="var(--ink)" stroke-width="5"/>
    <text x="88" y="212" text-anchor="middle" class="m">Robert Hooke, 1665</text><text x="290" y="212" text-anchor="middle" class="m">cortiça: "pequenas celas"</text></svg>`,
  'virus': `<svg viewBox="0 0 400 222" role="img" aria-label="Bacteriófagos, vírus que infectam bactérias, e um vírus ampliado mostrando cápsula de proteína e material genético">
    <rect x="20" y="80" width="220" height="90" rx="45" fill="#3fae6a" opacity=".28" stroke="#2f8a52" stroke-width="3"/>
    <g class="a"><path d="M88 56l-4 6.9h-8L72 56l4-6.9h8z"/><path d="M138 56l-4 6.9h-8l-4-6.9 4-6.9h8z"/><path d="M188 56l-4 6.9h-8l-4-6.9 4-6.9h8z"/></g>
    <path d="M80 63v17m-6 3 6-3 6 3M130 63v17m-6 3 6-3 6 3M180 63v17m-6 3 6-3 6 3" class="s"/>
    <path d="M60 125c10-14 22 14 34 0s22 14 34 0 22 14 34 0 22 14 34 0" fill="none" stroke="var(--ink)" stroke-width="2" opacity=".6"/>
    <path d="M356 85l-18 31.2h-36L284 85l18-31.2h36z" class="a2" stroke="var(--c)" stroke-width="3"/>
    <path d="M298 85c5-12 10 12 15 0s10 12 15 0 10 12 14 0" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
    <rect x="314" y="117" width="12" height="42" rx="3" class="a"/>
    <path d="M320 159l-22 18M320 159l22 18M320 159l-9 24M320 159l9 24" class="s"/>
    <text x="130" y="196" text-anchor="middle">bactéria</text><text x="130" y="212" text-anchor="middle" class="m">cerca de 2 µm</text>
    <text x="320" y="200" text-anchor="middle">vírus ampliado</text><text x="320" y="216" text-anchor="middle" class="m">proteína + DNA ou RNA</text></svg>`,
  'pro-euc': `<svg viewBox="0 0 400 225" role="img" aria-label="Célula procarionte sem núcleo, ao lado de uma célula eucarionte com núcleo e organelas">
    <rect x="16" y="70" width="150" height="70" rx="35" fill="#3fae6a" opacity=".28" stroke="#2f8a52" stroke-width="3"/>
    <path d="M60 100c8-16 20 10 28-4s14 18 24 4 12-10 16 2c-6 10-20 14-30 8s-24 6-34-2" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
    <g class="ink"><circle cx="40" cy="96" r="2.5"/><circle cx="46" cy="118" r="2.5"/><circle cx="140" cy="94" r="2.5"/><circle cx="132" cy="122" r="2.5"/><circle cx="96" cy="126" r="2.5"/></g>
    <path d="M166 105c8-10 14 10 22 0s14 10 20 0" class="s"/>
    <text x="91" y="200" text-anchor="middle" class="c">Procarionte</text><text x="91" y="216" text-anchor="middle" class="m">DNA solto no citoplasma</text>
    <circle cx="300" cy="100" r="80" class="a3" stroke="var(--c)" stroke-width="3"/>
    <circle cx="288" cy="92" r="28" class="a2" stroke="var(--c)" stroke-width="2.5"/>
    <path d="M274 92c6-10 10 8 16-2s10 10 14 0" fill="none" stroke="var(--ink)" stroke-width="2"/>
    <ellipse cx="338" cy="142" rx="20" ry="10" class="fogo" transform="rotate(-20 338 142)"/><ellipse cx="250" cy="150" rx="16" ry="8" class="fogo" transform="rotate(25 250 150)"/>
    <path d="M326 70c6-6 12 6 18 0M326 82c6-6 12 6 18 0M326 94c6-6 12 6 18 0" class="sa"/>
    <circle cx="300" cy="150" r="7" class="bad"/>
    <text x="300" y="200" text-anchor="middle" class="c">Eucarionte</text><text x="300" y="216" text-anchor="middle" class="m">DNA dentro do núcleo</text></svg>`,
  'tamanhos': `<svg viewBox="0 0 400 200" role="img" aria-label="Escala de tamanhos: vírus 0,1 micrômetro, bactéria 2, hemácia 7 e óvulo humano 100 micrômetros">
    <rect x="300" y="18" width="94" height="112" rx="10" class="ok" opacity=".14"/><text x="364" y="32" text-anchor="middle" class="m">a olho nu</text>
    <path d="M30 120H385" class="s"/>
    <path d="M30 114v12M100 114v12M170 114v12M240 114v12M310 114v12M380 114v12" class="s"/>
    <path d="M100 98v16M191 62v52M229 98v16M310 62v52" class="sm"/>
    <circle cx="100" cy="120" r="4" class="a"/><circle cx="191" cy="120" r="6" class="a"/><circle cx="229" cy="120" r="7" class="bad"/><circle cx="310" cy="120" r="10" class="a"/>
    <text x="100" y="78" text-anchor="middle">vírus</text><text x="100" y="92" text-anchor="middle" class="m">0,1 µm</text>
    <text x="191" y="42" text-anchor="middle">bactéria</text><text x="191" y="56" text-anchor="middle" class="m">2 µm</text>
    <text x="229" y="78" text-anchor="middle">hemácia</text><text x="229" y="92" text-anchor="middle" class="m">7 µm</text>
    <text x="310" y="42" text-anchor="middle">óvulo</text><text x="310" y="56" text-anchor="middle" class="m">100 µm</text>
    <text x="30" y="146" text-anchor="middle" class="m">0,01</text><text x="100" y="146" text-anchor="middle" class="m">0,1</text><text x="170" y="146" text-anchor="middle" class="m">1</text><text x="240" y="146" text-anchor="middle" class="m">10</text><text x="310" y="146" text-anchor="middle" class="m">100</text><text x="380" y="146" text-anchor="middle" class="m">1000</text>
    <text x="200" y="182" text-anchor="middle" class="m">micrômetros (µm): cada marca é 10 vezes maior que a anterior</text></svg>`,
  'celula-animal': `<svg viewBox="0 0 400 230" role="img" aria-label="Célula animal com membrana, núcleo, mitocôndrias, retículo endoplasmático, ribossomos, complexo golgiense e lisossomo">
    <ellipse cx="140" cy="115" rx="125" ry="95" class="a3" stroke="var(--c)" stroke-width="3.5"/>
    <circle cx="112" cy="112" r="36" class="a2" stroke="var(--c)" stroke-width="2.5"/><circle cx="120" cy="104" r="10" class="a"/>
    <path d="M158 84c8-4 8 8 16 4M160 100c8-4 8 8 16 4M160 116c8-4 8 8 16 4M158 132c8-4 8 8 16 4" class="sa"/>
    <g class="ink"><circle cx="182" cy="92" r="2.6"/><circle cx="184" cy="110" r="2.6"/><circle cx="182" cy="128" r="2.6"/><circle cx="240" cy="115" r="3"/><circle cx="60" cy="120" r="2.6"/><circle cx="140" cy="186" r="2.6"/><circle cx="96" cy="60" r="2.6"/></g>
    <g transform="rotate(-20 212 70)"><ellipse cx="212" cy="70" rx="24" ry="12" class="fogo"/><path d="M194 70c4-6 6 6 10 0s6 6 10 0 6 6 10 0" fill="none" stroke="#fff" stroke-width="2"/></g>
    <g transform="rotate(25 70 168)"><ellipse cx="70" cy="168" rx="20" ry="10" class="fogo"/><path d="M56 168c4-5 6 5 9 0s6 5 9 0 6 5 8 0" fill="none" stroke="#fff" stroke-width="2"/></g>
    <path d="M196 140q14 8 28 0M194 150q16 9 32 0M196 160q14 8 28 0" fill="none" stroke="var(--teal)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="178" cy="186" r="9" class="bad"/>
    <g class="sm"><path d="M222 44L280 20"/><path d="M236 64L280 50"/><path d="M148 104L280 80"/><path d="M178 112L280 110"/><path d="M243 118L280 140"/><path d="M228 150L280 170"/><path d="M187 189L280 200"/></g>
    <text x="284" y="24" class="m">membrana</text><text x="284" y="54" class="m">mitocôndria</text><text x="284" y="84" class="m">núcleo</text><text x="284" y="114" class="m">ret. endoplasmático</text><text x="284" y="144" class="m">ribossomos</text><text x="284" y="174" class="m">complexo golgiense</text><text x="284" y="204" class="m">lisossomo</text></svg>`,
  'rota-proteina': `<svg viewBox="0 0 400 190" role="img" aria-label="Caminho de uma proteína: núcleo, ribossomo, retículo endoplasmático, complexo golgiense e vesícula">
    <path d="M66 70h28M146 70h28M226 70h28M306 70h28" class="s"/><path d="M88 64l7 6-7 6M168 64l7 6-7 6M248 64l7 6-7 6M328 64l7 6-7 6" class="s"/>
    <circle cx="40" cy="70" r="26" class="a2" stroke="var(--c)" stroke-width="2.5"/><path d="M26 70c4-10 8 10 12 0s8 10 12 0 6 8 8 0" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
    <ellipse cx="120" cy="60" rx="14" ry="10" class="ink"/><ellipse cx="120" cy="80" rx="18" ry="12" class="a"/>
    <path d="M182 54c8-6 12 6 20 0s12 6 18 0M182 70c8-6 12 6 20 0s12 6 18 0M182 86c8-6 12 6 20 0s12 6 18 0" class="sa"/>
    <path d="M262 56q18 10 36 0M260 70q20 11 40 0M262 84q18 10 36 0" fill="none" stroke="var(--teal)" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="352" cy="70" r="13" class="a3" stroke="var(--c)" stroke-width="2.5"/><g class="a"><circle cx="348" cy="67" r="3"/><circle cx="356" cy="73" r="3"/></g><path d="M378 40q12 30 0 60" class="s"/>
    <text x="40" y="124" text-anchor="middle">Núcleo</text><text x="120" y="124" text-anchor="middle">Ribossomo</text><text x="200" y="124" text-anchor="middle">Retículo</text><text x="280" y="124" text-anchor="middle">Golgi</text><text x="356" y="124" text-anchor="middle">Vesícula</text>
    <text x="40" y="144" text-anchor="middle" class="m">instruções</text><text x="120" y="144" text-anchor="middle" class="m">monta a</text><text x="200" y="144" text-anchor="middle" class="m">dobra e</text><text x="280" y="144" text-anchor="middle" class="m">modifica</text><text x="356" y="144" text-anchor="middle" class="m">envia</text>
    <text x="40" y="160" text-anchor="middle" class="m">(DNA)</text><text x="120" y="160" text-anchor="middle" class="m">proteína</text><text x="200" y="160" text-anchor="middle" class="m">transporta</text><text x="280" y="160" text-anchor="middle" class="m">e embala</text><text x="356" y="160" text-anchor="middle" class="m">para fora</text></svg>`,
  'celula-vegetal': `<svg viewBox="0 0 400 220" role="img" aria-label="Comparação entre célula animal e célula vegetal, que tem parede de celulose, cloroplastos e um grande vacúolo">
    <ellipse cx="96" cy="100" rx="80" ry="68" class="a3" stroke="var(--c)" stroke-width="3"/>
    <circle cx="96" cy="98" r="22" class="a2" stroke="var(--c)" stroke-width="2"/>
    <ellipse cx="140" cy="130" rx="14" ry="7" class="fogo"/><ellipse cx="50" cy="70" rx="12" ry="6" class="fogo"/><circle cx="60" cy="130" r="6" class="bad"/>
    <rect x="216" y="28" width="172" height="146" rx="10" fill="#3fae6a" opacity=".16" stroke="#2f8a52" stroke-width="8"/>
    <rect x="250" y="52" width="110" height="94" rx="30" class="agua" opacity=".4"/>
    <text x="305" y="104" text-anchor="middle" class="m">vacúolo</text>
    <circle cx="238" cy="152" r="14" class="a2" stroke="var(--c)" stroke-width="2"/>
    <g fill="#2f8a52"><ellipse cx="236" cy="50" rx="10" ry="6"/><ellipse cx="372" cy="60" rx="6" ry="10"/><ellipse cx="372" cy="138" rx="6" ry="10"/><ellipse cx="300" cy="160" rx="10" ry="6"/><ellipse cx="236" cy="100" rx="6" ry="10"/></g>
    <text x="96" y="196" text-anchor="middle" class="c">Célula animal</text><text x="96" y="212" text-anchor="middle" class="m">sem parede, vacúolos pequenos</text>
    <text x="302" y="196" text-anchor="middle" class="c">Célula vegetal</text><text x="302" y="212" text-anchor="middle" class="m">parede, cloroplastos, vacúolo</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'bio-1-1': [
    { h: 'Como reconhecer um ser vivo?', fig: 'vida-sinais', leg: 'Nenhuma característica sozinha define a vida; o conjunto, sim.',
      txt: '<p>Uma bactéria, um cogumelo, uma baleia e você têm algo em comum. Todos os seres vivos:</p><ul><li>são formados por <b>células</b>;</li><li>têm <b>metabolismo</b>, isto é, transformam matéria e energia;</li><li><b>se reproduzem</b>, passando informação genética adiante;</li><li><b>respondem a estímulos</b> do ambiente;</li><li>e <b>evoluem</b> ao longo das gerações.</li></ul>' },
    { h: 'Metabolismo: a química da vida',
      txt: '<p><b>Metabolismo</b> é o conjunto de todas as reações químicas de um organismo. Parte delas <b>quebra</b> moléculas para liberar energia, como na digestão e na respiração. Outra parte <b>constrói</b> moléculas, como quando o corpo produz músculo ou uma planta fabrica açúcar.</p>',
      nota: ['pense', 'O fogo "consome alimento", cresce e até "se espalha". Por que ele não é vivo? Falta-lhe célula, e ele não passa adiante informação hereditária.'] },
    { h: 'A descoberta da célula', fig: 'cortica', leg: 'O que Hooke viu lembrava os quartinhos de um mosteiro.',
      txt: '<p>Em <b>1665</b>, o inglês <b>Robert Hooke</b> observou uma fatia fina de cortiça num microscópio simples e viu pequenas cavidades. Chamou-as de <b>células</b>, do latim <i>cellula</i>, "pequena cela".</p><p>Na verdade, eram só as paredes de células mortas. Poucos anos depois, o holandês <b>Antonie van Leeuwenhoek</b>, com lentes feitas por ele mesmo, foi o primeiro a ver micróbios vivos se mexendo numa gota d’água.</p>' },
    { h: 'A teoria celular',
      txt: '<p>No século XIX, juntando as observações de <b>Schleiden</b> (plantas, 1838), <b>Schwann</b> (animais, 1839) e <b>Virchow</b> (1855), a biologia chegou à <b>teoria celular</b>:</p><ol><li>todo ser vivo é formado por uma ou mais células;</li><li>a célula é a <b>unidade básica</b> da vida;</li><li><b>toda célula vem de outra célula</b>.</li></ol>',
      nota: ['exemplo', 'Uma bactéria é um ser inteiro feito de uma só célula. O corpo humano tem cerca de 30 trilhões delas, de mais de 200 tipos.'] },
    { h: 'E os vírus?', fig: 'virus', leg: 'Bacteriófagos: vírus que atacam bactérias.',
      txt: '<p>Os vírus são um <b>caso-limite</b>. São apenas uma cápsula de proteína com material genético (DNA ou RNA) dentro. Não têm células nem metabolismo próprio, e só se multiplicam <b>dentro de uma célula hospedeira</b>, usando a maquinaria dela.</p><p>Por isso muitos biólogos não os consideram seres vivos. Mas eles evoluem, e o debate continua.</p>',
      nota: ['lembre', 'Vida = células + metabolismo + reprodução + resposta a estímulos + evolução. Hooke nomeou as células em 1665. Toda célula vem de outra célula. Vírus não têm células.'] }
  ],
  'bio-1-2': [
    { h: 'Dois grandes tipos de célula', fig: 'pro-euc', leg: 'Sem escala: uma célula eucarionte costuma ser 10 vezes maior.',
      txt: '<p>Toda célula do planeta pertence a um de dois tipos. A diferença está em <b>onde fica o DNA</b>.</p><p>Os nomes vêm do grego <i>karyon</i>, "núcleo": <b>procarionte</b> é "antes do núcleo"; <b>eucarionte</b> é "núcleo verdadeiro".</p>' },
    { h: 'Procariontes',
      txt: '<p>Nos procariontes, o DNA fica solto no citoplasma, numa região chamada <b>nucleoide</b>. Não há núcleo nem organelas envolvidas por membrana. Muitos têm uma parede celular e um <b>flagelo</b> para nadar.</p><p>São as <b>bactérias</b> e as <b>arqueias</b>. Foram as primeiras formas de vida da Terra, há mais de 3,5 bilhões de anos, e algumas arqueias vivem em fontes ferventes ou lagos de sal.</p>',
      nota: ['curiosidade', 'Seu corpo abriga cerca de 38 trilhões de bactérias, mais do que o número de células humanas. A maioria vive no intestino e ajuda na digestão.'] },
    { h: 'Eucariontes',
      txt: '<p>Nos eucariontes, o DNA fica guardado dentro de um <b>núcleo</b> envolvido por membrana. O citoplasma é dividido em compartimentos, as <b>organelas</b>, cada uma com uma função.</p><p>São eucariontes os <b>animais</b>, as <b>plantas</b>, os <b>fungos</b> e os <b>protistas</b> (como as amebas). Surgiram há cerca de 2 bilhões de anos.</p>',
      nota: ['atencao', 'Fungos não são plantas: não fazem fotossíntese e, em vários aspectos, são mais parecidos com os animais.'] },
    { h: 'Questão de tamanho', fig: 'tamanhos', leg: 'Escala logarítmica: cada passo multiplica por 10.',
      txt: '<p>Células se medem em <b>micrômetros</b> (µm): 1 µm é a milésima parte de um milímetro. Uma bactéria típica tem 1 a 5 µm; uma célula eucarionte, de 10 a 100 µm.</p><p>O óvulo humano, com cerca de 0,1 mm, é uma das poucas células humanas quase visíveis a olho nu.</p>' },
    { h: 'O que toda célula tem',
      txt: '<p>Seja bactéria, seja neurônio, toda célula tem quatro componentes básicos:</p><ul><li><b>membrana plasmática</b>, que separa o dentro do fora;</li><li><b>citoplasma</b>, o meio interno;</li><li><b>ribossomos</b>, que fabricam proteínas;</li><li><b>material genético</b> (DNA).</li></ul>',
      nota: ['lembre', 'Procariontes (bactérias e arqueias): sem núcleo, DNA no nucleoide. Eucariontes (animais, plantas, fungos, protistas): DNA no núcleo e várias organelas.'] }
  ],
  'bio-1-3': [
    { h: 'Uma fábrica em miniatura', fig: 'celula-animal', leg: 'Célula animal simplificada.',
      txt: '<p>Por dentro, uma célula eucarionte parece uma fábrica: cada setor faz uma parte do trabalho. Esses setores são as <b>organelas</b>, os "pequenos órgãos" da célula.</p><p>O <b>núcleo</b> guarda o DNA, que funciona como o arquivo de instruções. A <b>membrana</b> controla o que entra e o que sai.</p>' },
    { h: 'Energia: mitocôndria e cloroplasto',
      txt: '<p>A <b>mitocôndria</b> faz a <b>respiração celular</b>: usa oxigênio para quebrar a glicose e libera energia na forma de <b>ATP</b>, a "moeda de energia" que a célula gasta em tudo.</p><p>O <b>cloroplasto</b>, presente em plantas e algas, faz o caminho inverso: a <b>fotossíntese</b> usa a luz do Sol, água e gás carbônico para fabricar glicose e liberar oxigênio.</p>',
      nota: ['curiosidade', 'Mitocôndrias e cloroplastos têm DNA próprio. Eles descendem de bactérias que foram engolidas por outra célula há bilhões de anos e passaram a viver dentro dela: é a teoria da endossimbiose, defendida por Lynn Margulis.'] },
    { h: 'A linha de produção', fig: 'rota-proteina', leg: 'O caminho de uma proteína que vai ser exportada.',
      txt: '<p>Os <b>ribossomos</b> leem as instruções vindas do núcleo e montam as <b>proteínas</b>. Muitos ficam presos ao <b>retículo endoplasmático rugoso</b>, uma rede de canais que dobra e transporta o que é produzido. O retículo liso fabrica lipídios.</p><p>O <b>complexo golgiense</b> funciona como uma agência dos correios: modifica, <b>empacota</b> em bolsinhas (vesículas) e envia cada produto ao destino.</p>' },
    { h: 'Limpeza e reciclagem',
      txt: '<p>O <b>lisossomo</b> é uma bolsa cheia de enzimas digestivas. Ele faz a <b>digestão dentro da célula</b>: quebra partículas que entraram e também peças velhas da própria célula, que viram matéria-prima nova.</p>',
      nota: ['curiosidade', 'Esse processo de a célula "comer" partes de si mesma se chama autofagia. Seu estudo deu o Nobel de Medicina de 2016 ao japonês Yoshinori Ohsumi.'] },
    { h: 'Animal × vegetal', fig: 'celula-vegetal', leg: 'O que a célula vegetal tem a mais.',
      txt: '<p>Células vegetais têm três estruturas que as animais não têm: uma <b>parede de celulose</b>, rígida, que dá sustentação à planta; <b>cloroplastos</b>; e um grande <b>vacúolo</b>, que armazena água e mantém a célula firme.</p>',
      nota: ['lembre', 'Mitocôndria: energia (ATP). Cloroplasto: fotossíntese. Ribossomo: proteínas. Retículo: produz e transporta. Golgi: empacota e envia. Lisossomo: digestão. Planta: parede, cloroplasto e vacúolo.'] }
  ]
});
