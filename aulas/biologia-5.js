/* Aulas ilustradas de Biologia: unidades 5 e 6 (corpo humano, diversidade da vida). */
Object.assign(window.FIG = window.FIG || {}, {
  'digestorio': `<svg viewBox="0 0 400 230" role="img" aria-label="O sistema digestório: boca, esôfago, estômago, fígado, intestino delgado e intestino grosso, com a função de cada um">
    <ellipse cx="120" cy="22" rx="20" ry="10" class="a2"/><path d="M120 32v44" class="sa" stroke-width="8"/>
    <path d="M120 76q40-6 46 22t-30 26q-14 0-20-8" class="a" stroke="var(--c)" stroke-width="2"/>
    <path d="M64 92q30-20 52-2-10 20-48 18z" fill="#8a4a2b"/>
    <path d="M96 138q-30 4-30 34t40 30h40q30 0 30-30t-30-34z" fill="none" stroke="#c98a5a" stroke-width="12"/>
    <path d="M100 152q20 10 0 20t20 16q20-6 10-22t20-14" fill="none" stroke="#e6a37a" stroke-width="7" stroke-linecap="round"/>
    <g font-size="12"><path d="M142 22h60M170 50h32M176 100h26M62 92H54M194 172h8M150 160h52" class="sm"/>
    <text x="206" y="26">boca: saliva quebra o amido</text><text x="206" y="54">esôfago: leva o alimento</text>
    <text x="206" y="104">estômago: ácido e pepsina</text><text x="8" y="72">fígado</text><text x="8" y="88">(bile)</text>
    <text x="206" y="164">delgado: absorve nutrientes</text><text x="206" y="182">grosso: absorve água</text></g>
    <text x="200" y="222" text-anchor="middle" class="m">cerca de 7 a 9 metros de tubo, da boca ao fim</text></svg>`,
  'coracao': `<svg viewBox="0 0 400 220" role="img" aria-label="O coração tem quatro cavidades, dois átrios em cima e dois ventrículos embaixo; o lado direito manda sangue aos pulmões e o esquerdo ao corpo">
    <path d="M200 206C110 150 70 110 76 70c6-40 60-56 124-20 64-36 118-20 124 20 6 40-34 80-124 136z" class="so" stroke="var(--ink)" stroke-width="2.5"/>
    <path d="M200 50v150" class="s"/><path d="M90 110h220" class="s"/>
    <rect x="104" y="64" width="80" height="38" rx="10" fill="#5a7bd6" opacity=".85"/><rect x="216" y="64" width="80" height="38" rx="10" fill="#e5484d" opacity=".85"/>
    <rect x="112" y="118" width="74" height="40" rx="10" fill="#5a7bd6"/><rect x="214" y="118" width="74" height="40" rx="10" fill="#e5484d"/>
    <g font-size="12" text-anchor="middle" class="w"><text x="144" y="88" fill="#fff">átrio dir.</text><text x="256" y="88" fill="#fff">átrio esq.</text><text x="149" y="143" fill="#fff">ventrículo</text><text x="251" y="143" fill="#fff">ventrículo</text></g>
    <text x="40" y="28" class="m">sangue pobre em O₂</text><text x="360" y="28" text-anchor="end" class="m">sangue rico em O₂</text>
    <text x="100" y="196" text-anchor="middle" class="m">→ pulmões</text><text x="300" y="196" text-anchor="middle" class="m">→ corpo</text></svg>`,
  'neuronio': `<svg viewBox="0 0 400 200" role="img" aria-label="O neurônio: os dendritos recebem sinais, o axônio conduz o impulso e, na sinapse, neurotransmissores passam a mensagem ao próximo neurônio">
    <g class="sa" stroke-width="4"><path d="M70 90l-30-30M70 90l-36 0M70 90l-30 30M60 70l-8-22M56 110l-6 22"/></g>
    <circle cx="80" cy="90" r="22" class="a"/><circle cx="80" cy="90" r="8" class="a3"/>
    <path d="M102 90H300" class="sa" stroke-width="8"/>
    <g class="a2"><rect x="130" y="82" width="36" height="16" rx="8"/><rect x="180" y="82" width="36" height="16" rx="8"/><rect x="230" y="82" width="36" height="16" rx="8"/></g>
    <path d="M300 90l14-12M300 90l16 0M300 90l14 12" class="sa" stroke-width="4"/>
    <path d="M336 66v48" class="s" stroke-width="6"/><g class="ouro"><circle cx="324" cy="80" r="3"/><circle cx="328" cy="92" r="3"/><circle cx="324" cy="104" r="3"/></g>
    <path d="M140 56h60m-8-6 8 6-8 6" class="s"/><text x="170" y="46" text-anchor="middle" class="m">impulso</text>
    <text x="44" y="150" text-anchor="middle" class="c">dendritos</text><text x="44" y="166" text-anchor="middle" class="m">recebem</text>
    <text x="200" y="130" text-anchor="middle" class="c">axônio</text><text x="200" y="146" text-anchor="middle" class="m">conduz</text>
    <text x="336" y="150" text-anchor="middle" class="c">sinapse</text><text x="336" y="166" text-anchor="middle" class="m">neurotransmissores</text>
    <text x="200" y="194" text-anchor="middle" class="m">cerca de 86 bilhões deles no cérebro</text></svg>`,
  'reflexo': `<svg viewBox="0 0 400 210" role="img" aria-label="Ato reflexo: a mão toca algo quente, o sinal vai à medula, que manda o músculo puxar a mão antes de o cérebro sentir a dor">
    <path d="M40 170h60" class="s" stroke-width="4"/><path d="M60 170q6-20 12 0M76 170q6-26 12 0" fill="var(--fire)"/>
    <path d="M70 150q-4-30 20-40h40" class="s" stroke-width="10"/>
    <rect x="250" y="40" width="40" height="150" rx="16" class="a3" stroke="var(--c)" stroke-width="2"/><text x="270" y="206" text-anchor="middle" class="c">medula</text>
    <path d="M90 140Q170 150 250 120" class="sa" stroke-width="3"/><path d="M242 114l10 6-10 6" class="sa" stroke-width="3"/><text x="170" y="164" text-anchor="middle" class="m">1. sinal sobe</text>
    <path d="M250 96Q170 70 132 100" class="s" stroke-width="3"/><path d="M142 92l-10 8 12 2" class="s" stroke-width="3"/><text x="180" y="70" text-anchor="middle" class="m">2. ordem: puxe!</text>
    <path d="M270 40V16" class="sm"/><text x="300" y="24" class="m">3. só depois:</text><text x="300" y="40" class="m">o cérebro sente</text></svg>`,
  'anticorpo': `<svg viewBox="0 0 400 200" role="img" aria-label="O anticorpo, uma proteína em forma de Y, se encaixa num antígeno específico, como chave e fechadura">
    <path d="M110 170V110M110 110L70 60M110 110l40-50" class="sa" stroke-width="12"/>
    <path d="M62 50l-8-10M158 50l8-10" class="s" stroke-width="6"/>
    <path d="M150 60l14-20h14l-6 24z" class="bad"/>
    <circle cx="270" cy="96" r="44" class="bad" opacity=".85"/><path d="M226 96l-10-6v12zM314 96l10-6v12zM270 52l-6-10h12zM270 140l-6 10h12z" class="bad"/>
    <text x="110" y="194" text-anchor="middle" class="c">anticorpo</text><text x="270" y="170" text-anchor="middle">antígeno</text><text x="270" y="188" text-anchor="middle" class="m">(do invasor)</text>
    <text x="200" y="24" text-anchor="middle" class="m">cada anticorpo reconhece um antígeno específico</text></svg>`,
  'memoria-imune': `<svg viewBox="0 0 400 220" role="img" aria-label="Memória imunológica: no primeiro contato a resposta é lenta e pequena; no segundo, graças às células de memória, é rápida e forte">
    <path d="M40 180H380M40 180V30" class="s"/>
    <text x="34" y="40" text-anchor="end" class="m" transform="rotate(-90 26 100)">anticorpos</text>
    <path d="M60 178C90 178 100 140 125 140S160 178 190 178" class="sa" stroke-width="3" opacity=".6"/>
    <path d="M220 178C250 178 250 64 280 64S310 178 350 178" class="sa" stroke-width="4"/>
    <path d="M60 186v-12M220 186v-12" class="s"/>
    <text x="60" y="204" text-anchor="middle" class="m">1º contato</text><text x="220" y="204" text-anchor="middle" class="m">2º contato</text>
    <text x="125" y="128" text-anchor="middle" class="m">lenta, fraca</text><text x="304" y="74" class="c">rápida, forte</text>
    <text x="210" y="24" text-anchor="middle" class="m">a vacina faz o 1º contato sem a doença</text></svg>`,
  'taxonomia': `<svg viewBox="0 0 400 230" role="img" aria-label="As categorias da classificação, do mais amplo ao mais específico, com o leão como exemplo: domínio Eukarya, reino Animalia, filo Chordata, classe Mammalia, ordem Carnivora, família Felidae, gênero Panthera, espécie Panthera leo">
    <g font-size="12.5">
    <rect x="10" y="8" width="380" height="214" rx="14" class="a3"/>
    <rect x="30" y="34" width="340" height="182" rx="12" class="a3"/>
    <rect x="50" y="60" width="300" height="150" rx="12" class="a3"/>
    <rect x="70" y="86" width="260" height="118" rx="12" class="a3"/>
    <rect x="90" y="112" width="220" height="86" rx="12" class="a3"/>
    <rect x="110" y="138" width="180" height="54" rx="12" class="a2"/>
    <rect x="130" y="160" width="140" height="28" rx="10" class="a"/>
    <text x="22" y="26">domínio · Eukarya</text><text x="42" y="52">reino · Animalia</text><text x="62" y="78">filo · Chordata</text>
    <text x="82" y="104">classe · Mammalia</text><text x="102" y="130">ordem · Carnivora</text><text x="122" y="154">família · Felidae</text>
    <text x="200" y="179" text-anchor="middle" class="w" font-style="italic">Panthera leo</text></g></svg>`,
  'tres-dominios': `<svg viewBox="0 0 400 215" role="img" aria-label="A árvore da vida em três domínios: Bacteria, Archaea e Eukarya, a partir de um ancestral comum">
    <path d="M200 180V130M200 130L80 60M200 130l60-40M260 90l-60-40M260 90l70-40" class="s" stroke-width="4"/>
    <circle cx="200" cy="180" r="7" class="ink"/>
    <rect x="30" y="26" width="100" height="32" rx="12" class="a3"/><text x="80" y="47" text-anchor="middle" class="c">Bacteria</text>
    <rect x="150" y="18" width="100" height="32" rx="12" class="a3"/><text x="200" y="39" text-anchor="middle" class="c">Archaea</text>
    <rect x="280" y="18" width="100" height="32" rx="12" class="a"/><text x="330" y="39" text-anchor="middle" class="w">Eukarya</text>
    <text x="200" y="208" text-anchor="middle" class="m">Bacteria e Archaea: sem núcleo · Eukarya: com núcleo</text>
    <text x="214" y="184" class="m">ancestral comum</text><text x="300" y="150" text-anchor="middle" class="m">Carl Woese, 1990</text></svg>`,
  'plantas-grupos': `<svg viewBox="0 0 400 215" role="img" aria-label="Os quatro grupos de plantas e o que cada um ganhou: briófitas sem vasos, pteridófitas com vasos, gimnospermas com sementes e angiospermas com flores e frutos">
    <path d="M10 150h380" class="ln" stroke-width="3"/>
    <g><path d="M50 150q-8-16 0-22 8 6 0 22M40 150q-10-10-4-18 8 4 4 18M60 150q10-10 4-18-8 4-4 18" class="verde"/></g>
    <g><path d="M140 150q-4-50 30-80M140 150q-30-30-40-70" stroke="#2f8a4a" stroke-width="4" fill="none"/><path d="M156 100l10-4M152 112l10-2M146 124l10 0M118 110l-10-4M124 122l-10-2" stroke="#2f8a4a" stroke-width="3"/></g>
    <g><path d="M240 150v-20" stroke="#7a4a2a" stroke-width="6"/><path d="M240 50l-28 40h12l-20 28h14l-14 16h72l-14-16h14l-20-28h12z" fill="#2f6a3a"/></g>
    <g><path d="M340 150v-36" stroke="#7a4a2a" stroke-width="6"/><circle cx="340" cy="92" r="30" class="verde"/><circle cx="328" cy="84" r="5" fill="#f2a900"/><circle cx="352" cy="98" r="5" fill="#e5484d"/><circle cx="336" cy="104" r="5" fill="#f2a900"/></g>
    <g font-size="12" text-anchor="middle"><text x="50" y="172" class="c">briófitas</text><text x="140" y="172" class="c">pteridófitas</text><text x="240" y="172" class="c">gimnospermas</text><text x="340" y="172" class="c">angiospermas</text>
    <text x="50" y="190" class="m">sem vasos</text><text x="140" y="190" class="m">+ vasos</text><text x="240" y="190" class="m">+ sementes</text><text x="340" y="190" class="m">+ flores e frutos</text>
    <text x="50" y="206" class="m">musgo</text><text x="140" y="206" class="m">samambaia</text><text x="240" y="206" class="m">pinheiro</text><text x="340" y="206" class="m">mangueira</text></g></svg>`,
  'fotossintese': `<svg viewBox="0 0 400 200" role="img" aria-label="Fotossíntese: gás carbônico mais água mais luz formam glicose e oxigênio">
    <circle cx="44" cy="40" r="20" class="ouro"/><path d="M64 52l50 28" stroke="var(--gold)" stroke-width="3" stroke-dasharray="6 5"/>
    <path d="M200 160c-80 0-90-90 0-120 90 30 80 120 0 120z" class="verde"/><path d="M200 160V50" stroke="#fff" stroke-width="2" opacity=".7"/>
    <text x="70" y="120" text-anchor="middle" class="m">CO₂ do ar</text><path d="M100 116h30m-7-6 7 6-7 6" class="s"/>
    <text x="200" y="190" text-anchor="middle" class="m">água das raízes ↑</text>
    <path d="M270 80h30m-7-6 7 6-7 6M270 130h30m-7-6 7 6-7 6" class="s"/>
    <text x="350" y="84" text-anchor="middle" class="c">O₂</text><text x="350" y="134" text-anchor="middle" class="c">glicose</text>
    <text x="200" y="22" text-anchor="middle" font-size="12.5">6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂</text></svg>`,
  'invertebrados': `<svg viewBox="0 0 400 200" role="img" aria-label="Cerca de 95% das espécies animais são invertebrados; só 5% são vertebrados">
    <circle cx="120" cy="100" r="76" class="a"/>
    <path d="M120 100V24a76 76 0 0 1 23.5 3.6z" class="ouro"/>
    <text x="120" y="112" text-anchor="middle" class="w g">95%</text>
    <rect x="230" y="62" width="16" height="16" rx="4" class="a"/><text x="254" y="76">invertebrados</text><text x="254" y="94" class="m">insetos, aranhas,</text><text x="254" y="110" class="m">moluscos, vermes…</text>
    <rect x="230" y="132" width="16" height="16" rx="4" class="ouro"/><text x="254" y="146">vertebrados: 5%</text></svg>`,
  'vertebrados': `<svg viewBox="0 0 400 215" role="img" aria-label="Os cinco grupos de vertebrados: peixes, anfíbios, répteis, aves e mamíferos, cada um com uma marca">
    <g font-size="12" text-anchor="middle">
    <g><path d="M24 70q20-20 50-2 6-8 12 0-6 8-12 4-30 16-50-2z" class="a"/><text x="52" y="112" class="c">peixes</text><text x="52" y="130" class="m">brânquias</text></g>
    <g><ellipse cx="128" cy="70" rx="22" ry="14" fill="#7a9a3a"/><circle cx="118" cy="58" r="5" class="bg"/><circle cx="138" cy="58" r="5" class="bg"/><text x="128" y="112" class="c">anfíbios</text><text x="128" y="130" class="m">metamorfose</text><text x="128" y="146" class="m">(girino → sapo)</text></g>
    <g><path d="M176 74q14-14 34-6l14-4-6 8q-20 12-42 2z" fill="#8a7a3a"/><path d="M186 76l-4 10M206 76l4 10" class="s" stroke-width="3"/><text x="200" y="112" class="c">répteis</text><text x="200" y="130" class="m">escamas</text></g>
    <g><ellipse cx="272" cy="70" rx="20" ry="13" fill="#3b82f6"/><circle cx="288" cy="60" r="8" fill="#3b82f6"/><path d="M296 60l8 2-8 3z" class="ouro"/><path d="M262 64q10-18 20-4" fill="#1d5fc0"/><text x="272" y="112" class="c">aves</text><text x="272" y="130" class="m">penas</text></g>
    <g><ellipse cx="348" cy="72" rx="24" ry="14" fill="#a0662b"/><circle cx="370" cy="60" r="9" fill="#a0662b"/><path d="M336 84v10M360 84v10" stroke="#a0662b" stroke-width="5"/><text x="348" y="112" class="c">mamíferos</text><text x="348" y="130" class="m">pelos e mamas</text></g></g>
    <text x="200" y="182" text-anchor="middle">surpresas: a baleia e o morcego são mamíferos;</text>
    <text x="200" y="200" text-anchor="middle">o ornitorrinco é um mamífero que põe ovos</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'bio-5-1': [
    { h: 'A viagem do alimento', fig: 'digestorio', leg: 'Cada parte faz um trabalho diferente.',
      txt: '<p>A digestão começa na <b>boca</b>, onde a saliva já quebra o <b>amido</b>. No <b>estômago</b>, o <b>ácido clorídrico</b> e a enzima <b>pepsina</b> atacam as proteínas. O <b>fígado</b> produz a <b>bile</b>, que ajuda a digerir gorduras.</p>' },
    { h: 'Absorver',
      txt: '<p>O <b>intestino delgado</b> absorve a maior parte dos <b>nutrientes</b>. Sua parede é coberta de dobras minúsculas, as <b>vilosidades</b>, que multiplicam a área de contato.</p><p>O <b>intestino grosso</b> absorve principalmente <b>água</b>, e o que sobra forma as fezes.</p>',
      nota: ['curiosidade', 'Com todas as dobras, a superfície interna do intestino delgado chega a cerca de 30 metros quadrados: algo como um apartamento pequeno.'] },
    { h: 'O coração', fig: 'coracao', leg: 'Duas bombas lado a lado.',
      txt: '<p>O coração tem <b>4 cavidades</b>: dois <b>átrios</b> (recebem sangue) e dois <b>ventrículos</b> (bombeiam). As <b>artérias</b> levam o sangue <b>do coração para o corpo</b>; as <b>veias</b> o trazem de volta.</p><p>As <b>hemácias</b> carregam <b>oxigênio</b> graças à <b>hemoglobina</b>, que contém ferro.</p>',
      nota: ['lembre', 'Boca: amido. Estômago: ácido e pepsina. Fígado: bile. Delgado: nutrientes. Grosso: água. Coração: 2 átrios + 2 ventrículos. Artéria sai do coração.'] }
  ],
  'bio-5-2': [
    { h: 'O neurônio', fig: 'neuronio', leg: 'A célula que conduz sinais elétricos.',
      txt: '<p>O <b>neurônio</b> recebe sinais pelos <b>dendritos</b> e os conduz pelo <b>axônio</b>. Entre dois neurônios há a <b>sinapse</b>, onde substâncias químicas, os <b>neurotransmissores</b> (como dopamina e serotonina), passam a mensagem.</p>' },
    { h: 'Central e periférico',
      txt: '<p>O <b>sistema nervoso central</b> é formado pelo <b>encéfalo</b> (cérebro, cerebelo e tronco) e pela <b>medula espinal</b>. Os <b>nervos</b> formam o sistema <b>periférico</b>, que leva e traz informações do corpo todo.</p><p>O cérebro humano tem cerca de <b>86 bilhões de neurônios</b>. O <b>cerebelo</b> cuida do <b>equilíbrio</b> e da coordenação.</p>' },
    { h: 'O reflexo', fig: 'reflexo', leg: 'Mais rápido que o pensamento.',
      txt: '<p>Nos <b>atos reflexos</b>, como tirar a mão de algo quente, a <b>medula</b> responde <b>antes</b> de o cérebro perceber a dor. O atalho economiza frações de segundo preciosas.</p>',
      nota: ['lembre', 'Dendrito recebe, axônio conduz, sinapse liga neurônios. SNC = encéfalo + medula. Cerebelo = equilíbrio. Reflexo = medula.'] }
  ],
  'bio-5-3': [
    { h: 'Linhas de defesa', fig: 'anticorpo', leg: 'Chave e fechadura.',
      txt: '<p>A primeira defesa são as <b>barreiras</b>: pele, muco, lágrimas. Depois entram os <b>glóbulos brancos</b> (leucócitos).</p><p>Os <b>linfócitos B</b> produzem <b>anticorpos</b>, proteínas em forma de Y que reconhecem um <b>antígeno</b> específico: uma molécula que o corpo identifica como estranha.</p>' },
    { h: 'Memória e vacinas', fig: 'memoria-imune', leg: 'A segunda vez é muito mais rápida.',
      txt: '<p>Depois de uma infecção ficam <b>células de memória</b>, que reagem mais rápido da próxima vez. As <b>vacinas</b> usam isso: apresentam ao corpo um antígeno inofensivo e criam <b>memória imunológica</b>.</p><p><b>Edward Jenner</b> criou a primeira vacina, contra a <b>varíola</b>, em <b>1796</b>, usando a varíola bovina. "Vacina" vem de <i>vacca</i>, vaca.</p>' },
    { h: 'Antibióticos',
      txt: '<p><b>Antibióticos matam bactérias, não vírus</b>: não servem para gripe nem resfriado. O primeiro foi a <b>penicilina</b>, descoberta por <b>Alexander Fleming</b> em <b>1928</b>, num fungo que contaminou uma placa de bactérias.</p>',
      nota: ['atencao', 'Usar antibiótico sem necessidade ajuda a selecionar bactérias resistentes: a seleção natural da unidade de evolução, acontecendo no hospital.'] }
  ],
  'bio-6-1': [
    { h: 'Dois nomes em latim',
      txt: '<p>O sueco <b>Lineu</b>, no século XVIII, criou a <b>nomenclatura binomial</b>: cada espécie tem dois nomes em latim, o <b>gênero</b> (com maiúscula) e a <b>espécie</b> (com minúscula), em <b>itálico</b>: <i>Homo sapiens</i>, <i>Panthera leo</i>.</p>',
      nota: ['curiosidade', 'O nome científico é o mesmo em qualquer língua: onça, jaguar ou yaguareté, é sempre Panthera onca.'] },
    { h: 'Caixas dentro de caixas', fig: 'taxonomia', leg: 'O leão, do mais amplo ao mais específico.',
      txt: '<p>As categorias vão da mais ampla à mais específica: <b>domínio, reino, filo, classe, ordem, família, gênero e espécie</b>.</p><p>Um truque para lembrar: "<b>D</b>e <b>R</b>epente <b>F</b>icamos <b>C</b>om <b>O</b> <b>F</b>ilho do <b>G</b>ato <b>E</b>scondido".</p>' },
    { h: 'Três domínios', fig: 'tres-dominios', leg: 'A grande divisão da vida.',
      txt: '<p>Desde 1990, com <b>Carl Woese</b>, a vida é dividida em três domínios: <b>Bacteria</b>, <b>Archaea</b> e <b>Eukarya</b> (os eucariontes, com núcleo: plantas, fungos, animais). Archaea parecem bactérias, mas o DNA mostrou que são outro ramo.</p>' }
  ],
  'bio-6-2': [
    { h: 'Quatro grandes grupos', fig: 'plantas-grupos', leg: 'Cada grupo trouxe uma novidade.',
      txt: '<ul><li><b>Briófitas</b> (musgos): <b>sem vasos condutores</b>, vivem em lugares úmidos.</li><li><b>Pteridófitas</b> (samambaias): têm vasos, mas <b>não têm sementes</b>.</li><li><b>Gimnospermas</b> (pinheiros, <b>araucária</b>): sementes, mas <b>sem fruto</b> ("semente nua").</li><li><b>Angiospermas</b>: <b>flores e frutos</b>; são a maioria das plantas.</li></ul>' },
    { h: 'Fotossíntese', fig: 'fotossintese', leg: 'A planta fabrica o próprio alimento com luz.',
      txt: '<p>Na <b>fotossíntese</b>, a planta usa luz para juntar gás carbônico e água e fazer <b>glicose</b>. O que sobra é o <b>oxigênio</b> que respiramos.</p>',
      nota: ['curiosidade', 'Boa parte do oxigênio do planeta vem do mar: das algas e do fitoplâncton, não só das florestas.'] }
  ],
  'bio-6-3': [
    { h: 'O reino dos invertebrados', fig: 'invertebrados', leg: 'Quase todo animal é invertebrado.',
      txt: '<p>Cerca de <b>95%</b> das espécies animais são <b>invertebrados</b>. O maior filo é o dos <b>artrópodes</b>: insetos, aracnídeos (aranhas, escorpiões) e crustáceos, todos com esqueleto externo e patas articuladas.</p>' },
    { h: 'Os vertebrados', fig: 'vertebrados', leg: 'Cinco grupos e suas marcas.',
      txt: '<p>Entre os vertebrados: <b>peixes</b>, <b>anfíbios</b> (que passam por <b>metamorfose</b>, como o girino que vira sapo), <b>répteis</b>, <b>aves</b> e <b>mamíferos</b> (com <b>pelos e glândulas mamárias</b>).</p><p>Há surpresas: a <b>baleia</b> e o <b>morcego</b> são mamíferos, e o <b>ornitorrinco</b> é um mamífero que <b>põe ovos</b>.</p>',
      nota: ['lembre', '95% são invertebrados; maior filo: artrópodes. Vertebrados: peixes, anfíbios (metamorfose), répteis, aves e mamíferos.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'bio-5-1': [
    { t: 'ordem', p: 'O caminho do alimento', itens: ['Boca', 'Esôfago', 'Estômago', 'Intestino delgado', 'Intestino grosso'], e: 'O fígado não está no caminho: ele manda a bile ao intestino.' },
    { t: 'lacuna', frase: 'As ___ levam o sangue do coração para o corpo.', o: ['artérias', 'veias', 'vilosidades', 'hemácias'], c: 0, e: 'As veias o trazem de volta.' }
  ],
  'bio-5-2': [
    { t: 'ordem', p: 'O caminho do sinal num neurônio', itens: ['Dendritos', 'Corpo celular', 'Axônio', 'Sinapse'], e: 'Recebe, processa, conduz e transmite.' },
    { t: 'lacuna', frase: 'No reflexo, quem responde primeiro é a ___.', o: ['medula', 'retina', 'pele', 'tireoide'], c: 0, e: 'O cérebro só percebe a dor depois.' }
  ],
  'bio-5-3': [
    { t: 'lacuna', frase: 'Os antibióticos matam ___, não vírus.', o: ['bactérias', 'fungos', 'células', 'vacinas'], c: 0, e: 'Por isso não servem contra gripe.' },
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Vacina da varíola (Jenner)', 'Penicilina (Fleming)', 'Erradicação da varíola'], e: '1796, 1928 e 1980.' }
  ],
  'bio-6-1': [
    { t: 'ordem', p: 'Do mais amplo ao mais específico', itens: ['Reino', 'Filo', 'Classe', 'Ordem', 'Família', 'Gênero'], e: 'Domínio vem antes de reino; espécie, depois de gênero.' },
    { t: 'lacuna', frase: 'Em Homo sapiens, "Homo" é o ___.', o: ['gênero', 'reino', 'filo', 'domínio'], c: 0, e: 'Gênero com maiúscula, espécie com minúscula.' }
  ],
  'bio-6-2': [
    { t: 'ordem', p: 'Das plantas mais simples às mais recentes', itens: ['Briófitas', 'Pteridófitas', 'Gimnospermas', 'Angiospermas'], e: 'Vasos, depois sementes, depois flores e frutos.' },
    { t: 'lacuna', frase: 'A fotossíntese produz glicose e libera ___.', o: ['oxigênio', 'gás carbônico', 'nitrogênio', 'água salgada'], c: 0, e: '6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂.' }
  ],
  'bio-6-3': [
    { t: 'lacuna', frase: 'Insetos, aracnídeos e crustáceos formam o filo dos ___.', o: ['artrópodes', 'moluscos', 'cordados', 'anelídeos'], c: 0, e: 'É o maior filo do reino animal.' },
    { t: 'pares', p: 'Associe cada grupo à sua marca', pares: [['Peixes', 'Brânquias'], ['Anfíbios', 'Metamorfose'], ['Aves', 'Penas'], ['Mamíferos', 'Glândulas mamárias']], e: 'Répteis: pele com escamas.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'bio-5-1': { apos: 1, p: 'O intestino grosso absorve principalmente…', o: ['Água', 'Proteínas'], c: 0, e: 'Os nutrientes já foram absorvidos no delgado.' },
  'bio-5-2': { apos: 0, p: 'Os neurotransmissores atuam…', o: ['Na sinapse', 'Dentro do osso'], c: 0, e: 'Passam a mensagem de um neurônio ao outro.' },
  'bio-5-3': { apos: 1, p: 'Uma vacina funciona porque…', o: ['Cria células de memória', 'Mata bactérias diretamente'], c: 0, e: 'Quem mata bactérias diretamente são os antibióticos.' },
  'bio-6-1': { apos: 0, p: 'Como se escreve o nome científico da onça?', o: ['Panthera onca', 'panthera Onca'], c: 0, e: 'Gênero com maiúscula, espécie com minúscula, em itálico.' },
  'bio-6-2': { apos: 0, p: 'A samambaia tem…', o: ['Vasos, mas não sementes', 'Flores e frutos'], c: 0, e: 'Flores e frutos são das angiospermas.' },
  'bio-6-3': { apos: 0, p: 'A maioria das espécies animais é…', o: ['Invertebrada', 'Vertebrada'], c: 0, e: 'Cerca de 95%.' }
});
