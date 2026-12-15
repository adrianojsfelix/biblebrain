/* Aulas ilustradas do curso INSS › Direito Previdenciário › Aula 01, com testes rápidos, exercícios extras e minijogos. */
(() => {
  const cx = (x, y, w, h, t, cls = 'a3', tc = '', fs = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="${cls}"${cls === 'a3' || cls === 'bg' ? ' stroke="var(--c)" stroke-width="1.5"' : ''}/><text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" style="font-size:${fs}px${cls === 'ouro' ? ';fill:#3a2a00' : ''}"${tc ? ` class="${tc}"` : ''}>${t}</text>`;
  // caixa com título e linhas (texto separado por |)
  const card = (x, y, w, h, tit, linhas, cls = 'a', fs = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="a3" stroke="var(--c)" stroke-width="1.5"/><rect x="${x}" y="${y}" width="${w}" height="28" rx="10" class="${cls}"/><rect x="${x}" y="${y + 18}" width="${w}" height="10" class="${cls}"/>` +
    `<text x="${x + w / 2}" y="${y + 19}" text-anchor="middle"${cls === 'ouro' ? ' style="fill:#3a2a00"' : ' class="w"'}>${tit}</text>` +
    linhas.split('|').map((l, i) => `<text x="${x + w / 2}" y="${y + 48 + i * (fs + 5)}" text-anchor="middle" style="font-size:${fs}px">${l}</text>`).join('');
  const seta = (x1, y1, x2, y2, cls = 's') => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.45)}L${x2} ${y2}L${p(-0.45)}" class="${cls}"/>`; };
  const pessoa = (x, y, cls = 'a', s = 1) => `<circle cx="${x}" cy="${y}" r="${7 * s}" class="${cls}"/><path d="M${x - 11 * s} ${y + 24 * s}a${11 * s} ${12 * s} 0 0 1 ${22 * s} 0z" class="${cls}"/>`;

  Object.assign(window.FIG = window.FIG || {}, {
    'inss-guarda-chuva': `<svg viewBox="0 0 400 210" role="img" aria-label="A Seguridade Social é o gênero, como um guarda-chuva, que cobre três espécies: Saúde, Previdência Social e Assistência Social">
      <path d="M50 92Q200 -10 350 92Q325 78 300 92Q275 78 250 92Q225 78 200 92Q175 78 150 92Q125 78 100 92Q75 78 50 92z" class="a"/>
      <text x="200" y="62" text-anchor="middle" class="w g">Seguridade Social</text><text x="200" y="80" text-anchor="middle" class="w" style="font-size:11px">art. 194 · o gênero</text>
      <path d="M200 92v24" class="s" style="stroke-width:3"/>
      ${[['Saúde', 70, 'ok'], ['Previdência', 200, 'a2'], ['Assistência', 330, 'ouro']].map(([t, x, c]) => `<path d="M200 116L${x} 132" class="sm"/>${cx(x - 60, 134, 120, 38, t, c, c === 'ok' ? 'w' : '', 15)}`).join('')}
      <text x="200" y="198" text-anchor="middle" class="m">as três espécies, num conjunto integrado de ações</text></svg>`,
    'inss-tres-palavras': `<svg viewBox="0 0 400 200" role="img" aria-label="Três palavras-chave: iniciativa dos Poderes Públicos e da sociedade; organização só do Poder Público; gestão quadripartite com trabalhadores, empregadores, aposentados e governo">
      ${card(8, 10, 124, 140, 'Iniciativa', 'Poderes Públicos|+|sociedade', 'a', 14)}
      ${card(138, 10, 124, 140, 'Organização', 'só o|Poder Público', 'fogo', 14)}
      ${card(268, 10, 124, 140, 'Gestão', 'quadripartite:|trabalhadores,|empregadores,|aposentados,|governo', 'ok', 12)}
      <text x="70" y="172" text-anchor="middle" class="m">art. 194, caput</text><text x="200" y="172" text-anchor="middle" class="m">parágrafo único</text><text x="330" y="172" text-anchor="middle" class="m">inciso VII</text>
      <text x="200" y="194" text-anchor="middle" class="c">a pegadinha mais cobrada da aula</text></svg>`,
    'inss-sus': `<svg viewBox="0 0 400 210" role="img" aria-label="O SUS: rede regionalizada e hierarquizada com três diretrizes: descentralização com direção única em cada esfera, atendimento integral com prioridade às atividades preventivas e participação da comunidade. A iniciativa privada participa de forma complementar">
      ${cx(130, 8, 140, 40, 'SUS: sistema único', 'ok', 'w', 15)}
      ${[['Descentralização', 'direção única|em cada esfera'], ['Integralidade', 'atendimento integral,|prioriza preventivas'], ['Participação', 'da|comunidade']].map(([t, d], i) => `${seta(200, 48, 70 + i * 130, 72)}${card(8 + i * 130, 74, 124, 82, t, d, 'a', 12)}`).join('')}
      <text x="200" y="178" text-anchor="middle">Iniciativa privada: livre, e no SUS de forma <tspan class="c">complementar</tspan></text>
      <text x="200" y="198" text-anchor="middle" class="m">preferência às filantrópicas e sem fins lucrativos</text></svg>`,
    'inss-assist': `<svg viewBox="0 0 400 210" role="img" aria-label="Assistência social: para quem necessitar, sem contribuição. Exemplos de objetivos: proteção à família e à maternidade, amparo a crianças carentes, integração ao trabalho, reabilitação da pessoa com deficiência e um salário mínimo mensal ao idoso e à pessoa com deficiência sem meios de se manter">
      ${cx(110, 8, 180, 40, 'A quem necessitar', 'ouro', '', 15)}<text x="200" y="66" text-anchor="middle" class="m">independentemente de contribuição</text>
      ${[['Família e maternidade', 'proteção'], ['Crianças carentes', 'amparo'], ['Mercado de trabalho', 'integração'], ['Pessoa c/ deficiência', 'reabilitação'], ['BPC: 1 salário mínimo', 'idoso e PcD sem meios']].map(([t, d], i) => {
        const x = 8 + (i % 3) * 130, y = 80 + Math.floor(i / 3) * 62, w = i > 2 ? 189 : 124, xx = i > 2 ? 8 + (i - 3) * 195 : x;
        return `<rect x="${xx}" y="${y}" width="${w}" height="54" rx="8" class="a3" stroke="var(--c)" stroke-width="1.2"/><text x="${xx + w / 2}" y="${y + 23}" text-anchor="middle" style="font-size:12.5px">${t}</text><text x="${xx + w / 2}" y="${y + 41}" text-anchor="middle" class="m">${d}</text>`;
      }).join('')}</svg>`,
    'inss-descentral': `<svg viewBox="0 0 400 190" role="img" aria-label="Descentralização da assistência social: a esfera federal faz a coordenação e as normas gerais; estados, municípios e entidades beneficentes fazem a coordenação e a execução dos programas">
      ${cx(120, 10, 160, 44, 'Esfera federal', 'a', 'w', 15)}<text x="200" y="72" text-anchor="middle" class="m">coordenação e normas gerais</text>
      ${seta(170, 80, 80, 108)}${seta(200, 80, 200, 108)}${seta(230, 80, 320, 108)}
      ${cx(10, 110, 120, 40, 'Estados', 'a3')}${cx(140, 110, 120, 40, 'Municípios', 'a3')}${cx(270, 110, 120, 40, 'Entidades', 'a3')}
      <text x="200" y="174" text-anchor="middle" class="c">coordenação e execução dos programas</text></svg>`,
    'inss-prev': `<svg viewBox="0 0 400 220" role="img" aria-label="Previdência social, art. 201: regime geral, caráter contributivo e filiação obrigatória, com equilíbrio financeiro e atuarial. Cobre incapacidade e idade avançada, maternidade, desemprego involuntário, salário-família e auxílio-reclusão para baixa renda, e pensão por morte">
      ${['Regime geral', 'Contributivo', 'Filiação obrigatória'].map((t, i) => cx(8 + i * 130, 8, 124, 36, t, 'a', 'w', 13)).join('')}
      <text x="200" y="62" text-anchor="middle" class="m">+ equilíbrio financeiro e atuarial</text>
      ${[['Incapacidade', 'e idade'], ['Maternidade', 'gestante'], ['Desemprego', 'involuntário'], ['Família e', 'reclusão*'], ['Pensão', 'por morte']].map(([a, b], i) => {
        const x = 8 + i * 78;
        return `<rect x="${x}" y="76" width="72" height="86" rx="8" class="a3" stroke="var(--c)" stroke-width="1.2"/><circle cx="${x + 36}" cy="98" r="11" class="a2"/><text x="${x + 36}" y="103" text-anchor="middle" style="font-size:12px">${i + 1}</text><text x="${x + 36}" y="132" text-anchor="middle" style="font-size:10.5px">${a}</text><text x="${x + 36}" y="148" text-anchor="middle" style="font-size:10.5px">${b}</text>`;
      }).join('')}
      <text x="200" y="186" text-anchor="middle" class="m">* salário-família e auxílio-reclusão: dependentes de baixa renda</text>
      <text x="200" y="208" text-anchor="middle" class="c">só para beneficiários: segurados e dependentes</text></svg>`,
    'inss-equilibrio': `<svg viewBox="0 0 400 190" role="img" aria-label="Equilíbrio financeiro: receitas e obrigações iguais em cada exercício, a cada ano. Equilíbrio atuarial: receitas estimadas e obrigações projetadas equivalentes a valor presente, no longo prazo">
      <path d="M100 40v60M60 60h80" class="s"/><path d="M60 60l-18 34h36zM140 60l-18 34h36z" class="a2"/><circle cx="100" cy="36" r="5" class="ink"/>
      <text x="60" y="114" text-anchor="middle" style="font-size:12px">receitas</text><text x="140" y="114" text-anchor="middle" style="font-size:12px">despesas</text>
      <text x="100" y="146" text-anchor="middle" class="g" style="font-size:15px">Financeiro</text><text x="100" y="166" text-anchor="middle" class="m">em cada exercício (ano)</text>
      <path d="M220 110h170" class="ln"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${226 + i * 28}" y="${110 - 12 - i * 9}" width="10" height="${12 + i * 9}" class="a" style="opacity:.75"/><rect x="${238 + i * 28}" y="${110 - 14 - i * 8}" width="10" height="${14 + i * 8}" class="fogo" style="opacity:.75"/>`).join('')}
      <text x="305" y="146" text-anchor="middle" class="g" style="font-size:15px">Atuarial</text><text x="305" y="166" text-anchor="middle" class="m">projeção de longo prazo</text>
      <text x="200" y="186" text-anchor="middle" class="m">azul: receitas estimadas · laranja: obrigações projetadas</text></svg>`,
    'inss-fins': `<svg viewBox="0 0 400 200" role="img" aria-label="Fins da previdência pela Lei 8.212, art. 3º: incapacidade, idade avançada, tempo de serviço, desemprego involuntário, encargos de família e reclusão ou morte de quem sustentava. O desemprego precisa ser involuntário">
      ${['Incapacidade', 'Idade avançada', 'Tempo de serviço', 'Desemprego involuntário', 'Encargos de família', 'Reclusão ou morte'].map((t, i) => cx(8 + (i % 2) * 196, 8 + Math.floor(i / 2) * 46, 188, 38, t, i === 3 ? 'a' : 'a3', i === 3 ? 'w' : '', 13)).join('')}
      <text x="200" y="164" text-anchor="middle" class="c">"involuntário": se a prova disser "voluntário", está errada</text>
      <text x="200" y="186" text-anchor="middle" class="m">Lei 8.212/91, art. 3º</text></svg>`,
    'inss-quadro3': `<svg viewBox="0 0 400 210" role="img" aria-label="Quadro comparativo: saúde é direito de todos e independe de contribuição; assistência social é para quem necessitar e independe de contribuição; previdência social é para segurados e dependentes e tem caráter contributivo e compulsório">
      ${[['Saúde', 'direito de todos|e dever do Estado', 'sem contribuição', 'ok'], ['Assistência', 'a quem|necessitar', 'sem contribuição', 'ouro'], ['Previdência', 'segurados e|dependentes', 'contributiva e|compulsória', 'a']].map(([t, d, k, c], i) =>
        card(8 + i * 130, 8, 124, 190, t, `${d}| |${k}`, c, 12.5)).join('')}
      <path d="M12 112h116M142 112h116M272 112h116" class="ln"/></svg>`,
    'inss-pegadinhas': `<svg viewBox="0 0 400 190" role="img" aria-label="Palavras que costumam tornar uma afirmação errada: exclusivamente, somente, unicamente, centralizado no lugar de integrado, e educação ou vida incluídas na seguridade">
      ${['exclusivamente', 'somente', 'unicamente', 'centralizado', '+ educação', '+ vida'].map((t, i) => {
        const x = 8 + (i % 3) * 130, y = 10 + Math.floor(i / 3) * 56;
        return `<rect x="${x}" y="${y}" width="124" height="44" rx="22" class="bad" style="opacity:.92"/><text x="${x + 62}" y="${y + 27}" text-anchor="middle" class="w" style="font-size:14px">${t}</text>`;
      }).join('')}
      <text x="200" y="146" text-anchor="middle" class="c">sinal de alerta: releia o artigo</text>
      <text x="200" y="168" text-anchor="middle" class="m">a banca troca uma palavra para tornar a frase errada</text></svg>`,
    'inss-incisos': `<svg viewBox="0 0 400 230" role="img" aria-label="Os sete objetivos ou princípios do parágrafo único do art. 194: I universalidade da cobertura e do atendimento; II uniformidade e equivalência às populações urbanas e rurais; III seletividade e distributividade; IV irredutibilidade do valor dos benefícios; V equidade no custeio; VI diversidade da base de financiamento; VII gestão quadripartite">
      ${[['I', 'Universalidade da cobertura e do atendimento'], ['II', 'Uniformidade e equivalência (urbanas e rurais)'], ['III', 'Seletividade e distributividade'], ['IV', 'Irredutibilidade do valor dos benefícios'], ['V', 'Equidade na participação no custeio'], ['VI', 'Diversidade da base de financiamento'], ['VII', 'Gestão democrática e quadripartite']].map(([n, t], i) =>
        `<rect x="8" y="${6 + i * 32}" width="384" height="27" rx="7" class="${i % 2 ? 'bg' : 'a3'}"/><rect x="8" y="${6 + i * 32}" width="44" height="27" rx="7" class="a"/><text x="30" y="${24 + i * 32}" text-anchor="middle" class="w">${n}</text><text x="62" y="${24 + i * 32}" style="font-size:13px">${t}</text>`).join('')}</svg>`,
    'inss-universal': `<svg viewBox="0 0 400 200" role="img" aria-label="Universalidade da cobertura: todos os riscos sociais, como maternidade, velhice, doença, acidente, invalidez, reclusão e morte. Universalidade do atendimento: todas as pessoas, nacionais ou estrangeiras">
      ${card(8, 8, 188, 150, 'Cobertura = riscos', 'maternidade · velhice|doença · acidente|invalidez|reclusão · morte', 'a', 12.5)}
      ${card(204, 8, 188, 150, 'Atendimento = pessoas', '', 'fogo')}
      ${[0, 1, 2, 3, 4].map(i => pessoa(232 + i * 33, 60 + (i % 2) * 6, i % 2 ? 'a2' : 'a')).join('')}
      <text x="298" y="118" text-anchor="middle" style="font-size:12.5px">nacionais ou</text><text x="298" y="135" text-anchor="middle" style="font-size:12.5px">estrangeiras</text>
      <text x="200" y="184" text-anchor="middle" class="m">na previdência, quem não trabalha entra como segurado facultativo</text></svg>`,
    'inss-urbano-rural': `<svg viewBox="0 0 400 200" role="img" aria-label="Uniformidade: os mesmos eventos cobertos na cidade e no campo. Equivalência: valores e qualidade equivalentes, não necessariamente idênticos">
      <path d="M30 90V50h20v40M56 90V36h24v54M86 90V60h18v30" class="a2"/><text x="66" y="112" text-anchor="middle">urbanos</text>
      <path d="M296 90l22-24 22 24zM302 90h32v-2" class="a2"/><path d="M352 90c0-16 8-28 16-28s16 12 16 28" class="ok"/><text x="340" y="112" text-anchor="middle">rurais</text>
      <path d="M120 54h160M120 78h160" class="sa"/><path d="M128 46l-8 8 8 8M272 46l8 8-8 8M128 70l-8 8 8 8M272 70l8 8-8 8" class="sa"/>
      <text x="200" y="48" text-anchor="middle" class="c" style="font-size:12px">mesmos eventos</text><text x="200" y="98" text-anchor="middle" class="c" style="font-size:12px">valores equivalentes</text>
      ${cx(8, 130, 188, 46, 'Uniformidade → eventos', 'a', 'w', 13)}${cx(204, 130, 188, 46, 'Equivalência → valor', 'fogo', 'w', 13)}
      <text x="200" y="196" text-anchor="middle" class="m">o único princípio que cita "urbanas e rurais"</text></svg>`,
    'inss-seletividade': `<svg viewBox="0 0 400 200" role="img" aria-label="Seletividade: um funil em que as demandas ilimitadas da sociedade passam pela escolha do legislador e viram o rol de prestações possíveis. Distributividade: a proteção vai primeiro para quem tem mais necessidade">
      <path d="M14 20h172l-62 70v40h-48V90z" class="a2"/><text x="100" y="44" text-anchor="middle" style="font-size:12px">demandas ilimitadas</text><text x="100" y="114" text-anchor="middle" class="w" style="font-size:11px">rol</text>
      <text x="100" y="152" text-anchor="middle" class="g" style="font-size:15px">Seletividade</text><text x="100" y="172" text-anchor="middle" class="m">o legislador escolhe</text><text x="100" y="188" text-anchor="middle" class="m">as prestações</text>
      ${[[230, 92, 'bg'], [270, 76, 'a2'], [310, 56, 'a'], [350, 36, 'fogo']].map(([x, y, c], i) => `<rect x="${x - 14}" y="${y}" width="28" height="${130 - y}" rx="4" class="${c}"${c === 'bg' ? ' stroke="var(--line)" stroke-width="1.5"' : ''}/>`).join('')}
      <text x="290" y="152" text-anchor="middle" class="g" style="font-size:15px">Distributividade</text><text x="290" y="172" text-anchor="middle" class="m">mais proteção a quem</text><text x="290" y="188" text-anchor="middle" class="m">tem mais necessidade</text>
      <text x="230" y="24" class="m" style="font-size:11px">necessidade →</text></svg>`,
    'inss-nominal-real': `<svg viewBox="0 0 400 210" role="img" aria-label="Com inflação de 10%, um benefício previdenciário de 3.000 reais deve ir a pelo menos 3.300 reais para manter o valor real. Um benefício assistencial de 3.000 reais só não pode ficar abaixo de 3.000, o valor nominal">
      <text x="200" y="18" text-anchor="middle">inflação do período: 10%</text>
      <rect x="40" y="70" width="70" height="100" rx="5" class="li"/><rect x="130" y="60" width="70" height="110" rx="5" class="a"/>
      <text x="75" y="64" text-anchor="middle" style="font-size:12px">R$ 3.000</text><text x="165" y="54" text-anchor="middle" class="c" style="font-size:12px">≥ R$ 3.300</text>
      <text x="120" y="192" text-anchor="middle" class="g" style="font-size:14px">Previdência: valor real</text>
      <rect x="240" y="70" width="70" height="100" rx="5" class="li"/><rect x="320" y="70" width="70" height="100" rx="5" class="ouro"/>
      <text x="275" y="64" text-anchor="middle" style="font-size:12px">R$ 3.000</text><text x="355" y="64" text-anchor="middle" class="c" style="font-size:12px">≥ R$ 3.000</text>
      <text x="315" y="192" text-anchor="middle" class="g" style="font-size:14px">Assistência: nominal</text>
      <text x="75" y="124" text-anchor="middle" style="font-size:11px">antes</text><text x="165" y="124" text-anchor="middle" class="w" style="font-size:11px">depois</text><text x="275" y="124" text-anchor="middle" style="font-size:11px">antes</text><text x="355" y="124" text-anchor="middle" style="font-size:11px;fill:#3a2a00">depois</text></svg>`,
    'inss-regra-irred': `<svg viewBox="0 0 400 180" role="img" aria-label="Regra prática da irredutibilidade: benefícios da seguridade em geral, só valor nominal; da saúde ou da assistência, só valor nominal; da previdência, valor nominal e valor real">
      ${[['Se a questão fala de…', 'Garante', 'a', 'w'], ['Seguridade (genérico)', 'valor nominal', 'a3', ''], ['Saúde ou Assistência', 'valor nominal', 'bg', ''], ['Previdência', 'nominal + real', 'a3', 'c']].map(([a, b, c, tc], i) =>
        `<rect x="8" y="${8 + i * 40}" width="384" height="34" rx="7" class="${c}"${c === 'bg' ? ' stroke="var(--line)"' : ''}/><text x="20" y="${30 + i * 40}"${i ? '' : ' class="w"'} style="font-size:14px">${a}</text><text x="380" y="${30 + i * 40}" text-anchor="end"${tc ? ` class="${tc}"` : ''} style="font-size:14px">${b}</text>`).join('')}
      <text x="200" y="176" text-anchor="middle" class="m">valor real dos previdenciários: art. 201, §4º</text></svg>`,
    'inss-aliquotas': `<svg viewBox="0 0 400 210" role="img" aria-label="Equidade no custeio: alíquotas progressivas do empregado de 7,5, 9, 12 e 14 por cento; instituições financeiras pagam 22,5 por cento sobre a folha, contra 20 por cento das empresas em geral">
      ${[7.5, 9, 12, 14].map((v, i) => `<rect x="${20 + i * 46}" y="${150 - v * 8}" width="36" height="${v * 8}" rx="4" class="a" style="opacity:${0.55 + i * 0.15}"/><text x="${38 + i * 46}" y="${144 - v * 8}" text-anchor="middle" style="font-size:12px">${String(v).replace('.', ',')}%</text>`).join('')}
      <text x="106" y="172" text-anchor="middle">segurado empregado</text><text x="106" y="190" text-anchor="middle" class="m">quem ganha mais paga mais</text>
      <rect x="250" y="${150 - 20 * 4}" width="44" height="80" rx="4" class="a2"/><rect x="314" y="${150 - 22.5 * 4}" width="44" height="90" rx="4" class="fogo"/>
      <text x="272" y="64" text-anchor="middle" style="font-size:12px">20%</text><text x="336" y="54" text-anchor="middle" style="font-size:12px">22,5%</text>
      <text x="272" y="172" text-anchor="middle" style="font-size:12px">empresas</text><text x="336" y="172" text-anchor="middle" style="font-size:12px">bancos</text>
      <text x="304" y="190" text-anchor="middle" class="m">sobre a folha</text></svg>`,
    'inss-fontes': `<svg viewBox="0 0 400 210" role="img" aria-label="Fontes de custeio do art. 195: empregador ou empresa, sobre folha, receita ou faturamento e lucro; trabalhador e demais segurados; receita de concursos de prognósticos; importador de bens ou serviços. A União pode criar novas por lei complementar">
      ${cx(110, 8, 180, 38, 'Seguridade Social', 'a', 'w', 15)}
      ${[['Empresa', 'folha, receita|e lucro'], ['Trabalhador', 'e demais|segurados'], ['Prognósticos', 'loterias'], ['Importador', 'bens ou|serviços']].map(([t, d], i) =>
        `${seta(46 + i * 102, 112, 180 + i * 14, 50, 'sa')}<rect x="${8 + i * 98}" y="114" width="92" height="66" rx="8" class="a3" stroke="var(--c)" stroke-width="1.2"/><text x="${54 + i * 98}" y="136" text-anchor="middle" style="font-size:13px">${t}</text>${d.split('|').map((l, j) => `<text x="${54 + i * 98}" y="${153 + j * 14}" text-anchor="middle" class="m" style="font-size:11px">${l}</text>`).join('')}`).join('')}
      <text x="200" y="200" text-anchor="middle" class="c">novas fontes: lei complementar, não cumulativas</text></svg>`,
    'inss-quadripartite': `<svg viewBox="0 0 400 210" role="img" aria-label="Gestão quadripartite: trabalhadores, empregadores, aposentados e governo sentados à mesa dos órgãos colegiados. No CNPS são 15 membros: 6 do governo e 9 da sociedade civil, 3 de cada grupo">
      <ellipse cx="140" cy="100" rx="80" ry="36" class="a3" stroke="var(--c)" stroke-width="2"/><text x="140" y="104" text-anchor="middle" style="font-size:12px">órgão colegiado</text>
      ${[[140, 34, 'Governo', 'a'], [44, 92, 'Trabalh.', 'a2'], [236, 92, 'Empreg.', 'fogo'], [140, 146, 'Aposent.', 'ouro']].map(([x, y, t, c]) => pessoa(x, y, c) + `<text x="${x}" y="${y < 60 ? y - 12 : y + 42}" text-anchor="middle" style="font-size:11.5px">${t}</text>`).join('')}
      <text x="320" y="40" text-anchor="middle" class="g" style="font-size:15px">CNPS</text><text x="320" y="58" text-anchor="middle" class="m">15 membros</text>
      ${Array.from({ length: 15 }, (_, i) => `<circle cx="${282 + (i % 5) * 19}" cy="${80 + Math.floor(i / 5) * 22}" r="7" class="${i < 6 ? 'a' : i < 9 ? 'a2' : i < 12 ? 'fogo' : 'ouro'}"/>`).join('')}
      <text x="320" y="160" text-anchor="middle" style="font-size:12px">6 governo</text><text x="320" y="178" text-anchor="middle" style="font-size:12px">+ 3 + 3 + 3</text><text x="320" y="196" text-anchor="middle" class="m">sociedade civil</text></svg>`,
    'inss-solidariedade': `<svg viewBox="0 0 400 200" role="img" aria-label="Solidariedade: todos contribuem para um fundo comum que paga os benefícios de quem precisa. Capitalização: cada um contribui para sua própria conta. O RGPS segue a solidariedade">
      ${[0, 1, 2, 3].map(i => pessoa(30 + i * 40, 30, 'a') + seta(30 + i * 40, 62, 90, 92, 'sm')).join('')}
      <ellipse cx="90" cy="112" rx="58" ry="20" class="a"/><text x="90" y="117" text-anchor="middle" class="w" style="font-size:12px">fundo comum</text>
      ${seta(90, 134, 90, 152)}<text x="90" y="170" text-anchor="middle" class="g" style="font-size:14px">Solidariedade</text><text x="90" y="188" text-anchor="middle" class="c" style="font-size:12px">assim é o RGPS</text>
      ${[0, 1, 2].map(i => pessoa(260 + i * 50, 30, 'a2') + `<rect x="${246 + i * 50}" y="90" width="28" height="38" rx="5" class="bg" stroke="var(--line)" stroke-width="1.5"/>` + seta(260 + i * 50, 62, 260 + i * 50, 88, 'sm')).join('')}
      <text x="310" y="170" text-anchor="middle" class="g" style="font-size:14px">Capitalização</text><text x="310" y="188" text-anchor="middle" class="m" style="font-size:12px">cada um na sua conta</text></svg>`,
    'inss-noventena': `<svg viewBox="0 0 400 170" role="img" aria-label="Anterioridade nonagesimal: a contribuição social criada ou aumentada só pode ser cobrada 90 dias após a publicação da lei; não precisa esperar o ano seguinte">
      <path d="M20 80h360" class="s"/><circle cx="40" cy="80" r="8" class="a"/><circle cx="250" cy="80" r="8" class="ok"/>
      <rect x="40" y="70" width="210" height="20" rx="6" class="a2" style="opacity:.7"/><text x="145" y="85" text-anchor="middle" style="font-size:12px">90 dias</text>
      <text x="40" y="58" text-anchor="middle" style="font-size:12px">lei publicada</text><text x="250" y="58" text-anchor="middle" class="c" style="font-size:12px">pode cobrar</text>
      <path d="M350 64v32" class="s" style="stroke-dasharray:4 4"/><text x="350" y="116" text-anchor="middle" class="m" style="font-size:11px">1º de janeiro</text><text x="350" y="130" text-anchor="middle" class="m" style="font-size:11px">(não se aplica)</text>
      <text x="200" y="160" text-anchor="middle" class="c">art. 195, §6º: só a noventena</text></svg>`
  });

  const AVISO = ['lembre', 'Material de estudo pessoal, feito a partir da apostila. Confira sempre a lei atualizada (CF/88, Leis 8.212/91 e 8.213/91 e Decreto 3.048/99) e o edital do seu concurso.'];

  Object.assign(window.AULAS = window.AULAS || {}, {
    'inss-1-1': [
      { h: 'O gênero e as espécies', fig: 'inss-guarda-chuva', leg: 'Uma Seguridade, três áreas.',
        txt: '<p>O conceito vem da própria Constituição, no <b>art. 194</b>: a Seguridade Social compreende um <b>conjunto integrado de ações</b> de iniciativa dos <b>Poderes Públicos e da sociedade</b>, destinadas a assegurar os direitos relativos à <b>saúde</b>, à <b>previdência</b> e à <b>assistência social</b>.</p><p>Em linguagem de prova: a Seguridade é o <b>gênero</b>, e as três áreas são as <b>espécies</b>. Educação, cultura, desporto ou "vida" não entram aqui.</p>' },
      { h: 'Palavras que caem na prova', fig: 'inss-tres-palavras', leg: 'Iniciativa, organização e gestão têm respostas diferentes.',
        txt: '<p>Do conceito saem as palavras-chave: as ações são <b>integradas</b> e de iniciativa dos <b>Poderes Públicos e da sociedade</b>. Elas formam o Sistema Nacional de Seguridade Social, e cada área tem lei própria.</p><p>O orçamento da Seguridade é proposto por uma <b>comissão de 3 representantes</b>: um da saúde, um da previdência e um da assistência social (art. 8º da Lei 8.212/91).</p>',
        nota: AVISO }
    ],
    'inss-1-2': [
      { h: 'Direito de todos, dever do Estado', fig: 'inss-sus', leg: 'O SUS e suas três diretrizes.',
        txt: '<p>Pelo <b>art. 196</b>, a saúde é <b>direito de todos e dever do Estado</b>. Por isso os serviços públicos de saúde atendem <b>qualquer pessoa</b>, rica ou pobre, brasileira ou estrangeira, e são <b>gratuitos</b>: não dependem de contribuição.</p><p>As ações formam uma rede <b>regionalizada e hierarquizada</b>, num <b>sistema único</b> (o SUS), financiado pelo orçamento da seguridade, da União, dos estados, do DF, dos municípios e de outras fontes.</p>' },
      { h: 'E a iniciativa privada?',
        txt: '<p>A assistência à saúde é <b>livre à iniciativa privada</b>. No SUS, as instituições privadas entram de forma <b>complementar</b>, por contrato de direito público ou convênio, com <b>preferência</b> às entidades <b>filantrópicas e sem fins lucrativos</b>.</p><ul><li>É <b>vedado</b> destinar recursos públicos a auxílios ou subvenções para instituições privadas <b>com fins lucrativos</b>.</li><li>É vedada a participação de empresas ou capitais <b>estrangeiros</b> na assistência à saúde, salvo nos casos previstos em lei.</li></ul><p>Ao SUS compete ainda a vigilância sanitária e epidemiológica, a saúde do trabalhador, a fiscalização de alimentos e águas e a colaboração na proteção do meio ambiente, entre outras atribuições.</p>',
        nota: ['atencao', 'A prioridade do atendimento integral é para as atividades <b>preventivas</b>, sem prejuízo das assistenciais. Se a prova disser "prioridade às curativas", está errada.'] }
    ],
    'inss-1-3': [
      { h: 'Para quem necessitar', fig: 'inss-assist', leg: 'Os objetivos do art. 203.',
        txt: '<p>Pelo <b>art. 203</b>, a assistência social é prestada <b>a quem dela necessitar</b>, <b>independentemente de contribuição</b>. Diferente da saúde, ela <b>não</b> é para todos: só para os necessitados.</p><p>O objetivo mais cobrado é a garantia de <b>um salário mínimo de benefício mensal</b> à pessoa com deficiência e ao idoso que comprovem não ter meios de se manter, nem de ser mantidos pela família. É o <b>BPC</b>, pago pelo INSS, mas que é benefício <b>assistencial</b>, não previdenciário.</p>' },
      { h: 'Descentralizada', fig: 'inss-descentral', leg: 'Normas gerais em cima, execução embaixo.',
        txt: '<p>As ações de assistência social usam recursos do <b>orçamento da seguridade social</b> e de outras fontes, e seguem duas diretrizes (art. 204):</p><ul><li><b>descentralização político-administrativa</b>: coordenação e normas gerais na esfera <b>federal</b>; coordenação e execução dos programas nas esferas <b>estadual e municipal</b> e em <b>entidades beneficentes</b> e de assistência social;</li><li><b>participação da população</b>, por organizações representativas, na formulação das políticas e no controle das ações.</li></ul>',
        nota: ['atencao', 'Questão da CEBRASPE (INSS, 2022): "a assistência social deve ser organizada de forma centralizada". <b>Errado</b>: é descentralizada.'] }
    ],
    'inss-2-1': [
      { h: 'Regime geral, contributivo e obrigatório', fig: 'inss-prev', leg: 'O art. 201 e os eventos cobertos.',
        txt: '<p>A previdência é destinada aos <b>beneficiários</b>, que se dividem em <b>segurados</b> e <b>dependentes</b>. Pelo <b>art. 201</b>, ela é organizada como <b>regime geral</b>, de <b>caráter contributivo</b> e de <b>filiação obrigatória</b>.</p><p>Toda pessoa que exerce <b>atividade remunerada</b> é filiada obrigatoriamente ao Regime Geral (RGPS), a menos que a atividade a vincule a um <b>regime próprio</b>, como o dos servidores públicos efetivos.</p>' },
      { h: 'Equilíbrio financeiro e atuarial', fig: 'inss-equilibrio', leg: 'Um olha o ano; o outro, o futuro.',
        txt: '<p>A previdência deve observar critérios que preservem o equilíbrio:</p><ul><li><b>financeiro</b>: receitas e obrigações equivalentes em <b>cada exercício</b>;</li><li><b>atuarial</b>: equivalência, a valor presente, entre as receitas <b>estimadas</b> e as obrigações <b>projetadas</b> a <b>longo prazo</b>.</li></ul><p>Por isso não existe previdência gratuita: nem para a população rural carente, nem para ninguém. Quem não contribui pode ter saúde e, se necessitar, assistência, mas não previdência.</p>' }
    ],
    'inss-2-2': [
      { h: 'Os fins da previdência', fig: 'inss-fins', leg: 'Lei 8.212/91, art. 3º.',
        txt: '<p>A previdência assegura aos beneficiários <b>meios indispensáveis de manutenção</b> nos casos da figura. Suas diretrizes:</p><ul><li>universalidade de participação, <b>mediante contribuição</b>;</li><li>renda mensal dos benefícios que substituem o salário <b>nunca inferior ao salário mínimo</b>;</li><li>cálculo pelos salários de contribuição <b>corrigidos monetariamente</b>;</li><li><b>preservação do valor real</b> dos benefícios;</li><li>previdência complementar <b>facultativa</b>, com contribuição adicional.</li></ul>' },
      { h: 'Outras regras constitucionais', txt: '<ul><li>É <b>vedado</b> adotar requisitos diferenciados para aposentadoria, <b>salvo</b>, por lei complementar, para segurados <b>com deficiência</b> (com avaliação biopsicossocial) e para quem trabalha exposto a <b>agentes químicos, físicos e biológicos</b> prejudiciais, vedada a caracterização por categoria profissional.</li><li>São <b>vedados</b> a moratória e o parcelamento em prazo <b>superior a 60 meses</b> das contribuições da empresa sobre a folha e das contribuições dos segurados.</li><li>Só conta como tempo de contribuição a competência com contribuição <b>igual ou superior à mínima</b> mensal, assegurado o <b>agrupamento</b> de contribuições.</li><li>As receitas de estados, DF e municípios destinadas à seguridade ficam nos <b>próprios orçamentos</b>, não no da União.</li></ul>',
        nota: ['atencao', 'CEBRASPE (INSS, 2022): "a previdência protege em caso de desemprego <b>voluntário</b>". Errado: é <b>involuntário</b>.'] }
    ],
    'inss-2-3': [
      { h: 'O quadro das três áreas', fig: 'inss-quadro3', leg: 'Memorize esta tabela.',
        txt: '<p>Quase toda questão sobre o conceito se resolve com este quadro. A palavra decisiva é a <b>contribuição</b>: dentro da Seguridade, <b>só a previdência</b> é contributiva.</p><p>Exemplo de prova: uma empregada doméstica com deficiência e um empresário rico. <b>Os dois</b> podem e devem participar da previdência, porque exercem atividade remunerada. <b>Os dois</b> podem usar a saúde pública, que é para todos, e não "por causa da deficiência". Só a doméstica, se for necessitada, teria a assistência.</p>' },
      { h: 'Como a banca erra a frase por você', fig: 'inss-pegadinhas', leg: 'Palavras que pedem atenção.',
        txt: '<p>As questões de conceito costumam copiar o art. 194 e trocar um detalhe:</p><ul><li>"de iniciativa <b>exclusiva</b> dos Poderes Públicos";</li><li>"assegurar, <b>exclusivamente</b>, os direitos relativos à previdência e à assistência";</li><li>ações "<b>independentes e centralizadas</b>" em vez de <b>integradas</b>;</li><li>incluir <b>educação</b>, cultura ou "vida" entre as áreas.</li></ul><p>Na dúvida, volte ao texto: <b>conjunto integrado de ações</b>, de iniciativa dos <b>Poderes Públicos e da sociedade</b>, para <b>saúde, previdência e assistência social</b>.</p>' }
    ],
    'inss-3-1': [
      { h: 'Quem organiza', fig: 'inss-incisos', leg: 'Os sete objetivos do art. 194, parágrafo único.',
        txt: '<p>O parágrafo único do art. 194 diz que <b>compete ao Poder Público, nos termos da lei, organizar</b> a seguridade social com base em sete <b>objetivos</b>. As bancas também os chamam de <b>princípios</b>; trate os dois termos como sinônimos.</p><p>Repare: a iniciativa das ações é dos Poderes Públicos e da sociedade, mas a <b>organização</b> é <b>só do Poder Público</b>. Além desses sete, valem princípios gerais como solidariedade, legalidade e igualdade.</p>' },
      { h: 'Universalidade da cobertura e do atendimento', fig: 'inss-universal', leg: 'Dois princípios em um.',
        txt: '<p>O inciso I junta duas ideias:</p><ul><li><b>cobertura</b>: a proteção deve alcançar todos os <b>riscos sociais</b> que podem levar alguém à necessidade;</li><li><b>atendimento</b>: a Seguridade deve ser acessível a <b>todas as pessoas</b>, nacionais ou estrangeiras.</li></ul><p>Na saúde, vale sem ressalvas; na assistência, para todos os necessitados; na previdência, para todos <b>que contribuem</b>. E quem não exerce atividade remunerada? Para isso existe o <b>segurado facultativo</b>, que contribui por vontade própria.</p>' }
    ],
    'inss-3-2': [
      { h: 'Cidade e campo', fig: 'inss-urbano-rural', leg: 'Mesmos eventos, valores equivalentes.',
        txt: '<p>O inciso II trata da <b>uniformidade e equivalência dos benefícios e serviços às populações urbanas e rurais</b>.</p><ul><li><b>Uniformidade</b>: diante das mesmas contingências (maternidade, morte, velhice, doença…), a cobertura vale para urbanos e rurais.</li><li><b>Equivalência</b>: o valor dos benefícios e a qualidade dos serviços. Não precisam ser idênticos, mas pessoas na mesma condição não podem ser tratadas de forma diferente.</li></ul>' },
      { h: 'A pegadinha do "urbanas e rurais"', txt: '<p>Este é o <b>único</b> dos sete incisos que menciona as <b>populações urbanas e rurais</b>. As bancas gostam de colar essa expressão em outro princípio, por exemplo:</p><p class="mut">"Universalidade da cobertura e do atendimento <b>às populações urbanas e rurais</b>."</p><p>A frase parece certa, mas está <b>errada</b>: o inciso I não fala em urbanos e rurais. Se a expressão aparecer, ela tem de estar ligada a <b>uniformidade e equivalência</b>.</p>',
        nota: ['lembre', 'Uniformidade → <b>eventos</b>. Equivalência → <b>valor</b>. Os dois juntos → <b>urbanas e rurais</b>.'] }
    ],
    'inss-3-3': [
      { h: 'Escolher e distribuir', fig: 'inss-seletividade', leg: 'Recursos limitados, demandas ilimitadas.',
        txt: '<p>O inciso III trata da <b>seletividade e distributividade na prestação dos benefícios e serviços</b>.</p><ul><li><b>Seletividade</b>: o legislador delimita o <b>rol de prestações</b>. Como os recursos são limitados e as demandas não, ele escolhe as prestações de maior relevância para o bem-estar e a justiça social, conforme as possibilidades do sistema.</li><li><b>Distributividade</b>: direciona a proteção às pessoas com <b>maior necessidade</b>, diminuindo desigualdades e distribuindo melhor a renda.</li></ul>' },
      { h: 'Exemplos de distributividade', txt: '<p>Nem todos os segurados têm direito a todas as prestações. Há atendimento <b>prioritário</b> aos mais necessitados:</p><ul><li>a <b>assistência social</b>, só para quem necessita;</li><li>o <b>salário-família</b>, só para segurados de <b>baixa renda</b>;</li><li>o <b>auxílio-reclusão</b>, só para dependentes de segurados de <b>baixa renda</b>.</li></ul>',
        nota: ['pense', 'Se a previdência pagasse tudo a todos, sem escolher, o que aconteceria com o equilíbrio financeiro e atuarial visto na unidade anterior?'] }
    ],
    'inss-4-1': [
      { h: 'Nominal ou real?', fig: 'inss-nominal-real', leg: 'O mesmo R$ 3.000, duas garantias.',
        txt: '<p>O inciso IV garante a <b>irredutibilidade do valor dos benefícios</b>. Para o <b>STF</b>, ela protege o <b>valor nominal</b>: o número em reais não pode cair.</p><ul><li><b>Valor nominal</b>: o valor numérico, sem considerar a inflação.</li><li><b>Valor real</b>: o poder de compra, corrigido pela inflação.</li></ul><p>A preservação do <b>valor real</b> vem de outro dispositivo, o <b>art. 201, §4º</b>, e vale <b>só para os benefícios previdenciários</b>.</p>' },
      { h: 'A regra prática', fig: 'inss-regra-irred', leg: 'Leia a área que a questão cita.',
        txt: '<p>Se a questão fala genericamente da <b>Seguridade</b>, ou especificamente da <b>Saúde</b> ou da <b>Assistência</b>, a garantia é só do valor <b>nominal</b>. Se fala da <b>Previdência</b>, garante o <b>nominal e o real</b>.</p><p>Dois detalhes:</p><ul><li>a irredutibilidade fala de <b>benefícios</b>, não de <b>serviços</b> (só benefícios têm valor em dinheiro);</li><li>com <b>deflação</b> (índice negativo), o STJ admite aplicar o índice negativo, mas sempre preservando o valor nominal: o benefício nunca fica abaixo do que era.</li></ul>' }
    ],
    'inss-4-2': [
      { h: 'Quem pode mais, paga mais', fig: 'inss-aliquotas', leg: 'Progressividade e alíquotas maiores para bancos.',
        txt: '<p>O inciso V trata da <b>equidade na forma de participação no custeio</b>: tratar <b>igualmente os iguais e desigualmente os desiguais</b>, na medida de suas desigualdades.</p><p>A contribuição acompanha a <b>capacidade econômica</b>. Exemplos:</p><ul><li>alíquotas progressivas de <b>7,5%, 9%, 12% e 14%</b> para empregados, domésticos e avulsos, conforme a faixa de salário;</li><li><b>22,5%</b> sobre a folha para as instituições financeiras, contra 20% das empresas em geral;</li><li>tratamento <b>simplificado e favorecido</b> para micro e pequenas empresas.</li></ul>' },
      { h: 'Equidade × equivalência', txt: '<p>Cuidado para não confundir dois princípios parecidos no nome:</p><ul><li><b>Equidade</b> (inciso V) fala do <b>custeio</b>: quem paga e quanto paga.</li><li><b>Equivalência</b> (inciso II) fala dos <b>benefícios</b>: valores equivalentes entre urbanos e rurais.</li></ul>',
        nota: ['lembre', 'Equi<b>dade</b> → custeio (pagar). Equi<b>valência</b> → benefícios (receber), urbanos e rurais.'] }
    ],
    'inss-4-3': [
      { h: 'Várias fontes, mais segurança', fig: 'inss-fontes', leg: 'As contribuições do art. 195.',
        txt: '<p>O inciso VI quer a <b>diversidade da base de financiamento</b>: quanto mais fontes, mais seguro o sistema. Se uma arrecadar menos, as outras compensam.</p><p>O <b>art. 195</b> lista as contribuições sociais: do <b>empregador, da empresa e equiparados</b> (sobre a folha e demais rendimentos pagos a pessoas físicas, sobre a receita ou faturamento e sobre o lucro); do <b>trabalhador e demais segurados</b>; sobre a receita de <b>concursos de prognósticos</b>; e do <b>importador</b> de bens ou serviços.</p>' },
      { h: 'Novas fontes e rubricas separadas', txt: '<p>A União tem <b>competência residual</b> (art. 195, §4º): pode instituir <b>outras</b> contribuições para manter ou expandir a Seguridade, desde que:</p><ul><li>por <b>lei complementar</b>;</li><li><b>não cumulativas</b>;</li><li>com <b>fato gerador e base de cálculo</b> diferentes dos já previstos.</li></ul><p>A Constituição também exige identificar, em <b>rubricas contábeis específicas</b> para cada área, as receitas e despesas de saúde, previdência e assistência, <b>preservando o caráter contributivo</b> da previdência.</p>' }
    ],
    'inss-5-1': [
      { h: 'Quatro lados da mesa', fig: 'inss-quadripartite', leg: 'A gestão quadripartite e o CNPS.',
        txt: '<p>O inciso VII garante o <b>caráter democrático e descentralizado da administração</b>, mediante <b>gestão quadripartite</b>, com participação dos <b>trabalhadores</b>, dos <b>empregadores</b>, dos <b>aposentados</b> e do <b>Governo</b> nos <b>órgãos colegiados</b>.</p><p>A Seguridade deixa de ser administrada exclusivamente pelo Poder Público e passa a ter a gestão <b>compartilhada</b> com a sociedade civil.</p>' },
      { h: 'O exemplo do CNPS', txt: '<p>O <b>Conselho Nacional de Previdência Social (CNPS)</b> é um órgão superior de deliberação colegiada. Entre outras funções, estabelece diretrizes gerais e aprecia as decisões de políticas da Previdência.</p><ul><li><b>6</b> representantes do governo federal;</li><li><b>9</b> da sociedade civil: <b>3</b> dos aposentados e pensionistas, <b>3</b> dos trabalhadores em atividade e <b>3</b> dos empregadores.</li></ul>',
        nota: ['atencao', 'Gestão <b>quadripartite</b> são quatro grupos. Se a questão disser tripartite, ou deixar de fora os aposentados, está errada.'] }
    ],
    'inss-5-2': [
      { h: 'Ninguém contribui só para si', fig: 'inss-solidariedade', leg: 'Fundo comum × conta individual.',
        txt: '<p>A <b>solidariedade</b> vem do <b>art. 3º, I</b> da CF/88: construir uma sociedade livre, justa e <b>solidária</b>. Quem contribui não o faz só para si, mas para <b>toda a sociedade</b>.</p><p>Por isso o RGPS não é de <b>capitalização pura</b> (cada um com sua conta). Um segurado que sofre um <b>acidente</b> no primeiro dia de trabalho e fica permanentemente incapaz tem direito à aposentadoria por incapacidade permanente, mesmo sem contribuições acumuladas: em acidente de qualquer natureza, a lei dispensa a carência.</p>' },
      { h: 'Os 90 dias', fig: 'inss-noventena', leg: 'Anterioridade nonagesimal.',
        txt: '<p>As contribuições sociais para a Seguridade só podem ser exigidas depois de <b>90 dias</b> da publicação da lei que as instituiu ou modificou (aumentou), conforme o <b>art. 195, §6º</b>.</p><p>A elas <b>não</b> se aplica a anterioridade do exercício financeiro, aquela que obriga a esperar o ano seguinte para cobrar um tributo. Basta a <b>noventena</b>.</p>', nota: AVISO }
    ],
    'inss-5-3': [
      { h: 'O quadro de palavras-chave', fig: 'inss-tres-palavras', leg: 'Iniciativa, organização, gestão.',
        txt: '<p>Para fechar a aula, grave três perguntas e três respostas:</p><ul><li>De quem é a <b>iniciativa</b>? Dos <b>Poderes Públicos e da sociedade</b>.</li><li>Quem <b>organiza</b>? <b>Só o Poder Público</b>, nos termos da lei.</li><li>Como é a <b>gestão</b>? <b>Quadripartite</b>: trabalhadores, empregadores, aposentados e governo.</li></ul>' },
      { h: 'Os sete incisos de novo', fig: 'inss-incisos', leg: 'Releia em voz alta até decorar a ordem.',
        txt: '<p>O professor recomenda decorar a <b>literalidade</b> dos sete objetivos do art. 194, parágrafo único: as bancas trocam uma palavra para tornar a frase errada.</p><ul><li>"irredutibilidade do valor dos benefícios <b>e serviços</b>" → errado;</li><li>"universalidade… <b>às populações urbanas e rurais</b>" → errado;</li><li>"administração <b>centralizada</b>" → errado (é descentralizada);</li><li>"gestão <b>tripartite</b>" → errado (é quadripartite).</li></ul>',
        nota: ['lembre', 'A apostila traz ainda mais de 100 questões comentadas (pp. 77–185). Depois desta trilha, resolva-as para fixar.'] }
    ]
  });

  Object.assign(window.QEXTRA = window.QEXTRA || {}, {
    'inss-1-1': [
      { t: 'vf', p: 'Previdência Social, Educação e Assistência Social são partes da Seguridade Social.', c: false, e: 'A educação não integra a Seguridade.' },
      { t: 'lacuna', frase: 'A Seguridade Social compreende um conjunto ___ de ações.', o: ['integrado', 'centralizado', 'independente', 'exclusivo'], c: 0, e: 'Art. 194, caput.' }
    ],
    'inss-1-2': [
      { t: 'mc', p: 'Na assistência à saúde, a participação de capital estrangeiro é…', o: ['vedada, salvo nos casos previstos em lei', 'livre', 'obrigatória', 'permitida só em hospitais públicos'], c: 0, e: 'Art. 199, §3º.' },
      { t: 'vf', p: 'O atendimento integral do SUS prioriza as atividades preventivas.', c: true, e: 'Sem prejuízo dos serviços assistenciais.' }
    ],
    'inss-1-3': [
      { t: 'vf', p: 'A assistência social visa, entre outros objetivos, à proteção à maternidade, à infância e à pessoa com deficiência.', c: true, e: 'Art. 203, I e IV.' },
      { t: 'mc', p: 'O BPC (um salário mínimo ao idoso ou à pessoa com deficiência necessitados) é benefício…', o: ['assistencial', 'previdenciário', 'de saúde', 'trabalhista'], c: 0, e: 'É pago pelo INSS, mas pertence à assistência social.' }
    ],
    'inss-2-1': [
      { t: 'vf', p: 'Quem exerce atividade remunerada é filiado obrigatoriamente ao RGPS, salvo se vinculado a regime próprio.', c: true, e: 'É a filiação obrigatória.' },
      { t: 'mc', p: 'A pensão por morte é devida…', o: ['ao cônjuge ou companheiro e dependentes, de segurado homem ou mulher', 'só à viúva', 'só a filhos menores', 'a qualquer pessoa da família'], c: 0, e: 'Art. 201, V.' }
    ],
    'inss-2-2': [
      { t: 'vf', p: 'Só conta como tempo de contribuição a competência com contribuição igual ou superior à mínima mensal, assegurado o agrupamento.', c: true, e: 'Art. 195, §14.' },
      { t: 'mc', p: 'Qual NÃO é finalidade da previdência pelo art. 3º da Lei 8.212/91?', o: ['Desemprego voluntário', 'Idade avançada', 'Encargos de família', 'Reclusão'], c: 0, e: 'Só o desemprego involuntário.' }
    ],
    'inss-2-3': [
      { t: 'vf', p: 'Dentro da Seguridade Social, o caráter contributivo existe apenas na Previdência Social.', c: true, e: 'Saúde e assistência independem de contribuição.' },
      { t: 'mc', p: 'Um menino carente de 13 anos e um empresário de 21 anos podem usar…', o: ['a saúde pública, os dois', 'a assistência social, os dois', 'só o menino, a saúde', 'nenhuma das áreas'], c: 0, e: 'A saúde é para todos.' }
    ],
    'inss-3-1': [
      { t: 'mc', p: 'A universalidade do atendimento se refere…', o: ['às pessoas', 'aos riscos', 'aos valores', 'às fontes'], c: 0, e: 'Cobertura = riscos; atendimento = pessoas.' },
      { t: 'vf', p: 'Compete ao Poder Público organizar a Seguridade Social nos termos da lei.', c: true, e: 'Art. 194, parágrafo único.' }
    ],
    'inss-3-2': [
      { t: 'vf', p: 'A equivalência exige que os benefícios urbanos e rurais tenham sempre valores idênticos.', c: false, e: 'Equivalentes, não idênticos.' },
      { t: 'mc', p: 'Em qual inciso do art. 194 estão as populações urbanas e rurais?', o: ['II', 'I', 'III', 'VII'], c: 0, e: 'Uniformidade e equivalência.' }
    ],
    'inss-3-3': [
      { t: 'vf', p: 'A assistência social, concedida só a quem necessitar, é exemplo de distributividade.', c: true, e: 'Proteção direcionada aos mais necessitados.' },
      { t: 'lacuna', frase: 'Pela ___, o legislador delimita o rol de prestações da Seguridade.', o: ['seletividade', 'universalidade', 'solidariedade', 'equidade'], c: 0, e: 'Inciso III.' }
    ],
    'inss-4-1': [
      { t: 'vf', p: 'O valor real dos benefícios previdenciários é garantido pelo art. 201, §4º da CF/88.', c: true, e: 'Não pelo art. 194, IV.' },
      { t: 'mc', p: 'Um benefício assistencial de R$ 3.000 foi para R$ 2.999,99. O que aconteceu?', o: ['Violou a irredutibilidade', 'Nada: só o valor real importa', 'Foi um reajuste legal', 'Aplicou-se a equidade'], c: 0, e: 'Caiu abaixo do valor nominal.' }
    ],
    'inss-4-2': [
      { t: 'mc', p: 'Equidade se refere ao custeio; equivalência se refere…', o: ['aos benefícios de urbanos e rurais', 'às fontes de receita', 'à gestão', 'aos 90 dias'], c: 0, e: 'Não confunda os dois.' },
      { t: 'vf', p: 'O tratamento favorecido às microempresas decorre do princípio da equidade no custeio.', c: true, e: 'Menor capacidade, contribuição menor.' }
    ],
    'inss-4-3': [
      { t: 'vf', p: 'Novas contribuições residuais podem ser cumulativas.', c: false, e: 'Devem ser não cumulativas.' },
      { t: 'mc', p: 'Qual contribuição está no art. 195?', o: ['Do importador de bens ou serviços do exterior', 'Do turista estrangeiro', 'Dos aposentados sobre a herança', 'Das igrejas sobre doações'], c: 0, e: 'Art. 195, IV.' }
    ],
    'inss-5-1': [
      { t: 'vf', p: 'No CNPS, a sociedade civil tem 9 representantes.', c: true, e: '3 aposentados e pensionistas, 3 trabalhadores e 3 empregadores.' },
      { t: 'mc', p: 'A gestão quadripartite se dá…', o: ['nos órgãos colegiados', 'nas agências do INSS', 'no Congresso', 'nos sindicatos'], c: 0, e: 'Art. 194, parágrafo único, VII.' }
    ],
    'inss-5-2': [
      { t: 'lacuna', frase: 'A cobrança de contribuição social criada por lei exige o prazo de ___ dias.', o: ['90', '30', '180', '365'], c: 0, e: 'Art. 195, §6º.' },
      { t: 'vf', p: 'A solidariedade permite que um segurado acidentado no primeiro dia de trabalho receba benefício por incapacidade.', c: true, e: 'Em acidente de qualquer natureza não se exige carência.' }
    ],
    'inss-5-3': [
      { t: 'vf', p: 'A gestão da Seguridade Social é tripartite: trabalhadores, empregadores e governo.', c: false, e: 'É quadripartite: faltaram os aposentados.' },
      { t: 'mc', p: 'Qual inciso fala da diversidade da base de financiamento?', o: ['VI', 'V', 'IV', 'II'], c: 0, e: 'V é a equidade; VII a gestão.' }
    ]
  });

  Object.assign(window.CHECAGENS = window.CHECAGENS || {}, {
    'inss-1-1': { apos: 0, p: 'A Seguridade Social é…', o: ['o gênero', 'uma espécie'], c: 0, e: 'Saúde, previdência e assistência são as espécies.' },
    'inss-1-2': { apos: 0, p: 'A saúde pública exige contribuição?', o: ['não', 'sim'], c: 0, e: 'É direito de todos.' },
    'inss-1-3': { apos: 0, p: 'A assistência social é para…', o: ['quem necessitar', 'todos'], c: 0, e: 'Universal é a saúde.' },
    'inss-2-1': { apos: 0, p: 'A previdência é…', o: ['contributiva', 'gratuita'], c: 0, e: 'E de filiação obrigatória.' },
    'inss-2-2': { apos: 0, p: 'O desemprego protegido é o…', o: ['involuntário', 'voluntário'], c: 0, e: 'Lei 8.212/91, art. 3º.' },
    'inss-2-3': { apos: 0, p: 'Quantas áreas da Seguridade são contributivas?', o: ['uma', 'duas'], c: 0, e: 'Só a previdência.' },
    'inss-3-1': { apos: 0, p: 'Quem organiza a Seguridade?', o: ['o Poder Público', 'o Poder Público e a sociedade'], c: 0, e: 'A iniciativa é que é dos dois.' },
    'inss-3-2': { apos: 0, p: 'Uniformidade trata dos…', o: ['eventos cobertos', 'valores pagos'], c: 0, e: 'Valor é equivalência.' },
    'inss-3-3': { apos: 0, p: 'Escolher o rol de prestações é…', o: ['seletividade', 'distributividade'], c: 0, e: 'Distributividade prioriza os mais necessitados.' },
    'inss-4-1': { apos: 0, p: 'Pelo STF, o art. 194, IV protege o valor…', o: ['nominal', 'real'], c: 0, e: 'O real é do art. 201, §4º.' },
    'inss-4-2': { apos: 0, p: 'Pela equidade, quem tem mais capacidade…', o: ['contribui mais', 'contribui igual'], c: 0, e: 'Alíquotas progressivas.' },
    'inss-4-3': { apos: 0, p: 'Contribuição residual exige…', o: ['lei complementar', 'lei ordinária'], c: 0, e: 'Art. 195, §4º.' },
    'inss-5-1': { apos: 0, p: 'Gestão quadripartite inclui os…', o: ['aposentados', 'estudantes'], c: 0, e: 'Trabalhadores, empregadores, aposentados e governo.' },
    'inss-5-2': { apos: 0, p: 'O RGPS é um regime de…', o: ['solidariedade', 'capitalização pura'], c: 0, e: 'Contribui-se para todos.' },
    'inss-5-3': { apos: 0, p: 'A gestão é…', o: ['quadripartite', 'tripartite'], c: 0, e: 'Quatro grupos.' }
  });

  Object.assign(window.JOGOS = window.JOGOS || {}, {
    'inss-1-1': { t: 'grupos', p: 'Faz parte da Seguridade Social?', grupos: ['Faz parte', 'Não faz parte'], itens: [
      ['Saúde', 0], ['Educação', 1], ['Previdência Social', 0], ['Cultura', 1], ['Assistência Social', 0], ['Desporto', 1], ['"Vida"', 1, 'Pegadinha de questão inédita: não está no art. 194.']] },
    'inss-1-2': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'A saúde é direito dos contribuintes e dever do Estado', e: 5, c: 'todos', x: 'Art. 196: direito de todos.' },
      { f: 'O SUS prioriza as atividades curativas', e: 5, c: 'preventivas', x: 'Atendimento integral com prioridade às preventivas.' },
      { f: 'As instituições privadas participam do SUS de forma exclusiva', e: 8, c: 'complementar', x: 'Art. 199, §1º.' }] },
    'inss-1-3': { t: 'grupos', p: 'Saúde ou Assistência Social?', grupos: ['Saúde', 'Assistência Social'], itens: [
      ['Direito de todos', 0], ['A quem necessitar', 1], ['SUS', 0], ['BPC de um salário mínimo', 1], ['Vigilância sanitária', 0], ['Amparo a crianças carentes', 1], ['Atende o empresário rico', 0], ['Integração ao mercado de trabalho', 1]] },
    'inss-2-1': { t: 'grupos', p: 'É característica da Previdência Social?', grupos: ['Sim', 'Não'], itens: [
      ['Caráter contributivo', 0], ['Gratuita para carentes', 1], ['Filiação obrigatória', 0], ['Atende todos, sem contribuição', 1], ['Equilíbrio financeiro e atuarial', 0], ['Regime geral', 0], ['Filiação facultativa para quem trabalha', 1]] },
    'inss-2-2': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'A previdência protege o desemprego voluntário', e: 5, c: 'involuntário', x: 'Lei 8.212/91, art. 3º.' },
      { f: 'A previdência complementar é obrigatória', e: 4, c: 'facultativa', x: 'Custeada por contribuição adicional.' },
      { f: 'O parcelamento pode passar de 120 meses', e: 5, c: '60', x: 'Acima de 60 meses é vedado.' }] },
    'inss-2-3': { t: 'grupos', p: 'Qual área?', grupos: ['Saúde', 'Assistência', 'Previdência'], itens: [
      ['Direito de todos', 0], ['A quem necessitar', 1], ['Contributiva', 2], ['Segurados e dependentes', 2], ['Sem contribuição, só para necessitados', 1], ['Sem contribuição, para qualquer pessoa', 0], ['Filiação obrigatória', 2], ['BPC', 1]] },
    'inss-3-1': { t: 'grupos', p: 'Universalidade da cobertura ou do atendimento?', grupos: ['Cobertura (riscos)', 'Atendimento (pessoas)'], itens: [
      ['Maternidade', 0], ['Estrangeiros', 1], ['Velhice', 0], ['Nacionais', 1], ['Invalidez', 0], ['Segurado facultativo', 1], ['Morte', 0], ['Reclusão', 0]] },
    'inss-3-2': { t: 'erro', p: 'Ache a palavra fora do lugar', frases: [
      { f: 'O princípio da universalidade cita as populações urbanas e rurais', e: 3, c: 'uniformidade', x: '"Urbanas e rurais" só aparece no inciso II: uniformidade e equivalência.' },
      { f: 'Uniformidade refere-se ao valor dos benefícios', e: 3, c: 'eventos cobertos', x: 'Valor é equivalência.' },
      { f: 'Equivalência exige valores sempre idênticos', e: 4, c: 'equivalentes', x: 'Equivalentes, não idênticos.' }] },
    'inss-3-3': { t: 'grupos', p: 'Seletividade ou distributividade?', grupos: ['Seletividade', 'Distributividade'], itens: [
      ['Escolher o rol de prestações', 0], ['Salário-família só para baixa renda', 1], ['Recursos limitados, demandas ilimitadas', 0], ['Prioridade aos mais necessitados', 1], ['Definir na lei onde aplicar recursos', 0], ['Auxílio-reclusão para baixa renda', 1], ['Reduzir desigualdades', 1]] },
    'inss-4-1': { t: 'grupos', p: 'Que valor é garantido?', grupos: ['Só nominal', 'Nominal e real'], itens: [
      ['Benefícios da Seguridade (genérico)', 0], ['Aposentadoria do RGPS', 1], ['Benefício assistencial', 0], ['Pensão por morte', 1], ['Saúde', 0], ['Auxílio por incapacidade temporária', 1]] },
    'inss-4-2': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'Pela equidade, quem tem menor capacidade contribui com mais', e: 4, c: 'maior', x: 'Quem pode mais, paga mais.' },
      { f: 'As alíquotas do empregado vão de 7,5% a 20%', e: 8, c: '14%', x: '7,5%, 9%, 12% e 14%.' },
      { f: 'Equidade trata dos benefícios de urbanos e rurais', e: 3, c: 'custeio', x: 'Benefícios urbanos e rurais é a equivalência.' }] },
    'inss-4-3': { t: 'grupos', p: 'É fonte de custeio do art. 195?', grupos: ['Sim', 'Não'], itens: [
      ['Folha de salários das empresas', 0], ['Imposto de renda da pessoa física', 1], ['Concursos de prognósticos', 0], ['IPVA', 1], ['Importador de bens ou serviços', 0], ['Lucro das empresas', 0], ['Contribuição dos segurados', 0], ['IPTU', 1]] },
    'inss-5-1': { t: 'memoria', p: 'Junte cada parte do CNPS ao número', pares: [['Governo federal', '6 membros'], ['Sociedade civil', '9 membros'], ['Empregadores', '3 membros'], ['Total do conselho', '15 membros']] },
    'inss-5-2': { t: 'erro', p: 'Ache a palavra errada', frases: [
      { f: 'O RGPS é um regime de capitalização individual', e: 6, c: 'solidariedade', x: 'Quem contribui o faz para todos.' },
      { f: 'A contribuição social pode ser cobrada 30 dias após a lei', e: 6, c: '90', x: 'Anterioridade nonagesimal.' },
      { f: 'Aplica-se a anterioridade do exercício financeiro', e: 0, c: 'Não se aplica', x: 'Só a noventena.' }] },
    'inss-5-3': { t: 'memoria', p: 'Junte o inciso do art. 194 ao princípio', pares: [['Inciso I', 'Universalidade'], ['Inciso III', 'Seletividade e distributividade'], ['Inciso IV', 'Irredutibilidade'], ['Inciso VII', 'Gestão quadripartite']] }
  });
})();
