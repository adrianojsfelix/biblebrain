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
    { titulo: 'Filosofia helenística', licoes: [], topicos: ['Estoicismo', 'Epicurismo', 'Ceticismo', 'Cinismo'] },
    { titulo: 'Filosofia medieval', licoes: [], topicos: ['Agostinho', 'Tomás de Aquino', 'Fé e razão'] },
    { titulo: 'Racionalismo e empirismo', licoes: [], topicos: ['Descartes', 'Locke e Hume', 'Kant'] },
    { titulo: 'Ética e política modernas', licoes: [], topicos: ['Hobbes, Locke e Rousseau', 'Utilitarismo', 'Nietzsche'] },
    { titulo: 'Filosofia contemporânea', licoes: [], topicos: ['Existencialismo', 'Filosofia da linguagem', 'Filosofia da mente'] }
  ]
});
