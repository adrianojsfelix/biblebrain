/* Aulas ilustradas de Física: unidades 5 a 7 (calor e termodinâmica, eletricidade e magnetismo, física moderna). */
Object.assign(window.FIG = window.FIG || {}, {
  'escalas-temp': `<svg viewBox="0 0 400 225" role="img" aria-label="As três escalas de temperatura: a água ferve a 100 graus Celsius, 212 Fahrenheit e 373 kelvin; congela a 0, 32 e 273; o zero absoluto é menos 273 Celsius e 0 kelvin">
    <g transform="translate(34 0)"><g><rect x="96" y="20" width="22" height="170" rx="11" class="so" stroke="var(--ink)" stroke-width="2"/><rect x="200" y="20" width="22" height="170" rx="11" class="so" stroke="var(--ink)" stroke-width="2"/><rect x="304" y="20" width="22" height="170" rx="11" class="so" stroke="var(--ink)" stroke-width="2"/></g>
    </g><path d="M20 40H390M20 100H390M20 176H390" class="sm"/><g transform="translate(34 0)">
    <text x="107" y="214" text-anchor="middle" class="c">°C</text><text x="211" y="214" text-anchor="middle" class="c">°F</text><text x="315" y="214" text-anchor="middle" class="c">K</text>
    <g font-size="13" font-weight="800"><text x="128" y="36">100</text><text x="232" y="36">212</text><text x="336" y="36">373</text>
    <text x="128" y="96">0</text><text x="232" y="96">32</text><text x="336" y="96">273</text>
    <text x="128" y="172">−273</text><text x="232" y="172">−460</text><text x="336" y="172">0</text></g></g>
    <text x="20" y="34" class="m" font-size="11">água ferve</text><text x="20" y="94" class="m" font-size="11">água congela</text><text x="20" y="170" class="m" font-size="11">zero absoluto</text></svg>`,
  'agitacao': `<svg viewBox="0 0 400 200" role="img" aria-label="Temperatura é agitação das partículas: no corpo frio elas vibram pouco, no quente vibram muito; o calor passa do quente para o frio">
    <rect x="14" y="30" width="150" height="120" rx="14" fill="#3b82f6" opacity=".15" stroke="#3b82f6" stroke-width="2"/>
    <rect x="236" y="30" width="150" height="120" rx="14" fill="#e5484d" opacity=".15" stroke="#e5484d" stroke-width="2"/>
    <g fill="#3b82f6"><circle cx="50" cy="70" r="7"/><circle cx="80" cy="70" r="7"/><circle cx="110" cy="70" r="7"/><circle cx="50" cy="104" r="7"/><circle cx="80" cy="104" r="7"/><circle cx="110" cy="104" r="7"/><circle cx="140" cy="88" r="7"/></g>
    <g fill="#e5484d"><circle cx="262" cy="56" r="7"/><circle cx="310" cy="78" r="7"/><circle cx="356" cy="58" r="7"/><circle cx="280" cy="120" r="7"/><circle cx="340" cy="118" r="7"/><circle cx="300" cy="96" r="7"/></g>
    <path d="M250 50l-6-6M318 86l8 8M366 52l8-6M270 128l-8 8M350 126l8 6M292 92l-8 0" stroke="#e5484d" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M228 90h-56m8-7-8 7 8 7" class="s" stroke-width="3"/><text x="200" y="80" text-anchor="middle" class="c">calor</text>
    <text x="89" y="174" text-anchor="middle">frio: vibram pouco</text><text x="311" y="174" text-anchor="middle">quente: vibram muito</text>
    <text x="200" y="196" text-anchor="middle" class="m">até o equilíbrio térmico</text></svg>`,
  'tres-formas': `<svg viewBox="0 0 400 215" role="img" aria-label="As três formas de propagação do calor numa panela no fogão: condução pela colher, convecção na água que circula, radiação que se sente ao lado da chama">
    <path d="M120 80h160v90a10 10 0 0 1-10 10H130a10 10 0 0 1-10-10z" class="so" stroke="var(--ink)" stroke-width="3"/>
    <path d="M124 100h152v66a10 10 0 0 1-10 10H134a10 10 0 0 1-10-10z" class="agua" opacity=".55"/>
    <path d="M160 160q-20-20 0-46M160 114q20 20 0 46M240 160q-20-20 0-46M240 114q20 20 0 46" class="sa" stroke-width="2.5"/>
    <path d="M256 70L330 20" stroke="#c98a5a" stroke-width="6" stroke-linecap="round"/><path d="M296 44l20-14" stroke="var(--bad)" stroke-width="6" stroke-linecap="round"/>
    <path d="M150 196q8-20 16 0 8-26 16 0 8-18 16 0 8-24 16 0 8-20 16 0 8-22 16 0" fill="var(--fire)"/>
    <path d="M70 160q10-6 0-12t0-12M50 166q10-6 0-12t0-12" class="s" stroke="var(--fire)"/><path d="M96 180l-14-10" class="sm"/>
    <text x="388" y="62" text-anchor="end" class="c">condução</text><text x="388" y="78" text-anchor="end" class="m">pela colher</text>
    <text x="200" y="66" text-anchor="middle" class="c">convecção</text>
    <text x="54" y="120" text-anchor="middle" class="c">radiação</text><text x="54" y="204" text-anchor="middle" class="m">calor ao lado</text></svg>`,
  'lago': `<svg viewBox="0 0 400 210" role="img" aria-label="Um lago no inverno: o gelo, menos denso, flutua por cima a 0 grau; no fundo fica a água mais densa, a 4 graus, e os peixes sobrevivem">
    <path d="M10 60h380v120a20 20 0 0 1-20 20H30a20 20 0 0 1-20-20z" class="agua" opacity=".35"/>
    <path d="M10 140h380v40a20 20 0 0 1-20 20H30a20 20 0 0 1-20-20z" fill="#2f7fb8" opacity=".55"/>
    <rect x="10" y="46" width="380" height="24" rx="4" fill="#dff1ff" stroke="#9cc9e8" stroke-width="2"/>
    <path d="M150 168q20-14 40 0-20 14-40 0zM190 168l12-8v16z" class="ouro"/>
    <text x="200" y="40" text-anchor="middle" class="m">ar: −10 °C</text>
    <text x="370" y="64" text-anchor="end" font-size="12" style="fill:#1d4a6a">gelo 0 °C</text>
    <text x="370" y="104" text-anchor="end" class="m">água entre 0 e 4 °C</text>
    <text x="370" y="176" text-anchor="end" font-size="12" style="fill:#fff">fundo: 4 °C, mais densa</text></svg>`,
  'maquina-termica': `<svg viewBox="0 0 400 215" role="img" aria-label="Máquina térmica: recebe calor da fonte quente, transforma parte em trabalho e sempre rejeita o resto para a fonte fria">
    <rect x="120" y="10" width="160" height="40" rx="12" fill="#e5484d"/><text x="200" y="36" text-anchor="middle" class="w">fonte quente</text>
    <rect x="120" y="164" width="160" height="40" rx="12" fill="#3b82f6"/><text x="200" y="190" text-anchor="middle" class="w">fonte fria</text>
    <circle cx="200" cy="107" r="34" class="a3" stroke="var(--c)" stroke-width="3"/><text x="200" y="112" text-anchor="middle" class="c">motor</text>
    <path d="M200 50v20" stroke="#e5484d" stroke-width="12"/><path d="M192 66l8 8 8-8" stroke="#e5484d" stroke-width="3" fill="none"/>
    <path d="M200 141v20" stroke="#3b82f6" stroke-width="6"/>
    <path d="M234 107h80" class="sa" stroke-width="8"/><path d="M306 97l12 10-12 10" class="sa" stroke-width="3"/>
    <text x="330" y="100" class="c">trabalho</text><text x="214" y="66" class="m">Q quente</text><text x="214" y="156" class="m">Q frio (nunca zero)</text>
    <text x="60" y="112" text-anchor="middle" class="m">rendimento</text><text x="60" y="128" text-anchor="middle" class="m">sempre &lt; 100%</text></svg>`,
  'entropia': `<svg viewBox="0 0 400 200" role="img" aria-label="Entropia: a ordem vira desordem espontaneamente, como o ovo que quebra; o caminho de volta não acontece sozinho">
    <ellipse cx="80" cy="90" rx="34" ry="44" class="bg" stroke="var(--ink)" stroke-width="2.5"/>
    <path d="M134 90h120" class="s" stroke-width="3"/><path d="M244 80l12 10-12 10" class="s" stroke-width="3"/>
    <path d="M194 66h-40m8-6-8 6 8 6" class="sm"/><path d="M150 52l48 28M198 52l-48 28" stroke="var(--bad)" stroke-width="3"/>
    <path d="M280 130q40-16 90 0q-40 16-90 0z" class="ouro" opacity=".85"/><path d="M290 126q-6-26 14-30l-6 14 14 2-4 16zM350 124q10-24-8-34l2 16-12 2 6 18z" class="bg" stroke="var(--ink)" stroke-width="2"/>
    <text x="80" y="160" text-anchor="middle">ordem</text><text x="325" y="160" text-anchor="middle">desordem</text>
    <text x="200" y="40" text-anchor="middle" class="m">não acontece sozinho</text>
    <text x="200" y="190" text-anchor="middle" class="c">a entropia de um sistema isolado tende a aumentar</text></svg>`,
  'cargas': `<svg viewBox="0 0 400 200" role="img" aria-label="Cargas iguais se repelem e cargas opostas se atraem">
    <g font-size="22" font-weight="900" text-anchor="middle">
    <circle cx="80" cy="50" r="20" class="bad"/><text x="80" y="58" class="w">+</text><circle cx="160" cy="50" r="20" class="bad"/><text x="160" y="58" class="w">+</text>
    <circle cx="80" cy="110" r="20" fill="#3b82f6"/><text x="80" y="117" class="w">−</text><circle cx="160" cy="110" r="20" fill="#3b82f6"/><text x="160" y="117" class="w">−</text>
    <circle cx="260" cy="80" r="20" class="bad"/><text x="260" y="88" class="w">+</text><circle cx="330" cy="80" r="20" fill="#3b82f6"/><text x="330" y="87" class="w">−</text></g>
    <path d="M56 50H30m8-6-8 6 8 6M184 50h26m-8-6 8 6-8 6M56 110H30m8-6-8 6 8 6M184 110h26m-8-6 8 6-8 6" class="s"/>
    <path d="M214 80h20m-8-6 8 6-8 6M376 80h-20m8-6-8 6 8 6" class="s"/>
    <text x="120" y="160" text-anchor="middle" class="c">iguais se repelem</text><text x="295" y="160" text-anchor="middle" class="c">opostas se atraem</text>
    <text x="200" y="190" text-anchor="middle" class="m">no balão esfregado, elétrons passam do cabelo para a borracha</text></svg>`,
  'circuito-agua': `<svg viewBox="0 0 400 215" role="img" aria-label="Analogia com a água: a tensão é como o desnível que empurra, a corrente como o fluxo de água, a resistência como um cano estreito">
    <rect x="10" y="20" width="90" height="60" rx="6" class="agua" opacity=".8"/><path d="M100 70h50q20 0 20 20v80h220" stroke="#5aa9e6" stroke-width="16" fill="none"/>
    <path d="M250 170h50" stroke="#2f7fb8" stroke-width="6"/>
    <path d="M140 104v40M134 136l6 8 6-8" class="s"/>
    <text x="55" y="104" text-anchor="middle" class="m">desnível</text>
    <g font-size="13"><text x="14" y="150" class="c">tensão (V)</text><text x="14" y="166" class="m">o "empurrão"</text>
    <text x="180" y="130" class="c">corrente (A)</text><text x="180" y="146" class="m">o fluxo de cargas</text>
    <text x="250" y="204" class="c">resistência (Ω)</text><text x="250" y="190" class="m">cano estreito</text></g></svg>`,
  'serie-paralelo': `<svg viewBox="0 0 400 220" role="img" aria-label="Circuito em série, um caminho só: se uma lâmpada queima, todas apagam. Em paralelo, cada lâmpada tem seu caminho, como nas casas">
    <g class="s" stroke-width="3"><path d="M30 60V160h160V60H30"/><path d="M220 60V160h160V60H220M300 60v100"/></g>
    <g><rect x="18" y="96" width="24" height="26" rx="3" class="bg" stroke="var(--ink)" stroke-width="2"/><path d="M24 104h12M30 98v12M24 116h12" class="s" stroke-width="2"/></g>
    <g><rect x="208" y="96" width="24" height="26" rx="3" class="bg" stroke="var(--ink)" stroke-width="2"/><path d="M214 104h12M220 98v12M214 116h12" class="s" stroke-width="2"/></g>
    <circle cx="90" cy="60" r="14" class="ouro"/><circle cx="150" cy="60" r="14" class="ouro"/>
    <circle cx="300" cy="110" r="14" class="ouro"/><circle cx="380" cy="110" r="14" class="ouro"/>
    <text x="110" y="30" text-anchor="middle" class="c">série</text><text x="300" y="30" text-anchor="middle" class="c">paralelo</text>
    <text x="110" y="190" text-anchor="middle" class="m">um caminho: queimou uma,</text><text x="110" y="206" text-anchor="middle" class="m">apagam todas</text>
    <text x="300" y="190" text-anchor="middle" class="m">cada uma com seu caminho:</text><text x="300" y="206" text-anchor="middle" class="m">assim são as casas</text></svg>`,
  'ohm': `<svg viewBox="0 0 400 200" role="img" aria-label="A lei de Ohm, U igual a R vezes i, e a potência, P igual a U vezes i, com o exemplo de um chuveiro de 220 volts e 20 ampères, 4.400 watts">
    <path d="M40 160L120 30l80 130z" class="a3" stroke="var(--c)" stroke-width="3"/><path d="M68 112h104M120 112v48" class="sa" stroke-width="3"/>
    <text x="120" y="92" text-anchor="middle" class="g c">U</text><text x="94" y="146" text-anchor="middle" class="g c">R</text><text x="146" y="146" text-anchor="middle" class="g c">i</text>
    <text x="120" y="190" text-anchor="middle">U = R · i</text>
    <rect x="234" y="30" width="150" height="130" rx="14" class="so" stroke="var(--line)" stroke-width="2"/>
    <text x="309" y="56" text-anchor="middle" class="m">chuveiro</text><text x="309" y="84" text-anchor="middle">220 V × 20 A</text><text x="309" y="114" text-anchor="middle" class="c g">= 4.400 W</text><text x="309" y="142" text-anchor="middle" class="m">P = U · i</text>
    <text x="309" y="190" text-anchor="middle" class="m">cubra a letra que quer achar</text></svg>`,
  'ima': `<svg viewBox="0 0 400 210" role="img" aria-label="Um ímã tem polo norte e sul com linhas de campo; quebrado ao meio, vira dois ímãs completos">
    <g class="sm"><path d="M60 90Q120 20 180 90M60 90Q120 -10 180 90M60 110Q120 180 180 110M60 110Q120 210 180 110"/></g>
    <rect x="60" y="86" width="60" height="28" fill="#e5484d"/><rect x="120" y="86" width="60" height="28" fill="#3b82f6"/>
    <text x="90" y="105" text-anchor="middle" class="w">N</text><text x="150" y="105" text-anchor="middle" class="w">S</text>
    <path d="M196 100h30m-8-7 8 7-8 7" class="s"/>
    <rect x="240" y="60" width="30" height="24" fill="#e5484d"/><rect x="270" y="60" width="30" height="24" fill="#3b82f6"/>
    <rect x="320" y="116" width="30" height="24" fill="#e5484d"/><rect x="350" y="116" width="30" height="24" fill="#3b82f6"/>
    <g font-size="12" font-weight="900" text-anchor="middle" fill="#fff"><text class="w" x="255" y="77">N</text><text class="w" x="285" y="77">S</text><text class="w" x="335" y="133">N</text><text class="w" x="365" y="133">S</text></g>
    <text x="120" y="200" text-anchor="middle" class="m">linhas de campo do N ao S</text><text x="310" y="180" text-anchor="middle" class="c">dois ímãs completos</text></svg>`,
  'inducao': `<svg viewBox="0 0 400 200" role="img" aria-label="Indução eletromagnética: um ímã em movimento dentro de uma bobina gera corrente e acende a lâmpada; parado, não gera nada">
    <g class="sa" stroke-width="5" fill="none"><ellipse cx="190" cy="100" rx="12" ry="40"/><ellipse cx="214" cy="100" rx="12" ry="40"/><ellipse cx="238" cy="100" rx="12" ry="40"/><ellipse cx="262" cy="100" rx="12" ry="40"/></g>
    <rect x="70" y="86" width="40" height="28" fill="#e5484d"/><rect x="110" y="86" width="40" height="28" fill="#3b82f6"/>
    <text x="90" y="105" text-anchor="middle" class="w">N</text><text x="130" y="105" text-anchor="middle" class="w">S</text>
    <path d="M60 70h60m-8-6 8 6-8 6M60 70h-0" class="s" stroke-width="3"/><path d="M48 70h20" class="s" stroke-width="3"/><text x="90" y="56" text-anchor="middle" class="m">movimento</text>
    <path d="M190 140v40h150v-60M262 60V30h78v40" class="s" stroke-width="2.5"/>
    <circle cx="340" cy="96" r="20" class="ouro"/><path d="M328 70l-8-10M352 70l8-10M366 96h12" stroke="var(--gold)" stroke-width="3" stroke-linecap="round"/>
    <text x="200" y="196" text-anchor="middle" class="c">campo que varia gera corrente (Faraday, 1831)</text></svg>`,
  'relogio-luz': `<svg viewBox="0 0 400 210" role="img" aria-label="Relógio de luz: parado, a luz sobe e desce em linha reta; em movimento, percorre uma diagonal mais longa, então cada tique demora mais: o tempo dilata">
    <path d="M40 40h50M40 160h50" class="s" stroke-width="5"/><path d="M65 156V44" stroke="var(--gold)" stroke-width="3"/><path d="M59 52l6-8 6 8" stroke="var(--gold)" stroke-width="3" fill="none"/>
    <text x="65" y="190" text-anchor="middle" class="m">parado</text>
    <g opacity=".35"><path d="M150 40h50M150 160h50" class="s" stroke-width="5"/></g>
    <path d="M220 40h50M220 160h50" class="s" stroke-width="5" opacity=".6"/><path d="M300 40h50M300 160h50" class="s" stroke-width="5"/>
    <path d="M175 156L245 44L325 156" stroke="var(--gold)" stroke-width="3" fill="none"/>
    <path d="M160 190h180m-8-6 8 6-8 6" class="sa"/><text x="250" y="180" text-anchor="middle" class="m">em movimento</text>
    <text x="250" y="24" text-anchor="middle" class="c">caminho mais longo: tique mais lento</text></svg>`,
  'espaco-tempo': `<svg viewBox="0 0 400 210" role="img" aria-label="Relatividade geral: a massa curva o espaço-tempo como uma bola pesada afunda um lençol, e os corpos menores seguem essa curva">
    <g class="ln" stroke-width="1.6">
    <path d="M20 60q90 0 140 30t40 60 40-60 140-30"/><path d="M20 90q100 0 150 20t30 44 30-44 150-20"/><path d="M20 120q110 0 160 10t20 26 20-26 160-10"/>
    <path d="M20 150q120 0 170 2t10 8 10-8 170-2"/>
    <path d="M60 40q20 60 40 100M120 40q20 70 50 116M200 40v120M280 40q-20 70-50 116M340 40q-20 60-40 100"/></g>
    <circle cx="200" cy="138" r="24" class="ouro"/>
    <ellipse cx="200" cy="112" rx="120" ry="30" class="sa" stroke-dasharray="6 5"/><circle cx="318" cy="118" r="8" class="agua"/>
    <text x="200" y="196" text-anchor="middle" class="c">a gravidade é a curvatura do espaço-tempo</text></svg>`,
  'fotoeletrico': `<svg viewBox="0 0 400 210" role="img" aria-label="Efeito fotoelétrico: luz vermelha, mesmo forte, não arranca elétrons de um metal; luz azul ou ultravioleta, mesmo fraca, arranca, porque cada fóton tem mais energia">
    <rect x="20" y="140" width="160" height="26" rx="4" class="mu"/><rect x="220" y="140" width="160" height="26" rx="4" class="mu"/>
    <path d="M50 30l30 100M80 30l30 100M110 30l30 100" stroke="#e5484d" stroke-width="3" stroke-dasharray="8 4"/>
    <path d="M270 30l30 100" stroke="#7b4bd6" stroke-width="3" stroke-dasharray="3 3"/>
    <circle cx="330" cy="104" r="6" fill="#3b82f6"/><path d="M306 134l20-24" class="s"/><path d="M336 98l24-26m-10 0 10 0 0 10" class="s"/>
    <text x="100" y="190" text-anchor="middle">vermelha forte</text><text x="100" y="206" text-anchor="middle" class="m">nenhum elétron</text>
    <text x="300" y="190" text-anchor="middle">azul fraca</text><text x="300" y="206" text-anchor="middle" class="c">elétron arrancado</text>
    <text x="370" y="56" text-anchor="end" class="m">elétron</text></svg>`,
  'dupla-fenda': `<svg viewBox="0 0 400 200" role="img" aria-label="Experimento da dupla fenda: elétrons enviados um a um passam por duas fendas e formam faixas de interferência, como ondas">
    <circle cx="30" cy="100" r="10" class="a"/>
    <g class="sa" stroke-width="2" fill="none" opacity=".7"><path d="M60 70q14 30 0 60M80 64q18 36 0 72M100 58q22 42 0 84"/></g>
    <path d="M150 20v60M150 90v20M150 120v60" class="s" stroke-width="6"/>
    <g class="sa" stroke-width="1.6" fill="none" opacity=".6"><path d="M160 85q60 0 120-40M160 85q60 10 120 20M160 85q60 20 120 80M160 115q60-20 120-80M160 115q60-10 120-20M160 115q60 0 120 40"/></g>
    <g class="a"><rect x="330" y="20" width="16" height="14"/><rect x="330" y="50" width="16" height="22"/><rect x="330" y="88" width="16" height="26"/><rect x="330" y="128" width="16" height="22"/><rect x="330" y="166" width="16" height="14"/></g>
    <path d="M326 14v172" class="s" stroke-width="3"/>
    <text x="150" y="198" text-anchor="middle" class="m">duas fendas</text><text x="370" y="104" text-anchor="middle" class="m" transform="rotate(90 370 100)">faixas na tela</text></svg>`,
  'penetracao': `<svg viewBox="0 0 400 200" role="img" aria-label="Poder de penetração: a radiação alfa é barrada por uma folha de papel, a beta por alumínio e a gama só é atenuada por chumbo grosso">
    <rect x="170" y="20" width="8" height="150" class="bg" stroke="var(--ink)" stroke-width="1.5"/><rect x="230" y="20" width="16" height="150" class="mu"/><rect x="320" y="20" width="40" height="150" fill="#5b6385"/>
    <path d="M30 50h136" stroke="#e5484d" stroke-width="5"/><circle cx="30" cy="50" r="6" fill="#e5484d"/>
    <path d="M30 95h196" stroke="#3b82f6" stroke-width="4"/><circle cx="30" cy="95" r="6" fill="#3b82f6"/>
    <path d="M30 140h290" stroke="var(--gold)" stroke-width="3"/><path d="M360 140h30" stroke="var(--gold)" stroke-width="2" stroke-dasharray="4 4"/><circle cx="30" cy="140" r="6" class="ouro"/>
    <text x="40" y="40" class="m" font-size="11">alfa (núcleo de hélio)</text><text x="40" y="85" class="m">beta (elétrons)</text><text x="40" y="130" class="m">gama (onda)</text>
    <text x="174" y="190" text-anchor="middle" font-size="12">papel</text><text x="238" y="190" text-anchor="middle" font-size="12">alumínio</text><text x="340" y="190" text-anchor="middle" font-size="12">chumbo</text></svg>`,
  'meia-vida': `<svg viewBox="0 0 400 220" role="img" aria-label="Meia-vida do carbono-14: a cada 5.730 anos, a quantidade cai pela metade: 100, 50, 25, 12,5 por cento">
    <path d="M50 180H380M50 180V30" class="s"/>
    <rect x="70" y="40" width="50" height="140" rx="4" class="a"/><rect x="150" y="110" width="50" height="70" rx="4" class="a"/><rect x="230" y="145" width="50" height="35" rx="4" class="a"/><rect x="310" y="162" width="50" height="18" rx="4" class="a"/>
    <path d="M95 40Q170 100 255 145T335 162" class="sm"/>
    <g text-anchor="middle"><text x="95" y="34">100%</text><text x="175" y="104">50%</text><text x="255" y="139">25%</text><text x="335" y="156">12,5%</text>
    <text x="95" y="198" class="m">0</text><text x="175" y="198" class="m">5.730</text><text x="255" y="198" class="m">11.460</text><text x="335" y="198" class="m">17.190</text></g>
    <text x="215" y="216" text-anchor="middle" class="m">anos</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'fis-5-1': [
    { h: 'Temperatura e calor', fig: 'agitacao', leg: 'Duas palavras que não são sinônimas.',
      txt: '<p><b>Temperatura</b> mede o grau de <b>agitação das partículas</b>. <b>Calor</b> é a <b>energia térmica em trânsito</b>, que passa sempre <b>do corpo mais quente para o mais frio</b>, até o <b>equilíbrio térmico</b>.</p>',
      nota: ['exemplo', 'Um copo de água fervendo tem temperatura maior que uma piscina morna; mas a piscina guarda muito mais energia térmica.'] },
    { h: 'Três escalas', fig: 'escalas-temp', leg: 'Os mesmos pontos em três réguas.',
      txt: '<p><b>Celsius</b>: água congela a 0 e ferve a 100. <b>Fahrenheit</b>: 32 e 212. <b>Kelvin</b> começa no <b>zero absoluto</b>: 0 K = <b>−273,15 °C</b>, a temperatura mais baixa possível, em que a agitação é mínima.</p>' },
    { h: 'Convertendo',
      txt: '<p style="text-align:center;font-size:19px"><b>K = °C + 273</b><br><b>°F = 1,8 · °C + 32</b></p><p>Exemplos: 100 °C = <b>373 K</b>; 100 °C = 1,8 × 100 + 32 = <b>212 °F</b>; 37 °C (corpo humano) ≈ 98,6 °F.</p>',
      nota: ['lembre', 'Temperatura = agitação. Calor = energia em trânsito, do quente para o frio. 0 K = −273,15 °C. K = °C + 273; °F = 1,8·°C + 32.'] }
  ],
  'fis-5-2': [
    { h: 'Três caminhos do calor', fig: 'tres-formas', leg: 'As três formas numa mesma cozinha.',
      txt: '<ul><li><b>Condução</b>: pelo contato, de partícula em partícula (a colher que esquenta na panela).</li><li><b>Convecção</b>: pelo movimento de fluidos: o ar ou a água quente sobe e o frio desce. Por isso o ar-condicionado fica no alto: o ar frio desce.</li><li><b>Radiação</b>: por ondas eletromagnéticas, <b>sem precisar de meio</b>. É assim que o calor do <b>Sol</b> atravessa o vácuo e chega até nós.</li></ul>',
      nota: ['curiosidade', 'A garrafa térmica dificulta as três: vácuo entre as paredes (condução e convecção) e superfície espelhada (radiação).'] },
    { h: 'Dilatação',
      txt: '<p>Quase tudo se <b>dilata quando esquenta</b>: as partículas agitadas ocupam mais espaço. Por isso pontes e trilhos têm <b>juntas de dilatação</b>, aqueles vãos entre as partes.</p>' },
    { h: 'A água é especial', fig: 'lago', leg: 'Lagos congelam de cima para baixo.',
      txt: '<p>Entre 0 °C e 4 °C, a água se <b>contrai</b> ao esquentar e tem <b>densidade máxima a 4 °C</b>. O <b>gelo é menos denso</b> que a água líquida, por isso <b>flutua</b>, e os lagos congelam de cima para baixo: a vida continua no fundo.</p>',
      nota: ['lembre', 'Condução (contato), convecção (fluidos), radiação (ondas, até no vácuo). Juntas de dilatação. Gelo flutua; água mais densa a 4 °C.'] }
  ],
  'fis-5-3': [
    { h: 'Lei zero e primeira lei',
      txt: '<p><b>Lei zero</b>: dois corpos em equilíbrio térmico com um terceiro estão em equilíbrio entre si. É o que permite usar <b>termômetros</b>.</p><p><b>1ª lei</b>: a <b>energia se conserva</b>: <b>ΔU = Q − W</b> (a energia interna varia conforme o calor recebido menos o trabalho realizado).</p>' },
    { h: 'A segunda lei', fig: 'maquina-termica', leg: 'Sempre sobra calor que não vira trabalho.',
      txt: '<p><b>2ª lei</b>: nenhuma máquina térmica transforma <b>todo</b> o calor em trabalho. Uma máquina com rendimento de 100% é <b>impossível</b>. Um motor de carro aproveita cerca de 30%; o resto sai como calor.</p>' },
    { h: 'Entropia', fig: 'entropia', leg: 'A flecha do tempo.',
      txt: '<p>A <b>entropia</b> (grau de desordem) de um sistema isolado <b>tende a aumentar</b>. Um ovo quebrado não se "desquebra" sozinho; o café com leite não se separa.</p><p><b>3ª lei</b>: é <b>impossível chegar ao zero absoluto</b>. Essas leis nasceram com as <b>máquinas a vapor</b>, aperfeiçoadas por <b>James Watt</b> no século XVIII.</p>',
      nota: ['lembre', 'Lei zero: equilíbrio (termômetro). 1ª: conservação da energia. 2ª: entropia aumenta, rendimento < 100%. 3ª: zero absoluto inatingível.'] }
  ],
  'fis-6-1': [
    { h: 'Cargas elétricas', fig: 'cargas', leg: 'A regra mais simples do eletromagnetismo.',
      txt: '<p>Cargas <b>iguais se repelem</b> e <b>opostas se atraem</b>. Ao esfregar um balão no cabelo, elétrons passam de um para o outro: é a <b>eletrização por atrito</b>. O <b>raio</b> é uma enorme descarga elétrica entre nuvem e chão.</p><p>A carga se mede em <b>coulombs (C)</b>.</p>' },
    { h: 'Tensão, corrente, resistência', fig: 'circuito-agua', leg: 'Uma comparação que ajuda.',
      txt: '<ul><li><b>Corrente</b> é o fluxo de cargas, em <b>ampères (A)</b>.</li><li><b>Tensão</b> (ddp) é o "empurrão" que move as cargas, em <b>volts (V)</b>.</li><li><b>Resistência</b> é a dificuldade à passagem, em <b>ohms (Ω)</b>.</li></ul>' },
    { h: 'Condutores e isolantes',
      txt: '<p><b>Condutores</b>, como os metais (cobre, alumínio), deixam a corrente passar fácil: têm elétrons livres. <b>Isolantes</b>, como <b>borracha</b>, plástico e vidro, dificultam. Por isso os fios são de cobre por dentro e plástico por fora.</p>',
      nota: ['lembre', 'Ampère = corrente. Volt = tensão. Ohm = resistência. Coulomb = carga. Iguais se repelem; opostas se atraem.'] }
  ],
  'fis-6-2': [
    { h: 'A lei de Ohm', fig: 'ohm', leg: 'Duas fórmulas que resolvem quase tudo.',
      txt: '<p><b>Lei de Ohm</b>: <b>U = R · i</b> (tensão = resistência × corrente). Um resistor de 10 Ω com 2 A tem 20 V.</p><p>A <b>potência elétrica</b> é <b>P = U · i</b>: um aparelho de 220 V que puxa 5 A usa <b>1.100 W</b>.</p>' },
    { h: 'Série e paralelo', fig: 'serie-paralelo', leg: 'Um caminho ou vários.',
      txt: '<p>Num circuito em <b>série</b>, a corrente passa por um caminho só: se uma lâmpada queima, <b>todas apagam</b>. Em <b>paralelo</b>, cada aparelho tem seu caminho e recebe a mesma tensão. As instalações das casas são <b>em paralelo</b>.</p>' },
    { h: 'Segurança',
      txt: '<p>Um <b>curto-circuito</b> (ligação direta, sem resistência) faz a corrente disparar e esquentar os fios. O <b>disjuntor</b> (ou o fusível) <b>desliga o circuito quando a corrente passa do limite</b>, evitando incêndios.</p>',
      nota: ['lembre', 'U = R·i. P = U·i. Série: um caminho. Paralelo: vários (casas). Disjuntor corta corrente excessiva.'] }
  ],
  'fis-6-3': [
    { h: 'Ímãs', fig: 'ima', leg: 'Não existe ímã com um polo só.',
      txt: '<p>Todo ímã tem <b>polo norte e polo sul</b>; polos opostos se atraem. Se você <b>quebra um ímã ao meio</b>, ganha <b>dois ímãs completos</b>, cada um com norte e sul.</p><p>A Terra é um grande ímã, e a <b>bússola</b> se alinha ao seu campo.</p>' },
    { h: 'Eletricidade gera magnetismo',
      txt: '<p>Em <b>1820</b>, <b>Oersted</b> viu, numa aula, que uma <b>corrente elétrica desvia a agulha da bússola</b>: corrente gera campo magnético. É o princípio do eletroímã e dos motores elétricos.</p>' },
    { h: 'Magnetismo gera eletricidade', fig: 'inducao', leg: 'O princípio de todo gerador.',
      txt: '<p>Em <b>1831</b>, <b>Faraday</b> fez o inverso: um campo magnético que <b>varia</b> gera corrente. É a <b>indução</b>, base dos geradores das usinas.</p><p><b>Maxwell</b> uniu eletricidade e magnetismo em <b>quatro equações</b> e mostrou que a <b>luz é uma onda eletromagnética</b>.</p>',
      nota: ['lembre', 'Oersted (1820): corrente gera magnetismo. Faraday (1831): indução. Maxwell: as equações; a luz é eletromagnética.'] }
  ],
  'fis-7-1': [
    { h: 'O ano milagroso',
      txt: '<p>Em <b>1905</b>, um funcionário de 26 anos do escritório de patentes de Berna, <b>Albert Einstein</b>, publicou a <b>relatividade restrita</b>: a <b>velocidade da luz é a mesma para todos os observadores</b>, e nada com massa a alcança.</p>' },
    { h: 'O tempo dilata', fig: 'relogio-luz', leg: 'O experimento mental do relógio de luz.',
      txt: '<p>Consequências estranhas: o <b>tempo dilata</b> (um relógio em alta velocidade anda mais devagar) e <b>massa e energia são equivalentes</b>:</p><p style="text-align:center;font-size:22px"><b>E = m · c²</b></p><p>Como c² é enorme, uma quantidade minúscula de massa guarda uma energia gigantesca.</p>' },
    { h: 'A gravidade como curva', fig: 'espaco-tempo', leg: 'O lençol esticado.',
      txt: '<p>Em <b>1915</b>, a <b>relatividade geral</b>: a gravidade é a <b>curvatura do espaço-tempo</b> causada pela massa.</p><p>O <b>GPS</b> precisa corrigir os dois efeitos: os satélites andam rápido (o tempo atrasa) e estão longe da massa da Terra (o tempo adianta). Sem correção, erraria vários quilômetros por dia.</p>',
      nota: ['lembre', '1905: restrita, c é igual para todos, tempo dilata, E = mc². 1915: geral, gravidade = curvatura. O GPS depende das duas.'] }
  ],
  'fis-7-2': [
    { h: 'A energia em pacotes',
      txt: '<p>Em <b>1900</b>, <b>Max Planck</b> propôs que a energia vem em pacotes, os <b>quanta</b>. Em <b>1905</b>, Einstein explicou o <b>efeito fotoelétrico</b> tratando a luz como partículas, os <b>fótons</b>. Foi isso, e não a relatividade, que lhe deu o <b>Nobel de 1921</b>.</p>' },
    { h: 'O efeito fotoelétrico', fig: 'fotoeletrico', leg: 'O que importa é a energia de cada fóton.',
      txt: '<p>Luz vermelha, mesmo muito forte, não arranca elétrons de certos metais; luz azul ou ultravioleta, mesmo fraca, arranca. Só faz sentido se a luz vier em pacotes, cada um com energia que depende da cor (frequência).</p>' },
    { h: 'Onda e partícula', fig: 'dupla-fenda', leg: 'Até elétrons fazem interferência.',
      txt: '<p><b>De Broglie</b> mostrou que partículas também se comportam como ondas: é a <b>dualidade onda-partícula</b>. O <b>princípio da incerteza</b> de <b>Heisenberg</b> diz que não dá para saber posição e velocidade de uma partícula com precisão total ao mesmo tempo.</p><p>O <b>gato de Schrödinger</b> ilustra como a quântica desafia a intuição. Mesmo assim, ela está em tudo: transistores, lasers, LEDs e ressonância magnética.</p>',
      nota: ['lembre', 'Planck: quanta (1900). Einstein: fótons, efeito fotoelétrico (Nobel 1921). De Broglie: ondas de matéria. Heisenberg: incerteza.'] }
  ],
  'fis-7-3': [
    { h: 'A descoberta',
      txt: '<p><b>Becquerel</b> descobriu a <b>radioatividade</b> em <b>1896</b>, com sais de urânio que velavam chapas fotográficas no escuro.</p><p><b>Marie Curie</b> descobriu o <b>polônio</b> e o <b>rádio</b> e foi a primeira pessoa a ganhar <b>dois Nobel</b>, em <b>Física (1903)</b> e <b>Química (1911)</b>.</p>' },
    { h: 'Três radiações', fig: 'penetracao', leg: 'Cada uma atravessa até onde consegue.',
      txt: '<ul><li><b>Alfa</b>: núcleo de hélio; pesada, é <b>barrada por uma folha de papel</b>.</li><li><b>Beta</b>: <b>elétrons</b> rápidos; barrada por alumínio.</li><li><b>Gama</b>: onda eletromagnética, a <b>mais penetrante</b>.</li></ul>' },
    { h: 'Meia-vida', fig: 'meia-vida', leg: 'O relógio dos fósseis.',
      txt: '<p><b>Meia-vida</b> é o tempo para <b>metade</b> dos átomos decair. A do <b>carbono-14</b> é de cerca de <b>5.730 anos</b> e serve para datar fósseis e objetos de até uns 50 mil anos.</p><p>Usinas nucleares, como <b>Angra</b>, usam a <b>fissão</b> (quebra de núcleos pesados); o <b>Sol</b> usa a <b>fusão</b> (união de núcleos leves).</p>',
      nota: ['lembre', 'Becquerel (1896). Curie: dois Nobel. Alfa (papel), beta (elétrons), gama (mais penetrante). C-14: 5.730 anos. Usinas: fissão; Sol: fusão.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'fis-5-1': [
    { t: 'lacuna', frase: '25 °C correspondem a ___ K.', o: ['298', '248', '25', '77'], c: 0, e: 'K = °C + 273.' },
    { t: 'ordem', p: 'Do mais frio ao mais quente', itens: ['0 K', '0 °F', '0 °C', '300 K'], e: '0 K = −273 °C; 0 °F ≈ −18 °C; 0 °C; 300 K = 27 °C.' }
  ],
  'fis-5-2': [
    { t: 'pares', p: 'Associe cada situação à forma de propagação', pares: [['Cabo da panela esquentando', 'Condução'], ['Ar quente subindo', 'Convecção'], ['Calor de uma fogueira no rosto', 'Radiação'], ['Vácuo da garrafa térmica', 'Barra condução e convecção']], e: 'A radiação não precisa de meio.' },
    { t: 'lacuna', frase: 'A água tem densidade máxima a ___.', o: ['4 °C', '0 °C', '100 °C', '−4 °C'], c: 0, e: 'Por isso o fundo dos lagos fica a 4 °C.' }
  ],
  'fis-5-3': [
    { t: 'ordem', p: 'As leis da termodinâmica, na ordem', itens: ['Lei zero: equilíbrio térmico', '1ª: conservação da energia', '2ª: entropia aumenta', '3ª: zero absoluto inatingível'], e: 'A lei zero ganhou esse nome porque foi formulada depois, mas é a mais básica.' },
    { t: 'lacuna', frase: 'Pela 2ª lei, um motor sempre rejeita parte do calor para a fonte ___.', o: ['fria', 'quente', 'elétrica', 'nuclear'], c: 0, e: 'Por isso nenhum motor tem rendimento de 100%.' }
  ],
  'fis-6-1': [
    { t: 'lacuna', frase: 'Uma carga positiva e uma negativa se ___.', o: ['atraem', 'repelem', 'anulam sempre', 'ignoram'], c: 0, e: 'Opostas se atraem.' },
    { t: 'lacuna', frase: 'Fios elétricos são de cobre por dentro porque o cobre é um bom ___.', o: ['condutor', 'isolante', 'ímã', 'resistor'], c: 0, e: 'O plástico por fora é o isolante.' }
  ],
  'fis-6-2': [
    { t: 'lacuna', frase: 'Um resistor de 20 Ω ligado a 100 V tem corrente de ___.', o: ['5 A', '2.000 A', '80 A', '0,2 A'], c: 0, e: 'i = U ÷ R = 100 ÷ 20.' },
    { t: 'lacuna', frase: 'Nas casas, as tomadas são ligadas em ___.', o: ['paralelo', 'série', 'curto', 'cadeia'], c: 0, e: 'Cada aparelho tem seu caminho.' }
  ],
  'fis-6-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Oersted: corrente desvia a bússola', 'Faraday: indução', 'Maxwell: as equações'], e: '1820, 1831 e década de 1860.' },
    { t: 'lacuna', frase: 'Ao quebrar um ímã ao meio, obtêm-se ___ ímãs completos.', o: ['dois', 'zero', 'um', 'quatro'], c: 0, e: 'Cada pedaço tem norte e sul.' }
  ],
  'fis-7-1': [
    { t: 'lacuna', frase: 'Na relatividade geral, a gravidade é a ___ do espaço-tempo.', o: ['curvatura', 'velocidade', 'massa', 'carga'], c: 0, e: 'A massa curva o espaço-tempo; os corpos seguem a curva.' },
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Relatividade restrita', 'Relatividade geral', 'Primeiros satélites do GPS'], e: '1905, 1915 e 1978.' }
  ],
  'fis-7-2': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Planck: os quanta', 'Einstein: os fótons', 'De Broglie: ondas de matéria', 'Heisenberg: a incerteza'], e: '1900, 1905, 1924 e 1927.' },
    { t: 'lacuna', frase: 'No efeito fotoelétrico, o que decide se o elétron sai é a ___ da luz.', o: ['cor (frequência)', 'intensidade', 'temperatura', 'direção'], c: 0, e: 'Cada fóton tem energia proporcional à frequência.' }
  ],
  'fis-7-3': [
    { t: 'ordem', p: 'Da menos à mais penetrante', itens: ['Alfa', 'Beta', 'Gama'], e: 'Papel barra a alfa; alumínio, a beta; a gama exige chumbo grosso.' },
    { t: 'lacuna', frase: 'Depois de duas meias-vidas, resta ___ da amostra.', o: ['1/4', '1/2', '0', '1/8'], c: 0, e: 'Metade da metade.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'fis-5-1': { apos: 0, p: 'Entre um café quente e a mão, o calor vai…', o: ['Do café para a mão', 'Da mão para o café'], c: 0, e: 'Sempre do mais quente para o mais frio.' },
  'fis-5-2': { apos: 0, p: 'O calor do Sol atravessa o espaço vazio por…', o: ['Radiação', 'Condução'], c: 0, e: 'Só a radiação não precisa de meio.' },
  'fis-5-3': { apos: 1, p: 'Uma máquina que transforma todo o calor em trabalho…', o: ['É impossível', 'Já foi construída'], c: 0, e: 'A 2ª lei proíbe.' },
  'fis-6-1': { apos: 0, p: 'Dois elétrons próximos…', o: ['Se repelem', 'Se atraem'], c: 0, e: 'Cargas iguais se repelem.' },
  'fis-6-2': { apos: 0, p: 'Pela lei de Ohm, mais resistência com a mesma tensão dá…', o: ['Menos corrente', 'Mais corrente'], c: 0, e: 'i = U ÷ R.' },
  'fis-6-3': { apos: 1, p: 'Oersted mostrou que corrente elétrica…', o: ['Gera campo magnético', 'Apaga ímãs'], c: 0, e: 'A agulha da bússola se desviou.' },
  'fis-7-1': { apos: 1, p: 'Um relógio muito rápido, visto de fora, anda…', o: ['Mais devagar', 'Mais depressa'], c: 0, e: 'É a dilatação do tempo.' },
  'fis-7-2': { apos: 1, p: 'Luz vermelha fortíssima não arranca elétrons; azul fraca arranca. Isso mostra que…', o: ['A luz vem em pacotes', 'A luz é só onda'], c: 0, e: 'Cada fóton tem uma energia que depende da frequência.' },
  'fis-7-3': { apos: 1, p: 'Uma folha de papel barra a radiação…', o: ['Alfa', 'Gama'], c: 0, e: 'A gama é a mais penetrante.' }
});
