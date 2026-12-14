/* Aulas ilustradas de Eletricista, com testes rápidos, exercícios extras e minijogos (JOGOS).
   Conteúdo educativo, baseado na NBR 5410 e na NR-10: não substitui curso de formação nem profissional habilitado. */
(() => {
  // cores dos condutores (iguais nos dois temas)
  const COR = { fase: '#d9443b', preto: '#3a3a3a', neutro: '#5aa9e6', terra: '#2f9e55', amarelo: '#f2c200', retorno: '#f2c200' };
  const fio = (d, cor, w = 5) => `<path d="${d}" style="fill:none;stroke:${cor};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const terra = (d, w = 5) => fio(d, COR.terra, w) + `<path d="${d}" style="fill:none;stroke:${COR.amarelo};stroke-width:${w};stroke-dasharray:6 6;stroke-linecap:butt;stroke-linejoin:round"/>`;
  const cx = (x, y, w, h, t, cls = 'a3', tc = '', fs = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" class="${cls}"${cls === 'a3' || cls === 'bg' ? ' stroke="var(--c)" stroke-width="1.5"' : ''}/><text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px${cls === 'ouro' ? ';fill:#3a2a00' : ''}"${tc ? ` class="${tc}"` : ''}>${t}</text>`;
  const seta = (x1, y1, x2, y2, cls = 's') => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.45)}L${x2} ${y2}L${p(-0.45)}" class="${cls}"/>`; };
  // lâmpada (símbolo): acesa em ouro
  const lamp = (x, y, on = true, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" class="${on ? 'ouro' : 'bg'}" stroke="var(--ink)" stroke-width="2"/><path d="M${x - r * .7} ${y - r * .7}L${x + r * .7} ${y + r * .7}M${x + r * .7} ${y - r * .7}L${x - r * .7} ${y + r * .7}" class="s" style="stroke-width:1.6"/>`;
  // bateria (símbolo) vertical: placa longa (+) em cima
  const bat = (x, y) => `<rect x="${x - 16}" y="${y - 12}" width="32" height="24" class="bg"/><path d="M${x - 15} ${y - 5}h30M${x - 8} ${y + 5}h16" class="s" style="stroke-width:3"/><text x="${x + 22}" y="${y - 2}" class="m">+</text>`;
  // passos numerados em grade
  const passos = (lista, cols, x0, y0, w, h, gx, gy) => lista.map((t, i) => {
    const x = x0 + (i % cols) * (w + gx), y = y0 + Math.floor(i / cols) * (h + gy);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" class="a3" stroke="var(--c)" stroke-width="1.5"/><circle cx="${x + 16}" cy="${y + h / 2}" r="11" class="a"/><text x="${x + 16}" y="${y + h / 2 + 5}" text-anchor="middle" class="w">${i + 1}</text>` +
      t.split('|').map((l, j, a) => `<text x="${x + 34}" y="${y + h / 2 + 5 + (j - (a.length - 1) / 2) * 15}" style="font-size:12.5px">${l}</text>`).join('');
  }).join('');

  Object.assign(window.FIG = window.FIG || {}, {
    'ele-agua': `<svg viewBox="0 0 400 200" role="img" aria-label="Analogia com a água: a altura da caixa é a tensão, o fluxo de água no cano é a corrente e o estreitamento do cano é a resistência">
      <rect x="20" y="20" width="70" height="120" rx="6" class="bg" stroke="var(--ink)" stroke-width="2"/><rect x="23" y="50" width="64" height="87" rx="4" class="agua"/>
      <path d="M90 118h60v-4h50v4h170v18H200v4h-50v-4H90z" class="agua"/><path d="M90 118h60v-4h50v4h170M90 136h60v4h50v-4h170" class="s"/>
      ${seta(230, 127, 290, 127, 'sa')}${seta(300, 127, 360, 127, 'sa')}
      <path d="M8 50v87" class="sa"/><path d="M4 56l4-8 4 8M4 131l4 8 4-8" class="sa"/>
      <text x="55" y="162" text-anchor="middle" class="c">altura</text><text x="55" y="178" text-anchor="middle">= tensão (V)</text>
      <text x="175" y="162" text-anchor="middle" class="c">cano estreito</text><text x="175" y="178" text-anchor="middle">= resistência (Ω)</text>
      <text x="300" y="162" text-anchor="middle" class="c">fluxo de água</text><text x="300" y="178" text-anchor="middle">= corrente (A)</text>
      <text x="270" y="60" text-anchor="middle" class="g">V = R × I</text><text x="270" y="84" text-anchor="middle" class="m">mais altura, mais fluxo;</text><text x="270" y="100" text-anchor="middle" class="m">cano mais fino, menos fluxo</text></svg>`,
    'ele-ohm': `<svg viewBox="0 0 400 200" role="img" aria-label="Triângulo da Lei de Ohm: V em cima, R e I embaixo. Tape a grandeza que quer descobrir: V é R vezes I, I é V dividido por R, R é V dividido por I">
      <path d="M100 18L180 160H20z" class="a3" stroke="var(--c)" stroke-width="2"/><path d="M45 110h110M100 110v50" class="sa"/>
      <text x="100" y="92" text-anchor="middle" class="g c" style="font-size:26px">V</text><text x="62" y="145" text-anchor="middle" class="g" style="font-size:22px">R</text><text x="135" y="145" text-anchor="middle" class="g" style="font-size:22px">I</text>
      ${cx(210, 18, 170, 34, 'V = R × I', 'a', 'w', 16)}${cx(210, 60, 170, 34, 'I = V ÷ R', 'a3', '', 16)}${cx(210, 102, 170, 34, 'R = V ÷ I', 'a3', '', 16)}
      <text x="295" y="160" text-anchor="middle" class="m">Ex.: 220 V ÷ 44 Ω</text><text x="295" y="180" text-anchor="middle" class="c">= 5 A</text>
      <text x="100" y="186" text-anchor="middle" class="m">tape a que você quer achar</text></svg>`,
    'ele-potencia': `<svg viewBox="0 0 400 200" role="img" aria-label="O mesmo chuveiro de 5.500 watts puxa cerca de 43 ampères em 127 volts e 25 ampères em 220 volts. Mais corrente exige fio mais grosso">
      <text x="200" y="22" text-anchor="middle">Chuveiro de 5.500 W: I = P ÷ V</text>
      <text x="16" y="66" style="font-size:15px">127 V</text><rect x="70" y="48" width="260" height="26" rx="6" class="fogo"/><text x="320" y="66" text-anchor="end" class="w" style="font-size:15px">≈ 43 A</text>
      <text x="16" y="112" style="font-size:15px">220 V</text><rect x="70" y="94" width="151" height="26" rx="6" class="a"/><text x="211" y="112" text-anchor="end" class="w" style="font-size:15px">25 A</text>
      <circle cx="362" cy="61" r="13" class="li"/><circle cx="362" cy="61" r="9" style="fill:#c8793a"/><circle cx="362" cy="107" r="9" class="li"/><circle cx="362" cy="107" r="6" style="fill:#c8793a"/>
      <text x="362" y="140" text-anchor="middle" class="m">seção</text>
      <text x="200" y="168" text-anchor="middle" class="c">tensão maior → corrente menor → fio mais fino</text>
      <text x="200" y="188" text-anchor="middle" class="m">a potência (o "consumo") é a mesma nos dois casos</text></svg>`,
    'ele-conta': `<svg viewBox="0 0 400 222" role="img" aria-label="Energia em um mês: chuveiro de 5,5 quilowatts por meia hora ao dia gasta 82,5 quilowatts-hora; geladeira cerca de 35; ferro de passar 1 quilowatt por 4 horas no mês, 4; lâmpada LED de 10 watts por 5 horas ao dia, 1,5">
      <text x="200" y="20" text-anchor="middle">Energia = potência × tempo (kWh por mês)</text>
      ${[['Chuveiro', '5,5 kW × 0,5 h × 30', 82.5, 'fogo'], ['Geladeira', 'liga e desliga sozinha', 35, 'a'], ['Ferro', '1 kW × 4 h no mês', 4, 'a2'], ['LED 10 W', '0,01 kW × 5 h × 30', 1.5, 'ouro']].map(([n, c, v, cl], i) => {
        const y = 36 + i * 42, w = Math.max(4, v * 2.6);
        return `<text x="12" y="${y + 15}">${n}</text><text x="12" y="${y + 31}" class="m" style="font-size:10.5px">${c}</text><rect x="140" y="${y + 3}" width="${w}" height="22" rx="5" class="${cl}"/><text x="${146 + w}" y="${y + 19}" class="c">${String(v).replace('.', ',')}</text>`;
      }).join('')}
      <text x="200" y="216" text-anchor="middle" class="m">a conta cobra kWh: o chuveiro costuma ser o campeão</text></svg>`,
    'ele-cc-ca': `<svg viewBox="0 0 400 190" role="img" aria-label="Corrente contínua: a tensão fica sempre no mesmo valor e sentido. Corrente alternada: a tensão sobe, desce e inverte, 60 vezes por segundo no Brasil">
      <path d="M20 90h170M20 30v120M210 90h175M210 30v120" class="ln"/>
      <path d="M22 55h165" class="sa" style="stroke-width:3.5"/>
      <path d="M212 90${Array.from({ length: 87 }, (_, i) => `L${212 + i * 2} ${(90 - 48 * Math.sin(i * 2 * Math.PI / 58)).toFixed(1)}`).join('')}" class="sa" style="stroke-width:3.5"/>
      <text x="105" y="20" text-anchor="middle" class="g">Contínua (CC)</text><text x="297" y="20" text-anchor="middle" class="g">Alternada (CA)</text>
      <text x="105" y="120" text-anchor="middle" class="m">sempre o mesmo sentido</text><text x="105" y="168" text-anchor="middle">pilha, bateria,</text><text x="105" y="184" text-anchor="middle">painel solar</text>
      <path d="M212 152h116" class="sm"/><text x="270" y="168" text-anchor="middle" class="c">1 ciclo = 1/60 s</text><text x="297" y="184" text-anchor="middle">tomada de casa (60 Hz)</text>
      <text x="12" y="94" class="m" style="font-size:10px">0</text><text x="202" y="94" class="m" style="font-size:10px">0</text></svg>`,
    'ele-rede': `<svg viewBox="0 0 400 180" role="img" aria-label="Da usina até a casa: a usina gera, transformadores elevam a tensão para a transmissão em alta tensão, outros transformadores baixam até 127 ou 220 volts no poste">
      ${cx(6, 50, 78, 50, 'Usina', 'a', 'w', 14)}${cx(104, 50, 80, 50, '', 'a3')}<text x="144" y="70" text-anchor="middle" style="font-size:12px">eleva</text><text x="144" y="88" text-anchor="middle" class="c" style="font-size:12px">↑ tensão</text>
      <path d="M200 30v80M192 30h16M196 40h8M260 30v80M252 30h16M256 40h8" class="s"/><path d="M200 36Q230 50 260 36" class="sa"/><text x="230" y="128" text-anchor="middle" class="m">alta tensão</text><text x="230" y="144" text-anchor="middle" class="m">(milhares de volts)</text>
      ${cx(276, 50, 56, 50, '', 'a3')}<text x="304" y="70" text-anchor="middle" style="font-size:12px">baixa</text><text x="304" y="88" text-anchor="middle" class="c" style="font-size:12px">↓</text>
      <path d="M352 100V68l20-18 20 18v32z" class="a2"/><rect x="366" y="80" width="12" height="20" class="bg"/>
      ${seta(84, 75, 102, 75)}${seta(184, 75, 196, 75)}${seta(264, 75, 274, 75)}${seta(332, 75, 350, 75)}
      <text x="360" y="122" text-anchor="middle" class="c">127/220 V</text>
      <text x="200" y="172" text-anchor="middle" class="m">o transformador só funciona com corrente alternada</text></svg>`,
    'ele-choque': `<svg viewBox="0 0 400 200" role="img" aria-label="Efeitos aproximados da corrente que atravessa o corpo: perto de 1 miliampère se sente formigamento; perto de 10, os músculos travam; a partir de 30, risco de parada respiratória e fibrilação do coração">
      <defs><linearGradient id="ele-gr" x1="0" x2="1"><stop offset="0" stop-color="#3fae6a"/><stop offset=".45" stop-color="#f2c200"/><stop offset="1" stop-color="#d9443b"/></linearGradient></defs>
      <rect x="20" y="60" width="360" height="22" rx="11" fill="url(#ele-gr)"/>
      ${[[40, '1 mA', 'formigamento'], [150, '10 mA', 'músculos travam'], [255, '30 mA', 'risco de'], [345, '100 mA+', 'grave']].map(([x, v, t], i) =>
        `<path d="M${x} 56v30" class="s"/><text x="${x}" y="48" text-anchor="middle" class="g" style="font-size:15px">${v}</text><text x="${x}" y="104" text-anchor="middle" style="font-size:12px">${t}</text>`).join('')}
      <text x="255" y="119" text-anchor="middle" style="font-size:12px">fibrilação</text>
      <text x="200" y="150" text-anchor="middle" class="c">o que fere é a corrente que passa pelo corpo</text>
      <text x="200" y="170" text-anchor="middle" class="m">pele molhada e caminho pelo peito agravam</text>
      <text x="200" y="190" text-anchor="middle" class="m">valores aproximados: dependem do tempo e do caminho</text></svg>`,
    'ele-socorro': `<svg viewBox="0 0 400 168" role="img" aria-label="Socorro a vítima de choque: 1, não toque na vítima; 2, desligue o disjuntor ou afaste o fio com material seco; 3, ligue 192 ou 193; 4, se ela não respirar, inicie a reanimação">
      ${passos(['Não toque|na vítima', 'Desligue a energia|ou afaste com|material seco', 'Ligue 192 (SAMU)|ou 193 (Bombeiros)', 'Sem respirar?|Reanimação (RCP)'], 2, 8, 8, 186, 72, 12, 10)}</svg>`,
    'ele-loto': `<svg viewBox="0 0 400 200" role="img" aria-label="Desenergização pela NR-10, em ordem: seccionar, impedir a religação com cadeado e etiqueta, constatar a ausência de tensão, aterrar temporariamente, proteger os elementos energizados próximos e sinalizar">
      ${passos(['Seccionar|(desligar)', 'Impedir religação|(cadeado+etiqueta)', 'Constatar|ausência de tensão', 'Aterrar|temporariamente', 'Proteger partes|vivas próximas', 'Instalar|sinalização'], 2, 8, 6, 186, 56, 12, 8)}</svg>`,
    'ele-epi': `<svg viewBox="0 0 400 220" role="img" aria-label="Equipamentos de proteção do eletricista: capacete, óculos, vestimenta antichama, luvas isolantes adequadas à tensão e calçado sem partes metálicas; ferramentas com cabo isolado">
      <path d="M176 40a24 24 0 0 1 48 0z" class="ouro"/><rect x="170" y="38" width="60" height="6" rx="3" class="ouro"/>
      <circle cx="200" cy="58" r="17" class="li"/><rect x="186" y="52" width="28" height="9" rx="4" class="azul" style="opacity:.8"/>
      <path d="M170 80h60l10 70h-80z" class="a"/><path d="M200 80v70" class="ln" style="stroke:rgba(255,255,255,.4)"/>
      <path d="M170 84l-22 50M230 84l22 50" class="s" style="stroke-width:12;stroke:var(--c)"/>
      <rect x="138" y="128" width="20" height="24" rx="6" class="fogo"/><rect x="242" y="128" width="20" height="24" rx="6" class="fogo"/>
      <path d="M180 150v44M220 150v44" class="s" style="stroke-width:14;stroke:#4a5568"/><rect x="164" y="192" width="30" height="14" rx="5" style="fill:#2b2b2b"/><rect x="206" y="192" width="30" height="14" rx="5" style="fill:#2b2b2b"/>
      <text x="20" y="34">Capacete</text><path d="M84 30h86" class="sm"/>
      <text x="290" y="60">Óculos</text><path d="M286 56h-70" class="sm"/>
      <text x="282" y="104">Roupa antichama</text><path d="M278 100h-42" class="sm"/>
      <text x="16" y="144">Luvas isolantes</text><path d="M124 140h12" class="sm"/><text x="16" y="160" class="m">(classe da tensão)</text>
      <text x="262" y="198">Calçado sem metal</text><path d="M258 194h-20" class="sm"/>
      <text x="16" y="198" class="c">+ ferramentas isoladas</text></svg>`,
    'ele-aterramento': `<svg viewBox="0 0 400 210" role="img" aria-label="Aterramento: um fio de fase solto encosta na carcaça metálica da máquina; o fio terra leva essa corrente para a haste enterrada no solo e a proteção desliga, em vez de a corrente passar por quem toca na máquina">
      <rect x="150" y="30" width="100" height="100" rx="8" class="li" stroke="var(--ink)" stroke-width="2"/><circle cx="200" cy="82" r="28" class="bg" stroke="var(--ink)" stroke-width="2"/><text x="200" y="24" text-anchor="middle">carcaça metálica</text>
      ${fio('M20 60H120l40 30', COR.fase)}<path d="M156 84l8 12M166 84l-8 12" style="stroke:${COR.amarelo};stroke-width:3"/>
      <text x="20" y="50" style="font-size:12px">fase solta</text>
      ${terra('M250 110h60v40')}<text x="318" y="106">fio terra</text>
      <rect x="0" y="160" width="400" height="50" class="terra" style="opacity:.55"/>
      <path d="M310 150v48" class="s" style="stroke-width:6;stroke:#8a8f98"/><text x="322" y="190" class="w">haste</text>
      ${seta(258, 122, 300, 122, 'sa')}
      <text x="110" y="182" text-anchor="middle" class="w">a fuga vai para a terra</text><text x="110" y="200" text-anchor="middle" class="w">e a proteção desliga</text></svg>`,
    'ele-dr': `<svg viewBox="0 0 400 210" role="img" aria-label="O DR compara a corrente que vai pela fase com a que volta pelo neutro. Vão 10 ampères e voltam 9,97: faltam 30 miliampères, que estão fugindo, talvez por uma pessoa. O DR desarma">
      <rect x="80" y="30" width="110" height="120" rx="10" class="a3" stroke="var(--c)" stroke-width="2"/><text x="135" y="22" text-anchor="middle" class="c">DR</text>
      <ellipse cx="135" cy="90" rx="22" ry="46" class="bg" stroke="var(--ink)" stroke-width="5" style="fill:none"/>
      ${fio('M10 70H330', COR.fase)}${fio('M10 110H330', COR.neutro)}
      ${seta(220, 58, 270, 58, 'sa')}<text x="300" y="52" style="font-size:12px">vão 10 A</text>
      <path d="M270 124h-50M228 118l-8 6 8 6" class="sa"/><text x="280" y="138" style="font-size:12px">voltam 9,97 A</text>
      ${lamp(345, 90)}<path d="M330 70h15v7M330 110h15v-7" class="s" style="stroke-width:3"/>
      <text x="16" y="62" style="font-size:12px">fase</text><text x="16" y="102" style="font-size:12px">neutro</text>
      ${cx(30, 162, 340, 40, 'diferença de 30 mA → está fugindo → DR desarma', 'a', 'w', 14)}</svg>`,
    'ele-cores': `<svg viewBox="0 0 400 200" role="img" aria-label="Cores dos condutores: neutro azul-claro; proteção (terra) verde-amarelo ou verde; fase preto, vermelho ou marrom; retorno, por costume, amarelo ou branco">
      ${[['Neutro', 'azul-claro (obrigatório)', COR.neutro, 0], ['Terra (PE)', 'verde-amarelo ou verde', COR.terra, 1], ['Fase', 'preto, vermelho ou marrom', COR.fase, 0], ['Retorno', 'amarelo ou branco (costume)', COR.retorno, 0]].map(([n, d, c, t], i) => {
        const y = 30 + i * 44;
        return (t ? terra(`M150 ${y}H380`, 12) : fio(`M150 ${y}H380`, c, 12)) + `<path d="M140 ${y}h10" style="stroke:#c8793a;stroke-width:5;stroke-linecap:round"/><text x="12" y="${y + 5}" class="g" style="font-size:15px">${n}</text><text x="265" y="${y + 24}" text-anchor="middle" class="m">${d}</text>`;
      }).join('')}</svg>`,
    'ele-bitolas': `<svg viewBox="0 0 400 200" role="img" aria-label="Seções de fio de cobre e correntes aproximadas, embutido em eletroduto: 1,5 milímetros quadrados, 17,5 ampères, para iluminação; 2,5, 24 ampères, para tomadas; 4, 32 ampères; 6, 41 ampères; 10, 57 ampères">
      ${[[1.5, '17,5'], [2.5, '24'], [4, '32'], [6, '41'], [10, '57']].map(([s, a], i) => {
        const x = 40 + i * 80, r = 5 + Math.sqrt(s) * 6.5;
        return `<circle cx="${x}" cy="70" r="${r + 5}" class="a2"/><circle cx="${x}" cy="70" r="${r}" style="fill:#c8793a"/><text x="${x}" y="128" text-anchor="middle" class="g" style="font-size:15px">${String(s).replace('.', ',')} mm²</text><text x="${x}" y="148" text-anchor="middle" class="c">≈ ${a} A</text>`;
      }).join('')}
      <text x="40" y="170" text-anchor="middle" class="m">luz</text><text x="120" y="170" text-anchor="middle" class="m">tomadas</text>
      <text x="200" y="194" text-anchor="middle" class="m">cobre, PVC, embutido, 2 condutores carregados (referência)</text></svg>`,
    'ele-multimetro': `<svg viewBox="0 0 400 210" role="img" aria-label="Como medir com o multímetro: tensão em paralelo, com as ponteiras nos dois lados da lâmpada; corrente em série, abrindo o circuito para a corrente passar pelo aparelho">
      <path d="M30 50h140v110H30z" class="s"/>${bat(30, 105)}${lamp(170, 105)}
      <rect x="85" y="80" width="50" height="50" rx="8" class="a"/><text x="110" y="112" text-anchor="middle" class="w g">V</text><path d="M135 95h22M135 115h22" class="sa"/>
      <text x="100" y="30" text-anchor="middle" class="g">Tensão: em paralelo</text><text x="100" y="186" text-anchor="middle" class="m">ponteiras nos dois pontos</text>
      <path d="M230 50h40M320 50h50v110H230V50" class="s"/>${bat(230, 105)}${lamp(370, 105)}
      <rect x="270" y="30" width="50" height="40" rx="8" class="fogo"/><text x="295" y="57" text-anchor="middle" class="w g">A</text>
      <text x="300" y="20" text-anchor="middle" class="g">Corrente: em série</text><text x="300" y="186" text-anchor="middle" class="m">o circuito passa pelo aparelho</text>
      <text x="200" y="206" text-anchor="middle" class="c">resistência: só com tudo desligado</text></svg>`,
    'ele-alicate': `<svg viewBox="0 0 400 170" role="img" aria-label="Alicate amperímetro: abraçando só a fase, mede a corrente, por exemplo 8 ampères. Abraçando fase e neutro juntos, as correntes se anulam e ele marca zero">
      ${fio('M20 70H180', COR.fase)}${fio('M20 100H180', COR.neutro)}<circle cx="100" cy="70" r="20" style="fill:none;stroke:var(--c);stroke-width:7"/>
      <rect x="70" y="112" width="60" height="30" rx="7" class="ok"/><text x="100" y="133" text-anchor="middle" class="w">8,0 A</text><text x="100" y="40" text-anchor="middle" class="g">Um fio só</text>
      ${fio('M220 70H380', COR.fase)}${fio('M220 92H380', COR.neutro)}<ellipse cx="300" cy="81" rx="24" ry="30" style="fill:none;stroke:var(--c);stroke-width:7"/>
      <rect x="270" y="124" width="60" height="30" rx="7" class="bad"/><text x="300" y="145" text-anchor="middle" class="w">0,0 A</text><text x="300" y="40" text-anchor="middle" class="g">Fase + neutro</text>
      <text x="100" y="164" text-anchor="middle" class="c">certo</text><text x="300" y="168" text-anchor="middle" class="m">ida e volta se anulam</text></svg>`,
    'ele-emenda': `<svg viewBox="0 0 400 190" role="img" aria-label="Emenda em três passos: desencapar sem ferir o cobre, torcer bem os fios e isolar com fita ou usar conector. Sempre dentro de uma caixa">
      ${[0, 1, 2].map(i => `<circle cx="${30 + i * 130}" cy="22" r="12" class="a"/><text x="${30 + i * 130}" y="27" text-anchor="middle" class="w">${i + 1}</text>`).join('')}
      <text x="48" y="27">Desencapar</text><text x="178" y="27">Torcer</text><text x="308" y="27">Isolar</text>
      ${fio('M14 70h50', COR.preto, 9)}<path d="M64 70h40" style="stroke:#c8793a;stroke-width:4"/>${fio('M14 100h50', COR.preto, 9)}<path d="M64 100h40" style="stroke:#c8793a;stroke-width:4"/>
      ${fio('M144 70h40l14 15', COR.preto, 9)}${fio('M144 100h40l14-15', COR.preto, 9)}<path d="M198 85${Array.from({ length: 7 }, (_, i) => `l6 ${i % 2 ? -6 : 6}`).join('')}" style="fill:none;stroke:#c8793a;stroke-width:4"/>
      ${fio('M274 70h40l14 15', COR.preto, 9)}${fio('M274 100h40l14-15', COR.preto, 9)}<rect x="322" y="74" width="54" height="22" rx="6" style="fill:#1f1f1f"/>
      <text x="200" y="150" text-anchor="middle" class="c">sem ferir o cobre · aperto firme · várias voltas de fita</text>
      <text x="200" y="174" text-anchor="middle" class="m">emendas só dentro de caixas, nunca no meio do eletroduto</text></svg>`,
    'ele-serie-paralelo': `<svg viewBox="0 0 400 200" role="img" aria-label="Em série, três lâmpadas num único caminho: se uma queima, todas apagam. Em paralelo, cada lâmpada tem seu caminho e recebe a tensão total: é assim que a casa é ligada">
      <path d="M20 50h160v110H20z" class="s"/>${bat(20, 105)}${lamp(60, 50)}${lamp(100, 50)}${lamp(140, 50)}
      <text x="100" y="22" text-anchor="middle" class="g">Série</text><text x="100" y="182" text-anchor="middle" class="m">um caminho só</text><text x="100" y="198" text-anchor="middle" class="m">uma queima → todas apagam</text>
      <path d="M220 50h160M220 160h160M220 50v110M290 50v110M335 50v110M380 50v110" class="s"/>${bat(220, 105)}${lamp(290, 105)}${lamp(335, 105)}${lamp(380, 105)}
      <text x="300" y="22" text-anchor="middle" class="g">Paralelo</text><text x="300" y="182" text-anchor="middle" class="m">cada uma no seu caminho</text><text x="300" y="198" text-anchor="middle" class="c">assim é a casa</text></svg>`,
    'ele-quadro': `<svg viewBox="0 0 400 220" role="img" aria-label="Quadro de distribuição: o disjuntor geral, o DR, um disjuntor para cada circuito (iluminação, tomadas, chuveiro, cozinha) e os barramentos de neutro e de terra">
      <rect x="20" y="10" width="360" height="200" rx="12" class="li"/><rect x="30" y="20" width="340" height="180" rx="8" class="bg"/>
      <path d="M44 62h312" class="ln" style="stroke-width:5"/>
      ${[['Geral', 'ink', 'w'], ['DR', 'a', 'w'], ['C1', 'a3', ''], ['C2', 'a3', ''], ['C3', 'a3', ''], ['C4', 'a3', '']].map(([t, c, tc], i) => {
        const x = 50 + i * 52;
        return `<rect x="${x}" y="40" width="40" height="56" rx="5" ${c === 'ink' ? 'style="fill:#3a3f4b"' : `class="${c}"`}${c === 'a3' ? ' stroke="var(--c)" stroke-width="1.5"' : ''}/><rect x="${x + 14}" y="52" width="12" height="18" rx="3" class="${c === 'a3' ? 'a' : 'bg'}"/><text x="${x + 20}" y="88" text-anchor="middle" style="font-size:12px"${tc ? ` class="${tc}"` : ''}>${t}</text>`;
      }).join('')}
      <text x="200" y="116" text-anchor="middle" class="m" style="font-size:11px">C1 luz · C2 tomadas · C3 chuveiro · C4 cozinha</text>
      <rect x="50" y="130" width="140" height="14" rx="3" style="fill:${COR.neutro}"/><text x="120" y="164" text-anchor="middle" style="font-size:12px">barramento de neutro</text>
      <rect x="210" y="130" width="140" height="14" rx="3" style="fill:${COR.terra}"/><text x="280" y="164" text-anchor="middle" style="font-size:12px">barramento de terra</text>
      <text x="200" y="190" text-anchor="middle" class="c">cada circuito com disjuntor e etiqueta</text></svg>`,
    'ele-curvas': `<svg viewBox="0 0 400 180" role="img" aria-label="Curvas de disjuntor: a curva B desarma instantaneamente entre 3 e 5 vezes a corrente nominal, para iluminação e resistências; a curva C entre 5 e 10 vezes, para motores e cargas com partida forte">
      <path d="M30 120h350" class="s"/>${[1, 3, 5, 10, 15].map(m => `<path d="M${30 + m * 23} 116v8" class="s"/><text x="${30 + m * 23}" y="140" text-anchor="middle" style="font-size:12px">${m}×</text>`).join('')}
      <rect x="99" y="48" width="46" height="26" rx="5" class="a"/><text x="122" y="40" text-anchor="middle" class="c g" style="font-size:16px">B</text><text x="122" y="66" text-anchor="middle" class="w" style="font-size:12px">3–5×</text>
      <rect x="145" y="80" width="115" height="26" rx="5" class="fogo"/><text x="202" y="72" text-anchor="middle" class="g" style="font-size:16px">C</text><text x="202" y="98" text-anchor="middle" class="w" style="font-size:12px">5–10×</text>
      <text x="205" y="160" text-anchor="middle" class="m">múltiplos da corrente nominal que fazem o disjuntor desarmar na hora</text>
      <text x="290" y="56" style="font-size:12px">B: luz, chuveiro</text><text x="290" y="74" style="font-size:12px">C: motores</text></svg>`,
    'ele-tomada': `<svg viewBox="0 0 400 200" role="img" aria-label="Tomada padrão brasileiro, NBR 14136: três furos, fase, neutro e terra no centro, mais alto. A de 10 ampères tem pinos de 4 milímetros; a de 20 ampères, de 4,8 milímetros, e o plugue de 20 não entra na tomada de 10">
      ${[[100, '10 A', '4 mm', 7], [300, '20 A', '4,8 mm', 8.6]].map(([x, a, d, r]) => `
        <rect x="${x - 70}" y="20" width="140" height="130" rx="16" class="li"/><path d="M${x - 46} 70l20-34h52l20 34-20 34h-52z" class="bg" stroke="var(--line)" stroke-width="3"/>
        <circle cx="${x - 22}" cy="80" r="${r}" class="ink"/><circle cx="${x + 22}" cy="80" r="${r}" class="ink"/><circle cx="${x}" cy="56" r="${r}" class="ink"/>
        <text x="${x}" y="176" text-anchor="middle" class="g">${a}</text><text x="${x}" y="194" text-anchor="middle" class="m">pinos de ${d}</text>`).join('')}
      <text x="200" y="62" text-anchor="middle" style="font-size:12px">terra</text><text x="200" y="76" text-anchor="middle" class="m" style="font-size:11px">(centro)</text></svg>`,
    'ele-interruptor': `<svg viewBox="0 0 400 180" role="img" aria-label="Ligação de interruptor simples: a fase vai ao interruptor; do interruptor sai o retorno até a lâmpada; o neutro vai direto à lâmpada. Assim, com a luz apagada, o bocal fica sem tensão">
      ${fio('M20 50H140', COR.fase)}${fio('M180 50H300v42', COR.retorno)}${fio('M20 150H300v-36', COR.neutro)}
      <circle cx="140" cy="50" r="5" class="ink"/><circle cx="180" cy="50" r="5" class="ink"/><path d="M140 50l34-22" class="s" style="stroke-width:3.5"/>
      ${lamp(300, 103, true, 14)}
      <text x="20" y="38" style="font-size:12px">fase</text><text x="160" y="80" text-anchor="middle" style="font-size:12px">interruptor</text><text x="240" y="38" style="font-size:12px">retorno</text><text x="20" y="170" style="font-size:12px">neutro</text>
      <text x="330" y="100" style="font-size:12px">lâmpada</text>
      <text x="160" y="118" text-anchor="middle" class="c">interrompa sempre a fase</text></svg>`,
    'ele-threeway': `<svg viewBox="0 0 400 190" role="img" aria-label="Interruptores paralelos, ou three-way: dois interruptores ligados por dois fios chamados travadores. Mudar qualquer um dos dois acende ou apaga a lâmpada, como na escada">
      ${fio('M14 50H60', COR.fase)}${fio('M110 34H250M110 74H250', COR.amarelo, 4)}${fio('M300 50H350v40', COR.retorno)}
      <circle cx="60" cy="50" r="5" class="ink"/><circle cx="110" cy="34" r="5" class="ink"/><circle cx="110" cy="74" r="5" class="ink"/><path d="M60 50l48-15" class="s" style="stroke-width:3.5"/>
      <circle cx="300" cy="50" r="5" class="ink"/><circle cx="250" cy="34" r="5" class="ink"/><circle cx="250" cy="74" r="5" class="ink"/><path d="M300 50l-48-15" class="s" style="stroke-width:3.5"/>
      ${lamp(350, 104)}${fio('M14 160H350v-42', COR.neutro)}
      <text x="180" y="26" text-anchor="middle" style="font-size:12px">travadores</text><text x="85" y="102" text-anchor="middle" style="font-size:12px">paralelo 1</text><text x="275" y="102" text-anchor="middle" style="font-size:12px">paralelo 2</text>
      <text x="14" y="40" style="font-size:12px">fase</text><text x="14" y="180" style="font-size:12px">neutro</text>
      <text x="180" y="134" text-anchor="middle" class="c">embaixo e em cima da escada</text></svg>`,
    'ele-carga': `<svg viewBox="0 0 400 220" role="img" aria-label="Sala de 3 por 4 metros: área de 12 metros quadrados, iluminação mínima de 160 VA (100 até 6 metros quadrados mais 60); perímetro de 14 metros, mínimo de 3 tomadas, uma a cada 5 metros">
      <rect x="40" y="30" width="200" height="150" class="a3" stroke="var(--ink)" stroke-width="5"/><path d="M40 160v-30" style="stroke:var(--bg);stroke-width:7"/>
      <circle cx="140" cy="105" r="12" class="ouro"/><path d="M132 97l16 16M148 97l-16 16" class="s" style="stroke-width:1.5"/>
      ${[[90, 30, 0], [240, 105, 90], [140, 180, 180]].map(([x, y, r]) => `<path d="M${x - 9} ${y}l9 ${r === 180 ? -14 : 14}l9 ${r === 180 ? 14 : -14}z" class="a" transform="rotate(${r === 90 ? 90 : 0} ${x} ${y})"/>`).join('')}
      <text x="140" y="22" text-anchor="middle" class="m">4 m</text><text x="250" y="60" class="m">3 m</text>
      <text x="260" y="104">Área: 12 m²</text><text x="260" y="122" class="c">Luz: 100 + 60</text><text x="260" y="138" class="c">= 160 VA</text>
      <text x="260" y="166">Perímetro: 14 m</text><text x="260" y="184" class="c">14 ÷ 5 → 3 TUG</text>
      <text x="200" y="210" text-anchor="middle" class="m">mínimos da NBR 5410 (pode-se prever mais)</text></svg>`,
    'ele-dimensiona': `<svg viewBox="0 0 400 170" role="img" aria-label="Roteiro de dimensionamento para um chuveiro de 5.500 watts em 220 volts: corrente de 25 ampères, disjuntor de 32 ampères, fio que suporte pelo menos 32 ampères, como o de 4 milímetros quadrados">
      ${[['Potência', '5.500 W'], ['Corrente', '25 A'], ['Disjuntor', '32 A'], ['Fio', '4 mm²']].map(([t, v], i) => cx(8 + i * 98, 30, 84, 64, '', i === 2 ? 'a' : 'a3') +
        `<text x="${50 + i * 98}" y="55" text-anchor="middle" style="font-size:12px"${i === 2 ? ' class="w"' : ''}>${t}</text><text x="${50 + i * 98}" y="80" text-anchor="middle" class="g ${i === 2 ? 'w' : 'c'}" style="font-size:17px">${v}</text>`).join('')}
      ${seta(92, 62, 104, 62)}${seta(190, 62, 202, 62)}${seta(288, 62, 300, 62)}
      <text x="50" y="114" text-anchor="middle" class="m">220 V</text><text x="148" y="114" text-anchor="middle" class="m">P ÷ V</text><text x="246" y="114" text-anchor="middle" class="m">≥ 25 A</text><text x="344" y="114" text-anchor="middle" class="m">aguenta ≥ 32 A</text>
      <text x="200" y="150" text-anchor="middle" class="c g" style="font-size:15px">circuito ≤ disjuntor ≤ fio</text></svg>`,
    'ele-simbolos': `<svg viewBox="0 0 400 200" role="img" aria-label="Símbolos comuns na planta elétrica: ponto de luz no teto, tomada, interruptor, quadro de distribuição e eletroduto com marcas para fase, neutro, retorno e terra">
      <circle cx="40" cy="40" r="16" class="a3" stroke="var(--ink)" stroke-width="2"/><text x="40" y="45" text-anchor="middle" style="font-size:12px">a</text><text x="70" y="40">ponto de luz</text><text x="70" y="56" class="m" style="font-size:11px">letra = comando</text>
      <path d="M28 98l12-20 12 20z" class="a"/><text x="70" y="94">tomada</text>
      <circle cx="40" cy="134" r="7" class="ink"/><text x="40" y="160" text-anchor="middle" style="font-size:12px">S a</text><text x="70" y="138">interruptor</text>
      <rect x="230" y="26" width="40" height="28" class="ink"/><text x="282" y="45">quadro</text>
      <path d="M230 110h150" class="s"/><path d="M260 102v16M290 102v16" class="s" style="stroke:${COR.fase}"/><path d="M310 102v16" class="s" style="stroke:${COR.neutro}"/><path d="M332 104l8 12" class="s" style="stroke:${COR.retorno}"/><path d="M356 100v20" class="s" style="stroke:${COR.terra}"/>
      <text x="230" y="90">eletroduto e seus fios</text><text x="230" y="140" class="m" style="font-size:11px">marcas: fase, neutro,</text><text x="230" y="155" class="m" style="font-size:11px">retorno e terra</text>
      <text x="200" y="190" text-anchor="middle" class="m">os símbolos variam um pouco: confira sempre a legenda do projeto</text></svg>`,
    'ele-quadrocargas': `<svg viewBox="0 0 400 206" role="img" aria-label="Exemplo de quadro de cargas: circuito 1, iluminação, 800 VA, 1,5 milímetro quadrado, disjuntor 10 A; circuito 2, tomadas da sala, 1.200 VA, 2,5, 16 A; circuito 3, chuveiro, 5.500 W, 4, 32 A; circuito 4, tomadas da cozinha, 2.400 VA, 2,5, 20 A">
      ${[['Circ.', 'Uso', 'Potência', 'Fio', 'Disj.'], ['1', 'Iluminação', '800 VA', '1,5', '10 A'], ['2', 'TUG sala', '1.200 VA', '2,5', '16 A'], ['3', 'Chuveiro', '5.500 W', '4', '32 A'], ['4', 'TUG cozinha', '2.400 VA', '2,5', '20 A']].map((r, i) => {
        const y = 14 + i * 34, xs = [30, 110, 220, 290, 350];
        return `<rect x="10" y="${y}" width="380" height="30" rx="5" class="${i ? (i % 2 ? 'a3' : 'bg') : 'a'}"/>` + r.map((c, j) => `<text x="${xs[j]}" y="${y + 20}" text-anchor="middle"${i ? '' : ' class="w"'} style="font-size:13px">${c}</text>`).join('');
      }).join('')}
      <text x="200" y="200" text-anchor="middle" class="m">fio em mm² · cada aparelho acima de 10 A em circuito próprio</text></svg>`,
    'ele-comando': `<svg viewBox="0 0 400 210" role="img" aria-label="Comando de motor com selo: botão desliga normalmente fechado, botão liga normalmente aberto, e em paralelo com ele o contato do contator K1 que mantém a bobina energizada; o relé térmico abre em sobrecarga">
      <path d="M40 20v170M360 20v170" class="s" style="stroke-width:3"/><text x="40" y="14" text-anchor="middle" class="m">L</text><text x="360" y="14" text-anchor="middle" class="m">N</text>
      <path d="M40 70h30M100 70h30M164 70h56M260 70h40M330 70h30" class="s"/>
      <path d="M70 70h6M94 70h6M76 62l18 16" class="s"/><text x="85" y="52" text-anchor="middle" style="font-size:11px">térmico</text>
      <path d="M130 70v-6h12M164 70v-6h-12M136 78h22" class="s"/><path d="M147 78v-14" class="s"/><text x="147" y="52" text-anchor="middle" style="font-size:11px">desliga</text>
      <path d="M220 70l8 0M252 70h8M226 60h26" class="s"/><path d="M239 60v-10" class="s"/><text x="240" y="40" text-anchor="middle" style="font-size:11px">liga</text>
      <path d="M212 70v60h14M254 130h14v-60" class="s"/><path d="M226 130l26-10" class="s"/><text x="240" y="152" text-anchor="middle" class="c" style="font-size:12px">selo (K1)</text>
      <rect x="300" y="56" width="30" height="28" class="a"/><text x="315" y="75" text-anchor="middle" class="w" style="font-size:12px">K1</text><text x="315" y="100" text-anchor="middle" style="font-size:11px">bobina</text>
      <text x="200" y="186" text-anchor="middle" class="m">solta o "liga" e o selo segura; o "desliga" corta tudo</text></svg>`,
    'ele-partida': `<svg viewBox="0 0 400 180" role="img" aria-label="Corrente de partida do motor, aproximada: partida direta de 6 a 8 vezes a nominal; estrela-triângulo cerca de um terço disso; inversor de frequência e soft-starter partem suave">
      ${[['Direta', 7, 'fogo', '6–8 × In'], ['Estrela-triângulo', 2.4, 'a', '≈ 1/3'], ['Inversor', 1.3, 'ok', 'suave']].map(([n, v, c, t], i) => {
        const y = 28 + i * 44, w = v * 26;
        return `<text x="12" y="${y + 18}">${n}</text><rect x="140" y="${y}" width="${w}" height="26" rx="6" class="${c}"/><text x="${148 + w}" y="${y + 18}" class="c">${t}</text>`;
      }).join('')}
      <text x="200" y="170" text-anchor="middle" class="m">corrente de partida em relação à nominal (In)</text></svg>`,
    'ele-solar': `<svg viewBox="0 0 400 210" role="img" aria-label="Sistema solar conectado à rede: o painel gera corrente contínua, o inversor converte em alternada, que alimenta o quadro da casa; o que sobra passa pelo medidor bidirecional e vai para a rede como crédito">
      <circle cx="34" cy="30" r="16" class="ouro"/>
      <path d="M20 110l30-50h80l-30 50z" class="azul"/><path d="M47 65l-24 40M73 62l-27 46M100 62l-27 46M37 85h80" style="stroke:#cfe3ff;stroke-width:1.5"/>
      <text x="70" y="132" text-anchor="middle">Painel</text><text x="70" y="148" text-anchor="middle" class="m">CC</text>
      ${cx(150, 70, 74, 40, 'Inversor', 'a', 'w', 13)}${seta(130, 90, 148, 90)}<text x="187" y="132" text-anchor="middle" class="m">CC → CA</text>
      <path d="M260 110V78l26-22 26 22v32z" class="a2"/><text x="286" y="132" text-anchor="middle">Casa</text>${seta(224, 90, 258, 90)}
      ${cx(330, 70, 60, 40, 'Medidor', 'a3', '', 11)}${seta(312, 84, 328, 84)}${seta(328, 98, 312, 98)}
      <path d="M360 110v30" class="s"/><text x="394" y="158" text-anchor="end">Rede</text><text x="394" y="174" text-anchor="end" class="c">sobra = crédito</text>
      <text x="200" y="202" text-anchor="middle" class="m">on-grid: sem rede, o inversor desliga (anti-ilhamento)</text></svg>`,
    'ele-defeitos': `<svg viewBox="0 0 400 210" role="img" aria-label="Quatro defeitos e seus sinais: curto-circuito, o disjuntor desarma na hora; sobrecarga, desarma depois de um tempo; fuga, o DR desarma; mau contato, aquecimento, cheiro de queimado e luz piscando">
      ${[['Curto-circuito', 'disjuntor desarma', 'na hora', 'bad'], ['Sobrecarga', 'disjuntor desarma', 'após um tempo', 'fogo'], ['Fuga de corrente', 'o DR desarma', 'ex.: umidade', 'a'], ['Mau contato', 'esquenta, cheira', 'luz pisca', 'ouro']].map(([t, a, b, c], i) => {
        const x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 100;
        return `<rect x="${x}" y="${y}" width="188" height="92" rx="10" class="a3" stroke="var(--c)" stroke-width="1.5"/><rect x="${x}" y="${y}" width="188" height="30" rx="10" class="${c}"/><rect x="${x}" y="${y + 20}" width="188" height="10" class="${c}"/>` +
          `<text x="${x + 94}" y="${y + 20}" text-anchor="middle"${c === 'ouro' ? ' style="fill:#3a2a00"' : ' class="w"'}>${t}</text><text x="${x + 94}" y="${y + 56}" text-anchor="middle">${a}</text><text x="${x + 94}" y="${y + 76}" text-anchor="middle" class="m">${b}</text>`;
      }).join('')}</svg>`
  });

  const SEG = ['atencao', 'Conteúdo educativo. Serviços em instalações elétricas devem ser feitos por profissional qualificado, seguindo a NBR 5410 e a NR-10. Na dúvida, não mexa: desligue e chame quem é habilitado.'];

  Object.assign(window.AULAS = window.AULAS || {}, {
    'ele-1-1': [
      { h: 'Três grandezas, uma analogia', fig: 'ele-agua', leg: 'Pense na eletricidade como água num cano.',
        txt: '<p>Tudo na eletricidade gira em torno de três grandezas:</p><ul><li><b>Tensão</b> (volt, V): a "pressão" que empurra os elétrons. É a diferença de potencial entre dois pontos.</li><li><b>Corrente</b> (ampère, A): quanta carga passa por segundo, o "fluxo".</li><li><b>Resistência</b> (ohm, Ω): a dificuldade que o caminho oferece.</li></ul>' },
      { h: 'A Lei de Ohm', fig: 'ele-ohm', leg: 'Tape a grandeza que você quer descobrir.',
        txt: '<p>Georg Ohm descobriu, em 1827, que as três se relacionam de forma simples: <b>V = R × I</b>. Com duas delas você descobre a terceira.</p><p>Um resistor de 44 Ω ligado em 220 V deixa passar 220 ÷ 44 = <b>5 A</b>. Se a resistência dobrar, a corrente cai pela metade.</p>',
        nota: ['lembre', 'Bons <b>condutores</b> (cobre, alumínio) têm resistência baixíssima; <b>isolantes</b> (PVC, borracha, vidro, madeira seca) têm resistência altíssima.'] },
      { h: 'Antes de começar', txt: '<p>Este curso ensina como a eletricidade funciona e como uma instalação é pensada. É a teoria que um eletricista precisa dominar.</p><p>Mexer numa instalação de verdade exige <b>formação prática</b>, ferramentas adequadas e, no trabalho, o curso da <b>NR-10</b>. Ao longo das aulas você vai ver por quê.</p>', nota: SEG }
    ],
    'ele-1-2': [
      { h: 'Potência: o quanto consome', fig: 'ele-potencia', leg: 'Mesma potência, correntes diferentes.',
        txt: '<p><b>Potência</b> (watt, W) é a rapidez com que um aparelho usa energia: <b>P = V × I</b>. Por isso, I = P ÷ V.</p><p>Um chuveiro de 5.500 W em 220 V puxa 25 A. Em 127 V, puxaria uns 43 A: corrente bem maior, que esquenta mais o fio e exige seção maior. Aparelhos potentes costumam ser 220 V.</p>' },
      { h: 'Energia: o que você paga', fig: 'ele-conta', leg: 'Potência × tempo de uso.',
        txt: '<p>A conta de luz cobra <b>energia</b>, em <b>quilowatt-hora</b> (kWh): 1 kWh é ter 1.000 W ligados durante 1 hora.</p><p>Para estimar: transforme a potência em kW, multiplique pelas horas de uso no dia e por 30 dias. Um chuveiro de 5,5 kW usado 30 minutos por dia gasta 5,5 × 0,5 × 30 = <b>82,5 kWh</b> no mês.</p>',
        nota: ['exemplo', 'Uma lâmpada LED de 10 W acesa 5 horas por dia gasta só 1,5 kWh no mês. Trocar lâmpadas antigas de 60 W por LED corta o gasto com iluminação em cerca de 80%.'] }
    ],
    'ele-1-3': [
      { h: 'Contínua e alternada', fig: 'ele-cc-ca', leg: 'A CA inverte de sentido 60 vezes por segundo.',
        txt: '<p>Na <b>corrente contínua</b> (CC) a tensão tem sempre o mesmo sentido: pilhas, baterias, painéis solares, a saída dos carregadores.</p><p>Na <b>corrente alternada</b> (CA) ela oscila e inverte o tempo todo. No Brasil a frequência é <b>60 Hz</b>: 60 ciclos completos por segundo.</p>' },
      { h: 'Da usina até a sua tomada', fig: 'ele-rede', leg: 'Transformadores sobem e descem a tensão.',
        txt: '<p>A rede usa CA porque o <b>transformador</b>, que só funciona com corrente alternada, muda a tensão com facilidade. Para transmitir longe, sobe-se a tensão (menos corrente, menos perda nos fios); perto das casas, baixa-se de novo.</p><p>Nas casas brasileiras a tensão é <b>127 V</b> ou <b>220 V</b>, conforme a região e a ligação. Confira antes de ligar qualquer aparelho.</p>',
        nota: ['curiosidade', 'No fim do século XIX, Edison defendia a CC e Tesla e Westinghouse, a CA. A "guerra das correntes" foi vencida pela CA justamente por causa do transformador.'] }
    ],
    'ele-2-1': [
      { h: 'Como o choque acontece', fig: 'ele-choque', leg: 'Poucos miliampères já são perigosos.',
        txt: '<p>O choque acontece quando o corpo fecha um <b>caminho</b> para a corrente: tocar num fio energizado com os pés no chão, ou tocar em dois condutores ao mesmo tempo.</p><p>O que fere é a <b>corrente</b>. Ela depende da tensão e da resistência do corpo, que cai muito com <b>pele molhada</b>. O caminho pelo peito (mão a mão, mão a pé) é o mais perigoso, pois passa pelo coração.</p>',
        nota: ['atencao', 'Além do choque, há a <b>queimadura</b> e o <b>arco elétrico</b>: um curto pode gerar um clarão com milhares de graus, capaz de queimar a pele e os olhos a distância.'] },
      { h: 'Se alguém levar um choque', fig: 'ele-socorro', leg: 'Primeiro proteja a si mesmo.',
        txt: '<p>Quem toca numa vítima ainda presa à corrente vira a segunda vítima. Por isso, <b>corte a energia</b> primeiro (disjuntor ou geral). Se não der, afaste o fio com um objeto <b>seco e isolante</b>, como um cabo de vassoura de madeira, estando sobre piso seco.</p><p>Chame o <b>SAMU (192)</b> ou os <b>Bombeiros (193)</b>. Se a pessoa não respirar, inicie a reanimação cardiopulmonar até o socorro chegar.</p>' }
    ],
    'ele-2-2': [
      { h: 'A NR-10', fig: 'ele-epi', leg: 'Os EPIs são a última barreira, não a primeira.',
        txt: '<p>A <b>NR-10</b> é a Norma Regulamentadora do Ministério do Trabalho para segurança em instalações e serviços em eletricidade. Ela exige, entre outros:</p><ul><li>curso básico de <b>40 horas</b> para quem trabalha com eletricidade, com <b>reciclagem a cada 2 anos</b>;</li><li>trabalhadores <b>qualificados</b> ou capacitados e <b>autorizados</b> pela empresa;</li><li>medidas de proteção coletiva antes das individuais.</li></ul>' },
      { h: 'Desenergizar, na ordem certa', fig: 'ele-loto', leg: 'A sequência de desenergização da NR-10.',
        txt: '<p>Trabalhar <b>sem tensão</b> é a regra. Só desligar o disjuntor não basta: alguém pode religá-lo, ele pode ser o disjuntor errado, ou pode haver outra fonte (um gerador, um sistema solar).</p><p>Por isso a NR-10 manda seguir os seis passos da figura, e só considerar o circuito desenergizado depois de <b>medir</b>.</p>',
        nota: ['lembre', 'O cadeado e a etiqueta no disjuntor ("não ligue, pessoa trabalhando") são o <b>bloqueio e etiquetagem</b>. A chave do cadeado fica com quem está trabalhando.'] }
    ],
    'ele-2-3': [
      { h: 'Aterramento', fig: 'ele-aterramento', leg: 'O terra oferece um caminho mais fácil que o seu corpo.',
        txt: '<p>Se um fio de fase se solta e encosta na carcaça de uma máquina de lavar, a carcaça fica energizada. Quem tocar nela leva choque.</p><p>Com <b>aterramento</b>, a carcaça está ligada pelo <b>condutor de proteção</b> (o "terra", verde-amarelo) até hastes enterradas. A corrente de falta vai por esse caminho e faz a proteção desligar.</p>',
        nota: ['atencao', 'Nunca ligue o terra no neutro "para fazer terra", nem corte o pino de terra do plugue. Isso anula a proteção.'] },
      { h: 'O DR', fig: 'ele-dr', leg: 'Ida e volta deveriam ser iguais.',
        txt: '<p>O <b>dispositivo DR</b> (diferencial residual) mede a diferença entre a corrente que vai pela fase e a que volta pelo neutro. Se a diferença passa do limite, parte da corrente está <b>fugindo</b>, talvez por uma pessoa, e ele desarma em milésimos de segundo.</p><p>Para proteger pessoas, usa-se DR de <b>30 mA</b>. A NBR 5410 o exige em banheiros, cozinhas, lavanderias, áreas de serviço, áreas externas e locais molhados.</p>',
        nota: ['lembre', '<b>Disjuntor</b> protege os fios (sobrecarga e curto). <b>DR</b> protege as pessoas (fuga e choque). Um não substitui o outro. Aperte o botão de teste do DR uma vez por mês.'] }
    ],
    'ele-3-1': [
      { h: 'Seção dos fios', fig: 'ele-bitolas', leg: 'Mais cobre, mais corrente.',
        txt: '<p>A espessura do condutor é a <b>seção nominal</b>, em <b>mm²</b>. Quanto maior, menor a resistência e mais corrente o fio conduz sem esquentar demais.</p><p>A NBR 5410 fixa os mínimos em casa: <b>1,5 mm²</b> para circuitos de iluminação e <b>2,5 mm²</b> para circuitos de tomadas. Chuveiro, forno e ar-condicionado exigem cálculo próprio.</p>' },
      { h: 'Cada fio, uma cor', fig: 'ele-cores', leg: 'As cores evitam ligações erradas.',
        txt: '<p>Pela NBR 5410:</p><ul><li><b>neutro</b>: azul-claro;</li><li><b>proteção (terra)</b>: verde-amarelo ou verde;</li><li><b>fase</b>: qualquer outra cor, mas nunca essas; o comum é preto, vermelho ou marrom.</li></ul><p>O <b>retorno</b> (que vai do interruptor à lâmpada) não tem cor fixada; costuma-se usar amarelo ou branco para diferenciá-lo.</p>',
        nota: ['atencao', 'Em instalações antigas as cores podem estar trocadas. Nunca confie só na cor: <b>meça</b>.'] }
    ],
    'ele-3-2': [
      { h: 'Medir com o multímetro', fig: 'ele-multimetro', leg: 'Tensão em paralelo, corrente em série.',
        txt: '<p>O <b>multímetro</b> é o instrumento principal do eletricista. Antes de medir, escolha a grandeza e a escala certas (CA ou CC).</p><ul><li><b>Tensão</b>: em <b>paralelo</b>, com uma ponteira em cada ponto.</li><li><b>Corrente</b>: em <b>série</b>, o circuito passa por dentro do aparelho.</li><li><b>Resistência</b> e <b>continuidade</b>: só com o circuito <b>desligado</b>.</li></ul>',
        nota: ['atencao', 'Ponteiras na posição de corrente encostadas numa tomada fazem um curto. Confira sempre a posição da chave seletora e das ponteiras.'] },
      { h: 'O alicate amperímetro', fig: 'ele-alicate', leg: 'Abrace apenas um condutor.',
        txt: '<p>O <b>alicate amperímetro</b> mede a corrente pelo campo magnético, sem cortar o fio: basta abrir a garra e abraçar <b>um condutor só</b>.</p><p>Se abraçar fase e neutro juntos, as correntes de ida e de volta se cancelam e ele marca zero. Outras ferramentas: alicates universal e de corte, desencapador, chaves com cabo isolado, chave de teste, passa-fio, trena e nível.</p>' }
    ],
    'ele-3-3': [
      { h: 'Uma boa emenda', fig: 'ele-emenda', leg: 'Aperto firme e bom isolamento.',
        txt: '<p>Muitos incêndios começam numa <b>conexão ruim</b>. O mau contato tem resistência alta, esquenta, derrete o isolamento e pode pegar fogo.</p><p>Com o circuito desligado e testado: desencape o comprimento certo sem ferir o cobre, torça bem os fios e isole com várias voltas de fita isolante de qualidade. Hoje os <b>conectores</b> de mola ou de torção são muito usados, pois mantêm o aperto.</p>' },
      { h: 'Onde e como', txt: '<p>Emendas e derivações só podem ficar dentro de <b>caixas</b> (de passagem, de tomada, de luz), nunca no meio do eletroduto ou enterradas na parede. Assim podem ser inspecionadas.</p><p>Cabos <b>flexíveis</b> presos em bornes de disjuntores e tomadas devem receber <b>terminais</b> (ilhós ou tipo pino), para os fios finos não se espalharem nem afrouxarem.</p>',
        nota: SEG }
    ],
    'ele-4-1': [
      { h: 'Série e paralelo', fig: 'ele-serie-paralelo', leg: 'Um caminho só ou um caminho para cada.',
        txt: '<p>Em <b>série</b>, a corrente passa por todos os aparelhos, um depois do outro. A corrente é a mesma e a tensão se divide. Se um falha, todos param.</p><p>Em <b>paralelo</b>, cada aparelho tem seu próprio caminho entre os mesmos dois pontos. Todos recebem a <b>tensão total</b> e funcionam de forma independente: é assim que as tomadas e lâmpadas de uma casa são ligadas.</p>' },
      { h: 'As correntes se somam', txt: '<p>Em paralelo, as correntes de todos os aparelhos se <b>somam</b> no trecho comum do circuito. Uma airfryer de 1.500 W (cerca de 7 A em 220 V), um micro-ondas de 1.400 W (6,4 A) e uma chaleira de 1.800 W (8,2 A) juntos dão mais de <b>21 A</b> no mesmo circuito.</p><p>Por isso o "benjamim" e as réguas sobrecarregadas são perigosos: a tomada e o fio foram dimensionados para uma corrente menor.</p>',
        nota: ['pense', 'Qual tomada da sua casa tem mais aparelhos ligados ao mesmo tempo? Some as potências que aparecem nas etiquetas e divida pela tensão.'] }
    ],
    'ele-4-2': [
      { h: 'Dentro do quadro', fig: 'ele-quadro', leg: 'Um disjuntor para cada circuito.',
        txt: '<p>A energia vem da rua, passa pelo <b>medidor</b> da distribuidora e chega ao <b>quadro de distribuição</b>. Nele ficam:</p><ul><li>o <b>disjuntor geral</b>;</li><li>o <b>DR</b> (geral ou por circuito);</li><li>um <b>disjuntor por circuito</b>, com etiqueta;</li><li>os <b>barramentos</b> de neutro e de terra.</li></ul>' },
      { h: 'Como o disjuntor decide', fig: 'ele-curvas', leg: 'A curva diz quando ele desarma na hora.',
        txt: '<p>O disjuntor tem duas proteções: a <b>térmica</b>, que desarma depois de um tempo numa <b>sobrecarga</b> (corrente pouco acima do normal), e a <b>magnética</b>, que desarma na hora num <b>curto-circuito</b>.</p><p>A <b>curva</b> diz a partir de quantas vezes a corrente nominal o disparo é imediato: <b>B</b> (3 a 5×) para iluminação e resistências; <b>C</b> (5 a 10×) para motores, que puxam muito na partida.</p>' }
    ],
    'ele-4-3': [
      { h: 'O padrão de tomadas', fig: 'ele-tomada', leg: 'NBR 14136: três pinos, duas correntes.',
        txt: '<p>O padrão brasileiro (<b>NBR 14136</b>) tem três pinos: fase, neutro e <b>terra</b>, no centro. Há dois tamanhos: <b>10 A</b>, com pinos de 4 mm, e <b>20 A</b>, com pinos de 4,8 mm.</p><p>O plugue de 20 A não entra na tomada de 10 A, de propósito: um aparelho que puxa mais corrente não deve usar uma tomada mais fraca.</p>' },
      { h: 'Interruptor simples', fig: 'ele-interruptor', leg: 'Fase no interruptor, neutro direto na lâmpada.',
        txt: '<p>O interruptor deve cortar a <b>fase</b>. O fio que sai dele até a lâmpada é o <b>retorno</b>; o <b>neutro</b> vai direto à lâmpada.</p><p>Se o interruptor cortasse o neutro, a lâmpada apagaria, mas o bocal continuaria com tensão: quem fosse trocar a lâmpada poderia levar choque.</p>' },
      { h: 'Dois pontos de comando', fig: 'ele-threeway', leg: 'Os dois travadores ligam os paralelos.',
        txt: '<p>Para acender e apagar a mesma lâmpada de dois lugares (pé e topo da escada, duas portas), usam-se dois <b>interruptores paralelos</b> (three-way), ligados entre si por dois fios.</p><p>Para três ou mais pontos, colocam-se <b>interruptores intermediários</b> (four-way) entre os dois paralelos.</p>' }
    ],
    'ele-5-1': [
      { h: 'Quantos pontos de luz', fig: 'ele-carga', leg: 'Calculando a sala: luz e tomadas.',
        txt: '<p>A NBR 5410 define os <b>mínimos</b> de um projeto residencial. Para iluminação: pelo menos um ponto de luz no teto de cada cômodo, com:</p><ul><li><b>100 VA</b> para os primeiros 6 m²;</li><li>mais <b>60 VA</b> para cada 4 m² inteiros acima disso.</li></ul><p>Uma sala de 12 m²: 100 VA + 60 VA (os 6 m² restantes contêm só um grupo de 4) = <b>160 VA</b>.</p>' },
      { h: 'Quantas tomadas', txt: '<p>Tomadas de uso geral (<b>TUG</b>), no mínimo:</p><ul><li>cozinhas, copas, áreas de serviço e lavanderias: uma a cada <b>3,5 m</b> de perímetro;</li><li>salas e dormitórios: uma a cada <b>5 m</b> de perímetro;</li><li>banheiros: pelo menos uma junto à pia.</li></ul><p>Aparelhos de mais de <b>10 A</b> (chuveiro, forno, ar-condicionado) recebem tomada ou ponto de uso específico (<b>TUE</b>), em <b>circuito exclusivo</b>. E iluminação e tomadas ficam em circuitos separados.</p>',
        nota: ['lembre', 'São mínimos. Um bom projeto prevê tomadas onde os móveis e aparelhos realmente vão ficar, para ninguém precisar de extensão.'] }
    ],
    'ele-5-2': [
      { h: 'O roteiro do dimensionamento', fig: 'ele-dimensiona', leg: 'Do aparelho até o fio.',
        txt: '<p>Para cada circuito:</p><ol><li>calcule a <b>corrente de projeto</b>: I = P ÷ V;</li><li>escolha um <b>disjuntor</b> com corrente nominal igual ou logo acima;</li><li>escolha um <b>fio</b> que suporte pelo menos a corrente do disjuntor.</li></ol><p>A regra de ouro: <b>corrente do circuito ≤ disjuntor ≤ capacidade do fio</b>. Assim o disjuntor desarma antes de o fio esquentar demais.</p>' },
      { h: 'Tabelas e cuidados', fig: 'ele-bitolas', leg: 'Referência para cobre e PVC, embutido.',
        txt: '<p>A capacidade de condução vem das tabelas da NBR 5410 e depende do material, da isolação, do modo de instalar, da temperatura e de quantos circuitos passam juntos. As referências da figura valem para um caso comum.</p><p>Circuitos longos também perdem tensão: a <b>queda de tensão</b> nos circuitos terminais deve ficar em até <b>4%</b>. Em distâncias grandes, aumenta-se a seção.</p>',
        nota: ['atencao', 'Disjuntor que desarma está avisando algo. Trocá-lo por um maior deixa o fio sem proteção e pode causar incêndio. Investigue a causa.'] }
    ],
    'ele-5-3': [
      { h: 'A planta elétrica', fig: 'ele-simbolos', leg: 'Símbolos sobre a planta baixa.',
        txt: '<p>O projeto elétrico é desenhado sobre a <b>planta baixa</b> da casa. Cada ponto de luz, tomada, interruptor e o quadro tem um símbolo, e as linhas mostram os eletrodutos.</p><p>No <b>diagrama unifilar</b>, um traço representa o eletroduto, e pequenas marcas dizem quais fios passam ali. No <b>multifilar</b>, cada fio é desenhado: fica mais claro, mas dá mais trabalho.</p>' },
      { h: 'O quadro de cargas', fig: 'ele-quadrocargas', leg: 'O resumo de todo o projeto.',
        txt: '<p>O <b>quadro de cargas</b> é a tabela que resume o projeto: cada circuito, o que alimenta, sua potência, a corrente, a seção do fio e o disjuntor.</p><p>Com ele, quem monta o quadro sabe o que instalar, e quem fizer manutenção anos depois sabe o que cada disjuntor protege. Guarde o projeto: ele faz parte da casa.</p>' }
    ],
    'ele-6-1': [
      { h: 'Comando com selo', fig: 'ele-comando', leg: 'Um diagrama de comando simples.',
        txt: '<p>Motores trifásicos são ligados por um <b>contator</b>: uma chave com uma <b>bobina</b> que, energizada, fecha os contatos de força.</p><p>No comando, o botão <b>liga</b> energiza a bobina e um contato auxiliar do próprio contator, o <b>selo</b>, mantém a bobina ligada depois que você solta o botão. O botão <b>desliga</b> e o <b>relé térmico</b> (em sobrecarga) abrem o circuito.</p>' },
      { h: 'Partidas', fig: 'ele-partida', leg: 'Reduzir o pico de corrente na partida.',
        txt: '<p>Na <b>partida direta</b>, o motor puxa de 6 a 8 vezes a corrente nominal por alguns segundos. Em motores maiores, isso derruba a tensão da instalação.</p><p>A partida <b>estrela-triângulo</b> liga o motor primeiro em estrela, reduzindo a corrente para cerca de <b>1/3</b>, e depois passa para triângulo. O <b>soft-starter</b> e o <b>inversor de frequência</b> partem suavemente, e o inversor ainda controla a velocidade.</p>' }
    ],
    'ele-6-2': [
      { h: 'Do sol à tomada', fig: 'ele-solar', leg: 'Um sistema conectado à rede.',
        txt: '<p>As <b>células fotovoltaicas</b> transformam luz em <b>corrente contínua</b>. O <b>inversor</b> converte essa energia em corrente alternada, sincronizada com a rede, que alimenta a casa.</p><p>No sistema <b>on-grid</b>, o que sobra de dia vai para a rede e vira <b>crédito</b> de energia, usado à noite ou nos meses seguintes. No <b>off-grid</b>, a energia fica em <b>baterias</b>, comum onde não há rede.</p>' },
      { h: 'Projeto e segurança', txt: '<p>Um sistema fotovoltaico precisa de projeto, proteções do lado de corrente contínua e alternada, aterramento e aprovação da distribuidora antes de ser ligado.</p><p>O lado CC dos painéis fica energizado sempre que há luz, mesmo com o disjuntor desligado. E o inversor on-grid tem proteção <b>anti-ilhamento</b>: se a rede cai, ele desliga, para não energizar os fios em que um eletricista da distribuidora pode estar trabalhando.</p>',
        nota: SEG }
    ],
    'ele-6-3': [
      { h: 'Ler os sintomas', fig: 'ele-defeitos', leg: 'Cada defeito tem sua assinatura.',
        txt: '<p>Quatro defeitos explicam a maioria dos chamados:</p><ul><li><b>curto-circuito</b>: fase encosta no neutro ou no terra; o disjuntor desarma na hora;</li><li><b>sobrecarga</b>: aparelhos demais no circuito; desarma depois de um tempo;</li><li><b>fuga</b>: umidade ou isolamento ruim; quem desarma é o DR;</li><li><b>mau contato</b>: aquece, escurece a tomada, cheira a queimado, a luz pisca.</li></ul>' },
      { h: 'A profissão', txt: '<p>Para diagnosticar, descubra <b>quando</b> o problema acontece, isole o circuito, desligue os aparelhos um a um e meça. Manutenção preventiva: reapertar conexões, testar o DR, procurar pontos quentes, revisar instalações antigas.</p><p>Para trabalhar na área: curso de formação (como os do <b>SENAI</b> ou de escolas técnicas), o curso da <b>NR-10</b> e, para assinar projetos, registro no conselho (técnicos no <b>CFT/CRT</b>; engenheiros no <b>CREA</b>). E sempre seguindo a <b>NBR 5410</b>.</p>',
        nota: ['curiosidade', 'Eletricistas também atuam em indústrias, automação, energia solar, carregadores de carros elétricos e manutenção predial: é uma das profissões técnicas com mais demanda.'] }
    ]
  });

  Object.assign(window.QEXTRA = window.QEXTRA || {}, {
    'ele-1-1': [
      { t: 'mc', p: 'Na analogia com a água, a tensão corresponde a…', o: ['a pressão (a altura da caixa)', 'o fluxo de água', 'o cano estreito', 'a cor da água'], c: 0, e: 'A corrente é o fluxo; a resistência, o estreitamento.' },
      { t: 'lacuna', frase: 'Pela Lei de Ohm, R = V ÷ ___.', o: ['I', 'P', 'W', 'kWh'], c: 0, e: 'Resistência é tensão dividida por corrente.' }
    ],
    'ele-1-2': [
      { t: 'mc', p: '1 kWh equivale a…', o: ['1.000 W ligados por 1 hora', '1 W ligado por 1.000 horas e 1 minuto', '1.000 V por 1 hora', '1 A por 1 hora'], c: 0, e: 'Potência em kW vezes tempo em horas.' },
      { t: 'vf', p: 'Trocar lâmpadas de 60 W por LED de 10 W reduz muito o gasto com iluminação.', c: true, e: 'A mesma luz com cerca de um sexto da potência.' }
    ],
    'ele-1-3': [
      { t: 'mc', p: 'Por que se transmite energia em alta tensão?', o: ['Com tensão alta, a corrente é menor e se perde menos nos fios', 'Porque dá menos choque', 'Porque a usina só gera alta tensão', 'Para a luz ficar mais forte'], c: 0, e: 'Menos corrente, menos aquecimento dos cabos.' },
      { t: 'vf', p: 'O transformador funciona com corrente contínua.', c: false, e: 'Ele precisa da variação da corrente alternada.' }
    ],
    'ele-2-1': [
      { t: 'mc', p: 'Qual caminho do choque é mais perigoso?', o: ['O que passa pelo peito, como mão a mão', 'De um dedo ao outro da mesma mão', 'Só pelo pé', 'Todos são iguais'], c: 0, e: 'Pelo peito, a corrente atravessa o coração.' },
      { t: 'mc', p: 'Com que objeto se pode afastar um fio de uma vítima?', o: ['Cabo de vassoura de madeira seca', 'Barra de ferro', 'As mãos molhadas', 'Um guarda-chuva de metal'], c: 0, e: 'Material seco e isolante, estando em piso seco.' }
    ],
    'ele-2-2': [
      { t: 'mc', p: 'Com que frequência se faz a reciclagem da NR-10?', o: ['A cada 2 anos', 'A cada 10 anos', 'Nunca', 'Todo mês'], c: 0, e: 'E também quando muda a função ou após acidente.' },
      { t: 'vf', p: 'Basta desligar o disjuntor para considerar o circuito desenergizado.', c: false, e: 'É preciso impedir a religação e medir a ausência de tensão.' }
    ],
    'ele-2-3': [
      { t: 'mc', p: 'Qual a cor do condutor de proteção (terra)?', o: ['Verde-amarelo ou verde', 'Azul-claro', 'Vermelho', 'Preto'], c: 0, e: 'Azul-claro é o neutro.' },
      { t: 'vf', p: 'É aceitável cortar o pino de terra do plugue para ele caber na tomada.', c: false, e: 'Isso anula a proteção contra choque.' }
    ],
    'ele-3-1': [
      { t: 'mc', p: 'Qual a seção mínima para circuitos de iluminação?', o: ['1,5 mm²', '2,5 mm²', '0,75 mm²', '6 mm²'], c: 0, e: 'Para tomadas, 2,5 mm².' },
      { t: 'vf', p: 'Pela cor do fio é sempre possível saber se ele é fase, sem medir.', c: false, e: 'Cores podem estar trocadas: meça sempre.' }
    ],
    'ele-3-2': [
      { t: 'mc', p: 'Para medir corrente com o multímetro, ele é ligado…', o: ['em série', 'em paralelo', 'desligado', 'na terra'], c: 0, e: 'A corrente precisa passar pelo aparelho.' },
      { t: 'lacuna', frase: 'Para testar continuidade, o circuito deve estar ___.', o: ['desligado', 'ligado', 'em curto', 'em 220 V'], c: 0, e: 'Medidas de resistência são feitas sem tensão.' }
    ],
    'ele-3-3': [
      { t: 'mc', p: 'Por que o mau contato é perigoso?', o: ['Esquenta e pode causar incêndio', 'Deixa a luz mais forte', 'Reduz a conta', 'Não é perigoso'], c: 0, e: 'Resistência alta no ponto de contato gera calor.' },
      { t: 'vf', p: 'Conectores de mola mantêm o aperto da conexão.', c: true, e: 'Por isso são muito usados hoje.' }
    ],
    'ele-4-1': [
      { t: 'mc', p: 'Em série, como fica a tensão sobre as lâmpadas?', o: ['Se divide entre elas', 'Cada uma recebe a total', 'Dobra', 'Zera'], c: 0, e: 'Em paralelo é que cada uma recebe a total.' },
      { t: 'vf', p: 'Ligar vários aparelhos fortes num mesmo benjamim pode sobrecarregar o circuito.', c: true, e: 'Em paralelo, as correntes se somam.' }
    ],
    'ele-4-2': [
      { t: 'mc', p: 'Qual parte do disjuntor atua num curto-circuito?', o: ['A magnética', 'A térmica', 'O DR', 'A etiqueta'], c: 0, e: 'A térmica atua nas sobrecargas, com algum atraso.' },
      { t: 'mc', p: 'Por onde a energia passa antes de chegar ao quadro?', o: ['Pelo medidor da distribuidora', 'Pela tomada', 'Pelo chuveiro', 'Pelo interruptor'], c: 0, e: 'Rua → medidor → quadro → circuitos.' }
    ],
    'ele-4-3': [
      { t: 'mc', p: 'Para acender uma luz de três lugares, usam-se…', o: ['dois paralelos e um intermediário', 'três interruptores simples', 'três paralelos', 'um DR'], c: 0, e: 'O intermediário (four-way) fica entre os paralelos.' },
      { t: 'vf', p: 'Se o interruptor cortar o neutro, o bocal fica sem tensão com a luz apagada.', c: false, e: 'O bocal continua ligado à fase: risco de choque.' }
    ],
    'ele-5-1': [
      { t: 'mc', p: 'Num quarto de 10 m², qual a iluminação mínima?', o: ['160 VA', '100 VA', '220 VA', '60 VA'], c: 0, e: '100 VA até 6 m² + 60 VA pelos 4 m² seguintes.' },
      { t: 'mc', p: 'Numa sala com 17 m de perímetro, quantas tomadas no mínimo?', o: ['4', '3', '2', '17'], c: 0, e: 'Uma a cada 5 m: 17 ÷ 5 = 3,4 → 4 (arredonda para cima).' }
    ],
    'ele-5-2': [
      { t: 'mc', p: 'Um forno de 4.400 W em 220 V puxa quanto?', o: ['20 A', '44 A', '2 A', '9.680 A'], c: 0, e: 'I = 4.400 ÷ 220.' },
      { t: 'vf', p: 'Um disjuntor de 32 A pode proteger um fio de 1,5 mm².', c: false, e: 'O 1,5 mm² aguenta cerca de 17,5 A: o fio esquentaria antes do disparo.' }
    ],
    'ele-5-3': [
      { t: 'mc', p: 'O que o diagrama unifilar mostra com pequenas marcas no traço?', o: ['Quais fios passam no eletroduto', 'A cor da parede', 'O preço do material', 'A tensão da rua'], c: 0, e: 'Fase, neutro, retorno e terra.' },
      { t: 'vf', p: 'O projeto elétrico deve ser guardado para futuras manutenções.', c: true, e: 'Ele diz o que cada disjuntor protege.' }
    ],
    'ele-6-1': [
      { t: 'mc', p: 'O que mantém o motor ligado depois de soltar o botão liga?', o: ['O contato de selo do contator', 'O relé térmico', 'O botão desliga', 'O fusível'], c: 0, e: 'É o circuito de retenção.' },
      { t: 'mc', p: 'Na partida direta, o motor puxa cerca de…', o: ['6 a 8 vezes a corrente nominal', 'metade da nominal', 'a corrente nominal', '100 vezes a nominal'], c: 0, e: 'Por isso existem partidas suaves.' }
    ],
    'ele-6-2': [
      { t: 'mc', p: 'O que é o anti-ilhamento?', o: ['O inversor desliga quando a rede cai', 'Um tipo de painel', 'Uma bateria', 'Um imposto'], c: 0, e: 'Protege quem trabalha na rede.' },
      { t: 'vf', p: 'O lado CC dos painéis fica sem tensão quando se desliga o disjuntor da casa.', c: false, e: 'Havendo luz, os painéis geram tensão.' }
    ],
    'ele-6-3': [
      { t: 'mc', p: 'Quem registra os técnicos em eletrotécnica?', o: ['O CFT/CRT', 'O CRM', 'A OAB', 'O Detran'], c: 0, e: 'Engenheiros são registrados no CREA.' },
      { t: 'vf', p: 'Reapertar conexões e testar o DR fazem parte da manutenção preventiva.', c: true, e: 'Evitam mau contato e garantem a proteção.' }
    ]
  });

  Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
    'ele-1-1': { apos: 0, p: 'A corrente elétrica é medida em…', o: ['ampères', 'volts'], c: 0, e: 'Volt é a unidade de tensão.' },
    'ele-1-2': { apos: 0, p: '2.200 W em 220 V puxam…', o: ['10 A', '22 A'], c: 0, e: 'I = P ÷ V.' },
    'ele-1-3': { apos: 0, p: 'A tomada de casa fornece corrente…', o: ['alternada', 'contínua'], c: 0, e: '60 Hz no Brasil.' },
    'ele-2-1': { apos: 0, p: 'O que fere no choque é a…', o: ['corrente', 'cor do fio'], c: 0, e: 'A corrente que atravessa o corpo.' },
    'ele-2-2': { apos: 0, p: 'O curso básico da NR-10 tem…', o: ['40 horas', '4 horas'], c: 0, e: 'Com reciclagem a cada 2 anos.' },
    'ele-2-3': { apos: 0, p: 'Quem protege as pessoas contra choque por fuga?', o: ['o DR', 'o disjuntor comum'], c: 0, e: 'O disjuntor protege os fios.' },
    'ele-3-1': { apos: 0, p: 'Mínimo para circuitos de tomadas:', o: ['2,5 mm²', '1,5 mm²'], c: 0, e: '1,5 mm² é para iluminação.' },
    'ele-3-2': { apos: 0, p: 'Tensão se mede…', o: ['em paralelo', 'em série'], c: 0, e: 'Uma ponteira em cada ponto.' },
    'ele-3-3': { apos: 0, p: 'Emendas ficam…', o: ['dentro de caixas', 'no meio do eletroduto'], c: 0, e: 'Acessíveis para manutenção.' },
    'ele-4-1': { apos: 0, p: 'As tomadas da casa estão em…', o: ['paralelo', 'série'], c: 0, e: 'Cada uma recebe a tensão total.' },
    'ele-4-2': { apos: 0, p: 'Cada circuito do quadro tem…', o: ['seu próprio disjuntor', 'o mesmo disjuntor'], c: 0, e: 'E uma etiqueta.' },
    'ele-4-3': { apos: 1, p: 'O interruptor corta…', o: ['a fase', 'o neutro'], c: 0, e: 'Assim o bocal fica sem tensão.' },
    'ele-5-1': { apos: 0, p: 'Até 6 m², a iluminação mínima é…', o: ['100 VA', '60 VA'], c: 0, e: 'Depois, +60 VA a cada 4 m².' },
    'ele-5-2': { apos: 0, p: 'Se o disjuntor desarma sempre, você…', o: ['investiga a causa', 'troca por um maior'], c: 0, e: 'Um maior deixa o fio sem proteção.' },
    'ele-5-3': { apos: 0, p: 'Cada fio desenhado separado é o diagrama…', o: ['multifilar', 'unifilar'], c: 0, e: 'No unifilar, um traço com marcas.' },
    'ele-6-1': { apos: 0, p: 'O relé térmico protege contra…', o: ['sobrecarga', 'falta de luz'], c: 0, e: 'Corrente alta por tempo demais.' },
    'ele-6-2': { apos: 0, p: 'Os painéis geram corrente…', o: ['contínua', 'alternada'], c: 0, e: 'O inversor converte em alternada.' },
    'ele-6-3': { apos: 0, p: 'Se o DR desarma, o defeito provável é…', o: ['fuga de corrente', 'sobrecarga'], c: 0, e: 'Sobrecarga desarma o disjuntor.' }
  });

  Object.assign(window.JOGOS = window.JOGOS || {}, {
    'ele-1-1': { t: 'grupos', p: 'Condutor ou isolante?', grupos: ['Condutor', 'Isolante'], itens: [
      ['Cobre', 0], ['Borracha', 1], ['Alumínio', 0], ['PVC', 1], ['Vidro', 1], ['Ferro', 0], ['Madeira seca', 1], ['Água com sal', 0, 'Os sais dissolvidos conduzem: por isso a água é perigosa.']] },
    'ele-1-2': { t: 'erro', p: 'Ache o número errado', frases: [
      { f: 'Um aparelho de 2.200 W em 220 V puxa 22 A', e: 9, c: '10', x: 'I = 2.200 ÷ 220 = 10 A.' },
      { f: 'Uma lâmpada de 10 W acesa 100 horas gasta 10 kWh', e: 9, c: '1', x: '10 W × 100 h = 1.000 Wh = 1 kWh.' },
      { f: 'Um chuveiro de 5.500 W em 220 V puxa 55 A', e: 9, c: '25', x: '5.500 ÷ 220 = 25 A.' }] },
    'ele-1-3': { t: 'grupos', p: 'Corrente contínua ou alternada?', grupos: ['Contínua (CC)', 'Alternada (CA)'], itens: [
      ['Pilha', 0], ['Tomada de casa', 1], ['Bateria do carro', 0], ['Rede da rua', 1], ['Painel solar', 0], ['Saída do inversor solar', 1], ['Saída do carregador de celular', 0], ['Entrada do transformador', 1]] },
    'ele-2-1': { t: 'erro', p: 'Ache a palavra errada no procedimento', frases: [
      { f: 'Toque na vítima antes de cortar a energia', e: 3, c: 'depois', x: 'Quem toca na vítima também leva o choque.' },
      { f: 'Afaste o fio com uma barra de ferro', e: 7, c: 'madeira seca', x: 'Use material seco e isolante.' },
      { f: 'Pele molhada torna o choque menos perigoso', e: 5, c: 'mais', x: 'A água reduz a resistência da pele.' }] },
    'ele-2-2': { t: 'grupos', p: 'É um EPI ou um passo da desenergização?', grupos: ['EPI', 'Passo da desenergização'], itens: [
      ['Luvas isolantes', 0], ['Seccionar o circuito', 1], ['Capacete', 0], ['Cadeado e etiqueta', 1], ['Óculos de proteção', 0], ['Constatar ausência de tensão', 1], ['Vestimenta antichama', 0], ['Aterramento temporário', 1]] },
    'ele-2-3': { t: 'grupos', p: 'Quem protege contra o quê?', grupos: ['Disjuntor', 'DR'], itens: [
      ['Curto-circuito', 0], ['Choque por fuga de corrente', 1], ['Sobrecarga no fio', 0], ['Pessoa tocando a fase no banheiro', 1], ['Aparelhos demais no circuito', 0], ['Fuga por umidade', 1]] },
    'ele-3-1': { t: 'erro', p: 'Ache a cor errada', frases: [
      { f: 'O neutro deve ser verde-amarelo', e: 4, c: 'azul-claro', x: 'Verde-amarelo é o condutor de proteção.' },
      { f: 'O fio terra pode ser azul-claro', e: 5, c: 'verde-amarelo', x: 'Azul-claro é reservado ao neutro.' },
      { f: 'Tomadas pedem no mínimo 1,5 mm²', e: 4, c: '2,5', x: '1,5 mm² é o mínimo para iluminação.' }] },
    'ele-3-2': { t: 'grupos', p: 'Como se mede?', grupos: ['Em paralelo', 'Em série', 'Desligado'], itens: [
      ['Tensão da tomada', 0], ['Corrente com multímetro', 1], ['Resistência', 2], ['Tensão na lâmpada', 0], ['Continuidade do fio', 2], ['Corrente do circuito (cortando o fio)', 1]] },
    'ele-3-3': { t: 'erro', p: 'Ache o erro na emenda', frases: [
      { f: 'Faça a emenda dentro do eletroduto', e: 5, c: 'da caixa', x: 'Emendas só dentro de caixas.' },
      { f: 'Ao desencapar, pode ferir o cobre', e: 2, c: 'não pode', x: 'Ferir o cobre cria ponto de aquecimento.' },
      { f: 'Cabo flexível no borne dispensa terminal', e: 4, c: 'pede', x: 'O terminal mantém os fios finos juntos.' }] },
    'ele-4-1': { t: 'grupos', p: 'Série ou paralelo?', grupos: ['Série', 'Paralelo'], itens: [
      ['Uma queima, todas apagam', 0], ['Tomadas de casa', 1], ['Mesma corrente em todos', 0], ['Mesma tensão em todos', 1], ['Pisca-pisca antigo', 0], ['Cada aparelho independente', 1], ['A tensão se divide', 0], ['As correntes se somam', 1]] },
    'ele-4-2': { t: 'grupos', p: 'Qual curva de disjuntor?', grupos: ['Curva B', 'Curva C'], itens: [
      ['Iluminação', 0], ['Motor de bomba', 1], ['Chuveiro', 0], ['Compressor', 1], ['Forno elétrico', 0], ['Esteira industrial', 1]] },
    'ele-4-3': { t: 'memoria', p: 'Junte cada termo ao significado', pares: [['Retorno', 'Interruptor → lâmpada'], ['Three-way', 'Dois pontos de comando'], ['Four-way', 'Intermediário'], ['20 A', 'Pino de 4,8 mm']] },
    'ele-5-1': { t: 'erro', p: 'Ache o número errado', frases: [
      { f: 'Na cozinha, uma tomada a cada 5 m de perímetro', e: 6, c: '3,5', x: '5 m é a regra de salas e quartos.' },
      { f: 'Até 6 m², a iluminação mínima é 60 VA', e: 7, c: '100', x: '100 VA nos primeiros 6 m²; depois +60 VA a cada 4 m².' },
      { f: 'Aparelhos acima de 20 A pedem circuito exclusivo', e: 3, c: '10', x: 'Acima de 10 A, circuito próprio.' }] },
    'ele-5-2': { t: 'grupos', p: 'Esta combinação está segura?', grupos: ['Segura', 'Perigosa'], itens: [
      ['Fio 2,5 mm² com disjuntor 20 A', 0], ['Fio 1,5 mm² com disjuntor 32 A', 1], ['Fio 4 mm² com disjuntor 32 A', 0], ['Fio 2,5 mm² com disjuntor 40 A', 1], ['Fio 1,5 mm² com disjuntor 10 A', 0], ['Trocar o disjuntor por um maior "porque desarma"', 1]] },
    'ele-5-3': { t: 'memoria', p: 'Junte cada peça do projeto à função', pares: [['Planta baixa', 'Base do desenho'], ['Unifilar', 'Um traço por eletroduto'], ['Multifilar', 'Cada fio desenhado'], ['Quadro de cargas', 'Tabela dos circuitos']] },
    'ele-6-1': { t: 'memoria', p: 'Junte cada peça à função', pares: [['Contator', 'Chave por bobina'], ['Selo', 'Mantém ligado'], ['Relé térmico', 'Sobrecarga'], ['Inversor', 'Controla a velocidade']] },
    'ele-6-2': { t: 'grupos', p: 'Sistema on-grid ou off-grid?', grupos: ['On-grid', 'Off-grid'], itens: [
      ['Sobra vira crédito', 0], ['Usa baterias', 1], ['Medidor bidirecional', 0], ['Sítio sem rede elétrica', 1], ['Desliga se a rede cair', 0], ['Funciona sem a distribuidora', 1]] },
    'ele-6-3': { t: 'grupos', p: 'Qual é o defeito?', grupos: ['Curto-circuito', 'Sobrecarga', 'Mau contato'], itens: [
      ['Disjuntor desarma na hora', 0], ['Desarma após muitos aparelhos ligados', 1], ['Tomada escurecida', 2], ['Fase encostou no neutro', 0], ['Benjamim com quatro aparelhos fortes', 1], ['Luz piscando', 2], ['Cheiro de queimado na caixa', 2]] }
  });
})();
