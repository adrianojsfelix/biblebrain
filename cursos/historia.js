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
    { titulo: 'Idade Média', licoes: [
      { id: 'his-2-1', titulo: 'Feudalismo',
        cartoes: [
          'Depois de 476, na Europa ocidental, o comércio e as cidades encolheram. A principal riqueza passou a ser a <b>terra</b>, organizada em <b>feudos</b>.',
          'Os <b>servos</b> trabalhavam a terra e não podiam deixá-la livremente. Deviam obrigações ao senhor, como a <b>corveia</b> (dias de trabalho gratuito nas terras dele) e a <b>talha</b> (parte da produção).',
          'Entre nobres havia laços de <b>suserania e vassalagem</b>: o <b>suserano</b> concedia terra e o <b>vassalo</b> jurava fidelidade e ajuda militar. A sociedade se dividia em três ordens: <b>clero</b> (os que rezam), <b>nobreza</b> (os que guerreiam) e <b>servos</b> (os que trabalham).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual era a principal fonte de riqueza no feudalismo?', o: ['A terra', 'O comércio marítimo', 'As fábricas', 'O ouro das colônias'], c: 0, e: 'Quem tinha terra tinha poder.' },
          { t: 'mc', p: 'O que era a corveia?', o: ['Trabalho gratuito nas terras do senhor', 'Um imposto sobre o sal', 'A cerimônia de virar cavaleiro', 'Uma guerra religiosa'], c: 0, e: 'O servo trabalhava alguns dias por semana para o senhor.' },
          { t: 'vf', p: 'Os servos podiam deixar o feudo quando quisessem.', c: false, e: 'Eles eram presos à terra, diferente de escravizados, que podiam ser vendidos.' },
          { t: 'mc', p: 'Quais eram as três ordens da sociedade feudal?', o: ['Clero, nobreza e servos', 'Reis, burgueses e operários', 'Cidadãos, metecos e escravizados', 'Patrícios, plebeus e clientes'], c: 0, e: 'As outras opções descrevem outras épocas: Atenas, Roma, a era industrial.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Corveia', 'Trabalho nas terras do senhor'], ['Talha', 'Parte da produção'], ['Suserano', 'Concede a terra'], ['Vassalo', 'Jura fidelidade']], e: 'Um mesmo nobre podia ser vassalo de um e suserano de outro.' }
        ] },
      { id: 'his-2-2', titulo: 'Igreja e Cruzadas',
        cartoes: [
          'A <b>Igreja Católica</b> foi a instituição mais poderosa da Idade Média. Nos mosteiros, <b>monges copistas</b> reproduziam à mão e preservavam textos antigos.',
          'Em <b>1054</b>, o <b>Cisma do Oriente</b> separou a Igreja de Roma (católica) da de Constantinopla (ortodoxa).',
          'As <b>Cruzadas</b> (1096–1291) foram expedições militares cristãs para tomar <b>Jerusalém</b> e a Terra Santa. Elas fracassaram no objetivo final, mas ajudaram a <b>reabrir o comércio</b> entre Europa e Oriente pelo Mediterrâneo.'
        ],
        questoes: [
          { t: 'mc', p: 'Em que ano ocorreu o Cisma do Oriente?', o: ['1054', '476', '1453', '1517'], c: 0, e: '1517 é o início da Reforma Protestante.' },
          { t: 'mc', p: 'Qual era o objetivo central das Cruzadas?', o: ['Conquistar Jerusalém e a Terra Santa', 'Chegar às Índias pelo mar', 'Converter os vikings', 'Derrubar o papa'], c: 0, e: 'Jerusalém estava sob domínio muçulmano.' },
          { t: 'mc', p: 'Uma consequência importante das Cruzadas foi…', o: ['A reabertura do comércio no Mediterrâneo', 'O fim do Islã', 'A descoberta da América', 'A queda de Roma'], c: 0, e: 'Cidades italianas como Veneza e Gênova enriqueceram com esse comércio.' },
          { t: 'vf', p: 'Monges copistas ajudaram a preservar textos da Antiguidade.', c: true, e: 'Muitas obras gregas também chegaram até nós por tradutores árabes.' },
          { t: 'pares', p: 'Associe cada data ao acontecimento', pares: [['476', 'Queda de Roma do Ocidente'], ['1054', 'Cisma do Oriente'], ['1096', 'Primeira Cruzada'], ['1453', 'Queda de Constantinopla']], e: '476 e 1453 são os marcos convencionais de início e fim da Idade Média.' }
        ] },
      { id: 'his-2-3', titulo: 'Islã e Bizâncio',
        cartoes: [
          'O <b>Islã</b> surgiu na Arábia com o profeta <b>Maomé</b>. Em <b>622</b>, ele saiu de Meca para Medina: é a <b>Hégira</b>, marco inicial do calendário islâmico. Em 711, os muçulmanos chegaram à <b>Península Ibérica</b>.',
          'O mundo islâmico medieval foi um centro de ciência. De <b>al-Khwarizmi</b> vêm as palavras "<b>álgebra</b>" (de <i>al-jabr</i>) e "algoritmo". Os <b>algarismos indo-arábicos</b> que usamos chegaram à Europa por eles.',
          'No Oriente, o <b>Império Bizantino</b> continuou Roma, com capital em <b>Constantinopla</b>. O imperador <b>Justiniano</b> reuniu as leis romanas num código e ergueu a <b>Hagia Sophia</b>. Em <b>1453</b>, os <b>turcos otomanos</b> tomaram a cidade.'
        ],
        questoes: [
          { t: 'mc', p: 'Em que ano ocorreu a Hégira?', o: ['622', '711', '1054', '476'], c: 0, e: '711 é a chegada muçulmana à Península Ibérica.' },
          { t: 'mc', p: 'Os algarismos que usamos hoje (0, 1, 2…) são chamados…', o: ['Indo-arábicos', 'Romanos', 'Gregos', 'Egípcios'], c: 0, e: 'Nasceram na Índia e chegaram à Europa pelos árabes.' },
          { t: 'mc', p: 'Qual era a capital do Império Bizantino?', o: ['Constantinopla', 'Roma', 'Atenas', 'Bagdá'], c: 0, e: 'Hoje é Istambul, na Turquia.' },
          { t: 'vf', p: 'A palavra "álgebra" tem origem árabe.', c: true, e: 'Vem de al-jabr, do título de um livro de al-Khwarizmi.' },
          { t: 'pares', p: 'Associe os nomes', pares: [['Maomé', 'Profeta do Islã'], ['Justiniano', 'Código de leis'], ['al-Khwarizmi', 'Álgebra'], ['Otomanos', 'Tomaram Constantinopla']], e: 'Em 1453 caiu Constantinopla e, por convenção, termina a Idade Média.' }
        ] }
    ] },
    { titulo: 'Idade Moderna', licoes: [], topicos: ['Renascimento', 'Reforma Protestante', 'Grandes navegações'] },
    { titulo: 'Brasil Colônia', licoes: [], topicos: ['Povos indígenas', 'Ciclo do açúcar e escravidão', 'Ciclo do ouro'] },
    { titulo: 'Era das revoluções', licoes: [], topicos: ['Iluminismo', 'Revolução Francesa', 'Revolução Industrial'] },
    { titulo: 'Brasil Império e República', licoes: [], topicos: ['Independência', 'Abolição', 'Era Vargas'] },
    { titulo: 'Século XX', licoes: [], topicos: ['Guerras mundiais', 'Guerra Fria', 'Ditadura e redemocratização no Brasil'] }
  ]
});
