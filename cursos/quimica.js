(window.CURSOS = window.CURSOS || []).push({
  id: 'quimica', nome: 'Química', cor: '#0a9a9a', icone: 'frasco',
  descricao: 'Do que tudo é feito e como as substâncias se transformam: átomos, ligações, reações e a química da vida.',
  unidades: [
    { titulo: 'Matéria e átomo', licoes: [
      { id: 'qui-1-1', titulo: 'Estados da matéria',
        cartoes: [
          'Os três estados mais comuns são <b>sólido</b> (forma e volume definidos), <b>líquido</b> (volume definido, forma do recipiente) e <b>gasoso</b> (sem forma nem volume fixos).',
          'Mudanças de estado: <b>fusão</b> (sólido → líquido), <b>solidificação</b> (líquido → sólido), <b>vaporização</b> (líquido → gás), <b>condensação</b> (gás → líquido) e <b>sublimação</b> (sólido → gás direto).',
          'A água ferve a <b>100 °C ao nível do mar</b>. Em lugares altos, a pressão do ar é menor e ela ferve a temperaturas mais baixas.'
        ],
        questoes: [
          { t: 'mc', p: 'Como se chama a passagem do sólido para o líquido?', o: ['Fusão', 'Solidificação', 'Condensação', 'Sublimação'], c: 0, e: 'O gelo derretendo é uma fusão.' },
          { t: 'mc', p: 'O gelo seco (CO₂ sólido) vira gás sem passar pelo líquido. Isso é…', o: ['Sublimação', 'Fusão', 'Vaporização', 'Condensação'], c: 0, e: 'Sublimação é a passagem direta entre sólido e gás.' },
          { t: 'mc', p: 'Gotas se formam num copo gelado. Que mudança é essa?', o: ['Condensação', 'Evaporação', 'Fusão', 'Sublimação'], c: 0, e: 'O vapor de água do ar esfria e vira líquido.' },
          { t: 'vf', p: 'A água ferve a 100 °C em qualquer altitude.', c: false, e: 'Só ao nível do mar. Em La Paz, por exemplo, ferve perto de 87 °C.' },
          { t: 'mc', p: 'Qual estado tem forma e volume definidos?', o: ['Sólido', 'Líquido', 'Gasoso', 'Nenhum'], c: 0, e: 'Nos sólidos as partículas ficam presas em posições quase fixas.' }
        ] },
      { id: 'qui-1-2', titulo: 'O átomo',
        cartoes: [
          'O átomo tem um <b>núcleo</b> com <b>prótons</b> (carga +) e <b>nêutrons</b> (sem carga), e uma <b>eletrosfera</b> com <b>elétrons</b> (carga −).',
          'O <b>número atômico (Z)</b> é o número de prótons e define o elemento. O <b>número de massa (A)</b> é a soma de prótons e nêutrons: <b>A = Z + n</b>.',
          'Num átomo <b>neutro</b>, o número de elétrons é igual ao de prótons. Se ganha ou perde elétrons, vira um <b>íon</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual partícula tem carga negativa?', o: ['Elétron', 'Próton', 'Nêutron', 'Núcleo'], c: 0, e: 'Prótons são positivos e nêutrons não têm carga.' },
          { t: 'mc', p: 'O número atômico (Z) indica…', o: ['O número de prótons', 'O número de nêutrons', 'A massa do átomo', 'O número de camadas'], c: 0, e: 'Todo átomo com 6 prótons é carbono, por exemplo.' },
          { t: 'mc', p: 'Um átomo tem 6 prótons e 6 nêutrons. Qual seu número de massa?', o: ['12', '6', '18', '0'], c: 0, e: 'A = 6 + 6 = 12. É o carbono-12.' },
          { t: 'vf', p: 'Nêutrons têm carga positiva.', c: false, e: 'Nêutrons são neutros; quem tem carga positiva é o próton.' },
          { t: 'mc', p: 'Um átomo neutro tem Z = 8. Quantos elétrons ele tem?', o: ['8', '16', '4', '0'], c: 0, e: 'Neutro: elétrons = prótons = 8. É o oxigênio.' }
        ] },
      { id: 'qui-1-3', titulo: 'A tabela periódica',
        cartoes: [
          '<b>Mendeleev</b> organizou a primeira grande tabela em 1869. A tabela moderna ordena os elementos pelo <b>número atômico</b>.',
          'As linhas horizontais são os <b>períodos</b>; as colunas são os <b>grupos</b> (ou famílias), com propriedades parecidas. O <b>grupo 1</b> (metais alcalinos) é muito reativo; o <b>grupo 18</b> (gases nobres) quase não reage.',
          'Alguns símbolos vêm do latim: <b>Au</b> (ouro, <i>aurum</i>), <b>Ag</b> (prata, <i>argentum</i>), <b>Na</b> (sódio, <i>natrium</i>), <b>Fe</b> (ferro, <i>ferrum</i>).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual o símbolo do ouro?', o: ['Au', 'Ag', 'Go', 'O'], c: 0, e: 'Vem do latim aurum. Ag é a prata e O é o oxigênio.' },
          { t: 'mc', p: 'Qual o símbolo do sódio?', o: ['Na', 'S', 'So', 'Sd'], c: 0, e: 'Do latim natrium. S é o enxofre.' },
          { t: 'mc', p: 'Em que grupo estão os gases nobres?', o: ['Grupo 18', 'Grupo 1', 'Grupo 2', 'Grupo 17'], c: 0, e: 'Hélio, neônio, argônio… O grupo 17 é o dos halogênios.' },
          { t: 'vf', p: 'As linhas horizontais da tabela periódica se chamam grupos.', c: false, e: 'Linhas são períodos; colunas são grupos.' },
          { t: 'mc', p: 'Qual gás é o mais abundante na atmosfera da Terra?', o: ['Nitrogênio', 'Oxigênio', 'Gás carbônico', 'Argônio'], c: 0, e: 'Cerca de 78% do ar é nitrogênio (N₂) e 21% é oxigênio.' }
        ] }
    ] },
    { titulo: 'Ligações químicas', licoes: [
      { id: 'qui-2-1', titulo: 'Octeto e ligação iônica',
        cartoes: [
          'Pela <b>regra do octeto</b>, muitos átomos ficam estáveis com <b>8 elétrons na última camada</b>, como os gases nobres. Para isso, eles perdem, ganham ou compartilham elétrons.',
          'Na <b>ligação iônica</b>, um <b>metal doa</b> elétrons e um <b>ametal recebe</b>. Formam-se íons: o <b>cátion</b> (positivo) e o <b>ânion</b> (negativo), que se atraem.',
          'O sal de cozinha é <b>NaCl</b>: o sódio perde 1 elétron (Na⁺) e o cloro ganha 1 (Cl⁻). Compostos iônicos derretem a altas temperaturas e só conduzem eletricidade <b>fundidos ou dissolvidos</b> em água.'
        ],
        questoes: [
          { t: 'mc', p: 'O que diz a regra do octeto?', o: ['Átomos ficam estáveis com 8 elétrons na última camada', 'Todo átomo tem 8 prótons', 'Moléculas têm sempre 8 átomos', 'Há 8 grupos na tabela periódica'], c: 0, e: 'O hidrogênio é exceção: fica estável com 2.' },
          { t: 'mc', p: 'Que tipo de ligação existe no NaCl?', o: ['Iônica', 'Covalente', 'Metálica', 'De hidrogênio'], c: 0, e: 'Metal (Na) com ametal (Cl), com transferência de elétron.' },
          { t: 'mc', p: 'Ao perder 1 elétron, o sódio vira…', o: ['Na⁺, um cátion', 'Na⁻, um ânion', 'Um átomo neutro', 'Um gás nobre'], c: 0, e: 'Perde carga negativa, fica positivo.' },
          { t: 'vf', p: 'O sal de cozinha sólido conduz bem a eletricidade.', c: false, e: 'No sólido os íons estão presos. Dissolvido em água, conduz.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Cátion', 'Íon positivo'], ['Ânion', 'Íon negativo'], ['Sódio', 'Tende a perder elétron'], ['Cloro', 'Tende a ganhar elétron']], e: 'Metais tendem a perder elétrons; ametais, a ganhar.' }
        ] },
      { id: 'qui-2-2', titulo: 'Ligação covalente',
        cartoes: [
          'Na <b>ligação covalente</b>, os átomos <b>compartilham pares de elétrons</b>. Ela ocorre entre <b>ametais</b> e o hidrogênio, formando <b>moléculas</b>.',
          'Pode ser <b>simples</b> (1 par, como no H₂), <b>dupla</b> (2 pares, como no O₂) ou <b>tripla</b> (3 pares, como no N₂).',
          'A <b>água (H₂O)</b> tem duas ligações covalentes entre o oxigênio e cada hidrogênio. O <b>CO₂</b> tem duas ligações duplas.'
        ],
        questoes: [
          { t: 'mc', p: 'Que ligação une os átomos na molécula de água?', o: ['Covalente', 'Iônica', 'Metálica', 'Nenhuma'], c: 0, e: 'O e H são ametais e compartilham elétrons.' },
          { t: 'mc', p: 'A molécula de N₂ tem que tipo de ligação?', o: ['Tripla', 'Simples', 'Dupla', 'Iônica'], c: 0, e: 'É uma das ligações mais fortes; por isso o N₂ do ar quase não reage.' },
          { t: 'mc', p: 'A ligação covalente ocorre geralmente entre…', o: ['Ametais', 'Metais', 'Gases nobres', 'Metal e ametal'], c: 0, e: 'Metal com ametal costuma dar ligação iônica.' },
          { t: 'vf', p: 'Na ligação covalente, elétrons são transferidos de um átomo para outro.', c: false, e: 'Transferir é na iônica. Na covalente, eles são compartilhados.' },
          { t: 'pares', p: 'Associe cada substância à sua ligação', pares: [['H₂', 'Covalente simples'], ['O₂', 'Covalente dupla'], ['N₂', 'Covalente tripla'], ['NaCl', 'Iônica']], e: 'O número de pares compartilhados define o tipo.' }
        ] },
      { id: 'qui-2-3', titulo: 'Metais e polaridade',
        cartoes: [
          'Na <b>ligação metálica</b>, os átomos ficam num "<b>mar de elétrons</b>" livres. Por isso os metais <b>conduzem</b> eletricidade e calor e são <b>maleáveis</b>.',
          'Quando um átomo atrai mais os elétrons da ligação (é mais <b>eletronegativo</b>), a molécula pode ficar <b>polar</b>, com um lado mais negativo. O elemento mais eletronegativo é o <b>flúor</b>.',
          'A <b>água é polar</b>; o <b>óleo é apolar</b>. Vale a regra "<b>semelhante dissolve semelhante</b>": polar se mistura com polar, apolar com apolar.'
        ],
        questoes: [
          { t: 'mc', p: 'Por que os metais conduzem eletricidade?', o: ['Têm elétrons livres', 'Têm muitos nêutrons', 'São sempre líquidos', 'Não têm elétrons'], c: 0, e: 'Os elétrons do "mar" se movem com facilidade.' },
          { t: 'mc', p: 'A molécula de água é…', o: ['Polar', 'Apolar', 'Iônica', 'Metálica'], c: 0, e: 'O oxigênio puxa os elétrons e a forma angular não cancela esse efeito.' },
          { t: 'mc', p: 'Por que o óleo não se mistura com a água?', o: ['O óleo é apolar e a água é polar', 'O óleo é mais pesado', 'A água é apolar', 'Os dois são iônicos'], c: 0, e: 'O óleo flutua porque é menos denso, mas não se mistura por causa da polaridade.' },
          { t: 'vf', p: 'O flúor é o elemento mais eletronegativo da tabela.', c: true, e: 'Na escala de Pauling, vale cerca de 4,0.' },
          { t: 'pares', p: 'Associe cada substância', pares: [['Cobre', 'Ligação metálica'], ['Água', 'Molécula polar'], ['Óleo', 'Substância apolar'], ['Sal de cozinha', 'Composto iônico']], e: 'Fios elétricos são de cobre justamente pela boa condução.' }
        ] }
    ] },
    { titulo: 'Reações químicas', licoes: [], topicos: ['Equações e balanceamento', 'Tipos de reação', 'Lei de Lavoisier'] },
    { titulo: 'Ácidos, bases e sais', licoes: [], topicos: ['Escala de pH', 'Neutralização', 'Indicadores'] },
    { titulo: 'Estequiometria', licoes: [], topicos: ['Mol e massa molar', 'Cálculos de reação'] },
    { titulo: 'Química orgânica', licoes: [], topicos: ['O carbono', 'Hidrocarbonetos', 'Moléculas da vida'] }
  ]
});
