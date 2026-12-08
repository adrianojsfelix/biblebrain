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
    { titulo: 'Gravitação', licoes: [], topicos: ['Leis de Kepler', 'Gravitação universal', 'Órbitas e satélites'] },
    { titulo: 'Ondas e som', licoes: [], topicos: ['Frequência e comprimento de onda', 'Som', 'Luz e cores'] },
    { titulo: 'Calor e termodinâmica', licoes: [], topicos: ['Temperatura e calor', 'Dilatação', 'Leis da termodinâmica'] },
    { titulo: 'Eletricidade e magnetismo', licoes: [], topicos: ['Carga e corrente', 'Lei de Ohm', 'Ímãs e indução'] },
    { titulo: 'Física moderna', licoes: [], topicos: ['Relatividade', 'Física quântica', 'Radioatividade'] }
  ]
});
