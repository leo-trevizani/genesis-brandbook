/* Genesis Consulting — Brandbook site
   Zero build, zero dependencies. All paths relative so it works at any
   GitHub Pages subpath (user.github.io/repo/) or a custom domain. */
(function () {
  'use strict';

  /* Cores que coincidem com a superfície do card e por isso precisam de uma
     borda inferior no chip — senão a amostra desaparece contra o próprio card. */
  var CHIP_OUTLINE_DARK = ['#242824', '#030903', '#000000'];
  var CHIP_OUTLINE_LIGHT = ['#ffffff'];

  /* Versão dos assets: herdada do ?v= da própria tag <script>. */
  var VER = (document.currentScript && document.currentScript.src.split('?v=')[1]) || '';
  var QV = VER ? '?v=' + VER : '';

  /* ===================== links das práticas ============================ */
  var UTM = '?utm_source=brandbook_Genesis';
  var PRACTICE_URLS = {
    'AI & Data':         'https://br.genesisconsulting.com/ai-data/',
    'Digital Solutions': 'https://br.genesisconsulting.com/digital-solutions/',
    'Cloud Computing':   'https://br.genesisconsulting.com/cloud-computing/',
    'SAP':               'https://br.genesisconsulting.com/sap/',
    'SAP Concur':        'https://br.genesisconsulting.com/sap-concur/',
    'Business Agility':  'https://br.genesisconsulting.com/business-agility/'
  };

  /* ============================== i18n ================================= */
  var I18N = {
    pt: {
      skip:'Ir para o conteúdo', themeDark:'Escuro', themeLight:'Claro',
      navBrand:'A marca', navVoice:'Voz da marca', navLogo:'Logo', navColor:'Cores', navPair:'Botões',
      navType:'Tipografia', navIcons:'Ícones', navSpace:'Espaçamento', navShape:'Formas',
      navA11y:'Acessibilidade', navAI:'Marcadores de IA', navImage:'Imagem', navApps:'Aplicações', navDown:'Downloads',
      heroKicker:'Manual de identidade visual · v.12/2026',
      heroA:'Movidos por valor.', heroB:'Focados em performance.',
      heroLede:'Tudo que você precisa para aplicar a marca Genesis Consulting — pronto para copiar e baixar. Clique em qualquer cor, token ou ícone para copiar.',
      heroBtn1:'Baixar os assets', heroBtn2:'Ver as cores',
      brandT:'A marca',
      brandI:'A Genesis Consulting entrega valor imediato: mais do que implementar soluções, oferecemos consultoria em TI voltada a resolver os desafios críticos do negócio. Esta identidade é dark-first — a superfície quase-preta domina e o verde aparece como pontuação funcional, nunca como área.',
      voiceT:'Voz da marca',
      voiceI:'Tom técnico, medido e orientado a resultado. A marca fala com clareza sobre problemas críticos de negócio — sem jargão vazio nem informalidade excessiva.',
      voiceKwT:'Palavras-chave e essência',
      voiceKeywords:['Técnica','Medida','Direta','Confiável','Orientada a valor'],
      voiceQuotes:[
        '“Movidos por valor. Focados em performance.”',
        '“Mais do que implementar soluções, resolvemos os desafios críticos do negócio.”'
      ],
      voiceCtaT:'Cânone de CTAs aprovados',
      voiceCtas:['Fale com um especialista','Conheça nossas soluções','Agende uma conversa','Saiba mais'],
      voiceDoT:'Usar',
      voiceDo:[
        'Frases objetivas, em português do Brasil, ligadas a resultado concreto de negócio.',
        'Chamadas formais no padrão aprovado: “Fale com um especialista”.',
        'Dados acompanhados de rótulo explícito e fonte verificável.'
      ],
      voiceDontT:'Evitar',
      voiceDont:[
        'Nunca usar “Fale com a gente” — o guia descarta “a gente”.',
        'Jargões vagos, hipérboles ou promessas sem evidência mensurável.',
        'Usar tom de consumo leve ou informalidade que contradiga o rigor técnico.'
      ],
      voiceSepT:'Separação editorial de conteúdo',
      voiceTypes:[
        ['Fato','Informação comprovada da marca, de tokens ou de auditoria — ex.: 6,21:1 em #46a239 sobre #030903.'],
        ['Observação','Leitura de comportamento visual ou técnico — ex.: sob protanopia, três séries não adjacentes se aproximam.'],
        ['Orientação','Decisão prescritiva para quem aplica a marca — ex.: nunca fixe text/on-brand em branco.']
      ],
      logoT:'Logo',
      logoI:'Alterne o palco entre escuro e claro em cada card para conferir as versões branca e colorida. Clique em qualquer palco ou diagrama para ampliar.',
      stageLabel:'Palco', stageDark:'Escuro', stageLight:'Claro', zoomHint:'Ampliar ↗',
      dlSvgWhite:'SVG branco', dlSvgColor:'SVG colorido', dlPngWhite:'PNG branco', dlPngColor:'PNG colorido',
      colorWarnDark:'Sobre fundo escuro, use sempre a versão branca — a colorida mede 1,95:1.',
      logoClearT:'Área de proteção',
      logoClearN:'X corresponde à altura do símbolo. Use 1X de margem livre em todas as direções; 0,5X é tolerado apenas em layouts móveis densos.',
      csMainT:'Lockup principal · 1X', csMainS:'Margem padrão em todas as direções',
      csMonoT:'Monograma · 1X', csMonoS:'Aplicação isolada e avatares',
      csCompactT:'Mobile denso · 0,5X', csCompactS:'Tolerância excepcional em barra compacta',
      logoRedT:'Escala de redução',
      logoRedN:'Demonstração com os arquivos SVG originais em larguras reais de tela. Para impressão, a redução mínima permanece a confirmar em prova.',
      redPrintNote:'Impressão: a confirmar em prova gráfica (cm / mm).',
      redMinTag:'mín. digital',
      logoMisT:'Usos incorretos',
      logoMisN:'Exemplos aplicados via CSS diretamente sobre o arquivo original do logo. Nunca publique nenhuma destas variações.',
      misuseItems:[
        ['01','Distorcer proporção','Nunca estique ou comprima o logo em um único eixo.','mis-distort',false],
        ['02','Inclinar (itálico falso)','Não aplique skew ou inclinação artificial no wordmark.','mis-skew',false],
        ['03','Rotacionar','O logo deve permanecer sempre nivelado na horizontal.','mis-rotate',false],
        ['04','Sombra ou brilho','Não adicione drop-shadow, glow nem contorno ao redor da marca.','mis-shadow',false],
        ['05','Cor fora da paleta','Nunca recolorir fora dos temas branco, colorido ou preto monocromático.','mis-recolor',false],
        ['06','Colorido sobre escuro','A versão colorida sobre fundo escuro mede 1,95:1 e perde legibilidade.','',true]
      ],
      logoR1T:'Área de respiro', logoR1:'1X — a altura do símbolo. Nenhum elemento invade essa zona. 0,5X é tolerado apenas em layout móvel denso.',
      logoR2T:'Redução mínima', logoR2:'32px para o lockup horizontal · 64px para o vertical (Slogan) · 16px para o monograma isolado · Impressão: a confirmar em prova.',
      logoR3T:'Nunca', logoR3:'Distorcer, rotacionar, recolorir fora dos temas, aplicar sombra ou contorno, nem usar a versão colorida sobre superfície escura — mede 1,95:1 e desaparece.',
      colorT:'Cores',
      colorI:'Clique na amostra para copiar o HEX ou use os atalhos abaixo de cada card para copiar RGB, Pantone ou token CSS. Todo neutro carrega subtom verde — não existe cinza puro neste sistema.',
      colorBrand:'Marca', colorNeutral:'Neutros', colorStatus:'Status', colorViz:'Rampa de dados',
      vizDark:'Tema escuro · data-viz', vizLight:'Tema claro · data-viz',
      colorStatusN:'Cada status é um par: um valor para o tema escuro, outro para o claro. Status nunca é comunicado só por cor — sempre acompanha ícone ou palavra.',
      colorVizN:'Limitação conhecida: sob protanopia três séries não adjacentes se aproximam. Toda legenda nomeia a série COM o valor — o rótulo é o que carrega o sentido, não a cor.',
      copyRgb:'RGB', copyPantone:'Pantone', copyToken:'CSS', copiedFmt:'Copiado',
      devSummary:'Para desenvolvedores',
      pairT:'Botões',
      pairI:'A decisão que organiza todo o sistema: o verde de marca não é uma cor, são duas. Nenhum verde único passa em contraste nas duas superfícies.',
      pairDark:'Tema escuro', pairLight:'Tema claro', passAA:'PASSA AA', ctaCanon:'Fale com um especialista',
      pairErrT:'O erro mais comum do sistema',
      pairErr:'Rótulo branco sobre #46a239 mede 2,87:1 e reprova. A polaridade de text/on-brand INVERTE entre temas — nunca a fixe em branco.',
      typeT:'Tipografia',
      typeI:'Plus Jakarta Sans carrega títulos, subtítulos, corpo, botões e rótulos de formulário (pesos 400, 500, 600 e 700). Space Mono é reservada para sobrelinhas de seção (heading-6 / label-tag) em caixa alta a 14px com tracking +0.2em e metadados técnicos — nunca para parágrafos ou títulos principais. Sukhumvit Set aparece apenas como vetor no wordmark do logo, nunca em CSS ou texto vivo.',
      typeOddT:'Governança tipográfica e regra do Space Mono',
      typeOdd:'heading-6 / label-tag usa Space Mono a 14px em caixa alta com tracking +0.2em e entrelinha de 30px — em colunas estreitas de tabela, troque para body-sm 600 em Plus Jakarta Sans. Sukhumvit Set é exclusivamente vetor no wordmark do logo: nunca carregue ou referencie em CSS ou tokens.',
      iconT:'Ícones',
      iconI:'106 ícones Phosphor peso Light, no grid de 24px do design system — 52 do núcleo original e 54 acrescentados para pessoas, negócio, marketing, produto e utilidades. Clique para copiar o SVG; o botão baixa o arquivo. Todos usam currentColor — assumem a cor do contexto onde você colar.',
      iconSearch:'Buscar ícone…', iconZip:'Baixar todos (.zip)', iconAll:'todos', copiedShort:'✓ copiado',
      spaceT:'Espaçamento e grid',
      spaceI:'Base 4px. A escala dobra até 64 e depois vira irregular — essa cauda é ritmo de seção, não espaçamento de componente. Nunca use 3xl dentro de um card.',
      shapeT:'Formas e raios',
      shapeI:'Cantos modestos. Botões usam 8px, não pílula — só badge, tag, avatar e spinner são totalmente redondos. Cantos modestos comunicam precisão técnica; a pílula comunica leveza de consumo.',
      a11yT:'Acessibilidade',
      a11yI:'WCAG 2.1 AA em toda superfície, web e e-mail. Não é um checklist posterior — é a restrição que definiu a paleta. 196 pares auditados, zero reprovações no sistema construído.',
      a11yExT:'Três exceções documentadas',
      a11yEx:'Accent Neon como texto claro (bloqueado por escopo de token) · border/subtle como hairline decorativo · text/disabled sob a isenção WCAG 1.4.3 para controles inativos.',
      aiT:'Marcadores de IA',
      aiI:'A assinatura de governança da marca. Toda peça tocada por IA declara essa procedência — visivelmente, e nunca só por cor. A palavra é obrigatória: é o que torna o marcador legível para quem não distingue as cores, e o que o torna auditável.',
      imgT:'Imagem e grafismos',
      imgI:'Diretrizes visuais extraídas do DESIGN.md. Fotografia corporativa-documental com tratamento frio e desaturado para que o verde de marca seja o único elemento saturado na composição.',
      imgDocT:'Fotografia documental e enquadramento',
      imgDocP1:'Equipes reais e ambientes de trabalho reais, com tratamento frio e desaturado. Containers usam raio de 16px (radius-card) sem sombras no tema escuro.',
      imgDocP2:'Texto alternativo obrigatório descrevendo a cena e a função comunicada — nunca use as palavras “imagem”, “foto” ou “banner”.',
      imgPending:'○ Pendente · Banco oficial de fotos ainda não enviado.',
      imgNoT:'Proibições visuais',
      imgNoP1:'Sem ilustração genérica de banco de imagens, sem renders 3D e sem malhas de gradiente. O motivo abstrato recorrente é a rede — nós e conexões em linha fina monocromática.',
      imgNoP2:'O scrim #030903 não inverte entre temas: mantém a mesma cor e opacidade (40% a 60%) tanto no escuro quanto no claro.',
      imgScrimT:'Esquema de scrim #030903 (40% – 60%) sobre motivo de rede',
      imgScrimSub:'Clique em qualquer quadro para ampliar. O motif acima representa apenas a estrutura geométrica documentada no DESIGN.md.',
      scrim40Label:'Scrim sutil · 40%', scrim60Label:'Scrim padrão · 60%',
      scrimSampleTitle:'Texto em Mist (#edf3ed) sobre #030903',
      scrimCap40:'opacity: 0.40 · --opacity-scrim-subtle',
      scrimCap60:'opacity: 0.60 · --opacity-scrim-default',
      imgWallT:'Mural de logos de clientes',
      imgWallP:'Logos de clientes aparecem sempre monocromáticos em grade uniforme — nunca em suas cores nativas — para que o conjunto funcione como textura única.',
      imgWallPending:'○ Pendente · Logos aprovados para o mural ainda não enviados.',
      imgWallSlot:'Logo mono',
      appsT:'Aplicações',
      appsI:'Esquemas técnicos das superfícies com restrições próprias: e-mail HTML travado no tema claro e canvases sociais com guias de área segura.',
      emailTitle:'E-mail HTML (travado no tema claro)',
      emailSpec:'600px máx. · radius-none (0px) · #1b4a14 · tabelas · sem web fonts',
      emailIntro:'O único componente travado no tema claro, porque o suporte a dark mode em Outlook, Gmail e Apple Mail é inconsistente. Use padding (nunca margin), empilhamento em linhas de tabela, sem flex/grid/custom properties e fontes de fallback do sistema.',
      emailRowHeader:'Cabeçalho · #ffffff · logo colorido',
      emailRowHero:'Hero · empilhamento simples (table row)',
      emailHeroH:'Soluções de TI orientadas a valor real',
      emailHeroP:'Exemplo estrutural com #1b4a14 (9,16:1 no claro). Usar #46a239 aqui reprovaria em contraste (2,87:1).',
      emailRowCols:'Duas colunas · 100% em mobile',
      emailCol1T:'Governança', emailCol1P:'Rótulos e status claros sem depender apenas de cor.',
      emailCol2T:'Compatibilidade', emailCol2P:'border-radius: 0 na raiz porque o Outlook ignora cantos em tabelas.',
      emailRowCta:'CTA · #1b4a14 + #edf3ed',
      emailRowFoot:'Rodapé · fonte fallback sans-serif',
      emailFootP:'Genesis Consulting · administrativo@genesisconsulting.com',
      socialTitle:'Frames sociais com áreas seguras',
      socialSpec:'Proporções 1:1 · 9:16 · 16:9',
      socialIntro:'Canvases de exportação (não são superfícies de UI). As linhas tracejadas indicam a área livre de interface das plataformas e devem ser ocultadas antes da exportação.',
      safeOn:'Ocultar áreas seguras', safeOff:'Mostrar áreas seguras', safeLabel:'Área segura',
      socialPending:'○ Pendente · Peças aplicadas finais e mockups ainda não enviados.',
      social11:'Feed quadrado · 1080×1080', social916:'Stories / Reels · 1080×1920', social169:'Banner / Vídeo · 1920×1080',
      socialKicker:'Consultoria em TI',
      socialHeadline:'Movidos por valor. Focados em performance.',
      downT:'Downloads e inventário',
      downI:'Tudo empacotado para download direto, seguido pelo inventário completo de ativos — incluindo pendências e materiais de circulação interna.',
      invT:'Inventário de arquivos',
      invN:'Todo item da entrega está listado abaixo com formato, localização relativa, seção correspondente no guia e situação atual.',
      thItem:'Item', thFormat:'Formato', thLocation:'Localização', thSection:'Seção', thStatus:'Status',
      statusReady:'Disponível', statusPending:'Pendente', statusConfirm:'A confirmar',
      footA:'Genesis Consulting · Manual de Identidade Visual v.12/2026',
      footB:'Em caso de dúvidas sobre a aplicação da identidade, procure o time de Marketing Institucional ou mande um e-mail para administrativo@genesisconsulting.com.',
      copied:'Copiado', copiedSvg:'SVG copiado', copyFail:'Não foi possível copiar — selecione manualmente',
      thToken:'Token', thSize:'Tam.', thLh:'Entrelinha', thLs:'Tracking', thWeight:'Peso',
      thDark:'Escuro', thLight:'Claro', thPair:'Par de contraste', thSample:'Amostra', thRatio:'Razão', thProp:'Propriedade', thValue:'Valor',
      noIcons:'Nenhum ícone encontrado.',
      dlLogos:'Logos', dlLogosD:'6 SVG + 6 PNG — Principal, Slogan e Monograma em colorido e branco.',
      dlIcons:'Ícones', dlIconsD:'106 SVG com currentColor, nomeados como no design system.',
      dlTokens:'Tokens CSS', dlTokensD:'Custom properties dos dois temas, geradas do tokens.json.',
      dlJson:'tokens.json', dlJsonD:'A fonte de verdade do design system, com IDs reais do Figma.',
      dlPdf:'Manual (PDF)', dlPdfD:'30 páginas — o manual completo para enviar a stakeholders.',
      dlDesign:'DESIGN.md', dlDesignD:'A referência de estilo em markdown pronta para usar num agente de IA.',
      secPractices:['AI & Data','Digital Solutions','Cloud Computing','SAP','SAP Concur','Business Agility'],
      newTab:'abre em nova aba',
      markers:['Sugerido por IA','Adaptado por IA','Revisado por IA','Autoria humana'],
      gridRows:[['Largura máx. de conteúdo','1200px'],['Gutter de página','40px'],['Colunas','12'],['Gap de grid','24px'],['Sidebar','280px'],['Modal máx.','560px'],['Breakpoints','320 · 800 · 1280'],['Alturas de controle','32 · 40 · 48px'],['Tamanhos de ícone','16 · 24 · 32px']],
      inventory:[
        ['Logos — Principal, Slogan e Monograma','SVG + PNG (branco e colorido)','assets/logo/ · genesis-logos.zip','#logo','Logo','ready'],
        ['Biblioteca de 106 ícones Phosphor Light','SVG (currentColor)','assets/icons/ · genesis-icons.zip','#icones','Ícones','ready'],
        ['Tokens CSS (escuro e claro)','CSS custom properties','assets/downloads/genesis-tokens.css','#cores','Cores','ready'],
        ['Fonte de verdade dos tokens','JSON (tokens.json)','assets/data/tokens.json','#cores','Cores','ready'],
        ['Manual completo (30 páginas)','PDF (1,2 MB)','assets/downloads/genesis-miv.pdf','#downloads','Downloads','ready'],
        ['Especificação DESIGN.md','Markdown (36 KB)','assets/downloads/genesis-design.md','#downloads','Downloads','ready'],
        ['Fonte Plus Jakarta Sans (variável)','TTF (170 KB)','assets/fonts/PlusJakartaSans-VariableFont_wght.ttf','#tipografia','Tipografia','ready'],
        ['Licença tipográfica (SIL OFL)','TXT (4,4 KB)','assets/fonts/OFL-PlusJakartaSans.txt','#tipografia','Tipografia','ready'],
        ['Fonte Space Mono','Google Fonts (fallback system mono)','index.html → fonts.googleapis.com','#tipografia','Tipografia','confirm'],
        ['Prova de redução mínima em impressão','PDF / prova física','Não enviado — definir em gráfica','#logo','Logo','confirm'],
        ['Apresentação editável (PPTX)','PPTX','Uso interno — não incluído no pacote','#downloads','Downloads','pending'],
        ['Fotografia institucional oficial','JPG / PNG / WebP','A enviar pelo Marketing Institucional','#imagem','Imagem','pending'],
        ['Logos de clientes (mural monocromático)','SVG / PNG mono','A enviar com autorização de uso','#imagem','Imagem','pending'],
        ['Peças aplicadas e mockups finais','Figma / PNG / HTML','A enviar após fechamento das peças','#aplicacoes','Aplicações','pending']
      ]
    },
    en: {
      skip:'Skip to content', themeDark:'Dark', themeLight:'Light',
      navBrand:'The brand', navVoice:'Brand voice', navLogo:'Logo', navColor:'Colour', navPair:'Buttons',
      navType:'Typography', navIcons:'Icons', navSpace:'Spacing', navShape:'Shape',
      navA11y:'Accessibility', navAI:'AI markers', navImage:'Imagery', navApps:'Applications', navDown:'Downloads',
      heroKicker:'Visual identity guidelines · v.12/2026',
      heroA:'Value driven.', heroB:'Performance focused.',
      heroLede:'Everything you need to apply the Genesis Consulting brand — ready to copy and download. Click any colour, token or icon to copy it.',
      heroBtn1:'Download assets', heroBtn2:'See the colours',
      brandT:'The brand',
      brandI:'Genesis Consulting delivers immediate value: more than implementing solutions, we offer IT consulting aimed at the business-critical problems. This identity is dark-first — the near-black surface dominates and the green appears as functional punctuation, never as an area.',
      voiceT:'Brand voice',
      voiceI:'Measured, technical and outcome-oriented tone. The brand speaks clearly about critical business problems — without empty jargon or forced informality.',
      voiceKwT:'Keywords and essence',
      voiceKeywords:['Technical','Measured','Direct','Reliable','Value-driven'],
      voiceQuotes:[
        '“Value driven. Performance focused.”',
        '“More than implementing solutions, we solve business-critical challenges.”'
      ],
      voiceCtaT:'Approved CTA canon (pt-BR)',
      voiceCtas:['Fale com um especialista','Conheça nossas soluções','Agende uma conversa','Saiba mais'],
      voiceDoT:'Use',
      voiceDo:[
        'Objective sentences tied to measurable business outcomes.',
        'Formal specialist phrasing: “Fale com um especialista” / “Talk to a specialist”.',
        'Data paired with explicit labels and verifiable sources.'
      ],
      voiceDontT:'Avoid',
      voiceDont:[
        'Never use “Fale com a gente” — the voice guide rules out “a gente”.',
        'Vague buzzwords, hype or promises without verifiable evidence.',
        'Casual consumer slang that undercuts technical credibility.'
      ],
      voiceSepT:'Editorial content separation',
      voiceTypes:[
        ['Fact','Verified brand, token or audit truth — e.g. 6.21:1 for #46a239 on #030903.'],
        ['Observation','Visual or technical behaviour reading — e.g. three non-adjacent series converge under protanopia.'],
        ['Guidance','Prescriptive rule for applying the brand — e.g. never hardcode text/on-brand to white.']
      ],
      logoT:'Logo',
      logoI:'Switch each card stage between dark and light to inspect white and colour versions. Click any stage or diagram to enlarge.',
      stageLabel:'Stage', stageDark:'Dark', stageLight:'Light', zoomHint:'Zoom ↗',
      dlSvgWhite:'SVG white', dlSvgColor:'SVG colour', dlPngWhite:'PNG white', dlPngColor:'PNG colour',
      colorWarnDark:'On dark surfaces always use the white version — colour measures 1.95:1.',
      logoClearT:'Clear space',
      logoClearN:'X equals the height of the symbol. Keep 1X clear margin on all sides; 0.5X is tolerated only in dense mobile layouts.',
      csMainT:'Primary lockup · 1X', csMainS:'Standard clearance on all sides',
      csMonoT:'Monogram · 1X', csMonoS:'Standalone mark and avatars',
      csCompactT:'Dense mobile · 0.5X', csCompactS:'Exceptional compact bar tolerance',
      logoRedT:'Reduction scale',
      logoRedN:'Original SVG files rendered at real on-screen pixel widths. Print minimum size remains to be confirmed on press proof.',
      redPrintNote:'Print: to be confirmed on press proof (cm / mm).',
      redMinTag:'digital min.',
      logoMisT:'Misuse examples',
      logoMisN:'Examples applied via CSS directly onto the original logo file. Never publish any of these variations.',
      misuseItems:[
        ['01','Distort proportion','Never stretch or compress the logo along a single axis.','mis-distort',false],
        ['02','Skew (fake italic)','Never shear or artificially slant the wordmark.','mis-skew',false],
        ['03','Rotate','Keep the lockup level on the horizontal baseline.','mis-rotate',false],
        ['04','Shadow or glow','Never add drop-shadow, glow or outline strokes.','mis-shadow',false],
        ['05','Off-palette colour','Never recolour outside white, colour or mono black.','mis-recolor',false],
        ['06','Colour on dark','Colour version on dark measures 1.95:1 and disappears.','',true]
      ],
      logoR1T:'Clear space', logoR1:'1X — the height of the symbol. Nothing may enter that zone. 0.5X is tolerated only in dense mobile layouts.',
      logoR2T:'Minimum size', logoR2:'32px for the horizontal lockup · 64px for the vertical (Slogan) · 16px for the standalone monogram · Print: confirm on proof.',
      logoR3T:'Never', logoR3:'Distort, rotate, recolour outside the three themes, add shadow or outline, or place the colour version on a dark surface — it measures 1.95:1 and disappears.',
      colorT:'Colour',
      colorI:'Click the swatch to copy HEX or use the shortcuts below each card to copy RGB, Pantone or CSS token. Every neutral carries a green undertone — there is no neutral grey in this system.',
      colorBrand:'Brand', colorNeutral:'Neutrals', colorStatus:'Status', colorViz:'Data ramp',
      vizDark:'Dark theme · data-viz', vizLight:'Light theme · data-viz',
      colorStatusN:'Each status is a pair: one value for the dark theme, another for light. Status is never communicated by colour alone — always with an icon or a word.',
      colorVizN:'Known limitation: under protanopia three non-adjacent series converge. Every legend names the series WITH its value — the label carries the meaning, not the colour.',
      copyRgb:'RGB', copyPantone:'Pantone', copyToken:'CSS', copiedFmt:'Copied',
      devSummary:'For developers',
      pairT:'Buttons',
      pairI:'The decision that organises the whole system: the brand green is not one colour, it is two. No single green clears contrast on both surfaces.',
      pairDark:'Dark theme', pairLight:'Light theme', passAA:'PASSES AA', ctaCanon:'Talk to a specialist',
      pairErrT:'The most common mistake in this system',
      pairErr:'A white label on #46a239 measures 2.87:1 and fails. The polarity of text/on-brand INVERTS between themes — never hardcode it to white.',
      typeT:'Typography',
      typeI:'Plus Jakarta Sans carries display headlines, headings (H1–H5), body copy, buttons, and form labels (weights 400, 500, 600, and 700). Space Mono is reserved for section eyebrows (heading-6 / label-tag) in uppercase at 14px with +0.2em tracking and concise technical metadata — never for body paragraphs or primary headings. Sukhumvit Set is strictly an outlined vector asset in the logo wordmark, never CSS or live web text.',
      typeOddT:'Typography governance & Space Mono rule',
      typeOdd:'heading-6 / label-tag uses Space Mono at 14px uppercase with +0.2em tracking and 30px line height — on narrow table columns, switch to body-sm 600 in Plus Jakarta Sans. Sukhumvit Set is strictly an outlined vector wordmark: never load or reference it in CSS or tokens.',
      iconT:'Icons',
      iconI:'106 Phosphor Light icons on the design system’s 24px grid — 52 from the original core and 54 added for people, business, marketing, product and utilities. Click to copy the SVG; the button downloads the file. All use currentColor — they take the colour of wherever you paste them.',
      iconSearch:'Search icons…', iconZip:'Download all (.zip)', iconAll:'all', copiedShort:'✓ copied',
      spaceT:'Spacing and grid',
      spaceI:'4px base. The scale doubles to 64 then goes irregular — that tail is section rhythm, not component spacing. Never reach for 3xl inside a card.',
      shapeT:'Shape and radii',
      shapeI:'Modest corners. Buttons use 8px, not pills — only badge, tag, avatar and spinner are fully round. Modest corners read as technical precision; the pill reads as consumer lightness.',
      a11yT:'Accessibility',
      a11yI:'WCAG 2.1 AA on every surface, web and email. Not a later checklist — it is the constraint that shaped the palette. 196 pairs audited, zero failures in the built system.',
      a11yExT:'Three documented exceptions',
      a11yEx:'Accent Neon as light-theme text (blocked by token scope) · border/subtle as a decorative hairline · text/disabled under the WCAG 1.4.3 inactive-control exemption.',
      aiT:'AI markers',
      aiI:'The brand’s governance signature. Every AI-touched piece declares that provenance — visibly, and never by colour alone. The word is mandatory: it is what makes the marker legible to people who cannot distinguish the colours, and what makes it auditable.',
      imgT:'Imagery and graphics',
      imgI:'Visual rules drawn directly from DESIGN.md. Corporate-documentary photography graded cool and desaturated so the brand green stays the only saturated element on the page.',
      imgDocT:'Documentary photography & framing',
      imgDocP1:'Real teams and real workplaces, graded cool and desaturated. Containers use 16px radius (radius-card) with zero shadows on dark surfaces.',
      imgDocP2:'Meaningful alt text is mandatory — describe the scene and its point. Never include words like “image”, “photo” or “banner”.',
      imgPending:'○ Pending · Official photography library not yet provided.',
      imgNoT:'Visual prohibitions',
      imgNoP1:'No stock illustration, no 3D renders, no gradient meshes. The recurring abstract motif is the network — thin monochrome nodes and connections.',
      imgNoP2:'The #030903 scrim never inverts across themes: identical colour and opacity (40%–60%) in both dark and light modes.',
      imgScrimT:'#030903 scrim schematic (40% – 60%) over network motif',
      imgScrimSub:'Click either frame to enlarge. The linework represents only the geometric network motif documented in DESIGN.md.',
      scrim40Label:'Subtle scrim · 40%', scrim60Label:'Default scrim · 60%',
      scrimSampleTitle:'Mist text (#edf3ed) over #030903',
      scrimCap40:'opacity: 0.40 · --opacity-scrim-subtle',
      scrimCap60:'opacity: 0.60 · --opacity-scrim-default',
      imgWallT:'Client logo wall',
      imgWallP:'Client logos appear monochrome in a uniform grid — never in native brand colours — so the wall reads as a single texture.',
      imgWallPending:'○ Pending · Approved client logos not yet provided.',
      imgWallSlot:'Mono logo',
      appsT:'Applications',
      appsI:'Technical schematics for constrained surfaces: light-locked HTML email and social canvases with toggleable safe-area guides.',
      emailTitle:'HTML email (locked to light theme)',
      emailSpec:'600px max · radius-none (0px) · #1b4a14 · tables · no web fonts',
      emailIntro:'The one component locked to the light theme, because dark-mode support across Outlook, Gmail and Apple Mail is unreliable. Use padding (never margin), table-row stacking, no flex/grid/custom properties, and system font fallbacks.',
      emailRowHeader:'Header · #ffffff · colour logo',
      emailRowHero:'Hero · single-column table row',
      emailHeroH:'Value-driven IT consulting solutions',
      emailHeroP:'Structural sample using #1b4a14 (9.16:1 on light). Using #46a239 here would fail contrast (2.87:1).',
      emailRowCols:'Two columns · stacks on mobile',
      emailCol1T:'Governance', emailCol1P:'Explicit labels and status text, never colour alone.',
      emailCol2T:'Compatibility', emailCol2P:'border-radius: 0 at root because Outlook ignores table radii.',
      emailRowCta:'CTA · #1b4a14 + #edf3ed',
      emailRowFoot:'Footer · system sans-serif fallback',
      emailFootP:'Genesis Consulting · administrativo@genesisconsulting.com',
      socialTitle:'Social frames with safe areas',
      socialSpec:'Ratios 1:1 · 9:16 · 16:9',
      socialIntro:'Fixed-ratio export canvases (not UI surfaces). Dashed guides mark platform chrome and must be hidden before export.',
      safeOn:'Hide safe areas', safeOff:'Show safe areas', safeLabel:'Safe area',
      socialPending:'○ Pending · Final applied pieces and mockups not yet provided.',
      social11:'Square feed · 1080×1080', social916:'Stories / Reels · 1080×1920', social169:'Banner / Video · 1920×1080',
      socialKicker:'IT Consulting',
      socialHeadline:'Value driven. Performance focused.',
      downT:'Downloads & inventory',
      downI:'Everything packaged for direct download, followed by the full asset inventory — including pending and internal-only items.',
      invT:'File inventory',
      invN:'Every deliverable is tracked below with its format, relative location, corresponding guide section, and current status.',
      thItem:'Item', thFormat:'Format', thLocation:'Location', thSection:'Section', thStatus:'Status',
      statusReady:'Available', statusPending:'Pending', statusConfirm:'To confirm',
      footA:'Genesis Consulting · Visual Identity Guidelines v.12/2026',
      footB:'For questions about applying the identity, contact the Institutional Marketing team or email administrativo@genesisconsulting.com.',
      copied:'Copied', copiedSvg:'SVG copied', copyFail:'Could not copy — please select manually',
      thToken:'Token', thSize:'Size', thLh:'Line height', thLs:'Tracking', thWeight:'Weight',
      thDark:'Dark', thLight:'Light', thPair:'Contrast pair', thSample:'Sample', thRatio:'Ratio', thProp:'Property', thValue:'Value',
      noIcons:'No icons found.',
      dlLogos:'Logos', dlLogosD:'6 SVG + 6 PNG — Primary, Slogan and Monogram in colour and white.',
      dlIcons:'Icons', dlIconsD:'106 SVGs using currentColor, named as in the design system.',
      dlTokens:'Token CSS', dlTokensD:'Custom properties for both themes, generated from tokens.json.',
      dlJson:'tokens.json', dlJsonD:'The design system’s source of truth, with real Figma IDs.',
      dlPdf:'Guidelines (PDF)', dlPdfD:'30 pages — the full manual to send to stakeholders.',
      dlDesign:'DESIGN.md', dlDesignD:'The style reference in markdown, ready to use in an AI agent.',
      secPractices:['AI & Data','Digital Solutions','Cloud Computing','SAP','SAP Concur','Business Agility'],
      newTab:'opens in a new tab',
      markers:['AI-suggested','AI-adapted','AI-reviewed','Human-authored'],
      gridRows:[['Content max-width','1200px'],['Page gutter','40px'],['Columns','12'],['Grid gap','24px'],['Sidebar','280px'],['Modal max','560px'],['Breakpoints','320 · 800 · 1280'],['Control heights','32 · 40 · 48px'],['Icon sizes','16 · 24 · 32px']],
      inventory:[
        ['Logos — Primary, Slogan & Monogram','SVG + PNG (white & colour)','assets/logo/ · genesis-logos.zip','#logo','Logo','ready'],
        ['106 Phosphor Light icon library','SVG (currentColor)','assets/icons/ · genesis-icons.zip','#icones','Icons','ready'],
        ['Token CSS (dark & light)','CSS custom properties','assets/downloads/genesis-tokens.css','#cores','Colour','ready'],
        ['Design tokens source of truth','JSON (tokens.json)','assets/data/tokens.json','#cores','Colour','ready'],
        ['Full guidelines (30 pages)','PDF (1.2 MB)','assets/downloads/genesis-miv.pdf','#downloads','Downloads','ready'],
        ['DESIGN.md specification','Markdown (36 KB)','assets/downloads/genesis-design.md','#downloads','Downloads','ready'],
        ['Plus Jakarta Sans variable font','TTF (170 KB)','assets/fonts/PlusJakartaSans-VariableFont_wght.ttf','#tipografia','Typography','ready'],
        ['Font licence (SIL OFL)','TXT (4.4 KB)','assets/fonts/OFL-PlusJakartaSans.txt','#tipografia','Typography','ready'],
        ['Space Mono webfont','Google Fonts (system mono fallback)','index.html → fonts.googleapis.com','#tipografia','Typography','confirm'],
        ['Print minimum size press proof','PDF / press proof','Not provided — confirm at press','#logo','Logo','confirm'],
        ['Editable slide deck (PPTX)','PPTX','Internal only — excluded from package','#downloads','Downloads','pending'],
        ['Official brand photography','JPG / PNG / WebP','Pending from Institutional Marketing','#imagem','Imagery','pending'],
        ['Client logos (monochrome wall)','SVG / PNG mono','Pending usage approval','#imagem','Imagery','pending'],
        ['Applied pieces & final mockups','Figma / PNG / HTML','Pending final deliverables','#aplicacoes','Applications','pending']
      ]
    }
  };

  var lang = 'pt', M = null;
  var currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  var iconGroup = 'all';
  var logoStages = { principal: 'dark', slogan: 'dark', monograma: 'dark' };
  var showSafeAreas = true;
  var lastFocusEl = null;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var t = function (k) { return (I18N[lang] && I18N[lang][k]) || k; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) {
    return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]; }); };

  /* ============================== toast ================================ */
  var toastEl, toastTimer;
  function toast(msg) {
    toastEl = toastEl || $('#toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1600);
  }

  function copy(text, msg) {
    var done = function () { toast(msg || t('copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else { fallback(text, done); }
  }
  function fallback(text, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:absolute;left:-9999px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); document.body.removeChild(ta); done();
    } catch (e) { toast(t('copyFail')); }
  }

  /* ============================ helpers ================================ */
  function chipOutlineClass(hex) {
    var h = String(hex).toLowerCase();
    var cls = '';
    if (CHIP_OUTLINE_DARK.indexOf(h) > -1) cls += ' needs-outline-dark';
    if (CHIP_OUTLINE_LIGHT.indexOf(h) > -1) cls += ' needs-outline-light';
    return cls;
  }

  function networkSvg() {
    return '<svg class="net-bg" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<g stroke="currentColor" stroke-width="0.9" fill="none" opacity="0.55">' +
      '<path d="M20 160 L95 110 L170 135 L250 75 L340 95 L390 40"/>' +
      '<path d="M40 45 L125 65 L170 135 L285 155 L340 95"/>' +
      '<path d="M95 110 L125 65 L250 75 L285 155 L370 165"/>' +
      '<path d="M20 160 L110 175 L170 135 M250 75 L220 25 L125 65"/>' +
      '</g>' +
      '<g fill="currentColor" opacity="0.72">' +
      '<circle cx="20" cy="160" r="2.5"/><circle cx="95" cy="110" r="3"/><circle cx="170" cy="135" r="3.5"/>' +
      '<circle cx="250" cy="75" r="3.5"/><circle cx="340" cy="95" r="3"/><circle cx="125" cy="65" r="2.5"/>' +
      '<circle cx="285" cy="155" r="2.5"/><circle cx="40" cy="45" r="2"/><circle cx="220" cy="25" r="2"/>' +
      '<circle cx="370" cy="165" r="2"/><circle cx="390" cy="40" r="2"/>' +
      '</g></svg>';
  }

  function logoVariantFor(bg) {
    return bg === 'light' ? 'colorido' : 'branco';
  }

  /* ============================ swatches =============================== */
  function swatch(o) {
    var meta = [];
    if (o.pantone) meta.push('Pantone ' + o.pantone);
    if (o.rgb) meta.push('rgb(' + o.rgb + ')');
    if (o.cmyk) meta.push('cmyk(' + o.cmyk + ')');
    var role = o.role ? (o.role[lang] || o.role.pt || '') : '';
    var actions = [];
    if (o.rgb) actions.push('<button type="button" class="sw-copy" data-copy="rgb(' + esc(o.rgb) + ')" data-copy-label="RGB">' + esc(t('copyRgb')) + '</button>');
    if (o.pantone) actions.push('<button type="button" class="sw-copy" data-copy="Pantone ' + esc(o.pantone) + '" data-copy-label="Pantone">' + esc(t('copyPantone')) + '</button>');
    if (o.cssVar) actions.push('<button type="button" class="sw-copy" data-copy="var(' + esc(o.cssVar) + ')" data-copy-label="CSS">var(' + esc(o.cssVar) + ')</button>');
    return '<div class="sw">' +
      '<button type="button" class="sw-main" data-copy="' + esc(o.hex) + '" data-copy-label="HEX" title="' + esc(o.hex) + '">' +
      '<span class="sw-chip' + chipOutlineClass(o.hex) + '" style="background:' + esc(o.hex) + '"></span>' +
      '<span class="sw-body">' +
      '<span class="sw-name">' + esc(o.name) + '</span>' +
      '<span class="sw-hex">' + esc(o.hex) + '</span>' +
      (o.token ? '<span class="sw-tok">' + esc(o.token) + '</span>' : '') +
      (role ? '<span class="sw-role">' + esc(role) + '</span>' : '') +
      (meta.length ? '<span class="sw-meta">' + esc(meta.join(' · ')) + '</span>' : '') +
      '</span></button>' +
      (actions.length ? '<div class="sw-actions">' + actions.join('') + '</div>' : '') +
      '</div>';
  }

  function statusSwatch(o) {
    var name = o.name[lang] || o.name.pt;
    var actions = [];
    if (o.rgbDark) actions.push('<button type="button" class="sw-copy" data-copy="rgb(' + esc(o.rgbDark) + ')" data-copy-label="RGB">' + esc(t('copyRgb')) + ' ' + esc(t('stageDark').toLowerCase()) + '</button>');
    if (o.rgbLight) actions.push('<button type="button" class="sw-copy" data-copy="rgb(' + esc(o.rgbLight) + ')" data-copy-label="RGB">' + esc(t('copyRgb')) + ' ' + esc(t('stageLight').toLowerCase()) + '</button>');
    if (o.cssVar) actions.push('<button type="button" class="sw-copy" data-copy="var(' + esc(o.cssVar) + ')" data-copy-label="CSS">var(' + esc(o.cssVar) + ')</button>');
    return '<div class="sw">' +
      '<button type="button" class="sw-main" data-copy="' + esc(o.dark) + '" data-copy-label="HEX" title="' + esc(o.dark) + '">' +
      '<span class="sw-chip split"><span style="background:' + esc(o.dark) + '"></span>' +
      '<span style="background:' + esc(o.light) + '"></span></span>' +
      '<span class="sw-body">' +
      '<span class="sw-name">' + esc(name) + '</span>' +
      '<span class="sw-hex">' + esc(o.dark) + ' / ' + esc(o.light) + '</span>' +
      '<span class="sw-tok">' + esc(o.token) + '</span>' +
      '</span></button>' +
      (actions.length ? '<div class="sw-actions">' + actions.join('') + '</div>' : '') +
      '</div>';
  }

  /* ============================ renderers ============================== */
  function renderVoice() {
    var el = $('#voiceContent'); if (!el) return;
    var kws = I18N[lang].voiceKeywords || [];
    var quotes = I18N[lang].voiceQuotes || [];
    var ctas = I18N[lang].voiceCtas || [];
    var dos = I18N[lang].voiceDo || [];
    var donts = I18N[lang].voiceDont || [];
    var types = I18N[lang].voiceTypes || [];

    el.innerHTML =
      '<div class="voice-block">' +
      '<h4>' + esc(t('voiceKwT')) + '</h4>' +
      '<p class="voice-keywords">' + kws.map(esc).join('<span>·</span>') + '</p>' +
      '<div class="voice-quotes">' + quotes.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="voice-block">' +
      '<h4>' + esc(t('voiceCtaT')) + '</h4>' +
      '<ul class="voice-cta-list">' + ctas.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      '<div class="voice-block half">' +
      '<h4>' + esc(t('voiceDoT')) + '</h4>' +
      '<ul class="voice-list is-do">' + dos.map(function (d) { return '<li><span class="glyph" aria-hidden="true">✓</span><span>' + esc(d) + '</span></li>'; }).join('') + '</ul>' +
      '</div>' +
      '<div class="voice-block half">' +
      '<h4>' + esc(t('voiceDontT')) + '</h4>' +
      '<ul class="voice-list is-dont">' + donts.map(function (d) { return '<li><span class="glyph" aria-hidden="true">✕</span><span>' + esc(d) + '</span></li>'; }).join('') + '</ul>' +
      '</div>' +
      '<div class="voice-block">' +
      '<h4>' + esc(t('voiceSepT')) + '</h4>' +
      '<div class="voice-types">' + types.map(function (row) {
        return '<div class="voice-type-item"><b>' + esc(row[0]) + '</b><p>' + esc(row[1]) + '</p></div>';
      }).join('') + '</div>' +
      '</div>';
  }

  function renderLogoVisuals() {
    var grid = $('#logoGrid');
    if (grid && M) {
      grid.innerHTML = M.logos.map(function (l) {
        var lbl = l.label[lang] || l.label.pt;
        var use = l.use ? (l.use[lang] || l.use.pt) : '';
        var st = logoStages[l.file] || 'dark';
        var variant = logoVariantFor(st);
        var src = 'assets/logo/' + l.file + '-' + variant + '.svg';
        return '<div class="logo-card">' +
          '<div class="logo-stage ' + (st === 'light' ? 'on-light' : 'on-dark') + '">' +
          '<button type="button" class="logo-stage-btn" data-lb-type="logo" data-lb-file="' + esc(l.file) + '" data-lb-title="' + esc(lbl) + '" data-lb-sub="' + esc(l.module + ' · min ' + l.min) + '" data-lb-cap="' + esc(use) + '" data-lb-bg="' + esc(st) + '" aria-label="' + esc(lbl + ' — ' + t('zoomHint')) + '">' +
          '<img src="' + src + '" alt="' + esc(lbl) + '" loading="lazy">' +
          '<span class="zoom-hint">' + esc(t('zoomHint')) + '</span>' +
          '</button></div>' +
          '<div class="logo-stage-bar">' +
          '<span class="logo-stage-label">' + esc(t('stageLabel')) + '</span>' +
          '<div class="seg seg-xs" role="group" aria-label="' + esc(t('stageLabel') + ' ' + lbl) + '">' +
          '<button type="button" data-logo-stage="' + esc(l.file) + '" data-stage-val="dark" class="' + (st === 'dark' ? 'is-on' : '') + '">' + esc(t('stageDark')) + '</button>' +
          '<button type="button" data-logo-stage="' + esc(l.file) + '" data-stage-val="light" class="' + (st === 'light' ? 'is-on' : '') + '">' + esc(t('stageLight')) + '</button>' +
          '</div></div>' +
          '<div class="logo-info"><b>' + esc(lbl) + '</b><code>' + esc(l.module) + ' · min ' + esc(l.min) + '</code>' +
          (use ? '<p class="logo-use">' + esc(use) + '</p>' : '') +
          '<p class="logo-warn">' + esc(t('colorWarnDark')) + '</p>' +
          '<div class="logo-dls">' +
          '<a href="assets/logo/' + esc(l.file) + '-branco.svg" download>' + esc(t('dlSvgWhite')) + '</a>' +
          '<a href="assets/logo/' + esc(l.file) + '-colorido.svg" download>' + esc(t('dlSvgColor')) + '</a>' +
          '<a href="assets/logo/' + esc(l.file) + '-branco.png" download>' + esc(t('dlPngWhite')) + '</a>' +
          '<a href="assets/logo/' + esc(l.file) + '-colorido.png" download>' + esc(t('dlPngColor')) + '</a>' +
          '</div></div></div>';
      }).join('');
    }

    var csEl = $('#logoClearSpace');
    if (csEl) {
      var v = logoVariantFor(currentTheme);
      var mainSrc = 'assets/logo/principal-' + v + '.svg';
      var monoSrc = 'assets/logo/monograma-' + v + '.svg';
      var csItems = [
        { id:'main', title:t('csMainT'), sub:t('csMainS'), src:mainSrc, mark:'1X', cls:'' },
        { id:'mono', title:t('csMonoT'), sub:t('csMonoS'), src:monoSrc, mark:'1X', cls:'is-mono' },
        { id:'compact', title:t('csCompactT'), sub:t('csCompactS'), src:mainSrc, mark:'0,5X', cls:'is-compact' }
      ];
      csEl.innerHTML = '<div class="cs-grid">' + csItems.map(function (item) {
        return '<button type="button" class="cs-card" data-lb-type="clearspace" data-lb-src="' + esc(item.src) + '" data-lb-mark="' + esc(item.mark) + '" data-lb-cls="' + esc(item.cls) + '" data-lb-title="' + esc(item.title) + '" data-lb-sub="' + esc(t('logoClearT')) + '" data-lb-cap="' + esc(t('logoClearN')) + '" data-lb-bg="' + esc(currentTheme) + '">' +
          '<div class="cs-canvas">' +
          '<div class="cs-zone ' + item.cls + '">' +
          '<span class="cs-mark top">' + esc(item.mark) + '</span>' +
          '<span class="cs-mark bot">' + esc(item.mark) + '</span>' +
          '<span class="cs-mark left">' + esc(item.mark) + '</span>' +
          '<span class="cs-mark right">' + esc(item.mark) + '</span>' +
          '<img src="' + esc(item.src) + '" alt="' + esc(item.title) + '">' +
          '</div></div>' +
          '<div class="cs-cap"><b>' + esc(item.title) + '</b><span>' + esc(item.sub) + '</span></div>' +
          '</button>';
      }).join('') + '</div>';
    }

    var redEl = $('#logoReduction');
    if (redEl && M) {
      var rv = logoVariantFor(currentTheme);
      var scales = [
        { file:'principal', title:M.logos[0].label[lang] + ' (horizontal)', widths:[160, 112, 64, 32], min:32 },
        { file:'slogan',    title:M.logos[1].label[lang] + ' (vertical)',   widths:[160, 128, 96, 64], min:64 },
        { file:'monograma', title:M.logos[2].label[lang] + ' (symbol)',     widths:[64, 48, 32, 16],   min:16 }
      ];
      redEl.innerHTML = '<div class="red-grid">' + scales.map(function (s) {
        return '<div class="red-card">' +
          '<div class="red-head"><b>' + esc(s.title) + '</b><span>min ' + s.min + 'px</span></div>' +
          '<div class="red-row">' + s.widths.map(function (w) {
            var isMin = w === s.min;
            return '<div class="red-step' + (isMin ? ' is-min' : '') + '">' +
              '<img src="assets/logo/' + esc(s.file) + '-' + rv + '.svg" alt="' + esc(s.title + ' ' + w + 'px') + '" style="width:' + w + 'px">' +
              '<code>' + w + 'px' + (isMin ? ' · ' + esc(t('redMinTag')) : '') + '</code></div>';
          }).join('') + '</div>' +
          '<p class="red-foot">' + esc(t('redPrintNote')) + '</p></div>';
      }).join('') + '</div>';
    }

    var misEl = $('#logoMisuse');
    if (misEl) {
      var items = I18N[lang].misuseItems || [];
      misEl.innerHTML = items.map(function (it) {
        var useColor = !!it[4];
        var src = useColor ? 'assets/logo/principal-colorido.svg' : 'assets/logo/principal-branco.svg';
        return '<div class="mis-card">' +
          '<div class="mis-stage' + (useColor ? ' is-lowcontrast' : '') + '">' +
          '<span class="mis-num">' + esc(it[0]) + '</span>' +
          '<span class="mis-x" aria-hidden="true">✕</span>' +
          '<img src="' + src + '" alt="' + esc(it[1]) + '" class="' + esc(it[3]) + '">' +
          '</div>' +
          '<div class="mis-body"><b>' + esc(it[1]) + '</b><p>' + esc(it[2]) + '</p></div></div>';
      }).join('');
    }
  }

  function renderImageGuide() {
    var el = $('#imageGuide'); if (!el) return;
    var slots = '';
    for (var i = 0; i < 6; i++) slots += '<div class="client-slot">' + esc(t('imgWallSlot')) + ' ' + (i + 1) + '</div>';

    el.innerHTML = '<div class="img-guide-grid">' +
      '<div class="img-card"><h4>' + esc(t('imgDocT')) + '</h4>' +
      '<p>' + esc(t('imgDocP1')) + '</p>' +
      '<p>' + esc(t('imgDocP2')) + '</p>' +
      '<span class="pending-note">' + esc(t('imgPending')) + '</span></div>' +
      '<div class="img-card"><h4>' + esc(t('imgNoT')) + '</h4>' +
      '<p>' + esc(t('imgNoP1')) + '</p>' +
      '<p>' + esc(t('imgNoP2')) + '</p></div>' +
      '<div class="img-card full"><h4>' + esc(t('imgScrimT')) + '</h4>' +
      '<p>' + esc(t('imgScrimSub')) + '</p>' +
      '<div class="scrim-pair">' +
      '<button type="button" class="scrim-demo" data-lb-type="scrim" data-lb-opacity="0.40" data-lb-title="' + esc(t('scrim40Label')) + '" data-lb-sub="' + esc(t('scrimCap40')) + '" data-lb-cap="' + esc(t('imgNoP2')) + '">' +
      networkSvg() + '<span class="scrim-layer" style="opacity:0.40"></span>' +
      '<span class="scrim-content"><span>' + esc(t('scrim40Label')) + '</span><b>' + esc(t('scrimSampleTitle')) + '</b><small>' + esc(t('scrimCap40')) + '</small></span></button>' +
      '<button type="button" class="scrim-demo" data-lb-type="scrim" data-lb-opacity="0.60" data-lb-title="' + esc(t('scrim60Label')) + '" data-lb-sub="' + esc(t('scrimCap60')) + '" data-lb-cap="' + esc(t('imgNoP2')) + '">' +
      networkSvg() + '<span class="scrim-layer" style="opacity:0.60"></span>' +
      '<span class="scrim-content"><span>' + esc(t('scrim60Label')) + '</span><b>' + esc(t('scrimSampleTitle')) + '</b><small>' + esc(t('scrimCap60')) + '</small></span></button>' +
      '</div></div>' +
      '<div class="img-card full"><h4>' + esc(t('imgWallT')) + '</h4>' +
      '<p>' + esc(t('imgWallP')) + '</p>' +
      '<div class="client-wall">' + slots + '</div>' +
      '<span class="pending-note">' + esc(t('imgWallPending')) + '</span></div>' +
      '</div>';
  }

  function renderAppsGuide() {
    var el = $('#appsGuide'); if (!el) return;
    var frames = [
      { key:'1-1',  cls:'r-1-1',  label:t('social11'),  ratio:'1:1' },
      { key:'9-16', cls:'r-9-16', label:t('social916'), ratio:'9:16' },
      { key:'16-9', cls:'r-16-9', label:t('social169'), ratio:'16:9' }
    ];
    el.innerHTML = '<div class="apps-stack">' +
      '<div class="app-panel">' +
      '<div class="app-panel-head"><h3>' + esc(t('emailTitle')) + '</h3><span class="app-spec">' + esc(t('emailSpec')) + '</span></div>' +
      '<p class="note">' + esc(t('emailIntro')) + '</p>' +
      '<div class="email-shell">' +
      '<div class="email-doc">' +
      '<div class="email-row"><span class="email-row-tag">' + esc(t('emailRowHeader')) + '</span>' +
      '<img src="assets/logo/principal-colorido.svg" alt="Genesis Consulting" class="email-logo"></div>' +
      '<div class="email-row is-hero"><span class="email-row-tag">' + esc(t('emailRowHero')) + '</span>' +
      '<h5>' + esc(t('emailHeroH')) + '</h5><p>' + esc(t('emailHeroP')) + '</p></div>' +
      '<div class="email-row"><span class="email-row-tag">' + esc(t('emailRowCols')) + '</span>' +
      '<div class="email-cols">' +
      '<div class="email-col"><b>' + esc(t('emailCol1T')) + '</b><span>' + esc(t('emailCol1P')) + '</span></div>' +
      '<div class="email-col"><b>' + esc(t('emailCol2T')) + '</b><span>' + esc(t('emailCol2P')) + '</span></div>' +
      '</div></div>' +
      '<div class="email-row"><span class="email-row-tag">' + esc(t('emailRowCta')) + '</span>' +
      '<span class="email-cta-btn">' + esc(t('ctaCanon')) + '</span></div>' +
      '<div class="email-row is-brand"><span class="email-row-tag">' + esc(t('emailRowFoot')) + '</span>' +
      '<p style="color:#edf3ed;font-size:12px">' + esc(t('emailFootP')) + '</p></div>' +
      '</div></div></div>' +
      '<div class="app-panel">' +
      '<div class="app-panel-head"><h3>' + esc(t('socialTitle')) + '</h3><span class="app-spec">' + esc(t('socialSpec')) + '</span></div>' +
      '<p class="note">' + esc(t('socialIntro')) + '</p>' +
      '<div class="social-toolbar">' +
      '<span class="pending-note">' + esc(t('socialPending')) + '</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-safe-toggle aria-pressed="' + String(showSafeAreas) + '">' + esc(showSafeAreas ? t('safeOn') : t('safeOff')) + '</button>' +
      '</div>' +
      '<div class="social-grid">' + frames.map(function (f) {
        return '<div class="social-item">' +
          '<button type="button" class="social-frame ' + f.cls + (showSafeAreas ? '' : ' hide-safe') + '" data-lb-type="social" data-lb-ratio="' + f.cls + '" data-lb-title="' + esc(f.label) + '" data-lb-sub="' + esc(f.ratio + ' · ' + t('safeLabel')) + '" data-lb-cap="' + esc(t('socialIntro')) + '">' +
          '<span class="social-inner">' +
          '<img src="assets/logo/principal-branco.svg" alt="Genesis Consulting">' +
          '<span class="social-copy"><span>' + esc(t('socialKicker')) + '</span><b>' + esc(t('socialHeadline')) + '</b></span>' +
          '</span>' +
          '<span class="safe-zone"><span>' + esc(t('safeLabel')) + '</span></span>' +
          '</button>' +
          '<div class="social-meta"><span>' + esc(f.ratio) + '</span><span>' + esc(f.label) + '</span></div></div>';
      }).join('') + '</div></div>' +
      '</div>';
  }

  function renderIconFilters() {
    var el = $('#iconFilters'); if (!el || !M) return;
    var groups = Object.keys(M.iconGroups).sort();
    var totalAll = groups.reduce(function (acc, g) { return acc + M.iconGroups[g].length; }, 0);
    var html = '<button type="button" class="filter-tab' + (iconGroup === 'all' ? ' is-active' : '') + '" data-icon-group="all" aria-pressed="' + String(iconGroup === 'all') + '">' + esc(t('iconAll')) + ' · ' + totalAll + '</button>';
    groups.forEach(function (g) {
      var active = iconGroup === g;
      html += '<button type="button" class="filter-tab' + (active ? ' is-active' : '') + '" data-icon-group="' + esc(g) + '" aria-pressed="' + String(active) + '">' + esc(g) + ' · ' + M.iconGroups[g].length + '</button>';
    });
    el.innerHTML = html;
  }

  function renderInventory() {
    var el = $('#inventoryTable'); if (!el) return;
    var rows = I18N[lang].inventory || [];
    var statusMap = {
      ready:   ['is-ready', '✓', t('statusReady')],
      pending: ['is-pending', '○', t('statusPending')],
      confirm: ['is-confirm', '◐', t('statusConfirm')]
    };
    el.innerHTML = '<table><thead><tr><th>' + esc(t('thItem')) + '</th><th>' + esc(t('thFormat')) +
      '</th><th>' + esc(t('thLocation')) + '</th><th>' + esc(t('thSection')) +
      '</th><th>' + esc(t('thStatus')) + '</th></tr></thead><tbody>' +
      rows.map(function (r) {
        var st = statusMap[r[5]] || statusMap.pending;
        return '<tr><td><b>' + esc(r[0]) + '</b></td>' +
          '<td class="mono">' + esc(r[1]) + '</td>' +
          '<td><span class="inv-path">' + esc(r[2]) + '</span></td>' +
          '<td><a class="inv-link" href="' + esc(r[3]) + '">' + esc(r[4]) + '</a></td>' +
          '<td><span class="st-inline ' + st[0] + '"><span aria-hidden="true">' + st[1] + '</span>' + esc(st[2]) + '</span></td></tr>';
      }).join('') + '</tbody></table>';
  }

  function render() {
    if (!M) return;

    /* practices */
    var pr = I18N[lang].secPractices || [];
    $('#practices').innerHTML = pr.map(function (p) {
      var url = PRACTICE_URLS[p];
      if (!url) return '<div class="card"><h4>' + esc(p) + '</h4></div>';
      return '<a class="card card-link" href="' + url + UTM + '" target="_blank" ' +
        'rel="noopener noreferrer" aria-label="' + esc(p) + ' — ' + esc(t('newTab')) + '">' +
        '<h4>' + esc(p) + '</h4>' +
        '<svg class="card-go" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">' +
        '<path d="M5.5 10.5 10.5 5.5M6.5 5.5h4v4" fill="none" stroke="currentColor" ' +
        'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>';
    }).join('');

    renderVoice();
    renderLogoVisuals();

    /* colour */
    $('#swBrand').innerHTML   = M.brand.map(swatch).join('');
    $('#swNeutral').innerHTML = M.neutrals.map(swatch).join('');
    $('#swStatus').innerHTML  = M.status.map(statusSwatch).join('');
    var lightViz = M.datavizLight || [];
    $('#swViz').innerHTML =
      '<div class="viz-group" data-ramp="dark"><p class="viz-label">' + esc(t('vizDark')) + '</p><div class="viz">' +
      M.dataviz.map(function (h, i) {
        return '<button type="button" data-copy="' + h + '" data-copy-label="HEX" style="background:' + h + '">' + (i + 1) + '<br>' + h + '</button>';
      }).join('') + '</div></div>' +
      (lightViz.length ? '<div class="viz-group" data-ramp="light"><p class="viz-label">' + esc(t('vizLight')) + '</p><div class="viz">' +
      lightViz.map(function (h, i) {
        return '<button type="button" data-copy="' + h + '" data-copy-label="HEX" style="background:' + h + '">' + (i + 1) + '<br>' + h + '</button>';
      }).join('') + '</div></div>' : '');

    /* semantic table (dev disclosure) */
    var keys = Object.keys(M.semantic).sort();
    $('#semTable').innerHTML = '<div class="table"><table><thead><tr><th>' + t('thToken') +
      '</th><th class="mono">' + t('thDark') + '</th><th class="mono">' + t('thLight') +
      '</th></tr></thead><tbody>' + keys.map(function (k) {
        var v = M.semantic[k];
        return '<tr><td><span class="tok">' + esc(k) + '</span></td>' +
          '<td><span class="val">' + (v.dark || '—') + '</span></td>' +
          '<td><span class="val">' + (v.light || '—') + '</span></td></tr>';
      }).join('') + '</tbody></table></div>';

    /* type scale */
    $('#typeTable').innerHTML = '<table><thead><tr><th>' + t('thToken') + '</th><th>' + t('thSize') +
      '</th><th>' + t('thLh') + '</th><th>' + t('thLs') + '</th><th>' + t('thWeight') +
      '</th></tr></thead><tbody>' + M.type.map(function (r) {
        var lhCss = String(r.lh).split(' ')[0];
        var spec = 'font-family:' + (r.mono ? 'var(--mono)' : 'var(--font)') +
          ';font-size:' + r.size + 'px;line-height:' + lhCss +
          ';letter-spacing:' + String(r.ls).replace('+', '') +
          ';font-weight:' + r.w +
          (r.italic ? ';font-style:italic' : '') +
          (r.ul ? ';text-decoration:underline' : '') +
          (r.uc ? ';text-transform:uppercase' : '');
        var wLabel = r.w + (r.italic ? ' italic' : '') + (r.ul ? ' underline' : '');
        return '<tr><td><span class="tok-spec" style="' + spec + '">' + esc(r.token) +
          '</span>' + (r.mono ? ' <span class="tok">⌨</span>' : '') + '</td>' +
          '<td><span class="val">' + r.size + 'px</span></td><td class="mono">' + esc(r.lh) +
          '</td><td class="mono">' + esc(r.ls) + '</td><td class="mono">' + esc(wLabel) + '</td></tr>';
      }).join('') + '</tbody></table>';

    /* spacing */
    var max = 200;
    $('#spaceScale').innerHTML = M.spacing.map(function (p) {
      var pct = Math.max(1.2, p[1] / max * 100);
      return '<div class="scale-row"><b>' + p[0] + '</b><span>' + p[1] + 'px</span>' +
        '<div class="scale-bar' + (p[1] > 64 ? ' sect' : '') + '" style="width:' + pct + '%"></div></div>';
    }).join('');
    var gr = I18N[lang].gridRows || [];
    $('#gridTable').innerHTML = '<table><thead><tr><th>' + t('thProp') + '</th><th>' + t('thValue') +
      '</th></tr></thead><tbody>' + gr.map(function (r) {
        return '<tr><td>' + esc(r[0]) + '</td><td><span class="val">' + esc(r[1]) + '</span></td></tr>';
      }).join('') + '</tbody></table>';

    /* radii */
    $('#radiiRow').innerHTML = M.radius.map(function (r) {
      var px = r[1] === 9999 ? 999 : r[1];
      return '<div style="border-radius:' + px + 'px"><b>' + (r[1] === 9999 ? 'full' : r[1] + 'px') +
        '</b><code>radius/' + r[0] + '</code></div>';
    }).join('');

    /* contrast */
    $('#contrastTable').innerHTML = '<table><thead><tr><th>' + t('thPair') + '</th><th>' +
      t('thSample') + '</th><th>' + t('thRatio') + '</th></tr></thead><tbody>' +
      M.contrast.map(function (c) {
        var nomes = c[0].split('/'), fg = c[3], bg = c[4];
        var caixa = function (texto, fundo, titulo) {
          return '<span class="cbox" style="color:' + texto + ';background:' + fundo +
            '" title="' + esc(titulo) + '">Aa</span>';
        };
        return '<tr><td>' + esc(nomes[0].trim()) + ' <span class="chex">' + fg + '</span><br>' +
          esc(nomes[1].trim()) + ' <span class="chex">' + bg + '</span></td>' +
          '<td><span class="cpair">' +
          caixa(fg, bg, nomes[0].trim() + ' sobre ' + nomes[1].trim()) +
          caixa(bg, fg, nomes[1].trim() + ' sobre ' + nomes[0].trim()) +
          '</span></td>' +
          '<td class="' + (c[2] ? 'ok' : 'no') + '"><span class="ratio">' +
          '<span class="icon-slot" data-slot="' + (c[2] ? 'action-check' : 'navigation-close') + '"></span>' +
          c[1] + ':1</span></td></tr>';
      }).join('') + '</tbody></table>';
    fillIconSlots($('#contrastTable'));

    /* AI markers */
    var cols = ['var(--brand)', 'var(--accent)', 'var(--st-info)', 'var(--text-secondary)'];
    $('#markers').innerHTML = (I18N[lang].markers || []).map(function (m, i) {
      return '<span class="marker"><i style="background:' + cols[i] + '"></i>' + esc(m) + '</span>';
    }).join('');

    renderImageGuide();
    renderAppsGuide();

    /* downloads — keep exact literal shape checked by scripts/verify_site.py */
    var dls = [
      ['dlLogos','dlLogosD','assets/downloads/genesis-logos.zip','ZIP · 182 KB'],
      ['dlIcons','dlIconsD','assets/downloads/genesis-icons.zip','ZIP · 69 KB'],
      ['dlTokens','dlTokensD','assets/downloads/genesis-tokens.css','CSS'],
      ['dlJson','dlJsonD','assets/data/tokens.json','JSON · 50 KB'],
      ['dlPdf','dlPdfD','assets/downloads/genesis-miv.pdf','PDF · 1,2 MB'],
      ['dlDesign','dlDesignD','assets/downloads/genesis-design.md','MD · 36 KB']
    ];
    $('#dlGrid').innerHTML = dls.map(function (d) {
      return '<a href="' + d[2] + '" download><b>' + esc(t(d[0])) + '</b><span>' +
        esc(t(d[1])) + '</span><em>' + d[3] + '</em></a>';
    }).join('');

    renderInventory();
    renderIconFilters();
    renderIcons($('#iconSearch') ? $('#iconSearch').value : '');
  }

  var ICON_CACHE = {};
  function renderIcons(q) {
    var grid = $('#iconGrid'); if (!grid || !M) return;
    q = (q || '').trim().toLowerCase();
    var html = '', total = 0;
    Object.keys(M.iconGroups).sort().forEach(function (g) {
      if (iconGroup !== 'all' && g !== iconGroup) return;
      var list = M.iconGroups[g].filter(function (n) { return !q || n.indexOf(q) !== -1; });
      if (!list.length) return;
      total += list.length;
      html += '<div class="icon-group"><h3>' + esc(g) + ' · ' + list.length + '</h3><div class="icon-grid">' +
        list.map(function (n) {
          var shortName = n.slice(g.length + 1);
          return '<button type="button" class="icon" data-icon="' + n + '" data-short="' + esc(shortName) + '" title="icon/' + esc(g) + '/' +
            esc(shortName) + '">' +
            '<span class="icon-slot" data-slot="' + n + '"></span>' +
            '<span class="icon-name">' + esc(shortName) + '</span>' +
            '<a class="icon-dl" href="assets/icons/' + n + '.svg" download onclick="event.stopPropagation()">↓ SVG</a>' +
            '</button>';
        }).join('') + '</div></div>';
    });
    grid.innerHTML = total ? html : '<p class="empty">' + esc(t('noIcons')) + '</p>';
    fillIconSlots(grid);
  }

  function fillIconSlots(root) {
    $$('.icon-slot', root).forEach(function (slot) {
      var n = slot.getAttribute('data-slot');
      if (ICON_CACHE[n]) { slot.innerHTML = ICON_CACHE[n]; return; }
      fetch('assets/icons/' + n + '.svg' + QV).then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (svg) { if (svg) { ICON_CACHE[n] = svg; slot.innerHTML = svg; } })
        .catch(function () {});
    });
  }

  /* ============================ lightbox =============================== */
  var lbDialog, lbTitle, lbSub, lbStage, lbCap, lbSwitch, lbActiveLogo = null;
  function initLightboxRefs() {
    lbDialog = $('#lightbox');
    lbTitle  = $('#lbTitle');
    lbSub    = $('#lbSub');
    lbStage  = $('#lbStage');
    lbCap    = $('#lbCap');
    lbSwitch = $('#lbStageSwitch');
  }

  function setLightboxLogoBg(bg) {
    if (!lbStage || !lbSwitch) return;
    lbStage.classList.toggle('on-light', bg === 'light');
    $$('[data-lb-bg]', lbSwitch).forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-lb-bg') === bg);
    });
    if (lbActiveLogo) {
      var img = lbStage.querySelector('img.lb-logo-img');
      if (img) img.src = 'assets/logo/' + lbActiveLogo + '-' + logoVariantFor(bg) + '.svg';
    }
  }

  function openLightbox(trigger) {
    if (!lbDialog) initLightboxRefs();
    if (!lbDialog || typeof lbDialog.showModal !== 'function') return;
    lastFocusEl = trigger;
    var type = trigger.getAttribute('data-lb-type');
    var title = trigger.getAttribute('data-lb-title') || '';
    var sub = trigger.getAttribute('data-lb-sub') || '';
    var cap = trigger.getAttribute('data-lb-cap') || '';
    var bg = trigger.getAttribute('data-lb-bg') || 'dark';

    lbTitle.textContent = title;
    lbSub.textContent = sub;
    lbCap.textContent = cap;
    lbActiveLogo = null;
    lbSwitch.hidden = true;
    lbStage.classList.remove('on-light');

    if (type === 'logo') {
      lbActiveLogo = trigger.getAttribute('data-lb-file');
      lbStage.innerHTML = '<img class="lb-logo-img" src="assets/logo/' + esc(lbActiveLogo) + '-' + logoVariantFor(bg) + '.svg" alt="' + esc(title) + '">';
      lbSwitch.hidden = false;
      setLightboxLogoBg(bg);
    } else if (type === 'clearspace') {
      var src = trigger.getAttribute('data-lb-src');
      var mark = trigger.getAttribute('data-lb-mark');
      var cls = trigger.getAttribute('data-lb-cls') || '';
      lbStage.classList.toggle('on-light', bg === 'light');
      lbStage.innerHTML = '<div class="cs-zone ' + esc(cls) + '">' +
        '<span class="cs-mark top">' + esc(mark) + '</span>' +
        '<span class="cs-mark bot">' + esc(mark) + '</span>' +
        '<span class="cs-mark left">' + esc(mark) + '</span>' +
        '<span class="cs-mark right">' + esc(mark) + '</span>' +
        '<img src="' + esc(src) + '" alt="' + esc(title) + '"></div>';
    } else if (type === 'scrim') {
      var op = trigger.getAttribute('data-lb-opacity') || '0.60';
      lbStage.innerHTML = '<div class="scrim-demo">' +
        networkSvg() + '<span class="scrim-layer" style="opacity:' + esc(op) + '"></span>' +
        '<span class="scrim-content"><span>' + esc(title) + '</span><b>' + esc(t('scrimSampleTitle')) + '</b><small>' + esc(sub) + '</small></span></div>';
    } else if (type === 'social') {
      var ratioCls = trigger.getAttribute('data-lb-ratio') || 'r-1-1';
      lbStage.innerHTML = '<div class="social-frame ' + esc(ratioCls) + (showSafeAreas ? '' : ' hide-safe') + '">' +
        '<span class="social-inner"><img src="assets/logo/principal-branco.svg" alt="Genesis Consulting">' +
        '<span class="social-copy"><span>' + esc(t('socialKicker')) + '</span><b>' + esc(t('socialHeadline')) + '</b></span></span>' +
        '<span class="safe-zone"><span>' + esc(t('safeLabel')) + '</span></span></div>';
    }

    lbDialog.showModal();
    var closeBtn = $('#lbClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (lbDialog && lbDialog.open) lbDialog.close();
  }

  /* ============================ i18n apply ============================= */
  function applyLang() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); var v = I18N[lang][k];
      if (typeof v === 'string') el.textContent = v;
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var v = I18N[lang][el.getAttribute('data-i18n-ph')];
      if (typeof v === 'string') el.setAttribute('placeholder', v);
    });
    try { localStorage.setItem('gc-lang', lang); } catch (e) {}
    render();
  }

  function setTheme(mode) {
    currentTheme = mode;
    document.documentElement.setAttribute('data-theme', mode);
    $$('[data-theme-set]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-theme-set') === mode); });
    try { localStorage.setItem('gc-theme', mode); } catch (e) {}
    if (M) renderLogoVisuals();
  }

  /* ============================== events =============================== */
  var copiedTimers = {};
  function markIconCopied(btn) {
    var key = btn.getAttribute('data-icon');
    var nameEl = btn.querySelector('.icon-name');
    var orig = btn.getAttribute('data-short') || '';
    btn.classList.add('is-copied');
    if (nameEl) nameEl.textContent = t('copiedShort');
    clearTimeout(copiedTimers[key]);
    copiedTimers[key] = setTimeout(function () {
      btn.classList.remove('is-copied');
      if (nameEl) nameEl.textContent = orig;
    }, 1600);
  }

  document.addEventListener('click', function (e) {
    var stBtn = e.target.closest('[data-logo-stage]');
    if (stBtn) {
      var f = stBtn.getAttribute('data-logo-stage');
      var val = stBtn.getAttribute('data-stage-val');
      logoStages[f] = val;
      renderLogoVisuals();
      return;
    }

    var lbBgBtn = e.target.closest('#lbStageSwitch [data-lb-bg]');
    if (lbBgBtn) {
      setLightboxLogoBg(lbBgBtn.getAttribute('data-lb-bg'));
      return;
    }

    if (e.target.closest('#lbClose')) {
      closeLightbox();
      return;
    }

    if (lbDialog && e.target === lbDialog) {
      closeLightbox();
      return;
    }

    var zoomTrigger = e.target.closest('[data-lb-type]');
    if (zoomTrigger) {
      openLightbox(zoomTrigger);
      return;
    }

    var safeBtn = e.target.closest('[data-safe-toggle]');
    if (safeBtn) {
      showSafeAreas = !showSafeAreas;
      renderAppsGuide();
      return;
    }

    var grpBtn = e.target.closest('[data-icon-group]');
    if (grpBtn) {
      iconGroup = grpBtn.getAttribute('data-icon-group');
      renderIconFilters();
      renderIcons($('#iconSearch') ? $('#iconSearch').value : '');
      return;
    }

    var sw = e.target.closest('[data-copy]');
    if (sw) {
      var lbl = sw.getAttribute('data-copy-label');
      copy(sw.getAttribute('data-copy'), lbl ? (lbl + ' ' + t('copied').toLowerCase()) : t('copied'));
      return;
    }

    var ic = e.target.closest('[data-icon]');
    if (ic) {
      var n = ic.getAttribute('data-icon');
      if (ICON_CACHE[n]) { copy(ICON_CACHE[n], t('copiedSvg')); markIconCopied(ic); }
      else {
        fetch('assets/icons/' + n + '.svg' + QV).then(function (r) { return r.text(); })
          .then(function (s) { ICON_CACHE[n] = s; copy(s, t('copiedSvg')); markIconCopied(ic); })
          .catch(function () { toast(t('copyFail')); });
      }
      return;
    }

    var lb = e.target.closest('[data-lang]');
    if (lb) {
      lang = lb.getAttribute('data-lang');
      $$('[data-lang]').forEach(function (b) { b.classList.toggle('is-on', b === lb); });
      applyLang(); return;
    }

    var tb = e.target.closest('[data-theme-set]');
    if (tb) { setTheme(tb.getAttribute('data-theme-set')); return; }

    var mb = e.target.closest('.menu-btn');
    if (mb) {
      var side = $('.side'); var open = side.classList.toggle('is-open');
      mb.setAttribute('aria-expanded', String(open)); return;
    }
    if (e.target.closest('.side a')) {
      $('.side').classList.remove('is-open');
      var m = $('.menu-btn'); if (m) m.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'iconSearch') renderIcons(e.target.value);
  });

  initLightboxRefs();
  if (lbDialog) {
    lbDialog.addEventListener('close', function () {
      if (lastFocusEl && typeof lastFocusEl.focus === 'function') {
        lastFocusEl.focus();
      }
      lastFocusEl = null;
    });
  }

  /* ============================== scroll spy =========================== */
  function spy() {
    var links = $$('.side a'); if (!links.length) return;
    var itens = links.map(function (a) {
      return { a: a, sec: document.querySelector(a.getAttribute('href')) };
    }).filter(function (x) { return x.sec; });
    if (!itens.length) return;

    var barra = document.querySelector('.topbar');
    var LINHA = 140;
    function medirLinha() {
      var h = barra ? barra.getBoundingClientRect().height : 62;
      LINHA = h + 56;
    }
    medirLinha();
    var aceso = null;
    var alvo = null;
    var alvoAte = 0;

    function pintar(x) {
      if (x === aceso) return;
      aceso = x;
      itens.forEach(function (i) { i.a.classList.toggle('is-active', i === x); });
    }

    function calcular() {
      var doc = document.scrollingElement || document.documentElement;
      var noFim = doc.scrollTop >= doc.scrollHeight - innerHeight - 2;

      if (alvo && Date.now() < alvoAte) return pintar(alvo);

      if (noFim) {
        if (alvo && alvo.sec.getBoundingClientRect().bottom > 0) return pintar(alvo);
        return pintar(itens[itens.length - 1]);
      }

      alvo = null;
      var atual = itens[0];
      for (var i = 0; i < itens.length; i++) {
        if (itens[i].sec.getBoundingClientRect().top <= LINHA) atual = itens[i];
      }
      pintar(atual);
    }

    itens.forEach(function (x) {
      x.a.addEventListener('click', function () {
        alvo = x; alvoAte = Date.now() + 800; pintar(x);
      });
    });
    addEventListener('scroll', calcular, { passive: true });
    addEventListener('resize', function () { medirLinha(); calcular(); });
    addEventListener('hashchange', calcular);
    calcular();
  }

  /* ============================== boot ================================= */
  try {
    var savedT = localStorage.getItem('gc-theme');
    if (savedT === 'light' || savedT === 'dark') setTheme(savedT);
    var savedL = localStorage.getItem('gc-lang');
    if (savedL === 'pt' || savedL === 'en') {
      lang = savedL;
      $$('[data-lang]').forEach(function (b) {
        b.classList.toggle('is-on', b.getAttribute('data-lang') === lang); });
    }
  } catch (e) {}

  fetch('assets/data/manifest.json' + QV)
    .then(function (r) { if (!r.ok) throw new Error('manifest ' + r.status); return r.json(); })
    .then(function (data) { M = data; applyLang(); spy(); })
    .catch(function (err) {
      var m = $('#main');
      if (m) m.insertAdjacentHTML('afterbegin',
        '<div class="callout danger" style="margin:24px 0"><h4>Erro ao carregar os dados</h4>' +
        '<p>manifest.json não pôde ser lido (' + esc(err.message) + '). Se você abriu o arquivo ' +
        'direto do disco (file://), use um servidor local: <code>python3 -m http.server</code></p></div>');
    });
})();
