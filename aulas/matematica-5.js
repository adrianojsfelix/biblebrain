/* Aulas ilustradas de Matemática: unidades 5 e 6 (trigonometria, probabilidade e estatística). */
Object.assign(window.FIG = window.FIG || {}, {
  'triangulo-trig': `<svg viewBox="0 0 400 215" role="img" aria-label="Triângulo retângulo com o ângulo theta: o cateto oposto fica à frente do ângulo, o adjacente encosta nele e a hipotenusa é o maior lado">
    <path d="M60 180H300V50z" class="a3" stroke="var(--c)" stroke-width="3"/><path d="M286 180v-14h14" class="s"/>
    <path d="M104 180a44 44 0 0 0-5-20" class="s" stroke-width="2.5"/><text x="112" y="174" font-weight="900">θ</text>
    <text x="180" y="204" text-anchor="middle" font-weight="800">adjacente</text><text x="310" y="120" font-weight="800">oposto</text>
    <text x="170" y="104" text-anchor="middle" class="c" transform="rotate(-28 170 104)">hipotenusa</text>
    <g font-size="12"><text x="20" y="28">sen θ = oposto ÷ hipotenusa</text><text x="20" y="46">cos θ = adjacente ÷ hipotenusa</text><text x="20" y="64">tg θ = oposto ÷ adjacente</text></g></svg>`,
  'notaveis': `<svg viewBox="0 0 400 190" role="img" aria-label="Tabela dos ângulos notáveis: seno de 30, 45 e 60 graus vale um meio, raiz de 2 sobre 2 e raiz de 3 sobre 2; o cosseno é o inverso; a tangente vale raiz de 3 sobre 3, 1 e raiz de 3">
    <rect x="20" y="14" width="360" height="40" rx="10" class="a"/>
    <g text-anchor="middle" font-size="16" font-weight="900"><text x="160" y="40" class="w">30°</text><text x="250" y="40" class="w">45°</text><text x="340" y="40" class="w">60°</text>
    <text x="160" y="88">1/2</text><text x="250" y="88">√2/2</text><text x="340" y="88">√3/2</text>
    <text x="160" y="130">√3/2</text><text x="250" y="130">√2/2</text><text x="340" y="130">1/2</text>
    <text x="160" y="172">√3/3</text><text x="250" y="172">1</text><text x="340" y="172">√3</text></g>
    <g font-size="16" font-weight="900" class="c"><text x="36" y="88" class="c">sen</text><text x="36" y="130" class="c">cos</text><text x="36" y="172" class="c">tg</text></g>
    <path d="M20 102H380M20 144H380" class="ln"/></svg>`,
  'arvore-trig': `<svg viewBox="0 0 400 210" role="img" aria-label="A 10 metros de uma árvore, vendo o topo a 45 graus: como a tangente de 45 graus é 1, a árvore tem 10 metros">
    <path d="M20 180H390" class="s" stroke-width="3"/>
    <path d="M300 180V50" stroke="#8a5a2b" stroke-width="10"/><circle cx="300" cy="62" r="34" class="verde"/><circle cx="280" cy="80" r="22" class="verde"/><circle cx="322" cy="82" r="22" class="verde"/>
    <circle cx="170" cy="168" r="7" class="ink"/><path d="M170 175v5" class="s" stroke-width="3"/>
    <path d="M170 180L300 50" class="sa" stroke-width="2.5" stroke-dasharray="7 5"/>
    <path d="M206 180a36 36 0 0 0-10.5-25.5" class="sa" stroke-width="3"/><text x="212" y="170" class="c">45°</text>
    <path d="M170 196h130" class="sm"/><text x="235" y="208" text-anchor="middle" font-weight="800">10 m</text>
    <text x="346" y="120" font-weight="800">? m</text>
    <text x="20" y="40" font-weight="800">tg 45° = 1</text><text x="20" y="60" class="m">altura = 10 × 1</text><text x="20" y="80" class="c">= 10 m</text></svg>`,
  'rampa': `<svg viewBox="0 0 400 200" role="img" aria-label="Rampa de 2 metros a 30 graus do chão: a altura é 2 vezes o seno de 30, ou seja, 1 metro">
    <path d="M40 170H250V70z" class="a3" stroke="var(--c)" stroke-width="3"/><path d="M236 170v-14h14" class="s"/>
    <path d="M90 170a50 50 0 0 0-6-24" class="s" stroke-width="2.5"/><text x="98" y="164" font-weight="800">30°</text>
    <text x="134" y="104" text-anchor="middle" class="c" transform="rotate(-25 134 104)">2 m</text><text x="260" y="126" font-weight="800">1 m</text>
    <text x="300" y="70" class="m">sen 30° =</text><text x="300" y="88" class="m">altura ÷ 2</text><text x="300" y="112" font-weight="800">altura =</text><text x="300" y="130" font-weight="800">2 × 1/2</text><text x="300" y="150" class="c">= 1 m</text></svg>`,
  'circulo-trig': `<svg viewBox="0 0 400 225" role="img" aria-label="Círculo trigonométrico de raio 1: o cosseno é a coordenada horizontal do ponto e o seno a vertical; 90 graus é pi sobre 2, 180 é pi, 360 é 2 pi">
    <path d="M30 115H230M130 15V215" class="ln" stroke-width="1.5"/>
    <circle cx="130" cy="115" r="80" class="sa" stroke-width="3"/>
    <path d="M130 115L181 54" class="s" stroke-width="2.5"/><circle cx="181" cy="54" r="6" class="ouro"/>
    <path d="M181 54V115" stroke="#3b82f6" stroke-width="4"/><path d="M130 115H181" stroke="#e5484d" stroke-width="4"/>
    <path d="M152 115a22 22 0 0 0-6-15" class="s"/>
    <text x="158" y="132" font-size="12" style="fill:#e5484d">cos</text><text x="188" y="92" font-size="12" style="fill:#3b82f6">sen</text>
    <g font-size="12" font-weight="800"><text x="214" y="110">0</text><text x="136" y="28">π/2</text><text x="40" y="110">π</text><text x="136" y="210">3π/2</text></g>
    <g font-size="13"><text x="250" y="50" font-weight="800">raio 1</text><text x="250" y="80">sen 90° = 1</text><text x="250" y="100">cos 90° = 0</text><text x="250" y="120">cos 180° = −1</text>
    <text x="250" y="150" class="c">180° = π rad</text><text x="250" y="170" class="c">360° = 2π rad</text></g></svg>`,
  'onda-seno': `<svg viewBox="0 0 400 200" role="img" aria-label="O gráfico do seno é uma onda que se repete a cada volta: vale 0 em 0, 1 em pi sobre 2, 0 em pi, menos 1 em 3 pi sobre 2 e 0 em 2 pi">
    <path d="M30 100H380" class="ln" stroke-width="1.5"/><path d="M30 30V170" class="ln" stroke-width="1.5"/>
    <path d="M30 100Q115 -20 200 100T370 100" class="sa" stroke-width="3.5"/>
    <path d="M115 40V100M285 160V100" class="sm"/>
    <g font-size="12" font-weight="800" text-anchor="middle"><text x="40" y="118">0</text><text x="115" y="118">π/2</text><text x="197" y="118" text-anchor="end">π</text><text x="285" y="92">3π/2</text><text x="370" y="118">2π</text></g>
    <text x="22" y="44" text-anchor="end" font-size="12">1</text><text x="22" y="164" text-anchor="end" font-size="12">−1</text>
    <text x="200" y="194" text-anchor="middle" class="m">depois de 2π, tudo se repete: ondas, marés, som</text></svg>`,
  'arvore-roupas': `<svg viewBox="0 0 400 215" role="img" aria-label="Árvore de possibilidades: cada uma das 3 camisas combina com cada uma das 4 calças, 12 combinações">
    <g class="ln" stroke-width="1.5">
    <path d="M90 46L190 22M90 46L190 38M90 46L190 54M90 46L190 70"/><path d="M90 110L190 86M90 110L190 102M90 110L190 118M90 110L190 134"/><path d="M90 174L190 150M90 174L190 166M90 174L190 182M90 174L190 198"/></g>
    <path d="M62 36l10-6h8a6 6 0 0 0 12 0h8l10 6-5 9-6-3v18H73V42l-6 3z" class="a"/>
    <path d="M62 100l10-6h8a6 6 0 0 0 12 0h8l10 6-5 9-6-3v18H73V106l-6 3z" fill="#3b82f6"/>
    <path d="M62 164l10-6h8a6 6 0 0 0 12 0h8l10 6-5 9-6-3v18H73V170l-6 3z" class="ouro"/>
    <g class="mu"><rect x="194" y="16" width="20" height="12" rx="3"/><rect x="194" y="32" width="20" height="12" rx="3"/><rect x="194" y="48" width="20" height="12" rx="3"/><rect x="194" y="64" width="20" height="12" rx="3"/>
    <rect x="194" y="80" width="20" height="12" rx="3"/><rect x="194" y="96" width="20" height="12" rx="3"/><rect x="194" y="112" width="20" height="12" rx="3"/><rect x="194" y="128" width="20" height="12" rx="3"/>
    <rect x="194" y="144" width="20" height="12" rx="3"/><rect x="194" y="160" width="20" height="12" rx="3"/><rect x="194" y="176" width="20" height="12" rx="3"/><rect x="194" y="192" width="20" height="12" rx="3"/></g>
    <text x="250" y="90" class="g c">3 × 4 = 12</text><text x="250" y="114" class="m">cada camisa com</text><text x="250" y="130" class="m">cada calça</text></svg>`,
  'fatorial': `<svg viewBox="0 0 400 210" role="img" aria-label="As 6 ordens possíveis das letras A, B e C: 3 opções para o primeiro lugar, 2 para o segundo, 1 para o terceiro: 3 fatorial igual a 6">
    <g font-size="15" font-weight="900" text-anchor="middle">
    <g transform="translate(20 20)"><rect width="90" height="34" rx="8" class="a3" stroke="var(--c)" stroke-width="2"/><text x="45" y="23">A B C</text></g>
    <g transform="translate(20 64)"><rect width="90" height="34" rx="8" class="a3" stroke="var(--c)" stroke-width="2"/><text x="45" y="23">A C B</text></g>
    <g transform="translate(125 20)"><rect width="90" height="34" rx="8" class="a3" stroke="var(--c)" stroke-width="2"/><text x="45" y="23">B A C</text></g>
    <g transform="translate(125 64)"><rect width="90" height="34" rx="8" class="a3" stroke="var(--c)" stroke-width="2"/><text x="45" y="23">B C A</text></g>
    <g transform="translate(230 20)"><rect width="90" height="34" rx="8" class="a3" stroke="var(--c)" stroke-width="2"/><text x="45" y="23">C A B</text></g>
    <g transform="translate(230 64)"><rect width="90" height="34" rx="8" class="a3" stroke="var(--c)" stroke-width="2"/><text x="45" y="23">C B A</text></g></g>
    <g text-anchor="middle"><rect x="60" y="124" width="60" height="44" rx="10" class="a"/><rect x="170" y="124" width="60" height="44" rx="10" class="a"/><rect x="280" y="124" width="60" height="44" rx="10" class="a"/>
    <text x="90" y="153" class="w g">3</text><text x="200" y="153" class="w g">2</text><text x="310" y="153" class="w g">1</text>
    <text x="145" y="153" class="g">×</text><text x="255" y="153" class="g">×</text>
    <text x="90" y="186" class="m">1º lugar</text><text x="200" y="186" class="m">2º lugar</text><text x="310" y="186" class="m">3º lugar</text>
    <text x="200" y="207" class="c">3! = 6</text></g></svg>`,
  'dado': `<svg viewBox="0 0 400 200" role="img" aria-label="Um dado tem 6 faces: a chance de sair 6 é 1 em 6; números pares são 3 das 6 faces, metade">
    <g text-anchor="middle" font-size="18" font-weight="900">
    <g class="so" stroke="var(--ink)" stroke-width="2"><rect x="20" y="24" width="44" height="44" rx="9"/><rect x="74" y="24" width="44" height="44" rx="9"/><rect x="128" y="24" width="44" height="44" rx="9"/><rect x="182" y="24" width="44" height="44" rx="9"/><rect x="236" y="24" width="44" height="44" rx="9"/></g>
    <rect x="290" y="24" width="44" height="44" rx="9" class="ouro" stroke="var(--ink)" stroke-width="2"/>
    <text x="42" y="53">1</text><text x="96" y="53">2</text><text x="150" y="53">3</text><text x="204" y="53">4</text><text x="258" y="53">5</text><text x="312" y="53" style="fill:#222">6</text>
    <g class="so" stroke="var(--ink)" stroke-width="2"><rect x="20" y="104" width="44" height="44" rx="9"/><rect x="128" y="104" width="44" height="44" rx="9"/><rect x="236" y="104" width="44" height="44" rx="9"/></g>
    <g class="a"><rect x="74" y="104" width="44" height="44" rx="9"/><rect x="182" y="104" width="44" height="44" rx="9"/><rect x="290" y="104" width="44" height="44" rx="9"/></g>
    <text x="42" y="133">1</text><text x="96" y="133" class="w">2</text><text x="150" y="133">3</text><text x="204" y="133" class="w">4</text><text x="258" y="133">5</text><text x="312" y="133" class="w">6</text></g>
    <text x="346" y="52" class="c">1/6</text><text x="346" y="132" class="c">3/6</text><text x="346" y="150" class="m">= 1/2</text>
    <text x="200" y="186" text-anchor="middle" class="m">favoráveis ÷ possíveis · não sair 6: 5/6</text></svg>`,
  'moedas': `<svg viewBox="0 0 400 210" role="img" aria-label="Árvore de duas moedas: quatro resultados igualmente prováveis, cara-cara, cara-coroa, coroa-cara e coroa-coroa; duas caras é 1 em 4">
    <g class="ln" stroke-width="2"><path d="M40 105L130 55M40 105L130 155M150 55L240 30M150 55L240 80M150 155L240 130M150 155L240 180"/></g>
    <circle cx="40" cy="105" r="6" class="ink"/>
    <g font-size="13" font-weight="900" text-anchor="middle"><circle cx="140" cy="55" r="16" class="ouro"/><text x="140" y="60">C</text><circle cx="140" cy="155" r="16" class="mu"/><text x="140" y="160" class="w">K</text>
    <circle cx="250" cy="30" r="16" class="ouro"/><text x="250" y="35">C</text><circle cx="250" cy="80" r="16" class="mu"/><text x="250" y="85" class="w">K</text>
    <circle cx="250" cy="130" r="16" class="ouro"/><text x="250" y="135">C</text><circle cx="250" cy="180" r="16" class="mu"/><text x="250" y="185" class="w">K</text></g>
    <rect x="276" y="16" width="70" height="28" rx="8" class="a"/><text x="311" y="35" text-anchor="middle" class="w">C C</text>
    <g font-weight="800" text-anchor="middle"><text x="311" y="85">C K</text><text x="311" y="135">K C</text><text x="311" y="185">K K</text></g>
    <text x="358" y="35" class="c">1/4</text>
    <text x="40" y="200" class="m">C = cara · K = coroa · 1/2 × 1/2</text></svg>`,
  'medidas': `<svg viewBox="0 0 400 215" role="img" aria-label="Os dados 2, 3, 3, 5 e 7 numa reta: a média é 4, ponto de equilíbrio; a mediana é 3, o valor do meio; a moda é 3, o que mais se repete">
    <g font-size="20" font-weight="900" text-anchor="middle"><text x="120" y="34">2</text><text x="160" y="34">3</text><text x="200" y="34" class="c">3</text><text x="240" y="34">5</text><text x="280" y="34">7</text></g>
    <path d="M186 42h28" class="sa" stroke-width="3"/><text x="200" y="60" text-anchor="middle" class="m">mediana 3: o do meio</text>
    <path d="M40 150H360" class="s" stroke-width="3"/>
    <g font-size="12" text-anchor="middle" class="m"><text x="80" y="170" class="m">1</text><text x="120" y="170" class="m">2</text><text x="160" y="170" class="m">3</text><text x="200" y="170" class="m">4</text><text x="240" y="170" class="m">5</text><text x="280" y="170" class="m">6</text><text x="320" y="170" class="m">7</text></g>
    <g class="a"><circle cx="120" cy="138" r="10"/><circle cx="160" cy="138" r="10"/><circle cx="160" cy="116" r="10"/><circle cx="240" cy="138" r="10"/><circle cx="320" cy="138" r="10"/></g>
    <path d="M200 154l-10 16h20z" class="ouro"/>
    <text x="200" y="196" text-anchor="middle" font-weight="800">média 20 ÷ 5 = 4</text>
    <text x="160" y="96" text-anchor="middle" font-size="12">moda 3</text></svg>`,
  'bilionario': `<svg viewBox="0 0 400 215" role="img" aria-label="Um bilionário entra num bar: a renda média dispara, mas a mediana quase não muda">
    <path d="M30 170H380" class="s"/>
    <g class="a"><rect x="44" y="130" width="30" height="40" rx="3"/><rect x="84" y="126" width="30" height="44" rx="3"/><rect x="124" y="134" width="30" height="36" rx="3"/><rect x="164" y="128" width="30" height="42" rx="3"/><rect x="204" y="132" width="30" height="38" rx="3"/></g>
    <rect x="254" y="14" width="30" height="156" rx="3" class="ouro"/><path d="M248 70l12-8 12 8 12-8 12 8" class="s" stroke-width="3" stroke="var(--soft)"/>
    <text x="269" y="190" text-anchor="middle" font-size="12">bilionário</text><text x="139" y="190" text-anchor="middle" class="m">clientes comuns</text>
    <text x="300" y="100" font-weight="800">média:</text><text x="300" y="118" class="c">dispara</text>
    <text x="300" y="144" font-weight="800">mediana:</text><text x="300" y="162" class="m">quase igual</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'mat-5-1': [
    { h: 'Três razões', fig: 'triangulo-trig', leg: 'Os nomes dependem do ângulo escolhido.',
      txt: '<p>No triângulo retângulo, para um ângulo agudo θ:</p><ul><li><b>seno</b> = cateto oposto ÷ hipotenusa;</li><li><b>cosseno</b> = cateto adjacente ÷ hipotenusa;</li><li><b>tangente</b> = oposto ÷ adjacente.</li></ul><p>Cateto oposto 3 e hipotenusa 5: sen θ = <b>3/5</b>.</p>' },
    { h: 'Os valores notáveis', fig: 'notaveis', leg: 'Vale a pena decorar.',
      txt: '<p><b>sen 30° = 1/2</b>, cos 60° = 1/2, sen 45° = cos 45° = √2/2, <b>tg 45° = 1</b>, sen 60° = cos 30° = √3/2.</p>' },
    { h: 'Ângulos complementares',
      txt: '<p>Repare na tabela: o <b>seno de um ângulo é igual ao cosseno do seu complementar</b> (os dois somam 90°). Por isso <b>sen 60° = cos 30°</b> e sen 30° = cos 60°.</p>',
      nota: ['lembre', 'SOH-CAH-TOA: Seno = Oposto/Hipotenusa; Cosseno = Adjacente/Hipotenusa; Tangente = Oposto/Adjacente. sen 30° = 1/2; tg 45° = 1.'] }
  ],
  'mat-5-2': [
    { h: 'Medir sem subir', fig: 'arvore-trig', leg: 'Uma árvore medida do chão.',
      txt: '<p>A trigonometria mede o que não dá para medir direto. A 10 m de uma árvore, vendo o topo a 45°: altura = 10 × tg 45° = 10 × 1 = <b>10 m</b>.</p>' },
    { h: 'A rampa', fig: 'rampa', leg: 'O seno dá a altura.',
      txt: '<p>Uma rampa de 2 m que faz 30° com o chão: altura = 2 × sen 30° = 2 × 1/2 = <b>1 m</b>. É assim que engenheiros calculam rampas, telhados e escadas.</p>' },
    { h: 'A relação fundamental',
      txt: '<p style="text-align:center;font-size:19px"><b>sen² x + cos² x = 1</b></p><p>Vale para <b>qualquer ângulo</b> (é Pitágoras no círculo de raio 1). E <b>tg x = sen x ÷ cos x</b>.</p><p>Exemplo: se sen x = 0,6 e x é agudo, cos x = √(1 − 0,36) = √0,64 = <b>0,8</b>.</p>',
      nota: ['lembre', 'Altura = distância × tangente. Cateto oposto = hipotenusa × seno. sen² + cos² = 1. tg = sen ÷ cos.'] }
  ],
  'mat-5-3': [
    { h: 'O círculo de raio 1', fig: 'circulo-trig', leg: 'Cada ângulo é um ponto do círculo.',
      txt: '<p>O <b>círculo trigonométrico</b> tem raio 1 e centro na origem. Cada ângulo marca um ponto: o <b>cosseno é a coordenada horizontal</b> (x) e o <b>seno, a vertical</b> (y).</p><p>Assim, sen 90° = 1, cos 90° = 0 e <b>cos 180° = −1</b> (o ponto está à esquerda).</p>' },
    { h: 'Radianos',
      txt: '<p>Ângulos também se medem em <b>radianos</b>: meia volta é π.</p><ul><li>0° = 0 rad</li><li><b>90° = π/2</b></li><li><b>180° = π</b></li><li>360° = 2π</li></ul>' },
    { h: 'Funções que se repetem', fig: 'onda-seno', leg: 'O seno desenha uma onda.',
      txt: '<p>A cada volta completa, seno e cosseno voltam aos mesmos valores: são <b>funções periódicas</b>. Por isso descrevem ondas, marés, o som e a corrente alternada.</p>',
      nota: ['lembre', 'Cosseno = x; seno = y. 180° = π; 90° = π/2; 360° = 2π. cos 180° = −1. Seno e cosseno são periódicos.'] }
  ],
  'mat-6-1': [
    { h: 'O princípio multiplicativo', fig: 'arvore-roupas', leg: 'Uma árvore de possibilidades.',
      txt: '<p>Se há 3 camisas e 4 calças, há <b>3 × 4 = 12</b> combinações. Escolhas independentes se <b>multiplicam</b>.</p>' },
    { h: 'Senhas',
      txt: '<p>Uma senha de 4 dígitos (0 a 9) tem 10 × 10 × 10 × 10 = <b>10.000</b> possibilidades; de 3 dígitos, 10 × 10 × 10 = <b>1.000</b>. Cada dígito a mais multiplica por 10.</p>' },
    { h: 'O fatorial', fig: 'fatorial', leg: 'De quantas formas dá para ordenar?',
      txt: '<p>Para ordenar n objetos diferentes, há <b>n!</b> (n fatorial) maneiras: 3! = 3 × 2 × 1 = 6; <b>4! = 4 × 3 × 2 × 1 = 24</b>. Por convenção, <b>0! = 1</b>.</p><p>Os <b>anagramas</b> de AMOR (4 letras diferentes) são 4! = <b>24</b>.</p>',
      nota: ['lembre', 'Escolhas em sequência: multiplique. n! = n × (n−1) × … × 1. 0! = 1. Anagramas de palavra com letras distintas: n!.'] }
  ],
  'mat-6-2': [
    { h: 'Favoráveis sobre possíveis', fig: 'dado', leg: 'O dado tem 6 casos igualmente prováveis.',
      txt: '<p style="text-align:center"><b>Probabilidade = casos favoráveis ÷ casos possíveis</b></p><p>Sair 6 num dado: 1/6. Sair par (2, 4, 6): 3/6 = <b>1/2</b>. Tirar copas num baralho de 52 cartas (13 de copas): 13/52 = <b>1/4</b>.</p><p>A chance de algo <b>não</b> acontecer é 1 menos a chance de acontecer: não sair 6 = <b>5/6</b>.</p>' },
    { h: 'Eventos independentes', fig: 'moedas', leg: 'Quatro caminhos igualmente prováveis.',
      txt: '<p>Para eventos independentes, <b>multiplique</b>: duas caras em duas moedas = 1/2 × 1/2 = <b>1/4</b>.</p>' },
    { h: 'A moeda não tem memória',
      txt: '<p>Cuidado com a <b>falácia do apostador</b>: depois de 5 caras seguidas, a próxima jogada continua com <b>1/2</b> de chance. Cada lance é independente dos anteriores.</p>',
      nota: ['atencao', 'Sequências "devidas" não existem: a chance de coroa não aumenta depois de muitas caras.'] }
  ],
  'mat-6-3': [
    { h: 'Três medidas do centro', fig: 'medidas', leg: 'Os mesmos dados, três resumos.',
      txt: '<ul><li><b>Média</b>: some tudo e divida pela quantidade. 2, 4 e 6: 12 ÷ 3 = <b>4</b>.</li><li><b>Mediana</b>: o valor do meio, com os dados <b>em ordem</b>. Em 1, 3, 8, 9, 20: <b>8</b>.</li><li><b>Moda</b>: o que mais se repete. Em 2, 2, 3, 5: <b>2</b>.</li></ul><p>Nos dados 2, 3, 3, 5, 7: média 4, mediana 3, moda 3.</p>' },
    { h: 'O bilionário no bar', fig: 'bilionario', leg: 'A média se deixa puxar.',
      txt: '<p>A <b>média é sensível a valores extremos</b>: se um bilionário entra num bar, a renda média dispara, mas a <b>mediana quase não muda</b>. Por isso salários costumam ser descritos pela mediana.</p><p>A <b>amplitude</b> é o maior valor menos o menor.</p>',
      nota: ['lembre', 'Média = soma ÷ quantidade. Mediana = valor do meio (ordene antes!). Moda = mais frequente. Amplitude = maior − menor.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'mat-5-1': [
    { t: 'lacuna', frase: 'Cateto adjacente 4 e hipotenusa 5: o cosseno vale ___.', o: ['4/5', '3/5', '5/4', '4/3'], c: 0, e: 'Cosseno = adjacente ÷ hipotenusa.' },
    { t: 'lacuna', frase: 'cos 60° = ___', o: ['1/2', '√3/2', '1', '√2/2'], c: 0, e: 'É igual a sen 30°, o complementar.' }
  ],
  'mat-5-2': [
    { t: 'lacuna', frase: 'Se cos x = 0,8 e x é agudo, sen x = ___.', o: ['0,6', '0,2', '0,8', '1,8'], c: 0, e: '√(1 − 0,64) = √0,36.' },
    { t: 'ordem', p: 'Ordene os passos para medir a altura da árvore', itens: ['Medir a distância até a árvore', 'Medir o ângulo até o topo', 'Achar a tangente do ângulo', 'Multiplicar distância por tangente'], e: 'Altura = distância × tg do ângulo.' }
  ],
  'mat-5-3': [
    { t: 'lacuna', frase: '270° em radianos é ___.', o: ['3π/2', 'π/2', '2π', '3π'], c: 0, e: 'Três quartos de volta: 3 × π/2.' },
    { t: 'ordem', p: 'Do menor ao maior ângulo', itens: ['π/2', 'π', '3π/2', '2π'], e: '90°, 180°, 270° e 360°.' }
  ],
  'mat-6-1': [
    { t: 'lacuna', frase: '5! = ___', o: ['120', '25', '60', '15'], c: 0, e: '5 × 4 × 3 × 2 × 1.' },
    { t: 'lacuna', frase: 'Com 2 entradas, 3 pratos e 2 sobremesas, há ___ menus diferentes.', o: ['12', '7', '6', '18'], c: 0, e: '2 × 3 × 2.' }
  ],
  'mat-6-2': [
    { t: 'ordem', p: 'Da menos à mais provável', itens: ['Sair 6 num dado', 'Duas caras em duas moedas', 'Sair par num dado', 'Não sair 6 num dado'], e: '1/6, 1/4, 1/2 e 5/6.' },
    { t: 'lacuna', frase: 'A chance de sair um número maior que 4 num dado é ___.', o: ['1/3', '1/2', '1/6', '2/3'], c: 0, e: '5 e 6: 2 de 6.' }
  ],
  'mat-6-3': [
    { t: 'lacuna', frase: 'A amplitude de 4, 9, 2, 15 é ___.', o: ['13', '15', '7,5', '11'], c: 0, e: '15 − 2.' },
    { t: 'ordem', p: 'Ordene os passos para achar a mediana', itens: ['Colocar os dados em ordem', 'Contar quantos são', 'Pegar o valor do meio'], e: 'Sem ordenar, o "meio" não significa nada.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'mat-5-1': { apos: 0, p: 'Oposto ÷ hipotenusa é o…', o: ['Seno', 'Cosseno'], c: 0, e: 'SOH: seno, oposto, hipotenusa.' },
  'mat-5-2': { apos: 1, p: 'Para achar a altura de uma rampa, conhecendo seu comprimento e o ângulo, usa-se o…', o: ['Seno', 'Cosseno'], c: 0, e: 'A altura é o cateto oposto ao ângulo.' },
  'mat-5-3': { apos: 0, p: 'No círculo trigonométrico, o cosseno é a coordenada…', o: ['Horizontal', 'Vertical'], c: 0, e: 'Cosseno no x, seno no y.' },
  'mat-6-1': { apos: 0, p: '2 tipos de pão e 3 recheios dão quantos sanduíches?', o: ['6', '5'], c: 0, e: 'Multiplique: 2 × 3.' },
  'mat-6-2': { apos: 0, p: 'Num dado, a chance de sair 1 ou 2 é…', o: ['1/3', '1/6'], c: 0, e: '2 casos favoráveis em 6.' },
  'mat-6-3': { apos: 0, p: 'A mediana de 1, 2, 100 é…', o: ['2', '34,3'], c: 0, e: 'O valor do meio; 34,3 seria a média.' }
});
