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
    { titulo: 'Álgebra e equações', licoes: [], topicos: ['Expressões algébricas', 'Equações do 1º grau', 'Equações do 2º grau'] },
    { titulo: 'Geometria plana', licoes: [], topicos: ['Ângulos e triângulos', 'Teorema de Pitágoras', 'Áreas e perímetros'] },
    { titulo: 'Funções', licoes: [], topicos: ['O que é uma função', 'Função afim', 'Função quadrática e exponencial'] },
    { titulo: 'Trigonometria', licoes: [], topicos: ['Seno, cosseno e tangente', 'Círculo trigonométrico'] },
    { titulo: 'Probabilidade e estatística', licoes: [], topicos: ['Contagem', 'Probabilidade', 'Média, mediana e moda'] }
  ]
});
