(window.CURSOS = window.CURSOS || []).push({
  id: 'historia', nome: 'História', cor: '#b87708', icone: 'pergaminho',
  descricao: 'A grande história humana, da pré-história ao século XX, com um olhar especial para o Brasil.',
  unidades: [
    { titulo: 'Antiguidade', licoes: [
      { id: 'his-1-1', titulo: 'Pré-história e escrita',
        cartoes: [
          'No <b>Paleolítico</b>, os humanos usavam pedra lascada e viviam, em geral, como <b>nômades</b>, da caça, da pesca e da coleta.',
          'No <b>Neolítico</b>, a partir de cerca de 10 mil a.C., surgiram a <b>agricultura</b> e a criação de animais, e muitos grupos se tornaram <b>sedentários</b>. É a chamada <b>Revolução Neolítica</b>.',
          'Por volta de <b>3200 a.C.</b>, os <b>sumérios</b>, na <b>Mesopotâmia</b> (entre os rios Tigre e Eufrates), criaram a <b>escrita cuneiforme</b>. Por convenção, a escrita marca o fim da pré-história.'
        ],
        questoes: [
          { t: 'mc', p: 'O que marcou a Revolução Neolítica?', o: ['Agricultura e sedentarização', 'A invenção da roda de ferro', 'A escrita alfabética', 'O uso da pólvora'], c: 0, e: 'Plantar e criar animais permitiu fixar moradia e formar aldeias.' },
          { t: 'mc', p: 'Que povo criou a escrita cuneiforme?', o: ['Os sumérios', 'Os egípcios', 'Os gregos', 'Os romanos'], c: 0, e: 'Era feita com cunhas em tábuas de argila, daí o nome.' },
          { t: 'vf', p: 'No Paleolítico, os grupos humanos eram em geral nômades.', c: true, e: 'Eles se deslocavam seguindo os animais e a disponibilidade de alimentos.' },
          { t: 'mc', p: 'Como se chama a região entre os rios Tigre e Eufrates?', o: ['Mesopotâmia', 'Anatólia', 'Núbia', 'Fenícia'], c: 0, e: 'Mesopotâmia significa "entre rios". Hoje é sobretudo o Iraque.' },
          { t: 'mc', p: 'Por convenção, o que marca o fim da pré-história?', o: ['A invenção da escrita', 'O domínio do fogo', 'A queda de Roma', 'A invenção da agricultura'], c: 0, e: 'É uma convenção: povos sem escrita também têm história.' }
        ] },
      { id: 'his-1-2', titulo: 'Egito antigo',
        cartoes: [
          'A civilização egípcia floresceu às margens do rio <b>Nilo</b>. As cheias anuais deixavam um lodo fértil que tornava possível a agricultura no deserto.',
          'O <b>faraó</b> era considerado um ser divino. As <b>pirâmides de Gizé</b> foram tumbas reais; a maior foi feita para <b>Quéops</b>, por volta de 2560 a.C.',
          'Os <b>hieróglifos</b> foram decifrados em 1822 por <b>Jean-François Champollion</b>, graças à <b>Pedra de Roseta</b>, que trazia o mesmo texto em hieróglifos, demótico e grego.'
        ],
        questoes: [
          { t: 'mc', p: 'Em torno de qual rio se desenvolveu o Egito antigo?', o: ['Nilo', 'Eufrates', 'Jordão', 'Ganges'], c: 0, e: 'Heródoto chamou o Egito de "dádiva do Nilo".' },
          { t: 'mc', p: 'O que a Pedra de Roseta permitiu?', o: ['Decifrar os hieróglifos', 'Construir as pirâmides', 'Medir as cheias do Nilo', 'Datar a fundação de Roma'], c: 0, e: 'Como o grego era conhecido, foi possível comparar os textos.' },
          { t: 'mc', p: 'Quem decifrou os hieróglifos em 1822?', o: ['Champollion', 'Napoleão', 'Heródoto', 'Howard Carter'], c: 0, e: 'Howard Carter encontrou a tumba de Tutancâmon, em 1922.' },
          { t: 'vf', p: 'O faraó era considerado um ser divino.', c: true, e: 'Ele era visto como intermediário entre os deuses e o povo.' },
          { t: 'mc', p: 'A Grande Pirâmide de Gizé foi construída para qual faraó?', o: ['Quéops', 'Tutancâmon', 'Ramsés II', 'Cleópatra'], c: 0, e: 'Também chamado Khufu. Cleópatra viveu mais de 2.500 anos depois.' }
        ] },
      { id: 'his-1-3', titulo: 'Grécia e Roma',
        cartoes: [
          '<b>Atenas</b> criou a <b>democracia</b> (reformas de Clístenes, 508 a.C.). Mas só votavam os <b>cidadãos</b>: homens livres nascidos de pais atenienses. Mulheres, escravizados e estrangeiros ficavam de fora. <b>Esparta</b> era uma cidade-estado militarista.',
          '<b>Roma</b> passou por três fases: <b>Monarquia</b>, <b>República</b> (a partir de 509 a.C.) e <b>Império</b>, iniciado em 27 a.C. por <b>Augusto</b>.',
          'O Império Romano do Ocidente caiu em <b>476 d.C.</b>, data que convencionalmente encerra a Antiguidade. O do Oriente, Bizâncio, durou até 1453.'
        ],
        questoes: [
          { t: 'mc', p: 'Em qual cidade-estado grega surgiu a democracia?', o: ['Atenas', 'Esparta', 'Corinto', 'Tebas'], c: 0, e: 'Demos = povo; kratos = poder.' },
          { t: 'vf', p: 'Em Atenas, todos os habitantes podiam votar.', c: false, e: 'Mulheres, escravizados e estrangeiros (metecos) não votavam.' },
          { t: 'mc', p: 'Quem foi o primeiro imperador romano?', o: ['Augusto', 'Júlio César', 'Nero', 'Constantino'], c: 0, e: 'Júlio César foi ditador, mas nunca imperador; Augusto, seu herdeiro, foi o primeiro.' },
          { t: 'mc', p: 'Em que ano caiu o Império Romano do Ocidente?', o: ['476', '1453', '27 a.C.', '1492'], c: 0, e: '1453 é a queda de Constantinopla, o fim do Império do Oriente.' },
          { t: 'mc', p: 'Qual cidade-estado grega era conhecida pela educação militar rígida?', o: ['Esparta', 'Atenas', 'Mileto', 'Delfos'], c: 0, e: 'Os meninos espartanos iam para o treinamento militar (agogé) aos 7 anos.' }
        ] }
    ] },
    { titulo: 'Idade Média', licoes: [], topicos: ['Feudalismo', 'Igreja e cruzadas', 'Islã e Bizâncio'] },
    { titulo: 'Idade Moderna', licoes: [], topicos: ['Renascimento', 'Reforma Protestante', 'Grandes navegações'] },
    { titulo: 'Brasil Colônia', licoes: [], topicos: ['Povos indígenas', 'Ciclo do açúcar e escravidão', 'Ciclo do ouro'] },
    { titulo: 'Era das revoluções', licoes: [], topicos: ['Iluminismo', 'Revolução Francesa', 'Revolução Industrial'] },
    { titulo: 'Brasil Império e República', licoes: [], topicos: ['Independência', 'Abolição', 'Era Vargas'] },
    { titulo: 'Século XX', licoes: [], topicos: ['Guerras mundiais', 'Guerra Fria', 'Ditadura e redemocratização no Brasil'] }
  ]
});
