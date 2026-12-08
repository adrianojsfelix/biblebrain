/* Aulas ilustradas de Filosofia. Cada lição é uma lista de telas: { h, fig, leg, txt, nota:[tipo, html] } */
Object.assign(window.FIG = window.FIG || {}, {
  'filo-palavra': `<svg viewBox="0 0 400 220" role="img" aria-label="Philo, amor, mais sophia, sabedoria, formam amor à sabedoria">
    <rect x="20" y="14" width="150" height="130" rx="18" class="a3"/>
    <path d="M95 50c-8-12-28-8-28 8 0 14 18 24 28 32 10-8 28-18 28-32 0-16-20-20-28-8z" class="bad"/>
    <text x="95" y="116" text-anchor="middle" class="g c">PHILO</text><text x="95" y="134" text-anchor="middle" class="m">amor, amizade</text>
    <text x="200" y="88" text-anchor="middle" class="g">+</text>
    <rect x="230" y="14" width="150" height="130" rx="18" class="a3"/>
    <path d="M285 50l4-14 9 10zM325 50l-4-14-9 10z" class="a"/><ellipse cx="305" cy="68" rx="24" ry="27" class="a"/>
    <circle cx="295" cy="62" r="9" class="bg"/><circle cx="315" cy="62" r="9" class="bg"/><circle cx="295" cy="62" r="4" class="ink"/><circle cx="315" cy="62" r="4" class="ink"/>
    <path d="M301 70h8l-4 7z" class="ouro"/>
    <text x="305" y="116" text-anchor="middle" class="g c">SOPHIA</text><text x="305" y="134" text-anchor="middle" class="m">sabedoria</text>
    <path d="M200 150v18m-6-6 6 7 6-7" class="s"/>
    <rect x="105" y="176" width="190" height="34" rx="17" class="a"/><text x="200" y="198" text-anchor="middle" class="w">amor à sabedoria</text></svg>`,
  'mito-logos': `<svg viewBox="0 0 400 210" role="img" aria-label="Mito explica o raio pela ira de Zeus; o lógos procura uma causa natural">
    <rect x="8" y="8" width="186" height="194" rx="16" class="a3"/><rect x="206" y="8" width="186" height="194" rx="16" class="a3"/>
    <text x="101" y="36" text-anchor="middle" class="g c">Mito</text><text x="299" y="36" text-anchor="middle" class="g c">Lógos</text>
    <g class="mu" opacity=".55"><circle cx="82" cy="80" r="16"/><circle cx="102" cy="70" r="20"/><circle cx="122" cy="80" r="16"/><rect x="66" y="80" width="72" height="16" rx="8"/></g>
    <path d="M104 98l-14 26h12l-8 26 24-34h-12l10-18z" class="ouro"/>
    <text x="101" y="180" text-anchor="middle" class="m">"Zeus lançou o raio."</text>
    <g class="mu" opacity=".55"><circle cx="280" cy="80" r="16"/><circle cx="300" cy="70" r="20"/><circle cx="320" cy="80" r="16"/><rect x="264" y="80" width="72" height="16" rx="8"/></g>
    <path d="M302 98l-14 26h12l-8 26 24-34h-12l10-18z" class="ouro"/>
    <text x="352" y="72" class="g c">?</text><text x="238" y="132" class="g c">?</text>
    <text x="299" y="180" text-anchor="middle" class="m">"Por que o raio acontece?"</text></svg>`,
  'filo-ramos': `<svg viewBox="0 0 400 220" role="img" aria-label="Ramos da filosofia: metafísica, epistemologia, ética, lógica e estética">
    <path d="M200 108L75 36M200 108L325 36M200 108L62 136M200 108L338 136M200 108V190" class="ln" stroke-width="3"/>
    <circle cx="200" cy="108" r="40" class="a"/><text x="200" y="113" text-anchor="middle" class="w">Filosofia</text>
    <g><rect x="15" y="13" width="120" height="46" rx="14" class="a3"/><text x="75" y="33" text-anchor="middle" class="c">Metafísica</text><text x="75" y="49" text-anchor="middle" class="m">o que existe?</text></g>
    <g><rect x="265" y="13" width="120" height="46" rx="14" class="a3"/><text x="325" y="33" text-anchor="middle" class="c">Epistemologia</text><text x="325" y="49" text-anchor="middle" class="m">o que posso saber?</text></g>
    <g><rect x="2" y="113" width="120" height="46" rx="14" class="a3"/><text x="62" y="133" text-anchor="middle" class="c">Ética</text><text x="62" y="149" text-anchor="middle" class="m">como devo agir?</text></g>
    <g><rect x="278" y="113" width="120" height="46" rx="14" class="a3"/><text x="338" y="133" text-anchor="middle" class="c">Lógica</text><text x="338" y="149" text-anchor="middle" class="m">como raciocinar?</text></g>
    <g><rect x="140" y="170" width="120" height="46" rx="14" class="a3"/><text x="200" y="190" text-anchor="middle" class="c">Estética</text><text x="200" y="206" text-anchor="middle" class="m">o que é o belo?</text></g></svg>`,
  'pre-linha': `<svg viewBox="0 0 400 215" role="img" aria-label="Linha do tempo dos pré-socráticos, de Tales a Demócrito, entre 624 e 370 antes de Cristo">
    <path d="M237 18V182" class="sm"/><text x="237" y="12" text-anchor="middle" class="m">nasce Sócrates (469)</text>
    <rect x="51" y="22" width="94" height="14" rx="7" class="a"/><text x="151" y="34" class="h">Tales</text>
    <rect x="68" y="44" width="77" height="14" rx="7" class="a2"/><text x="151" y="56" class="h">Anaximandro</text>
    <rect x="98" y="66" width="68" height="14" rx="7" class="a"/><text x="172" y="78" class="h">Anaxímenes</text>
    <rect x="116" y="88" width="90" height="14" rx="7" class="a2"/><text x="212" y="100" class="h">Pitágoras</text>
    <rect x="158" y="110" width="72" height="14" rx="7" class="a"/><text x="236" y="122" class="h">Heráclito</text>
    <rect x="182" y="132" width="78" height="14" rx="7" class="a2"/><text x="266" y="144" class="h">Parmênides</text>
    <rect x="248" y="154" width="108" height="14" rx="7" class="a"/><text x="242" y="166" text-anchor="end" class="h">Demócrito</text>
    <path d="M20 185H380M80 180v10M200 180v10M320 180v10" class="s"/>
    <text x="80" y="206" text-anchor="middle" class="m">600 a.C.</text><text x="200" y="206" text-anchor="middle" class="m">500 a.C.</text><text x="320" y="206" text-anchor="middle" class="m">400 a.C.</text></svg>`,
  'arche': `<svg viewBox="0 0 400 200" role="img" aria-label="A arché segundo Tales (água), Anaxímenes (ar), Heráclito (fogo) e Demócrito (átomos)">
    <rect x="8" y="10" width="92" height="180" rx="14" class="a3"/><rect x="105" y="10" width="92" height="180" rx="14" class="a3"/><rect x="202" y="10" width="92" height="180" rx="14" class="a3"/><rect x="299" y="10" width="92" height="180" rx="14" class="a3"/>
    <path d="M54 40c12 18 20 28 20 40a20 20 0 0 1-40 0c0-12 8-22 20-40z" class="agua"/>
    <path d="M121 60c10-8 20 8 30 0s20 8 30 0M126 80c10-8 20 8 30 0s16 6 22 2M121 100c10-8 20 8 30 0s20 8 30 0" class="sa" stroke="#5aa9e6"/>
    <path d="M248 36c4 14 22 22 22 44a22 22 0 0 1-44 0c0-10 6-18 10-22 0 8 4 12 8 12 0-14 0-22 4-34z" class="fogo"/><path d="M248 74c2 6 10 10 10 18a10 10 0 0 1-20 0c0-6 6-10 10-18z" class="ouro"/>
    <g class="a"><circle cx="328" cy="52" r="7"/><circle cx="356" cy="46" r="7"/><circle cx="345" cy="74" r="7"/><circle cx="322" cy="88" r="7"/><circle cx="364" cy="92" r="7"/><circle cx="340" cy="106" r="7"/></g>
    <text x="54" y="146" text-anchor="middle">Tales</text><text x="54" y="166" text-anchor="middle" class="m">água</text>
    <text x="151" y="146" text-anchor="middle">Anaxímenes</text><text x="151" y="166" text-anchor="middle" class="m">ar</text>
    <text x="248" y="146" text-anchor="middle">Heráclito</text><text x="248" y="166" text-anchor="middle" class="m">fogo</text>
    <text x="345" y="146" text-anchor="middle">Demócrito</text><text x="345" y="166" text-anchor="middle" class="m">átomos e vazio</text></svg>`,
  'fluxo-ser': `<svg viewBox="0 0 400 200" role="img" aria-label="Heráclito: tudo flui, como um rio. Parmênides: o ser é uno e não muda">
    <rect x="8" y="10" width="186" height="180" rx="16" class="a3"/><rect x="206" y="10" width="186" height="180" rx="16" class="a3"/>
    <path d="M26 62q15-12 30 0t30 0t30 0t30 0t30 0M26 86q15-12 30 0t30 0t30 0t30 0t30 0M26 110q15-12 30 0t30 0t30 0t30 0t30 0" fill="none" stroke="#5aa9e6" stroke-width="5" stroke-linecap="round"/>
    <path d="M150 132h24m-7-7 7 7-7 7" class="sa"/>
    <text x="101" y="160" text-anchor="middle" class="c">Heráclito</text><text x="101" y="178" text-anchor="middle" class="m">"Tudo flui."</text>
    <circle cx="299" cy="80" r="44" class="a"/><circle cx="284" cy="64" r="12" fill="#fff" opacity=".3"/>
    <text x="299" y="160" text-anchor="middle" class="c">Parmênides</text><text x="299" y="178" text-anchor="middle" class="m">"O ser é, e não muda."</text></svg>`,
  'dialogo': `<svg viewBox="0 0 400 214" role="img" aria-label="Diálogo socrático sobre a coragem">
    <rect x="8" y="8" width="232" height="40" rx="14" class="a"/><text x="22" y="33" class="w">S: O que é a coragem?</text>
    <rect x="150" y="58" width="242" height="40" rx="14" class="bg" stroke="var(--line)" stroke-width="2"/><text x="164" y="83">L: É não fugir na batalha.</text>
    <rect x="8" y="108" width="330" height="40" rx="14" class="a"/><text x="22" y="133" class="w">S: E recuar para vencer depois é covardia?</text>
    <rect x="110" y="158" width="282" height="40" rx="14" class="bg" stroke="var(--line)" stroke-width="2"/><text x="124" y="183">L: Hum… então não sei bem o que é.</text></svg>`,
  'caverna': `<svg viewBox="0 0 400 230" role="img" aria-label="Alegoria da caverna: prisioneiros veem sombras na parede, projetadas pelo fogo atrás deles; a saída leva ao Sol">
    <rect x="6" y="8" width="314" height="214" rx="26" class="a3"/>
    <rect x="300" y="8" width="94" height="214" rx="20" class="ouro" opacity=".22"/>
    <circle cx="354" cy="52" r="20" class="ouro"/><path d="M354 20v-8M354 92v-8M322 52h-8M394 52h-8M331 29l-5-5M377 29l5-5" class="s" stroke="var(--gold)"/>
    <text x="354" y="112" text-anchor="middle" class="m">mundo real</text>
    <rect x="12" y="30" width="46" height="170" rx="8" class="ouro" opacity=".22"/>
    <path d="M280 160L55 74M280 160L55 123" class="sm"/>
    <path d="M30 74h14v8c8 6 12 14 12 22 0 12-8 19-19 19s-19-7-19-19c0-8 4-16 12-22z" fill="#3a3550" opacity=".75"/>
    <g class="ink"><circle cx="100" cy="166" r="7"/><circle cx="125" cy="166" r="7"/><circle cx="150" cy="166" r="7"/></g>
    <path d="M100 174v12l-10 4M125 174v12l-10 4M150 174v12l-10 4" class="s" stroke-width="5"/>
    <path d="M86 190h80" class="s" stroke-dasharray="3 3"/>
    <path d="M225 166v-14" class="s" stroke-width="4"/><path d="M220 139h10v4c4 3 6 6 6 10 0 5-5 8-11 8s-11-3-11-8c0-4 2-7 6-10z" class="terra"/>
    <rect x="198" y="166" width="54" height="26" rx="3" class="mu" opacity=".55"/>
    <path d="M280 150c3 10 14 14 14 26a14 14 0 0 1-28 0c0-6 4-10 7-13 0 5 2 7 5 7 0-8 0-12 2-20z" class="fogo"/><path d="M280 172c2 4 6 6 6 10a6 6 0 0 1-12 0c0-4 4-6 6-10z" class="ouro"/>
    <path d="M296 192L325 128L388 120" class="s"/>
    <path d="M6 192H300" class="ln"/>
    <text x="35" y="214" text-anchor="middle" class="m">sombras</text><text x="125" y="214" text-anchor="middle" class="m">prisioneiros</text><text x="223" y="214" text-anchor="middle" class="m">objetos</text><text x="281" y="214" text-anchor="middle" class="m">fogo</text></svg>`,
  'justo-meio': `<svg viewBox="0 0 400 200" role="img" aria-label="Justo meio: a coragem fica entre a covardia (falta) e a temeridade (excesso)">
    <path d="M30 70H370" class="ln" stroke-width="6"/>
    <circle cx="60" cy="70" r="11" class="mu"/><circle cx="340" cy="70" r="11" class="mu"/><circle cx="200" cy="70" r="20" class="a"/>
    <path d="M192 70l6 6 10-12" class="s" stroke="#fff" stroke-width="3"/>
    <text x="60" y="112" text-anchor="middle">Covardia</text><text x="60" y="130" text-anchor="middle" class="m">falta</text>
    <text x="200" y="112" text-anchor="middle" class="c g">Coragem</text><text x="200" y="130" text-anchor="middle" class="m">virtude</text>
    <text x="340" y="112" text-anchor="middle">Temeridade</text><text x="340" y="130" text-anchor="middle" class="m">excesso</text>
    <path d="M20 152H380" class="ln"/>
    <text x="60" y="180" text-anchor="middle" class="m">Avareza</text><text x="200" y="180" text-anchor="middle" class="c">Generosidade</text><text x="340" y="180" text-anchor="middle" class="m">Esbanjamento</text></svg>`,
  'mestres': `<svg viewBox="0 0 400 200" role="img" aria-label="Sócrates foi mestre de Platão, que foi mestre de Aristóteles, que foi tutor de Alexandre">
    <path d="M82 60h36M182 60h36M282 60h36" class="s"/><path d="M112 54l7 6-7 6M212 54l7 6-7 6M312 54l7 6-7 6" class="s"/>
    <circle cx="50" cy="60" r="30" class="a"/><circle cx="150" cy="60" r="30" class="a"/><circle cx="250" cy="60" r="30" class="a"/><circle cx="350" cy="60" r="30" class="ouro"/>
    <text x="50" y="67" text-anchor="middle" class="w g">S</text><text x="150" y="67" text-anchor="middle" class="w g">P</text><text x="250" y="67" text-anchor="middle" class="w g">A</text><text x="350" y="67" text-anchor="middle" class="w g">A</text>
    <text x="50" y="118" text-anchor="middle">Sócrates</text><text x="150" y="118" text-anchor="middle">Platão</text><text x="250" y="118" text-anchor="middle">Aristóteles</text><text x="350" y="118" text-anchor="middle">Alexandre</text>
    <text x="50" y="136" text-anchor="middle" class="m">469–399 a.C.</text><text x="150" y="136" text-anchor="middle" class="m">c. 428–348</text><text x="250" y="136" text-anchor="middle" class="m">384–322</text><text x="350" y="136" text-anchor="middle" class="m">356–323</text>
    <text x="50" y="164" text-anchor="middle" class="m">não escreveu</text><text x="150" y="164" text-anchor="middle" class="c">Academia</text><text x="250" y="164" text-anchor="middle" class="c">Liceu</text><text x="350" y="164" text-anchor="middle" class="m">rei da</text>
    <text x="150" y="182" text-anchor="middle" class="m">387 a.C.</text><text x="250" y="182" text-anchor="middle" class="m">335 a.C.</text><text x="350" y="182" text-anchor="middle" class="m">Macedônia</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'fil-1-1': [
    { h: 'Uma palavra, duas raízes', fig: 'filo-palavra', leg: 'A palavra vem do grego antigo.',
      txt: '<p><b>Filosofia</b> junta duas palavras gregas: <i>philo</i>, que quer dizer amor ou amizade, e <i>sophia</i>, sabedoria. Ao pé da letra, filosofia é <b>amor à sabedoria</b>.</p><p>Repare no detalhe: não é "posse" da sabedoria, e sim amor por ela. O filósofo é alguém que <b>busca</b>, não alguém que já sabe tudo.</p>',
      nota: ['curiosidade', 'Conta a tradição que Pitágoras foi o primeiro a se chamar "filósofo". Sábio, dizia ele, só os deuses; aos humanos cabe amar a sabedoria.'] },
    { h: 'Tudo começa com o espanto',
      txt: '<p>Platão e Aristóteles diziam que a filosofia nasce do <b>espanto</b> (<i>thaumazein</i>, em grego): parar diante do que parece óbvio e estranhar.</p><p>Uma criança pergunta "por que o céu é azul?". O filósofo continua perguntando: <b>por que existe algo, e não nada?</b> O que é o tempo? Como sei que não estou sonhando agora?</p>',
      nota: ['pense', 'Grande parte das células do seu corpo é substituída ao longo dos anos, e quase nenhum átomo de quando você tinha 5 anos continua em você. O que faz de você a mesma pessoa?'] },
    { h: 'Do mito ao lógos', fig: 'mito-logos', leg: 'O mesmo raio, duas formas de explicar.',
      txt: '<p>Antes da filosofia, os gregos explicavam o mundo por <b>mitos</b>: narrativas com deuses e heróis. O trovão era a ira de Zeus.</p><p>A filosofia propõe outro caminho, o <b>lógos</b>: razão e argumento. Uma explicação filosófica precisa dar <b>razões que qualquer pessoa possa examinar e criticar</b>, sem depender de revelação ou autoridade.</p>' },
    { h: 'Os grandes ramos', fig: 'filo-ramos', leg: 'Cada ramo nasce de uma pergunta.',
      txt: '<ul><li><b>Metafísica</b>: o que existe de fato? Existe alma? Existe liberdade?</li><li><b>Epistemologia</b>: o que podemos conhecer, e como justificamos o que sabemos?</li><li><b>Ética</b>: como devemos agir? O que é uma vida boa?</li><li><b>Lógica</b>: o que torna um raciocínio válido?</li><li><b>Estética</b>: o que é o belo? O que é arte?</li></ul>' },
    { h: 'Que tipo de pergunta é filosófica?',
      txt: '<p>"Quanto custa o pão?" se responde olhando a etiqueta: é uma pergunta de <b>fato</b>. "O que é um preço <b>justo</b>?" não se resolve assim. Exige pensar em conceitos, comparar argumentos, testar exemplos.</p><p>Perguntas filosóficas costumam tratar de <b>conceitos e fundamentos</b>: justiça, verdade, conhecimento, beleza, liberdade.</p>',
      nota: ['lembre', 'Filosofia = amor à sabedoria. Começa com o espanto, usa a razão e o argumento, e se divide em ramos como metafísica, epistemologia, ética, lógica e estética.'] }
  ],
  'fil-1-2': [
    { h: 'Os primeiros filósofos', fig: 'pre-linha', leg: 'Cada barra vai do nascimento à morte (datas aproximadas).',
      txt: '<p>A filosofia nasceu por volta do <b>século VI a.C.</b> em Mileto, cidade grega da <b>Jônia</b>, na costa da atual Turquia. Era um porto movimentado, em contato com egípcios e babilônios.</p><p>Esses pensadores são chamados de <b>pré-socráticos</b> porque vieram antes de Sócrates. De quase todos, só restaram fragmentos e citações de autores posteriores.</p>' },
    { h: 'A busca pela arché', fig: 'arche', leg: 'Quatro respostas para "de que tudo é feito?".',
      txt: '<p>Eles queriam encontrar a <b>arché</b>: o princípio, a matéria básica de onde tudo vem. E queriam uma resposta na própria natureza, não nos deuses.</p><p><b>Tales</b> apostou na <b>água</b> (ela vira gelo, vapor, alimenta a vida). <b>Anaxímenes</b> escolheu o <b>ar</b>. <b>Pitágoras</b> e seus seguidores viam no <b>número</b> a estrutura de tudo.</p>',
      nota: ['curiosidade', 'Diz a tradição que Tales previu um eclipse do Sol, em 585 a.C. Verdade ou lenda, a história mostra a fama dele como observador da natureza.'] },
    { h: 'Tudo flui ou nada muda?', fig: 'fluxo-ser', leg: 'Duas visões opostas da realidade.',
      txt: '<p><b>Heráclito</b> via o mundo em mudança constante, guiada pelo conflito dos opostos: "ninguém se banha duas vezes no mesmo rio", pois o rio e a pessoa já são outros. O fogo era seu símbolo.</p><p><b>Parmênides</b> disse o contrário: o <b>ser é uno, eterno e imutável</b>. A mudança que vemos seria uma ilusão dos sentidos; só a razão alcança a verdade.</p>',
      nota: ['curiosidade', 'Zenão, aluno de Parmênides, criou o paradoxo de Aquiles e a tartaruga: se a tartaruga sai na frente, Aquiles nunca a alcançaria, pois sempre precisa chegar antes onde ela estava.'] },
    { h: 'Átomos, muito antes da ciência',
      txt: '<p><b>Leucipo</b> e seu aluno <b>Demócrito</b> propuseram que tudo é formado por partículas minúsculas e indivisíveis, que se movem no <b>vazio</b>. Chamaram-nas de <b>átomos</b>, que em grego quer dizer "que não se corta".</p><p>As coisas seriam diferentes porque seus átomos têm formas, tamanhos e arranjos diferentes.</p>',
      nota: ['atencao', 'Era uma especulação filosófica, sem experimentos. O átomo da química moderna, proposto por Dalton no século XIX, só pegou o nome emprestado. E hoje sabemos que ele pode, sim, ser dividido.'] },
    { h: 'Resumo da lição',
      txt: '<p>Os pré-socráticos trocaram o mito pela observação e pelo argumento. Mesmo errando nas respostas, acertaram na pergunta: <b>de que é feito o mundo, e por que ele muda?</b></p>',
      nota: ['lembre', 'Arché = princípio de tudo. Tales: água. Anaxímenes: ar. Heráclito: tudo flui. Parmênides: o ser não muda. Demócrito: átomos e vazio.'] }
  ],
  'fil-1-3': [
    { h: 'Sócrates, o perguntador', fig: 'dialogo', leg: 'Um trecho no estilo do diálogo <i>Laques</i>, de Platão.',
      txt: '<p><b>Sócrates</b> (469–399 a.C.) andava pelas praças de Atenas fazendo perguntas. Não escreveu nada: o conhecemos pelos textos de <b>Platão</b> e de Xenofonte.</p><p>Seu método tinha dois passos. Primeiro a <b>ironia</b>: fingir não saber e perguntar até a pessoa cair em contradição. Depois a <b>maiêutica</b>, o "parto" de ideias: ajudar o outro a chegar sozinho a uma definição melhor. A mãe dele era parteira.</p>',
      nota: ['curiosidade', 'Acusado de desrespeitar os deuses e corromper os jovens, Sócrates foi condenado à morte e bebeu cicuta, em 399 a.C. Recusou-se a fugir.'] },
    { h: 'Platão e a caverna', fig: 'caverna', leg: 'A Alegoria da Caverna, do livro <i>A República</i>.',
      txt: '<p>Imagine prisioneiros acorrentados desde sempre, de costas para a entrada de uma caverna. Atrás deles, um fogo projeta na parede as <b>sombras</b> de objetos carregados por outras pessoas. Para os prisioneiros, as sombras são a realidade.</p><p>Um deles se solta, sobe e vê o Sol. Ofuscado, aos poucos entende que vivia entre cópias. Ao voltar para libertar os outros, é ridicularizado.</p>' },
    { h: 'Dois mundos',
      txt: '<p>A caverna ilustra a ideia central de Platão. O <b>mundo sensível</b>, que vemos e tocamos, muda o tempo todo e é como as sombras. O <b>mundo das ideias</b> é eterno e perfeito, e só a razão o alcança.</p><p>Nenhum círculo desenhado é perfeitamente redondo. Mesmo assim, você sabe o que é um círculo perfeito. Para Platão, isso mostra que conhecemos a <b>ideia</b> de círculo, não só os desenhos.</p>',
      nota: ['curiosidade', 'Platão fundou a <b>Academia</b> em Atenas, por volta de 387 a.C. Ela funcionou, com interrupções, por cerca de 900 anos. A palavra "acadêmico" vem dela.'] },
    { h: 'Aristóteles e o justo meio', fig: 'justo-meio', leg: 'A virtude fica entre a falta e o excesso.',
      txt: '<p><b>Aristóteles</b>, aluno de Platão por 20 anos, discordou do mestre: para ele, conhecemos o mundo partindo da <b>observação</b>. Estudou e classificou centenas de animais.</p><p>Na ética, via a virtude como o <b>justo meio</b> entre dois vícios. Também organizou a <b>lógica</b>: "Todo humano é mortal. Sócrates é humano. Logo, Sócrates é mortal." Esse tipo de argumento é o <b>silogismo</b>.</p>' },
    { h: 'Uma linhagem de mestres', fig: 'mestres', leg: 'Três gerações que moldaram o pensamento ocidental.',
      txt: '<p>Aristóteles fundou sua própria escola, o <b>Liceu</b>, e foi tutor do jovem <b>Alexandre, o Grande</b>. Seus alunos eram chamados de peripatéticos, porque ele ensinava caminhando.</p>',
      nota: ['lembre', 'Sócrates: ironia e maiêutica, não escreveu. Platão: mundo das ideias, caverna, Academia. Aristóteles: observação, lógica, justo meio, Liceu.'] }
  ]
});
