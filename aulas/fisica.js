/* Aulas ilustradas de Física */
Object.assign(window.FIG = window.FIG || {}, {
  'referencial': `<svg viewBox="0 0 400 210" role="img" aria-label="Passageiro num ônibus: parado em relação ao ônibus, em movimento em relação a quem está na calçada">
    <path d="M150 52h80m-9-8 9 8-9 8" class="sa"/><text x="190" y="40" text-anchor="middle" class="c">60 km/h</text>
    <rect x="40" y="72" width="220" height="84" rx="14" class="a"/>
    <rect x="56" y="84" width="40" height="30" rx="6" class="bg"/><rect x="104" y="84" width="40" height="30" rx="6" class="bg"/><rect x="152" y="84" width="40" height="30" rx="6" class="bg"/><rect x="204" y="84" width="40" height="44" rx="6" class="bg"/>
    <circle cx="124" cy="96" r="7" class="ink"/><path d="M124 103v11" class="s" stroke-width="6"/>
    <circle cx="88" cy="158" r="15" class="ink"/><circle cx="88" cy="158" r="6" class="mu"/><circle cx="214" cy="158" r="15" class="ink"/><circle cx="214" cy="158" r="6" class="mu"/>
    <path d="M10 174H390" class="ln" stroke-width="3"/>
    <circle cx="335" cy="100" r="10" class="ink"/><path d="M335 110v32M335 142l-10 26M335 142l10 26M335 120l-14 12M335 120l14 12" class="s" stroke-width="4"/>
    <text x="140" y="198" text-anchor="middle" class="m">visto do ônibus: parado</text><text x="320" y="198" text-anchor="middle" class="m">visto da calçada: 60 km/h</text></svg>`,
  'vel-media': `<svg viewBox="0 0 400 205" role="img" aria-label="Um carro percorre 120 km em 2 horas: velocidade média de 60 km/h">
    <circle cx="50" cy="42" r="16" class="bg" stroke="var(--ink)" stroke-width="2.5"/><path d="M50 32v10l7 4" class="s"/>
    <circle cx="350" cy="42" r="16" class="bg" stroke="var(--ink)" stroke-width="2.5"/><path d="M350 32v10l-8 3" class="s"/>
    <text x="50" y="76" text-anchor="middle" class="m">t = 0 h</text><text x="350" y="76" text-anchor="middle" class="m">t = 2 h</text>
    <g opacity=".35"><rect x="28" y="98" width="44" height="16" rx="5" class="a"/><path d="M36 98l6-10h18l6 10z" class="a"/><circle cx="38" cy="116" r="6" class="ink"/><circle cx="62" cy="116" r="6" class="ink"/></g>
    <g><rect x="328" y="98" width="44" height="16" rx="5" class="a"/><path d="M336 98l6-10h18l6 10z" class="a"/><circle cx="338" cy="116" r="6" class="ink"/><circle cx="362" cy="116" r="6" class="ink"/></g>
    <path d="M80 104H318" class="sm"/><text x="200" y="96" text-anchor="middle" class="c">Δs = 120 km</text>
    <path d="M20 124H380" class="s"/><text x="50" y="144" text-anchor="middle" class="m">0 km</text><text x="350" y="144" text-anchor="middle" class="m">120 km</text>
    <rect x="60" y="160" width="280" height="36" rx="12" class="a3"/><text x="200" y="183" text-anchor="middle">v = Δs ÷ Δt = 120 ÷ 2 = 60 km/h</text></svg>`,
  'conversao': `<svg viewBox="0 0 400 215" role="img" aria-label="Para converter km/h em m/s divida por 3,6; de m/s para km/h multiplique por 3,6">
    <rect x="30" y="70" width="120" height="56" rx="16" class="a3"/><text x="90" y="104" text-anchor="middle" class="g c">km/h</text>
    <rect x="250" y="70" width="120" height="56" rx="16" class="a3"/><text x="310" y="104" text-anchor="middle" class="g c">m/s</text>
    <path d="M150 78Q200 30 250 78M238 72l12 6-2-13" class="s"/><text x="200" y="40" text-anchor="middle" class="g">÷ 3,6</text>
    <path d="M250 118Q200 166 150 118M162 124l-12-6 2 13" class="s"/><text x="200" y="168" text-anchor="middle" class="g">× 3,6</text>
    <text x="200" y="204" text-anchor="middle" class="m">exemplo: 72 km/h ÷ 3,6 = 20 m/s</text></svg>`,
  'estroboscopio': `<svg viewBox="0 0 400 230" role="img" aria-label="Bola em queda livre fotografada a cada segundo: as distâncias crescem e a velocidade aumenta 10 metros por segundo a cada segundo">
    <path d="M80 20V200" class="s"/><path d="M74 20h12M74 38h12M74 92h12M74 182h12" class="s"/>
    <text x="68" y="24" text-anchor="end" class="m">0 m</text><text x="68" y="42" text-anchor="end" class="m">5 m</text><text x="68" y="96" text-anchor="end" class="m">20 m</text><text x="68" y="186" text-anchor="end" class="m">45 m</text>
    <circle cx="120" cy="20" r="9" class="a" opacity=".35"/><circle cx="120" cy="38" r="9" class="a" opacity=".55"/><circle cx="120" cy="92" r="9" class="a" opacity=".8"/><circle cx="120" cy="182" r="9" class="a"/>
    <path d="M120 47v10M120 101v20M120 191v30" class="sa"/>
    <text x="140" y="24" class="m">0 s · v = 0</text><text x="140" y="42" class="m">1 s · 10 m/s</text><text x="140" y="96" class="m">2 s · 20 m/s</text><text x="140" y="186" class="m">3 s · 30 m/s</text>
    <rect x="262" y="50" width="134" height="104" rx="14" class="a3"/>
    <text x="329" y="80" text-anchor="middle" class="g c">g ≈ 10 m/s²</text>
    <text x="329" y="104" text-anchor="middle" class="m">a cada segundo,</text><text x="329" y="120" text-anchor="middle" class="m">+10 m/s</text><text x="329" y="142" text-anchor="middle" class="m">trechos: 5, 15, 25 m</text></svg>`,
  'lua-pena': `<svg viewBox="0 0 400 220" role="img" aria-label="Na Lua, sem ar, um martelo e uma pena soltos juntos chegam juntos ao chão">
    <path d="M0 176Q100 164 200 174T400 172V220H0z" class="mu" opacity=".3"/>
    <ellipse cx="70" cy="192" rx="22" ry="5" class="mu" opacity=".35"/><ellipse cx="330" cy="196" rx="16" ry="4" class="mu" opacity=".35"/>
    <path d="M190 140l-8 36M210 140l8 36" class="s" stroke-width="8"/>
    <rect x="178" y="80" width="44" height="64" rx="12" class="bg" stroke="var(--ink)" stroke-width="2.5"/>
    <circle cx="200" cy="58" r="22" class="bg" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="203" cy="58" rx="13" ry="9" class="ouro"/>
    <path d="M180 96L128 88M220 96L272 88" class="s" stroke-width="7"/>
    <path d="M116 78v26" class="s" stroke-width="4"/><rect x="104" y="70" width="24" height="12" rx="2" class="ink"/>
    <path d="M276 72c14 4 20 18 14 34-8-4-16-16-14-34z" class="li" stroke="var(--ink)" stroke-width="1.5"/><path d="M278 76l10 28" class="s" stroke-width="1.5"/>
    <path d="M116 112v52M284 112v52M110 156l6 8 6-8M278 156l6 8 6-8" class="sm"/>
    <text x="116" y="210" text-anchor="middle" class="m">martelo</text><text x="284" y="210" text-anchor="middle" class="m">pena</text><text x="200" y="210" text-anchor="middle" class="c">Apollo 15, 1971</text></svg>`,
  'inercia': `<svg viewBox="0 0 400 205" role="img" aria-label="Numa freada, o passageiro tende a seguir em frente por inércia; o cinto o segura">
    <text x="200" y="22" text-anchor="middle" class="c">o passageiro tende a seguir em frente</text>
    <path d="M60 88h250a18 18 0 0 1 18 18v28a18 18 0 0 1-18 18H78a18 18 0 0 1-18-18z" class="a"/>
    <path d="M118 88l30-42h100l34 42z" class="a2"/><path d="M160 54h40v30h-56zM210 54h34l26 30h-60z" class="bg" opacity=".9"/>
    <path d="M222 98l14-22" class="s" stroke-width="7"/><circle cx="242" cy="68" r="8" class="ink"/>
    <path d="M214 62l20 34" stroke="var(--gold)" stroke-width="4" stroke-linecap="round"/>
    <path d="M256 66h34m-8-7 8 7-8 7" class="s"/>
    <circle cx="115" cy="154" r="20" class="ink"/><circle cx="115" cy="154" r="8" class="mu"/><circle cx="270" cy="154" r="20" class="ink"/><circle cx="270" cy="154" r="8" class="mu"/>
    <path d="M10 175H390" class="ln" stroke-width="3"/>
    <path d="M330 192H250m8-7-8 7 8 7" fill="none" stroke="var(--bad)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="242" y="196" text-anchor="end" class="m">a força do freio age no carro</text></svg>`,
  'fma': `<svg viewBox="0 0 400 200" role="img" aria-label="Mesma força: 1 quilo acelera 10 metros por segundo ao quadrado; 2 quilos, só 5">
    <text x="200" y="28" text-anchor="middle" class="g c">F = m · a</text>
    <path d="M20 150H190M210 150H380" class="s"/>
    <rect x="80" y="110" width="40" height="40" rx="4" class="a"/><text x="100" y="135" text-anchor="middle" class="w">1 kg</text>
    <path d="M30 130h44m-8-7 8 7-8 7" class="s"/><text x="50" y="120" text-anchor="middle" class="m">10 N</text>
    <path d="M80 94h80m-8-7 8 7-8 7" class="sa"/><text x="120" y="82" text-anchor="middle" class="c">a = 10 m/s²</text>
    <rect x="262" y="96" width="56" height="54" rx="4" class="a"/><text x="290" y="128" text-anchor="middle" class="w">2 kg</text>
    <path d="M212 124h44m-8-7 8 7-8 7" class="s"/><text x="232" y="114" text-anchor="middle" class="m">10 N</text>
    <path d="M262 80h40m-8-7 8 7-8 7" class="sa"/><text x="290" y="68" text-anchor="middle" class="c">a = 5 m/s²</text>
    <text x="200" y="184" text-anchor="middle" class="m">mesma força: o dobro da massa dá metade da aceleração</text></svg>`,
  'foguete': `<svg viewBox="0 0 400 215" role="img" aria-label="Foguete: ele empurra os gases para baixo (ação) e os gases empurram o foguete para cima (reação)">
    <path d="M200 16c20 20 25 50 25 104h-50c0-54 5-84 25-104z" class="a"/><circle cx="200" cy="66" r="9" class="bg"/>
    <path d="M175 96l-18 30h18zM225 96l18 30h-18z" class="a2"/>
    <path d="M184 122c2 24 10 40 16 58 6-18 14-34 16-58z" class="fogo"/><path d="M192 122c1 14 5 24 8 34 3-10 7-20 8-34z" class="ouro"/>
    <path d="M290 150V40m-9 11 9-11 9 11" class="s" stroke-width="3"/>
    <text x="304" y="84" class="c">reação</text><text x="304" y="102" class="m">os gases empurram</text><text x="304" y="118" class="m">o foguete</text>
    <path d="M110 110v90m-9-11 9 11 9-11" class="s" stroke-width="3"/>
    <text x="96" y="140" text-anchor="end" class="c">ação</text><text x="96" y="158" text-anchor="end" class="m">o foguete</text><text x="96" y="174" text-anchor="end" class="m">empurra os gases</text></svg>`
});

Object.assign(window.AULAS = window.AULAS || {}, {
  'fis-1-1': [
    { h: 'Parado ou em movimento?', fig: 'referencial', leg: 'A mesma pessoa, descrita de dois pontos de vista.',
      txt: '<p>Você está sentado num ônibus a 60 km/h. Está parado ou se movendo? <b>Depende de quem observa.</b> Para o motorista, você está parado. Para alguém na calçada, você passa a 60 km/h.</p><p>Esse ponto de vista se chama <b>referencial</b>. Na física, todo movimento é descrito em relação a algum referencial.</p>',
      nota: ['curiosidade', 'Mesmo "parado" no sofá, você gira com a Terra a até 1.670 km/h (no equador) e viaja com ela em volta do Sol a cerca de 107 mil km/h.'] },
    { h: 'Velocidade média', fig: 'vel-media', leg: 'Distância percorrida dividida pelo tempo gasto.',
      txt: '<p>A <b>velocidade média</b> é a distância percorrida dividida pelo tempo:</p><p style="text-align:center;font-size:22px"><b>v = Δs ÷ Δt</b></p><p>A letra grega <b>Δ</b> (delta) quer dizer "variação": Δs é quanto a posição mudou; Δt, quanto tempo passou.</p>',
      nota: ['atencao', 'Média é média. Um carro com média de 60 km/h pode ter parado no posto e depois corrido a 90. O velocímetro mostra outra coisa: a velocidade de cada instante.'] },
    { h: 'Unidades e conversão', fig: 'conversao', leg: 'A ponte entre km/h e m/s.',
      txt: '<p>No <b>Sistema Internacional</b> (SI), a velocidade se mede em <b>metros por segundo</b> (m/s). No trânsito usamos km/h.</p><p>De onde vem o 3,6? Uma hora tem 3.600 segundos e um quilômetro tem 1.000 metros. Então 1 km/h = 1.000 ÷ 3.600 m/s, o que dá 1 ÷ 3,6 m/s.</p>' },
    { h: 'Velocidades do mundo real',
      txt: '<ul><li>Pessoa caminhando: cerca de <b>1,4 m/s</b> (5 km/h).</li><li>Usain Bolt nos 100 m (9,58 s): média de <b>10,4 m/s</b>, quase 38 km/h.</li><li>Som no ar: cerca de <b>343 m/s</b>.</li><li>Luz no vácuo: <b>300 mil km por segundo</b>.</li></ul>',
      nota: ['lembre', 'Todo movimento depende do referencial. v = Δs ÷ Δt. Unidade no SI: m/s. km/h ÷ 3,6 = m/s; m/s × 3,6 = km/h.'] }
  ],
  'fis-1-2': [
    { h: 'Quando a velocidade muda',
      txt: '<p><b>Aceleração</b> é o quanto a velocidade muda a cada unidade de tempo:</p><p style="text-align:center;font-size:22px"><b>a = Δv ÷ Δt</b></p><p>Ela se mede em <b>m/s²</b>, que se lê "metros por segundo, a cada segundo". Um carro que vai de 0 a 20 m/s em 5 s ganha 4 m/s a cada segundo: a = 4 m/s².</p>',
      nota: ['atencao', 'Frear também é acelerar. Quando a aceleração aponta contra o movimento, a velocidade diminui.'] },
    { h: 'Queda livre', fig: 'estroboscopio', leg: 'Posições de uma bola solta, a cada segundo (sem ar, g = 10 m/s²).',
      txt: '<p>Perto da superfície da Terra, um objeto solto acelera cerca de <b>g ≈ 9,8 m/s²</b>; em exercícios, usamos 10. Isso significa que a cada segundo de queda ele ganha 10 m/s.</p><p>Repare que os trechos percorridos a cada segundo crescem na proporção <b>1 : 3 : 5</b>. Galileu descobriu essa regra no século XVII.</p>' },
    { h: 'O mais pesado cai mais rápido?',
      txt: '<p>Por quase 2 mil anos, seguindo Aristóteles, acreditou-se que sim. <b>Galileu</b>, com experiências de bolas rolando em planos inclinados, mostrou que não: <b>sem a resistência do ar, todos os corpos caem com a mesma aceleração</b>.</p><p>Uma pena cai devagar porque o ar a freia muito, por ela ser leve e espalhada. Não é uma "tendência natural" de coisas leves.</p>',
      nota: ['exemplo', 'Uma bola de futebol e uma de boliche soltas da mesma altura chegam praticamente juntas. O ar faz pouca diferença para objetos compactos.'] },
    { h: 'O teste na Lua', fig: 'lua-pena', leg: 'Uma demonstração transmitida ao vivo em 1971.',
      txt: '<p>Em 1971, o astronauta <b>David Scott</b>, da missão <b>Apollo 15</b>, soltou ao mesmo tempo um martelo e uma pena de falcão na superfície da Lua, onde não há ar. Os dois tocaram o chão <b>juntos</b>.</p><p>A gravidade da Lua é cerca de 1,6 m/s², seis vezes menor que a da Terra; por isso a queda foi lenta.</p>',
      nota: ['lembre', 'a = Δv ÷ Δt, em m/s². Na Terra, g ≈ 9,8 m/s² (≈ 10). Sem ar, tudo cai com a mesma aceleração.'] }
  ],
  'fis-1-3': [
    { h: '1ª lei: a inércia', fig: 'inercia', leg: 'O cinto aplica a força que muda o movimento do passageiro.',
      txt: '<p>Um corpo tende a manter seu estado: <b>parado continua parado; em movimento retilíneo e uniforme, continua assim</b>, a menos que uma força resultante atue sobre ele.</p><p>Numa freada, o carro para porque o freio age nele. Mas o seu corpo não estava preso ao freio: tende a seguir em frente. Quem o segura é o cinto.</p>',
      nota: ['curiosidade', 'Isaac Newton publicou as três leis em 1687, no livro conhecido como <i>Principia</i>.'] },
    { h: '2ª lei: F = m · a', fig: 'fma', leg: 'A mesma força tem menos efeito sobre mais massa.',
      txt: '<p>A <b>força resultante</b> é igual à massa vezes a aceleração. A unidade de força é o <b>newton</b> (N): 1 N é a força que acelera 1 kg a 1 m/s².</p><p>Exemplo: para acelerar 2 kg a 3 m/s², é preciso F = 2 × 3 = <b>6 N</b>.</p>',
      nota: ['atencao', 'Massa e peso são diferentes. Massa (kg) é a quantidade de matéria. Peso é uma força (N): P = m · g. Na Terra, 1 kg pesa cerca de 10 N; na Lua, só 1,6 N.'] },
    { h: '3ª lei: ação e reação', fig: 'foguete', leg: 'O foguete não precisa de ar para "se apoiar".',
      txt: '<p>A toda ação corresponde uma <b>reação de mesma intensidade e sentido oposto</b>. Ao andar, você empurra o chão para trás, e o chão empurra você para a frente.</p><p>O foguete expulsa gases para baixo; os gases empurram o foguete para cima. Por isso ele funciona até no vácuo.</p>',
      nota: ['atencao', 'Ação e reação não se anulam, porque agem em corpos <b>diferentes</b>: uma no chão, outra em você.'] },
    { h: 'As três leis juntas',
      txt: '<p>Chute uma bola parada. Ela só sai do lugar porque recebeu uma força (1ª lei). Sai mais rápido quanto mais forte o chute e quanto mais leve a bola (2ª lei). E seu pé sente o impacto, porque a bola também empurra o pé (3ª lei).</p>',
      nota: ['lembre', '1ª: inércia. 2ª: F = m · a, em newtons. 3ª: ação e reação, iguais, opostas, em corpos diferentes.'] }
  ]
});
