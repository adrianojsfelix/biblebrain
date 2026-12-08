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
    { titulo: 'Energia e trabalho', licoes: [], topicos: ['Energia cinética e potencial', 'Conservação da energia', 'Potência'] },
    { titulo: 'Gravitação', licoes: [], topicos: ['Leis de Kepler', 'Gravitação universal', 'Órbitas e satélites'] },
    { titulo: 'Ondas e som', licoes: [], topicos: ['Frequência e comprimento de onda', 'Som', 'Luz e cores'] },
    { titulo: 'Calor e termodinâmica', licoes: [], topicos: ['Temperatura e calor', 'Dilatação', 'Leis da termodinâmica'] },
    { titulo: 'Eletricidade e magnetismo', licoes: [], topicos: ['Carga e corrente', 'Lei de Ohm', 'Ímãs e indução'] },
    { titulo: 'Física moderna', licoes: [], topicos: ['Relatividade', 'Física quântica', 'Radioatividade'] }
  ]
});
