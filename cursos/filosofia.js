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
    { titulo: 'Filosofia medieval', licoes: [], topicos: ['Agostinho', 'Tomás de Aquino', 'Fé e razão'] },
    { titulo: 'Racionalismo e empirismo', licoes: [], topicos: ['Descartes', 'Locke e Hume', 'Kant'] },
    { titulo: 'Ética e política modernas', licoes: [], topicos: ['Hobbes, Locke e Rousseau', 'Utilitarismo', 'Nietzsche'] },
    { titulo: 'Filosofia contemporânea', licoes: [], topicos: ['Existencialismo', 'Filosofia da linguagem', 'Filosofia da mente'] }
  ]
});
