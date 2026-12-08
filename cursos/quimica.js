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
    { titulo: 'Reações químicas', licoes: [
      { id: 'qui-3-1', titulo: 'Lavoisier e as reações',
        cartoes: [
          'Numa <b>reação química</b>, <b>reagentes</b> se transformam em <b>produtos</b> com novas substâncias. Sinais típicos: mudança de cor, <b>liberação de gás</b>, de calor ou de luz, e formação de um sólido (precipitado).',
          'Já numa <b>transformação física</b> a substância continua a mesma: derreter gelo ou dissolver açúcar não criam substâncias novas.',
          '<b>Lavoisier</b> mostrou que, num sistema fechado, a massa total não muda: "<b>na natureza nada se cria, nada se perde, tudo se transforma</b>".'
        ],
        questoes: [
          { t: 'mc', p: 'Qual lei Lavoisier formulou?', o: ['A conservação da massa', 'A lei da gravitação', 'A lei de Ohm', 'A lei das proporções múltiplas'], c: 0, e: 'Ele pesava tudo com balanças de grande precisão.' },
          { t: 'mc', p: 'Qual destes é sinal de reação química?', o: ['Liberação de gás ao misturar substâncias', 'Gelo derretendo', 'Água fervendo', 'Vidro quebrando'], c: 0, e: 'Como o vinagre com bicarbonato, que solta CO₂.' },
          { t: 'mc', p: 'Num sistema fechado, 10 g de reagentes formam quantos gramas de produtos?', o: ['10 g', 'Menos de 10 g', 'Mais de 10 g', 'Depende da cor'], c: 0, e: 'A massa se conserva.' },
          { t: 'vf', p: 'Ferver água é uma reação química.', c: false, e: 'É uma mudança de estado: a água continua sendo H₂O.' },
          { t: 'pares', p: 'Química ou física?', pares: [['Ferro enferrujando', 'Transformação química'], ['Gelo derretendo', 'Transformação física'], ['Papel queimando', 'Combustão (química)'], ['Açúcar dissolvendo', 'Dissolução (física)']], e: 'Pergunte-se: surgiu uma substância nova?' }
        ] },
      { id: 'qui-3-2', titulo: 'Balanceamento',
        cartoes: [
          'Uma <b>equação química</b> precisa ter o <b>mesmo número de átomos</b> de cada elemento nos dois lados, porque átomos não somem nem aparecem.',
          'Para balancear, mude só os <b>coeficientes</b> (os números na frente), nunca os índices das fórmulas. Ex.: H₂ + O₂ → H₂O vira <b>2 H₂ + O₂ → 2 H₂O</b>.',
          'A queima do metano: <b>CH₄ + 2 O₂ → CO₂ + 2 H₂O</b>. Confira: 1 C, 4 H e 4 O de cada lado.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual o coeficiente do O₂ em: CH₄ + _ O₂ → CO₂ + 2 H₂O?', o: ['2', '1', '3', '4'], c: 0, e: 'À direita há 2 + 2 = 4 oxigênios, então são 2 O₂.' },
          { t: 'mc', p: 'Complete: N₂ + 3 H₂ → _ NH₃', o: ['2', '1', '3', '6'], c: 0, e: '2 nitrogênios e 6 hidrogênios dos dois lados.' },
          { t: 'mc', p: 'Ao balancear uma equação, o que podemos mudar?', o: ['Os coeficientes', 'Os índices das fórmulas', 'Os símbolos dos elementos', 'Qualquer coisa'], c: 0, e: 'Mudar o índice mudaria a substância: H₂O₂ não é água.' },
          { t: 'vf', p: 'Balancear uma equação garante a conservação dos átomos.', c: true, e: 'É a lei de Lavoisier escrita em fórmulas.' },
          { t: 'mc', p: 'Balanceie: _ Na + Cl₂ → 2 NaCl. Qual o coeficiente do Na?', o: ['2', '1', '4', '3'], c: 0, e: '2 Na + Cl₂ → 2 NaCl.' }
        ] },
      { id: 'qui-3-3', titulo: 'Tipos e velocidade das reações',
        cartoes: [
          'Tipos básicos: <b>síntese</b> (A + B → AB), <b>decomposição</b> (AB → A + B), simples troca e dupla troca. A <b>combustão</b> é uma reação com oxigênio que libera energia.',
          'Reações <b>exotérmicas</b> liberam calor (combustão); <b>endotérmicas</b> absorvem calor (como a bolsa de gelo instantâneo).',
          'A <b>velocidade</b> aumenta com temperatura, concentração, <b>superfície de contato</b> e <b>catalisadores</b>, que aceleram a reação sem ser consumidos. As enzimas são os catalisadores do corpo.'
        ],
        questoes: [
          { t: 'mc', p: 'A combustão é uma reação…', o: ['Exotérmica', 'Endotérmica', 'Nuclear', 'Física'], c: 0, e: 'Ela libera calor e luz.' },
          { t: 'mc', p: 'O que faz um catalisador?', o: ['Acelera a reação sem ser consumido', 'Freia a reação', 'Vira produto', 'Aumenta a massa final'], c: 0, e: 'O catalisador do carro reduz gases tóxicos do escapamento.' },
          { t: 'mc', p: 'Por que um comprimido efervescente em pó se dissolve mais rápido?', o: ['Tem maior superfície de contato', 'É mais pesado', 'Tem menos reagente', 'Fica mais frio'], c: 0, e: 'Mais área exposta significa mais choques entre as partículas.' },
          { t: 'vf', p: 'Na geladeira, os alimentos estragam mais devagar porque o frio diminui a velocidade das reações.', c: true, e: 'Menos energia, menos choques eficazes entre as moléculas.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Síntese', 'A + B → AB'], ['Decomposição', 'AB → A + B'], ['Exotérmica', 'Libera calor'], ['Endotérmica', 'Absorve calor']], e: 'A fotossíntese é endotérmica: precisa da energia da luz.' }
        ] }
    ] },
    { titulo: 'Ácidos, bases e sais', licoes: [
      { id: 'qui-4-1', titulo: 'Ácidos e bases',
        cartoes: [
          'Para <b>Arrhenius</b>, <b>ácido</b> é o que libera íons <b>H⁺</b> em água, e <b>base</b> é o que libera <b>OH⁻</b>.',
          'Ácidos têm sabor azedo: o limão tem ácido cítrico, o vinagre tem <b>ácido acético</b>, e o suco do estômago tem <b>ácido clorídrico (HCl)</b>.',
          'Bases são adstringentes e escorregadias, como o sabão. Exemplos: a <b>soda cáustica (NaOH)</b> e o leite de magnésia (Mg(OH)₂).'
        ],
        questoes: [
          { t: 'mc', p: 'Segundo Arrhenius, um ácido libera em água…', o: ['H⁺', 'OH⁻', 'Na⁺', 'Elétrons'], c: 0, e: 'Bases liberam OH⁻.' },
          { t: 'mc', p: 'Qual ácido está no vinagre?', o: ['Acético', 'Clorídrico', 'Sulfúrico', 'Cítrico'], c: 0, e: 'O vinagre tem de 4% a 6% de ácido acético.' },
          { t: 'mc', p: 'A soda cáustica (NaOH) é…', o: ['Uma base', 'Um ácido', 'Um sal', 'Um gás'], c: 0, e: 'Muito corrosiva: precisa de cuidado no manuseio.' },
          { t: 'vf', p: 'O suco gástrico contém ácido clorídrico.', c: true, e: 'Ele ajuda a digerir proteínas e a matar micróbios.' },
          { t: 'pares', p: 'Associe as fórmulas', pares: [['HCl', 'Ácido clorídrico'], ['NaOH', 'Hidróxido de sódio'], ['H₂SO₄', 'Ácido sulfúrico'], ['NaCl', 'Cloreto de sódio']], e: 'O ácido sulfúrico é o produto químico mais fabricado no mundo.' }
        ] },
      { id: 'qui-4-2', titulo: 'A escala de pH',
        cartoes: [
          'O <b>pH</b> mede a acidez numa escala que, a 25 °C, vai de 0 a 14: <b>abaixo de 7 é ácido</b>, <b>7 é neutro</b> e <b>acima de 7 é básico</b>.',
          'A escala é logarítmica: cada unidade a menos significa <b>10 vezes mais ácido</b>. pH 3 é 100 vezes mais ácido que pH 5.',
          'Referências: suco gástrico ~1–2, limão ~2, café ~5, água pura 7, <b>sangue ~7,4</b>, sabão ~10, água sanitária ~12.'
        ],
        questoes: [
          { t: 'mc', p: 'Uma solução com pH 7 é…', o: ['Neutra', 'Ácida', 'Básica', 'Salgada'], c: 0, e: 'Como a água pura a 25 °C.' },
          { t: 'mc', p: 'Quantas vezes pH 3 é mais ácido que pH 5?', o: ['100 vezes', '2 vezes', '10 vezes', '1.000 vezes'], c: 0, e: '10 × 10 = 100.' },
          { t: 'mc', p: 'O sangue humano é…', o: ['Levemente básico (~7,4)', 'Muito ácido (~2)', 'Neutro exato (7)', 'Muito básico (~12)'], c: 0, e: 'Pequenas variações já causam problemas sérios.' },
          { t: 'vf', p: 'Uma solução com pH 12 é ácida.', c: false, e: 'pH acima de 7 é básico.' },
          { t: 'pares', p: 'Associe o pH aproximado', pares: [['Limão', 'Cerca de 2'], ['Água pura', '7'], ['Sangue', 'Cerca de 7,4'], ['Água sanitária', 'Cerca de 12']], e: 'Quanto mais longe de 7, mais corrosivo.' }
        ] },
      { id: 'qui-4-3', titulo: 'Neutralização e indicadores',
        cartoes: [
          'Na <b>neutralização</b>, ácido + base → <b>sal + água</b>: HCl + NaOH → NaCl + H₂O. Os <b>antiácidos</b> neutralizam o excesso de ácido do estômago.',
          '<b>Indicadores</b> mudam de cor conforme o pH. A <b>fenolftaleína</b> fica incolor em ácido e <b>rosa em base</b>. O <b>papel de tornassol azul fica vermelho</b> em ácido. Até o suco de repolho roxo funciona.',
          'A <b>chuva ácida</b> se forma quando óxidos de enxofre e de nitrogênio, liberados pela queima de combustíveis, reagem com a água do ar.'
        ],
        questoes: [
          { t: 'mc', p: 'O que forma a reação entre um ácido e uma base?', o: ['Sal e água', 'Só água', 'Gás e metal', 'Outro ácido'], c: 0, e: 'É a neutralização.' },
          { t: 'mc', p: 'Que cor a fenolftaleína fica em meio básico?', o: ['Rosa', 'Azul', 'Amarela', 'Incolor'], c: 0, e: 'Em meio ácido, ela fica incolor.' },
          { t: 'mc', p: 'Para que serve um antiácido?', o: ['Neutralizar o excesso de ácido do estômago', 'Aumentar a acidez', 'Matar bactérias', 'Substituir a saliva'], c: 0, e: 'Geralmente contém bases fracas, como bicarbonato.' },
          { t: 'vf', p: 'A chuva ácida é causada principalmente por óxidos de enxofre e de nitrogênio.', c: true, e: 'Ela corrói monumentos e prejudica florestas e lagos.' },
          { t: 'mc', p: 'O papel de tornassol azul, em meio ácido, fica…', o: ['Vermelho', 'Verde', 'Roxo', 'Continua azul'], c: 0, e: 'O tornassol vermelho fica azul em meio básico.' }
        ] }
    ] },
    { titulo: 'Estequiometria', licoes: [
      { id: 'qui-5-1', titulo: 'Mol e massa molar',
        cartoes: [
          'Átomos são pequenos demais para contar um a um, então os químicos usam o <b>mol</b>: <b>6,02 × 10²³</b> partículas (a <b>constante de Avogadro</b>). É como uma "dúzia" gigante.',
          'A <b>massa molar</b> é a massa de 1 mol, em g/mol. Use H = 1, C = 12, O = 16, Na = 23, Cl = 35,5.',
          'Água: H₂O = 2 · 1 + 16 = <b>18 g/mol</b>. Gás carbônico: CO₂ = 12 + 2 · 16 = <b>44 g/mol</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a massa molar da água (H₂O)?', o: ['18 g/mol', '16 g/mol', '10 g/mol', '34 g/mol'], c: 0, e: '2 × 1 + 16 = 18.' },
          { t: 'mc', p: 'Qual a massa molar do CO₂?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0, e: '12 + 2 × 16 = 44.' },
          { t: 'mc', p: 'Quantas partículas há em 1 mol?', o: ['6,02 × 10²³', '1.000', '6,02 × 10²', '100'], c: 0, e: 'É a constante de Avogadro.' },
          { t: 'vf', p: '1 mol de qualquer substância tem sempre a mesma massa.', c: false, e: 'Tem o mesmo número de partículas, mas massas diferentes.' },
          { t: 'mc', p: '36 g de água correspondem a quantos mols?', o: ['2 mol', '1 mol', '36 mol', '0,5 mol'], c: 0, e: '36 ÷ 18 = 2 mol.' }
        ] },
      { id: 'qui-5-2', titulo: 'Cálculos com reações',
        cartoes: [
          'Os <b>coeficientes</b> de uma equação balanceada dão a <b>proporção em mol</b>. Em 2 H₂ + O₂ → 2 H₂O: 2 mol de H₂ reagem com 1 mol de O₂ e formam 2 mol de água.',
          'Em massa: 4 g de H₂ + 32 g de O₂ → 36 g de H₂O. A massa se conserva.',
          'Na queima do metano (CH₄ + 2 O₂ → CO₂ + 2 H₂O), 16 g de metano (1 mol) produzem 44 g de CO₂ (1 mol).'
        ],
        questoes: [
          { t: 'mc', p: 'Em 2 H₂ + O₂ → 2 H₂O, 2 mol de H₂ produzem quantos mol de água?', o: ['2 mol', '1 mol', '4 mol', '3 mol'], c: 0, e: 'Proporção 2 : 2.' },
          { t: 'mc', p: 'Queimando 16 g de CH₄, quantos gramas de CO₂ se formam?', o: ['44 g', '16 g', '32 g', '88 g'], c: 0, e: '1 mol de CH₄ gera 1 mol de CO₂, que tem 44 g.' },
          { t: 'mc', p: 'Em 2 H₂ + O₂ → 2 H₂O, 1 mol de O₂ reage com quantos mol de H₂?', o: ['2 mol', '1 mol', '0,5 mol', '4 mol'], c: 0, e: 'Proporção 2 : 1.' },
          { t: 'vf', p: 'Os coeficientes de uma equação balanceada indicam a proporção em mol.', c: true, e: 'Essa é a base de toda a estequiometria.' },
          { t: 'mc', p: 'Para formar 4 mol de água (2 H₂ + O₂ → 2 H₂O), quantos mol de O₂ são necessários?', o: ['2 mol', '4 mol', '1 mol', '8 mol'], c: 0, e: 'O₂ : H₂O = 1 : 2.' }
        ] },
      { id: 'qui-5-3', titulo: 'Soluções e concentração',
        cartoes: [
          'Uma <b>solução</b> é uma mistura homogênea de <b>soluto</b> (o que é dissolvido) e <b>solvente</b> (o que dissolve). A água é chamada de solvente universal.',
          '<b>Concentração comum</b> = massa do soluto ÷ volume da solução, em g/L. O <b>soro fisiológico</b> tem 0,9% de NaCl: 9 g por litro.',
          '<b>Diluir</b> é acrescentar solvente, o que diminui a concentração. Uma solução <b>saturada</b> não consegue dissolver mais soluto naquela temperatura.'
        ],
        questoes: [
          { t: 'mc', p: '20 g de açúcar foram dissolvidos em 0,5 L de solução. Qual a concentração?', o: ['40 g/L', '10 g/L', '20 g/L', '100 g/L'], c: 0, e: '20 ÷ 0,5 = 40 g/L.' },
          { t: 'mc', p: 'Qual a concentração de NaCl no soro fisiológico?', o: ['0,9%', '9%', '90%', '0,09%'], c: 0, e: 'É parecida com a concentração de sal do nosso sangue.' },
          { t: 'mc', p: 'O que acontece ao acrescentar água a uma solução?', o: ['A concentração diminui', 'A concentração aumenta', 'A massa do soluto aumenta', 'Nada muda'], c: 0, e: 'O soluto fica mais "espalhado".' },
          { t: 'vf', p: 'No café adoçado, o açúcar é o soluto.', c: true, e: 'A água do café é o solvente.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Soluto', 'O que é dissolvido'], ['Solvente', 'O que dissolve'], ['Diluir', 'Acrescentar solvente'], ['Saturada', 'Não dissolve mais soluto']], e: 'Com mais calor, em geral, dá para dissolver mais.' }
        ] }
    ] },
    { titulo: 'Química orgânica', licoes: [
      { id: 'qui-6-1', titulo: 'O carbono',
        cartoes: [
          'A <b>química orgânica</b> estuda os compostos de <b>carbono</b>. O carbono faz <b>4 ligações</b> e forma cadeias longas, anéis e ramificações: por isso existem milhões de compostos orgânicos.',
          'Até 1828, achava-se que só seres vivos produziam esses compostos (o vitalismo). Então <b>Wöhler</b> sintetizou a <b>ureia</b> em laboratório.',
          'O carbono puro tem formas diferentes, os <b>alótropos</b>: o <b>diamante</b>, duríssimo; o <b>grafite</b>, macio, usado no lápis; e o <b>grafeno</b>, uma camada de um átomo de espessura.'
        ],
        questoes: [
          { t: 'mc', p: 'Quantas ligações o carbono costuma fazer?', o: ['4', '2', '1', '6'], c: 0, e: 'Ele é tetravalente.' },
          { t: 'mc', p: 'Qual composto Wöhler sintetizou em 1828?', o: ['Ureia', 'Glicose', 'Etanol', 'Metano'], c: 0, e: 'Foi o golpe decisivo no vitalismo.' },
          { t: 'mc', p: 'Diamante e grafite são…', o: ['Alótropos do carbono', 'Metais', 'Isótopos do oxigênio', 'Compostos iônicos'], c: 0, e: 'Mesmo elemento, átomos organizados de formas diferentes.' },
          { t: 'vf', p: 'Compostos orgânicos só podem ser produzidos por seres vivos.', c: false, e: 'Hoje a indústria fabrica milhões deles, de remédios a plásticos.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Diamante', 'Material muito duro'], ['Grafite', 'Ponta do lápis'], ['Grafeno', 'Camada de um átomo'], ['Ureia', 'Síntese de Wöhler']], e: 'O grafeno rendeu o Nobel de Física de 2010.' }
        ] },
      { id: 'qui-6-2', titulo: 'Hidrocarbonetos e combustíveis',
        cartoes: [
          '<b>Hidrocarbonetos</b> são formados só por <b>carbono e hidrogênio</b>. O <b>metano</b> (CH₄) é o gás natural; propano e butano formam o <b>GLP</b>, o gás de cozinha; o octano é um dos componentes da gasolina.',
          'O <b>petróleo</b> é uma mistura de hidrocarbonetos, separada nas refinarias por <b>destilação fracionada</b>, aproveitando os diferentes pontos de ebulição.',
          'O <b>etanol</b> (C₂H₅OH), feito da cana-de-açúcar no Brasil, não é hidrocarboneto, porque tem oxigênio. O <b>Proálcool</b>, de 1975, impulsionou seu uso como combustível.'
        ],
        questoes: [
          { t: 'mc', p: 'Do que é feito o gás de cozinha (GLP)?', o: ['Propano e butano', 'Metano puro', 'Hidrogênio', 'Etanol'], c: 0, e: 'GLP quer dizer gás liquefeito de petróleo.' },
          { t: 'mc', p: 'Como o petróleo é separado nas refinarias?', o: ['Destilação fracionada', 'Filtração', 'Decantação simples', 'Imantação'], c: 0, e: 'Cada fração evapora numa faixa de temperatura.' },
          { t: 'mc', p: 'Qual a fórmula do metano?', o: ['CH₄', 'C₂H₆', 'CO₂', 'C₈H₁₈'], c: 0, e: 'C₈H₁₈ é o octano.' },
          { t: 'vf', p: 'O etanol é um hidrocarboneto.', c: false, e: 'Ele tem oxigênio: é um álcool.' },
          { t: 'pares', p: 'Associe cada combustível', pares: [['Metano', 'Gás natural'], ['GLP', 'Gás de cozinha'], ['Octano', 'Gasolina'], ['Etanol', 'Combustível da cana']], e: 'O biogás de aterros e esgotos também é metano.' }
        ] },
      { id: 'qui-6-3', titulo: 'As moléculas da vida',
        cartoes: [
          '<b>Carboidratos</b> dão energia e estrutura: glicose (C₆H₁₂O₆), amido e <b>celulose</b>. <b>Lipídios</b> (gorduras e óleos) guardam energia e formam as membranas.',
          '<b>Proteínas</b> são cadeias de <b>aminoácidos</b> (são 20 tipos). Elas formam músculos, cabelo (queratina) e as <b>enzimas</b>, que catalisam as reações do corpo.',
          'Os <b>ácidos nucleicos</b> (DNA e RNA) guardam a informação genética. E muitos materiais do dia a dia são <b>polímeros</b> orgânicos, como os plásticos.'
        ],
        questoes: [
          { t: 'mc', p: 'A glicose é um…', o: ['Carboidrato', 'Lipídio', 'Aminoácido', 'Ácido nucleico'], c: 0, e: 'É o principal combustível das células.' },
          { t: 'mc', p: 'As proteínas são formadas por…', o: ['Aminoácidos', 'Glicose', 'Ácidos graxos', 'Nucleotídeos'], c: 0, e: 'A ordem dos aminoácidos é ditada pelo DNA.' },
          { t: 'mc', p: 'As enzimas são…', o: ['Proteínas catalisadoras', 'Gorduras de reserva', 'Açúcares simples', 'Minerais'], c: 0, e: 'Sem elas, muitas reações do corpo seriam lentas demais.' },
          { t: 'vf', p: 'A celulose é um carboidrato.', c: true, e: 'É o composto orgânico mais abundante da Terra.' },
          { t: 'pares', p: 'Associe cada molécula ao grupo', pares: [['Glicose', 'Carboidrato'], ['Óleo de soja', 'Lipídio'], ['Queratina', 'Proteína'], ['DNA', 'Ácido nucleico']], e: 'Biologia e química se encontram aqui.' }
        ] }
    ] }
  ]
});
