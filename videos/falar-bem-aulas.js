/* Aulas ilustradas do vídeo "Como falar de forma brilhante" (Joseph Tsar), com testes rápidos, exercícios extras e minijogos.
   Síntese própria, em português, feita a partir da transcrição e dos quadros do vídeo. */
(() => {
  const cx = (x, y, w, h, t, cls = 'a3', tc = '', fs = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}"${cls === 'a3' || cls === 'bg' ? ' stroke="var(--c)" stroke-width="1.5"' : ''}/><text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px${cls === 'ouro' ? ';fill:#3a2a00' : ''}"${tc ? ` class="${tc}"` : ''}>${t}</text>`;
  const card = (x, y, w, h, tit, linhas, cls = 'a', fs = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="a3" stroke="var(--c)" stroke-width="1.5"/><rect x="${x}" y="${y}" width="${w}" height="28" rx="10" class="${cls}"/><rect x="${x}" y="${y + 18}" width="${w}" height="10" class="${cls}"/>` +
    `<text x="${x + w / 2}" y="${y + 19}" text-anchor="middle"${cls === 'ouro' ? ' style="fill:#3a2a00"' : ' class="w"'}>${tit}</text>` +
    linhas.split('|').map((l, i) => `<text x="${x + w / 2}" y="${y + 48 + i * (fs + 5)}" text-anchor="middle" style="font-size:${fs}px">${l}</text>`).join('');
  const seta = (x1, y1, x2, y2, cls = 's') => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.45)}L${x2} ${y2}L${p(-0.45)}" class="${cls}"/>`; };
  const pessoa = (x, y, cls = 'a', s = 1) => `<circle cx="${x}" cy="${y}" r="${7 * s}" class="${cls}"/><path d="M${x - 11 * s} ${y + 24 * s}a${11 * s} ${12 * s} 0 0 1 ${22 * s} 0z" class="${cls}"/>`;
  const balao = (x, y, w, h, t, cls = 'bg', fs = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="${cls}"${cls === 'bg' ? ' stroke="var(--c)" stroke-width="1.5"' : ''}/><path d="M${x + 18} ${y + h}l-6 10l16 -10z" class="${cls}"/><text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px"${cls === 'a' ? ' class="w"' : ''}>${t}</text>`;

  Object.assign(window.FIG = window.FIG || {}, {
    'fala-tagarela': `<svg viewBox="0 0 400 210" role="img" aria-label="De um lado o tagarela, 98% das pessoas, com fala nebulosa; do outro o orador de elite, os 2%, com clareza, textura e conforto">
      ${card(18, 20, 170, 172, 'Tagarela · 98%', 'fala nebulosa|sem clareza de pensamento|sem processo|palavrão no lugar|da emoção', 'mu')}
      ${seta(196, 106, 208, 106, 'sa')}
      ${card(212, 20, 170, 172, 'Orador de elite · 2%', 'clareza|textura|conforto| |cada uma tem um processo', 'a')}
    </svg>`,
    'fala-tres': `<svg viewBox="0 0 400 200" role="img" aria-label="Três pilares: clareza, a moeda mais valiosa; textura, frases como raio; conforto, presença segura">
      ${[['Clareza', '$', 'a moeda mais valiosa', 'a'], ['Textura', '⚡', 'frases como um raio', 'a2'], ['Conforto', '☺', 'presença segura', 'ouro']].map(([t, s, d, c], i) => `
        <rect x="${22 + i * 128}" y="24" width="100" height="150" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/>
        <circle cx="${72 + i * 128}" cy="68" r="26" class="${c}"/><text x="${72 + i * 128}" y="77" text-anchor="middle" style="font-size:24px${c === 'ouro' ? ';fill:#3a2a00' : ''}"${c === 'ouro' ? '' : ' class="w"'}>${s}</text>
        <text x="${72 + i * 128}" y="122" text-anchor="middle" class="g">${t}</text>
        <text x="${72 + i * 128}" y="146" text-anchor="middle" class="m" style="font-size:10.5px">${d}</text>`).join('')}
      <text x="200" y="196" text-anchor="middle" class="m" style="font-size:11px">o alvo de todas as fases da vida</text>
    </svg>`,
    'fala-vida': `<svg viewBox="0 0 400 210" role="img" aria-label="Linha da vida com momentos que forçam a melhorar a fala: infância, faculdade, entrevista, trabalho, conversa difícil, casamento, livros, amor e, mais tarde, histórias">
      <path d="M20 110H380" class="ln" style="stroke-width:3"/>
      ${[['infância', 'gramática'], ['faculdade', 'apresentar'], ['entrevista', 'ganhar a vaga'], ['trabalho', 'vender'], ['conflito', 'conversa difícil'], ['casamento', 'discurso'], ['livros', 'vocabulário'], ['amor', 'profundidade'], ['mais tarde', 'histórias']].map(([a, b], i) => { const x = 32 + i * 42, up = i % 2 === 0;
        return `<circle cx="${x}" cy="110" r="7" class="${i === 8 ? 'ouro' : 'a'}"/><path d="M${x} ${up ? 103 : 117}V${up ? 76 : 144}" class="sm"/>
          <text x="${x}" y="${up ? 62 : 160}" text-anchor="middle" style="font-size:10.5px" class="g">${a}</text><text x="${x}" y="${up ? 74 : 172}" text-anchor="middle" class="m" style="font-size:9.5px">${b}</text>`; }).join('')}
      <text x="200" y="22" text-anchor="middle" class="m" style="font-size:11px">cada fase é um problema rumo a clareza, textura e conforto</text>
    </svg>`,
    'fala-picasso': `<svg viewBox="0 0 400 200" role="img" aria-label="Da ideia cheia de detalhes à essência: a cada versão sai um detalhe, como nos desenhos do touro de Picasso">
      ${[0, 1, 2, 3].map(i => { const x = 18 + i * 96; const n = [9, 6, 3, 1][i];
        return `<rect x="${x}" y="34" width="84" height="100" rx="10" class="${i === 3 ? 'a' : 'a3'}"${i === 3 ? '' : ' stroke="var(--c)" stroke-width="1.5"'}/>` +
          Array.from({ length: n }, (_, k) => `<circle cx="${x + 42 + (n === 1 ? 0 : ((k % 3) - 1) * 22)}" cy="${84 + (n === 1 ? 0 : (Math.floor(k / 3) - (n > 3 ? 1 : 0)) * 22)}" r="${n === 1 ? 20 : 7}" class="${i === 3 ? 'ouro' : 'a2'}"/>`).join('') +
          (i < 3 ? seta(x + 86, 84, x + 94, 84, 'sa') : ''); }).join('')}
      <text x="60" y="158" text-anchor="middle" class="m" style="font-size:11px">ideia cheia</text><text x="356" y="158" text-anchor="middle" class="g" style="font-size:12px">essência</text>
      <text x="200" y="186" text-anchor="middle" class="m" style="font-size:11px">simplificar a forma sem perder os ossos da ideia</text>
    </svg>`,
    'fala-leoes': `<svg viewBox="0 0 400 210" role="img" aria-label="Montanha: um leão na borda mais alta, outro numa árvore um pouco acima e, no galho mais alto, um pequeno gaio-azul">
      <path d="M10 200L150 60L200 96L260 40L330 200z" class="li"/>
      <path d="M262 40V8M262 26l22 -10M262 34l-18 -10" class="s" style="stroke-width:4"/>
      <circle cx="150" cy="54" r="11" class="ouro"/><text x="150" y="58" text-anchor="middle" style="font-size:10px;fill:#3a2a00">leão</text>
      <circle cx="244" cy="22" r="11" class="ouro"/><text x="244" y="26" text-anchor="middle" style="font-size:10px;fill:#3a2a00">leão</text>
      <circle cx="284" cy="13" r="7" class="azul"/>
      <text x="300" y="17" style="font-size:11px" class="g">gaio-azul</text>
      ${card(300, 60, 92, 92, 'Clareza', 'exige|trabalho|e humildade', 'a', 11)}
      <text x="100" y="140" text-anchor="middle" class="m" style="font-size:11px">o preço da vista</text><text x="100" y="155" text-anchor="middle" class="m" style="font-size:11px">é a escalada</text>
    </svg>`,
    'fala-io': `<svg viewBox="0 0 400 200" role="img" aria-label="Entradas como músicas, pessoas, livros e conteúdos entram na mente; saídas como escrever, falar e gravar saem dela">
      ${card(14, 30, 112, 130, 'Entradas', 'músicas|pessoas|livros|conteúdos', 'a2')}
      ${seta(130, 95, 160, 95, 'sa')}
      <circle cx="200" cy="95" r="38" class="a3" stroke="var(--c)" stroke-width="1.5"/><text x="200" y="91" text-anchor="middle" class="g">mente</text><text x="200" y="107" text-anchor="middle" class="m" style="font-size:10px">digere</text>
      ${seta(240, 95, 270, 95, 'sa')}
      ${card(274, 30, 112, 130, 'Saídas', 'escrever|falar|áudios|vídeos', 'a')}
      <text x="200" y="186" text-anchor="middle" class="m" style="font-size:11px">consumir sem criar "entope" a mente</text>
    </svg>`,
    'fala-formula': `<svg viewBox="0 0 400 210" role="img" aria-label="Clareza igual a saída ruim vezes frequência; plano de 10 temas, um por dia, em duas rodadas de 10 dias">
      <rect x="40" y="14" width="320" height="40" rx="10" class="a"/><text x="200" y="40" text-anchor="middle" class="w g">clareza = saída ruim × frequência</text>
      ${[0, 1].map(r => Array.from({ length: 10 }, (_, k) => `<rect x="${52 + k * 30}" y="${84 + r * 44}" width="24" height="30" rx="5" class="${r ? 'a' : 'a2'}"/><text x="${64 + k * 30}" y="${104 + r * 44}" text-anchor="middle" class="w" style="font-size:11px">${k + 1}</text>`).join('')).join('')}
      <text x="22" y="104" text-anchor="middle" class="m" style="font-size:10px">1ª</text><text x="22" y="148" text-anchor="middle" class="m" style="font-size:10px">2ª</text>
      <text x="200" y="192" text-anchor="middle" class="m" style="font-size:11px">10 temas · um por dia · 20 dias · vídeo de ~3 min</text>
    </svg>`,
    'fala-lexico': `<svg viewBox="0 0 400 210" role="img" aria-label="Iceberg: acima da água o vocabulário de superfície, cerca de 1.500 palavras; abaixo o profundo, de 25 a 35 mil; a repetição faz a palavra subir">
      <rect x="0" y="70" width="400" height="140" class="agua"/>
      <path d="M150 70L185 24L215 30L250 70z" class="a3" stroke="var(--c)" stroke-width="1.5"/>
      <path d="M110 70L290 70L320 140L260 196L140 196L80 140z" class="li"/>
      <text x="200" y="60" text-anchor="middle" class="g" style="font-size:12px">~1.500</text>
      <text x="200" y="128" text-anchor="middle" class="g">25 a 35 mil palavras</text><text x="200" y="146" text-anchor="middle" class="m" style="font-size:11px">exigem esforço para lembrar</text>
      <text x="300" y="36" class="g" style="font-size:12px">superfície</text><text x="300" y="52" class="m" style="font-size:10.5px">usadas sem pensar</text>
      ${seta(70, 176, 70, 92, 'sa')}<text x="30" y="200" style="font-size:10.5px;fill:#fff">repetição (~200 usos)</text>
    </svg>`,
    'fala-afiar': `<svg viewBox="0 0 400 210" role="img" aria-label="Duas técnicas: preencher o contorno, que deixa a imagem nítida, e pintar o preto e branco, que surpreende">
      <rect x="14" y="14" width="180" height="182" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/>
      <text x="104" y="38" text-anchor="middle" class="g" style="font-size:13px">Preencher o contorno</text>
      <circle cx="66" cy="86" r="26" class="sm" style="fill:none;stroke-dasharray:4 4"/>${seta(98, 86, 112, 86, 'sa')}<circle cx="146" cy="86" r="26" class="a2"/>
      <text x="104" y="140" text-anchor="middle" style="font-size:11px">"nervoso" →</text><text x="104" y="156" text-anchor="middle" style="font-size:11px">"secando as mãos suadas"</text>
      <text x="104" y="182" text-anchor="middle" class="m" style="font-size:10.5px">efeito: imagem nítida</text>
      <rect x="206" y="14" width="180" height="182" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/>
      <text x="296" y="38" text-anchor="middle" class="g" style="font-size:13px">Pintar o preto e branco</text>
      <rect x="232" y="62" width="48" height="48" rx="6" class="mu"/>${seta(284, 86, 298, 86, 'sa')}<rect x="304" y="62" width="16" height="48" class="fogo"/><rect x="320" y="62" width="16" height="48" class="ouro"/><rect x="336" y="62" width="16" height="48" class="ok"/>
      <text x="296" y="140" text-anchor="middle" style="font-size:11px">"esgotei no trabalho" →</text><text x="296" y="156" text-anchor="middle" style="font-size:11px">"a motivação evaporou"</text>
      <text x="296" y="182" text-anchor="middle" class="m" style="font-size:10.5px">efeito: surpresa</text>
    </svg>`,
    'fala-takes': `<svg viewBox="0 0 400 200" role="img" aria-label="TAKES: tempo, áudio, sensação no corpo, olhos e cheiro, os detalhes que colorem a fala com a sua vida">
      <text x="200" y="26" text-anchor="middle" class="g">"Quando eu vivi isso?"</text>
      ${[['T', 'tempo', 'quando'], ['A', 'áudio', 'o que ouvia'], ['K', 'corpo', 'o que sentia'], ['E', 'olhos', 'o que via'], ['S', 'cheiro', 'o que cheirava']].map(([l, a, b], i) => `
        <circle cx="${44 + i * 78}" cy="88" r="28" class="${['a', 'a2', 'ouro', 'azul', 'ok'][i]}"/><text x="${44 + i * 78}" y="97" text-anchor="middle" style="font-size:24px;font-weight:800${i === 2 ? ';fill:#3a2a00' : ''}"${i === 2 ? '' : ' class="w"'}>${l}</text>
        <text x="${44 + i * 78}" y="138" text-anchor="middle" class="g" style="font-size:12px">${a}</text><text x="${44 + i * 78}" y="154" text-anchor="middle" class="m" style="font-size:10px">${b}</text>`).join('')}
      <text x="200" y="186" text-anchor="middle" class="m" style="font-size:11px">basta usar um deles</text>
    </svg>`,
    'fala-armario': `<svg viewBox="0 0 400 200" role="img" aria-label="Armário de palavras: só se cozinha com o que há nele; para ter novos ingredientes, é preciso ir às compras">
      <rect x="30" y="20" width="170" height="160" rx="8" class="a3" stroke="var(--c)" stroke-width="1.5"/><path d="M30 74H200M30 128H200" class="sm"/>
      ${[[48, 36], [92, 36], [136, 36], [48, 90], [92, 90]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="34" height="34" rx="6" class="${['a', 'a2', 'ouro', 'azul', 'a'][i]}"/>`).join('')}
      <text x="115" y="160" text-anchor="middle" class="m" style="font-size:11px">o que você colecionou</text>
      ${seta(212, 100, 248, 100, 'sa')}
      <path d="M262 76h16l14 54h66l12 -40h-84" class="s" style="fill:none;stroke-width:3"/><circle cx="300" cy="146" r="7" class="ink"/><circle cx="350" cy="146" r="7" class="ink"/>
      <text x="316" y="178" text-anchor="middle" class="g" style="font-size:12px">ir às compras</text>
      <text x="316" y="56" text-anchor="middle" class="m" style="font-size:10.5px">livros, conversas, falas</text>
    </svg>`,
    'fala-ego': `<svg viewBox="0 0 400 210" role="img" aria-label="Curva do eu de hoje até o eu do futuro, o ego vocal; o eu do futuro revisa o que você fala hoje e sugere frases melhores">
      <path d="M40 170C150 170 210 60 340 56" class="sa" style="fill:none;stroke-width:3"/>
      ${pessoa(40, 140, 'mu')}<text x="40" y="196" text-anchor="middle" class="m" style="font-size:11px">você hoje</text>
      ${pessoa(340, 26, 'a')}<text x="340" y="96" text-anchor="middle" class="g" style="font-size:12px">ego vocal</text><text x="340" y="110" text-anchor="middle" class="m" style="font-size:10px">seu eu de elite</text>
      <path d="M318 74C250 120 160 150 70 140" class="sm" style="fill:none;stroke-dasharray:5 4"/>
      ${balao(140, 96, 140, 32, 'sugere frases melhores', 'bg', 11)}
    </svg>`,
    'fala-ciclo': `<svg viewBox="0 0 400 200" role="img" aria-label="Ciclo da textura: fale mal, compare com uma fala ótima e repita a fala ótima">
      ${cx(30, 74, 100, 46, 'fale mal', 'mu', 'w')}${seta(134, 97, 150, 97, 'sa')}${cx(152, 74, 100, 46, 'compare', 'a2', 'w')}${seta(256, 97, 272, 97, 'sa')}${cx(274, 74, 100, 46, 'repita a ótima', 'a', 'w', 13)}
      <path d="M324 124C324 176 80 176 80 124" class="sm" style="fill:none"/>${seta(80, 132, 80, 124, 'sm')}
      <text x="200" y="40" text-anchor="middle" class="g">treine fora da conversa</text>
      <text x="200" y="192" text-anchor="middle" class="m" style="font-size:11px">~100 frases e a melhora aparece</text>
    </svg>`,
    'fala-virus': `<svg viewBox="0 0 400 200" role="img" aria-label="Três causas do desconforto: corpo que não está calmo, missão que não está clara e palavras que não combinam com as crenças">
      ${card(14, 26, 118, 140, 'Corpo', 'não está|calmo| |→ respiração', 'a')}
      ${card(141, 26, 118, 140, 'Mente', 'missão não|está clara| |→ frase de missão', 'a2')}
      ${card(268, 26, 118, 140, 'Espírito', 'palavras ≠|crenças| |→ valores', 'ouro')}
      <text x="200" y="190" text-anchor="middle" class="m" style="font-size:11px">princípio 3: o conforto se constrói antes de falar</text>
    </svg>`,
    'fala-caixa': `<svg viewBox="0 0 400 210" role="img" aria-label="Respiração em caixa: inspire 4 segundos, segure 4, expire 4, segure 4, repetindo quatro vezes">
      <rect x="120" y="30" width="160" height="150" rx="6" class="a3" stroke="var(--c)" stroke-width="3"/>
      ${seta(120, 180, 120, 40, 'sa')}${seta(120, 30, 270, 30, 'sa')}${seta(280, 30, 280, 170, 'sa')}${seta(280, 180, 130, 180, 'sa')}
      <text x="100" y="110" text-anchor="end" class="g" style="font-size:12px">inspire 4 s</text>
      <text x="200" y="20" text-anchor="middle" class="g" style="font-size:12px">segure 4 s</text>
      <text x="300" y="110" class="g" style="font-size:12px">expire 4 s</text>
      <text x="200" y="202" text-anchor="middle" class="g" style="font-size:12px">segure 4 s</text>
      <text x="200" y="100" text-anchor="middle" class="m" style="font-size:12px">× 4 vezes</text><text x="200" y="118" text-anchor="middle" class="m" style="font-size:10.5px">o coração desacelera</text>
    </svg>`,
    'fala-diafragma': `<svg viewBox="0 0 400 200" role="img" aria-label="Pulmões e, logo abaixo, o diafragma; ao inspirar a barriga expande, ao expirar ela contrai">
      <path d="M150 40C110 50 100 120 112 140L188 140C192 100 186 60 150 40z" class="a2"/><path d="M250 40C290 50 300 120 288 140L212 140C208 100 214 60 250 40z" class="a2"/>
      <path d="M200 20V96" class="s" style="stroke-width:4"/>
      <path d="M100 150Q200 112 300 150" class="s" style="fill:none;stroke-width:5;stroke:var(--c)"/>
      <text x="200" y="178" text-anchor="middle" class="g">diafragma</text>
      <text x="150" y="100" text-anchor="middle" class="w" style="font-size:11px">pulmão</text><text x="250" y="100" text-anchor="middle" class="w" style="font-size:11px">pulmão</text>
      <text x="322" y="54" class="m" style="font-size:10.5px">inspirar:</text><text x="322" y="68" class="m" style="font-size:10.5px">barriga</text><text x="322" y="82" class="m" style="font-size:10.5px">expande</text>
      <text x="322" y="112" class="m" style="font-size:10.5px">expirar:</text><text x="322" y="126" class="m" style="font-size:10.5px">contrai</text>
      <text x="16" y="70" class="m" style="font-size:10.5px">não: curto</text><text x="16" y="84" class="m" style="font-size:10.5px">no peito</text>
    </svg>`,
    'fala-missao': `<svg viewBox="0 0 400 200" role="img" aria-label="Quem fala oferece um presente a quem ouve: seu tempo, sua atenção e sua presença">
      ${pessoa(70, 80, 'a', 1.4)}
      ${seta(110, 108, 252, 108, 'sa')}
      <rect x="160" y="80" width="44" height="36" rx="4" class="ouro"/><path d="M182 80V116M160 96H204" class="s" style="stroke:#3a2a00"/>
      ${pessoa(290, 86, 'mu')}${pessoa(330, 86, 'mu')}${pessoa(310, 120, 'mu')}
      ${balao(20, 16, 210, 34, 'estou aqui para oferecer um presente', 'a', 11)}
      <text x="200" y="176" text-anchor="middle" class="g" style="font-size:12px">tempo · atenção · presença</text>
      <text x="200" y="194" text-anchor="middle" class="m" style="font-size:10.5px">foco em servir, não em si mesmo</text>
    </svg>`,
    'fala-andaime': `<svg viewBox="0 0 400 210" role="img" aria-label="Os valores são o andaime da fala: barras de gratidão, compaixão, humildade, respeito e simplicidade sustentam o que você diz">
      ${balao(120, 14, 160, 40, 'o que você diz', 'a', 13)}
      <path d="M110 70V196M290 70V196M110 70H290M110 112H290M110 154H290M110 196H290M110 70L290 112M290 112L110 154M110 154L290 196" class="s" style="fill:none;stroke-width:3"/>
      ${['gratidão', 'compaixão', 'humildade', 'respeito', 'simplicidade'].map((v, i) => `<text x="${i % 2 ? 300 : 100}" y="${80 + i * 27}" text-anchor="${i % 2 ? 'start' : 'end'}" class="m" style="font-size:11px">${v}</text>`).join('')}
    </svg>`,
    'fala-pomar': `<svg viewBox="0 0 400 200" role="img" aria-label="Dois pomares: o que você plantou, regou e colheu dá satisfação; colher do pomar alheio é repetir opiniões que você não construiu">
      ${[0, 1].map(i => { const x = 20 + i * 196; return `<rect x="${x}" y="20" width="180" height="140" rx="12" class="a3" stroke="var(--c)" stroke-width="1.5"/>` +
        [0, 1, 2].map(k => `<path d="M${x + 40 + k * 50} 130V100" class="s" style="stroke-width:4"/><circle cx="${x + 40 + k * 50}" cy="86" r="20" class="${i ? 'mu' : 'ok'}"/><circle cx="${x + 34 + k * 50}" cy="82" r="4" class="fogo"/><circle cx="${x + 46 + k * 50}" cy="92" r="4" class="ouro"/>`).join('') +
        `<text x="${x + 90}" y="44" text-anchor="middle" class="g" style="font-size:12px">${i ? 'pomar alheio' : 'o seu pomar'}</text>`; }).join('')}
      <text x="110" y="182" text-anchor="middle" class="m" style="font-size:11px">plantou, regou, colheu</text><text x="306" y="182" text-anchor="middle" class="m" style="font-size:11px">opinião repetida</text>
    </svg>`,
    'fala-registro': `<svg viewBox="0 0 400 210" role="img" aria-label="Tabela de registro por um mês: sono, refeições, clareza de pensamento e satisfação com a fala; depois, procurar padrões">
      ${['dia', 'sono (h)', 'qualidade', 'refeições', 'clareza', 'fala'].map((t, i) => `<rect x="${14 + i * 62}" y="20" width="60" height="26" class="a"/><text x="${44 + i * 62}" y="37" text-anchor="middle" class="w" style="font-size:10.5px">${t}</text>`).join('')}
      ${[1, 2, 3, 4].map(r => ['' + r, ['7', '6,5', '8', '6'][r - 1], ['boa', 'ok', 'ruim', 'boa'][r - 1], ['14h', '12h', '9h', '14h'][r - 1], ['😀', '🙂', '😕', '😀'][r - 1], ['★★★', '★★', '★', '★★★'][r - 1]].map((t, i) => `<rect x="${14 + i * 62}" y="${20 + r * 28}" width="60" height="26" class="a3" stroke="var(--c)" stroke-width="1"/><text x="${44 + i * 62}" y="${37 + r * 28}" text-anchor="middle" style="font-size:11px">${t}</text>`).join('')).join('')}
      <text x="200" y="182" text-anchor="middle" class="g" style="font-size:12px">2 semanas a 1 mês → procure padrões</text>
      <text x="200" y="200" text-anchor="middle" class="m" style="font-size:10.5px">exemplo ilustrativo: os seus números serão outros</text>
    </svg>`
  });

  const AVISO = ['lembre', 'Esta trilha é uma síntese do vídeo, em português. Os números (como 1.500 palavras ou 200 repetições) e as recomendações são do autor, a partir da experiência dele como professor de oratória, e não resultados de pesquisa.'];

  Object.assign(window.AULAS = window.AULAS || {}, {
    'fala-1-1': [
      { h: 'O tagarela e os 2%', fig: 'fala-tagarela', leg: 'Ponto de partida e ponto de chegada.',
        txt: '<p>O vídeo começa com uma provocação: quase todo mundo (os "98%") nunca resolve os problemas de comunicação de alto nível. Não se trata de tirar vícios como "é…" ou "tipo": trata-se de <b>organizar a mente</b> e transformar o que está dentro em <b>palavras fortes</b>.</p><p>O ponto de partida é o <b>tagarela</b>: fala nebulosa, sem clareza de pensamento e sem um processo para organizar as ideias. Muitas vezes ele recorre ao palavrão porque ainda não tem palavras para a emoção.</p>',
        nota: AVISO },
      { h: 'Por que quase ninguém aprende', fig: null,
        txt: '<p>Para o autor, o tagarela é um <b>produto de como a sociedade está organizada</b>. Já houve épocas em que <b>retórica e debate</b> faziam parte da formação; hoje quase ninguém é ensinado a pensar e falar com clareza.</p><p>Quem consegue <b>persuadir, liderar e criar</b> com palavras tem muito poder. Por isso vale a pena aprender de propósito o que a escola não ensina.</p>',
        nota: ['pense', 'Lembre de uma vez em que você soube o que sentia, mas não achou as palavras. Era falta de vocabulário ou de clareza sobre a ideia?'] }
    ],
    'fala-1-2': [
      { h: 'Clareza, textura e conforto', fig: 'fala-tres', leg: 'As três qualidades dos 2%.',
        txt: '<p>Todo tagarela está atrás de três qualidades que o orador de elite tem, e <b>cada uma se conquista com um processo</b>:</p><p><b>Clareza</b>, a moeda mais valiosa da sociedade hoje. <b>Textura</b>, a capacidade de dobrar, torcer e juntar palavras de jeitos criativos, para frases que caem como um raio. <b>Conforto</b>, estar à vontade consigo em qualquer lugar.</p>' },
      { h: 'Presença não é volume', fig: null,
        txt: '<p>Quem tem conforto <b>não precisa falar alto</b>, porque a presença segura fala por si. Muita gente confunde segurança com volume, e o vídeo insiste que são coisas diferentes.</p><p>O curso segue essa ordem: primeiro clareza, depois textura, por fim conforto, e no final um bônus sobre comida e sono.</p>',
        nota: ['exemplo', 'Pense em alguém calmo que, ao falar baixo, faz a sala inteira prestar atenção. Isso é conforto.'] }
    ],
    'fala-1-3': [
      { h: 'Momentos que forçam a fala a crescer', fig: 'fala-vida', leg: 'A vida sobe a régua da comunicação.',
        txt: '<p>Ao longo da vida, alguns momentos <b>obrigam</b> você a melhorar a comunicação. Na infância você aprende a gramática. Na faculdade, a apresentar. Na <b>entrevista de emprego</b>, descobre que as palavras ganham ou perdem oportunidades. No trabalho, precisa apresentar e vender.</p><p>Depois vêm a <b>conversa difícil</b>, o discurso num casamento, os livros que ampliam o vocabulário e o <b>amor</b>, quando você percebe que não consegue expressar a profundidade do que sente.</p>' },
      { h: 'O que se descobre mais tarde', fig: null,
        txt: '<p>Mais adiante, muita gente percebe que <b>falar simples</b> é importante, que a <b>humildade</b> é essencial e que <b>contar histórias</b> é o que mais importa: o que realiza é compartilhar quem você é, o que viveu e o que aprendeu.</p><p>Cada fase traz um problema que empurra para as mesmas três metas: <b>clareza, textura e conforto</b>.</p>',
        nota: ['pense', 'Em que ponto da linha da vida você está agora? Qual foi o último momento em que a vida exigiu que você falasse melhor?'] }
    ],
    'fala-2-1': [
      { h: 'Princípio 1', fig: null,
        txt: '<p>O primeiro princípio do curso é curto: <b>fala clara é resultado de pensamento claro</b>. Se a ideia está embaralhada na cabeça, nenhuma técnica de oratória a deixa clara na boca.</p><p>Por isso a clareza começa <b>antes</b> de falar, em entender o que você realmente quer dizer.</p>' },
      { h: 'Achar a essência', fig: 'fala-picasso', leg: 'Tirar detalhes até sobrar o essencial.',
        txt: '<p>Quando se fala em clareza, o que se procura é a <b>essência</b>: os ossos da ideia, a rocha firme em que ela se apoia.</p><p>O vídeo lembra a série de desenhos do <b>touro de Picasso</b>: a cada versão o artista tira um detalhe desnecessário, até sobrar um touro feito de poucas linhas, mas ainda reconhecível. A pergunta é: como simplificar a forma <b>sem perder a essência</b>?</p>',
        nota: ['exemplo', 'Tente explicar seu trabalho em uma frase. Depois em cinco palavras. O que sobrou é a essência.'] }
    ],
    'fala-2-2': [
      { h: 'A história dos dois leões', fig: 'fala-leoes', leg: 'Sempre há alguém um galho acima.',
        txt: '<p>Dois leões disputam: quem chegar ao ponto mais alto da montanha protegerá a terra. O primeiro alcança a borda mais alta e ruge, achando que venceu. Então ouve outro rugido logo acima: o segundo leão subiu numa árvore à beira do penhasco, poucos palmos mais alto.</p><p>Antes que qualquer um comemore, ouve-se uma risada. No galho mais alto está um <b>pequeno gaio-azul</b>, a criatura mais frágil, com a melhor vista.</p>' },
      { h: 'Duas verdades sobre a clareza', fig: null,
        txt: '<p><b>1. Clareza exige trabalho.</b> O preço da vista é a escalada. Uma ferramenta pode afiar as frases, mas ninguém "acelera" o trabalho de clarear o que pensa e sente, e as pessoas percebem o que foi conquistado com esforço.</p><p><b>2. Clareza exige humildade.</b> Sempre há alguém acima, que sabe mais. A clareza vira veneno no momento em que você se acha o pássaro do galho mais alto.</p>',
        nota: ['atencao', 'Cuidado com a sensação de "já entendi tudo". Ela é o sinal de que a clareza começou a virar arrogância.'] }
    ],
    'fala-2-3': [
      { h: 'Dois botões: entradas e saídas', fig: 'fala-io', leg: 'O que entra molda o que sai.',
        txt: '<p>A clareza sobre qualquer assunto depende de dois botões. As <b>entradas</b> são tudo o que você consome: músicas, pessoas, livros, conteúdos, ideias. A maioria não sabe quais são as suas.</p><p><b>Passo 1: diagnostique as entradas.</b> Se não gosta do que diz, pergunte o que está moldando seu pensamento. O orador de elite tem <b>segurança cognitiva</b>: protege o território mental de entradas ruins. E quem consome demais sem criar fica com a mente "entupida", cheia de ideias não digeridas.</p>' },
      { h: 'Um sistema de saída', fig: 'fala-formula', leg: 'Repetir mal até ficar claro.',
        txt: '<p>As <b>saídas</b> são qualquer expressão criativa: escrever, falar, gravar áudios ou vídeos. A fórmula do vídeo é <b>clareza = saída ruim × frequência</b>: ninguém tem uma ideia afiada na primeira vez que a expressa. Só depois de percorrer a estrada várias vezes você descobre os atalhos e os pontos cegos.</p><p><b>Passo 2:</b> escolha <b>10 temas</b> sobre os quais quer ter clareza e fale sobre um por dia durante 10 dias; depois repita os mesmos 10 (20 dias no total), gravando vídeos de cerca de 3 minutos. Esses vídeos voltam mais tarde, no ego vocal.</p>',
        nota: ['curiosidade', 'O autor chama de "maldição de Hemingway" o editor interno de quem escreve muito: ele trava a espontaneidade da fala. Por isso sugere gravar-se falando, e não só escrever.'] }
    ],
    'fala-3-1': [
      { h: 'O que é textura', fig: null,
        txt: '<p>Textura é <b>escolha de palavras</b>. É a diferença entre "é um desafio difícil" e "é um problema espinhoso", ou entre "ele usou perfume demais" e "ele foi batizado em perfume". A escolha pode ser suave e delicada ou áspera e explosiva.</p><p>As palavras que você usa são o resultado da sua <b>relação com a linguagem</b>, e essa relação pode ser melhorada.</p>' },
      { h: 'Superfície e fundo', fig: 'fala-lexico', leg: 'A repetição faz a palavra subir.',
        txt: '<p>O vídeo divide o vocabulário em dois. O de <b>superfície</b> são as cerca de 1.500 palavras que você usa sem pensar. O <b>profundo</b> tem de 25 a 35 mil palavras (no adulto nativo em inglês), mas exige esforço para ser lembrado.</p><p>Uma palavra sobe do fundo para a superfície pela <b>repetição consciente</b>, cerca de 200 usos na estimativa do autor. E cada pessoa tem um padrão de escolha de palavras que vem das suas <b>entradas</b>. Se você não fala com textura, é porque ouviu pouca linguagem com textura, e isso pode mudar.</p>',
        nota: AVISO }
    ],
    'fala-3-2': [
      { h: 'Afiar ou surpreender', fig: 'fala-afiar', leg: 'Dois efeitos da fala articulada.',
        txt: '<p>Quando alguém nos parece articulado, acontece uma de duas coisas: a palavra foi <b>precisa</b> (afiada) ou foi <b>nova</b> (surpreendente).</p><p><b>Preencher o contorno</b> deixa a imagem mais nítida: "fiquei nervoso indo falar com ela" vira "fui secando as mãos suadas na calça a caminho dela". <b>Pintar o preto e branco</b> surpreende: "esgotei no trabalho" vira "minha motivação evaporou".</p>' },
      { h: 'Três passos', fig: null,
        txt: '<p>Para ganhar textura, são três passos: <b>encontrar</b> linguagem articulada, <b>colecioná-la</b> e cultivar uma <b>rotina de prática</b> com ela.</p><p>As próximas lições mostram como afiar usando a própria vida, como colecionar palavras e como praticar sem travar a conversa.</p>',
        nota: ['exemplo', 'Troque "estava muito cansado" por algo que mostre a cena: "minhas pálpebras pesavam como cortinas molhadas".'] }
    ],
    'fala-3-3': [
      { h: 'Use a sua vida', fig: 'fala-takes', leg: 'Um detalhe vivido já dá cor.',
        txt: '<p>A técnica para afiar a fala é <b>colorir com a própria vida</b>. A pergunta que o autor ensina é: <b>"Quando eu vivi isso?"</b> Quando senti essa emoção, essa sensação?</p><p>Para lembrar os detalhes, a fórmula <b>TAKES</b>: <b>T</b>empo (quando foi), <b>A</b>údio (o que se ouvia), <b>K</b>inestesia (o que o corpo sentia), <b>E</b>yes, os olhos (o que se via) e <b>S</b>mell, o cheiro. Basta usar <b>um</b>. "Corri de manhã" vira "corri pulando as rachaduras da calçada, com o cheiro de grama recém-cortada".</p>' },
      { h: 'Não dá para pular o viver', fig: null,
        txt: '<p>Esse exercício revela uma coisa: ou você fica feliz com quantas lembranças tem para usar, ou percebe que <b>tem poucas</b>. Pensar criativamente não substitui ter vivido.</p><p>Para o autor, <b>carisma é a soma de tudo o que o seu espírito atravessou</b>. Algumas perspectivas só vêm depois de falar muita bobagem, de errar, de viver. Por isso os sábios e os monges costumam falar com tanta clareza.</p>',
        nota: ['curiosidade', 'O vídeo cita como exemplo o monólogo de Robin Williams no filme Gênio Indomável, em que o personagem dá vida às ideias com lembranças concretas.'] }
    ],
    'fala-4-1': [
      { h: 'Princípio 2', fig: 'fala-armario', leg: 'Só se cozinha com o que há no armário.',
        txt: '<p>Para <b>surpreender</b> com palavras, é preciso ter colecionado linguagem criativa. Daí o segundo princípio: <b>você só consegue explicar o mundo na medida em que o explorou</b>.</p><p>É como cozinhar: só dá para usar o que está no armário. Se não gosta dos ingredientes, <b>vá às compras</b>, em bons livros, boas conversas e falas de quem você admira.</p>' },
      { h: 'Como colecionar', fig: null,
        txt: '<p>Colecionar é anotar de propósito as expressões que surpreendem você: a metáfora de um livro, a frase de um amigo, o jeito como alguém descreveu uma cena.</p><p>Uma coleção sozinha não muda a fala. Ela precisa ser treinada, e é aí que entra o <b>ego vocal</b>.</p>',
        nota: ['pense', 'Onde você poderia "fazer compras" de palavras esta semana? Que autor, podcast ou pessoa fala do jeito que você gostaria de falar?'] }
    ],
    'fala-4-2': [
      { h: 'O seu eu do futuro', fig: 'fala-ego', leg: 'O eu de elite revisa o eu de hoje.',
        txt: '<p>E se você pudesse descobrir como o seu <b>eu do futuro</b> fala, escolhe palavras e pensa, e pedir a ele que revisasse o que você diz hoje? Essa é a ideia do <b>ego vocal</b>: uma representação da sua versão de elite, os seus 2%.</p><p>O autor montou um <b>assistente de IA personalizado</b>, alimentado com toda a linguagem que colecionou. Ele entrega a esse assistente as transcrições das suas conversas, e o assistente sugere como o "eu do futuro" diria aquilo de forma mais fresca ou surpreendente.</p>' },
      { h: 'Treinar fora da conversa', fig: null,
        txt: '<p>Os vídeos dos 20 dias de clareza voltam aqui: eles passam pelo ego vocal, e você <b>regrava os mesmos temas</b> usando as sugestões de frases.</p><p>É <b>prática deliberada</b> de escolher palavras <b>fora da conversa</b>. Na hora de falar de verdade, as frases boas já estão na superfície, sem esforço.</p>',
        nota: ['exemplo', 'Grave 3 minutos sobre um tema, transcreva, peça a um assistente que sugira versões mais vivas de 5 frases e regrave usando-as.'] }
    ],
    'fala-4-3': [
      { h: 'Não escolha palavras no calor da conversa', fig: null,
        txt: '<p>Ficar procurando a palavra certa no meio da conversa é <b>mentalmente cansativo</b> e <b>trava o fluxo do pensamento</b>. A escolha de palavras se treina antes, como um atleta que treina o movimento para não pensar nele no jogo.</p>' },
      { h: 'O ciclo da textura', fig: 'fala-ciclo', leg: 'Simples e repetível.',
        txt: '<p>O processo é simples: <b>fale mal</b>, <b>compare</b> a fala ruim com uma fala ótima e <b>repita a fala ótima</b>.</p><p>Segundo o autor, com cerca de <b>100 frases</b> trabalhadas assim, as pessoas ao redor notam a diferença em poucos dias.</p>',
        nota: ['lembre', 'A fala ruim não é fracasso: é a matéria-prima do ciclo.'] }
    ],
    'fala-5-1': [
      { h: 'O que se busca é conforto', fig: null,
        txt: '<p>Muita gente persegue <b>carisma</b> sem saber direito o que é. O que ela deseja, na verdade, é <b>conforto</b>. Se o estado interno é instável ou ansioso, a fala sempre parece insatisfatória, e você fica preso à ideia de que podia ter se saído melhor.</p>' },
      { h: 'Três vírus e o princípio 3', fig: 'fala-virus', leg: 'Corpo, mente e espírito.',
        txt: '<p>Depois de treinar centenas de pessoas, o autor resume o desconforto a três causas: o <b>corpo</b> não está calmo, a <b>missão</b> não está clara e as <b>palavras</b> não combinam com as crenças.</p><p><b>Princípio 3: o conforto se constrói antes de falar.</b> Como o atleta que se alonga e se concentra antes de entrar em campo, quem fala se prepara no corpo, na mente e no espírito. O próprio autor diz que fez um aquecimento antes de gravar o vídeo.</p>' }
    ],
    'fala-5-2': [
      { h: 'Respirar com o diafragma', fig: 'fala-diafragma', leg: 'A barriga trabalha, a voz firma.',
        txt: '<p>Se o corpo está confortável, você <b>lembra o que dizer</b>. E o conforto do corpo vem de <b>respirar bem</b>.</p><p>O <b>diafragma</b> é uma lâmina de músculo logo abaixo dos pulmões. Em vez de respirações curtas no peito, que fazem a voz tremer, respire fundo para a barriga: ela <b>expande ao inspirar</b> e <b>contrai ao expirar</b>. A voz ganha firmeza, e quem fala se sente mais calmo.</p>' },
      { h: 'A respiração em caixa', fig: 'fala-caixa', leg: 'Quatro lados de 4 segundos.',
        txt: '<p>Inspire por <b>4 segundos</b>, segure por <b>4</b>, expire por <b>4</b> e segure por mais <b>4</b>. Repita <b>4 vezes</b>, como quem contorna um quadrado.</p><p>O autor relata que o coração desacelera e a mente fica mais <b>presente, alerta e confortável</b>. Ele mesmo diz que duvidava até experimentar.</p>',
        nota: ['atencao', 'Se sentir tontura, volte a respirar normalmente. Comece com tempos menores (3 segundos) se 4 estiver difícil.'] }
    ],
    'fala-5-3': [
      { h: 'Por que você está aqui?', fig: null,
        txt: '<p>Para a mente, o essencial é saber <b>por que você está ali</b>. Vagar sem rumo ("Por que estou aqui? O que devo dizer? O que estou fazendo?") é uma sensação péssima, que corrói por dentro.</p><p>O autor observou que o medo e a ansiedade de falar em público <b>diminuem quando a mente se concentra em servir</b> quem ouve, e não em si mesma.</p>' },
      { h: 'A frase de missão', fig: 'fala-missao', leg: 'Falar é oferecer algo.',
        txt: '<p>A ferramenta é uma <b>frase de missão</b> (no original, mental primer): uma frase curta que você repete antes de falar para restabelecer o propósito.</p><p>A do autor é: <b>"Estou aqui para oferecer o presente do meu tempo, da minha atenção e da minha presença a quem está diante de mim."</b> Ela tira o foco do "como estou me saindo" e o põe no que você está entregando.</p>',
        nota: ['pense', 'Escreva a sua frase de missão em uma linha. Para quem você fala, e o que quer oferecer?'] }
    ],
    'fala-6-1': [
      { h: 'Não é um modelo mental mágico', fig: null,
        txt: '<p>A pergunta que o autor mais ouve é: "Que modelo mental você usa?" Como se houvesse uma fórmula que fizesse tudo soar inteligente.</p><p>O que a pessoa deseja, sem saber, é <b>falar a partir dos próprios valores</b>. Muitas dificuldades de fala vêm de quem não está <b>ancorado</b> em algo por dentro.</p>' },
      { h: 'O andaime e o pomar', fig: 'fala-andaime', leg: 'Os valores sustentam a fala.',
        txt: '<p><b>Os valores são o andaime da fala.</b> Firme neles, você sabe para onde ir e o que dizer. As pessoas percebem quem fala fora dos próprios valores: a incoerência "cheira mal", como algo esquecido na geladeira.</p><p>Por isso repetir opiniões alheias é perigoso. É como <b>colher de um pomar que você não plantou</b>: você até vende as frutas, mas não tem a satisfação do agricultor que plantou, regou e colheu.</p>',
        nota: ['curiosidade', 'O autor lembra que o livro de Provérbios fala muitas vezes da inquietação de quem distorce a verdade: a alma não sossega quando a boca é desonesta.'] }
    ],
    'fala-6-2': [
      { h: 'De onde vêm os valores', fig: 'fala-pomar', leg: 'Conclusões suas, frutos seus.',
        txt: '<p>Todos enxergamos o mundo através de valores: <b>gratidão, compaixão, humildade, respeito, simplicidade</b> e muitos outros. Eles vêm da criação, da cultura, dos pais e da religião, e são o que faz algo parecer certo para você.</p><p>Quando algo que você diz não combina com seus valores, soa <b>artificial</b>, principalmente para você.</p>' },
      { h: 'Escolher, agir, fortalecer', fig: null,
        txt: '<p>Como escolher? <b>Escolha um valor</b>, <b>aja com base nele</b> e, a cada vez, ele se fortalece. Cada fala também o reforça. O valor responde à pergunta "como sei o que dizer?", e quem está ancorado nos valores raramente fica sem palavras.</p><p>Os do autor são <b>simplicidade</b> (falar simples), <b>experiência</b> (falar do que viveu) e <b>honestidade</b> (não fingir saber o que não sabe). Ele também valoriza a <b>imperfeição</b>: não precisa vestir uma máscara de inteligência.</p>',
        nota: ['pense', 'Quais três valores você quer que sustentem a sua fala? Escreva um exemplo de frase que mostre cada um.'] }
    ],
    'fala-6-3': [
      { h: 'Comida e sono afetam a fala', fig: null,
        txt: '<p>O bônus do vídeo trata de duas coisas primitivas que pesam muito: <b>comida e sono</b>. Elas afetam o pensamento e, como a fala vem do pensamento, afetam a fala.</p>' },
      { h: 'Registre e procure padrões', fig: 'fala-registro', leg: 'O seu corpo é o seu laboratório.',
        txt: '<p>A sugestão é anotar por <b>duas semanas a um mês</b>: horas e qualidade do sono, horários das refeições, clareza de pensamento depois delas e satisfação com a fala. Depois, procure padrões (o autor usa uma IA para isso).</p><p>Ele encontrou dois: pensava e falava melhor <b>sem carboidratos até por volta das 14h</b>, e dormir de <b>6 a 7 horas</b> era a sua faixa ideal. São <b>padrões dele</b>; os seus podem ser outros, e é exatamente isso que o registro revela.</p>',
        nota: ['atencao', 'Não copie a dieta de ninguém. Mudanças de alimentação, especialmente se você tem alguma condição de saúde, devem ser conversadas com um profissional.'] }
    ]
  });

  Object.assign(window.QEXTRA = window.QEXTRA || {}, {
    'fala-1-1': [
      { t: 'vf', p: 'O vídeo é focado principalmente em remover vícios de linguagem como "é…" e "tipo".', c: false, e: 'Ele diz que não é um vídeo comum sobre vícios: o foco é organizar a mente.' },
      { t: 'mc', p: 'O que o orador de elite consegue fazer, segundo o vídeo?', o: ['Persuadir, liderar e criar com palavras', 'Falar sem nunca errar', 'Decorar qualquer texto', 'Falar em vários idiomas'], c: 0, e: 'Por isso essa habilidade é tão valiosa.' }
    ],
    'fala-1-2': [
      { t: 'lacuna', frase: 'A ___ é a moeda mais valiosa da sociedade hoje.', o: ['clareza', 'textura', 'fama', 'pressa'], c: 0, e: 'Por isso o cifrão no quadro.' },
      { t: 'vf', p: 'Textura é a capacidade de combinar palavras de jeitos criativos.', c: true, e: 'Dobrar, torcer e juntar palavras.' }
    ],
    'fala-1-3': [
      { t: 'mc', p: 'Em que momento da vida a pessoa percebe que não consegue expressar tudo o que sente?', o: ['No amor', 'Na infância', 'Na entrevista', 'Na faculdade'], c: 0, e: 'Falta palavra para a profundidade.' },
      { t: 'vf', p: 'Para o vídeo, falar simples e ter humildade ganham importância mais tarde na vida.', c: true, e: 'Junto com contar histórias.' }
    ],
    'fala-2-1': [
      { t: 'vf', p: 'Técnicas de oratória resolvem uma ideia confusa.', c: false, e: 'A fala clara vem do pensamento claro.' },
      { t: 'mc', p: 'Qual é a meta ao simplificar uma ideia?', o: ['Manter a essência', 'Deixá-la mais longa', 'Usar mais exemplos', 'Esconder o principal'], c: 0, e: 'Simplificar a forma sem perder a essência.' }
    ],
    'fala-2-2': [
      { t: 'mc', p: 'Onde estava o segundo leão?', o: ['Numa árvore à beira do penhasco', 'No pé da montanha', 'Numa caverna', 'Ao lado do primeiro'], c: 0, e: 'Poucos palmos acima do primeiro.' },
      { t: 'lacuna', frase: 'A clareza vira ___ quando você se acha no galho mais alto.', o: ['veneno', 'remédio', 'prêmio', 'hábito'], c: 0, e: 'Sem humildade, a clareza estraga.' }
    ],
    'fala-2-3': [
      { t: 'vf', p: 'Segundo a fórmula, uma ideia fica clara na primeira vez que é expressa.', c: false, e: 'Ela fica clara com muitas saídas, mesmo ruins.' },
      { t: 'mc', p: 'O que é segurança cognitiva?', o: ['Proteger a mente de entradas ruins', 'Um antivírus', 'Decorar senhas', 'Não falar em público'], c: 0, e: 'Defender o território mental.' }
    ],
    'fala-3-1': [
      { t: 'vf', p: 'Todo mundo tem o mesmo vocabulário de superfície.', c: false, e: 'Cada pessoa tem o seu, com padrões ligados à personalidade e às entradas.' },
      { t: 'mc', p: 'De onde vêm os padrões de fala de uma pessoa?', o: ['Das entradas: criação, pais, livros, conteúdos', 'Só da genética', 'Do signo', 'Da altura da voz'], c: 0, e: 'Toda programação é resultado de entradas.' }
    ],
    'fala-3-2': [
      { t: 'vf', p: 'Pintar o preto e branco é usar uma expressão incomum que surpreende.', c: true, e: 'Dá cor à frase.' },
      { t: 'mc', p: '"Fui secando as mãos suadas na calça" é um exemplo de…', o: ['preencher o contorno', 'pintar o preto e branco', 'frase de missão', 'respiração em caixa'], c: 0, e: 'Um detalhe concreto que deixa a imagem nítida.' }
    ],
    'fala-3-3': [
      { t: 'mc', p: 'O que o S de TAKES representa?', o: ['O cheiro', 'O som', 'O sentimento', 'O sabor'], c: 0, e: 'Smell, em inglês.' },
      { t: 'vf', p: 'O exercício de TAKES pode revelar que você tem poucas vivências para contar.', c: true, e: 'Pensar criativamente não substitui viver.' }
    ],
    'fala-4-1': [
      { t: 'vf', p: 'Colecionar expressões que surpreendem você é parte do treino de textura.', c: true, e: 'É ir às compras de ingredientes.' },
      { t: 'mc', p: 'Qual é o princípio 2?', o: ['Só explica o mundo quem o explorou', 'Fala clara vem de pensamento claro', 'O conforto se constrói antes', 'Fale mal e repita'], c: 0, e: 'O 1 é o do pensamento claro; o 3 é o do conforto.' }
    ],
    'fala-4-2': [
      { t: 'mc', p: 'O que o ego vocal recebe para fazer sugestões?', o: ['Transcrições do que você falou', 'Fotos suas', 'Sua lista de compras', 'Notas da escola'], c: 0, e: 'Ele analisa o que você diz hoje.' },
      { t: 'vf', p: 'O ego vocal usa a linguagem que você mesmo colecionou.', c: true, e: 'É treinado com a sua coleção.' }
    ],
    'fala-4-3': [
      { t: 'mc', p: 'Por que não escolher palavras no meio da conversa?', o: ['Cansa e trava o pensamento', 'É proibido', 'O público não gosta', 'Deixa a voz grave'], c: 0, e: 'A escolha se treina antes.' },
      { t: 'lacuna', frase: 'O ciclo da textura é: fale mal, ___ e repita a fala ótima.', o: ['compare', 'esqueça', 'grite', 'pare'], c: 0, e: 'Comparar a fala ruim com uma ótima.' }
    ],
    'fala-5-1': [
      { t: 'vf', p: 'O autor fez um aquecimento de corpo, mente e espírito antes de gravar o vídeo.', c: true, e: 'Exemplo do princípio 3.' },
      { t: 'mc', p: 'Qual é o "vírus" da mente?', o: ['A missão não está clara', 'O corpo está tenso', 'As palavras não combinam com as crenças', 'A voz é baixa'], c: 0, e: 'Corpo: calma; mente: missão; espírito: valores.' }
    ],
    'fala-5-2': [
      { t: 'mc', p: 'Quantas vezes se repete o quadrado da respiração em caixa?', o: ['4', '2', '10', '1'], c: 0, e: 'Quatro lados de 4 s, quatro vezes.' },
      { t: 'vf', p: 'Com o corpo confortável, fica mais fácil lembrar o que dizer.', c: true, e: 'É o primeiro ponto do conforto do corpo.' }
    ],
    'fala-5-3': [
      { t: 'vf', p: 'A frase de missão desloca o foco de si mesmo para quem ouve.', c: true, e: 'Do "como estou indo" para "o que estou oferecendo".' },
      { t: 'mc', p: 'Que nome o original dá à frase de missão?', o: ['Mental primer', 'Mental model', 'Vocal ego', 'Box breathing'], c: 0, e: 'Um "preparador" mental.' }
    ],
    'fala-6-1': [
      { t: 'mc', p: 'Com o que o vídeo compara a incoerência de quem fala fora dos valores?', o: ['Algo estragando na geladeira', 'Um carro sem gasolina', 'Uma planta sem água', 'Um relógio parado'], c: 0, e: 'As pessoas sentem o "cheiro" da incoerência.' },
      { t: 'vf', p: 'Repetir opiniões que você não construiu traz a mesma satisfação que chegar a elas sozinho.', c: false, e: 'É colher de um pomar que você não plantou.' }
    ],
    'fala-6-2': [
      { t: 'lacuna', frase: 'Escolha um valor, ___ com base nele e ele se fortalece.', o: ['aja', 'durma', 'esqueça', 'discuta'], c: 0, e: 'Agir testa e fortalece o valor.' },
      { t: 'vf', p: 'O autor diz valorizar a imperfeição e não usar máscara de inteligência.', c: true, e: 'Ele não precisa parecer perfeito.' }
    ],
    'fala-6-3': [
      { t: 'mc', p: 'Quando o autor percebeu que pensava melhor?', o: ['Sem carboidratos até umas 14h', 'Dormindo 10 horas', 'Comendo pão de manhã', 'Sem café'], c: 0, e: 'Era o padrão dele, não uma regra geral.' },
      { t: 'vf', p: 'Dormir mais de 7 horas deixava o autor mais lúcido.', c: false, e: 'Mais de 7 h o deixava lento; menos de 6 h, cansado.' }
    ]
  });

  Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
    'fala-1-1': { apos: 0, p: 'O tagarela fala de forma…', o: ['nebulosa', 'precisa'], c: 0, e: 'Sem clareza de pensamento.' },
    'fala-1-2': { apos: 0, p: 'Quantas são as qualidades dos 2%?', o: ['três', 'cinco'], c: 0, e: 'Clareza, textura e conforto.' },
    'fala-1-3': { apos: 0, p: 'Na entrevista, as palavras…', o: ['ganham ou perdem vagas', 'não importam'], c: 0, e: 'É quando a fala ganha consequência.' },
    'fala-2-1': { apos: 0, p: 'Fala clara vem de…', o: ['pensamento claro', 'voz alta'], c: 0, e: 'Princípio 1.' },
    'fala-2-2': { apos: 0, p: 'Quem tinha a melhor vista?', o: ['o gaio-azul', 'o leão'], c: 0, e: 'Sempre há alguém acima.' },
    'fala-2-3': { apos: 0, p: 'Livros e músicas são…', o: ['entradas', 'saídas'], c: 0, e: 'Saídas são o que você cria.' },
    'fala-3-1': { apos: 0, p: 'As palavras que você usa sem pensar formam o vocabulário…', o: ['de superfície', 'profundo'], c: 0, e: 'Cerca de 1.500 palavras.' },
    'fala-3-2': { apos: 0, p: '"A motivação evaporou" causa…', o: ['surpresa', 'nitidez'], c: 0, e: 'É pintar o preto e branco.' },
    'fala-3-3': { apos: 0, p: 'Quantos elementos de TAKES bastam?', o: ['um', 'todos'], c: 0, e: 'Um detalhe já dá vida.' },
    'fala-4-1': { apos: 0, p: 'Se faltam ingredientes…', o: ['vá às compras', 'use os mesmos'], c: 0, e: 'Busque linguagem nova.' },
    'fala-4-2': { apos: 0, p: 'O ego vocal é o seu eu…', o: ['do futuro', 'do passado'], c: 0, e: 'A sua versão de elite.' },
    'fala-4-3': { apos: 0, p: 'A escolha de palavras se treina…', o: ['antes', 'no meio da conversa'], c: 0, e: 'Para não travar o fluxo.' },
    'fala-5-1': { apos: 0, p: 'O conforto se constrói…', o: ['antes de falar', 'depois de falar'], c: 0, e: 'Princípio 3.' },
    'fala-5-2': { apos: 0, p: 'O diafragma fica…', o: ['abaixo dos pulmões', 'na garganta'], c: 0, e: 'Uma lâmina de músculo.' },
    'fala-5-3': { apos: 0, p: 'A ansiedade diminui quando a mente foca em…', o: ['servir', 'si mesma'], c: 0, e: 'Foco em quem ouve.' },
    'fala-6-1': { apos: 0, p: 'Os valores são o ___ da fala.', o: ['andaime', 'enfeite'], c: 0, e: 'Eles a sustentam.' },
    'fala-6-2': { apos: 0, p: 'Um valor se fortalece quando você…', o: ['age por ele', 'fala dele uma vez'], c: 0, e: 'Escolher, agir, fortalecer.' },
    'fala-6-3': { apos: 0, p: 'Os padrões de sono do autor valem para todos?', o: ['não', 'sim'], c: 0, e: 'Descubra os seus registrando.' }
  });

  Object.assign(window.JOGOS = window.JOGOS || {}, {
    'fala-1-1': { t: 'grupos', p: 'Tagarela ou orador de elite?', grupos: ['Tagarela', 'Elite'], itens: [
      ['Fala nebulosa', 0], ['Tem um processo para organizar ideias', 1], ['Palavrão no lugar da emoção', 0], ['Clareza de pensamento', 1], ['Sem controle da própria fala', 0], ['Presença segura', 1]] },
    'fala-1-2': { t: 'memoria', p: 'Junte a qualidade à imagem', pares: [['Clareza', 'Cifrão'], ['Textura', 'Raio'], ['Conforto', 'Presença segura'], ['Tagarela', 'Neblina']] },
    'fala-1-3': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'Na entrevista você percebe que as palavras são irrelevantes', e: 8, c: 'decisivas', x: 'Elas ganham ou perdem oportunidades.' },
      { f: 'Mais tarde descobrimos que falar difícil é o que importa', e: 5, c: 'simples', x: 'Falar simples, com humildade e histórias.' },
      { f: 'Na infância aprendemos a retórica da fala', e: 4, c: 'gramática', x: 'A gramática e a mecânica da fala.' }] },
    'fala-2-1': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'Fala clara é resultado de vocabulário claro', e: 5, c: 'pensamento', x: 'Princípio 1.' },
      { f: 'Simplificar a forma perdendo a essência', e: 3, c: 'mantendo', x: 'A essência precisa ficar.' },
      { f: 'A essência são os enfeites da ideia', e: 4, c: 'ossos', x: 'Os ossos, a rocha firme.' }] },
    'fala-2-2': { t: 'memoria', p: 'Junte a parte da história à lição', pares: [['A escalada', 'Trabalho'], ['O gaio-azul', 'Humildade'], ['A vista', 'Recompensa'], ['Achar-se no topo', 'Veneno']] },
    'fala-2-3': { t: 'grupos', p: 'Entrada ou saída?', grupos: ['Entrada', 'Saída'], itens: [
      ['Ouvir um podcast', 0], ['Gravar um vídeo de 3 minutos', 1], ['Ler um livro', 0], ['Escrever um texto', 1], ['Conversar com amigos e ouvi-los', 0], ['Gravar um áudio explicando algo', 1], ['Ver um filme', 0], ['Falar sobre um tema por dia', 1]] },
    'fala-3-1': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'A palavra sobe para a superfície pela tradução', e: 7, c: 'repetição', x: 'Cerca de 200 usos conscientes.' },
      { f: 'O vocabulário de superfície exige esforço para lembrar', e: 3, c: 'profundo', x: 'O de superfície sai sem pensar.' },
      { f: 'Os padrões de fala vêm das saídas', e: 6, c: 'entradas', x: 'Criação, pais, livros, conteúdos.' }] },
    'fala-3-2': { t: 'grupos', p: 'Afiar (nitidez) ou surpreender (cor)?', grupos: ['Afiar', 'Surpreender'], itens: [
      ['Secando as mãos suadas na calça', 0], ['Minha motivação evaporou', 1], ['O café queimou a ponta da língua', 0], ['Batizado em perfume', 1], ['A porta rangeu às três da manhã', 0], ['Um problema espinhoso', 1]] },
    'fala-3-3': { t: 'memoria', p: 'Junte a letra de TAKES ao sentido', pares: [['T', 'Tempo'], ['A', 'Som'], ['K', 'Corpo'], ['E', 'Visão'], ['S', 'Cheiro']] },
    'fala-4-1': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'Você só explica o mundo na medida em que o decorou', e: 10, c: 'explorou', x: 'Princípio 2.' },
      { f: 'Só dá para cozinhar com o que está na mesa', e: 9, c: 'armário', x: 'Os ingredientes guardados: o que você colecionou.' },
      { f: 'Se não gosta dos ingredientes vá dormir', e: 6, c: 'às compras', x: 'Busque novas palavras.' }] },
    'fala-4-2': { t: 'grupos', p: 'Faz parte do ego vocal?', grupos: ['Sim', 'Não'], itens: [
      ['Transcrever o que você falou', 0], ['Receber sugestões do eu do futuro', 0], ['Regravar com as frases novas', 0], ['Escolher palavras no meio da conversa', 1], ['Decorar um discurso pronto de outra pessoa', 1], ['Usar a linguagem que você colecionou', 0]] },
    'fala-4-3': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'Fale bem compare e repita a fala ótima', e: 1, c: 'mal', x: 'Comece falando mal.' },
      { f: 'Escolher palavras no calor da conversa acelera o pensamento', e: 6, c: 'trava', x: 'Cansa e trava o fluxo.' },
      { f: 'Com cerca de 10 frases a melhora aparece', e: 3, c: '100', x: 'Cerca de 100 frases.' }] },
    'fala-5-1': { t: 'memoria', p: 'Junte o vírus à área', pares: [['Corpo não está calmo', 'Corpo'], ['Missão não está clara', 'Mente'], ['Palavras contra as crenças', 'Espírito'], ['Aquecimento antes do jogo', 'Princípio 3']] },
    'fala-5-2': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'Na respiração diafragmática a barriga contrai ao inspirar', e: 5, c: 'expande', x: 'Expande ao inspirar e contrai ao expirar.' },
      { f: 'Na respiração em caixa cada fase dura 8 segundos', e: 7, c: '4', x: 'São 4 segundos.' },
      { f: 'O diafragma fica acima dos pulmões', e: 3, c: 'abaixo', x: 'É uma lâmina de músculo sob os pulmões.' }] },
    'fala-5-3': { t: 'grupos', p: 'Ajuda ou atrapalha o conforto da mente?', grupos: ['Ajuda', 'Atrapalha'], itens: [
      ['Repetir a frase de missão', 0], ['Pensar só em como você está indo', 1], ['Focar em servir quem ouve', 0], ['Não saber por que está ali', 1], ['Lembrar o que você quer oferecer', 0], ['Vagar sem rumo na fala', 1]] },
    'fala-6-1': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'Os valores são o enfeite da fala', e: 4, c: 'andaime', x: 'Eles sustentam a fala.' },
      { f: 'As pessoas raramente percebem quem fala fora dos valores', e: 2, c: 'costumam', x: 'A incoerência é sentida.' },
      { f: 'Repetir opiniões alheias é colher frutas que você plantou', e: 8, c: 'não plantou', x: 'É colher de um pomar que você não plantou.' }] },
    'fala-6-2': { t: 'memoria', p: 'Junte o valor do autor ao que ele faz', pares: [['Simplicidade', 'Fala simples'], ['Experiência', 'Fala do que viveu'], ['Honestidade', 'Admite quando não sabe'], ['Imperfeição', 'Sem máscara de inteligência']] },
    'fala-6-3': { t: 'grupos', p: 'O vídeo sugere anotar isso no registro?', grupos: ['Sim', 'Não'], itens: [
      ['Horas de sono', 0], ['Qualidade do sono', 0], ['Horário das refeições', 0], ['Clareza de pensamento', 0], ['Satisfação com a fala', 0], ['Número de seguidores', 1], ['Cor da roupa', 1]] }
  });
})();
