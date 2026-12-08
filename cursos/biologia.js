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
    { titulo: 'Genética', licoes: [
      { id: 'bio-2-1', titulo: 'DNA e RNA',
        cartoes: [
          'O <b>DNA</b> tem forma de <b>dupla-hélice</b>, descrita em 1953 por <b>Watson e Crick</b>, com base em imagens de raios X obtidas por <b>Rosalind Franklin</b>.',
          'Ele é formado por quatro bases: <b>adenina (A)</b>, <b>timina (T)</b>, <b>citosina (C)</b> e <b>guanina (G)</b>. Elas se pareiam sempre do mesmo jeito: <b>A com T</b> e <b>C com G</b>.',
          'O <b>RNA</b> normalmente tem uma fita só, usa o açúcar <b>ribose</b> (o DNA usa desoxirribose) e troca a timina pela <b>uracila (U)</b>. Um <b>gene</b> é um trecho de DNA com a receita de uma proteína ou de um RNA.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a forma da molécula de DNA?', o: ['Dupla-hélice', 'Fita simples reta', 'Esfera', 'Anel'], c: 0, e: 'Duas fitas enroladas, como uma escada em espiral.' },
          { t: 'mc', p: 'No DNA, a adenina (A) se pareia com…', o: ['Timina (T)', 'Guanina (G)', 'Citosina (C)', 'Uracila (U)'], c: 0, e: 'A–T e C–G. No RNA, a adenina se pareia com a uracila.' },
          { t: 'mc', p: 'Qual base aparece no RNA no lugar da timina?', o: ['Uracila', 'Adenina', 'Guanina', 'Citosina'], c: 0, e: 'Por isso o RNA usa A, U, C e G.' },
          { t: 'vf', p: 'Rosalind Franklin produziu imagens de raios X essenciais para descobrir a estrutura do DNA.', c: true, e: 'A famosa "Foto 51" mostrava o padrão em X típico de uma hélice.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Adenina', 'Pareia com timina'], ['Citosina', 'Pareia com guanina'], ['Uracila', 'Base exclusiva do RNA'], ['Desoxirribose', 'Açúcar do DNA']], e: 'DNA = ácido desoxirribonucleico; RNA = ácido ribonucleico.' }
        ] },
      { id: 'bio-2-2', titulo: 'Do gene à proteína',
        cartoes: [
          'Antes de uma célula se dividir, o DNA se copia: é a <b>replicação</b>. Para usar um gene, a célula faz uma cópia dele em RNA: é a <b>transcrição</b>, que nos eucariontes acontece no núcleo.',
          'O <b>RNA mensageiro</b> vai até os <b>ribossomos</b>, onde é lido e vira proteína: é a <b>tradução</b>.',
          'O RNA é lido de três em três bases. Cada trinca, o <b>códon</b>, indica um aminoácido. Esse <b>código genético</b> é quase o mesmo em todos os seres vivos.'
        ],
        questoes: [
          { t: 'mc', p: 'O que a transcrição produz?', o: ['RNA a partir do DNA', 'DNA a partir do DNA', 'Proteína a partir do RNA', 'Açúcar a partir da luz'], c: 0, e: 'Transcrever é copiar a mesma "língua" de ácidos nucleicos, de DNA para RNA.' },
          { t: 'mc', p: 'Onde acontece a tradução?', o: ['Nos ribossomos', 'No núcleo', 'Nas mitocôndrias', 'Na parede celular'], c: 0, e: 'Os ribossomos unem os aminoácidos na ordem ditada pelo RNA mensageiro.' },
          { t: 'mc', p: 'Quantas bases formam um códon?', o: ['3', '2', '4', '1'], c: 0, e: 'Com 4 bases em trincas há 64 combinações para 20 aminoácidos.' },
          { t: 'vf', p: 'O código genético é praticamente o mesmo em quase todos os seres vivos.', c: true, e: 'É uma das fortes evidências de que toda a vida tem uma origem comum.' },
          { t: 'pares', p: 'Associe cada processo ao que ele faz', pares: [['Replicação', 'DNA copia DNA'], ['Transcrição', 'DNA vira RNA'], ['Tradução', 'RNA vira proteína'], ['Códon', 'Trinca de bases']], e: 'É o "dogma central" da biologia molecular.' }
        ] },
      { id: 'bio-2-3', titulo: 'As leis de Mendel',
        cartoes: [
          '<b>Gregor Mendel</b>, um monge, cruzou <b>ervilhas</b> por anos e publicou seus resultados em 1866. Ele percebeu que as características passam de geração em geração por "fatores", que hoje chamamos de <b>genes</b>.',
          'Cada gene vem em versões, os <b>alelos</b>. O <b>dominante</b> (A) se manifesta mesmo com uma cópia; o <b>recessivo</b> (a) só aparece em dose dupla (aa). <b>Homozigoto</b>: alelos iguais (AA, aa). <b>Heterozigoto</b>: diferentes (Aa).',
          'Cruzando <b>Aa × Aa</b>, os filhos saem na proporção 1 AA : 2 Aa : 1 aa. Como AA e Aa têm a mesma aparência, a proporção do <b>fenótipo</b> (o que se observa) é <b>3 : 1</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Que planta Mendel estudou?', o: ['Ervilha', 'Milho', 'Trigo', 'Feijão'], c: 0, e: 'Ervilhas crescem rápido e têm características fáceis de distinguir, como cor e textura.' },
          { t: 'mc', p: 'No cruzamento Aa × Aa, qual a proporção de fenótipos?', o: ['3 : 1', '1 : 1', '1 : 2 : 1', '4 : 0'], c: 0, e: '1 : 2 : 1 é a proporção de genótipos (AA, Aa, aa).' },
          { t: 'mc', p: 'Um indivíduo Aa é…', o: ['Heterozigoto', 'Homozigoto dominante', 'Homozigoto recessivo', 'Mutante'], c: 0, e: 'Hetero = diferentes.' },
          { t: 'vf', p: 'Fenótipo é a característica que se observa no organismo.', c: true, e: 'Genótipo é o conjunto de alelos; fenótipo é o resultado visível dele com o ambiente.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Genótipo', 'Conjunto de alelos'], ['Fenótipo', 'Característica observável'], ['Homozigoto', 'Alelos iguais'], ['Heterozigoto', 'Alelos diferentes']], e: 'Exemplo: genótipo Aa, fenótipo "ervilha amarela".' }
        ] }
    ] },
    { titulo: 'Evolução', licoes: [], topicos: ['Darwin e a seleção natural', 'Especiação', 'Evidências da evolução'] },
    { titulo: 'Ecologia', licoes: [], topicos: ['Cadeias alimentares', 'Ciclos da matéria', 'Biomas do Brasil'] },
    { titulo: 'Corpo humano', licoes: [], topicos: ['Sistemas digestório e circulatório', 'Sistema nervoso', 'Imunidade'] },
    { titulo: 'Diversidade da vida', licoes: [], topicos: ['Classificação dos seres vivos', 'Plantas', 'Animais'] }
  ]
});
