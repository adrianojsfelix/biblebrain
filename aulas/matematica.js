/* Aulas ilustradas de Matemática */
Object.assign(window.FIG = window.FIG || {}, {
  'conjuntos': `<svg viewBox="0 0 400 220" role="img" aria-label="Conjuntos numéricos: naturais dentro dos inteiros, dentro dos racionais, dentro dos reais; os irracionais completam os reais">
    <rect x="8" y="8" width="384" height="204" rx="18" class="bg" stroke="var(--c)" stroke-width="2.5"/><text x="22" y="30" class="c">ℝ reais</text>
    <rect x="18" y="40" width="262" height="164" rx="14" class="a3"/><text x="30" y="60" class="c">ℚ racionais</text>
    <rect x="28" y="70" width="172" height="126" rx="12" class="a2"/><text x="40" y="90">ℤ inteiros</text>
    <rect x="38" y="100" width="96" height="88" rx="10" class="a"/><text x="48" y="120" class="w">ℕ naturais</text>
    <text x="86" y="156" text-anchor="middle" class="w">0, 1, 2, 3…</text>
    <text x="167" y="134" text-anchor="middle">−3</text><text x="167" y="164" text-anchor="middle">−1</text>
    <text x="240" y="110" text-anchor="middle">1/2</text><text x="240" y="140" text-anchor="middle">0,75</text><text x="240" y="170" text-anchor="middle">0,333…</text>
    <text x="336" y="96" text-anchor="middle" class="g">√2</text><text x="336" y="132" text-anchor="middle" class="g">π</text><text x="336" y="170" text-anchor="middle" class="m">irracionais</text></svg>`,
  'reta-numerica': `<svg viewBox="0 0 400 160" role="img" aria-label="Reta numérica com −3, 1/2, raiz de 2 e pi">
    <path d="M22 96H378M30 90l-8 6 8 6M370 90l8 6-8 6" class="s"/>
    <path d="M40 90v12M85 90v12M130 90v12M175 90v12M220 90v12M265 90v12M310 90v12M355 90v12" class="s"/>
    <text x="40" y="120" text-anchor="middle" class="m">−3</text><text x="85" y="120" text-anchor="middle" class="m">−2</text><text x="130" y="120" text-anchor="middle" class="m">−1</text><text x="175" y="120" text-anchor="middle" class="m">0</text><text x="220" y="120" text-anchor="middle" class="m">1</text><text x="265" y="120" text-anchor="middle" class="m">2</text><text x="310" y="120" text-anchor="middle" class="m">3</text><text x="355" y="120" text-anchor="middle" class="m">4</text>
    <path d="M197 72v18M239 48v42M316 72v18M40 72v18" class="sm"/>
    <circle cx="40" cy="96" r="7" class="a"/><circle cx="197" cy="96" r="7" class="a"/><circle cx="239" cy="96" r="7" class="ouro"/><circle cx="316" cy="96" r="7" class="ouro"/>
    <text x="40" y="66" text-anchor="middle" class="c">−3</text><text x="197" y="66" text-anchor="middle" class="c">1/2</text><text x="239" y="42" text-anchor="middle">√2 ≈ 1,41…</text><text x="316" y="66" text-anchor="middle">π ≈ 3,14…</text>
    <circle cx="120" cy="146" r="6" class="a"/><text x="132" y="150" class="m">racionais</text><circle cx="230" cy="146" r="6" class="ouro"/><text x="242" y="150" class="m">irracionais</text></svg>`,
  'expr-duas': `<svg viewBox="0 0 400 200" role="img" aria-label="2 + 3 × 4 dá 14, mas (2 + 3) × 4 dá 20">
    <rect x="8" y="8" width="186" height="184" rx="16" class="a3"/><rect x="206" y="8" width="186" height="184" rx="16" class="a3"/>
    <text x="101" y="44" text-anchor="middle" class="g">2 + <tspan fill="var(--c)">3 × 4</tspan></text>
    <text x="101" y="104" text-anchor="middle" class="g"><tspan fill="var(--c)">2 + 12</tspan></text>
    <circle cx="101" cy="158" r="22" class="a"/><text x="101" y="165" text-anchor="middle" class="g w">14</text>
    <text x="299" y="44" text-anchor="middle" class="g"><tspan fill="var(--c)">(2 + 3)</tspan> × 4</text>
    <text x="299" y="104" text-anchor="middle" class="g"><tspan fill="var(--c)">5 × 4</tspan></text>
    <circle cx="299" cy="158" r="22" class="a"/><text x="299" y="165" text-anchor="middle" class="g w">20</text>
    <path d="M101 56v24m-6-6 6 7 6-7M101 116v12m-6-5 6 6 6-6M299 56v24m-6-6 6 7 6-7M299 116v12m-6-5 6 6 6-6" class="s"/></svg>`,
  'ordem-ops': `<svg viewBox="0 0 400 210" role="img" aria-label="Ordem das operações: 1 parênteses, 2 potências e raízes, 3 multiplicação e divisão, 4 adição e subtração">
    <rect x="130" y="12" width="140" height="40" rx="12" class="a"/><rect x="100" y="60" width="200" height="40" rx="12" class="a2"/><rect x="70" y="108" width="260" height="40" rx="12" class="a3"/><rect x="40" y="156" width="320" height="40" rx="12" class="a3" stroke="var(--line)" stroke-width="2"/>
    <circle cx="152" cy="32" r="13" class="bg"/><text x="152" y="37" text-anchor="middle" class="c">1</text><text x="212" y="37" text-anchor="middle" class="w">( ) [ ]</text>
    <circle cx="122" cy="80" r="13" class="a"/><text x="122" y="85" text-anchor="middle" class="w">2</text><text x="212" y="85" text-anchor="middle">potências e raízes</text>
    <circle cx="92" cy="128" r="13" class="a"/><text x="92" y="133" text-anchor="middle" class="w">3</text><text x="212" y="134" text-anchor="middle" class="g">×   ÷</text>
    <circle cx="62" cy="176" r="13" class="a"/><text x="62" y="181" text-anchor="middle" class="w">4</text><text x="212" y="182" text-anchor="middle" class="g">+   −</text></svg>`,
  'fracao-pizza': `<svg viewBox="0 0 400 190" role="img" aria-label="Pizza dividida em 4 partes iguais, com 3 tomadas: a fração 3/4">
    <path d="M110 95V25A70 70 0 1 1 40 95z" class="a"/><path d="M110 95H40A70 70 0 0 1 110 25z" class="a3"/>
    <path d="M110 25v140M40 95h140" stroke="var(--soft)" stroke-width="4"/><circle cx="110" cy="95" r="70" fill="none" stroke="var(--c)" stroke-width="3"/>
    <text x="268" y="80" text-anchor="middle" class="c" style="font-size:40px">3</text><path d="M240 94h56" class="s" stroke-width="3"/><text x="268" y="132" text-anchor="middle" style="font-size:40px">4</text>
    <text x="306" y="64">numerador</text><text x="306" y="80" class="m">partes tomadas</text>
    <text x="306" y="120">denominador</text><text x="306" y="136" class="m">partes do todo</text></svg>`,
  'fracoes-soma': `<svg viewBox="0 0 400 175" role="img" aria-label="1/2 é igual a 3/6, 1/3 é igual a 2/6, e a soma dá 5/6">
    <g stroke="var(--soft)" stroke-width="3"><rect x="60" y="16" width="120" height="30" class="a"/><rect x="180" y="16" width="120" height="30" class="li"/>
    <rect x="60" y="62" width="80" height="30" class="ouro"/><rect x="140" y="62" width="80" height="30" class="li"/><rect x="220" y="62" width="80" height="30" class="li"/>
    <rect x="60" y="128" width="40" height="30" class="a"/><rect x="100" y="128" width="40" height="30" class="a"/><rect x="140" y="128" width="40" height="30" class="a"/><rect x="180" y="128" width="40" height="30" class="ouro"/><rect x="220" y="128" width="40" height="30" class="ouro"/><rect x="260" y="128" width="40" height="30" class="li"/></g>
    <path d="M100 16v30M140 16v30M220 16v30M260 16v30M100 62v30M180 62v30M260 62v30" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="36" y="84" text-anchor="middle" class="g">+</text><text x="36" y="150" text-anchor="middle" class="g">=</text>
    <text x="312" y="37">1/2 = <tspan fill="var(--c)">3/6</tspan></text><text x="312" y="83">1/3 = <tspan fill="var(--c)">2/6</tspan></text><text x="312" y="150" class="g c">5/6</text></svg>`,
  'porcento': `<svg viewBox="0 0 400 200" role="img" aria-label="Grade de 100 quadradinhos com 25 pintados: 25 por cento é um quarto">
    <defs><pattern id="fig-pc0" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="16" height="16" rx="3" fill="var(--line)"/></pattern><pattern id="fig-pc1" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="16" height="16" rx="3" fill="var(--c)"/></pattern></defs>
    <rect x="20" y="14" width="180" height="180" fill="url(#fig-pc0)"/><rect x="20" y="14" width="180" height="36" fill="url(#fig-pc1)"/><rect x="20" y="50" width="90" height="18" fill="url(#fig-pc1)"/>
    <text x="300" y="54" text-anchor="middle" class="g c">25 de 100</text><text x="300" y="82" text-anchor="middle">25% = 25/100 = 1/4</text>
    <path d="M232 106H368" class="ln"/>
    <text x="300" y="136" text-anchor="middle">20% de 150</text><text x="300" y="160" text-anchor="middle" class="m">0,20 × 150 = 30</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'mat-1-1': [
    { h: 'Uma família de conjuntos', fig: 'conjuntos', leg: 'Cada conjunto cabe dentro do seguinte.',
      txt: '<p>Os números foram surgindo conforme as pessoas precisavam deles. Hoje os organizamos em <b>conjuntos</b>, cada um contendo o anterior:</p><p style="text-align:center;font-size:22px"><b>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</b></p><p>O símbolo ⊂ quer dizer "está contido em". Todo natural é inteiro, todo inteiro é racional, todo racional é real.</p>' },
    { h: 'Naturais e inteiros',
      txt: '<p>Os <b>naturais</b> (ℕ) servem para contar: 0, 1, 2, 3… Eles não têm fim.</p><p>Os <b>inteiros</b> (ℤ) acrescentam os <b>negativos</b>: …, −2, −1, 0, 1, 2, … Eles aparecem em temperaturas abaixo de zero, saldos devedores, andares de subsolo.</p>',
      nota: ['exemplo', 'Qual é o menor conjunto que contém −3? Não é ℕ (lá não há negativos). É ℤ, o dos inteiros.'] },
    { h: 'Racionais: os que viram fração',
      txt: '<p>Um número é <b>racional</b> (ℚ) quando pode ser escrito como uma fração <b>a/b</b> de inteiros, com b ≠ 0. O nome vem de "razão", divisão.</p><ul><li>Decimais finitos: 0,75 = 3/4.</li><li>Dízimas periódicas: 0,333… = 1/3.</li><li>Os próprios inteiros: 5 = 5/1.</li></ul>',
      nota: ['curiosidade', 'Se 1/3 = 0,333…, então 3 × 1/3 = 0,999…. Mas 3 × 1/3 = 1. Conclusão surpreendente e correta: 0,999… é exatamente igual a 1.'] },
    { h: 'Irracionais', fig: 'reta-numerica', leg: 'Todos moram na mesma reta: a dos números reais.',
      txt: '<p>Alguns números <b>não podem</b> ser escritos como fração. Têm infinitas casas decimais <b>sem nenhum padrão que se repita</b>. São os <b>irracionais</b>.</p><p>Os mais famosos: <b>√2</b> = 1,41421…, a diagonal de um quadrado de lado 1; e <b>π</b> = 3,14159…, a razão entre o comprimento de qualquer círculo e o seu diâmetro.</p>',
      nota: ['curiosidade', 'Conta a lenda que Hípaso, um pitagórico, provou que √2 não é fração, e que isso escandalizou a escola de Pitágoras, para quem tudo era razão entre inteiros.'] },
    { h: 'Resumo da lição',
      txt: '<p>Racionais e irracionais juntos preenchem toda a reta numérica e formam os <b>reais</b> (ℝ).</p>',
      nota: ['lembre', 'ℕ: 0, 1, 2… ℤ: inclui negativos. ℚ: frações (decimais finitos e dízimas periódicas). Irracionais: √2, π. Todos juntos: ℝ.'] }
  ],
  'mat-1-2': [
    { h: 'Por que precisamos de regras?', fig: 'expr-duas', leg: 'A mesma sequência de números, dois resultados.',
      txt: '<p>Quanto é 2 + 3 × 4? Se você somar primeiro, dá 20. Se multiplicar primeiro, dá 14. Para que todo mundo chegue ao mesmo resultado, a matemática combinou uma <b>ordem</b>.</p><p>Pela convenção, a resposta certa é <b>14</b>. Quem quiser somar primeiro precisa escrever os <b>parênteses</b>: (2 + 3) × 4 = 20.</p>' },
    { h: 'A ordem das operações', fig: 'ordem-ops', leg: 'De cima para baixo: quem tem prioridade.',
      txt: '<ol><li><b>Parênteses</b> (e colchetes, chaves), de dentro para fora;</li><li><b>potências e raízes</b>;</li><li><b>multiplicações e divisões</b>;</li><li><b>adições e subtrações</b>.</li></ol>',
      nota: ['exemplo', '10 − 6 ÷ 2 = 10 − 3 = 7. A divisão vem antes da subtração.'] },
    { h: 'Empate? Esquerda para a direita',
      txt: '<p>Multiplicação e divisão têm a <b>mesma</b> prioridade. Adição e subtração também. Quando elas aparecem juntas, resolva <b>da esquerda para a direita</b>.</p><p>12 ÷ 3 × 2 = 4 × 2 = <b>8</b>. Quem fizesse 3 × 2 primeiro chegaria a 2, errado.</p>',
      nota: ['atencao', 'Siglas como PEMDAS dão a impressão de que a multiplicação vem antes da divisão. Não vem: elas empatam.'] },
    { h: 'Potências',
      txt: '<p>Uma <b>potência</b> é uma multiplicação repetida: 2³ = 2 × 2 × 2 = <b>8</b> (e não 2 × 3). O número de baixo é a base; o de cima, o expoente.</p><p>Cuidado com somas de potências: 3² + 4² = 9 + 16 = 25, que é 5². Não é 7² = 49.</p>',
      nota: ['lembre', 'Parênteses → potências e raízes → × e ÷ → + e −. Empates: da esquerda para a direita.'] }
  ],
  'mat-1-3': [
    { h: 'O que é uma fração', fig: 'fracao-pizza', leg: 'Três de quatro pedaços iguais.',
      txt: '<p>Uma fração representa <b>partes de um todo</b> dividido em pedaços iguais. O número de baixo, o <b>denominador</b>, diz em quantas partes o todo foi dividido. O de cima, o <b>numerador</b>, diz quantas partes tomamos.</p><p>Uma fração também é uma divisão: 3/4 = 3 ÷ 4 = 0,75.</p>' },
    { h: 'Somando frações', fig: 'fracoes-soma', leg: 'Para somar, os pedaços precisam ter o mesmo tamanho.',
      txt: '<p>Não dá para somar metades com terços diretamente: os pedaços têm tamanhos diferentes. Primeiro transformamos tudo em pedaços iguais, com um <b>denominador comum</b>.</p><p>1/2 = 3/6 e 1/3 = 2/6. Agora sim: 3/6 + 2/6 = <b>5/6</b>.</p>',
      nota: ['atencao', 'Erro clássico: 1/2 + 1/3 não é 2/5. Nunca se somam os denominadores.'] },
    { h: 'Multiplicando frações',
      txt: '<p>Multiplicar é mais fácil: numerador com numerador, denominador com denominador.</p><p style="text-align:center;font-size:20px">2/3 × 3/4 = 6/12 = <b>1/2</b></p><p>Na linguagem do dia a dia, "de" costuma ser multiplicação: metade de 3/4 é 1/2 × 3/4 = 3/8.</p>' },
    { h: 'Porcentagem', fig: 'porcento', leg: 'Por cento = "em cada cem".',
      txt: '<p><b>Porcentagem</b> é uma fração com denominador 100. 25% = 25/100 = 1/4.</p><p>Para calcular uma porcentagem de um valor, transforme em decimal e multiplique: 20% de 150 = 0,20 × 150 = <b>30</b>.</p>' },
    { h: 'Aumentos e descontos',
      txt: '<p>Aumentar 25% é ficar com 100% + 25% = 125% do valor: multiplique por <b>1,25</b>. Um produto de R$ 80 que sobe 25% passa a custar 80 × 1,25 = <b>R$ 100</b>.</p><p>Um desconto de 25% deixa 75% do valor: multiplique por <b>0,75</b>.</p>',
      nota: ['atencao', 'Subir 10% e depois cair 10% não volta ao início: 100 → 110 → 99. A segunda porcentagem incide sobre um valor maior.'] }
  ]
});
