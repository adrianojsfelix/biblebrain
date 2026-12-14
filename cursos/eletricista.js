(window.CURSOS = window.CURSOS || []).push({
  id: 'eletricista', nome: 'Eletricista', cor: '#5048e5', icone: 'tomada',
  descricao: 'Eletricidade da teoria à prática residencial: Lei de Ohm, segurança e NR-10, fios, quadro, tomadas, projeto pela NBR 5410, motores e energia solar.',
  unidades: [
    { titulo: 'Fundamentos da eletricidade', licoes: [
      { id: 'ele-1-1', titulo: 'Tensão, corrente e resistência',
        cartoes: [
          '<b>Tensão</b> (V, volt) é o "empurrão" que faz os elétrons andarem. <b>Corrente</b> (A, ampère) é a quantidade de carga que passa por segundo. <b>Resistência</b> (Ω, ohm) é a dificuldade que o material oferece.',
          'A <b>Lei de Ohm</b> liga as três: <b>V = R × I</b>. Com 220 V num resistor de 44 Ω, passam 220 ÷ 44 = <b>5 A</b>.',
          '<b>Condutores</b> (cobre, alumínio) deixam a corrente passar fácil; <b>isolantes</b> (borracha, PVC, vidro) quase não deixam. O fio elétrico é cobre por dentro e PVC por fora.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a unidade de corrente elétrica?', o: ['Ampère (A)', 'Volt (V)', 'Ohm (Ω)', 'Watt (W)'], c: 0, e: 'Volt é tensão, ohm é resistência, watt é potência.' },
          { t: 'mc', p: 'Pela Lei de Ohm, quanto passa por 10 Ω ligados em 220 V?', o: ['22 A', '2.200 A', '0,045 A', '230 A'], c: 0, e: 'I = V ÷ R = 220 ÷ 10.' },
          { t: 'mc', p: 'Qual material é isolante?', o: ['PVC', 'Cobre', 'Alumínio', 'Ferro'], c: 0, e: 'Por isso o PVC encapa os fios.' },
          { t: 'vf', p: 'Mantida a tensão, se a resistência aumenta, a corrente diminui.', c: true, e: 'I = V ÷ R: R maior, I menor.' },
          { t: 'pares', p: 'Associe a grandeza à unidade', pares: [['Tensão', 'Volt (V)'], ['Corrente', 'Ampère (A)'], ['Resistência', 'Ohm (Ω)'], ['Potência', 'Watt (W)']], e: 'As quatro grandezas básicas do eletricista.' }
        ] },
      { id: 'ele-1-2', titulo: 'Potência e energia',
        cartoes: [
          '<b>Potência</b> (W, watt) é o quanto um aparelho consome a cada instante: <b>P = V × I</b>. Um chuveiro de 5.500 W em 220 V puxa 5.500 ÷ 220 = <b>25 A</b>.',
          'A mesma potência em 127 V exige <b>mais corrente</b>: 5.500 ÷ 127 ≈ 43 A. Mais corrente pede fio mais grosso. Por isso aparelhos fortes costumam ser ligados em 220 V.',
          '<b>Energia</b> é potência vezes tempo, medida em <b>kWh</b>: é o que a conta de luz cobra. Chuveiro de 5,5 kW ligado 30 min por dia: 5,5 × 0,5 × 30 = <b>82,5 kWh</b> no mês.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual corrente puxa um aparelho de 2.200 W em 220 V?', o: ['10 A', '100 A', '1 A', '22 A'], c: 0, e: 'I = P ÷ V = 2.200 ÷ 220.' },
          { t: 'mc', p: 'O que a conta de luz cobra?', o: ['Energia, em kWh', 'Tensão, em volts', 'Corrente, em ampères', 'Resistência, em ohms'], c: 0, e: 'Quilowatt-hora: potência × tempo.' },
          { t: 'mc', p: 'Uma lâmpada de 10 W acesa 100 horas consome…', o: ['1 kWh', '10 kWh', '100 kWh', '0,1 kWh'], c: 0, e: '10 W × 100 h = 1.000 Wh = 1 kWh.' },
          { t: 'vf', p: 'A mesma potência em 127 V exige mais corrente do que em 220 V.', c: true, e: 'I = P ÷ V: tensão menor, corrente maior.' },
          { t: 'lacuna', frase: 'A fórmula da potência elétrica é P = V × ___.', o: ['I', 'R', 'T', 'W'], c: 0, e: 'Tensão vezes corrente.' }
        ] },
      { id: 'ele-1-3', titulo: 'Corrente contínua e alternada',
        cartoes: [
          'Na <b>corrente contínua</b> (CC), os elétrons andam sempre no mesmo sentido: pilhas, baterias, painéis solares e carregadores de celular (na saída).',
          'Na <b>corrente alternada</b> (CA), o sentido inverte o tempo todo. No Brasil, a rede é de <b>60 Hz</b>: 60 ciclos por segundo. A CA é usada na rede porque o <b>transformador</b> sobe e desce a tensão com facilidade.',
          'As tensões residenciais no Brasil são <b>127 V</b> ou <b>220 V</b>, conforme a região. Em locais de 127 V, o 220 V costuma vir de duas fases. Sempre <b>meça</b> antes de ligar um aparelho.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a frequência da rede elétrica no Brasil?', o: ['60 Hz', '50 Hz', '127 Hz', '220 Hz'], c: 0, e: 'Parte da Europa usa 50 Hz; o Brasil usa 60 Hz.' },
          { t: 'mc', p: 'Qual fonte fornece corrente contínua?', o: ['Bateria de carro', 'Tomada de casa', 'Rede da rua', 'Gerador de usina hidrelétrica'], c: 0, e: 'Pilhas e baterias são CC.' },
          { t: 'mc', p: 'Por que a rede usa corrente alternada?', o: ['O transformador muda a tensão facilmente', 'Ela não dá choque', 'É mais barata de medir', 'Não aquece os fios'], c: 0, e: 'Alta tensão para transmitir longe, baixa para usar em casa.' },
          { t: 'vf', p: 'No Brasil existem regiões com 127 V e regiões com 220 V nas tomadas.', c: true, e: 'Por isso é preciso conferir a tensão antes de ligar aparelhos.' },
          { t: 'pares', p: 'Associe', pares: [['Pilha', 'Corrente contínua'], ['Tomada', 'Corrente alternada'], ['60 Hz', 'Frequência no Brasil'], ['Transformador', 'Muda a tensão']], e: 'CC e CA convivem: o carregador transforma uma na outra.' }
        ] }
    ] },
    { titulo: 'Segurança em primeiro lugar', licoes: [
      { id: 'ele-2-1', titulo: 'O choque elétrico',
        cartoes: [
          'O choque acontece quando o corpo vira <b>caminho</b> para a corrente: por exemplo, uma mão no fio e os pés no chão. O que machuca é a <b>corrente</b> que atravessa o corpo, e o caminho pelo peito é o mais perigoso.',
          'Valores aproximados: cerca de <b>1 mA</b> já se sente; perto de <b>10 mA</b> os músculos travam e a pessoa pode não conseguir soltar; a partir de uns <b>30 mA</b> há risco de parada respiratória e de <b>fibrilação</b> do coração. Pele molhada facilita a passagem.',
          'Para socorrer: <b>não toque</b> na vítima enquanto ela estiver ligada à corrente. Desligue o disjuntor ou afaste o fio com material seco e isolante, chame o <b>SAMU (192)</b> ou os Bombeiros (193) e, se preciso, inicie a reanimação.'
        ],
        questoes: [
          { t: 'mc', p: 'O que causa o dano no choque elétrico?', o: ['A corrente que passa pelo corpo', 'Só a cor do fio', 'O barulho da faísca', 'O campo magnético da tomada'], c: 0, e: 'Por isso a resistência do corpo e o caminho importam.' },
          { t: 'mc', p: 'Qual é a primeira atitude ao ver alguém preso a um fio energizado?', o: ['Desligar a energia sem tocar na vítima', 'Puxar a vítima pelo braço', 'Jogar água', 'Esperar passar'], c: 0, e: 'Quem toca na vítima também leva o choque.' },
          { t: 'mc', p: 'A partir de cerca de quanto a corrente já traz risco de fibrilação?', o: ['30 mA', '0,1 mA', '1 mA', '1.000 A'], c: 0, e: 'Por isso o DR de proteção de pessoas desarma com 30 mA.' },
          { t: 'vf', p: 'Pele molhada torna o choque mais perigoso.', c: true, e: 'A água reduz a resistência e deixa passar mais corrente.' },
          { t: 'pares', p: 'Associe a corrente (aprox.) ao efeito', pares: [['1 mA', 'Formigamento'], ['10 mA', 'Músculos travam'], ['30 mA ou mais', 'Risco de fibrilação'], ['Telefone 192', 'SAMU']], e: 'Valores aproximados: dependem do tempo e do caminho.' }
        ] },
      { id: 'ele-2-2', titulo: 'NR-10 e desenergização',
        cartoes: [
          'A <b>NR-10</b> é a norma do Ministério do Trabalho para segurança em instalações e serviços em eletricidade. Quem trabalha com eletricidade precisa do curso básico de <b>40 horas</b>, com <b>reciclagem a cada 2 anos</b>, e de autorização da empresa.',
          'Trabalhar <b>desenergizado</b> é a regra. A NR-10 lista a sequência: seccionar (desligar), impedir a religação (cadeado e etiqueta), constatar a ausência de tensão, aterrar temporariamente, proteger partes vivas próximas e sinalizar.',
          '<b>EPIs</b> (equipamentos de proteção individual) do eletricista: luvas isolantes adequadas à tensão, capacete, óculos, calçado de segurança sem partes metálicas e vestimenta antichama. Ferramentas devem ter cabo isolado.'
        ],
        questoes: [
          { t: 'mc', p: 'O que é a NR-10?', o: ['A norma de segurança em serviços com eletricidade', 'A norma de cores de fios', 'Uma marca de disjuntor', 'A tensão da rede'], c: 0, e: 'NR significa Norma Regulamentadora.' },
          { t: 'mc', p: 'Qual é a carga horária do curso básico da NR-10?', o: ['40 horas', '4 horas', '400 horas', '8 horas'], c: 0, e: 'Com reciclagem a cada 2 anos.' },
          { t: 'mc', p: 'Para que servem o cadeado e a etiqueta no disjuntor?', o: ['Impedir que alguém religue a energia', 'Enfeitar o quadro', 'Medir a tensão', 'Aumentar a corrente'], c: 0, e: 'É o bloqueio e a sinalização de impedimento.' },
          { t: 'vf', p: 'Depois de desligar o disjuntor, ainda é preciso testar se há tensão.', c: true, e: 'Disjuntor errado ou retorno de outra fonte acontecem. Teste sempre.' },
          { t: 'ordem', p: 'Coloque os primeiros passos da desenergização em ordem', itens: ['Seccionar (desligar)', 'Impedir a religação', 'Constatar a ausência de tensão', 'Aterrar temporariamente'], e: 'Depois vêm proteger as partes vivas próximas e sinalizar.' }
        ] },
      { id: 'ele-2-3', titulo: 'Aterramento e DR',
        cartoes: [
          'O <b>aterramento</b> liga as carcaças metálicas dos aparelhos ao solo por um fio de proteção (o "terra") e por hastes enterradas. Se um fio encostar na carcaça, a corrente vai para a terra e a proteção desliga, em vez de passar por você.',
          'O <b>DR</b> (dispositivo diferencial residual) compara a corrente que vai pela fase com a que volta pelo neutro. Se faltar corrente na volta, ela está fugindo, talvez por uma pessoa, e o DR <b>desarma</b>. Para proteger pessoas, usa-se DR de <b>30 mA</b>.',
          'A NBR 5410 exige DR em circuitos de <b>banheiros</b>, <b>cozinhas</b>, <b>lavanderias</b>, áreas de serviço, áreas externas e locais molhados. Disjuntor protege os <b>fios</b> (sobrecarga e curto); DR protege as <b>pessoas</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'O que o DR compara?', o: ['A corrente que vai pela fase e a que volta pelo neutro', 'A tensão de dois quadros', 'A temperatura do fio', 'A cor dos condutores'], c: 0, e: 'Diferença indica fuga de corrente.' },
          { t: 'mc', p: 'Qual sensibilidade de DR protege pessoas?', o: ['30 mA', '30 A', '300 A', '3 A'], c: 0, e: 'Alta sensibilidade: 30 miliampères.' },
          { t: 'mc', p: 'O disjuntor comum protege principalmente…', o: ['os fios, contra sobrecarga e curto', 'as pessoas, contra choque', 'contra raios', 'contra falta de energia'], c: 0, e: 'Contra choque, quem protege é o DR.' },
          { t: 'vf', p: 'A NBR 5410 exige DR nos circuitos de banheiro.', c: true, e: 'E também em cozinhas, lavanderias, áreas externas e molhadas.' },
          { t: 'pares', p: 'Associe', pares: [['DR', 'Protege pessoas'], ['Disjuntor', 'Protege os fios'], ['Aterramento', 'Leva a fuga ao solo'], ['Haste', 'Enterrada no chão']], e: 'Proteções diferentes, que trabalham juntas.' }
        ] }
    ] },
    { titulo: 'Materiais e ferramentas', licoes: [
      { id: 'ele-3-1', titulo: 'Fios, cabos e cores',
        cartoes: [
          'A espessura do condutor é a <b>seção</b>, em <b>mm²</b> (a "bitola"): 1,5; 2,5; 4; 6; 10 mm²… Quanto maior a seção, mais corrente o fio aguenta sem esquentar demais.',
          'Pela NBR 5410, o mínimo em casa é <b>1,5 mm²</b> para iluminação e <b>2,5 mm²</b> para tomadas. Chuveiros e aparelhos fortes pedem seções maiores, calculadas para cada caso.',
          'Cores: <b>neutro</b> é azul-claro; <b>proteção (terra)</b> é verde-amarelo ou verde. A norma não fixa a cor da fase, mas não pode ser nenhuma dessas; usa-se preto, vermelho ou marrom. O <b>retorno</b> (do interruptor à lâmpada) costuma ter outra cor, como amarelo ou branco.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a cor do condutor neutro pela NBR 5410?', o: ['Azul-claro', 'Verde-amarelo', 'Vermelho', 'Preto'], c: 0, e: 'Verde-amarelo (ou verde) é o terra.' },
          { t: 'mc', p: 'Qual é a seção mínima para circuitos de tomadas?', o: ['2,5 mm²', '1,5 mm²', '0,5 mm²', '10 mm²'], c: 0, e: 'Para iluminação, o mínimo é 1,5 mm².' },
          { t: 'mc', p: 'O fio verde-amarelo é…', o: ['o de proteção (terra)', 'a fase', 'o neutro', 'o retorno'], c: 0, e: 'Nunca use essa cor para outra função.' },
          { t: 'vf', p: 'Quanto maior a seção do fio, mais corrente ele suporta.', c: true, e: 'Mais cobre, menos resistência e menos aquecimento.' },
          { t: 'pares', p: 'Associe a cor à função', pares: [['Azul-claro', 'Neutro'], ['Verde-amarelo', 'Terra'], ['Preto ou vermelho', 'Fase'], ['Amarelo ou branco', 'Retorno (costume)']], e: 'Cores padronizadas evitam acidentes.' }
        ] },
      { id: 'ele-3-2', titulo: 'Ferramentas e medição',
        cartoes: [
          'Ferramentas básicas: alicate universal e de corte, <b>desencapador</b>, chaves de fenda e Phillips com cabo isolado, <b>chave de teste</b> (indica fase), passa-fio, trena e nível.',
          'O <b>multímetro</b> mede tensão, corrente e resistência. Tensão se mede em <b>paralelo</b> (ponteiras nos dois pontos); corrente, em <b>série</b> (o circuito passa pelo aparelho). Resistência e continuidade, <b>só com o circuito desligado</b>.',
          'O <b>alicate amperímetro</b> mede corrente sem cortar o fio: basta abraçar <b>um só condutor</b>. Abraçando fase e neutro juntos, as correntes se anulam e ele marca zero.'
        ],
        questoes: [
          { t: 'mc', p: 'Como se mede tensão com o multímetro?', o: ['Em paralelo, com as ponteiras nos dois pontos', 'Em série, cortando o fio', 'Com o circuito desligado', 'Abraçando o fio'], c: 0, e: 'Corrente é que se mede em série.' },
          { t: 'mc', p: 'Por que o alicate amperímetro deve abraçar um só fio?', o: ['Fase e neutro juntos se anulam e ele marca zero', 'Para não quebrar', 'Porque dois fios dão choque', 'Não faz diferença'], c: 0, e: 'As correntes de ida e volta são opostas.' },
          { t: 'mc', p: 'Medir resistência deve ser feito…', o: ['com o circuito desligado', 'com o circuito ligado', 'só em 220 V', 'só em corrente contínua'], c: 0, e: 'Com tensão, a medida fica errada e o aparelho pode queimar.' },
          { t: 'vf', p: 'A chave de teste serve para identificar o fio de fase.', c: true, e: 'Mas não substitui o multímetro para confirmar ausência de tensão.' },
          { t: 'pares', p: 'Associe a ferramenta ao uso', pares: [['Multímetro', 'Tensão, corrente e resistência'], ['Alicate amperímetro', 'Corrente sem cortar o fio'], ['Desencapador', 'Tirar o isolamento'], ['Passa-fio', 'Puxar fios no eletroduto']], e: 'Cada ferramenta tem sua função.' }
        ] },
      { id: 'ele-3-3', titulo: 'Emendas e conexões',
        cartoes: [
          'Uma conexão ruim é o começo de muitos problemas: o <b>mau contato</b> aquece, derrete o isolamento e pode causar incêndio. Emendas só devem ficar dentro de <b>caixas</b> de passagem, nunca no meio do eletroduto.',
          'Passos de uma emenda torcida: desencapar o comprimento certo sem ferir o cobre, <b>torcer bem</b> os fios, apertar e <b>isolar</b> com fita isolante de boa qualidade, em várias voltas. Hoje se usam muito <b>conectores</b> de mola ou de torção, que dão aperto constante.',
          'Cabos flexíveis ligados em bornes devem receber <b>terminais</b> (ilhós), para os fios finos não se espalharem. Aperte os parafusos de tomadas, disjuntores e barramentos com firmeza.'
        ],
        questoes: [
          { t: 'mc', p: 'Onde as emendas de fios devem ficar?', o: ['Dentro de caixas de passagem', 'No meio do eletroduto', 'Dentro da parede, sem caixa', 'No forro, soltas'], c: 0, e: 'Assim ficam acessíveis para manutenção.' },
          { t: 'mc', p: 'O que causa um mau contato?', o: ['Aquecimento, que pode derreter o isolamento', 'Economia de energia', 'Aumento da tensão', 'Nada'], c: 0, e: 'Conexão frouxa tem resistência alta e esquenta.' },
          { t: 'mc', p: 'Para que serve o terminal (ilhós) em cabo flexível?', o: ['Manter os fios finos juntos no borne', 'Mudar a cor do fio', 'Aumentar a tensão', 'Substituir o disjuntor'], c: 0, e: 'Evita fios soltos e mau contato.' },
          { t: 'vf', p: 'Ao desencapar, é aceitável cortar alguns fios do cobre.', c: false, e: 'Ferir o cobre reduz a seção e cria ponto de aquecimento.' },
          { t: 'ordem', p: 'Ordene os passos da emenda torcida', itens: ['Desligar e testar a ausência de tensão', 'Desencapar sem ferir o cobre', 'Torcer bem os fios', 'Isolar com fita'], e: 'E guardar a emenda dentro de uma caixa.' }
        ] }
    ] },
    { titulo: 'Circuitos da casa', licoes: [
      { id: 'ele-4-1', titulo: 'Circuitos série e paralelo',
        cartoes: [
          'Em <b>série</b>, os aparelhos ficam num único caminho: a corrente é a mesma em todos e a tensão se divide. Se um queima, todos apagam (como os pisca-piscas antigos).',
          'Em <b>paralelo</b>, cada aparelho tem seu próprio caminho: todos recebem a <b>mesma tensão</b> e funcionam de forma independente. É assim que as tomadas e lâmpadas de uma casa são ligadas.',
          'Em paralelo, as correntes se <b>somam</b> no fio principal. Ligar muitos aparelhos na mesma tomada com um "benjamim" soma correntes e pode <b>sobrecarregar</b> o circuito.'
        ],
        questoes: [
          { t: 'mc', p: 'Como são ligadas as tomadas de uma casa?', o: ['Em paralelo', 'Em série', 'Alternadamente', 'Sem ligação'], c: 0, e: 'Cada uma recebe a tensão total.' },
          { t: 'mc', p: 'Em série, se uma lâmpada queima…', o: ['todas apagam', 'só ela apaga', 'as outras brilham mais', 'nada muda'], c: 0, e: 'O único caminho foi interrompido.' },
          { t: 'mc', p: 'Três aparelhos em paralelo puxam 2 A, 3 A e 5 A. Qual é a corrente total?', o: ['10 A', '5 A', '2 A', '30 A'], c: 0, e: 'Em paralelo, as correntes se somam.' },
          { t: 'vf', p: 'Em paralelo, todos os aparelhos recebem a mesma tensão.', c: true, e: 'Por isso funcionam de modo independente.' },
          { t: 'pares', p: 'Associe', pares: [['Série', 'Mesma corrente em todos'], ['Paralelo', 'Mesma tensão em todos'], ['Benjamim', 'Soma correntes num ponto'], ['Sobrecarga', 'Corrente acima do suportado']], e: 'Entender isso evita muitos acidentes.' }
        ] },
      { id: 'ele-4-2', titulo: 'O quadro de distribuição',
        cartoes: [
          'A energia chega da rua, passa pelo <b>medidor</b> e vai para o <b>quadro de distribuição</b>. Nele ficam o disjuntor geral, o DR e um <b>disjuntor para cada circuito</b>, além dos barramentos de neutro e de terra.',
          'O <b>disjuntor</b> desliga sozinho em caso de <b>sobrecarga</b> (corrente acima do normal por um tempo, que aquece o fio) ou <b>curto-circuito</b> (corrente enorme e instantânea). Depois, pode ser religado: não queima como o fusível.',
          'A <b>curva</b> diz quando ele desarma: <b>B</b> (3 a 5 vezes a corrente nominal) para cargas resistivas e iluminação; <b>C</b> (5 a 10 vezes) para cargas com partida forte, como motores. Cada circuito deve ter etiqueta dizendo o que alimenta.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a função do disjuntor?', o: ['Desligar em sobrecarga ou curto-circuito', 'Aumentar a tensão', 'Medir o consumo', 'Proteger contra choque de pequenas fugas'], c: 0, e: 'Contra pequenas fugas e choque, quem atua é o DR.' },
          { t: 'mc', p: 'Que curva de disjuntor combina com motores?', o: ['C', 'B', 'A', 'Z'], c: 0, e: 'Motores puxam corrente alta na partida; a curva C tolera.' },
          { t: 'mc', p: 'Qual é a diferença entre disjuntor e fusível?', o: ['O disjuntor pode ser religado; o fusível queima e é trocado', 'O fusível é mais moderno', 'São idênticos', 'O disjuntor só serve em CC'], c: 0, e: 'O disjuntor é rearmável.' },
          { t: 'vf', p: 'Cada circuito do quadro deve ter seu próprio disjuntor e uma identificação.', c: true, e: 'Facilita a manutenção e a segurança.' },
          { t: 'pares', p: 'Associe', pares: [['Sobrecarga', 'Corrente um pouco acima, por tempo'], ['Curto-circuito', 'Corrente enorme, instantânea'], ['Curva B', 'Iluminação e resistivas'], ['Curva C', 'Motores']], e: 'O disjuntor reage aos dois problemas.' }
        ] },
      { id: 'ele-4-3', titulo: 'Tomadas e interruptores',
        cartoes: [
          'O padrão brasileiro de tomadas (<b>NBR 14136</b>) tem <b>três pinos</b>: fase, neutro e terra. Existem duas versões: <b>10 A</b> (pinos de 4 mm) e <b>20 A</b> (pinos de 4,8 mm). O plugue de 20 A não entra na tomada de 10 A, de propósito.',
          'O <b>interruptor simples</b> interrompe a <b>fase</b> que vai para a lâmpada: o fio que sai dele até a lâmpada é o <b>retorno</b>. Nunca interrompa o neutro, ou o bocal fica energizado mesmo com a luz apagada.',
          'Para acender a mesma lâmpada de dois lugares (escada, corredor), usam-se dois <b>interruptores paralelos</b> (three-way). Para três ou mais pontos, acrescentam-se <b>intermediários</b> (four-way) entre eles.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual fio o interruptor deve interromper?', o: ['A fase', 'O neutro', 'O terra', 'Qualquer um'], c: 0, e: 'Assim o bocal fica sem tensão com a luz apagada.' },
          { t: 'mc', p: 'Para acender a luz da escada de dois lugares, usam-se…', o: ['dois interruptores paralelos (three-way)', 'dois interruptores simples', 'um DR', 'uma tomada de 20 A'], c: 0, e: 'Para três pontos, entra um intermediário.' },
          { t: 'mc', p: 'Qual é o diâmetro do pino da tomada de 20 A?', o: ['4,8 mm', '4 mm', '2,5 mm', '10 mm'], c: 0, e: 'A de 10 A tem pinos de 4 mm.' },
          { t: 'vf', p: 'O plugue de 20 A não encaixa na tomada de 10 A.', c: true, e: 'É uma proteção para não sobrecarregar a tomada menor.' },
          { t: 'pares', p: 'Associe', pares: [['Retorno', 'Do interruptor à lâmpada'], ['Three-way', 'Dois pontos de comando'], ['Four-way', 'Intermediário'], ['NBR 14136', 'Padrão de tomadas']], e: 'O vocabulário das instalações de luz.' }
        ] }
    ] },
    { titulo: 'Projeto residencial (NBR 5410)', licoes: [
      { id: 'ele-5-1', titulo: 'Pontos e cargas',
        cartoes: [
          'A NBR 5410 define o <b>mínimo</b> de pontos. Iluminação: ao menos um ponto de luz no teto por cômodo, com <b>100 VA</b> para os primeiros 6 m² e mais <b>60 VA</b> a cada 4 m² inteiros que passarem disso.',
          'Tomadas de uso geral (TUG): em cozinhas, copas e áreas de serviço, uma a cada <b>3,5 m</b> de perímetro; em salas e quartos, uma a cada <b>5 m</b>; no banheiro, ao menos uma perto da pia.',
          'Aparelhos com mais de <b>10 A</b> (chuveiro, forno, ar-condicionado) recebem <b>tomada ou ponto de uso específico</b> (TUE), num <b>circuito só deles</b>. Iluminação e tomadas também ficam em circuitos separados.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a carga mínima de iluminação para um quarto de 6 m²?', o: ['100 VA', '60 VA', '160 VA', '600 VA'], c: 0, e: 'Até 6 m², o mínimo é 100 VA.' },
          { t: 'mc', p: 'Na cozinha, quantas tomadas no mínimo para um perímetro de 14 m?', o: ['4', '3', '2', '14'], c: 0, e: 'Uma a cada 3,5 m: 14 ÷ 3,5 = 4.' },
          { t: 'mc', p: 'Um chuveiro deve ficar…', o: ['num circuito exclusivo', 'no mesmo circuito da iluminação', 'numa tomada de 10 A com benjamim', 'em qualquer tomada'], c: 0, e: 'Equipamentos acima de 10 A têm circuito próprio.' },
          { t: 'vf', p: 'A NBR 5410 manda separar circuitos de iluminação e de tomadas.', c: true, e: 'Assim um problema numa tomada não apaga as luzes.' },
          { t: 'pares', p: 'Associe a regra mínima', pares: [['Cozinha', '1 tomada a cada 3,5 m'], ['Sala', '1 tomada a cada 5 m'], ['Iluminação até 6 m²', '100 VA'], ['Acima de 10 A', 'Circuito exclusivo']], e: 'São mínimos: dá para prever mais.' }
        ] },
      { id: 'ele-5-2', titulo: 'Dimensionar fios e disjuntores',
        cartoes: [
          'O roteiro: calcule a <b>corrente de projeto</b> (I = P ÷ V), escolha um <b>disjuntor</b> igual ou um pouco acima dela e um <b>fio que aguente</b> pelo menos a corrente do disjuntor. Regra de ouro: <b>corrente do circuito ≤ disjuntor ≤ capacidade do fio</b>.',
          'Valores de referência para fio de cobre com isolação de PVC, embutido em eletroduto, dois condutores carregados: <b>1,5 mm²</b> ≈ 17,5 A; <b>2,5 mm²</b> ≈ 24 A; <b>4 mm²</b> ≈ 32 A; <b>6 mm²</b> ≈ 41 A; <b>10 mm²</b> ≈ 57 A. Muitos circuitos juntos ou calor reduzem esses valores.',
          'Fios longos também perdem tensão. A NBR 5410 limita a <b>queda de tensão</b> nos circuitos terminais a <b>4%</b>. Em distâncias grandes, aumenta-se a seção. Nunca troque o disjuntor por um maior "porque está desarmando": isso deixa o fio sem proteção.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a regra de dimensionamento?', o: ['Corrente do circuito ≤ disjuntor ≤ capacidade do fio', 'Disjuntor sempre maior que o fio aguenta', 'Fio mais fino que o disjuntor', 'Qualquer combinação'], c: 0, e: 'O disjuntor precisa desarmar antes de o fio esquentar demais.' },
          { t: 'mc', p: 'Chuveiro de 5.500 W em 220 V puxa 25 A. Qual disjuntor é adequado?', o: ['32 A', '10 A', '16 A', '63 A sem calcular o fio'], c: 0, e: 'Acima de 25 A, e com um fio que aguente 32 A (4 ou 6 mm²).' },
          { t: 'mc', p: 'O que fazer se um disjuntor desarma sempre que se liga o chuveiro?', o: ['Investigar a causa com um profissional; não trocar por um maior', 'Trocar por um disjuntor maior', 'Prender a alavanca com fita', 'Tirar o disjuntor'], c: 0, e: 'Ele está protegendo o fio: trocar por um maior remove a proteção.' },
          { t: 'vf', p: 'A NBR 5410 limita a queda de tensão nos circuitos terminais a 4%.', c: true, e: 'Em circuitos longos, aumenta-se a seção do fio.' },
          { t: 'pares', p: 'Associe a seção à capacidade aproximada (PVC, embutido)', pares: [['1,5 mm²', '≈ 17,5 A'], ['2,5 mm²', '≈ 24 A'], ['4 mm²', '≈ 32 A'], ['6 mm²', '≈ 41 A']], e: 'Valores de referência; o projeto aplica fatores de correção.' }
        ] },
      { id: 'ele-5-3', titulo: 'Lendo projetos e diagramas',
        cartoes: [
          'O projeto elétrico é desenhado sobre a <b>planta baixa</b>, com <b>símbolos</b> para pontos de luz, tomadas, interruptores, quadro e eletrodutos. Cada ponto traz anotações: potência, número do circuito e letra do comando.',
          'No <b>diagrama unifilar</b>, um único traço representa o circuito, e risquinhos indicam quantos fios passam (fase, neutro, retorno, terra). No <b>multifilar</b>, cada fio é desenhado: é mais claro, porém mais trabalhoso.',
          'O projeto inclui o <b>quadro de cargas</b>: tabela com cada circuito, sua potência, corrente, seção do fio e disjuntor. É o "mapa" para montar o quadro e para quem fizer manutenção depois.'
        ],
        questoes: [
          { t: 'mc', p: 'No diagrama unifilar, como se representa o circuito?', o: ['Com um único traço e marcas para os fios', 'Desenhando cada fio separado', 'Com fotos', 'Só com texto'], c: 0, e: 'Cada fio desenhado é o multifilar.' },
          { t: 'mc', p: 'O que é o quadro de cargas?', o: ['Tabela com potência, corrente, fio e disjuntor de cada circuito', 'A caixa metálica do quadro', 'O medidor da companhia', 'Uma ferramenta'], c: 0, e: 'Resume todo o dimensionamento.' },
          { t: 'mc', p: 'Sobre que desenho o projeto elétrico é feito?', o: ['A planta baixa', 'A fachada', 'O telhado', 'O terreno vizinho'], c: 0, e: 'Os pontos são marcados sobre a planta.' },
          { t: 'vf', p: 'O diagrama multifilar mostra cada fio separadamente.', c: true, e: 'É mais detalhado que o unifilar.' },
          { t: 'pares', p: 'Associe', pares: [['Unifilar', 'Um traço por circuito'], ['Multifilar', 'Cada fio desenhado'], ['Quadro de cargas', 'Tabela dos circuitos'], ['Planta baixa', 'Base do projeto']], e: 'Saber ler o projeto é saber executar a obra.' }
        ] }
    ] },
    { titulo: 'Além da casa', licoes: [
      { id: 'ele-6-1', titulo: 'Motores e comandos',
        cartoes: [
          'O <b>motor elétrico</b> transforma energia elétrica em movimento. Na indústria, o mais comum é o <b>motor de indução trifásico</b>: robusto, barato e quase sem manutenção.',
          'O motor é ligado por um <b>contator</b> (uma chave acionada por bobina), comandado por <b>botoeiras</b> de liga e desliga. Um contato de <b>selo</b> (retenção) mantém o motor ligado depois que se solta o botão. O <b>relé térmico</b> desliga em sobrecarga.',
          'Na partida direta, o motor puxa várias vezes a corrente nominal. A partida <b>estrela-triângulo</b> reduz a corrente de partida para cerca de <b>1/3</b>; o <b>inversor de frequência</b> controla a partida e a velocidade.'
        ],
        questoes: [
          { t: 'mc', p: 'Para que serve o contator?', o: ['Ligar e desligar cargas por meio de uma bobina', 'Medir tensão', 'Proteger contra choque', 'Gerar energia'], c: 0, e: 'É uma chave comandada eletricamente.' },
          { t: 'mc', p: 'Qual dispositivo protege o motor contra sobrecarga?', o: ['Relé térmico', 'Botoeira', 'Lâmpada piloto', 'Passa-fio'], c: 0, e: 'Ele desarma quando a corrente fica alta por tempo demais.' },
          { t: 'mc', p: 'A partida estrela-triângulo reduz a corrente de partida para cerca de…', o: ['1/3', 'o dobro', '1/10', 'zero'], c: 0, e: 'Na ligação estrela, cada bobina recebe menos tensão.' },
          { t: 'vf', p: 'O contato de selo mantém o motor ligado depois que se solta o botão de liga.', c: true, e: 'É o "circuito de retenção".' },
          { t: 'pares', p: 'Associe', pares: [['Contator', 'Chave por bobina'], ['Relé térmico', 'Sobrecarga'], ['Botoeira', 'Liga e desliga'], ['Inversor de frequência', 'Controla a velocidade']], e: 'As peças de um comando elétrico.' }
        ] },
      { id: 'ele-6-2', titulo: 'Energia solar fotovoltaica',
        cartoes: [
          'Os <b>painéis fotovoltaicos</b> transformam luz em corrente <b>contínua</b>. O <b>inversor</b> converte essa energia em corrente alternada, igual à da rede, para alimentar a casa.',
          'No sistema <b>on-grid</b> (conectado à rede), o que sobra vai para a rede da distribuidora e vira <b>crédito</b> na conta, pelo sistema de compensação. Um medidor bidirecional registra o que entra e o que sai. No <b>off-grid</b>, a energia fica em baterias.',
          'O sistema precisa de projeto, proteções próprias (inclusive do lado de corrente contínua), aterramento e homologação na distribuidora. Por segurança, o inversor on-grid <b>desliga</b> quando a rede cai, para não energizar os fios em que alguém pode estar trabalhando.'
        ],
        questoes: [
          { t: 'mc', p: 'Que tipo de corrente os painéis solares produzem?', o: ['Contínua', 'Alternada', 'Trifásica', 'Nenhuma'], c: 0, e: 'Por isso é preciso o inversor.' },
          { t: 'mc', p: 'Qual é a função do inversor?', o: ['Converter CC em CA', 'Armazenar energia', 'Aumentar a luz do sol', 'Medir o consumo'], c: 0, e: 'Deixa a energia compatível com a rede e os aparelhos.' },
          { t: 'mc', p: 'No sistema on-grid, a energia que sobra…', o: ['vai para a rede e vira crédito', 'é perdida', 'fica sempre em baterias', 'volta para o painel'], c: 0, e: 'É o sistema de compensação de energia.' },
          { t: 'vf', p: 'O inversor on-grid desliga quando falta energia na rede.', c: true, e: 'Protege quem estiver trabalhando na rede.' },
          { t: 'pares', p: 'Associe', pares: [['Painel', 'Gera corrente contínua'], ['Inversor', 'Converte para alternada'], ['On-grid', 'Ligado à rede'], ['Off-grid', 'Usa baterias']], e: 'As peças de um sistema fotovoltaico.' }
        ] },
      { id: 'ele-6-3', titulo: 'Defeitos, manutenção e profissão',
        cartoes: [
          'Defeitos comuns: <b>curto-circuito</b> (fase encosta no neutro ou no terra; o disjuntor desarma na hora), <b>sobrecarga</b> (aparelhos demais; desarma depois de um tempo), <b>fuga</b> (o DR desarma) e <b>mau contato</b> (aquecimento, cheiro de queimado, luz piscando).',
          'Para diagnosticar: entenda <b>quando</b> o problema acontece, isole o circuito, desligue aparelhos um por um e meça. Sinais de alerta: tomada escurecida, fio quente, disjuntor que esquenta, choque ao tocar em aparelhos.',
          'Para trabalhar como eletricista: curso de formação (como os do SENAI), <b>NR-10</b> e, para projetos e responsabilidade técnica, registro no conselho de classe (técnicos no CFT/CRT; engenheiros no CREA). Instalações devem seguir a <b>NBR 5410</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'O DR desarma, mas o disjuntor não. Qual é o defeito mais provável?', o: ['Fuga de corrente', 'Sobrecarga', 'Falta de energia na rua', 'Tensão baixa'], c: 0, e: 'O DR detecta a corrente que não voltou pelo neutro.' },
          { t: 'mc', p: 'Tomada escurecida e cheiro de queimado indicam…', o: ['mau contato e aquecimento', 'economia de energia', 'tensão correta', 'aterramento perfeito'], c: 0, e: 'Desligue o circuito e corrija a conexão.' },
          { t: 'mc', p: 'Qual norma rege as instalações elétricas de baixa tensão?', o: ['NBR 5410', 'NBR 14136', 'NR-35', 'ISO 9001'], c: 0, e: 'A NBR 14136 é a do padrão de plugues e tomadas.' },
          { t: 'vf', p: 'No curto-circuito, o disjuntor desarma quase instantaneamente.', c: true, e: 'A corrente sobe muito e de uma vez.' },
          { t: 'pares', p: 'Associe o sintoma ao defeito', pares: [['Desarma na hora', 'Curto-circuito'], ['Desarma depois de um tempo', 'Sobrecarga'], ['DR desarma', 'Fuga de corrente'], ['Luz piscando', 'Mau contato']], e: 'Cada defeito tem sua assinatura.' }
        ] }
    ] }
  ]
});
