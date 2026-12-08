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
    { titulo: 'Idade Moderna', licoes: [
      { id: 'his-3-1', titulo: 'Renascimento',
        cartoes: [
          'O <b>Renascimento</b> (séculos XIV a XVI) começou na <b>Itália</b>, sobretudo em Florença, com o apoio de mecenas como a família <b>Médici</b>. Retomava a arte e o pensamento da Antiguidade grega e romana.',
          'O <b>humanismo</b> e o <b>antropocentrismo</b> colocavam o ser humano no centro das atenções. Grandes nomes: <b>Leonardo da Vinci</b> (<i>Mona Lisa</i>), <b>Michelangelo</b> (teto da <b>Capela Sistina</b>) e Rafael.',
          'Por volta de <b>1450</b>, <b>Gutenberg</b> criou a prensa de tipos móveis na Europa. Os livros ficaram mais baratos e as ideias passaram a circular muito mais rápido.'
        ],
        questoes: [
          { t: 'mc', p: 'Onde começou o Renascimento?', o: ['Itália', 'Inglaterra', 'Portugal', 'Alemanha'], c: 0, e: 'As cidades italianas eram ricas graças ao comércio.' },
          { t: 'mc', p: 'O que é o antropocentrismo?', o: ['O ser humano no centro das atenções', 'Deus no centro de tudo', 'A Terra no centro do universo', 'O Sol no centro do universo'], c: 0, e: 'Contrasta com o teocentrismo medieval.' },
          { t: 'mc', p: 'Quem pintou o teto da Capela Sistina?', o: ['Michelangelo', 'Leonardo da Vinci', 'Rafael', 'Botticelli'], c: 0, e: 'Levou cerca de quatro anos, de 1508 a 1512.' },
          { t: 'vf', p: 'Gutenberg desenvolveu a prensa de tipos móveis por volta de 1450.', c: true, e: 'O primeiro grande livro impresso foi a Bíblia de Gutenberg.' },
          { t: 'pares', p: 'Associe os nomes', pares: [['Da Vinci', 'Mona Lisa'], ['Michelangelo', 'Capela Sistina'], ['Médici', 'Mecenas de Florença'], ['Gutenberg', 'Prensa de tipos móveis']], e: 'Da Vinci também foi engenheiro, anatomista e inventor.' }
        ] },
      { id: 'his-3-2', titulo: 'Reforma Protestante',
        cartoes: [
          'Em <b>1517</b>, o monge <b>Martinho Lutero</b> publicou suas <b>95 teses</b>, criticando a venda de <b>indulgências</b> (o perdão de pecados em troca de dinheiro). Defendia a salvação pela fé e traduziu a Bíblia para o alemão.',
          '<b>João Calvino</b>, em Genebra, pregou a <b>predestinação</b>. Na Inglaterra, <b>Henrique VIII</b> rompeu com o papa e criou a <b>Igreja Anglicana</b> (1534).',
          'A Igreja Católica respondeu com a <b>Contrarreforma</b>: o <b>Concílio de Trento</b> (1545–1563) e a <b>Companhia de Jesus</b> (os jesuítas), de Inácio de Loyola, que teve papel central no Brasil colonial.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem iniciou a Reforma Protestante em 1517?', o: ['Martinho Lutero', 'João Calvino', 'Henrique VIII', 'Erasmo'], c: 0, e: 'Diz a tradição que ele pregou as teses na porta de uma igreja em Wittenberg.' },
          { t: 'mc', p: 'Que prática Lutero criticou?', o: ['A venda de indulgências', 'A tradução da Bíblia', 'As Cruzadas', 'O comércio de especiarias'], c: 0, e: 'Para ele, o perdão não podia ser comprado.' },
          { t: 'mc', p: 'Qual concílio marcou a Contrarreforma?', o: ['Trento', 'Niceia', 'Vaticano II', 'Constança'], c: 0, e: 'Durou de 1545 a 1563.' },
          { t: 'vf', p: 'A Companhia de Jesus foi criada no contexto da Contrarreforma.', c: true, e: 'Os jesuítas chegaram ao Brasil em 1549.' },
          { t: 'pares', p: 'Associe os nomes', pares: [['Lutero', '95 teses'], ['Calvino', 'Predestinação'], ['Henrique VIII', 'Igreja Anglicana'], ['Inácio de Loyola', 'Jesuítas']], e: 'A Europa ocidental deixou de ter uma única Igreja.' }
        ] },
      { id: 'his-3-3', titulo: 'Grandes navegações',
        cartoes: [
          '<b>Portugal</b> foi pioneiro no mar, com a <b>caravela</b>, a bússola e o astrolábio. Em 1488, <b>Bartolomeu Dias</b> contornou o <b>Cabo da Boa Esperança</b>, no sul da África.',
          'Em <b>1492</b>, <b>Colombo</b>, a serviço da Espanha, chegou à América. Em 1494, o <b>Tratado de Tordesilhas</b> dividiu as terras entre Portugal e Espanha. Em 1498, <b>Vasco da Gama</b> chegou à Índia por mar, e em 1500 <b>Cabral</b> chegou ao Brasil.',
          'A expedição de <b>Fernão de Magalhães</b> (1519–1522) fez a primeira volta ao mundo. Magalhães morreu nas Filipinas; quem completou a viagem foi <b>Elcano</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Em que ano Colombo chegou à América?', o: ['1492', '1500', '1498', '1453'], c: 0, e: 'Ele achava que tinha chegado às Índias.' },
          { t: 'mc', p: 'O que Vasco da Gama conseguiu em 1498?', o: ['Chegar à Índia por mar', 'Chegar ao Brasil', 'Dar a volta ao mundo', 'Descobrir a Austrália'], c: 0, e: 'Abriu a rota das especiarias contornando a África.' },
          { t: 'mc', p: 'Qual tratado dividiu as terras entre Portugal e Espanha?', o: ['Tordesilhas', 'Versalhes', 'Madri', 'Westfália'], c: 0, e: 'Assinado em 1494, antes mesmo da chegada ao Brasil.' },
          { t: 'vf', p: 'Fernão de Magalhães completou pessoalmente a volta ao mundo.', c: false, e: 'Ele morreu nas Filipinas em 1521; Juan Sebastián Elcano concluiu a viagem.' },
          { t: 'pares', p: 'Associe os navegadores', pares: [['Bartolomeu Dias', 'Cabo da Boa Esperança'], ['Colombo', 'América'], ['Vasco da Gama', 'Índia'], ['Cabral', 'Brasil']], e: 'Em poucas décadas, o mapa do mundo mudou completamente.' }
        ] }
    ] },
    { titulo: 'Brasil Colônia', licoes: [
      { id: 'his-4-1', titulo: 'Chegada e primeiros tempos',
        cartoes: [
          'Antes de 1500, viviam aqui <b>milhões de indígenas</b>, de centenas de povos, de grandes troncos como o Tupi e o Macro-Jê. As estimativas variam, mas falam em alguns milhões de pessoas.',
          'A frota de <b>Cabral</b> chegou em <b>22 de abril de 1500</b>, no litoral da Bahia. A <b>carta de Pero Vaz de Caminha</b> ao rei é chamada de "certidão de nascimento" do Brasil. A primeira riqueza explorada foi o <b>pau-brasil</b>, obtido por <b>escambo</b> (troca) com os indígenas.',
          'Para ocupar a terra, vieram as <b>capitanias hereditárias</b> (1534) e depois o <b>governo-geral</b> (1549), com <b>Tomé de Sousa</b> fundando <b>Salvador</b>, a primeira capital.'
        ],
        questoes: [
          { t: 'mc', p: 'Quando a frota de Cabral chegou ao Brasil?', o: ['22 de abril de 1500', '7 de setembro de 1500', '12 de outubro de 1492', '21 de abril de 1792'], c: 0, e: '12 de outubro de 1492 é a chegada de Colombo à América.' },
          { t: 'mc', p: 'Qual foi o primeiro produto explorado pelos portugueses?', o: ['Pau-brasil', 'Ouro', 'Café', 'Açúcar'], c: 0, e: 'A madeira dava uma tinta vermelha muito valorizada na Europa.' },
          { t: 'mc', p: 'Qual foi a primeira capital do Brasil?', o: ['Salvador', 'Rio de Janeiro', 'São Paulo', 'Olinda'], c: 0, e: 'Foi capital de 1549 a 1763.' },
          { t: 'vf', p: 'A carta de Pero Vaz de Caminha é chamada de "certidão de nascimento" do Brasil.', c: true, e: 'Ela descreve a terra e os primeiros encontros com os indígenas.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Caminha', 'Carta ao rei'], ['Tomé de Sousa', 'Primeiro governador-geral'], ['Capitanias', '1534'], ['Escambo', 'Troca com os indígenas']], e: 'As capitanias, em sua maioria, fracassaram.' }
        ] },
      { id: 'his-4-2', titulo: 'Açúcar e escravidão',
        cartoes: [
          'Nos séculos XVI e XVII, o <b>açúcar</b> produzido nos <b>engenhos</b> do Nordeste, sobretudo em Pernambuco e na Bahia, era a grande riqueza da colônia.',
          'Essa economia se apoiou na <b>escravidão</b>. Cerca de <b>4,8 milhões</b> de africanos escravizados desembarcaram no Brasil, o <b>maior destino</b> do tráfico atlântico. Muitos resistiram e fugiram para os <b>quilombos</b>. O maior foi <b>Palmares</b>, liderado por <b>Zumbi</b>, morto em 20 de novembro de 1695, hoje Dia da Consciência Negra.',
          'Os <b>holandeses</b> ocuparam Pernambuco de 1630 a 1654, com destaque para o governo de <b>Maurício de Nassau</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual foi o maior quilombo do Brasil colonial?', o: ['Palmares', 'Canudos', 'Quilombo do Leblon', 'Caxias'], c: 0, e: 'Ficava na Serra da Barriga, hoje Alagoas, e durou quase um século.' },
          { t: 'mc', p: 'O que se lembra no dia 20 de novembro?', o: ['A morte de Zumbi, Dia da Consciência Negra', 'A Lei Áurea', 'A Independência', 'A chegada de Cabral'], c: 0, e: 'A Lei Áurea é de 13 de maio de 1888.' },
          { t: 'mc', p: 'Qual região os holandeses ocuparam no século XVII?', o: ['Pernambuco', 'São Paulo', 'Rio Grande do Sul', 'Amazonas'], c: 0, e: 'Recife foi modernizada no governo de Nassau.' },
          { t: 'vf', p: 'O Brasil foi o país que mais recebeu africanos escravizados.', c: true, e: 'Cerca de 40% de todo o tráfico atlântico veio para cá.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Engenho', 'Produção de açúcar'], ['Palmares', 'Maior quilombo'], ['Zumbi', 'Líder de Palmares'], ['Nassau', 'Governo holandês']], e: 'A herança dessa história marca o Brasil até hoje.' }
        ] },
      { id: 'his-4-3', titulo: 'Ouro e revoltas',
        cartoes: [
          'No fim do século XVII, os <b>bandeirantes</b>, em expedições pelo interior, encontraram <b>ouro em Minas Gerais</b>. Cidades como Vila Rica (hoje Ouro Preto) cresceram, e em <b>1763</b> a capital passou de Salvador para o <b>Rio de Janeiro</b>.',
          'A Coroa cobrava o <b>quinto</b> (20% do ouro). Quando a cobrança atrasava, havia a <b>derrama</b>. Nas igrejas mineiras, brilhou o barroco de <b>Aleijadinho</b>.',
          'Contra os impostos, a <b>Inconfidência Mineira</b> (1789) planejou uma revolta, mas foi delatada. <b>Tiradentes</b> foi enforcado em <b>21 de abril de 1792</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual imposto a Coroa cobrava sobre o ouro?', o: ['O quinto', 'O dízimo', 'A talha', 'A corveia'], c: 0, e: '20% do ouro ia para Portugal.' },
          { t: 'mc', p: 'Em que ano Tiradentes foi executado?', o: ['1792', '1789', '1822', '1888'], c: 0, e: '1789 é o ano da conspiração.' },
          { t: 'mc', p: 'Quem foi Aleijadinho?', o: ['Escultor e arquiteto do barroco mineiro', 'Líder da Inconfidência', 'Governador de Minas', 'Bandeirante paulista'], c: 0, e: 'Os profetas de Congonhas são sua obra mais famosa.' },
          { t: 'vf', p: 'Em 1763, a capital da colônia passou de Salvador para o Rio de Janeiro.', c: true, e: 'O porto do Rio ficava mais perto das minas.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Quinto', '20% do ouro'], ['Derrama', 'Cobrança forçada de impostos'], ['Tiradentes', 'Inconfidência Mineira'], ['Bandeirantes', 'Expedições ao interior']], e: 'As bandeiras também capturavam e escravizavam indígenas.' }
        ] }
    ] },
    { titulo: 'Era das revoluções', licoes: [
      { id: 'his-5-1', titulo: 'Iluminismo',
        cartoes: [
          'No século XVIII, o <b>Iluminismo</b> defendeu a <b>razão</b> contra o absolutismo, a intolerância e os privilégios.',
          '<b>Montesquieu</b> (<i>O Espírito das Leis</i>, 1748) propôs a divisão em <b>três poderes</b>: Executivo, Legislativo e Judiciário. <b>Voltaire</b> lutou pela tolerância religiosa e pela liberdade de expressão. <b>Rousseau</b> defendeu a soberania popular.',
          '<b>Diderot e d\'Alembert</b> organizaram a <b>Enciclopédia</b>. Na economia, <b>Adam Smith</b> (<i>A Riqueza das Nações</i>, 1776) defendeu o liberalismo econômico.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem propôs a divisão em três poderes?', o: ['Montesquieu', 'Voltaire', 'Rousseau', 'Adam Smith'], c: 0, e: 'O poder deve frear o poder.' },
          { t: 'mc', p: 'Quem organizou a Enciclopédia?', o: ['Diderot e d\'Alembert', 'Locke e Hume', 'Marx e Engels', 'Voltaire e Rousseau'], c: 0, e: 'Ela reuniu o saber da época em dezenas de volumes.' },
          { t: 'mc', p: 'Quem escreveu A Riqueza das Nações?', o: ['Adam Smith', 'Karl Marx', 'John Locke', 'David Ricardo'], c: 0, e: 'É dele a imagem da "mão invisível" do mercado.' },
          { t: 'vf', p: 'O Iluminismo defendia o absolutismo.', c: false, e: 'Criticava o poder absoluto dos reis.' },
          { t: 'pares', p: 'Associe os pensadores', pares: [['Montesquieu', 'Três poderes'], ['Voltaire', 'Tolerância religiosa'], ['Rousseau', 'Soberania popular'], ['Adam Smith', 'Liberalismo econômico']], e: 'Essas ideias inspiraram as revoluções que vieram depois.' }
        ] },
      { id: 'his-5-2', titulo: 'Revoluções Americana e Francesa',
        cartoes: [
          'Em <b>4 de julho de 1776</b>, as treze colônias inglesas declararam a <b>independência dos Estados Unidos</b>.',
          'Na França, a crise levou à <b>Revolução Francesa</b>: em <b>14 de julho de 1789</b> caiu a <b>Bastilha</b>. Veio a <b>Declaração dos Direitos do Homem e do Cidadão</b>, e o lema "<b>Liberdade, Igualdade, Fraternidade</b>".',
          'A fase mais violenta foi o <b>Terror</b>, sob Robespierre, com execuções na guilhotina. Em 1799, <b>Napoleão</b> deu um golpe; em 1804 virou imperador, e foi derrotado em Waterloo em 1815.'
        ],
        questoes: [
          { t: 'mc', p: 'Quando caiu a Bastilha?', o: ['14 de julho de 1789', '4 de julho de 1776', '7 de setembro de 1822', '15 de novembro de 1889'], c: 0, e: 'É a data nacional da França.' },
          { t: 'mc', p: 'Qual era o lema da Revolução Francesa?', o: ['Liberdade, Igualdade, Fraternidade', 'Ordem e Progresso', 'Deus, Pátria e Família', 'Paz, Terra e Pão'], c: 0, e: '"Ordem e Progresso" está na bandeira do Brasil.' },
          { t: 'mc', p: 'Como se chamou a fase mais violenta da Revolução, sob Robespierre?', o: ['Terror', 'Diretório', 'Consulado', 'Restauração'], c: 0, e: 'O próprio Robespierre acabou guilhotinado em 1794.' },
          { t: 'vf', p: 'Napoleão se tornou imperador em 1804.', c: true, e: 'Ele mesmo colocou a coroa na cabeça.' },
          { t: 'pares', p: 'Associe as datas', pares: [['1776', 'Independência dos EUA'], ['1789', 'Queda da Bastilha'], ['1799', 'Golpe de Napoleão'], ['1815', 'Waterloo']], e: 'As invasões napoleônicas trouxeram a família real portuguesa ao Brasil.' }
        ] },
      { id: 'his-5-3', titulo: 'Revolução Industrial',
        cartoes: [
          'A <b>Revolução Industrial</b> começou na <b>Inglaterra</b>, por volta de 1760, com as fábricas têxteis e a <b>máquina a vapor</b> aperfeiçoada por <b>James Watt</b>, movida a carvão.',
          'Houve <b>êxodo rural</b>, cidades superlotadas, jornadas de mais de 14 horas e trabalho infantil. Os <b>ludistas</b> quebravam máquinas em protesto; depois vieram os <b>sindicatos</b>. Em 1848, Marx e Engels publicaram o <b>Manifesto Comunista</b>.',
          'A <b>Segunda Revolução Industrial</b>, no fim do século XIX, trouxe <b>eletricidade</b>, <b>petróleo</b> e aço.'
        ],
        questoes: [
          { t: 'mc', p: 'Em que país começou a Revolução Industrial?', o: ['Inglaterra', 'França', 'Estados Unidos', 'Alemanha'], c: 0, e: 'Tinha carvão, capital e colônias.' },
          { t: 'mc', p: 'Quem aperfeiçoou a máquina a vapor?', o: ['James Watt', 'Thomas Edison', 'Henry Ford', 'Isaac Newton'], c: 0, e: 'A unidade de potência, o watt, homenageia ele.' },
          { t: 'mc', p: 'O que faziam os ludistas?', o: ['Quebravam máquinas em protesto', 'Inventavam máquinas', 'Defendiam os donos das fábricas', 'Organizavam corridas de cavalo'], c: 0, e: 'O nome vem de um líder lendário, Ned Ludd.' },
          { t: 'vf', p: 'O Manifesto Comunista foi publicado em 1848.', c: true, e: 'Começa com: "Um espectro ronda a Europa".' },
          { t: 'pares', p: 'Associe os termos', pares: [['1ª Revolução Industrial', 'Vapor e carvão'], ['2ª Revolução Industrial', 'Eletricidade e petróleo'], ['Ludismo', 'Quebra de máquinas'], ['Marx', 'Manifesto Comunista']], e: 'Hoje fala-se de uma quarta revolução, a digital.' }
        ] }
    ] },
    { titulo: 'Brasil Império e República', licoes: [
      { id: 'his-6-1', titulo: 'Independência e Império',
        cartoes: [
          'Fugindo de Napoleão, a <b>família real portuguesa chegou ao Brasil em 1808</b>. Abriu os portos ao comércio e, em 1815, elevou o Brasil a Reino Unido a Portugal.',
          '<b>D. Pedro I</b> proclamou a <b>independência em 7 de setembro de 1822</b>. A Constituição de 1824 criou, além dos três poderes, o <b>Poder Moderador</b>, exclusivo do imperador.',
          'Depois do Período Regencial (1831–1840), <b>D. Pedro II</b> assumiu aos 14 anos, com o "golpe da maioridade", e governou até 1889. No seu reinado houve a <b>Guerra do Paraguai</b> (1864–1870).'
        ],
        questoes: [
          { t: 'mc', p: 'Quando a família real portuguesa chegou ao Brasil?', o: ['1808', '1822', '1500', '1889'], c: 0, e: 'Ela fugia da invasão de Portugal pelas tropas de Napoleão.' },
          { t: 'mc', p: 'Quando foi proclamada a independência?', o: ['7 de setembro de 1822', '15 de novembro de 1889', '22 de abril de 1500', '13 de maio de 1888'], c: 0, e: 'Às margens do riacho Ipiranga, em São Paulo.' },
          { t: 'mc', p: 'Qual quarto poder a Constituição de 1824 criou?', o: ['Moderador', 'Militar', 'Religioso', 'Popular'], c: 0, e: 'Dava ao imperador a palavra final sobre os outros poderes.' },
          { t: 'vf', p: 'D. Pedro II assumiu o trono antes dos 18 anos, com o golpe da maioridade.', c: true, e: 'Tinha 14 anos, em 1840.' },
          { t: 'pares', p: 'Associe as datas', pares: [['1808', 'Chegada da família real'], ['1822', 'Independência'], ['1824', 'Primeira Constituição'], ['1864', 'Início da Guerra do Paraguai']], e: 'O Império durou 67 anos.' }
        ] },
      { id: 'his-6-2', titulo: 'A abolição',
        cartoes: [
          'O fim da escravidão foi gradual e muito disputado. A <b>Lei Eusébio de Queirós</b> (1850) proibiu o tráfico de africanos; a do <b>Ventre Livre</b> (1871) libertou os filhos de escravizadas nascidos dali em diante; a dos <b>Sexagenários</b> (1885), os maiores de 60 anos.',
          'Em <b>13 de maio de 1888</b>, a <b>Lei Áurea</b>, assinada pela Princesa Isabel, aboliu a escravidão. O Brasil foi o <b>último país das Américas</b> a fazer isso, e sem medidas para integrar os libertos.',
          'Os abolicionistas incluíam <b>Joaquim Nabuco</b>, <b>José do Patrocínio</b>, <b>André Rebouças</b> e <b>Luís Gama</b>, ex-escravizado que, como advogado, libertou centenas de pessoas na Justiça.'
        ],
        questoes: [
          { t: 'mc', p: 'Em que ano foi assinada a Lei Áurea?', o: ['1888', '1850', '1871', '1889'], c: 0, e: 'Um ano e meio antes da República.' },
          { t: 'mc', p: 'Qual lei proibiu o tráfico de africanos para o Brasil?', o: ['Eusébio de Queirós', 'Ventre Livre', 'Sexagenários', 'Lei Áurea'], c: 0, e: 'Foi aprovada sob forte pressão da Inglaterra.' },
          { t: 'mc', p: 'Quem foi Luís Gama?', o: ['Advogado ex-escravizado que libertou centenas na Justiça', 'O imperador do Brasil', 'O autor da Lei Áurea', 'Um bandeirante'], c: 0, e: 'Foi vendido como escravo pelo próprio pai e se libertou estudando.' },
          { t: 'vf', p: 'O Brasil foi o último país das Américas a abolir a escravidão.', c: true, e: 'Cuba aboliu em 1886; o Brasil, em 1888.' },
          { t: 'pares', p: 'Associe as leis', pares: [['1850', 'Eusébio de Queirós'], ['1871', 'Ventre Livre'], ['1885', 'Sexagenários'], ['1888', 'Lei Áurea']], e: 'Foram quase 40 anos entre o fim do tráfico e a abolição.' }
        ] },
      { id: 'his-6-3', titulo: 'República e Era Vargas',
        cartoes: [
          'A <b>República</b> foi proclamada em <b>15 de novembro de 1889</b> pelo marechal <b>Deodoro da Fonseca</b>. Na República Velha, a <b>política do café com leite</b> alternava no poder as elites de <b>São Paulo e Minas Gerais</b>, e os coronéis controlavam o voto no interior.',
          'A <b>Revolução de 1930</b> levou <b>Getúlio Vargas</b> ao poder. Em 1937 ele instaurou uma ditadura, o <b>Estado Novo</b>, que durou até 1945.',
          'Vargas criou o <b>salário mínimo</b> (1940) e a <b>CLT</b> (1943). Voltou eleito em 1951, criou a <b>Petrobras</b> (1953) e se suicidou em 1954, deixando a frase "saio da vida para entrar na História".'
        ],
        questoes: [
          { t: 'mc', p: 'Quem proclamou a República?', o: ['Deodoro da Fonseca', 'Getúlio Vargas', 'D. Pedro II', 'Floriano Peixoto'], c: 0, e: 'Em 15 de novembro de 1889, no Rio de Janeiro.' },
          { t: 'mc', p: 'A política do café com leite alternava no poder…', o: ['São Paulo e Minas Gerais', 'Rio e Bahia', 'Pernambuco e Ceará', 'Rio Grande do Sul e Paraná'], c: 0, e: 'Café de São Paulo, leite de Minas.' },
          { t: 'mc', p: 'Em que ano foi criada a CLT?', o: ['1943', '1888', '1964', '1988'], c: 0, e: 'Consolidação das Leis do Trabalho.' },
          { t: 'vf', p: 'O Estado Novo foi uma ditadura.', c: true, e: 'Teve censura, polícia política e Congresso fechado.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Deodoro', 'Proclamou a República'], ['Café com leite', 'SP e MG'], ['Estado Novo', '1937 a 1945'], ['Petrobras', '1953']], e: 'Vargas governou o Brasil por quase 19 anos no total.' }
        ] }
    ] },
    { titulo: 'Século XX', licoes: [
      { id: 'his-7-1', titulo: 'As guerras mundiais',
        cartoes: [
          'A <b>Primeira Guerra Mundial</b> (1914–1918) teve como estopim o assassinato do arquiduque <b>Francisco Ferdinando</b>, em Sarajevo. Foi a guerra das trincheiras. O <b>Tratado de Versalhes</b> (1919) puniu duramente a Alemanha.',
          'A <b>Segunda Guerra Mundial</b> (1939–1945) começou com a <b>invasão da Polônia</b> pela Alemanha nazista. No <b>Holocausto</b>, cerca de 6 milhões de judeus foram assassinados, além de ciganos, pessoas com deficiência e outros grupos.',
          'O Brasil enviou a <b>FEB</b> para lutar na <b>Itália</b>. A guerra terminou depois das bombas atômicas em <b>Hiroshima e Nagasaki</b> (agosto de 1945). No mesmo ano foi criada a <b>ONU</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual foi o estopim da Primeira Guerra Mundial?', o: ['O assassinato do arquiduque Francisco Ferdinando', 'A invasão da Polônia', 'O ataque a Pearl Harbor', 'A queda da Bastilha'], c: 0, e: 'Ele era herdeiro do Império Austro-Húngaro.' },
          { t: 'mc', p: 'Qual evento iniciou a Segunda Guerra Mundial?', o: ['A invasão da Polônia pela Alemanha', 'O assassinato de Francisco Ferdinando', 'A Revolução Russa', 'A bomba de Hiroshima'], c: 0, e: 'Em 1º de setembro de 1939.' },
          { t: 'mc', p: 'Onde lutaram os soldados brasileiros da FEB?', o: ['Itália', 'França', 'Japão', 'Rússia'], c: 0, e: 'A tomada de Monte Castelo é o episódio mais lembrado.' },
          { t: 'vf', p: 'A ONU foi criada em 1945.', c: true, e: 'Para tentar evitar uma nova guerra mundial.' },
          { t: 'pares', p: 'Associe as datas', pares: [['1914', 'Início da Primeira Guerra'], ['1919', 'Tratado de Versalhes'], ['1939', 'Início da Segunda Guerra'], ['1945', 'Hiroshima e Nagasaki']], e: 'As duras condições de Versalhes ajudaram a abrir caminho para o nazismo.' }
        ] },
      { id: 'his-7-2', titulo: 'Guerra Fria',
        cartoes: [
          'Depois de 1945, o mundo se dividiu entre os <b>EUA</b> (capitalismo) e a <b>URSS</b> (socialismo). Foi a <b>Guerra Fria</b> (1947–1991): os dois nunca lutaram diretamente, mas disputaram armas, influência e o espaço.',
          'Cada lado tinha sua aliança militar: a <b>OTAN</b>, liderada pelos EUA, e o <b>Pacto de Varsóvia</b>, pela URSS. O momento mais perigoso foi a <b>Crise dos Mísseis em Cuba</b> (1962). Houve guerras indiretas, como na Coreia e no Vietnã.',
          'O <b>Muro de Berlim</b> (1961–1989) era o símbolo da divisão. Sua queda, em 1989, e o fim da <b>URSS em 1991</b> encerraram a Guerra Fria.'
        ],
        questoes: [
          { t: 'mc', p: 'Quando caiu o Muro de Berlim?', o: ['1989', '1961', '1991', '1945'], c: 0, e: 'Em 9 de novembro de 1989.' },
          { t: 'mc', p: 'Onde aconteceu a crise dos mísseis de 1962?', o: ['Cuba', 'Coreia', 'Vietnã', 'Alemanha'], c: 0, e: 'Foram 13 dias à beira de uma guerra nuclear.' },
          { t: 'mc', p: 'Quando a União Soviética deixou de existir?', o: ['1991', '1989', '1945', '2001'], c: 0, e: 'Em dezembro de 1991.' },
          { t: 'vf', p: 'EUA e URSS lutaram diretamente um contra o outro numa guerra declarada.', c: false, e: 'Por isso o nome "Guerra Fria".' },
          { t: 'pares', p: 'Associe os termos', pares: [['Muro de Berlim', '1961 a 1989'], ['Crise dos Mísseis', '1962'], ['OTAN', 'Aliança liderada pelos EUA'], ['Pacto de Varsóvia', 'Aliança soviética']], e: 'A corrida espacial, que você viu em Astronomia, faz parte dessa disputa.' }
        ] },
      { id: 'his-7-3', titulo: 'Ditadura e redemocratização',
        cartoes: [
          'Em <b>1964</b>, um golpe militar derrubou o presidente <b>João Goulart</b>. O <b>AI-5</b>, de 1968, endureceu o regime: fechou o Congresso, instituiu a censura e suspendeu garantias. Houve prisões, tortura e mortes de opositores.',
          'A abertura foi lenta. Veio a <b>Lei da Anistia</b> (1979). Em 1984, o movimento <b>Diretas Já</b> encheu as ruas, mas a emenda das eleições diretas foi rejeitada, e em 1985 Tancredo Neves foi eleito de forma indireta.',
          'Tancredo morreu antes da posse e José Sarney assumiu. A <b>Constituição Cidadã</b> veio em <b>1988</b>, e a primeira eleição direta para presidente aconteceu em <b>1989</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Em que ano aconteceu o golpe militar no Brasil?', o: ['1964', '1968', '1985', '1954'], c: 0, e: 'O regime militar durou até 1985.' },
          { t: 'mc', p: 'O que foi o AI-5?', o: ['O ato que endureceu a ditadura em 1968', 'A lei que libertou os escravizados', 'A Constituição de 1988', 'Um plano econômico'], c: 0, e: 'Ato Institucional nº 5.' },
          { t: 'mc', p: 'Em que ano foi promulgada a Constituição Cidadã?', o: ['1988', '1985', '1964', '1891'], c: 0, e: 'É a Constituição em vigor até hoje.' },
          { t: 'vf', p: 'O movimento Diretas Já conseguiu eleições diretas para presidente já em 1985.', c: false, e: 'A emenda foi rejeitada; a eleição de 1985 ainda foi indireta.' },
          { t: 'pares', p: 'Associe as datas', pares: [['1964', 'Golpe militar'], ['1968', 'AI-5'], ['1979', 'Lei da Anistia'], ['1988', 'Constituição Cidadã']], e: 'A democracia brasileira atual nasceu desse processo.' }
        ] }
    ] }
  ]
});
