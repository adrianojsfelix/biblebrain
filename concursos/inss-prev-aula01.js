/* Curso preparatório: INSS (Técnico do Seguro Social) › Direito Previdenciário (Prof. Rubens Maurício) › Aula 01.
   Aulas escritas a partir da apostila enviada pelo usuário (Seguridade Social: conceito, organização e princípios).
   tipo 'curso' aparece na aba Cursos, agrupado por concurso e módulo. */
(window.CURSOS = window.CURSOS || []).push({
  id: 'inss-dp-01', tipo: 'curso', doc: 'apostila',
  concurso: 'INSS · Técnico do Seguro Social', modulo: 'Direito Previdenciário', prof: 'Prof. Rubens Maurício',
  nome: 'Aula 01', autor: 'Seguridade Social: conceito e princípios', cor: '#00739d', icone: 'escudo',
  descricao: 'O que é a Seguridade Social (art. 194 da CF/88), as diferenças entre Saúde, Assistência e Previdência e os sete princípios constitucionais, com as pegadinhas que as bancas mais cobram.',
  paginas: 191,
  capitulos: [['Conceito da Seguridade Social', 7, 33], ['Organização e princípios constitucionais', 34, 76], ['Resumo da aula', 186, 189]],
  trechos: {
    'inss-1-1': ['Conceito da Seguridade Social', 7, 8], 'inss-1-2': ['Conceito · Saúde', 9, 12], 'inss-1-3': ['Conceito · Assistência Social', 12, 15],
    'inss-2-1': ['Conceito · Previdência Social', 15, 17], 'inss-2-2': ['Conceito · Previdência Social', 17, 19], 'inss-2-3': ['Conceito · questões comentadas', 20, 33],
    'inss-3-1': ['Princípios · Universalidade', 34, 40], 'inss-3-2': ['Princípios · Uniformidade e equivalência', 41, 43], 'inss-3-3': ['Princípios · Seletividade e distributividade', 44, 45],
    'inss-4-1': ['Princípios · Irredutibilidade', 46, 55], 'inss-4-2': ['Princípios · Equidade no custeio', 56, 61], 'inss-4-3': ['Princípios · Diversidade do financiamento', 62, 65],
    'inss-5-1': ['Princípios · Gestão quadripartite', 66, 72], 'inss-5-2': ['Princípios · Solidariedade', 73, 75], 'inss-5-3': ['Palavras-chave e resumo', 76, 76]
  },
  unidades: [
    { titulo: 'O conceito da Seguridade Social', licoes: [
      { id: 'inss-1-1', titulo: 'Art. 194: o que é a Seguridade Social',
        cartoes: [
          'Pelo <b>art. 194 da CF/88</b>, a Seguridade Social é um <b>conjunto integrado de ações</b> de iniciativa dos <b>Poderes Públicos e da sociedade</b>, destinadas a assegurar os direitos relativos à <b>saúde</b>, à <b>previdência</b> e à <b>assistência social</b>.',
          'A Seguridade Social é o <b>gênero</b>; Saúde, Previdência Social e Assistência Social são as <b>espécies</b>. Educação, cultura, desporto e "vida" <b>não</b> fazem parte dela.',
          'As propostas orçamentárias da Seguridade são feitas por uma <b>comissão com 3 representantes</b>: um da saúde, um da previdência e um da assistência social (art. 8º da Lei 8.212/91).'
        ],
        questoes: [
          { t: 'vf', p: 'A Seguridade Social compreende um conjunto integrado de ações de iniciativa exclusiva dos Poderes Públicos.', c: false, e: 'A iniciativa é dos Poderes Públicos E da sociedade. Desconfie de "exclusiva".' },
          { t: 'mc', p: 'Quais áreas formam a Seguridade Social?', o: ['Saúde, Previdência e Assistência Social', 'Saúde, Educação e Previdência', 'Previdência e Assistência Social apenas', 'Saúde, Assistência Social e Cultura'], c: 0, e: 'São as três espécies do gênero Seguridade Social.' },
          { t: 'vf', p: 'As ações de Saúde, Previdência e Assistência Social são integradas.', c: true, e: '"Conjunto integrado de ações" é a palavra-chave do art. 194.' },
          { t: 'mc', p: 'Quantos representantes tem a comissão que elabora a proposta orçamentária da Seguridade?', o: ['3, um de cada área', '4, um de cada parte da gestão', '7, um por princípio', '2, governo e sociedade'], c: 0, e: 'Saúde, previdência e assistência social: um representante de cada.' },
          { t: 'vf', p: 'A Seguridade Social assegura os direitos relativos à saúde, à previdência, à vida e à assistência social.', c: false, e: 'A "vida" não está no art. 194: só saúde, previdência e assistência social.' }
        ] },
      { id: 'inss-1-2', titulo: 'Saúde: direito de todos',
        cartoes: [
          'A <b>saúde é direito de todos e dever do Estado</b> (art. 196). Atende ricos e pobres, brasileiros e estrangeiros, e <b>independe de contribuição</b>.',
          'O <b>SUS</b> é uma rede <b>regionalizada e hierarquizada</b>, com três diretrizes: <b>descentralização</b> (direção única em cada esfera), <b>atendimento integral</b> (prioridade às atividades preventivas) e <b>participação da comunidade</b>.',
          'A assistência à saúde é <b>livre à iniciativa privada</b>. Instituições privadas participam do SUS de forma <b>complementar</b>, com preferência às <b>filantrópicas e sem fins lucrativos</b>. É vedado dar auxílios ou subvenções a instituições privadas <b>com fins lucrativos</b>.'
        ],
        questoes: [
          { t: 'vf', p: 'Os serviços públicos de saúde exigem contribuição prévia à Seguridade Social.', c: false, e: 'A saúde é direito de todos e independe de contribuição.' },
          { t: 'mc', p: 'Qual é diretriz do SUS?', o: ['Descentralização, com direção única em cada esfera de governo', 'Centralização na União', 'Atendimento apenas a contribuintes', 'Prioridade às atividades curativas'], c: 0, e: 'A prioridade é às atividades preventivas, sem prejuízo das assistenciais.' },
          { t: 'mc', p: 'Instituições privadas participam do SUS de forma…', o: ['complementar, com preferência às filantrópicas e sem fins lucrativos', 'exclusiva', 'obrigatória para todas as empresas', 'proibida'], c: 0, e: 'Por contrato de direito público ou convênio.' },
          { t: 'vf', p: 'Um estrangeiro de passagem pelo Brasil pode ser atendido pela saúde pública.', c: true, e: 'A saúde é universal: atende qualquer pessoa.' },
          { t: 'vf', p: 'É permitido destinar recursos públicos para subvenções a hospitais privados com fins lucrativos.', c: false, e: 'Essa destinação é vedada pela Constituição (art. 199, §2º).' }
        ] },
      { id: 'inss-1-3', titulo: 'Assistência Social: a quem necessitar',
        cartoes: [
          'A <b>assistência social</b> é prestada <b>a quem dela necessitar</b>, <b>independentemente de contribuição</b> (art. 203). Não atende a todos: só aos necessitados.',
          'Objetivos: proteger família, maternidade, infância, adolescência e velhice; amparar crianças e adolescentes carentes; integrar ao mercado de trabalho; habilitar e reabilitar pessoas com deficiência; garantir <b>um salário mínimo mensal</b> à pessoa com deficiência e ao idoso sem meios de se manter (o BPC); reduzir a vulnerabilidade de famílias pobres.',
          'É financiada pelo <b>orçamento da seguridade social</b> e outras fontes, com <b>descentralização político-administrativa</b>: normas gerais e coordenação na esfera <b>federal</b>; coordenação e execução nos <b>estados e municípios</b> e em entidades beneficentes. E com participação da população.'
        ],
        questoes: [
          { t: 'vf', p: 'A assistência social tem abrangência universal: qualquer pessoa é por ela amparada.', c: false, e: 'Só quem dela necessitar. Universal é a saúde.' },
          { t: 'vf', p: 'A assistência social deve ser organizada de forma centralizada.', c: false, e: 'A diretriz é a descentralização político-administrativa (art. 204, I).' },
          { t: 'mc', p: 'Qual benefício a assistência social garante ao idoso e à pessoa com deficiência sem meios de se manter?', o: ['Um salário mínimo mensal', 'Meio salário mínimo', 'Aposentadoria por idade', 'Auxílio-reclusão'], c: 0, e: 'É o Benefício de Prestação Continuada (BPC).' },
          { t: 'mc', p: 'A quem cabe a coordenação e a execução dos programas de assistência social?', o: ['Às esferas estadual e municipal e a entidades beneficentes', 'Só à União', 'Só ao INSS', 'Às empresas privadas'], c: 0, e: 'À esfera federal cabem a coordenação e as normas gerais.' },
          { t: 'vf', p: 'A assistência social independe de contribuição à seguridade social.', c: true, e: 'Assim como a saúde. Só a previdência é contributiva.' }
        ] }
    ] },
    { titulo: 'Previdência e o confronto das três áreas', licoes: [
      { id: 'inss-2-1', titulo: 'Previdência Social: contributiva e obrigatória',
        cartoes: [
          'Pelo <b>art. 201</b>, a previdência é organizada como <b>regime geral</b>, de <b>caráter contributivo</b> e de <b>filiação obrigatória</b>, observando o <b>equilíbrio financeiro e atuarial</b>. Destina-se aos <b>beneficiários</b>: segurados e dependentes.',
          'Toda pessoa que exerce <b>atividade remunerada</b> é filiada obrigatoriamente ao RGPS, salvo se a atividade já a vincular a um <b>regime próprio</b> (como o de servidores públicos).',
          'Cobre: <b>incapacidade</b> temporária ou permanente e <b>idade avançada</b>; <b>maternidade</b>, especialmente a gestante; <b>desemprego involuntário</b>; <b>salário-família e auxílio-reclusão</b> aos dependentes dos segurados de <b>baixa renda</b>; <b>pensão por morte</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quais são as características da previdência social pelo art. 201?', o: ['Regime geral, contributivo e de filiação obrigatória', 'Regime geral, gratuito e facultativo', 'Regime próprio, contributivo e facultativo', 'Universal e independente de contribuição'], c: 0, e: 'E com equilíbrio financeiro e atuarial.' },
          { t: 'vf', p: 'A previdência social pode ser oferecida gratuitamente à população rural carente.', c: false, e: 'É contributiva: não há previdência gratuita, nem para carentes.' },
          { t: 'mc', p: 'Equilíbrio atuarial é…', o: ['a equivalência, a valor presente, entre receitas estimadas e obrigações projetadas a longo prazo', 'o equilíbrio entre receitas e despesas de cada ano', 'a igualdade entre urbanos e rurais', 'a contribuição maior de quem ganha mais'], c: 0, e: 'O equilíbrio financeiro é o de cada exercício; o atuarial, o de longo prazo.' },
          { t: 'vf', p: 'Salário-família e auxílio-reclusão são pagos a dependentes de segurados de baixa renda.', c: true, e: 'Art. 201, IV.' },
          { t: 'pares', p: 'Associe', pares: [['Equilíbrio financeiro', 'Receitas e despesas de cada exercício'], ['Equilíbrio atuarial', 'Projeção de longo prazo'], ['Beneficiários', 'Segurados e dependentes'], ['Filiação obrigatória', 'Quem exerce atividade remunerada']], e: 'Os conceitos-base da previdência.' }
        ] },
      { id: 'inss-2-2', titulo: 'Fins e regras da previdência',
        cartoes: [
          'Pela <b>Lei 8.212/91 (art. 3º)</b>, a previdência assegura meios de manutenção por motivo de <b>incapacidade</b>, <b>idade avançada</b>, <b>tempo de serviço</b>, <b>desemprego involuntário</b>, <b>encargos de família</b> e <b>reclusão ou morte</b> daqueles de quem dependiam economicamente.',
          'Diretrizes: universalidade de participação <b>mediante contribuição</b>; benefício que substitua o salário <b>nunca abaixo do salário mínimo</b>; cálculo pelos salários de contribuição <b>corrigidos</b>; <b>preservação do valor real</b>; previdência complementar <b>facultativa</b>.',
          'É vedado criar requisitos diferenciados para aposentadoria, <b>salvo</b>, por lei complementar, para segurados <b>com deficiência</b> e para quem trabalha exposto a <b>agentes nocivos</b> à saúde (vedada a caracterização por categoria profissional).'
        ],
        questoes: [
          { t: 'vf', p: 'A previdência assegura proteção em caso de desemprego voluntário.', c: false, e: 'O desemprego tem de ser INVOLUNTÁRIO. É pegadinha clássica da CEBRASPE.' },
          { t: 'mc', p: 'Um benefício que substitui o salário do segurado pode ser menor que o salário mínimo?', o: ['Não', 'Sim, se o segurado contribuiu pouco', 'Sim, na zona rural', 'Sim, para dependentes'], c: 0, e: 'Art. 201, §2º: nunca inferior ao salário mínimo.' },
          { t: 'mc', p: 'A previdência complementar é…', o: ['facultativa, custeada por contribuição adicional', 'obrigatória para todos', 'gratuita', 'parte da assistência social'], c: 0, e: 'Quem quiser pode contribuir a mais.' },
          { t: 'vf', p: 'A lei complementar pode prever regras diferenciadas de aposentadoria para segurados com deficiência.', c: true, e: 'E para quem é exposto a agentes químicos, físicos e biológicos prejudiciais.' },
          { t: 'mc', p: 'Por quanto tempo, no máximo, as contribuições do empregador sobre a folha podem ser parceladas?', o: ['60 meses', '12 meses', '120 meses', 'Sem limite'], c: 0, e: 'Moratória e parcelamento acima de 60 meses são vedados (art. 195, §11).' }
        ] },
      { id: 'inss-2-3', titulo: 'Saúde × Assistência × Previdência',
        cartoes: [
          'O quadro que resolve muitas questões: <b>Saúde</b>, direito de todos, sem contribuição. <b>Assistência</b>, a quem necessitar, sem contribuição. <b>Previdência</b>, aos beneficiários, <b>contributiva e compulsória</b>.',
          'Dentro da Seguridade, <b>só a Previdência</b> é contributiva. Afirmar que a assistência exige contribuição, ou que a Seguridade é "um conjunto de benefícios independentemente de contribuição", está errado.',
          'Dica de prova: desconfie de <b>"exclusivamente"</b>, <b>"somente"</b>, <b>"unicamente"</b>. A banca pega uma frase certa e a torna errada com uma dessas palavras, ou trocando "integrado" por "centralizado".'
        ],
        questoes: [
          { t: 'vf', p: 'A previdência e a assistência social são contributivas; só a saúde independe de contribuição.', c: false, e: 'Só a previdência é contributiva. Assistência e saúde, não.' },
          { t: 'mc', p: 'Um empresário rico pode ser atendido por qual área?', o: ['Saúde e Previdência', 'Assistência Social e Saúde', 'Só Assistência Social', 'Nenhuma'], c: 0, e: 'Saúde é para todos; previdência, para quem contribui. Assistência é para necessitados.' },
          { t: 'mc', p: 'Uma empregada doméstica e um empresário que trabalham podem participar da previdência?', o: ['Sim, os dois, e são obrigados', 'Só o empresário', 'Só a doméstica', 'Nenhum dos dois'], c: 0, e: 'Quem exerce atividade remunerada é segurado obrigatório.' },
          { t: 'vf', p: 'A Seguridade Social é um conjunto de benefícios prestados ao trabalhador independentemente de contribuição.', c: false, e: 'Ela é um conjunto integrado de ações; e a previdência exige contribuição.' },
          { t: 'pares', p: 'Associe a área ao destinatário', pares: [['Saúde', 'Todos'], ['Assistência Social', 'Quem necessitar'], ['Previdência Social', 'Segurados e dependentes'], ['Seguridade Social', 'O gênero das três']], e: 'O quadro central da aula.' }
        ] }
    ] },
    { titulo: 'Princípios I: universalidade, uniformidade e seletividade', licoes: [
      { id: 'inss-3-1', titulo: 'Organização e universalidade',
        cartoes: [
          'O parágrafo único do art. 194 diz: <b>compete ao Poder Público, nos termos da lei, organizar</b> a seguridade social com base em sete <b>objetivos</b>, que as bancas também chamam de <b>princípios</b>.',
          'Atenção às três palavras: a <b>iniciativa</b> é dos Poderes Públicos e da sociedade; a <b>organização</b> é <b>só do Poder Público</b>; a <b>gestão</b> é quadripartite.',
          'Inciso I, <b>universalidade da cobertura</b> (todos os <b>riscos sociais</b>: maternidade, velhice, doença, acidente, invalidez, reclusão, morte) e <b>do atendimento</b> (todas as <b>pessoas</b>, nacionais ou estrangeiras). Na previdência, ela se realiza pelo <b>segurado facultativo</b>.'
        ],
        questoes: [
          { t: 'vf', p: 'A organização da Seguridade Social compete ao Poder Público e à sociedade.', c: false, e: 'A INICIATIVA é dos dois; a ORGANIZAÇÃO, só do Poder Público.' },
          { t: 'mc', p: 'A universalidade da cobertura se refere…', o: ['aos riscos sociais (contingências) protegidos', 'às pessoas atendidas', 'ao valor dos benefícios', 'às fontes de custeio'], c: 0, e: 'Cobertura = riscos; atendimento = pessoas.' },
          { t: 'vf', p: 'Pelo princípio da universalidade, estrangeiros no Brasil podem ser atendidos pela seguridade social.', c: true, e: 'É a universalidade do atendimento.' },
          { t: 'mc', p: 'Como a previdência atende à universalidade, se ela exige atividade remunerada?', o: ['Criando o segurado facultativo, que contribui por vontade própria', 'Atendendo todos de graça', 'Pela assistência social', 'Não atende'], c: 0, e: 'Quem não trabalha pode contribuir como facultativo (estudante, dona de casa…).' },
          { t: 'vf', p: 'O parágrafo único do art. 194 usa a palavra "objetivos", que nas provas equivale a "princípios".', c: true, e: 'Considere os termos sinônimos.' }
        ] },
      { id: 'inss-3-2', titulo: 'Uniformidade e equivalência',
        cartoes: [
          'Inciso II: <b>uniformidade e equivalência dos benefícios e serviços às populações urbanas e rurais</b>.',
          '<b>Uniformidade</b>: os mesmos <b>eventos</b> são cobertos para urbanos e rurais. <b>Equivalência</b>: o <b>valor</b> dos benefícios e a qualidade dos serviços. Não precisam ser idênticos, mas, na mesma situação, não pode haver diferença.',
          'É o <b>único</b> princípio do art. 194 que fala em "populações urbanas e rurais". Se a questão puser "urbanas e rurais" em outro princípio, como na universalidade, está <b>errada</b>.'
        ],
        questoes: [
          { t: 'vf', p: 'Um dos princípios da Seguridade é a universalidade da cobertura e do atendimento às populações urbanas e rurais.', c: false, e: '"Urbanas e rurais" aparece só no inciso II (uniformidade e equivalência).' },
          { t: 'mc', p: 'A uniformidade se refere…', o: ['aos eventos cobertos', 'ao valor dos benefícios', 'às fontes de custeio', 'à gestão'], c: 0, e: 'Equivalência é que trata do valor.' },
          { t: 'mc', p: 'A equivalência significa que os benefícios rurais e urbanos…', o: ['têm valor equivalente na mesma condição, sem precisar ser idênticos', 'devem ser sempre idênticos', 'podem ser menores no campo', 'só existem nas cidades'], c: 0, e: 'Equivalente não é igual em tudo.' },
          { t: 'vf', p: 'Diante da mesma contingência, como a maternidade, a cobertura deve valer para trabalhadores urbanos e rurais.', c: true, e: 'É a uniformidade.' },
          { t: 'lacuna', frase: 'O único princípio que cita as populações urbanas e rurais é o da uniformidade e ___.', o: ['equivalência', 'universalidade', 'seletividade', 'equidade'], c: 0, e: 'Inciso II do parágrafo único do art. 194.' }
        ] },
      { id: 'inss-3-3', titulo: 'Seletividade e distributividade',
        cartoes: [
          'Inciso III: <b>seletividade e distributividade na prestação dos benefícios e serviços</b>.',
          '<b>Seletividade</b>: o legislador escolhe o <b>rol de prestações</b>. Os recursos são limitados e as demandas, ilimitadas; por isso se priorizam as prestações de maior relevância, conforme o que o sistema pode pagar.',
          '<b>Distributividade</b>: direciona a proteção a quem tem <b>mais necessidade</b>, reduzindo desigualdades. Exemplos: a assistência social (só necessitados), o <b>salário-família</b> e o <b>auxílio-reclusão</b> (só para baixa renda).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual princípio leva o legislador a escolher o rol de benefícios, diante de recursos limitados?', o: ['Seletividade', 'Universalidade', 'Equivalência', 'Solidariedade'], c: 0, e: 'Selecionar as prestações mais relevantes.' },
          { t: 'mc', p: 'O auxílio-reclusão pago só a dependentes de segurados de baixa renda é exemplo de…', o: ['distributividade', 'uniformidade', 'irredutibilidade', 'diversidade da base de financiamento'], c: 0, e: 'Proteção direcionada aos mais necessitados.' },
          { t: 'vf', p: 'Pela distributividade, nem todos os segurados terão direito a todas as prestações do sistema.', c: true, e: 'Há atendimento prioritário aos mais necessitados.' },
          { t: 'vf', p: 'A seletividade obriga o sistema a cobrir qualquer demanda, independentemente dos recursos.', c: false, e: 'É o contrário: escolher onde aplicar recursos limitados.' },
          { t: 'pares', p: 'Associe', pares: [['Seletividade', 'Escolha do rol de prestações'], ['Distributividade', 'Prioriza os mais necessitados'], ['Salário-família', 'Só para baixa renda'], ['Recursos', 'Limitados diante de demandas ilimitadas']], e: 'As duas faces do inciso III.' }
        ] }
    ] },
    { titulo: 'Princípios II: irredutibilidade, equidade e diversidade', licoes: [
      { id: 'inss-4-1', titulo: 'Irredutibilidade do valor dos benefícios',
        cartoes: [
          'Inciso IV: <b>irredutibilidade do valor dos benefícios</b>. Para o STF, protege o <b>valor nominal</b> (o número em reais), não o valor real.',
          '<b>Valor nominal</b>: o valor numérico, sem considerar a inflação. <b>Valor real</b>: o poder de compra, reajustado pela inflação. O valor real é garantido <b>só aos benefícios previdenciários</b>, pelo <b>art. 201, §4º</b>.',
          'Regra prática: <b>Seguridade</b> em geral, <b>Saúde</b> ou <b>Assistência</b> → só valor <b>nominal</b>. <b>Previdência</b> → valor <b>nominal e real</b>. E a irredutibilidade fala de <b>benefícios</b>, não de serviços.'
        ],
        questoes: [
          { t: 'mc', p: 'Segundo o STF, a irredutibilidade do art. 194, IV protege…', o: ['o valor nominal dos benefícios', 'o valor real de todos os benefícios', 'o valor dos serviços', 'os salários dos servidores'], c: 0, e: 'O valor real é do art. 201, §4º, só para a previdência.' },
          { t: 'mc', p: 'Um benefício previdenciário de R$ 3.000 e inflação de 10%: o reajuste mínimo leva a…', o: ['R$ 3.300', 'R$ 3.000', 'R$ 3.100', 'R$ 2.700'], c: 0, e: 'Para manter o valor real, deve cobrir a inflação.' },
          { t: 'vf', p: 'Os benefícios da assistência social têm garantido pela Constituição o reajuste para preservar o valor real.', c: false, e: 'Só os previdenciários. A assistência tem garantido o valor nominal.' },
          { t: 'vf', p: 'O princípio da irredutibilidade refere-se ao valor dos benefícios, e não ao dos serviços.', c: true, e: 'Só benefícios têm valor em dinheiro.' },
          { t: 'pares', p: 'Associe a área à garantia', pares: [['Seguridade (genérico)', 'Valor nominal'], ['Assistência Social', 'Valor nominal'], ['Previdência Social', 'Valor nominal e real'], ['Art. 201, §4º', 'Preservação do valor real']], e: 'A regra prática da aula.' }
        ] },
      { id: 'inss-4-2', titulo: 'Equidade na forma de participação no custeio',
        cartoes: [
          'Inciso V: <b>equidade na forma de participação no custeio</b>. Tratar <b>igualmente os iguais e desigualmente os desiguais</b>, na medida de suas desigualdades.',
          'Contribui com mais quem tem <b>maior capacidade contributiva</b>. Exemplo: as alíquotas <b>progressivas</b> de empregados, domésticos e avulsos: <b>7,5%, 9%, 12% e 14%</b>.',
          'Também por equidade os <b>bancos</b> pagam mais sobre a folha: <b>22,5%</b> (os 20% gerais mais 2,5% adicionais), e as micro e pequenas empresas têm tratamento simplificado e favorecido.'
        ],
        questoes: [
          { t: 'mc', p: 'O princípio da equidade no custeio significa…', o: ['contribuir conforme a capacidade econômica', 'todos pagam a mesma alíquota', 'só as empresas contribuem', 'urbanos e rurais pagam igual'], c: 0, e: 'Iguais tratados igualmente; desiguais, desigualmente.' },
          { t: 'mc', p: 'Quais são as alíquotas progressivas do segurado empregado?', o: ['7,5%, 9%, 12% e 14%', '8%, 9% e 11%', '20% para todos', '5%, 11% e 20%'], c: 0, e: 'Aplicadas por faixas do salário de contribuição.' },
          { t: 'vf', p: 'Cobrar alíquota maior das instituições financeiras é aplicação do princípio da equidade.', c: true, e: 'Maior capacidade contributiva.' },
          { t: 'mc', p: 'Qual é a alíquota sobre a folha das instituições financeiras citada na aula?', o: ['22,5%', '20%', '14%', '7,5%'], c: 0, e: '20% gerais mais 2,5% adicionais.' },
          { t: 'vf', p: 'Pela equidade, quem tem menor capacidade contributiva deve contribuir com mais.', c: false, e: 'É o contrário: quem pode mais, contribui mais.' }
        ] },
      { id: 'inss-4-3', titulo: 'Diversidade da base de financiamento',
        cartoes: [
          'Inciso VI: <b>diversidade da base de financiamento</b>. Quanto mais variadas as fontes, mais seguro o sistema: se uma fonte arrecadar menos, as outras compensam.',
          'O <b>art. 195</b> lista as fontes: o <b>empregador/empresa</b> (sobre folha, receita ou faturamento e lucro), o <b>trabalhador e demais segurados</b>, a receita de <b>concursos de prognósticos</b> (loterias) e o <b>importador</b> de bens ou serviços.',
          'A União pode criar <b>novas contribuições</b> (competência residual, art. 195, §4º), mas só por <b>lei complementar</b>, <b>não cumulativas</b> e com fato gerador e base de cálculo novos. As receitas e despesas de cada área ficam em <b>rubricas contábeis específicas</b>, preservando o caráter contributivo da previdência.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual NÃO é fonte de contribuição social prevista no art. 195?', o: ['Imposto sobre herança', 'Empregador sobre a folha de salários', 'Concursos de prognósticos', 'Importador de bens ou serviços'], c: 0, e: 'As fontes são: empresa, trabalhador, prognósticos e importador.' },
          { t: 'mc', p: 'Novas contribuições para a Seguridade (competência residual) exigem…', o: ['lei complementar', 'medida provisória', 'lei ordinária', 'decreto'], c: 0, e: 'Além de serem não cumulativas e com fato gerador e base novos.' },
          { t: 'vf', p: 'A diversidade da base de financiamento dá mais segurança ao sistema.', c: true, e: 'Várias fontes: a falta de uma é coberta pelas outras.' },
          { t: 'vf', p: 'As receitas da Seguridade são misturadas, sem identificação da área a que se destinam.', c: false, e: 'Ficam em rubricas contábeis específicas para cada área.' },
          { t: 'lacuna', frase: 'A receita das loterias é chamada, na CF, de concurso de ___.', o: ['prognósticos', 'apostas', 'sorteios', 'bilhetes'], c: 0, e: 'Art. 195, III.' }
        ] }
    ] },
    { titulo: 'Princípios III e revisão', licoes: [
      { id: 'inss-5-1', titulo: 'Gestão quadripartite',
        cartoes: [
          'Inciso VII: <b>caráter democrático e descentralizado da administração</b>, mediante <b>gestão quadripartite</b>, com participação dos <b>trabalhadores</b>, dos <b>empregadores</b>, dos <b>aposentados</b> e do <b>Governo</b> nos <b>órgãos colegiados</b>.',
          'A gestão deixa de ser exclusiva do Poder Público e passa a ser <b>compartilhada</b> com a sociedade civil. Quadri = quatro: trabalhadores, empregadores, aposentados, governo.',
          'Exemplo: o <b>CNPS</b> (Conselho Nacional de Previdência Social) tem <b>15 membros</b>: <b>6 do governo federal</b> e <b>9 da sociedade civil</b> (3 aposentados e pensionistas, 3 trabalhadores, 3 empregadores).'
        ],
        questoes: [
          { t: 'mc', p: 'Quem participa da gestão quadripartite?', o: ['Trabalhadores, empregadores, aposentados e governo', 'União, estados, municípios e DF', 'Saúde, previdência, assistência e governo', 'Trabalhadores, empregadores, sindicatos e governo'], c: 0, e: 'Os quatro do inciso VII.' },
          { t: 'vf', p: 'A gestão da Seguridade Social é ato privativo do Poder Público.', c: false, e: 'É quadripartite, com participação da sociedade.' },
          { t: 'mc', p: 'Quantos representantes do governo federal compõem o CNPS?', o: ['6', '9', '3', '15'], c: 0, e: '6 do governo e 9 da sociedade civil.' },
          { t: 'vf', p: 'A administração da Seguridade tem caráter democrático e descentralizado.', c: true, e: 'Art. 194, parágrafo único, VII.' },
          { t: 'pares', p: 'Associe (CNPS)', pares: [['Governo federal', '6 membros'], ['Aposentados e pensionistas', '3 membros'], ['Trabalhadores', '3 membros'], ['Total', '15 membros']], e: 'E mais 3 representantes dos empregadores.' }
        ] },
      { id: 'inss-5-2', titulo: 'Solidariedade e a regra dos 90 dias',
        cartoes: [
          'A <b>solidariedade</b> vem do art. 3º, I da CF (sociedade livre, justa e <b>solidária</b>). Quem contribui não o faz só para si, mas para <b>toda a sociedade</b>. Por isso o RGPS não é um regime de <b>capitalização</b> individual.',
          'É o que permite que um segurado que sofre um <b>acidente</b> logo no primeiro dia de trabalho tenha direito à aposentadoria por incapacidade permanente, mesmo sem ter juntado contribuições: em acidente de qualquer natureza, não se exige carência.',
          'As contribuições sociais da Seguridade só podem ser cobradas <b>90 dias</b> depois da publicação da lei que as criou ou aumentou (<b>anterioridade nonagesimal</b>, art. 195, §6º). <b>Não</b> se aplica a anterioridade do exercício financeiro (esperar o ano seguinte).'
        ],
        questoes: [
          { t: 'vf', p: 'Pela solidariedade, cada segurado contribui para uma conta individual, para o próprio benefício.', c: false, e: 'Isso é capitalização. Na solidariedade, contribui-se para todos.' },
          { t: 'mc', p: 'Uma lei que aumenta contribuição social é publicada hoje. Quando pode ser cobrada?', o: ['Após 90 dias da publicação', 'Só no ano seguinte', 'Imediatamente', 'Após 1 ano'], c: 0, e: 'Anterioridade nonagesimal (noventena).' },
          { t: 'vf', p: 'Às contribuições sociais da Seguridade aplica-se a anterioridade do exercício financeiro.', c: false, e: 'Aplica-se só a noventena de 90 dias.' },
          { t: 'mc', p: 'O princípio da solidariedade está expresso em qual artigo da CF?', o: ['Art. 3º, I', 'Art. 194, I', 'Art. 201, §4º', 'Art. 195, §6º'], c: 0, e: '"Construir uma sociedade livre, justa e solidária."' },
          { t: 'vf', p: 'A solidariedade impede um sistema de capitalização pura na previdência social.', c: true, e: 'Quem contribui ajuda a financiar o benefício dos outros.' }
        ] },
      { id: 'inss-5-3', titulo: 'Revisão: palavras-chave da aula',
        cartoes: [
          'Três palavras, três respostas: <b>iniciativa</b> → Poder Público <b>e</b> sociedade; <b>organização</b> → <b>só</b> Poder Público; <b>gestão</b> → quadripartite (trabalhadores, empregadores, aposentados, governo).',
          'Os sete incisos do art. 194: I <b>universalidade</b>; II <b>uniformidade e equivalência</b> (urbanas e rurais); III <b>seletividade e distributividade</b>; IV <b>irredutibilidade</b>; V <b>equidade no custeio</b>; VI <b>diversidade do financiamento</b>; VII <b>gestão quadripartite</b>.',
          'Grave a literalidade dos incisos: as bancas trocam palavras ("serviços" na irredutibilidade, "urbanas e rurais" na universalidade, "centralizado" no lugar de "descentralizado") para tornar a frase errada.'
        ],
        questoes: [
          { t: 'ordem', p: 'Coloque os princípios na ordem dos incisos do art. 194', itens: ['Universalidade da cobertura e do atendimento', 'Uniformidade e equivalência', 'Seletividade e distributividade', 'Irredutibilidade do valor dos benefícios'], e: 'Depois vêm equidade (V), diversidade (VI) e gestão quadripartite (VII).' },
          { t: 'vf', p: 'É princípio da Seguridade a irredutibilidade do valor dos benefícios e serviços.', c: false, e: 'O inciso IV fala só em benefícios.' },
          { t: 'mc', p: 'A organização da Seguridade Social cabe…', o: ['ao Poder Público', 'à sociedade', 'aos trabalhadores e empregadores', 'ao INSS e aos sindicatos'], c: 0, e: '"Compete ao Poder Público, nos termos da lei, organizar…"' },
          { t: 'mc', p: 'Qual é o inciso da equidade na forma de participação no custeio?', o: ['V', 'III', 'VI', 'II'], c: 0, e: 'V equidade; VI diversidade; VII gestão.' },
          { t: 'pares', p: 'Associe o inciso ao princípio', pares: [['I', 'Universalidade'], ['II', 'Uniformidade e equivalência'], ['VI', 'Diversidade da base de financiamento'], ['VII', 'Gestão quadripartite']], e: 'Memorize a sequência.' }
        ] }
    ] }
  ]
});
