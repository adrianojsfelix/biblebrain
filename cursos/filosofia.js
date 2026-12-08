(window.CURSOS = window.CURSOS || []).push({
  id: 'filosofia', nome: 'Filosofia', cor: '#7b4bd6', icone: 'coluna',
  descricao: 'Das primeiras perguntas dos gregos às grandes questões de hoje: o que existe, o que podemos saber e como devemos viver.',
  unidades: [
    { titulo: 'O nascimento da filosofia', licoes: [
      { id: 'fil-1-1', titulo: 'O espanto e a pergunta',
        cartoes: [
          '<b>Filosofia</b> vem do grego <i>philo</i> (amor, amizade) + <i>sophia</i> (sabedoria): <b>amor à sabedoria</b>.',
          'Platão e Aristóteles diziam que a filosofia começa com o <b>espanto</b> (<i>thaumazein</i>): estranhar o que parece óbvio e perguntar "por quê?".',
          'Ela investiga fundamentos usando a <b>razão e a argumentação</b>. Alguns ramos: <b>metafísica</b> (o que existe), <b>epistemologia</b> (o que podemos conhecer), <b>ética</b> (como agir), <b>lógica</b> (como raciocinar bem) e <b>estética</b> (o belo e a arte).'
        ],
        questoes: [
          { t: 'mc', p: 'O que a palavra "filosofia" significa literalmente?', o: ['Amor à sabedoria', 'Estudo da mente', 'Ciência da natureza', 'Arte de falar bem'], c: 0, e: 'Philo = amor/amizade; sophia = sabedoria.' },
          { t: 'mc', p: 'Para Aristóteles, a filosofia começa com…', o: ['O espanto', 'O medo', 'A riqueza', 'A guerra'], c: 0, e: 'Na Metafísica, ele diz que os humanos começaram a filosofar movidos pelo espanto.' },
          { t: 'vf', p: 'A filosofia busca respostas apenas pela revelação religiosa.', c: false, e: 'A filosofia se apoia na argumentação racional, que qualquer pessoa pode examinar.' },
          { t: 'mc', p: 'Qual destas é uma pergunta tipicamente filosófica?', o: ['O que é justiça?', 'Quanto custa um pão?', 'Qual é a capital do Peru?', 'A que horas abre o banco?'], c: 0, e: 'Perguntas filosóficas tratam de conceitos e fundamentos, não de fatos pontuais.' },
          { t: 'mc', p: 'Qual ramo estuda o que podemos conhecer e como justificamos o conhecimento?', o: ['Epistemologia', 'Ética', 'Estética', 'Política'], c: 0, e: 'Epistemologia vem de episteme, "conhecimento".' }
        ] },
      { id: 'fil-1-2', titulo: 'Os pré-socráticos',
        cartoes: [
          'Os primeiros filósofos surgiram nas colônias gregas da Jônia, por volta do <b>século VI a.C.</b> Eles buscavam a <b>arché</b>: o princípio de onde tudo vem.',
          '<b>Tales de Mileto</b> dizia que a arché era a <b>água</b>; <b>Anaxímenes</b>, o <b>ar</b>. <b>Heráclito</b> via o mundo em mudança constante: "ninguém se banha duas vezes no mesmo rio".',
          '<b>Parmênides</b> defendia o oposto: o ser é uno e imutável, e a mudança é ilusão dos sentidos. <b>Leucipo e Demócrito</b> propuseram que tudo é feito de <b>átomos</b> e vazio.'
        ],
        questoes: [
          { t: 'mc', p: 'O que os pré-socráticos chamavam de "arché"?', o: ['O princípio de todas as coisas', 'O deus supremo', 'A cidade ideal', 'A alma humana'], c: 0, e: 'Arché significa princípio, origem, aquilo de que tudo é feito.' },
          { t: 'mc', p: 'Para Tales de Mileto, a arché era…', o: ['A água', 'O fogo', 'O ar', 'O número'], c: 0, e: 'O número como princípio é ideia dos pitagóricos.' },
          { t: 'mc', p: '"Ninguém se banha duas vezes no mesmo rio." Quem pensou assim?', o: ['Heráclito', 'Parmênides', 'Tales', 'Pitágoras'], c: 0, e: 'Para Heráclito, tudo flui: o rio e quem se banha mudam o tempo todo.' },
          { t: 'mc', p: 'Quem defendeu que tudo é feito de átomos e vazio?', o: ['Demócrito', 'Sócrates', 'Anaxímenes', 'Heráclito'], c: 0, e: 'Demócrito, seguindo Leucipo. Átomo quer dizer "indivisível".' },
          { t: 'vf', p: 'Parmênides afirmava que a mudança constante é a essência da realidade.', c: false, e: 'Essa é a visão de Heráclito. Parmênides dizia que o ser é imutável.' }
        ] },
      { id: 'fil-1-3', titulo: 'Sócrates, Platão e Aristóteles',
        cartoes: [
          '<b>Sócrates</b> (469–399 a.C.) não escreveu nada; o conhecemos por Platão e Xenofonte. Seu método era perguntar até expor contradições (<b>ironia</b>) e ajudar o outro a "dar à luz" ideias (<b>maiêutica</b>). Foi condenado a beber cicuta.',
          '<b>Platão</b>, seu discípulo, separou o <b>mundo sensível</b> (mutável) do <b>mundo das ideias</b> (eterno). A <b>Alegoria da Caverna</b> ilustra isso. Fundou a <b>Academia</b>.',
          '<b>Aristóteles</b>, aluno de Platão, valorizou a observação, sistematizou a <b>lógica</b> e via a virtude como o <b>justo meio</b> entre dois excessos. Fundou o <b>Liceu</b> e foi tutor de Alexandre, o Grande.'
        ],
        questoes: [
          { t: 'mc', p: 'Como se chama o método socrático de ajudar o outro a "dar à luz" ideias por meio de perguntas?', o: ['Maiêutica', 'Dialética hegeliana', 'Retórica', 'Empirismo'], c: 0, e: 'A mãe de Sócrates era parteira; daí a imagem do parto de ideias.' },
          { t: 'mc', p: 'A Alegoria da Caverna é de qual filósofo?', o: ['Platão', 'Aristóteles', 'Sócrates', 'Epicuro'], c: 0, e: 'Está no livro VII de A República.' },
          { t: 'vf', p: 'Sócrates escreveu vários livros sobre seu método.', c: false, e: 'Ele não deixou escritos; conhecemos suas ideias pelos diálogos de Platão e por Xenofonte.' },
          { t: 'mc', p: 'Para Aristóteles, a virtude é…', o: ['O justo meio entre dois excessos', 'Obedecer sempre às leis', 'Buscar o máximo de prazer', 'Negar os desejos do corpo'], c: 0, e: 'A coragem, por exemplo, fica entre a covardia e a temeridade.' },
          { t: 'mc', p: 'Qual escola foi fundada por Platão em Atenas?', o: ['Academia', 'Liceu', 'Jardim', 'Pórtico'], c: 0, e: 'O Liceu é de Aristóteles, o Jardim de Epicuro e o Pórtico (Stoa) dos estoicos.' }
        ] }
    ] },
    { titulo: 'Filosofia helenística', licoes: [
      { id: 'fil-2-1', titulo: 'Estoicismo',
        cartoes: [
          'O estoicismo foi fundado por <b>Zenão de Cítio</b>, por volta de 300 a.C., em Atenas. Ele ensinava no <b>Pórtico Pintado</b> (<i>Stoa Poikile</i>), daí o nome "estoico".',
          '<b>Epicteto</b> resumiu a ideia central na <b>dicotomia do controle</b>: algumas coisas dependem de nós (nossos juízos, intenções e ações), outras não (a fama, a saúde, o que os outros fazem). Sofremos quando confundimos as duas.',
          'Para os estoicos, a <b>virtude</b> é o único bem verdadeiro, e viver bem é viver de acordo com a razão. Grandes estoicos romanos: <b>Sêneca</b>, <b>Epicteto</b> (que foi escravizado) e o imperador <b>Marco Aurélio</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem fundou o estoicismo?', o: ['Zenão de Cítio', 'Epicuro', 'Pirro de Élis', 'Diógenes de Sinope'], c: 0, e: 'Não confunda com Zenão de Eleia, discípulo de Parmênides e famoso pelos paradoxos.' },
          { t: 'mc', p: 'De onde vem o nome "estoicismo"?', o: ['Da Stoa, o pórtico onde Zenão ensinava', 'Do nome de um deus grego', 'Da palavra grega para "dor"', 'De uma cidade da Sicília'], c: 0, e: 'Stoa = pórtico, uma galeria com colunas na praça de Atenas.' },
          { t: 'mc', p: 'Pela dicotomia do controle, o que depende de nós?', o: ['Nossos juízos e ações', 'A opinião dos outros', 'O clima', 'A nossa reputação'], c: 0, e: 'Para Epicteto, não são as coisas que nos perturbam, mas os juízos que fazemos sobre elas.' },
          { t: 'vf', p: 'Marco Aurélio foi imperador romano e filósofo estoico.', c: true, e: 'Suas anotações pessoais ficaram conhecidas como Meditações.' },
          { t: 'pares', p: 'Associe cada estoico à sua marca', pares: [['Sêneca', 'Cartas a Lucílio'], ['Epicteto', 'Manual (Encheirídion)'], ['Marco Aurélio', 'Meditações'], ['Zenão', 'Fundador da escola']], e: 'O Manual de Epicteto foi registrado por seu aluno Arriano.' }
        ] },
      { id: 'fil-2-2', titulo: 'Epicurismo',
        cartoes: [
          '<b>Epicuro</b> (341–270 a.C.) fundou sua escola no <b>Jardim</b>, em Atenas, que aceitava mulheres e escravizados. Para ele, a felicidade é o <b>prazer</b>, mas não no sentido de excesso.',
          'O prazer epicurista é a <b>ataraxia</b> (tranquilidade da alma) e a <b>aponia</b> (ausência de dor no corpo). Isso se alcança com desejos simples, prudência e <b>amizade</b>.',
          'Contra o medo da morte: "<b>a morte não é nada para nós</b>": enquanto existimos, ela não está; quando ela chega, nós não estamos. O poeta romano <b>Lucrécio</b> expôs essas ideias em <i>Da natureza das coisas</i>.'
        ],
        questoes: [
          { t: 'mc', p: 'O que significa "ataraxia"?', o: ['Tranquilidade da alma', 'Prazer físico intenso', 'Coragem na guerra', 'Dúvida sobre tudo'], c: 0, e: 'A = sem; taraxis = perturbação.' },
          { t: 'mc', p: 'Como se chamava a escola de Epicuro?', o: ['Jardim', 'Academia', 'Liceu', 'Pórtico'], c: 0, e: 'Ficava num jardim nos arredores de Atenas.' },
          { t: 'vf', p: 'Os epicuristas defendiam banquetes e excessos como caminho da felicidade.', c: false, e: 'Pelo contrário: excessos trazem dor depois. Epicuro preferia pão, água e amigos.' },
          { t: 'mc', p: 'Para Epicuro, a morte…', o: ['Não é nada para nós', 'É um castigo dos deuses', 'Leva a alma ao Hades para ser julgada', 'Deve ser temida acima de tudo'], c: 0, e: 'Onde há morte não há sensação, logo não há o que sofrer.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Ataraxia', 'Tranquilidade da alma'], ['Aponia', 'Ausência de dor'], ['Jardim', 'Escola de Epicuro'], ['Lucrécio', 'Poeta romano epicurista']], e: 'Ataraxia e aponia juntas formam o prazer estável que Epicuro buscava.' }
        ] },
      { id: 'fil-2-3', titulo: 'Céticos e cínicos',
        cartoes: [
          '<b>Pirro de Élis</b> fundou o <b>ceticismo</b>: como para todo argumento existe outro de força igual, o sábio faz a <b>epoché</b>, a <b>suspensão do juízo</b>, e encontra tranquilidade. <b>Sexto Empírico</b> preservou essas ideias.',
          'Os <b>cínicos</b>, como <b>Antístenes</b> e <b>Diógenes de Sinope</b>, viviam de forma provocativa e simples, desprezando riqueza e convenções sociais. Diógenes morava num grande jarro de barro.',
          'Conta-se que Alexandre, o Grande, ofereceu a Diógenes o que ele quisesse, e ouviu: "<b>saia da frente do meu sol</b>". "Cínico" vem do grego <i>kyon</i>, <b>cão</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'O que é a epoché dos céticos?', o: ['A suspensão do juízo', 'A busca do prazer', 'A vida em comunidade', 'A obediência à lei'], c: 0, e: 'Se não podemos decidir, suspendemos o juízo, e daí vem a calma.' },
          { t: 'mc', p: 'Quem é considerado o fundador do ceticismo antigo?', o: ['Pirro de Élis', 'Sexto Empírico', 'Sócrates', 'Antístenes'], c: 0, e: 'Sexto Empírico viveu séculos depois e registrou a doutrina.' },
          { t: 'mc', p: 'O que Diógenes teria pedido a Alexandre, o Grande?', o: ['Que saísse da frente do seu sol', 'Um palácio em Atenas', 'Um cargo no exército', 'Que o tornasse rei'], c: 0, e: 'A resposta mostra o desprezo cínico por poder e riqueza.' },
          { t: 'vf', p: 'A palavra "cínico" vem do termo grego para "cão".', c: true, e: 'Os cínicos viviam como cães: ao ar livre, sem vergonha das convenções.' },
          { t: 'pares', p: 'Associe cada filósofo à sua escola', pares: [['Pirro', 'Ceticismo'], ['Diógenes', 'Cinismo'], ['Epicuro', 'Epicurismo'], ['Zenão de Cítio', 'Estoicismo']], e: 'As quatro grandes escolas do período helenístico.' }
        ] }
    ] },
    { titulo: 'Filosofia medieval', licoes: [
      { id: 'fil-3-1', titulo: 'Santo Agostinho',
        cartoes: [
          '<b>Agostinho</b> (354–430) nasceu no norte da África e foi bispo de <b>Hipona</b>. Em <i>Confissões</i>, uma das primeiras autobiografias, conta sua conversão ao cristianismo.',
          'Influenciado por <b>Platão</b>, ele dizia que conhecemos as verdades eternas por uma <b>iluminação divina</b>. Depois do saque de Roma em 410, escreveu <i>A Cidade de Deus</i>, contrapondo a cidade de Deus à cidade dos homens.',
          'Sobre o <b>problema do mal</b>: o mal não é uma coisa criada, mas a <b>privação do bem</b>. O mal moral nasce do mau uso do <b>livre-arbítrio</b>. Sobre o tempo: "Se ninguém me pergunta, eu sei; se quero explicar, não sei."'
        ],
        questoes: [
          { t: 'mc', p: 'Agostinho foi bispo de qual cidade?', o: ['Hipona', 'Roma', 'Atenas', 'Alexandria'], c: 0, e: 'Hipona ficava onde hoje é a Argélia.' },
          { t: 'mc', p: 'Qual obra de Agostinho é autobiográfica?', o: ['Confissões', 'Suma Teológica', 'O Príncipe', 'Leviatã'], c: 0, e: 'Nela ele narra a juventude, os erros e a conversão.' },
          { t: 'mc', p: 'Para Agostinho, o mal é…', o: ['A privação do bem', 'Uma força igual ao bem', 'Criado por Deus', 'Uma ilusão dos sentidos'], c: 0, e: 'Como a escuridão é ausência de luz, o mal é ausência de bem.' },
          { t: 'vf', p: 'Agostinho foi muito influenciado pela filosofia de Platão.', c: true, e: 'Ele leu os neoplatônicos, como Plotino, antes da conversão.' },
          { t: 'pares', p: 'Associe os conceitos de Agostinho', pares: [['Confissões', 'Autobiografia'], ['A Cidade de Deus', 'Escrita após o saque de Roma'], ['Livre-arbítrio', 'Origem do mal moral'], ['Iluminação', 'Verdade vinda de Deus']], e: 'Agostinho é a grande ponte entre Platão e o pensamento cristão.' }
        ] },
      { id: 'fil-3-2', titulo: 'Tomás de Aquino',
        cartoes: [
          '<b>Tomás de Aquino</b> (1225–1274), frade dominicano, é o maior nome da <b>escolástica</b>, o método de ensino das universidades medievais, baseado em questões, objeções e respostas.',
          'Sua obra principal é a <b>Suma Teológica</b>. Ele conciliou a fé cristã com <b>Aristóteles</b>, recém-redescoberto na Europa.',
          'Para Tomás, <b>fé e razão não se contradizem</b>: a razão alcança algumas verdades sozinha, outras só pela revelação. Ele propôs <b>cinco vias</b> para provar a existência de Deus, como a do <b>primeiro motor imóvel</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a obra principal de Tomás de Aquino?', o: ['Suma Teológica', 'Confissões', 'Meditações', 'O Contrato Social'], c: 0, e: 'Uma obra enorme, organizada em milhares de artigos.' },
          { t: 'mc', p: 'Que filósofo grego Tomás conciliou com a fé cristã?', o: ['Aristóteles', 'Platão', 'Heráclito', 'Epicuro'], c: 0, e: 'Tomás chamava Aristóteles simplesmente de "o Filósofo".' },
          { t: 'mc', p: 'O argumento do "primeiro motor imóvel" faz parte…', o: ['Das cinco vias', 'Do cogito', 'Do imperativo categórico', 'Da navalha de Ockham'], c: 0, e: 'Tudo o que se move é movido por outro; a cadeia precisa de um início.' },
          { t: 'vf', p: 'Para Tomás de Aquino, fé e razão se contradizem.', c: false, e: 'Para ele, as duas vêm da mesma fonte e não podem se opor de verdade.' },
          { t: 'mc', p: 'O que era a escolástica?', o: ['O método de ensino das universidades medievais', 'Uma escola grega antiga', 'Um movimento artístico', 'Uma ordem militar'], c: 0, e: 'Expunha-se a questão, as objeções e depois a resposta.' }
        ] },
      { id: 'fil-3-3', titulo: 'Fé, razão e universais',
        cartoes: [
          '<b>Anselmo</b> definiu a filosofia como "a <b>fé que busca entendimento</b>". Seu <b>argumento ontológico</b> diz que Deus é "aquilo de que nada maior pode ser pensado" e, por isso, precisa existir.',
          'A <b>querela dos universais</b> perguntava se conceitos como "humanidade" existem de verdade (<b>realismo</b>) ou são só nomes (<b>nominalismo</b>). <b>Guilherme de Ockham</b>, nominalista, criou a "<b>navalha</b>": não multiplique entidades sem necessidade.',
          'Pensadores islâmicos e judeus foram decisivos: <b>Avicena</b>, <b>Averróis</b> (o "Comentador" de Aristóteles) e <b>Maimônides</b>, autor do <i>Guia dos Perplexos</i>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem formulou o argumento ontológico?', o: ['Anselmo', 'Ockham', 'Averróis', 'Agostinho'], c: 0, e: 'Kant chamaria esse tipo de prova de "ontológica" séculos depois.' },
          { t: 'mc', p: 'O que diz a navalha de Ockham?', o: ['Não multiplique entidades sem necessidade', 'Duvide de tudo', 'Siga sempre a autoridade', 'A fé vem antes da razão'], c: 0, e: 'Na prática: entre duas explicações, prefira a mais simples.' },
          { t: 'mc', p: 'Averróis ficou conhecido como…', o: ['O Comentador de Aristóteles', 'O pai da escolástica', 'O fundador do Islã', 'O autor da Suma'], c: 0, e: 'Seus comentários levaram Aristóteles de volta à Europa cristã.' },
          { t: 'vf', p: 'Os nominalistas diziam que os universais existem como coisas reais fora da mente.', c: false, e: 'Isso é o realismo. Para os nominalistas, universais são apenas nomes.' },
          { t: 'pares', p: 'Associe os pensadores', pares: [['Anselmo', 'Argumento ontológico'], ['Ockham', 'Navalha'], ['Averróis', 'Comentários a Aristóteles'], ['Maimônides', 'Guia dos Perplexos']], e: 'A Idade Média foi um diálogo entre cristãos, muçulmanos e judeus.' }
        ] }
    ] },
    { titulo: 'Racionalismo e empirismo', licoes: [
      { id: 'fil-4-1', titulo: 'Descartes',
        cartoes: [
          '<b>René Descartes</b> (1596–1650) é chamado de pai da filosofia moderna. Ele queria um fundamento absolutamente certo para o conhecimento.',
          'Seu caminho foi a <b>dúvida metódica</b>: duvidar de tudo o que pudesse ser duvidado, até dos sentidos e da hipótese de um <b>gênio maligno</b> que o enganasse. Restou uma certeza: "<b>Penso, logo existo</b>" (o <i>cogito</i>).',
          'Descartes era <b>racionalista</b>: confiava na razão e em <b>ideias inatas</b>. Defendia o <b>dualismo</b> entre a <i>res cogitans</i> (a mente) e a <i>res extensa</i> (a matéria). Obras: <i>Discurso do Método</i> (1637) e <i>Meditações</i> (1641).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a frase mais famosa de Descartes?', o: ['Penso, logo existo', 'Só sei que nada sei', 'O homem é a medida de todas as coisas', 'Deus está morto'], c: 0, e: 'Em latim: cogito, ergo sum.' },
          { t: 'mc', p: 'Qual método Descartes usou para chegar a uma certeza?', o: ['A dúvida metódica', 'A maiêutica', 'A observação de animais', 'A dialética'], c: 0, e: 'Duvidar não por desespero, mas como ferramenta.' },
          { t: 'mc', p: 'O dualismo cartesiano afirma que…', o: ['Mente e corpo são substâncias distintas', 'Tudo é matéria', 'Tudo é mente', 'Deus e o mundo são a mesma coisa'], c: 0, e: 'Como as duas interagem virou um dos grandes problemas da filosofia.' },
          { t: 'vf', p: 'Descartes defendia a existência de ideias inatas.', c: true, e: 'Como a ideia de Deus e as verdades matemáticas.' },
          { t: 'pares', p: 'Associe os termos', pares: [['Res cogitans', 'A mente, que pensa'], ['Res extensa', 'A matéria, que ocupa espaço'], ['Gênio maligno', 'Hipótese para duvidar de tudo'], ['Discurso do Método', '1637']], e: 'Descartes também criou o plano cartesiano da matemática.' }
        ] },
      { id: 'fil-4-2', titulo: 'Locke, Berkeley e Hume',
        cartoes: [
          'O <b>empirismo</b> afirma que todo conhecimento vem da <b>experiência</b>. Para <b>John Locke</b>, a mente nasce como uma <b>tábula rasa</b>, uma folha em branco.',
          '<b>George Berkeley</b> foi além: só conhecemos percepções, então "<b>ser é ser percebido</b>".',
          '<b>David Hume</b> mostrou que nunca vemos a <b>causalidade</b> em si, só uma coisa seguida de outra; a ideia de causa vem do <b>hábito</b>. Daí o <b>problema da indução</b>: nada garante que o futuro será como o passado.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem comparou a mente ao nascer a uma "tábula rasa"?', o: ['Locke', 'Descartes', 'Kant', 'Platão'], c: 0, e: 'Tudo o que sabemos seria escrito depois pela experiência.' },
          { t: 'mc', p: 'Para Hume, a ideia de causa e efeito vem…', o: ['Do hábito', 'De ideias inatas', 'Da revelação divina', 'Da matemática pura'], c: 0, e: 'Vemos o sol nascer todo dia e nos acostumamos a esperar que nasça amanhã.' },
          { t: 'mc', p: 'Quem disse que "ser é ser percebido"?', o: ['Berkeley', 'Locke', 'Hume', 'Bacon'], c: 0, e: 'Em latim: esse est percipi.' },
          { t: 'vf', p: 'Os empiristas aceitavam a existência de ideias inatas.', c: false, e: 'Negar as ideias inatas é justamente o ponto de partida deles.' },
          { t: 'mc', p: 'O que é o problema da indução?', o: ['Nada garante que o futuro será como o passado', 'A matemática não é exata', 'Os sentidos sempre mentem', 'Não existe mundo exterior'], c: 0, e: 'Mil cisnes brancos não provam que todos os cisnes são brancos.' }
        ] },
      { id: 'fil-4-3', titulo: 'Kant',
        cartoes: [
          '<b>Immanuel Kant</b> (1724–1804) tentou unir racionalismo e empirismo na <i>Crítica da Razão Pura</i> (1781): "pensamentos sem conteúdo são vazios; intuições sem conceitos são cegas".',
          'Sua "<b>revolução copernicana</b>": não é a mente que se regula pelos objetos, mas os objetos que se regulam pelo nosso modo de conhecer. Conhecemos o <b>fenômeno</b> (como as coisas nos aparecem), nunca o <b>númeno</b> (a coisa em si).',
          'Na ética, o <b>imperativo categórico</b>: aja só segundo uma regra que você possa querer como <b>lei universal</b>, e trate as pessoas sempre como <b>fim</b>, nunca apenas como meio. Seu lema do Iluminismo: <i>sapere aude</i>, "ouse saber".'
        ],
        questoes: [
          { t: 'mc', p: 'O imperativo categórico manda agir segundo uma regra que…', o: ['Possa valer como lei universal', 'Traga mais prazer', 'O governo aprove', 'Beneficie a maioria'], c: 0, e: 'Se todos mentissem, ninguém acreditaria em ninguém: logo, não minta.' },
          { t: 'mc', p: 'Para Kant, o que é o númeno?', o: ['A coisa em si', 'A coisa como nos aparece', 'Um número sagrado', 'Uma ideia inata'], c: 0, e: 'Podemos pensá-lo, mas não conhecê-lo.' },
          { t: 'mc', p: 'Kant tentou conciliar quais correntes?', o: ['Racionalismo e empirismo', 'Estoicismo e epicurismo', 'Realismo e nominalismo', 'Cristianismo e islamismo'], c: 0, e: 'Para ele, a experiência dá o conteúdo e a razão dá a forma.' },
          { t: 'vf', p: 'Para Kant, podemos conhecer as coisas como elas são em si mesmas.', c: false, e: 'Só conhecemos os fenômenos.' },
          { t: 'pares', p: 'Associe os termos de Kant', pares: [['Fenômeno', 'A coisa como nos aparece'], ['Númeno', 'A coisa em si'], ['Imperativo categórico', 'Dever incondicional'], ['Sapere aude', 'Ouse saber']], e: 'Kant influenciou quase toda a filosofia depois dele.' }
        ] }
    ] },
    { titulo: 'Ética e política modernas', licoes: [
      { id: 'fil-5-1', titulo: 'O contrato social',
        cartoes: [
          '<b>Maquiavel</b>, em <i>O Príncipe</i> (1532), separou a política da moral: o governante deve saber usar a força e a astúcia. Depois vieram os <b>contratualistas</b>, que explicam o Estado como um acordo.',
          'Para <b>Hobbes</b> (<i>Leviatã</i>, 1651), sem Estado vive-se a "<b>guerra de todos contra todos</b>", e a vida é "solitária, pobre, sórdida, brutal e curta". Por isso aceitamos um soberano forte.',
          'Para <b>Locke</b>, temos <b>direitos naturais</b> (vida, liberdade e propriedade), e podemos resistir a um governo que os viole. Para <b>Rousseau</b> (<i>O Contrato Social</i>, 1762), "o homem nasce livre e por toda parte está acorrentado"; a lei legítima vem da <b>vontade geral</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem descreveu o estado de natureza como "guerra de todos contra todos"?', o: ['Hobbes', 'Locke', 'Rousseau', 'Montesquieu'], c: 0, e: 'Hobbes viveu a guerra civil inglesa.' },
          { t: 'mc', p: 'Vida, liberdade e propriedade como direitos naturais: de quem é essa ideia?', o: ['Locke', 'Hobbes', 'Maquiavel', 'Platão'], c: 0, e: 'Ela inspirou a Declaração de Independência dos EUA.' },
          { t: 'mc', p: 'O conceito de "vontade geral" é de…', o: ['Rousseau', 'Hobbes', 'Locke', 'Kant'], c: 0, e: 'Não é a soma das vontades individuais, mas o interesse comum.' },
          { t: 'vf', p: 'Hobbes defendia um poder soberano forte para evitar o caos.', c: true, e: 'O Leviatã é o monstro bíblico que simboliza esse Estado poderoso.' },
          { t: 'pares', p: 'Associe os pensadores', pares: [['Maquiavel', 'O Príncipe'], ['Hobbes', 'Leviatã'], ['Locke', 'Direito de resistência'], ['Rousseau', 'Vontade geral']], e: 'Todos ajudaram a formar a ideia moderna de Estado.' }
        ] },
      { id: 'fil-5-2', titulo: 'Utilitarismo e dever',
        cartoes: [
          'O <b>utilitarismo</b>, de <b>Jeremy Bentham</b> e <b>John Stuart Mill</b>, diz que a ação certa é a que gera <b>a maior felicidade para o maior número</b>. Julga-se a ação pelas <b>consequências</b>.',
          'Mill distinguiu prazeres superiores e inferiores e, em <i>Sobre a Liberdade</i>, defendeu o <b>princípio do dano</b>: só se pode limitar a liberdade de alguém para evitar dano a outros.',
          'Contra isso, a <b>ética do dever</b> de Kant diz que certas ações são erradas em si. O <b>dilema do bonde</b> (Philippa Foot, 1967) testa essas intuições: você desviaria um bonde para salvar cinco pessoas e matar uma?'
        ],
        questoes: [
          { t: 'mc', p: 'Qual o princípio central do utilitarismo?', o: ['A maior felicidade para o maior número', 'Seguir sempre o dever', 'Obedecer aos deuses', 'Buscar o justo meio'], c: 0, e: 'Por isso ele é chamado de consequencialista.' },
          { t: 'mc', p: 'Quem são os fundadores do utilitarismo?', o: ['Bentham e Mill', 'Kant e Hegel', 'Hobbes e Locke', 'Marx e Engels'], c: 0, e: 'Bentham chegou a propor um "cálculo" dos prazeres.' },
          { t: 'mc', p: 'Para que serve o dilema do bonde?', o: ['Para testar nossas intuições morais', 'Para calcular velocidades', 'Para provar a existência de Deus', 'Para explicar a inércia'], c: 0, e: 'Muita gente desvia o bonde, mas poucos empurrariam alguém da ponte para pará-lo.' },
          { t: 'vf', p: 'O consequencialismo julga as ações pelos seus resultados.', c: true, e: 'O utilitarismo é o tipo mais conhecido de consequencialismo.' },
          { t: 'pares', p: 'Associe cada pensador à sua ética', pares: [['Bentham', 'Cálculo do prazer'], ['Mill', 'Princípio do dano'], ['Kant', 'Ética do dever'], ['Aristóteles', 'Ética das virtudes']], e: 'Consequências, deveres e virtudes: as três grandes famílias da ética.' }
        ] },
      { id: 'fil-5-3', titulo: 'Nietzsche',
        cartoes: [
          '<b>Friedrich Nietzsche</b> (1844–1900) anunciou que "<b>Deus está morto</b>": os valores tradicionais da Europa perdiam força, e com isso vinha o risco do <b>niilismo</b>, a sensação de que nada tem valor.',
          'Na <i>Genealogia da Moral</i>, contrapôs a moral dos senhores (que afirma a vida) à moral dos escravos (nascida do ressentimento). Para ele, a força que move tudo é a <b>vontade de potência</b>.',
          'Em <i>Assim Falou Zaratustra</i>, propôs o <b>além-do-homem</b>, que cria os próprios valores, e o <b>eterno retorno</b>: você aceitaria viver sua vida infinitas vezes? O ideal é o <b>amor fati</b>, amar o próprio destino.'
        ],
        questoes: [
          { t: 'mc', p: 'Quem anunciou que "Deus está morto"?', o: ['Nietzsche', 'Sartre', 'Marx', 'Voltaire'], c: 0, e: 'A frase aparece em A Gaia Ciência e é um diagnóstico cultural.' },
          { t: 'mc', p: 'Em qual livro aparece o personagem Zaratustra?', o: ['Assim Falou Zaratustra', 'O Anticristo', 'Crepúsculo dos Ídolos', 'O Nascimento da Tragédia'], c: 0, e: 'Zaratustra é inspirado no profeta persa Zoroastro.' },
          { t: 'mc', p: 'O que significa "amor fati"?', o: ['Amar o próprio destino', 'Amor ao próximo', 'Medo da morte', 'Amor à sabedoria'], c: 0, e: 'Querer que nada seja diferente, nem no passado nem no futuro.' },
          { t: 'vf', p: 'Nietzsche era um defensor da moral cristã tradicional.', c: false, e: 'Ele foi um dos seus críticos mais duros.' },
          { t: 'pares', p: 'Associe os conceitos', pares: [['Além-do-homem', 'Cria os próprios valores'], ['Eterno retorno', 'Viver a mesma vida infinitas vezes'], ['Vontade de potência', 'Força que impulsiona a vida'], ['Niilismo', 'Perda de valores e sentido']], e: 'O Übermensch é a resposta de Nietzsche ao niilismo.' }
        ] }
    ] },
    { titulo: 'Filosofia contemporânea', licoes: [
      { id: 'fil-6-1', titulo: 'Existencialismo',
        cartoes: [
          '<b>Kierkegaard</b>, no século XIX, foi precursor do existencialismo: falou da <b>angústia</b> diante da liberdade e do "<b>salto de fé</b>".',
          'Para <b>Sartre</b>, "<b>a existência precede a essência</b>": não nascemos com um propósito pronto; nos definimos pelas escolhas. Estamos "<b>condenados a ser livres</b>", e fingir que não temos escolha é <b>má-fé</b>.',
          '<b>Simone de Beauvoir</b>, em <i>O Segundo Sexo</i> (1949): "<b>Ninguém nasce mulher: torna-se mulher</b>". <b>Albert Camus</b> tratou do <b>absurdo</b> e concluiu, em <i>O Mito de Sísifo</i>: "é preciso imaginar Sísifo feliz".'
        ],
        questoes: [
          { t: 'mc', p: 'Quem disse que "a existência precede a essência"?', o: ['Sartre', 'Platão', 'Kant', 'Descartes'], c: 0, e: 'Primeiro existimos; depois, pelas escolhas, nos tornamos algo.' },
          { t: 'mc', p: 'Quem escreveu "Ninguém nasce mulher: torna-se mulher"?', o: ['Simone de Beauvoir', 'Hannah Arendt', 'Virginia Woolf', 'Rosa Luxemburgo'], c: 0, e: 'A frase abre o segundo volume de O Segundo Sexo.' },
          { t: 'mc', p: 'Que tema está no centro da obra de Camus?', o: ['O absurdo', 'A vontade geral', 'O imperativo categórico', 'A tábula rasa'], c: 0, e: 'O absurdo nasce do choque entre nossa busca de sentido e o silêncio do mundo.' },
          { t: 'vf', p: 'Kierkegaard é considerado um precursor do existencialismo.', c: true, e: 'Ele viveu de 1813 a 1855, bem antes de Sartre.' },
          { t: 'pares', p: 'Associe os existencialistas', pares: [['Sartre', 'Má-fé'], ['Beauvoir', 'O Segundo Sexo'], ['Camus', 'O Mito de Sísifo'], ['Kierkegaard', 'Salto de fé']], e: 'Sartre e Beauvoir foram companheiros por toda a vida.' }
        ] },
      { id: 'fil-6-2', titulo: 'Linguagem e ciência',
        cartoes: [
          '<b>Frege</b> distinguiu <b>sentido</b> e <b>referência</b>: "estrela da manhã" e "estrela da tarde" têm sentidos diferentes, mas a mesma referência, o planeta Vênus.',
          '<b>Wittgenstein</b>, no <i>Tractatus</i>, escreveu: "os limites da minha linguagem significam os limites do meu mundo". Mais tarde mudou de ideia: o significado de uma palavra é o seu <b>uso</b> nos "<b>jogos de linguagem</b>".',
          'Na filosofia da ciência, <b>Karl Popper</b> propôs a <b>falseabilidade</b>: uma teoria científica precisa poder ser refutada por um teste. <b>Thomas Kuhn</b> mostrou que a ciência avança por <b>revoluções</b> que trocam um <b>paradigma</b> por outro.'
        ],
        questoes: [
          { t: 'mc', p: 'Para o Wittgenstein da segunda fase, o significado de uma palavra é…', o: ['O seu uso', 'A coisa que ela nomeia', 'Uma ideia inata', 'Sua origem histórica'], c: 0, e: 'Pense em "jogo": não há uma definição única, mas usos com semelhanças de família.' },
          { t: 'mc', p: 'Qual critério Popper propôs para a ciência?', o: ['Falseabilidade', 'Consenso', 'Autoridade', 'Simplicidade'], c: 0, e: '"Amanhã vai chover ou não vai" nunca erra, por isso não diz nada.' },
          { t: 'mc', p: 'O exemplo "estrela da manhã" e "estrela da tarde" ilustra…', o: ['A diferença entre sentido e referência', 'A dúvida metódica', 'O eterno retorno', 'O problema da indução'], c: 0, e: 'As duas expressões apontam para Vênus por caminhos diferentes.' },
          { t: 'vf', p: 'Para Popper, uma teoria científica deve poder, em princípio, ser refutada.', c: true, e: 'Se nenhum teste pode derrubá-la, ela não é científica.' },
          { t: 'pares', p: 'Associe os pensadores', pares: [['Frege', 'Sentido e referência'], ['Wittgenstein', 'Jogos de linguagem'], ['Popper', 'Falseabilidade'], ['Kuhn', 'Paradigmas']], e: 'O século XX colocou a linguagem e a ciência no centro da filosofia.' }
        ] },
      { id: 'fil-6-3', titulo: 'Filosofia da mente',
        cartoes: [
          'O <b>problema mente-corpo</b> pergunta como pensamentos e sentimentos se relacionam com o cérebro. O <b>dualismo</b> os separa; o <b>fisicalismo</b> diz que tudo é físico.',
          'Em 1950, <b>Alan Turing</b> propôs o "jogo da imitação", hoje <b>teste de Turing</b>: se uma máquina conversa de forma indistinguível de um humano, ela pensa? Em 1980, <b>John Searle</b> respondeu com o <b>quarto chinês</b>: manipular símbolos não é entender.',
          '<b>Thomas Nagel</b> perguntou "<b>como é ser um morcego?</b>" (1974): a experiência subjetiva, os <b>qualia</b>, parece escapar à descrição física. <b>David Chalmers</b> chamou isso de "<b>problema difícil da consciência</b>" (1995).'
        ],
        questoes: [
          { t: 'mc', p: 'Quem criou o argumento do quarto chinês?', o: ['John Searle', 'Alan Turing', 'Thomas Nagel', 'Daniel Dennett'], c: 0, e: 'Uma pessoa segue regras para responder em chinês sem entender nada de chinês.' },
          { t: 'mc', p: 'O que o teste de Turing avalia?', o: ['Se uma máquina conversa como um humano', 'A velocidade de um computador', 'O QI de uma pessoa', 'Se um animal tem consciência'], c: 0, e: 'Turing trocou "máquinas pensam?" por uma pergunta testável.' },
          { t: 'mc', p: 'O que são os qualia?', o: ['Os aspectos subjetivos da experiência', 'Partículas do cérebro', 'Regras de lógica', 'Tipos de neurônio'], c: 0, e: 'Como é ver o vermelho ou sentir o gosto de café.' },
          { t: 'vf', p: 'O "problema difícil da consciência" foi formulado por David Chalmers.', c: true, e: 'Problemas "fáceis" explicam funções; o difícil é explicar por que há experiência.' },
          { t: 'pares', p: 'Associe os pensadores', pares: [['Turing', 'Jogo da imitação'], ['Searle', 'Quarto chinês'], ['Nagel', 'Como é ser um morcego?'], ['Chalmers', 'Problema difícil']], e: 'Com a inteligência artificial, essas perguntas ficaram mais atuais do que nunca.' }
        ] }
    ] }
  ]
});
