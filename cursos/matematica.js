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
    { titulo: 'Geometria plana', licoes: [], topicos: ['Ângulos e triângulos', 'Teorema de Pitágoras', 'Áreas e perímetros'] },
    { titulo: 'Funções', licoes: [], topicos: ['O que é uma função', 'Função afim', 'Função quadrática e exponencial'] },
    { titulo: 'Trigonometria', licoes: [], topicos: ['Seno, cosseno e tangente', 'Círculo trigonométrico'] },
    { titulo: 'Probabilidade e estatística', licoes: [], topicos: ['Contagem', 'Probabilidade', 'Média, mediana e moda'] }
  ]
});
