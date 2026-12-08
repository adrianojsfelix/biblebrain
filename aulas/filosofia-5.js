/* Aulas ilustradas de Filosofia: unidades 5 e 6 (ética e política modernas, filosofia contemporânea). */
Object.assign(window.FIG = window.FIG || {}, {
  'leviata': `<svg viewBox="0 0 400 220" role="img" aria-label="O Leviatã de Hobbes: um soberano gigante formado pelos corpos dos cidadãos, com espada e báculo, acima da cidade">
    <path d="M0 196h400" class="ln" stroke-width="3"/>
    <g class="mu"><rect x="40" y="170" width="24" height="26"/><rect x="70" y="160" width="30" height="36"/><rect x="300" y="166" width="28" height="30"/><rect x="334" y="156" width="26" height="40"/></g>
    <path d="M176 44l8-14 8 10 8-10 8 10 8-10 8 14z" class="ouro"/>
    <circle cx="200" cy="62" r="18" class="a"/>
    <path d="M168 86h64l12 96h-88z" class="a"/>
    <g fill="#fff" opacity=".75"><circle cx="180" cy="100" r="3"/><circle cx="192" cy="100" r="3"/><circle cx="204" cy="100" r="3"/><circle cx="216" cy="100" r="3"/><circle cx="176" cy="116" r="3"/><circle cx="188" cy="116" r="3"/><circle cx="200" cy="116" r="3"/><circle cx="212" cy="116" r="3"/><circle cx="224" cy="116" r="3"/><circle cx="174" cy="132" r="3"/><circle cx="186" cy="132" r="3"/><circle cx="198" cy="132" r="3"/><circle cx="210" cy="132" r="3"/><circle cx="222" cy="132" r="3"/><circle cx="172" cy="148" r="3"/><circle cx="184" cy="148" r="3"/><circle cx="196" cy="148" r="3"/><circle cx="208" cy="148" r="3"/><circle cx="220" cy="148" r="3"/></g>
    <path d="M168 96l-34-30M232 96l34-30" class="sa" stroke-width="10"/>
    <path d="M128 70l-18-52" class="s" stroke-width="4"/><path d="M118 30l-14 8" class="s" stroke-width="4"/>
    <path d="M272 70V24a10 10 0 1 1 10 10" class="s" stroke-width="4"/>
    <text x="200" y="214" text-anchor="middle" class="m">o soberano é feito de todos os que lhe dão poder</text></svg>`,
  'contratos': `<svg viewBox="0 0 400 225" role="img" aria-label="Três contratualistas: Hobbes, estado de natureza como guerra e soberano forte; Locke, direitos naturais e direito de resistir; Rousseau, homem livre e vontade geral">
    <g font-size="12.5">
    <rect x="8" y="10" width="124" height="200" rx="14" class="a3"/><rect x="138" y="10" width="124" height="200" rx="14" class="a3"/><rect x="268" y="10" width="124" height="200" rx="14" class="a3"/>
    <text x="70" y="36" text-anchor="middle" class="c g">Hobbes</text><text x="200" y="36" text-anchor="middle" class="c g">Locke</text><text x="330" y="36" text-anchor="middle" class="c g">Rousseau</text>
    <text x="70" y="64" text-anchor="middle" class="m">sem Estado:</text><text x="70" y="82" text-anchor="middle">guerra de todos</text><text x="70" y="98" text-anchor="middle">contra todos</text>
    <text x="70" y="140" text-anchor="middle" class="m">solução:</text><text x="70" y="158" text-anchor="middle">soberano forte</text><text x="70" y="196" text-anchor="middle" class="m">Leviatã, 1651</text>
    <text x="200" y="64" text-anchor="middle" class="m">direitos naturais:</text><text x="200" y="82" text-anchor="middle">vida, liberdade,</text><text x="200" y="98" text-anchor="middle">propriedade</text>
    <text x="200" y="140" text-anchor="middle" class="m">se o governo viola:</text><text x="200" y="158" text-anchor="middle">direito de resistir</text><text x="200" y="196" text-anchor="middle" class="m">1689</text>
    <text x="330" y="64" text-anchor="middle" class="m">o homem nasce</text><text x="330" y="82" text-anchor="middle">livre, mas vive</text><text x="330" y="98" text-anchor="middle">acorrentado</text>
    <text x="330" y="140" text-anchor="middle" class="m">lei legítima:</text><text x="330" y="158" text-anchor="middle">vontade geral</text><text x="330" y="196" text-anchor="middle" class="m">1762</text></g></svg>`,
  'bonde': `<svg viewBox="0 0 400 215" role="img" aria-label="O dilema do bonde: o bonde vai atingir cinco pessoas; puxando a alavanca, ele desvia para outro trilho onde há uma pessoa">
    <path d="M10 150h170q40 0 80-50l40-50M180 150h210" class="s" stroke-width="3"/>
    <path d="M10 158h170M180 158h210" class="ln"/>
    <rect x="30" y="118" width="70" height="30" rx="8" class="a"/><rect x="40" y="124" width="16" height="12" rx="3" class="bg"/><rect x="62" y="124" width="16" height="12" rx="3" class="bg"/><path d="M106 133h28m-8-6 8 6-8 6" class="sa"/>
    <g class="ink"><circle cx="310" cy="134" r="6"/><circle cx="328" cy="134" r="6"/><circle cx="346" cy="134" r="6"/><circle cx="364" cy="134" r="6"/><circle cx="382" cy="134" r="6"/></g>
    <circle cx="292" cy="40" r="6" class="ink"/>
    <path d="M170 186l12-30" class="s" stroke-width="4"/><circle cx="168" cy="190" r="6" class="a"/>
    <text x="346" y="178" text-anchor="middle" class="m">5 pessoas</text><text x="320" y="44" class="m">1 pessoa</text>
    <text x="170" y="210" text-anchor="middle" class="c">puxar a alavanca?</text></svg>`,
  'duas-eticas': `<svg viewBox="0 0 400 210" role="img" aria-label="Duas éticas: o utilitarismo julga pelas consequências, a maior felicidade para o maior número; a ética do dever julga a ação em si">
    <rect x="12" y="20" width="182" height="150" rx="16" class="a3"/><rect x="206" y="20" width="182" height="150" rx="16" class="so" stroke="var(--line)" stroke-width="2"/>
    <text x="103" y="46" text-anchor="middle" class="c">utilitarismo</text><text x="297" y="46" text-anchor="middle">dever (Kant)</text>
    <path d="M40 120h26l14-40 14 56 14-30h40" class="sa" stroke-width="3"/><text x="103" y="156" text-anchor="middle" class="m">olha os resultados</text>
    <rect x="270" y="72" width="54" height="64" rx="6" class="bg" stroke="var(--ink)" stroke-width="2"/><path d="M280 90h34M280 104h34M280 118h20" class="s"/>
    <text x="297" y="156" text-anchor="middle" class="m">olha a regra da ação</text>
    <text x="200" y="196" text-anchor="middle" class="m">"maior felicidade para o maior número" × "isso é errado em si"</text></svg>`,
  'metamorfoses': `<svg viewBox="0 0 400 200" role="img" aria-label="As três metamorfoses de Zaratustra: o camelo que carrega valores, o leão que diz não, a criança que cria valores novos">
    <g><circle cx="70" cy="80" r="44" class="a3"/><path d="M44 92q0-12 10-14 4-14 12-4 6-12 14 0 8 0 10 8l6-14 10 0-4 6-6 0-4 18z" class="a"/><path d="M50 92v18M60 92v18M78 92v18M88 92v18" class="sa" stroke-width="4"/></g>
    <g><circle cx="200" cy="80" r="44" class="a3"/><circle cx="200" cy="80" r="22" class="ouro"/><circle cx="200" cy="80" r="13" class="terra"/><path d="M194 76h2M204 76h2M196 86q4 3 8 0" class="s" stroke-width="2"/></g>
    <g><circle cx="330" cy="80" r="44" class="a3"/><circle cx="330" cy="66" r="12" class="a"/><path d="M330 78v18M330 84l-14-10M330 84l14-10M330 96l-10 12M330 96l10 12" class="sa" stroke-width="5"/></g>
    <path d="M120 80h26m-8-6 8 6-8 6M250 80h26m-8-6 8 6-8 6" class="s"/>
    <text x="70" y="150" text-anchor="middle" class="c">camelo</text><text x="70" y="168" text-anchor="middle" class="m">carrega o "tu deves"</text>
    <text x="200" y="150" text-anchor="middle" class="c">leão</text><text x="200" y="168" text-anchor="middle" class="m">diz "eu quero"</text>
    <text x="330" y="150" text-anchor="middle" class="c">criança</text><text x="330" y="168" text-anchor="middle" class="m">cria valores novos</text>
    <text x="200" y="194" text-anchor="middle" class="m">Assim Falou Zaratustra</text></svg>`,
  'eterno-retorno': `<svg viewBox="0 0 400 200" role="img" aria-label="O eterno retorno: imagine viver a mesma vida, com cada alegria e cada dor, infinitas vezes">
    <ellipse cx="200" cy="96" rx="150" ry="62" class="ln" stroke-width="10"/>
    <path d="M200 96" />
    <path d="M70 66a150 62 0 0 1 130-32" class="sa" stroke-width="10"/><path d="M196 24l16 10-16 10" class="sa" stroke-width="4"/>
    <g class="a"><circle cx="80" cy="128" r="9"/><circle cx="150" cy="154" r="9"/><circle cx="250" cy="154" r="9"/><circle cx="320" cy="128" r="9"/><circle cx="330" cy="70" r="9"/></g>
    <text x="200" y="92" text-anchor="middle" class="g">a mesma vida</text><text x="200" y="114" text-anchor="middle" class="m">de novo, e de novo, e de novo…</text>
    <text x="200" y="190" text-anchor="middle" class="c">você diria sim? (amor fati)</text></svg>`,
  'essencia': `<svg viewBox="0 0 400 210" role="img" aria-label="Sartre: num objeto fabricado a essência vem antes, no projeto; no ser humano, primeiro existimos e depois nos definimos pelas escolhas">
    <rect x="12" y="16" width="182" height="160" rx="16" class="so" stroke="var(--line)" stroke-width="2"/><rect x="206" y="16" width="182" height="160" rx="16" class="a3"/>
    <text x="103" y="40" text-anchor="middle">corta-papel</text><text x="297" y="40" text-anchor="middle" class="c">ser humano</text>
    <rect x="44" y="56" width="56" height="40" rx="4" class="bg" stroke="var(--ink)" stroke-width="2"/><path d="M52 70h40M52 82h28" class="s" stroke-width="1.5"/>
    <path d="M108 76h18m-6-5 6 5-6 5" class="s"/><path d="M132 92l40-30 6 6-40 30z" class="mu"/>
    <text x="103" y="124" text-anchor="middle" class="m">1º o projeto</text><text x="103" y="142" text-anchor="middle" class="m">2º o objeto</text>
    <circle cx="246" cy="70" r="12" class="a"/><path d="M262 70h14m-5-5 5 5-5 5" class="sa"/>
    <path d="M284 70l22-16M284 70l22 0M284 70l22 16" class="sa"/><circle cx="314" cy="54" r="5" class="a"/><circle cx="314" cy="70" r="5" class="a"/><circle cx="314" cy="86" r="5" class="a"/>
    <text x="297" y="124" text-anchor="middle" class="m">1º existimos</text><text x="297" y="142" text-anchor="middle" class="m">2º escolhemos quem ser</text>
    <text x="200" y="200" text-anchor="middle" class="c">a existência precede a essência</text></svg>`,
  'sisifo': `<svg viewBox="0 0 400 210" role="img" aria-label="Sísifo empurra a pedra morro acima para sempre; Camus conclui que é preciso imaginá-lo feliz">
    <path d="M0 190 300 50 400 190z" class="mu" opacity=".3"/><path d="M0 190 300 50" class="s"/>
    <circle cx="214" cy="68" r="26" class="mu"/>
    <circle cx="170" cy="92" r="9" class="a"/><path d="M174 100l-16 34M186 96l10-12M182 104l12-8M158 134l-14 20M158 134l4 26" class="sa" stroke-width="6"/>
    <path d="M320 46q14-14 28 0" class="sa" opacity=".6"/><path d="M344 40l4 6-6 2" class="sa" opacity=".6"/>
    <text x="100" y="40" text-anchor="middle" class="c">"É preciso imaginar</text><text x="100" y="60" text-anchor="middle" class="c">Sísifo feliz."</text>
    <text x="340" y="206" text-anchor="end" class="m">Camus, O Mito de Sísifo (1942)</text></svg>`,
  'venus': `<svg viewBox="0 0 400 200" role="img" aria-label="Frege: estrela da manhã e estrela da tarde têm sentidos diferentes, mas a mesma referência, o planeta Vênus">
    <rect x="14" y="26" width="150" height="40" rx="20" class="a3"/><text x="89" y="51" text-anchor="middle" class="c">estrela da manhã</text>
    <rect x="14" y="120" width="150" height="40" rx="20" class="a3"/><text x="89" y="145" text-anchor="middle" class="c">estrela da tarde</text>
    <path d="M168 46q60 0 106 40M168 140q60 0 106-40" class="s"/><path d="M262 78l12 8-14 4M262 108l12-8-14-4" class="s"/>
    <circle cx="316" cy="93" r="34" class="ouro"/><path d="M290 84q26-10 52 0M292 102q24 8 48 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
    <text x="316" y="150" text-anchor="middle">Vênus</text>
    <text x="89" y="94" text-anchor="middle" class="m">dois sentidos</text><text x="316" y="172" text-anchor="middle" class="m">uma referência</text></svg>`,
  'cisnes': `<svg viewBox="0 0 400 200" role="img" aria-label="Falseabilidade: mil cisnes brancos não provam que todos são brancos, mas um único cisne negro refuta a teoria">
    <g transform="translate(40 0)"><path d="M0 104q0 18 30 18t36-22q-10 4-20 0-4-10-8-34 0-12 10-14 8 0 10 6l8 4-10 1q-4-3-6 2 0 20 4 34-24-4-54 5z" class="bg" stroke="var(--ink)" stroke-width="2"/></g><g transform="translate(122 0)"><path d="M0 104q0 18 30 18t36-22q-10 4-20 0-4-10-8-34 0-12 10-14 8 0 10 6l8 4-10 1q-4-3-6 2 0 20 4 34-24-4-54 5z" class="bg" stroke="var(--ink)" stroke-width="2"/></g><g transform="translate(204 0)"><path d="M0 104q0 18 30 18t36-22q-10 4-20 0-4-10-8-34 0-12 10-14 8 0 10 6l8 4-10 1q-4-3-6 2 0 20 4 34-24-4-54 5z" class="bg" stroke="var(--ink)" stroke-width="2"/></g>
    <g transform="translate(300 0)"><path d="M0 104q0 18 30 18t36-22q-10 4-20 0-4-10-8-34 0-12 10-14 8 0 10 6l8 4-10 1q-4-3-6 2 0 20 4 34-24-4-54 5z" class="ink" stroke="var(--ink)" stroke-width="2"/></g>
    <text x="120" y="140" text-anchor="middle" class="m">1.000 brancos: não provam</text><text x="330" y="140" text-anchor="middle" class="c">1 negro: refuta</text>
    <text x="200" y="30" text-anchor="middle">"Todos os cisnes são brancos."</text>
    <text x="200" y="184" text-anchor="middle" class="m">ciência é o que pode ser testado e refutado</text></svg>`,
  'quarto-chines': `<svg viewBox="0 0 400 215" role="img" aria-label="O quarto chinês de Searle: alguém sem saber chinês segue um manual de regras e devolve respostas corretas, sem entender nada">
    <rect x="110" y="20" width="180" height="150" rx="6" class="so" stroke="var(--ink)" stroke-width="2.5"/>
    <rect x="104" y="80" width="12" height="30" class="bg" stroke="var(--ink)" stroke-width="2"/><rect x="284" y="80" width="12" height="30" class="bg" stroke="var(--ink)" stroke-width="2"/>
    <circle cx="200" cy="80" r="12" class="ink"/><path d="M200 92v36M200 104l-20 14M200 104l20 14" class="s" stroke-width="5"/>
    <rect x="166" y="118" width="68" height="34" rx="3" class="a"/><text x="200" y="140" text-anchor="middle" class="w" font-size="11">manual</text>
    <rect x="30" y="80" width="40" height="30" rx="4" class="bg" stroke="var(--ink)" stroke-width="2"/><text x="50" y="101" text-anchor="middle">你好</text>
    <path d="M74 95h24m-7-6 7 6-7 6" class="s"/>
    <path d="M302 95h24m-7-6 7 6-7 6" class="s"/>
    <rect x="330" y="80" width="40" height="30" rx="4" class="bg" stroke="var(--ink)" stroke-width="2"/><text x="350" y="101" text-anchor="middle">谢谢</text>
    <text x="200" y="192" text-anchor="middle" class="c">respostas certas, nenhum entendimento</text>
    <text x="200" y="210" text-anchor="middle" class="m">manipular símbolos não é entender (Searle, 1980)</text></svg>`,
  'morcego': `<svg viewBox="0 0 400 200" role="img" aria-label="Como é ser um morcego? Podemos descrever a ecolocalização por completo e ainda assim não saber como é senti-la por dentro">
    <path d="M70 100q20-30 40-10 10-20 20-6 10-14 20 6 20-20 40 10-24-4-30 10-10-10-30-10-20 0-30 10-6-14-30-10z" class="a"/>
    <path d="M200 70a40 40 0 0 1 0 60M220 56a60 60 0 0 1 0 88M240 42a80 80 0 0 1 0 116" class="sa" opacity=".6"/>
    <circle cx="320" cy="100" r="10" class="ink"/><path d="M300 100a20 20 0 0 1 0-1" />
    <rect x="270" y="20" width="112" height="44" rx="14" class="a3"/><text x="326" y="48" text-anchor="middle" class="c g">?</text>
    <text x="200" y="176" text-anchor="middle">a física descreve o eco…</text><text x="200" y="194" text-anchor="middle" class="m">mas como é senti-lo? (os qualia)</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'fil-5-1': [
    { h: 'Política sem moral?',
      txt: '<p>Em <b>O Príncipe</b> (1532), o florentino <b>Nicolau Maquiavel</b> separou a política da moral: para manter o Estado, o governante deve saber usar a <b>força</b> e a <b>astúcia</b>, ser "raposa e leão".</p><p>Depois vieram os <b>contratualistas</b>: o Estado não vem de Deus nem da natureza, mas de um <b>acordo</b> entre as pessoas.</p>' },
    { h: 'Hobbes e o Leviatã', fig: 'leviata', leg: 'A capa do livro mostra um gigante feito de gente.',
      txt: '<p>Para <b>Thomas Hobbes</b> (<b>Leviatã</b>, 1651), sem Estado vive-se a "<b>guerra de todos contra todos</b>", e a vida é "solitária, pobre, sórdida, brutal e curta".</p><p>Por medo, aceitamos entregar poder a um <b>soberano forte</b>, que garante a paz.</p>',
      nota: ['curiosidade', 'Hobbes escreveu o Leviatã durante a guerra civil inglesa, que ele via como a prova do que acontece quando o poder se divide.'] },
    { h: 'Locke e Rousseau', fig: 'contratos', leg: 'Três versões do contrato.',
      txt: '<p>Para <b>John Locke</b>, temos <b>direitos naturais</b>: <b>vida, liberdade e propriedade</b>. O governo existe para protegê-los, e o povo pode <b>resistir</b> a um governo que os viole.</p><p>Para <b>Jean-Jacques Rousseau</b> (<b>O Contrato Social</b>, 1762), "<b>o homem nasce livre e por toda parte está acorrentado</b>"; a lei legítima vem da <b>vontade geral</b>.</p>',
      nota: ['lembre', 'Maquiavel: O Príncipe. Hobbes: guerra de todos contra todos, soberano forte. Locke: direitos naturais e resistência. Rousseau: vontade geral.'] }
  ],
  'fil-5-2': [
    { h: 'A maior felicidade', fig: 'duas-eticas', leg: 'Duas maneiras de julgar uma ação.',
      txt: '<p>O <b>utilitarismo</b>, de <b>Jeremy Bentham</b> e <b>John Stuart Mill</b>, diz que a ação certa é a que gera <b>a maior felicidade para o maior número</b>. Julga-se pelas <b>consequências</b> (por isso se chama <b>consequencialismo</b>).</p><p>Bentham propunha até um <b>cálculo do prazer</b>: medir intensidade, duração e alcance de cada prazer e dor.</p>' },
    { h: 'Mill e a liberdade',
      txt: '<p>Mill distinguiu <b>prazeres superiores</b> (do pensamento, da arte) e inferiores: "é melhor ser um Sócrates insatisfeito do que um tolo satisfeito".</p><p>Em <b>Sobre a Liberdade</b>, defendeu o <b>princípio do dano</b>: só se pode limitar a liberdade de alguém para <b>evitar dano a outros</b>.</p>' },
    { h: 'O dilema do bonde', fig: 'bonde', leg: 'Um experimento mental de 1967.',
      txt: '<p>Contra o utilitarismo, a <b>ética do dever</b> de <b>Kant</b> diz que certas ações são <b>erradas em si</b>, seja qual for o resultado. Já <b>Aristóteles</b> falava de uma terceira via, a <b>ética das virtudes</b>: perguntar que tipo de pessoa queremos ser.</p><p>O <b>dilema do bonde</b> (<b>Philippa Foot</b>, 1967) serve para <b>testar nossas intuições morais</b>: você desviaria o bonde para salvar cinco e matar um?</p>',
      nota: ['pense', 'E se, em vez de puxar uma alavanca, você tivesse de empurrar uma pessoa de uma ponte para parar o bonde? Muita gente muda de resposta, mesmo com as mesmas cinco vidas em jogo.'] }
  ],
  'fil-5-3': [
    { h: 'Deus está morto',
      txt: '<p><b>Friedrich Nietzsche</b> (1844–1900), alemão, anunciou que "<b>Deus está morto</b>". Não era um relato teológico, mas um diagnóstico: os <b>valores tradicionais</b> da Europa, apoiados na fé cristã, perdiam força.</p><p>O perigo é o <b>niilismo</b>: a sensação de que <b>nada tem valor nem sentido</b>.</p>' },
    { h: 'Senhores e escravos',
      txt: '<p>Na <b>Genealogia da Moral</b>, Nietzsche contrapôs a <b>moral dos senhores</b>, que <b>afirma a vida</b>, à <b>moral dos escravos</b>, nascida do <b>ressentimento</b>, que chama de "bom" o fraco e de "mau" o forte. Ele era um crítico duro da moral cristã tradicional.</p><p>A força que move tudo, para ele, é a <b>vontade de potência</b>.</p>' },
    { h: 'Zaratustra', fig: 'metamorfoses', leg: 'As três metamorfoses do espírito.',
      txt: '<p>Em <b>Assim Falou Zaratustra</b>, ele propõe o <b>além-do-homem</b>, que <b>cria os próprios valores</b>. O espírito passa por três metamorfoses: camelo, leão e criança.</p>' },
    { h: 'O eterno retorno', fig: 'eterno-retorno', leg: 'Um teste para a sua vida.',
      txt: '<p>E se você tivesse de viver <b>a mesma vida infinitas vezes</b>, cada dor e cada alegria? Desesperaria ou diria sim?</p><p>O ideal de Nietzsche é o <b>amor fati</b>: <b>amar o próprio destino</b>.</p>',
      nota: ['lembre', 'Deus está morto → risco de niilismo. Vontade de potência. Além-do-homem cria valores. Eterno retorno. Amor fati = amar o destino.'] }
  ],
  'fil-6-1': [
    { h: 'O precursor',
      txt: '<p>O dinamarquês <b>Søren Kierkegaard</b>, no século XIX, foi o <b>precursor do existencialismo</b>. Falou da <b>angústia</b> diante da liberdade ("a vertigem da liberdade") e do <b>salto de fé</b>: crer não é concluir um raciocínio, é decidir.</p>' },
    { h: 'Condenados a ser livres', fig: 'essencia', leg: 'O exemplo do próprio Sartre.',
      txt: '<p>Para <b>Jean-Paul Sartre</b>, "<b>a existência precede a essência</b>": um objeto é fabricado segundo um projeto; o ser humano, não. Primeiro existimos, depois <b>nos definimos pelas escolhas</b>.</p><p>Estamos "<b>condenados a ser livres</b>". Fingir que não temos escolha ("não tive opção") é <b>má-fé</b>.</p>' },
    { h: 'Beauvoir',
      txt: '<p><b>Simone de Beauvoir</b>, em <b>O Segundo Sexo</b> (1949), aplicou essa ideia ao gênero: "<b>Ninguém nasce mulher: torna-se mulher</b>". O papel da mulher é uma construção social, não um destino.</p>' },
    { h: 'O absurdo', fig: 'sisifo', leg: 'O castigo eterno de Sísifo.',
      txt: '<p><b>Albert Camus</b> tratou do <b>absurdo</b>: buscamos sentido num mundo que não responde. Sísifo foi condenado pelos deuses a empurrar uma pedra morro acima para sempre.</p>',
      nota: ['lembre', 'Kierkegaard: angústia e salto de fé. Sartre: existência precede a essência; má-fé. Beauvoir: O Segundo Sexo. Camus: o absurdo, Sísifo feliz.'] }
  ],
  'fil-6-2': [
    { h: 'Sentido e referência', fig: 'venus', leg: 'Dois nomes, um mesmo astro.',
      txt: '<p>O alemão <b>Gottlob Frege</b> distinguiu <b>sentido</b> (o modo como algo é apresentado) e <b>referência</b> (o objeto designado).</p><p>"Estrela da manhã" e "estrela da tarde" têm sentidos diferentes, mas a mesma referência: o planeta <b>Vênus</b>. Por isso "a estrela da manhã é a estrela da tarde" foi uma descoberta, e não uma obviedade.</p>' },
    { h: 'Wittgenstein, duas vezes',
      txt: '<p>No <b>Tractatus</b> (1921), <b>Ludwig Wittgenstein</b> escreveu: "<b>os limites da minha linguagem significam os limites do meu mundo</b>".</p><p>Anos depois, mudou de ideia: o significado de uma palavra é o seu <b>uso</b> nos <b>jogos de linguagem</b> do dia a dia. "Jogo" não tem definição única; os jogos têm "semelhanças de família".</p>' },
    { h: 'O que é ciência?', fig: 'cisnes', leg: 'O critério de Popper.',
      txt: '<p><b>Karl Popper</b> propôs a <b>falseabilidade</b>: uma teoria científica precisa <b>poder ser refutada</b> por um teste. "Vai acontecer algo importante na sua vida" não pode ser refutada; "a luz se curva perto do Sol" pode.</p><p><b>Thomas Kuhn</b> mostrou que a ciência também avança por <b>revoluções</b> que trocam um <b>paradigma</b> por outro, como de Ptolomeu para Copérnico.</p>',
      nota: ['lembre', 'Frege: sentido × referência. Wittgenstein: limites da linguagem; depois, significado é uso. Popper: falseabilidade. Kuhn: paradigmas.'] }
  ],
  'fil-6-3': [
    { h: 'Mente e cérebro',
      txt: '<p>O <b>problema mente-corpo</b> pergunta como pensamentos e sentimentos se relacionam com o cérebro. O <b>dualismo</b> (como o de Descartes) os separa; o <b>fisicalismo</b> diz que <b>tudo é físico</b>, e a mente é o que o cérebro faz.</p>' },
    { h: 'Máquinas pensam?', fig: 'quarto-chines', leg: 'O argumento contra a ideia de que basta imitar.',
      txt: '<p>Em 1950, <b>Alan Turing</b> propôs o <b>jogo da imitação</b>, hoje <b>teste de Turing</b>: se uma máquina <b>conversa de forma indistinguível de um humano</b>, por que negar que ela pensa?</p><p>Em 1980, <b>John Searle</b> respondeu com o <b>quarto chinês</b>: alguém que segue regras para trocar símbolos chineses pode dar respostas perfeitas sem entender uma palavra.</p>',
      nota: ['pense', 'Com os modelos de linguagem atuais, essa discussão saiu dos livros e foi parar no noticiário.'] },
    { h: 'Como é ser um morcego?', fig: 'morcego', leg: 'O que a descrição física parece deixar de fora.',
      txt: '<p><b>Thomas Nagel</b> perguntou (1974): mesmo sabendo tudo sobre o sonar de um morcego, saberíamos <b>como é</b> ser um morcego? Os aspectos subjetivos da experiência, como o vermelho do vermelho, se chamam <b>qualia</b>.</p><p><b>David Chalmers</b> chamou isso de <b>problema difícil da consciência</b> (1995).</p>',
      nota: ['lembre', 'Turing: jogo da imitação. Searle: quarto chinês. Nagel: o morcego. Qualia = aspectos subjetivos. Chalmers: problema difícil.'] }
  ]
});

Object.assign(window.QEXTRA = window.QEXTRA || {}, {
  'fil-5-1': [
    { t: 'ordem', p: 'Da obra mais antiga à mais recente', itens: ['O Príncipe (Maquiavel)', 'Leviatã (Hobbes)', 'Segundo Tratado (Locke)', 'O Contrato Social (Rousseau)'], e: '1532, 1651, 1689 e 1762.' },
    { t: 'lacuna', frase: 'Para Rousseau, a lei legítima vem da vontade ___.', o: ['geral', 'do rei', 'divina', 'da maioria'], c: 0, e: 'A vontade geral visa o bem comum, não a soma de interesses particulares.' }
  ],
  'fil-5-2': [
    { t: 'lacuna', frase: 'Pelo princípio do dano, só se limita a liberdade de alguém para evitar dano a ___.', o: ['outros', 'si mesmo', 'Deus', 'o Estado'], c: 0, e: 'É a tese de Mill em Sobre a Liberdade.' },
    { t: 'lacuna', frase: 'O utilitarismo julga uma ação pelas suas ___.', o: ['consequências', 'intenções', 'tradições', 'regras'], c: 0, e: 'Por isso é uma ética consequencialista.' }
  ],
  'fil-5-3': [
    { t: 'ordem', p: 'As três metamorfoses do espírito, em ordem', itens: ['Camelo', 'Leão', 'Criança'], e: 'O camelo carrega os valores, o leão os nega, a criança cria valores novos.' },
    { t: 'lacuna', frase: 'Amor ___ é amar o próprio destino.', o: ['fati', 'dei', 'sui', 'mundi'], c: 0, e: 'Fatum, em latim, é destino.' }
  ],
  'fil-6-1': [
    { t: 'lacuna', frase: 'Para Sartre, estamos condenados a ser ___.', o: ['livres', 'felizes', 'sós', 'esquecidos'], c: 0, e: 'Não escolher também é uma escolha.' },
    { t: 'lacuna', frase: 'Fingir que não temos escolha é o que Sartre chama de ___.', o: ['má-fé', 'absurdo', 'angústia', 'niilismo'], c: 0, e: '"Não tive opção" costuma ser má-fé.' }
  ],
  'fil-6-2': [
    { t: 'lacuna', frase: 'Estrela da manhã e estrela da tarde têm a mesma ___: Vênus.', o: ['referência', 'sentido', 'cor', 'idade'], c: 0, e: 'Os sentidos são diferentes; o objeto designado é o mesmo.' },
    { t: 'lacuna', frase: 'Um único cisne negro basta para ___ "todos os cisnes são brancos".', o: ['refutar', 'provar', 'explicar', 'repetir'], c: 0, e: 'Por isso, para Popper, a ciência avança tentando refutar teorias.' }
  ],
  'fil-6-3': [
    { t: 'ordem', p: 'Do mais antigo ao mais recente', itens: ['Teste de Turing', 'Morcego de Nagel', 'Quarto chinês de Searle', 'Problema difícil de Chalmers'], e: '1950, 1974, 1980 e 1995.' },
    { t: 'lacuna', frase: 'Para o fisicalismo, a mente é o que o ___ faz.', o: ['cérebro', 'coração', 'espírito', 'destino'], c: 0, e: 'Tudo é físico; o dualismo discorda.' }
  ]
});

Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
  'fil-5-1': { apos: 1, p: 'Por que, para Hobbes, aceitamos um soberano forte?', o: ['Para escapar da guerra de todos contra todos', 'Porque Deus o escolheu'], c: 0, e: 'É um acordo feito por medo, para garantir a paz.' },
  'fil-5-2': { apos: 0, p: 'Um utilitarista avalia uma mentira olhando…', o: ['Suas consequências', 'Se mentir é errado em si'], c: 0, e: 'Quem olha a ação em si é a ética do dever.' },
  'fil-5-3': { apos: 1, p: 'Para Nietzsche, a moral dos escravos nasce…', o: ['Do ressentimento', 'Da alegria de viver'], c: 0, e: 'A moral dos senhores afirma a vida; a dos escravos reage contra ela.' },
  'fil-6-1': { apos: 1, p: 'Para Sartre, o ser humano…', o: ['Nasce com um propósito pronto', 'Se define pelas escolhas'], c: 1, e: 'A existência precede a essência.' },
  'fil-6-2': { apos: 0, p: 'Dois nomes para o mesmo objeto têm…', o: ['A mesma referência', 'O mesmo sentido'], c: 0, e: 'O sentido é o modo de apresentar; pode mudar.' },
  'fil-6-3': { apos: 1, p: 'O que o quarto chinês quer mostrar?', o: ['Que imitar não é entender', 'Que o chinês é difícil'], c: 0, e: 'Manipular símbolos corretamente não garante compreensão.' }
});
