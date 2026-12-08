(window.CURSOS = window.CURSOS || []).push({
  id: 'matematica', nome: 'Matemática', cor: '#e0452b', icone: 'pi',
  descricao: 'A linguagem dos padrões: números, álgebra, geometria, funções e o raciocínio que liga tudo isso.',
  unidades: [
    { titulo: 'Números e operações', licoes: [
      { id: 'mat-1-1', titulo: 'Conjuntos numéricos',
        cartoes: [
          '<b>Naturais (ℕ)</b>: 0, 1, 2, 3… <b>Inteiros (ℤ)</b>: os naturais e seus negativos, como −3. <b>Racionais (ℚ)</b>: todo número que se escreve como fração a/b, com b ≠ 0.',
          'Decimais finitos (0,75) e dízimas periódicas (0,333…) são racionais: 0,75 = 3/4 e 0,333… = 1/3.',
          '<b>Irracionais</b> têm infinitas casas decimais sem repetição, como <b>√2</b> e <b>π</b>. Racionais e irracionais juntos formam os <b>reais (ℝ)</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é o menor conjunto numérico que contém −3?', o: ['Inteiros (ℤ)', 'Naturais (ℕ)', 'Irracionais', 'Nenhum'], c: 0, e: 'Os naturais não têm negativos; −3 já está nos inteiros.' },
          { t: 'mc', p: 'O número √2 é…', o: ['Irracional', 'Natural', 'Inteiro', 'Uma dízima periódica'], c: 0, e: '√2 = 1,41421356… e as casas nunca se repetem em padrão.' },
          { t: 'vf', p: '0,333… é um número racional.', c: true, e: 'É a dízima periódica igual a 1/3.' },
          { t: 'mc', p: 'O número π é…', o: ['Irracional', 'Racional, igual a 22/7', 'Inteiro', 'Natural'], c: 0, e: '22/7 é só uma aproximação: π = 3,14159…' },
          { t: 'mc', p: 'Quanto é 3/4 em decimal?', o: ['0,75', '0,34', '1,33', '0,43'], c: 0, e: '3 ÷ 4 = 0,75.' }
        ] },
      { id: 'mat-1-2', titulo: 'Ordem das operações',
        cartoes: [
          'Numa expressão, resolva nesta ordem: <b>1) parênteses</b>, <b>2) potências e raízes</b>, <b>3) multiplicações e divisões</b>, <b>4) adições e subtrações</b>.',
          'Quando duas operações têm a mesma prioridade, resolva <b>da esquerda para a direita</b>: 12 ÷ 3 × 2 = 4 × 2 = 8.',
          'Exemplo: 2 + 3 × 4 = 2 + 12 = <b>14</b>. Já (2 + 3) × 4 = 5 × 4 = <b>20</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto é 2 + 3 × 4?', o: ['14', '20', '24', '9'], c: 0, e: 'Primeiro a multiplicação: 3 × 4 = 12; depois 2 + 12 = 14.' },
          { t: 'mc', p: 'Quanto é (2 + 3) × 4?', o: ['20', '14', '9', '24'], c: 0, e: 'O parêntese vem primeiro: 5 × 4 = 20.' },
          { t: 'mc', p: 'Quanto é 2³?', o: ['8', '6', '9', '5'], c: 0, e: '2 × 2 × 2 = 8.' },
          { t: 'mc', p: 'Quanto é 10 − 6 ÷ 2?', o: ['7', '2', '8', '4'], c: 0, e: 'Primeiro a divisão: 6 ÷ 2 = 3; depois 10 − 3 = 7.' },
          { t: 'vf', p: '3² + 4² = 7².', c: false, e: '9 + 16 = 25 = 5². Não podemos somar as bases antes de elevar.' }
        ] },
      { id: 'mat-1-3', titulo: 'Frações e porcentagens',
        cartoes: [
          'Para <b>somar frações</b>, use um denominador comum: 1/2 + 1/3 = 3/6 + 2/6 = <b>5/6</b>. Para <b>multiplicar</b>, multiplique em linha: 2/3 × 3/4 = 6/12 = <b>1/2</b>.',
          '<b>Porcentagem</b> é uma fração de denominador 100: 25% = 25/100 = 1/4. Para calcular 20% de 150: 0,20 × 150 = <b>30</b>.',
          'Aumentar um valor em 25% é multiplicar por <b>1,25</b>; diminuir 25% é multiplicar por <b>0,75</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto é 1/2 + 1/3?', o: ['5/6', '2/5', '1/6', '2/6'], c: 0, e: '3/6 + 2/6 = 5/6. Somar numeradores e denominadores direto (2/5) é o erro clássico.' },
          { t: 'mc', p: 'Quanto é 20% de 150?', o: ['30', '20', '15', '75'], c: 0, e: '0,2 × 150 = 30.' },
          { t: 'mc', p: 'Quanto é 2/3 × 3/4?', o: ['1/2', '5/7', '6/7', '8/9'], c: 0, e: '(2 × 3)/(3 × 4) = 6/12 = 1/2.' },
          { t: 'mc', p: 'Um produto custa R$ 80 e sobe 25%. Qual o novo preço?', o: ['R$ 100', 'R$ 105', 'R$ 95', 'R$ 125'], c: 0, e: '80 × 1,25 = 100.' },
          { t: 'vf', p: '1/4 é o mesmo que 25%.', c: true, e: '1/4 = 25/100 = 25%.' }
        ] }
    ] },
    { titulo: 'Álgebra e equações', licoes: [
      { id: 'mat-2-1', titulo: 'Expressões algébricas',
        cartoes: [
          'Na álgebra, letras como <b>x</b> representam números que podem variar. Uma <b>expressão algébrica</b> mistura números, letras e operações: 2x + 1.',
          'Só se somam <b>termos semelhantes</b> (mesma parte literal): 3x + 2x = <b>5x</b>, mas 3x + 2y não se junta. Atenção: x + x = 2x, e x · x = <b>x²</b>.',
          'A <b>propriedade distributiva</b> multiplica o fator por cada termo do parêntese: 2(x + 3) = <b>2x + 6</b>. O <b>valor numérico</b> se acha trocando a letra pelo número: se x = 4, 2x + 1 = 9.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto é 3x + 2x?', o: ['5x', '6x', '5x²', '6x²'], c: 0, e: 'Some os coeficientes: 3 + 2 = 5.' },
          { t: 'mc', p: 'Qual o valor de 2x + 1 quando x = 4?', o: ['9', '7', '24', '6'], c: 0, e: '2 × 4 + 1 = 9.' },
          { t: 'mc', p: 'Quanto é 3(x − 2)?', o: ['3x − 6', '3x − 2', '3x + 6', 'x − 6'], c: 0, e: 'Distributiva: 3 · x − 3 · 2.' },
          { t: 'vf', p: 'x + x = x².', c: false, e: 'x + x = 2x. O x² vem de x · x.' },
          { t: 'pares', p: 'Associe cada expressão à sua forma simplificada', pares: [['2x + 3x', '5x'], ['2(x + 1)', '2x + 2'], ['x · x', 'x²'], ['3x − x', '2x']], e: 'Simplificar é escrever a mesma coisa de forma mais curta.' }
        ] },
      { id: 'mat-2-2', titulo: 'Equação do 1º grau',
        cartoes: [
          'Uma <b>equação</b> é uma igualdade com um valor desconhecido. Resolver é descobrir o valor que a torna verdadeira.',
          'A regra de ouro: o que você faz de um lado, faz do outro. Use a <b>operação inversa</b> para isolar o x: soma vira subtração, multiplicação vira divisão.',
          'Exemplo: 2x + 3 = 11 → subtraia 3 dos dois lados: 2x = 8 → divida por 2: <b>x = 4</b>. Confira: 2 · 4 + 3 = 11.'
        ],
        questoes: [
          { t: 'mc', p: 'Resolva: 2x + 3 = 11', o: ['x = 4', 'x = 7', 'x = 5,5', 'x = 8'], c: 0, e: '2x = 8, logo x = 4.' },
          { t: 'mc', p: 'Resolva: x / 3 = 5', o: ['x = 15', 'x = 8', 'x = 5/3', 'x = 2'], c: 0, e: 'Multiplique os dois lados por 3.' },
          { t: 'mc', p: 'Resolva: 5x − 2 = 3x + 6', o: ['x = 4', 'x = 2', 'x = 1', 'x = 8'], c: 0, e: '5x − 3x = 6 + 2, então 2x = 8 e x = 4.' },
          { t: 'vf', p: 'Em x + 7 = 10, a solução é x = 17.', c: false, e: 'x = 10 − 7 = 3. Somar 7 era o caminho errado.' },
          { t: 'mc', p: 'Um número somado ao seu dobro dá 27. Que número é esse?', o: ['9', '13,5', '27', '6'], c: 0, e: 'x + 2x = 27 → 3x = 27 → x = 9.' }
        ] },
      { id: 'mat-2-3', titulo: 'Equação do 2º grau',
        cartoes: [
          'A forma geral é <b>ax² + bx + c = 0</b>, com a ≠ 0. Ela pode ter até duas soluções, as <b>raízes</b>.',
          'Primeiro calcule o <b>discriminante</b>: <b>Δ = b² − 4ac</b>. Se Δ > 0, há duas raízes reais diferentes; se Δ = 0, uma só; se Δ < 0, nenhuma raiz real.',
          'As raízes saem da <b>fórmula de Bhaskara</b>: x = (−b ± √Δ) / 2a. Atalho: a <b>soma</b> das raízes é −b/a e o <b>produto</b> é c/a.'
        ],
        questoes: [
          { t: 'mc', p: 'Quais são as raízes de x² − 5x + 6 = 0?', o: ['2 e 3', '−2 e −3', '1 e 6', '5 e 6'], c: 0, e: 'Soma 5 e produto 6: são 2 e 3.' },
          { t: 'mc', p: 'Qual o discriminante (Δ) de x² + 2x + 1 = 0?', o: ['0', '4', '8', '−4'], c: 0, e: 'Δ = 2² − 4 · 1 · 1 = 0. A única raiz é x = −1.' },
          { t: 'mc', p: 'Quais as soluções de x² = 49?', o: ['7 e −7', 'Apenas 7', '24,5', '49 e −49'], c: 0, e: 'Tanto 7² quanto (−7)² dão 49.' },
          { t: 'vf', p: 'Se Δ < 0, a equação não tem raízes reais.', c: true, e: 'Não existe raiz quadrada real de número negativo.' },
          { t: 'pares', p: 'Associe cada caso ao seu significado', pares: [['Δ > 0', 'Duas raízes reais diferentes'], ['Δ = 0', 'Uma raiz real'], ['Δ < 0', 'Nenhuma raiz real'], ['−b/a', 'Soma das raízes']], e: 'O produto das raízes é c/a.' }
        ] }
    ] },
    { titulo: 'Geometria plana', licoes: [
      { id: 'mat-3-1', titulo: 'Ângulos e triângulos',
        cartoes: [
          'Ângulos: <b>agudo</b> (menor que 90°), <b>reto</b> (90°), <b>obtuso</b> (entre 90° e 180°) e <b>raso</b> (180°).',
          'A soma dos ângulos internos de <b>qualquer triângulo é 180°</b>. Num polígono de n lados, a soma é <b>(n − 2) · 180°</b>: um quadrilátero soma 360°.',
          'Pelos lados: <b>equilátero</b> (3 lados iguais, e cada ângulo mede 60°), <b>isósceles</b> (2 lados iguais) e <b>escaleno</b> (todos diferentes).'
        ],
        questoes: [
          { t: 'mc', p: 'Um triângulo tem ângulos de 50° e 60°. Quanto mede o terceiro?', o: ['70°', '90°', '80°', '110°'], c: 0, e: '180 − 50 − 60 = 70°.' },
          { t: 'mc', p: 'Quanto soma os ângulos internos de um quadrilátero?', o: ['360°', '180°', '540°', '720°'], c: 0, e: '(4 − 2) × 180 = 360°.' },
          { t: 'mc', p: 'Quanto mede cada ângulo de um triângulo equilátero?', o: ['60°', '90°', '45°', '30°'], c: 0, e: '180 ÷ 3 = 60°.' },
          { t: 'vf', p: 'Um ângulo de 120° é obtuso.', c: true, e: 'Está entre 90° e 180°.' },
          { t: 'pares', p: 'Associe cada ângulo', pares: [['Agudo', 'Menor que 90°'], ['Reto', '90°'], ['Obtuso', 'Entre 90° e 180°'], ['Raso', '180°']], e: 'Um ângulo de 360° é uma volta completa.' }
        ] },
      { id: 'mat-3-2', titulo: 'Teorema de Pitágoras',
        cartoes: [
          'Num <b>triângulo retângulo</b>, o lado oposto ao ângulo reto é a <b>hipotenusa</b> (a); os outros dois são os <b>catetos</b> (b e c).',
          '<b>Teorema de Pitágoras</b>: <b>a² = b² + c²</b>. Só vale para triângulos retângulos.',
          'Ternos famosos: <b>3, 4, 5</b>; <b>6, 8, 10</b>; <b>5, 12, 13</b>. A diagonal de um quadrado de lado ℓ mede <b>ℓ√2</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Os catetos medem 3 e 4. Quanto mede a hipotenusa?', o: ['5', '7', '6', '12'], c: 0, e: '3² + 4² = 9 + 16 = 25, e √25 = 5.' },
          { t: 'mc', p: 'A hipotenusa mede 13 e um cateto mede 5. Quanto mede o outro?', o: ['12', '8', '18', '10'], c: 0, e: '13² − 5² = 169 − 25 = 144, e √144 = 12.' },
          { t: 'mc', p: 'Quanto mede a diagonal de um quadrado de lado 1?', o: ['√2', '2', '1', '√3'], c: 0, e: '1² + 1² = 2, então a diagonal é √2 ≈ 1,41.' },
          { t: 'vf', p: 'O teorema de Pitágoras vale para qualquer triângulo.', c: false, e: 'Só para triângulos retângulos.' },
          { t: 'mc', p: 'Uma escada de 5 m está apoiada na parede, com a base a 3 m dela. A que altura chega?', o: ['4 m', '2 m', '8 m', '5 m'], c: 0, e: '5² − 3² = 16, e √16 = 4 m.' }
        ] },
      { id: 'mat-3-3', titulo: 'Áreas e perímetros',
        cartoes: [
          '<b>Perímetro</b> é a soma dos lados (o contorno). <b>Área</b> é a medida da superfície, em unidades quadradas, como m².',
          'Fórmulas: <b>retângulo</b> = base × altura; <b>triângulo</b> = base × altura ÷ 2; <b>círculo</b> = π · r²; comprimento da <b>circunferência</b> = 2 · π · r (com π ≈ 3,14).',
          'Atenção à escala: se você <b>dobra</b> o lado de um quadrado, a área fica <b>4 vezes</b> maior.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a área de um retângulo de 5 por 3?', o: ['15', '16', '8', '30'], c: 0, e: '5 × 3 = 15. O perímetro seria 16.' },
          { t: 'mc', p: 'Qual a área de um triângulo de base 6 e altura 4?', o: ['12', '24', '10', '20'], c: 0, e: '6 × 4 ÷ 2 = 12.' },
          { t: 'mc', p: 'Qual a área aproximada de um círculo de raio 2 (π ≈ 3,14)?', o: ['12,56', '6,28', '4', '25,12'], c: 0, e: 'π · 2² = 3,14 × 4 = 12,56.' },
          { t: 'vf', p: 'Dobrar o lado de um quadrado dobra a sua área.', c: false, e: 'Quadruplica: (2ℓ)² = 4ℓ².' },
          { t: 'pares', p: 'Associe cada figura à sua fórmula', pares: [['Retângulo', 'b · h'], ['Triângulo', 'b · h ÷ 2'], ['Círculo', 'π · r²'], ['Circunferência', '2 · π · r']], e: 'A área do triângulo é metade da do retângulo de mesma base e altura.' }
        ] }
    ] },
    { titulo: 'Funções', licoes: [
      { id: 'mat-4-1', titulo: 'O que é uma função',
        cartoes: [
          'Uma <b>função</b> é uma regra que associa cada valor de entrada (x) a <b>exatamente um</b> valor de saída (y). Escrevemos <b>f(x)</b>.',
          'Exemplo: f(x) = 2x + 1. Então f(3) = 2 · 3 + 1 = <b>7</b>. O conjunto de entradas possíveis é o <b>domínio</b>; o de saídas, a <b>imagem</b>.',
          'Funções estão em toda parte: o preço de uma corrida de táxi depende dos quilômetros; o valor da conta de luz depende do consumo. O <b>gráfico</b> no plano cartesiano mostra essa relação.'
        ],
        questoes: [
          { t: 'mc', p: 'Se f(x) = 2x + 1, quanto vale f(3)?', o: ['7', '6', '9', '5'], c: 0, e: '2 × 3 + 1 = 7.' },
          { t: 'mc', p: 'Se f(x) = x², quanto vale f(−3)?', o: ['9', '−9', '6', '−6'], c: 0, e: '(−3)² = 9.' },
          { t: 'mc', p: 'Numa função, cada x está associado a…', o: ['Exatamente um y', 'Dois valores de y', 'Nenhum y', 'Qualquer número de y'], c: 0, e: 'Essa é a definição de função.' },
          { t: 'vf', p: 'Numa função, um mesmo x pode ter dois valores diferentes de y.', c: false, e: 'Aí deixaria de ser função.' },
          { t: 'mc', p: 'Um táxi cobra R$ 5 fixos mais R$ 2 por km. Quanto custa uma corrida de 10 km?', o: ['R$ 25', 'R$ 20', 'R$ 70', 'R$ 17'], c: 0, e: 'f(x) = 5 + 2x, então f(10) = 5 + 20 = 25.' }
        ] },
      { id: 'mat-4-2', titulo: 'Função afim',
        cartoes: [
          'A <b>função afim</b> tem a forma <b>f(x) = ax + b</b>, e seu gráfico é uma <b>reta</b>.',
          '<b>a</b> é o coeficiente angular (a inclinação): se <b>a > 0</b>, a função é <b>crescente</b>; se <b>a < 0</b>, <b>decrescente</b>. <b>b</b> é o ponto onde a reta corta o eixo y.',
          'A <b>raiz</b> (onde a reta corta o eixo x) é onde f(x) = 0: <b>x = −b/a</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a raiz de f(x) = 3x − 6?', o: ['2', '−2', '6', '3'], c: 0, e: '3x − 6 = 0 → x = 2.' },
          { t: 'mc', p: 'A função f(x) = −2x + 5 é…', o: ['Decrescente', 'Crescente', 'Constante', 'Quadrática'], c: 0, e: 'O coeficiente a = −2 é negativo.' },
          { t: 'mc', p: 'Em que ponto f(x) = 4x + 7 corta o eixo y?', o: ['7', '4', '−7/4', '0'], c: 0, e: 'Em x = 0, f(0) = 7.' },
          { t: 'vf', p: 'O gráfico de uma função afim é uma reta.', c: true, e: 'Por isso ela também é chamada de função do 1º grau.' },
          { t: 'pares', p: 'Associe os elementos', pares: [['a > 0', 'Crescente'], ['a < 0', 'Decrescente'], ['b', 'Corte no eixo y'], ['−b/a', 'Raiz']], e: 'Duas informações (a e b) bastam para desenhar a reta.' }
        ] },
      { id: 'mat-4-3', titulo: 'Quadrática e exponencial',
        cartoes: [
          'A <b>função quadrática</b>, f(x) = ax² + bx + c, tem como gráfico uma <b>parábola</b>. Se a > 0, a "boca" fica para cima e há um ponto mínimo; se a < 0, para baixo, com um ponto máximo. O <b>vértice</b> fica em x = −b/2a.',
          'A <b>função exponencial</b>, f(x) = aˣ, cresce cada vez mais rápido. Uma bactéria que se divide a cada hora vira 2, 4, 8, 16, 32…',
          'Os <b>juros compostos</b> são exponenciais: <b>M = C · (1 + i)ⁿ</b>. R$ 1.000 a 10% ao ano viram R$ 1.210 em dois anos.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é o gráfico de uma função quadrática?', o: ['Uma parábola', 'Uma reta', 'Um círculo', 'Uma hipérbole'], c: 0, e: 'É a curva de uma bola arremessada.' },
          { t: 'mc', p: 'Se a < 0 numa função quadrática, a parábola…', o: ['Tem a boca para baixo', 'Tem a boca para cima', 'Vira uma reta', 'Não existe'], c: 0, e: 'Nesse caso, o vértice é o ponto máximo.' },
          { t: 'mc', p: 'Uma bactéria se divide em duas a cada hora. Começando com 1, quantas haverá em 5 horas?', o: ['32', '10', '25', '16'], c: 0, e: '2⁵ = 32.' },
          { t: 'vf', p: 'R$ 1.000 a juros compostos de 10% ao ano viram R$ 1.210 em 2 anos.', c: true, e: '1.000 × 1,1 × 1,1 = 1.210. Com juros simples seriam R$ 1.200.' },
          { t: 'mc', p: 'Onde fica o x do vértice de f(x) = x² − 4x + 3?', o: ['x = 2', 'x = 4', 'x = −2', 'x = 3'], c: 0, e: 'x = −b/2a = 4/2 = 2.' }
        ] }
    ] },
    { titulo: 'Trigonometria', licoes: [
      { id: 'mat-5-1', titulo: 'Seno, cosseno e tangente',
        cartoes: [
          'No triângulo retângulo, para um ângulo agudo: <b>seno</b> = cateto oposto ÷ hipotenusa; <b>cosseno</b> = cateto adjacente ÷ hipotenusa; <b>tangente</b> = oposto ÷ adjacente.',
          'Valores notáveis: <b>sen 30° = 1/2</b>, <b>cos 60° = 1/2</b>, <b>sen 45° = cos 45° = √2/2</b>, <b>tg 45° = 1</b>, sen 60° = cos 30° = √3/2.',
          'Repare: o seno de um ângulo é igual ao cosseno do seu complementar (os dois somam 90°).'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto vale sen 30°?', o: ['1/2', '√2/2', '√3/2', '1'], c: 0, e: 'É o valor notável mais usado.' },
          { t: 'mc', p: 'Quanto vale tg 45°?', o: ['1', '0', '√3', '1/2'], c: 0, e: 'Num triângulo de 45°, os catetos são iguais.' },
          { t: 'mc', p: 'Num triângulo retângulo, o cateto oposto mede 3 e a hipotenusa 5. Qual o seno do ângulo?', o: ['3/5', '4/5', '3/4', '5/3'], c: 0, e: 'Seno = oposto ÷ hipotenusa.' },
          { t: 'vf', p: 'sen 60° = cos 30°.', c: true, e: '60° e 30° são complementares.' },
          { t: 'pares', p: 'Associe as razões', pares: [['Seno', 'Oposto ÷ hipotenusa'], ['Cosseno', 'Adjacente ÷ hipotenusa'], ['Tangente', 'Oposto ÷ adjacente'], ['sen 30°', '1/2']], e: 'Tangente também é seno ÷ cosseno.' }
        ] },
      { id: 'mat-5-2', titulo: 'Trigonometria na prática',
        cartoes: [
          'A trigonometria mede o que não dá para medir direto. Se você está a 10 m de uma árvore e vê o topo num ângulo de 45°, a árvore tem <b>10 m</b>, porque tg 45° = 1.',
          'A <b>relação fundamental</b>: <b>sen² x + cos² x = 1</b>, para qualquer ângulo. E <b>tg x = sen x / cos x</b>.',
          'Exemplo: se sen x = 0,6 (ângulo agudo), então cos x = √(1 − 0,36) = 0,8.'
        ],
        questoes: [
          { t: 'mc', p: 'Você está a 10 m de uma árvore e vê o topo a 45°. Qual a altura da árvore (desprezando sua altura)?', o: ['10 m', '5 m', '20 m', '14 m'], c: 0, e: 'tg 45° = altura ÷ 10 = 1.' },
          { t: 'mc', p: 'Se sen x = 0,6 e x é agudo, quanto vale cos x?', o: ['0,8', '0,4', '0,6', '1,6'], c: 0, e: '0,6² + 0,8² = 0,36 + 0,64 = 1.' },
          { t: 'mc', p: 'Uma rampa de 2 m de comprimento faz 30° com o chão. A que altura ela chega?', o: ['1 m', '2 m', '0,5 m', '√3 m'], c: 0, e: 'altura = 2 × sen 30° = 2 × 1/2 = 1 m.' },
          { t: 'vf', p: 'sen² x + cos² x = 1 vale para qualquer ângulo.', c: true, e: 'É Pitágoras disfarçado.' },
          { t: 'mc', p: 'A tangente de um ângulo também é igual a…', o: ['sen x ÷ cos x', 'cos x ÷ sen x', 'sen x · cos x', 'sen x + cos x'], c: 0, e: 'Oposto/hip ÷ adjacente/hip = oposto/adjacente.' }
        ] },
      { id: 'mat-5-3', titulo: 'O círculo trigonométrico',
        cartoes: [
          'O <b>círculo trigonométrico</b> tem raio 1 e centro na origem. Cada ângulo marca um ponto nele: o <b>cosseno</b> é a coordenada horizontal (x) e o <b>seno</b>, a vertical (y).',
          'Ângulos também se medem em <b>radianos</b>: <b>180° = π rad</b>, 90° = π/2, 360° = 2π.',
          'Assim, sen 90° = 1, cos 90° = 0, cos 180° = −1. Seno e cosseno se repetem a cada volta: são <b>funções periódicas</b>, usadas para descrever ondas, marés e o som.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto é 180° em radianos?', o: ['π', '2π', 'π/2', '180π'], c: 0, e: 'Meia volta é π radianos.' },
          { t: 'mc', p: 'Quanto é 90° em radianos?', o: ['π/2', 'π', 'π/4', '2π'], c: 0, e: 'Um quarto de volta.' },
          { t: 'mc', p: 'Quanto vale cos 180°?', o: ['−1', '0', '1', '1/2'], c: 0, e: 'O ponto fica na extrema esquerda do círculo, em x = −1.' },
          { t: 'vf', p: 'No círculo trigonométrico, o seno é a coordenada vertical.', c: true, e: 'E o cosseno, a horizontal.' },
          { t: 'pares', p: 'Associe graus e radianos', pares: [['0°', '0 rad'], ['90°', 'π/2'], ['180°', 'π'], ['360°', '2π']], e: '1 radiano é o ângulo cujo arco tem o tamanho do raio, cerca de 57°.' }
        ] }
    ] },
    { titulo: 'Probabilidade e estatística', licoes: [
      { id: 'mat-6-1', titulo: 'Contagem',
        cartoes: [
          '<b>Princípio multiplicativo</b>: se há 3 camisas e 4 calças, há 3 × 4 = <b>12</b> combinações de roupa.',
          'Para ordenar n objetos diferentes, há <b>n!</b> (fatorial) maneiras: 3! = 3 × 2 × 1 = 6. Por convenção, <b>0! = 1</b>.',
          'Uma senha de 4 dígitos (0 a 9) tem 10 × 10 × 10 × 10 = <b>10.000</b> possibilidades.'
        ],
        questoes: [
          { t: 'mc', p: 'Com 3 camisas e 4 calças, quantas combinações há?', o: ['12', '7', '34', '81'], c: 0, e: '3 × 4 = 12.' },
          { t: 'mc', p: 'Quanto é 4!?', o: ['24', '16', '10', '4'], c: 0, e: '4 × 3 × 2 × 1 = 24.' },
          { t: 'mc', p: 'Quantas senhas de 3 dígitos (de 0 a 9) existem?', o: ['1.000', '30', '999', '720'], c: 0, e: '10 × 10 × 10 = 1.000.' },
          { t: 'vf', p: '0! = 1.', c: true, e: 'É uma convenção que mantém as fórmulas consistentes.' },
          { t: 'mc', p: 'Quantos anagramas tem a palavra AMOR?', o: ['24', '4', '16', '12'], c: 0, e: '4 letras diferentes: 4! = 24.' }
        ] },
      { id: 'mat-6-2', titulo: 'Probabilidade',
        cartoes: [
          '<b>Probabilidade</b> = casos favoráveis ÷ casos possíveis. Num dado, a chance de sair 6 é <b>1/6</b>.',
          'Para eventos <b>independentes</b>, multiplique: duas caras em duas moedas = 1/2 × 1/2 = <b>1/4</b>. A chance de algo <b>não</b> acontecer é 1 menos a chance de acontecer.',
          'Cuidado com a <b>falácia do apostador</b>: depois de 5 caras seguidas, a próxima moeda continua com 1/2 de chance. A moeda não tem memória.'
        ],
        questoes: [
          { t: 'mc', p: 'Num dado, qual a chance de sair um número par?', o: ['1/2', '1/3', '1/6', '2/3'], c: 0, e: '3 pares (2, 4, 6) em 6 faces.' },
          { t: 'mc', p: 'Jogando duas moedas, qual a chance de dar duas caras?', o: ['1/4', '1/2', '1/3', '2/4'], c: 0, e: '1/2 × 1/2 = 1/4.' },
          { t: 'mc', p: 'Num baralho de 52 cartas, qual a chance de tirar uma carta de copas?', o: ['1/4', '1/13', '1/52', '1/2'], c: 0, e: '13 cartas de copas em 52.' },
          { t: 'vf', p: 'Depois de 5 caras seguidas, a chance de dar coroa na próxima jogada é maior que 1/2.', c: false, e: 'Continua 1/2. É a falácia do apostador.' },
          { t: 'mc', p: 'Num dado, qual a chance de NÃO sair 6?', o: ['5/6', '1/6', '1/2', '6/5'], c: 0, e: '1 − 1/6 = 5/6.' }
        ] },
      { id: 'mat-6-3', titulo: 'Média, mediana e moda',
        cartoes: [
          '<b>Média</b>: some tudo e divida pela quantidade. <b>Mediana</b>: o valor do meio, com os dados em ordem. <b>Moda</b>: o valor que mais se repete.',
          'Nos dados 2, 3, 3, 5, 7: média = 20 ÷ 5 = <b>4</b>; mediana = <b>3</b>; moda = <b>3</b>.',
          'A média é sensível a valores extremos: se um bilionário entra num bar, a renda média dispara, mas a mediana quase não muda. A <b>amplitude</b> é o maior valor menos o menor.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a média de 2, 4 e 6?', o: ['4', '6', '12', '3'], c: 0, e: '(2 + 4 + 6) ÷ 3 = 4.' },
          { t: 'mc', p: 'Qual a mediana de 1, 3, 8, 9, 20?', o: ['8', '9', '8,2', '3'], c: 0, e: 'É o valor do meio. A média seria 8,2.' },
          { t: 'mc', p: 'Qual a moda de 2, 2, 3, 5?', o: ['2', '3', '3,5', '5'], c: 0, e: 'O 2 aparece duas vezes.' },
          { t: 'vf', p: 'A mediana é menos afetada por valores extremos do que a média.', c: true, e: 'Por isso relatórios de renda costumam usar a mediana.' },
          { t: 'pares', p: 'Associe as medidas', pares: [['Média', 'Soma ÷ quantidade'], ['Mediana', 'Valor do meio'], ['Moda', 'Valor mais frequente'], ['Amplitude', 'Maior − menor']], e: 'Juntas, elas resumem um conjunto de dados.' }
        ] }
    ] }
  ]
});
