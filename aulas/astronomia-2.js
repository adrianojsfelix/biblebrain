/* Aulas ilustradas de Astronomia: unidades 2 a 4 (o céu, a vida das estrelas, galáxias). */
(() => {
  // céu escuro fixo (igual nos dois temas), com estrelas em posições pseudoaleatórias
  const ceu = (x, y, w, h, n = 40, seed = 7) => { let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" style="fill:#0d1030"/>`; for (let i = 0; i < n; i++) out += `<circle cx="${(x + 6 + r() * (w - 12)).toFixed(1)}" cy="${(y + 6 + r() * (h - 12)).toFixed(1)}" r="${(0.6 + r() * 1.3).toFixed(1)}" style="fill:#fff;opacity:${(0.35 + r() * 0.6).toFixed(2)}"/>`; return out; };
  const T = (x, y, t, extra = '') => `<text x="${x}" y="${y}" style="fill:#fff" ${extra}>${t}</text>`;
  const Tm = (x, y, t, extra = '') => `<text x="${x}" y="${y}" style="fill:#b8bde0;font-weight:700;font-size:12px" ${extra}>${t}</text>`;
  const Tg = (x, y, t, extra = '') => `<text x="${x}" y="${y}" style="fill:#ffd36b" ${extra}>${t}</text>`;
  const espiral = (cx, cy, th0, k = 16) => { let d = ''; for (let i = 0; i <= 60; i++) { const t = i / 60 * 7.54, r = k * Math.exp(0.22 * t), a = th0 + t; d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + 0.8 * r * Math.sin(a)).toFixed(1); } return d; };
  const estrela = (x, y, r, cor = '#fff') => `<circle cx="${x}" cy="${y}" r="${r * 2.2}" style="fill:${cor};opacity:.18"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:${cor}"/>`;

  Object.assign(window.FIG = window.FIG || {}, {
    'cruzeiro': `<svg viewBox="0 0 400 220" role="img" aria-label="O Cruzeiro do Sul: prolongando o braço maior da cruz umas quatro vezes e meia, chega-se perto do polo sul celeste">
      ${ceu(10, 10, 380, 200, 50, 11)}
      <path d="M50 70L130 110M76 118L104 62" style="stroke:#6c74b8;stroke-width:1.5"/>
      ${estrela(50, 70, 4, '#ffb07a')}${estrela(130, 110, 5)}${estrela(76, 118, 4.5)}${estrela(104, 62, 3.5)}${estrela(112, 88, 2)}
      <path d="M138 114L294 188" style="stroke:#ffd36b;stroke-width:2;stroke-dasharray:6 5"/>
      <circle cx="300" cy="190" r="8" style="fill:none;stroke:#ffd36b;stroke-width:2.5"/><path d="M292 190h16M300 182v16" style="stroke:#ffd36b;stroke-width:2"/>
      ${T(200, 40, 'Cruzeiro do Sul', 'text-anchor="middle"')}${Tm(200, 58, 'está na bandeira do Brasil', 'text-anchor="middle"')}
      ${Tg(314, 182, 'polo sul')}${Tg(314, 198, 'celeste')}${Tm(186, 122, '≈ 4,5 × o braço maior', 'transform="rotate(25 186 122)"')}</svg>`,
    'constelacao-3d': `<svg viewBox="0 0 400 215" role="img" aria-label="As Três Marias parecem lado a lado no céu, mas estão a distâncias bem diferentes da Terra: cerca de 1.200 e 2.000 anos-luz">
      ${ceu(10, 10, 130, 90, 18, 5)}
      ${estrela(40, 64, 3.5, '#bcd4ff')}${estrela(75, 56, 4, '#bcd4ff')}${estrela(110, 48, 3.5, '#bcd4ff')}
      ${Tm(75, 92, 'vistas daqui', 'text-anchor="middle"')}
      <circle cx="40" cy="160" r="14" class="agua"/><text x="40" y="196" text-anchor="middle" font-size="12">Terra</text>
      <path d="M54 160L210 130M54 160L380 162M54 160L222 192" class="sm"/>
      <circle cx="210" cy="130" r="6" fill="#3b82f6"/><circle cx="380" cy="162" r="7" fill="#3b82f6"/><circle cx="222" cy="192" r="6" fill="#3b82f6"/>
      <text x="210" y="118" text-anchor="middle" font-size="12">≈ 1.200 al</text><text x="378" y="148" text-anchor="end" font-size="12">≈ 2.000 al</text><text x="236" y="196" font-size="12">≈ 1.200 al</text>
      <text x="270" y="44" text-anchor="middle" class="c">constelação é uma região</text><text x="270" y="62" text-anchor="middle" class="c">do céu, não um grupo</text><text x="270" y="84" text-anchor="middle" class="m">88 oficiais</text></svg>`,
    'nascer-sol': `<svg viewBox="0 0 400 210" role="img" aria-label="A Terra gira de oeste para leste, por isso o Sol parece nascer a leste, cruzar o céu e se pôr a oeste">
      <path d="M20 160H380" class="s" stroke-width="3"/><rect x="20" y="160" width="360" height="40" class="terra" opacity=".35"/>
      <path d="M60 160Q200 -10 340 160" class="sm"/>
      <circle cx="74" cy="140" r="14" class="ouro"/><circle cx="200" cy="56" r="18" class="ouro"/><circle cx="326" cy="140" r="14" class="ouro" opacity=".6"/>
      
      <text x="60" y="186" text-anchor="middle" font-weight="900">L</text><text x="340" y="186" text-anchor="middle" font-weight="900">O</text>
      <text x="60" y="202" text-anchor="middle" class="m" font-size="11">leste: nasce</text><text x="340" y="202" text-anchor="middle" class="m" font-size="11">oeste: se põe</text>
      <circle cx="44" cy="44" r="20" class="agua"/><path d="M16 30a30 30 0 0 1 50-6" style="stroke:#5865d8;fill:none" stroke-width="2.5"/><path d="M60 16l6 8-10 2" style="stroke:#5865d8;fill:none" stroke-width="2.5"/>
      <text x="76" y="44" class="c" font-size="12">Terra gira de</text><text x="76" y="60" class="c" font-size="12">oeste p/ leste</text></svg>`,
    'ano-luz': `<svg viewBox="0 0 400 200" role="img" aria-label="Distâncias em tempo de luz: a Lua está a pouco mais de 1 segundo-luz, o Sol a 8 minutos-luz, Proxima Centauri a 4,2 anos-luz e Sirius a 8,6 anos-luz">
      <path d="M30 100H380" class="s" stroke-width="3"/><path d="M372 93l8 7-8 7" class="s" stroke-width="3"/>
      <circle cx="30" cy="100" r="10" class="agua"/><circle cx="70" cy="100" r="5" class="mu"/><circle cx="130" cy="100" r="12" class="ouro"/>
      <circle cx="270" cy="100" r="6" fill="#e5484d"/><circle cx="350" cy="100" r="8" fill="#bcd4ff" stroke="#3b82f6" stroke-width="2"/>
      <path d="M180 90l6 20M190 90l6 20" class="s"/>
      <g font-size="12" text-anchor="middle"><text x="30" y="80">Terra</text><text x="70" y="130">Lua</text><text x="130" y="76">Sol</text><text x="270" y="80">Proxima Centauri</text><text x="350" y="130">Sirius</text></g>
      <g class="m" font-size="11" text-anchor="middle"><text x="70" y="146" class="m">1,3 s-luz</text><text x="130" y="130" class="m">8 min-luz</text><text x="270" y="130" class="c">4,2 anos-luz</text><text x="350" y="146" class="m">8,6 al</text></g>
      <text x="200" y="184" text-anchor="middle" class="c">1 ano-luz ≈ 9,46 trilhões de km</text></svg>`,
    'galileu-jupiter': `<svg viewBox="0 0 400 210" role="img" aria-label="Anotações no estilo de Galileu em 1610: Júpiter com quatro pontinhos que mudam de lugar a cada noite, as luas galileanas">
      <rect x="20" y="10" width="360" height="190" rx="6" style="fill:#f6efdc" stroke="#c9b78e"/>
      ${[[[-60, -25, 30], 'noite 1'], [[-40, 20, 45, 70], 'noite 2'], [[-75, -15, 25], 'noite 3'], [[-50, -30, 15, 55], 'noite 4']].map(([m, n], j) => { const y = 42 + j * 40; return `<text x="40" y="${y + 5}" style="fill:#6b5a35;font-size:12px;font-style:italic">${n}</text><circle cx="220" cy="${y}" r="9" style="fill:none;stroke:#3a2f1a;stroke-width:2"/>` + m.map(d => `<circle cx="${220 + d}" cy="${y}" r="3" style="fill:#3a2f1a"/>`).join(''); }).join('')}
      <text x="200" y="196" text-anchor="middle" style="fill:#6b5a35;font-size:12px">Io, Europa, Ganimedes e Calisto: as luas galileanas</text></svg>`,
    'telescopios': `<svg viewBox="0 0 400 215" role="img" aria-label="Refrator: a luz passa por uma lente na frente do tubo. Refletor, inventado por Newton: um espelho curvo no fundo reflete a luz para a ocular">
      <rect x="60" y="30" width="230" height="50" rx="6" class="so" stroke="var(--ink)" stroke-width="2"/>
      <ellipse cx="62" cy="55" rx="6" ry="24" style="fill:#9cd3f0" stroke="#3b82f6" stroke-width="2"/>
      <path d="M20 38h40L290 55M20 72h40L290 55M20 55h270" style="stroke:#f5b301;stroke-width:1.8;fill:none"/>
      <rect x="290" y="47" width="20" height="16" rx="3" class="mu"/>
      <text x="330" y="52" font-weight="800">refrator</text><text x="330" y="68" class="m">lentes</text>
      <rect x="60" y="120" width="230" height="56" rx="6" class="so" stroke="var(--ink)" stroke-width="2"/>
      <path d="M286 122q-10 26 0 52" style="stroke:#3b82f6;stroke-width:5;fill:none"/>
      <path d="M20 128h264L120 148M20 168h264L120 148" style="stroke:#f5b301;stroke-width:1.8;fill:none"/><path d="M112 140l16 16" style="stroke:#3b82f6;stroke-width:4"/><path d="M120 148V104" style="stroke:#f5b301;stroke-width:1.8"/>
      <rect x="110" y="98" width="20" height="22" rx="3" class="mu"/>
      <text x="330" y="146" font-weight="800">refletor</text><text x="330" y="162" class="m">espelhos</text><text x="330" y="178" class="m">(Newton)</text>
      <text x="200" y="206" text-anchor="middle" class="m">os grandes telescópios de hoje são refletores</text></svg>`,
    'nascimento-estrela': `<svg viewBox="0 0 400 200" role="img" aria-label="Nascimento de uma estrela: a gravidade faz uma nuvem de gás e poeira colapsar numa protoestrela; quando o centro passa de 10 milhões de graus, começa a fusão">
      ${ceu(10, 10, 380, 180, 30, 21)}
      <g style="fill:#d77ac0;opacity:.45"><ellipse cx="70" cy="90" rx="50" ry="36"/><ellipse cx="90" cy="70" rx="32" ry="24"/><ellipse cx="50" cy="110" rx="28" ry="20"/></g>
      <path d="M134 90h30m-8-6 8 6-8 6" style="stroke:#fff;stroke-width:2;fill:none"/>
      <circle cx="210" cy="90" r="30" style="fill:#e58a5c;opacity:.35"/><circle cx="210" cy="90" r="14" style="fill:#ffb37a"/>
      <path d="M182 62l10 10M238 62l-10 10M182 118l10-10M238 118l-10-10" style="stroke:#fff;stroke-width:1.5"/>
      <path d="M256 90h30m-8-6 8 6-8 6" style="stroke:#fff;stroke-width:2;fill:none"/>
      ${estrela(334, 90, 18, '#fff3c4')}
      ${T(70, 158, 'nebulosa', 'text-anchor="middle"')}${T(210, 158, 'protoestrela', 'text-anchor="middle"')}${T(334, 158, 'estrela', 'text-anchor="middle"')}
      ${Tm(210, 178, 'a gravidade puxa', 'text-anchor="middle"')}${Tm(334, 178, 'fusão a 10 mi °C', 'text-anchor="middle"')}</svg>`,
    'cor-temperatura': `<svg viewBox="0 0 400 190" role="img" aria-label="A cor revela a temperatura: estrelas azuis passam de 10.000 kelvin, o Sol tem cerca de 5.800 e as vermelhas cerca de 3.000">
      ${ceu(10, 10, 380, 170, 25, 3)}
      ${estrela(50, 80, 16, '#9bb8ff')}${estrela(125, 80, 15, '#d4e0ff')}${estrela(200, 80, 14, '#fff3c4')}${estrela(275, 80, 13, '#ffc27a')}${estrela(350, 80, 12, '#ff7a5a')}
      ${Tm(50, 128, '&gt; 10.000 K', 'text-anchor="middle"')}${Tm(125, 128, '7.500 K', 'text-anchor="middle"')}${Tg(200, 128, 'Sol 5.800 K', 'text-anchor="middle"')}${Tm(275, 128, '4.500 K', 'text-anchor="middle"')}${Tm(350, 128, '3.000 K', 'text-anchor="middle"')}
      <path d="M40 154H360" style="stroke:#fff;stroke-width:2"/><path d="M352 148l8 6-8 6M48 148l-8 6 8 6" style="stroke:#fff;stroke-width:2;fill:none"/>
      ${T(44, 174, 'mais quente')}${T(356, 174, 'mais fria', 'text-anchor="end"')}</svg>`,
    'fim-do-sol': `<svg viewBox="0 0 400 200" role="img" aria-label="O destino do Sol: hoje uma estrela comum; em cerca de 5 bilhões de anos uma gigante vermelha; depois expele as camadas numa nebulosa planetária e sobra uma anã branca">
      ${ceu(10, 10, 380, 180, 25, 9)}
      ${estrela(44, 90, 10, '#fff3c4')}
      <circle cx="130" cy="90" r="40" style="fill:#e8573a"/><circle cx="130" cy="90" r="40" style="fill:none;stroke:#ff9a6a;stroke-width:3;opacity:.6"/>
      <circle cx="240" cy="90" r="34" style="fill:none;stroke:#5ad1c8;stroke-width:8;opacity:.6"/><circle cx="240" cy="90" r="24" style="fill:none;stroke:#d77ac0;stroke-width:5;opacity:.6"/>${estrela(240, 90, 3)}
      ${estrela(340, 90, 4, '#e9f1ff')}
      <g style="stroke:#8a90c0;stroke-width:1.5;fill:none"><path d="M60 90h22M174 90h26M278 90h44"/></g>
      ${T(44, 152, 'Sol hoje', 'text-anchor="middle" font-size="12"')}${T(130, 152, 'gigante vermelha', 'text-anchor="middle" font-size="12"')}${T(240, 152, 'neb. planetária', 'text-anchor="middle" font-size="12"')}${T(342, 152, 'anã branca', 'text-anchor="middle" font-size="12"')}
      ${Tm(130, 170, 'em ~5 bi de anos', 'text-anchor="middle" font-size="11"')}${Tm(240, 170, 'gás expelido', 'text-anchor="middle" font-size="11"')}${Tm(342, 170, 'tamanho da Terra', 'text-anchor="middle" font-size="11"')}</svg>`,
    'tamanhos-estrelas': `<svg viewBox="0 0 400 200" role="img" aria-label="Comparação de tamanhos: a anã branca tem o tamanho da Terra; o Sol é cem vezes maior; Betelgeuse, uma supergigante vermelha, é quase mil vezes maior que o Sol">
      ${ceu(10, 10, 380, 180, 20, 13)}
      <path d="M190 190A600 600 0 0 1 390 40V190z" style="fill:#e8573a;opacity:.85"/>
      ${estrela(70, 100, 26, '#fff3c4')}<circle cx="140" cy="110" r="3" style="fill:#e9f1ff"/><circle cx="160" cy="110" r="3" style="fill:#5aa9e6"/>
      ${T(70, 152, 'Sol', 'text-anchor="middle"')}${Tm(150, 132, 'anã branca e Terra', 'text-anchor="middle"')}
      ${T(380, 160, 'Betelgeuse', 'text-anchor="end"')}${Tm(380, 178, 'supergigante (só a borda)', 'text-anchor="end"')}</svg>`,
    'supernova': `<svg viewBox="0 0 400 205" role="img" aria-label="Uma supernova espalha pelo espaço elementos pesados como cálcio, ferro e oxigênio, que depois formam planetas e seres vivos: somos poeira de estrelas">
      ${ceu(10, 10, 380, 185, 25, 17)}
      <g style="stroke:#ffd36b;stroke-width:2.5">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(120 + 22 * Math.cos(a)).toFixed(1)} ${(95 + 22 * Math.sin(a)).toFixed(1)}L${(120 + 60 * Math.cos(a)).toFixed(1)} ${(95 + 60 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>
      ${estrela(120, 95, 18, '#fff7d6')}
      <g style="font-weight:900;font-size:14px"><text x="196" y="44" style="fill:#7fe0d0">Ca</text><text x="196" y="96" style="fill:#ff9a6a">Fe</text><text x="196" y="148" style="fill:#9bb8ff">O</text></g>
      ${Tm(224, 44, 'cálcio dos ossos')}${Tm(224, 96, 'ferro do sangue')}${Tm(224, 148, 'oxigênio do ar')}
      ${Tg(120, 30, 'mais de 8 massas solares', 'text-anchor="middle" font-size="12"')}${T(200, 182, 'somos poeira de estrelas', 'text-anchor="middle"')}</svg>`,
    'buraco-negro': `<svg viewBox="0 0 400 210" role="img" aria-label="Buraco negro: um anel brilhante de gás em volta de uma sombra escura; o horizonte de eventos é a fronteira de onde nem a luz escapa">
      ${ceu(10, 10, 380, 190, 20, 29)}
      <defs><radialGradient id="fig-bn"><stop offset=".45" stop-color="#0d1030" stop-opacity="0"/><stop offset=".55" stop-color="#ff8a3d"/><stop offset=".7" stop-color="#ffcf6b"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient></defs>
      <circle cx="130" cy="105" r="80" fill="url(#fig-bn)"/><circle cx="130" cy="105" r="36" style="fill:#000"/>
      <circle cx="130" cy="105" r="30" style="fill:none;stroke:#8a90c0;stroke-width:1.5;stroke-dasharray:4 4"/>
      <path d="M158 105H240" style="stroke:#8a90c0;stroke-width:1.5"/>
      ${T(246, 100, 'horizonte de eventos')}${Tm(246, 118, 'nem a luz escapa')}
      ${Tg(246, 152, 'M87: 1ª imagem, 2019')}${Tm(246, 170, 'Sagittarius A*: 2022')}</svg>`,
    'via-lactea': `<svg viewBox="0 0 400 215" role="img" aria-label="A Via Láctea vista de cima: espiral barrada de 100 mil anos-luz; o Sol fica num braço menor, a 26 mil anos-luz do centro, onde está o buraco negro Sagittarius A*">
      ${ceu(10, 10, 380, 195, 20, 37)}
      <g style="fill:none;stroke:#c7cdf5;stroke-linecap:round;opacity:.75">
      <path d="${espiral(170, 110, 0.5)}" style="stroke-width:10"/><path d="${espiral(170, 110, 0.5 + Math.PI)}" style="stroke-width:10"/></g>
      <path d="M156 103.1L184 116.9" style="stroke:#fff3c4;stroke-width:12;stroke-linecap:round"/><circle cx="170" cy="110" r="10" style="fill:#fff3c4"/>
      <circle cx="227" cy="110" r="6" class="ouro"/><path d="M182 110H221" style="stroke:#ffd36b;stroke-width:1.5;stroke-dasharray:4 3"/>
      ${Tg(262, 114, 'Sol')}${Tm(262, 130, 'Braço de Órion')}${Tm(262, 146, '26 mil al do centro', 'font-size="11"')}
      ${T(282, 40, 'espiral barrada')}${Tm(282, 58, '100 a 400 bi')}${Tm(282, 74, 'de estrelas')}
      ${Tm(30, 196, '↔ 100 mil anos-luz')}${Tm(300, 196, 'centro: Sgr A*')}</svg>`,
    'via-lactea-lado': `<svg viewBox="0 0 400 200" role="img" aria-label="Vista de lado, a Via Láctea é um disco fino com um bojo no centro; de dentro do disco, a vemos como uma faixa leitosa que cruza o céu">
      ${ceu(10, 10, 380, 180, 30, 41)}
      <ellipse cx="200" cy="90" rx="170" ry="14" style="fill:#c7cdf5;opacity:.55"/><ellipse cx="200" cy="90" rx="44" ry="26" style="fill:#fff3c4;opacity:.8"/>
      <circle cx="300" cy="90" r="5" class="ouro"/>
      <path d="M300 90L80 82M300 90L380 96M300 90l-40 60M300 90l40 60" style="stroke:#ffd36b;stroke-width:1.2;stroke-dasharray:3 4"/>
      ${Tg(300, 72, 'nós', 'text-anchor="middle"')}${Tm(200, 136, 'bojo', 'text-anchor="middle"')}
      ${T(200, 166, 'olhando ao longo do disco: a faixa leitosa', 'text-anchor="middle"')}${Tm(200, 182, 'para cima ou para baixo: poucas estrelas', 'text-anchor="middle"')}</svg>`,
    'tipos-galaxias': `<svg viewBox="0 0 400 200" role="img" aria-label="A classificação de Hubble: galáxias espirais, elípticas e irregulares">
      ${ceu(10, 10, 380, 180, 30, 43)}
      <g style="fill:none;stroke:#c7cdf5;stroke-width:5;stroke-linecap:round;opacity:.8"><path d="${espiral(70, 80, 0, 7)}"/><path d="${espiral(70, 80, Math.PI, 7)}"/></g><circle cx="70" cy="80" r="9" style="fill:#fff3c4"/>
      <ellipse cx="200" cy="82" rx="46" ry="30" style="fill:#ffe2a8;opacity:.35"/><ellipse cx="200" cy="82" rx="28" ry="18" style="fill:#ffe2a8;opacity:.55"/><ellipse cx="200" cy="82" rx="12" ry="8" style="fill:#fff3c4"/>
      <g style="fill:#bcd4ff;opacity:.6"><ellipse cx="320" cy="70" rx="24" ry="14"/><ellipse cx="342" cy="96" rx="16" ry="12"/><ellipse cx="306" cy="102" rx="12" ry="9"/><circle cx="330" cy="82" r="6" style="fill:#fff"/></g>
      ${T(70, 150, 'espiral', 'text-anchor="middle"')}${T(200, 150, 'elíptica', 'text-anchor="middle"')}${T(325, 150, 'irregular', 'text-anchor="middle"')}
      ${Tm(200, 176, 'classificação de Edwin Hubble', 'text-anchor="middle"')}</svg>`,
    'grupo-local': `<svg viewBox="0 0 400 200" role="img" aria-label="O Grupo Local: a Via Láctea e as Nuvens de Magalhães de um lado, Andrômeda a 2,5 milhões de anos-luz; as duas grandes devem colidir em 4 a 5 bilhões de anos">
      ${ceu(10, 10, 380, 180, 25, 47)}
      <ellipse cx="80" cy="90" rx="46" ry="16" style="fill:#c7cdf5;opacity:.6"/><circle cx="80" cy="90" r="8" style="fill:#fff3c4"/>
      <g style="fill:#bcd4ff;opacity:.7"><ellipse cx="56" cy="134" rx="10" ry="7"/><ellipse cx="84" cy="140" rx="7" ry="5"/></g>
      <ellipse cx="320" cy="84" rx="54" ry="20" transform="rotate(-20 320 84)" style="fill:#c7cdf5;opacity:.6"/><circle cx="320" cy="84" r="9" style="fill:#fff3c4"/>
      <path d="M136 90H258" style="stroke:#ffd36b;stroke-width:2"/><path d="M144 84l-8 6 8 6M250 84l8 6-8 6" style="stroke:#ffd36b;stroke-width:2;fill:none"/>
      ${Tg(197, 80, '2,5 milhões al', 'text-anchor="middle"')}
      ${T(80, 62, 'Via Láctea', 'text-anchor="middle"')}${T(320, 46, 'Andrômeda', 'text-anchor="middle"')}${Tm(110, 150, 'Nuvens de Magalhães')}
      ${Tm(320, 126, 'visível a olho nu', 'text-anchor="middle"')}${T(200, 180, 'colisão em 4 a 5 bilhões de anos', 'text-anchor="middle"')}</svg>`,
    'paralaxe': `<svg viewBox="0 0 400 215" role="img" aria-label="Paralaxe: vista de dois pontos opostos da órbita da Terra, uma estrela próxima parece se deslocar contra as estrelas distantes do fundo">
      <path d="M40 30H360" class="ln" stroke-width="2"/>
      <g fill="var(--mut)"><circle cx="60" cy="30" r="3"/><circle cx="130" cy="30" r="3"/><circle cx="270" cy="30" r="3"/><circle cx="340" cy="30" r="3"/></g>
      <circle cx="150" cy="30" r="5" fill="#3b82f6" opacity=".5"/><circle cx="250" cy="30" r="5" fill="#3b82f6" opacity=".5"/>
      <circle cx="200" cy="90" r="7" fill="#3b82f6"/>
      <path d="M120 180L250 30M280 180L150 30" class="sm"/>
      <ellipse cx="200" cy="180" rx="80" ry="18" class="ln" fill="none" stroke-width="1.5"/><circle cx="200" cy="180" r="10" class="ouro"/>
      <circle cx="120" cy="180" r="7" class="agua"/><circle cx="280" cy="180" r="7" class="agua"/>
      <text x="108" y="206" text-anchor="middle" font-size="12">Terra em jan.</text><text x="292" y="206" text-anchor="middle" font-size="12">Terra em jul.</text>
      <text x="200" y="18" text-anchor="middle" class="m">estrelas distantes (fundo)</text><text x="212" y="94" font-size="12">estrela próxima</text>
      <text x="388" y="140" text-anchor="end" class="c" font-size="12">1 UA ≈ 150 mi km</text><text x="20" y="120" class="m" font-size="12">parsec ≈ 3,26 al</text></svg>`,
    'escada-distancias': `<svg viewBox="0 0 400 210" role="img" aria-label="A escada de distâncias: radar e unidade astronômica no Sistema Solar, paralaxe para estrelas próximas, cefeidas para galáxias próximas e supernovas tipo Ia para galáxias distantes">
      <g class="a3" stroke="#5865d8" stroke-width="2"><rect x="20" y="150" width="90" height="40" rx="6"/><rect x="110" y="114" width="90" height="76" rx="6"/><rect x="200" y="78" width="90" height="112" rx="6"/><rect x="290" y="42" width="90" height="148" rx="6"/></g>
      <g font-size="12" font-weight="900" text-anchor="middle"><text x="65" y="168">UA</text><text x="155" y="132">paralaxe</text><text x="245" y="96">cefeidas</text><text x="335" y="60">supernova Ia</text></g>
      <g font-size="11" text-anchor="middle" class="m"><text x="65" y="184" class="m">Sistema Solar</text><text x="155" y="150" class="m">estrelas</text><text x="155" y="164" class="m">próximas</text><text x="245" y="114" class="m">Leavitt, 1912</text><text x="245" y="128" class="m">galáxias perto</text><text x="335" y="78" class="m">galáxias</text><text x="335" y="92" class="m">distantes</text></g>
      <text x="20" y="40" class="c">velas-padrão:</text><text x="20" y="58" class="m">brilho real conhecido</text></svg>`
  });
})();

Object.assign(window.AULAS = window.AULAS || {}, {
  'ast-2-1': [
    { h: 'Regiões do céu', fig: 'constelacao-3d', leg: 'Juntas só na aparência.',
      txt: '<p>A União Astronômica Internacional divide o céu em <b>88 constelações</b> oficiais. Elas são <b>regiões do céu</b>, não grupos reais: as estrelas de uma constelação costumam estar a distâncias muito diferentes de nós.</p>' },
    { h: 'O Cruzeiro do Sul', fig: 'cruzeiro', leg: 'Uma seta natural para o sul.',
      txt: '<p>O <b>Cruzeiro do Sul</b> ajuda a achar o <b>polo sul celeste</b> e aparece na bandeira do Brasil. Em <b>Órion</b>, o caçador, ficam as <b>Três Marias</b>, seu cinturão. No <b>Escorpião</b> brilha a avermelhada <b>Antares</b>.</p>' },
    { h: 'O zodíaco',
      txt: '<p>Ao longo do ano, o Sol parece passar por uma faixa de constelações: as do <b>zodíaco</b>. Astronomicamente são <b>13</b>, contando o <b>Ofiúco</b>, que a astrologia deixa de fora.</p>',
      nota: ['lembre', '88 constelações (regiões do céu). Cruzeiro do Sul: aponta o sul. Órion: Três Marias. Escorpião: Antares. Ofiúco: o 13º do zodíaco.'] }
  ],
  'ast-2-2': [
    { h: 'O céu gira porque nós giramos', fig: 'nascer-sol', leg: 'O movimento aparente.',
      txt: '<p>A Terra gira de <b>oeste para leste</b>. Por isso o Sol, a Lua e as estrelas parecem <b>nascer a leste</b> e se pôr a oeste.</p>' },
    { h: 'O ano-luz', fig: 'ano-luz', leg: 'Distâncias medidas em tempo de luz.',
      txt: '<p>O <b>ano-luz</b> é uma medida de <b>distância</b>: o quanto a luz percorre em um ano, cerca de <b>9,46 trilhões de km</b>. A estrela mais próxima depois do Sol é <b>Proxima Centauri</b>, a cerca de 4,2 anos-luz.</p>' },
    { h: 'Brilhos do céu',
      txt: '<p>A estrela mais brilhante do céu noturno é <b>Sirius</b>. A "<b>estrela d\'alva</b>", que brilha forte perto do amanhecer, na verdade é o <b>planeta Vênus</b>.</p>',
      nota: ['lembre', 'Terra gira de oeste para leste: Sol nasce a leste. Ano-luz é distância. Proxima Centauri: 4,2 al. Sirius: a mais brilhante. Estrela d\'alva: Vênus.'] }
  ],
  'ast-2-3': [
    { h: 'Galileu aponta para o céu', fig: 'galileu-jupiter', leg: 'Pontinhos que mudavam de lugar.',
      txt: '<p>Em <b>1609–1610</b>, <b>Galileu</b> apontou um telescópio para o céu e viu crateras na Lua, as fases de Vênus e <b>quatro luas de Júpiter</b>, hoje chamadas <b>luas galileanas</b>. Elas giravam em volta de outro planeta: nem tudo girava em torno da Terra.</p>' },
    { h: 'Lentes e espelhos', fig: 'telescopios', leg: 'Dois jeitos de juntar luz.',
      txt: '<p>O <b>refrator</b> usa <b>lentes</b>; o <b>refletor</b>, inventado por <b>Newton</b>, usa <b>espelhos</b>. Os grandes telescópios atuais são refletores, porque espelhos enormes são mais fáceis de fazer que lentes enormes.</p>' },
    { h: 'Acima da atmosfera',
      txt: '<p>Acima da atmosfera, a imagem fica mais nítida. O <b>Hubble</b> foi lançado em <b>1990</b>; o <b>James Webb</b>, em <b>2021</b>, observa sobretudo no <b>infravermelho</b>, o que lhe permite ver através da poeira e enxergar as galáxias mais antigas.</p>',
      nota: ['lembre', 'Galileu: 4 luas de Júpiter. Refrator: lentes. Refletor (Newton): espelhos. Hubble: 1990. James Webb: 2021, infravermelho.'] }
  ],
  'ast-3-1': [
    { h: 'Berçários de estrelas', fig: 'nascimento-estrela', leg: 'Da nuvem à estrela.',
      txt: '<p>Estrelas nascem em <b>nebulosas</b>, nuvens de gás e poeira. A <b>gravidade</b> faz partes da nuvem colapsarem e esquentarem, formando uma <b>protoestrela</b>. Quando o centro passa de cerca de <b>10 milhões de °C</b>, começa a fusão do hidrogênio: nasceu uma estrela.</p>' },
    { h: 'A Nebulosa de Órion',
      txt: '<p>A <b>Nebulosa de Órion</b>, visível a olho nu como uma mancha na "espada" de Órion, abaixo das Três Marias, é um berçário de estrelas a cerca de 1.300 anos-luz.</p>' },
    { h: 'A cor revela a temperatura', fig: 'cor-temperatura', leg: 'Do azul ao vermelho.',
      txt: '<p>Estrelas <b>azuis</b> são as mais quentes (acima de 10.000 K); as <b>vermelhas</b>, as mais frias (cerca de 3.000 K). O <b>Sol</b>, com cerca de <b>5.800 K</b> na superfície, é branco-amarelado. É como o ferro no fogo: primeiro vermelho, depois branco.</p>',
      nota: ['lembre', 'Nascem em nebulosas, pela gravidade. Fusão a partir de ~10 milhões °C. Azul = mais quente; vermelho = mais fria. Sol: ~5.800 K.'] }
  ],
  'ast-3-2': [
    { h: 'O destino do Sol', fig: 'fim-do-sol', leg: 'Quatro etapas.',
      txt: '<p>Quando o hidrogênio do núcleo acaba, uma estrela como o Sol incha e vira uma <b>gigante vermelha</b>, daqui a cerca de <b>5 bilhões de anos</b>.</p><p>Depois ela expele as camadas externas, formando uma <b>nebulosa planetária</b>. O nome é antigo e enganoso: não tem nada a ver com planetas.</p>' },
    { h: 'O que sobra',
      txt: '<p>Sobra uma <b>anã branca</b>: um núcleo do tamanho da Terra, densíssimo, que vai esfriando. O Sol <b>não</b> vai explodir como supernova: não tem massa suficiente.</p>' },
    { h: 'Gigantes de verdade', fig: 'tamanhos-estrelas', leg: 'Escalas difíceis de imaginar.',
      txt: '<p><b>Betelgeuse</b>, no ombro de Órion, é uma <b>supergigante vermelha</b>: no lugar do Sol, engoliria a órbita de Marte.</p>',
      nota: ['lembre', 'Sol: gigante vermelha (~5 bi de anos) → nebulosa planetária → anã branca. Não vira supernova. Betelgeuse: supergigante.'] }
  ],
  'ast-3-3': [
    { h: 'A explosão', fig: 'supernova', leg: 'A fábrica dos elementos.',
      txt: '<p>Estrelas com mais de cerca de <b>8 massas solares</b> terminam numa explosão: a <b>supernova</b>. Ela espalha elementos pesados pelo espaço. O <b>cálcio dos seus ossos</b> e o ferro do seu sangue foram feitos em estrelas: somos poeira de estrelas.</p>' },
    { h: 'Os restos',
      txt: '<p>O núcleo que sobra vira uma <b>estrela de nêutrons</b> (as que giram e emitem pulsos são os <b>pulsares</b>) ou, se for massivo demais, um <b>buraco negro</b>, de onde <b>nem a luz escapa</b>.</p>' },
    { h: 'Fotografando o invisível', fig: 'buraco-negro', leg: 'A sombra e o anel.',
      txt: '<p>A fronteira sem volta é o <b>horizonte de eventos</b>. A primeira imagem de um buraco negro, o da galáxia <b>M87</b>, saiu em <b>2019</b>. Em 2022 veio a do <b>Sagittarius A*</b>, no centro da Via Láctea.</p>',
      nota: ['lembre', '> 8 massas solares: supernova. Restos: estrela de nêutrons (pulsar) ou buraco negro. Horizonte de eventos. 1ª imagem: 2019.'] }
  ],
  'ast-4-1': [
    { h: 'Nossa galáxia', fig: 'via-lactea', leg: 'Vista de fora (ilustração).',
      txt: '<p>A <b>Via Láctea</b> é uma <b>galáxia espiral barrada</b>, com cerca de 100 a 400 bilhões de estrelas e uns <b>100 mil anos-luz</b> de diâmetro.</p><p>O Sol fica a cerca de 26 mil anos-luz do centro, no <b>Braço de Órion</b>, e leva cerca de <b>230 milhões de anos</b> para dar uma volta completa.</p>' },
    { h: 'Vista de dentro', fig: 'via-lactea-lado', leg: 'Um disco visto de lado.',
      txt: '<p>A faixa leitosa que vemos no céu escuro é o <b>disco da galáxia visto de dentro</b>. No centro há um <b>buraco negro supermassivo</b>, o Sagittarius A*, com 4 milhões de vezes a massa do Sol.</p>',
      nota: ['lembre', 'Espiral barrada; 100 mil al de diâmetro. Sol no Braço de Órion; volta em ~230 milhões de anos. Centro: Sgr A*.'] }
  ],
  'ast-4-2': [
    { h: 'Três formas', fig: 'tipos-galaxias', leg: 'A classificação de Hubble.',
      txt: '<p><b>Edwin Hubble</b> classificou as galáxias em <b>espirais</b>, <b>elípticas</b> e <b>irregulares</b>. Estima-se que o universo observável tenha de centenas de bilhões a trilhões delas.</p>' },
    { h: 'Os vizinhos', fig: 'grupo-local', leg: 'O Grupo Local.',
      txt: '<p><b>Andrômeda</b> é a grande galáxia mais próxima, a cerca de <b>2,5 milhões de anos-luz</b>, e pode ser vista <b>a olho nu</b> num céu escuro. Ela deve colidir com a Via Láctea em uns 4 a 5 bilhões de anos.</p><p>As <b>Nuvens de Magalhães</b> são galáxias irregulares pequenas, bem visíveis no céu do <b>hemisfério sul</b>. Junto com Andrômeda e outras, formamos o <b>Grupo Local</b>.</p>',
      nota: ['lembre', 'Espirais, elípticas, irregulares (Hubble). Andrômeda: 2,5 milhões al, visível a olho nu. Nuvens de Magalhães: céu do sul.'] }
  ],
  'ast-4-3': [
    { h: 'A paralaxe', fig: 'paralaxe', leg: 'Como olhar com um olho e depois com o outro.',
      txt: '<p>A <b>unidade astronômica (UA)</b> é a distância Terra–Sol: cerca de <b>150 milhões de km</b>. Para estrelas próximas usa-se a <b>paralaxe</b>: o pequeno deslocamento aparente de uma estrela quando a Terra muda de posição na órbita. Daí vem o <b>parsec</b>, cerca de <b>3,26 anos-luz</b>.</p>' },
    { h: 'Velas-padrão', fig: 'escada-distancias', leg: 'Cada degrau calibra o seguinte.',
      txt: '<p>Para distâncias maiores, usam-se objetos de brilho real conhecido. Em <b>1912</b>, <b>Henrietta Leavitt</b> descobriu que as estrelas <b>cefeidas</b> pulsam num ritmo ligado ao seu brilho real. As <b>supernovas do tipo Ia</b> servem para distâncias ainda maiores.</p>' },
    { h: 'Uma máquina do tempo',
      txt: '<p>Olhar longe é <b>olhar o passado</b>: a luz de uma galáxia a 10 milhões de anos-luz saiu dela há 10 milhões de anos. Vemos o Sol como era há 8 minutos.</p>',
      nota: ['lembre', 'UA ≈ 150 milhões km. Paralaxe → parsec ≈ 3,26 al. Leavitt (1912): cefeidas. Supernova Ia: grandes distâncias. Longe = passado.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'ast-2-1': [
    { t: 'lacuna', frase: 'Contando o Ofiúco, o zodíaco astronômico tem ___ constelações.', o: ['13', '12', '88', '7'], c: 0, e: '88 é o total de constelações do céu.' },
    { t: 'lacuna', frase: 'O Cruzeiro do Sul aparece na bandeira do ___.', o: ['Brasil', 'Japão', 'Canadá', 'Egito'], c: 0, e: 'E também nas da Austrália e da Nova Zelândia.' }
  ],
  'ast-2-2': [
    { t: 'ordem', p: 'Da mais próxima à mais distante da Terra', itens: ['Lua', 'Sol', 'Proxima Centauri', 'Sirius'], e: '1,3 segundo-luz, 8 minutos-luz, 4,2 e 8,6 anos-luz.' },
    { t: 'lacuna', frase: 'O Sol se põe a ___.', o: ['oeste', 'leste', 'norte', 'sul'], c: 0, e: 'Nasce a leste e se põe a oeste.' }
  ],
  'ast-2-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Galileu aponta o telescópio para o céu', 'Newton inventa o refletor', 'Lançamento do Hubble', 'Lançamento do James Webb'], e: '1609, 1668, 1990 e 2021.' },
    { t: 'lacuna', frase: 'O James Webb vê através da poeira porque observa no ___.', o: ['infravermelho', 'ultravioleta', 'raio X', 'som'], c: 0, e: 'A luz infravermelha atravessa nuvens de poeira.' }
  ],
  'ast-3-1': [
    { t: 'ordem', p: 'Ordene o nascimento de uma estrela', itens: ['Nebulosa de gás e poeira', 'Colapso pela gravidade', 'Protoestrela esquentando', 'Início da fusão do hidrogênio'], e: 'A fusão marca o nascimento.' },
    { t: 'ordem', p: 'Da mais quente à mais fria', itens: ['Estrela azul', 'Estrela branca', 'Sol (amarelado)', 'Estrela vermelha'], e: 'Cor e temperatura andam juntas.' }
  ],
  'ast-3-2': [
    { t: 'ordem', p: 'Ordene a vida do Sol', itens: ['Estrela como hoje', 'Gigante vermelha', 'Nebulosa planetária', 'Anã branca'], e: 'Daqui a uns 5 bilhões de anos começa a mudança.' },
    { t: 'lacuna', frase: 'Uma anã branca tem mais ou menos o tamanho da ___.', o: ['Terra', 'Lua', 'Júpiter', 'Via Láctea'], c: 0, e: 'Com massa parecida com a do Sol: densíssima.' }
  ],
  'ast-3-3': [
    { t: 'ordem', p: 'Ordene o fim de uma estrela muito massiva', itens: ['Supergigante', 'Supernova', 'Estrela de nêutrons ou buraco negro'], e: 'Acima de ~8 massas solares.' },
    { t: 'lacuna', frase: 'Uma estrela de nêutrons que gira e emite pulsos é um ___.', o: ['pulsar', 'quasar', 'cometa', 'planeta'], c: 0, e: 'Os pulsos chegam com precisão de relógio.' }
  ],
  'ast-4-1': [
    { t: 'lacuna', frase: 'O Sol fica no Braço de ___.', o: ['Órion', 'Andrômeda', 'Escorpião', 'Magalhães'], c: 0, e: 'Um braço menor da Via Láctea.' },
    { t: 'lacuna', frase: 'O buraco negro no centro da Via Láctea se chama ___.', o: ['Sagittarius A*', 'M87', 'Betelgeuse', 'Sirius'], c: 0, e: 'M87 é outra galáxia.' }
  ],
  'ast-4-2': [
    { t: 'ordem', p: 'Do menor ao maior', itens: ['Sistema Solar', 'Via Láctea', 'Grupo Local', 'Universo observável'], e: 'Cada um contém o anterior.' },
    { t: 'lacuna', frase: 'Uma galáxia sem forma definida é chamada de ___.', o: ['irregular', 'espiral', 'elíptica', 'barrada'], c: 0, e: 'Como as Nuvens de Magalhães.' }
  ],
  'ast-4-3': [
    { t: 'ordem', p: 'Da régua para distâncias menores à de maiores', itens: ['Unidade astronômica', 'Paralaxe', 'Cefeidas', 'Supernovas Ia'], e: 'É a escada de distâncias cósmicas.' },
    { t: 'lacuna', frase: 'A luz de uma galáxia a 2,5 milhões de anos-luz saiu dela há ___.', o: ['2,5 milhões de anos', '2,5 anos', '8 minutos', '13,8 bilhões de anos'], c: 0, e: 'Como Andrômeda: vemos seu passado.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'ast-2-1': { apos: 0, p: 'As estrelas de uma constelação estão…', o: ['A distâncias diferentes', 'Sempre juntas no espaço'], c: 0, e: 'Só parecem próximas daqui.' },
  'ast-2-2': { apos: 1, p: 'O ano-luz mede…', o: ['Distância', 'Tempo'], c: 0, e: 'Apesar do nome, é uma distância.' },
  'ast-2-3': { apos: 1, p: 'O telescópio de Newton usa…', o: ['Espelhos', 'Só lentes'], c: 0, e: 'É o refletor.' },
  'ast-3-1': { apos: 1, p: 'O que faz a nuvem de gás colapsar?', o: ['A gravidade', 'O vento solar'], c: 0, e: 'A gravidade puxa o gás para dentro.' },
  'ast-3-2': { apos: 1, p: 'O Sol vai virar supernova?', o: ['Não', 'Sim'], c: 0, e: 'Falta massa: vai virar anã branca.' },
  'ast-3-3': { apos: 1, p: 'De um buraco negro…', o: ['Nem a luz escapa', 'Só a luz escapa'], c: 0, e: 'Daí o nome.' },
  'ast-4-1': { apos: 0, p: 'A Via Láctea é uma galáxia…', o: ['Espiral barrada', 'Elíptica'], c: 0, e: 'Tem braços e uma barra central.' },
  'ast-4-2': { apos: 0, p: 'Quem classificou as galáxias em espirais, elípticas e irregulares?', o: ['Edwin Hubble', 'Galileu'], c: 0, e: 'O mesmo do telescópio espacial.' },
  'ast-4-3': { apos: 0, p: 'Uma unidade astronômica é a distância…', o: ['Terra–Sol', 'Terra–Lua'], c: 0, e: 'Cerca de 150 milhões de km.' }
});
