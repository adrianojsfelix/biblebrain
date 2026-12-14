/* Livro: As Seis Lições, de Ludwig von Mises (palestras de 1958 em Buenos Aires).
   Um curso por livro: tipo 'livro' faz ele aparecer na aba Livros, não na estante de matérias. */
(window.CURSOS = window.CURSOS || []).push({
  id: 'mises', tipo: 'livro', nome: 'As Seis Lições', autor: 'Ludwig von Mises', cor: '#2f7a55', icone: 'moeda',
  descricao: 'Seis palestras de 1958 sobre capitalismo, socialismo, intervencionismo, inflação, investimento externo e o poder das ideias.',
  unidades: [
    { titulo: '1ª lição: O capitalismo', licoes: [
      { id: 'mis-1-1', titulo: 'O mundo antes das fábricas',
        cartoes: [
          'Em 1958, depois da queda de <b>Perón</b>, Mises deu seis palestras em <b>Buenos Aires</b> para estudantes. A esposa dele, <b>Margit von Mises</b>, transformou as gravações neste livro.',
          'Na Inglaterra do século XVIII havia <b>6 ou 7 milhões</b> de habitantes, e <b>1 a 2 milhões</b> eram indigentes. A sociedade era de <b>status</b>: quem nascia servo morria servo.',
          'As primeiras fábricas não faziam luxo para os ricos: faziam <b>produtos baratos para as massas</b>. Entre <b>1760 e 1830</b>, a população inglesa <b>dobrou</b>, e ainda assim vivia melhor.'
        ],
        questoes: [
          { t: 'mc', p: 'Onde e quando Mises deu as seis palestras do livro?', o: ['Buenos Aires, 1958', 'Viena, 1920', 'Nova York, 1945', 'Londres, 1931'], c: 0, e: 'Foi logo depois da queda de Perón, a convite de estudantes argentinos.' },
          { t: 'mc', p: 'Para quem produziam as primeiras fábricas, segundo Mises?', o: ['Para as massas, com produtos baratos', 'Só para a nobreza', 'Só para exportar armas', 'Para o próprio governo'], c: 0, e: 'Produção em massa para as massas: é a marca do capitalismo.' },
          { t: 'vf', p: 'Entre 1760 e 1830, a população da Inglaterra dobrou.', c: true, e: 'E ainda assim o padrão de vida melhorou: as fábricas absorveram os que antes não tinham lugar.' },
          { t: 'mc', p: 'Como Mises descreve a sociedade antes do capitalismo?', o: ['Uma sociedade de status, em que se nascia e morria na mesma posição', 'Uma sociedade de livre concorrência', 'Uma sociedade sem pobres', 'Uma sociedade industrial'], c: 0, e: 'O status vinha do nascimento; não havia como subir servindo melhor aos outros.' },
          { t: 'mc', p: 'Quem organizou o texto das palestras em livro?', o: ['Margit von Mises, a esposa dele', 'Friedrich Hayek', 'Perón', 'John Maynard Keynes'], c: 0, e: 'Ela transcreveu as gravações e preparou a edição.' }
        ] },
      { id: 'mis-1-2', titulo: 'O consumidor é o patrão',
        cartoes: [
          'O <b>"rei do chocolate"</b> não reina sobre ninguém: ele <b>serve</b>. Se os consumidores deixam de comprar, ele perde a posição. No mercado, o <b>consumidor é soberano</b>.',
          'A diferença entre rico e pobre virou a diferença entre um <b>Cadillac e um Chevrolet</b>: os dois levam o dono ao mesmo lugar. Antes, era entre um nobre e um servo.',
          'Quem paga os salários, no fim, é o <b>consumidor</b>. A palavra <b>"capitalismo"</b> foi popularizada pelos críticos, como <b>Marx</b>; Mises a usa com orgulho.'
        ],
        questoes: [
          { t: 'mc', p: 'Segundo Mises, o "rei do chocolate"…', o: ['Serve aos consumidores, não reina sobre eles', 'Manda nos consumidores', 'Fixa os preços como quiser', 'É nomeado pelo governo'], c: 0, e: 'Se ele deixar de agradar quem compra, perde a fortuna.' },
          { t: 'mc', p: 'Quem é o verdadeiro patrão no capitalismo?', o: ['O consumidor', 'O dono da fábrica', 'O banco central', 'O sindicato'], c: 0, e: 'Os consumidores decidem, com suas compras, quem prospera e quem fracassa.' },
          { t: 'vf', p: 'Para Mises, quem paga os salários, em última análise, é o consumidor.', c: true, e: 'O empresário só repassa o dinheiro que os clientes aceitam pagar.' },
          { t: 'pares', p: 'Associe cada imagem à sua ideia', pares: [['Rei do chocolate', 'Quem produz serve'], ['Cadillac e Chevrolet', 'Rico e pobre têm o mesmo serviço'], ['Sociedade de status', 'Posição definida pelo nascimento'], ['Concorrência', 'Liberdade para fazer melhor']], e: 'Imagens da primeira lição.' },
          { t: 'mc', p: 'O que significa concorrência, nesta lição?', o: ['Liberdade de oferecer algo melhor ou mais barato', 'Copiar exatamente o que o outro faz', 'Proibir novos produtores', 'Dividir o mercado entre poucos'], c: 0, e: 'Ninguém precisa de licença para tentar servir melhor o público.' }
        ] },
      { id: 'mis-1-3', titulo: 'Capital e salários',
        cartoes: [
          'O que eleva os salários é a <b>acumulação de capital</b>: mais máquinas e ferramentas por trabalhador. Quando alguém poupa e investe, <b>os trabalhadores ganham primeiro</b>.',
          '<b>Henry Ford</b> pagava mais não por bondade: uma fábrica nova precisa <b>atrair</b> gente de outros empregos, e só consegue isso com salários maiores.',
          'A <b>"lei de ferro dos salários"</b> previa que o operário ganharia sempre o mínimo para sobreviver. Os fatos a <b>refutaram</b>: os salários subiram onde o capital cresceu.'
        ],
        questoes: [
          { t: 'mc', p: 'O que, segundo Mises, eleva os salários reais?', o: ['A acumulação de capital por trabalhador', 'Leis que mandam pagar mais', 'Imprimir dinheiro', 'Fechar as fronteiras'], c: 0, e: 'Com mais e melhores ferramentas, cada hora de trabalho produz mais.' },
          { t: 'mc', p: 'Por que Henry Ford pagava salários altos?', o: ['Para atrair trabalhadores de outros empregos', 'Porque a lei mandava', 'Por caridade', 'Para quebrar os concorrentes'], c: 0, e: 'Toda indústria nova precisa tirar gente de outro lugar.' },
          { t: 'vf', p: 'A "lei de ferro dos salários" foi confirmada pela história.', c: false, e: 'Os salários subiram muito acima do mínimo de subsistência.' },
          { t: 'mc', p: 'Quando alguém poupa e investe numa fábrica, quem ganha primeiro?', o: ['Os trabalhadores e os fornecedores', 'Só o investidor', 'Ninguém', 'O governo'], c: 0, e: 'O investidor só lucra depois, se acertar; salários e matérias-primas são pagos antes.' },
          { t: 'mc', p: 'O que faltava à Índia, segundo Mises, para ter salários altos?', o: ['Capital', 'Trabalhadores', 'Terra', 'Gente inteligente'], c: 0, e: 'Havia muita gente e pouco capital investido por pessoa.' }
        ] }
    ] },
    { titulo: '2ª lição: O socialismo', licoes: [
      { id: 'mis-2-1', titulo: 'Liberdade e mercado',
        cartoes: [
          'O <b>mercado</b> não é um lugar: é um <b>processo</b>, o modo como as pessoas cooperam trocando. A liberdade econômica é a <b>base das outras</b>: se o governo é dono de todas as gráficas, quem imprime a crítica?',
          'Ser soberano inclui o <b>direito de errar</b>. Se o governo decide o que você bebe, logo decidirá o que você <b>lê</b>. Mises cita a <b>Lei Seca</b> americana.',
          'No capitalismo há <b>classes</b>, não castas: a posição muda com o mercado. <b>Henry Ford</b> começou com algumas centenas de dólares emprestados. <b>Pareto</b> falava em "circulação das elites".'
        ],
        questoes: [
          { t: 'mc', p: 'O que é o mercado, para Mises?', o: ['Um processo de cooperação pelas trocas', 'Um prédio onde se vende comida', 'Um órgão do governo', 'Uma lista de preços fixos'], c: 0, e: 'É a soma das ações de quem compra e vende.' },
          { t: 'mc', p: 'Por que a liberdade econômica protege a liberdade de imprensa?', o: ['Se o governo for dono de tudo, controla também o que se publica', 'Porque jornais não pagam impostos', 'Porque o mercado proíbe a censura por lei', 'Não protege'], c: 0, e: 'Quem controla papel, gráficas e empregos controla quem pode falar.' },
          { t: 'vf', p: 'Para Mises, a soberania do consumidor inclui o direito de fazer escolhas tolas.', c: true, e: 'Se o governo pode impedir uma escolha "ruim", pode impedir qualquer uma.' },
          { t: 'mc', p: 'Qual exemplo Mises usa de alguém que começou com pouco dinheiro?', o: ['Henry Ford', 'Napoleão', 'Bismarck', 'Keynes'], c: 0, e: 'Algumas centenas de dólares emprestados viraram uma das maiores empresas do mundo.' },
          { t: 'mc', p: 'Qual é a diferença entre status e classe?', o: ['Status vem do nascimento; classe muda conforme o mercado', 'São a mesma coisa', 'Classe é hereditária; status não', 'Status só existe no capitalismo'], c: 0, e: 'No capitalismo, ricos podem empobrecer e pobres podem enriquecer.' }
        ] },
      { id: 'mis-2-2', titulo: 'O problema do cálculo',
        cartoes: [
          'A escolha não é entre <b>"plano ou não plano"</b>. É entre <b>um único plano</b> do governo e os <b>planos de cada um</b>. O socialismo organiza a sociedade como um <b>exército</b>.',
          'Sem preços de mercado para os <b>meios de produção</b> (terras, máquinas, aço), o planejador não sabe o que é caro ou barato. É o problema do <b>cálculo econômico</b>.',
          'Os soviéticos calculavam com os <b>preços do mundo capitalista</b>. E um comitê poderia ignorar inovadores: <b>Van Gogh</b> vendeu um único quadro em vida.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a verdadeira escolha, segundo Mises?', o: ['O plano único do governo ou os planos de cada indivíduo', 'Planejar ou não planejar nada', 'Capitalismo ou feudalismo', 'Ouro ou prata'], c: 0, e: 'Todo mundo planeja; a questão é quem decide.' },
          { t: 'mc', p: 'O que é o problema do cálculo econômico?', o: ['Sem preços de mercado para os meios de produção, não há como comparar custos', 'A falta de computadores', 'O excesso de impostos', 'A dificuldade de contar a população'], c: 0, e: 'Sem preços, o planejador não sabe se usar aço ou alumínio é desperdício.' },
          { t: 'vf', p: 'Os planejadores soviéticos usavam os preços do mercado mundial como referência.', c: true, e: 'Sem um mercado próprio, precisavam olhar os preços do Ocidente.' },
          { t: 'pares', p: 'Associe', pares: [['Socialismo', 'Organização como um exército'], ['Cálculo econômico', 'Precisa de preços'], ['Van Gogh', 'Inovador ignorado'], ['Mercado', 'Planos de muitos']], e: 'Os pontos centrais da segunda lição.' },
          { t: 'mc', p: 'O que o exemplo de Van Gogh ilustra?', o: ['Um comitê pode barrar quem é novo e diferente', 'Pintores devem ser funcionários públicos', 'A arte não tem preço', 'O mercado sempre premia na hora'], c: 0, e: 'No mercado ele pôde seguir pintando; num sistema único, talvez não.' }
        ] }
    ] },
    { titulo: '3ª lição: O intervencionismo', licoes: [
      { id: 'mis-3-1', titulo: 'O papel do governo',
        cartoes: [
          'Para Mises, a função do governo é <b>proteger</b>: garantir a paz, a vida e a propriedade. Ele chama isso de <b>"produção de segurança"</b>.',
          '<b>Intervencionismo</b> é quando o governo, sem tomar as empresas, passa a <b>ordenar</b> como produzir, a que preço vender e quanto pagar. Ele <b>limita a supremacia do consumidor</b>.',
          'A tal <b>"economia mista"</b> não é estável: cada intervenção gera problemas que pedem novas intervenções.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a função própria do governo, para Mises?', o: ['Proteger a paz, a vida e a propriedade', 'Fixar todos os preços', 'Ser dono das fábricas', 'Escolher o que as pessoas leem'], c: 0, e: 'Ele chama isso de produção de segurança.' },
          { t: 'mc', p: 'O que é intervencionismo?', o: ['O governo mandar no mercado sem ser dono das empresas', 'O governo ser dono de tudo', 'Não haver governo', 'Comércio livre entre países'], c: 0, e: 'A propriedade continua privada, mas as decisões passam a ser ditadas.' },
          { t: 'vf', p: 'Para Mises, a economia mista é um terceiro sistema estável.', c: false, e: 'Ela tende a escorregar para o socialismo, intervenção após intervenção.' },
          { t: 'mc', p: 'A quem o intervencionismo tira poder?', o: ['Aos consumidores', 'Aos burocratas', 'Aos ditadores', 'A ninguém'], c: 0, e: 'Quem decide passa a ser o governo, não quem compra.' },
          { t: 'mc', p: 'Como Mises chama a proteção dada pelo governo?', o: ['Produção de segurança', 'Planejamento central', 'Economia mista', 'Proteção alfandegária'], c: 0, e: 'É um serviço que todos usam, como a polícia e os tribunais.' }
        ] },
      { id: 'mis-3-2', titulo: 'O preço máximo do leite',
        cartoes: [
          'Tabelar preços é velho: <b>Diocleciano</b>, em Roma, e a <b>Revolução Francesa</b> tentaram. Mesmo com a guilhotina, falharam: quando <b>Robespierre</b> ia para a execução, o povo gritava "lá vai o bandido-mor!".',
          'Se o governo põe um <b>teto no leite</b>, produtores marginais saem, falta leite, surgem <b>filas</b> e <b>racionamento</b>. Então tabela a <b>ração</b>, os salários… e chega ao controle de tudo.',
          'O <b>Plano Hindenburg</b> (Alemanha, Primeira Guerra) controlava toda a economia. Em <b>Viena</b>, o aluguel tabelado valia o dobro de uma <b>passagem de bonde</b>: ninguém construía casas.'
        ],
        questoes: [
          { t: 'ordem', p: 'Coloque em ordem a cadeia do leite tabelado', itens: ['Preço máximo no leite', 'Produtores deixam de produzir', 'Falta leite e surgem filas', 'Governo tabela ração e salários', 'Controle de toda a economia'], e: 'Cada intervenção pede a próxima.' },
          { t: 'mc', p: 'O que aconteceu com o aluguel tabelado em Viena?', o: ['Ninguém construía casas novas', 'Sobraram apartamentos', 'Os preços caíram e a oferta subiu', 'Os inquilinos se mudavam muito'], c: 0, e: 'O aluguel valia o dobro de uma passagem de bonde.' },
          { t: 'mc', p: 'Qual imperador romano tentou controlar os preços?', o: ['Diocleciano', 'Augusto', 'Nero', 'Constantino'], c: 0, e: 'Seu edito de preços máximos fracassou.' },
          { t: 'vf', p: 'Para Mises, um teto de preço tende a gerar escassez.', c: true, e: 'Com o preço abaixo do custo, quem produz menos eficientemente sai do mercado.' },
          { t: 'mc', p: 'O que foi o Plano Hindenburg?', o: ['O controle de toda a economia alemã na Primeira Guerra', 'Uma reforma do padrão-ouro', 'Uma lei de livre comércio', 'Um plano para construir casas'], c: 0, e: 'Preços, salários, lucros: tudo sob controle do governo.' }
        ] }
    ] },
    { titulo: '4ª lição: A inflação', licoes: [
      { id: 'mis-4-1', titulo: 'Dinheiro novo, preços novos',
        cartoes: [
          'Se houvesse tanto <b>caviar</b> quanto batata, o caviar seria barato. Com o dinheiro é igual: <b>mais dinheiro</b>, cada unidade <b>vale menos</b>. Imprimir uma nota de 1000 custa o mesmo que uma de 1.',
          'Se o governo paga um hospital com <b>impostos</b>, não há inflação: alguém deixa de gastar. Se paga com <b>dinheiro novo</b>, ninguém deixa de gastar e os preços sobem.',
          'Os preços não sobem juntos: <b>quem recebe primeiro ganha</b> (fornecedores do governo); quem recebe por último perde (professores, aposentados). "Nível de preços" é uma metáfora enganosa.'
        ],
        questoes: [
          { t: 'mc', p: 'Por que o caviar é caro e a batata é barata?', o: ['Por causa da quantidade disponível', 'Por causa de uma lei', 'Porque caviar é mais nutritivo', 'Por acaso'], c: 0, e: 'O mesmo vale para o dinheiro: quanto mais há, menos vale cada unidade.' },
          { t: 'mc', p: 'Se o governo paga um hospital com impostos, o que acontece com os preços?', o: ['Não há inflação: alguém deixa de gastar', 'Sobem muito', 'Caem para todos', 'Dobram'], c: 0, e: 'O dinheiro só mudou de mãos; não foi criado.' },
          { t: 'mc', p: 'Na inflação, quem ganha?', o: ['Quem recebe o dinheiro novo primeiro', 'Quem recebe por último', 'Os aposentados', 'Os professores'], c: 0, e: 'Eles compram antes que os preços subam.' },
          { t: 'vf', p: 'Na inflação, todos os preços sobem ao mesmo tempo e na mesma proporção.', c: false, e: 'Sobem em ondas, a partir de quem recebe o dinheiro novo.' },
          { t: 'mc', p: 'Por que Mises critica a expressão "nível de preços"?', o: ['Sugere que os preços sobem por igual, como a água num tanque', 'Porque é difícil de medir', 'Porque os preços nunca mudam', 'Porque foi inventada por Marx'], c: 0, e: 'Os preços sobem de forma desigual, e é aí que alguns ganham e outros perdem.' }
        ] },
      { id: 'mis-4-2', titulo: 'O ouro e o longo prazo',
        cartoes: [
          'Na Alemanha, em <b>1914</b>, um dólar valia <b>4,20 marcos</b>. Em <b>novembro de 1923</b>, valia <b>4,2 trilhões</b>. O dinheiro derreteu "como uma barra de chocolate sobre um forno quente".',
          '<b>Keynes</b> disse: "no longo prazo estaremos todos mortos" e chamou o ouro de <b>"relíquia bárbara"</b>. Mises lembra Madame de Pompadour: <b>"depois de nós, o dilúvio"</b>.',
          'O <b>padrão-ouro</b> protege o povo de governos gastadores: o ouro não se imprime. A inflação <b>não é um ato de Deus</b>; é uma política, e se evita <b>equilibrando o orçamento</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto valia um dólar na Alemanha em novembro de 1923?', o: ['4,2 trilhões de marcos', '4,20 marcos', '42 marcos', '4.200 marcos'], c: 0, e: 'Em 1914 eram 4,20 marcos: o marco virou pó em nove anos.' },
          { t: 'mc', p: 'Quem chamou o ouro de "relíquia bárbara"?', o: ['Keynes', 'Mises', 'Marx', 'Adam Smith'], c: 0, e: 'Mises responde que o ouro protege o povo de governos gastadores.' },
          { t: 'vf', p: 'Para Mises, a inflação é como um terremoto: ninguém pode evitar.', c: false, e: 'É uma política do governo, e acaba quando o governo para de imprimir.' },
          { t: 'mc', p: 'Por que o padrão-ouro limita os governos?', o: ['Porque o ouro não pode ser impresso', 'Porque o ouro é bonito', 'Porque proíbe impostos', 'Porque só reis podem ter ouro'], c: 0, e: 'A quantidade de moeda não depende da vontade de quem governa.' },
          { t: 'mc', p: 'Qual é o remédio de Mises para a inflação?', o: ['Equilibrar o orçamento e parar de imprimir', 'Tabelar os preços', 'Imprimir mais rápido', 'Proibir o ouro'], c: 0, e: 'Sem déficit coberto com dinheiro novo, não há inflação.' }
        ] }
    ] },
    { titulo: '5ª lição: O investimento externo', licoes: [
      { id: 'mis-5-1', titulo: 'Por que os salários diferem',
        cartoes: [
          'Um trabalhador que sai da Sicília para os EUA passa a ganhar muito mais <b>fazendo o mesmo trabalho</b>. A diferença não está nele, mas no <b>capital investido por trabalhador</b>.',
          'O salário tende ao valor que o trabalhador <b>acrescenta</b> à produção (a <b>produtividade marginal</b>). Mais capital por pessoa, mais produção, salários maiores.',
          'A <b>Inglaterra</b> poupou e investiu primeiro, e por isso enriqueceu primeiro. Não há outro caminho para um país pobre: é preciso <b>capital</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Por que o mesmo trabalhador ganha mais nos EUA que na Sicília?', o: ['Há mais capital investido por trabalhador', 'Ele trabalha mais horas', 'Os americanos são mais inteligentes', 'O governo americano manda pagar mais'], c: 0, e: 'Com mais e melhores máquinas, a mesma pessoa produz mais.' },
          { t: 'mc', p: 'O que é a produtividade marginal do trabalho?', o: ['Quanto um trabalhador a mais acrescenta à produção', 'O salário mínimo legal', 'O lucro do patrão', 'A produção de um país inteiro'], c: 0, e: 'O salário tende a esse valor quando há concorrência por trabalhadores.' },
          { t: 'vf', p: 'Para Mises, a diferença de salários entre países vem principalmente da qualidade dos trabalhadores.', c: false, e: 'Vem do capital por trabalhador.' },
          { t: 'mc', p: 'Por que a Inglaterra enriqueceu primeiro?', o: ['Poupou e investiu antes dos outros', 'Tinha mais ouro', 'Tinha mais terras', 'Proibia importações'], c: 0, e: 'Acumulou capital antes, e isso puxou os salários.' },
          { t: 'mc', p: 'Para um país pobre melhorar seus salários, o que é indispensável?', o: ['Capital', 'Mais funcionários públicos', 'Tarifas altas', 'Inflação'], c: 0, e: 'Ou poupado em casa, ou vindo de fora como investimento.' }
        ] },
      { id: 'mis-5-2', titulo: 'Capital que viaja',
        cartoes: [
          'O grande acontecimento do século XIX foi o <b>investimento estrangeiro</b>: capital inglês construiu <b>ferrovias</b>, portos e companhias de gás pelo mundo, inclusive na Argentina.',
          'Depois da Primeira Guerra veio a era das <b>expropriações</b> e dos impostos pesados: nos EUA, de cada dólar de lucro, o acionista ficava com uns <b>7 centavos</b>.',
          'Por volta de 1840, a <b>Suábia</b> achava impossível alcançar a Inglaterra; décadas depois, conseguiu. A <b>Suíça</b>, sem minas nem recursos, ficou rica. <b>"Não há atalhos para o paraíso terrestre."</b>'
        ],
        questoes: [
          { t: 'mc', p: 'Qual foi, para Mises, o grande acontecimento econômico do século XIX?', o: ['O investimento estrangeiro', 'A invenção do papel-moeda', 'O fim do padrão-ouro', 'O controle de preços'], c: 0, e: 'Capital de países ricos construiu ferrovias e serviços em todo o mundo.' },
          { t: 'mc', p: 'O que a Suíça mostra?', o: ['Um país sem recursos naturais pode ficar rico com boas políticas', 'Só país com petróleo enriquece', 'Montanhas atrapalham a economia', 'É preciso ter colônias'], c: 0, e: 'Séculos de políticas capitalistas, sem minas nem carvão.' },
          { t: 'vf', p: 'Para Mises, há atalhos rápidos, como a proteção e a inflação, para o desenvolvimento.', c: false, e: 'Leva tempo e trabalho, mas menos tempo do que muitos pensam.' },
          { t: 'mc', p: 'Com o imposto sobre lucros, quanto de cada dólar o acionista americano retinha?', o: ['Cerca de 7 centavos', 'Cerca de 50 centavos', '93 centavos', 'O dólar inteiro'], c: 0, e: 'Os outros 93 iam para o governo, em vez de virar investimento.' },
          { t: 'pares', p: 'Associe', pares: [['Ferrovias inglesas', 'Investimento estrangeiro'], ['Suíça', 'Rica sem recursos naturais'], ['Suábia, 1840', 'Alcançou os britânicos'], ['Expropriação', 'Afugenta o capital']], e: 'Exemplos da quinta lição.' }
        ] }
    ] },
    { titulo: '6ª lição: Política e ideias', licoes: [
      { id: 'mis-6-1', titulo: 'Grupos de pressão',
        cartoes: [
          'Antes, os partidos defendiam <b>ideias</b> para todos. Hoje, muitos são <b>grupos de pressão</b>: buscam <b>privilégios</b> para si à custa dos outros.',
          'Talvez <b>1 em cada 500</b> americanos queira o açúcar caro. Os outros 499 querem barato. Mesmo assim, as tarifas encarecem o açúcar: o pequeno grupo organizado vence.',
          'Cada grupo quer gastos para si, e o orçamento só fecha com <b>inflação</b>. Por isso é tão difícil detê-la. E a ditadura <b>não é a solução</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'O que é um grupo de pressão?', o: ['Um grupo que busca privilégios para si à custa dos outros', 'Um partido de ideias para todos', 'Um sindicato de consumidores', 'Um tribunal'], c: 0, e: 'Ele ganha muito, e o custo se espalha por todos.' },
          { t: 'mc', p: 'No exemplo do açúcar, quantos americanos querem o preço alto?', o: ['Cerca de 1 em 500', 'Metade', 'Todos', 'Nenhum'], c: 0, e: 'Os outros 499 pagam mais caro sem perceber.' },
          { t: 'vf', p: 'Mises vê a ditadura como saída para o problema dos grupos de pressão.', c: false, e: 'A saída é mudar as ideias das pessoas, não suprimir a liberdade.' },
          { t: 'mc', p: 'Por que os grupos de pressão dificultam acabar com a inflação?', o: ['Cada um quer mais gastos, e o déficit é coberto imprimindo dinheiro', 'Porque gostam de ouro', 'Porque pagam mais impostos', 'Não dificultam'], c: 0, e: 'Somados, os privilégios estouram o orçamento.' },
          { t: 'mc', p: 'Por que um grupo pequeno consegue vencer a maioria?', o: ['O ganho se concentra nele e o custo se espalha por todos', 'Porque tem mais votos', 'Porque a lei manda', 'Porque a maioria quer pagar mais'], c: 0, e: 'Cada um dos 499 perde pouco e não se organiza.' }
        ] },
      { id: 'mis-6-2', titulo: 'As ideias movem o mundo',
        cartoes: [
          '<b>Spengler</b> e <b>Toynbee</b> diziam que civilizações nascem, envelhecem e morrem como plantas. Mises discorda: <b>Roma</b> caiu por <b>intervencionismo e inflação</b>, não por velhice.',
          'Com moeda aviltada e preços tabelados, os romanos fugiram das cidades para as <b>vilas</b> rurais autossuficientes. O comércio morreu, e o império com ele.',
          'A "revolta das massas" foi obra de <b>intelectuais</b>: Marx era filho de advogado e vivia com o apoio de Engels. <b>"Ideias, e somente ideias, podem iluminar a escuridão."</b>'
        ],
        questoes: [
          { t: 'mc', p: 'Por que Roma caiu, segundo Mises?', o: ['Por intervencionismo e inflação', 'Por velhice natural', 'Só por causa dos bárbaros', 'Por falta de ouro nas minas'], c: 0, e: 'Preços tabelados e moeda aviltada destruíram o comércio.' },
          { t: 'mc', p: 'Que ideia de Spengler e Toynbee Mises rejeita?', o: ['Que civilizações envelhecem e morrem como plantas', 'Que a inflação é ruim', 'Que Roma existiu', 'Que o comércio é útil'], c: 0, e: 'Para Mises, o destino depende das ideias e das políticas.' },
          { t: 'vf', p: 'Para Mises, a "revolta das massas" foi feita, na verdade, por intelectuais.', c: true, e: 'As ideias socialistas nasceram com pensadores de classe média, como Marx.' },
          { t: 'mc', p: 'Para onde fugiram os romanos quando o comércio morreu?', o: ['Para vilas rurais autossuficientes', 'Para as cidades grandes', 'Para a África', 'Para os navios'], c: 0, e: 'Foi o germe da economia fechada da Idade Média.' },
          { t: 'mc', p: 'Qual é a mensagem final do livro?', o: ['Só ideias vencem ideias: é preciso estudar e convencer', 'É preciso um governo forte', 'A história é destino', 'A economia não importa'], c: 0, e: 'Por isso ele deu as palestras aos estudantes.' }
        ] }
    ] }
  ]
});

/* Onde cada lição está no livro (edição brasileira, 7ª ed., 108 páginas) */
Object.assign(window.CURSOS.find(c => c.id === 'mises'), {
  paginas: 108,
  capitulos: [['Prefácio', 9, 11, false], ['I · O capitalismo', 13, 25], ['II · O socialismo', 27, 43], ['III · O intervencionismo', 45, 59],
    ['IV · A inflação', 61, 76], ['V · O investimento externo', 77, 90], ['VI · Política e ideias', 91, 102]],
  trechos: {
    'mis-1-1': ['Prefácio e Capítulo I', 9, 18], 'mis-1-2': ['Capítulo I', 19, 21], 'mis-1-3': ['Capítulo I', 21, 25],
    'mis-2-1': ['Capítulo II', 27, 35], 'mis-2-2': ['Capítulo II', 35, 43],
    'mis-3-1': ['Capítulo III', 45, 48], 'mis-3-2': ['Capítulo III', 48, 59],
    'mis-4-1': ['Capítulo IV', 61, 66], 'mis-4-2': ['Capítulo IV', 67, 76],
    'mis-5-1': ['Capítulo V', 77, 80], 'mis-5-2': ['Capítulo V', 80, 90],
    'mis-6-1': ['Capítulo VI', 91, 97], 'mis-6-2': ['Capítulo VI', 97, 102]
  }
});
