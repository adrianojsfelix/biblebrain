/* Aulas ilustradas de Matemática: unidades 2 a 4 (álgebra, geometria plana, funções). */
Object.assign(window.FIG = window.FIG || {}, {
  'azulejos': `<svg viewBox="0 0 400 210" role="img" aria-label="Termos semelhantes: três barras x mais duas barras x dão cinco barras x; já x e y são peças diferentes e não se juntam">
    <g class="a" stroke="var(--c)"><rect x="20" y="30" width="20" height="70" rx="4"/><rect x="46" y="30" width="20" height="70" rx="4"/><rect x="72" y="30" width="20" height="70" rx="4"/>
    <rect x="130" y="30" width="20" height="70" rx="4"/><rect x="156" y="30" width="20" height="70" rx="4"/></g>
    <g class="a"><rect x="232" y="30" width="20" height="70" rx="4"/><rect x="258" y="30" width="20" height="70" rx="4"/><rect x="284" y="30" width="20" height="70" rx="4"/><rect x="310" y="30" width="20" height="70" rx="4"/><rect x="336" y="30" width="20" height="70" rx="4"/></g>
    <text x="111" y="72" text-anchor="middle" class="g">+</text><text x="205" y="72" text-anchor="middle" class="g">=</text>
    <g text-anchor="middle" font-weight="800"><text x="56" y="120">3x</text><text x="153" y="120">2x</text><text x="294" y="120" class="c">5x</text></g>
    <rect x="60" y="148" width="20" height="50" rx="4" class="a"/><rect x="110" y="160" width="26" height="26" rx="4" fill="#3b82f6"/>
    <text x="95" y="178" text-anchor="middle" font-weight="800">+</text>
    <text x="54" y="178" text-anchor="end" font-weight="800">3x</text><text x="142" y="178" font-weight="800">2y</text>
    <text x="190" y="170" class="m">peças diferentes:</text><text x="190" y="188" class="c">3x + 2y não se junta</text></svg>`,
  'distributiva': `<svg viewBox="0 0 400 210" role="img" aria-label="Propriedade distributiva como área: um retângulo de altura 2 e largura x mais 3 tem área 2x mais 6">
    <rect x="70" y="40" width="180" height="100" class="a3" stroke="var(--c)" stroke-width="3"/><rect x="250" y="40" width="90" height="100" class="ouro" opacity=".5" stroke="var(--ink)" stroke-width="2"/>
    <rect x="250" y="40" width="90" height="100" fill="none" stroke="var(--c)" stroke-width="3"/>
    <text x="160" y="98" text-anchor="middle" class="g c">2 · x</text><text x="295" y="98" text-anchor="middle" class="g">2 · 3</text>
    <text x="160" y="28" text-anchor="middle" font-weight="800">x</text><text x="295" y="28" text-anchor="middle" font-weight="800">3</text>
    <text x="56" y="96" text-anchor="end" font-weight="800">2</text>
    <text x="200" y="176" text-anchor="middle" class="g">2(x + 3) = <tspan class="c">2x</tspan> + 6</text>
    <text x="200" y="200" text-anchor="middle" class="m">o fator multiplica cada termo do parêntese</text></svg>`,
  'balanca': `<svg viewBox="0 0 400 215" role="img" aria-label="Uma equação é uma balança equilibrada: dois pacotes x e três cubos de um lado, onze cubos do outro">
    <path d="M200 70v110M170 190h60l-30-14z" class="s" stroke-width="4"/><path d="M60 70h280" class="s" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 70l-30 60M70 70l30 60M330 70l-30 60M330 70l30 60" class="ln" stroke-width="1.5"/>
    <path d="M30 130h80M290 130h80" class="s" stroke-width="4" stroke-linecap="round"/>
    <rect x="34" y="98" width="24" height="30" rx="4" class="a"/><rect x="60" y="98" width="24" height="30" rx="4" class="a"/>
    <text x="46" y="118" text-anchor="middle" class="w">x</text><text x="72" y="118" text-anchor="middle" class="w">x</text>
    <g class="ouro"><rect x="88" y="114" width="13" height="14" rx="2"/><rect x="88" y="99" width="13" height="14" rx="2"/><rect x="102" y="114" width="13" height="14" rx="2"/></g>
    <g class="ouro"><rect x="294" y="114" width="13" height="14" rx="2"/><rect x="308" y="114" width="13" height="14" rx="2"/><rect x="322" y="114" width="13" height="14" rx="2"/><rect x="336" y="114" width="13" height="14" rx="2"/><rect x="350" y="114" width="13" height="14" rx="2"/>
    <rect x="294" y="99" width="13" height="14" rx="2"/><rect x="308" y="99" width="13" height="14" rx="2"/><rect x="322" y="99" width="13" height="14" rx="2"/><rect x="336" y="99" width="13" height="14" rx="2"/><rect x="350" y="99" width="13" height="14" rx="2"/>
    <rect x="322" y="84" width="13" height="14" rx="2"/></g>
    <text x="70" y="156" text-anchor="middle" font-weight="800">2x + 3</text><text x="330" y="156" text-anchor="middle" font-weight="800">11</text>
    <text x="200" y="40" text-anchor="middle" class="c">o que faz de um lado, faz do outro</text></svg>`,
  'passos': `<svg viewBox="0 0 400 220" role="img" aria-label="Resolvendo 2x mais 3 igual a 11: tira 3 dos dois lados, 2x igual a 8; divide por 2, x igual a 4">
    <g text-anchor="middle" font-size="22" font-weight="800">
    <rect x="110" y="10" width="180" height="40" rx="12" class="so" stroke="var(--line)" stroke-width="2"/><text x="200" y="38">2x + 3 = 11</text>
    <rect x="110" y="88" width="180" height="40" rx="12" class="so" stroke="var(--line)" stroke-width="2"/><text x="200" y="116">2x = 8</text>
    <rect x="110" y="166" width="180" height="40" rx="12" class="a"/><text x="200" y="194" class="w">x = 4</text></g>
    <path d="M200 52v32M193 76l7 8 7-8M200 130v32M193 154l7 8 7-8" class="sa" stroke-width="3"/>
    <text x="214" y="74" class="c">− 3 dos dois lados</text><text x="214" y="152" class="c">÷ 2 dos dois lados</text>
    <text x="100" y="182" text-anchor="end" class="m">confira:</text><text x="100" y="198" text-anchor="end" class="m">2·4 + 3 = 11</text></svg>`,
  'delta-casos': `<svg viewBox="0 0 400 200" role="img" aria-label="O discriminante decide: com delta positivo a parábola corta o eixo em dois pontos; com delta zero, toca em um; com delta negativo, não toca">
    <g class="ln" stroke-width="2"><path d="M14 120h112M144 120h112M274 120h112"/></g>
    <path d="M30 40Q70 200 110 40" class="sa" stroke-width="3"/><path d="M160 40Q200 200 240 40" class="sa" stroke-width="3"/><path d="M290 30Q330 150 370 30" class="sa" stroke-width="3"/>
    <circle cx="48" cy="120" r="5" class="ouro"/><circle cx="92" cy="120" r="5" class="ouro"/><circle cx="200" cy="120" r="5" class="ouro"/>
    <g text-anchor="middle"><text x="70" y="156" class="c">Δ &gt; 0</text><text x="200" y="156" class="c">Δ = 0</text><text x="330" y="156" class="c">Δ &lt; 0</text>
    <text x="70" y="176" class="m">duas raízes</text><text x="200" y="176" class="m">uma raiz</text><text x="330" y="176" class="m">nenhuma real</text></g></svg>`,
  'bhaskara': `<svg viewBox="0 0 400 220" role="img" aria-label="A fórmula de Bhaskara aplicada a x ao quadrado menos 5x mais 6: delta igual a 1, raízes 3 e 2">
    <rect x="14" y="12" width="372" height="92" rx="16" class="a3" stroke="var(--c)" stroke-width="2"/>
    <text x="40" y="52" font-size="20" font-weight="800">Δ = b² − 4ac</text>
    <text x="232" y="44" text-anchor="middle" font-size="20" font-weight="800">−b ± √Δ</text><path d="M180 52h104" class="s" stroke-width="2.5"/><text x="232" y="76" text-anchor="middle" font-size="20" font-weight="800">2a</text>
    <text x="174" y="60" text-anchor="end" font-size="20" font-weight="800">x =</text>
    <text x="300" y="60" class="m">a fórmula</text>
    <text x="200" y="130" text-anchor="middle">x² − 5x + 6 = 0 → a = 1, b = −5, c = 6</text>
    <text x="200" y="156" text-anchor="middle">Δ = 25 − 24 = <tspan class="c">1</tspan></text>
    <text x="200" y="182" text-anchor="middle">x = (5 ± 1) ÷ 2 → <tspan class="c">3 e 2</tspan></text>
    <text x="200" y="208" text-anchor="middle" class="m">confira: soma 5 = −b/a · produto 6 = c/a</text></svg>`,
  'tipos-angulo': `<svg viewBox="0 0 400 180" role="img" aria-label="Os tipos de ângulo: agudo menor que 90 graus, reto igual a 90, obtuso entre 90 e 180, raso igual a 180">
    <g class="s" stroke-width="3"><path d="M20 120h70M20 120l58-40"/><path d="M120 120h70M120 120V50"/><path d="M220 120h70M220 120l-26-62"/><path d="M310 120h80"/></g>
    <path d="M46 120a26 26 0 0 0-5-15" class="sa" stroke-width="3"/><path d="M120 104h16v16" class="sa" stroke-width="2.5"/><path d="M246 120a26 26 0 0 0-36-24" class="sa" stroke-width="3"/><path d="M376 120a26 26 0 0 0-52 0" class="sa" stroke-width="3"/>
    <circle cx="350" cy="120" r="4" class="ink"/>
    <g text-anchor="middle"><text x="55" y="150" class="c">agudo</text><text x="155" y="150" class="c">reto</text><text x="255" y="150" class="c">obtuso</text><text x="350" y="150" class="c">raso</text>
    <text x="55" y="168" class="m">&lt; 90°</text><text x="155" y="168" class="m">90°</text><text x="255" y="168" class="m">90° a 180°</text><text x="350" y="168" class="m">180°</text></g></svg>`,
  'soma-triangulo': `<svg viewBox="0 0 400 200" role="img" aria-label="Recortando os três cantos de um triângulo e juntando-os, eles formam uma linha reta: 180 graus">
    <path d="M20 160L170 160L110 40z" class="a3" stroke="var(--c)" stroke-width="3"/>
    <path d="M20 160H52A32 32 0 0 0 39.2 134.4Z" fill="#e5484d"/><path d="M170 160H140A30 30 0 0 1 156.6 133.2Z" fill="#3b82f6"/><path d="M110 40L94.4 60.8A26 26 0 0 0 121.6 63.2Z" fill="var(--gold)"/>
    <path d="M186 110h30m-8-7 8 7-8 7" class="s"/>
    <path d="M230 160H390" class="s" stroke-width="3"/>
    <path d="M310 160L250 160A60 60 0 0 1 280 108Z" fill="#e5484d"/><path d="M310 160L280 108A60 60 0 0 1 345 111Z" fill="var(--gold)"/><path d="M310 160L345 111A60 60 0 0 1 370 160Z" fill="#3b82f6"/>
    <text x="310" y="186" text-anchor="middle" class="c">os três juntos: 180°</text></svg>`,
  'pitagoras': `<svg viewBox="0 0 400 240" role="img" aria-label="Teorema de Pitágoras: no triângulo retângulo de catetos 3 e 4, os quadrados dos catetos, 9 e 16, somam o quadrado da hipotenusa, 25">
    <path d="M50 90h60v60H50z" fill="#3b82f6" opacity=".35" stroke="#3b82f6" stroke-width="2"/>
    <path d="M110 150h80v80h-80z" class="ouro" opacity=".45" stroke="var(--gold)" stroke-width="2"/>
    <path d="M110 90L190 150L250 70L170 10z" class="a3" stroke="var(--c)" stroke-width="2"/>
    <path d="M110 90V150H190z" class="bg" stroke="var(--ink)" stroke-width="3"/><path d="M110 138h12v12" class="s"/>
    <g text-anchor="middle" font-weight="900" font-size="20"><text x="80" y="127">9</text><text x="150" y="197">16</text><text x="180" y="88" class="c">25</text></g>
    <text x="262" y="96" class="m">catetos: 3 e 4</text><text x="262" y="114" class="m">hipotenusa: 5</text>
    <text x="262" y="140" class="g c">a² = b² + c²</text><text x="262" y="166" font-weight="800">25 = 9 + 16</text>
    <text x="262" y="196" class="m">só em triângulos</text><text x="262" y="212" class="m">retângulos</text></svg>`,
  'escada': `<svg viewBox="0 0 400 215" role="img" aria-label="Uma escada de 5 metros apoiada na parede, com o pé a 3 metros: pelo teorema de Pitágoras, ela chega a 4 metros de altura">
    <path d="M40 190H360" class="s" stroke-width="3"/><rect x="250" y="40" width="22" height="150" class="mu" opacity=".5"/>
    <path d="M160 190L250 70" stroke="#c98a5a" stroke-width="7" stroke-linecap="round"/><path d="M172 174l12 9M184 158l12 9M196 142l12 9M208 126l12 9M220 110l12 9M232 94l12 9" stroke="#c98a5a" stroke-width="3"/>
    <path d="M160 204h90M290 70v120" class="sa" stroke-width="2"/><path d="M250 178h-12v12" class="s"/>
    <text x="205" y="212" text-anchor="middle" font-weight="800">3 m</text><text x="194" y="128" text-anchor="end" font-weight="800">5 m</text><text x="300" y="136" class="c g">? = 4 m</text>
    <text x="300" y="160" class="m">5² − 3² = 16</text></svg>`,
  'areas': `<svg viewBox="0 0 400 210" role="img" aria-label="Fórmulas de área: retângulo 5 por 3 dá 15; triângulo de base 6 e altura 4 dá 12; círculo de raio 2 dá cerca de 12,56">
    <rect x="16" y="50" width="100" height="60" class="a3" stroke="var(--c)" stroke-width="3"/>
    <path d="M146 110h108L190 30z" class="a3" stroke="var(--c)" stroke-width="3"/><path d="M190 30v80" class="sm"/>
    <circle cx="330" cy="80" r="44" class="a3" stroke="var(--c)" stroke-width="3"/><path d="M330 80h44" class="s" stroke-width="2"/><circle cx="330" cy="80" r="3" class="ink"/>
    <g font-size="12"><text x="66" y="126" text-anchor="middle">5</text><text x="122" y="84">3</text><text x="200" y="126" text-anchor="middle">6</text><text x="196" y="74">4</text><text x="352" y="74" text-anchor="middle">2</text></g>
    <g text-anchor="middle"><text x="66" y="160" class="c">b · h</text><text x="200" y="160" class="c">b · h ÷ 2</text><text x="330" y="160" class="c">π · r²</text>
    <text x="66" y="182" font-weight="800">= 15</text><text x="200" y="182" font-weight="800">= 12</text><text x="330" y="182" font-weight="800">≈ 12,56</text></g>
    <text x="200" y="206" text-anchor="middle" class="m">contorno do círculo: 2 · π · r</text></svg>`,
  'dobro-lado': `<svg viewBox="0 0 400 200" role="img" aria-label="Dobrar o lado de um quadrado multiplica a área por quatro: cabem quatro quadrados pequenos no grande">
    <rect x="50" y="80" width="50" height="50" class="a"/>
    <path d="M124 105h40m-8-7 8 7-8 7" class="s"/>
    <rect x="190" y="30" width="100" height="100" class="a3" stroke="var(--c)" stroke-width="3"/><rect x="190" y="80" width="50" height="50" class="a"/>
    <path d="M240 30v100M190 80h100" class="sa" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="75" y="150" text-anchor="middle">lado 1</text><text x="75" y="168" text-anchor="middle" class="m">área 1</text>
    <text x="240" y="150" text-anchor="middle">lado 2</text><text x="240" y="168" text-anchor="middle" class="c">área 4</text>
    <text x="310" y="74" class="m">dobra o lado,</text><text x="310" y="92" class="c">área × 4</text></svg>`,
  'maquina-funcao': `<svg viewBox="0 0 400 200" role="img" aria-label="Uma função é uma máquina: entra x igual a 3, a regra 2x mais 1 é aplicada e sai 7">
    <path d="M120 50h160l-20 90H140z" class="a3" stroke="var(--c)" stroke-width="3"/>
    <text x="200" y="94" text-anchor="middle" class="g c">f(x) = 2x + 1</text>
    <circle cx="200" cy="22" r="18" class="ouro"/><text x="200" y="28" text-anchor="middle" font-weight="900">3</text>
    <circle cx="200" cy="172" r="18" class="a"/><text x="200" y="178" text-anchor="middle" class="w">7</text>
    <text x="40" y="28" class="m">entrada (x)</text><text x="40" y="178" class="m">saída (y)</text>
    <text x="250" y="178" font-size="13">f(3) = 2·3 + 1 = 7</text>
    <text x="300" y="28" class="m" font-size="11">cada x: um só y</text></svg>`,
  'taxi': `<svg viewBox="0 0 400 220" role="img" aria-label="Gráfico do preço de um táxi: 5 reais fixos mais 2 reais por quilômetro; 10 quilômetros custam 25 reais">
    <path d="M60 190H370M60 190V20" class="s"/><path d="M362 184l8 6-8 6M54 28l6-8 6 8" class="s"/>
    <path d="M60 165L330 40" class="sa" stroke-width="4"/>
    <circle cx="60" cy="165" r="6" class="ouro"/><circle cx="330" cy="40" r="6" class="ouro"/>
    <path d="M330 40V190M60 40H330" class="sm"/>
    <text x="52" y="169" text-anchor="end" font-size="12">5</text><text x="52" y="44" text-anchor="end" font-size="12">25</text><text x="330" y="206" text-anchor="middle" font-size="12">10</text>
    <text x="370" y="212" text-anchor="end" class="m">km</text><text x="66" y="18" class="m">R$</text>
    <text x="150" y="104" class="c" transform="rotate(-25 150 104)">P = 5 + 2 · km</text></svg>`,
  'reta-coef': `<svg viewBox="0 0 400 210" role="img" aria-label="Na função afim, a decide a inclinação: com a positivo a reta sobe, com a negativo desce; b é onde a reta corta o eixo y">
    <g class="s"><path d="M20 160H180M70 200V20"/><path d="M220 160H380M270 200V20"/></g>
    <path d="M30 200L170 40" class="sa" stroke-width="3.5"/><circle cx="70" cy="154" r="5" class="ouro"/>
    <path d="M230 40L370 200" stroke="#3b82f6" stroke-width="3.5"/><circle cx="270" cy="86" r="5" class="ouro"/>
    <text x="150" y="90" class="c">a &gt; 0</text><text x="150" y="108" class="m">sobe</text>
    <text x="330" y="100" style="fill:#3b82f6" font-weight="800">a &lt; 0</text><text x="330" y="118" class="m">desce</text>
    <text x="100" y="196" class="m" font-size="11">corta o eixo y em b</text></svg>`,
  'raiz-reta': `<svg viewBox="0 0 400 215" role="img" aria-label="Gráfico de f de x igual a 3x menos 6: corta o eixo y em menos 6 e o eixo x em 2, a raiz">
    <path d="M30 100H370M120 205V10" class="s"/>
    <g class="ln"><path d="M150 96v8M180 96v8M210 96v8M240 96v8M90 96v8M116 70h8M116 40h8M116 130h8M116 160h8M116 190h8"/></g>
    <path d="M96 220L236 10" class="sa" stroke-width="3.5"/>
    <circle cx="180" cy="100" r="6" class="ouro"/><circle cx="120" cy="190" r="6" fill="#3b82f6"/>
    <text x="186" y="120" font-weight="800">raiz: x = 2</text><text x="128" y="204" font-size="13" font-weight="800">−6 (é o b)</text>
    <text x="250" y="46" class="c g">f(x) = 3x − 6</text><text x="250" y="70" class="m">3x − 6 = 0 → x = 2</text><text x="250" y="88" class="m">raiz = −b/a</text></svg>`,
  'parabolas': `<svg viewBox="0 0 400 210" role="img" aria-label="Parábolas: com a positivo a boca é para cima e o vértice é um mínimo; com a negativo a boca é para baixo e o vértice é um máximo">
    <path d="M30 30Q100 230 170 30" class="sa" stroke-width="3.5"/><circle cx="100" cy="130" r="6" class="ouro"/>
    <path d="M230 170Q300 -30 370 170" stroke="#3b82f6" stroke-width="3.5" fill="none"/><circle cx="300" cy="70" r="6" class="ouro"/>
    <text x="100" y="156" text-anchor="middle" class="m">mínimo</text><text x="300" y="56" text-anchor="middle" class="m">máximo</text>
    <text x="100" y="186" text-anchor="middle" class="c">a &gt; 0: boca para cima</text><text x="300" y="196" text-anchor="middle" style="fill:#3b82f6" font-weight="800">a &lt; 0: boca para baixo</text>
    <text x="200" y="22" text-anchor="middle" class="m">vértice em x = −b/2a</text></svg>`,
  'exponencial': `<svg viewBox="0 0 400 220" role="img" aria-label="Crescimento exponencial: uma bactéria que se divide a cada hora vira 1, 2, 4, 8, 16 e 32">
    <path d="M30 180H380" class="s"/>
    <g class="a"><rect x="44" y="175" width="36" height="5" rx="2"/><rect x="100" y="170" width="36" height="10" rx="2"/><rect x="156" y="160" width="36" height="20" rx="2"/><rect x="212" y="140" width="36" height="40" rx="2"/><rect x="268" y="100" width="36" height="80" rx="2"/><rect x="324" y="20" width="36" height="160" rx="2"/></g>
    <g text-anchor="middle" font-weight="800"><text x="62" y="166">1</text><text x="118" y="162">2</text><text x="174" y="152">4</text><text x="230" y="132">8</text><text x="286" y="92">16</text><text x="342" y="14" font-size="13">32</text>
    <g class="m" font-weight="400"><text x="62" y="198">0 h</text><text x="118" y="198">1 h</text><text x="174" y="198">2 h</text><text x="230" y="198">3 h</text><text x="286" y="198">4 h</text><text x="342" y="198">5 h</text></g></g>
    <text x="40" y="40" class="c">cada hora: × 2</text><text x="40" y="58" class="m">2⁵ = 32</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'mat-2-1': [
    { h: 'Letras no lugar de números',
      txt: '<p>Na álgebra, letras como <b>x</b> representam números que podem variar. Uma <b>expressão algébrica</b> mistura números, letras e operações: <b>2x + 1</b>.</p><p>Para achar o <b>valor numérico</b>, troque a letra pelo número: se x = 4, então 2x + 1 = 2·4 + 1 = <b>9</b>.</p>' },
    { h: 'Termos semelhantes', fig: 'azulejos', leg: 'Só se juntam peças iguais.',
      txt: '<p>Só se somam <b>termos semelhantes</b> (mesma parte literal): <b>3x + 2x = 5x</b>; <b>3x − x = 2x</b>. Mas 3x + 2y não se junta.</p><p>Atenção à pegadinha: <b>x + x = 2x</b> (somar), enquanto <b>x · x = x²</b> (multiplicar).</p>',
      nota: ['atencao', 'x + x = 2x, e não x². O quadrado aparece só quando se multiplica.'] },
    { h: 'Distributiva', fig: 'distributiva', leg: 'A área explica a regra.',
      txt: '<p>A <b>propriedade distributiva</b> multiplica o fator por <b>cada termo</b> do parêntese: 2(x + 3) = 2x + 6; 2(x + 1) = 2x + 2; e <b>3(x − 2) = 3x − 6</b>.</p>',
      nota: ['lembre', 'Junte só termos semelhantes. x + x = 2x; x·x = x². O fator de fora multiplica tudo dentro do parêntese.'] }
  ],
  'mat-2-2': [
    { h: 'A balança', fig: 'balanca', leg: 'Equação é equilíbrio.',
      txt: '<p>Uma <b>equação</b> é uma igualdade com um valor desconhecido. Resolver é descobrir o valor que a torna verdadeira.</p><p>A regra de ouro: <b>o que você faz de um lado, faz do outro</b>. Use a <b>operação inversa</b>: soma vira subtração, multiplicação vira divisão.</p>' },
    { h: 'Passo a passo', fig: 'passos', leg: 'Isolando o x.',
      txt: '<p>2x + 3 = 11 → tire 3: 2x = 8 → divida por 2: <b>x = 4</b>. Sempre confira.</p><p>Mais exemplos: x + 7 = 10 → <b>x = 3</b>. x / 3 = 5 → multiplique por 3: <b>x = 15</b>.</p>' },
    { h: 'x dos dois lados e problemas',
      txt: '<p>Junte os x de um lado e os números do outro: 5x − 2 = 3x + 6 → 5x − 3x = 6 + 2 → 2x = 8 → <b>x = 4</b>.</p><p>Problemas viram equação: "um número somado ao seu dobro dá 27" → x + 2x = 27 → 3x = 27 → <b>x = 9</b>.</p>',
      nota: ['lembre', 'Faça o mesmo dos dois lados. Use a operação inversa. Termine conferindo o resultado na equação original.'] }
  ],
  'mat-2-3': [
    { h: 'A forma geral',
      txt: '<p>A equação do 2º grau tem a forma <b>ax² + bx + c = 0</b>, com a ≠ 0. Ela pode ter <b>até duas soluções</b>, as raízes.</p><p>Casos simples dispensam fórmula: x² = 49 → x = <b>7 ou −7</b> (os dois ao quadrado dão 49).</p>' },
    { h: 'O discriminante', fig: 'delta-casos', leg: 'Δ diz quantas raízes há.',
      txt: '<p>Calcule primeiro <b>Δ = b² − 4ac</b>.</p><ul><li><b>Δ &gt; 0</b>: duas raízes reais diferentes.</li><li><b>Δ = 0</b>: uma raiz real. Ex.: x² + 2x + 1 = 0 tem Δ = 4 − 4 = <b>0</b>.</li><li><b>Δ &lt; 0</b>: nenhuma raiz real.</li></ul>' },
    { h: 'Bhaskara', fig: 'bhaskara', leg: 'Um exemplo completo.',
      txt: '<p>As raízes saem de <b>x = (−b ± √Δ) / 2a</b>. Para x² − 5x + 6 = 0, as raízes são <b>2 e 3</b>.</p><p>Atalho útil: a <b>soma das raízes é −b/a</b> e o <b>produto é c/a</b>.</p>',
      nota: ['lembre', 'Δ = b² − 4ac. Δ > 0: duas; Δ = 0: uma; Δ < 0: nenhuma real. x = (−b ± √Δ)/2a. Soma −b/a, produto c/a.'] }
  ],
  'mat-3-1': [
    { h: 'Tipos de ângulo', fig: 'tipos-angulo', leg: 'O ângulo reto é a referência.',
      txt: '<p><b>Agudo</b>: menor que 90°. <b>Reto</b>: 90°. <b>Obtuso</b>: entre 90° e 180° (como 120°). <b>Raso</b>: 180°, uma linha reta.</p>' },
    { h: 'A soma dos ângulos', fig: 'soma-triangulo', leg: 'Recorte os cantos e junte.',
      txt: '<p>Em <b>qualquer triângulo</b>, os ângulos internos somam <b>180°</b>. Se dois medem 50° e 60°, o terceiro é 180 − 110 = <b>70°</b>.</p><p>Num polígono de n lados, a soma é <b>(n − 2) · 180°</b>: o quadrilátero soma <b>360°</b>.</p>' },
    { h: 'Pelos lados',
      txt: '<ul><li><b>Equilátero</b>: 3 lados iguais; cada ângulo mede <b>60°</b> (180 ÷ 3).</li><li><b>Isósceles</b>: 2 lados iguais.</li><li><b>Escaleno</b>: todos diferentes.</li></ul>',
      nota: ['lembre', 'Agudo < 90° < obtuso < 180° (raso). Triângulo: 180°. Quadrilátero: 360°. Equilátero: 60° cada.'] }
  ],
  'mat-3-2': [
    { h: 'Os nomes dos lados',
      txt: '<p>Num <b>triângulo retângulo</b>, o lado oposto ao ângulo reto é a <b>hipotenusa</b> (a, o maior lado); os outros dois são os <b>catetos</b> (b e c).</p>' },
    { h: 'O teorema', fig: 'pitagoras', leg: 'Áreas que se encaixam.',
      txt: '<p style="text-align:center;font-size:20px"><b>a² = b² + c²</b></p><p>Catetos 3 e 4: a² = 9 + 16 = 25, então a = <b>5</b>. Hipotenusa 13 e cateto 5: c² = 169 − 25 = 144, então c = <b>12</b>.</p><p>Atenção: <b>só vale para triângulos retângulos</b>.</p>' },
    { h: 'Na prática', fig: 'escada', leg: 'Pitágoras resolve a escada.',
      txt: '<p>Ternos famosos: <b>3, 4, 5</b>; 6, 8, 10; <b>5, 12, 13</b>. A diagonal de um quadrado de lado ℓ mede <b>ℓ√2</b>: com lado 1, a diagonal é √2.</p>',
      nota: ['lembre', 'a² = b² + c², só em triângulos retângulos. Ternos: 3-4-5, 6-8-10, 5-12-13. Diagonal do quadrado: ℓ√2.'] }
  ],
  'mat-3-3': [
    { h: 'Contorno e superfície',
      txt: '<p><b>Perímetro</b> é a soma dos lados, o contorno. <b>Área</b> é a medida da superfície, em unidades quadradas, como m².</p><p>Um retângulo de 5 por 3 tem perímetro 5 + 3 + 5 + 3 = 16 e área 5 × 3 = 15.</p>' },
    { h: 'As fórmulas', fig: 'areas', leg: 'Três figuras, três fórmulas.',
      txt: '<ul><li>Retângulo: <b>b · h</b>.</li><li>Triângulo: <b>b · h ÷ 2</b> (base 6, altura 4: 12).</li><li>Círculo: <b>π · r²</b> (raio 2: 3,14 × 4 ≈ 12,56).</li><li>Circunferência (o contorno): <b>2 · π · r</b>, com π ≈ 3,14.</li></ul>' },
    { h: 'Cuidado com a escala', fig: 'dobro-lado', leg: 'Área cresce ao quadrado.',
      txt: '<p>Se você <b>dobra o lado</b> de um quadrado, a área fica <b>4 vezes maior</b>, não 2. Por isso uma pizza de 40 cm tem quatro vezes mais pizza que uma de 20 cm.</p>',
      nota: ['lembre', 'Retângulo b·h; triângulo b·h÷2; círculo πr²; circunferência 2πr. Lado × 2 → área × 4.'] }
  ],
  'mat-4-1': [
    { h: 'Uma máquina de regras', fig: 'maquina-funcao', leg: 'Entra um número, sai outro.',
      txt: '<p>Uma <b>função</b> associa cada entrada (x) a <b>exatamente um</b> valor de saída (y). Escrevemos <b>f(x)</b>. Um mesmo x nunca pode dar dois y diferentes.</p><p>Com f(x) = 2x + 1: f(3) = 2·3 + 1 = <b>7</b>. Com f(x) = x²: f(−3) = (−3)·(−3) = <b>9</b>.</p>' },
    { h: 'Domínio e imagem',
      txt: '<p>O conjunto de entradas possíveis é o <b>domínio</b>; o de saídas, a <b>imagem</b>. O <b>gráfico</b> no plano cartesiano mostra a relação: cada ponto é um par (x, y).</p>' },
    { h: 'Funções no dia a dia', fig: 'taxi', leg: 'O táxi é uma função.',
      txt: '<p>O preço da corrida depende dos quilômetros; a conta de luz depende do consumo. Um táxi que cobra R$ 5 fixos mais R$ 2 por km: P = 5 + 2·km. Em 10 km: 5 + 20 = <b>R$ 25</b>.</p>',
      nota: ['lembre', 'Função: cada x tem exatamente um y. f(3) = troque x por 3. Domínio = entradas; imagem = saídas.'] }
  ],
  'mat-4-2': [
    { h: 'A reta', fig: 'reta-coef', leg: 'O sinal de a decide.',
      txt: '<p>A <b>função afim</b> tem a forma <b>f(x) = ax + b</b>, e seu gráfico é sempre uma <b>reta</b>.</p><ul><li><b>a</b> é o coeficiente angular: se <b>a &gt; 0</b>, a função é <b>crescente</b>; se <b>a &lt; 0</b>, <b>decrescente</b> (como −2x + 5).</li><li><b>b</b> é onde a reta <b>corta o eixo y</b>: em 4x + 7, corta em 7.</li></ul>' },
    { h: 'A raiz', fig: 'raiz-reta', leg: 'Onde a reta cruza o eixo x.',
      txt: '<p>A <b>raiz</b> é o x em que f(x) = 0, ou seja, <b>x = −b/a</b>. Em f(x) = 3x − 6: 3x − 6 = 0 → x = <b>2</b>.</p>',
      nota: ['lembre', 'f(x) = ax + b: reta. a > 0 sobe; a < 0 desce. b: corte no eixo y. Raiz: −b/a.'] }
  ],
  'mat-4-3': [
    { h: 'A parábola', fig: 'parabolas', leg: 'O sinal de a vira a boca.',
      txt: '<p>A <b>função quadrática</b>, f(x) = ax² + bx + c, tem como gráfico uma <b>parábola</b>. Se a &gt; 0, a boca fica <b>para cima</b>, com um ponto mínimo; se a &lt; 0, <b>para baixo</b>, com um máximo.</p><p>O <b>vértice</b> fica em <b>x = −b/2a</b>. Em x² − 4x + 3: x = 4/2 = <b>2</b>.</p>' },
    { h: 'A exponencial', fig: 'exponencial', leg: 'Dobrando a cada hora.',
      txt: '<p>A <b>função exponencial</b>, f(x) = aˣ, cresce cada vez mais rápido. Uma bactéria que se divide a cada hora vira 2, 4, 8, 16, <b>32</b> em 5 horas (2⁵).</p>' },
    { h: 'Juros compostos',
      txt: '<p>Juros compostos são exponenciais: <b>M = C · (1 + i)ⁿ</b>. R$ 1.000 a 10% ao ano: depois de 1 ano, 1.100; depois de 2, 1.100 × 1,1 = <b>R$ 1.210</b>. Os juros incidem sobre os juros.</p>',
      nota: ['lembre', 'Quadrática: parábola; a > 0 boca para cima; vértice em −b/2a. Exponencial: multiplica sempre pelo mesmo fator. M = C(1+i)ⁿ.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'mat-2-1': [
    { t: 'lacuna', frase: '4x + x − 2x = ___', o: ['3x', '5x', '2x', '3x²'], c: 0, e: '4 + 1 − 2 = 3.' },
    { t: 'lacuna', frase: 'Se x = 5, a expressão 3x − 4 vale ___.', o: ['11', '19', '35', '1'], c: 0, e: '3·5 − 4 = 11.' }
  ],
  'mat-2-2': [
    { t: 'ordem', p: 'Ordene os passos para resolver 3x − 5 = 10', itens: ['3x − 5 = 10', '3x = 15', 'x = 5', 'Conferir: 3·5 − 5 = 10'], e: 'Some 5 dos dois lados, depois divida por 3.' },
    { t: 'lacuna', frase: 'Em 4x = 20, divide-se os dois lados por 4 e x = ___.', o: ['5', '16', '80', '24'], c: 0, e: '20 ÷ 4.' }
  ],
  'mat-2-3': [
    { t: 'ordem', p: 'Ordene os passos para resolver uma equação do 2º grau', itens: ['Identificar a, b e c', 'Calcular Δ = b² − 4ac', 'Aplicar x = (−b ± √Δ) / 2a', 'Conferir as raízes'], e: 'Sempre o Δ primeiro: ele diz quantas raízes há.' },
    { t: 'lacuna', frase: 'Em x² − 7x + 10 = 0, a soma das raízes é ___.', o: ['7', '−7', '10', '3'], c: 0, e: 'Soma = −b/a = 7 (as raízes são 2 e 5).' }
  ],
  'mat-3-1': [
    { t: 'lacuna', frase: 'Um pentágono tem ângulos internos somando ___.', o: ['540°', '360°', '720°', '180°'], c: 0, e: '(5 − 2) · 180 = 540.' },
    { t: 'pares', p: 'Associe cada triângulo', pares: [['Equilátero', '3 lados iguais'], ['Isósceles', '2 lados iguais'], ['Escaleno', 'Todos diferentes'], ['Retângulo', 'Um ângulo de 90°']], e: 'Os três primeiros olham os lados; o retângulo olha um ângulo.' }
  ],
  'mat-3-2': [
    { t: 'lacuna', frase: 'Catetos 6 e 8 dão hipotenusa ___.', o: ['10', '14', '12', '48'], c: 0, e: '36 + 64 = 100; √100 = 10.' },
    { t: 'ordem', p: 'Ordene os passos para achar a hipotenusa', itens: ['Elevar cada cateto ao quadrado', 'Somar os quadrados', 'Tirar a raiz quadrada'], e: 'a = √(b² + c²).' }
  ],
  'mat-3-3': [
    { t: 'lacuna', frase: 'O perímetro de um quadrado de lado 7 é ___.', o: ['28', '49', '14', '21'], c: 0, e: '4 × 7. A área seria 49.' },
    { t: 'pares', p: 'Associe cada medida', pares: [['Perímetro', 'Soma dos lados'], ['Área', 'Medida da superfície'], ['m²', 'Unidade de área'], ['2 · π · r', 'Contorno do círculo']], e: 'Perímetro é linha; área é superfície.' }
  ],
  'mat-4-1': [
    { t: 'lacuna', frase: 'Se f(x) = 3x − 1, então f(2) = ___.', o: ['5', '6', '7', '1'], c: 0, e: '3·2 − 1.' },
    { t: 'pares', p: 'Associe os termos', pares: [['Domínio', 'Entradas possíveis'], ['Imagem', 'Saídas obtidas'], ['f(x)', 'Valor da função em x'], ['Gráfico', 'Pares (x, y) no plano']], e: 'Entrada no domínio, saída na imagem.' }
  ],
  'mat-4-2': [
    { t: 'lacuna', frase: 'A raiz de f(x) = 2x + 8 é ___.', o: ['−4', '4', '8', '−8'], c: 0, e: '2x + 8 = 0 → x = −4.' },
    { t: 'lacuna', frase: 'f(x) = 5 − x é uma função ___.', o: ['decrescente', 'crescente', 'constante', 'quadrática'], c: 0, e: 'O coeficiente de x é −1, negativo.' }
  ],
  'mat-4-3': [
    { t: 'ordem', p: 'Do menor ao maior valor, com x = 5', itens: ['3x', 'x²', '2ˣ', '3ˣ'], e: '15, 25, 32 e 243: a exponencial dispara.' },
    { t: 'lacuna', frase: 'R$ 100 a 10% ao mês, juros compostos, viram ___ em 2 meses.', o: ['R$ 121', 'R$ 120', 'R$ 110', 'R$ 200'], c: 0, e: '100 × 1,1 × 1,1 = 121.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'mat-2-1': { apos: 1, p: 'Quanto é x · x?', o: ['x²', '2x'], c: 0, e: 'Multiplicar dá o quadrado; somar daria 2x.' },
  'mat-2-2': { apos: 0, p: 'Para isolar x em x + 4 = 9, você…', o: ['Tira 4 dos dois lados', 'Soma 4 só à direita'], c: 0, e: 'O que faz de um lado, faz do outro.' },
  'mat-2-3': { apos: 1, p: 'Se Δ = 16, a equação tem…', o: ['Duas raízes reais', 'Nenhuma raiz real'], c: 0, e: 'Δ positivo: duas raízes.' },
  'mat-3-1': { apos: 1, p: 'Dois ângulos de um triângulo somam 100°. O terceiro mede…', o: ['80°', '100°'], c: 0, e: '180 − 100.' },
  'mat-3-2': { apos: 1, p: 'Pitágoras vale para…', o: ['Triângulos retângulos', 'Qualquer triângulo'], c: 0, e: 'É preciso o ângulo reto.' },
  'mat-3-3': { apos: 1, p: 'A área de um triângulo de base 10 e altura 4 é…', o: ['20', '40'], c: 0, e: 'b · h ÷ 2.' },
  'mat-4-1': { apos: 0, p: 'Se f(x) = x + 5, então f(1) é…', o: ['6', '5'], c: 0, e: 'Troque x por 1.' },
  'mat-4-2': { apos: 0, p: 'f(x) = −3x + 2 é…', o: ['Decrescente', 'Crescente'], c: 0, e: 'a = −3, negativo.' },
  'mat-4-3': { apos: 1, p: 'Começando com 1 e dobrando a cada hora, em 3 horas há…', o: ['8', '6'], c: 0, e: '2³ = 8.' }
});
