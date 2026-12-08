/* Aulas ilustradas de Filosofia: unidades 2 a 4 (helenística, medieval, racionalismo e empirismo).
   Também traz os exercícios extras (QEXTRA) e os testes rápidos (CHECAGENS) dessas lições. */
Object.assign(window.FIG = window.FIG || {}, {
  'stoa': `<svg viewBox="0 0 400 215" role="img" aria-label="Zenão ensina sob o Pórtico Pintado de Atenas, a Stoa Poikile, que deu nome ao estoicismo">
    <path d="M40 58 200 20l160 38z" class="a"/><rect x="40" y="58" width="320" height="12" class="a2"/>
    <path d="M62 70v100M112 70v100M162 70v100M238 70v100M288 70v100M338 70v100" class="s" stroke-width="9"/>
    <rect x="30" y="170" width="340" height="12" rx="3" class="so" stroke="var(--ink)" stroke-width="2"/>
    <rect x="176" y="82" width="48" height="30" rx="4" class="a3"/><path d="M182 92h36M182 100h24" class="sa" stroke-width="2"/>
    <circle cx="200" cy="128" r="9" class="ink"/><path d="M200 137v24M200 145l-12 8M200 145l14-10" class="s" stroke-width="4"/>
    <circle cx="140" cy="146" r="7" class="mu"/><path d="M140 153v16" class="s" stroke-width="4" opacity=".6"/>
    <circle cx="262" cy="146" r="7" class="mu"/><path d="M262 153v16" class="s" stroke-width="4" opacity=".6"/>
    <text x="200" y="202" text-anchor="middle" class="c">Stoa Poikile: o Pórtico Pintado · Atenas, c. 300 a.C.</text></svg>`,
  'controle': `<svg viewBox="0 0 400 225" role="img" aria-label="Dicotomia do controle: no círculo de dentro o que depende de nós, juízos, intenções e ações; fora, o que não depende: fama, saúde, o que os outros fazem">
    <circle cx="200" cy="112" r="104" class="a3"/><circle cx="200" cy="112" r="56" class="a"/>
    <text x="200" y="98" text-anchor="middle" class="w">depende</text><text x="200" y="114" text-anchor="middle" class="w">de mim</text>
    <text x="200" y="134" text-anchor="middle" class="w" font-size="11">juízos · ações</text>
    <text x="200" y="28" text-anchor="middle" class="m">não depende de mim</text>
    <text x="112" y="74" text-anchor="middle" class="m">fama</text><text x="290" y="74" text-anchor="middle" class="m">clima</text>
    <text x="104" y="160" text-anchor="middle" class="m">saúde</text><text x="296" y="160" text-anchor="middle" class="m">os outros</text>
    <text x="200" y="200" text-anchor="middle" class="m">o passado</text></svg>`,
  'jardim': `<svg viewBox="0 0 400 210" role="img" aria-label="O Jardim de Epicuro: amigos conversando sob uma árvore, com pão, água e figos">
    <path d="M0 170h400v40H0z" class="verde" opacity=".35"/>
    <path d="M200 170v-70" class="s" stroke-width="10"/><circle cx="200" cy="70" r="46" class="verde"/><circle cx="168" cy="92" r="26" class="verde"/><circle cx="234" cy="90" r="28" class="verde"/>
    <circle cx="186" cy="62" r="5" class="a"/><circle cx="214" cy="80" r="5" class="a"/><circle cx="174" cy="96" r="5" class="a"/>
    <g class="ink"><circle cx="90" cy="128" r="9"/><circle cx="130" cy="122" r="9"/><circle cx="276" cy="122" r="9"/><circle cx="316" cy="128" r="9"/></g>
    <path d="M90 137v30M130 131v36M276 131v36M316 137v30" class="s" stroke-width="7"/>
    <rect x="176" y="150" width="48" height="10" rx="5" class="terra"/><circle cx="190" cy="146" r="6" class="ouro"/><path d="M206 138h10v10h-10z" class="agua"/>
    <text x="200" y="196" text-anchor="middle" class="c">pão, água, amigos: o suficiente</text></svg>`,
  'morte-epicuro': `<svg viewBox="0 0 400 200" role="img" aria-label="O argumento de Epicuro: enquanto existimos a morte não está; quando ela chega, nós não estamos">
    <rect x="16" y="40" width="172" height="110" rx="16" class="a3"/><rect x="212" y="40" width="172" height="110" rx="16" class="so" stroke="var(--line)" stroke-width="2"/>
    <circle cx="102" cy="80" r="14" class="a"/><path d="M102 94v26" class="sa" stroke-width="6"/>
    <text x="102" y="138" text-anchor="middle">eu estou: ela não</text>
    <circle cx="298" cy="86" r="18" class="bg" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="298" y="138" text-anchor="middle">ela chega: eu não</text>
    <text x="200" y="26" text-anchor="middle" class="c">nunca nos encontramos</text>
    <text x="200" y="182" text-anchor="middle" class="m">"A morte não é nada para nós."</text></svg>`,
  'epoche': `<svg viewBox="0 0 400 215" role="img" aria-label="Balança cética: para cada argumento há outro de igual força; o sábio suspende o juízo e alcança a tranquilidade">
    <path d="M200 40v130M150 186h100" class="s" stroke-width="5"/><path d="M80 64h240" class="s" stroke-width="4"/>
    <circle cx="200" cy="40" r="7" class="ink"/>
    <path d="M80 64l-34 54h68zM320 64l-34 54h68z" class="sm"/>
    <path d="M42 118h76a38 14 0 0 1-76 0zM282 118h76a38 14 0 0 1-76 0z" class="a"/>
    <rect x="52" y="92" width="56" height="22" rx="5" class="a3"/><text x="80" y="108" text-anchor="middle" class="c">a favor</text>
    <rect x="292" y="92" width="56" height="22" rx="5" class="a3"/><text x="320" y="108" text-anchor="middle" class="c">contra</text>
    <text x="200" y="208" text-anchor="middle" class="m">força igual → epoché → tranquilidade</text></svg>`,
  'diogenes': `<svg viewBox="0 0 400 210" role="img" aria-label="Diógenes, deitado diante do seu jarro, pede a Alexandre que saia da frente do sol">
    <circle cx="364" cy="36" r="22" class="ouro"/><path d="M364 4v8M332 36h-8M340 12l6 6" stroke="var(--gold)" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 176h400" class="ln" stroke-width="3"/>
    <ellipse cx="92" cy="138" rx="74" ry="38" class="terra"/><ellipse cx="160" cy="138" rx="9" ry="26" fill="#3d2a17"/>
    <path d="M296 176 180 176 196 168 292 168z" class="ink" opacity=".18"/>
    <circle cx="186" cy="160" r="9" class="ink"/><path d="M196 166h46M242 166l20-4M214 166l6-14" class="s" stroke-width="6"/>
    <circle cx="300" cy="80" r="11" class="a"/><path d="M290 70l4-10 6 6 6-6 4 10z" class="ouro"/><path d="M300 91v46M300 137l-10 36M300 137l10 36M300 104l-22 10M300 104l16 16" class="sa" stroke-width="6"/>
    <rect x="16" y="22" width="206" height="34" rx="14" class="bg" stroke="var(--line)" stroke-width="2"/>
    <text x="119" y="44" text-anchor="middle">"Saia da frente do meu sol."</text>
    <text x="120" y="198" text-anchor="middle" class="m">Diógenes</text><text x="300" y="198" text-anchor="middle" class="m">Alexandre</text></svg>`,
  'duas-cidades': `<svg viewBox="0 0 400 215" role="img" aria-label="As duas cidades de Agostinho: a cidade de Deus, guiada pelo amor a Deus, e a cidade dos homens, guiada pelo amor a si mesmo">
    <path d="M0 160h400" class="ln" stroke-width="3"/>
    <g class="a"><rect x="40" y="90" width="40" height="70"/><rect x="88" y="60" width="44" height="100"/><rect x="140" y="98" width="36" height="62"/></g>
    <path d="M88 60l22-26 22 26z" class="a2"/><path d="M110 34v-12M104 26h12" class="sa"/>
    <path d="M60 50q50-50 100 0" class="sa" opacity=".5"/>
    <g class="mu"><rect x="228" y="100" width="36" height="60"/><rect x="270" y="78" width="44" height="82"/><rect x="320" y="108" width="40" height="52"/></g>
    <path d="M270 78h44l-8-14h-28z" class="mu"/>
    <text x="108" y="184" text-anchor="middle" class="c">cidade de Deus</text><text x="294" y="184" text-anchor="middle">cidade dos homens</text>
    <text x="108" y="204" text-anchor="middle" class="m">amor a Deus</text><text x="294" y="204" text-anchor="middle" class="m">amor de si</text></svg>`,
  'privacao': `<svg viewBox="0 0 400 200" role="img" aria-label="O mal como privação: como a sombra é falta de luz, o mal é falta de bem, e não uma coisa criada">
    <circle cx="110" cy="96" r="62" class="ouro"/><circle cx="110" cy="96" r="44" class="ouro" opacity=".6"/>
    <path d="M128 70a34 34 0 1 1-12 62 40 40 0 0 0 12-62z" fill="#3a2c10" opacity=".85"/>
    <text x="110" y="182" text-anchor="middle" class="m">a sombra é falta de luz</text>
    <path d="M196 96h30m-8-7 8 7-8 7" class="s"/>
    <rect x="248" y="54" width="132" height="84" rx="14" class="a3"/>
    <text x="314" y="88" text-anchor="middle" class="g c">mal =</text><text x="314" y="114" text-anchor="middle" class="c">falta de bem</text>
    <text x="314" y="182" text-anchor="middle" class="m">não uma substância</text></svg>`,
  'questao': `<svg viewBox="0 0 400 225" role="img" aria-label="O formato de uma questão escolástica: pergunta, objeções, argumento em sentido contrário, resposta e réplica às objeções">
    <g font-size="13">
    <rect x="20" y="14" width="360" height="30" rx="10" class="a"/><text x="200" y="34" text-anchor="middle" class="w">1. Questão: "Deus existe?"</text>
    <rect x="20" y="52" width="360" height="30" rx="10" class="a3"/><text x="200" y="72" text-anchor="middle">2. Objeções: "parece que não, porque…"</text>
    <rect x="20" y="90" width="360" height="30" rx="10" class="a3"/><text x="200" y="110" text-anchor="middle">3. Em sentido contrário: uma autoridade</text>
    <rect x="20" y="128" width="360" height="30" rx="10" class="a2"/><text x="200" y="148" text-anchor="middle">4. Respondo: a solução, com argumentos</text>
    <rect x="20" y="166" width="360" height="30" rx="10" class="a3"/><text x="200" y="186" text-anchor="middle">5. Resposta a cada objeção</text></g>
    <text x="200" y="216" text-anchor="middle" class="m">assim se organizam os artigos da Suma Teológica</text></svg>`,
  'fe-razao': `<svg viewBox="0 0 400 210" role="img" aria-label="Para Tomás, razão e fé se somam: algumas verdades a razão alcança sozinha, outras só pela revelação, e há uma zona comum">
    <circle cx="150" cy="100" r="80" class="a3"/><circle cx="250" cy="100" r="80" class="a" opacity=".55"/>
    <text x="110" y="92" text-anchor="middle" class="c">razão</text><text x="110" y="112" text-anchor="middle" class="m">matemática</text><text x="110" y="128" text-anchor="middle" class="m">natureza</text>
    <text x="284" y="92" text-anchor="middle" class="w">revelação</text><text x="284" y="112" text-anchor="middle" class="w" font-size="11">Trindade</text><text x="284" y="128" text-anchor="middle" class="w" font-size="11">Encarnação</text>
    <text x="200" y="96" text-anchor="middle" font-size="12">Deus</text><text x="200" y="112" text-anchor="middle" font-size="12">existe</text>
    <text x="200" y="200" text-anchor="middle" class="m">não se contradizem: se completam</text></svg>`,
  'universais': `<svg viewBox="0 0 400 220" role="img" aria-label="A querela dos universais: o realismo diz que a humanidade existe de verdade; o nominalismo diz que só existem indivíduos e o universal é um nome">
    <rect x="12" y="20" width="182" height="150" rx="16" class="a3"/><rect x="206" y="20" width="182" height="150" rx="16" class="so" stroke="var(--line)" stroke-width="2"/>
    <text x="103" y="44" text-anchor="middle" class="c">realismo</text><text x="297" y="44" text-anchor="middle">nominalismo</text>
    <rect x="40" y="56" width="126" height="26" rx="13" class="a"/><text x="103" y="74" text-anchor="middle" class="w" font-size="12">HUMANIDADE</text>
    <path d="M103 82v14M70 96h66M70 96v12M103 96v12M136 96v12" class="sa"/>
    <g class="a"><circle cx="70" cy="122" r="8"/><circle cx="103" cy="122" r="8"/><circle cx="136" cy="122" r="8"/></g>
    <g class="mu"><circle cx="264" cy="100" r="8"/><circle cx="297" cy="100" r="8"/><circle cx="330" cy="100" r="8"/></g>
    <text x="297" y="140" text-anchor="middle" class="m">"humanidade" é só</text><text x="297" y="156" text-anchor="middle" class="m">um nome</text>
    <text x="103" y="156" text-anchor="middle" class="m">existe de fato</text>
    <text x="200" y="202" text-anchor="middle" class="m">Ockham, nominalista: só existem indivíduos</text></svg>`,
  'navalha': `<svg viewBox="0 0 400 200" role="img" aria-label="A navalha de Ockham: entre duas explicações, corte as entidades desnecessárias e prefira a mais simples">
    <rect x="20" y="40" width="160" height="110" rx="14" class="so" stroke="var(--line)" stroke-width="2"/>
    <g class="mu"><circle cx="60" cy="74" r="12"/><circle cx="100" cy="74" r="12"/><circle cx="140" cy="74" r="12"/><circle cx="80" cy="114" r="12"/><circle cx="120" cy="114" r="12"/></g>
    <rect x="220" y="40" width="160" height="110" rx="14" class="a3"/>
    <g class="a"><circle cx="280" cy="94" r="14"/><circle cx="320" cy="94" r="14"/></g>
    <path d="M188 30l24 130" class="s" stroke-width="3"/><path d="M200 22l14 6-10 70-12-2z" class="mu"/>
    <text x="100" y="176" text-anchor="middle" class="m">5 entidades</text><text x="300" y="176" text-anchor="middle" class="c">2 bastam</text>
    <text x="200" y="196" text-anchor="middle" class="m">não multiplique entidades sem necessidade</text></svg>`,
  'duvida': `<svg viewBox="0 0 400 225" role="img" aria-label="A dúvida metódica de Descartes: os sentidos enganam, posso estar sonhando, um gênio maligno pode me enganar; resta o penso, logo existo">
    <path d="M40 20h320L230 150v40h-60v-40z" class="a3"/>
    <text x="200" y="44" text-anchor="middle" class="m">os sentidos às vezes enganam</text>
    <text x="200" y="74" text-anchor="middle" class="m">posso estar sonhando</text>
    <text x="200" y="104" text-anchor="middle" class="m">um gênio maligno me engana?</text>
    <rect x="132" y="130" width="136" height="34" rx="17" class="a"/><text x="200" y="152" text-anchor="middle" class="w">penso, logo existo</text>
    <text x="200" y="212" text-anchor="middle" class="c">a única certeza que resiste à dúvida</text></svg>`,
  'dualismo': `<svg viewBox="0 0 400 200" role="img" aria-label="O dualismo de Descartes: a res cogitans, mente que pensa e não ocupa espaço, e a res extensa, matéria que ocupa espaço">
    <path d="M60 92c-20 0-30-30-6-38 0-24 34-30 46-14 12-16 46-14 48 8 22 2 26 34 4 44z" class="a"/>
    <text x="106" y="76" text-anchor="middle" class="w">pensa</text>
    <text x="106" y="140" text-anchor="middle" class="c">res cogitans</text><text x="106" y="160" text-anchor="middle" class="m">mente</text>
    <path d="M254 50l50-20 50 20v54l-50 20-50-20z" class="a3" stroke="var(--ink)" stroke-width="2"/><path d="M254 50l50 20 50-20M304 70v54" class="s"/>
    <text x="304" y="152" text-anchor="middle" class="c">res extensa</text><text x="304" y="172" text-anchor="middle" class="m">matéria, ocupa espaço</text>
    <path d="M176 80h50M214 72l12 8-12 8M188 72l-12 8 12 8" class="sm"/>
    <text x="200" y="196" text-anchor="middle" class="m">duas substâncias distintas</text></svg>`,
  'tabula': `<svg viewBox="0 0 400 210" role="img" aria-label="A tábula rasa de Locke: a mente nasce como uma folha em branco e é preenchida pelas experiências dos sentidos">
    <rect x="232" y="30" width="140" height="150" rx="10" class="bg" stroke="var(--ink)" stroke-width="2.5"/>
    <path d="M252 60h100M252 84h80M252 108h96M252 132h60" class="sa" opacity=".7"/>
    <g font-size="14"><text x="30" y="50">visão</text><text x="30" y="84">audição</text><text x="30" y="118">tato</text><text x="30" y="152">olfato</text></g>
    <path d="M128 46l96 20M128 80l96 14M128 114l96 4M128 148l96-14" class="sm"/>
    <text x="302" y="200" text-anchor="middle" class="c">a experiência escreve</text></svg>`,
  'bilhar': `<svg viewBox="0 0 400 210" role="img" aria-label="As bolas de bilhar de Hume: vemos uma bola bater e a outra se mover, mas nunca vemos a causa em si, só a sucessão">
    <rect x="16" y="40" width="368" height="110" rx="18" class="verde" opacity=".55"/>
    <circle cx="90" cy="96" r="18" class="bg" stroke="var(--ink)" stroke-width="2"/><path d="M40 96h30m-8-7 8 7-8 7" class="s"/>
    <circle cx="200" cy="96" r="18" class="a"/><path d="M226 96h50m-8-7 8 7-8 7" class="sa"/>
    <circle cx="320" cy="96" r="18" class="a" opacity=".35"/>
    <text x="90" y="134" text-anchor="middle" class="m">1. uma bate</text><text x="250" y="134" text-anchor="middle" class="m">2. outra anda</text>
    <text x="200" y="26" text-anchor="middle" class="c">vemos sucessão, não "causa"</text>
    <text x="200" y="182" text-anchor="middle" class="m">a ideia de causa nasce do hábito de ver</text><text x="200" y="198" text-anchor="middle" class="m">uma coisa seguida da outra</text></svg>`,
  'sintese-kant': `<svg viewBox="0 0 400 200" role="img" aria-label="Kant une as duas fontes: intuições dos sentidos e conceitos do entendimento; sem conteúdo os pensamentos são vazios, sem conceitos as intuições são cegas">
    <rect x="14" y="30" width="140" height="64" rx="14" class="a3"/><text x="84" y="58" text-anchor="middle" class="c">sentidos</text><text x="84" y="78" text-anchor="middle" class="m">intuições</text>
    <rect x="14" y="110" width="140" height="64" rx="14" class="a3"/><text x="84" y="138" text-anchor="middle" class="c">entendimento</text><text x="84" y="158" text-anchor="middle" class="m">conceitos</text>
    <path d="M160 62q40 0 60 34M160 142q40 0 60-34" class="s"/><path d="M212 90l10 8 2-12" class="s"/>
    <rect x="234" y="70" width="152" height="56" rx="16" class="a"/><text x="310" y="104" text-anchor="middle" class="w">conhecimento</text>
    <text x="200" y="194" text-anchor="middle" class="m">empirismo + racionalismo</text></svg>`,
  'fenomeno': `<svg viewBox="0 0 400 210" role="img" aria-label="Fenômeno e númeno: a coisa em si passa pelas formas da nossa mente, espaço, tempo e categorias, e só conhecemos o fenômeno">
    <circle cx="56" cy="90" r="34" class="mu" opacity=".5"/><text x="56" y="95" text-anchor="middle" font-size="22">?</text>
    <text x="56" y="148" text-anchor="middle" class="m">coisa em si</text><text x="56" y="164" text-anchor="middle" class="m">(númeno)</text>
    <path d="M96 90h54" class="sm"/>
    <rect x="156" y="36" width="88" height="108" rx="12" class="a"/><text x="200" y="70" text-anchor="middle" class="w" font-size="12">espaço</text><text x="200" y="92" text-anchor="middle" class="w" font-size="12">tempo</text><text x="200" y="114" text-anchor="middle" class="w" font-size="12">categorias</text>
    <text x="200" y="164" text-anchor="middle" class="c">nossa mente</text>
    <path d="M250 90h50m-8-7 8 7-8 7" class="s"/>
    <circle cx="344" cy="90" r="34" class="a3" stroke="var(--c)" stroke-width="2"/><path d="M330 90h28M344 76v28" class="sa"/>
    <text x="344" y="148" text-anchor="middle">fenômeno</text><text x="344" y="164" text-anchor="middle" class="m">o que conhecemos</text>
    <text x="200" y="200" text-anchor="middle" class="m">os objetos se regulam pelo nosso modo de conhecer</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'fil-2-1': [
    { h: 'Um pórtico em Atenas', fig: 'stoa', leg: 'A escola ganhou o nome do lugar onde se reunia.',
      txt: '<p>Por volta de <b>300 a.C.</b>, <b>Zenão de Cítio</b> começou a ensinar sob a <b>Stoa Poikile</b>, o Pórtico Pintado de Atenas. Quem frequentava a Stoa ficou conhecido como <b>estoico</b>.</p><p>Era o período <b>helenístico</b>, depois de Alexandre, o Grande: as cidades gregas tinham perdido a autonomia, e a filosofia passou a perguntar menos "como é o cosmos?" e mais "<b>como viver bem</b> num mundo que não controlo?".</p>' },
    { h: 'A dicotomia do controle', fig: 'controle', leg: 'O núcleo do estoicismo, como Epicteto o ensinava.',
      txt: '<p><b>Epicteto</b> abre o seu <b>Manual</b> dividindo o mundo em dois: há coisas que <b>dependem de nós</b> (nossos <b>juízos, intenções e ações</b>) e coisas que <b>não dependem</b> (a fama, a saúde, o que os outros fazem).</p><p>Sofremos quando tratamos as do segundo grupo como se fossem do primeiro. A paz vem de cuidar bem do que é nosso e aceitar o resto.</p>',
      nota: ['exemplo', 'O trânsito parou. O engarrafamento não depende de você; o que você faz com o tempo e como interpreta o atraso, sim.'] },
    { h: 'Virtude e razão',
      txt: '<p>Para os estoicos, a <b>virtude</b> (sabedoria, coragem, justiça e moderação) é o <b>único bem verdadeiro</b>. Riqueza e saúde são "indiferentes": podem ser preferíveis, mas não tornam ninguém bom.</p><p>Viver bem é <b>viver de acordo com a razão</b>, que é também a ordem da natureza.</p>',
      nota: ['pense', '"Não são as coisas que nos perturbam, mas os juízos que fazemos sobre elas." (Epicteto)'] },
    { h: 'Três estoicos romanos',
      txt: '<ul><li><b>Sêneca</b>, conselheiro do imperador Nero, escreveu as <b>Cartas a Lucílio</b>.</li><li><b>Epicteto</b>, que nasceu <b>escravizado</b>, ensinava oralmente; um aluno registrou o <b>Manual</b> (Encheirídion).</li><li><b>Marco Aurélio</b>, <b>imperador romano</b>, escreveu as <b>Meditações</b>, notas para si mesmo em plena guerra.</li></ul>',
      nota: ['lembre', 'Zenão fundou a escola na Stoa. Dicotomia do controle: só nossos juízos e ações dependem de nós. Sêneca, Epicteto e Marco Aurélio: os grandes romanos.'] }
  ],
  'fil-2-2': [
    { h: 'A escola do Jardim', fig: 'jardim', leg: 'Uma vida simples entre amigos.',
      txt: '<p><b>Epicuro</b> (341–270 a.C.) comprou uma casa com jardim em Atenas e ali fundou sua escola, o <b>Jardim</b>. Algo raro na época: ela aceitava <b>mulheres e escravizados</b>.</p><p>Para ele, a felicidade é o <b>prazer</b>. Mas não o prazer do excesso.</p>' },
    { h: 'Que prazer?',
      txt: '<p>O prazer epicurista é, antes de tudo, <b>ausência de perturbação</b>:</p><ul><li><b>ataraxia</b>: tranquilidade da alma;</li><li><b>aponia</b>: ausência de dor no corpo.</li></ul><p>O caminho é ter <b>desejos simples</b>, agir com <b>prudência</b> e cultivar a <b>amizade</b>. Banquetes e excessos trazem mais dor depois.</p>',
      nota: ['atencao', 'Hoje "epicurista" virou sinônimo de quem ama comer bem. Epicuro dizia que um pouco de pão, água e queijo já era um banquete.'] },
    { h: 'O medo da morte', fig: 'morte-epicuro', leg: 'Um argumento para perder o medo.',
      txt: '<p>Epicuro dizia que "<b>a morte não é nada para nós</b>": enquanto existimos, ela não está; quando ela chega, nós já não estamos. Não há ninguém ali para sofrer.</p><p>Duzentos anos depois, o poeta romano <b>Lucrécio</b> expôs essas ideias no longo poema <b>Da natureza das coisas</b>.</p>',
      nota: ['lembre', 'Epicurismo: felicidade = prazer = ataraxia (alma tranquila) + aponia (corpo sem dor). Escola: o Jardim. A morte não é nada para nós.'] }
  ],
  'fil-2-3': [
    { h: 'Suspender o juízo', fig: 'epoche', leg: 'Quando os argumentos se equilibram.',
      txt: '<p><b>Pirro de Élis</b>, que viajou com Alexandre até a Índia, fundou o <b>ceticismo</b>. Para todo argumento, dizia ele, existe outro de <b>força igual</b>.</p><p>Então o sábio faz a <b>epoché</b>, a <b>suspensão do juízo</b>: não afirma nem nega. E, curiosamente, encontra aí a tranquilidade.</p><p>Pirro não escreveu nada; quem preservou essas ideias foi <b>Sexto Empírico</b>, séculos depois.</p>' },
    { h: 'Os cínicos',
      txt: '<p>Os <b>cínicos</b>, como <b>Antístenes</b> (aluno de Sócrates) e <b>Diógenes de Sinope</b>, viviam de forma provocativa e simples, desprezando riqueza, fama e convenções.</p><p>Diógenes morava num <b>grande jarro de barro</b> e andava de dia com uma lamparina acesa, "procurando um ser humano".</p><p>"Cínico" vem do grego <b>kyon</b>, <b>cão</b>: eles viviam sem vergonha, como os cães, à vista de todos.</p>' },
    { h: 'O encontro com Alexandre', fig: 'diogenes', leg: 'O homem mais poderoso do mundo e o mais livre.',
      txt: '<p>Conta-se que <b>Alexandre, o Grande</b>, foi ver Diógenes e lhe ofereceu o que ele quisesse. A resposta: "<b>Saia da frente do meu sol.</b>"</p>',
      nota: ['lembre', 'Quatro escolas helenísticas: estoicismo (Zenão), epicurismo (Epicuro), ceticismo (Pirro, epoché) e cinismo (Diógenes, "cão").'] }
  ],
  'fil-3-1': [
    { h: 'De Cartago a Hipona',
      txt: '<p><b>Agostinho</b> (354–430) nasceu no norte da África, numa província romana. Teve juventude agitada, ensinou retórica em Milão e, aos 32 anos, se converteu ao cristianismo. Depois foi <b>bispo de Hipona</b>.</p><p>Nas <b>Confissões</b>, uma das primeiras <b>autobiografias</b> da história, ele conta essa trajetória falando diretamente com Deus.</p>',
      nota: ['curiosidade', 'Das Confissões vem a famosa oração da juventude: "Dai-me a castidade, mas não agora".'] },
    { h: 'Platão cristianizado',
      txt: '<p>Agostinho foi muito <b>influenciado por Platão</b> (pelos neoplatônicos). Como as Ideias de Platão, existem verdades eternas, como as da matemática. Como as conhecemos? Por uma <b>iluminação divina</b>: Deus é a luz que torna a verdade visível à mente.</p>' },
    { h: 'As duas cidades', fig: 'duas-cidades', leg: 'Dois amores, duas cidades.',
      txt: '<p>Em <b>410</b>, os visigodos <b>saquearam Roma</b>. Pagãos culparam os cristãos. Agostinho respondeu com <b>A Cidade de Deus</b>: a história humana é a convivência de duas "cidades", a <b>cidade de Deus</b> e a <b>cidade dos homens</b>, que se distinguem pelo que amam.</p>' },
    { h: 'O problema do mal', fig: 'privacao', leg: 'O mal não é uma coisa: é uma ausência.',
      txt: '<p>Se Deus é bom e criou tudo, de onde vem o mal? Para Agostinho, o mal <b>não foi criado</b>: ele é a <b>privação do bem</b>, como a sombra é falta de luz. E o mal moral nasce do <b>mau uso do livre-arbítrio</b>.</p>',
      nota: ['pense', 'Sobre o tempo, Agostinho escreveu: "Se ninguém me pergunta, eu sei; se quero explicar, não sei."'] }
  ],
  'fil-3-2': [
    { h: 'A escolástica',
      txt: '<p><b>Tomás de Aquino</b> (1225–1274), frade <b>dominicano</b> e professor em Paris, é o maior nome da <b>escolástica</b>: o <b>método de ensino das universidades medievais</b>, que nasciam naquele tempo.</p>' },
    { h: 'Como se escreve uma questão', fig: 'questao', leg: 'Cada artigo da Suma segue este roteiro.',
      txt: '<p>Sua obra principal, a <b>Suma Teológica</b>, tem milhares de artigos. Todos seguem o mesmo método: primeiro as <b>objeções</b> contra a tese, depois a resposta e, por fim, a réplica a cada objeção.</p>',
      nota: ['curiosidade', 'Os colegas chamavam Tomás, grande e calado, de "boi mudo". Seu professor, Alberto Magno, respondeu: "Os mugidos desse boi vão se ouvir no mundo inteiro".'] },
    { h: 'Aristóteles volta à Europa', fig: 'fe-razao', leg: 'Duas fontes que se completam.',
      txt: '<p>No século XIII, as obras de <b>Aristóteles</b> chegaram à Europa latina, muitas por traduções árabes. Tomás as <b>conciliou com a fé cristã</b>.</p><p>Para ele, <b>fé e razão não se contradizem</b>: a razão alcança algumas verdades sozinha; outras, como a Trindade, só pela <b>revelação</b>.</p>' },
    { h: 'As cinco vias',
      txt: '<p>Tomás propôs <b>cinco vias</b>, cinco argumentos racionais para a existência de Deus. A primeira, herdada de Aristóteles: tudo o que se move é movido por outro; a cadeia não pode ser infinita; logo existe um <b>primeiro motor imóvel</b>.</p>',
      nota: ['lembre', 'Escolástica = método das universidades medievais. Suma Teológica. Fé e razão se completam. Cinco vias, entre elas o primeiro motor imóvel.'] }
  ],
  'fil-3-3': [
    { h: 'A fé que busca entender',
      txt: '<p><b>Anselmo de Cantuária</b> (século XI) definiu a filosofia como "<b>a fé que busca entendimento</b>".</p><p>Seu <b>argumento ontológico</b>: Deus é "<b>aquilo de que nada maior pode ser pensado</b>". Se existisse só na mente, poderíamos pensar algo maior: o mesmo ser existindo também na realidade. Logo, Deus precisa existir.</p>',
      nota: ['pense', 'Um monge, Gaunilo, respondeu: com esse raciocínio eu provaria que existe a ilha mais perfeita que se pode pensar. A discussão dura até hoje.'] },
    { h: 'A querela dos universais', fig: 'universais', leg: 'Conceitos gerais existem de verdade?',
      txt: '<p>Existe "a humanidade" ou só existem pessoas, uma a uma? O <b>realismo</b> dizia que os universais existem de fato; o <b>nominalismo</b>, que são <b>só nomes</b> que damos a grupos de coisas parecidas.</p>' },
    { h: 'A navalha de Ockham', fig: 'navalha', leg: 'Prefira a explicação mais econômica.',
      txt: '<p><b>Guilherme de Ockham</b>, franciscano inglês e nominalista, deu nome a um princípio usado até hoje na ciência: "<b>não multiplique entidades sem necessidade</b>".</p>' },
    { h: 'Pontes com o Islã e o judaísmo',
      txt: '<ul><li><b>Avicena</b> (Ibn Sina), persa, foi filósofo e médico; seu Cânone da Medicina foi usado por séculos.</li><li><b>Averróis</b> (Ibn Rushd), de Córdoba, era chamado no Ocidente de <b>o Comentador</b> de Aristóteles.</li><li><b>Maimônides</b>, judeu também de Córdoba, escreveu o <b>Guia dos Perplexos</b>.</li></ul>',
      nota: ['lembre', 'Anselmo: argumento ontológico. Realismo × nominalismo. Ockham: navalha. Averróis: o Comentador. Maimônides: Guia dos Perplexos.'] }
  ],
  'fil-4-1': [
    { h: 'O pai da filosofia moderna',
      txt: '<p><b>René Descartes</b> (1596–1650), francês, matemático (criou o plano cartesiano) e filósofo, é chamado de <b>pai da filosofia moderna</b>.</p><p>Sua meta: encontrar um <b>fundamento absolutamente certo</b> para o conhecimento, como os alicerces de uma casa.</p>' },
    { h: 'A dúvida metódica', fig: 'duvida', leg: 'Duvidar de tudo para achar o que resiste.',
      txt: '<p>O método: <b>duvidar de tudo</b> o que pudesse ser duvidado. Os sentidos às vezes enganam. Posso estar sonhando. E se um <b>gênio maligno</b> me enganasse até sobre 2 + 2?</p><p>Mesmo assim, para ser enganado eu preciso pensar. Resta uma certeza: "<b>Penso, logo existo</b>", o <b>cogito</b>.</p>' },
    { h: 'Mente e matéria', fig: 'dualismo', leg: 'Duas substâncias, segundo Descartes.',
      txt: '<p>Descartes era <b>racionalista</b>: confiava mais na razão do que nos sentidos e defendia <b>ideias inatas</b>, como a de Deus e as da matemática.</p><p>Também defendia o <b>dualismo</b>: a <b>res cogitans</b> (a mente, que pensa) e a <b>res extensa</b> (a matéria, que ocupa espaço) são substâncias distintas.</p>',
      nota: ['lembre', 'Obras: Discurso do Método (1637) e Meditações (1641). Dúvida metódica → cogito. Racionalismo, ideias inatas, dualismo mente-corpo.'] }
  ],
  'fil-4-2': [
    { h: 'Tudo vem da experiência', fig: 'tabula', leg: 'A mente como uma folha em branco.',
      txt: '<p>O <b>empirismo</b> responde a Descartes: <b>não há ideias inatas</b>; todo conhecimento vem da <b>experiência</b>.</p><p>Para o inglês <b>John Locke</b>, a mente nasce como uma <b>tábula rasa</b>, uma tábua sem nada escrito.</p>' },
    { h: 'Ser é ser percebido',
      txt: '<p>O bispo irlandês <b>George Berkeley</b> foi além: se só conhecemos <b>percepções</b>, como saber que existe uma matéria por trás delas? Sua fórmula: "<b>ser é ser percebido</b>".</p>',
      nota: ['pense', 'Se uma árvore cai na floresta e ninguém ouve, ela faz barulho? A pergunta costuma ser associada a Berkeley.'] },
    { h: 'Hume e a causalidade', fig: 'bilhar', leg: 'O que vemos de fato quando dizemos "causa".',
      txt: '<p>O escocês <b>David Hume</b> notou que nunca vemos a causalidade em si, só uma coisa <b>seguida</b> de outra. A ideia de causa vem do <b>hábito</b>.</p><p>Daí o <b>problema da indução</b>: o Sol nasceu todos os dias até hoje, mas <b>nada garante que o futuro será como o passado</b>.</p>',
      nota: ['lembre', 'Empirismo: conhecimento vem da experiência. Locke: tábula rasa. Berkeley: ser é ser percebido. Hume: causa vem do hábito; problema da indução.'] }
  ],
  'fil-4-3': [
    { h: 'Unir as duas correntes', fig: 'sintese-kant', leg: 'Nem só razão, nem só experiência.',
      txt: '<p><b>Immanuel Kant</b> (1724–1804) disse que Hume o "despertou do sono dogmático". Na <b>Crítica da Razão Pura</b> (1781), tentou <b>unir racionalismo e empirismo</b>:</p><p style="text-align:center"><b>"Pensamentos sem conteúdo são vazios; intuições sem conceitos são cegas."</b></p>' },
    { h: 'A revolução copernicana', fig: 'fenomeno', leg: 'O que conhecemos já passou pelos filtros da mente.',
      txt: '<p>Copérnico pôs o Sol no centro. Kant inverteu a relação entre mente e mundo: <b>não é a mente que se regula pelos objetos, mas os objetos que se regulam pelo nosso modo de conhecer</b>.</p><p>Conhecemos o <b>fenômeno</b> (a coisa como nos aparece), <b>nunca o númeno</b> (a <b>coisa em si</b>).</p>',
      nota: ['exemplo', 'Uma comparação comum: é como se víssemos o mundo sempre por óculos de lentes coloridas que não podemos tirar.'] },
    { h: 'O imperativo categórico',
      txt: '<p>Na ética, Kant buscou um <b>dever incondicional</b>, o <b>imperativo categórico</b>:</p><ul><li>aja só segundo uma regra que você possa querer como <b>lei universal</b>;</li><li>trate as pessoas sempre como <b>fim</b>, nunca apenas como <b>meio</b>.</li></ul>',
      nota: ['lembre', 'O lema do Iluminismo, segundo Kant: sapere aude, "ouse saber". Fenômeno = como aparece; númeno = coisa em si.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'fil-2-1': [
    { t: 'lacuna', frase: 'Segundo Epicteto, nossos juízos e ações ___ de nós.', o: ['dependem', 'não dependem', 'fogem', 'derivam'], c: 0, e: 'Fama, saúde e o que os outros fazem não dependem de nós.' },
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Zenão de Cítio', 'Sêneca', 'Epicteto', 'Marco Aurélio'], e: 'Zenão c. 300 a.C.; Sêneca morreu em 65; Epicteto c. 50–135; Marco Aurélio reinou de 161 a 180.' }
  ],
  'fil-2-2': [
    { t: 'lacuna', frase: 'A ausência de dor no corpo se chama ___.', o: ['aponia', 'ataraxia', 'epoché', 'apatia'], c: 0, e: 'Ataraxia é a tranquilidade da alma; aponia, a ausência de dor física.' },
    { t: 'lacuna', frase: 'Enquanto existimos, a morte não está; quando ela chega, nós não ___.', o: ['estamos', 'sofremos', 'pensamos', 'tememos'], c: 0, e: 'Por isso, para Epicuro, a morte não é nada para nós.' }
  ],
  'fil-2-3': [
    { t: 'lacuna', frase: 'Diógenes morava num grande ___ de barro.', o: ['jarro', 'templo', 'barco', 'pórtico'], c: 0, e: 'Viver com o mínimo era parte da provocação cínica.' },
    { t: 'lacuna', frase: 'Os céticos suspendiam o juízo porque todo argumento tem outro de ___ igual.', o: ['força', 'tamanho', 'autor', 'idade'], c: 0, e: 'É a isostenia: argumentos equivalentes levam à epoché.' }
  ],
  'fil-3-1': [
    { t: 'ordem', p: 'Na ordem em que aconteceram', itens: ['Agostinho nasce no norte da África', 'Converte-se ao cristianismo', 'Torna-se bispo de Hipona', 'Saque de Roma pelos visigodos'], e: 'Nasce em 354, converte-se em 386, é bispo a partir de 395/396; Roma é saqueada em 410.' },
    { t: 'lacuna', frase: 'Para Agostinho, o mal é a ___ do bem.', o: ['privação', 'origem', 'criação', 'imagem'], c: 0, e: 'Como a sombra é falta de luz.' }
  ],
  'fil-3-2': [
    { t: 'ordem', p: 'Monte o roteiro de uma questão escolástica', itens: ['A pergunta', 'As objeções', 'Em sentido contrário', 'A resposta do mestre', 'A réplica às objeções'], e: 'É o formato de cada artigo da Suma Teológica.' },
    { t: 'lacuna', frase: 'Tomás de Aquino conciliou a fé cristã com a filosofia de ___.', o: ['Aristóteles', 'Platão', 'Epicuro', 'Heráclito'], c: 0, e: 'Aristóteles tinha acabado de ser redescoberto na Europa latina.' }
  ],
  'fil-3-3': [
    { t: 'lacuna', frase: 'Para os nominalistas, os universais são só ___.', o: ['nomes', 'ideias divinas', 'números', 'átomos'], c: 0, e: 'Só existem indivíduos; "humanidade" é um nome para o grupo.' },
    { t: 'lacuna', frase: 'Anselmo definiu a filosofia como a fé que busca ___.', o: ['entendimento', 'milagres', 'poder', 'silêncio'], c: 0, e: 'Fides quaerens intellectum.' }
  ],
  'fil-4-1': [
    { t: 'ordem', p: 'Os passos da dúvida, do mais simples ao mais radical', itens: ['Os sentidos às vezes enganam', 'Posso estar sonhando', 'Um gênio maligno pode me enganar', 'Penso, logo existo'], e: 'A dúvida vai crescendo até sobrar uma única certeza: o cogito.' },
    { t: 'lacuna', frase: 'Para Descartes, a matéria, que ocupa espaço, é a res ___.', o: ['extensa', 'cogitans', 'publica', 'divina'], c: 0, e: 'A mente é a res cogitans.' }
  ],
  'fil-4-2': [
    { t: 'lacuna', frase: 'Para Locke, a mente nasce como uma ___ rasa.', o: ['tábula', 'caverna', 'cidade', 'pedra'], c: 0, e: 'Uma folha em branco que a experiência preenche.' },
    { t: 'pares', p: 'Associe cada empirista à sua ideia', pares: [['Locke', 'Tábula rasa'], ['Berkeley', 'Ser é ser percebido'], ['Hume', 'Causa vem do hábito'], ['Descartes', 'Ideias inatas (o oposto)']], e: 'Descartes é racionalista: está aqui como contraste.' }
  ],
  'fil-4-3': [
    { t: 'lacuna', frase: 'Pensamentos sem conteúdo são vazios; intuições sem conceitos são ___.', o: ['cegas', 'falsas', 'inúteis', 'eternas'], c: 0, e: 'Frase da Crítica da Razão Pura: o conhecimento precisa das duas fontes.' },
    { t: 'lacuna', frase: 'Kant manda tratar as pessoas sempre como fim, nunca apenas como ___.', o: ['meio', 'súditos', 'iguais', 'números'], c: 0, e: 'É uma das formulações do imperativo categórico.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'fil-2-1': { apos: 1, p: 'Pela dicotomia do controle, a opinião que os outros têm de você…', o: ['Não depende de você', 'Depende de você'], c: 0, e: 'Depende de você o que faz com ela: o seu juízo sobre ela.' },
  'fil-2-2': { apos: 1, p: 'Para Epicuro, qual vida traz mais prazer?', o: ['Desejos simples, prudência e amigos', 'Banquetes e excessos'], c: 0, e: 'O excesso traz dor depois; o prazer verdadeiro é a tranquilidade.' },
  'fil-2-3': { apos: 0, p: 'Diante de dois argumentos de força igual, o cético…', o: ['Escolhe o mais bonito', 'Suspende o juízo'], c: 1, e: 'É a epoché, que leva à tranquilidade.' },
  'fil-3-1': { apos: 1, p: 'Como, para Agostinho, conhecemos as verdades eternas?', o: ['Por iluminação divina', 'Só pelos sentidos'], c: 0, e: 'Deus é a luz que torna a verdade visível à mente: herança platônica.' },
  'fil-3-2': { apos: 2, p: 'Para Tomás, a Trindade se conhece…', o: ['Pela revelação', 'Pela razão sozinha'], c: 0, e: 'A razão chega a algumas verdades; outras só a revelação mostra.' },
  'fil-3-3': { apos: 1, p: 'Quem diz que "humanidade" é só um nome é…', o: ['Realista', 'Nominalista'], c: 1, e: 'Os realistas diziam que os universais existem de fato.' },
  'fil-4-1': { apos: 1, p: 'Por que o cogito resiste até ao gênio maligno?', o: ['Para ser enganado, é preciso pensar', 'Porque os sentidos nunca erram'], c: 0, e: 'Se penso, mesmo enganado, existo.' },
  'fil-4-2': { apos: 0, p: 'Para os empiristas, as ideias inatas…', o: ['Existem', 'Não existem'], c: 1, e: 'Tudo vem da experiência: a mente nasce em branco.' },
  'fil-4-3': { apos: 1, p: 'Segundo Kant, conhecemos…', o: ['A coisa em si', 'A coisa como nos aparece'], c: 1, e: 'Conhecemos o fenômeno; o númeno nos escapa.' }
});
