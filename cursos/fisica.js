(window.CURSOS = window.CURSOS || []).push({
  id: 'fisica', nome: 'Física', cor: '#1d6fe0', icone: 'pendulo',
  descricao: 'As leis que movem o universo: movimento, forças, energia, ondas, calor, eletricidade e a física moderna.',
  unidades: [
    { titulo: 'Movimento', licoes: [
      { id: 'fis-1-1', titulo: 'Velocidade',
        cartoes: [
          'Todo movimento depende de um <b>referencial</b>: sentado num ônibus, você está parado em relação ao ônibus, mas em movimento em relação à rua.',
          'A <b>velocidade média</b> é a distância percorrida dividida pelo tempo: <b>v = Δs / Δt</b>. No Sistema Internacional (SI), mede-se em <b>metros por segundo (m/s)</b>.',
          'Para converter: <b>1 m/s = 3,6 km/h</b>. De km/h para m/s, divida por 3,6; de m/s para km/h, multiplique por 3,6.'
        ],
        questoes: [
          { t: 'mc', p: 'Um carro percorre 120 km em 2 horas. Qual a velocidade média?', o: ['60 km/h', '240 km/h', '120 km/h', '30 km/h'], c: 0, e: '120 km ÷ 2 h = 60 km/h.' },
          { t: 'mc', p: 'Quanto é 72 km/h em m/s?', o: ['20 m/s', '72 m/s', '259,2 m/s', '7,2 m/s'], c: 0, e: '72 ÷ 3,6 = 20 m/s.' },
          { t: 'vf', p: 'Um passageiro sentado num ônibus em movimento está em repouso em relação ao ônibus.', c: true, e: 'A posição dele em relação ao ônibus não muda.' },
          { t: 'mc', p: 'Qual a unidade de velocidade no SI?', o: ['m/s', 'km/h', 'm/s²', 'N'], c: 0, e: 'm/s² é aceleração e N (newton) é força.' },
          { t: 'mc', p: 'Um corredor faz 100 m em 10 s. Qual sua velocidade média?', o: ['10 m/s', '1 m/s', '100 m/s', '36 m/s'], c: 0, e: '100 m ÷ 10 s = 10 m/s, ou 36 km/h.' }
        ] },
      { id: 'fis-1-2', titulo: 'Aceleração e queda livre',
        cartoes: [
          '<b>Aceleração</b> é quanto a velocidade muda por unidade de tempo: <b>a = Δv / Δt</b>, medida em <b>m/s²</b>. Se a velocidade diminui, o corpo está <b>freando</b>.',
          'Perto da superfície da Terra, um objeto em queda livre acelera cerca de <b>g ≈ 9,8 m/s²</b> (em exercícios, muitas vezes se usa 10 m/s²).',
          '<b>Galileu</b> mostrou que, sem a resistência do ar, todos os corpos caem com a mesma aceleração. Na Lua, em 1971, um astronauta da Apollo 15 soltou um martelo e uma pena: chegaram juntos ao chão.'
        ],
        questoes: [
          { t: 'mc', p: 'Um carro vai de 0 a 20 m/s em 5 s. Qual a aceleração média?', o: ['4 m/s²', '100 m/s²', '25 m/s²', '0,25 m/s²'], c: 0, e: '20 m/s ÷ 5 s = 4 m/s².' },
          { t: 'vf', p: 'No vácuo, um martelo e uma pena soltos juntos chegam ao chão ao mesmo tempo.', c: true, e: 'Sem ar, a única aceleração é a da gravidade, igual para os dois.' },
          { t: 'mc', p: 'Qual o valor aproximado da aceleração da gravidade na Terra?', o: ['9,8 m/s²', '1,6 m/s²', '98 m/s²', '0,98 m/s²'], c: 0, e: '1,6 m/s² é a gravidade na Lua.' },
          { t: 'mc', p: 'Um objeto é solto do repouso. Usando g = 10 m/s², qual sua velocidade após 2 s?', o: ['20 m/s', '10 m/s', '5 m/s', '40 m/s'], c: 0, e: 'v = g · t = 10 × 2 = 20 m/s.' },
          { t: 'mc', p: 'Se a aceleração tem sentido oposto ao movimento, o corpo está…', o: ['Freando', 'Acelerando', 'Parado', 'Em velocidade constante'], c: 0, e: 'Esse é o movimento retardado.' }
        ] },
      { id: 'fis-1-3', titulo: 'As leis de Newton',
        cartoes: [
          '<b>1ª lei (inércia)</b>: um corpo tende a manter seu estado de repouso ou de movimento em linha reta e velocidade constante, a menos que uma força resultante atue sobre ele.',
          '<b>2ª lei</b>: a força resultante é igual à massa vezes a aceleração: <b>F = m · a</b>. A unidade de força é o <b>newton (N)</b>: 1 N = 1 kg · m/s².',
          '<b>3ª lei (ação e reação)</b>: a toda ação corresponde uma reação de mesma intensidade e sentido oposto. Elas agem em <b>corpos diferentes</b>, por isso não se anulam.'
        ],
        questoes: [
          { t: 'mc', p: 'Uma força age sobre uma massa de 2 kg e produz aceleração de 3 m/s². Qual a força resultante?', o: ['6 N', '1,5 N', '5 N', '0,67 N'], c: 0, e: 'F = m · a = 2 × 3 = 6 N.' },
          { t: 'mc', p: 'O cinto de segurança protege numa freada brusca por causa de qual lei?', o: ['1ª lei, a inércia', '2ª lei', '3ª lei', 'Lei da gravitação'], c: 0, e: 'O corpo tende a continuar em movimento quando o carro para.' },
          { t: 'vf', p: 'Ação e reação se anulam porque agem sobre o mesmo corpo.', c: false, e: 'Elas agem em corpos diferentes, por isso não se anulam.' },
          { t: 'mc', p: 'Um foguete sobe ao expelir gases para baixo. Qual lei explica isso?', o: ['3ª lei, ação e reação', '1ª lei', 'Lei de Ohm', 'Lei de Hooke'], c: 0, e: 'O foguete empurra os gases para baixo e os gases empurram o foguete para cima.' },
          { t: 'mc', p: 'Qual a unidade de força no SI?', o: ['Newton', 'Joule', 'Watt', 'Pascal'], c: 0, e: 'Joule é energia, watt é potência e pascal é pressão.' }
        ] }
    ] },
    { titulo: 'Energia e trabalho', licoes: [
      { id: 'fis-2-1', titulo: 'Energia cinética e potencial',
        cartoes: [
          '<b>Energia cinética</b> é a energia do movimento: <b>Ec = m · v² / 2</b>. Como a velocidade está ao quadrado, dobrar a velocidade <b>quadruplica</b> a energia.',
          '<b>Energia potencial gravitacional</b> é a energia guardada pela altura: <b>Ep = m · g · h</b>.',
          'A unidade de energia no SI é o <b>joule (J)</b>. Levantar uma maçã de 100 g a 1 m de altura exige cerca de 1 J.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a energia cinética de um carro de 1.000 kg a 10 m/s?', o: ['50.000 J', '10.000 J', '100.000 J', '5.000 J'], c: 0, e: 'Ec = 1000 × 10² / 2 = 50.000 J.' },
          { t: 'mc', p: 'Um objeto de 2 kg está a 5 m de altura. Com g = 10 m/s², qual sua energia potencial?', o: ['100 J', '10 J', '50 J', '20 J'], c: 0, e: 'Ep = 2 × 10 × 5 = 100 J.' },
          { t: 'mc', p: 'Se a velocidade de um corpo dobra, sua energia cinética…', o: ['Quadruplica', 'Dobra', 'Fica igual', 'Cai pela metade'], c: 0, e: '(2v)² = 4v². Por isso batidas em alta velocidade são tão mais graves.' },
          { t: 'vf', p: 'A unidade de energia no SI é o joule.', c: true, e: 'Homenagem a James Prescott Joule.' },
          { t: 'pares', p: 'Associe cada grandeza', pares: [['Energia cinética', 'm·v²/2'], ['Energia potencial', 'm·g·h'], ['Joule', 'Unidade de energia'], ['Watt', 'Unidade de potência']], e: '1 watt é 1 joule por segundo.' }
        ] },
      { id: 'fis-2-2', titulo: 'Conservação da energia',
        cartoes: [
          'A energia <b>não se cria nem se destrói</b>: ela se <b>transforma</b>. Essa é uma das leis mais sólidas da física.',
          'Sem atrito, a <b>energia mecânica</b> (Ec + Ep) se conserva. Numa queda, a energia potencial vira cinética. Daí sai uma fórmula útil: <b>v = √(2 · g · h)</b>.',
          'Com atrito, parte da energia vira <b>energia térmica</b> (calor). Ela não sumiu, só mudou de forma.'
        ],
        questoes: [
          { t: 'mc', p: 'Uma bola cai de 5 m de altura, sem resistência do ar (g = 10 m/s²). Com que velocidade chega ao chão?', o: ['10 m/s', '50 m/s', '5 m/s', '100 m/s'], c: 0, e: 'v = √(2 × 10 × 5) = √100 = 10 m/s.' },
          { t: 'mc', p: 'Numa montanha-russa sem atrito, onde a energia cinética é máxima?', o: ['No ponto mais baixo', 'No ponto mais alto', 'É igual em todos os pontos', 'Só na largada'], c: 0, e: 'Onde a altura é mínima, quase toda a energia está em movimento.' },
          { t: 'vf', p: 'O atrito destrói parte da energia.', c: false, e: 'Ele transforma energia mecânica em térmica. O total continua o mesmo.' },
          { t: 'mc', p: 'Uma usina hidrelétrica transforma principalmente…', o: ['Energia potencial da água em energia elétrica', 'Energia química em elétrica', 'Energia nuclear em elétrica', 'Luz em energia elétrica'], c: 0, e: 'A água desce, gira as turbinas e o gerador produz eletricidade.' },
          { t: 'pares', p: 'Associe cada aparelho à transformação', pares: [['Hidrelétrica', 'Potencial → elétrica'], ['Painel solar', 'Luz → elétrica'], ['Motor a combustão', 'Química → movimento'], ['Lâmpada', 'Elétrica → luz e calor']], e: 'Em todas, parte da energia acaba como calor.' }
        ] },
      { id: 'fis-2-3', titulo: 'Trabalho e potência',
        cartoes: [
          'Em física, <b>trabalho</b> é energia transferida por uma força ao longo de um deslocamento: <b>W = F · d</b> (força na direção do movimento). Unidade: joule.',
          'Se não há deslocamento, não há trabalho mecânico: segurar uma mala parada cansa, mas o trabalho sobre a mala é zero.',
          '<b>Potência</b> é a rapidez com que se transfere energia: <b>P = W / Δt</b>, em <b>watts (W)</b>. A conta de luz usa o <b>quilowatt-hora</b>: 1 kWh = 3,6 milhões de J.'
        ],
        questoes: [
          { t: 'mc', p: 'Uma força de 10 N empurra uma caixa por 3 m. Qual o trabalho?', o: ['30 J', '13 J', '3,3 J', '300 J'], c: 0, e: 'W = 10 × 3 = 30 J.' },
          { t: 'mc', p: 'Um motor realiza 600 J de trabalho em 2 minutos. Qual sua potência?', o: ['5 W', '300 W', '1.200 W', '50 W'], c: 0, e: '2 min = 120 s; 600 ÷ 120 = 5 W.' },
          { t: 'vf', p: 'Segurar uma mala parada não realiza trabalho mecânico sobre ela.', c: true, e: 'Sem deslocamento, d = 0 e W = 0. O cansaço vem do trabalho dos músculos por dentro.' },
          { t: 'mc', p: 'Uma lâmpada de 100 W fica acesa por 10 horas. Quanto consome?', o: ['1 kWh', '10 kWh', '100 kWh', '0,1 kWh'], c: 0, e: '100 W × 10 h = 1.000 Wh = 1 kWh.' },
          { t: 'pares', p: 'Associe os conceitos', pares: [['Trabalho', 'F · d'], ['Potência', 'Energia ÷ tempo'], ['kWh', 'Unidade da conta de luz'], ['Newton', 'Unidade de força']], e: 'Um aparelho de 1.000 W ligado por 1 hora gasta 1 kWh.' }
        ] }
    ] },
    { titulo: 'Gravitação', licoes: [
      { id: 'fis-3-1', titulo: 'As leis de Kepler',
        cartoes: [
          '<b>Copérnico</b> (1543) colocou o Sol no centro: o <b>heliocentrismo</b>. <b>Kepler</b>, usando as medições precisas de <b>Tycho Brahe</b>, descobriu como os planetas realmente se movem.',
          '<b>1ª lei</b>: as órbitas são <b>elipses</b>, com o Sol em um dos focos. <b>2ª lei</b>: a linha Sol–planeta varre <b>áreas iguais em tempos iguais</b>; logo, o planeta anda mais rápido quando está mais perto do Sol (no periélio).',
          '<b>3ª lei</b>: o quadrado do período orbital é proporcional ao cubo da distância média ao Sol: <b>T² ∝ a³</b>. Planetas mais distantes demoram muito mais para dar a volta.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a forma das órbitas dos planetas, segundo Kepler?', o: ['Elipse', 'Círculo perfeito', 'Espiral', 'Linha reta'], c: 0, e: 'As elipses da maioria dos planetas são quase circulares, mas não exatamente.' },
          { t: 'mc', p: 'Quando um planeta anda mais rápido em sua órbita?', o: ['Quando está mais perto do Sol', 'Quando está mais longe do Sol', 'Sempre na mesma velocidade', 'Só no inverno'], c: 0, e: 'É a 2ª lei, a das áreas.' },
          { t: 'mc', p: 'Quem propôs o heliocentrismo em 1543?', o: ['Copérnico', 'Ptolomeu', 'Aristóteles', 'Newton'], c: 0, e: 'Ptolomeu defendia o geocentrismo, com a Terra no centro.' },
          { t: 'vf', p: 'Kepler usou as observações de Tycho Brahe para formular suas leis.', c: true, e: 'Tycho mediu o céu sem telescópio, com precisão impressionante.' },
          { t: 'pares', p: 'Associe cada lei', pares: [['1ª lei', 'Órbitas elípticas'], ['2ª lei', 'Áreas iguais em tempos iguais'], ['3ª lei', 'T² proporcional a a³'], ['Copérnico', 'Heliocentrismo']], e: 'Newton depois explicou por que as leis de Kepler funcionam.' }
        ] },
      { id: 'fis-3-2', titulo: 'Gravitação universal',
        cartoes: [
          'Nos <i>Principia</i> (1687), <b>Newton</b> mostrou que a mesma força que faz a <b>maçã cair</b> mantém a <b>Lua em órbita</b>: a gravitação universal.',
          'Fórmula: <b>F = G · m₁ · m₂ / d²</b>. A força cresce com as massas e diminui com o quadrado da distância: dobrar a distância deixa a força <b>4 vezes menor</b>.',
          '<b>Massa</b> (kg) é a quantidade de matéria e não muda. <b>Peso</b> é a força da gravidade sobre ela: <b>P = m · g</b>, em newtons. Na Lua, onde g ≈ 1,6 m/s², você pesa cerca de 1/6 do que pesa na Terra.'
        ],
        questoes: [
          { t: 'mc', p: 'Se a distância entre dois corpos dobra, a força gravitacional…', o: ['Fica 4 vezes menor', 'Fica 2 vezes menor', 'Dobra', 'Não muda'], c: 0, e: 'Ela depende de 1/d²: (1/2)² = 1/4.' },
          { t: 'mc', p: 'Uma pessoa de 60 kg vai à Lua. Qual será sua massa lá?', o: ['60 kg', '10 kg', '360 kg', '0 kg'], c: 0, e: 'A massa não muda; o que diminui é o peso.' },
          { t: 'mc', p: 'Qual o peso de um objeto de 10 kg na Terra (g = 10 m/s²)?', o: ['100 N', '10 N', '10 kg', '1 N'], c: 0, e: 'P = m · g = 10 × 10 = 100 N.' },
          { t: 'vf', p: 'Peso e massa são a mesma coisa.', c: false, e: 'Massa é quantidade de matéria (kg); peso é força (N).' },
          { t: 'mc', p: 'A mesma força que faz a maçã cair também…', o: ['Mantém a Lua em órbita', 'Faz o Sol brilhar', 'Cria os ventos', 'Gera o magnetismo'], c: 0, e: 'A Lua está sempre "caindo" em direção à Terra, mas anda tão rápido para o lado que nunca chega.' }
        ] },
      { id: 'fis-3-3', titulo: 'Órbitas e satélites',
        cartoes: [
          'Um satélite está em <b>queda livre</b> permanente: cai em direção à Terra, mas anda tão rápido para o lado que a curva da queda acompanha a curva do planeta. Era a "bala de canhão de Newton".',
          'Na <b>Estação Espacial Internacional</b>, a cerca de <b>400 km</b>, a gravidade ainda é cerca de 90% da que sentimos aqui. Os astronautas flutuam porque estão caindo junto com a estação. Ela dá uma volta na Terra a cada <b>90 minutos</b>.',
          'Satélites <b>geoestacionários</b> ficam a cerca de <b>36 mil km</b> e giram junto com a Terra, parados sobre o mesmo ponto. Para escapar da gravidade terrestre é preciso cerca de <b>11,2 km/s</b>. E a atração da <b>Lua</b> causa as <b>marés</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Por que os astronautas flutuam na Estação Espacial?', o: ['Estão em queda livre junto com a estação', 'Não há gravidade no espaço', 'A estação tem ímãs', 'O ar os empurra para cima'], c: 0, e: 'A gravidade lá é cerca de 90% da terrestre.' },
          { t: 'mc', p: 'O que caracteriza um satélite geoestacionário?', o: ['Fica parado sobre o mesmo ponto da Terra', 'Orbita a 400 km', 'Gira ao redor do Sol', 'Fica na superfície da Lua'], c: 0, e: 'Por isso as antenas de TV por satélite ficam fixas.' },
          { t: 'mc', p: 'Qual a velocidade de escape da Terra?', o: ['Cerca de 11,2 km/s', 'Cerca de 340 m/s', 'Cerca de 300.000 km/s', 'Cerca de 100 km/h'], c: 0, e: 'Mais de 40 mil km/h.' },
          { t: 'vf', p: 'As marés são causadas principalmente pela atração gravitacional da Lua.', c: true, e: 'O Sol também contribui, com menos da metade do efeito.' },
          { t: 'pares', p: 'Associe os números', pares: [['Estação Espacial', 'Cerca de 400 km'], ['Geoestacionário', 'Cerca de 36 mil km'], ['Velocidade de escape', '11,2 km/s'], ['Volta da Estação', 'Cerca de 90 minutos']], e: 'A Estação vê cerca de 16 nasceres do sol por dia.' }
        ] }
    ] },
    { titulo: 'Ondas e som', licoes: [
      { id: 'fis-4-1', titulo: 'O que é uma onda',
        cartoes: [
          'Uma onda transporta <b>energia</b> sem transportar matéria: numa "ola" de estádio, a onda dá a volta, mas as pessoas ficam no lugar.',
          'Ondas <b>mecânicas</b> precisam de um meio (o som, por exemplo). Ondas <b>eletromagnéticas</b>, como a luz, se propagam até no vácuo. Nas <b>transversais</b>, a vibração é perpendicular ao movimento; nas <b>longitudinais</b>, como o som, é na mesma direção.',
          'A velocidade de uma onda é <b>v = λ · f</b>: comprimento de onda (λ, a distância entre duas cristas) vezes frequência (f, oscilações por segundo, em <b>hertz</b>).'
        ],
        questoes: [
          { t: 'mc', p: 'O que uma onda transporta?', o: ['Energia', 'Matéria', 'Água', 'Ar'], c: 0, e: 'A água do mar sobe e desce, mas não viaja com a onda.' },
          { t: 'mc', p: 'Uma onda tem λ = 2 m e f = 5 Hz. Qual sua velocidade?', o: ['10 m/s', '2,5 m/s', '7 m/s', '0,4 m/s'], c: 0, e: 'v = λ · f = 2 × 5 = 10 m/s.' },
          { t: 'mc', p: 'O som é uma onda…', o: ['Mecânica e longitudinal', 'Eletromagnética e transversal', 'Eletromagnética e longitudinal', 'Que não precisa de meio'], c: 0, e: 'São compressões e rarefações do ar.' },
          { t: 'vf', p: 'O som se propaga no vácuo.', c: false, e: 'No espaço, ninguém ouve uma explosão.' },
          { t: 'pares', p: 'Associe as grandezas', pares: [['Frequência', 'Oscilações por segundo'], ['Comprimento de onda', 'Distância entre cristas'], ['Amplitude', 'Tamanho da oscilação'], ['Hertz', 'Unidade de frequência']], e: '1 Hz = 1 oscilação por segundo.' }
        ] },
      { id: 'fis-4-2', titulo: 'O som',
        cartoes: [
          'No ar, o som viaja a cerca de <b>340 m/s</b>. Na água vai a uns 1.500 m/s, e nos sólidos é ainda mais rápido.',
          'A <b>altura</b> (agudo ou grave) depende da <b>frequência</b>: agudo = frequência alta. A <b>intensidade</b> (volume) depende da amplitude e se mede em <b>decibéis</b>. O <b>timbre</b> diferencia um violão de um piano tocando a mesma nota.',
          'Ouvimos de cerca de <b>20 Hz a 20.000 Hz</b>. Abaixo disso é <b>infrassom</b>; acima, <b>ultrassom</b>. No <b>efeito Doppler</b>, a sirene parece mais aguda quando a ambulância se aproxima e mais grave quando se afasta.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a velocidade aproximada do som no ar?', o: ['340 m/s', '300.000 km/s', '34 m/s', '3.400 km/s'], c: 0, e: 'Cerca de 1.200 km/h.' },
          { t: 'mc', p: 'Um som agudo tem…', o: ['Frequência alta', 'Frequência baixa', 'Amplitude alta', 'Velocidade maior'], c: 0, e: 'Volume alto é amplitude; agudo é frequência.' },
          { t: 'mc', p: 'Você vê um raio e ouve o trovão 3 segundos depois. A que distância caiu?', o: ['Cerca de 1 km', 'Cerca de 100 m', 'Cerca de 10 km', 'Cerca de 3 m'], c: 0, e: '340 m/s × 3 s ≈ 1.020 m. A luz chega quase na hora.' },
          { t: 'vf', p: 'Ultrassom é o som com frequência acima de 20.000 Hz.', c: true, e: 'Morcegos e golfinhos usam ultrassom para se orientar.' },
          { t: 'mc', p: 'O que é o efeito Doppler?', o: ['A mudança de frequência percebida quando a fonte se move', 'O eco de um som', 'O som mais rápido que a luz', 'A soma de dois sons'], c: 0, e: 'Também acontece com a luz das galáxias, como você verá em Astronomia.' }
        ] },
      { id: 'fis-4-3', titulo: 'Luz e cores',
        cartoes: [
          'A luz é uma onda eletromagnética e viaja a cerca de <b>300.000 km/s</b>. A luz visível é só um pedaço do <b>espectro</b>: rádio, micro-ondas, infravermelho, visível, ultravioleta, raios X e raios gama.',
          'A luz branca é uma mistura de cores: <b>Newton</b> separou-a com um <b>prisma</b>. Isso acontece por <b>refração</b>, a mudança de direção da luz ao passar de um meio para outro. É também por isso que um canudo parece "quebrado" no copo d\'água.',
          'O <b>céu é azul</b> porque a atmosfera espalha mais a luz azul do que a vermelha (espalhamento de Rayleigh). No pôr do sol, a luz atravessa mais ar, o azul se perde e sobra o avermelhado.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a velocidade da luz no vácuo?', o: ['Cerca de 300.000 km/s', 'Cerca de 340 m/s', 'Cerca de 300 km/s', 'Infinita'], c: 0, e: 'Em um segundo, a luz daria mais de 7 voltas na Terra.' },
          { t: 'mc', p: 'O que um prisma faz com a luz branca?', o: ['Separa as cores', 'Apaga a luz', 'Transforma em som', 'Deixa a luz mais rápida'], c: 0, e: 'Cada cor se desvia um pouco diferente.' },
          { t: 'mc', p: 'O canudo que parece quebrado no copo d\'água é efeito de…', o: ['Refração', 'Reflexão', 'Difração', 'Interferência'], c: 0, e: 'A luz muda de direção ao passar da água para o ar.' },
          { t: 'vf', p: 'O céu é azul porque a luz azul é mais espalhada pela atmosfera.', c: true, e: 'Não é reflexo do mar, como muita gente pensa.' },
          { t: 'pares', p: 'Associe cada faixa do espectro', pares: [['Rádio', 'Maior comprimento de onda'], ['Raios gama', 'Maior energia'], ['Infravermelho', 'Controle remoto e calor'], ['Ultravioleta', 'Queimadura de sol']], e: 'Todas viajam à mesma velocidade no vácuo.' }
        ] }
    ] },
    { titulo: 'Calor e termodinâmica', licoes: [
      { id: 'fis-5-1', titulo: 'Temperatura e calor',
        cartoes: [
          '<b>Temperatura</b> mede o grau de agitação das partículas. <b>Calor</b> é a energia térmica <b>em trânsito</b>, que passa sempre do corpo <b>mais quente para o mais frio</b>, até o <b>equilíbrio térmico</b>.',
          'Escalas: <b>Celsius</b> (água congela a 0 e ferve a 100), <b>Fahrenheit</b> (32 e 212) e <b>Kelvin</b>, que começa no <b>zero absoluto</b>: 0 K = −273,15 °C, a temperatura mais baixa possível.',
          'Para converter: K = °C + 273 e °F = 1,8 · °C + 32.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto é 0 K em Celsius?', o: ['−273,15 °C', '0 °C', '−100 °C', '32 °C'], c: 0, e: 'É o zero absoluto, onde a agitação das partículas seria mínima.' },
          { t: 'mc', p: 'Quanto é 100 °C em kelvin?', o: ['373 K', '100 K', '173 K', '212 K'], c: 0, e: '100 + 273 = 373 K.' },
          { t: 'mc', p: 'Quanto é 100 °C em Fahrenheit?', o: ['212 °F', '100 °F', '180 °F', '373 °F'], c: 0, e: '1,8 × 100 + 32 = 212 °F.' },
          { t: 'vf', p: 'Calor e temperatura são a mesma coisa.', c: false, e: 'Temperatura é um estado; calor é energia passando de um corpo a outro.' },
          { t: 'mc', p: 'Em que sentido o calor flui espontaneamente?', o: ['Do mais quente para o mais frio', 'Do mais frio para o mais quente', 'Do maior para o menor', 'Em qualquer sentido'], c: 0, e: 'A geladeira faz o contrário, mas gasta energia para isso.' }
        ] },
      { id: 'fis-5-2', titulo: 'Propagação e dilatação',
        cartoes: [
          'O calor se propaga de três formas: <b>condução</b> (pelo contato, como a colher que esquenta na panela), <b>convecção</b> (pelo movimento de fluidos: o ar quente sobe e o frio desce) e <b>radiação</b> (ondas eletromagnéticas, sem precisar de meio, como o calor do Sol).',
          'Quase tudo se <b>dilata</b> quando esquenta. Por isso pontes e trilhos têm <b>juntas de dilatação</b>.',
          'A água é especial: entre 0 °C e 4 °C ela se contrai ao esquentar e tem densidade máxima a 4 °C. O <b>gelo é menos denso</b> que a água líquida, por isso flutua, e os lagos congelam de cima para baixo.'
        ],
        questoes: [
          { t: 'mc', p: 'Como o calor do Sol chega até a Terra?', o: ['Por radiação', 'Por condução', 'Por convecção', 'Pelo vento solar apenas'], c: 0, e: 'Entre o Sol e a Terra quase não há matéria para conduzir ou circular.' },
          { t: 'mc', p: 'Por que o ar-condicionado é instalado no alto?', o: ['O ar frio desce, por convecção', 'Por causa da radiação', 'Para não ocupar espaço', 'Porque o calor conduz melhor no alto'], c: 0, e: 'Já o aquecedor funciona melhor perto do chão.' },
          { t: 'mc', p: 'Por que pontes têm juntas entre as partes?', o: ['Para permitir a dilatação térmica', 'Para escoar a água', 'Por economia de material', 'Para diminuir o peso'], c: 0, e: 'Sem elas, a estrutura poderia rachar no calor.' },
          { t: 'vf', p: 'O gelo flutua porque é menos denso que a água líquida.', c: true, e: 'Isso protege a vida no fundo dos lagos congelados.' },
          { t: 'pares', p: 'Associe cada exemplo', pares: [['Condução', 'Colher esquentando na panela'], ['Convecção', 'Ar quente subindo'], ['Radiação', 'Calor do Sol'], ['Garrafa térmica', 'Dificulta as três formas']], e: 'A garrafa térmica tem vácuo e paredes espelhadas.' }
        ] },
      { id: 'fis-5-3', titulo: 'As leis da termodinâmica',
        cartoes: [
          '<b>Lei zero</b>: dois corpos em equilíbrio térmico com um terceiro estão em equilíbrio entre si (é o que permite usar termômetros). <b>1ª lei</b>: a energia se conserva: <b>ΔU = Q − W</b> (variação de energia interna = calor recebido − trabalho realizado).',
          '<b>2ª lei</b>: nenhuma máquina térmica transforma todo o calor em trabalho, e a <b>entropia</b> (grau de desordem) de um sistema isolado tende a <b>aumentar</b>. Um ovo quebrado não se "desquebra" sozinho.',
          '<b>3ª lei</b>: é impossível chegar ao <b>zero absoluto</b>. Essas leis nasceram com as <b>máquinas a vapor</b>, aperfeiçoadas por James Watt no século XVIII.'
        ],
        questoes: [
          { t: 'mc', p: 'A 1ª lei da termodinâmica expressa…', o: ['A conservação da energia', 'O aumento da entropia', 'A impossibilidade do zero absoluto', 'A queda dos corpos'], c: 0, e: 'ΔU = Q − W.' },
          { t: 'mc', p: 'Segundo a 2ª lei, a entropia de um sistema isolado tende a…', o: ['Aumentar', 'Diminuir', 'Ficar zero', 'Oscilar sem parar'], c: 0, e: 'É a "seta do tempo": por isso lembramos do passado e não do futuro.' },
          { t: 'mc', p: 'Uma máquina térmica com rendimento de 100% é…', o: ['Impossível', 'Comum em carros elétricos', 'Possível com bom isolamento', 'O motor a vapor de Watt'], c: 0, e: 'Sempre há calor rejeitado para o ambiente.' },
          { t: 'vf', p: 'É impossível atingir exatamente o zero absoluto.', c: true, e: 'Já se chegou a bilionésimos de grau acima dele, mas nunca a zero.' },
          { t: 'pares', p: 'Associe cada lei', pares: [['Lei zero', 'Equilíbrio térmico'], ['1ª lei', 'Conservação da energia'], ['2ª lei', 'Entropia aumenta'], ['3ª lei', 'Zero absoluto inatingível']], e: 'A lei zero ganhou esse nome porque foi formulada depois das outras, mas é mais básica.' }
        ] }
    ] },
    { titulo: 'Eletricidade e magnetismo', licoes: [
      { id: 'fis-6-1', titulo: 'Carga e corrente',
        cartoes: [
          'Cargas elétricas <b>iguais se repelem</b> e <b>opostas se atraem</b>. Ao esfregar um balão no cabelo, elétrons passam de um para o outro: é a <b>eletrização por atrito</b>. O raio é uma enorme descarga elétrica.',
          '<b>Corrente elétrica</b> é o fluxo de cargas, medido em <b>ampères (A)</b>. A <b>tensão</b> (ddp) é o "empurrão" que move as cargas, em <b>volts (V)</b>. A <b>resistência</b>, a dificuldade à passagem, em <b>ohms (Ω)</b>.',
          '<b>Condutores</b>, como os metais, deixam a corrente passar fácil. <b>Isolantes</b>, como borracha e plástico, dificultam. A carga se mede em <b>coulombs (C)</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Duas cargas positivas próximas…', o: ['Se repelem', 'Se atraem', 'Se anulam', 'Não interagem'], c: 0, e: 'Iguais se repelem, opostas se atraem.' },
          { t: 'mc', p: 'Qual a unidade de corrente elétrica?', o: ['Ampère', 'Volt', 'Ohm', 'Watt'], c: 0, e: 'Em homenagem a André-Marie Ampère.' },
          { t: 'mc', p: 'Qual destes é um bom isolante?', o: ['Borracha', 'Cobre', 'Alumínio', 'Ferro'], c: 0, e: 'Por isso os fios são encapados com plástico ou borracha.' },
          { t: 'vf', p: 'Um balão esfregado no cabelo fica eletrizado por atrito.', c: true, e: 'Por isso ele gruda na parede e arrepia os fios de cabelo.' },
          { t: 'pares', p: 'Associe cada unidade', pares: [['Ampère', 'Corrente'], ['Volt', 'Tensão'], ['Ohm', 'Resistência'], ['Coulomb', 'Carga']], e: 'Todos são nomes de cientistas.' }
        ] },
      { id: 'fis-6-2', titulo: 'Lei de Ohm e circuitos',
        cartoes: [
          '<b>Lei de Ohm</b>: <b>U = R · i</b> (tensão = resistência × corrente). A <b>potência</b> elétrica é <b>P = U · i</b>: um chuveiro de 220 V com 20 A usa 4.400 W.',
          'Num circuito em <b>série</b>, a corrente passa por um caminho só: se uma lâmpada queima, todas apagam. Em <b>paralelo</b>, cada aparelho tem seu caminho. As instalações das casas são em paralelo.',
          'Um <b>curto-circuito</b> faz a corrente disparar. O <b>disjuntor</b> (ou o fusível) desliga o circuito quando a corrente passa do limite, evitando incêndios.'
        ],
        questoes: [
          { t: 'mc', p: 'Um resistor de 10 Ω é percorrido por 2 A. Qual a tensão?', o: ['20 V', '5 V', '12 V', '0,2 V'], c: 0, e: 'U = R · i = 10 × 2 = 20 V.' },
          { t: 'mc', p: 'Um aparelho de 220 V puxa 5 A. Qual sua potência?', o: ['1.100 W', '44 W', '225 W', '2.200 W'], c: 0, e: 'P = U · i = 220 × 5 = 1.100 W.' },
          { t: 'mc', p: 'Como são ligadas as tomadas de uma casa?', o: ['Em paralelo', 'Em série', 'Sem ligação entre si', 'Em espiral'], c: 0, e: 'Assim um aparelho desligado não apaga os outros.' },
          { t: 'vf', p: 'Num circuito em série, se uma lâmpada queima, as outras apagam.', c: true, e: 'O único caminho da corrente foi interrompido.' },
          { t: 'mc', p: 'Para que serve o disjuntor?', o: ['Desligar o circuito se a corrente for excessiva', 'Aumentar a tensão', 'Economizar energia sempre', 'Transformar corrente em calor'], c: 0, e: 'Ele protege a fiação contra sobrecarga e curto-circuito.' }
        ] },
      { id: 'fis-6-3', titulo: 'Magnetismo e indução',
        cartoes: [
          'Todo ímã tem <b>polo norte e polo sul</b>; polos opostos se atraem. Se você quebra um ímã ao meio, ganha <b>dois ímãs</b> completos. A <b>Terra</b> é um grande ímã, e a <b>bússola</b> se alinha ao seu campo.',
          'Em 1820, <b>Oersted</b> viu que uma corrente elétrica desvia a agulha da bússola: <b>corrente gera campo magnético</b>. Em 1831, <b>Faraday</b> fez o inverso: um campo magnético que varia <b>gera corrente</b>. É a <b>indução</b>, base dos geradores das usinas.',
          '<b>Maxwell</b> uniu eletricidade e magnetismo em quatro equações e mostrou que a <b>luz é uma onda eletromagnética</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'O que Oersted descobriu em 1820?', o: ['Corrente elétrica gera campo magnético', 'A indução eletromagnética', 'O elétron', 'A lei de Ohm'], c: 0, e: 'Foi o primeiro elo entre eletricidade e magnetismo.' },
          { t: 'mc', p: 'Quem descobriu a indução eletromagnética?', o: ['Faraday', 'Newton', 'Volta', 'Tesla'], c: 0, e: 'Faraday, de origem humilde, aprendeu ciência praticamente sozinho.' },
          { t: 'mc', p: 'O que acontece ao quebrar um ímã ao meio?', o: ['Surgem dois ímãs, cada um com norte e sul', 'Um pedaço fica só com o norte', 'O magnetismo desaparece', 'Os pedaços se repelem para sempre'], c: 0, e: 'Não existe polo magnético isolado.' },
          { t: 'vf', p: 'Os geradores das usinas funcionam por indução eletromagnética.', c: true, e: 'A turbina gira ímãs perto de bobinas e isso gera corrente.' },
          { t: 'pares', p: 'Associe os cientistas', pares: [['Oersted', 'Corrente gera magnetismo'], ['Faraday', 'Indução'], ['Maxwell', 'Equações do eletromagnetismo'], ['Bússola', 'Alinha-se ao campo da Terra']], e: 'Motores fazem o caminho inverso dos geradores: eletricidade vira movimento.' }
        ] }
    ] },
    { titulo: 'Física moderna', licoes: [
      { id: 'fis-7-1', titulo: 'Relatividade',
        cartoes: [
          'Em 1905, <b>Einstein</b> publicou a <b>relatividade restrita</b>: a velocidade da luz é a mesma para todos os observadores, e nada com massa a alcança.',
          'Consequências: o <b>tempo dilata</b> (um relógio em alta velocidade anda mais devagar) e massa e energia são equivalentes: <b>E = m · c²</b>. Uma quantidade minúscula de massa guarda uma energia enorme.',
          'Em 1915, a <b>relatividade geral</b>: a gravidade é a <b>curvatura do espaço-tempo</b> causada pela massa. O <b>GPS</b> precisa corrigir os dois efeitos; sem isso, erraria vários quilômetros por dia.'
        ],
        questoes: [
          { t: 'mc', p: 'O que E = m · c² significa?', o: ['Massa e energia são equivalentes', 'A energia é sempre zero', 'A luz não tem velocidade fixa', 'A massa aumenta com a altura'], c: 0, e: 'c² é um número gigantesco, por isso pouca massa vale muita energia.' },
          { t: 'mc', p: 'Na relatividade geral, a gravidade é…', o: ['A curvatura do espaço-tempo', 'Uma força magnética', 'Um tipo de luz', 'A pressão do ar'], c: 0, e: 'A massa diz ao espaço como curvar; o espaço diz à massa como se mover.' },
          { t: 'mc', p: 'Em que ano saiu a relatividade restrita?', o: ['1905', '1687', '1915', '1945'], c: 0, e: '1905 foi o "ano miraculoso" de Einstein.' },
          { t: 'vf', p: 'O GPS precisa de correções relativísticas para funcionar.', c: true, e: 'Os relógios dos satélites ganham cerca de 38 microssegundos por dia em relação aos da Terra.' },
          { t: 'mc', p: 'O que é a dilatação do tempo?', o: ['Relógios em alta velocidade andam mais devagar', 'O tempo para no espaço', 'Os dias ficam mais longos no verão', 'O tempo anda para trás'], c: 0, e: 'Já foi medida com relógios atômicos em aviões.' }
        ] },
      { id: 'fis-7-2', titulo: 'Física quântica',
        cartoes: [
          'Em 1900, <b>Max Planck</b> propôs que a energia vem em pacotes, os <b>quanta</b>. Em 1905, <b>Einstein</b> explicou o <b>efeito fotoelétrico</b> tratando a luz como partículas, os <b>fótons</b>. Foi isso que lhe deu o Nobel de 1921.',
          '<b>De Broglie</b> mostrou que partículas também se comportam como ondas: é a <b>dualidade onda-partícula</b>. O <b>princípio da incerteza</b> de <b>Heisenberg</b> diz que não dá para saber posição e velocidade de uma partícula com precisão total ao mesmo tempo.',
          'O <b>gato de Schrödinger</b> ilustra como a quântica desafia a intuição. Mesmo assim, ela está em tudo: <b>transistores</b>, lasers, LEDs e ressonância magnética.'
        ],
        questoes: [
          { t: 'mc', p: 'Por qual trabalho Einstein ganhou o Nobel?', o: ['Efeito fotoelétrico', 'Relatividade geral', 'E = mc²', 'Bomba atômica'], c: 0, e: 'A relatividade ainda era polêmica em 1921.' },
          { t: 'mc', p: 'Quem formulou o princípio da incerteza?', o: ['Heisenberg', 'Planck', 'Bohr', 'Newton'], c: 0, e: 'Werner Heisenberg, em 1927.' },
          { t: 'mc', p: 'Quem propôs que a energia vem em pacotes (quanta)?', o: ['Max Planck', 'Marie Curie', 'Galileu', 'Faraday'], c: 0, e: 'Foi o início da física quântica, em 1900.' },
          { t: 'vf', p: 'A luz às vezes se comporta como onda e às vezes como partícula.', c: true, e: 'É a dualidade onda-partícula.' },
          { t: 'pares', p: 'Associe os cientistas', pares: [['Planck', 'Quanta'], ['Heisenberg', 'Incerteza'], ['Schrödinger', 'Gato e equação de onda'], ['De Broglie', 'Ondas de matéria']], e: 'Todos ganharam o Nobel de Física.' }
        ] },
      { id: 'fis-7-3', titulo: 'Radioatividade e núcleo',
        cartoes: [
          '<b>Becquerel</b> descobriu a radioatividade em 1896. <b>Marie Curie</b> descobriu o polônio e o rádio e foi a primeira pessoa a ganhar <b>dois Nobel</b>, em Física (1903) e Química (1911).',
          'Há três radiações principais: <b>alfa</b> (núcleo de hélio, barrada por uma folha de papel), <b>beta</b> (elétrons) e <b>gama</b> (onda eletromagnética, a mais penetrante).',
          '<b>Meia-vida</b> é o tempo para metade dos átomos decair. A do <b>carbono-14</b> é de cerca de <b>5.730 anos</b> e serve para datar fósseis. Usinas nucleares, como Angra, usam a <b>fissão</b> (quebra de núcleos); o Sol usa a <b>fusão</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual a meia-vida do carbono-14?', o: ['Cerca de 5.730 anos', 'Cerca de 10 anos', 'Cerca de 1 milhão de anos', 'Cerca de 1 dia'], c: 0, e: 'Serve para datar materiais de até uns 50 mil anos.' },
          { t: 'mc', p: 'Qual radiação é a mais penetrante?', o: ['Gama', 'Alfa', 'Beta', 'Todas iguais'], c: 0, e: 'Para barrá-la é preciso chumbo ou concreto espesso.' },
          { t: 'mc', p: 'Qual o feito único de Marie Curie?', o: ['Dois Nobel em áreas científicas diferentes', 'Inventar o raio X', 'Dividir o átomo', 'Descobrir o elétron'], c: 0, e: 'Até hoje ninguém mais ganhou em duas ciências diferentes.' },
          { t: 'vf', p: 'As usinas nucleares atuais usam a fissão nuclear.', c: true, e: 'A fusão controlada para gerar energia ainda está em pesquisa.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Alfa', 'Barrada por papel'], ['Beta', 'Elétrons'], ['Gama', 'Mais penetrante'], ['Meia-vida', 'Tempo para metade decair']], e: 'Depois de duas meias-vidas, resta um quarto do material.' }
        ] }
    ] }
  ]
});
