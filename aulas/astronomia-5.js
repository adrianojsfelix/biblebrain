/* Aulas ilustradas de Astronomia: unidades 5 e 6 (cosmologia e exploração espacial). */
(() => {
  const ceu = (x, y, w, h, n = 40, seed = 7) => { let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" style="fill:#0d1030"/>`; for (let i = 0; i < n; i++) out += `<circle cx="${(x + 6 + r() * (w - 12)).toFixed(1)}" cy="${(y + 6 + r() * (h - 12)).toFixed(1)}" r="${(0.6 + r() * 1.3).toFixed(1)}" style="fill:#fff;opacity:${(0.35 + r() * 0.6).toFixed(2)}"/>`; return out; };
  const T = (x, y, t, extra = '') => `<text x="${x}" y="${y}" style="fill:#fff" ${extra}>${t}</text>`;
  const Tm = (x, y, t, extra = '') => `<text x="${x}" y="${y}" style="fill:#b8bde0;font-weight:700;font-size:12px" ${extra}>${t}</text>`;
  const Tg = (x, y, t, extra = '') => `<text x="${x}" y="${y}" style="fill:#ffd36b" ${extra}>${t}</text>`;
  const estrela = (x, y, r, cor = '#fff') => `<circle cx="${x}" cy="${y}" r="${r * 2.2}" style="fill:${cor};opacity:.18"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:${cor}"/>`;
  const arco = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)].map(v => v.toFixed(1)).join(' '); return `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`; };
  const linhas = (x, desl) => [0.18, 0.42, 0.55, 0.8].map(f => `<rect x="${x + 10 + f * 240 + desl}" y="0" width="4" height="26" style="fill:#111"/>`).join('');

  Object.assign(window.FIG = window.FIG || {}, {
    'balao': `<svg viewBox="0 0 400 210" role="img" aria-label="Como pontos num balão que enche, as galáxias se afastam umas das outras; as mais distantes se afastam mais depressa">
      <circle cx="100" cy="100" r="50" style="fill:#e86a6a;opacity:.85"/><path d="M100 150l-6 12h12z" style="fill:#c94f4f"/>
      <circle cx="280" cy="96" r="86" style="fill:#e86a6a;opacity:.85"/><path d="M280 182l-8 14h16z" style="fill:#c94f4f"/>
      <g style="fill:#fff"><circle cx="84" cy="84" r="4"/><circle cx="110" cy="80" r="4"/><circle cx="96" cy="112" r="4"/><circle cx="122" cy="106" r="4"/></g>
      <g style="fill:#fff"><circle cx="252" cy="68" r="5"/><circle cx="298" cy="62" r="5"/><circle cx="270" cy="124" r="5"/><circle cx="318" cy="114" r="5"/></g>
      <path d="M252 68L298 62M252 68L318 114" style="stroke:#fff;stroke-width:1.5;stroke-dasharray:4 3"/>
      <path d="M160 100h30m-8-6 8 6-8 6" class="s" stroke-width="2.5"/>
      <text x="100" y="186" text-anchor="middle" class="m">antes</text>
      <text x="200" y="22" text-anchor="middle" class="c">o próprio espaço se estica</text>
      <text x="280" y="206" text-anchor="middle" class="m" font-size="11">longe se afasta mais rápido</text></svg>`,
    'redshift': `<svg viewBox="0 0 400 200" role="img" aria-label="Desvio para o vermelho: as linhas escuras do espectro de uma galáxia que se afasta aparecem deslocadas para o lado vermelho">
      <defs><linearGradient id="fig-esp" x1="0" x2="1"><stop offset="0" stop-color="#6b3fc4"/><stop offset=".2" stop-color="#3b82f6"/><stop offset=".4" stop-color="#2fbf6a"/><stop offset=".6" stop-color="#f5d000"/><stop offset=".8" stop-color="#f58a24"/><stop offset="1" stop-color="#e5484d"/></linearGradient></defs>
      <g transform="translate(60 40)"><rect x="10" y="0" width="260" height="26" rx="4" fill="url(#fig-esp)"/>${linhas(0, 0)}</g>
      <g transform="translate(60 110)"><rect x="10" y="0" width="260" height="26" rx="4" fill="url(#fig-esp)"/>${linhas(0, 22)}</g>
      <path d="M240 150h40m-8-6 8 6-8 6" style="stroke:#5865d8;fill:none" stroke-width="2.5"/>
      <text x="64" y="32" class="m">laboratório</text><text x="64" y="102" class="m">galáxia distante: tudo deslocado</text>
      <text x="74" y="160" font-size="12">azul</text><text x="326" y="160" text-anchor="end" font-size="12">vermelho</text>
      <text x="200" y="186" text-anchor="middle" class="c">linhas deslocadas: a galáxia se afasta</text></svg>`,
    'linha-universo': `<svg viewBox="0 0 400 215" role="img" aria-label="Linha do tempo do universo: Big Bang há 13,8 bilhões de anos; a radiação cósmica de fundo é liberada uns 380 mil anos depois; as primeiras estrelas surgem centenas de milhões de anos depois; hoje">
      <defs><linearGradient id="fig-tempo" x1="0" x2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".15" stop-color="#ff9a6a"/><stop offset=".35" stop-color="#3b1d5c"/><stop offset="1" stop-color="#0d1030"/></linearGradient></defs>
      <path d="M20 110L380 40V180z" fill="url(#fig-tempo)"/>
      ${estrela(150, 104, 3, '#fff3c4')}${estrela(180, 130, 3, '#bcd4ff')}${estrela(240, 90, 4, '#fff3c4')}${estrela(300, 130, 3)}${estrela(340, 80, 3, '#bcd4ff')}
      <g font-size="12" font-weight="800"><text x="20" y="200">Big Bang</text><text x="96" y="30" style="fill:#e5484d">380 mil anos</text><text x="160" y="200">1ªs estrelas</text><text x="380" y="200" text-anchor="end">hoje</text></g>
      <path d="M78 98V36M178 160v26M370 182v4" class="sm"/>
      <g class="m" font-size="11"><text x="20" y="214" class="m">quente e denso</text><text x="96" y="46" class="m">radiação de fundo</text><text x="380" y="214" text-anchor="end" class="m">13,8 bilhões de anos</text></g></svg>`,
    'radiacao-fundo': `<svg viewBox="0 0 400 200" role="img" aria-label="A radiação cósmica de fundo: um brilho quase uniforme vindo de todas as direções, a 2,7 kelvin, descoberto por acaso em 1965 por Penzias e Wilson com uma antena">
      <defs><clipPath id="fig-cmb"><ellipse cx="140" cy="96" rx="120" ry="62"/></clipPath></defs>
      <g clip-path="url(#fig-cmb)"><rect x="20" y="30" width="240" height="130" style="fill:#3b82f6"/>
      ${(() => { let s = 5, o = ''; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 110; i++) o += `<circle cx="${(20 + r() * 240).toFixed(0)}" cy="${(30 + r() * 130).toFixed(0)}" r="${(4 + r() * 9).toFixed(0)}" style="fill:${['#f5b301', '#e5484d', '#6fb6f7', '#2b5fd0'][Math.floor(r() * 4)]};opacity:.55"/>`; return o; })()}</g>
      <ellipse cx="140" cy="96" rx="120" ry="62" class="s" stroke-width="2"/>
      <path d="M300 150l20-60 40 0 10 20z" class="mu"/><path d="M320 90l50 20" class="s" stroke-width="2"/><path d="M330 150v22M310 172h40" class="s" stroke-width="3"/>
      <text x="140" y="186" text-anchor="middle" class="c">o "eco" do início: 2,7 K</text>
      <text x="336" y="66" text-anchor="middle" class="m" font-size="11">antena de</text><text x="336" y="80" text-anchor="middle" class="m" font-size="11">Penzias e Wilson</text><text x="336" y="192" text-anchor="middle" font-size="12">1965</text></svg>`,
    'pizza-universo': `<svg viewBox="0 0 400 200" role="img" aria-label="Do que é feito o universo: cerca de 68 por cento de energia escura, 27 por cento de matéria escura e só 5 por cento de matéria comum">
      <path d="${arco(110, 100, 70, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * 0.68)}" style="stroke:#3d4bb8;stroke-width:34;fill:none"/>
      <path d="${arco(110, 100, 70, -Math.PI / 2 + 2 * Math.PI * 0.68, -Math.PI / 2 + 2 * Math.PI * 0.95)}" style="stroke:#7b4bd6;stroke-width:34;fill:none"/>
      <path d="${arco(110, 100, 70, -Math.PI / 2 + 2 * Math.PI * 0.95, -Math.PI / 2 + 2 * Math.PI * 0.999)}" style="stroke:#f5b301;stroke-width:34;fill:none"/>
      <rect x="220" y="44" width="18" height="18" rx="4" style="fill:#3d4bb8"/><rect x="220" y="88" width="18" height="18" rx="4" style="fill:#7b4bd6"/><rect x="220" y="132" width="18" height="18" rx="4" style="fill:#f5b301"/>
      <text x="246" y="58" font-weight="800">energia escura</text><text x="246" y="74" class="m">~68%</text>
      <text x="246" y="102" font-weight="800">matéria escura</text><text x="246" y="118" class="m">~27%</text>
      <text x="246" y="146" font-weight="800">matéria comum</text><text x="246" y="162" class="m">~5%: tudo o que vemos</text></svg>`,
    'curva-rotacao': `<svg viewBox="0 0 400 210" role="img" aria-label="Curva de rotação de uma galáxia: pela matéria visível, as estrelas da borda deveriam girar mais devagar; mas medem-se velocidades altas até longe: há massa invisível, a matéria escura">
      <path d="M50 180H370M50 180V24" class="s"/><path d="M362 174l8 6-8 6M44 32l6-8 6 8" class="s"/>
      <path d="M50 180Q80 60 130 70T360 150" class="sm" stroke-width="2.5"/>
      <path d="M50 180Q80 60 140 66T360 58" style="stroke:#5865d8;fill:none" stroke-width="3.5"/>
      ${[80, 120, 170, 220, 270, 320, 355].map((x, i) => `<circle cx="${x}" cy="${[96, 70, 64, 62, 60, 59, 58][i]}" r="4" style="fill:#5865d8"/>`).join('')}
      <text x="250" y="48" class="c">medido</text><text x="250" y="140" class="m">esperado (só o visível)</text>
      <text x="370" y="200" text-anchor="end" class="m" font-size="11">distância do centro</text><text x="56" y="20" class="m" font-size="11">velocidade</text>
      <text x="110" y="200" font-size="12">Vera Rubin, anos 1970</text></svg>`,
    'corrida-linha': `<svg viewBox="0 0 400 210" role="img" aria-label="Linha do tempo da corrida espacial: Sputnik e Laika em 1957, Gagarin em 1961, Tereshkova em 1963, Apollo 11 em 1969 e Marcos Pontes em 2006">
      <path d="M20 100H380" class="s" stroke-width="3"/>
      ${[[40, '1957', 'Sputnik', 'e Laika', 0], [100, '1961', 'Gagarin', '1º humano', 1], [150, '1963', 'Tereshkova', '1ª mulher', 0], [220, '1969', 'Apollo 11', 'Lua', 1], [350, '2006', 'Marcos', 'Pontes', 0]].map(([x, a, n, d, b]) => `<circle cx="${x}" cy="100" r="7" style="fill:#5865d8"/><text x="${x}" y="${b ? 130 : 80}" text-anchor="middle" font-weight="900" font-size="13">${a}</text><text x="${x}" y="${b ? 148 : 62}" text-anchor="middle" font-size="12">${n}</text><text x="${x}" y="${b ? 164 : 46}" text-anchor="middle" class="m" font-size="11">${d}</text>`).join('')}
      <path d="M270 92l8 8-8 8M280 92l8 8-8 8" class="s" stroke-width="2"/>
      <text x="200" y="200" text-anchor="middle" class="m">União Soviética e Estados Unidos disputavam o espaço</text></svg>`,
    'apollo': `<svg viewBox="0 0 400 210" role="img" aria-label="O módulo lunar da Apollo 11 na superfície da Lua, com a bandeira e a Terra no céu escuro, em 1969">
      ${ceu(10, 10, 380, 190, 30, 53)}
      <circle cx="320" cy="56" r="22" style="fill:#3b82f6"/><path d="M308 48q8-6 14 2t10 4M312 64q6 4 12 0" style="stroke:#2f9e55;stroke-width:4;fill:none"/>
      <path d="M10 150Q100 136 200 146T390 142V186a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14z" style="fill:#9a9aa6"/>
      <ellipse cx="60" cy="172" rx="22" ry="6" style="fill:#7c7c88"/><ellipse cx="300" cy="178" rx="30" ry="7" style="fill:#7c7c88"/>
      <path d="M150 120h60l10 20h-80z" style="fill:#d9b44a"/><rect x="158" y="94" width="44" height="26" rx="4" style="fill:#c9ccd6"/><path d="M142 140l-12 14M218 140l12 14" style="stroke:#c9ccd6;stroke-width:3"/>
      <path d="M260 150V104" style="stroke:#ddd;stroke-width:2.5"/><rect x="260" y="104" width="30" height="18" style="fill:#e5484d"/><rect x="260" y="104" width="12" height="10" style="fill:#2b4bd0"/>
      ${T(30, 40, 'Apollo 11, 1969')}${Tm(30, 58, 'Armstrong e Aldrin')}</svg>`,
    'voyager': `<svg viewBox="0 0 400 200" role="img" aria-label="A Voyager 1, lançada em 1977, passou pelos planetas gigantes e saiu da heliosfera em 2012: é o objeto humano mais distante">
      ${ceu(10, 10, 380, 180, 25, 59)}
      <path d="M250 20A170 170 0 0 1 250 180" style="stroke:#5ad1c8;stroke-width:2;stroke-dasharray:6 4;fill:none"/>
      ${estrela(40, 100, 9, '#fff3c4')}
      <circle cx="78" cy="100" r="3" style="fill:#5aa9e6"/><circle cx="118" cy="100" r="7" style="fill:#d9a46a"/><circle cx="152" cy="100" r="6" style="fill:#e8cf8a"/><ellipse cx="152" cy="100" rx="11" ry="3" style="fill:none;stroke:#e8cf8a"/><circle cx="184" cy="100" r="4" style="fill:#8fd6e8"/><circle cx="210" cy="100" r="4" style="fill:#4a72e8"/>
      <path d="M50 108Q200 160 330 70" style="stroke:#ffd36b;stroke-width:1.5;stroke-dasharray:4 4;fill:none"/>
      <g transform="translate(336 66)"><circle r="7" style="fill:#e8e8ee"/><path d="M-14 0h28M0 0v14" style="stroke:#e8e8ee;stroke-width:2"/></g>
      ${Tg(380, 96, 'Voyager 1', 'text-anchor="end"')}${Tm(380, 112, 'a mais distante', 'text-anchor="end"')}
      ${Tm(250, 36, 'heliosfera (saída: 2012)', 'text-anchor="end"')}${T(40, 150, 'lançadas em 1977')}${Tm(40, 168, 'levam um disco de ouro')}</svg>`,
    'marte': `<svg viewBox="0 0 400 210" role="img" aria-label="Em Marte, o robô Perseverance busca sinais de vida antiga; com ele foi o Ingenuity, o primeiro helicóptero a voar em outro planeta">
      <rect x="10" y="10" width="380" height="190" rx="14" style="fill:#f2c6a0"/>
      <path d="M10 130Q120 110 220 124T390 118V186a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14z" style="fill:#c9643a"/>
      <circle cx="80" cy="160" r="8" style="fill:#a84e2c"/><circle cx="330" cy="170" r="6" style="fill:#a84e2c"/>
      <rect x="120" y="104" width="90" height="34" rx="6" style="fill:#e8e8ee" stroke="#777" stroke-width="2"/><path d="M190 104V78h20" style="stroke:#777;stroke-width:4;fill:none"/><rect x="206" y="70" width="18" height="14" rx="3" style="fill:#555"/>
      <g style="fill:#333"><circle cx="132" cy="146" r="10"/><circle cx="165" cy="146" r="10"/><circle cx="198" cy="146" r="10"/></g>
      <path d="M120 120l-24 10" style="stroke:#777;stroke-width:4"/>
      <g transform="translate(300 64)"><rect x="-8" y="0" width="16" height="12" rx="3" style="fill:#555"/><path d="M-30 -6h60M-26 -12h52M0 0v-12M-8 12l-8 16M8 12l8 16" style="stroke:#333;stroke-width:2.5"/></g>
      <text x="165" y="184" text-anchor="middle" style="fill:#fff">Perseverance (2021)</text><text x="300" y="112" text-anchor="middle" style="fill:#5a2a14">Ingenuity</text><text x="300" y="128" text-anchor="middle" style="fill:#5a2a14;font-size:11px">1º voo em outro planeta</text>
      <text x="30" y="40" style="fill:#5a2a14;font-size:12px">Curiosity (2012) e Perseverance:</text><text x="30" y="56" style="fill:#5a2a14;font-size:12px">sinais de vida antiga</text></svg>`,
    'transito': `<svg viewBox="0 0 400 215" role="img" aria-label="Método de trânsito: quando um planeta passa na frente da estrela, o brilho medido cai um pouquinho, e a queda se repete a cada órbita">
      ${ceu(10, 10, 160, 120, 12, 61)}
      ${estrela(90, 70, 34, '#fff3c4')}<circle cx="96" cy="74" r="7" style="fill:#111"/>
      <path d="M190 40V110H380" class="s"/>
      <path d="M190 60H250Q258 60 262 74H300Q304 60 312 60H380" style="stroke:#5865d8;fill:none" stroke-width="3"/>
      <text x="198" y="30" class="m" font-size="11">brilho</text><text x="380" y="126" text-anchor="end" class="m" font-size="11">tempo</text>
      <text x="281" y="96" text-anchor="middle" class="c" font-size="12">queda</text>
      <text x="200" y="160" text-anchor="middle" font-weight="800">o planeta tapa um pouquinho da estrela</text>
      <text x="200" y="182" text-anchor="middle" class="m">telescópios Kepler e TESS</text>
      <text x="200" y="202" text-anchor="middle" class="m">1º em estrela tipo Sol: 51 Pegasi b, 1995</text></svg>`,
    'zona-habitavel': `<svg viewBox="0 0 400 200" role="img" aria-label="Zona habitável: perto demais da estrela a água ferve, longe demais congela; na faixa intermediária, a água poderia ser líquida">
      <rect x="10" y="20" width="380" height="130" rx="14" style="fill:#0d1030"/>
      <defs><clipPath id="fig-zh"><rect x="10" y="20" width="380" height="130" rx="14"/></clipPath></defs>
      <g clip-path="url(#fig-zh)"><circle cx="10" cy="85" r="300" style="fill:#3b82f6;opacity:.3"/><circle cx="10" cy="85" r="220" style="fill:#2fbf6a;opacity:.55"/><circle cx="10" cy="85" r="140" style="fill:#e5484d;opacity:.55"/><circle cx="10" cy="85" r="50" style="fill:#fff3c4"/></g>
      <circle cx="120" cy="60" r="7" style="fill:#d9a46a"/><circle cx="190" cy="110" r="8" style="fill:#5aa9e6"/><circle cx="270" cy="56" r="7" style="fill:#c9d6e8"/>
      ${T(90, 140, 'quente', 'font-size="12"')}${T(170, 140, 'zona habitável', 'font-size="12"')}${T(300, 140, 'frio', 'font-size="12"')}
      <text x="200" y="176" text-anchor="middle" class="c">água líquida possível</text><text x="200" y="194" text-anchor="middle" class="m">Europa e Encélado: oceanos sob o gelo</text></svg>`
  });
})();

Object.assign(window.AULAS = window.AULAS || {}, {
  'ast-5-1': [
    { h: 'O padre e o astrônomo',
      txt: '<p>Em <b>1927</b>, <b>Georges Lemaître</b>, <b>padre e físico belga</b>, propôs que o universo está se expandindo. Em <b>1929</b>, <b>Edwin Hubble</b> mostrou que as galáxias se afastam, e <b>mais rápido quanto mais distantes</b>: é a lei de Hubble–Lemaître.</p>' },
    { h: 'A luz esticada', fig: 'redshift', leg: 'Uma impressão digital deslocada.',
      txt: '<p>A evidência é o <b>desvio para o vermelho</b> (redshift): a luz de quem se afasta chega "esticada", com comprimento de onda maior, como no efeito Doppler do som. Por isso o redshift indica que a galáxia <b>está se afastando</b>.</p>' },
    { h: 'Não é uma explosão', fig: 'balao', leg: 'Pontos num balão.',
      txt: '<p>Não há um centro de onde tudo explodiu: é <b>o próprio espaço que se estica</b>, como pontos desenhados num balão que enche. De qualquer ponto, todos os outros parecem se afastar.</p>',
      nota: ['lembre', 'Lemaître (1927, padre e físico belga) e Hubble (1929). Redshift: afastamento. Mais longe, mais rápido. O espaço se estica.'] }
  ],
  'ast-5-2': [
    { h: 'O começo', fig: 'linha-universo', leg: 'Do quente e denso até hoje.',
      txt: '<p>O universo começou num estado muito quente e denso há cerca de <b>13,8 bilhões de anos</b> e vem se expandindo e esfriando desde então. As primeiras estrelas surgiram algumas centenas de milhões de anos depois.</p><p>O nome "Big Bang" foi dado, em tom de ironia, por um <b>crítico</b> da teoria, <b>Fred Hoyle</b>.</p>' },
    { h: 'O eco do início', fig: 'radiacao-fundo', leg: 'Um brilho que vem de todo lado.',
      txt: '<p>Grande evidência: a <b>radiação cósmica de fundo</b>, descoberta por acaso em <b>1965</b> por <b>Penzias e Wilson</b>, que acharam que o chiado da antena era sujeira de pombos. Hoje ela tem cerca de <b>2,7 K</b>.</p>' },
    { h: 'A química do Big Bang',
      txt: '<p>A teoria também prevê corretamente a abundância de <b>hidrogênio e hélio</b>, os elementos mais comuns do universo: cerca de 98% de toda a matéria comum.</p>',
      nota: ['lembre', '13,8 bilhões de anos. Nome irônico de Fred Hoyle. Radiação de fundo: Penzias e Wilson (1965), 2,7 K. H e He: os mais abundantes.'] }
  ],
  'ast-5-3': [
    { h: 'O que não vemos', fig: 'pizza-universo', leg: 'Só uma fatia é conhecida.',
      txt: '<p>Tudo o que vemos (estrelas, planetas, gás, nós) é só cerca de <b>5%</b> do universo. Cerca de <b>27%</b> é <b>matéria escura</b> e cerca de <b>68%</b> é <b>energia escura</b>.</p>' },
    { h: 'Vera Rubin', fig: 'curva-rotacao', leg: 'Estrelas rápidas demais.',
      txt: '<p><b>Vera Rubin</b> mostrou nos anos 1970, estudando a <b>rotação das galáxias</b>, que as estrelas da borda giram rápido demais para a matéria visível. Há uma massa invisível segurando tudo: a matéria escura. Ainda <b>não sabemos do que ela é feita</b>.</p>' },
    { h: 'A aceleração',
      txt: '<p>Em <b>1998</b>, observando supernovas, descobriu-se que a expansão do universo está <b>acelerando</b> (Nobel de 2011). A causa desconhecida foi chamada de <b>energia escura</b>.</p>',
      nota: ['lembre', 'Comum ~5%, matéria escura ~27%, energia escura ~68%. Vera Rubin: rotação das galáxias. 1998: expansão acelerando.'] }
  ],
  'ast-6-1': [
    { h: 'A largada', fig: 'corrida-linha', leg: 'Doze anos da órbita à Lua.',
      txt: '<p>Em <b>1957</b>, a União Soviética lançou o <b>Sputnik</b>, primeiro satélite artificial. No mesmo ano, a cadela <b>Laika</b> foi ao espaço.</p><p>Em <b>1961</b>, <b>Yuri Gagarin</b> foi o primeiro ser humano no espaço ("A Terra é azul"). Em <b>1963</b>, <b>Valentina Tereshkova</b> foi a primeira mulher.</p>' },
    { h: 'A Lua', fig: 'apollo', leg: 'O pequeno passo.',
      txt: '<p>Em <b>1969</b>, a <b>Apollo 11</b> levou <b>Neil Armstrong</b> e Buzz Aldrin à Lua. Até 1972, doze pessoas caminharam lá.</p><p>Em <b>2006</b>, <b>Marcos Pontes</b> foi o primeiro brasileiro no espaço, na Estação Espacial Internacional.</p>',
      nota: ['lembre', 'Sputnik e Laika (1957). Gagarin (1961). Tereshkova (1963). Apollo 11 (1969). Marcos Pontes (2006).'] }
  ],
  'ast-6-2': [
    { h: 'As viajantes', fig: 'voyager', leg: 'Rumo às estrelas.',
      txt: '<p>As sondas <b>Voyager 1 e 2</b>, lançadas em <b>1977</b>, visitaram os planetas gigantes. A Voyager 1 é o <b>objeto humano mais distante</b> e saiu da heliosfera em 2012. As duas levam um <b>disco de ouro</b> com sons e imagens da Terra.</p>' },
    { h: 'Robôs em Marte', fig: 'marte', leg: 'Laboratórios sobre rodas.',
      txt: '<p>Em Marte, o <b>Curiosity</b> (2012) e o <b>Perseverance</b> (2021) buscam sinais de vida antiga. O Perseverance levou o <b>Ingenuity</b>, o primeiro helicóptero a voar em outro planeta.</p>' },
    { h: 'Plutão e Saturno',
      txt: '<p>A <b>New Horizons</b> fotografou <b>Plutão</b> de perto em <b>2015</b>, revelando um coração de gelo. A <b>Cassini</b> estudou <b>Saturno</b> e suas luas por 13 anos, até mergulhar no planeta em 2017.</p>',
      nota: ['lembre', 'Voyager 1: a mais distante (1977). Perseverance + Ingenuity: Marte. New Horizons: Plutão (2015). Cassini: Saturno.'] }
  ],
  'ast-6-3': [
    { h: 'Outros mundos', fig: 'transito', leg: 'Uma sombra minúscula.',
      txt: '<p>Em <b>1995</b>, Michel Mayor e Didier Queloz acharam o primeiro planeta em volta de uma estrela parecida com o Sol, o <b>51 Pegasi b</b> (Nobel de 2019). Hoje há milhares de exoplanetas.</p><p>O <b>método de trânsito</b>, usado pelos telescópios <b>Kepler</b> e TESS, mede a <b>queda de brilho</b> quando o planeta passa na frente da estrela.</p>' },
    { h: 'Água líquida', fig: 'zona-habitavel', leg: 'Nem quente, nem frio demais.',
      txt: '<p>A <b>zona habitável</b> é a distância da estrela em que poderia haver <b>água líquida</b> na superfície. Mas há surpresas: luas como <b>Europa</b> (de Júpiter) e Encélado (de Saturno) têm <b>oceanos sob o gelo</b>, aquecidos por marés.</p>' },
    { h: 'Estamos sós?',
      txt: '<p>A <b>equação de Drake</b> tenta estimar quantas civilizações existem na galáxia. E o <b>paradoxo de Fermi</b> pergunta: se deveria haver tantas, "<b>onde está todo mundo?</b>"</p>',
      nota: ['lembre', '51 Pegasi b (1995). Trânsito: queda de brilho (Kepler, TESS). Zona habitável: água líquida. Europa e Encélado. Drake e Fermi.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'ast-5-1': [
    { t: 'lacuna', frase: 'A luz de uma galáxia que se afasta chega deslocada para o ___.', o: ['vermelho', 'azul', 'verde', 'ultravioleta'], c: 0, e: 'Comprimento de onda maior.' },
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Lemaître propõe a expansão', 'Hubble mede o afastamento', 'Descoberta da radiação de fundo', 'Descoberta da aceleração'], e: '1927, 1929, 1965 e 1998.' }
  ],
  'ast-5-2': [
    { t: 'ordem', p: 'Ordene a história do universo', itens: ['Big Bang: quente e denso', 'Liberação da radiação de fundo', 'Primeiras estrelas', 'Formação do Sol', 'Hoje'], e: 'O Sol tem só 4,6 bilhões de anos.' },
    { t: 'lacuna', frase: 'A radiação cósmica de fundo tem hoje cerca de ___.', o: ['2,7 K', '273 K', '5.800 K', '0 K'], c: 0, e: 'Um pouco acima do zero absoluto.' }
  ],
  'ast-5-3': [
    { t: 'ordem', p: 'Da menor à maior fatia do universo', itens: ['Matéria comum', 'Matéria escura', 'Energia escura'], e: '5%, 27% e 68%.' },
    { t: 'lacuna', frase: 'A aceleração da expansão é atribuída à ___.', o: ['energia escura', 'matéria escura', 'gravidade', 'radiação de fundo'], c: 0, e: 'A matéria escura, ao contrário, segura as galáxias.' }
  ],
  'ast-6-1': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Sputnik', 'Gagarin', 'Tereshkova', 'Apollo 11', 'Marcos Pontes'], e: '1957, 1961, 1963, 1969 e 2006.' },
    { t: 'lacuna', frase: 'O primeiro ser vivo a orbitar a Terra foi a cadela ___.', o: ['Laika', 'Belka', 'Lassie', 'Sputnik'], c: 0, e: 'Em 1957, a bordo do Sputnik 2.' }
  ],
  'ast-6-2': [
    { t: 'lacuna', frase: 'As Voyager foram lançadas em ___.', o: ['1977', '1957', '1990', '2012'], c: 0, e: 'Em 2012 a Voyager 1 saiu da heliosfera.' },
    { t: 'ordem', p: 'Ordene por data de chegada ao destino', itens: ['Curiosity em Marte', 'New Horizons em Plutão', 'Perseverance em Marte'], e: '2012, 2015 e 2021.' }
  ],
  'ast-6-3': [
    { t: 'lacuna', frase: 'Europa é uma lua de ___.', o: ['Júpiter', 'Saturno', 'Marte', 'Netuno'], c: 0, e: 'Encélado é de Saturno.' },
    { t: 'ordem', p: 'Ordene, da estrela para fora', itens: ['Zona quente demais', 'Zona habitável', 'Zona fria demais'], e: 'A água ferve perto e congela longe.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'ast-5-1': { apos: 1, p: 'Uma galáxia com desvio para o vermelho está…', o: ['Se afastando', 'Se aproximando'], c: 0, e: 'Luz esticada: afastamento.' },
  'ast-5-2': { apos: 0, p: 'Qual a idade estimada do universo?', o: ['13,8 bilhões de anos', '4,6 bilhões de anos'], c: 0, e: '4,6 bilhões é a idade do Sol.' },
  'ast-5-3': { apos: 0, p: 'A matéria comum é que parte do universo?', o: ['Cerca de 5%', 'Cerca de 68%'], c: 0, e: '68% é a energia escura.' },
  'ast-6-1': { apos: 0, p: 'O primeiro satélite artificial foi…', o: ['O Sputnik', 'A Apollo 11'], c: 0, e: 'Lançado em 1957.' },
  'ast-6-2': { apos: 0, p: 'O objeto humano mais distante é…', o: ['A Voyager 1', 'O Hubble'], c: 0, e: 'Já saiu da heliosfera.' },
  'ast-6-3': { apos: 0, p: 'No método de trânsito, mede-se…', o: ['Uma queda de brilho', 'O som do planeta'], c: 0, e: 'O planeta tapa parte da estrela.' }
});
