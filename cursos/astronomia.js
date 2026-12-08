(window.CURSOS = window.CURSOS || []).push({
  id: 'astronomia', nome: 'Astronomia', cor: '#2b3480', icone: 'planeta',
  descricao: 'Uma viagem do nosso quintal cósmico até o limite do universo observável: Sol, planetas, estrelas e galáxias.',
  unidades: [
    { titulo: 'O Sistema Solar', licoes: [
      { id: 'ast-1-1', titulo: 'O Sol',
        cartoes: [
          'O Sol é uma <b>estrela</b> de tipo G (uma anã amarela) com cerca de <b>4,6 bilhões de anos</b>. Ele concentra cerca de <b>99,8% da massa</b> de todo o Sistema Solar.',
          'Sua energia vem da <b>fusão nuclear</b>: no núcleo, a cerca de 15 milhões de °C, núcleos de <b>hidrogênio</b> se fundem e formam <b>hélio</b>.',
          'A luz do Sol leva cerca de <b>8 minutos e 20 segundos</b> para chegar à Terra. Olhar o Sol é olhar o passado.'
        ],
        questoes: [
          { t: 'mc', p: 'De onde vem a energia do Sol?', o: ['Da fusão nuclear', 'Da queima de carvão', 'Da fissão de urânio', 'De reações com oxigênio'], c: 0, e: 'Hidrogênio se funde em hélio no núcleo, liberando enorme energia.' },
          { t: 'mc', p: 'Quanto tempo a luz do Sol leva para chegar à Terra?', o: ['Cerca de 8 minutos', 'Instantaneamente', 'Cerca de 1 hora', 'Cerca de 1 segundo'], c: 0, e: 'A luz viaja a cerca de 300 mil km/s e o Sol está a uns 150 milhões de km.' },
          { t: 'vf', p: 'O Sol é uma estrela.', c: true, e: 'É uma estrela comum, de tamanho médio, como bilhões de outras na Via Láctea.' },
          { t: 'mc', p: 'Qual fração da massa do Sistema Solar está no Sol?', o: ['Cerca de 99,8%', 'Cerca de 50%', 'Cerca de 10%', 'Cerca de 75%'], c: 0, e: 'Júpiter fica com a maior parte do resto.' },
          { t: 'mc', p: 'Qual a idade aproximada do Sol?', o: ['4,6 bilhões de anos', '6 mil anos', '13,8 bilhões de anos', '460 milhões de anos'], c: 0, e: '13,8 bilhões de anos é a idade estimada do universo.' }
        ] },
      { id: 'ast-1-2', titulo: 'Os planetas',
        cartoes: [
          'Em ordem a partir do Sol: <b>Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno</b>.',
          'Os quatro primeiros são <b>rochosos</b>. Júpiter e Saturno são <b>gigantes gasosos</b>; Urano e Netuno, <b>gigantes de gelo</b>. Júpiter é o maior de todos.',
          '<b>Vênus</b> é o planeta mais quente (cerca de 460 °C) por causa do forte efeito estufa. Em 2006, a União Astronômica Internacional reclassificou <b>Plutão</b> como <b>planeta anão</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é o maior planeta do Sistema Solar?', o: ['Júpiter', 'Saturno', 'Netuno', 'Terra'], c: 0, e: 'Caberiam mais de mil Terras dentro de Júpiter.' },
          { t: 'mc', p: 'Qual é o planeta mais quente?', o: ['Vênus', 'Mercúrio', 'Marte', 'Júpiter'], c: 0, e: 'Mercúrio é o mais próximo, mas Vênus retém o calor com sua atmosfera densa de CO₂.' },
          { t: 'vf', p: 'Desde 2006, Plutão é classificado como planeta anão.', c: true, e: 'Ele não "limpou" sua órbita de outros corpos, um dos critérios para ser planeta.' },
          { t: 'mc', p: 'Qual planeta é o mais próximo do Sol?', o: ['Mercúrio', 'Vênus', 'Terra', 'Marte'], c: 0, e: 'Mercúrio completa uma volta no Sol em 88 dias.' },
          { t: 'mc', p: 'Qual é conhecido como "planeta vermelho"?', o: ['Marte', 'Júpiter', 'Vênus', 'Urano'], c: 0, e: 'A cor vem do óxido de ferro na superfície.' }
        ] },
      { id: 'ast-1-3', titulo: 'A Terra e a Lua',
        cartoes: [
          'As <b>estações do ano</b> acontecem porque o eixo da Terra é <b>inclinado cerca de 23,5°</b>, não porque a Terra se aproxima ou se afasta do Sol.',
          'As <b>fases da Lua</b> dependem das posições do Sol, da Terra e da Lua; o ciclo completo dura cerca de <b>29,5 dias</b>. Na <b>Lua nova</b>, ela está entre a Terra e o Sol.',
          'No <b>eclipse solar</b>, a Lua passa entre o Sol e a Terra. No <b>eclipse lunar</b>, a Terra fica entre o Sol e a Lua. E vemos sempre a <b>mesma face</b> da Lua, porque ela gira em torno de si no mesmo tempo em que orbita a Terra.'
        ],
        questoes: [
          { t: 'mc', p: 'O que causa as estações do ano?', o: ['A inclinação do eixo da Terra', 'A distância entre Terra e Sol', 'As fases da Lua', 'A rotação do Sol'], c: 0, e: 'Por isso é verão no Brasil quando é inverno na Europa.' },
          { t: 'mc', p: 'Quando acontece um eclipse solar?', o: ['Quando a Lua passa entre o Sol e a Terra', 'Quando a Terra passa entre o Sol e a Lua', 'Na Lua cheia', 'Quando o Sol se apaga'], c: 0, e: 'A sombra da Lua cai sobre parte da Terra.' },
          { t: 'mc', p: 'Quanto dura o ciclo completo das fases da Lua?', o: ['Cerca de 29,5 dias', '7 dias', '365 dias', '24 horas'], c: 0, e: 'É o mês sinódico, base de muitos calendários antigos.' },
          { t: 'vf', p: 'Da Terra, vemos sempre a mesma face da Lua.', c: true, e: 'É a rotação sincronizada: uma volta em torno de si a cada volta em torno da Terra.' },
          { t: 'mc', p: 'Em qual fase a Lua está entre a Terra e o Sol?', o: ['Lua nova', 'Lua cheia', 'Quarto crescente', 'Quarto minguante'], c: 0, e: 'O lado iluminado fica voltado para longe de nós, e a Lua quase some.' }
        ] }
    ] },
    { titulo: 'Observando o céu', licoes: [
      { id: 'ast-2-1', titulo: 'Constelações',
        cartoes: [
          'A União Astronômica Internacional divide o céu em <b>88 constelações</b> oficiais. Elas são regiões do céu, não grupos reais: as estrelas de uma constelação costumam estar a distâncias muito diferentes de nós.',
          'O <b>Cruzeiro do Sul</b> ajuda a achar o <b>polo sul celeste</b> e aparece na bandeira do Brasil. Em <b>Órion</b> ficam as <b>Três Marias</b>, o cinturão do caçador.',
          'O Sol parece passar por uma faixa de constelações ao longo do ano: as do <b>zodíaco</b>. Astronomicamente são 13, contando <b>Ofiúco</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quantas constelações oficiais existem?', o: ['88', '12', '13', '100'], c: 0, e: 'Os limites foram definidos pela UAI entre 1922 e 1930.' },
          { t: 'mc', p: 'O Cruzeiro do Sul ajuda a encontrar…', o: ['O sul', 'O norte', 'O planeta Marte', 'A Lua cheia'], c: 0, e: 'Prolongue o braço maior da cruz cerca de 4,5 vezes e você chega perto do polo sul celeste.' },
          { t: 'vf', p: 'As estrelas de uma constelação estão sempre próximas umas das outras no espaço.', c: false, e: 'Elas só parecem próximas vistas da Terra.' },
          { t: 'mc', p: 'As Três Marias fazem parte de qual constelação?', o: ['Órion', 'Escorpião', 'Cruzeiro do Sul', 'Ursa Maior'], c: 0, e: 'São as estrelas Alnitak, Alnilam e Mintaka.' },
          { t: 'pares', p: 'Associe cada constelação', pares: [['Cruzeiro do Sul', 'Indica o sul'], ['Órion', 'Três Marias'], ['Escorpião', 'Estrela Antares'], ['Ofiúco', '13ª do zodíaco']], e: 'Antares é uma supergigante vermelha, o "coração" do Escorpião.' }
        ] },
      { id: 'ast-2-2', titulo: 'O céu em movimento',
        cartoes: [
          'A Terra gira de oeste para leste. Por isso o Sol, a Lua e as estrelas parecem <b>nascer a leste</b> e <b>se pôr a oeste</b>.',
          'O <b>ano-luz</b> é uma medida de <b>distância</b>: o quanto a luz percorre em um ano, cerca de <b>9,46 trilhões de km</b>. A estrela mais próxima depois do Sol é <b>Proxima Centauri</b>, a cerca de 4,2 anos-luz.',
          'A estrela mais brilhante do céu noturno é <b>Sirius</b>. A "estrela d\'alva", que brilha forte perto do amanhecer, na verdade é o <b>planeta Vênus</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'De que lado o Sol nasce?', o: ['Leste', 'Oeste', 'Norte', 'Sul'], c: 0, e: 'É um efeito da rotação da Terra para leste.' },
          { t: 'mc', p: 'O ano-luz é uma unidade de…', o: ['Distância', 'Tempo', 'Velocidade', 'Brilho'], c: 0, e: 'Apesar do nome, mede o caminho que a luz faz em um ano.' },
          { t: 'mc', p: 'Qual a estrela mais próxima da Terra depois do Sol?', o: ['Proxima Centauri', 'Sirius', 'Betelgeuse', 'Estrela Polar'], c: 0, e: 'Faz parte do sistema Alfa Centauri, visível no céu do sul.' },
          { t: 'vf', p: 'A "estrela d\'alva" é, na verdade, o planeta Vênus.', c: true, e: 'Depois da Lua, Vênus é o objeto mais brilhante do céu noturno.' },
          { t: 'mc', p: 'Qual a estrela mais brilhante do céu noturno?', o: ['Sirius', 'Antares', 'Polaris', 'Rigel'], c: 0, e: 'Sirius fica na constelação do Cão Maior, a 8,6 anos-luz.' }
        ] },
      { id: 'ast-2-3', titulo: 'Telescópios',
        cartoes: [
          'Em <b>1609–1610</b>, <b>Galileu</b> apontou um telescópio para o céu e viu crateras na Lua, as fases de Vênus e <b>quatro luas de Júpiter</b>, hoje chamadas luas galileanas.',
          'O <b>refrator</b> usa <b>lentes</b>; o <b>refletor</b>, inventado por <b>Newton</b>, usa <b>espelhos</b>. Os grandes telescópios atuais são refletores.',
          'Acima da atmosfera, a imagem fica mais nítida. O <b>Hubble</b> foi lançado em <b>1990</b>; o <b>James Webb</b>, em 2021, observa sobretudo no <b>infravermelho</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'O que Galileu descobriu ao observar Júpiter?', o: ['Quatro luas', 'Anéis', 'A Grande Mancha Vermelha', 'Água líquida'], c: 0, e: 'Io, Europa, Ganimedes e Calisto: prova de que nem tudo gira em torno da Terra.' },
          { t: 'mc', p: 'Um telescópio refletor usa…', o: ['Espelhos', 'Apenas lentes', 'Ondas de rádio', 'Prismas'], c: 0, e: 'Newton construiu o primeiro refletor prático em 1668.' },
          { t: 'mc', p: 'O telescópio James Webb observa principalmente em qual luz?', o: ['Infravermelho', 'Raios X', 'Ultravioleta', 'Ondas de rádio'], c: 0, e: 'O infravermelho atravessa poeira e mostra galáxias muito distantes.' },
          { t: 'vf', p: 'O telescópio espacial Hubble foi lançado em 1990.', c: true, e: 'Foi levado ao espaço pelo ônibus espacial Discovery.' },
          { t: 'pares', p: 'Associe os nomes', pares: [['Galileu', 'Luas de Júpiter'], ['Newton', 'Telescópio refletor'], ['Hubble', 'Lançado em 1990'], ['James Webb', 'Infravermelho']], e: 'Quatro séculos separam a luneta de Galileu do James Webb.' }
        ] }
    ] },
    { titulo: 'A vida das estrelas', licoes: [
      { id: 'ast-3-1', titulo: 'O nascimento das estrelas',
        cartoes: [
          'Estrelas nascem em <b>nebulosas</b>, nuvens de gás e poeira. A <b>gravidade</b> faz partes da nuvem colapsarem e esquentarem, formando uma protoestrela. Quando o centro passa de cerca de 10 milhões de °C, começa a <b>fusão</b> do hidrogênio: nasceu uma estrela.',
          'A <b>Nebulosa de Órion</b>, visível a olho nu como uma mancha na "espada" de Órion, é um berçário de estrelas.',
          'A <b>cor</b> revela a temperatura: estrelas <b>azuis</b> são as mais quentes (acima de 10.000 K); as <b>vermelhas</b>, as mais frias (cerca de 3.000 K). O Sol, com cerca de 5.800 K na superfície, é branco-amarelado.'
        ],
        questoes: [
          { t: 'mc', p: 'Onde as estrelas nascem?', o: ['Em nebulosas', 'Em buracos negros', 'Dentro de planetas', 'Em cometas'], c: 0, e: 'Nebulosa vem do latim para "névoa".' },
          { t: 'mc', p: 'Qual cor indica a estrela mais quente?', o: ['Azul', 'Vermelha', 'Laranja', 'Amarela'], c: 0, e: 'É o contrário das torneiras: azul é o mais quente.' },
          { t: 'mc', p: 'Qual força faz a nuvem de gás colapsar?', o: ['Gravidade', 'Magnetismo', 'Atrito', 'Vento solar'], c: 0, e: 'A gravidade junta a matéria até a fusão começar.' },
          { t: 'vf', p: 'Estrelas vermelhas são mais quentes que as azuis.', c: false, e: 'As azuis são as mais quentes.' },
          { t: 'mc', p: 'Qual a temperatura aproximada da superfície do Sol?', o: ['5.800 K', '580 K', '15 milhões K', '58 K'], c: 0, e: '15 milhões de graus é a temperatura do núcleo.' }
        ] },
      { id: 'ast-3-2', titulo: 'Gigantes e anãs',
        cartoes: [
          'Quando o hidrogênio do núcleo acaba, uma estrela como o Sol incha e vira uma <b>gigante vermelha</b>. Isso deve acontecer com o Sol daqui a cerca de <b>5 bilhões de anos</b>.',
          'Depois ela expele as camadas externas, formando uma <b>nebulosa planetária</b>. O nome é antigo e enganoso: não tem nada a ver com planetas.',
          'O que sobra é uma <b>anã branca</b>: um núcleo do tamanho da Terra, densíssimo, que vai esfriando. Já <b>Betelgeuse</b>, no ombro de Órion, é uma <b>supergigante vermelha</b>, bem maior que o Sol.'
        ],
        questoes: [
          { t: 'mc', p: 'O que acontecerá com o Sol no fim da vida?', o: ['Vira gigante vermelha e depois anã branca', 'Explode como supernova', 'Vira buraco negro', 'Some sem deixar nada'], c: 0, e: 'O Sol não tem massa suficiente para virar supernova.' },
          { t: 'mc', p: 'Daqui a quanto tempo o Sol deve virar gigante vermelha?', o: ['Cerca de 5 bilhões de anos', 'Cerca de 5 mil anos', 'Cerca de 500 anos', 'Já virou'], c: 0, e: 'Ele está mais ou menos na metade da vida.' },
          { t: 'mc', p: 'O que é uma nebulosa planetária?', o: ['Camadas de gás expelidas por uma estrela no fim da vida', 'Uma nuvem onde nascem planetas', 'Um grupo de planetas', 'Um tipo de galáxia'], c: 0, e: 'Os primeiros astrônomos acharam que pareciam discos de planetas.' },
          { t: 'vf', p: 'O Sol vai explodir como uma supernova.', c: false, e: 'Só estrelas com cerca de 8 vezes a massa do Sol ou mais explodem assim.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Gigante vermelha', 'Estrela inchada no fim da vida'], ['Nebulosa planetária', 'Camadas expelidas'], ['Anã branca', 'Núcleo denso que sobra'], ['Betelgeuse', 'Supergigante vermelha']], e: 'Uma colher de chá de anã branca pesaria toneladas.' }
        ] },
      { id: 'ast-3-3', titulo: 'Supernovas e buracos negros',
        cartoes: [
          'Estrelas com mais de cerca de <b>8 massas solares</b> terminam numa explosão: a <b>supernova</b>. Ela espalha elementos pesados pelo espaço. O cálcio dos seus ossos e o ferro do seu sangue foram feitos em estrelas: somos <b>poeira de estrelas</b>.',
          'O núcleo que sobra vira uma <b>estrela de nêutrons</b> (as que giram e emitem pulsos são os <b>pulsares</b>) ou, se for massivo demais, um <b>buraco negro</b>, de onde nem a luz escapa.',
          'A fronteira sem volta é o <b>horizonte de eventos</b>. A primeira imagem de um buraco negro, o da galáxia M87, saiu em <b>2019</b>. Em 2022 veio a do <b>Sagittarius A*</b>, no centro da Via Láctea.'
        ],
        questoes: [
          { t: 'mc', p: 'O que é uma supernova?', o: ['A explosão de uma estrela massiva', 'Uma estrela nascendo', 'Um planeta novo', 'Um cometa brilhante'], c: 0, e: 'Por algumas semanas, ela pode brilhar mais que uma galáxia inteira.' },
          { t: 'mc', p: 'O que caracteriza um buraco negro?', o: ['Nem a luz escapa dele', 'É um buraco no espaço vazio', 'É uma estrela apagada e fria', 'Suga tudo no universo'], c: 0, e: 'De longe, ele atrai como qualquer objeto da mesma massa.' },
          { t: 'mc', p: 'Em que ano saiu a primeira imagem de um buraco negro?', o: ['2019', '1969', '2001', '1915'], c: 0, e: 'Foi feita pelo Event Horizon Telescope, uma rede de radiotelescópios.' },
          { t: 'vf', p: 'O cálcio dos nossos ossos foi formado no interior de estrelas.', c: true, e: 'Quase todos os elementos além do hidrogênio e do hélio vieram das estrelas.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Pulsar', 'Estrela de nêutrons girando'], ['Horizonte de eventos', 'Ponto sem retorno'], ['Sagittarius A*', 'Buraco negro da Via Láctea'], ['Supernova', 'Espalha elementos pesados']], e: 'Sagittarius A* tem cerca de 4 milhões de massas solares.' }
        ] }
    ] },
    { titulo: 'Galáxias', licoes: [
      { id: 'ast-4-1', titulo: 'A Via Láctea',
        cartoes: [
          'A <b>Via Láctea</b> é uma galáxia <b>espiral barrada</b>, com cerca de 100 a 400 bilhões de estrelas e uns <b>100 mil anos-luz</b> de diâmetro.',
          'O Sol fica a cerca de 26 mil anos-luz do centro, num braço menor, o Braço de Órion. Ele leva cerca de <b>230 milhões de anos</b> para dar uma volta completa na galáxia.',
          'A faixa leitosa que vemos no céu escuro é o <b>disco da galáxia visto de dentro</b>. No centro há um buraco negro supermassivo, o <b>Sagittarius A*</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Que tipo de galáxia é a Via Láctea?', o: ['Espiral barrada', 'Elíptica', 'Irregular', 'Anã esférica'], c: 0, e: 'A barra central foi confirmada por observações em infravermelho.' },
          { t: 'mc', p: 'Qual o diâmetro aproximado da Via Láctea?', o: ['100 mil anos-luz', '100 anos-luz', '10 milhões de anos-luz', '1 ano-luz'], c: 0, e: 'A luz leva 100 mil anos para cruzá-la.' },
          { t: 'mc', p: 'Quanto tempo o Sol leva para dar uma volta na galáxia?', o: ['Cerca de 230 milhões de anos', '1 ano', 'Cerca de 10 mil anos', 'Cerca de 13 bilhões de anos'], c: 0, e: 'Da última vez que o Sol esteve neste ponto, os dinossauros estavam surgindo.' },
          { t: 'vf', p: 'A faixa da Via Láctea no céu é o disco da galáxia visto de dentro.', c: true, e: 'Em cidades, a poluição luminosa esconde essa faixa.' },
          { t: 'mc', p: 'O que existe no centro da Via Láctea?', o: ['Um buraco negro supermassivo', 'O Sol', 'Uma estrela azul gigante', 'Nada'], c: 0, e: 'Seu nome é Sagittarius A*.' }
        ] },
      { id: 'ast-4-2', titulo: 'Tipos de galáxias',
        cartoes: [
          '<b>Edwin Hubble</b> classificou as galáxias em <b>espirais</b>, <b>elípticas</b> e <b>irregulares</b>. Estima-se que o universo observável tenha centenas de bilhões a trilhões delas.',
          '<b>Andrômeda</b> é a grande galáxia mais próxima, a cerca de <b>2,5 milhões de anos-luz</b>, e pode ser vista a olho nu num céu escuro. Ela deve colidir com a Via Láctea em uns 4 a 5 bilhões de anos.',
          'As <b>Nuvens de Magalhães</b> são galáxias irregulares pequenas, bem visíveis no céu do hemisfério sul. Junto com Andrômeda e outras, formamos o <b>Grupo Local</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a grande galáxia mais próxima da Via Láctea?', o: ['Andrômeda', 'Sombrero', 'M87', 'Triângulo'], c: 0, e: 'A Triângulo também é vizinha, mas é menor.' },
          { t: 'mc', p: 'Onde as Nuvens de Magalhães são visíveis?', o: ['No hemisfério sul', 'Só no Polo Norte', 'Só com telescópio espacial', 'Em qualquer lugar ao meio-dia'], c: 0, e: 'Os navegadores da expedição de Fernão de Magalhães as registraram.' },
          { t: 'mc', p: 'Quais são os tipos de galáxias na classificação de Hubble?', o: ['Espirais, elípticas e irregulares', 'Grandes, médias e pequenas', 'Quentes, mornas e frias', 'Jovens, adultas e velhas'], c: 0, e: 'É o famoso "diagrama do diapasão".' },
          { t: 'vf', p: 'Andrômeda pode ser vista a olho nu num céu escuro.', c: true, e: 'É o objeto mais distante visível a olho nu.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Andrômeda', 'A 2,5 milhões de anos-luz'], ['Nuvens de Magalhães', 'Irregulares do céu do sul'], ['Grupo Local', 'Nosso grupo de galáxias'], ['Hubble', 'Classificou as galáxias']], e: 'Quando você olha Andrômeda, vê uma luz de 2,5 milhões de anos atrás.' }
        ] },
      { id: 'ast-4-3', titulo: 'Medindo o universo',
        cartoes: [
          'A <b>unidade astronômica</b> (UA) é a distância Terra–Sol: cerca de <b>150 milhões de km</b>. Para estrelas próximas usa-se a <b>paralaxe</b>, o pequeno deslocamento aparente de uma estrela quando a Terra muda de posição na órbita. Daí vem o <b>parsec</b>, cerca de 3,26 anos-luz.',
          'Para distâncias maiores, usam-se "<b>velas-padrão</b>", objetos de brilho conhecido. Em 1912, <b>Henrietta Leavitt</b> descobriu que as estrelas <b>cefeidas</b> pulsam num ritmo ligado ao seu brilho real. As <b>supernovas do tipo Ia</b> servem para distâncias ainda maiores.',
          'Olhar longe é olhar o passado: a luz de uma galáxia a 10 milhões de anos-luz saiu dela há 10 milhões de anos.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto vale uma unidade astronômica (UA)?', o: ['Cerca de 150 milhões de km', 'Cerca de 1 ano-luz', 'Cerca de 384 mil km', 'Cerca de 1 milhão de km'], c: 0, e: '384 mil km é a distância Terra–Lua.' },
          { t: 'mc', p: 'Quanto vale um parsec?', o: ['Cerca de 3,26 anos-luz', 'Cerca de 1 UA', 'Cerca de 100 anos-luz', 'Cerca de 1 km'], c: 0, e: 'O nome vem de "paralaxe de um segundo de arco".' },
          { t: 'mc', p: 'O que Henrietta Leavitt descobriu?', o: ['A relação entre o período e o brilho das cefeidas', 'A expansão do universo', 'O primeiro exoplaneta', 'A radiação cósmica de fundo'], c: 0, e: 'Foi essa régua que Hubble usou para medir a distância de Andrômeda.' },
          { t: 'vf', p: 'Ver uma galáxia a 10 milhões de anos-luz é ver a luz que saiu dela há 10 milhões de anos.', c: true, e: 'Telescópios são máquinas do tempo.' },
          { t: 'pares', p: 'Associe as réguas cósmicas', pares: [['Paralaxe', 'Deslocamento aparente'], ['UA', 'Distância Terra–Sol'], ['Cefeida', 'Estrela pulsante usada como régua'], ['Supernova Ia', 'Régua para grandes distâncias']], e: 'Cada método calibra o seguinte: é a "escada de distâncias".' }
        ] }
    ] },
    { titulo: 'Cosmologia', licoes: [
      { id: 'ast-5-1', titulo: 'O universo em expansão',
        cartoes: [
          'Em 1927, <b>Georges Lemaître</b>, padre e físico belga, propôs que o universo está se expandindo. Em 1929, <b>Edwin Hubble</b> mostrou que as galáxias se afastam, e <b>mais rápido quanto mais distantes</b>: é a lei de Hubble–Lemaître.',
          'A evidência é o <b>desvio para o vermelho</b> (redshift): a luz de quem se afasta chega "esticada", com comprimento de onda maior, como no efeito Doppler do som.',
          'Não é uma explosão a partir de um ponto: é o <b>próprio espaço que se estica</b>, como pontos desenhados num balão que enche.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem mostrou em 1929 que as galáxias se afastam?', o: ['Edwin Hubble', 'Albert Einstein', 'Isaac Newton', 'Galileu'], c: 0, e: 'Lemaître já tinha proposto a ideia em 1927.' },
          { t: 'mc', p: 'O desvio para o vermelho indica que uma galáxia…', o: ['Está se afastando', 'Está se aproximando', 'Está parada', 'É muito quente'], c: 0, e: 'Se estivesse se aproximando, haveria desvio para o azul.' },
          { t: 'mc', p: 'O que é, de fato, a expansão do universo?', o: ['O próprio espaço se esticando', 'Galáxias fugindo de um centro', 'Estrelas crescendo', 'A Terra se afastando do Sol'], c: 0, e: 'Não há um centro: de qualquer galáxia, as outras parecem se afastar.' },
          { t: 'vf', p: 'Galáxias mais distantes se afastam mais rápido que as próximas.', c: true, e: 'É a relação descoberta por Hubble e Lemaître.' },
          { t: 'mc', p: 'Georges Lemaître era…', o: ['Padre e físico belga', 'Astronauta americano', 'Filósofo grego', 'Navegador português'], c: 0, e: 'Ele chamava o estado inicial de "átomo primordial".' }
        ] },
      { id: 'ast-5-2', titulo: 'O Big Bang',
        cartoes: [
          'O universo começou num estado <b>muito quente e denso</b> há cerca de <b>13,8 bilhões de anos</b> e vem se expandindo e esfriando desde então. O nome "Big Bang" foi dado, em tom de ironia, por um crítico da teoria, <b>Fred Hoyle</b>.',
          'Grande evidência: a <b>radiação cósmica de fundo</b>, o "eco" desse início, descoberta por acaso em <b>1965</b> por <b>Penzias e Wilson</b>. Hoje ela tem cerca de <b>2,7 K</b>.',
          'A teoria também prevê corretamente a abundância de <b>hidrogênio e hélio</b>, os elementos mais comuns do universo. As primeiras estrelas surgiram algumas centenas de milhões de anos depois.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a idade estimada do universo?', o: ['13,8 bilhões de anos', '4,6 bilhões de anos', '6 mil anos', '100 bilhões de anos'], c: 0, e: '4,6 bilhões de anos é a idade do Sol.' },
          { t: 'mc', p: 'Quem descobriu a radiação cósmica de fundo, em 1965?', o: ['Penzias e Wilson', 'Hubble e Lemaître', 'Watson e Crick', 'Kepler e Brahe'], c: 0, e: 'Eles acharam que o ruído da antena era sujeira de pombos.' },
          { t: 'mc', p: 'Qual a temperatura atual da radiação cósmica de fundo?', o: ['Cerca de 2,7 K', 'Cerca de 2.700 K', 'Cerca de 27 °C', 'Zero absoluto'], c: 0, e: 'É um brilho fraquíssimo em micro-ondas.' },
          { t: 'vf', p: 'O nome "Big Bang" foi criado por um crítico da teoria.', c: true, e: 'Fred Hoyle defendia um universo estacionário, sem começo.' },
          { t: 'mc', p: 'Quais são os elementos mais abundantes do universo?', o: ['Hidrogênio e hélio', 'Ferro e ouro', 'Oxigênio e carbono', 'Nitrogênio e neônio'], c: 0, e: 'Juntos, são cerca de 98% da matéria comum.' }
        ] },
      { id: 'ast-5-3', titulo: 'Matéria e energia escuras',
        cartoes: [
          'Tudo o que vemos (estrelas, planetas, gás, nós) é só cerca de <b>5%</b> do conteúdo do universo. Cerca de <b>27%</b> é <b>matéria escura</b> e cerca de <b>68%</b> é <b>energia escura</b>.',
          '<b>Vera Rubin</b> mostrou nos anos 1970 que as estrelas da borda das galáxias giram rápido demais para a matéria visível. Há uma massa invisível segurando tudo: a matéria escura. Ainda não sabemos do que ela é feita.',
          'Em <b>1998</b>, observando supernovas, descobriu-se que a expansão do universo está <b>acelerando</b> (Nobel de 2011). A causa desconhecida foi chamada de energia escura.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto do universo é matéria comum?', o: ['Cerca de 5%', 'Cerca de 50%', 'Cerca de 95%', '100%'], c: 0, e: 'O resto é matéria escura e energia escura.' },
          { t: 'mc', p: 'O que Vera Rubin estudou para revelar a matéria escura?', o: ['A rotação das galáxias', 'Os anéis de Saturno', 'A radiação cósmica de fundo', 'As manchas solares'], c: 0, e: 'As curvas de rotação não batiam com a massa visível.' },
          { t: 'mc', p: 'Quando se descobriu que a expansão do universo está acelerando?', o: ['1998', '1929', '1965', '2019'], c: 0, e: 'Foi uma surpresa: esperava-se que a expansão estivesse freando.' },
          { t: 'vf', p: 'Já sabemos exatamente do que a matéria escura é feita.', c: false, e: 'É um dos maiores mistérios da física atual.' },
          { t: 'pares', p: 'Associe as frações do universo', pares: [['Matéria comum', 'Cerca de 5%'], ['Matéria escura', 'Cerca de 27%'], ['Energia escura', 'Cerca de 68%'], ['Vera Rubin', 'Rotação das galáxias']], e: 'Os valores vêm do satélite Planck.' }
        ] }
    ] },
    { titulo: 'Exploração espacial', licoes: [
      { id: 'ast-6-1', titulo: 'A corrida espacial',
        cartoes: [
          'Em <b>1957</b>, a União Soviética lançou o <b>Sputnik</b>, primeiro satélite artificial. No mesmo ano, a cadela <b>Laika</b> foi ao espaço.',
          'Em <b>1961</b>, <b>Yuri Gagarin</b> foi o primeiro ser humano no espaço ("A Terra é azul"). Em 1963, <b>Valentina Tereshkova</b> foi a primeira mulher.',
          'Em <b>1969</b>, a <b>Apollo 11</b> levou <b>Neil Armstrong</b> e Buzz Aldrin à Lua. Em 2006, <b>Marcos Pontes</b> foi o primeiro brasileiro no espaço.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual foi o primeiro satélite artificial?', o: ['Sputnik', 'Apollo 11', 'Hubble', 'Voyager'], c: 0, e: 'Lançado pela União Soviética em 1957.' },
          { t: 'mc', p: 'Quem foi o primeiro ser humano no espaço?', o: ['Yuri Gagarin', 'Neil Armstrong', 'Buzz Aldrin', 'John Glenn'], c: 0, e: 'Seu voo durou 108 minutos.' },
          { t: 'mc', p: 'Quem foi o primeiro brasileiro no espaço?', o: ['Marcos Pontes', 'Santos Dumont', 'César Lattes', 'Bartolomeu de Gusmão'], c: 0, e: 'Ele foi à Estação Espacial Internacional em 2006.' },
          { t: 'vf', p: 'Neil Armstrong pisou na Lua em 1969.', c: true, e: '"Um pequeno passo para um homem, um salto gigante para a humanidade."' },
          { t: 'pares', p: 'Associe os marcos', pares: [['Sputnik', '1957'], ['Gagarin', '1961'], ['Tereshkova', 'Primeira mulher no espaço'], ['Apollo 11', '1969']], e: 'Ao todo, 12 pessoas caminharam na Lua, entre 1969 e 1972.' }
        ] },
      { id: 'ast-6-2', titulo: 'Sondas e robôs',
        cartoes: [
          'As sondas <b>Voyager 1 e 2</b>, lançadas em 1977, visitaram os planetas gigantes. A Voyager 1 é o <b>objeto humano mais distante</b> e saiu da heliosfera em 2012. As duas levam um <b>disco de ouro</b> com sons e imagens da Terra.',
          'Em Marte, os robôs <b>Curiosity</b> (2012) e <b>Perseverance</b> (2021) buscam sinais de vida antiga. O Perseverance levou o <b>Ingenuity</b>, o primeiro helicóptero a voar em outro planeta.',
          'A <b>New Horizons</b> fotografou Plutão de perto em 2015, e a <b>Cassini</b> estudou Saturno e suas luas por 13 anos.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é o objeto feito por humanos mais distante da Terra?', o: ['Voyager 1', 'Hubble', 'Apollo 11', 'Estação Espacial'], c: 0, e: 'Ela está a mais de 160 UA.' },
          { t: 'mc', p: 'Como se chamava o helicóptero que voou em Marte?', o: ['Ingenuity', 'Curiosity', 'Sojourner', 'Spirit'], c: 0, e: 'Fez dezenas de voos a partir de 2021.' },
          { t: 'mc', p: 'Que sonda fotografou Plutão de perto em 2015?', o: ['New Horizons', 'Cassini', 'Juno', 'Voyager 2'], c: 0, e: 'Ela revelou uma planície em forma de coração.' },
          { t: 'vf', p: 'As Voyager levam um disco de ouro com sons e imagens da Terra.', c: true, e: 'Inclui saudações em 55 línguas e música de várias culturas.' },
          { t: 'pares', p: 'Associe cada missão', pares: [['Voyager 1', 'A mais distante'], ['Perseverance', 'Robô em Marte'], ['New Horizons', 'Plutão'], ['Cassini', 'Saturno']], e: 'A Cassini terminou mergulhando de propósito em Saturno, em 2017.' }
        ] },
      { id: 'ast-6-3', titulo: 'Exoplanetas e vida',
        cartoes: [
          'Em <b>1995</b>, Michel Mayor e Didier Queloz acharam o primeiro planeta em volta de uma estrela parecida com o Sol, o <b>51 Pegasi b</b> (Nobel de 2019). Hoje há milhares de <b>exoplanetas</b> confirmados.',
          'O <b>método de trânsito</b>, usado pelos telescópios Kepler e TESS, detecta a pequena queda de brilho quando um planeta passa na frente da estrela. A <b>zona habitável</b> é a distância em que poderia haver água líquida.',
          'Luas como <b>Europa</b> (de Júpiter) e Encélado (de Saturno) têm oceanos sob o gelo. A <b>equação de Drake</b> tenta estimar quantas civilizações existem, e o <b>paradoxo de Fermi</b> pergunta: "onde está todo mundo?"'
        ],
        questoes: [
          { t: 'mc', p: 'Quando foi descoberto o primeiro exoplaneta em volta de uma estrela como o Sol?', o: ['1995', '1969', '2015', '1610'], c: 0, e: 'O planeta 51 Pegasi b é um "Júpiter quente".' },
          { t: 'mc', p: 'O que é a zona habitável?', o: ['A distância da estrela que permitiria água líquida', 'Uma região da Terra', 'O centro da galáxia', 'Uma estação espacial'], c: 0, e: 'Nem muito quente, nem muito frio.' },
          { t: 'mc', p: 'Como funciona o método de trânsito?', o: ['Mede a queda de brilho quando o planeta passa na frente da estrela', 'Fotografa o planeta diretamente', 'Escuta sinais de rádio', 'Mede a temperatura do planeta'], c: 0, e: 'A queda costuma ser menor que 1%.' },
          { t: 'vf', p: 'Europa, uma lua de Júpiter, deve ter um oceano sob a crosta de gelo.', c: true, e: 'É um dos lugares mais promissores para procurar vida.' },
          { t: 'pares', p: 'Associe os termos', pares: [['51 Pegasi b', 'Descoberto em 1995'], ['Kepler', 'Telescópio caçador de planetas'], ['Drake', 'Equação das civilizações'], ['Fermi', 'Onde está todo mundo?']], e: 'Até hoje, a Terra é o único lugar onde sabemos que existe vida.' }
        ] }
    ] }
  ]
});
