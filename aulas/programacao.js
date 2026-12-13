/* Aulas ilustradas de Programação, com testes rápidos, exercícios extras e minijogos (JOGOS). */
(() => {
  const MONO = 'font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
  // destaque de sintaxe dentro do editor (fundo escuro fixo nos dois temas)
  const kw = t => `<tspan style="fill:#ff8fc4">${t}</tspan>`, st = t => `<tspan style="fill:#a8e07a">${t}</tspan>`,
    nu = t => `<tspan style="fill:#ffcf70">${t}</tspan>`, fn = t => `<tspan style="fill:#7cc4ff">${t}</tspan>`, cm = t => `<tspan style="fill:#8f9bb0">${t}</tspan>`;
  // editor: x, y, largura, linhas (texto com tspans), tamanho da fonte, título
  const cod = (x, y, w, linhas, fs = 13, tit = 'programa.py') => {
    const lh = fs * 1.55, h = 30 + linhas.length * lh + 8;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" style="fill:#1d2333"/><rect x="${x}" y="${y}" width="${w}" height="22" rx="10" style="fill:#2a3147"/><rect x="${x}" y="${y + 12}" width="${w}" height="10" style="fill:#2a3147"/>` +
      `<circle cx="${x + 12}" cy="${y + 11}" r="3.5" style="fill:#ff6b6b"/><circle cx="${x + 24}" cy="${y + 11}" r="3.5" style="fill:#ffcf70"/><circle cx="${x + 36}" cy="${y + 11}" r="3.5" style="fill:#5fd38d"/>` +
      `<text x="${x + w - 10}" y="${y + 15}" text-anchor="end" style="font-size:10px;fill:#8f9bb0;${MONO}">${tit}</text>` +
      linhas.map((l, i) => `<text x="${x + 12}" y="${y + 30 + fs + i * lh - 3}" style="font-size:${fs}px;fill:#e8edf5;font-weight:600;${MONO};white-space:pre" xml:space="preserve">${l}</text>`).join('');
  };
  const cx = (x, y, w, h, t, cls = 'a3', tc = '', fs = 14, mono) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" class="${cls}"${cls === 'a3' ? ' stroke="var(--c)" stroke-width="1.5"' : ''}/><text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px${cls === 'ouro' ? ';fill:#3a2a00' : ''}${mono ? ';' + MONO : ''}"${tc ? ` class="${tc}"` : ''}>${t}</text>`;
  const seta = (x1, y1, x2, y2, cls = 's') => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.45)}L${x2} ${y2}L${p(-0.45)}" class="${cls}"/>`; };
  const losango = (x, y, w, h, t) => `<path d="M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}z" class="a2"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:13px;${MONO}">${t}</text>`;

  Object.assign(window.FIG = window.FIG || {}, {
    'prg-fluxo': `<svg viewBox="0 0 400 170" role="img" aria-label="Todo programa segue entrada, processamento e saída. Numa calculadora: digitar 2 e 3, somar, mostrar 5">
      ${[['Entrada', '2 e 3', 'a3'], ['Processamento', '2 + 3', 'a'], ['Saída', '5', 'a3']].map(([t, ex, c], i) =>
        cx(14 + i * 132, 40, 108, 56, '', c) + `<text x="${68 + i * 132}" y="${64}" text-anchor="middle" class="${c === 'a' ? 'w' : ''}" style="font-size:13px">${t}</text><text x="${68 + i * 132}" y="${86}" text-anchor="middle" class="${c === 'a' ? 'w' : 'c'}" style="font-size:16px;${MONO}">${ex}</text>`).join('')}
      ${seta(124, 68, 144, 68)}${seta(256, 68, 276, 68)}
      <text x="68" y="124" text-anchor="middle" class="m">teclado, sensor</text><text x="200" y="124" text-anchor="middle" class="m">o algoritmo</text><text x="332" y="124" text-anchor="middle" class="m">tela, som, arquivo</text>
      <text x="200" y="156" text-anchor="middle" class="c">o computador só faz o que está escrito</text></svg>`,
    'prg-fluxograma': `<svg viewBox="0 0 400 230" role="img" aria-label="Fluxograma de um algoritmo: início, ler a nota, testar se a nota é maior ou igual a 6; se sim, aprovado; se não, reprovado; fim">
      <rect x="160" y="8" width="80" height="28" rx="14" class="a"/><text x="200" y="27" text-anchor="middle" class="w">início</text>${seta(200, 36, 200, 52)}
      <path d="M150 54h110l-12 30H138z" class="a3" stroke="var(--c)" stroke-width="1.5"/><text x="199" y="74" text-anchor="middle">ler nota</text>${seta(200, 84, 200, 98)}
      ${losango(200, 124, 150, 50, 'nota &gt;= 6?')}
      <path d="M125 124H70v24" class="s"/><path d="M275 124H330v24" class="s"/><path d="M65 140l5 9 5-9M325 140l5 9 5-9" class="s"/>
      <text x="96" y="116" text-anchor="middle" class="c">sim</text><text x="304" y="116" text-anchor="middle" class="c">não</text>
      ${cx(16, 150, 108, 32, 'aprovado', 'ok', 'w', 14)}${cx(276, 150, 108, 32, 'reprovado', 'bad', 'w', 14)}
      <path d="M70 182v16H330v-16M200 198v6" class="s"/><rect x="160" y="200" width="80" height="26" rx="13" class="a"/><text x="200" y="218" text-anchor="middle" class="w">fim</text></svg>`,
    'prg-traducao': `<svg viewBox="0 0 400 170" role="img" aria-label="O código-fonte em Python é traduzido por um interpretador ou compilador para código de máquina, zeros e uns">
      ${cod(10, 14, 150, [`${fn('print')}(${st('"Oi"')})`, `x = ${nu('2')} + ${nu('3')}`], 13, 'fonte.py')}
      ${seta(166, 50, 192, 50)}
      <rect x="196" y="22" width="82" height="58" rx="10" class="a"/><text x="237" y="47" text-anchor="middle" class="w" style="font-size:12px">tradutor</text><text x="237" y="65" text-anchor="middle" class="w" style="font-size:10.5px">compila ou</text><text x="237" y="77" text-anchor="middle" class="w" style="font-size:10.5px">interpreta</text>
      ${seta(282, 50, 304, 50)}
      <rect x="308" y="14" width="84" height="74" rx="10" class="a3" stroke="var(--c)" stroke-width="1.5"/>
      ${['01001000', '10110010', '00101101'].map((b, i) => `<text x="350" y="${40 + i * 18}" text-anchor="middle" class="c" style="font-size:12px;${MONO}">${b}</text>`).join('')}
      <text x="85" y="122" text-anchor="middle">código-fonte</text><text x="85" y="140" text-anchor="middle" class="m">para humanos lerem</text>
      <text x="392" y="122" text-anchor="end">código de máquina</text><text x="392" y="140" text-anchor="end" class="m">para o processador</text></svg>`,
    'prg-binario': `<svg viewBox="0 0 400 180" role="img" aria-label="O número binário 1011: cada posição vale o dobro da anterior, 8, 4, 2 e 1. Somando as posições ligadas: 8 + 2 + 1 = 11">
      ${[8, 4, 2, 1].map((v, i) => `<text x="${82 + i * 62}" y="26" text-anchor="middle" class="m">vale ${v}</text>`).join('')}
      ${[1, 0, 1, 1].map((b, i) => cx(56 + i * 62, 36, 52, 52, b, b ? 'a' : 'a3', b ? 'w' : '', 26, true)).join('')}
      ${[8, 0, 2, 1].map((v, i) => `<text x="${82 + i * 62}" y="116" text-anchor="middle" class="${v ? 'c' : 'm'}" style="font-size:16px">${v}</text>`).join('')}
      <g style="font-size:16px"><text x="113" y="116" text-anchor="middle">+</text><text x="175" y="116" text-anchor="middle">+</text><text x="237" y="116" text-anchor="middle">+</text><text x="299" y="116" text-anchor="middle">=</text></g>
      <text x="332" y="118" class="c g">11</text>
      <text x="200" y="158" text-anchor="middle" class="m">cada casa vale o dobro da que está à direita</text></svg>`,
    'prg-byte': `<svg viewBox="0 0 400 170" role="img" aria-label="Um byte tem 8 bits. A letra A é o número 65, que em binário é 01000001">
      ${cx(16, 40, 60, 60, 'A', 'a', 'w', 34)}<text x="46" y="122" text-anchor="middle" class="m">letra</text>
      <text x="92" y="78" style="font-size:18px">=</text>${cx(110, 48, 56, 44, '65', 'a3', '', 20)}<text x="138" y="122" text-anchor="middle" class="m">número</text>
      <text x="176" y="78" style="font-size:18px">=</text>
      ${'01000001'.split('').map((b, i) => cx(196 + i * 24, 52, 21, 36, b, b === '1' ? 'a' : 'a3', b === '1' ? 'w' : '', 15, true)).join('')}
      <path d="M196 98v6h189v-6" class="sm"/><text x="290" y="122" text-anchor="middle" class="m">8 bits = 1 byte</text>
      <text x="200" y="156" text-anchor="middle" class="c">1 byte guarda 256 valores: de 0 a 255</text></svg>`,
    'prg-variavel': `<svg viewBox="0 0 400 190" role="img" aria-label="Variáveis são caixas com etiqueta: idade guarda 30, um int; altura guarda 1.75, um float; nome guarda Ana, uma str; ativo guarda True, um bool">
      ${[['idade', '30', 'int'], ['altura', '1.75', 'float'], ['nome', '"Ana"', 'str'], ['ativo', 'True', 'bool']].map(([n, v, t], i) => {
        const x = 14 + i * 96;
        return `<path d="M${x} 70l14-14h64l-14 14z" class="a2"/><rect x="${x}" y="70" width="78" height="62" class="a3" stroke="var(--c)" stroke-width="1.5"/><path d="M${x + 78} 70l14-14v62l-14 14z" class="a2"/>` +
          `<rect x="${x + 6}" y="26" width="66" height="22" rx="5" class="ouro"/><text x="${x + 39}" y="42" text-anchor="middle" style="font-size:12.5px;fill:#3a2a00;${MONO}">${n}</text><path d="M${x + 39} 48v8" class="s"/>` +
          `<text x="${x + 39}" y="108" text-anchor="middle" class="c" style="font-size:17px;${MONO}">${v}</text><text x="${x + 39}" y="156" text-anchor="middle" style="font-size:14px;${MONO}">${t}</text>`; }).join('')}
      <text x="200" y="182" text-anchor="middle" class="m">nome (etiqueta), valor (conteúdo) e tipo</text></svg>`,
    'prg-operadores': `<svg viewBox="0 0 400 200" role="img" aria-label="Operadores do Python: 7 + 2 = 9; 7 - 2 = 5; 7 * 2 = 14; 7 / 2 = 3.5; 7 // 2 = 3, divisão inteira; 7 % 2 = 1, resto; 7 ** 2 = 49, potência">
      ${[['7 + 2', '9', 'soma'], ['7 - 2', '5', 'subtração'], ['7 * 2', '14', 'multiplicação'], ['7 / 2', '3.5', 'divisão'], ['7 // 2', '3', 'divisão inteira'], ['7 % 2', '1', 'resto'], ['7 ** 2', '49', 'potência']].map(([e, r, n], i) => {
        const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4, x = 10 + col * 196, y = 10 + row * 46;
        return `<rect x="${x}" y="${y}" width="186" height="38" rx="8" class="${i > 3 ? 'a3' : 'bg'}" stroke="${i > 3 ? 'var(--c)' : 'var(--line)'}" stroke-width="1.5"/><text x="${x + 10}" y="${y + 24}" style="font-size:14px;${MONO}">${e}</text><text x="${x + 70}" y="${y + 24}" class="c" style="font-size:14px;${MONO}">→ ${r}</text><text x="${x + 178}" y="${y + 24}" text-anchor="end" class="m" style="font-size:10px">${n}</text>`; }).join('')}
      <text x="302" y="174" text-anchor="middle" class="m">os três que mais confundem</text><text x="302" y="190" text-anchor="middle" class="m">estão em destaque</text></svg>`,
    'prg-io': `<svg viewBox="0 0 400 214" role="img" aria-label="Um programa com input e print e o que aparece no terminal: o programa pergunta o nome, a pessoa digita Bia, e o programa responde Olá, Bia">
      ${cod(10, 8, 380, [`nome = ${fn('input')}(${st('"Seu nome? "')})`, `${fn('print')}(${kw('f')}${st('"Olá, {nome}!"')})`], 13)}
      <rect x="10" y="104" width="380" height="102" rx="10" style="fill:#0f131d"/><text x="22" y="124" style="font-size:10px;fill:#8f9bb0;${MONO}">terminal</text>
      <text x="22" y="150" style="font-size:14px;fill:#e8edf5;${MONO}">Seu nome? <tspan style="fill:#ffcf70">Bia</tspan></text><text x="22" y="176" style="font-size:14px;fill:#e8edf5;${MONO}">Olá, Bia!</text>
      <text x="380" y="150" text-anchor="end" style="font-size:11px;fill:#ffcf70">← digitado (entrada)</text><text x="380" y="176" text-anchor="end" style="font-size:11px;fill:#a8e07a">← mostrado (saída)</text>
      <rect x="22" y="184" width="9" height="15" style="fill:#e8edf5"/></svg>`,
    'prg-if': `<svg viewBox="0 0 400 210" role="img" aria-label="Um if com elif e else: se a nota for maior ou igual a 9, mostra ótimo; senão, se for maior ou igual a 6, aprovado; senão, recuperação. A indentação marca os blocos">
      ${cod(10, 8, 250, [`${kw('if')} nota &gt;= ${nu('9')}:`, `    ${fn('print')}(${st('"Ótimo"')})`, `${kw('elif')} nota &gt;= ${nu('6')}:`, `    ${fn('print')}(${st('"Aprovado"')})`, `${kw('else')}:`, `    ${fn('print')}(${st('"Recuperação"')})`], 13.5)}
      ${[0, 1, 2].map(i => `<rect x="20" y="${(57.5 + i * 41.85).toFixed(1)}" width="4" height="15" style="fill:#ffcf70"/>`).join('')}
      <path d="M272 50h12M272 92h12M272 134h12" class="sm"/>
      <text x="290" y="54" style="font-size:12.5px">testa primeiro</text><text x="290" y="96" style="font-size:12.5px">se o 1º falhou</text><text x="290" y="138" style="font-size:12.5px">todo o resto</text>
      <text x="290" y="172" class="c" style="font-size:12.5px">recuo = bloco</text><text x="290" y="190" class="m" style="font-size:11px">só um bloco roda</text></svg>`,
    'prg-logica': `<svg viewBox="0 0 400 180" role="img" aria-label="Tabela dos operadores lógicos. True and True é True; True and False é False; True or False é True; False or False é False; not True é False">
      ${[['True', 'and', 'True', 1], ['True', 'and', 'False', 0], ['True', 'or', 'False', 1], ['False', 'or', 'False', 0], ['', 'not', 'True', 0]].map(([a, o, b, r], i) =>
        `<text x="${o === 'not' ? 120 : 70}" y="${30 + i * 32}" text-anchor="middle" style="font-size:15px;${MONO}">${a}</text><text x="130" y="${30 + i * 32}" text-anchor="middle" class="c" style="font-size:15px;${MONO}">${o}</text><text x="190" y="${30 + i * 32}" text-anchor="middle" style="font-size:15px;${MONO}">${b}</text><text x="240" y="${30 + i * 32}" style="font-size:15px">→</text>` +
        cx(268, 12 + i * 32, 74, 26, r ? 'True' : 'False', r ? 'ok' : 'bad', 'w', 14, true)).join('')}</svg>`,
    'prg-while': `<svg viewBox="0 0 400 214" role="img" aria-label="O laço while: enquanto a condição i menor que 3 for verdadeira, o bloco roda e i aumenta; quando fica falsa, o programa segue">
      ${cod(10, 8, 200, [`i = ${nu('0')}`, `${kw('while')} i &lt; ${nu('3')}:`, `    ${fn('print')}(i)`, `    i += ${nu('1')}`, `${fn('print')}(${st('"fim"')})`], 13.5)}
      ${losango(306, 50, 132, 48, 'i &lt; 3?')}
      ${cx(250, 102, 112, 34, 'print, i += 1', 'a', 'w', 12.5, true)}
      ${seta(306, 74, 306, 100)}<text x="316" y="92" class="c" style="font-size:11px">sim</text>
      <path d="M250 119H226V50h14" class="sa"/><path d="M232 45l9 5-9 5" class="sa"/><text x="230" y="140" class="m" style="font-size:10.5px">volta</text>
      <path d="M372 50h18v120" class="s"/><path d="M385 162l5 9 5-9" class="s"/><text x="372" y="40" class="c" style="font-size:11px">não</text>
      ${cx(318, 174, 76, 28, 'segue', 'a3', '', 13)}
      <text x="110" y="196" text-anchor="middle" class="m">saída: 0 1 2 fim</text></svg>`,
    'prg-for': `<svg viewBox="0 0 400 180" role="img" aria-label="range de 5 gera 0, 1, 2, 3 e 4: começa no zero e para antes do 5. O for visita cada número">
      <text x="200" y="26" text-anchor="middle" style="font-size:16px;${MONO}">${''}<tspan class="c">for</tspan> i <tspan class="c">in</tspan> range(5):</text>
      ${[0, 1, 2, 3, 4].map(n => cx(26 + n * 60, 48, 48, 48, n, 'a', 'w', 22, true) + `<text x="${50 + n * 60}" y="116" text-anchor="middle" class="m" style="font-size:11px">${n + 1}ª volta</text>`).join('')}
      <rect x="326" y="48" width="48" height="48" rx="7" class="bg" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/><text x="350" y="81" text-anchor="middle" class="m" style="font-size:22px;${MONO}">5</text><path d="M330 52l40 40" class="s" style="stroke:var(--bad)"/>
      <text x="200" y="150" text-anchor="middle" class="c">começa no 0 e para ANTES do 5</text><text x="200" y="170" text-anchor="middle" class="m">5 voltas no total</text></svg>`,
    'prg-lista': `<svg viewBox="0 0 400 176" role="img" aria-label="A lista frutas com maçã, uva, kiwi e pera. Índices positivos de 0 a 3 e negativos de menos 4 a menos 1">
      <text x="200" y="22" text-anchor="middle" style="font-size:14px;${MONO}">frutas = [<tspan class="c">"maçã"</tspan>, <tspan class="c">"uva"</tspan>, <tspan class="c">"kiwi"</tspan>, <tspan class="c">"pera"</tspan>]</text>
      ${['maçã', 'uva', 'kiwi', 'pera'].map((f, i) => `<text x="${80 + i * 80}" y="54" text-anchor="middle" class="c" style="font-size:13px;${MONO}">[${i}]</text>` + cx(44 + i * 80, 62, 72, 46, f, i === 0 ? 'a' : 'a3', i === 0 ? 'w' : '', 16) + `<text x="${80 + i * 80}" y="130" text-anchor="middle" class="m" style="font-size:13px;${MONO}">[${i - 4}]</text>`).join('')}
      <text x="22" y="54" text-anchor="middle" class="m" style="font-size:10px">índice</text><text x="22" y="130" text-anchor="middle" class="m" style="font-size:10px">do fim</text>
      <text x="200" y="164" text-anchor="middle" class="m">len(frutas) = 4 · frutas[4] dá IndexError</text></svg>`,
    'prg-dict': `<svg viewBox="0 0 400 176" role="img" aria-label="Um dicionário é uma ficha de pares chave e valor: nome Ana, idade 15, cidade Recife. Busca-se o valor pela chave">
      <rect x="40" y="12" width="230" height="152" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/>
      <text x="56" y="36" class="c" style="font-size:14px;${MONO}">aluno = {</text>
      ${[['"nome"', '"Ana"'], ['"idade"', '15'], ['"cidade"', '"Recife"']].map(([k, v], i) => cx(56, 48 + i * 34, 86, 26, k, 'ouro', '', 12.5, true) + `<text x="152" y="${66 + i * 34}" style="font-size:14px;${MONO}">:</text>` + cx(166, 48 + i * 34, 92, 26, v, 'a3', '', 12.5, true)).join('')}
      <text x="56" y="156" class="c" style="font-size:14px;${MONO}">}</text>
      <text x="290" y="56" style="font-size:12.5px">chave</text><text x="290" y="72" class="m" style="font-size:11px">o "nome" do campo</text>
      <text x="290" y="108" style="font-size:12.5px">valor</text><text x="290" y="124" class="m" style="font-size:11px">o conteúdo</text>
      <text x="290" y="156" class="c" style="font-size:11.5px;${MONO}">aluno["nome"]</text><text x="290" y="172" class="m" style="font-size:11px">→ "Ana"</text></svg>`,
    'prg-string': `<svg viewBox="0 0 400 170" role="img" aria-label="A palavra Python como sequência de caracteres com índices de 0 a 5. A fatia de 0 a 3 pega P, y, t">
      ${'Python'.split('').map((ch, i) => `<text x="${84 + i * 46}" y="28" text-anchor="middle" class="m" style="font-size:12px;${MONO}">${i}</text>` + cx(62 + i * 46, 36, 42, 46, ch, i < 3 ? 'a' : 'a3', i < 3 ? 'w' : '', 22, true)).join('')}
      <path d="M62 92v8h136v-8" class="sa"/><text x="130" y="120" text-anchor="middle" class="c" style="font-size:13px;${MONO}">s[0:3] → "Pyt"</text>
      <text x="270" y="120" text-anchor="middle" style="font-size:13px;${MONO}">len(s) → 6</text>
      <text x="200" y="154" text-anchor="middle" class="m">a fatia para antes do índice final, como o range</text></svg>`,
    'prg-funcao': `<svg viewBox="0 0 400 204" role="img" aria-label="A função dobro como uma máquina: recebe o argumento 4 no parâmetro n e devolve 8 com return">
      ${cod(10, 8, 200, [`${kw('def')} ${fn('dobro')}(n):`, `    ${kw('return')} n * ${nu('2')}`, ``, `x = ${fn('dobro')}(${nu('4')})`, `${cm('# x vale 8')}`], 13.5)}
      ${cx(252, 26, 50, 34, '4', 'ouro', '', 18, true)}<text x="314" y="47" class="m" style="font-size:11px">argumento</text>${seta(277, 62, 277, 80)}
      <rect x="230" y="82" width="94" height="58" rx="12" class="a"/><text x="277" y="108" text-anchor="middle" class="w" style="font-size:15px;${MONO}">dobro</text><text x="277" y="126" text-anchor="middle" class="w" style="font-size:11px">n * 2</text>
      ${seta(277, 142, 277, 160)}${cx(252, 162, 50, 34, '8', 'a3', '', 18, true)}<text x="314" y="183" class="m" style="font-size:11px">return</text></svg>`,
    'prg-escopo': `<svg viewBox="0 0 400 186" role="img" aria-label="Escopo: a variável global taxa existe no programa todo; a variável local total só existe dentro da função calcular">
      <rect x="10" y="10" width="380" height="166" rx="14" class="a3" stroke="var(--c)" stroke-width="1.5"/><text x="26" y="34" class="c">programa (global)</text>
      ${cx(26, 46, 120, 30, 'taxa = 0.1', 'ouro', '', 13, true)}
      <rect x="170" y="48" width="204" height="112" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/><text x="184" y="72" style="font-size:13px;${MONO}">def calcular():</text>
      ${cx(186, 84, 136, 28, 'total = 50', 'a2', '', 13, true)}<text x="186" y="140" class="m" style="font-size:11px">local: some quando a função acaba</text>
      <text x="26" y="104" class="m" style="font-size:11px">visível em</text><text x="26" y="120" class="m" style="font-size:11px">todo lugar</text>
      ${seta(146, 62, 184, 96, 'sm')}</svg>`,
    'prg-erros': `<svg viewBox="0 0 400 200" role="img" aria-label="Três tipos de erro: sintaxe, quando falta o dois-pontos e o código nem roda; execução, como dividir por zero, que quebra no meio; lógica, quando a média é calculada errado mas o programa termina">
      ${[['Sintaxe', 'nem começa a rodar', 'if x &gt; 3', 'faltou o :', 'bad'], ['Execução', 'quebra no meio', '10 / 0', 'ZeroDivisionError', 'fogo'], ['Lógica', 'roda, mas erra', '(a+b) / 3', 'eram 2 notas', 'a']].map(([t, s, c, n, cl], i) => {
        const x = 10 + i * 130;
        return `<rect x="${x}" y="10" width="120" height="180" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/><rect x="${x}" y="10" width="120" height="34" rx="12" class="${cl}"/><rect x="${x}" y="30" width="120" height="14" class="${cl}"/><text x="${x + 60}" y="33" text-anchor="middle" class="w">${t}</text>` +
          `<text x="${x + 60}" y="68" text-anchor="middle" class="m" style="font-size:11.5px">${s}</text><rect x="${x + 10}" y="84" width="100" height="34" rx="6" style="fill:#1d2333"/><text x="${x + 60}" y="106" text-anchor="middle" style="font-size:13px;fill:#e8edf5;${MONO}">${c}</text><text x="${x + 60}" y="146" text-anchor="middle" style="font-size:11.5px">${n}</text>`; }).join('')}</svg>`,
    'prg-classe': `<svg viewBox="0 0 400 196" role="img" aria-label="A classe Carro é o molde, com atributos cor e velocidade e o método acelerar. Dela saem três objetos: carros vermelho, azul e verde">
      <rect x="10" y="20" width="136" height="150" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="78" y="46" text-anchor="middle" class="c" style="font-size:15px;${MONO}">class Carro</text><path d="M20 56H136" class="ln"/>
      <text x="24" y="78" class="m" style="font-size:11px">atributos</text><text x="24" y="96" style="font-size:12.5px;${MONO}">cor</text><text x="24" y="114" style="font-size:12.5px;${MONO}">velocidade</text>
      <text x="24" y="138" class="m" style="font-size:11px">método</text><text x="24" y="156" style="font-size:12.5px;${MONO}">acelerar()</text>
      ${[['#e5484d', 'vermelho'], ['#3b82f6', 'azul'], ['#3fae6a', 'verde']].map(([c, n], i) => { const y = 18 + i * 58;
        return seta(150, 95, 192, y + 22, 'sm') + `<path d="M200 ${y + 30}h120a8 8 0 0 0 8-8v-4l-22-4-14-12h-50l-18 14h-16a8 8 0 0 0-8 8z" style="fill:${c}"/><circle cx="222" cy="${y + 31}" r="7" class="ink"/><circle cx="302" cy="${y + 31}" r="7" class="ink"/><text x="338" y="${y + 26}" style="font-size:11.5px">${n}</text>`; }).join('')}
      <text x="78" y="190" text-anchor="middle" class="m">molde</text><text x="270" y="190" text-anchor="middle" class="m">objetos</text></svg>`,
    'prg-busca': `<svg viewBox="0 0 400 200" role="img" aria-label="Busca binária procurando o 23 numa lista ordenada de 16 números: cada passo olha o meio e descarta metade; em 4 passos acha o número">
      ${[0, 1, 2, 3].map(p => { const vivos = [[0, 16], [8, 16], [8, 11], [10, 11]][p], meio = [7, 11, 9, 10][p];
        return `<text x="14" y="${36 + p * 40}" class="m" style="font-size:11px">${p + 1}º</text>` + Array.from({ length: 16 }, (_, i) => {
          const on = i >= vivos[0] && i < vivos[1], v = [2, 3, 5, 7, 8, 11, 13, 14, 17, 19, 23, 29, 31, 37, 41, 43][i];
          return `<rect x="${34 + i * 22}" y="${20 + p * 40}" width="20" height="24" rx="4" class="${i === meio ? (v === 23 ? 'ok' : 'a') : on ? 'a3' : 'li'}"${on && i !== meio ? ' stroke="var(--c)" stroke-width="1"' : ''} opacity="${on ? 1 : 0.45}"/><text x="${44 + i * 22}" y="${37 + p * 40}" text-anchor="middle" class="${i === meio ? 'w' : on ? '' : 'm'}" style="font-size:9.5px">${v}</text>`; }).join(''); }).join('')}
      <text x="200" y="188" text-anchor="middle" class="c">procurando o 23: cada passo descarta metade</text></svg>`,
    'prg-bigo': `<svg viewBox="0 0 400 210" role="img" aria-label="Gráfico do crescimento do tempo com o tamanho da entrada: O de 1 é constante, O de log n quase plano, O de n uma reta e O de n ao quadrado sobe muito rápido">
      <path d="M40 180V14M40 180H300" class="s"/><text x="170" y="200" text-anchor="middle" class="m">tamanho da entrada (n)</text><text x="22" y="100" class="m" transform="rotate(-90 22 100)" text-anchor="middle">tempo</text>
      <path d="M40 170H296" style="fill:none;stroke:#3fae6a;stroke-width:3"/>
      <path d="${Array.from({ length: 33 }, (_, i) => { const x = i * 8; return `${i ? 'L' : 'M'}${40 + x} ${(172 - 9 * Math.log2(1 + x / 4)).toFixed(1)}`; }).join('')}" style="fill:none;stroke:#3b82f6;stroke-width:3"/>
      <path d="M40 180L296 60" style="fill:none;stroke:#e8a100;stroke-width:3"/>
      <path d="${Array.from({ length: 23 }, (_, i) => { const x = i * 6; return `${i ? 'L' : 'M'}${40 + x} ${(180 - x * x / 115).toFixed(1)}`; }).join('')}" style="fill:none;stroke:#e5484d;stroke-width:3"/>
      ${[['O(n²)', '#e5484d', 'bubble sort'], ['O(n)', '#e8a100', 'busca linear'], ['O(log n)', '#3b82f6', 'busca binária'], ['O(1)', '#3fae6a', 'acesso por índice']].map(([t, c, ex], i) => `<rect x="310" y="${30 + i * 40}" width="12" height="12" rx="3" style="fill:${c}"/><text x="328" y="${41 + i * 40}" style="font-size:13px;${MONO}">${t}</text><text x="310" y="${57 + i * 40}" class="m" style="font-size:10px">${ex}</text>`).join('')}</svg>`,
    'prg-web': `<svg viewBox="0 0 400 200" role="img" aria-label="Como a web funciona: o navegador, com HTML, CSS e JavaScript, pede dados ao servidor por uma API; o servidor consulta o banco de dados com SQL e devolve JSON">
      <rect x="10" y="30" width="124" height="120" rx="10" class="bg" stroke="var(--line)" stroke-width="1.5"/><rect x="10" y="30" width="124" height="20" rx="10" class="a2"/><rect x="10" y="42" width="124" height="8" class="a2"/>
      <text x="72" y="44" text-anchor="middle" style="font-size:10.5px">navegador</text>
      ${[['HTML', 'estrutura'], ['CSS', 'aparência'], ['JS', 'interação']].map(([t, d], i) => `<text x="22" y="${76 + i * 26}" class="c" style="font-size:13px;${MONO}">${t}</text><text x="64" y="${76 + i * 26}" class="m" style="font-size:11px">${d}</text>`).join('')}
      <rect x="168" y="46" width="76" height="88" rx="8" class="a"/>${[0, 1, 2].map(i => `<path d="M180 ${66 + i * 22}h52" stroke="#fff" stroke-width="2" opacity=".5"/><circle cx="234" cy="${66 + i * 22}" r="2.5" fill="#fff"/>`).join('')}
      <path d="M292 52c0-8 76-8 76 0v76c0 8-76 8-76 0z" class="a3" stroke="var(--c)" stroke-width="1.5"/><path d="M292 52c0 8 76 8 76 0M292 78c0 8 76 8 76 0M292 104c0 8 76 8 76 0" class="sa"/>
      ${seta(138, 78, 164, 78)}${seta(164, 104, 138, 104)}${seta(248, 78, 288, 78)}${seta(288, 104, 248, 104)}
      <text x="151" y="70" text-anchor="middle" class="m" style="font-size:9.5px">pede</text><text x="151" y="122" text-anchor="middle" class="m" style="font-size:9.5px">JSON</text><text x="268" y="70" text-anchor="middle" class="m" style="font-size:9.5px">SQL</text>
      <text x="72" y="172" text-anchor="middle">front-end</text><text x="206" y="172" text-anchor="middle">back-end</text><text x="330" y="172" text-anchor="middle">banco de dados</text>
      <text x="206" y="190" text-anchor="middle" class="m" style="font-size:11px">servidor (Python, Node…)</text></svg>`,
    'prg-git': `<svg viewBox="0 0 400 150" role="img" aria-label="O Git guarda o histórico do código em commits, como fotos do projeto; um ramo paralelo testa uma ideia e depois é juntado ao principal">
      <path d="M30 60H370" class="s" stroke-width="3"/><path d="M130 60C150 110 170 110 190 110H250C270 110 280 80 300 60" class="sa" stroke-width="3"/>
      ${[[30, 'início'], [90, 'menu'], [160, 'login'], [230, 'corrige bug'], [300, 'junta'], [370, 'v1.0']].map(([x, t], i) => `<circle cx="${x}" cy="60" r="9" class="${i === 5 ? 'ouro' : 'a'}"/><text x="${x}" y="${i % 2 ? 36 : 36}" text-anchor="middle" style="font-size:11.5px">${t}</text>`).join('')}
      ${[[190, 'nova ideia'], [250, 'testa']].map(([x, t]) => `<circle cx="${x}" cy="110" r="8" class="a2" stroke="var(--c)" stroke-width="2"/><text x="${x}" y="136" text-anchor="middle" class="m" style="font-size:11px">${t}</text>`).join('')}
      <text x="30" y="98" class="c" style="font-size:12px">cada ponto é</text><text x="30" y="114" class="c" style="font-size:12px">um commit</text></svg>`
  });

  Object.assign(window.AULAS = window.AULAS || {}, {
    'prg-1-1': [
      { h: 'Instruções em ordem', fig: 'prg-fluxo', leg: 'O esquema de todo programa.',
        txt: '<p>Programar é escrever um <b>algoritmo</b>: uma lista de passos finita, clara e em ordem, que resolve um problema. Você já segue algoritmos todos os dias: uma receita, o caminho até o trabalho, o manual de um móvel.</p><p>A diferença é que o computador não tem bom senso. Se a receita diz "bata até ficar bom", ele não sabe o que é "bom". Tudo precisa ser exato.</p>' },
      { h: 'Desenhando o algoritmo', fig: 'prg-fluxograma', leg: 'Um fluxograma: retângulos fazem, losangos decidem.',
        txt: '<p>Antes de escrever código, ajuda desenhar ou escrever o raciocínio em <b>pseudocódigo</b> (passos em português). Repare nos três ingredientes que aparecem em quase todo programa:</p><ul><li><b>sequência</b>: um passo depois do outro;</li><li><b>decisão</b>: escolher um caminho (se… senão…);</li><li><b>repetição</b>: fazer de novo enquanto for preciso.</li></ul>',
        nota: ['pense', 'Tente escrever o algoritmo de "trocar uma lâmpada" para um robô que nunca viu uma. Quantos passos você tinha esquecido?'] }
    ],
    'prg-1-2': [
      { h: 'Do texto aos zeros e uns', fig: 'prg-traducao', leg: 'Toda linguagem precisa de um tradutor.',
        txt: '<p>O processador só executa <b>código de máquina</b>. As linguagens de programação são pontes: escrevemos algo legível e um programa tradutor converte.</p><ul><li><b>Compilador</b>: traduz tudo de uma vez e gera um executável (C, Rust, Go).</li><li><b>Interpretador</b>: lê e executa enquanto avança (Python, por padrão).</li></ul>' },
      { h: 'Por que Python?',
        txt: '<p>Python é uma das linguagens mais usadas do mundo e uma das melhores para começar: a sintaxe é limpa, parecida com inglês, e serve para ciência de dados, inteligência artificial, automação e sites.</p><pre class="cod">print("Olá, mundo!")</pre><p>Essa linha já é um programa completo. Em outras linguagens, o mesmo exigiria várias linhas de preparação.</p>',
        nota: ['curiosidade', 'O nome Python não vem da cobra: o criador, Guido van Rossum, era fã do grupo de humor britânico Monty Python. A primeira versão saiu em 1991.'] }
    ],
    'prg-1-3': [
      { h: 'Contando com dois dígitos', fig: 'prg-binario', leg: 'No binário, cada casa vale o dobro.',
        txt: '<p>Circuitos eletrônicos funcionam bem com dois estados: há corrente ou não há. Por isso o computador usa o sistema <b>binário</b>, com só dois algarismos, 0 e 1.</p><p>No decimal, as casas valem 1, 10, 100… No binário, valem <b>1, 2, 4, 8, 16…</b> Para converter, some os valores das casas onde há 1.</p>' },
      { h: 'Tudo vira número', fig: 'prg-byte', leg: 'Uma letra, seu código e seus bits.',
        txt: '<p>Textos viram números por tabelas como <b>ASCII</b> e <b>Unicode</b> (que inclui acentos e emojis). Cores viram três números (vermelho, verde, azul); sons, milhares de medidas por segundo.</p><ul><li>8 bits = 1 <b>byte</b></li><li>1.000 bytes = 1 kilobyte (KB)</li><li>1 milhão = 1 megabyte (MB); 1 bilhão = 1 gigabyte (GB)</li></ul>',
        nota: ['lembre', 'Binário: casas valem 1, 2, 4, 8, 16… Um byte tem 8 bits e guarda 256 valores (0 a 255).'] }
    ],
    'prg-2-1': [
      { h: 'Caixas com etiqueta', fig: 'prg-variavel', leg: 'Cada variável tem nome, valor e tipo.',
        txt: '<p>Uma variável guarda um valor para usar depois. Em Python, basta atribuir:</p><pre class="cod">idade = 30\naltura = 1.75\nnome = "Ana"\nativo = True</pre><p>O Python descobre o tipo sozinho. A função <code>type(x)</code> mostra qual é.</p>' },
      { h: 'Regras e boas práticas',
        txt: '<ul><li>Nomes podem ter letras, números e _, mas <b>não começam com número</b> e não têm espaços.</li><li>Maiúsculas importam: <code>Nota</code> ≠ <code>nota</code>.</li><li>Use nomes que expliquem: <code>preco_total</code> é melhor que <code>pt</code>.</li></ul><p>A variável pode mudar de valor: <code>idade = idade + 1</code> pega o valor atual, soma 1 e guarda de volta. O atalho é <code>idade += 1</code>.</p>',
        nota: ['atencao', 'Em Python, decimais usam <b>ponto</b>, não vírgula: 1.75. Escrever 1,75 cria outra coisa (uma tupla com dois números).'] }
    ],
    'prg-2-2': [
      { h: 'A calculadora do Python', fig: 'prg-operadores', leg: 'Os sete operadores aritméticos.',
        txt: '<p>Além das quatro operações, três operadores aparecem o tempo todo: <code>//</code> (divisão inteira), <code>%</code> (resto) e <code>**</code> (potência).</p><p>O <code>%</code> é mais útil do que parece: <code>n % 2 == 0</code> testa se um número é par.</p>' },
      { h: 'Ordem e comparação',
        txt: '<p>A precedência é a da matemática: parênteses, potência, multiplicação e divisão, soma e subtração. Na dúvida, use parênteses.</p><pre class="cod">media = (7 + 9) / 2   # 8.0\nerrado = 7 + 9 / 2    # 11.5</pre><p>Comparações devolvem <code>True</code> ou <code>False</code>: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>.</p>',
        nota: ['exemplo', 'Uma média de 4 notas sem parênteses soma só a última dividida: "a + b + c + d / 4". É um erro de lógica clássico.'] }
    ],
    'prg-2-3': [
      { h: 'Conversando com o usuário', fig: 'prg-io', leg: 'O código e o que aparece no terminal.',
        txt: '<p><code>input()</code> mostra uma pergunta, espera a pessoa digitar e devolve o texto. <code>print()</code> mostra valores. As <b>f-strings</b> encaixam variáveis no texto, entre chaves.</p>' },
      { h: 'A armadilha do input',
        txt: '<p>O que vem do teclado é sempre <b>texto</b>. Por isso:</p><pre class="cod">a = input("Número: ")   # digitou 10\nprint(a + a)            # 1010\nb = int(a)\nprint(b + b)            # 20</pre><p>Converta com <code>int()</code> para inteiros e <code>float()</code> para decimais. Para transformar número em texto, use <code>str()</code>.</p>',
        nota: ['lembre', 'print mostra, input pergunta. input sempre devolve str. f"…{variável}…" mistura texto e valores.'] }
    ],
    'prg-3-1': [
      { h: 'Escolhendo caminhos', fig: 'prg-if', leg: 'if, elif e else, com a indentação marcando os blocos.',
        txt: '<p>O <code>if</code> testa uma condição. Se for <code>True</code>, o bloco recuado embaixo dele roda. O <code>elif</code> ("senão, se") e o <code>else</code> ("senão") são opcionais.</p><p>O <b>recuo</b> (4 espaços, por convenção) não é enfeite: é ele que diz ao Python onde o bloco começa e termina.</p>' },
      { h: 'Combinando condições', fig: 'prg-logica', leg: 'and, or e not.',
        txt: '<pre class="cod">if idade &gt;= 16 and idade &lt; 18:\n    print("Voto facultativo")</pre><p><code>and</code> exige as duas condições; <code>or</code> se contenta com uma; <code>not</code> inverte. O Python também aceita a forma encadeada: <code>16 &lt;= idade &lt; 18</code>.</p>',
        nota: ['atencao', 'Não esqueça os dois-pontos no fim do if, elif e else. Sem eles, é SyntaxError.'] }
    ],
    'prg-3-2': [
      { h: 'Enquanto for verdade', fig: 'prg-while', leg: 'O while testa, executa e volta para testar.',
        txt: '<p>O <code>while</code> é a repetição "enquanto": antes de cada volta, testa a condição. Quando ela fica falsa, o programa segue para a linha depois do bloco.</p>' },
      { h: 'Laços com saída',
        txt: '<pre class="cod">senha = ""\nwhile senha != "1234":\n    senha = input("Senha: ")\nprint("Entrou!")</pre><p>Aqui não dá para saber quantas tentativas haverá: é o caso típico do while. Para interromper no meio, use <code>break</code>; para pular o resto da volta atual, <code>continue</code>.</p>',
        nota: ['atencao', 'Se nada dentro do laço muda a condição, ele roda para sempre. No terminal, Ctrl+C interrompe o programa.'] }
    ],
    'prg-3-3': [
      { h: 'Para cada item', fig: 'prg-for', leg: 'range(5) gera cinco números: de 0 a 4.',
        txt: '<p>O <code>for</code> repete uma vez para cada item de uma sequência. Com <code>range</code>, gera números; com uma lista, percorre seus itens; com um texto, suas letras:</p><pre class="cod">for letra in "oi":\n    print(letra)   # o, depois i</pre>' },
      { h: 'O acumulador',
        txt: '<pre class="cod">notas = [7, 9, 5, 8]\ntotal = 0\nfor n in notas:\n    total += n\nprint(total / len(notas))   # 7.25</pre><p>Inicializar antes, acumular dentro, usar depois: esse padrão serve para somar, contar, achar o maior e muito mais.</p>',
        nota: ['lembre', 'range(fim), range(início, fim), range(início, fim, passo). O fim nunca entra.'] }
    ],
    'prg-4-1': [
      { h: 'Vários valores numa variável', fig: 'prg-lista', leg: 'Índices começam no 0; os negativos contam do fim.',
        txt: '<p>A lista é a estrutura mais usada do Python. Fica entre colchetes, com itens separados por vírgulas, e pode misturar tipos. O <b>índice</b> é a posição, contada a partir do zero.</p>' },
      { h: 'Mexendo na lista',
        txt: '<pre class="cod">frutas.append("manga")   # põe no fim\nfrutas.remove("uva")     # tira\nfrutas.sort()            # ordena\n"kiwi" in frutas         # True\nfrutas[1:3]              # fatia</pre><p>Diferente das strings, listas são <b>mutáveis</b>: os métodos mudam a própria lista.</p>',
        nota: ['curiosidade', 'Por que começar no zero? O índice indica quantos passos andar desde o início. O primeiro item está a zero passos.'] }
    ],
    'prg-4-2': [
      { h: 'Pares chave e valor', fig: 'prg-dict', leg: 'Um dicionário funciona como uma ficha.',
        txt: '<p>Quando cada valor tem um significado, um dicionário é mais claro que uma lista: <code>aluno["idade"]</code> diz muito mais que <code>aluno[1]</code>. As chaves costumam ser textos e não se repetem.</p>' },
      { h: 'Contando com dicionários',
        txt: '<pre class="cod">votos = {}\nfor v in ["a", "b", "a"]:\n    votos[v] = votos.get(v, 0) + 1\nprint(votos)   # {"a": 2, "b": 1}</pre><p><code>get(chave, padrão)</code> devolve o padrão quando a chave ainda não existe. Esse truque conta palavras, votos, vendas…</p>',
        nota: ['exemplo', 'Os dados que trafegam entre aplicativos e servidores costumam estar em <b>JSON</b>, que tem quase a mesma cara de um dicionário Python.'] }
    ],
    'prg-4-3': [
      { h: 'Texto também tem índice', fig: 'prg-string', leg: 'Cada caractere tem sua posição.',
        txt: '<p>Uma string se comporta como uma sequência: tem índices, tamanho, fatias e pode ser percorrida com for. A diferença é que é <b>imutável</b>: <code>s[0] = "J"</code> dá erro.</p>' },
      { h: 'Métodos do dia a dia',
        txt: '<pre class="cod">nome = "  ana souza "\nnome = nome.strip().title()\nprint(nome)                # Ana Souza\nprint(nome.split())        # ["Ana", "Souza"]\nprint("-".join(["a","b"])) # a-b</pre><p>Encadear métodos é comum: cada um devolve um texto novo, que o próximo transforma.</p>',
        nota: ['lembre', 'upper, lower, title, strip, replace, split e join resolvem a maioria das tarefas com texto.'] }
    ],
    'prg-5-1': [
      { h: 'Uma máquina reutilizável', fig: 'prg-funcao', leg: 'Argumento entra, resultado sai.',
        txt: '<p>Uma função dá nome a um pedaço de lógica. Em vez de copiar o mesmo cálculo dez vezes, você escreve uma vez e chama dez. Se precisar corrigir, corrige num lugar só.</p>' },
      { h: 'Parâmetros e retorno',
        txt: '<pre class="cod">def media(a, b, peso_b=1):\n    return (a + b * peso_b) / (1 + peso_b)\n\nmedia(6, 8)      # 7.0\nmedia(6, 8, 2)   # 7.33…</pre><p>Parâmetros podem ter <b>valor padrão</b> (peso_b=1). O <code>return</code> encerra a função na hora e entrega o resultado.</p>',
        nota: ['atencao', 'Uma função que só faz print devolve None. Se você precisa usar o resultado em outra conta, use return.'] }
    ],
    'prg-5-2': [
      { h: 'Onde a variável existe', fig: 'prg-escopo', leg: 'Local dentro da função; global fora.',
        txt: '<p>Cada chamada de função ganha um espaço próprio para suas variáveis. Isso evita que uma função estrague, sem querer, as variáveis de outra. Para tirar um valor de dentro da função, use <code>return</code>.</p>' },
      { h: 'Não reinvente a roda',
        txt: '<pre class="cod">import math\nfrom random import randint\n\nprint(math.sqrt(81))     # 9.0\nprint(randint(1, 6))     # um dado</pre><p>O Python vem com uma enorme <b>biblioteca padrão</b>. E o <code>pip</code> instala centenas de milhares de pacotes feitos pela comunidade, no repositório PyPI.</p>',
        nota: ['curiosidade', 'Escreva <code>import this</code> no Python e ele mostra "O Zen do Python", com princípios como "Bonito é melhor que feio" e "Legibilidade conta".'] }
    ],
    'prg-5-3': [
      { h: 'Três tipos de erro', fig: 'prg-erros', leg: 'O erro de lógica é o mais traiçoeiro: não avisa.',
        txt: '<p>Errar faz parte de programar. Ler a mensagem de erro é a primeira habilidade: o Python mostra o <b>arquivo</b>, a <b>linha</b> e o <b>tipo</b> do erro na última linha do aviso (o traceback).</p>' },
      { h: 'Tratar e depurar',
        txt: '<pre class="cod">try:\n    n = int(input("Número: "))\nexcept ValueError:\n    print("Isso não é um número.")</pre><p>Para achar erros de lógica, <b>depure</b>: imprima valores intermediários, teste com entradas pequenas cuja resposta você sabe, ou use o depurador do editor, que executa linha a linha.</p>',
        nota: ['curiosidade', 'O termo "bug" ficou famoso em 1947, quando Grace Hopper e sua equipe encontraram uma mariposa presa num relé do computador Mark II e colaram o inseto no diário de bordo.'] }
    ],
    'prg-6-1': [
      { h: 'Molde e cópias', fig: 'prg-classe', leg: 'Uma classe, vários objetos.',
        txt: '<p>A orientação a objetos junta <b>dados</b> e <b>comportamento</b> numa mesma peça. Cada objeto guarda seus próprios atributos: dois carros da mesma classe podem ter cores diferentes.</p>' },
      { h: 'Uma classe em Python',
        txt: '<pre class="cod">class Carro:\n    def __init__(self, cor):\n        self.cor = cor\n        self.vel = 0\n    def acelerar(self):\n        self.vel += 10\n\nc = Carro("azul")\nc.acelerar()\nprint(c.vel)   # 10</pre><p>Nomes de classe começam com maiúscula. O <code>self</code> é o objeto em que o método está agindo.</p>',
        nota: ['lembre', 'Classe = molde; objeto = instância; atributo = dado; método = ação; herança = aproveitar outra classe.'] }
    ],
    'prg-6-2': [
      { h: 'Procurar de um jeito esperto', fig: 'prg-busca', leg: 'A busca binária corta o problema ao meio a cada passo.',
        txt: '<p>É o jogo de adivinhar o número de 1 a 100 com dicas de "maior" e "menor": chutando sempre o meio, nunca passa de 7 tentativas. Mas só funciona se os dados estiverem <b>ordenados</b>.</p>' },
      { h: 'Medindo algoritmos', fig: 'prg-bigo', leg: 'Como o tempo cresce quando a entrada cresce.',
        txt: '<p>A notação <b>Big O</b> não mede segundos; mede o <b>crescimento</b>. Com 1.000 itens, um algoritmo O(n²) faz cerca de 1 milhão de operações; um O(n log n), cerca de 10 mil. Para listas grandes, a escolha do algoritmo importa mais que a velocidade do computador.</p>',
        nota: ['exemplo', 'O <code>sorted()</code> do Python usa o Timsort, um algoritmo O(n log n) criado em 2002 por Tim Peters especialmente para dados do mundo real.'] }
    ],
    'prg-6-3': [
      { h: 'Como a web funciona', fig: 'prg-web', leg: 'Front-end, back-end e banco de dados.',
        txt: '<p>Ao abrir um site, o navegador recebe HTML, CSS e JavaScript e monta a página. Quando você faz login ou compra algo, o front-end conversa com o <b>back-end</b> por uma <b>API</b>, que consulta o banco de dados e devolve a resposta, geralmente em JSON.</p>' },
      { h: 'Ferramentas do ofício', fig: 'prg-git', leg: 'O Git guarda cada versão do projeto.',
        txt: '<ul><li><b>Git</b>: controle de versões. Cada <b>commit</b> é uma foto do código; ramos (branches) testam ideias sem estragar o principal.</li><li><b>SQL</b>: <code>SELECT nome FROM clientes WHERE cidade = \'Recife\'</code>.</li><li><b>IA</b>: assistentes geram e explicam código, mas quem programa precisa entender a lógica para revisar, testar e assumir a responsabilidade pelo resultado.</li></ul>',
        nota: ['pense', 'Próximos passos: monte um projeto pequeno de verdade, como uma calculadora de gastos ou um jogo de adivinhar números. Programar se aprende programando.'] }
    ]
  });

  Object.assign(window.QEXTRA = window.QEXTRA || {}, {
    'prg-1-1': [
      { t: 'mc', p: 'Num fluxograma, o losango representa…', o: ['uma decisão', 'o início', 'uma entrada de dados', 'o fim'], c: 0, e: 'Do losango saem dois caminhos: sim e não.' },
      { t: 'lacuna', frase: 'Os três ingredientes de um algoritmo são sequência, decisão e ___.', o: ['repetição', 'impressão', 'internet', 'memória'], c: 0, e: 'Quase todo programa combina os três.' }
    ],
    'prg-1-2': [
      { t: 'mc', p: 'Em que ano saiu a primeira versão do Python?', o: ['1991', '1971', '2005', '2015'], c: 0, e: 'Criado por Guido van Rossum.' },
      { t: 'vf', p: 'Um interpretador gera um executável antes de rodar o programa.', c: false, e: 'Quem faz isso é o compilador.' }
    ],
    'prg-1-3': [
      { t: 'mc', p: 'Quanto é 110 em binário, no decimal?', o: ['6', '110', '3', '4'], c: 0, e: '4 + 2 + 0 = 6.' },
      { t: 'lacuna', frase: 'Um megabyte equivale a cerca de um ___ de bytes.', o: ['milhão', 'mil', 'bilhão', 'cento'], c: 0, e: 'KB = mil, MB = milhão, GB = bilhão.' }
    ],
    'prg-2-1': [
      { t: 'mc', p: 'O que a função type(True) devolve?', o: ['bool', 'str', 'int', 'True'], c: 0, e: 'True e False são do tipo bool.' },
      { t: 'lacuna', frase: 'O atalho para "x = x + 1" é x ___ 1.', o: ['+=', '==', '=+', '++'], c: 0, e: 'Python não tem o operador ++.' }
    ],
    'prg-2-2': [
      { t: 'mc', p: 'Que expressão testa se n é par?', o: ['n % 2 == 0', 'n / 2 == 0', 'n // 2', 'n ** 2'], c: 0, e: 'Par é quem deixa resto zero na divisão por 2.' },
      { t: 'mc', p: 'Quanto é (7 + 9) / 2?', o: ['8.0', '11.5', '8', '16'], c: 0, e: 'A divisão comum (/) sempre devolve float.' }
    ],
    'prg-2-3': [
      { t: 'mc', p: 'Se a = input() e a pessoa digita 10, quanto vale a + a?', o: ['"1010"', '20', '10', 'Erro'], c: 0, e: 'São textos: a soma os junta.' },
      { t: 'lacuna', frase: 'Para transformar o número 5 no texto "5", use ___(5).', o: ['str', 'int', 'float', 'print'], c: 0, e: 'str() converte para texto.' }
    ],
    'prg-3-1': [
      { t: 'mc', p: 'Quanto vale not (3 > 1)?', o: ['False', 'True', '3', 'Erro'], c: 0, e: '3 > 1 é True; not inverte.' },
      { t: 'vf', p: 'Num if com vários elif, mais de um bloco pode ser executado.', c: false, e: 'Só o primeiro cuja condição for verdadeira.' }
    ],
    'prg-3-2': [
      { t: 'mc', p: 'O que faz o continue dentro de um laço?', o: ['Pula para a próxima volta', 'Sai do laço', 'Encerra o programa', 'Repete a volta atual'], c: 0, e: 'break é que sai do laço.' },
      { t: 'mc', p: 'Que atalho interrompe um programa travado no terminal?', o: ['Ctrl+C', 'Ctrl+S', 'Ctrl+Z+Enter', 'Alt+F4 sempre'], c: 0, e: 'Ctrl+C envia uma interrupção ao programa.' }
    ],
    'prg-3-3': [
      { t: 'mc', p: 'Quantas vezes "for i in range(2, 8)" repete?', o: ['6', '8', '7', '2'], c: 0, e: 'De 2 a 7: seis números.' },
      { t: 'lacuna', frase: 'Num acumulador, a variável total deve começar valendo ___.', o: ['0', '1', 'None', '-1'], c: 0, e: 'Para soma, o ponto de partida é zero.' }
    ],
    'prg-4-1': [
      { t: 'mc', p: 'O que devolve "kiwi" in ["uva", "kiwi"]?', o: ['True', 'False', '1', '"kiwi"'], c: 0, e: 'in testa se o item está na lista.' },
      { t: 'vf', p: 'Listas são mutáveis: append muda a própria lista.', c: true, e: 'Diferente das strings.' }
    ],
    'prg-4-2': [
      { t: 'mc', p: 'O que devolve {"a": 1}.get("b", 0)?', o: ['0', 'None', 'KeyError', '1'], c: 0, e: 'Chave ausente: devolve o padrão informado.' },
      { t: 'lacuna', frase: 'O formato de dados da web parecido com um dicionário é o ___.', o: ['JSON', 'HTML', 'CSS', 'PDF'], c: 0, e: 'JavaScript Object Notation.' }
    ],
    'prg-4-3': [
      { t: 'mc', p: 'O que devolve "ana souza".title()?', o: ['"Ana Souza"', '"ANA SOUZA"', '"ana souza"', '"Ana souza"'], c: 0, e: 'title() põe maiúscula no início de cada palavra.' },
      { t: 'mc', p: 'O que devolve "-".join(["a", "b", "c"])?', o: ['"a-b-c"', '["a-b-c"]', '"abc"', '"-abc"'], c: 0, e: 'join cola os itens usando o texto como separador.' }
    ],
    'prg-5-1': [
      { t: 'mc', p: 'Em def f(x, y=2): return x * y, quanto vale f(5)?', o: ['10', '5', '7', 'Erro'], c: 0, e: 'y usa o valor padrão 2.' },
      { t: 'vf', p: 'O return encerra a função na hora.', c: true, e: 'Linhas depois dele, no mesmo caminho, não rodam.' }
    ],
    'prg-5-2': [
      { t: 'mc', p: 'Quanto vale math.sqrt(81)?', o: ['9.0', '81', '6561', '40.5'], c: 0, e: 'Raiz quadrada, devolvida como float.' },
      { t: 'lacuna', frase: 'O repositório de pacotes da comunidade Python se chama ___.', o: ['PyPI', 'GitHub', 'npm', 'Maven'], c: 0, e: 'É de onde o pip baixa as bibliotecas.' }
    ],
    'prg-5-3': [
      { t: 'mc', p: 'Que erro dá int("abc")?', o: ['ValueError', 'TypeError', 'NameError', 'SyntaxError'], c: 0, e: 'O tipo está certo (texto), mas o valor não vira número.' },
      { t: 'mc', p: 'Quem popularizou o termo "bug" com a história da mariposa?', o: ['A equipe de Grace Hopper', 'Alan Turing', 'Bill Gates', 'Ada Lovelace'], c: 0, e: 'Em 1947, no computador Mark II.' }
    ],
    'prg-6-1': [
      { t: 'mc', p: 'Em Python, o que representa self dentro de um método?', o: ['O próprio objeto', 'A classe-mãe', 'O módulo', 'Uma variável global'], c: 0, e: 'É por ele que o método acessa os atributos do objeto.' },
      { t: 'lacuna', frase: 'Quando Moto aproveita o que Veiculo já tem, isso se chama ___.', o: ['herança', 'importação', 'iteração', 'compilação'], c: 0, e: 'class Moto(Veiculo):' }
    ],
    'prg-6-2': [
      { t: 'mc', p: 'No jogo de adivinhar de 1 a 100, chutando sempre o meio, quantas tentativas bastam no máximo?', o: ['7', '50', '100', '10'], c: 0, e: '2⁷ = 128 > 100.' },
      { t: 'vf', p: 'Big O mede o tempo em segundos.', c: false, e: 'Mede como o tempo cresce com o tamanho da entrada.' }
    ],
    'prg-6-3': [
      { t: 'mc', p: 'Como se chama a "porta" pela qual programas trocam dados?', o: ['API', 'CSS', 'Commit', 'Byte'], c: 0, e: 'Interface de Programação de Aplicações.' },
      { t: 'mc', p: 'No Git, um branch serve para…', o: ['testar ideias sem mexer no principal', 'apagar o histórico', 'compilar o código', 'hospedar o site'], c: 0, e: 'Depois, o ramo pode ser juntado (merge).' }
    ]
  });

  Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
    'prg-1-1': { apos: 0, p: 'Mostrar o resultado na tela é…', o: ['saída', 'entrada'], c: 0, e: 'Entrada é o que chega ao programa.' },
    'prg-1-2': { apos: 0, p: 'Python é, por padrão…', o: ['interpretado', 'compilado'], c: 0, e: 'O interpretador executa enquanto lê.' },
    'prg-1-3': { apos: 0, p: 'Quanto é 101 em binário?', o: ['5', '101'], c: 0, e: '4 + 0 + 1.' },
    'prg-2-1': { apos: 0, p: '"Ana" é do tipo…', o: ['str', 'int'], c: 0, e: 'Entre aspas é texto.' },
    'prg-2-2': { apos: 0, p: 'Quanto é 10 % 3?', o: ['1', '3'], c: 0, e: '10 = 3 × 3 + 1.' },
    'prg-2-3': { apos: 0, p: 'input() devolve…', o: ['texto', 'número'], c: 0, e: 'Sempre str.' },
    'prg-3-1': { apos: 0, p: 'O que marca o bloco do if em Python?', o: ['A indentação', 'As chaves'], c: 0, e: 'Chaves são de outras linguagens, como JavaScript.' },
    'prg-3-2': { apos: 0, p: 'while i < 3 com i sempre 0 causa…', o: ['laço infinito', 'erro de sintaxe'], c: 0, e: 'A condição nunca fica falsa.' },
    'prg-3-3': { apos: 0, p: 'O último número de range(4) é…', o: ['3', '4'], c: 0, e: 'O fim não entra.' },
    'prg-4-1': { apos: 0, p: 'Em [10, 20, 30], o índice do 30 é…', o: ['2', '3'], c: 0, e: 'Conta-se do zero.' },
    'prg-4-2': { apos: 0, p: 'Num dicionário, busca-se o valor pela…', o: ['chave', 'posição'], c: 0, e: 'aluno["nome"].' },
    'prg-4-3': { apos: 0, p: '"Python"[0] vale…', o: ['"P"', '"y"'], c: 0, e: 'Índice zero: o primeiro caractere.' },
    'prg-5-1': { apos: 0, p: 'Em dobro(4), o 4 é…', o: ['argumento', 'parâmetro'], c: 0, e: 'Parâmetro é o nome na definição (n).' },
    'prg-5-2': { apos: 0, p: 'Variável criada dentro de uma função é…', o: ['local', 'global'], c: 0, e: 'Some quando a função termina.' },
    'prg-5-3': { apos: 0, p: 'Programa que roda mas dá resposta errada tem erro de…', o: ['lógica', 'sintaxe'], c: 0, e: 'Erro de sintaxe impede de rodar.' },
    'prg-6-1': { apos: 0, p: 'A cor de um carro é…', o: ['atributo', 'método'], c: 0, e: 'Dados são atributos; ações, métodos.' },
    'prg-6-2': { apos: 0, p: 'A busca binária exige lista…', o: ['ordenada', 'pequena'], c: 0, e: 'Senão não dá para descartar metade.' },
    'prg-6-3': { apos: 0, p: 'O que roda no navegador?', o: ['Front-end', 'Banco de dados'], c: 0, e: 'Banco de dados fica no servidor.' }
  });

  Object.assign(window.JOGOS = window.JOGOS || {}, {
    'prg-1-1': { t: 'grupos', p: 'No app de entregas, cada coisa é entrada, processamento ou saída?', grupos: ['Entrada', 'Processamento', 'Saída'], itens: [
      ['Digitar o endereço', 0], ['Calcular a rota', 1], ['Mostrar o mapa', 2], ['Tocar no botão Pedir', 0], ['Somar o preço do frete', 1], ['Apitar quando chega', 2], ['Ler o GPS', 0], ['Ordenar restaurantes por nota', 1], ['Enviar notificação', 2]] },
    'prg-1-2': { t: 'grupos', p: 'Linguagem normalmente compilada ou interpretada?', grupos: ['Compilada', 'Interpretada'], itens: [
      ['C', 0], ['Python', 1], ['Rust', 0], ['Ruby', 1], ['Go', 0], ['PHP', 1], ['C++', 0], ['JavaScript', 1, 'Hoje os navegadores compilam JavaScript enquanto ele roda, mas ele nasceu interpretado']] },
    'prg-1-3': { t: 'grupos', p: 'O número binário é par ou ímpar?', grupos: ['Par', 'Ímpar'], itens: [
      ['10', 0, 'Termina em 0: par'], ['11', 1, 'Termina em 1: ímpar'], ['100', 0], ['101', 1], ['110', 0], ['111', 1], ['1000', 0], ['1011', 1, '8 + 2 + 1 = 11']] },
    'prg-2-1': { t: 'grupos', p: 'Qual é o tipo do valor?', grupos: ['int', 'float', 'str'], itens: [
      ['42', 0], ['3.14', 1], ['"olá"', 2], ['-7', 0], ['0.5', 1], ['"42"', 2, 'Entre aspas é texto, mesmo sendo dígitos'], ['1000', 0], ['2.0', 1, 'Com ponto, é float'], ['"True"', 2]] },
    'prg-2-2': { t: 'erro', p: 'Ache o resultado (ou símbolo) errado', frases: [
      { f: '7 // 2 resulta em 3.5', e: 5, c: '3', x: '// é a divisão inteira: descarta a parte decimal.' },
      { f: '7 % 2 resulta em 3', e: 5, c: '1', x: '% é o resto: 7 = 2 × 3 + 1.' },
      { f: '2 ** 3 resulta em 6', e: 5, c: '8', x: '** é potência: 2 × 2 × 2.' },
      { f: '2 + 3 * 4 resulta em 20', e: 7, c: '14', x: 'A multiplicação vem antes da soma.' },
      { f: 'Para comparar igualdade use =', e: 4, c: '==', x: '= atribui; == compara.' }] },
    'prg-2-3': { t: 'grupos', p: 'A função serve para entrada, saída ou conversão?', grupos: ['Entrada', 'Saída', 'Conversão'], itens: [
      ['input()', 0], ['print()', 1], ['int()', 2], ['input("Nome: ")', 0], ['print(f"Oi, {nome}")', 1], ['float()', 2], ['str()', 2], ['print("Fim")', 1]] },
    'prg-3-1': { t: 'erro', p: 'Ache o erro no código', frases: [
      { f: 'if nota = 10:', e: 2, c: '==', x: 'Para comparar, use ==.' },
      { f: 'If x > 3:', e: 0, c: 'if', x: 'Python diferencia maiúsculas: as palavras-chave são minúsculas.' },
      { f: 'elif nota >= 6', e: 3, c: '6:', x: 'Faltam os dois-pontos no fim.' },
      { f: 'if x > 0 e y > 0:', e: 4, c: 'and', x: 'O operador lógico é and, em inglês.' },
      { f: 'else nota < 6:', e: 0, c: 'else: (sem condição)', x: 'O else não leva condição: pega todo o resto. Para testar algo, use elif.' }] },
    'prg-3-2': { t: 'grupos', p: 'Qual laço combina melhor com a tarefa?', grupos: ['while', 'for'], itens: [
      ['Pedir a senha até acertar', 0], ['Percorrer uma lista de nomes', 1], ['Jogar até o jogador desistir', 0], ['Contar de 1 a 10', 1], ['Somar todas as notas', 1], ['Esperar o sensor ligar', 0], ['Ler até digitar "sair"', 0], ['Mostrar cada letra de um texto', 1]] },
    'prg-3-3': { t: 'memoria', p: 'Junte cada range aos números que ele gera', pares: [['range(3)', '0, 1, 2'], ['range(1, 4)', '1, 2, 3'], ['range(0, 6, 2)', '0, 2, 4'], ['range(3, 0, -1)', '3, 2, 1']] },
    'prg-4-1': { t: 'erro', p: 'Com frutas = ["maçã", "uva", "kiwi"], ache o erro', frases: [
      { f: 'frutas[0] vale "uva"', e: 2, c: '"maçã"', x: 'O índice 0 é o primeiro item.' },
      { f: 'frutas[-1] vale "maçã"', e: 2, c: '"kiwi"', x: '-1 é o último.' },
      { f: 'len(frutas) vale 2', e: 2, c: '3', x: 'São três itens.' },
      { f: 'frutas.push("pera") põe no fim', e: 0, c: 'frutas.append("pera")', x: 'push é do JavaScript.' },
      { f: 'frutas[3] vale "kiwi"', e: 0, c: 'frutas[2]', x: 'frutas[3] não existe: IndexError.' }] },
    'prg-4-2': { t: 'grupos', p: 'O valor é lista, dicionário ou texto?', grupos: ['Lista', 'Dicionário', 'Texto'], itens: [
      ['[1, 2, 3]', 0], ['{"a": 1}', 1], ['"abc"', 2], ['[]', 0], ['{}', 1, 'Chaves vazias criam um dicionário vazio'], ['"[1, 2]"', 2, 'Entre aspas, é texto'], ['["x", "y"]', 0], ['{"nome": "Ana"}', 1]] },
    'prg-4-3': { t: 'erro', p: 'Com s = "Python", ache o resultado errado', frases: [
      { f: 's[0] vale "y"', e: 2, c: '"P"', x: 'O índice 0 é a primeira letra.' },
      { f: 'len(s) vale 5', e: 2, c: '6', x: 'P-y-t-h-o-n: seis letras.' },
      { f: 's.upper() vale "python"', e: 2, c: '"PYTHON"', x: 'upper() põe em maiúsculas.' },
      { f: 's[0:2] vale "Pyt"', e: 2, c: '"Py"', x: 'A fatia para antes do índice 2.' }] },
    'prg-5-1': { t: 'erro', p: 'Ache o erro', frases: [
      { f: 'function dobro(n):', e: 0, c: 'def', x: 'Em Python, funções são definidas com def.' },
      { f: 'def dobro(n)', e: 1, c: 'dobro(n):', x: 'Faltam os dois-pontos.' },
      { f: 'Sem return a função devolve 0', e: 5, c: 'None', x: 'None significa "nenhum valor".' },
      { f: 'print devolve o valor a quem chamou', e: 0, c: 'return', x: 'print só mostra na tela.' }] },
    'prg-5-2': { t: 'grupos', p: 'Já vem com o Python ou instala com pip?', grupos: ['Biblioteca padrão', 'Instalar com pip'], itens: [
      ['math', 0], ['pandas', 1], ['random', 0], ['requests', 1], ['datetime', 0], ['numpy', 1], ['json', 0], ['flask', 1]] },
    'prg-5-3': { t: 'grupos', p: 'Que tipo de erro é?', grupos: ['Sintaxe', 'Execução', 'Lógica'], itens: [
      ['Faltou o : do if', 0], ['Dividiu por zero', 1], ['Média de 4 notas dividida por 3', 2], ['Parêntese sem fechar', 0], ['Usou variável que não existe', 1], ['Somou em vez de subtrair', 2], ['Somou texto com número', 1], ['Aspas sem fechar', 0], ['Laço conta uma vez a menos', 2]] },
    'prg-6-1': { t: 'grupos', p: 'Na classe Cachorro, é atributo ou método?', grupos: ['Atributo', 'Método'], itens: [
      ['nome', 0], ['latir()', 1], ['raça', 0], ['correr()', 1], ['idade', 0], ['comer()', 1], ['cor', 0], ['abanar_rabo()', 1]] },
    'prg-6-2': { t: 'grupos', p: 'Qual é a complexidade da tarefa?', grupos: ['O(log n)', 'O(n)', 'O(n²)'], itens: [
      ['Busca binária', 0], ['Busca linear', 1], ['Bubble sort', 2], ['Adivinhar com "maior/menor"', 0], ['Achar o maior de uma lista', 1], ['Comparar todos os pares de alunos', 2], ['Somar todos os itens', 1], ['Achar palavra num dicionário de papel', 0], ['Selection sort', 2]] },
    'prg-6-3': { t: 'grupos', p: 'Onde isso fica?', grupos: ['Front-end', 'Back-end', 'Banco de dados'], itens: [
      ['HTML da página', 0], ['Servidor em Python', 1], ['Tabela de clientes', 2], ['CSS do botão', 0], ['Regras de pagamento', 1], ['Histórico de pedidos', 2], ['Animação em JavaScript', 0], ['Checar a senha do login', 1]] }
  });
})();
