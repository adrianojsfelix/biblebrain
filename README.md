# BibleBrain: biblioteca de conhecimentos gamificada

Uma biblioteca pessoal de cursos no estilo de um app de idiomas: cada matéria é um livro na estante, e cada livro abre uma trilha de lições curtas.

**Matérias:** Filosofia, Biologia, Física, Matemática, Química, Astronomia e História: 44 unidades, 132 lições e 660 questões, do básico ao século XX (física e história têm 7 unidades; as outras, 6).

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
| Conquistas | 15 medalhas (primeira lição, lição perfeita, 3 e 7 dias, 100/500/2.000 XP, 3 matérias, unidade completa, treino, todas as matérias, 30 estrelas, primeira coroa, revisão de 16 dias, matéria toda coroada) |
| Caderno de erros | Toda pergunta errada é guardada; o **Treino de revisão** a traz de volta até você acertar (não gasta corações e devolve 1) |
| Calendário | Grade das últimas 12 semanas com o XP de cada dia |

Uma questão errada volta para o fim da fila: a lição só termina quando todas forem respondidas certo.

## Recursos quando aberto no Claude

Publicada como artefato do Claude, a página ganha três extras (fora dele, simplesmente não aparecem):

- **Tutor com IA**: botão "Explicar melhor" depois de cada resposta, e "Desafio com IA", que cria 5 perguntas novas sobre uma lição já concluída.
- **Ouvir**: lê em voz alta os cartões e o guia da unidade.
- **Sincronização**: o progresso fica na sua conta e aparece em qualquer aparelho. Fora do Claude, use Ajustes → Cópia de segurança.

Cada unidade tem um **Guia** (resumo de todos os cartões) no cabeçalho da trilha. Na página do curso, a barra de unidades no topo leva direto a cada uma e mostra as coroas.

## Estrutura

```
index.html          visual e layout
app.js              motor: trilha, lições, XP, corações, conquistas
cursos/<matéria>.js um arquivo por matéria
```

Cada curso tem unidades; cada unidade tem lições; cada lição tem **cartões** (explicação) e **questões**:

```js
{ id: 'fis-2-1', titulo: 'Energia cinética',
  cartoes: ['Texto com <b>destaques</b>…'],
  questoes: [
    { t: 'mc', p: 'Pergunta?', o: ['Certa', 'Errada', 'Errada', 'Errada'], c: 0, e: 'Explicação' },
    { t: 'vf', p: 'Afirmação.', c: true, e: 'Explicação' },
    { t: 'pares', p: 'Associe', pares: [['Termo', 'Definição'], ['…', '…']], e: 'Explicação' }
  ] }
```

`c` é o índice da opção certa (as opções são embaralhadas na tela). Unidades com `licoes: []` aparecem como "em breve", com os `topicos` planejados.

## Como adicionar conteúdo

Peça ao Claude, por exemplo: *"crie a unidade 2 de Física (Energia e trabalho) com 3 lições"*. Ele preenche o arquivo do curso seguindo o mesmo formato. Os IDs das lições (`fis-1-1` etc.) não devem mudar, porque o progresso salvo depende deles.
