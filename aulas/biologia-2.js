/* Aulas ilustradas de Biologia: unidades 2 a 4 (genética, evolução, ecologia). */
Object.assign(window.FIG = window.FIG || {}, {
  'dupla-helice': `<svg viewBox="0 0 400 220" role="img" aria-label="A dupla-hélice do DNA: duas fitas enroladas unidas por pares de bases, adenina com timina e citosina com guanina">
    <g stroke-width="7">
    <path d="M40 80V110" stroke="#e5484d"/><path d="M40 110V140" stroke="#ffb400"/>
    <path d="M60 70V110" stroke="#3b82f6"/><path d="M60 110V150" stroke="#1fa45a"/>
    <path d="M80 80V110" stroke="#ffb400"/><path d="M80 110V140" stroke="#e5484d"/>
    <path d="M120 80V110" stroke="#1fa45a"/><path d="M120 110V140" stroke="#3b82f6"/>
    <path d="M140 70V110" stroke="#e5484d"/><path d="M140 110V150" stroke="#ffb400"/>
    <path d="M160 80V110" stroke="#1fa45a"/><path d="M160 110V140" stroke="#3b82f6"/>
    <path d="M200 80V110" stroke="#3b82f6"/><path d="M200 110V140" stroke="#1fa45a"/>
    <path d="M220 70V110" stroke="#ffb400"/><path d="M220 110V150" stroke="#e5484d"/>
    <path d="M240 80V110" stroke="#e5484d"/><path d="M240 110V140" stroke="#ffb400"/>
    <path d="M280 80V110" stroke="#3b82f6"/><path d="M280 110V140" stroke="#1fa45a"/>
    <path d="M300 70V110" stroke="#1fa45a"/><path d="M300 110V150" stroke="#3b82f6"/>
    <path d="M320 80V110" stroke="#ffb400"/><path d="M320 110V140" stroke="#e5484d"/></g>
    <path d="M20 110Q60 30 100 110T180 110T260 110T340 110T380 70" class="sa" stroke-width="7"/>
    <path d="M20 110Q60 190 100 110T180 110T260 110T340 110T380 150" class="s" stroke-width="7"/>
    <text x="200" y="26" text-anchor="middle" class="m">Watson e Crick, 1953, com as imagens de Rosalind Franklin</text>
    <rect x="96" y="178" width="14" height="14" rx="3" fill="#e5484d"/><rect x="112" y="178" width="14" height="14" rx="3" fill="#ffb400"/><text x="132" y="190">A – T</text>
    <rect x="226" y="178" width="14" height="14" rx="3" fill="#3b82f6"/><rect x="242" y="178" width="14" height="14" rx="3" fill="#1fa45a"/><text x="262" y="190">C – G</text>
    <text x="200" y="212" text-anchor="middle" class="m">os pares são sempre os mesmos</text></svg>`,
  'dna-rna': `<svg viewBox="0 0 400 210" role="img" aria-label="DNA e RNA comparados: o DNA tem duas fitas, desoxirribose e timina; o RNA tem uma fita, ribose e uracila">
    <rect x="12" y="14" width="182" height="176" rx="16" class="a3"/><rect x="206" y="14" width="182" height="176" rx="16" class="so" stroke="var(--line)" stroke-width="2"/>
    <text x="103" y="40" text-anchor="middle" class="c g">DNA</text><text x="297" y="40" text-anchor="middle" class="g">RNA</text>
    <path d="M44 64q30 20 0 40t0 40M84 64q-30 20 0 40t0 40" class="sa" stroke-width="4"/>
    <path d="M276 64q30 20 0 40t0 40" class="s" stroke-width="4"/>
    <g font-size="13"><text x="104" y="76">2 fitas</text><text x="104" y="104">desoxirribose</text><text x="104" y="132">A T C G</text>
    <text x="304" y="76">1 fita</text><text x="304" y="104">ribose</text><text x="304" y="132">A <tspan class="c">U</tspan> C G</text></g>
    <text x="103" y="176" text-anchor="middle" class="m">guarda a receita</text><text x="297" y="176" text-anchor="middle" class="m">leva a receita</text>
    <text x="200" y="204" text-anchor="middle" class="m">no RNA, a uracila (U) entra no lugar da timina (T)</text></svg>`,
  'dogma': `<svg viewBox="0 0 400 215" role="img" aria-label="Do gene à proteína: no núcleo o DNA é copiado em RNA, a transcrição; no ribossomo o RNA é lido e vira proteína, a tradução">
    <ellipse cx="200" cy="104" rx="192" ry="94" class="a3"/>
    <circle cx="116" cy="104" r="62" class="bg" stroke="var(--c)" stroke-width="2.5"/>
    <text x="116" y="62" text-anchor="middle" class="m">núcleo</text>
    <path d="M84 84q16 10 0 20t0 20M104 84q-16 10 0 20t0 20" class="s" stroke-width="3"/><text x="94" y="150" text-anchor="middle" font-size="13">DNA</text>
    <path d="M118 104h22m-6-6 6 6-6 6" class="s"/>
    <path d="M150 90q8 6 0 14t0 14" class="sa" stroke-width="3"/><text x="150" y="134" text-anchor="middle" font-size="12" class="c">RNA</text>
    <path d="M164 104q40-10 80 4" class="sm"/>
    <ellipse cx="270" cy="96" rx="26" ry="16" class="a"/><ellipse cx="270" cy="118" rx="20" ry="12" class="a2"/>
    <g class="ouro"><circle cx="304" cy="80" r="7"/><circle cx="318" cy="70" r="7"/><circle cx="334" cy="66" r="7"/><circle cx="350" cy="72" r="7"/></g>
    <text x="270" y="150" text-anchor="middle" class="m">ribossomo</text><text x="336" y="100" text-anchor="middle" font-size="12">proteína</text>
    <text x="116" y="194" text-anchor="middle" class="c">transcrição</text><text x="296" y="194" text-anchor="middle" class="c">tradução</text></svg>`,
  'codons': `<svg viewBox="0 0 400 190" role="img" aria-label="O RNA é lido de três em três bases: cada códon, como AUG, GCU e UGG, indica um aminoácido">
    <g font-size="17" font-weight="900" text-anchor="middle">
    <rect x="30" y="40" width="102" height="40" rx="10" class="a3"/><text x="81" y="67" class="c">A U G</text>
    <rect x="148" y="40" width="102" height="40" rx="10" class="a3"/><text x="199" y="67" class="c">G C U</text>
    <rect x="266" y="40" width="102" height="40" rx="10" class="a3"/><text x="317" y="67" class="c">U G G</text></g>
    <path d="M81 84v26M199 84v26M317 84v26" class="sm"/>
    <circle cx="81" cy="128" r="18" class="ouro"/><circle cx="199" cy="128" r="18" fill="#3b82f6"/><circle cx="317" cy="128" r="18" class="bad"/>
    <path d="M99 128h82M217 128h82" class="s" stroke-width="3"/>
    <text x="81" y="168" text-anchor="middle" class="m">metionina</text><text x="199" y="168" text-anchor="middle" class="m">alanina</text><text x="317" y="168" text-anchor="middle" class="m">triptofano</text>
    <text x="200" y="24" text-anchor="middle" class="m">cada trinca de bases = um códon = um aminoácido</text></svg>`,
  'ervilhas': `<svg viewBox="0 0 400 225" role="img" aria-label="O experimento de Mendel: ervilha amarela cruzada com verde dá filhos todos amarelos; cruzando esses, volta a verde na proporção de 3 amarelas para 1 verde">
    <text x="20" y="44" class="m">pais</text><circle cx="150" cy="40" r="16" fill="#f2c200"/><text x="200" y="46" text-anchor="middle" class="g">×</text><circle cx="250" cy="40" r="16" fill="#5aa832"/>
    <text x="150" y="74" text-anchor="middle" class="m">AA</text><text x="250" y="74" text-anchor="middle" class="m">aa</text>
    <path d="M200 84v16" class="s"/>
    <text x="20" y="124" class="m">filhos</text><g fill="#f2c200"><circle cx="140" cy="118" r="14"/><circle cx="180" cy="118" r="14"/><circle cx="220" cy="118" r="14"/><circle cx="260" cy="118" r="14"/></g>
    <text x="330" y="124" class="m">todas Aa</text>
    <path d="M200 140v16" class="s"/>
    <text x="20" y="182" class="m">netos</text><g fill="#f2c200"><circle cx="140" cy="176" r="14"/><circle cx="180" cy="176" r="14"/><circle cx="220" cy="176" r="14"/></g><circle cx="260" cy="176" r="14" fill="#5aa832"/>
    <text x="330" y="182" class="c g">3 : 1</text>
    <text x="200" y="216" text-anchor="middle" class="m">o verde "sumiu" e voltou: estava escondido (recessivo)</text></svg>`,
  'punnett': `<svg viewBox="0 0 400 220" role="img" aria-label="Quadro de Punnett do cruzamento Aa vezes Aa: um AA, dois Aa e um aa">
    <text x="190" y="30" text-anchor="middle" class="m">pai Aa</text>
    <text x="48" y="124" text-anchor="middle" class="m">mãe Aa</text>
    <text x="150" y="56" text-anchor="middle" class="g c">A</text><text x="230" y="56" text-anchor="middle" class="g c">a</text>
    <text x="96" y="110" text-anchor="middle" class="g c">A</text><text x="96" y="186" text-anchor="middle" class="g c">a</text>
    <rect x="112" y="66" width="76" height="70" rx="8" class="a3"/><rect x="192" y="66" width="76" height="70" rx="8" class="a3"/>
    <rect x="112" y="140" width="76" height="70" rx="8" class="a3"/><rect x="192" y="140" width="76" height="70" rx="8" class="so" stroke="var(--line)" stroke-width="2"/>
    <circle cx="150" cy="92" r="11" fill="#f2c200"/><circle cx="230" cy="92" r="11" fill="#f2c200"/><circle cx="150" cy="166" r="11" fill="#f2c200"/><circle cx="230" cy="166" r="11" fill="#5aa832"/>
    <text x="150" y="124" text-anchor="middle">AA</text><text x="230" y="124" text-anchor="middle">Aa</text><text x="150" y="198" text-anchor="middle">Aa</text><text x="230" y="198" text-anchor="middle">aa</text>
    <text x="336" y="100" text-anchor="middle">genótipo</text><text x="336" y="120" text-anchor="middle" class="c">1 : 2 : 1</text>
    <text x="336" y="160" text-anchor="middle">fenótipo</text><text x="336" y="180" text-anchor="middle" class="c">3 : 1</text></svg>`,
  'girafas': `<svg viewBox="0 0 400 215" role="img" aria-label="Lamarck: a girafa estica o pescoço e passa isso aos filhos. Darwin: as girafas já variam, e as de pescoço mais longo sobrevivem e deixam mais filhotes">
    <rect x="10" y="10" width="186" height="168" rx="16" class="so" stroke="var(--line)" stroke-width="2"/><rect x="204" y="10" width="186" height="168" rx="16" class="a3"/>
    <text x="103" y="34" text-anchor="middle">Lamarck</text><text x="297" y="34" text-anchor="middle" class="c">Darwin</text>
    <g class="mu"><rect x="60" y="120" width="46" height="22" rx="8"/><path d="M98 124l14-60" stroke="var(--mut)" stroke-width="7" stroke-linecap="round"/><ellipse cx="116" cy="62" rx="10" ry="6"/></g>
    <path d="M64 142v22M100 142v22" class="s" stroke-width="4" opacity=".5"/><path d="M124 92v-24m-6 6 6-6 6 6" class="s"/>
    <text x="150" y="110" text-anchor="middle" class="m">estica</text>
    <g class="a"><rect x="226" y="132" width="34" height="18" rx="6"/><path d="M254 134l8-30" stroke="var(--c)" stroke-width="6" stroke-linecap="round"/>
    <rect x="276" y="128" width="34" height="18" rx="6"/><path d="M304 130l10-48" stroke="var(--c)" stroke-width="6" stroke-linecap="round"/>
    <rect x="326" y="134" width="34" height="18" rx="6" opacity=".35"/><path d="M354 136l6-20" stroke="var(--c)" stroke-width="6" stroke-linecap="round" opacity=".35"/></g>
    <path d="M330 60l30 30M360 60l-30 30" class="sm"/>
    <text x="103" y="198" text-anchor="middle" class="m">uso e desuso (não se confirmou)</text><text x="297" y="198" text-anchor="middle" class="m">variação + seleção</text></svg>`,
  'tentilhoes': `<svg viewBox="0 0 400 200" role="img" aria-label="Tentilhões de Galápagos: bicos grossos para quebrar sementes duras, finos para pegar insetos, médios para sementes pequenas">
    <g><circle cx="76" cy="84" r="34" class="a"/><circle cx="84" cy="74" r="5" class="bg"/><path d="M106 70l40 14-40 18z" class="ouro"/></g>
    <g><circle cx="200" cy="84" r="34" class="a"/><circle cx="208" cy="74" r="5" class="bg"/><path d="M230 76l30 8-30 8z" class="ouro"/></g>
    <g><circle cx="324" cy="84" r="34" class="a"/><circle cx="332" cy="74" r="5" class="bg"/><path d="M354 80l36 4-36 4z" class="ouro"/></g>
    <text x="76" y="144" text-anchor="middle">bico grosso</text><text x="76" y="162" text-anchor="middle" class="m">sementes duras</text>
    <text x="200" y="144" text-anchor="middle">bico médio</text><text x="200" y="162" text-anchor="middle" class="m">sementes pequenas</text>
    <text x="324" y="144" text-anchor="middle">bico fino</text><text x="324" y="162" text-anchor="middle" class="m">insetos</text>
    <text x="200" y="192" text-anchor="middle" class="c">cada bico combina com o alimento da sua ilha</text></svg>`,
  'homologos': `<svg viewBox="0 0 400 210" role="img" aria-label="Órgãos homólogos: braço humano, asa de morcego e nadadeira de baleia têm os mesmos ossos, úmero, rádio e ulna e dedos">
    <g stroke-linecap="round" fill="none">
    <path d="M70 30v54" stroke="var(--c)" stroke-width="10"/><path d="M66 88l-6 50M74 88l6 50" stroke="#f2a900" stroke-width="6"/><path d="M58 144l-12 26M66 146l-4 30M74 146l4 30M82 144l12 26" stroke="#3b82f6" stroke-width="5"/>
    <path d="M200 60l-14 40" stroke="var(--c)" stroke-width="10"/><path d="M184 104l-30 30M190 106l-26 34" stroke="#f2a900" stroke-width="6"/><path d="M160 142l-60 10M162 144l-50 40M166 146l-10 56M168 144l30 40" stroke="#3b82f6" stroke-width="4"/>
    <g transform="translate(-48 0)"><path d="M318 60l-4 24" stroke="var(--c)" stroke-width="12"/><path d="M310 88l-6 26M318 90l0 26" stroke="#f2a900" stroke-width="8"/><path d="M300 120l-10 40M308 122l-4 46M316 122l4 46M322 120l12 38" stroke="#3b82f6" stroke-width="5"/></g></g>
    <path d="M140 150q30 60 80 0q-30 20-80 0" class="a3" opacity=".7"/>
    <text x="70" y="200" text-anchor="middle">ser humano</text><text x="160" y="24" text-anchor="middle">morcego</text><text x="270" y="200" text-anchor="middle">baleia</text>
    <g font-size="11"><rect x="312" y="80" width="12" height="12" rx="3" class="a"/><text x="328" y="91">úmero</text><rect x="312" y="102" width="12" height="12" rx="3" fill="#f2a900"/><text x="328" y="113">rádio/ulna</text><rect x="312" y="124" width="12" height="12" rx="3" fill="#3b82f6"/><text x="328" y="135">dedos</text></g></svg>`,
  'tiktaalik': `<svg viewBox="0 0 400 190" role="img" aria-label="Uma forma de transição: entre peixes e animais de quatro patas, o Tiktaalik tinha nadadeiras com ossos de pata e pescoço">
    <path d="M20 90q30-24 70-6 6-10 14 0-6 10-14 6-40 20-70 0z" class="mu"/><path d="M60 98l-6 14" class="s" opacity=".5"/>
    <path d="M140 92q40-26 90-8l14-8v18l-14-6q-50 18-90 4z" class="a"/><path d="M168 100l-8 22h14M206 102l-4 20h14" class="sa" stroke-width="4"/>
    <path d="M280 88q40-18 80 0l20-6-6 12q-50 20-94 4z" class="mu"/><path d="M300 98l-6 28M308 98l6 28M348 98l-6 28M356 98l6 28" class="s" stroke-width="4" opacity=".6"/>
    <text x="60" y="146" text-anchor="middle">peixe</text><text x="190" y="146" text-anchor="middle" class="c">Tiktaalik</text><text x="330" y="146" text-anchor="middle">tetrápode</text>
    <text x="60" y="164" text-anchor="middle" class="m">~385 Ma</text><text x="190" y="164" text-anchor="middle" class="m">~375 Ma</text><text x="330" y="164" text-anchor="middle" class="m">~365 Ma</text>
    <text x="200" y="30" text-anchor="middle" class="m">Ma = milhões de anos atrás</text></svg>`,
  'alopatrica': `<svg viewBox="0 0 400 200" role="img" aria-label="Especiação alopátrica: uma população é dividida por um rio, as duas partes acumulam diferenças e viram espécies que não cruzam mais">
    <rect x="10" y="20" width="118" height="120" rx="14" class="a3"/>
    <g class="a"><circle cx="40" cy="60" r="7"/><circle cx="70" cy="50" r="7"/><circle cx="100" cy="66" r="7"/><circle cx="50" cy="100" r="7"/><circle cx="90" cy="108" r="7"/></g>
    <rect x="141" y="20" width="118" height="120" rx="14" class="a3"/><path d="M192 20q20 40-4 70t12 50h16q-28-24-4-50t-4-70z" class="agua"/>
    <g class="a"><circle cx="162" cy="60" r="7"/><circle cx="172" cy="104" r="7"/></g><g class="a"><circle cx="234" cy="56" r="7"/><circle cx="240" cy="104" r="7"/></g>
    <rect x="272" y="20" width="118" height="120" rx="14" class="a3"/><path d="M323 20q20 40-4 70t12 50h16q-28-24-4-50t-4-70z" class="agua" opacity=".4"/>
    <g class="a"><circle cx="292" cy="60" r="7"/><circle cx="302" cy="104" r="7"/></g><g class="ouro"><rect x="358" y="50" width="14" height="14" rx="3"/><rect x="362" y="98" width="14" height="14" rx="3"/></g>
    <text x="69" y="164" text-anchor="middle">1 população</text><text x="200" y="164" text-anchor="middle">barreira</text><text x="331" y="164" text-anchor="middle">2 espécies</text>
    <text x="200" y="190" text-anchor="middle" class="m">separadas por muito tempo, já não cruzam</text></svg>`,
  'linha-humana': `<svg viewBox="0 0 400 210" role="img" aria-label="Linha do tempo humana: Lucy há 3,2 milhões de anos, Homo erectus há cerca de 1,9 milhão, neandertais e Homo sapiens nos últimos 400 mil anos">
    <path d="M30 150H372" class="s" stroke-width="3"/>
    <path d="M30 144v12M115 144v12M200 144v12M285 144v12M370 144v12" class="s"/>
    <text x="30" y="174" text-anchor="middle" class="m">4 Ma</text><text x="115" y="174" text-anchor="middle" class="m">3 Ma</text><text x="200" y="174" text-anchor="middle" class="m">2 Ma</text><text x="285" y="174" text-anchor="middle" class="m">1 Ma</text><text x="370" y="174" text-anchor="middle" class="m">hoje</text>
    <circle cx="98" cy="150" r="7" class="a"/><path d="M98 142V70" class="sm"/><text x="98" y="56" text-anchor="middle" class="c">Lucy</text><text x="98" y="40" text-anchor="middle" class="m">Australopithecus</text>
    <circle cx="208" cy="150" r="7" class="a2"/><path d="M208 142V96" class="sm"/><text x="208" y="86" text-anchor="middle">Homo erectus</text>
    <rect x="336" y="118" width="31" height="10" rx="5" class="mu"/><text x="330" y="112" text-anchor="end" class="m">neandertais</text>
    <rect x="345" y="134" width="25" height="10" rx="5" class="a"/><text x="340" y="70" text-anchor="end" class="c">Homo sapiens</text><path d="M356 132V76" class="sm"/>
    <text x="200" y="200" text-anchor="middle" class="m">tudo começou na África</text></svg>`,
  'cadeia': `<svg viewBox="0 0 400 210" role="img" aria-label="Cadeia alimentar: capim, gafanhoto, sapo e cobra; os decompositores devolvem os restos ao solo">
    <g><path d="M30 110v-30M40 110v-40M50 110v-28M60 110v-36" class="s" stroke="#3fae6a" stroke-width="4"/></g>
    <g><ellipse cx="136" cy="96" rx="22" ry="8" class="verde"/><path d="M126 100l-8 12M146 100l12 12" class="s" stroke-width="2"/><circle cx="158" cy="92" r="4" class="ink"/></g>
    <g><ellipse cx="236" cy="96" rx="22" ry="14" fill="#7a9a3a"/><circle cx="226" cy="84" r="5" class="bg"/><circle cx="246" cy="84" r="5" class="bg"/></g>
    <path d="M310 100q10-14 22 0t22 0t20-4" stroke="#a0662b" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M70 96h40m-7-6 7 6-7 6M168 96h40m-7-6 7 6-7 6M266 96h36m-7-6 7 6-7 6" class="sa"/>
    <text x="45" y="134" text-anchor="middle" font-size="12">produtor</text><text x="136" y="134" text-anchor="middle" font-size="12">consumidor 1º</text><text x="236" y="134" text-anchor="middle" font-size="12">consumidor 2º</text><text x="340" y="134" text-anchor="middle" font-size="12">consumidor 3º</text>
    <path d="M184 158a16 12 0 0 1 32 0z" fill="#b5532b"/><rect x="195" y="158" width="10" height="12" rx="2" class="bg" stroke="var(--ink)" stroke-width="1.5"/><circle cx="194" cy="152" r="2.5" fill="#fff"/><circle cx="205" cy="150" r="2" fill="#fff"/>
    <text x="200" y="190" text-anchor="middle" class="c">decompositores: fungos e bactérias</text>
    <text x="200" y="206" text-anchor="middle" class="m">devolvem os nutrientes ao solo</text>
    <text x="200" y="30" text-anchor="middle" class="m">quem come quem</text></svg>`,
  'piramide-energia': `<svg viewBox="0 0 400 210" role="img" aria-label="Pirâmide de energia: de 10 mil unidades nos produtores, só cerca de 10% passa a cada nível: mil, cem, dez">
    <rect x="40" y="150" width="320" height="34" rx="6" class="verde"/><text x="200" y="172" text-anchor="middle" class="w">produtores · 10.000</text>
    <rect x="90" y="112" width="220" height="34" rx="6" class="a"/><text x="200" y="134" text-anchor="middle" class="w">herbívoros · 1.000</text>
    <rect x="140" y="74" width="120" height="34" rx="6" class="a2"/><text x="200" y="96" text-anchor="middle">carnívoros · 100</text>
    <rect x="170" y="36" width="60" height="34" rx="6" class="a3"/><text x="200" y="58" text-anchor="middle" font-size="12">10</text>
    <text x="320" y="96" class="m">≈ 90% vira</text><text x="320" y="112" class="m">calor</text>
    <text x="200" y="204" text-anchor="middle" class="m">energia flui num sentido; a matéria circula</text></svg>`,
  'ciclo-carbono': `<svg viewBox="0 0 400 215" role="img" aria-label="Ciclo do carbono: a fotossíntese tira CO₂ do ar; a respiração, a decomposição e a queima de combustíveis o devolvem">
    <path d="M140 46c-24 0-26-30 0-30 6-14 34-14 40 0 10-10 34-8 34 8 20 0 20 22 0 22z" class="so" stroke="var(--line)" stroke-width="2"/>
    <text x="176" y="38" text-anchor="middle" class="g">CO₂</text>
    <path d="M60 190v-40" stroke="#8a5a2b" stroke-width="8"/><circle cx="60" cy="128" r="28" class="verde"/>
    <path d="M120 50Q80 60 72 96" class="sa"/><path d="M66 86l6 10 8-8" class="sa"/><text x="70" y="40" text-anchor="middle" class="c" font-size="12">fotossíntese</text>
    <ellipse cx="180" cy="168" rx="26" ry="14" class="terra"/><circle cx="204" cy="152" r="10" class="terra"/><path d="M168 180v12M192 180v12" class="s" stroke-width="4"/>
    <path d="M186 140V64" class="s"/><path d="M180 72l6-10 6 10" class="s"/><text x="196" y="110" font-size="12" class="m">respiração</text>
    <rect x="290" y="130" width="70" height="60" class="mu"/><rect x="330" y="96" width="14" height="36" class="mu"/>
    <path d="M338 92q-8-14 4-22t0-20" class="sm"/><path d="M300 120Q270 80 226 46" class="s"/><path d="M234 44l-8 2 2 8" class="s"/>
    <text x="324" y="206" text-anchor="middle" font-size="12" class="m">queima de combustíveis</text>
    <path d="M100 196q10-10 20 0" class="mu"/><path d="M110 190V64" class="sm"/><text x="112" y="206" text-anchor="middle" font-size="12" class="m">decomposição</text></svg>`,
  'relacoes': `<svg viewBox="0 0 400 215" role="img" aria-label="Relações entre seres: mutualismo, os dois ganham; parasitismo, um ganha e o outro perde; comensalismo, um ganha e o outro não é afetado; competição, os dois perdem">
    <g font-size="13">
    <rect x="10" y="10" width="186" height="92" rx="14" class="a3"/><rect x="204" y="10" width="186" height="92" rx="14" class="a3"/>
    <rect x="10" y="110" width="186" height="92" rx="14" class="a3"/><rect x="204" y="110" width="186" height="92" rx="14" class="a3"/>
    <text x="103" y="34" text-anchor="middle" class="c">mutualismo</text><text x="297" y="34" text-anchor="middle" class="c">parasitismo</text>
    <text x="103" y="134" text-anchor="middle" class="c">comensalismo</text><text x="297" y="134" text-anchor="middle" class="c">competição</text>
    <circle cx="70" cy="66" r="16" class="ok"/><circle cx="136" cy="66" r="16" class="ok"/><text x="70" y="72" text-anchor="middle" class="w g">+</text><text x="136" y="72" text-anchor="middle" class="w g">+</text>
    <circle cx="264" cy="66" r="16" class="ok"/><circle cx="330" cy="66" r="16" class="bad"/><text x="264" y="72" text-anchor="middle" class="w g">+</text><text x="330" y="72" text-anchor="middle" class="w g">−</text>
    <circle cx="70" cy="166" r="16" class="ok"/><circle cx="136" cy="166" r="16" class="mu"/><text x="70" y="172" text-anchor="middle" class="w g">+</text><text x="136" y="172" text-anchor="middle" class="w g">0</text>
    <circle cx="264" cy="166" r="16" class="bad"/><circle cx="330" cy="166" r="16" class="bad"/><text x="264" y="172" text-anchor="middle" class="w g">−</text><text x="330" y="172" text-anchor="middle" class="w g">−</text>
    <text x="103" y="96" text-anchor="middle" class="m">abelha e flor</text><text x="297" y="96" text-anchor="middle" class="m">carrapato e cão</text>
    <text x="103" y="196" text-anchor="middle" class="m">rêmora e tubarão</text><text x="297" y="196" text-anchor="middle" class="m">disputa por comida</text></g></svg>`,
  'biomas': `<svg viewBox="0 0 400 220" role="img" aria-label="Os seis biomas do Brasil: Amazônia, Cerrado, Mata Atlântica, Caatinga, Pantanal e Pampa, com uma marca de cada">
    <g font-size="13">
    <rect x="8" y="8" width="124" height="98" rx="14" fill="#1f7a45"/><text x="70" y="34" text-anchor="middle" class="w">Amazônia</text><text x="70" y="62" text-anchor="middle" class="w" font-size="11">maior floresta</text><text x="70" y="78" text-anchor="middle" class="w" font-size="11">tropical do mundo</text>
    <rect x="138" y="8" width="124" height="98" rx="14" fill="#b58a2c"/><text x="200" y="34" text-anchor="middle" class="w">Cerrado</text><text x="200" y="62" text-anchor="middle" class="w" font-size="11">savana, 2º maior</text><text x="200" y="78" text-anchor="middle" class="w" font-size="11">"berço das águas"</text>
    <rect x="268" y="8" width="124" height="98" rx="14" fill="#2f9a5a"/><text x="330" y="34" text-anchor="middle" class="w">Mata Atlântica</text><text x="330" y="62" text-anchor="middle" class="w" font-size="11">a mais devastada</text><text x="330" y="78" text-anchor="middle" class="w" font-size="11">resta cerca de 12%</text>
    <rect x="8" y="114" width="124" height="98" rx="14" fill="#c0703a"/><text x="70" y="140" text-anchor="middle" class="w">Caatinga</text><text x="70" y="168" text-anchor="middle" class="w" font-size="11">semiárido</text><text x="70" y="184" text-anchor="middle" class="w" font-size="11">só existe no Brasil</text>
    <rect x="138" y="114" width="124" height="98" rx="14" fill="#2f7fb8"/><text x="200" y="140" text-anchor="middle" class="w">Pantanal</text><text x="200" y="168" text-anchor="middle" class="w" font-size="11">maior planície</text><text x="200" y="184" text-anchor="middle" class="w" font-size="11">alagável do mundo</text>
    <rect x="268" y="114" width="124" height="98" rx="14" fill="#7b9a3a"/><text x="330" y="140" text-anchor="middle" class="w">Pampa</text><text x="330" y="168" text-anchor="middle" class="w" font-size="11">campos</text><text x="330" y="184" text-anchor="middle" class="w" font-size="11">do extremo sul</text></g></svg>`,
  'mata-12': `<svg viewBox="0 0 400 150" role="img" aria-label="Da Mata Atlântica original resta cerca de 12%">
    <rect x="30" y="50" width="340" height="40" rx="20" class="so" stroke="var(--line)" stroke-width="2"/>
    <rect x="30" y="50" width="41" height="40" rx="20" class="verde"/>
    <text x="84" y="76" class="c g">12%</text><text x="370" y="38" text-anchor="end" class="m">cobertura original: 100%</text>
    <text x="200" y="124" text-anchor="middle" class="m">o resto virou cidades, lavouras e pastos ao longo de 500 anos</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'bio-2-1': [
    { h: 'A molécula da vida', fig: 'dupla-helice', leg: 'Duas fitas enroladas, unidas por pares de bases.',
      txt: '<p>O <b>DNA</b> tem a forma de uma <b>dupla-hélice</b>, como uma escada torcida. Ela foi descrita em <b>1953</b> por <b>James Watson e Francis Crick</b>, com base em imagens de raios X obtidas por <b>Rosalind Franklin</b>.</p>',
      nota: ['curiosidade', 'A "Foto 51", de Franklin, mostrou o X típico de uma hélice. Ela morreu em 1958 e não dividiu o Nobel de 1962 com Watson, Crick e Wilkins.'] },
    { h: 'As quatro letras',
      txt: '<p>Os degraus da escada são formados por quatro <b>bases</b>: <b>adenina (A)</b>, <b>timina (T)</b>, <b>citosina (C)</b> e <b>guanina (G)</b>.</p><p>Elas se pareiam sempre do mesmo jeito: <b>A com T</b> e <b>C com G</b>. Por isso, conhecendo uma fita, sabemos a outra: se uma diz ATCG, a outra diz TAGC.</p>' },
    { h: 'O primo RNA', fig: 'dna-rna', leg: 'Três diferenças para guardar.',
      txt: '<p>O <b>RNA</b> normalmente tem <b>uma fita só</b>, usa o açúcar <b>ribose</b> (o DNA usa <b>desoxirribose</b>) e troca a timina pela <b>uracila (U)</b>.</p><p>Um <b>gene</b> é um trecho de DNA com a receita de uma proteína ou de um RNA.</p>',
      nota: ['lembre', 'DNA: dupla-hélice, A–T e C–G, desoxirribose. RNA: uma fita, ribose, U no lugar de T.'] }
  ],
  'bio-2-2': [
    { h: 'Copiar e transcrever',
      txt: '<p>Antes de uma célula se dividir, o DNA faz uma cópia de si mesmo: é a <b>replicação</b> (DNA copia DNA).</p><p>Para usar um gene, a célula não leva o DNA para fora: faz uma cópia dele em <b>RNA</b>. É a <b>transcrição</b> (DNA vira RNA), que nos eucariontes acontece no <b>núcleo</b>.</p>' },
    { h: 'Da receita ao prato', fig: 'dogma', leg: 'O caminho da informação dentro da célula.',
      txt: '<p>O <b>RNA mensageiro</b> sai do núcleo e vai até os <b>ribossomos</b>, onde é lido e vira <b>proteína</b>: é a <b>tradução</b>.</p>',
      nota: ['exemplo', 'Pense no DNA como o livro de receitas guardado na biblioteca (o núcleo). O RNA é a fotocópia de uma receita levada para a cozinha (o ribossomo).'] },
    { h: 'O código genético', fig: 'codons', leg: 'Lido de três em três.',
      txt: '<p>O RNA é lido de <b>três em três bases</b>. Cada trinca, o <b>códon</b>, indica um aminoácido. Com 4 bases há 64 códons possíveis para 20 aminoácidos; vários códons dizem "pare".</p><p>Esse código é <b>quase o mesmo em todos os seres vivos</b>: uma bactéria consegue ler um gene humano. Assim se produz insulina humana em bactérias.</p>',
      nota: ['lembre', 'Replicação: DNA → DNA. Transcrição: DNA → RNA (núcleo). Tradução: RNA → proteína (ribossomo). Códon = 3 bases.'] }
  ],
  'bio-2-3': [
    { h: 'O monge e as ervilhas', fig: 'ervilhas', leg: 'O cruzamento que revelou a herança.',
      txt: '<p><b>Gregor Mendel</b>, monge em Brno, cruzou <b>ervilhas</b> durante anos e publicou seus resultados em <b>1866</b>. As características passam de geração em geração por "fatores", que hoje chamamos de <b>genes</b>.</p>',
      nota: ['curiosidade', 'O trabalho de Mendel foi ignorado por 34 anos e só redescoberto em 1900, depois de sua morte.'] },
    { h: 'Alelos',
      txt: '<p>Cada gene vem em versões, os <b>alelos</b>. Recebemos um do pai e um da mãe.</p><ul><li><b>Dominante</b> (A): se manifesta mesmo com uma cópia.</li><li><b>Recessivo</b> (a): só aparece em dose dupla (aa).</li></ul><p><b>Homozigoto</b>: alelos iguais (AA, aa). <b>Heterozigoto</b>: diferentes (Aa).</p>' },
    { h: 'O quadro de Punnett', fig: 'punnett', leg: 'Todas as combinações possíveis de um cruzamento.',
      txt: '<p>Cruzando <b>Aa × Aa</b>, os filhos saem na proporção <b>1 AA : 2 Aa : 1 aa</b>. Esse é o <b>genótipo</b>, o conjunto de alelos.</p><p>Como AA e Aa têm a mesma aparência, o <b>fenótipo</b> (a característica que se observa) fica em <b>3 : 1</b>.</p>',
      nota: ['lembre', 'Genótipo = alelos (AA, Aa, aa). Fenótipo = o que se vê. Aa × Aa → 1 : 2 : 1 em genótipo, 3 : 1 em fenótipo.'] }
  ],
  'bio-3-1': [
    { h: 'Antes de Darwin', fig: 'girafas', leg: 'Duas explicações para o pescoço da girafa.',
      txt: '<p>O francês <b>Lamarck</b> propôs que os seres mudam pelo <b>uso e desuso</b> dos órgãos e passam essas mudanças aos filhos. Essa <b>herança de características adquiridas</b> não se confirmou: quem malha não tem filhos musculosos por isso.</p>' },
    { h: 'A viagem do Beagle', fig: 'tentilhoes', leg: 'Pássaros parecidos, bicos diferentes.',
      txt: '<p><b>Charles Darwin</b> viajou no navio <b>Beagle</b> (1831–1836) e passou pelo Brasil e pelas <b>Galápagos</b>. Lá observou os <b>tentilhões</b>, com bicos diferentes em cada ilha.</p><p>Em <b>1859</b> publicou <b>A Origem das Espécies</b>. <b>Alfred Russel Wallace</b> chegou à mesma ideia de forma independente.</p>' },
    { h: 'Como funciona a seleção natural',
      txt: '<ol><li>Os indivíduos <b>variam</b>.</li><li>Parte da variação é <b>herdada</b>.</li><li><b>Nascem mais do que sobrevivem</b>.</li><li>Os mais adaptados ao ambiente <b>deixam mais descendentes</b>.</li></ol><p>Ao longo de muitas gerações, a população muda.</p>',
      nota: ['atencao', '"Mais adaptado" não quer dizer "mais forte": quer dizer o que deixa mais descendentes naquele ambiente.'] }
  ],
  'bio-3-2': [
    { h: 'Fósseis de transição', fig: 'tiktaalik', leg: 'Um peixe a caminho da terra firme.',
      txt: '<p>Os <b>fósseis</b> mostram formas de transição. O <b>Tiktaalik</b>, achado em 2004 no Ártico canadense, tinha escamas e brânquias de peixe, mas também pescoço e nadadeiras com ossos de pata: está entre os peixes e os animais de quatro patas.</p>' },
    { h: 'Homólogos e análogos', fig: 'homologos', leg: 'Os mesmos ossos, usados de jeitos diferentes.',
      txt: '<p><b>Órgãos homólogos</b> têm a <b>mesma origem</b>, mesmo com funções diferentes: braço humano, asa de morcego e nadadeira de baleia.</p><p><b>Órgãos análogos</b> têm a <b>mesma função</b>, mas origens diferentes: <b>asa de inseto e asa de ave</b>.</p><p>Há ainda os <b>vestigiais</b>, restos sem função importante, como o <b>cóccix</b>, vestígio de cauda.</p>' },
    { h: 'O DNA e a evolução hoje',
      txt: '<p>Humanos e chimpanzés compartilham cerca de <b>98% do genoma</b>, porque temos um <b>ancestral comum</b>. Não descendemos dos chimpanzés atuais: somos primos.</p><p>E a evolução acontece diante de nós: bactérias que sobrevivem a um antibiótico se multiplicam, e a população fica <b>resistente</b>. É <b>seleção natural em ação</b>.</p>',
      nota: ['lembre', 'Evidências: fósseis (Tiktaalik), homólogos (mesma origem), análogos (mesma função), vestigiais (cóccix), DNA e resistência a antibióticos.'] }
  ],
  'bio-3-3': [
    { h: 'O que é uma espécie',
      txt: '<p>Uma <b>espécie</b> reúne indivíduos que podem cruzar e gerar <b>descendentes férteis</b>.</p><p>Cavalo e jumento geram a <b>mula</b>, que é <b>estéril</b>. Por isso cavalo e jumento são espécies diferentes.</p>' },
    { h: 'Como surge uma espécie', fig: 'alopatrica', leg: 'A separação que cria diferenças.',
      txt: '<p>Uma forma comum é o <b>isolamento geográfico</b> (<b>especiação alopátrica</b>): um rio, uma montanha ou o mar separam duas populações, que acumulam diferenças até não cruzarem mais.</p>' },
    { h: 'A nossa história', fig: 'linha-humana', leg: 'Alguns marcos da evolução humana.',
      txt: '<p>A <b>Lucy</b>, um <b>Australopithecus afarensis</b>, viveu na Etiópia há cerca de <b>3,2 milhões de anos</b> e já andava em pé.</p><p>O <b>Homo sapiens</b> surgiu na <b>África há cerca de 300 mil anos</b>. Convivemos com os <b>neandertais</b> e <b>tivemos filhos com eles</b>: muitas pessoas fora da África têm de 1% a 2% de DNA neandertal.</p>',
      nota: ['lembre', 'Espécie = descendentes férteis (mula é estéril). Especiação alopátrica = isolamento geográfico. Lucy: 3,2 Ma. Sapiens: África, ~300 mil anos.'] }
  ],
  'bio-4-1': [
    { h: 'Quem come quem', fig: 'cadeia', leg: 'Uma cadeia alimentar do campo.',
      txt: '<p>Os <b>produtores</b> (<b>plantas e algas</b>) fazem fotossíntese. Os <b>consumidores primários</b> (herbívoros) os comem; depois vêm os <b>secundários</b> e <b>terciários</b>.</p><p>Várias cadeias interligadas formam uma <b>teia alimentar</b>.</p>' },
    { h: 'Os recicladores',
      txt: '<p>Os <b>decompositores</b> (<b>fungos e bactérias</b>) transformam restos de seres vivos em nutrientes que voltam ao solo, onde os produtores os usam de novo.</p>',
      nota: ['pense', 'Sem decompositores, folhas e corpos se acumulariam para sempre, e os nutrientes ficariam presos neles.'] },
    { h: 'A energia se perde', fig: 'piramide-energia', leg: 'Cada degrau recebe cerca de um décimo do anterior.',
      txt: '<p>A cada nível, só cerca de <b>10% da energia</b> passa adiante; o resto se perde como <b>calor</b> (movimento, respiração). Por isso as cadeias têm poucos níveis.</p><p>A <b>energia flui num sentido só</b>; já a <b>matéria circula</b>.</p>',
      nota: ['lembre', 'Produtores → consumidores 1º, 2º, 3º. Decompositores: fungos e bactérias. Cerca de 10% da energia passa a cada nível.'] }
  ],
  'bio-4-2': [
    { h: 'O ciclo do carbono', fig: 'ciclo-carbono', leg: 'O carbono vai e volta entre o ar e os seres vivos.',
      txt: '<p>A <b>fotossíntese</b> retira CO₂ do ar. A <b>respiração</b>, a <b>decomposição</b> e a <b>queima de combustíveis</b> o devolvem. Queimar petróleo e carvão libera carbono guardado há milhões de anos, e o CO₂ do ar aumenta.</p>' },
    { h: 'O ciclo do nitrogênio',
      txt: '<p>O ar tem 78% de nitrogênio, mas plantas e animais não conseguem usá-lo direto. Quem o "fixa" são <b>bactérias</b>, muitas vezes em nódulos nas raízes de <b>leguminosas</b>, como o <b>feijão</b> e a soja.</p>',
      nota: ['curiosidade', 'Por isso agricultores alternam milho e feijão: as leguminosas devolvem nitrogênio ao solo.'] },
    { h: 'Relações entre os seres', fig: 'relacoes', leg: 'Quem ganha e quem perde.',
      txt: '<ul><li><b>Mutualismo</b>: os dois ganham (abelha e flor; no <b>líquen</b>, alga e fungo).</li><li><b>Parasitismo</b>: um ganha, o outro perde.</li><li><b>Comensalismo</b>: um ganha, o outro não é afetado (a <b>rêmora</b> que acompanha o tubarão).</li><li><b>Competição</b>: os dois disputam o mesmo recurso.</li><li><b>Predação</b>: um caça o outro.</li></ul>' }
  ],
  'bio-4-3': [
    { h: 'Seis biomas', fig: 'biomas', leg: 'O Brasil tem seis grandes biomas.',
      txt: '<p>A <b>Amazônia</b> é a <b>maior floresta tropical do mundo</b>, com cerca de 60% no Brasil. O <b>Cerrado</b>, uma savana, é o <b>segundo maior</b> bioma e é chamado de "<b>berço das águas</b>", porque abriga nascentes de grandes rios.</p>' },
    { h: 'Ameaçados e únicos', fig: 'mata-12', leg: 'O tamanho do que restou.',
      txt: '<p>A <b>Mata Atlântica</b> é o bioma mais devastado: resta cerca de <b>12%</b> da cobertura original. Mesmo assim, abriga a maior parte da população brasileira.</p><p>A <b>Caatinga</b>, de clima <b>semiárido</b>, é o <b>único bioma exclusivamente brasileiro</b>.</p>' },
    { h: 'Água e campos',
      txt: '<p>O <b>Pantanal</b> é a <b>maior planície alagável</b> do planeta: na cheia, boa parte dele vira um mar raso. O <b>Pampa</b> são os campos do extremo sul, no Rio Grande do Sul.</p>',
      nota: ['lembre', 'Amazônia: maior floresta tropical. Cerrado: 2º maior, berço das águas. Mata Atlântica: ~12%. Caatinga: só no Brasil. Pantanal: planície alagável. Pampa: campos do Sul.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'bio-2-1': [
    { t: 'lacuna', frase: 'No DNA, a citosina sempre se pareia com a ___.', o: ['guanina', 'timina', 'adenina', 'uracila'], c: 0, e: 'C com G, A com T.' },
    { t: 'lacuna', frase: 'Se uma fita do DNA é ATTG, a fita complementar é ___.', o: ['TAAC', 'ATTG', 'GCCA', 'UAAC'], c: 0, e: 'A↔T e C↔G: ATTG pareia com TAAC.' }
  ],
  'bio-2-2': [
    { t: 'ordem', p: 'O caminho da informação', itens: ['DNA no núcleo', 'Transcrição em RNA', 'RNA chega ao ribossomo', 'Tradução em proteína'], e: 'DNA → RNA → proteína.' },
    { t: 'lacuna', frase: 'Cada trinca de bases do RNA, chamada ___, indica um aminoácido.', o: ['códon', 'gene', 'alelo', 'núcleo'], c: 0, e: 'Códon = 3 bases.' }
  ],
  'bio-2-3': [
    { t: 'lacuna', frase: 'Um alelo ___ só se manifesta em dose dupla.', o: ['recessivo', 'dominante', 'heterozigoto', 'mutante'], c: 0, e: 'O recessivo aparece só em aa.' },
    { t: 'lacuna', frase: 'No cruzamento Aa × Aa, a fração de filhos aa é de ___.', o: ['1/4', '1/2', '3/4', '0'], c: 0, e: '1 AA : 2 Aa : 1 aa.' }
  ],
  'bio-3-1': [
    { t: 'ordem', p: 'Os passos da seleção natural', itens: ['Os indivíduos variam', 'Parte da variação é herdada', 'Nascem mais do que sobrevivem', 'Os mais adaptados deixam mais filhos'], e: 'Repetido por gerações, isso muda a população.' },
    { t: 'lacuna', frase: 'Darwin observou os ___ das ilhas Galápagos.', o: ['tentilhões', 'pinguins', 'leões-marinhos', 'tubarões'], c: 0, e: 'Os bicos diferentes combinavam com o alimento de cada ilha.' }
  ],
  'bio-3-2': [
    { t: 'pares', p: 'Associe cada exemplo à evidência', pares: [['Tiktaalik', 'Fóssil de transição'], ['Braço e asa de morcego', 'Órgãos homólogos'], ['Asa de inseto e de ave', 'Órgãos análogos'], ['Cóccix', 'Órgão vestigial']], e: 'Cada um conta uma parte da história evolutiva.' },
    { t: 'lacuna', frase: 'Humanos e chimpanzés compartilham cerca de ___ do genoma.', o: ['98%', '50%', '75%', '100%'], c: 0, e: 'Temos um ancestral comum: somos primos, não descendentes.' }
  ],
  'bio-3-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Lucy (Australopithecus)', 'Homo erectus', 'Surge o Homo sapiens', 'Extinção dos neandertais'], e: '3,2 milhões, cerca de 1,9 milhão, 300 mil e cerca de 40 mil anos atrás.' },
    { t: 'lacuna', frase: 'A mula é ___, por isso cavalo e jumento são espécies diferentes.', o: ['estéril', 'herbívora', 'híbrida', 'doméstica'], c: 0, e: 'Espécie: descendentes férteis.' }
  ],
  'bio-4-1': [
    { t: 'ordem', p: 'Monte a cadeia alimentar', itens: ['Capim', 'Gafanhoto', 'Sapo', 'Cobra'], e: 'Produtor, consumidor primário, secundário e terciário.' },
    { t: 'lacuna', frase: 'Se o capim tem 10.000 unidades de energia, o gafanhoto recebe cerca de ___.', o: ['1.000', '5.000', '9.000', '100'], c: 0, e: 'Cerca de 10% passa a cada nível.' }
  ],
  'bio-4-2': [
    { t: 'lacuna', frase: 'Nas raízes do feijão vivem bactérias que fixam o ___ do ar.', o: ['nitrogênio', 'oxigênio', 'carbono', 'hélio'], c: 0, e: 'Leguminosas devolvem nitrogênio ao solo.' },
    { t: 'lacuna', frase: 'A fotossíntese ___ CO₂ do ar.', o: ['retira', 'libera', 'aquece', 'cria'], c: 0, e: 'Respiração, decomposição e queima o devolvem.' }
  ],
  'bio-4-3': [
    { t: 'ordem', p: 'Do maior bioma ao menor (em área no Brasil)', itens: ['Amazônia', 'Cerrado', 'Mata Atlântica', 'Pantanal'], e: 'Cerca de 49%, 24%, 13% e 2% do território.' },
    { t: 'lacuna', frase: 'O Cerrado é chamado de berço das ___.', o: ['águas', 'aves', 'onças', 'florestas'], c: 0, e: 'Nele nascem rios de várias grandes bacias brasileiras.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'bio-2-1': { apos: 0, p: 'Se uma fita do DNA tem A, a outra tem, no mesmo degrau…', o: ['T', 'G'], c: 0, e: 'A sempre com T; C sempre com G.' },
  'bio-2-2': { apos: 0, p: 'A transcrição transforma…', o: ['DNA em RNA', 'RNA em proteína'], c: 0, e: 'RNA em proteína é a tradução.' },
  'bio-2-3': { apos: 1, p: 'Um indivíduo Aa mostra a característica…', o: ['Dominante', 'Recessiva'], c: 0, e: 'Basta uma cópia do dominante para ele aparecer.' },
  'bio-3-1': { apos: 1, p: 'Para Darwin, as girafas de pescoço longo…', o: ['Esticaram o pescoço em vida', 'Já nasciam assim e deixavam mais filhotes'], c: 1, e: 'A variação já existe; o ambiente seleciona.' },
  'bio-3-2': { apos: 1, p: 'Asa de morcego e braço humano são…', o: ['Homólogos', 'Análogos'], c: 0, e: 'Mesma origem, mesmos ossos, funções diferentes.' },
  'bio-3-3': { apos: 0, p: 'Dois animais que geram filhos estéreis são…', o: ['Da mesma espécie', 'De espécies diferentes'], c: 1, e: 'Espécie exige descendentes férteis.' },
  'bio-4-1': { apos: 1, p: 'Um cogumelo, numa cadeia alimentar, é…', o: ['Decompositor', 'Produtor'], c: 0, e: 'Fungos não fazem fotossíntese: decompõem restos.' },
  'bio-4-2': { apos: 1, p: 'Quem fixa o nitrogênio do ar?', o: ['Bactérias', 'As folhas das árvores'], c: 0, e: 'Muitas vivem nas raízes das leguminosas.' },
  'bio-4-3': { apos: 0, p: 'Qual bioma existe só no Brasil?', o: ['Caatinga', 'Amazônia'], c: 0, e: 'A Amazônia se estende por outros oito países.' }
});
