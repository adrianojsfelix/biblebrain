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
    { titulo: 'Observando o céu', licoes: [], topicos: ['Constelações', 'Telescópios', 'Movimento aparente do céu'] },
    { titulo: 'A vida das estrelas', licoes: [], topicos: ['Nebulosas e nascimento', 'Gigantes vermelhas e anãs brancas', 'Supernovas e buracos negros'] },
    { titulo: 'Galáxias', licoes: [], topicos: ['A Via Láctea', 'Tipos de galáxias', 'Distâncias cósmicas'] },
    { titulo: 'Cosmologia', licoes: [], topicos: ['O Big Bang', 'Expansão do universo', 'Matéria e energia escuras'] },
    { titulo: 'Exploração espacial', licoes: [], topicos: ['A corrida espacial', 'Exoplanetas', 'Busca por vida'] }
  ]
});
