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
    { titulo: 'Evolução', licoes: [
      { id: 'bio-3-1', titulo: 'Darwin e a seleção natural',
        cartoes: [
          'Antes de Darwin, <b>Lamarck</b> propôs que os seres mudam pelo <b>uso e desuso</b> dos órgãos e passam essas mudanças aos filhos. Essa herança de características adquiridas não se confirmou.',
          '<b>Charles Darwin</b> viajou no navio <b>Beagle</b> (1831–1836) e observou, por exemplo, os tentilhões das <b>Galápagos</b>. Em 1859 publicou <i>A Origem das Espécies</i>. <b>Alfred Russel Wallace</b> chegou à mesma ideia de forma independente.',
          'A <b>seleção natural</b>: os indivíduos <b>variam</b>, parte da variação é <b>herdada</b>, nascem mais do que sobrevivem, e os mais adaptados ao ambiente deixam <b>mais descendentes</b>. Ao longo de gerações, a população muda.'
        ],
        questoes: [
          { t: 'mc', p: 'Em que ano saiu A Origem das Espécies?', o: ['1859', '1809', '1900', '1953'], c: 0, e: '1809 é o ano em que Darwin nasceu.' },
          { t: 'mc', p: 'Em qual navio Darwin fez sua viagem ao redor do mundo?', o: ['Beagle', 'Endeavour', 'Santa Maria', 'Titanic'], c: 0, e: 'O Endeavour foi o navio do capitão Cook.' },
          { t: 'mc', p: 'Qual era a ideia de Lamarck?', o: ['Uso e desuso e herança de características adquiridas', 'Seleção natural', 'Leis da hereditariedade', 'Geração espontânea'], c: 0, e: 'Ex.: a girafa esticaria o pescoço e passaria isso aos filhos. Não é assim que funciona.' },
          { t: 'vf', p: 'Alfred Russel Wallace chegou à ideia de seleção natural de forma independente.', c: true, e: 'Os trabalhos dos dois foram apresentados juntos em 1858.' },
          { t: 'pares', p: 'Associe os cientistas', pares: [['Darwin', 'Seleção natural'], ['Lamarck', 'Uso e desuso'], ['Wallace', 'Codescobridor da seleção natural'], ['Mendel', 'Leis da hereditariedade']], e: 'Juntar Darwin e Mendel deu origem à teoria sintética da evolução, no século XX.' }
        ] },
      { id: 'bio-3-2', titulo: 'Evidências da evolução',
        cartoes: [
          '<b>Fósseis</b> mostram formas de transição, como o <b>Tiktaalik</b>, entre peixes e animais de quatro patas.',
          '<b>Órgãos homólogos</b> têm a mesma origem, mesmo com funções diferentes: braço humano, asa de morcego e nadadeira de baleia. <b>Órgãos análogos</b> têm a mesma função, mas origens diferentes: asa de inseto e asa de ave. Há também <b>órgãos vestigiais</b>, como o cóccix.',
          'O <b>DNA</b> confirma o parentesco: humanos e chimpanzés compartilham cerca de 98% do genoma, porque temos um <b>ancestral comum</b>. E vemos evolução acontecer hoje, como na <b>resistência de bactérias a antibióticos</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Órgãos homólogos são aqueles que…', o: ['Têm a mesma origem evolutiva', 'Têm a mesma função', 'Não servem para nada', 'Só existem em plantas'], c: 0, e: 'Os ossos do braço humano e da asa do morcego seguem o mesmo plano.' },
          { t: 'mc', p: 'Qual par é de órgãos análogos?', o: ['Asa de inseto e asa de ave', 'Braço humano e asa de morcego', 'Nadadeira de baleia e pata de cão', 'Mão humana e mão de chimpanzé'], c: 0, e: 'Mesma função (voar), origens diferentes.' },
          { t: 'mc', p: 'Qual é um exemplo de órgão vestigial humano?', o: ['O cóccix', 'O coração', 'O fígado', 'Os pulmões'], c: 0, e: 'É o resto de uma cauda presente em nossos ancestrais.' },
          { t: 'vf', p: 'Os humanos descendem dos chimpanzés atuais.', c: false, e: 'Humanos e chimpanzés descendem de um ancestral comum que viveu há cerca de 6 a 7 milhões de anos.' },
          { t: 'mc', p: 'A resistência de bactérias a antibióticos é um exemplo de…', o: ['Seleção natural em ação', 'Geração espontânea', 'Uso e desuso', 'Fotossíntese'], c: 0, e: 'As bactérias resistentes sobrevivem e se multiplicam. Por isso não se deve abusar de antibióticos.' }
        ] },
      { id: 'bio-3-3', titulo: 'Especiação e evolução humana',
        cartoes: [
          'Uma <b>espécie</b> reúne indivíduos que podem cruzar e gerar <b>descendentes férteis</b>. Cavalo e jumento geram a <b>mula</b>, que é estéril; por isso são espécies diferentes.',
          'Uma forma comum de surgir uma espécie nova é o <b>isolamento geográfico</b> (especiação alopátrica): populações separadas acumulam diferenças até não cruzarem mais.',
          'A <b>Lucy</b>, um <i>Australopithecus afarensis</i>, viveu há cerca de 3,2 milhões de anos. O <b>Homo sapiens</b> surgiu na <b>África</b> há cerca de <b>300 mil anos</b>. Convivemos com os <b>neandertais</b> e tivemos filhos com eles: muitas pessoas fora da África têm cerca de 1% a 2% de DNA neandertal.'
        ],
        questoes: [
          { t: 'mc', p: 'Por que cavalo e jumento são espécies diferentes?', o: ['Seus filhos (mulas) são estéreis', 'Têm cores diferentes', 'Vivem em continentes diferentes', 'Comem coisas diferentes'], c: 0, e: 'O critério é gerar descendentes férteis.' },
          { t: 'mc', p: 'A especiação alopátrica acontece por…', o: ['Isolamento geográfico', 'Mutação única', 'Uso e desuso', 'Clonagem'], c: 0, e: 'Um rio, uma montanha ou um mar separam as populações.' },
          { t: 'mc', p: 'Onde e quando surgiu o Homo sapiens?', o: ['Na África, há cerca de 300 mil anos', 'Na Europa, há 10 mil anos', 'Na Ásia, há 3 milhões de anos', 'Na América, há 50 mil anos'], c: 0, e: 'Fósseis de Jebel Irhoud, no Marrocos, têm cerca de 300 mil anos.' },
          { t: 'vf', p: 'Neandertais e Homo sapiens tiveram filhos juntos.', c: true, e: 'O sequenciamento do genoma neandertal confirmou isso em 2010.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Lucy', 'Australopithecus afarensis'], ['Neandertal', 'Parente que cruzou com sapiens'], ['Homo sapiens', 'Cerca de 300 mil anos'], ['Mula', 'Híbrido estéril']], e: 'A evolução humana é um arbusto com muitos ramos, não uma escada.' }
        ] }
    ] },
    { titulo: 'Ecologia', licoes: [
      { id: 'bio-4-1', titulo: 'Cadeias alimentares',
        cartoes: [
          'Numa <b>cadeia alimentar</b>, os <b>produtores</b> (plantas e algas) fazem fotossíntese; os <b>consumidores primários</b> (herbívoros) os comem; depois vêm os consumidores secundários e terciários. Várias cadeias interligadas formam uma <b>teia alimentar</b>.',
          'Os <b>decompositores</b> (fungos e bactérias) transformam restos de seres vivos em nutrientes que voltam ao solo.',
          'A cada nível, só cerca de <b>10%</b> da energia passa adiante; o resto se perde como calor. Por isso a <b>energia flui</b> num sentido só, enquanto a <b>matéria circula</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem são os produtores de um ecossistema?', o: ['Plantas e algas', 'Herbívoros', 'Fungos', 'Predadores'], c: 0, e: 'Eles produzem matéria orgânica com a energia da luz.' },
          { t: 'mc', p: 'Quem são os principais decompositores?', o: ['Fungos e bactérias', 'Insetos e aves', 'Plantas', 'Peixes'], c: 0, e: 'Sem eles, a matéria ficaria presa nos restos mortos.' },
          { t: 'mc', p: 'Quanta energia passa, em média, de um nível para o seguinte?', o: ['Cerca de 10%', 'Cerca de 90%', '100%', 'Cerca de 50%'], c: 0, e: 'Por isso cadeias raramente têm mais de 4 ou 5 níveis.' },
          { t: 'vf', p: 'Nos ecossistemas, a energia é reciclada como a matéria.', c: false, e: 'A matéria é reciclada; a energia flui e se dissipa como calor.' },
          { t: 'pares', p: 'Associe cada ser ao seu papel', pares: [['Capim', 'Produtor'], ['Gafanhoto', 'Consumidor primário'], ['Sapo', 'Consumidor secundário'], ['Cogumelo', 'Decompositor']], e: 'Capim → gafanhoto → sapo → cobra é um exemplo clássico.' }
        ] },
      { id: 'bio-4-2', titulo: 'Ciclos e relações',
        cartoes: [
          'No <b>ciclo do carbono</b>, a fotossíntese retira CO₂ do ar, e a respiração, a decomposição e a <b>queima de combustíveis</b> o devolvem. No <b>ciclo do nitrogênio</b>, <b>bactérias</b> fixam o nitrogênio do ar, muitas vezes em raízes de leguminosas, como o feijão.',
          'Os seres também se relacionam. No <b>mutualismo</b>, os dois ganham (abelha e flor; no <b>líquen</b>, alga e fungo). No <b>parasitismo</b>, um ganha e o outro perde.',
          'No <b>comensalismo</b>, um ganha e o outro não é afetado (a rêmora que acompanha o tubarão). Na <b>competição</b>, os dois disputam o mesmo recurso. Na <b>predação</b>, um caça o outro.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem fixa o nitrogênio do ar para as plantas?', o: ['Bactérias', 'As próprias folhas', 'Os fungos', 'A chuva'], c: 0, e: 'Por isso plantar feijão ou soja enriquece o solo.' },
          { t: 'mc', p: 'O líquen, associação entre alga e fungo, é exemplo de…', o: ['Mutualismo', 'Parasitismo', 'Predação', 'Competição'], c: 0, e: 'A alga faz fotossíntese; o fungo dá proteção e umidade.' },
          { t: 'mc', p: 'A rêmora que acompanha o tubarão vive em…', o: ['Comensalismo', 'Parasitismo', 'Mutualismo obrigatório', 'Predação'], c: 0, e: 'Ela aproveita restos de comida sem prejudicar o tubarão.' },
          { t: 'vf', p: 'A queima de combustíveis fósseis libera CO₂ na atmosfera.', c: true, e: 'É o carbono que ficou guardado por milhões de anos voltando ao ar.' },
          { t: 'pares', p: 'Associe cada relação', pares: [['Mutualismo', 'Os dois ganham'], ['Parasitismo', 'Um ganha, o outro perde'], ['Comensalismo', 'Um ganha, o outro não é afetado'], ['Competição', 'Disputa pelo mesmo recurso']], e: 'Os sinais (+/+, +/−, +/0) ajudam a lembrar.' }
        ] },
      { id: 'bio-4-3', titulo: 'Biomas do Brasil',
        cartoes: [
          'A <b>Amazônia</b> é a maior floresta tropical do mundo, com cerca de 60% no Brasil. O <b>Cerrado</b>, uma savana, é o segundo maior bioma e é chamado de "berço das águas", porque abriga nascentes de grandes rios.',
          'A <b>Mata Atlântica</b> é o bioma mais devastado: resta cerca de <b>12%</b> da cobertura original. A <b>Caatinga</b>, de clima semiárido, é o único bioma <b>exclusivamente brasileiro</b>.',
          'O <b>Pantanal</b> é a maior planície alagável do planeta, e o <b>Pampa</b> são os campos do extremo sul.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual bioma é exclusivamente brasileiro?', o: ['Caatinga', 'Amazônia', 'Pantanal', 'Pampa'], c: 0, e: 'A Amazônia, o Pantanal e o Pampa se estendem a países vizinhos.' },
          { t: 'mc', p: 'Qual é a maior planície alagável do mundo?', o: ['Pantanal', 'Amazônia', 'Pampa', 'Cerrado'], c: 0, e: 'Nas cheias, grande parte do Pantanal fica debaixo d\'água.' },
          { t: 'mc', p: 'Quanto resta da cobertura original da Mata Atlântica?', o: ['Cerca de 12%', 'Cerca de 80%', 'Cerca de 50%', 'Menos de 1%'], c: 0, e: 'É também onde vive a maior parte da população brasileira.' },
          { t: 'vf', p: 'O Cerrado é o segundo maior bioma do Brasil.', c: true, e: 'Ocupa cerca de um quarto do território.' },
          { t: 'pares', p: 'Associe cada bioma', pares: [['Amazônia', 'Maior floresta tropical'], ['Caatinga', 'Semiárido'], ['Pantanal', 'Planície alagável'], ['Pampa', 'Campos do Sul']], e: 'São seis biomas no total, com a Mata Atlântica e o Cerrado.' }
        ] }
    ] },
    { titulo: 'Corpo humano', licoes: [
      { id: 'bio-5-1', titulo: 'Digestão e circulação',
        cartoes: [
          'A digestão começa na <b>boca</b>, onde a saliva já quebra o amido. No <b>estômago</b>, o ácido clorídrico e a pepsina atacam as proteínas. O <b>fígado</b> produz a bile, que ajuda a digerir gorduras.',
          'O <b>intestino delgado</b> absorve os nutrientes pelas vilosidades. O <b>intestino grosso</b> absorve principalmente água.',
          'O <b>coração</b> tem <b>4 cavidades</b>: dois átrios e dois ventrículos. As <b>artérias</b> levam o sangue do coração para o corpo; as <b>veias</b> o trazem de volta. As <b>hemácias</b> carregam oxigênio graças à hemoglobina.'
        ],
        questoes: [
          { t: 'mc', p: 'Onde a maior parte dos nutrientes é absorvida?', o: ['Intestino delgado', 'Estômago', 'Intestino grosso', 'Esôfago'], c: 0, e: 'As vilosidades aumentam muito a área de absorção.' },
          { t: 'mc', p: 'O que as artérias fazem?', o: ['Levam sangue do coração para o corpo', 'Trazem sangue de volta ao coração', 'Produzem hemácias', 'Filtram o sangue'], c: 0, e: 'Dica: Artéria sai do coração; Veia Vem para ele.' },
          { t: 'mc', p: 'O que as hemácias transportam?', o: ['Oxigênio', 'Anticorpos', 'Bile', 'Hormônios digestivos'], c: 0, e: 'A hemoglobina, rica em ferro, é que dá a cor vermelha.' },
          { t: 'vf', p: 'O coração humano tem quatro cavidades.', c: true, e: 'Dois átrios em cima, dois ventrículos embaixo.' },
          { t: 'pares', p: 'Associe cada órgão à sua função', pares: [['Boca', 'Começa a digerir o amido'], ['Estômago', 'Ácido e pepsina'], ['Intestino grosso', 'Absorve água'], ['Fígado', 'Produz a bile']], e: 'O processo inteiro leva de um a três dias.' }
        ] },
      { id: 'bio-5-2', titulo: 'Sistema nervoso',
        cartoes: [
          'O <b>neurônio</b> recebe sinais pelos <b>dendritos</b> e os conduz pelo <b>axônio</b>. Entre dois neurônios há a <b>sinapse</b>, onde substâncias químicas, os <b>neurotransmissores</b> (como dopamina e serotonina), passam a mensagem.',
          'O <b>sistema nervoso central</b> é formado pelo <b>encéfalo</b> e pela <b>medula espinal</b>; os nervos formam o sistema periférico. O cérebro humano tem cerca de <b>86 bilhões</b> de neurônios.',
          'O <b>cerebelo</b> cuida do equilíbrio e da coordenação. Nos <b>atos reflexos</b>, como tirar a mão de algo quente, a <b>medula</b> responde antes de o cérebro perceber a dor.'
        ],
        questoes: [
          { t: 'mc', p: 'O sistema nervoso central é formado por…', o: ['Encéfalo e medula espinal', 'Nervos e músculos', 'Coração e cérebro', 'Apenas o cérebro'], c: 0, e: 'Os nervos que saem deles formam o sistema periférico.' },
          { t: 'mc', p: 'Qual parte do encéfalo cuida do equilíbrio?', o: ['Cerebelo', 'Hipotálamo', 'Bulbo', 'Hipófise'], c: 0, e: 'O álcool afeta o cerebelo, por isso tira o equilíbrio.' },
          { t: 'mc', p: 'Como se chama a junção entre dois neurônios?', o: ['Sinapse', 'Axônio', 'Dendrito', 'Mielina'], c: 0, e: 'Nela atuam os neurotransmissores.' },
          { t: 'vf', p: 'Tirar a mão de algo quente é um reflexo coordenado pela medula.', c: true, e: 'É mais rápido do que esperar o cérebro decidir.' },
          { t: 'pares', p: 'Associe as partes', pares: [['Dendrito', 'Recebe sinais'], ['Axônio', 'Conduz o impulso'], ['Sinapse', 'Junção entre neurônios'], ['Cerebelo', 'Equilíbrio']], e: 'Aprender algo novo é, em parte, fortalecer sinapses.' }
        ] },
      { id: 'bio-5-3', titulo: 'Imunidade e vacinas',
        cartoes: [
          'A primeira defesa são as barreiras, como a pele e o muco. Depois entram os <b>glóbulos brancos</b> (leucócitos). Os <b>linfócitos B</b> produzem <b>anticorpos</b>, proteínas que reconhecem um <b>antígeno</b> específico.',
          'Depois de uma infecção, ficam células de <b>memória</b>, que reagem mais rápido da próxima vez. As <b>vacinas</b> usam isso: apresentam ao corpo um antígeno inofensivo. <b>Edward Jenner</b> criou a primeira vacina, contra a varíola, em 1796.',
          '<b>Antibióticos</b> matam <b>bactérias</b>, não vírus. O primeiro foi a <b>penicilina</b>, descoberta por <b>Alexander Fleming</b> em 1928.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem produz os anticorpos?', o: ['Linfócitos B', 'Hemácias', 'Plaquetas', 'Neurônios'], c: 0, e: 'Cada linfócito B produz anticorpos para um alvo específico.' },
          { t: 'mc', p: 'Quem descobriu a penicilina?', o: ['Alexander Fleming', 'Louis Pasteur', 'Edward Jenner', 'Robert Koch'], c: 0, e: 'Ele notou que um bolor matava as bactérias de uma placa esquecida.' },
          { t: 'mc', p: 'Como uma vacina protege?', o: ['Cria memória imunológica', 'Mata todas as bactérias do corpo', 'Substitui os glóbulos brancos', 'Age como um antibiótico'], c: 0, e: 'O corpo aprende a reconhecer o invasor sem precisar adoecer.' },
          { t: 'vf', p: 'Antibióticos curam a gripe.', c: false, e: 'A gripe é causada por vírus. Antibiótico só age contra bactérias.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Jenner', 'Vacina da varíola'], ['Fleming', 'Penicilina'], ['Antígeno', 'Molécula reconhecida como estranha'], ['Anticorpo', 'Proteína de defesa']], e: 'Graças às vacinas, a varíola foi erradicada em 1980.' }
        ] }
    ] },
    { titulo: 'Diversidade da vida', licoes: [
      { id: 'bio-6-1', titulo: 'Classificando os seres vivos',
        cartoes: [
          '<b>Lineu</b>, no século XVIII, criou a <b>nomenclatura binomial</b>: cada espécie tem dois nomes em latim, o gênero (com maiúscula) e a espécie (com minúscula), em itálico: <i>Homo sapiens</i>, <i>Panthera leo</i>.',
          'As categorias vão da mais ampla à mais específica: <b>domínio, reino, filo, classe, ordem, família, gênero e espécie</b>.',
          'Desde 1990, com <b>Carl Woese</b>, a vida é dividida em <b>três domínios</b>: <b>Bacteria</b>, <b>Archaea</b> e <b>Eukarya</b> (os eucariontes).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a forma correta de escrever o nome científico do ser humano?', o: ['Homo sapiens', 'homo Sapiens', 'Homo Sapiens', 'HOMO SAPIENS'], c: 0, e: 'Gênero com maiúscula, espécie com minúscula, em itálico.' },
          { t: 'mc', p: 'Quem criou a nomenclatura binomial?', o: ['Lineu', 'Darwin', 'Aristóteles', 'Mendel'], c: 0, e: 'Carl Lineu, naturalista sueco.' },
          { t: 'mc', p: 'Quais são os três domínios da vida?', o: ['Bacteria, Archaea e Eukarya', 'Animais, plantas e fungos', 'Vírus, bactérias e protistas', 'Monera, Protista e Fungi'], c: 0, e: 'As arqueias parecem bactérias, mas são bem diferentes por dentro.' },
          { t: 'vf', p: 'No nome Panthera leo, "Panthera" é o gênero.', c: true, e: 'O mesmo gênero reúne tigre (Panthera tigris) e onça (Panthera onca).' },
          { t: 'mc', p: 'Qual sequência vai do mais amplo ao mais específico?', o: ['Reino, filo, classe', 'Classe, reino, filo', 'Espécie, gênero, família', 'Filo, reino, classe'], c: 0, e: 'Domínio, reino, filo, classe, ordem, família, gênero, espécie.' }
        ] },
      { id: 'bio-6-2', titulo: 'Plantas',
        cartoes: [
          'As <b>briófitas</b> (musgos) não têm vasos condutores e vivem em lugares úmidos. As <b>pteridófitas</b> (samambaias) já têm vasos, mas não têm sementes.',
          'As <b>gimnospermas</b>, como pinheiros e a <b>araucária</b>, têm sementes, mas sem fruto ("semente nua"). As <b>angiospermas</b> têm <b>flores e frutos</b> e são a maioria das plantas.',
          'Na <b>fotossíntese</b>: 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ (glicose) + 6 O₂. É daí que vem o oxigênio que respiramos.'
        ],
        questoes: [
          { t: 'mc', p: 'Que grupo de plantas tem flores e frutos?', o: ['Angiospermas', 'Gimnospermas', 'Briófitas', 'Pteridófitas'], c: 0, e: 'Angio = vaso, recipiente: a semente fica protegida dentro do fruto.' },
          { t: 'mc', p: 'A araucária é uma…', o: ['Gimnosperma', 'Angiosperma', 'Briófita', 'Pteridófita'], c: 0, e: 'O pinhão é a semente, que não fica dentro de um fruto.' },
          { t: 'mc', p: 'Qual grupo não tem vasos condutores?', o: ['Briófitas', 'Pteridófitas', 'Gimnospermas', 'Angiospermas'], c: 0, e: 'Por isso os musgos são baixinhos.' },
          { t: 'vf', p: 'A fotossíntese libera oxigênio.', c: true, e: 'O oxigênio vem da quebra da molécula de água.' },
          { t: 'pares', p: 'Associe cada planta ao seu grupo', pares: [['Musgo', 'Briófita'], ['Samambaia', 'Pteridófita'], ['Pinheiro', 'Gimnosperma'], ['Mangueira', 'Angiosperma']], e: 'A ordem acompanha a história evolutiva das plantas.' }
        ] },
      { id: 'bio-6-3', titulo: 'Animais',
        cartoes: [
          'Cerca de 95% das espécies animais são <b>invertebrados</b>. O maior filo é o dos <b>artrópodes</b>: insetos, aracnídeos e crustáceos.',
          'Entre os vertebrados: <b>peixes</b>, <b>anfíbios</b> (que passam por metamorfose, como o girino que vira sapo), <b>répteis</b>, <b>aves</b> e <b>mamíferos</b> (com pelos e glândulas mamárias).',
          'Há surpresas: a <b>baleia</b> é mamífero e o <b>morcego</b> também. O <b>ornitorrinco</b> é um mamífero que <b>põe ovos</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é o maior filo de animais?', o: ['Artrópodes', 'Cordados', 'Moluscos', 'Anelídeos'], c: 0, e: 'Só os besouros têm cerca de 400 mil espécies descritas.' },
          { t: 'mc', p: 'A baleia é um…', o: ['Mamífero', 'Peixe', 'Réptil', 'Anfíbio'], c: 0, e: 'Respira ar e amamenta os filhotes.' },
          { t: 'mc', p: 'Qual grupo passa por metamorfose de girino a adulto?', o: ['Anfíbios', 'Répteis', 'Aves', 'Mamíferos'], c: 0, e: 'Anfíbio quer dizer "vida dupla": na água e na terra.' },
          { t: 'vf', p: 'O ornitorrinco é um mamífero que põe ovos.', c: true, e: 'Ele e as equidnas formam o grupo dos monotremados.' },
          { t: 'pares', p: 'Associe cada animal ao seu grupo', pares: [['Aranha', 'Aracnídeo'], ['Sapo', 'Anfíbio'], ['Tartaruga', 'Réptil'], ['Morcego', 'Mamífero']], e: 'O morcego é o único mamífero que voa de verdade.' }
        ] }
    ] }
  ]
});
