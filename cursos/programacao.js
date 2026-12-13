(window.CURSOS = window.CURSOS || []).push({
  id: 'programacao', nome: 'Programação', cor: '#3d5a80', icone: 'codigo',
  descricao: 'Lógica e Python do zero: variáveis, decisões, repetições, listas, funções, objetos, algoritmos e como o código chega à web.',
  unidades: [
    { titulo: 'Pensar como programador', licoes: [
      { id: 'prg-1-1', titulo: 'O que é um algoritmo',
        cartoes: [
          'Um <b>algoritmo</b> é uma sequência finita de passos bem definidos para resolver um problema. Uma receita de bolo é um algoritmo; um programa é um algoritmo escrito para o computador.',
          'O computador é rápido, mas <b>literal</b>: faz exatamente o que você manda, nem mais nem menos. Por isso cada passo precisa ser claro e sem ambiguidade.',
          'Todo programa segue o esquema <b>entrada → processamento → saída</b>. Ex.: recebe dois números (entrada), soma (processamento), mostra o resultado (saída).'
        ],
        questoes: [
          { t: 'mc', p: 'O que é um algoritmo?', o: ['Uma sequência finita de passos para resolver um problema', 'Um tipo de computador', 'Uma linguagem de programação', 'Um vírus'], c: 0, e: 'Algoritmos existem até fora do computador, como receitas e manuais.' },
          { t: 'vf', p: 'O computador consegue adivinhar o que o programador quis dizer.', c: false, e: 'Ele segue as instruções literalmente. Um passo ambíguo vira um erro.' },
          { t: 'ordem', p: 'Ordene as etapas de um programa', itens: ['Entrada', 'Processamento', 'Saída'], e: 'Recebe dados, trabalha neles e devolve um resultado.' },
          { t: 'mc', p: 'Num programa que calcula a média de notas, digitar as notas é…', o: ['entrada', 'saída', 'processamento', 'compilação'], c: 0, e: 'Os dados que chegam ao programa são a entrada.' },
          { t: 'pares', p: 'Associe a etapa ao exemplo (calculadora)', pares: [['Entrada', 'Digitar 2 e 3'], ['Processamento', 'Somar 2 + 3'], ['Saída', 'Mostrar 5 na tela'], ['Algoritmo', 'A sequência inteira de passos']], e: 'Todo programa, do mais simples ao mais complexo, segue esse fluxo.' }
        ] },
      { id: 'prg-1-2', titulo: 'Linguagens e programas',
        cartoes: [
          'O processador só entende <b>código de máquina</b>: zeros e uns. As <b>linguagens de programação</b> (Python, JavaScript, Java, C) permitem escrever instruções de um jeito legível para humanos.',
          'Um <b>compilador</b> traduz o programa inteiro para código de máquina antes de rodar (C, Rust, Go). Um <b>interpretador</b> lê e executa linha a linha (Python, por padrão).',
          'O texto que escrevemos é o <b>código-fonte</b>. Cada linguagem tem sua <b>sintaxe</b>: as regras de escrita. Um parêntese esquecido já basta para o programa não rodar.'
        ],
        questoes: [
          { t: 'mc', p: 'O que o processador entende diretamente?', o: ['Código de máquina (zeros e uns)', 'Python', 'Português', 'HTML'], c: 0, e: 'Todo o resto precisa ser traduzido.' },
          { t: 'mc', p: 'Qual é a diferença entre compilador e interpretador?', o: ['O compilador traduz tudo antes; o interpretador executa linha a linha', 'São a mesma coisa', 'O interpretador é um tipo de hardware', 'O compilador só funciona em celulares'], c: 0, e: 'C e Rust costumam ser compilados; Python é interpretado.' },
          { t: 'vf', p: 'Sintaxe são as regras de escrita de uma linguagem.', c: true, e: 'Como a gramática numa língua, mas sem tolerância a erros.' },
          { t: 'mc', p: 'Como se chama o texto do programa escrito pelo programador?', o: ['Código-fonte', 'Código binário', 'Sistema operacional', 'Hardware'], c: 0, e: 'É o "fonte" de onde o programa nasce.' },
          { t: 'pares', p: 'Associe', pares: [['Python', 'Linguagem interpretada'], ['C', 'Linguagem compilada'], ['Sintaxe', 'Regras de escrita'], ['Código de máquina', 'Zeros e uns']], e: 'Termos básicos de quem programa.' }
        ] },
      { id: 'prg-1-3', titulo: 'Bits e números binários',
        cartoes: [
          'O <b>bit</b> é a menor unidade de informação: 0 ou 1 (desligado ou ligado). Um <b>byte</b> tem 8 bits e pode representar 256 valores diferentes (2⁸).',
          'No sistema <b>binário</b>, cada posição vale o dobro da anterior: 1, 2, 4, 8, 16… O número 1011 em binário é 8 + 0 + 2 + 1 = <b>11</b>.',
          'Tudo no computador vira bits: letras (a tabela <b>ASCII</b> e o <b>Unicode</b> dão um número a cada caractere: "A" = 65), cores, sons e imagens. Um kilobyte são 1.000 bytes; um megabyte, um milhão.'
        ],
        questoes: [
          { t: 'mc', p: 'Quantos bits há num byte?', o: ['8', '2', '10', '16'], c: 0, e: '8 bits formam 1 byte.' },
          { t: 'mc', p: 'Quanto vale 1011 em binário, no sistema decimal?', o: ['11', '1011', '13', '7'], c: 0, e: '8 + 0 + 2 + 1 = 11.' },
          { t: 'mc', p: 'Quantos valores diferentes cabem num byte?', o: ['256', '8', '100', '1.024'], c: 0, e: '2 elevado a 8 = 256, de 0 a 255.' },
          { t: 'vf', p: 'Letras também são guardadas como números no computador.', c: true, e: 'Em ASCII e Unicode, "A" é 65 e "a" é 97.' },
          { t: 'pares', p: 'Associe o binário ao decimal', pares: [['1', '1'], ['10', '2'], ['100', '4'], ['111', '7']], e: 'Cada posição vale o dobro da anterior: 1, 2, 4…' }
        ] }
    ] },
    { titulo: 'Primeiros passos em Python', licoes: [
      { id: 'prg-2-1', titulo: 'Variáveis e tipos',
        cartoes: [
          'Uma <b>variável</b> é um nome que guarda um valor: <code>idade = 30</code>. O sinal <code>=</code> significa <b>atribuição</b> ("guarde 30 em idade"), não igualdade.',
          'Os tipos básicos: <b>int</b> (inteiro: 30), <b>float</b> (decimal: 1.75, com ponto), <b>str</b> (texto entre aspas: "Ana") e <b>bool</b> (lógico: True ou False).',
          'Nomes de variáveis não podem começar com número nem ter espaços. Em Python, usa-se <code>nome_completo</code> (snake_case). E maiúsculas importam: <code>Idade</code> e <code>idade</code> são variáveis diferentes.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é o tipo de 3.14 em Python?', o: ['float', 'int', 'str', 'bool'], c: 0, e: 'Número com casas decimais é float.' },
          { t: 'mc', p: 'Qual é o tipo de "42" (com aspas)?', o: ['str', 'int', 'float', 'bool'], c: 0, e: 'Entre aspas é texto, mesmo que pareça número.' },
          { t: 'vf', p: 'Em Python, "idade = 30" significa que idade é igual a 30, como numa equação.', c: false, e: 'É atribuição: guarda o valor 30 na variável idade.' },
          { t: 'mc', p: 'Qual nome de variável é válido?', o: ['nota_final', '2nota', 'nota final', 'nota-final'], c: 0, e: 'Não pode começar com número, ter espaço nem hífen.' },
          { t: 'pares', p: 'Associe o valor ao tipo', pares: [['30', 'int'], ['1.75', 'float'], ['"Ana"', 'str'], ['True', 'bool']], e: 'Os quatro tipos básicos do Python.' }
        ] },
      { id: 'prg-2-2', titulo: 'Operadores e expressões',
        cartoes: [
          'Aritméticos: <code>+ - * /</code>. Além deles: <code>//</code> divisão inteira (7 // 2 = 3), <code>%</code> resto (7 % 2 = 1) e <code>**</code> potência (2 ** 3 = 8).',
          'A <b>ordem</b> é a da matemática: primeiro potência, depois multiplicação e divisão, depois soma e subtração. <code>2 + 3 * 4</code> dá 14; <code>(2 + 3) * 4</code> dá 20.',
          'Comparações devolvem True ou False: <code>==</code> (igual), <code>!=</code> (diferente), <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. Cuidado: <code>=</code> atribui; <code>==</code> compara.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto é 7 % 2 em Python?', o: ['1', '3.5', '3', '0'], c: 0, e: '% é o resto da divisão: 7 = 2 × 3 + 1.' },
          { t: 'mc', p: 'Quanto é 2 + 3 * 4?', o: ['14', '20', '24', '9'], c: 0, e: 'A multiplicação vem antes: 2 + 12.' },
          { t: 'mc', p: 'Quanto é 2 ** 3?', o: ['8', '6', '5', '9'], c: 0, e: '** é potência: 2 × 2 × 2.' },
          { t: 'vf', p: '"x == 5" compara x com 5, e "x = 5" guarda 5 em x.', c: true, e: 'Confundir os dois é um dos erros mais comuns.' },
          { t: 'pares', p: 'Associe a expressão ao resultado', pares: [['7 // 2', '3'], ['7 % 2', '1'], ['7 / 2', '3.5'], ['5 != 5', 'False']], e: 'Divisão inteira, resto, divisão comum e comparação.' }
        ] },
      { id: 'prg-2-3', titulo: 'Entrada e saída',
        cartoes: [
          '<code>print()</code> mostra algo na tela: <code>print("Olá, mundo!")</code>. É a tradição: o primeiro programa em quase toda linguagem escreve "Olá, mundo".',
          '<code>input()</code> lê o que o usuário digita e devolve sempre um <b>texto</b>. Para fazer contas, converta: <code>idade = int(input("Idade: "))</code>.',
          'As <b>f-strings</b> misturam texto e variáveis: <code>print(f"Oi, {nome}! Você tem {idade} anos.")</code>. O <b>f</b> antes das aspas faz as chaves virarem valores.'
        ],
        questoes: [
          { t: 'mc', p: 'Que função mostra uma mensagem na tela?', o: ['print()', 'input()', 'int()', 'show()'], c: 0, e: 'print escreve; input lê.' },
          { t: 'mc', p: 'Que tipo de valor input() devolve?', o: ['Sempre texto (str)', 'Sempre número (int)', 'Depende do que for digitado', 'Sempre bool'], c: 0, e: 'Por isso é preciso converter com int() ou float().' },
          { t: 'mc', p: 'O que mostra print(f"{2 + 3} pontos")?', o: ['5 pontos', '2 + 3 pontos', '{2 + 3} pontos', 'Dá erro'], c: 0, e: 'Dentro das chaves de uma f-string, a expressão é calculada.' },
          { t: 'vf', p: '"10" + "5" em Python resulta em "105".', c: true, e: 'Somar textos os junta (concatena). Para 15, converta com int().' },
          { t: 'lacuna', frase: 'Para converter o texto "42" em número inteiro, use ___("42").', o: ['int', 'str', 'print', 'input'], c: 0, e: 'int() transforma texto em inteiro.' }
        ] }
    ] },
    { titulo: 'Decisões e repetições', licoes: [
      { id: 'prg-3-1', titulo: 'if, elif e else',
        cartoes: [
          'O <code>if</code> executa um bloco só se a condição for verdadeira. Em Python, o bloco é marcado pela <b>indentação</b> (os espaços no início da linha) e a condição termina com <b>dois-pontos</b>.',
          '<code>elif</code> testa outra condição se a anterior falhou; <code>else</code> pega todo o resto. Só <b>um</b> dos blocos é executado: o primeiro cuja condição for verdadeira.',
          'Condições se combinam com <code>and</code> (as duas verdadeiras), <code>or</code> (pelo menos uma) e <code>not</code> (inverte). Ex.: <code>if idade &gt;= 18 and tem_titulo:</code>.'
        ],
        questoes: [
          { t: 'mc', p: 'Como o Python sabe quais linhas pertencem ao if?', o: ['Pela indentação (recuo)', 'Pelas chaves { }', 'Pela cor do texto', 'Pelo ponto e vírgula'], c: 0, e: 'Em Python, o recuo faz parte da sintaxe.' },
          { t: 'mc', p: 'Se nota = 7, o que mostra: if nota >= 9: print("A") elif nota >= 6: print("B") else: print("C")?', o: ['B', 'A', 'C', 'B e C'], c: 0, e: '7 não é ≥ 9, mas é ≥ 6. Só um bloco roda.' },
          { t: 'mc', p: 'Quanto vale True and False?', o: ['False', 'True', 'Erro', 'None'], c: 0, e: 'and só é verdadeiro se os dois forem.' },
          { t: 'vf', p: 'True or False vale True.', c: true, e: 'or precisa de apenas um verdadeiro.' },
          { t: 'pares', p: 'Associe', pares: [['and', 'Os dois verdadeiros'], ['or', 'Pelo menos um verdadeiro'], ['not', 'Inverte o valor'], ['else', 'Quando nada antes deu certo']], e: 'Os operadores lógicos e o else.' }
        ] },
      { id: 'prg-3-2', titulo: 'Repetição com while',
        cartoes: [
          'O <code>while</code> repete um bloco <b>enquanto</b> a condição for verdadeira. A cada volta (iteração), a condição é testada de novo.',
          'Algo dentro do laço precisa mudar a condição; senão ele nunca termina: é o <b>laço infinito</b>. Ex.: esquecer o <code>contador += 1</code>.',
          '<code>break</code> sai do laço na hora; <code>continue</code> pula para a próxima volta. O while é ideal quando não se sabe quantas repetições haverá, como "repita até o usuário acertar a senha".'
        ],
        questoes: [
          { t: 'mc', p: 'Quando o while para de repetir?', o: ['Quando a condição fica falsa', 'Depois de 10 voltas', 'Nunca', 'Quando aparece um print'], c: 0, e: 'Enquanto for verdadeira, ele repete.' },
          { t: 'mc', p: 'O que causa um laço infinito?', o: ['A condição nunca se tornar falsa', 'Usar print dentro do laço', 'Usar números grandes', 'Usar o break'], c: 0, e: 'Geralmente falta atualizar a variável da condição.' },
          { t: 'mc', p: 'O que faz o break?', o: ['Sai do laço imediatamente', 'Pula para a próxima volta', 'Reinicia o programa', 'Pausa por um segundo'], c: 0, e: 'continue é que pula para a próxima volta.' },
          { t: 'mc', p: 'i = 0; while i < 3: i += 1. Quantas voltas o laço dá?', o: ['3', '2', '4', 'Infinitas'], c: 0, e: 'i vale 0, 1, 2 dentro do laço; quando chega a 3, para.' },
          { t: 'vf', p: 'O while é útil quando não se sabe de antemão quantas repetições serão necessárias.', c: true, e: 'Ex.: pedir a senha até o usuário acertar.' }
        ] },
      { id: 'prg-3-3', titulo: 'Repetição com for',
        cartoes: [
          'O <code>for</code> percorre os itens de uma sequência, um por vez: <code>for fruta in frutas:</code>. É o laço mais usado em Python.',
          '<code>range()</code> gera sequências de números: <code>range(5)</code> dá 0, 1, 2, 3, 4 (para <b>antes</b> do 5). <code>range(1, 6)</code> dá de 1 a 5; <code>range(0, 10, 2)</code> vai de 2 em 2.',
          'Um padrão clássico é o <b>acumulador</b>: <code>total = 0</code> antes do laço e <code>total += n</code> dentro dele, para somar todos os itens.'
        ],
        questoes: [
          { t: 'mc', p: 'Quais números range(5) gera?', o: ['0, 1, 2, 3, 4', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4, 5', '5'], c: 0, e: 'Começa em 0 e para antes do 5.' },
          { t: 'mc', p: 'Quais números range(1, 4) gera?', o: ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3', '4'], c: 0, e: 'Começa no 1 e para antes do 4.' },
          { t: 'mc', p: 'Quanto vale total depois de: total = 0; for n in [2, 3, 5]: total += n?', o: ['10', '5', '0', '235'], c: 0, e: '0 + 2 + 3 + 5.' },
          { t: 'vf', p: 'range(0, 10, 2) gera 0, 2, 4, 6, 8.', c: true, e: 'O terceiro número é o passo.' },
          { t: 'pares', p: 'Associe a chamada ao resultado', pares: [['range(3)', '0, 1, 2'], ['range(2, 5)', '2, 3, 4'], ['range(0, 7, 3)', '0, 3, 6'], ['range(5, 0, -1)', '5, 4, 3, 2, 1']], e: 'Início, fim (sem incluir) e passo.' }
        ] }
    ] },
    { titulo: 'Organizando dados', licoes: [
      { id: 'prg-4-1', titulo: 'Listas',
        cartoes: [
          'Uma <b>lista</b> guarda vários valores em ordem: <code>notas = [7, 9, 5]</code>. Cada item tem um <b>índice</b>, e a contagem começa no <b>zero</b>: <code>notas[0]</code> é 7.',
          'Índices negativos contam do fim: <code>notas[-1]</code> é o último. <code>len(notas)</code> dá o tamanho (3). Acessar <code>notas[3]</code> causa <b>IndexError</b>.',
          'Listas mudam: <code>append(x)</code> põe no fim, <code>remove(x)</code> tira, <code>sort()</code> ordena. <code>notas[1:3]</code> é uma <b>fatia</b>: os itens de índice 1 e 2.'
        ],
        questoes: [
          { t: 'mc', p: 'Se cores = ["azul", "verde", "rosa"], quanto vale cores[1]?', o: ['"verde"', '"azul"', '"rosa"', 'Erro'], c: 0, e: 'O índice começa em 0: azul é 0, verde é 1.' },
          { t: 'mc', p: 'Quanto vale cores[-1]?', o: ['"rosa"', '"azul"', '"verde"', 'Erro'], c: 0, e: '-1 é o último item.' },
          { t: 'mc', p: 'Que método adiciona um item ao fim da lista?', o: ['append()', 'add()', 'push()', 'insert_end()'], c: 0, e: 'push() é do JavaScript; em Python é append().' },
          { t: 'vf', p: 'Em Python, o primeiro item de uma lista tem índice 1.', c: false, e: 'Tem índice 0.' },
          { t: 'pares', p: 'Com x = [4, 8, 15, 16], associe', pares: [['len(x)', '4'], ['x[0]', '4 (o primeiro)'], ['x[-1]', '16'], ['x[1:3]', '[8, 15]']], e: 'Tamanho, primeiro, último e fatia.' }
        ] },
      { id: 'prg-4-2', titulo: 'Dicionários',
        cartoes: [
          'O <b>dicionário</b> guarda pares <b>chave: valor</b>: <code>aluno = {"nome": "Ana", "idade": 15}</code>. Em vez de índice numérico, você busca pela chave: <code>aluno["nome"]</code>.',
          'Para adicionar ou mudar: <code>aluno["nota"] = 9</code>. Para testar se a chave existe: <code>"nota" in aluno</code>. Buscar chave inexistente dá <b>KeyError</b>; <code>aluno.get("x")</code> devolve None em vez de erro.',
          'Percorra com <code>for chave, valor in aluno.items():</code>. Dicionários são ótimos para fichas, contagens e configurações, e se parecem com o formato <b>JSON</b>, usado na web.'
        ],
        questoes: [
          { t: 'mc', p: 'Com p = {"nome": "Leo", "idade": 20}, quanto vale p["idade"]?', o: ['20', '"Leo"', '1', 'Erro'], c: 0, e: 'Busca pela chave "idade".' },
          { t: 'mc', p: 'O que acontece em p["altura"] se essa chave não existe?', o: ['KeyError', 'Devolve 0', 'Cria a chave vazia', 'Devolve "altura"'], c: 0, e: 'Use p.get("altura") para receber None em vez do erro.' },
          { t: 'mc', p: 'Como adicionar a chave "cidade" ao dicionário p?', o: ['p["cidade"] = "Recife"', 'p.append("cidade")', 'p + "cidade"', 'add(p, "cidade")'], c: 0, e: 'Atribua a uma chave nova.' },
          { t: 'vf', p: 'Em um dicionário, buscamos os valores pela chave, e não pela posição.', c: true, e: 'É como procurar uma palavra no dicionário de verdade.' },
          { t: 'pares', p: 'Associe', pares: [['Lista', '[1, 2, 3]'], ['Dicionário', '{"a": 1}'], ['Texto', '"abc"'], ['Booleano', 'False']], e: 'Colchetes para listas, chaves para dicionários.' }
        ] },
      { id: 'prg-4-3', titulo: 'Trabalhando com textos',
        cartoes: [
          'Uma string é uma sequência de caracteres e funciona como lista: <code>"Python"[0]</code> é "P", <code>len("Python")</code> é 6 e <code>"Python"[0:3]</code> é "Pyt".',
          'Métodos úteis: <code>upper()</code> (maiúsculas), <code>lower()</code> (minúsculas), <code>strip()</code> (tira espaços das pontas), <code>replace("a", "o")</code> e <code>split()</code>, que quebra o texto numa lista de palavras.',
          'Strings são <b>imutáveis</b>: os métodos devolvem um texto novo. <code>nome.upper()</code> não muda <code>nome</code>; é preciso fazer <code>nome = nome.upper()</code>.'
        ],
        questoes: [
          { t: 'mc', p: 'Quanto vale len("casa")?', o: ['4', '3', '5', '1'], c: 0, e: 'Quatro caracteres.' },
          { t: 'mc', p: 'O que devolve "ola".upper()?', o: ['"OLA"', '"ola"', '"Ola"', 'Erro'], c: 0, e: 'upper() põe tudo em maiúsculas.' },
          { t: 'mc', p: 'O que devolve "a b c".split()?', o: ['["a", "b", "c"]', '"abc"', '["a b c"]', '3'], c: 0, e: 'split() quebra nos espaços.' },
          { t: 'vf', p: 'Depois de nome.upper(), a variável nome passa a estar em maiúsculas.', c: false, e: 'Strings são imutáveis: é preciso guardar o resultado.' },
          { t: 'pares', p: 'Com s = "  Oi  ", associe', pares: [['s.strip()', '"Oi"'], ['s.lower()', '"  oi  "'], ['len(s)', '6'], ['s.replace("O", "A")', '"  Ai  "']], e: 'Cada método devolve um resultado novo.' }
        ] }
    ] },
    { titulo: 'Funções e erros', licoes: [
      { id: 'prg-5-1', titulo: 'Funções',
        cartoes: [
          'Uma <b>função</b> é um bloco de código com nome, que pode ser reutilizado: <code>def dobro(n):</code> define; <code>dobro(4)</code> chama. Evita repetir código.',
          'Os <b>parâmetros</b> são as entradas da função (n); os <b>argumentos</b> são os valores passados na chamada (4). O <code>return</code> devolve um resultado e encerra a função.',
          'Sem <code>return</code>, a função devolve <b>None</b>. Mostrar com print não é devolver: <code>print</code> só exibe; <code>return</code> entrega o valor para quem chamou usar.'
        ],
        questoes: [
          { t: 'mc', p: 'Que palavra define uma função em Python?', o: ['def', 'function', 'func', 'define'], c: 0, e: 'function é do JavaScript.' },
          { t: 'mc', p: 'def soma(a, b): return a + b. Quanto vale soma(2, 5)?', o: ['7', '25', 'None', 'Erro'], c: 0, e: 'Devolve 2 + 5.' },
          { t: 'mc', p: 'O que uma função devolve se não tiver return?', o: ['None', '0', 'Um erro', 'O último print'], c: 0, e: 'None representa "nenhum valor".' },
          { t: 'vf', p: 'print e return fazem a mesma coisa.', c: false, e: 'print mostra na tela; return entrega o valor ao programa.' },
          { t: 'pares', p: 'Em def area(l): return l * l, depois area(3), associe', pares: [['def', 'Define a função'], ['l', 'Parâmetro'], ['3', 'Argumento'], ['return', 'Devolve o resultado']], e: 'As peças de uma função.' }
        ] },
      { id: 'prg-5-2', titulo: 'Escopo e módulos',
        cartoes: [
          'Variáveis criadas dentro de uma função são <b>locais</b>: só existem lá dentro e somem quando a função termina. As criadas fora são <b>globais</b>.',
          '<b>Módulos</b> são arquivos com código pronto. <code>import math</code> traz o módulo; <code>math.sqrt(16)</code> usa a função raiz quadrada. <code>from random import randint</code> traz só uma função.',
          'A <b>biblioteca padrão</b> do Python já vem com módulos para datas, sorteios, arquivos e internet. E o <b>pip</b> instala bibliotecas da comunidade, como pandas e requests.'
        ],
        questoes: [
          { t: 'mc', p: 'Uma variável criada dentro de uma função é…', o: ['local', 'global', 'permanente', 'pública'], c: 0, e: 'Só existe dentro da função.' },
          { t: 'mc', p: 'Como usar a raiz quadrada do módulo math?', o: ['import math e depois math.sqrt(16)', 'sqrt(16) sem nada', 'math(16)', 'include math'], c: 0, e: 'Importe e chame com o nome do módulo antes.' },
          { t: 'mc', p: 'Para que serve o pip?', o: ['Instalar bibliotecas externas', 'Executar laços', 'Criar variáveis', 'Corrigir erros sozinho'], c: 0, e: 'Ex.: pip install requests.' },
          { t: 'vf', p: '"from random import randint" permite chamar randint diretamente.', c: true, e: 'Sem precisar escrever random.randint.' },
          { t: 'pares', p: 'Associe o módulo à utilidade', pares: [['math', 'Funções matemáticas'], ['random', 'Sorteios'], ['datetime', 'Datas e horas'], ['pip', 'Instala bibliotecas']], e: 'Pilhas incluídas: o Python já vem com muita coisa.' }
        ] },
      { id: 'prg-5-3', titulo: 'Erros e depuração',
        cartoes: [
          'Há três famílias de erros: de <b>sintaxe</b> (o código está mal escrito e nem roda), de <b>execução</b> (roda, mas quebra no meio) e de <b>lógica</b> (roda até o fim, mas dá a resposta errada).',
          'Erros comuns de execução: <b>NameError</b> (nome não existe), <b>TypeError</b> (tipos incompatíveis, como "a" + 1), <b>ZeroDivisionError</b>, <b>IndexError</b>. Leia a mensagem: ela diz a linha e o motivo.',
          '<code>try</code>/<code>except</code> trata erros previstos sem derrubar o programa. <b>Depurar</b> (debug) é achar o erro: com prints, testes e o <b>depurador</b>, que executa passo a passo.'
        ],
        questoes: [
          { t: 'mc', p: 'Que erro dá "idade" + 5?', o: ['TypeError', 'NameError', 'SyntaxError', 'Nenhum'], c: 0, e: 'Não se soma texto com número.' },
          { t: 'mc', p: 'Um programa roda sem quebrar, mas calcula a média errado. É um erro de…', o: ['lógica', 'sintaxe', 'execução', 'hardware'], c: 0, e: 'O computador fez exatamente o que foi mandado, e o mandado estava errado.' },
          { t: 'mc', p: 'Para que serve try/except?', o: ['Tratar um erro sem derrubar o programa', 'Repetir um bloco', 'Definir funções', 'Importar módulos'], c: 0, e: 'Ex.: avisar "digite um número" em vez de quebrar.' },
          { t: 'vf', p: 'Usar uma variável que não foi criada causa NameError.', c: true, e: 'Muitas vezes é um erro de digitação no nome.' },
          { t: 'pares', p: 'Associe o erro à causa', pares: [['SyntaxError', 'Código mal escrito'], ['ZeroDivisionError', 'Divisão por zero'], ['IndexError', 'Índice fora da lista'], ['KeyError', 'Chave inexistente']], e: 'O nome do erro já é meia pista.' }
        ] }
    ] },
    { titulo: 'Além do básico', licoes: [
      { id: 'prg-6-1', titulo: 'Objetos e classes',
        cartoes: [
          'Na <b>programação orientada a objetos</b>, a <b>classe</b> é o molde e o <b>objeto</b> é a coisa feita com ele. A classe Carro descreve carros; meu_carro é um carro específico.',
          'Objetos têm <b>atributos</b> (dados: cor, velocidade) e <b>métodos</b> (ações: acelerar, frear). Em Python, o método especial <code>__init__</code> monta o objeto, e <code>self</code> é o próprio objeto.',
          'A <b>herança</b> deixa uma classe aproveitar outra: Moto herda de Veiculo e acrescenta o que é só dela. Em Python, tudo é objeto: até "texto".upper() é um método de um objeto str.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual é a relação entre classe e objeto?', o: ['A classe é o molde; o objeto é feito a partir dela', 'São a mesma coisa', 'O objeto é o molde da classe', 'Classes só existem em Java'], c: 0, e: 'Como a planta de uma casa e a casa construída.' },
          { t: 'mc', p: 'Num objeto Cachorro, "latir()" é…', o: ['um método', 'um atributo', 'uma classe', 'um módulo'], c: 0, e: 'Ações são métodos; dados, como raça, são atributos.' },
          { t: 'mc', p: 'Para que serve __init__ numa classe Python?', o: ['Montar o objeto quando ele é criado', 'Apagar o objeto', 'Importar a classe', 'Imprimir o objeto'], c: 0, e: 'É chamado automaticamente ao criar o objeto.' },
          { t: 'vf', p: 'Herança permite que uma classe reaproveite atributos e métodos de outra.', c: true, e: 'Evita repetir código comum.' },
          { t: 'pares', p: 'Associe', pares: [['Classe', 'Molde'], ['Objeto', 'Instância concreta'], ['Atributo', 'Dado do objeto'], ['Método', 'Ação do objeto']], e: 'O vocabulário da orientação a objetos.' }
        ] },
      { id: 'prg-6-2', titulo: 'Busca, ordenação e eficiência',
        cartoes: [
          'A <b>busca linear</b> olha item por item: numa lista de 1 milhão, pode levar 1 milhão de passos. A <b>busca binária</b>, em lista <b>ordenada</b>, abre no meio e descarta metade a cada passo: cerca de 20 passos.',
          'Algoritmos de <b>ordenação</b> organizam listas: o <b>bubble sort</b> troca vizinhos fora de ordem (simples, mas lento); o <b>merge sort</b> divide, ordena as partes e junta (bem mais rápido).',
          'A notação <b>Big O</b> mede como o tempo cresce com o tamanho da entrada: <b>O(n)</b> cresce junto (linear), <b>O(log n)</b> quase não cresce (binária), <b>O(n²)</b> explode (bubble sort).'
        ],
        questoes: [
          { t: 'mc', p: 'Qual exigência a busca binária tem?', o: ['A lista precisa estar ordenada', 'A lista precisa ser pequena', 'Só funciona com textos', 'Nenhuma'], c: 0, e: 'Ela decide para que lado ir comparando com o meio.' },
          { t: 'mc', p: 'Quantos passos, no máximo, a busca binária leva numa lista de 1 milhão?', o: ['Cerca de 20', 'Cerca de 500 mil', '1 milhão', 'Cerca de 1.000'], c: 0, e: '2²⁰ ≈ 1 milhão: cada passo corta metade.' },
          { t: 'mc', p: 'Qual complexidade cresce mais rápido quando a entrada aumenta?', o: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'], c: 0, e: 'Dobre a entrada e o tempo quadruplica.' },
          { t: 'vf', p: 'O bubble sort é um dos algoritmos de ordenação mais rápidos.', c: false, e: 'É didático, mas O(n²). Merge sort é O(n log n).' },
          { t: 'pares', p: 'Associe o algoritmo à complexidade', pares: [['Busca linear', 'O(n)'], ['Busca binária', 'O(log n)'], ['Bubble sort', 'O(n²)'], ['Merge sort', 'O(n log n)']], e: 'Big O compara algoritmos sem depender da máquina.' }
        ] },
      { id: 'prg-6-3', titulo: 'Do código ao mundo',
        cartoes: [
          'Na web, o navegador recebe <b>HTML</b> (estrutura), <b>CSS</b> (aparência) e <b>JavaScript</b> (comportamento). O <b>front-end</b> roda no navegador; o <b>back-end</b> roda no servidor, com Python, Node, Java…',
          'Dados ficam em <b>bancos de dados</b>; a linguagem <b>SQL</b> consulta tabelas: <code>SELECT nome FROM alunos WHERE nota &gt; 7</code>. Programas conversam por <b>APIs</b>, trocando dados em JSON.',
          'O <b>Git</b> guarda o histórico do código em <b>commits</b>, e o GitHub o compartilha. Hoje, assistentes de <b>IA</b> ajudam a escrever código, mas entender lógica continua essencial para revisar o que eles fazem.'
        ],
        questoes: [
          { t: 'mc', p: 'Qual linguagem define a estrutura de uma página web?', o: ['HTML', 'CSS', 'SQL', 'Python'], c: 0, e: 'CSS cuida da aparência; JavaScript, do comportamento.' },
          { t: 'mc', p: 'Para que serve o SQL?', o: ['Consultar e alterar bancos de dados', 'Desenhar páginas', 'Controlar versões', 'Compilar programas'], c: 0, e: 'SELECT, INSERT, UPDATE, DELETE.' },
          { t: 'mc', p: 'O que é um commit no Git?', o: ['Um registro salvo de mudanças no código', 'Um tipo de erro', 'Uma linguagem', 'Um servidor'], c: 0, e: 'O histórico de commits permite voltar no tempo.' },
          { t: 'vf', p: 'O front-end roda no navegador do usuário.', c: true, e: 'O back-end roda no servidor.' },
          { t: 'pares', p: 'Associe a tecnologia ao papel', pares: [['HTML', 'Estrutura da página'], ['CSS', 'Aparência'], ['JavaScript', 'Interatividade'], ['SQL', 'Banco de dados']], e: 'As peças básicas da web.' }
        ] }
    ] }
  ]
});
