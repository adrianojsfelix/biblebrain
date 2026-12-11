/* Aulas ilustradas de Português, com testes rápidos, exercícios extras e minijogos (JOGOS). */
(() => {
  // caixa com texto centrado
  const cx = (x, y, w, h, t, cls = 'a3', tc = '', fs = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" class="${cls}"${cls === 'a3' ? ' stroke="var(--c)" stroke-width="1.5"' : ''}/><text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px${cls === 'ouro' ? ';fill:#3a2a00' : ''}"${tc ? ` class="${tc}"` : ''}>${t}</text>`;
  const seta = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, r) => `${(x2 - r * Math.cos(a + d)).toFixed(1)} ${(y2 - r * Math.sin(a + d)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.45, 9)}L${x2} ${y2}L${p(-0.45, 9)}" class="s"/>`; };
  const certo = (x, y) => `<circle cx="${x}" cy="${y}" r="10" class="ok"/><path d="M${x - 5} ${y}l3.5 3.5 6-7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const errado = (x, y) => `<circle cx="${x}" cy="${y}" r="10" class="bad"/><path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
  // linha do tempo: [x, ano, nome, acima?]
  const linha = (itens, y = 104) => `<path d="M14 ${y}H386" class="s" stroke-width="3"/>` + itens.map(([x, ano, t, sub, cima]) => {
    const d = cima ? -1 : 1;
    return `<circle cx="${x}" cy="${y}" r="7" class="a"/><path d="M${x} ${y + d * 8}v${d * 6}" class="s"/>` +
      `<text x="${x}" y="${y + (cima ? -20 : 30)}" text-anchor="middle" style="font-size:13px" class="c">${ano}</text>` +
      `<text x="${x}" y="${y + (cima ? -37 : 47)}" text-anchor="middle" style="font-size:12.5px">${t}</text>` +
      (sub ? `<text x="${x}" y="${y + (cima ? -53 : 63)}" text-anchor="middle" class="m" style="font-size:11px">${sub}</text>` : '');
  }).join('');

  Object.assign(window.FIG = window.FIG || {}, {
    'por-silabas': `<svg viewBox="0 0 400 190" role="img" aria-label="Palavras separadas em sílabas: mar, monossílaba; ca-sa, dissílaba; ja-ne-la, trissílaba; bor-bo-le-ta, polissílaba">
      ${[['mar'], ['ca', 'sa'], ['ja', 'ne', 'la'], ['bor', 'bo', 'le', 'ta']].map((ss, r) => ss.map((s, i) => cx(24 + i * 52, 14 + r * 44, 46, 32, s, r === 3 ? 'a' : 'a3', r === 3 ? 'w' : '')).join('') +
        `<text x="250" y="${35 + r * 44}">${['monossílaba', 'dissílaba', 'trissílaba', 'polissílaba'][r]}</text><text x="386" y="${35 + r * 44}" text-anchor="end" class="m">${r + 1 < 4 ? r + 1 : '4 ou +'}</text>`).join('')}
      <path d="M236 14v164" class="ln"/></svg>`,
    'por-letra-som': `<svg viewBox="0 0 400 196" role="img" aria-label="Letra não é fonema. Hora tem 4 letras e 3 sons, porque o h é mudo. Em chuva, as letras c e h formam um dígrafo: um som só">
      <text x="100" y="20" text-anchor="middle" class="c g">hora</text><text x="300" y="20" text-anchor="middle" class="c g">chuva</text>
      ${['h', 'o', 'r', 'a'].map((l, i) => cx(26 + i * 38, 36, 32, 34, l, 'a3', '', 17)).join('')}
      ${['c', 'h', 'u', 'v', 'a'].map((l, i) => cx(212 + i * 36, 36, 30, 34, l, 'a3', '', 17)).join('')}
      <text x="12" y="57" class="m" text-anchor="middle" style="font-size:10px">letra</text>
      ${errado(42, 104)}
      ${[1, 2, 3].map(i => seta(42 + i * 38, 74, 42 + i * 38, 96) + cx(26 + i * 38, 98, 32, 30, '/' + 'ora'[i - 1] + '/', 'a', 'w', 13)).join('')}
      <text x="12" y="117" class="m" text-anchor="middle" style="font-size:10px">som</text>
      <path d="M212 76h66" class="sa" stroke-width="4"/>${seta(245, 80, 245, 96)}${cx(220, 98, 50, 30, '/ʃ/', 'ouro', '', 13)}
      ${[2, 3, 4].map(i => seta(227 + i * 36, 74, 227 + i * 36, 96) + cx(212 + i * 36, 98, 30, 30, '/' + 'uva'[i - 2] + '/', 'a', 'w', 13)).join('')}
      <text x="100" y="152" text-anchor="middle">4 letras, 3 sons</text><text x="100" y="170" text-anchor="middle" class="m">o h não soa</text>
      <text x="300" y="152" text-anchor="middle">5 letras, 4 sons</text><text x="300" y="170" text-anchor="middle" class="m">ch é um dígrafo</text>
      <path d="M200 30v150" class="ln"/></svg>`,
    'por-tonica': `<svg viewBox="0 0 400 186" role="img" aria-label="A posição da sílaba tônica, contada do fim: café é oxítona, mesa é paroxítona e lâmpada é proparoxítona">
      <text x="140" y="18" text-anchor="middle" class="m">conte do fim para o começo ←</text>
      ${[[['ca', 0], ['fé', 1]], [['me', 1], ['sa', 0]], [['lâm', 1], ['pa', 0], ['da', 0]]].map((ss, r) => ss.map(([s, t], i) => cx(176 - (ss.length - 1 - i) * 58, 32 + r * 54, 52, 38, s, t ? 'a' : 'a3', t ? 'w' : '', 16)).join('') +
        `<text x="248" y="${49 + r * 54}" style="font-size:15px">${['oxítona', 'paroxítona', 'proparoxítona'][r]}</text><text x="248" y="${66 + r * 54}" class="m">${['tônica na última', 'tônica na penúltima', 'tônica na antepenúltima'][r]}</text>`).join('')}</svg>`,
    'por-acento': `<svg viewBox="0 0 400 196" role="img" aria-label="Oxítonas terminadas em a, e, o, em e ens levam acento: sofá, você, avô, também, parabéns. Paroxítonas com essas terminações não levam: casa, ele, ovo, homem, jovens">
      <rect x="10" y="10" width="184" height="152" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/><rect x="206" y="10" width="184" height="152" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/>
      <text x="102" y="36" text-anchor="middle" class="c">Oxítonas: COM acento</text><text x="298" y="36" text-anchor="middle">Paroxítonas: SEM acento</text>
      ${['sofá', 'você', 'avô', 'também', 'parabéns'].map((w, i) => `<text x="102" y="${62 + i * 23}" text-anchor="middle" style="font-size:16px">${w}</text>`).join('')}
      ${['casa', 'ele', 'ovo', 'homem', 'jovens'].map((w, i) => `<text x="298" y="${62 + i * 23}" text-anchor="middle" style="font-size:16px">${w}</text>`).join('')}
      <text x="200" y="184" text-anchor="middle" class="m">todas terminadas em a, e, o, em, ens</text></svg>`,
    'por-mas-mais': `<svg viewBox="0 0 400 200" role="img" aria-label="Truques de troca: mas vira porém; mais é o contrário de menos; mal é o contrário de bem; mau é o contrário de bom">
      ${[['mas', 'troque por porém', 'Quis ir, mas choveu.'], ['mais', 'contrário de menos', 'Quero mais café.'], ['mal', 'contrário de bem', 'Dormi mal.'], ['mau', 'contrário de bom', 'Um lobo mau.']].map(([w, r, ex], i) => {
        const x = 10 + (i % 2) * 195, y = 10 + Math.floor(i / 2) * 95;
        return `<rect x="${x}" y="${y}" width="185" height="85" rx="12" class="${i % 2 ? 'bg' : 'a3'}" stroke="var(--line)" stroke-width="1.2"/><text x="${x + 16}" y="${y + 34}" class="c" style="font-size:24px">${w}</text><text x="${x + 90}" y="${y + 32}" class="m" style="font-size:11.5px">${r.split(' ').slice(0, 2).join(' ')}</text><text x="${x + 90}" y="${y + 46}" class="m" style="font-size:11.5px">${r.split(' ').slice(2).join(' ')}</text><text x="${x + 16}" y="${y + 68}" style="font-size:13px">${ex}</text>`; }).join('')}</svg>`,
    'por-porques': `<svg viewBox="0 0 400 196" role="img" aria-label="Os quatro porquês: por que, separado e sem acento, em perguntas; porque, junto, nas respostas; por quê, separado e com acento, no fim da frase; o porquê, junto e com acento, é substantivo">
      ${[['por que', 'pergunta', 'Por que você saiu?'], ['porque', 'resposta (= pois)', 'Saí porque choveu.'], ['por quê', 'fim de frase', 'Você saiu por quê?'], ['porquê', 'substantivo', 'Não sei o porquê.']].map(([w, u, ex], i) =>
        cx(10, 8 + i * 47, 104, 38, w, 'a', 'w', 16) + `<text x="128" y="${24 + i * 47}" class="c">${u}</text><text x="128" y="${41 + i * 47}">${ex}</text>`).join('')}</svg>`,
    'por-ha-a': `<svg viewBox="0 0 400 150" role="img" aria-label="Há aponta para o passado: moro aqui há cinco anos. A aponta para o futuro ou para a distância: volto daqui a dois dias">
      <path d="M20 74H380" class="s" stroke-width="3"/><circle cx="200" cy="74" r="9" class="a"/><text x="200" y="104" text-anchor="middle" class="c">agora</text>
      ${seta(180, 74, 40, 74)}${seta(220, 74, 360, 74)}
      ${cx(70, 22, 70, 34, 'há', 'a', 'w', 20)}${cx(262, 22, 70, 34, 'a', 'a2', '', 20)}
      <text x="105" y="104" text-anchor="middle">passado</text><text x="105" y="124" text-anchor="middle" class="m">há cinco anos (= faz)</text>
      <text x="297" y="104" text-anchor="middle">futuro, distância</text><text x="297" y="124" text-anchor="middle" class="m">daqui a dois dias</text></svg>`,
    'por-classes': `<svg viewBox="0 0 400 176" role="img" aria-label="A frase A menina alegre comeu bem, com a classe de cada palavra: artigo, substantivo, adjetivo, verbo e advérbio">
      ${[['A', 14, 34, 'artigo'], ['menina', 56, 82, 'substantivo'], ['alegre', 146, 76, 'adjetivo'], ['comeu', 230, 74, 'verbo'], ['bem', 312, 74, 'advérbio']].map(([w, x, wd, cl], i) =>
        cx(x, 60, wd, 42, w, i === 1 || i === 3 ? 'a' : 'a3', i === 1 || i === 3 ? 'w' : '', 17) + `<path d="M${x + wd / 2} 106v14" class="sm"/><text x="${x + wd / 2}" y="${136}" text-anchor="middle" class="${i === 1 || i === 3 ? 'c' : ''}" style="font-size:12px">${cl}</text>`).join('')}
      <path d="M31 56V46H184V56" class="sm"/><text x="14" y="34" class="m">artigo e adjetivo acompanham o substantivo</text>
      <path d="M266 150v8h83v-8" class="sm"/><text x="306" y="172" text-anchor="middle" class="m">advérbio modifica o verbo</text></svg>`,
    'por-tempos': `<svg viewBox="0 0 400 196" role="img" aria-label="Os três tempos do verbo cantar: ontem, eu cantei, pretérito; hoje, eu canto, presente; amanhã, eu cantarei, futuro. E as três conjugações: -ar, -er, -ir">
      <path d="M20 60H380" class="s" stroke-width="3"/><path d="M372 53l10 7-10 7" class="s"/>
      ${[[70, 'ontem', 'cantei', 'pretérito'], [200, 'hoje', 'canto', 'presente'], [330, 'amanhã', 'cantarei', 'futuro']].map(([x, q, v, t]) =>
        `<circle cx="${x}" cy="60" r="8" class="a"/><text x="${x}" y="38" text-anchor="middle" class="m">${q}</text><text x="${x}" y="90" text-anchor="middle" style="font-size:17px">eu ${v}</text><text x="${x}" y="108" text-anchor="middle" class="c">${t}</text>`).join('')}
      <text x="200" y="138" text-anchor="middle" class="m">três conjugações</text>
      ${[['1ª', '-ar', 'cantar'], ['2ª', '-er', 'vender'], ['3ª', '-ir', 'partir']].map(([n, t, v], i) => cx(30 + i * 118, 148, 104, 36, `${n} ${t}: ${v}`, i === 1 ? 'a2' : 'a3', '', 13)).join('')}</svg>`,
    'por-adverbio': `<svg viewBox="0 0 400 200" role="img" aria-label="O advérbio responde a perguntas feitas ao verbo: quando? ontem; onde? aqui; como? devagar; quanto? muito; e também nega: não">
      ${cx(150, 80, 100, 40, 'falou', 'a', 'w', 18)}
      ${[[20, 16, 'quando?', 'ontem'], [280, 16, 'onde?', 'aqui'], [20, 144, 'como?', 'devagar'], [280, 144, 'quanto?', 'muito']].map(([x, y, q, a]) => `<rect x="${x}" y="${y}" width="100" height="42" rx="10" class="a3" stroke="var(--c)" stroke-width="1.5"/><text x="${x + 50}" y="${y + 17}" text-anchor="middle" class="m">${q}</text><text x="${x + 50}" y="${y + 35}" text-anchor="middle" style="font-size:15px">${a}</text>`).join('')}
      <path d="M120 50 160 80M280 50 240 80M120 150l40-30M280 150l-40-30" class="sm"/>
      <text x="200" y="150" text-anchor="middle" class="c">não</text><text x="200" y="166" text-anchor="middle" class="m">negação</text></svg>`,
    'por-conectivos': `<svg viewBox="0 0 400 200" role="img" aria-label="Conjunções ligam orações e mudam o sentido: estudei e passei, soma; estudei mas não passei, oposição; passei porque estudei, causa; passo se estudar, condição; estudei embora estivesse cansado, concessão">
      ${[['Estudei ', 'e', ' passei.', 'soma'], ['Estudei, ', 'mas', ' não passei.', 'oposição'], ['Passei ', 'porque', ' estudei.', 'causa'], ['Passo ', 'se', ' estudar.', 'condição'], ['Estudei, ', 'embora', ' cansado.', 'concessão']].map(([a, c, b, f], i) =>
        `<text x="16" y="${30 + i * 38}" style="font-size:16px">${a}<tspan class="c" style="font-size:17px;font-weight:900">${c}</tspan>${b}</text><rect x="272" y="${12 + i * 38}" width="116" height="26" rx="13" class="${i % 2 ? 'bg' : 'a3'}" stroke="var(--line)" stroke-width="1.2"/><text x="330" y="${30 + i * 38}" text-anchor="middle" style="font-size:12.5px">${f}</text>`).join('')}</svg>`,
    'por-suj-pred': `<svg viewBox="0 0 400 190" role="img" aria-label="A oração Os alunos chegaram cedo dividida em sujeito, os alunos, e predicado, chegaram cedo. Para achar o sujeito, pergunte ao verbo: quem chegou?">
      <rect x="20" y="70" width="130" height="50" rx="10" class="a2"/><rect x="158" y="70" width="222" height="50" rx="10" class="a3" stroke="var(--c)" stroke-width="1.5"/>
      <text x="85" y="101" text-anchor="middle" style="font-size:18px">Os alunos</text><text x="269" y="101" text-anchor="middle" style="font-size:18px">chegaram cedo.</text>
      <text x="85" y="146" text-anchor="middle" class="c">sujeito</text><text x="85" y="163" text-anchor="middle" class="m">de quem se fala</text>
      <text x="269" y="146" text-anchor="middle" class="c">predicado</text><text x="269" y="163" text-anchor="middle" class="m">o que se diz dele</text>
      <path d="M228 64C210 24 120 24 92 62" class="sa"/><path d="M88 52l4 11 9-7" class="sa"/>
      <rect x="128" y="10" width="110" height="28" rx="14" class="ouro"/><text x="183" y="29" text-anchor="middle" style="fill:#3a2a00">Quem chegou?</text></svg>`,
    'por-sujeitos': `<svg viewBox="0 0 400 214" role="img" aria-label="Tipos de sujeito: simples, o menino correu; composto, Ana e Pedro saíram; oculto, saímos cedo, nós; indeterminado, roubaram meu carro; oração sem sujeito, choveu muito">
      ${[['simples', '<tspan class="c">O menino</tspan> correu.'], ['composto', '<tspan class="c">Ana e Pedro</tspan> saíram.'], ['oculto', 'Saímos cedo. <tspan class="c">(nós)</tspan>'], ['indeterminado', 'Roubaram meu carro. <tspan class="c">(quem?)</tspan>'], ['sem sujeito', 'Choveu muito. Há vagas.']].map(([t, ex], i) =>
        cx(10, 6 + i * 42, 128, 34, t, i === 4 ? 'a2' : 'a3', '', 14) + `<text x="152" y="${28 + i * 42}" style="font-size:15px">${ex}</text>`).join('')}</svg>`,
    'por-objetos': `<svg viewBox="0 0 400 200" role="img" aria-label="Complementos do verbo: comprei pão, objeto direto, sem preposição; gosto de pão, objeto indireto, com preposição; a sopa está quente, verbo de ligação e predicativo">
      ${cx(14, 12, 100, 38, 'Comprei', 'a', 'w', 16)}${seta(118, 31, 196, 31)}${cx(200, 12, 70, 38, 'pão', 'a3', '', 16)}<text x="388" y="28" text-anchor="end" class="c">objeto direto</text><text x="388" y="44" text-anchor="end" class="m">sem preposição</text>
      ${cx(14, 78, 100, 38, 'Gosto', 'a', 'w', 16)}${seta(118, 97, 140, 97)}${cx(144, 80, 44, 34, 'de', 'ouro', '', 15)}${seta(190, 97, 196, 97)}${cx(200, 78, 70, 38, 'pão', 'a3', '', 16)}<text x="388" y="94" text-anchor="end" class="c">objeto indireto</text><text x="388" y="110" text-anchor="end" class="m">com preposição</text>
      ${cx(14, 144, 100, 38, 'A sopa', 'a2', '', 16)}<text x="155" y="170" text-anchor="middle" style="font-size:15px">está</text><text x="155" y="192" text-anchor="middle" class="m" style="font-size:10px">ligação</text>${cx(200, 144, 70, 38, 'quente', 'a3', '', 16)}<text x="388" y="160" text-anchor="end" class="c">predicativo</text><text x="388" y="176" text-anchor="end" class="m">qualidade do sujeito</text></svg>`,
    'por-concord': `<svg viewBox="0 0 400 200" role="img" aria-label="Concordância: em Os meninos chegaram, as marcas de plural do sujeito puxam o verbo para o plural. Mas haver no sentido de existir fica no singular: havia muitos problemas">
      <text x="200" y="50" text-anchor="middle" style="font-size:22px">O<tspan class="c">s</tspan> menino<tspan class="c">s</tspan> chegar<tspan class="c">am</tspan>.</text>
      <text x="200" y="80" text-anchor="middle" class="m">o plural do sujeito manda no verbo</text>
      <text x="200" y="104" text-anchor="middle" class="c">mas haver (= existir) fica sempre no singular</text>
      <rect x="10" y="118" width="380" height="72" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/>
      <text x="40" y="148" style="font-size:18px"><tspan class="c">Havia</tspan> muitos problemas.</text>${certo(350, 142)}
      <text x="40" y="176" style="font-size:15px;text-decoration:line-through" class="m">Haviam muitos problemas.</text>${errado(350, 171)}</svg>`,
    'por-regencia': `<svg viewBox="0 0 400 196" role="img" aria-label="Regência: assistir ao filme; ir ao médico; gostar de música; namorar o Pedro, sem preposição; preferir chá a café">
      ${[['assistir', 'a', 'o filme'], ['ir', 'a', 'o médico'], ['gostar', 'de', 'música'], ['namorar', '–', 'o Pedro'], ['preferir chá', 'a', 'café']].map(([v, p, c], i) =>
        cx(14, 6 + i * 38, 124, 30, v, 'a', 'w', 14) + `<path d="M138 ${21 + i * 38}h22" class="s"/>` + cx(160, 8 + i * 38, 40, 26, p, p === '–' ? 'bg' : 'ouro', '', 14) + `<path d="M200 ${21 + i * 38}h22" class="s"/>` + cx(222, 6 + i * 38, 104, 30, c, 'a3', '', 14) + (p === 'a' && c.startsWith('o ') ? `<text x="336" y="${26 + i * 38}" class="c" style="font-size:13px">→ ao</text>` : '')).join('')}</svg>`,
    'por-crase': `<svg viewBox="0 0 400 150" role="img" aria-label="Crase: a preposição a mais o artigo a resulta em à, com acento grave">
      ${cx(30, 30, 80, 60, 'a', 'ouro', '', 34)}<text x="70" y="114" text-anchor="middle">preposição</text><text x="70" y="132" text-anchor="middle" class="m">pedida pelo verbo</text>
      <text x="138" y="72" text-anchor="middle" style="font-size:30px">+</text>
      ${cx(166, 30, 80, 60, 'a', 'a2', '', 34)}<text x="206" y="114" text-anchor="middle">artigo</text><text x="206" y="132" text-anchor="middle" class="m">da palavra feminina</text>
      <text x="274" y="72" text-anchor="middle" style="font-size:30px">=</text>
      ${cx(300, 24, 84, 72, 'à', 'a', 'w', 42)}<text x="342" y="114" text-anchor="middle" class="c">crase</text><text x="342" y="132" text-anchor="middle" class="m">acento grave</text></svg>`,
    'por-crase-teste': `<svg viewBox="0 0 400 190" role="img" aria-label="Teste da crase: troque por uma palavra masculina. Vou à escola vira vou ao colégio, então há crase. Conheço a escola vira conheço o colégio, então não há crase">
      <rect x="10" y="10" width="380" height="80" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/>
      <text x="26" y="40" style="font-size:16px">Vou <tspan class="c">à</tspan> escola</text><text x="172" y="40" style="font-size:16px">→</text><text x="198" y="40" style="font-size:16px">Vou <tspan class="c">ao</tspan> colégio</text>${certo(370, 35)}
      <text x="26" y="72" class="m">virou "ao": tem crase</text>
      <rect x="10" y="100" width="380" height="80" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/>
      <text x="26" y="130" style="font-size:16px">Conheço <tspan class="c">a</tspan> escola</text><text x="172" y="130" style="font-size:16px">→</text><text x="198" y="130" style="font-size:16px">Conheço <tspan class="c">o</tspan> colégio</text>${errado(370, 125)}
      <text x="26" y="162" class="m">virou "o": sem crase</text></svg>`,
    'por-virgula': `<svg viewBox="0 0 400 200" role="img" aria-label="A vírgula: não separe sujeito e verbo; use vírgula em listas, no vocativo e no aposto">
      <text x="20" y="34" style="font-size:16px">Os alunos<tspan class="c" style="font-size:22px">,</tspan> chegaram.</text>${errado(370, 28)}<text x="345" y="33" text-anchor="end" class="m" style="font-size:11px">sujeito | verbo</text>
      <text x="20" y="80" style="font-size:16px">Pão<tspan class="c" style="font-size:20px">,</tspan> leite e café.</text>${certo(370, 74)}<text x="345" y="79" text-anchor="end" class="m" style="font-size:11px">lista</text>
      <text x="20" y="126" style="font-size:16px">Maria<tspan class="c" style="font-size:20px">,</tspan> venha cá!</text>${certo(370, 120)}<text x="345" y="125" text-anchor="end" class="m" style="font-size:11px">vocativo</text>
      <text x="20" y="172" style="font-size:16px">Pelé<tspan class="c" style="font-size:20px">,</tspan> o rei<tspan class="c" style="font-size:20px">,</tspan> brilhou.</text>${certo(370, 166)}<text x="345" y="171" text-anchor="end" class="m" style="font-size:11px">aposto</text>
      <path d="M14 52H386M14 98H386M14 144H386" class="ln"/></svg>`,
    'por-virgula-sentido': `<svg viewBox="0 0 400 160" role="img" aria-label="Uma vírgula muda o sentido: Não, espere significa que a pessoa deve esperar; Não espere significa que não deve esperar">
      <rect x="10" y="14" width="185" height="132" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/><rect x="205" y="14" width="185" height="132" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/>
      <text x="102" y="58" text-anchor="middle" style="font-size:22px">Não<tspan class="c">,</tspan> espere.</text><text x="297" y="58" text-anchor="middle" style="font-size:22px">Não espere.</text>
      <text x="102" y="96" text-anchor="middle" class="c">fique!</text><text x="102" y="118" text-anchor="middle" class="m">a pessoa deve esperar</text>
      <text x="297" y="96" text-anchor="middle" class="c">vá embora!</text><text x="297" y="118" text-anchor="middle" class="m">a pessoa não deve esperar</text></svg>`,
    'por-coesao': `<svg viewBox="0 0 400 190" role="img" aria-label="Coesão: o pronome ela retoma Ana. Conectivos e suas funções: além disso, adição; porém, oposição; portanto, conclusão; pois, explicação">
      <text x="20" y="44" style="font-size:18px"><tspan class="c">Ana</tspan> chegou. <tspan class="c">Ela</tspan> trouxe bolo.</text>
      <path d="M156 54C150 84 46 84 36 56" class="sa"/><path d="M31 64l5-9 8 6" class="sa"/><text x="88" y="92" text-anchor="middle" class="m">retomada</text>
      ${[['além disso', 'adição'], ['porém', 'oposição'], ['portanto', 'conclusão'], ['pois', 'explicação']].map(([c, f], i) => cx(12 + i * 96, 116, 88, 32, c, i % 2 ? 'a2' : 'a3', '', 13) + `<text x="${56 + i * 96}" y="170" text-anchor="middle" class="m">${f}</text>`).join('')}
      <path d="M22 156h0" class="ln"/></svg>`,
    'por-generos': `<svg viewBox="0 0 400 200" role="img" aria-label="Tipos textuais e exemplos de gêneros: narrar, conto e notícia; descrever, retrato e anúncio de imóvel; argumentar, artigo de opinião e redação do Enem; instruir, receita e manual; expor, verbete e aula">
      ${[['narrar', 'conto', 'notícia'], ['descrever', 'retrato', 'anúncio'], ['argumentar', 'artigo', 'redação'], ['instruir', 'receita', 'manual'], ['expor', 'verbete', 'aula']].map(([t, a, b], i) =>
        cx(6 + i * 79, 12, 74, 34, t, 'a', 'w', 11.5) + `<path d="M${43 + i * 79} 48v16" class="s"/>` + cx(10 + i * 79, 66, 66, 30, a, 'a3', '', 12.5) + cx(10 + i * 79, 104, 66, 30, b, 'a3', '', 12.5)).join('')}
      <text x="200" y="162" text-anchor="middle" class="c">tipos são poucos; gêneros, infinitos</text><text x="200" y="182" text-anchor="middle" class="m">um gênero pode misturar vários tipos</text></svg>`,
    'por-figuras': `<svg viewBox="0 0 400 190" role="img" aria-label="Comparação e metáfora: forte como um touro usa o conectivo como; ele é um touro faz a aproximação direta">
      <rect x="10" y="10" width="185" height="110" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/><rect x="205" y="10" width="185" height="110" rx="12" class="bg" stroke="var(--line)" stroke-width="1.5"/>
      <text x="102" y="56" text-anchor="middle" style="font-size:17px">forte <tspan class="c">como</tspan></text><text x="102" y="78" text-anchor="middle" style="font-size:17px">um touro</text><text x="102" y="106" text-anchor="middle" class="m">com conectivo</text>
      <text x="297" y="56" text-anchor="middle" style="font-size:17px">ele <tspan class="c">é</tspan></text><text x="297" y="78" text-anchor="middle" style="font-size:17px">um touro</text><text x="297" y="106" text-anchor="middle" class="m">direto, sem conectivo</text>
      <text x="102" y="150" text-anchor="middle" class="c g">comparação</text><text x="297" y="150" text-anchor="middle" class="c g">metáfora</text>
      <text x="200" y="180" text-anchor="middle" class="m">a mesma ideia: força</text></svg>`,
    'por-escolas': `<svg viewBox="0 34 400 148" role="img" aria-label="Linha do tempo da literatura brasileira até o fim do século XIX: Quinhentismo em 1500, Barroco em 1601, Arcadismo em 1768, Romantismo em 1836 e Realismo em 1881">
      ${linha([[40, '1500', 'Quinhentismo', 'Caminha', true], [120, '1601', 'Barroco', 'Gregório', false], [200, '1768', 'Arcadismo', 'Gonzaga', true], [280, '1836', 'Romantismo', 'Alencar', false], [360, '1881', 'Realismo', 'Machado', true]])}</svg>`,
    'por-modernismo': `<svg viewBox="0 34 400 148" role="img" aria-label="Fases do Modernismo: 1922, Semana de Arte Moderna, Mário e Oswald de Andrade; 1930, romance regionalista e Drummond; 1945, Guimarães Rosa, Clarice Lispector e João Cabral">
      ${linha([[70, '1922', 'Semana de Arte', 'Mário, Oswald', true], [200, '1930', 'Regionalismo', 'Graciliano, Drummond', false], [330, '1945', 'Geração de 45', 'Rosa, Clarice', true]])}</svg>`
  });

  Object.assign(window.AULAS = window.AULAS || {}, {
    'por-1-1': [
      { h: 'Letra é escrita; fonema é som', fig: 'por-letra-som', leg: 'Contar letras e contar sons dá resultados diferentes.',
        txt: '<p>A <b>letra</b> é o sinal que vemos no papel. O <b>fonema</b> é o som que ouvimos. Muitas vezes eles não coincidem:</p><ul><li>em <b>hora</b>, o <b>h</b> é mudo: 4 letras, 3 fonemas;</li><li>em <b>táxi</b>, o <b>x</b> soa "ks": 4 letras, 5 fonemas;</li><li>em <b>chuva</b>, o <b>ch</b> forma um som só.</li></ul>' },
      { h: 'Dígrafos e encontros',
        txt: '<p><b>Dígrafo</b> é um par de letras que representa <b>um único som</b>: ch, lh, nh, rr, ss, sc, xc, e qu/gu quando o u não é pronunciado (queijo, guerra).</p><p>Já o <b>encontro consonantal</b> junta duas consoantes que <b>soam as duas</b>: <b>pr</b>ato, <b>bl</b>usa, li<b>vr</b>o.</p>',
        nota: ['atencao', 'Em "carro" e "passo", rr e ss ficam em sílabas diferentes na separação: car-ro, pas-so. Mesmo assim, são um som só.'] },
      { h: 'Sílabas', fig: 'por-silabas', leg: 'Classificação pelo número de sílabas.',
        txt: '<p>Toda sílaba tem uma <b>vogal</b> no centro. Pelo número de sílabas, a palavra é monossílaba, dissílaba, trissílaba ou polissílaba (quatro ou mais).</p>',
        nota: ['lembre', 'Letra ≠ fonema. Dígrafo: duas letras, um som. Conte as sílabas batendo palmas: bor-bo-le-ta, quatro palmas.'] }
    ],
    'por-1-2': [
      { h: 'A sílaba mais forte', fig: 'por-tonica', leg: 'Conte a partir do fim da palavra.',
        txt: '<p>Toda palavra com mais de uma sílaba tem uma <b>sílaba tônica</b>, pronunciada com mais força. Conforme a posição dela, contando do fim, a palavra é <b>oxítona</b>, <b>paroxítona</b> ou <b>proparoxítona</b>.</p>' },
      { h: 'As regras que mais caem', fig: 'por-acento', leg: 'A mesma terminação, regras opostas.',
        txt: '<ul><li><b>Proparoxítonas</b>: todas acentuadas (médico, pássaro, último).</li><li><b>Oxítonas</b> terminadas em a, e, o, em, ens: acentuadas (sofá, você, avô, também).</li><li><b>Paroxítonas</b>: acentuadas quando <b>não</b> terminam assim, como em l, r, x, i, us, ão (fácil, açúcar, tórax, júri, órgão).</li></ul>',
        nota: ['curiosidade', 'É por isso que "jovem" não tem acento, mas "também" tem: a primeira é paroxítona, a segunda é oxítona.'] }
    ],
    'por-1-3': [
      { h: 'Mas, mais, mal, mau', fig: 'por-mas-mais', leg: 'Troque pela palavra de teste e veja se a frase continua certa.',
        txt: '<p>Quatro palavras que soam parecido e confundem muita gente. O truque é sempre <b>trocar</b>: se cabe "porém", é <b>mas</b>; se cabe "bem", é <b>mal</b>; se cabe "bom", é <b>mau</b>.</p>' },
      { h: 'Os quatro porquês', fig: 'por-porques', leg: 'Separado nas perguntas, junto nas respostas.',
        txt: '<p>Uma dica: "por que" separado costuma equivaler a <b>"por qual motivo"</b>. "Porque" junto equivale a <b>"pois"</b>. O acento só aparece quando a palavra é tônica: no <b>fim da frase</b> ou como <b>substantivo</b>.</p>' },
      { h: 'Há ou a?', fig: 'por-ha-a', leg: 'Passado com h; futuro e distância sem h.',
        txt: '<p>Se dá para trocar por <b>"faz"</b>, é <b>há</b>: "Moro aqui há cinco anos" (faz cinco anos). Para o futuro ou para distâncias, use <b>a</b>: "Volto daqui a dois dias", "a cem metros".</p>',
        nota: ['atencao', 'Não diga "há cinco anos atrás": o "há" já indica passado. Prefira "há cinco anos" ou "cinco anos atrás".'] }
    ],
    'por-2-1': [
      { h: 'Nomes e qualidades', fig: 'por-classes', leg: 'Cada palavra tem uma classe, de acordo com o papel que exerce.',
        txt: '<p>O <b>substantivo</b> nomeia: pessoas, coisas, lugares, sentimentos. O <b>adjetivo</b> caracteriza o substantivo. O <b>artigo</b> o antecede, definindo (o, a) ou indefinindo (um, uma).</p>' },
      { h: 'Tipos de substantivo',
        txt: '<ul><li><b>Próprio</b> × <b>comum</b>: Maria, Brasil × menina, país.</li><li><b>Concreto</b> × <b>abstrato</b>: mesa, fada × amor, beleza, corrida.</li><li><b>Coletivo</b>: um grupo no singular: cardume (peixes), alcateia (lobos), arquipélago (ilhas).</li></ul><p>O adjetivo <b>concorda</b> com o substantivo: menino alto, meninas altas.</p>',
        nota: ['curiosidade', 'A mesma palavra muda de classe: "o <b>jovem</b> chegou" (substantivo) e "o rapaz <b>jovem</b> chegou" (adjetivo). O que decide é a função na frase.'] }
    ],
    'por-2-2': [
      { h: 'O verbo e o tempo', fig: 'por-tempos', leg: 'O verbo localiza a ação no tempo.',
        txt: '<p>O <b>verbo</b> é a palavra que indica ação, estado ou fenômeno da natureza. É a classe que mais varia: muda com a <b>pessoa</b> (eu, tu, ele…), o <b>número</b>, o <b>tempo</b> e o <b>modo</b> (indicativo, subjuntivo, imperativo).</p>' },
      { h: 'O advérbio', fig: 'por-adverbio', leg: 'Perguntas ao verbo revelam os advérbios.',
        txt: '<p>O <b>advérbio</b> dá circunstâncias ao verbo: <b>quando</b>, <b>onde</b>, <b>como</b>, <b>quanto</b>. Também pode intensificar um adjetivo (<b>muito</b> bonito) ou outro advérbio (<b>bem</b> cedo). Não varia: "elas estão <b>meio</b> cansadas".</p>',
        nota: ['lembre', 'Muitos advérbios de modo terminam em -mente: rapidamente, calmamente, felizmente.'] }
    ],
    'por-2-3': [
      { h: 'Pronomes e preposições',
        txt: '<p>O <b>pronome</b> evita repetições: "Ana chegou. <b>Ela</b> trouxe bolo". Há pronomes <b>pessoais</b> (eu, tu, ele), <b>possessivos</b> (meu, seu), <b>demonstrativos</b> (este, esse, aquele) e <b>relativos</b> (que, o qual, onde).</p><p>A <b>preposição</b> liga palavras: casa <b>de</b> praia, vou <b>para</b> casa, café <b>com</b> leite. Junta-se a artigos: <b>do</b> (de + o), <b>na</b> (em + a), <b>ao</b> (a + o).</p>',
        nota: ['exemplo', 'Este (perto de mim), esse (perto de você), aquele (longe de nós dois): "Este livro aqui, esse aí e aquele lá".'] },
      { h: 'Conjunções', fig: 'por-conectivos', leg: 'Troque a conjunção e o sentido muda.',
        txt: '<p>A <b>conjunção</b> liga orações e diz qual é a relação entre elas. Escolher a conjunção é escolher o raciocínio do texto.</p>' }
    ],
    'por-3-1': [
      { h: 'Frase, oração e período',
        txt: '<ul><li><b>Frase</b>: qualquer enunciado com sentido. "Fogo!" já é frase.</li><li><b>Oração</b>: enunciado organizado em torno de um <b>verbo</b>.</li><li><b>Período</b>: frase com uma oração (simples) ou mais (composto).</li></ul><p>"Cheguei, tomei banho e dormi": três verbos, três orações, um período composto.</p>' },
      { h: 'Sujeito e predicado', fig: 'por-suj-pred', leg: 'A pergunta "quem?" feita ao verbo encontra o sujeito.',
        txt: '<p>Na oração, o <b>sujeito</b> é o termo de quem se fala; o <b>predicado</b>, aquilo que se diz dele. O núcleo do predicado normalmente é o verbo.</p>',
        nota: ['atencao', 'O sujeito nem sempre vem primeiro: "Chegaram <b>os convidados</b>". Pergunte "quem chegou?" e ele aparece.'] }
    ],
    'por-3-2': [
      { h: 'Cinco situações', fig: 'por-sujeitos', leg: 'Os tipos de sujeito, com exemplos.',
        txt: '<p>O sujeito pode ter <b>um núcleo</b> (simples) ou <b>vários</b> (composto). Pode estar <b>escondido</b>, revelado pela terminação do verbo (oculto). Pode existir sem ser identificado (indeterminado). E há orações <b>sem sujeito</b>.</p>' },
      { h: 'Indeterminado ou inexistente?',
        txt: '<p><b>Indeterminado</b>: alguém fez, mas não se diz quem. "<b>Falaram</b> de você", "<b>Precisa-se</b> de vendedores".</p><p><b>Sem sujeito</b>: ninguém faz a ação. Acontece com fenômenos da natureza (choveu, amanheceu), com <b>haver</b> = existir (há vagas) e com <b>fazer</b> e <b>haver</b> indicando tempo (faz um ano, há um ano).</p>',
        nota: ['lembre', 'Quem? Responde com um nome: simples ou composto. Responde com nós/eu pela terminação: oculto. Ninguém sabe: indeterminado. Não faz sentido perguntar: sem sujeito.'] }
    ],
    'por-3-3': [
      { h: 'O verbo pede ou não pede?', fig: 'por-objetos', leg: 'Objeto direto, objeto indireto e predicativo.',
        txt: '<p>Pergunte ao verbo <b>"o quê?"</b> ou <b>"de quê? a quem?"</b>. Se ele exige resposta, é <b>transitivo</b>. O complemento sem preposição é o <b>objeto direto</b>; com preposição obrigatória, o <b>objeto indireto</b>.</p><p>O verbo de <b>ligação</b> (ser, estar, parecer, ficar, continuar) não indica ação: liga o sujeito a uma qualidade, o <b>predicativo</b>.</p>' },
      { h: 'Os adjuntos',
        txt: '<p>Os <b>adjuntos</b> são acessórios: tirá-los não estraga a oração.</p><ul><li><b>Adjunto adnominal</b> acompanha o substantivo: <b>o meu</b> gato <b>preto</b>.</li><li><b>Adjunto adverbial</b> dá circunstâncias: saí <b>cedo</b>, <b>com pressa</b>, <b>de carro</b>.</li></ul>',
        nota: ['exemplo', '"<b>Ontem</b>, <b>o</b> menino <b>esperto</b> comprou pão <b>na padaria</b>." Tire os adjuntos e sobra: "Menino comprou pão".'] }
    ],
    'por-4-1': [
      { h: 'O sujeito manda', fig: 'por-concord', leg: 'Plural chama plural; haver de existir fica no singular.',
        txt: '<p>Na <b>concordância verbal</b>, o verbo acompanha o sujeito em pessoa e número. Na <b>concordância nominal</b>, artigos, adjetivos e pronomes acompanham o substantivo em gênero e número.</p>' },
      { h: 'Casos que pegam',
        txt: '<ul><li><b>Haver</b> (existir) e <b>fazer</b> (tempo): sempre no singular. "Havia dez pessoas", "Faz três dias".</li><li><b>Sujeito depois do verbo</b>: concorda do mesmo jeito. "Faltam dois alunos".</li><li><b>A gente</b>: verbo no singular. "A gente vai", não "a gente vamos".</li><li><b>Meio</b> = um pouco: não varia. <b>Bastante</b> = muitos: varia ("bastantes livros").</li></ul>',
        nota: ['atencao', '"Faltou" ou "faltaram"? Ache o sujeito: "Faltaram <b>dois alunos</b>". Dois alunos faltaram: plural.'] }
    ],
    'por-4-2': [
      { h: 'Verbos e suas preposições', fig: 'por-regencia', leg: 'Cada verbo tem sua regência.',
        txt: '<p><b>Regência</b> é a relação de dependência entre um termo e seu complemento. Às vezes a regência muda o sentido do verbo:</p><ul><li><b>assistir o</b> paciente = ajudar;</li><li><b>assistir ao</b> filme = ver;</li><li><b>aspirar o</b> ar = respirar;</li><li><b>aspirar ao</b> cargo = desejar.</li></ul>',
        nota: ['curiosidade', 'Na fala do Brasil, "assisti o jogo" e "vou no médico" são muito comuns. A norma culta, cobrada em provas e textos formais, pede "assisti ao jogo" e "vou ao médico".'] },
      { h: 'Preferir e obedecer',
        txt: '<p><b>Preferir</b> já contém a ideia de "mais": prefere-se uma coisa <b>a</b> outra. "Prefiro chá <b>a</b> café", nunca "mais chá do que café".</p><p><b>Obedecer</b> e <b>desobedecer</b> pedem <b>a</b>: obedecer <b>aos</b> pais, desobedecer <b>às</b> regras.</p>' }
    ],
    'por-4-3': [
      { h: 'O que é a crase', fig: 'por-crase', leg: 'Duas letras a que se fundem num só som.',
        txt: '<p>A crase é a fusão de dois "a": a <b>preposição</b>, exigida por um verbo ou nome, e o <b>artigo</b> feminino. É marcada pelo acento grave: <b>à</b>. Também ocorre com "aquele", "aquela" e "aquilo": <b>àquele</b>.</p>' },
      { h: 'O teste do masculino', fig: 'por-crase-teste', leg: 'Se aparecer "ao", há crase.',
        txt: '<p><b>Nunca há crase</b>: antes de palavra masculina (a pé, a cavalo), antes de verbo (começou a chover) e antes de pronomes como ela, você, esta (entreguei a ela).</p><p><b>Sempre há crase</b>: nas horas (<b>às</b> 10h) e em locuções femininas (<b>à</b> noite, <b>às</b> pressas, <b>à</b> vontade).</p>',
        nota: ['lembre', 'Vou a Roma, volto de Roma: sem crase. Vou à Bahia, volto da Bahia: com crase. "Se volto da, crase há; se volto de, crase pra quê?"'] }
    ],
    'por-5-1': [
      { h: 'Onde a vírgula entra', fig: 'por-virgula', leg: 'A regra proibida e os usos mais comuns.',
        txt: '<p>A vírgula marca uma <b>pausa organizada</b>, não uma respiração qualquer. A primeira regra é negativa: <b>nunca</b> entre sujeito e verbo, nem entre verbo e complemento.</p><p>Ela separa itens de listas, o <b>vocativo</b> (a quem se fala), o <b>aposto</b> (explicação) e o adjunto adverbial deslocado ("Ontem, choveu").</p>' },
      { h: 'Uma vírgula muda tudo', fig: 'por-virgula-sentido', leg: 'Mesmas palavras, sentidos opostos.',
        txt: '<p>Por isso a vírgula não é enfeite. "Vamos comer, crianças!" é um convite; "Vamos comer crianças!" é outra história.</p>',
        nota: ['exemplo', '"Os alunos, que estudaram, passaram" (todos estudaram) × "Os alunos que estudaram passaram" (só os que estudaram).'] }
    ],
    'por-5-2': [
      { h: 'Fazer sentido', txt: '<p>Um texto é <b>coerente</b> quando suas ideias não se contradizem e combinam com o mundo: "Como estava muito frio, fui à praia tomar sol" soa estranho, porque falta lógica entre causa e consequência.</p><p>A coerência depende também do <b>contexto</b>: o que é estranho numa notícia pode ser normal num conto de fadas.</p>' },
      { h: 'Costurar as partes', fig: 'por-coesao', leg: 'Pronomes retomam; conectivos ligam.',
        txt: '<p>A <b>coesão</b> é feita com mecanismos de ligação:</p><ul><li><b>retomada</b> por pronome, sinônimo ou expressão (Ana → ela → a jovem);</li><li><b>conectivos</b> que mostram a relação entre as ideias;</li><li><b>elipse</b>: omitir o que já ficou claro ("Ana chegou e Ø sentou").</li></ul>',
        nota: ['atencao', 'Conectivo errado quebra o texto: "Estava doente, portanto fui trabalhar" diz o contrário do que se quer. O certo seria "mas" ou "mesmo assim".'] }
    ],
    'por-5-3': [
      { h: 'Tipos e gêneros', fig: 'por-generos', leg: 'Os tipos organizam; os gêneros circulam.',
        txt: '<p>O <b>tipo textual</b> é o modo de organizar a linguagem: narrar, descrever, argumentar, instruir, expor. O <b>gênero</b> é a forma concreta que usamos no dia a dia, com função, público e lugar de circulação.</p>' },
      { h: 'A redação do Enem',
        txt: '<p>É um texto <b>dissertativo-argumentativo</b> em prosa, com cerca de 30 linhas:</p><ul><li><b>introdução</b> com a tese (sua opinião);</li><li><b>desenvolvimento</b> com dois argumentos fundamentados;</li><li><b>conclusão</b> com uma <b>proposta de intervenção</b>: quem faz, o quê, como, para quê.</li></ul>',
        nota: ['lembre', 'A banca avalia 5 competências de 200 pontos: norma culta, tema e repertório, argumentação, coesão e proposta de intervenção.'] }
    ],
    'por-6-1': [
      { h: 'Comparar e transformar', fig: 'por-figuras', leg: 'A diferença está no conectivo.',
        txt: '<p>As <b>figuras de linguagem</b> afastam as palavras do sentido literal para dar força, beleza ou humor. As mais importantes aproximam ideias: a <b>comparação</b> usa conectivo (como, tal qual); a <b>metáfora</b> faz a aproximação direta.</p>' },
      { h: 'Outras figuras',
        txt: '<ul><li><b>Hipérbole</b>: exagero. "Morri de rir."</li><li><b>Prosopopeia</b> (personificação): "As estrelas piscavam para nós."</li><li><b>Ironia</b>: o contrário do que se pensa. "Que belo dia!", num temporal.</li><li><b>Metonímia</b>: troca por proximidade. "Li Machado", "tomei dois copos".</li><li><b>Antítese</b>: ideias opostas lado a lado. "Ri e chora ao mesmo tempo."</li><li><b>Eufemismo</b>: suaviza. "Ele partiu" por "ele morreu".</li></ul>',
        nota: ['pense', 'Quando alguém diz "estou morto de cansaço", usa hipérbole. Quantas figuras você usa por dia sem perceber?'] }
    ],
    'por-6-2': [
      { h: 'Do descobrimento ao Arcadismo', fig: 'por-escolas', leg: 'As escolas literárias até o fim do século XIX (datas de marco).',
        txt: '<p>A literatura no Brasil começa com textos de viajantes, como a <b>Carta de Caminha</b>. No <b>Barroco</b> (1601), cheio de contrastes, destacam-se <b>Gregório de Matos</b> e os sermões do padre <b>Antônio Vieira</b>. O <b>Arcadismo</b> (1768) buscou a simplicidade do campo.</p>' },
      { h: 'Romantismo e Realismo',
        txt: '<p>O <b>Romantismo</b> (1836) exaltou o sentimento, a natureza e o índio como herói nacional: <b>José de Alencar</b> (O Guarani, Iracema), <b>Gonçalves Dias</b> ("Minha terra tem palmeiras"), <b>Castro Alves</b> (O Navio Negreiro).</p><p>O <b>Realismo</b> (1881) olhou o lado de dentro e as hipocrisias da sociedade. <b>Machado de Assis</b>, fundador da Academia Brasileira de Letras, é seu maior nome.</p>',
        nota: ['curiosidade', 'Em "Memórias Póstumas de Brás Cubas", o narrador conta a história depois de morto, e dedica o livro "ao verme que primeiro roeu as frias carnes do meu cadáver".'] }
    ],
    'por-6-3': [
      { h: 'A Semana de 22', fig: 'por-modernismo', leg: 'As três fases do Modernismo brasileiro.',
        txt: '<p>Em fevereiro de <b>1922</b>, artistas ocuparam o Theatro Municipal de São Paulo para atacar a arte acadêmica. Defendiam o <b>verso livre</b>, a <b>língua falada</b> no Brasil e uma arte nacional que "devorasse" as influências estrangeiras: a <b>antropofagia</b> de Oswald de Andrade.</p>' },
      { h: 'As gerações seguintes',
        txt: '<p>A <b>geração de 30</b> denunciou a seca, a miséria e a desigualdade: <b>Vidas Secas</b> (Graciliano Ramos), <b>O Quinze</b> (Rachel de Queiroz), <b>Capitães da Areia</b> (Jorge Amado). Na poesia, <b>Drummond</b>, <b>Cecília Meireles</b>, <b>Vinicius de Moraes</b>.</p><p>A <b>geração de 45</b> experimentou com a linguagem: <b>Guimarães Rosa</b> inventou palavras, <b>Clarice Lispector</b> escreveu o fluxo da consciência e <b>João Cabral</b> fez poesia "seca", como uma pedra.</p>',
        nota: ['curiosidade', 'Rachel de Queiroz publicou "O Quinze" com apenas 19 anos e, em 1977, foi a primeira mulher eleita para a Academia Brasileira de Letras.'] }
    ]
  });

  Object.assign(window.QEXTRA = window.QEXTRA || {}, {
    'por-1-1': [
      { t: 'mc', p: 'Em qual palavra NÃO há dígrafo?', o: ['Prato', 'Carro', 'Ninho', 'Queijo'], c: 0, e: 'Pr é encontro consonantal: os dois sons aparecem.' },
      { t: 'lacuna', frase: 'Em "táxi" há 4 letras e ___ fonemas.', o: ['5', '4', '3', '6'], c: 0, e: 'O x soa "ks": t-a-k-s-i.' }
    ],
    'por-1-2': [
      { t: 'mc', p: 'Qual palavra está acentuada corretamente?', o: ['Fácil', 'Jovém', 'Cása', 'Ítem'], c: 0, e: 'Paroxítona terminada em l leva acento. Jovem, casa e item não levam.' },
      { t: 'vf', p: '"Parabéns" leva acento por ser oxítona terminada em -ens.', c: true, e: 'Pa-ra-BÉNS: tônica na última.' }
    ],
    'por-1-3': [
      { t: 'lacuna', frase: 'Ele chegou ___ humorado.', o: ['mal', 'mau', 'mais', 'mas'], c: 0, e: 'O contrário é "bem-humorado", então é mal.' },
      { t: 'lacuna', frase: 'Faltei ___ estava doente.', o: ['porque', 'por que', 'por quê', 'porquê'], c: 0, e: 'Explicação, como resposta: porque = pois.' }
    ],
    'por-2-1': [
      { t: 'mc', p: 'Qual é o coletivo de lobos?', o: ['Alcateia', 'Cardume', 'Enxame', 'Rebanho'], c: 0, e: 'Cardume é de peixes; enxame, de abelhas.' },
      { t: 'vf', p: 'O adjetivo concorda com o substantivo em gênero e número.', c: true, e: 'Casa bonita, casas bonitas, carro bonito.' }
    ],
    'por-2-2': [
      { t: 'mc', p: 'Em "Ela estava muito feliz", "muito" intensifica…', o: ['um adjetivo', 'um verbo', 'um substantivo', 'um artigo'], c: 0, e: 'Feliz é adjetivo; o advérbio pode modificá-lo.' },
      { t: 'lacuna', frase: 'Amanhã nós ___ cedo.', o: ['sairemos', 'saíram', 'sairei', 'sairá'], c: 0, e: 'Futuro na 1ª pessoa do plural.' }
    ],
    'por-2-3': [
      { t: 'mc', p: '"Do" é a junção de…', o: ['de + o', 'de + a', 'em + o', 'a + o'], c: 0, e: 'Preposição de mais artigo o.' },
      { t: 'lacuna', frase: 'Fui à festa, ___ estava cansado.', o: ['embora', 'porque', 'portanto', 'e'], c: 0, e: 'Concessão: algo que poderia impedir, mas não impediu.' }
    ],
    'por-3-1': [
      { t: 'mc', p: 'Quantas orações há em "Cheguei, tomei banho e dormi"?', o: ['Três', 'Uma', 'Duas', 'Quatro'], c: 0, e: 'Três verbos: cheguei, tomei, dormi.' },
      { t: 'vf', p: '"Fogo!" é uma frase, mas não uma oração.', c: true, e: 'Tem sentido, mas não tem verbo.' }
    ],
    'por-3-2': [
      { t: 'mc', p: 'Em "Falaram mal de você", o sujeito é…', o: ['indeterminado', 'oculto', 'simples', 'inexistente'], c: 0, e: 'Alguém falou, mas não se sabe quem.' },
      { t: 'lacuna', frase: 'Em "Amanheceu nublado", a oração não tem ___.', o: ['sujeito', 'verbo', 'predicado', 'sentido'], c: 0, e: 'Fenômeno da natureza: oração sem sujeito.' }
    ],
    'por-3-3': [
      { t: 'mc', p: 'Em "Ela parece cansada", "parece" é verbo…', o: ['de ligação', 'transitivo direto', 'intransitivo', 'transitivo indireto'], c: 0, e: 'Liga o sujeito à qualidade "cansada".' },
      { t: 'mc', p: 'Em "Saí de carro", "de carro" é…', o: ['adjunto adverbial', 'objeto indireto', 'sujeito', 'predicativo'], c: 0, e: 'Indica o meio: circunstância.' }
    ],
    'por-4-1': [
      { t: 'lacuna', frase: 'A gente ___ ao cinema ontem.', o: ['foi', 'fomos', 'foram', 'fui'], c: 0, e: '"A gente" pede verbo na 3ª pessoa do singular.' },
      { t: 'mc', p: 'Qual frase está correta?', o: ['Faltaram dois alunos.', 'Faltou dois alunos.', 'Falta dois alunos.', 'Faltava dois alunos.'], c: 0, e: 'O sujeito "dois alunos" está no plural.' }
    ],
    'por-4-2': [
      { t: 'mc', p: 'Em "Ele aspira ao cargo de diretor", aspirar significa…', o: ['desejar', 'respirar', 'limpar', 'perder'], c: 0, e: 'Com "a", aspirar é desejar; sem, é respirar ou sugar.' },
      { t: 'lacuna', frase: 'As crianças devem obedecer ___ pais.', o: ['aos', 'os', 'nos', 'pelos'], c: 0, e: 'Obedecer a + os pais.' }
    ],
    'por-4-3': [
      { t: 'mc', p: 'Qual frase está correta?', o: ['Saímos às pressas.', 'Saímos as pressas.', 'Andamos à pé.', 'Começou à chover.'], c: 0, e: 'Locução feminina leva crase; pé é masculino; chover é verbo.' },
      { t: 'vf', p: '"Vou à Roma" está correto.', c: false, e: 'Volto de Roma, não "da": vou a Roma, sem crase.' }
    ],
    'por-5-1': [
      { t: 'mc', p: 'Em "Ontem à noite, choveu", a vírgula separa…', o: ['o adjunto adverbial deslocado', 'o vocativo', 'o sujeito', 'o aposto'], c: 0, e: 'A circunstância de tempo veio antes do verbo.' },
      { t: 'vf', p: '"Vamos comer, crianças!" e "Vamos comer crianças!" têm o mesmo sentido.', c: false, e: 'Na primeira, as crianças são chamadas (vocativo).' }
    ],
    'por-5-2': [
      { t: 'mc', p: 'Qual frase tem problema de coerência?', o: ['Estava doente, portanto fui trabalhar.', 'Estava doente, mas fui trabalhar.', 'Estava doente, por isso faltei.', 'Como estava doente, faltei.'], c: 0, e: '"Portanto" indica conclusão, e trabalhar não decorre de estar doente.' },
      { t: 'lacuna', frase: 'O filme é longo; ___, vale cada minuto.', o: ['contudo', 'portanto', 'pois', 'além disso'], c: 0, e: 'Oposição entre "longo" e "vale a pena".' }
    ],
    'por-5-3': [
      { t: 'mc', p: 'Qual elemento é obrigatório na conclusão da redação do Enem?', o: ['Proposta de intervenção', 'Um poema', 'Uma pergunta ao leitor', 'Um diálogo'], c: 0, e: 'Quem faz, o quê, como e para quê.' },
      { t: 'mc', p: 'Um manual de instruções é predominantemente…', o: ['injuntivo', 'narrativo', 'descritivo', 'argumentativo'], c: 0, e: 'Dá ordens e instruções ao leitor.' }
    ],
    'por-6-1': [
      { t: 'mc', p: '"Ele partiu desta para melhor" é um…', o: ['eufemismo', 'hipérbole', 'antítese', 'metáfora pura'], c: 0, e: 'Suaviza a ideia de morrer.' },
      { t: 'vf', p: '"As estrelas piscavam para nós" é uma prosopopeia.', c: true, e: 'Piscar é ação humana dada às estrelas.' }
    ],
    'por-6-2': [
      { t: 'mc', p: 'Quem escreveu "Iracema"?', o: ['José de Alencar', 'Machado de Assis', 'Castro Alves', 'Gregório de Matos'], c: 0, e: 'Romance indianista de 1865.' },
      { t: 'mc', p: '"Minha terra tem palmeiras, / Onde canta o Sabiá" é de…', o: ['Gonçalves Dias', 'Castro Alves', 'Drummond', 'Olavo Bilac'], c: 0, e: 'É a "Canção do Exílio", de 1843.' }
    ],
    'por-6-3': [
      { t: 'mc', p: 'A "antropofagia" modernista propunha…', o: ['devorar influências estrangeiras e criar algo brasileiro', 'copiar a arte europeia', 'voltar ao Romantismo', 'proibir estrangeirismos'], c: 0, e: 'Manifesto Antropófago, de Oswald de Andrade, 1928.' },
      { t: 'lacuna', frase: '"O Quinze" foi escrito por ___.', o: ['Rachel de Queiroz', 'Clarice Lispector', 'Cecília Meireles', 'Graciliano Ramos'], c: 0, e: 'Sobre a seca de 1915 no Ceará.' }
    ]
  });

  Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
    'por-1-1': { apos: 0, p: 'Quantos fonemas há em "chuva"?', o: ['4', '5'], c: 0, e: 'Ch é um som só: /x/-u-v-a.' },
    'por-1-2': { apos: 0, p: '"Sábado" é…', o: ['proparoxítona', 'paroxítona'], c: 0, e: 'SÁ-ba-do: antepenúltima.' },
    'por-1-3': { apos: 1, p: '"___ você não veio?"', o: ['Por que', 'Porque'], c: 0, e: 'Pergunta: separado e sem acento.' },
    'por-2-1': { apos: 0, p: 'Em "dia feliz", "feliz" é…', o: ['adjetivo', 'substantivo'], c: 0, e: 'Caracteriza o substantivo dia.' },
    'por-2-2': { apos: 0, p: '"Vender" é da…', o: ['2ª conjugação', '3ª conjugação'], c: 0, e: 'Termina em -er.' },
    'por-2-3': { apos: 0, p: '"Na" é a junção de…', o: ['em + a', 'de + a'], c: 0, e: 'Preposição em mais artigo a.' },
    'por-3-1': { apos: 0, p: 'Quantas orações em "Vim, vi e venci"?', o: ['Três', 'Uma'], c: 0, e: 'Três verbos, três orações.' },
    'por-3-2': { apos: 0, p: '"Faz frio hoje" tem sujeito?', o: ['Não: oração sem sujeito', 'Sim: frio'], c: 0, e: 'Fazer indicando tempo climático é impessoal.' },
    'por-3-3': { apos: 0, p: 'Em "Preciso de ajuda", "de ajuda" é…', o: ['objeto indireto', 'objeto direto'], c: 0, e: 'Tem preposição exigida pelo verbo.' },
    'por-4-1': { apos: 0, p: 'Qual está certa?', o: ['Houve muitos acidentes.', 'Houveram muitos acidentes.'], c: 0, e: 'Haver = existir/ocorrer: singular.' },
    'por-4-2': { apos: 0, p: 'Qual segue a norma culta?', o: ['Assisti ao filme.', 'Assisti o filme.'], c: 0, e: 'Assistir (ver) pede a.' },
    'por-4-3': { apos: 0, p: '"Fui ___ farmácia."', o: ['à', 'a'], c: 0, e: 'Fui ao mercado → fui à farmácia.' },
    'por-5-1': { apos: 0, p: '"João, venha cá": a vírgula marca o…', o: ['vocativo', 'aposto'], c: 0, e: 'João é a pessoa chamada.' },
    'por-5-2': { apos: 0, p: 'Um texto com contradições tem problema de…', o: ['coerência', 'acentuação'], c: 0, e: 'Coerência é o sentido lógico do todo.' },
    'por-5-3': { apos: 0, p: 'Uma receita de bolo é…', o: ['um gênero de tipo injuntivo', 'um tipo narrativo'], c: 0, e: 'O gênero receita organiza-se por instruções.' },
    'por-6-1': { apos: 0, p: '"Rápido como um raio" é…', o: ['comparação', 'metáfora'], c: 0, e: 'Tem o conectivo "como".' },
    'por-6-2': { apos: 0, p: 'Qual escola veio primeiro?', o: ['Barroco', 'Romantismo'], c: 0, e: 'Barroco: século XVII. Romantismo: século XIX.' },
    'por-6-3': { apos: 0, p: 'A Semana de Arte Moderna foi em…', o: ['São Paulo, 1922', 'Rio de Janeiro, 1889'], c: 0, e: 'No Theatro Municipal de São Paulo.' }
  });

  /* Minijogos: classificar (grupos) e caçar o erro (erro). Em "erro", e é o índice da palavra errada (separando por espaços). */
  Object.assign(window.JOGOS = window.JOGOS || {}, {
    'por-1-1': { t: 'grupos', p: 'Dígrafo (um som) ou encontro consonantal (dois sons)?', grupos: ['Dígrafo', 'Encontro'], itens: [
      ['ch de chave', 0], ['pr de prato', 1], ['lh de filho', 0], ['bl de blusa', 1], ['nh de ninho', 0], ['tr de trem', 1], ['rr de carro', 0], ['cl de clube', 1]] },
    'por-1-2': { t: 'grupos', p: 'Classifique pela sílaba tônica', grupos: ['Oxítona', 'Paroxítona', 'Proparoxítona'], itens: [
      ['café', 0], ['mesa', 1], ['lâmpada', 2], ['também', 0], ['fácil', 1], ['médico', 2], ['jacaré', 0], ['caderno', 1], ['árvore', 2]] },
    'por-1-3': { t: 'erro', p: 'Ache a palavra escrita errado', frases: [
      { f: 'Eu queria ir, mais estava chovendo.', e: 3, c: 'mas', x: 'Oposição: troque por "porém".' },
      { f: 'Ele é um homem muito mal.', e: 5, c: 'mau.', x: 'Contrário de bom.' },
      { f: 'Porque você não veio ontem?', e: 0, c: 'Por que', x: 'Pergunta: separado.' },
      { f: 'Moro nesta cidade a dez anos.', e: 3, c: 'há', x: 'Tempo passado: há (= faz).' },
      { f: 'Volto daqui há duas semanas.', e: 2, c: 'a', x: 'Futuro: a, sem h.' }] },
    'por-2-1': { t: 'grupos', p: 'Qual é a classe da palavra?', grupos: ['Substantivo', 'Adjetivo', 'Artigo'], itens: [
      ['saudade', 0], ['bonito', 1], ['os', 2], ['Brasil', 0], ['alegre', 1], ['uma', 2], ['cardume', 0], ['azul', 1], ['a', 2]] },
    'por-2-2': { t: 'grupos', p: 'Verbo ou advérbio?', grupos: ['Verbo', 'Advérbio'], itens: [
      ['correu', 0], ['ontem', 1], ['choveu', 0], ['devagar', 1], ['estava', 0], ['aqui', 1], ['cantarei', 0], ['rapidamente', 1]] },
    'por-2-3': { t: 'grupos', p: 'Qual é a ideia da conjunção?', grupos: ['Soma', 'Oposição', 'Causa'], itens: [
      ['e', 0], ['mas', 1], ['porque', 2], ['além disso', 0], ['porém', 1], ['pois', 2], ['nem', 0], ['contudo', 1], ['já que', 2]] },
    'por-3-1': { t: 'grupos', p: 'O trecho em MAIÚSCULAS é sujeito ou predicado?', grupos: ['Sujeito', 'Predicado'], itens: [
      ['OS ALUNOS chegaram cedo.', 0, 'Quem chegou? Os alunos'], ['Os alunos CHEGARAM CEDO.', 1], ['Chegaram AS CARTAS.', 0, 'O sujeito pode vir depois do verbo'], ['O vento DERRUBOU A ÁRVORE.', 1],
      ['MEU IRMÃO mora longe.', 0], ['A sopa ESTÁ QUENTE.', 1], ['Na festa, dançou A NOIVA.', 0, 'Quem dançou? A noiva'], ['Ana e Pedro SAÍRAM.', 1]] },
    'por-3-2': { t: 'grupos', p: 'Qual é o tipo de sujeito?', grupos: ['Oculto', 'Indeterminado', 'Sem sujeito'], itens: [
      ['Saímos cedo.', 0], ['Roubaram meu carro.', 1], ['Choveu muito.', 2], ['Cheguei tarde.', 0], ['Precisa-se de ajuda.', 1], ['Há vagas.', 2], ['Vamos juntos?', 0], ['Falaram de você.', 1], ['Faz frio.', 2]] },
    'por-3-3': { t: 'grupos', p: 'Que termo é o destacado em MAIÚSCULAS?', grupos: ['Objeto direto', 'Objeto indireto', 'Predicativo'], itens: [
      ['Comprei PÃO.', 0], ['Gosto DE PÃO.', 1], ['Ela está CANSADA.', 2], ['Li O LIVRO.', 0], ['Preciso DE AJUDA.', 1], ['O céu ficou ESCURO.', 2], ['Vi VOCÊ.', 0], ['Obedeça AOS PAIS.', 1]] },
    'por-4-1': { t: 'erro', p: 'Ache o erro de concordância', frases: [
      { f: 'Haviam muitas pessoas na fila.', e: 0, c: 'Havia', x: 'Haver = existir: singular.' },
      { f: 'Os meninos chegou atrasados.', e: 2, c: 'chegaram', x: 'Sujeito plural, verbo plural.' },
      { f: 'Fazem dois anos que me mudei.', e: 0, c: 'Faz', x: 'Fazer indicando tempo: singular.' },
      { f: 'A gente vamos sair hoje.', e: 2, c: 'vai', x: '"A gente" pede singular.' },
      { f: 'Ela ficou meia preocupada.', e: 2, c: 'meio', x: 'Meio = um pouco: não varia.' }] },
    'por-4-2': { t: 'erro', p: 'Ache o erro de regência (norma culta)', frases: [
      { f: 'Ontem assisti o jogo inteiro.', e: 2, c: 'ao', x: 'Assistir (ver) pede a.' },
      { f: 'Ela namora com o Pedro.', e: 2, c: '(sem preposição)', x: 'Namorar não pede preposição: ela namora o Pedro.' },
      { f: 'Amanhã vou no médico cedo.', e: 2, c: 'ao', x: 'Verbo ir pede a.' },
      { f: 'Devemos obedecer as regras.', e: 2, c: 'às', x: 'Obedecer a + as regras.' }] },
    'por-4-3': { t: 'erro', p: 'Ache o erro de crase', frases: [
      { f: 'Fomos à pé até a escola.', e: 1, c: 'a', x: 'Pé é masculino: sem crase.' },
      { f: 'A aula começa as oito horas.', e: 3, c: 'às', x: 'Horas determinadas levam crase.' },
      { f: 'Ela começou à estudar cedo.', e: 2, c: 'a', x: 'Antes de verbo não há crase.' },
      { f: 'Entreguei o livro à ele.', e: 3, c: 'a', x: 'Antes de pronome pessoal, não há crase.' },
      { f: 'Vou a farmácia agora.', e: 1, c: 'à', x: 'Vou ao mercado → vou à farmácia.' }] },
    'por-5-1': { t: 'erro', p: 'Ache a palavra com a vírgula errada (ou faltando)', frases: [
      { f: 'Os alunos, chegaram cedo.', e: 1, c: 'alunos', x: 'Não se separa sujeito e verbo.' },
      { f: 'Comprei, pão e leite.', e: 0, c: 'Comprei', x: 'Não se separa verbo e objeto.' },
      { f: 'Maria venha cá agora!', e: 0, c: 'Maria,', x: 'O vocativo vai entre vírgulas.' },
      { f: 'Estudei muito mas não passei.', e: 1, c: 'muito,', x: 'Vírgula antes de "mas".' }] },
    'por-5-2': { t: 'grupos', p: 'Qual é a função do conectivo?', grupos: ['Adição', 'Oposição', 'Conclusão'], itens: [
      ['além disso', 0], ['porém', 1], ['portanto', 2], ['também', 0], ['entretanto', 1], ['logo', 2], ['ademais', 0], ['todavia', 1], ['por isso', 2]] },
    'por-5-3': { t: 'grupos', p: 'Que tipo textual predomina no gênero?', grupos: ['Narrativo', 'Injuntivo', 'Argumentativo'], itens: [
      ['conto', 0], ['receita', 1], ['artigo de opinião', 2], ['fábula', 0], ['manual', 1], ['redação do Enem', 2], ['romance', 0], ['bula (modo de usar)', 1], ['editorial', 2]] },
    'por-6-1': { t: 'grupos', p: 'Qual é a figura de linguagem?', grupos: ['Metáfora', 'Hipérbole', 'Prosopopeia'], itens: [
      ['Ele é uma fera.', 0], ['Chorei rios de lágrimas.', 1], ['O sol sorria.', 2], ['Seus olhos são estrelas.', 0], ['Já te falei mil vezes.', 1], ['O vento cantava.', 2], ['A vida é um palco.', 0], ['Morri de rir.', 1], ['A cidade dormia.', 2]] },
    'por-6-2': { t: 'grupos', p: 'A que escola pertence o autor?', grupos: ['Barroco', 'Romantismo', 'Realismo'], itens: [
      ['Gregório de Matos', 0], ['José de Alencar', 1], ['Machado de Assis', 2], ['Padre Antônio Vieira', 0], ['Gonçalves Dias', 1], ['Raul Pompeia', 2], ['Castro Alves', 1], ['Aluísio Azevedo', 2]] },
    'por-6-3': { t: 'grupos', p: 'De qual fase do Modernismo é a obra?', grupos: ['1922', '1930', '1945'], itens: [
      ['Macunaíma', 0], ['Vidas Secas', 1], ['Grande Sertão: Veredas', 2], ['Pauliceia Desvairada', 0], ['O Quinze', 1], ['A Hora da Estrela', 2], ['Manifesto Antropófago', 0], ['Capitães da Areia', 1], ['Morte e Vida Severina', 2]] }
  });
})();
