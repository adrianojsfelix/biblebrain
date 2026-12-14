/* Livro: A Arte da Guerra, de Sun Tzu (com os textos complementares da edição brasileira). */
(window.CURSOS = window.CURSOS || []).push({
  id: 'suntzu', tipo: 'livro', nome: 'A Arte da Guerra', autor: 'Sun Tzu', cor: '#b3261e', icone: 'bandeira',
  descricao: 'Os treze capítulos do estrategista chinês: planejar, vencer sem lutar, ser como a água, ler o terreno e usar a informação.',
  unidades: [
    { titulo: 'Planejamento (cap. I e II)', licoes: [
      { id: 'stz-1-1', titulo: 'O teste das concubinas',
        cartoes: [
          '<b>Sun Tzu</b> foi um estrategista chinês do século <b>V a.C.</b>, contemporâneo de <b>Confúcio</b>. Para testá-lo, o rei <b>Ho-lü, de Wu</b>, pediu que ele treinasse suas <b>180 concubinas</b>.',
          'Ele as dividiu em duas companhias, lideradas pelas <b>duas favoritas</b> do rei. Ao toque do tambor, elas <b>riram</b>. "Se as ordens não são claras, <b>a falha é do general</b>." Ele explicou tudo de novo.',
          'Riram outra vez. "Se as ordens são claras e não são cumpridas, <b>a falha é das líderes</b>." Mandou executar as duas, apesar do rei. Depois disso, todas obedeceram com perfeição.'
        ],
        questoes: [
          { t: 'mc', p: 'Que teste o rei de Wu propôs a Sun Tzu?', o: ['Treinar as 180 concubinas do palácio', 'Vencer um exército de 100 mil', 'Escrever um livro em um dia', 'Tomar uma cidade sem soldados'], c: 0, e: 'O rei duvidava que a teoria funcionasse "até com mulheres".' },
          { t: 'mc', p: 'Na primeira vez em que riram, de quem Sun Tzu disse ser a culpa?', o: ['Do general, porque as ordens podiam não estar claras', 'Das concubinas', 'Do rei', 'Do tambor'], c: 0, e: 'Ele assumiu a falha e explicou tudo de novo.' },
          { t: 'vf', p: 'Quando as ordens já eram claras e não foram cumpridas, Sun Tzu culpou as líderes.', c: true, e: 'E mandou executar as duas favoritas do rei, que lideravam as companhias.' },
          { t: 'mc', p: 'Sun Tzu foi contemporâneo de qual pensador?', o: ['Confúcio', 'Platão', 'Maquiavel', 'Marco Aurélio'], c: 0, e: 'Ambos viveram na China dos séculos VI e V a.C.' },
          { t: 'mc', p: 'Qual é a lição principal da história?', o: ['Ordens claras primeiro; depois, cobrança firme', 'Mulheres não podem ser soldados', 'O rei sempre tem razão', 'Rir é proibido no exército'], c: 0, e: 'Primeiro o general garante que todos entenderam; só então cobra.' }
        ] },
      { id: 'stz-1-2', titulo: 'Os cinco fatores',
        cartoes: [
          'A guerra tem <b>cinco fatores</b>: <b>influência moral</b> (a união entre povo e líderes), <b>tempo</b> (clima e estações), <b>terreno</b>, <b>comando</b> e <b>disciplina</b>.',
          'O bom general tem <b>cinco virtudes</b>: <b>sabedoria, sinceridade, humanidade, coragem e severidade</b>.',
          'Antes da guerra, faz-se a conta no templo: <b>quem tem mais cálculos a seu favor vence</b>; quem tem poucos perde; quem não tem nenhum, nem se fala.'
        ],
        questoes: [
          { t: 'pares', p: 'Associe cada fator ao que ele significa', pares: [['Influência moral', 'União entre povo e líderes'], ['Tempo', 'Clima e estações'], ['Terreno', 'Distâncias e passagens'], ['Disciplina', 'Organização e suprimentos']], e: 'O quinto fator é o comando, as virtudes do general.' },
          { t: 'mc', p: 'Qual destas NÃO é uma das cinco virtudes do general?', o: ['Riqueza', 'Sabedoria', 'Coragem', 'Humanidade'], c: 0, e: 'São: sabedoria, sinceridade, humanidade, coragem e severidade.' },
          { t: 'mc', p: 'O que a influência moral representa?', o: ['A harmonia entre o povo e seus líderes', 'O número de soldados', 'A qualidade das armas', 'O clima do inverno'], c: 0, e: 'Com ela, o povo segue os líderes sem temer o perigo.' },
          { t: 'vf', p: 'Para Sun Tzu, quem faz mais cálculos favoráveis antes da guerra tende a vencer.', c: true, e: 'A vitória é preparada antes, na avaliação dos fatores.' },
          { t: 'mc', p: 'Quantos fatores fundamentais da guerra Sun Tzu lista?', o: ['Cinco', 'Três', 'Sete', 'Doze'], c: 0, e: 'Influência moral, tempo, terreno, comando e disciplina.' }
        ] },
      { id: 'stz-1-3', titulo: 'Logro e rapidez',
        cartoes: [
          '<b>"Toda guerra baseia-se no logro."</b> Quando capaz, finja incapacidade; quando perto, pareça longe; ofereça uma <b>isca</b>; finja desordem e golpeie.',
          'A guerra deve ser <b>rápida</b>: nenhum Estado se beneficiou de uma guerra <b>prolongada</b>. Ela gasta armas, moral e tesouro, e os vizinhos aproveitam a fraqueza.',
          'Alimente-se do inimigo: <b>uma medida</b> de cereal tomada dele vale <b>vinte</b> das suas, que teriam de ser transportadas. E <b>trate bem os prisioneiros</b>: eles fortalecem seu lado.'
        ],
        questoes: [
          { t: 'mc', p: 'Complete: "Toda guerra baseia-se no…"', o: ['logro', 'número', 'ouro', 'acaso'], c: 0, e: 'Logro é engano: fazer o inimigo ver o que não é.' },
          { t: 'mc', p: 'Segundo Sun Tzu, uma medida de cereal tomada do inimigo vale quantas das suas?', o: ['Vinte', 'Duas', 'Cem', 'Uma'], c: 0, e: 'Transportar suprimentos de longe consome quase tudo no caminho.' },
          { t: 'vf', p: 'Sun Tzu recomenda guerras longas para cansar o inimigo.', c: false, e: 'A guerra prolongada esgota o próprio Estado.' },
          { t: 'mc', p: 'Quando você é capaz de atacar, o que deve aparentar?', o: ['Incapacidade', 'Força total', 'Pressa', 'Medo do rei'], c: 0, e: 'O inimigo relaxa, e você ataca onde ele não está preparado.' },
          { t: 'mc', p: 'Como Sun Tzu manda tratar os prisioneiros?', o: ['Bem, para que sejam úteis', 'Com crueldade, para assustar', 'Devolvê-los sem armas', 'Ignorá-los'], c: 0, e: 'Isso equivale a vencer e se fortalecer ao mesmo tempo.' }
        ] }
    ] },
    { titulo: 'Vencer sem lutar (cap. III e IV)', licoes: [
      { id: 'stz-2-1', titulo: 'A suprema excelência',
        cartoes: [
          '<b>"Vencer cem vezes em cem batalhas não é o auge da habilidade; o auge é subjugar o inimigo sem lutar."</b> O melhor é tomar o Estado <b>intacto</b>.',
          'A ordem: o melhor é atacar a <b>estratégia</b> do inimigo; depois, romper suas <b>alianças</b>; depois, atacar seu <b>exército</b>. A pior política é atacar <b>cidades</b>.',
          'Proporções: com <b>10 para 1</b>, cerque; com <b>5 para 1</b>, ataque; com <b>2 para 1</b>, divida-o; se iguais, pode lutar; se mais fraco, saiba <b>se retirar</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Para Sun Tzu, qual é o auge da habilidade?', o: ['Subjugar o inimigo sem lutar', 'Vencer cem batalhas em cem', 'Destruir todas as cidades', 'Ter o maior exército'], c: 0, e: 'É a frase mais famosa do livro.' },
          { t: 'ordem', p: 'Do melhor ao pior alvo, segundo Sun Tzu', itens: ['A estratégia do inimigo', 'As alianças dele', 'O exército dele', 'As cidades dele'], e: 'Atacar cidades é o último recurso.' },
          { t: 'pares', p: 'Associe a proporção de forças à ação', pares: [['10 para 1', 'Cercar'], ['5 para 1', 'Atacar'], ['2 para 1', 'Dividir o inimigo'], ['Mais fraco', 'Retirar-se']], e: 'Com forças iguais, pode-se lutar.' },
          { t: 'vf', p: 'Para Sun Tzu, é melhor tomar um Estado intacto do que arruiná-lo.', c: true, e: 'Arruinar é a atitude inferior: você conquista ruínas.' },
          { t: 'mc', p: 'Por que atacar cidades é a pior política?', o: ['Custa muito tempo e vidas', 'Porque as cidades são pequenas', 'Porque é fácil demais', 'Porque é proibido'], c: 0, e: 'Um general impaciente perde um terço das tropas sob as muralhas.' }
        ] },
      { id: 'stz-2-2', titulo: 'Conheça o inimigo e a si mesmo',
        cartoes: [
          '<b>"Conheça o inimigo e conheça a si mesmo; em cem batalhas nunca correrá perigo."</b> Conhecendo só a si, vencerá uma e perderá outra. Sem conhecer nenhum dos dois, estará sempre em perigo.',
          'Cinco sinais de vitória: saber <b>quando lutar</b> e quando não; saber usar forças <b>grandes e pequenas</b>; tropas <b>unidas</b> por um propósito; estar <b>preparado</b>; e um general <b>capaz e sem interferência</b> do soberano.',
          'O soberano prejudica o exército quando <b>ordena avançar ou recuar</b> sem entender, quando <b>administra</b> o exército como um reino, e quando <b>confunde o comando</b>.'
        ],
        questoes: [
          { t: 'pares', p: 'Associe o que você conhece ao resultado', pares: [['Inimigo e a si mesmo', 'Nunca correrá perigo'], ['Só a si mesmo', 'Vence uma, perde outra'], ['Nenhum dos dois', 'Sempre em perigo'], ['O terreno e o clima', 'Vitória completa']], e: 'O último par vem do capítulo X.' },
          { t: 'mc', p: 'Qual destes é um dos cinco sinais de vitória?', o: ['Um general capaz e sem interferência do soberano', 'Ter mais ouro que o inimigo', 'Atacar sempre primeiro', 'Lutar em todas as frentes'], c: 0, e: 'Os outros: saber quando lutar, usar forças grandes e pequenas, união e preparo.' },
          { t: 'vf', p: 'Para Sun Tzu, o soberano deve dar ordens de avanço e recuo diretamente às tropas.', c: false, e: 'Ordenar sem conhecer a situação "embaraça" o exército.' },
          { t: 'mc', p: 'Quem conhece só a si mesmo, e não o inimigo…', o: ['Para cada vitória, sofre uma derrota', 'Vence sempre', 'Perde sempre', 'Não precisa lutar'], c: 0, e: 'Metade do conhecimento, metade das vitórias.' },
          { t: 'mc', p: 'Um exército confuso e desconfiado…', o: ['Dá a vitória ao outro lado', 'Fica mais forte', 'Assusta os vizinhos', 'Não muda nada'], c: 0, e: '"Um exército confuso leva o outro à vitória."' }
        ] },
      { id: 'stz-2-3', titulo: 'Invencível primeiro',
        cartoes: [
          'Os guerreiros hábeis primeiro se tornavam <b>invencíveis</b> e depois esperavam o inimigo ficar vulnerável. Sua invencibilidade <b>depende de você</b>; a vulnerabilidade do inimigo <b>depende dele</b>.',
          '<b>Defenda-se</b> quando sua força é insuficiente; <b>ataque</b> quando ela é abundante. <b>"O exército vitorioso vence antes do combate; o derrotado luta na esperança de vencer."</b>',
          'Os elementos: <b>medida</b> do espaço, <b>estimativa</b> de quantidades, <b>cálculo</b>, <b>comparação</b> e <b>vitória</b>. O bom general solta suas tropas como <b>água represada</b> que cai num abismo.'
        ],
        questoes: [
          { t: 'mc', p: 'Do que depende a sua invencibilidade?', o: ['De você mesmo', 'Do inimigo', 'Da sorte', 'Do clima'], c: 0, e: 'Já a vulnerabilidade do inimigo depende dele.' },
          { t: 'mc', p: 'Quando Sun Tzu recomenda defender?', o: ['Quando sua força é insuficiente', 'Sempre', 'Quando a força é abundante', 'Nunca'], c: 0, e: 'Ataque quando a força é abundante.' },
          { t: 'vf', p: '"O exército vitorioso vence antes do combate."', c: true, e: 'Ele só luta quando a vitória já foi preparada.' },
          { t: 'ordem', p: 'Coloque os elementos na ordem de Sun Tzu', itens: ['Medida do espaço', 'Estimativa de quantidades', 'Cálculo', 'Comparação', 'Vitória'], e: 'Cada um deriva do anterior.' },
          { t: 'mc', p: 'A que Sun Tzu compara as tropas de um bom general?', o: ['Água represada liberada de repente', 'Uma montanha imóvel', 'Folhas ao vento', 'Um rio seco'], c: 0, e: 'A força acumulada é liberada de uma vez.' }
        ] }
    ] },
    { titulo: 'Energia e o vazio (cap. V e VI)', licoes: [
      { id: 'stz-3-1', titulo: 'Normal e extraordinário',
        cartoes: [
          'Comandar muitos é como comandar poucos: é questão de <b>organização</b>, <b>formações e sinais</b>.',
          'Use a <b>força normal</b> para engajar e a <b>extraordinária</b> para vencer. São só cinco <b>notas</b>, cinco <b>cores</b>, cinco <b>sabores</b>, e as combinações são infinitas. Com as forças é igual.',
          'A energia é como a <b>balestra armada</b>; o momento certo, o <b>gatilho</b>. O falcão quebra a presa pela <b>sincronia</b>. A boa tropa é como <b>pedras redondas</b> rolando montanha abaixo.'
        ],
        questoes: [
          { t: 'mc', p: 'Para que serve a força extraordinária?', o: ['Para vencer', 'Para engajar o inimigo', 'Para guardar o acampamento', 'Para negociar'], c: 0, e: 'A normal engaja; a extraordinária, de surpresa, decide.' },
          { t: 'mc', p: 'O que as cinco notas musicais ilustram?', o: ['Poucos elementos geram combinações infinitas', 'A guerra precisa de música', 'Só existem cinco táticas', 'Os soldados devem cantar'], c: 0, e: 'Normal e extraordinário se combinam sem fim.' },
          { t: 'vf', p: 'Para Sun Tzu, comandar muitos é essencialmente diferente de comandar poucos.', c: false, e: 'É uma questão de organização, formações e sinais.' },
          { t: 'pares', p: 'Associe a imagem à ideia', pares: [['Balestra armada', 'Energia acumulada'], ['Gatilho', 'Momento certo'], ['Falcão', 'Sincronia'], ['Pedras rolando', 'Impulso do terreno']], e: 'Imagens do capítulo V.' },
          { t: 'mc', p: 'A aparente desordem de um bom exército é produto de…', o: ['Boa ordem', 'Covardia', 'Falta de treino', 'Pressa'], c: 0, e: 'Só quem é muito disciplinado consegue fingir desordem.' }
        ] },
      { id: 'stz-3-2', titulo: 'Como a água',
        cartoes: [
          'Quem chega primeiro ao campo descansa; quem chega depois, cansado, luta. O hábil <b>faz o inimigo vir</b> até ele, e não vai até o inimigo.',
          'Ataque onde ele <b>não defende</b>. Esconda sua posição: o inimigo terá de se preparar em muitos lugares. <b>"Quem se prepara em todos os lados fica fraco em todos."</b> Você se <b>concentra</b>, ele se <b>divide</b>.',
          '<b>Seja como a água</b>: ela evita as alturas, corre para as partes baixas e muda de forma conforme o terreno. Nunca <b>repita</b> uma tática vitoriosa.'
        ],
        questoes: [
          { t: 'mc', p: 'Onde se deve atacar, segundo o capítulo VI?', o: ['Onde o inimigo não defende', 'Onde ele é mais forte', 'Sempre pelo centro', 'Onde há mais cidades'], c: 0, e: 'E defender onde ele não atacará.' },
          { t: 'mc', p: 'Complete: "Quem se prepara em todos os lados…"', o: ['fica fraco em todos', 'vence em todos', 'não precisa de espiões', 'domina o terreno'], c: 0, e: 'Recursos espalhados ficam finos em todo lugar.' },
          { t: 'vf', p: 'Sun Tzu recomenda repetir uma tática que deu certo.', c: false, e: 'Responda às circunstâncias com variedade infinita.' },
          { t: 'mc', p: 'Por que o exército deve ser como a água?', o: ['Porque se adapta ao terreno e evita o que é forte', 'Porque é transparente', 'Porque é pesado', 'Porque fica parado'], c: 0, e: 'A água não tem forma constante; a guerra também não.' },
          { t: 'mc', p: 'O que é melhor, segundo Sun Tzu?', o: ['Fazer o inimigo vir até você', 'Correr até o inimigo', 'Esperar o inverno', 'Avisar onde vai lutar'], c: 0, e: 'Quem chega primeiro descansa; quem chega depois luta cansado.' }
        ] }
    ] },
    { titulo: 'Manobras e terreno (cap. VII a X)', licoes: [
      { id: 'stz-4-1', titulo: 'Manobras',
        cartoes: [
          'O difícil da manobra é transformar o <b>caminho tortuoso</b> em direto. Marchas forçadas destroem o exército: em <b>100 li</b>, só <b>um décimo</b> chega; em 50, <b>metade</b>; em 30, <b>dois terços</b>.',
          'Use <b>guias locais</b>. Seja <b>rápido como o vento</b>, majestoso como a <b>floresta</b>, ardente como o <b>fogo</b>, firme como a <b>montanha</b>.',
          '<b>Gongos e tambores, bandeiras e flâmulas</b> unem a tropa: o bravo não avança sozinho, o covarde não foge. Não persiga uma retirada fingida e <b>deixe uma saída</b> ao exército cercado.'
        ],
        questoes: [
          { t: 'pares', p: 'Associe a marcha forçada à parte que chega', pares: [['100 li', 'Um décimo'], ['50 li', 'Metade'], ['30 li', 'Dois terços'], ['Sem marcha forçada', 'Todos, descansados']], e: 'A pressa espalha o exército pela estrada.' },
          { t: 'mc', p: 'Complete: rápido como o vento, majestoso como a floresta, ardente como o fogo, firme como…', o: ['a montanha', 'o rio', 'o trovão', 'o tigre'], c: 0, e: 'Essa frase foi lema do samurai Takeda Shingen, no Japão.' },
          { t: 'vf', p: 'Sun Tzu manda sempre fechar todas as saídas de um exército cercado.', c: false, e: 'Deixe uma saída: sem ela, o inimigo luta até a morte.' },
          { t: 'mc', p: 'Para que servem gongos, tambores e bandeiras?', o: ['Para unir a tropa e transmitir ordens', 'Para assustar os cavalos', 'Para festas', 'Para contar o tempo'], c: 0, e: 'Num campo grande, a voz não alcança.' },
          { t: 'mc', p: 'Por que usar guias locais?', o: ['Para conhecer montanhas, pântanos e passagens', 'Para cozinhar', 'Para espionar o rei', 'Porque são mais baratos'], c: 0, e: 'Sem eles, não se aproveita o terreno.' }
        ] },
      { id: 'stz-4-2', titulo: 'Os cinco perigos do general',
        cartoes: [
          'Há <b>estradas</b> que não se deve seguir, <b>exércitos</b> que não se deve atacar, <b>cidades</b> que não se deve sitiar e <b>ordens do soberano</b> que não se deve cumprir.',
          'Não conte que o inimigo <b>não virá</b>; conte com a sua <b>prontidão</b>. "O cavalheiro mantém a espada ao lado, mesmo quando o mundo está em paz."',
          'Cinco traços perigosos: o <b>negligente</b> pode ser morto; o <b>covarde</b>, capturado; o <b>impaciente</b>, feito de tolo; o de <b>honra delicada</b>, caluniado; o <b>compassivo demais</b>, atormentado.'
        ],
        questoes: [
          { t: 'pares', p: 'Associe o traço do general ao perigo', pares: [['Negligente', 'Pode ser morto'], ['Covarde', 'Pode ser capturado'], ['Impaciente', 'Pode ser feito de tolo'], ['Honra delicada', 'Pode ser caluniado']], e: 'O quinto: o compassivo demais pode ser atormentado.' },
          { t: 'mc', p: 'Em que o general deve confiar?', o: ['Na própria prontidão', 'Em que o inimigo não virá', 'Na sorte', 'Nas promessas do inimigo'], c: 0, e: 'Torne-se invencível antes de presumir qualquer coisa.' },
          { t: 'vf', p: 'Para Sun Tzu, há ordens do soberano que o general não deve cumprir.', c: true, e: 'É uma das nove variáveis: no campo, o general vê o que o rei não vê.' },
          { t: 'mc', p: 'Um general impaciente e irritável…', o: ['Pode ser provocado e feito de tolo', 'Vence mais rápido', 'É o mais seguro', 'Nunca é enganado'], c: 0, e: 'O inimigo o insulta, e ele avança sem plano.' },
          { t: 'mc', p: 'O que um bom general considera ao deliberar?', o: ['Fatores favoráveis e desfavoráveis', 'Só os favoráveis', 'Só a opinião do rei', 'Apenas o número de soldados'], c: 0, e: 'Os favoráveis tornam o plano possível; os desfavoráveis, evitam surpresas.' }
        ] },
      { id: 'stz-4-3', titulo: 'Ler os sinais',
        cartoes: [
          'Pássaros que <b>levantam voo</b>: há uma emboscada. Poeira <b>alta e reta</b>: carros chegando; <b>baixa e espalhada</b>: infantaria.',
          'Enviados que falam com <b>humildade</b> enquanto o inimigo se prepara: ele vai <b>avançar</b>. Pedido de trégua sem acordo prévio: <b>conspiração</b>.',
          'Carregadores que <b>bebem a água</b> antes de levá-la: a tropa tem <b>sede</b>. Pássaros pousando sobre o acampamento: ele está <b>vazio</b>. Barulho à noite: <b>medo</b>.'
        ],
        questoes: [
          { t: 'pares', p: 'Associe o sinal ao que ele revela', pares: [['Pássaros levantando voo', 'Emboscada'], ['Poeira alta e reta', 'Carros chegando'], ['Carregadores bebendo a água', 'Tropa com sede'], ['Pássaros sobre o acampamento', 'Acampamento vazio']], e: 'Sinais do capítulo IX.' },
          { t: 'mc', p: 'O que indica poeira baixa e espalhada?', o: ['Infantaria chegando', 'Carros chegando', 'Acampamento vazio', 'Chuva'], c: 0, e: 'Os carros levantam poeira alta e reta.' },
          { t: 'vf', p: 'Enviados humildes enquanto o inimigo se prepara indicam que ele quer paz.', c: false, e: 'É sinal de que vai avançar.' },
          { t: 'mc', p: 'Barulho no acampamento inimigo à noite indica…', o: ['Medo', 'Festa de vitória', 'Que vão dormir', 'Chegada de reforços'], c: 0, e: 'Quem tem medo fala alto para se encorajar.' },
          { t: 'mc', p: 'Um pedido de trégua sem acordo prévio indica…', o: ['Conspiração', 'Rendição sincera', 'Fome', 'Força'], c: 0, e: 'Desconfie de paz oferecida do nada.' }
        ] },
      { id: 'stz-4-4', titulo: 'Os seis terrenos',
        cartoes: [
          'O terreno pode ser <b>acessível, enganoso, indeciso, estreito, íngreme ou distante</b>. Estudá-lo é a mais alta responsabilidade do general.',
          'Fugas, insubordinação, colapso e debandada <b>não são causas naturais</b>: são <b>falhas do general</b>. O general que não busca fama e só pensa no povo é a <b>joia do Estado</b>.',
          'Trate os soldados como <b>filhos amados</b>, mas não os mime. <b>"Conheça o inimigo e a si mesmo, e a vitória não correrá perigo; conheça o terreno e o clima, e a vitória será total."</b>'
        ],
        questoes: [
          { t: 'mc', p: 'Qual destes NÃO é um dos seis terrenos?', o: ['Celestial', 'Acessível', 'Estreito', 'Íngreme'], c: 0, e: 'São: acessível, enganoso, indeciso, estreito, íngreme e distante.' },
          { t: 'mc', p: 'O que é um terreno enganoso?', o: ['Fácil de sair e difícil de voltar', 'Igual para os dois lados', 'Muito distante', 'Plano e aberto'], c: 0, e: 'Se o ataque falhar, a volta é difícil.' },
          { t: 'vf', p: 'Para Sun Tzu, as debandadas do exército são causadas pela natureza.', c: false, e: 'São falhas do general.' },
          { t: 'mc', p: 'Como o general deve tratar os soldados?', o: ['Como filhos amados, mas sem mimar', 'Como escravos', 'Como estranhos', 'Com mimos sem limite'], c: 0, e: 'Filhos mimados não obedecem.' },
          { t: 'mc', p: 'Quem é a "joia do Estado"?', o: ['O general que não busca fama e protege o povo', 'O rei mais rico', 'O soldado mais forte', 'O espião mais caro'], c: 0, e: 'Ele avança sem buscar glória e recua sem temer castigo.' }
        ] }
    ] },
    { titulo: 'Territórios, fogo e espiões (cap. XI a XIII)', licoes: [
      { id: 'stz-5-1', titulo: 'Os nove territórios',
        cartoes: [
          'Sun Tzu descreve <b>nove territórios</b>, de <b>dispersivo</b> (lutar no próprio país, onde os soldados pensam em casa) a <b>terreno de morte</b>, onde só resta lutar.',
          'O bom exército é como a <b>serpente do Monte Ch’ang</b>: golpeada na cabeça, ataca com a cauda; na cauda, com a cabeça; no meio, com as duas.',
          'Homens de <b>Wu e Yüeh</b>, que se odeiam, no <b>mesmo barco</b> numa tempestade, cooperam como duas mãos. No início, seja <b>tímido como uma donzela</b>; com a abertura, <b>rápido como uma lebre</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'O que fazer no terreno de morte?', o: ['Lutar', 'Fugir', 'Acampar', 'Negociar'], c: 0, e: 'Sem saída, a tropa luta com tudo.' },
          { t: 'mc', p: 'O que a serpente do Monte Ch’ang representa?', o: ['Um exército em que todas as partes se apoiam', 'Um animal venenoso', 'Um espião', 'Um terreno difícil'], c: 0, e: 'Cabeça e cauda respondem ao mesmo tempo.' },
          { t: 'vf', p: 'Inimigos no mesmo barco numa tempestade cooperam.', c: true, e: 'O perigo comum une até quem se odeia.' },
          { t: 'mc', p: 'Complete: tímido como uma donzela; depois, rápido como…', o: ['uma lebre', 'um rio', 'o fogo', 'uma serpente'], c: 0, e: 'Primeiro não se revele; depois não dê tempo ao inimigo.' },
          { t: 'mc', p: 'No território dispersivo, o problema é que os soldados…', o: ['Estão perto de casa e pensam em voltar', 'Estão longe demais', 'Não têm comida', 'Estão cercados'], c: 0, e: 'Por isso, não se luta nele.' }
        ] },
      { id: 'stz-5-2', titulo: 'Fogo e prudência',
        cartoes: [
          'Há <b>cinco ataques com fogo</b>: queimar as <b>tropas</b>, as <b>provisões</b>, os <b>equipamentos</b>, o <b>arsenal</b> e lançar <b>projéteis incendiados</b>. É preciso tempo seco e o vento certo.',
          'Se o fogo começa no campo inimigo e as tropas dele <b>ficam calmas</b>, espere: não ataque logo.',
          '<b>"Não convoque um exército por estar enfurecido."</b> A ira passa e vira alegria, mas um Estado destruído não se refaz e <b>os mortos não revivem</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual destes é um dos cinco ataques com fogo?', o: ['Queimar as provisões', 'Queimar os mapas do rei', 'Queimar a própria ponte', 'Queimar os tambores'], c: 0, e: 'Tropas, provisões, equipamentos, arsenal e projéteis incendiados.' },
          { t: 'vf', p: 'Se o fogo começa no campo inimigo e ele fica calmo, Sun Tzu manda atacar imediatamente.', c: false, e: 'A calma pode ser uma armadilha: espere.' },
          { t: 'mc', p: 'Por que não se deve ir à guerra por raiva?', o: ['A raiva passa, mas os mortos não revivem', 'Porque a raiva cansa', 'Porque o inimigo também tem raiva', 'Porque é contra a lei'], c: 0, e: 'Um Estado destruído não se restabelece.' },
          { t: 'mc', p: 'Quando o fogo funciona melhor?', o: ['Em tempo seco e com o vento certo', 'Na chuva', 'Em qualquer dia', 'No inverno úmido'], c: 0, e: 'Sun Tzu fala até das fases da lua ligadas aos ventos.' },
          { t: 'mc', p: 'Quando o general deve usar as tropas?', o: ['Só quando for do interesse do Estado e houver vantagem', 'Sempre que for insultado', 'Para ganhar fama', 'Quando o rei estiver irritado'], c: 0, e: '"Não lute se não estiver de fato em perigo."' }
        ] },
      { id: 'stz-5-3', titulo: 'Os cinco espiões',
        cartoes: [
          'Um exército de <b>100 mil</b> custa <b>mil peças de ouro por dia</b> e afeta <b>700 mil lares</b>. Economizar com espiões é falta de humanidade.',
          'A <b>previsão</b> não vem de espíritos, nem de deuses, nem de analogias: vem de <b>pessoas</b> que conhecem a situação do inimigo.',
          'Cinco espiões: <b>nativo</b>, <b>interno</b>, <b>duplo</b>, <b>dispensável</b> e <b>ativo</b>. Juntos, sem um saber do outro, formam a <b>"Divina Mistura"</b>. O mais importante é o <b>duplo</b>.'
        ],
        questoes: [
          { t: 'pares', p: 'Associe o espião à definição', pares: [['Nativo', 'Gente do povo inimigo'], ['Interno', 'Oficial do inimigo'], ['Duplo', 'Espião inimigo que passa a nos servir'], ['Dispensável', 'Leva informação falsa de propósito']], e: 'O quinto, o ativo, volta vivo com informações.' },
          { t: 'mc', p: 'De onde vem a previsão, para Sun Tzu?', o: ['De pessoas que conhecem o inimigo', 'Dos espíritos', 'Das estrelas', 'De batalhas antigas'], c: 0, e: 'Não se admite superstição nesse assunto.' },
          { t: 'mc', p: 'Qual espião é o mais importante?', o: ['O duplo', 'O nativo', 'O dispensável', 'O ativo'], c: 0, e: 'Por meio dele se recrutam os outros; deve ser tratado com a maior generosidade.' },
          { t: 'vf', p: 'Os cinco tipos de espiões trabalhando juntos, sem saber uns dos outros, formam a "Divina Mistura".', c: true, e: 'São um tesouro do soberano.' },
          { t: 'mc', p: 'Quantos lares um exército de 100 mil homens afeta?', o: ['700 mil', '100 mil', '10 mil', '1 milhão'], c: 0, e: 'Por isso vale gastar com informação para encurtar a guerra.' }
        ] },
      { id: 'stz-5-4', titulo: 'Sun Pin, o discípulo',
        cartoes: [
          '<b>Sun Pin</b>, descendente de Sun Tzu, foi traído pelo colega <b>P’ang Chüan</b>, que, com inveja, mandou cortar-lhe os pés. Fugiu para o Estado de <b>Ch’i</b>.',
          'Nas corridas de cavalos, ele mandou pôr o <b>pior</b> cavalo contra o <b>melhor</b> do rei, o melhor contra o segundo e o segundo contra o pior: perdeu uma e <b>ganhou duas</b>.',
          'Na guerra, fez acender <b>100 mil</b> fogueiras na primeira noite, <b>50 mil</b> na segunda e <b>30 mil</b> na terceira. P’ang Chüan achou que o exército desertava, avançou depressa e caiu na emboscada de <b>Ma Ling</b>.'
        ],
        questoes: [
          { t: 'mc', p: 'Como Sun Pin fez T’ien Chi ganhar as corridas?', o: ['Trocou a ordem: pior contra o melhor do rei', 'Comprou cavalos mais rápidos', 'Subornou os juízes', 'Correu ele mesmo'], c: 0, e: 'Perdeu a primeira, ganhou as outras duas.' },
          { t: 'ordem', p: 'Coloque as fogueiras em ordem, da primeira à terceira noite', itens: ['100 mil fogueiras', '50 mil fogueiras', '30 mil fogueiras'], e: 'O inimigo pensou que os soldados estavam desertando.' },
          { t: 'vf', p: 'A diminuição das fogueiras foi um logro para atrair P’ang Chüan.', c: true, e: 'Ele largou a infantaria pesada e correu para a emboscada.' },
          { t: 'mc', p: 'Para salvar o Estado de Chao, Sun Pin propôs…', o: ['Atacar a capital desprotegida do inimigo', 'Marchar direto para Chao', 'Fazer as pazes', 'Esperar o inverno'], c: 0, e: 'Golpeie o ponto desprotegido, e o inimigo terá de voltar.' },
          { t: 'mc', p: 'Que princípio de Sun Tzu as fogueiras ilustram?', o: ['Finja fraqueza para encorajar a arrogância do inimigo', 'Ataque as cidades primeiro', 'Lute sempre de dia', 'Nunca use o fogo'], c: 0, e: 'Toda guerra baseia-se no logro.' }
        ] }
    ] }
  ]
});

/* Onde cada lição está no livro (páginas da edição Madras, pelo índice) */
Object.assign(window.CURSOS.find(c => c.id === 'suntzu'), {
  capitulos: [['Prefácio', 9, 16, false], ['I · Planejamento bélico', 17, 26], ['II · Empreendendo a guerra', 27, 32], ['III · Vencer antes de lutar', 33, 38],
    ['IV · Disposições das tropas', 39, 44], ['V · Forças normais e extraordinárias', 45, 52], ['VI · Ação ofensiva', 53, 58], ['VII · Manobras estratégicas', 59, 68],
    ['VIII · Nove circunstâncias', 69, 72], ['IX · Marchas e topografia', 73, 82], ['X · Características do terreno', 83, 90], ['XI · Territórios de luta', 91, 100],
    ['XII · Recursos pirotécnicos', 101, 104], ['XIII · Agentes secretos', 105, 116]],
  trechos: {
    'stz-1-1': ['Prefácio', 9, 16], 'stz-1-2': ['Capítulo I', 17, 21], 'stz-1-3': ['Capítulos I e II', 19, 32],
    'stz-2-1': ['Capítulo III', 33, 35], 'stz-2-2': ['Capítulo III', 35, 38], 'stz-2-3': ['Capítulo IV', 39, 44],
    'stz-3-1': ['Capítulo V', 45, 52], 'stz-3-2': ['Capítulo VI', 53, 58],
    'stz-4-1': ['Capítulo VII', 59, 68], 'stz-4-2': ['Capítulo VIII', 69, 72], 'stz-4-3': ['Capítulo IX', 73, 82], 'stz-4-4': ['Capítulo X', 83, 90],
    'stz-5-1': ['Capítulo XI', 91, 100], 'stz-5-2': ['Capítulo XII', 101, 104], 'stz-5-3': ['Capítulo XIII', 105, 110], 'stz-5-4': ['Capítulo XIII · O discípulo de Sun Tzu', 111, 116]
  }
});
