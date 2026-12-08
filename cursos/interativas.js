/* Exercícios interativos extras.
   QEXTRA: perguntas acrescentadas ao FIM das lições (os índices das antigas não mudam).
     { t: 'ordem', p, itens: [na ordem certa], e }
     { t: 'lacuna', frase: 'texto com ___', o: [opções], c: índice certo, e }
     { t: 'pares', p, pares: [[a, b] ×4], e }
   CHECAGENS: um "teste rápido" dentro da aula, inserido depois da tela de índice `apos`. Não custa corações. */
window.QEXTRA = {
  'fil-1-1': [
    { t: 'lacuna', frase: 'Filosofia significa, ao pé da letra, amor à ___.', o: ['sabedoria', 'verdade', 'natureza', 'política'], c: 0, e: 'Philo (amor) + sophia (sabedoria).' },
    { t: 'pares', p: 'Associe cada ramo à sua pergunta', pares: [['Metafísica', 'O que existe?'], ['Epistemologia', 'O que posso saber?'], ['Ética', 'Como devo agir?'], ['Estética', 'O que é o belo?']], e: 'A lógica, o quinto ramo, pergunta como raciocinar bem.' }
  ],
  'fil-1-2': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Tales', 'Pitágoras', 'Parmênides', 'Demócrito'], e: 'Tales nasceu por volta de 624 a.C.; Demócrito, por volta de 460 a.C.' },
    { t: 'lacuna', frase: 'Para Heráclito, tudo ___.', o: ['flui', 'permanece', 'é água', 'é número'], c: 0, e: '"Ninguém se banha duas vezes no mesmo rio."' }
  ],
  'fil-1-3': [
    { t: 'ordem', p: 'Do mestre para o aluno', itens: ['Sócrates', 'Platão', 'Aristóteles', 'Alexandre, o Grande'], e: 'Sócrates ensinou Platão, que ensinou Aristóteles, tutor de Alexandre.' },
    { t: 'lacuna', frase: 'Na Alegoria da Caverna, os prisioneiros tomam as ___ por realidade.', o: ['sombras', 'estrelas', 'palavras', 'pedras'], c: 0, e: 'Só ao sair da caverna se vê o mundo real, iluminado pelo Sol.' }
  ],
  'bio-1-1': [
    { t: 'pares', p: 'Associe o cientista à descoberta', pares: [['Hooke', 'Nomeou as células'], ['Leeuwenhoek', 'Viu micróbios vivos'], ['Schwann', 'Células nos animais'], ['Virchow', 'Célula vem de célula']], e: 'Juntas, essas descobertas formaram a teoria celular.' },
    { t: 'lacuna', frase: 'A ___ é a unidade básica da vida.', o: ['célula', 'molécula', 'proteína', 'água'], c: 0, e: 'É o segundo postulado da teoria celular.' }
  ],
  'bio-1-2': [
    { t: 'ordem', p: 'Do menor para o maior', itens: ['Vírus', 'Bactéria', 'Hemácia', 'Óvulo humano'], e: 'Cerca de 0,1 µm, 2 µm, 7 µm e 100 µm.' },
    { t: 'pares', p: 'Associe os termos', pares: [['Procarionte', 'Sem núcleo'], ['Eucarionte', 'DNA no núcleo'], ['Nucleoide', 'Região do DNA bacteriano'], ['Micrômetro', 'Milésimo de milímetro']], e: 'Karyon quer dizer núcleo: pro = antes; eu = verdadeiro.' },
    { t: 'lacuna', frase: 'Fungos, plantas e animais são ___.', o: ['eucariontes', 'procariontes', 'vírus', 'arqueias'], c: 0, e: 'Todos têm células com núcleo.' }
  ],
  'bio-1-3': [
    { t: 'pares', p: 'Associe a organela à função', pares: [['Mitocôndria', 'Energia (ATP)'], ['Cloroplasto', 'Fotossíntese'], ['Ribossomo', 'Fabrica proteínas'], ['Lisossomo', 'Digestão celular']], e: 'Cada organela é um setor da "fábrica".' },
    { t: 'ordem', p: 'O caminho de uma proteína que sai da célula', itens: ['Ribossomo', 'Retículo endoplasmático', 'Complexo golgiense', 'Vesícula'], e: 'Montada, dobrada e transportada, empacotada e enviada.' },
    { t: 'lacuna', frase: 'A parede da célula vegetal é feita de ___.', o: ['celulose', 'quitina', 'queratina', 'cálcio'], c: 0, e: 'Quitina é o material da parede dos fungos.' }
  ],
  'fis-1-1': [
    { t: 'lacuna', frase: 'Para passar de m/s para km/h, ___ por 3,6.', o: ['multiplique', 'divida', 'some', 'subtraia'], c: 0, e: '10 m/s × 3,6 = 36 km/h.' },
    { t: 'pares', p: 'Associe a velocidade aproximada', pares: [['Pessoa caminhando', '1,4 m/s'], ['Usain Bolt (média)', '10,4 m/s'], ['Som no ar', '343 m/s'], ['Luz', '300 mil km/s']], e: 'A luz é cerca de 900 mil vezes mais rápida que o som.' }
  ],
  'fis-1-2': [
    { t: 'ordem', p: 'Em ordem histórica', itens: ['Aristóteles', 'Galileu', 'Newton', 'Apollo 15'], e: 'Séc. IV a.C., séc. XVII, 1687 e 1971.' },
    { t: 'lacuna', frase: 'Sem ar, um martelo e uma pena caem com a mesma ___.', o: ['aceleração', 'massa', 'forma', 'densidade'], c: 0, e: 'Foi o que David Scott mostrou na Lua.' }
  ],
  'fis-1-3': [
    { t: 'pares', p: 'Associe', pares: [['Inércia', '1ª lei'], ['F = m · a', '2ª lei'], ['Ação e reação', '3ª lei'], ['Newton (N)', 'Unidade de força']], e: 'As três leis foram publicadas nos Principia, em 1687.' },
    { t: 'lacuna', frase: 'Ação e reação não se anulam porque agem em corpos ___.', o: ['diferentes', 'iguais', 'parados', 'leves'], c: 0, e: 'Você empurra o chão; o chão empurra você.' }
  ],
  'mat-1-1': [
    { t: 'ordem', p: 'Do menor para o maior', itens: ['−3', '1/2', '√2', 'π'], e: '−3 < 0,5 < 1,41… < 3,14…' },
    { t: 'pares', p: 'Associe o símbolo ao conjunto', pares: [['ℕ', 'Naturais'], ['ℤ', 'Inteiros'], ['ℚ', 'Racionais'], ['ℝ', 'Reais']], e: 'ℚ vem de "quociente"; ℤ, do alemão Zahlen, "números".' },
    { t: 'lacuna', frase: '0,75 é igual à fração ___.', o: ['3/4', '7/5', '1/75', '75/10'], c: 0, e: '0,75 = 75/100 = 3/4.' }
  ],
  'mat-1-2': [
    { t: 'ordem', p: 'Da maior para a menor prioridade', itens: ['Parênteses', 'Potências e raízes', 'Multiplicações e divisões', 'Adições e subtrações'], e: 'Empates se resolvem da esquerda para a direita.' },
    { t: 'lacuna', frase: '12 ÷ 3 × 2 = ___', o: ['8', '2', '6', '24'], c: 0, e: 'Da esquerda para a direita: 12 ÷ 3 = 4; 4 × 2 = 8.' }
  ],
  'mat-1-3': [
    { t: 'pares', p: 'Associe a fração à porcentagem', pares: [['1/2', '50%'], ['1/4', '25%'], ['3/4', '75%'], ['1/5', '20%']], e: 'Porcentagem é fração com denominador 100.' },
    { t: 'lacuna', frase: 'Com 10% de desconto, um produto de R$ 50 sai por R$ ___.', o: ['45', '40', '49', '55'], c: 0, e: '50 × 0,90 = 45.' }
  ],
  'qui-1-1': [
    { t: 'pares', p: 'Associe a mudança de estado', pares: [['Fusão', 'Sólido → líquido'], ['Vaporização', 'Líquido → gás'], ['Condensação', 'Gás → líquido'], ['Sublimação', 'Sólido → gás']], e: 'A solidificação é o caminho líquido → sólido.' },
    { t: 'lacuna', frase: 'Na panela de pressão, a água ferve acima de ___ °C.', o: ['100', '50', '0', '10'], c: 0, e: 'A pressão maior eleva o ponto de ebulição, até uns 120 °C.' }
  ],
  'qui-1-2': [
    { t: 'pares', p: 'Associe', pares: [['Próton', 'Carga positiva'], ['Elétron', 'Carga negativa'], ['Nêutron', 'Sem carga'], ['Número atômico', 'Quantidade de prótons']], e: 'Prótons e nêutrons ficam no núcleo.' },
    { t: 'lacuna', frase: 'Um átomo com 11 prótons e 12 nêutrons tem número de massa ___.', o: ['23', '11', '12', '1'], c: 0, e: 'A = Z + n = 11 + 12 = 23. É o sódio.' }
  ],
  'qui-1-3': [
    { t: 'pares', p: 'Associe o símbolo ao elemento', pares: [['Au', 'Ouro'], ['Ag', 'Prata'], ['Fe', 'Ferro'], ['Pb', 'Chumbo']], e: 'Aurum, argentum, ferrum, plumbum.' },
    { t: 'lacuna', frase: 'As colunas da tabela periódica se chamam ___.', o: ['grupos', 'períodos', 'camadas', 'séries'], c: 0, e: 'As linhas são os períodos.' }
  ],
  'ast-1-1': [
    { t: 'ordem', p: 'Da camada mais interna para a mais externa', itens: ['Núcleo', 'Zona radiativa', 'Zona convectiva', 'Fotosfera'], e: 'A fotosfera é a "superfície" que vemos brilhar.' },
    { t: 'lacuna', frase: 'No núcleo do Sol, o hidrogênio se funde e forma ___.', o: ['hélio', 'oxigênio', 'carbono', 'ferro'], c: 0, e: 'É a fusão nuclear.' }
  ],
  'ast-1-2': [
    { t: 'ordem', p: 'Ordene a partir do Sol', itens: ['Marte', 'Júpiter', 'Saturno', 'Netuno'], e: 'Minha Velha Traga Meu Jantar: Sopa, Uva e Nozes.' },
    { t: 'pares', p: 'Associe o planeta à característica', pares: [['Júpiter', 'O maior'], ['Vênus', 'O mais quente'], ['Marte', 'Planeta vermelho'], ['Urano', 'Gira deitado']], e: 'Vênus é mais quente que Mercúrio por causa do efeito estufa.' },
    { t: 'lacuna', frase: 'Desde 2006, Plutão é classificado como planeta ___.', o: ['anão', 'gasoso', 'rochoso', 'gigante'], c: 0, e: 'Ele não "limpou" a vizinhança da sua órbita.' }
  ],
  'ast-1-3': [
    { t: 'ordem', p: 'Fases da Lua, a partir da nova', itens: ['Lua nova', 'Quarto crescente', 'Lua cheia', 'Quarto minguante'], e: 'O ciclo completo leva cerca de 29,5 dias.' },
    { t: 'pares', p: 'Associe', pares: [['Eclipse solar', 'Lua entre o Sol e a Terra'], ['Eclipse lunar', 'Terra entre o Sol e a Lua'], ['23,5°', 'Inclinação do eixo'], ['29,5 dias', 'Ciclo das fases']], e: 'Eclipse solar só na Lua nova; lunar, só na cheia.' },
    { t: 'lacuna', frase: 'As estações do ano existem por causa da ___ do eixo da Terra.', o: ['inclinação', 'velocidade', 'espessura', 'cor'], c: 0, e: 'Não é a distância ao Sol.' }
  ],
  'his-1-1': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Pedra lascada', 'Agricultura', 'Cidades sumérias', 'Escrita cuneiforme'], e: 'Mais de 2,5 milhões de anos atrás; c. 10.000 a.C.; c. 4000 a.C.; c. 3200 a.C.' },
    { t: 'pares', p: 'Associe', pares: [['Paleolítico', 'Pedra lascada'], ['Neolítico', 'Agricultura'], ['Mesopotâmia', 'Entre rios'], ['Cuneiforme', 'Marcas em cunha']], e: 'Paleo = antigo; neo = novo; lítico = pedra.' },
    { t: 'lacuna', frase: 'A escrita cuneiforme nasceu para registrar ___.', o: ['contas', 'poemas', 'mapas', 'músicas'], c: 0, e: 'Grãos, animais e impostos dos templos.' }
  ],
  'his-1-2': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Unificação do Egito', 'Grande Pirâmide', 'Decreto da Pedra de Roseta', 'Champollion decifra'], e: 'c. 3100 a.C., c. 2560 a.C., 196 a.C. e 1822.' },
    { t: 'lacuna', frase: 'Os egípcios chamavam sua terra de Kemet, a "terra ___".', o: ['negra', 'vermelha', 'dourada', 'sagrada'], c: 0, e: 'Por causa do lodo escuro deixado pelas cheias. O deserto era a terra vermelha.' }
  ],
  'his-1-3': [
    { t: 'ordem', p: 'As fases de Roma', itens: ['Monarquia', 'República', 'Império', 'Queda do Ocidente'], e: '753 a.C. (lenda), 509 a.C., 27 a.C. e 476.' },
    { t: 'pares', p: 'Associe', pares: [['Clístenes', 'Democracia em Atenas'], ['Esparta', 'Educação militar'], ['Augusto', 'Primeiro imperador'], ['Constantinopla', 'Capital bizantina']], e: 'Constantinopla resistiu até 1453.' },
    { t: 'lacuna', frase: 'Em Atenas, muitos cargos públicos eram preenchidos por ___.', o: ['sorteio', 'herança', 'concurso', 'compra'], c: 0, e: 'Os atenienses achavam o sorteio mais democrático que a eleição.' }
  ]
};

window.CHECAGENS = {
  'fil-1-1': { apos: 2, p: 'Qual destas é uma explicação do tipo lógos?', o: ['O trovão vem da ira de Zeus', 'O trovão tem uma causa natural que podemos investigar'], c: 1, e: 'O lógos busca razões que qualquer pessoa pode examinar.' },
  'fil-1-2': { apos: 1, p: 'Onde Tales procurava a origem de tudo?', o: ['Num elemento da natureza', 'Na vontade dos deuses'], c: 0, e: 'Para ele, a água. A novidade era buscar a resposta na própria natureza.' },
  'fil-1-3': { apos: 1, p: 'Na alegoria, o que representa sair da caverna?', o: ['O caminho até o conhecimento verdadeiro', 'A fuga para outra cidade'], c: 0, e: 'É a passagem das aparências para as ideias.' },
  'bio-1-1': { apos: 1, p: 'Digerir o almoço faz parte do…', o: ['metabolismo', 'processo de evolução'], c: 0, e: 'Metabolismo é o conjunto das reações químicas do organismo.' },
  'bio-1-2': { apos: 1, p: 'Uma bactéria tem núcleo?', o: ['Não: o DNA fica no nucleoide', 'Sim, como toda célula'], c: 0, e: 'Bactérias são procariontes.' },
  'bio-1-3': { apos: 1, p: 'Qual organela as plantas têm e os animais não?', o: ['Cloroplasto', 'Mitocôndria'], c: 0, e: 'Plantas têm as duas; animais, só a mitocôndria.' },
  'fis-1-1': { apos: 1, p: 'Um ciclista faz 30 km em 2 h. Qual a velocidade média?', o: ['15 km/h', '60 km/h'], c: 0, e: '30 ÷ 2 = 15 km/h.' },
  'fis-1-2': { apos: 1, p: 'Depois de 3 s de queda (g = 10 m/s²), a velocidade é…', o: ['30 m/s', '10 m/s'], c: 0, e: 'Ganha 10 m/s a cada segundo: 3 × 10 = 30.' },
  'fis-1-3': { apos: 1, p: 'Que força acelera 5 kg a 2 m/s²?', o: ['10 N', '7 N'], c: 0, e: 'F = m · a = 5 × 2 = 10 N.' },
  'mat-1-1': { apos: 2, p: 'O número 7 é racional?', o: ['Sim: 7 = 7/1', 'Não, ele é inteiro'], c: 0, e: 'Todo inteiro também é racional.' },
  'mat-1-2': { apos: 1, p: 'Quanto é 5 + 2 × 3?', o: ['11', '21'], c: 0, e: 'Primeiro 2 × 3 = 6; depois 5 + 6 = 11.' },
  'mat-1-3': { apos: 1, p: 'Quanto é 1/4 + 1/4?', o: ['1/2', '2/8'], c: 0, e: 'Mesmo denominador: some só os numeradores. 2/4 = 1/2.' },
  'qui-1-1': { apos: 1, p: 'O gelo derretendo é um exemplo de…', o: ['fusão', 'condensação'], c: 0, e: 'Sólido → líquido.' },
  'qui-1-2': { apos: 2, p: 'Quantos nêutrons tem um átomo com A = 14 e Z = 6?', o: ['8', '20'], c: 0, e: 'n = A − Z = 14 − 6 = 8. É o carbono-14.' },
  'qui-1-3': { apos: 1, p: 'Elementos da mesma coluna têm…', o: ['propriedades químicas parecidas', 'a mesma massa'], c: 0, e: 'Por isso as colunas também se chamam famílias.' },
  'ast-1-1': { apos: 0, p: 'Quantas Terras, lado a lado, cabem no diâmetro do Sol?', o: ['Cerca de 109', 'Cerca de 10'], c: 0, e: 'O Sol tem 1,4 milhão de km de diâmetro.' },
  'ast-1-2': { apos: 1, p: 'Por que Vênus é mais quente que Mercúrio?', o: ['Pelo efeito estufa da atmosfera densa', 'Porque fica mais perto do Sol'], c: 0, e: 'Mercúrio fica mais perto, mas quase não tem atmosfera para reter calor.' },
  'ast-1-3': { apos: 1, p: 'No começo de janeiro, a Terra está…', o: ['mais perto do Sol', 'mais longe do Sol'], c: 0, e: 'E mesmo assim é inverno no hemisfério norte.' },
  'his-1-1': { apos: 2, p: 'O que permitiu aos grupos humanos se fixarem num lugar?', o: ['A agricultura', 'O domínio do fogo'], c: 0, e: 'Com comida garantida, surgiram as aldeias.' },
  'his-1-2': { apos: 0, p: 'Por que as cheias do Nilo eram boas para os egípcios?', o: ['Deixavam um lodo fértil', 'Traziam ouro das montanhas'], c: 0, e: 'Sem elas, não haveria agricultura no deserto.' },
  'his-1-3': { apos: 1, p: 'Uma mulher ateniense podia votar na assembleia?', o: ['Não', 'Sim'], c: 0, e: 'Só votavam homens livres, filhos de pais atenienses.' }
};
