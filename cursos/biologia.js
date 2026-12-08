(window.CURSOS = window.CURSOS || []).push({
  id: 'biologia', nome: 'Biologia', cor: '#1f9d55', icone: 'celula',
  descricao: 'O estudo da vida: da célula ao ecossistema, passando pela genética, pela evolução e pelo corpo humano.',
  unidades: [
    { titulo: 'A vida e a célula', licoes: [
      { id: 'bio-1-1', titulo: 'O que é vida?',
        cartoes: [
          'Seres vivos compartilham características: são formados por <b>células</b>, têm <b>metabolismo</b> (reações químicas para obter energia e construir matéria), <b>reproduzem-se</b>, <b>respondem a estímulos</b> e <b>evoluem</b>.',
          'A <b>teoria celular</b> diz: todo ser vivo é formado por células, a célula é a unidade básica da vida e toda célula vem de outra célula.',
          'Os <b>vírus</b> são um caso-limite: não têm células e só se multiplicam dentro de uma célula hospedeira. Por isso muitos biólogos não os consideram seres vivos.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a unidade básica da vida?', o: ['A célula', 'O átomo', 'O órgão', 'A molécula de DNA'], c: 0, e: 'Átomos e moléculas não estão vivos sozinhos; a célula é o menor nível com vida.' },
          { t: 'vf', p: 'Os vírus são formados por células.', c: false, e: 'Vírus são acelulares: material genético envolto por uma cápsula de proteína.' },
          { t: 'mc', p: 'Como se chama o conjunto de reações químicas de um organismo?', o: ['Metabolismo', 'Homeostase', 'Mitose', 'Osmose'], c: 0, e: 'Homeostase é a manutenção do equilíbrio interno; mitose é uma divisão celular.' },
          { t: 'mc', p: 'Quem observou e nomeou as "células" em 1665, olhando cortiça ao microscópio?', o: ['Robert Hooke', 'Charles Darwin', 'Gregor Mendel', 'Louis Pasteur'], c: 0, e: 'Hooke achou que os compartimentos pareciam pequenas celas (cellula, em latim).' },
          { t: 'mc', p: 'Segundo a teoria celular, de onde vem uma célula?', o: ['De outra célula', 'Da matéria sem vida', 'Do ar', 'Do DNA solto no ambiente'], c: 0, e: 'Omnis cellula e cellula: toda célula vem de uma célula (Virchow, 1855).' }
        ] },
      { id: 'bio-1-2', titulo: 'Procariontes e eucariontes',
        cartoes: [
          '<b>Procariontes</b> não têm núcleo: o DNA fica numa região do citoplasma chamada <b>nucleoide</b>. São as <b>bactérias</b> e as <b>arqueias</b>.',
          '<b>Eucariontes</b> têm o DNA dentro de um <b>núcleo envolto por membrana</b> e várias <b>organelas</b>. São os animais, as plantas, os fungos e os protistas.',
          'Toda célula, de qualquer tipo, tem <b>membrana plasmática</b>, <b>citoplasma</b>, <b>ribossomos</b> e <b>material genético</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Bactérias são células…', o: ['Procariontes', 'Eucariontes', 'Sem material genético', 'Vegetais'], c: 0, e: 'Pro = antes; karyon = núcleo. Elas não têm núcleo delimitado.' },
          { t: 'mc', p: 'O que caracteriza uma célula eucarionte?', o: ['Núcleo envolto por membrana', 'Ausência de DNA', 'Ausência de ribossomos', 'Parede de celulose sempre'], c: 0, e: 'Eu = verdadeiro; karyon = núcleo.' },
          { t: 'vf', p: 'Os fungos são eucariontes.', c: true, e: 'Cogumelos, bolores e leveduras têm células com núcleo.' },
          { t: 'mc', p: 'Qual estrutura está presente em TODAS as células?', o: ['Membrana plasmática', 'Núcleo', 'Cloroplasto', 'Parede celular'], c: 0, e: 'Núcleo falta nos procariontes; cloroplasto e parede não existem em células animais.' },
          { t: 'mc', p: 'Onde fica o DNA de uma bactéria?', o: ['No nucleoide, no citoplasma', 'Dentro do núcleo', 'Na mitocôndria', 'Na parede celular'], c: 0, e: 'Bactérias também podem ter pequenos DNAs circulares extras, os plasmídeos.' }
        ] },
      { id: 'bio-1-3', titulo: 'As organelas',
        cartoes: [
          '<b>Mitocôndria</b>: faz a respiração celular e produz <b>ATP</b>, a "moeda de energia" da célula. <b>Cloroplasto</b>: faz <b>fotossíntese</b> em plantas e algas.',
          '<b>Ribossomo</b>: fabrica proteínas. <b>Retículo endoplasmático</b>: produz e transporta substâncias. <b>Complexo golgiense</b>: modifica, empacota e envia.',
          '<b>Lisossomo</b>: faz a digestão dentro da célula. Células vegetais têm ainda <b>parede de celulose</b> e um grande <b>vacúolo</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual organela é conhecida como a "usina de energia" da célula?', o: ['Mitocôndria', 'Lisossomo', 'Ribossomo', 'Complexo golgiense'], c: 0, e: 'Na respiração celular ela usa glicose e oxigênio para produzir ATP.' },
          { t: 'mc', p: 'Onde ocorre a fotossíntese?', o: ['No cloroplasto', 'Na mitocôndria', 'No núcleo', 'No lisossomo'], c: 0, e: 'O cloroplasto tem clorofila, que capta a luz.' },
          { t: 'mc', p: 'Qual estrutura fabrica as proteínas?', o: ['Ribossomo', 'Vacúolo', 'Centríolo', 'Parede celular'], c: 0, e: 'Ele lê o RNA mensageiro e une aminoácidos na ordem certa.' },
          { t: 'vf', p: 'Células animais têm parede celular de celulose.', c: false, e: 'A parede de celulose é típica das plantas. Células animais têm só a membrana.' },
          { t: 'mc', p: 'Qual organela faz a digestão intracelular?', o: ['Lisossomo', 'Cloroplasto', 'Ribossomo', 'Mitocôndria'], c: 0, e: 'Ela contém enzimas digestivas que quebram partículas e organelas velhas.' }
        ] }
    ] },
    { titulo: 'Genética', licoes: [], topicos: ['DNA e RNA', 'Leis de Mendel', 'Mutações'] },
    { titulo: 'Evolução', licoes: [], topicos: ['Darwin e a seleção natural', 'Especiação', 'Evidências da evolução'] },
    { titulo: 'Ecologia', licoes: [], topicos: ['Cadeias alimentares', 'Ciclos da matéria', 'Biomas do Brasil'] },
    { titulo: 'Corpo humano', licoes: [], topicos: ['Sistemas digestório e circulatório', 'Sistema nervoso', 'Imunidade'] },
    { titulo: 'Diversidade da vida', licoes: [], topicos: ['Classificação dos seres vivos', 'Plantas', 'Animais'] }
  ]
});
