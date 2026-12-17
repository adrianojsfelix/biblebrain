# BibleBrain: biblioteca de conhecimentos gamificada

Uma biblioteca pessoal de cursos no estilo de um app de idiomas: cada matéria é um livro na estante, e cada livro abre uma trilha de lições curtas.

**Matérias:** Filosofia, Biologia, Física, Matemática, Química, Astronomia, História, Português, Programação e Eletricista: 62 unidades, 186 lições e 930 questões, do básico ao século XX (física e história têm 7 unidades; as outras, 6). Português vai da fonética e da acentuação à crase, à pontuação, à redação do Enem e à literatura brasileira, do Quinhentismo ao Modernismo. Programação ensina lógica e Python do zero (variáveis, decisões, laços, listas, dicionários, funções, erros, objetos, busca e Big O) e termina mostrando como funcionam web, bancos de dados e Git, com trechos de código em destaque nas aulas. Eletricista vai da Lei de Ohm e da potência à segurança (choque, NR-10, aterramento e DR), fios e ferramentas, quadro, tomadas e interruptores, projeto residencial pela NBR 5410, motores, energia solar e diagnóstico de defeitos. É conteúdo educativo: não substitui curso de formação nem profissional habilitado.

**Livros:** uma aba própria para conhecimentos específicos, em que cada livro vira um curso só dele. Já estão lá *As Seis Lições*, de Ludwig von Mises (6 partes, 13 lições), e *A Arte da Guerra*, de Sun Tzu (5 partes, 16 lições), com aulas ilustradas, perguntas, provas e jogos.

## Como usar

Abra `index.html` no navegador (funciona direto do arquivo, sem instalar nada). O progresso fica salvo no navegador.

## Como funciona a gamificação

| Elemento | Regra |
|---|---|
| XP | 10 por questão + 20 ao concluir + 10 se não errar nada (revisão vale metade) |
| Corações | 5 no máximo; cada erro custa 1; volta 1 a cada 20 min; revisar uma lição concluída dá +1 |
| Estrelas | 3 sem erros, 2 com até 2 erros, 1 com mais |
| Sequência | Dias seguidos com pelo menos uma lição concluída |
| Meta diária | 30 XP por dia |
| Nível | Sobe conforme o XP total (40, 160, 360, 640 XP…) |
| Prova da unidade | Ao fim de cada unidade: 10 perguntas sorteadas das lições dela. Acertar 8 coroa a unidade (80 XP, 100 sem erros). Não gasta corações |
| Revisão espaçada | Cada lição concluída volta para revisão em 1, 3, 7, 16 e 35 dias. Revisar sem erro empurra a próxima data; errar a traz para mais perto. A tela inicial lista o que vence hoje |
| Combo | Acertos seguidos numa sessão. A partir de 3 aparece o selo "N seguidas!"; o maior combo rende +5 XP (3 ou mais) ou +10 XP (5 ou mais) |
| Missões do dia | 3 missões sorteadas pela data (ex.: 2 lições, lição sem erro, 5 seguidas, 60 XP, uma partida no Arcade). Cada uma vale 15 XP; as três abrem o baú: +30 XP e +1 coração |
| Arcade | **Relâmpago**: 60 s para acertar o máximo de perguntas das lições estudadas; errar tira 2 s e manda a pergunta ao caderno de erros (até 60 XP). **Memória**: 6 pares de conceitos virados; 3 estrelas em até 9 jogadas (20 a 30 XP). Recordes ficam salvos |
| Conquistas | 19 medalhas (primeira lição, lição perfeita, 3 e 7 dias, 100/500/2.000 XP, 3 matérias, unidade completa, treino, todas as matérias, 30 estrelas, primeira coroa, revisão de 16 dias, matéria toda coroada, 15 pontos no Relâmpago, Memória em até 8 jogadas, baú das missões, livro inteiro concluído) |
| Caderno de erros | Toda pergunta errada é guardada; o **Treino de revisão** a traz de volta até você acertar (não gasta corações e devolve 1) |
| Calendário | Grade das últimas 12 semanas com o XP de cada dia |

Uma questão errada volta para o fim da fila: a lição só termina quando todas forem respondidas certo. Ao errar, o botão **Rever a aula** abre as telas da lição ali mesmo.

### Didática

- **Teste rápido dentro da aula**: no meio das telas, uma pergunta de duas opções confere se a ideia principal ficou (não custa corações; só se avança respondendo).
- **Tipos de exercício**: múltipla escolha, verdadeiro ou falso, associar pares, **coloque em ordem** (tocar os itens na sequência certa) e **complete a frase**.

## Recursos quando aberto no Claude

Publicada como artefato do Claude, a página ganha três extras (fora dele, simplesmente não aparecem):

- **Tutor com IA**: botão "Explicar melhor" depois de cada resposta, e "Desafio com IA", que cria 5 perguntas novas sobre uma lição já concluída.
- **Ouvir**: lê em voz alta os cartões e o guia da unidade.
- **Sincronização**: o progresso fica na sua conta e aparece em qualquer aparelho. Fora do Claude, use Ajustes → Cópia de segurança.

### Aulas ilustradas

Antes das perguntas, cada lição abre com uma **aula**: telas curtas com título, ilustração, explicação e caixas de destaque (Exemplo, Curiosidade, Cuidado, Pense nisso, Para lembrar). As ilustrações são desenhos em SVG que seguem a cor da matéria e funcionam no tema claro e no escuro.

Hoje **todas as 186 lições** das 10 matérias têm aula completa, com **355 ilustrações**, um teste rápido no meio, um minijogo no fim e dois exercícios interativos extras depois das perguntas.

### Minijogos

A última tela de cada aula é um **minijogo** para fixar o conteúdo antes das perguntas. Ele não gasta corações; se você fechar sem erros, ganha +5 XP. São três tipos:

- **Classifique**: aparece um item por vez e você toca no grupo certo (oxítona, paroxítona ou proparoxítona; sujeito ou predicado; metáfora, hipérbole ou prosopopeia).
- **Caça ao erro**: uma frase com uma palavra errada; você toca nela e vê a correção explicada. É ideal para ortografia, concordância, regência e crase.
- **Memória**: cartas viradas para juntar em pares. Toda lição sem jogo próprio ganha uma memória montada com os pares, ou com as perguntas curtas, da própria lição.

No Guia da unidade, o minijogo aparece já com o gabarito.

Cada unidade tem um **Guia** no cabeçalho da trilha, com as aulas da unidade inteiras para reler. Na página do curso, a barra de unidades no topo leva direto a cada uma e mostra as coroas.

## A aba Livros

Cada livro mostra **onde está o conteúdo no livro de verdade**. Na trilha, cada lição traz o capítulo e as páginas (ex.: "Cap. III · pp. 45–48"), e o cabeçalho de cada unidade mostra o intervalo de páginas. Dentro da aula aparece "No livro: Capítulo III · pp. 45–48". No topo do curso há um painel de leitura com a **porcentagem do livro estudada**, as páginas de texto já cobertas, os capítulos completos (verde), em andamento (meio preenchido) e por fazer, e o número de páginas do livro. A estante de livros e a tela de fim de lição também mostram esse avanço. *As Seis Lições* usa a paginação da 7ª edição brasileira (108 páginas); *A Arte da Guerra*, as páginas do índice da edição Madras.

Para um livro novo, os dados ficam no fim do arquivo do livro: `capitulos: [[nome, pág. inicial, pág. final]]`, `trechos: { idDaLição: [capítulo, pág. inicial, pág. final] }` e, se quiser, `paginas` (total).

Na tela inicial, as abas **Matérias** e **Livros** separam as duas estantes. Cada livro aparece como uma capa, com autor, progresso e o botão para continuar. Por dentro, funciona igual a uma matéria: trilha por capítulos, aula ilustrada antes das perguntas, teste rápido, prova que coroa cada parte, revisão espaçada, treino e Arcade.

| Livro | Partes | Lições | Ilustrações |
|---|---|---|---|
| As Seis Lições (Mises) | 6, uma por palestra | 13 | 24 |
| A Arte da Guerra (Sun Tzu) | 5, cobrindo os 13 capítulos e a história de Sun Pin | 16 | 26 |

**Para estudar outro livro:** mande o PDF ao Claude e peça a área de estudo dele. Um livro novo é só mais um par de arquivos em `livros/`: o curso, com `tipo: 'livro'` e `autor`, e as aulas, carregados no `index.html` antes do `app.js`.

```js
(window.CURSOS = window.CURSOS || []).push({
  id: 'mises', tipo: 'livro', nome: 'As Seis Lições', autor: 'Ludwig von Mises', cor: '#2f7a55', icone: 'moeda',
  descricao: '…', unidades: [ /* uma unidade por parte ou capítulo */ ] });
```

## A aba Vídeos

Vídeos do YouTube viram trilhas de estudo. Mande o link e diga o módulo: o conteúdo é sintetizado a partir da transcrição (legendas manuais ou automáticas) e cada lição indica o trecho do vídeo, em minutos. Os dados ficam em `videos/*.js`, com `tipo: 'video'` e os campos `modulo`, `canal`, `yt` (id do vídeo) e `duracao`. O vídeo precisa ter legendas, ou então o arquivo do vídeo (mp4) é enviado e o áudio é transcrito localmente. Cada lição pode ter `tempos: {id: [rótulo, 'mm:ss', 'mm:ss']}`, e a aula mostra o trecho com um link que abre o YouTube naquele minuto.

Módulos atuais:
- **Comunicação e Oratória** › *Como falar de forma brilhante* (Joseph Tsar, 31:50): 6 unidades, 18 lições e 20 ilustrações sobre clareza, textura e conforto (`videos/falar-bem.js`, `videos/falar-bem-aulas.js`).

## A aba Cursos

Cursos preparatórios para concursos, organizados em três níveis: **curso** (o concurso), **módulo** (a disciplina e o professor) e **aula** (cada apostila vira uma trilha própria).

- **INSS · Técnico do Seguro Social › Direito Previdenciário (Prof. Rubens Maurício) › Aula 01**: Seguridade Social, conceito e princípios. São 5 unidades e 15 lições: o art. 194, Saúde, Assistência e Previdência, o quadro comparativo das três áreas e os sete princípios do parágrafo único (universalidade, uniformidade e equivalência, seletividade e distributividade, irredutibilidade, equidade, diversidade do financiamento, gestão quadripartite), além da solidariedade e da noventena. Tem 21 ilustrações, questões no estilo CEBRASPE e minijogos.
- Cada lição mostra a parte e as páginas da apostila, e a trilha mostra quanto da apostila (em páginas de teoria) já foi estudado, como nos livros.

**Para acrescentar uma aula:** mande o PDF e diga o curso e o módulo. Cada aula é um par de arquivos em `concursos/`: o curso, com `tipo: 'curso'`, `concurso`, `modulo`, `prof`, `doc: 'apostila'`, `capitulos` e `trechos`, e as aulas. Aulas com o mesmo `concurso` e `modulo` aparecem agrupadas.

## Estrutura

```
index.html          visual e layout
app.js              motor: trilha, lições, XP, corações, conquistas
cursos/<matéria>.js um arquivo por matéria (lições e perguntas)
cursos/interativas.js exercícios extras (ordem, lacuna, pares) e testes rápidos da aula
aulas/<matéria>.js  aulas ilustradas da unidade 1 e seus desenhos
aulas/<matéria>-2.js unidades 2 a 4, com desenhos, testes rápidos e extras
aulas/<matéria>-5.js unidades 5 a 6 (ou 7), idem
livros/<livro>.js    um curso por livro (tipo: 'livro'), na aba Livros
livros/<livro>-aulas.js aulas ilustradas, testes rápidos e extras do livro
concursos/<aula>.js  uma aula de curso preparatório (tipo: 'curso'), na aba Cursos
concursos/<aula>-aulas.js aulas ilustradas, testes, extras e minijogos da aula
aulas/portugues.js  aulas, desenhos, testes, extras e minijogos (JOGOS) de Português
aulas/programacao.js idem para Programação (com editor de código nas figuras)
aulas/eletricista.js idem para Eletricista (circuitos, quadro, tomadas, projeto)
```

Cada curso tem unidades; cada unidade tem lições; cada lição tem **cartões** (explicação) e **questões**:

```js
{ id: 'fis-2-1', titulo: 'Energia cinética',
  cartoes: ['Texto com <b>destaques</b>…'],
  questoes: [
    { t: 'mc', p: 'Pergunta?', o: ['Certa', 'Errada', 'Errada', 'Errada'], c: 0, e: 'Explicação' },
    { t: 'vf', p: 'Afirmação.', c: true, e: 'Explicação' },
    { t: 'pares', p: 'Associe', pares: [['Termo', 'Definição'], ['…', '…']], e: 'Explicação' },
    { t: 'ordem', p: 'Do menor ao maior', itens: ['1º', '2º', '3º', '4º'], e: 'Explicação' },
    { t: 'lacuna', frase: 'A ___ é a unidade da vida.', o: ['célula', '…', '…', '…'], c: 0, e: 'Explicação' }
  ] }
```

Em `cursos/interativas.js`, `QEXTRA['fis-1-1']` acrescenta perguntas **ao fim** da lição (nunca no meio: o caderno de erros guarda a posição de cada pergunta) e `CHECAGENS['fis-1-1'] = { apos: 1, p, o: [a, b], c, e }` põe um teste rápido depois da tela de índice `apos`.

Um minijogo próprio fica em `JOGOS[id]`: `{ t: 'grupos', p, grupos: [2 ou 3 nomes], itens: [[texto, índiceDoGrupo, dica?]] }`, `{ t: 'erro', p, frases: [{ f, e: índiceDaPalavraErrada, c: correção, x: explicação }] }` ou `{ t: 'memoria', p, pares: [[a, b]] }`.

Uma aula ilustrada fica em `aulas/<matéria>.js`, com a mesma ID da lição:

```js
Object.assign(window.FIG = window.FIG || {}, { 'nome-do-desenho': `<svg viewBox="0 0 400 220">…</svg>` });
Object.assign(window.AULAS = window.AULAS || {}, {
  'fis-1-1': [
    { h: 'Título da tela', fig: 'nome-do-desenho', leg: 'Legenda', txt: '<p>Explicação…</p>',
      nota: ['curiosidade', 'Texto da caixa'] }   // exemplo | curiosidade | atencao | pense | lembre
  ]
});
```

Nos desenhos, as classes `a`, `a2`, `a3` (cor da matéria em três tons), `s` (traço), `m` (texto secundário) e `c` (texto na cor da matéria) adaptam o SVG ao tema. Tamanho de texto vai em `style="font-size:11px"` (o atributo `font-size` é ignorado pelo CSS), e texto colorido usa `style="fill:…"` ou a classe `w` (branco).

`c` é o índice da opção certa (as opções são embaralhadas na tela). Unidades com `licoes: []` aparecem como "em breve", com os `topicos` planejados.

## Como adicionar conteúdo

Peça ao Claude, por exemplo: *"crie a unidade 2 de Física (Energia e trabalho) com 3 lições"*. Ele preenche o arquivo do curso seguindo o mesmo formato. Os IDs das lições (`fis-1-1` etc.) não devem mudar, porque o progresso salvo depende deles.
