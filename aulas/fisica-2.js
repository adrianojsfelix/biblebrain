/* Aulas ilustradas de Física: unidades 2 a 4 (energia e trabalho, gravitação, ondas e som). */
Object.assign(window.FIG = window.FIG || {}, {
  'ec-dobro': `<svg viewBox="0 0 400 215" role="img" aria-label="Energia cinética: o mesmo carro com o dobro da velocidade tem quatro vezes mais energia">
    <g><rect x="24" y="52" width="64" height="22" rx="7" class="a"/><path d="M36 52l8-14h26l8 14z" class="a2"/><circle cx="40" cy="76" r="8" class="ink"/><circle cx="72" cy="76" r="8" class="ink"/></g>
    <path d="M96 64h40m-8-7 8 7-8 7" class="sa"/><text x="116" y="50" text-anchor="middle" class="c">v</text>
    <g><rect x="24" y="134" width="64" height="22" rx="7" class="a"/><path d="M36 134l8-14h26l8 14z" class="a2"/><circle cx="40" cy="158" r="8" class="ink"/><circle cx="72" cy="158" r="8" class="ink"/></g>
    <path d="M96 146h80m-8-7 8 7-8 7" class="sa"/><text x="136" y="132" text-anchor="middle" class="c">2v</text>
    <rect x="220" y="54" width="36" height="22" rx="4" class="ouro"/><text x="266" y="70">1 parte de energia</text>
    <g class="ouro"><rect x="220" y="136" width="36" height="22" rx="4"/><rect x="260" y="136" width="36" height="22" rx="4"/><rect x="300" y="136" width="36" height="22" rx="4"/><rect x="340" y="136" width="36" height="22" rx="4"/></g>
    <text x="298" y="180" text-anchor="middle">4 partes</text>
    <text x="200" y="24" text-anchor="middle" class="g">Ec = m · v² ÷ 2</text>
    <text x="200" y="206" text-anchor="middle" class="m">velocidade ao quadrado: 2² = 4</text></svg>`,
  'ep-altura': `<svg viewBox="0 0 400 215" role="img" aria-label="Energia potencial: um objeto de 2 quilos a 5 metros de altura guarda m vezes g vezes h, 100 joules">
    <path d="M20 190h200" class="ln" stroke-width="3"/>
    <rect x="60" y="40" width="120" height="10" rx="3" class="terra"/><path d="M70 50v140M170 50v140" class="s" opacity=".4"/>
    <rect x="100" y="14" width="40" height="26" rx="5" class="a"/><text x="120" y="32" text-anchor="middle" class="w" font-size="12">2 kg</text>
    <path d="M200 40v150M194 40h12M194 190h12" class="s"/><text x="120" y="124" text-anchor="middle" class="c g">h = 5 m</text>
    <rect x="250" y="40" width="140" height="110" rx="14" class="a3"/>
    <text x="320" y="68" text-anchor="middle" class="g">Ep = m·g·h</text><text x="320" y="96" text-anchor="middle">2 × 10 × 5</text><text x="320" y="126" text-anchor="middle" class="c g">= 100 J</text>
    <text x="320" y="182" text-anchor="middle" class="m">g ≈ 10 m/s² na Terra</text></svg>`,
  'montanha-russa': `<svg viewBox="0 0 400 220" role="img" aria-label="Montanha-russa sem atrito: no alto a energia é quase toda potencial; embaixo, quase toda cinética; a soma é sempre a mesma">
    <path d="M10 60q40 0 70 50t60 80q30 0 60-50t60-40 60 40 70 50" class="s" stroke-width="4"/>
    <rect x="18" y="44" width="30" height="16" rx="5" class="a"/>
    <rect x="120" y="174" width="30" height="16" rx="5" class="a"/>
    <g transform="translate(20 92)"><rect x="0" y="0" width="14" height="60" rx="3" fill="#3b82f6"/><rect x="18" y="58" width="14" height="2" fill="var(--fire)"/><text x="-2" y="76" font-size="11" class="m">Ep Ec</text></g>
    <g transform="translate(176 120)"><rect x="0" y="58" width="14" height="2" fill="#3b82f6"/><rect x="18" y="0" width="14" height="60" rx="3" fill="var(--fire)"/><text x="-2" y="76" font-size="11" class="m">Ep Ec</text></g>
    <g transform="translate(280 70)"><rect x="0" y="22" width="14" height="38" rx="3" fill="#3b82f6"/><rect x="18" y="38" width="14" height="22" rx="3" fill="var(--fire)"/><text x="-2" y="76" font-size="11" class="m">Ep Ec</text></g>
    <text x="200" y="24" text-anchor="middle" class="c">Ep + Ec = constante</text>
    <text x="200" y="212" text-anchor="middle" class="m">no ponto mais baixo, a velocidade é máxima</text></svg>`,
  'hidreletrica': `<svg viewBox="0 0 400 200" role="img" aria-label="Na hidrelétrica, a água represada desce, gira a turbina e o gerador transforma o movimento em eletricidade">
    <path d="M10 50h120v130H10z" class="agua" opacity=".8"/><path d="M130 30h24v150h-24z" class="mu"/>
    <path d="M140 150q40 0 70 10" stroke="#5aa9e6" stroke-width="12" fill="none"/>
    <circle cx="230" cy="160" r="18" class="bg" stroke="var(--ink)" stroke-width="2.5"/><path d="M230 142v36M212 160h36M218 148l24 24M242 148l-24 24" class="s" stroke-width="2"/>
    <rect x="270" y="130" width="50" height="40" rx="8" class="a"/><text x="295" y="155" text-anchor="middle" class="w" font-size="12">gerador</text>
    <path d="M248 160h22" class="s" stroke-width="4"/><path d="M320 140l20-60h20M340 80l10 20" class="ouro" stroke="var(--gold)" stroke-width="4" fill="none"/>
    <path d="M60 22h220" class="sm"/>
    <text x="70" y="40" text-anchor="middle" class="m">potencial</text><text x="180" y="196" text-anchor="middle" class="m">cinética</text><text x="350" y="64" text-anchor="middle" class="c">elétrica</text></svg>`,
  'trabalho': `<svg viewBox="0 0 400 210" role="img" aria-label="Trabalho: empurrar uma caixa com 10 newtons por 3 metros realiza 30 joules; segurar uma mala parada não realiza trabalho">
    <path d="M10 120h240" class="ln" stroke-width="3"/>
    <rect x="40" y="76" width="44" height="44" rx="4" class="terra" opacity=".5" stroke="var(--ink)" stroke-dasharray="4 4"/>
    <rect x="170" y="76" width="44" height="44" rx="4" class="terra"/>
    <path d="M120 98h44m-8-7 8 7-8 7" class="sa" stroke-width="4"/><text x="140" y="88" text-anchor="middle" class="c">F = 10 N</text>
    <path d="M62 136h130M62 130v12M192 130v12" class="s"/><text x="127" y="156" text-anchor="middle">d = 3 m</text>
    <text x="127" y="186" text-anchor="middle" class="c g">W = F·d = 30 J</text>
    <path d="M270 40h120v150H270z" class="so" stroke="var(--line)" stroke-width="2"/>
    <circle cx="320" cy="68" r="10" class="ink"/><path d="M320 78v42M320 120l-10 34M320 120l10 34M320 90l18 20" class="s" stroke-width="5"/>
    <rect x="330" y="110" width="30" height="24" rx="4" class="a"/>
    <text x="330" y="176" text-anchor="middle" class="c">W = 0</text><text x="330" y="22" text-anchor="middle" class="m">parado: cansa,</text><text x="330" y="34" text-anchor="middle" class="m" font-size="11">mas não há d</text></svg>`,
  'kwh': `<svg viewBox="0 0 400 190" role="img" aria-label="Uma lâmpada de 100 watts acesa por 10 horas consome 1 quilowatt-hora">
    <circle cx="70" cy="76" r="34" class="ouro"/><rect x="56" y="108" width="28" height="20" rx="4" class="mu"/>
    <text x="70" y="160" text-anchor="middle" class="g">100 W</text>
    <text x="130" y="86" class="g">×</text>
    <circle cx="196" cy="78" r="34" class="bg" stroke="var(--ink)" stroke-width="2.5"/><path d="M196 54v24l16 10" class="s"/>
    <text x="196" y="160" text-anchor="middle" class="g">10 h</text>
    <text x="252" y="86" class="g">=</text>
    <rect x="280" y="48" width="104" height="60" rx="14" class="a"/><text x="332" y="86" text-anchor="middle" class="w g">1 kWh</text>
    <text x="332" y="140" text-anchor="middle" class="m">1.000 W × 1 h</text><text x="332" y="158" text-anchor="middle" class="m">= 3,6 milhões de J</text></svg>`,
  'elipse-kepler': `<svg viewBox="0 0 400 220" role="img" aria-label="As leis de Kepler: a órbita é uma elipse com o Sol num dos focos; a linha Sol-planeta varre áreas iguais em tempos iguais, então perto do Sol o planeta anda mais rápido">
    <ellipse cx="200" cy="110" rx="170" ry="80" class="ln" stroke-width="2.5"/>
    <path d="M110 110L32 92A170 80 0 0 0 36 132z" class="a" opacity=".6"/>
    <path d="M110 110L300 46A170 80 0 0 1 336 70z" class="a" opacity=".6"/>
    <circle cx="110" cy="110" r="16" class="ouro"/><circle cx="290" cy="110" r="3" class="mu"/>
    <circle cx="32" cy="92" r="7" class="ink"/><circle cx="336" cy="70" r="7" class="ink"/>
    <text x="110" y="146" text-anchor="middle" class="m">Sol (foco)</text><text x="290" y="128" text-anchor="middle" class="m">outro foco</text>
    <text x="14" y="190" class="c">periélio: rápido</text><text x="350" y="28" text-anchor="middle" class="c">afélio: lento</text>
    <text x="200" y="212" text-anchor="middle" class="m">as duas áreas coloridas são iguais e levam o mesmo tempo</text></svg>`,
  'kepler3': `<svg viewBox="0 0 400 215" role="img" aria-label="Terceira lei de Kepler: quanto mais longe do Sol, maior o período; Terra 1 ano, Marte 1,9, Júpiter 11,9, Saturno 29,5 anos">
    <g font-size="13">
    <text x="20" y="42">Terra</text><rect x="90" y="30" width="12" height="16" rx="3" class="a"/><text x="110" y="43" class="m">1 UA · 1 ano</text>
    <text x="20" y="74">Marte</text><rect x="90" y="62" width="18" height="16" rx="3" class="a"/><text x="116" y="75" class="m">1,5 UA · 1,9 ano</text>
    <text x="20" y="106">Júpiter</text><rect x="90" y="94" width="62" height="16" rx="3" class="a"/><text x="160" y="107" class="m">5,2 UA · 11,9 anos</text>
    <text x="20" y="138">Saturno</text><rect x="90" y="126" width="115" height="16" rx="3" class="a"/><text x="213" y="139" class="m">9,6 UA · 29,5 anos</text></g>
    <rect x="236" y="20" width="152" height="70" rx="14" class="a3"/><text x="312" y="48" text-anchor="middle" class="g c">T² ∝ a³</text><text x="312" y="72" text-anchor="middle" class="m">período² ∝ distância³</text>
    <text x="200" y="176" text-anchor="middle">Júpiter: 5,2³ ≈ 141 e 11,9² ≈ 141</text>
    <text x="200" y="200" text-anchor="middle" class="m">UA = distância média Terra–Sol</text></svg>`,
  'inverso-quadrado': `<svg viewBox="0 0 400 200" role="img" aria-label="Lei do inverso do quadrado: ao dobrar a distância, a força se espalha por uma área quatro vezes maior e fica quatro vezes menor">
    <circle cx="40" cy="100" r="18" class="a"/>
    <path d="M58 92L320 30M58 108L320 170" class="sm"/>
    <rect x="160" y="70" width="30" height="60" class="a3" stroke="var(--c)" stroke-width="2"/>
    <g class="a3" stroke="var(--c)" stroke-width="2"><rect x="300" y="40" width="30" height="60"/><rect x="300" y="100" width="30" height="60"/><rect x="330" y="40" width="30" height="60"/><rect x="330" y="100" width="30" height="60"/></g>
    <text x="175" y="152" text-anchor="middle">d</text><text x="330" y="182" text-anchor="middle">2d</text>
    <text x="175" y="60" text-anchor="middle" class="c">F</text><text x="250" y="110" text-anchor="middle" class="c">F ÷ 4</text>
    <text x="200" y="196" text-anchor="middle" class="m">F = G · m₁ · m₂ ÷ d²</text></svg>`,
  'massa-peso': `<svg viewBox="0 0 400 210" role="img" aria-label="Massa e peso: uma pessoa de 60 quilos tem 60 quilos na Terra e na Lua, mas pesa 600 newtons na Terra e cerca de 96 na Lua">
    <rect x="12" y="12" width="182" height="160" rx="16" class="a3"/><rect x="206" y="12" width="182" height="160" rx="16" class="so" stroke="var(--line)" stroke-width="2"/>
    <text x="103" y="38" text-anchor="middle" class="c">Terra · g ≈ 10</text><text x="297" y="38" text-anchor="middle">Lua · g ≈ 1,6</text>
    <circle cx="103" cy="66" r="9" class="ink"/><path d="M103 75v30M103 105l-8 22M103 105l8 22M103 84l-14 10M103 84l14 10" class="s" stroke-width="4"/>
    <circle cx="297" cy="58" r="9" class="ink"/><path d="M297 67v30M297 97l-12 16M297 97l12 16M297 76l-16-6M297 76l16-6" class="s" stroke-width="4"/>
    <text x="103" y="148" text-anchor="middle">massa 60 kg</text><text x="103" y="166" text-anchor="middle" class="c">peso 600 N</text>
    <text x="297" y="148" text-anchor="middle">massa 60 kg</text><text x="297" y="166" text-anchor="middle" class="c">peso ≈ 96 N</text>
    <text x="200" y="200" text-anchor="middle" class="m">P = m · g: a massa não muda; o peso, sim</text></svg>`,
  'canhao-newton': `<svg viewBox="0 0 400 225" role="img" aria-label="A bala de canhão de Newton: disparada cada vez mais rápido do alto de uma montanha, ela cai mais longe, até que a queda acompanha a curva da Terra e vira órbita">
    <circle cx="200" cy="132" r="80" class="agua" opacity=".75"/><path d="M150 72q20-14 30 0 10-8 20 4" class="verde" opacity=".8"/>
    <path d="M192 54l8-26 8 26z" class="mu"/>
    <path d="M206 30q30 0 40 30" class="sa" stroke-width="2.5"/>
    <path d="M206 30q60 0 74 70" class="sa" stroke-width="2.5"/>
    <path d="M206 30q90 4 90 110" class="sa" stroke-width="2.5"/>
    <circle cx="200" cy="132" r="102" class="sa" stroke-width="3" stroke-dasharray="7 5"/>
    <text x="340" y="40" text-anchor="middle" class="c">rápido o bastante:</text><text x="340" y="56" text-anchor="middle" class="c">órbita</text>
    <text x="388" y="196" text-anchor="end" class="m">cai sempre, mas</text><text x="388" y="212" text-anchor="end" class="m">nunca chega ao chão</text></svg>`,
  'orbitas': `<svg viewBox="0 0 400 200" role="img" aria-label="Alturas das órbitas, fora de escala: Estação Espacial a 400 quilômetros, volta em 90 minutos; satélites geoestacionários a 36 mil quilômetros">
    <circle cx="70" cy="100" r="52" class="agua"/><circle cx="70" cy="100" r="60" class="sm"/>
    <circle cx="70" cy="100" r="130" class="sm"/>
    <rect x="124" y="70" width="14" height="8" class="a"/><path d="M118 74h26" class="sa"/>
    <circle cx="198" cy="100" r="6" class="ouro"/>
    <path d="M140 72L208 52" class="sm"/><text x="214" y="50" class="c">Estação Espacial</text><text x="214" y="66" class="m">400 km · volta em 90 min</text>
    <text x="214" y="104" class="c">geoestacionário</text><text x="214" y="120" class="m">36 mil km · parado sobre</text><text x="214" y="136" class="m">o mesmo ponto</text>
    <text x="214" y="176" class="m">escapar da Terra: 11,2 km/s</text>
    <text x="300" y="196" text-anchor="middle" class="m">(fora de escala)</text></svg>`,
  'onda-partes': `<svg viewBox="0 0 400 210" role="img" aria-label="As partes de uma onda: crista, vale, amplitude e comprimento de onda, a distância entre duas cristas">
    <path d="M20 110H380" class="sm"/>
    <path d="M20 110Q60 30 100 110T180 110T260 110T340 110T380 110" class="sa" stroke-width="4"/>
    <path d="M60 52v-14M220 52v-14M60 44h160" class="s"/><text x="140" y="34" text-anchor="middle" class="c">λ (comprimento de onda)</text>
    <path d="M300 70v40" class="s"/><path d="M294 70h12M294 110h12" class="s"/><text x="312" y="94" class="c">amplitude</text>
    <text x="60" y="88" text-anchor="middle" class="m">crista</text><text x="140" y="180" text-anchor="middle" class="m">vale</text>
    <text x="200" y="204" text-anchor="middle" class="g">v = λ · f</text></svg>`,
  'trans-long': `<svg viewBox="0 0 400 210" role="img" aria-label="Onda transversal numa corda, que vibra de cima para baixo enquanto a onda anda para o lado; onda longitudinal numa mola, que vibra na mesma direção, como o som">
    <path d="M20 60Q50 20 80 60T140 60T200 60T260 60" class="sa" stroke-width="4"/>
    <path d="M300 30v60M294 38l6-8 6 8M294 82l6 8 6-8" class="s"/><path d="M270 60h40m-7-6 7 6-7 6" class="sm"/>
    <text x="140" y="106" text-anchor="middle" class="c">transversal</text><text x="140" y="122" text-anchor="middle" class="m">corda, luz</text>
    <g class="sa" stroke-width="3"><path d="M24 150v30M32 150v30M38 150v30M44 150v30M70 150v30M90 150v30M110 150v30M118 150v30M124 150v30M130 150v30M156 150v30M176 150v30M196 150v30M204 150v30M210 150v30M216 150v30M242 150v30"/></g>
    <path d="M276 165h40m-7-6 7 6-7 6M284 165h-12m6-6-6 6 6 6" class="s"/>
    <text x="140" y="204" text-anchor="middle" class="c">longitudinal</text><text x="330" y="204" text-anchor="middle" class="m">som</text></svg>`,
  'grave-agudo': `<svg viewBox="0 0 400 215" role="img" aria-label="Frequência e amplitude: o som grave tem frequência baixa, o agudo frequência alta; volume baixo tem amplitude pequena, alto tem amplitude grande">
    <rect x="12" y="10" width="182" height="96" rx="12" class="a3"/><rect x="206" y="10" width="182" height="96" rx="12" class="a3"/>
    <path d="M24 60Q44 26 64 60T104 60T144 60T184 60" class="sa" stroke-width="3"/>
    <path d="M218 60Q226 26 234 60T250 60T266 60T282 60T298 60T314 60T330 60T346 60T362 60T378 60" class="sa" stroke-width="3"/>
    <text x="103" y="98" text-anchor="middle">grave · f baixa</text><text x="297" y="98" text-anchor="middle">agudo · f alta</text>
    <rect x="12" y="114" width="182" height="96" rx="12" class="so" stroke="var(--line)" stroke-width="2"/><rect x="206" y="114" width="182" height="96" rx="12" class="so" stroke="var(--line)" stroke-width="2"/>
    <path d="M24 160Q44 148 64 160T104 160T144 160T184 160" class="s" stroke-width="3"/>
    <path d="M218 160Q238 120 258 160T298 160T338 160T378 160" class="s" stroke-width="3"/>
    <text x="103" y="202" text-anchor="middle">baixo · amplitude pequena</text><text x="297" y="202" text-anchor="middle">alto · amplitude grande</text></svg>`,
  'doppler': `<svg viewBox="0 0 400 200" role="img" aria-label="Efeito Doppler: a ambulância em movimento comprime as ondas à frente, o som fica mais agudo para quem ela se aproxima, e as estica atrás, mais grave para quem ela se afasta">
    <g class="sa" stroke-width="2.5" fill="none"><circle cx="194" cy="100" r="20"/><circle cx="186" cy="100" r="40"/><circle cx="176" cy="100" r="60"/><circle cx="164" cy="100" r="80"/></g>
    <rect x="186" y="90" width="40" height="22" rx="5" class="bg" stroke="var(--ink)" stroke-width="2"/><rect x="198" y="84" width="10" height="6" class="bad"/><path d="M196 101h12M202 95v12" stroke="#e5484d" stroke-width="3"/>
    <path d="M234 100h20m-6-5 6 5-6 5" class="s"/>
    <circle cx="372" cy="100" r="8" class="ink"/><circle cx="20" cy="100" r="8" class="ink"/>
    <text x="356" y="150" text-anchor="middle" class="c">mais agudo</text><text x="356" y="166" text-anchor="middle" class="m">ondas juntas</text>
    <text x="44" y="150" text-anchor="middle">mais grave</text><text x="44" y="166" text-anchor="middle" class="m">ondas esticadas</text></svg>`,
  'espectro': `<svg viewBox="0 0 400 200" role="img" aria-label="O espectro eletromagnético: rádio, micro-ondas, infravermelho, luz visível, ultravioleta, raios X e gama; do maior comprimento de onda à maior energia">
    <defs><linearGradient id="fig-arco" x1="0" x2="1"><stop offset="0" stop-color="#e5484d"/><stop offset=".2" stop-color="#ff8a00"/><stop offset=".4" stop-color="#f2d000"/><stop offset=".6" stop-color="#1fa45a"/><stop offset=".8" stop-color="#3b82f6"/><stop offset="1" stop-color="#7b4bd6"/></linearGradient></defs>
    <path d="M12 60Q28 30 44 60T76 60T108 60" class="sa" stroke-width="2.5"/>
    <path d="M300 60q4-20 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0" class="sa" stroke-width="2.5"/>
    <g font-size="11" text-anchor="middle">
    <rect x="10" y="90" width="56" height="34" rx="6" class="a3"/><text x="38" y="111">rádio</text>
    <rect x="70" y="90" width="56" height="34" rx="6" class="a3"/><text x="98" y="105">micro-</text><text x="98" y="118">ondas</text>
    <rect x="130" y="90" width="50" height="34" rx="6" class="a3"/><text x="155" y="105" font-size="10">infra-</text><text x="155" y="118" font-size="10">vermelho</text>
    <rect x="184" y="90" width="32" height="34" rx="6" fill="url(#fig-arco)"/>
    <rect x="220" y="90" width="52" height="34" rx="6" class="a3"/><text x="246" y="105">ultra-</text><text x="246" y="118">violeta</text>
    <rect x="276" y="90" width="54" height="34" rx="6" class="a3"/><text x="303" y="111">raios X</text>
    <rect x="334" y="90" width="56" height="34" rx="6" class="a3"/><text x="362" y="111">gama</text></g>
    <text x="200" y="150" text-anchor="middle" class="c">luz visível</text><path d="M200 128v8" class="s"/>
    <text x="12" y="184" class="m">← maior comprimento</text><text x="388" y="184" text-anchor="end" class="m">maior energia →</text></svg>`,
  'prisma': `<svg viewBox="0 0 400 200" role="img" aria-label="O prisma de Newton: a luz branca entra, se desvia por refração e se abre nas cores do arco-íris">
    <path d="M10 112L150 100" stroke="var(--ink)" stroke-width="5"/>
    <path d="M200 30L270 160H130z" class="a3" stroke="var(--c)" stroke-width="2.5"/>
    <path d="M150 100L230 106" stroke="var(--ink)" stroke-width="3" opacity=".6"/>
    <g stroke-width="6"><path d="M240 100L390 70" stroke="#e5484d"/><path d="M241 104L390 86" stroke="#ff8a00"/><path d="M242 108L390 102" stroke="#f2d000"/><path d="M243 112L390 118" stroke="#1fa45a"/><path d="M244 116L390 134" stroke="#3b82f6"/><path d="M245 120L390 150" stroke="#7b4bd6"/></g>
    <text x="60" y="94" text-anchor="middle" class="m">luz branca</text><text x="200" y="186" text-anchor="middle" class="c">refração</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'fis-2-1': [
    { h: 'A energia do movimento', fig: 'ec-dobro', leg: 'Dobrar a velocidade não dobra a energia: quadruplica.',
      txt: '<p><b>Energia cinética</b> é a energia do movimento: <b>Ec = m · v² ÷ 2</b>.</p><p>Como a velocidade está <b>ao quadrado</b>, dobrar a velocidade <b>quadruplica</b> a energia. Um carro de 1.000 kg a 10 m/s tem 1.000 × 100 ÷ 2 = <b>50.000 J</b>.</p>',
      nota: ['atencao', 'Por isso uma batida a 80 km/h é muito mais grave que a 40 km/h: não é o dobro de energia, é quatro vezes mais.'] },
    { h: 'A energia guardada', fig: 'ep-altura', leg: 'Quanto mais alto, mais energia guardada.',
      txt: '<p><b>Energia potencial gravitacional</b> é a energia guardada pela altura: <b>Ep = m · g · h</b> (massa × gravidade × altura).</p>' },
    { h: 'O joule',
      txt: '<p>A unidade de energia no SI é o <b>joule (J)</b>. Levantar uma maçã de 100 g a 1 m de altura exige cerca de <b>1 J</b>.</p><p>Não confunda com o <b>watt (W)</b>, que é a unidade de <b>potência</b>: joules por segundo.</p>',
      nota: ['lembre', 'Ec = m·v²/2 (velocidade ao quadrado). Ep = m·g·h. Energia em joules; potência em watts.'] }
  ],
  'fis-2-2': [
    { h: 'Nada se perde',
      txt: '<p>A energia <b>não se cria nem se destrói</b>: ela se <b>transforma</b>. É uma das leis mais sólidas de toda a física: nunca se viu uma exceção.</p>' },
    { h: 'A montanha-russa', fig: 'montanha-russa', leg: 'Potencial vira cinética e volta.',
      txt: '<p>Sem atrito, a <b>energia mecânica</b> (Ec + Ep) se conserva. Numa queda, a potencial vira cinética. Daí sai uma fórmula útil:</p><p style="text-align:center;font-size:20px"><b>v = √(2 · g · h)</b></p><p>Uma bola que cai de 5 m: v = √(2 × 10 × 5) = √100 = <b>10 m/s</b>.</p>' },
    { h: 'Transformações', fig: 'hidreletrica', leg: 'Uma cadeia de transformações.',
      txt: '<p>Com <b>atrito</b>, parte da energia vira <b>energia térmica</b> (calor). Ela não sumiu, só mudou de forma: esfregue as mãos e sinta.</p><ul><li>Hidrelétrica: potencial → elétrica.</li><li>Painel solar: luz → elétrica.</li><li>Motor a combustão: química → movimento.</li><li>Lâmpada: elétrica → luz e calor.</li></ul>',
      nota: ['lembre', 'Energia se transforma, não some. Sem atrito, Ec + Ep é constante. Queda livre: v = √(2gh).'] }
  ],
  'fis-2-3': [
    { h: 'Trabalho, para a física', fig: 'trabalho', leg: 'Força ao longo de um deslocamento.',
      txt: '<p>Em física, <b>trabalho</b> é energia transferida por uma força ao longo de um deslocamento: <b>W = F · d</b> (força na direção do movimento). Unidade: <b>joule</b>. A força se mede em <b>newtons</b>.</p><p>Sem deslocamento, <b>não há trabalho mecânico</b>: segurar uma mala parada cansa (seus músculos gastam energia), mas o trabalho sobre a mala é zero.</p>' },
    { h: 'Potência',
      txt: '<p><b>Potência</b> é a rapidez com que se transfere energia: <b>P = W ÷ Δt</b>, em <b>watts</b> (1 W = 1 J por segundo).</p><p>Um motor que faz 600 J em 2 minutos (120 s) tem potência de 600 ÷ 120 = <b>5 W</b>.</p>',
      nota: ['atencao', 'Cuidado com as unidades: o tempo precisa estar em segundos.'] },
    { h: 'A conta de luz', fig: 'kwh', leg: 'O quilowatt-hora é energia, não potência.',
      txt: '<p>A conta de luz usa o <b>quilowatt-hora</b>: a energia de 1.000 W funcionando por 1 hora. <b>1 kWh = 3,6 milhões de J</b>.</p>',
      nota: ['lembre', 'W = F·d (joules). P = W/Δt (watts). kWh = potência × tempo, a unidade da conta de luz.'] }
  ],
  'fis-3-1': [
    { h: 'O Sol no centro',
      txt: '<p>Em <b>1543</b>, <b>Copérnico</b> colocou o Sol no centro do sistema: o <b>heliocentrismo</b>. Mas ele ainda usava círculos perfeitos, e as previsões não batiam.</p><p><b>Johannes Kepler</b>, usando as medições precisas do dinamarquês <b>Tycho Brahe</b>, descobriu como os planetas realmente se movem.</p>' },
    { h: 'Elipses e áreas', fig: 'elipse-kepler', leg: 'As duas primeiras leis numa figura.',
      txt: '<p><b>1ª lei</b>: as órbitas são <b>elipses</b>, com o Sol em um dos focos.</p><p><b>2ª lei</b>: a linha Sol–planeta varre <b>áreas iguais em tempos iguais</b>. Logo, o planeta anda <b>mais rápido quando está mais perto do Sol</b> (no periélio).</p>' },
    { h: 'A terceira lei', fig: 'kepler3', leg: 'Os de fora demoram muito mais.',
      txt: '<p><b>3ª lei</b>: o quadrado do período é proporcional ao cubo da distância média ao Sol: <b>T² ∝ a³</b>. Saturno está 9,6 vezes mais longe que a Terra e leva quase 30 anos para dar uma volta.</p>',
      nota: ['lembre', 'Copérnico: heliocentrismo (1543). Kepler com os dados de Tycho: 1ª elipses, 2ª áreas iguais, 3ª T² ∝ a³.'] }
  ],
  'fis-3-2': [
    { h: 'A maçã e a Lua',
      txt: '<p>Nos <b>Principia</b> (1687), <b>Isaac Newton</b> mostrou que a mesma força que faz a <b>maçã cair</b> mantém a <b>Lua em órbita</b>: a <b>gravitação universal</b>. O céu e a Terra seguem as mesmas leis.</p>' },
    { h: 'A fórmula', fig: 'inverso-quadrado', leg: 'Dobrar a distância divide a força por quatro.',
      txt: '<p style="text-align:center;font-size:20px"><b>F = G · m₁ · m₂ ÷ d²</b></p><p>A força cresce com as massas e diminui com o <b>quadrado da distância</b>: dobrar a distância deixa a força <b>4 vezes menor</b>; triplicar, 9 vezes menor.</p>' },
    { h: 'Massa não é peso', fig: 'massa-peso', leg: 'A mesma pessoa, em dois lugares.',
      txt: '<p><b>Massa</b> (kg) é a quantidade de matéria e não muda. <b>Peso</b> é a força da gravidade sobre ela: <b>P = m · g</b>, em <b>newtons</b>.</p><p>Na Lua, onde g ≈ 1,6 m/s², você pesa cerca de <b>1/6</b> do que pesa na Terra, mas sua massa é a mesma.</p>',
      nota: ['lembre', 'Gravitação: F = G·m₁·m₂/d². Distância 2× → força 4× menor. Peso = m·g (newtons); massa não muda.'] }
  ],
  'fis-3-3': [
    { h: 'Cair sem chegar', fig: 'canhao-newton', leg: 'O experimento mental de Newton.',
      txt: '<p>Um satélite está em <b>queda livre permanente</b>: cai em direção à Terra, mas anda tão rápido para o lado que a curva da queda acompanha a curva do planeta. Era a "<b>bala de canhão de Newton</b>".</p>' },
    { h: 'Por que os astronautas flutuam',
      txt: '<p>Na <b>Estação Espacial Internacional</b>, a cerca de <b>400 km</b>, a gravidade ainda é cerca de <b>90%</b> da que sentimos aqui. Os astronautas flutuam porque <b>estão caindo junto com a estação</b>. Ela dá uma volta na Terra a cada <b>90 minutos</b>.</p>',
      nota: ['atencao', 'Não é que "lá não tem gravidade". Sem gravidade, a Estação sairia em linha reta para o espaço.'] },
    { h: 'Outras órbitas e as marés', fig: 'orbitas', leg: 'Algumas distâncias para guardar.',
      txt: '<p>Satélites <b>geoestacionários</b> ficam a cerca de <b>36 mil km</b> e giram junto com a Terra, <b>parados sobre o mesmo ponto</b>: é para eles que as antenas parabólicas apontam.</p><p>Para escapar da gravidade terrestre é preciso cerca de <b>11,2 km/s</b>. E a atração da <b>Lua</b> causa as <b>marés</b>.</p>' }
  ],
  'fis-4-1': [
    { h: 'Energia sem matéria',
      txt: '<p>Uma <b>onda</b> transporta <b>energia sem transportar matéria</b>: numa "ola" de estádio, a onda dá a volta, mas as pessoas ficam no lugar.</p><p><b>Ondas mecânicas</b> precisam de um meio (o som, por exemplo). <b>Ondas eletromagnéticas</b>, como a luz, se propagam até no vácuo.</p>' },
    { h: 'Transversais e longitudinais', fig: 'trans-long', leg: 'A direção da vibração muda tudo.',
      txt: '<p>Nas <b>transversais</b>, a vibração é <b>perpendicular</b> ao movimento da onda. Nas <b>longitudinais</b>, como o <b>som</b>, é na <b>mesma direção</b>: o ar é comprimido e expandido.</p>' },
    { h: 'As medidas de uma onda', fig: 'onda-partes', leg: 'Crista, vale, amplitude e comprimento.',
      txt: '<p>A velocidade de uma onda é <b>v = λ · f</b>: <b>comprimento de onda</b> (λ, a distância entre duas cristas) vezes <b>frequência</b> (f, oscilações por segundo, em <b>hertz</b>). A <b>amplitude</b> é o tamanho da oscilação.</p><p>Exemplo: λ = 2 m e f = 5 Hz → v = <b>10 m/s</b>.</p>',
      nota: ['lembre', 'Onda leva energia, não matéria. Som: mecânico e longitudinal (não anda no vácuo). v = λ·f.'] }
  ],
  'fis-4-2': [
    { h: 'A velocidade do som',
      txt: '<p>No ar, o som viaja a cerca de <b>340 m/s</b>. Na água vai a uns <b>1.500 m/s</b>, e nos sólidos é ainda mais rápido.</p><p>Por isso dá para calcular a distância de um raio: a luz chega quase na hora; o som leva cerca de 3 segundos para cada <b>1 km</b>.</p>' },
    { h: 'Altura, intensidade e timbre', fig: 'grave-agudo', leg: 'Frequência e amplitude.',
      txt: '<ul><li><b>Altura</b> (agudo ou grave) depende da <b>frequência</b>: agudo = frequência alta.</li><li><b>Intensidade</b> (volume) depende da <b>amplitude</b> e se mede em <b>decibéis</b>.</li><li><b>Timbre</b> diferencia um violão de um piano tocando a mesma nota.</li></ul><p>Ouvimos de cerca de <b>20 Hz a 20.000 Hz</b>. Abaixo é <b>infrassom</b>; acima, <b>ultrassom</b>.</p>' },
    { h: 'O efeito Doppler', fig: 'doppler', leg: 'A sirene que muda de tom.',
      txt: '<p>A sirene parece <b>mais aguda</b> quando a ambulância <b>se aproxima</b> e <b>mais grave</b> quando <b>se afasta</b>. É a <b>mudança de frequência percebida quando a fonte se move</b>.</p>',
      nota: ['curiosidade', 'O mesmo efeito, com a luz, mostrou que as galáxias estão se afastando de nós: é uma das provas da expansão do universo.'] }
  ],
  'fis-4-3': [
    { h: 'O espectro', fig: 'espectro', leg: 'A luz visível é uma faixa estreita.',
      txt: '<p>A <b>luz</b> é uma onda eletromagnética e viaja a cerca de <b>300.000 km/s</b>. A luz visível é só um pedaço do <b>espectro</b>: rádio, micro-ondas, infravermelho (do controle remoto e do calor), visível, ultravioleta (da queimadura de sol), raios X e raios gama.</p><p>O <b>rádio</b> tem o maior comprimento de onda; os <b>raios gama</b>, a maior energia.</p>' },
    { h: 'O prisma', fig: 'prisma', leg: 'Newton abriu a luz branca em cores.',
      txt: '<p>A luz branca é uma <b>mistura de cores</b>: <b>Newton</b> a separou com um <b>prisma</b>. Isso acontece por <b>refração</b>, a mudança de direção da luz ao passar de um meio para outro, e cada cor se desvia um pouco diferente.</p><p>É também a refração que faz um canudo parecer "quebrado" no copo d\'água.</p>' },
    { h: 'Por que o céu é azul',
      txt: '<p>A atmosfera <b>espalha mais a luz azul</b> do que a vermelha (espalhamento de Rayleigh): olhando para qualquer lado do céu, vemos azul espalhado.</p><p>No pôr do sol, a luz atravessa muito mais ar; o azul se perde no caminho e sobra o avermelhado.</p>',
      nota: ['lembre', 'Luz: 300.000 km/s. Espectro: rádio (maior λ) → gama (maior energia). Prisma separa por refração. Céu azul: espalhamento.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'fis-2-1': [
    { t: 'lacuna', frase: 'Se a velocidade triplica, a energia cinética fica ___ vezes maior.', o: ['9', '3', '6', '27'], c: 0, e: 'v ao quadrado: 3² = 9.' },
    { t: 'lacuna', frase: 'Um objeto de 1 kg a 10 m de altura (g = 10) tem ___ de energia potencial.', o: ['100 J', '10 J', '1.000 J', '20 J'], c: 0, e: 'Ep = 1 × 10 × 10 = 100 J.' }
  ],
  'fis-2-2': [
    { t: 'ordem', p: 'As transformações numa hidrelétrica', itens: ['Água represada no alto', 'Água descendo pelos dutos', 'Turbina girando', 'Gerador produz eletricidade'], e: 'Potencial → cinética → movimento da turbina → elétrica.' },
    { t: 'lacuna', frase: 'Com atrito, parte da energia mecânica vira energia ___.', o: ['térmica', 'nuclear', 'potencial', 'química'], c: 0, e: 'Não some: vira calor.' }
  ],
  'fis-2-3': [
    { t: 'lacuna', frase: 'Uma força de 20 N empurra uma caixa por 5 m: o trabalho é ___.', o: ['100 J', '25 J', '4 J', '15 J'], c: 0, e: 'W = F · d = 20 × 5.' },
    { t: 'lacuna', frase: 'Um chuveiro de 5.000 W ligado por 12 minutos (0,2 h) gasta ___.', o: ['1 kWh', '5 kWh', '60 kWh', '0,5 kWh'], c: 0, e: '5 kW × 0,2 h = 1 kWh.' }
  ],
  'fis-3-1': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Copérnico publica o heliocentrismo', 'Tycho Brahe faz suas medições', 'Kepler publica as leis', 'Newton publica os Principia'], e: '1543; décadas de 1570–1590; 1609–1619; 1687.' },
    { t: 'lacuna', frase: 'No periélio, o planeta está mais perto do Sol e anda mais ___.', o: ['rápido', 'devagar', 'reto', 'frio'], c: 0, e: 'Áreas iguais em tempos iguais.' }
  ],
  'fis-3-2': [
    { t: 'lacuna', frase: 'Se a distância entre dois corpos triplica, a força fica ___ vezes menor.', o: ['9', '3', '6', '27'], c: 0, e: 'Inverso do quadrado: 3² = 9.' },
    { t: 'lacuna', frase: 'O peso se mede em ___.', o: ['newtons', 'quilos', 'joules', 'watts'], c: 0, e: 'Peso é força: P = m · g.' }
  ],
  'fis-3-3': [
    { t: 'ordem', p: 'Do mais perto ao mais longe da superfície', itens: ['Estação Espacial', 'Satélite geoestacionário', 'A Lua'], e: '400 km, 36 mil km e cerca de 384 mil km.' },
    { t: 'lacuna', frase: 'Os astronautas flutuam porque estão em queda ___.', o: ['livre', 'parcial', 'reversa', 'lenta'], c: 0, e: 'Caem junto com a estação.' }
  ],
  'fis-4-1': [
    { t: 'lacuna', frase: 'Uma onda com λ = 3 m e f = 4 Hz anda a ___.', o: ['12 m/s', '7 m/s', '0,75 m/s', '1 m/s'], c: 0, e: 'v = λ · f = 3 × 4.' },
    { t: 'lacuna', frase: 'Ondas ___ se propagam até no vácuo.', o: ['eletromagnéticas', 'sonoras', 'mecânicas', 'longitudinais'], c: 0, e: 'Por isso a luz do Sol chega até nós e o som dele, não.' }
  ],
  'fis-4-2': [
    { t: 'ordem', p: 'Onde o som é mais lento até onde é mais rápido', itens: ['Ar', 'Água', 'Aço'], e: 'Cerca de 340, 1.500 e 5.000 m/s.' },
    { t: 'lacuna', frase: 'O volume do som depende da ___ da onda.', o: ['amplitude', 'frequência', 'cor', 'direção'], c: 0, e: 'A frequência define se é grave ou agudo.' }
  ],
  'fis-4-3': [
    { t: 'ordem', p: 'Do maior comprimento de onda ao menor', itens: ['Rádio', 'Micro-ondas', 'Infravermelho', 'Luz visível', 'Ultravioleta', 'Raios X'], e: 'Quanto menor o comprimento, maior a energia.' },
    { t: 'lacuna', frase: 'O canudo "quebrado" no copo é efeito de ___.', o: ['refração', 'reflexão', 'difração', 'espalhamento'], c: 0, e: 'A luz muda de direção ao passar da água para o ar.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'fis-2-1': { apos: 0, p: 'Um carro passa de 30 para 60 km/h. Sua energia cinética…', o: ['Dobra', 'Quadruplica'], c: 1, e: 'Velocidade ao quadrado: 2² = 4.' },
  'fis-2-2': { apos: 1, p: 'Numa montanha-russa sem atrito, embaixo a energia é quase toda…', o: ['Cinética', 'Potencial'], c: 0, e: 'A altura virou velocidade.' },
  'fis-2-3': { apos: 0, p: 'Segurar um peso parado no ar realiza trabalho mecânico sobre ele?', o: ['Sim', 'Não'], c: 1, e: 'Sem deslocamento, W = F · d = 0.' },
  'fis-3-1': { apos: 1, p: 'Um planeta longe do Sol anda…', o: ['Mais devagar', 'Mais rápido'], c: 0, e: 'Para varrer a mesma área, anda menos quando está longe.' },
  'fis-3-2': { apos: 1, p: 'Se a distância cai pela metade, a força gravitacional…', o: ['Fica 4 vezes maior', 'Fica 2 vezes maior'], c: 0, e: 'Inverso do quadrado: (1/2)² = 1/4 no denominador.' },
  'fis-3-3': { apos: 0, p: 'Um satélite em órbita está…', o: ['Caindo o tempo todo', 'Livre da gravidade'], c: 0, e: 'Cai, mas anda tão rápido para o lado que nunca chega ao chão.' },
  'fis-4-1': { apos: 1, p: 'No som, o ar vibra…', o: ['Na mesma direção da onda', 'Perpendicular à onda'], c: 0, e: 'O som é longitudinal.' },
  'fis-4-2': { apos: 1, p: 'Um apito de cachorro, inaudível para nós, emite…', o: ['Ultrassom', 'Infrassom'], c: 0, e: 'Frequências acima de 20.000 Hz.' },
  'fis-4-3': { apos: 0, p: 'Qual faixa tem mais energia?', o: ['Raios gama', 'Ondas de rádio'], c: 0, e: 'Menor comprimento de onda, maior energia.' }
});
