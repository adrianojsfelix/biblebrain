(window.CURSOS = window.CURSOS || []).push({
  id: 'portugues', nome: 'Português', cor: '#d23f7a', icone: 'letras',
  descricao: 'Gramática sem medo, do som das letras à crase, mais pontuação, leitura de textos, figuras de linguagem e literatura brasileira.',
  unidades: [
    { titulo: 'Sons, sílabas e escrita', licoes: [
      { id: 'por-1-1', titulo: 'Letras, fonemas e sílabas',
        cartoes: [
          '<b>Letra</b> é o sinal escrito; <b>fonema</b> é o som. Nem sempre batem: em <b>"hora"</b> há 4 letras e 3 fonemas, porque o h não soa.',
          '<b>Dígrafo</b> é quando duas letras fazem um só som: <b>ch, lh, nh, rr, ss, qu, gu</b> (antes de e/i), <b>sc, xc</b>. Em "chuva", o ch é um som só.',
          'Pelo número de sílabas, a palavra é <b>monossílaba</b> (mar), <b>dissílaba</b> (ca-sa), <b>trissílaba</b> (ja-ne-la) ou <b>polissílaba</b> (bor-bo-le-ta).'
        ],
        questoes: [
          { t: 'mc', p: 'Quantos fonemas há em "hora"?', o: ['3', '4', '2', '5'], c: 0, e: 'O h inicial não representa som: o-r-a.' },
          { t: 'mc', p: 'Em qual palavra há um dígrafo?', o: ['Chuva', 'Prato', 'Livro', 'Blusa'], c: 0, e: 'Ch faz um só som. Pr, vr e bl são encontros consonantais: dois sons.' },
          { t: 'mc', p: 'Como se classifica "janela" quanto ao número de sílabas?', o: ['Trissílaba', 'Dissílaba', 'Polissílaba', 'Monossílaba'], c: 0, e: 'Ja-ne-la: três sílabas.' },
          { t: 'vf', p: 'Letra e fonema são sempre a mesma coisa.', c: false, e: 'Letra é escrita, fonema é som. "Táxi" tem 4 letras e 5 fonemas, porque o x soa "ks".' },
          { t: 'pares', p: 'Associe a palavra ao número de sílabas', pares: [['Mar', 'Monossílaba'], ['Casa', 'Dissílaba'], ['Janela', 'Trissílaba'], ['Borboleta', 'Polissílaba']], e: 'Separe e conte: bor-bo-le-ta tem quatro.' }
        ] },
      { id: 'por-1-2', titulo: 'Acentuação',
        cartoes: [
          'A <b>sílaba tônica</b> é a mais forte. Se é a última, a palavra é <b>oxítona</b> (café); a penúltima, <b>paroxítona</b> (mesa); a antepenúltima, <b>proparoxítona</b> (lâmpada).',
          'Regra de ouro: <b>todas as proparoxítonas são acentuadas</b>: médico, sábado, árvore, último.',
          'Oxítonas terminadas em <b>a, e, o</b> (com ou sem s) e em <b>em, ens</b> levam acento: sofá, você, avô, também, parabéns. Paroxítonas terminadas nessas letras <b>não</b> levam: casa, ele, ovo.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual destas é proparoxítona?', o: ['Lâmpada', 'Café', 'Mesa', 'Feliz'], c: 0, e: 'Lâm-pa-da: a tônica é a antepenúltima.' },
          { t: 'mc', p: 'Por que "sofá" tem acento?', o: ['É oxítona terminada em a', 'É paroxítona terminada em a', 'Toda palavra com a tem acento', 'É proparoxítona'], c: 0, e: 'Oxítonas em a, e, o (e em, ens) são acentuadas.' },
          { t: 'vf', p: 'Todas as proparoxítonas são acentuadas.', c: true, e: 'É a regra mais simples do português: médico, sábado, pássaro.' },
          { t: 'mc', p: 'Qual palavra está escrita corretamente?', o: ['Também', 'Tambem', 'Tâmbem', 'Tambén'], c: 0, e: 'Oxítona terminada em em leva acento agudo.' },
          { t: 'pares', p: 'Associe a palavra à posição da tônica', pares: [['Café', 'Oxítona'], ['Mesa', 'Paroxítona'], ['Médico', 'Proparoxítona'], ['Parabéns', 'Oxítona em ens']], e: 'Fale a palavra em voz alta e ache a sílaba mais forte.' }
        ] },
      { id: 'por-1-3', titulo: 'Dúvidas de escrita',
        cartoes: [
          '<b>Mas</b> indica oposição (= porém); <b>mais</b> indica quantidade (o contrário de menos). <b>Mal</b> é o contrário de bem; <b>mau</b>, de bom.',
          'Os porquês: <b>por que</b> em perguntas (Por que você saiu?); <b>porque</b> nas respostas (= pois); <b>por quê</b> no fim da frase; <b>porquê</b> é substantivo (o porquê).',
          '<b>Há</b>, do verbo haver, indica tempo passado (há dois anos) ou existência; <b>a</b> indica tempo futuro ou distância (daqui a dois dias, a cem metros).'
        ],
        questoes: [
          { t: 'lacuna', frase: 'Eu queria ir, ___ estava chovendo.', o: ['mas', 'mais', 'mal', 'mau'], c: 0, e: 'Oposição: mas = porém.' },
          { t: 'mc', p: 'Qual frase está correta?', o: ['Ele é um homem mau.', 'Ele é um homem mal.', 'Ele dormiu mau.', 'Ele foi mau atendido.'], c: 0, e: 'Mau é o contrário de bom. Dormiu mal, foi mal atendido.' },
          { t: 'lacuna', frase: 'Não sei o ___ da sua tristeza.', o: ['porquê', 'por que', 'porque', 'por quê'], c: 0, e: 'Com artigo (o porquê), é substantivo: junto e com acento.' },
          { t: 'mc', p: 'Complete: "Moro aqui ___ cinco anos."', o: ['há', 'a', 'à', 'ah'], c: 0, e: 'Tempo passado: há (= faz cinco anos).' },
          { t: 'vf', p: 'Em "Você saiu cedo por quê?", o "por quê" está correto.', c: true, e: 'No fim da frase, leva acento e fica separado.' }
        ] }
    ] },
    { titulo: 'Classes de palavras', licoes: [
      { id: 'por-2-1', titulo: 'Substantivo, adjetivo e artigo',
        cartoes: [
          '<b>Substantivo</b> dá nome a seres, coisas, lugares e sentimentos: casa, Maria, Brasil, saudade. Pode ser <b>próprio</b> (Maria) ou <b>comum</b> (menina), <b>concreto</b> (mesa) ou <b>abstrato</b> (amor).',
          '<b>Adjetivo</b> caracteriza o substantivo: casa <b>grande</b>, dia <b>feliz</b>. Concorda com ele em gênero e número: casas grandes.',
          '<b>Artigo</b> vem antes do substantivo: <b>definido</b> (o, a, os, as) para algo específico; <b>indefinido</b> (um, uma, uns, umas) para algo qualquer.'
        ],
        questoes: [
          { t: 'mc', p: 'Em "A menina alegre chegou", qual palavra é adjetivo?', o: ['alegre', 'menina', 'chegou', 'A'], c: 0, e: 'Alegre caracteriza o substantivo menina.' },
          { t: 'mc', p: 'Qual é um substantivo abstrato?', o: ['Saudade', 'Mesa', 'Cachorro', 'Pedra'], c: 0, e: 'Abstratos nomeiam sentimentos, estados e ações: saudade, amor, beleza.' },
          { t: 'vf', p: '"Um" e "uma" são artigos definidos.', c: false, e: 'São indefinidos: indicam um ser qualquer. Definidos: o, a, os, as.' },
          { t: 'mc', p: 'Qual é um substantivo próprio?', o: ['Brasil', 'país', 'cidade', 'rio'], c: 0, e: 'Próprio nomeia um ser específico e começa com maiúscula.' },
          { t: 'pares', p: 'Associe a palavra à sua classe', pares: [['Saudade', 'Substantivo abstrato'], ['Feliz', 'Adjetivo'], ['Os', 'Artigo definido'], ['Uma', 'Artigo indefinido']], e: 'Classe de palavras é o "papel" que ela tem na língua.' }
        ] },
      { id: 'por-2-2', titulo: 'Verbo e advérbio',
        cartoes: [
          '<b>Verbo</b> indica ação (correr), estado (estar) ou fenômeno da natureza (chover). Varia em <b>pessoa</b>, <b>número</b>, <b>tempo</b> e <b>modo</b>.',
          'Os três tempos básicos: <b>presente</b> (eu canto), <b>pretérito</b>, isto é, passado (eu cantei), e <b>futuro</b> (eu cantarei). Os verbos se dividem em <b>três conjugações</b>: -ar, -er, -ir.',
          '<b>Advérbio</b> modifica o verbo, o adjetivo ou outro advérbio, indicando tempo (ontem), lugar (aqui), modo (devagar), intensidade (muito) ou negação (não).'
        ],
        questoes: [
          { t: 'mc', p: 'Em "Ontem choveu muito", qual palavra é verbo?', o: ['choveu', 'Ontem', 'muito', 'nenhuma'], c: 0, e: 'Choveu indica um fenômeno da natureza.' },
          { t: 'mc', p: 'Em que tempo está "eu cantarei"?', o: ['Futuro', 'Presente', 'Pretérito', 'Imperativo'], c: 0, e: 'Cantarei: ação que ainda vai acontecer.' },
          { t: 'mc', p: 'A que conjugação pertence "partir"?', o: ['3ª (-ir)', '1ª (-ar)', '2ª (-er)', 'Nenhuma'], c: 0, e: '-ar é a 1ª, -er a 2ª e -ir a 3ª.' },
          { t: 'vf', p: 'Em "Ele fala devagar", "devagar" é um advérbio de modo.', c: true, e: 'Diz como ele fala.' },
          { t: 'pares', p: 'Associe o advérbio ao que ele indica', pares: [['Ontem', 'Tempo'], ['Aqui', 'Lugar'], ['Devagar', 'Modo'], ['Muito', 'Intensidade']], e: 'O advérbio responde a quando, onde, como ou quanto.' }
        ] },
      { id: 'por-2-3', titulo: 'Pronomes, preposições e conjunções',
        cartoes: [
          '<b>Pronome</b> substitui ou acompanha o nome. <b>Pessoais</b>: eu, tu, ele, nós, vós, eles. <b>Possessivos</b>: meu, seu, nosso. <b>Demonstrativos</b>: este, esse, aquele.',
          '<b>Preposição</b> liga duas palavras, criando uma relação: <b>a, de, em, para, com, por, sem, sobre</b>. Ela é invariável: casa <b>de</b> praia, café <b>com</b> leite.',
          '<b>Conjunção</b> liga orações. <b>E</b> soma; <b>mas</b> opõe; <b>ou</b> alterna; <b>porque</b> explica a causa; <b>embora</b> faz uma concessão; <b>se</b> impõe uma condição.'
        ],
        questoes: [
          { t: 'mc', p: 'Em "Este livro é meu", qual é o pronome possessivo?', o: ['meu', 'Este', 'livro', 'é'], c: 0, e: '"Este" também é pronome, mas demonstrativo.' },
          { t: 'mc', p: 'Qual conjunção indica oposição?', o: ['mas', 'e', 'ou', 'se'], c: 0, e: 'Mas, porém, contudo, todavia, entretanto: ideia contrária.' },
          { t: 'mc', p: 'Em "café com leite", "com" é…', o: ['preposição', 'conjunção', 'pronome', 'advérbio'], c: 0, e: 'Liga duas palavras (café e leite) numa relação.' },
          { t: 'vf', p: 'Preposições mudam de forma no plural.', c: false, e: 'São invariáveis. O que muda são as contrações: do, da, dos, das (de + artigo).' },
          { t: 'pares', p: 'Associe a conjunção à ideia', pares: [['E', 'Soma'], ['Mas', 'Oposição'], ['Porque', 'Causa'], ['Se', 'Condição']], e: 'As conjunções dão o sentido da ligação entre as ideias.' }
        ] }
    ] },
    { titulo: 'A frase por dentro', licoes: [
      { id: 'por-3-1', titulo: 'Sujeito e predicado',
        cartoes: [
          '<b>Frase</b> é todo enunciado com sentido ("Socorro!"). <b>Oração</b> é a frase com verbo. <b>Período</b> é formado por uma oração (simples) ou mais (composto).',
          '<b>Sujeito</b> é o termo sobre o qual se declara algo; <b>predicado</b> é o que se declara. Em "<b>Os alunos</b> / <b>chegaram cedo</b>", o primeiro é sujeito, o segundo, predicado.',
          'Truque: pergunte ao verbo <b>"quem?"</b> ou <b>"o quê?"</b>. "Chegaram cedo. Quem chegou?" Os alunos: eis o sujeito. E o verbo <b>concorda</b> com ele.'
        ],
        questoes: [
          { t: 'mc', p: 'Em "O vento derrubou a árvore", qual é o sujeito?', o: ['O vento', 'a árvore', 'derrubou', 'derrubou a árvore'], c: 0, e: 'Quem derrubou? O vento.' },
          { t: 'mc', p: 'Qual é a diferença entre frase e oração?', o: ['A oração tem verbo; a frase pode não ter', 'A frase sempre tem verbo', 'São a mesma coisa', 'A oração não tem sentido'], c: 0, e: '"Que calor!" é frase sem verbo; "Está calor" é oração.' },
          { t: 'vf', p: 'Um período composto tem mais de uma oração.', c: true, e: 'Conte os verbos: em geral, cada verbo é uma oração.' },
          { t: 'mc', p: 'Em "Chegaram os convidados", qual é o sujeito?', o: ['os convidados', 'Chegaram', 'Não há sujeito', 'oculto'], c: 0, e: 'O sujeito pode vir depois do verbo. Quem chegou? Os convidados.' },
          { t: 'pares', p: 'Associe', pares: [['Frase', 'Enunciado com sentido'], ['Oração', 'Frase com verbo'], ['Sujeito', 'De quem se fala'], ['Predicado', 'O que se diz do sujeito']], e: 'Os quatro termos básicos da análise.' }
        ] },
      { id: 'por-3-2', titulo: 'Tipos de sujeito',
        cartoes: [
          '<b>Simples</b>: um núcleo (O menino correu). <b>Composto</b>: dois ou mais núcleos (O menino e a menina correram). <b>Oculto</b>: não aparece, mas o verbo revela (Saímos cedo → nós).',
          '<b>Indeterminado</b>: existe, mas não se sabe ou não se quer dizer quem é. Verbo na 3ª do plural sem referência (<b>Roubaram</b> meu carro) ou com <b>se</b> (Precisa<b>-se</b> de ajudantes).',
          '<b>Oração sem sujeito</b>: com fenômenos da natureza (<b>Choveu</b>) e com <b>haver</b> no sentido de existir (<b>Há</b> vagas) ou <b>fazer</b> indicando tempo (<b>Faz</b> dez anos).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é o tipo de sujeito em "Saímos cedo"?', o: ['Oculto (nós)', 'Indeterminado', 'Inexistente', 'Composto'], c: 0, e: 'A terminação -mos revela: nós.' },
          { t: 'mc', p: 'Em "Roubaram minha bicicleta", o sujeito é…', o: ['indeterminado', 'oculto', 'simples', 'composto'], c: 0, e: 'Alguém roubou, mas não se diz quem.' },
          { t: 'mc', p: 'Qual oração não tem sujeito?', o: ['Choveu muito ontem.', 'Nós choramos.', 'O sol brilhou.', 'Eles venceram.'], c: 0, e: 'Fenômenos da natureza não têm sujeito.' },
          { t: 'vf', p: 'Em "Há muitas pessoas na sala", o sujeito é "muitas pessoas".', c: false, e: 'Haver no sentido de existir não tem sujeito: "muitas pessoas" é objeto direto. Por isso não se diz "haviam pessoas".' },
          { t: 'pares', p: 'Associe a oração ao tipo de sujeito', pares: [['Ana e Pedro saíram.', 'Composto'], ['Precisa-se de ajudantes.', 'Indeterminado'], ['Faz frio.', 'Oração sem sujeito'], ['Estudamos muito.', 'Oculto']], e: 'Procure o verbo e pergunte "quem?".' }
        ] },
      { id: 'por-3-3', titulo: 'Os complementos',
        cartoes: [
          'O verbo <b>transitivo</b> precisa de complemento. Se o complemento vem <b>sem preposição</b>, é <b>objeto direto</b> (Comprei <b>pão</b>); se vem <b>com preposição</b>, é <b>objeto indireto</b> (Gosto <b>de pão</b>).',
          'O verbo <b>intransitivo</b> tem sentido completo: O bebê <b>dormiu</b>. Já o <b>verbo de ligação</b> (ser, estar, parecer, ficar) liga o sujeito a uma característica, o <b>predicativo</b>: A sopa está <b>quente</b>.',
          '<b>Adjunto adverbial</b> acrescenta circunstâncias (tempo, lugar, modo): Dormi <b>cedo</b>. <b>Adjunto adnominal</b> acompanha o substantivo: <b>O meu</b> gato <b>preto</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Em "Gosto de música", "de música" é…', o: ['objeto indireto', 'objeto direto', 'predicativo', 'sujeito'], c: 0, e: 'Complemento com preposição: objeto indireto.' },
          { t: 'mc', p: 'Em "Comprei pão", "pão" é…', o: ['objeto direto', 'objeto indireto', 'adjunto adverbial', 'sujeito'], c: 0, e: 'Complemento sem preposição: objeto direto.' },
          { t: 'mc', p: 'Em "A sopa está quente", "quente" é…', o: ['predicativo do sujeito', 'objeto direto', 'adjunto adverbial', 'sujeito'], c: 0, e: '"Está" é verbo de ligação; "quente" é a característica do sujeito.' },
          { t: 'vf', p: 'Em "O bebê dormiu", o verbo é intransitivo.', c: true, e: 'Dormir tem sentido completo, não pede complemento.' },
          { t: 'pares', p: 'Associe', pares: [['Comprei pão.', 'Objeto direto'], ['Gosto de pão.', 'Objeto indireto'], ['Ela está cansada.', 'Predicativo'], ['Saí cedo.', 'Adjunto adverbial']], e: 'Olhe para a palavra depois do verbo e veja se há preposição.' }
        ] }
    ] },
    { titulo: 'Concordância, regência e crase', licoes: [
      { id: 'por-4-1', titulo: 'Concordância',
        cartoes: [
          '<b>Concordância verbal</b>: o verbo concorda com o sujeito em número e pessoa. <b>Nós vamos</b>, não "nós vai". <b>Os meninos chegaram</b>, não "os meninos chegou".',
          'Armadilhas: <b>haver</b> (= existir) fica no singular: <b>Havia</b> muitos problemas. <b>Fazer</b> (tempo) também: <b>Faz</b> dois anos. Sujeito posposto continua mandando: <b>Chegaram</b> as cartas.',
          '<b>Concordância nominal</b>: artigo, adjetivo e pronome concordam com o substantivo. <b>As camisas brancas</b>. "Meio" (= um pouco) não varia: ela ficou <b>meio</b> cansada.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual frase está correta?', o: ['Havia muitos alunos na sala.', 'Haviam muitos alunos na sala.', 'Houveram muitos alunos.', 'Haverão alunos.'], c: 0, e: 'Haver (= existir) é impessoal: sempre no singular.' },
          { t: 'mc', p: 'Complete: "___ as encomendas que você pediu."', o: ['Chegaram', 'Chegou', 'Chegará', 'Chega'], c: 0, e: 'O sujeito "as encomendas" está no plural, mesmo vindo depois.' },
          { t: 'vf', p: '"Faz dez anos que nos conhecemos" está correto.', c: true, e: 'Fazer indicando tempo decorrido fica no singular.' },
          { t: 'mc', p: 'Qual frase está correta?', o: ['Ela ficou meio cansada.', 'Ela ficou meia cansada.', 'Ela ficou meios cansada.', 'Ela ficou meias cansada.'], c: 0, e: 'Meio = um pouco: advérbio, não varia. Mas "meia hora", pois aí é metade.' },
          { t: 'lacuna', frase: 'Nós ___ ao cinema amanhã.', o: ['vamos', 'vai', 'vão', 'iremos ir'], c: 0, e: 'Nós pede verbo na 1ª pessoa do plural.' }
        ] },
      { id: 'por-4-2', titulo: 'Regência',
        cartoes: [
          '<b>Regência</b> é a relação entre um verbo (ou nome) e seu complemento: se ele pede preposição, e qual. Muitas dúvidas vêm daí.',
          '<b>Assistir</b> (= ver) pede <b>a</b>: assisti <b>ao</b> filme. <b>Ir</b> pede <b>a</b>: vou <b>ao</b> médico (na fala se usa "em", mas a norma pede "a"). <b>Obedecer</b> pede <b>a</b>: obedecer <b>às</b> regras.',
          '<b>Preferir</b> é preferir uma coisa <b>a</b> outra: prefiro chá <b>a</b> café (e não "do que"). <b>Namorar</b> não pede preposição: ela namora <b>o</b> Pedro.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual frase segue a norma culta?', o: ['Assisti ao jogo.', 'Assisti o jogo.', 'Assisti no jogo.', 'Assisti com o jogo.'], c: 0, e: 'Assistir no sentido de ver pede a preposição a.' },
          { t: 'mc', p: 'Qual frase segue a norma culta?', o: ['Prefiro praia a montanha.', 'Prefiro mais praia do que montanha.', 'Prefiro praia do que montanha.', 'Prefiro mais praia que montanha.'], c: 0, e: 'Prefere-se uma coisa a outra; "mais" e "do que" sobram.' },
          { t: 'vf', p: 'Pela norma culta, o certo é "vou ao médico", e não "vou no médico".', c: true, e: 'Verbos de movimento pedem a preposição a.' },
          { t: 'mc', p: 'Complete: "Devemos obedecer ___ leis."', o: ['às', 'as', 'nas', 'com as'], c: 0, e: 'Obedecer a + as leis = às leis (crase).' },
          { t: 'pares', p: 'Associe o verbo à regência', pares: [['Assistir (ver)', 'Pede "a"'], ['Namorar', 'Sem preposição'], ['Gostar', 'Pede "de"'], ['Preferir', 'Uma coisa "a" outra']], e: 'A regência diz se há preposição e qual.' }
        ] },
      { id: 'por-4-3', titulo: 'Crase',
        cartoes: [
          '<b>Crase</b> é a fusão da preposição <b>a</b> com o artigo <b>a</b>: a + a = <b>à</b>. Só acontece quando o termo anterior pede "a" e a palavra seguinte aceita o artigo "a".',
          'Teste rápido: troque por uma palavra masculina. Se virar <b>"ao"</b>, há crase. Vou <b>à</b> escola → vou <b>ao</b> colégio. Conheço <b>a</b> escola → conheço <b>o</b> colégio: sem crase.',
          '<b>Nunca</b> há crase antes de <b>palavra masculina</b>, de <b>verbo</b> e de pronomes como <b>ela, esta, você</b>. Há crase nas horas: <b>às</b> 8h; e em expressões femininas: <b>à</b> noite, <b>às</b> vezes.'
        ],
        questoes: [
          { t: 'mc', p: 'Em qual frase a crase está correta?', o: ['Vou à praia.', 'Vou à pé.', 'Comecei à estudar.', 'Entreguei à ele.'], c: 0, e: 'Antes de masculino (pé), verbo (estudar) e pronome (ele), não há crase.' },
          { t: 'mc', p: 'Qual teste ajuda a descobrir a crase?', o: ['Trocar por uma palavra masculina e ver se vira "ao"', 'Ver se a palavra é longa', 'Ver se há vírgula', 'Contar as sílabas'], c: 0, e: 'Vou à feira → vou ao mercado: há crase.' },
          { t: 'lacuna', frase: 'A reunião começa ___ 9 horas.', o: ['às', 'as', 'a', 'há'], c: 0, e: 'Horas determinadas levam crase.' },
          { t: 'vf', p: '"Ela saiu à cavalo" está correto.', c: false, e: 'Cavalo é masculino: "a cavalo", sem crase.' },
          { t: 'mc', p: 'Complete: "Fiz um pedido ___ diretora."', o: ['à', 'a', 'há', 'ah'], c: 0, e: 'Fiz um pedido ao diretor → à diretora.' }
        ] }
    ] },
    { titulo: 'Pontuação e texto', licoes: [
      { id: 'por-5-1', titulo: 'A vírgula',
        cartoes: [
          'Regra número um: <b>não se separa o sujeito do verbo</b> com vírgula. "Os alunos<s>,</s> chegaram" está errado. Nem o verbo do seu complemento.',
          'Use vírgula para separar <b>itens de uma lista</b> (pão, leite e café), o <b>vocativo</b> (Maria, venha cá), o <b>aposto</b> (Pelé, o rei do futebol, nasceu em 1940) e expressões explicativas (isto é, por exemplo).',
          'Também se usa vírgula quando o <b>adjunto adverbial</b> vem deslocado (<b>Ontem à noite,</b> choveu) e antes de <b>mas, porém, pois</b>. A vírgula muda o sentido: "Não, espere" × "Não espere".'
        ],
        questoes: [
          { t: 'mc', p: 'Qual frase está pontuada corretamente?', o: ['Os alunos chegaram cedo.', 'Os alunos, chegaram cedo.', 'Os alunos chegaram, cedo.', 'Os, alunos chegaram cedo.'], c: 0, e: 'Não se separa o sujeito do verbo.' },
          { t: 'mc', p: 'Em "Maria, venha cá", a vírgula separa…', o: ['o vocativo', 'o aposto', 'o sujeito', 'uma lista'], c: 0, e: 'Vocativo é o chamamento: a pessoa com quem se fala.' },
          { t: 'vf', p: 'Em "Pelé, o rei do futebol, nasceu em 1940", o trecho entre vírgulas é um aposto.', c: true, e: 'O aposto explica ou identifica o termo anterior.' },
          { t: 'mc', p: 'Onde a vírgula é obrigatória?', o: ['Antes de "mas": Estudei, mas não passei.', 'Entre sujeito e verbo', 'Entre verbo e objeto', 'Depois de todo "e"'], c: 0, e: 'Orações com mas, porém, contudo pedem vírgula.' },
          { t: 'pares', p: 'Associe a vírgula à função', pares: [['Pão, leite e café', 'Lista'], ['João, venha cá!', 'Vocativo'], ['Lula, o presidente, falou.', 'Aposto'], ['Ontem, choveu.', 'Adjunto deslocado']], e: 'Cada vírgula tem um motivo.' }
        ] },
      { id: 'por-5-2', titulo: 'Coesão e coerência',
        cartoes: [
          '<b>Coerência</b> é o texto fazer sentido, sem contradições: "Estava um sol forte, então levei o guarda-chuva por causa da chuva" falha na lógica.',
          '<b>Coesão</b> é a costura entre as partes: <b>pronomes</b> que retomam termos (Ana chegou. <b>Ela</b> trouxe bolo), <b>sinônimos</b> e <b>conectivos</b>.',
          'Cada conectivo tem uma função: <b>além disso</b> (adição), <b>porém</b> (oposição), <b>portanto</b> (conclusão), <b>pois</b> (explicação), <b>por exemplo</b> (exemplo), <b>embora</b> (concessão).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual conectivo indica conclusão?', o: ['portanto', 'porém', 'além disso', 'embora'], c: 0, e: 'Portanto, logo, assim, por isso: conclusão.' },
          { t: 'mc', p: 'Em "Ana chegou. Ela trouxe bolo", o pronome "ela"…', o: ['retoma Ana, garantindo a coesão', 'introduz outra pessoa', 'quebra a coerência', 'é sujeito oculto'], c: 0, e: 'Retomar com pronome evita repetir o nome.' },
          { t: 'vf', p: 'Um texto pode ter coesão e ainda assim ser incoerente.', c: true, e: 'As frases podem estar bem ligadas e dizer coisas contraditórias.' },
          { t: 'lacuna', frase: 'Estudei muito; ___, fui aprovado.', o: ['portanto', 'porém', 'embora', 'contudo'], c: 0, e: 'A aprovação é consequência: conclusão.' },
          { t: 'pares', p: 'Associe o conectivo à função', pares: [['Além disso', 'Adição'], ['Porém', 'Oposição'], ['Portanto', 'Conclusão'], ['Embora', 'Concessão']], e: 'Escolher o conectivo certo é escolher a relação entre as ideias.' }
        ] },
      { id: 'por-5-3', titulo: 'Tipos e gêneros textuais',
        cartoes: [
          'Os <b>tipos textuais</b> são poucos: <b>narração</b> (conta fatos com personagens e tempo), <b>descrição</b> (retrata como algo é), <b>dissertação</b> (expõe ou defende ideias), <b>injunção</b> (dá instruções) e <b>exposição</b> (informa).',
          'Os <b>gêneros</b> são infinitos e vivem no dia a dia: notícia, receita, bula, crônica, conto, carta, e-mail, anúncio, artigo de opinião, meme.',
          'Um gênero mistura tipos. A <b>receita</b> é injuntiva (bata os ovos). A <b>notícia</b> narra e informa. A <b>redação do Enem</b> é dissertativo-argumentativa: tese, argumentos e proposta de intervenção.'
        ],
        questoes: [
          { t: 'mc', p: 'Que tipo textual predomina numa receita?', o: ['Injuntivo', 'Narrativo', 'Descritivo', 'Poético'], c: 0, e: 'A receita dá instruções: misture, asse, sirva.' },
          { t: 'mc', p: 'A redação do Enem é um texto…', o: ['dissertativo-argumentativo', 'narrativo', 'descritivo', 'injuntivo'], c: 0, e: 'Defende uma tese com argumentos e termina com proposta de intervenção.' },
          { t: 'vf', p: 'Notícia, crônica e bula são gêneros textuais.', c: true, e: 'Gêneros são as formas concretas de texto que circulam na sociedade.' },
          { t: 'mc', p: 'Qual tipo textual conta fatos com personagens, tempo e lugar?', o: ['Narração', 'Descrição', 'Injunção', 'Dissertação'], c: 0, e: 'Contos, romances e crônicas costumam ser narrativos.' },
          { t: 'pares', p: 'Associe o gênero ao tipo que predomina', pares: [['Receita', 'Injunção'], ['Conto', 'Narração'], ['Artigo de opinião', 'Dissertação'], ['Retrato de um lugar', 'Descrição']], e: 'O gênero é a forma; o tipo é o modo de organizar o texto.' }
        ] }
    ] },
    { titulo: 'Literatura e figuras', licoes: [
      { id: 'por-6-1', titulo: 'Figuras de linguagem',
        cartoes: [
          '<b>Comparação</b> aproxima dois termos com um conectivo: "forte <b>como</b> um touro". <b>Metáfora</b> faz a mesma aproximação sem conectivo: "ele é um touro".',
          '<b>Hipérbole</b> exagera (já te disse mil vezes). <b>Prosopopeia</b> dá vida a seres inanimados (o vento sussurrava). <b>Ironia</b> diz o contrário do que se pensa (que lindo, tirou zero!).',
          '<b>Metonímia</b> troca um termo por outro próximo: "li <b>Machado</b>" (a obra pelo autor), "bebi um <b>copo</b>" (o recipiente pelo conteúdo). <b>Antítese</b> aproxima opostos: "amor e ódio".'
        ],
        questoes: [
          { t: 'mc', p: '"Ele é um touro" é exemplo de…', o: ['metáfora', 'comparação', 'hipérbole', 'ironia'], c: 0, e: 'Aproximação sem "como": metáfora.' },
          { t: 'mc', p: '"Já te falei um milhão de vezes" é…', o: ['hipérbole', 'metonímia', 'prosopopeia', 'antítese'], c: 0, e: 'Exagero intencional.' },
          { t: 'mc', p: '"O vento sussurrava segredos" é…', o: ['prosopopeia', 'ironia', 'comparação', 'metonímia'], c: 0, e: 'Sussurrar é ação humana atribuída ao vento.' },
          { t: 'vf', p: 'Em "Li Machado de Assis nas férias", há uma metonímia.', c: true, e: 'Leu a obra, não a pessoa: o autor pela obra.' },
          { t: 'pares', p: 'Associe o exemplo à figura', pares: [['Forte como um touro', 'Comparação'], ['Que lindo, tirou zero!', 'Ironia'], ['Bebi um copo', 'Metonímia'], ['Amor e ódio', 'Antítese']], e: 'Figuras de linguagem dão força e beleza ao texto.' }
        ] },
      { id: 'por-6-2', titulo: 'Da carta de Caminha a Machado',
        cartoes: [
          'O <b>Quinhentismo</b> abre a nossa história escrita com a <b>Carta de Pero Vaz de Caminha</b> (1500). No <b>Barroco</b>, <b>Gregório de Matos</b>, o "Boca do Inferno", satirizou a Bahia; o padre <b>Antônio Vieira</b> brilhou nos sermões.',
          'O <b>Arcadismo</b> buscou a vida simples do campo (<b>Tomás Antônio Gonzaga</b>, "Marília de Dirceu"). O <b>Romantismo</b> valorizou emoção e nação: <b>José de Alencar</b> (Iracema), <b>Gonçalves Dias</b> ("Canção do Exílio") e <b>Castro Alves</b>, o poeta dos escravos.',
          'O <b>Realismo</b> trocou o idealismo pela crítica social e psicológica. Seu mestre é <b>Machado de Assis</b>: "Memórias Póstumas de Brás Cubas" (1881) e "Dom Casmurro" (1899), com a dúvida eterna: Capitu traiu?'
        ],
        questoes: [
          { t: 'mc', p: 'Qual texto abre o Quinhentismo?', o: ['A Carta de Pero Vaz de Caminha', 'Iracema', 'Dom Casmurro', 'Os Lusíadas'], c: 0, e: 'Escrita em 1500, ao rei de Portugal.' },
          { t: 'mc', p: 'Quem foi o "Boca do Inferno"?', o: ['Gregório de Matos', 'Castro Alves', 'Machado de Assis', 'José de Alencar'], c: 0, e: 'Poeta barroco baiano, famoso pela sátira.' },
          { t: 'mc', p: 'Qual obra é de Machado de Assis?', o: ['Dom Casmurro', 'Iracema', 'Canção do Exílio', 'Marília de Dirceu'], c: 0, e: 'Publicada em 1899, narrada por Bentinho.' },
          { t: 'vf', p: 'Castro Alves ficou conhecido como "o poeta dos escravos".', c: true, e: 'Escreveu "O Navio Negreiro", poema abolicionista.' },
          { t: 'ordem', p: 'Coloque as escolas em ordem', itens: ['Quinhentismo', 'Barroco', 'Arcadismo', 'Romantismo', 'Realismo'], e: 'Do século XVI ao fim do XIX.' }
        ] },
      { id: 'por-6-3', titulo: 'O Modernismo',
        cartoes: [
          'A <b>Semana de Arte Moderna</b>, em <b>1922</b>, em São Paulo, rompeu com as regras: verso livre, linguagem do dia a dia, humor e uma arte brasileira. Nomes: <b>Mário de Andrade</b> (Macunaíma), <b>Oswald de Andrade</b> e <b>Anita Malfatti</b>.',
          'A geração de 1930 trouxe o <b>romance regionalista</b>: <b>Graciliano Ramos</b> (Vidas Secas), <b>Rachel de Queiroz</b> (O Quinze), <b>Jorge Amado</b>. Na poesia, <b>Carlos Drummond de Andrade</b> ("No meio do caminho tinha uma pedra") e <b>Cecília Meireles</b>.',
          'Depois de 1945, <b>Guimarães Rosa</b> reinventou a língua em "Grande Sertão: Veredas"; <b>Clarice Lispector</b> mergulhou na mente das personagens; <b>João Cabral de Melo Neto</b> escreveu "Morte e Vida Severina".'
        ],
        questoes: [
          { t: 'mc', p: 'Em que ano ocorreu a Semana de Arte Moderna?', o: ['1922', '1888', '1945', '1964'], c: 0, e: 'No centenário da Independência, no Theatro Municipal de São Paulo.' },
          { t: 'mc', p: 'Quem escreveu "Vidas Secas"?', o: ['Graciliano Ramos', 'Jorge Amado', 'Clarice Lispector', 'Mário de Andrade'], c: 0, e: 'Romance de 1938 sobre uma família de retirantes.' },
          { t: 'mc', p: '"No meio do caminho tinha uma pedra" é de…', o: ['Carlos Drummond de Andrade', 'Manuel Bandeira', 'Cecília Meireles', 'Vinicius de Moraes'], c: 0, e: 'O poema causou escândalo em 1928 pela repetição.' },
          { t: 'vf', p: 'Guimarães Rosa escreveu "Grande Sertão: Veredas".', c: true, e: 'Publicado em 1956, narrado por Riobaldo.' },
          { t: 'pares', p: 'Associe o autor à obra', pares: [['Mário de Andrade', 'Macunaíma'], ['Rachel de Queiroz', 'O Quinze'], ['João Cabral', 'Morte e Vida Severina'], ['Guimarães Rosa', 'Grande Sertão: Veredas']], e: 'Obras centrais do Modernismo brasileiro.' }
        ] }
    ] }
  ]
});
