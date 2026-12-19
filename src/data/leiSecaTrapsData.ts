/**
 * BANCO TÁTICO BATE-PRONTO DE LEI SECA • CERTO OU ERRADO (FEATURE #8)
 * 32 afirmações cirúrgicas do edital PMPE / Instituto AOCP destacando
 * exatamente a palavra adulterada pela banca vs a redação real da lei!
 */

export interface LeiSecaTrapCard {
  id: string;
  materia: string;
  artigoRef: string;
  statement: string;
  isTrue: boolean;
  /** Trecho exato dentro de `statement` que a banca adulterou (ou palavra-chave decisiva se for CERTO) */
  highlightSnippet: string;
  /** Texto correto da lei (usado quando isTrue === false para mostrar o contraste) */
  correctText: string;
  explanation: string;
}

export const LEI_SECA_TRAPS: LeiSecaTrapCard[] = [
  {
    id: 'ls_01',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 5º, XI',
    statement: 'A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, a qualquer hora do dia ou da noite, por determinação judicial.',
    isTrue: false,
    highlightSnippet: 'a qualquer hora do dia ou da noite',
    correctText: 'durante o dia',
    explanation: 'Pegadinha clássica da AOCP! Por determinação judicial (mandado), a entrada só é permitida DURANTE O DIA. A qualquer hora só vale para flagrante, desastre ou prestar socorro.'
  },
  {
    id: 'ls_02',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 5º, XLII',
    statement: 'A prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei.',
    isTrue: true,
    highlightSnippet: 'inafiançável e imprescritível, sujeito à pena de reclusão',
    correctText: 'Redação exata da Constituição Federal',
    explanation: 'CORRETO! Regra do RAÇÃO (Racismo + Ação de grupos armados): inafiançáveis e IMPRESCRITÍVEIS. Racismo tem pena de RECLUSÃO (cuidado quando a banca troca por detenção!).'
  },
  {
    id: 'ls_03',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 5º, XLIII',
    statement: 'A lei considerará crimes inafiançáveis e imprescritíveis a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos.',
    isTrue: false,
    highlightSnippet: 'imprescritíveis',
    correctText: 'insuscetíveis de graça ou anistia',
    explanation: 'ARMADILHA MORTAL (3T+H)! Tortura, Tráfico, Terrorismo e Hediondos são inafiançáveis e INSUSCETÍVEIS DE GRAÇA OU ANISTIA — mas NÃO são imprescritíveis (eles prescrevem!).'
  },
  {
    id: 'ls_04',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 144, § 5º',
    statement: 'Às polícias militares cabem a polícia ostensiva e a preservação da ordem pública; aos corpos de bombeiros militares, além das atribuições definidas em lei, incumbe a execução de atividades de defesa civil.',
    isTrue: true,
    highlightSnippet: 'polícia ostensiva e a preservação da ordem pública',
    correctText: 'Redação literal do Art. 144, § 5º da CF/88',
    explanation: 'CORRETO! Polícia Militar = polícia ostensiva + preservação da ordem pública (força auxiliar e reserva do Exército). Polícia Civil = polícia judiciária estadual.'
  },
  {
    id: 'ls_05',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 144, § 6º',
    statement: 'As polícias militares e os corpos de bombeiros militares, forças auxiliares e reserva da União, subordinam-se, juntamente com as polícias civis e as polícias penais estaduais e distrital, aos Governadores dos Estados, do Distrito Federal e dos Territórios.',
    isTrue: false,
    highlightSnippet: 'reserva da União',
    correctText: 'reserva do Exército',
    explanation: 'A banca trocou uma única palavra! A CF/88 diz expressamente "forças auxiliares e reserva do EXÉRCITO", e não da União ou das Forças Armadas.'
  },
  {
    id: 'ls_06',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 5º, XVI',
    statement: 'Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, desde que obtenham autorização prévia da autoridade policial competente.',
    isTrue: false,
    highlightSnippet: 'desde que obtenham autorização prévia',
    correctText: 'independentemente de autorização, sendo apenas exigido prévio aviso',
    explanation: 'Clássico da AOCP! O direito de reunião INDEPENDE de autorização; exige apenas PRÉVIO AVISO à autoridade competente e não frustrar outra reunião anterior.'
  },
  {
    id: 'ls_07',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 5º, LXVIII',
    statement: 'Conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder.',
    isTrue: true,
    highlightSnippet: 'liberdade de locomoção',
    correctText: 'Redação exata da CF/88',
    explanation: 'CORRETO! Habeas Corpus protege a liberdade de locomoção (ir, vir e permanecer), sendo ação gratuita.'
  },
  {
    id: 'ls_08',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 5º, LXI',
    statement: 'Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, inclusive nos casos de transgressão militar ou crime propriamente militar.',
    isTrue: false,
    highlightSnippet: 'inclusive nos casos de transgressão militar',
    correctText: 'salvo nos casos de transgressão militar ou crime propriamente militar',
    explanation: 'Troca fatal de "SALVO" por "INCLUSIVE"! Transgressão militar e crime propriamente militar são EXCEÇÕES constitucionais à exigência de ordem judicial prévia.'
  },
  {
    id: 'ls_09',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 37, § 6º',
    statement: 'As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
    isTrue: true,
    highlightSnippet: 'direito de regresso contra o responsável nos casos de dolo ou culpa',
    correctText: 'Redação exata do Art. 37, § 6º',
    explanation: 'CORRETO! Responsabilidade do Estado = OBJETIVA (independe de dolo/culpa). Ação regressiva contra o policial/agente = SUBJETIVA (exige dolo ou culpa).'
  },
  {
    id: 'ls_10',
    materia: 'Direito Constitucional',
    artigoRef: 'CF/88, Art. 142, § 3º, IV',
    statement: 'Ao militar das Forças Armadas e aos militares dos Estados são proibidas a sindicalização e a greve, sendo-lhes permitida a filiação a partidos políticos enquanto em serviço ativo.',
    isTrue: false,
    highlightSnippet: 'permitida a filiação a partidos políticos enquanto em serviço ativo',
    correctText: 'proibida a filiação a partidos políticos enquanto em serviço ativo',
    explanation: 'ERRADO! Militar em serviço ativo NÃO pode fazer greve, NÃO pode sindicalizar-se e NÃO pode filiar-se a partidos políticos (Art. 142, § 3º, IV e V c/c Art. 42, § 1º).'
  },
  {
    id: 'ls_11',
    materia: 'Lei Maria da Penha',
    artigoRef: 'Lei 11.340/06, Art. 12-C',
    statement: 'Verificada a existência de risco atual ou iminente à vida ou à integridade física ou psicológica da mulher, o agressor será imediatamente afastado do lar pelo delegado de polícia, quando o Município não for sede de comarca, ou pelo policial, quando o Município não for sede de comarca e não houver delegado disponível no momento da denúncia.',
    isTrue: true,
    highlightSnippet: 'pelo policial, quando o Município não for sede de comarca e não houver delegado disponível',
    correctText: 'Redação exata do Art. 12-C, III',
    explanation: 'CORRETO! O policial (PM) pode afastar o agressor do lar se o município NÃO for sede de comarca E NÃO houver delegado disponível — comunicando o juiz em até 24 horas.'
  },
  {
    id: 'ls_12',
    materia: 'Lei Maria da Penha',
    artigoRef: 'Lei 11.340/06, Art. 12-C, § 1º',
    statement: 'Quando o delegado de polícia ou o policial determinar o afastamento do agressor do lar na forma do Art. 12-C, o juiz será comunicado no prazo máximo de 48 horas e decidirá, em igual prazo, sobre a manutenção ou revogação da medida.',
    isTrue: false,
    highlightSnippet: 'prazo máximo de 48 horas',
    correctText: 'prazo máximo de 24 horas',
    explanation: 'PEGADINHA DE PRAZO! No Art. 12-C, § 1º o prazo é de **24 HORAS** para comunicar o juiz e **24 HORAS** para o juiz decidir (48h é o prazo do Art. 18 para pedido de medidas protetivas!).'
  },
  {
    id: 'ls_13',
    materia: 'Lei Maria da Penha',
    artigoRef: 'Lei 11.340/06, Art. 17',
    statement: 'É vedada a aplicação, nos casos de violência doméstica e familiar contra a mulher, de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique o pagamento isolado de multa.',
    isTrue: true,
    highlightSnippet: 'vedada a aplicação... de penas de cesta básica... pagamento isolado de multa',
    correctText: 'Redação exata do Art. 17',
    explanation: 'CORRETO! Jamais cabe cesta básica, prestação pecuniária ou multa isolada na Lei Maria da Penha, e também não se aplica a Lei 9.099/95 (JECRIM).'
  },
  {
    id: 'ls_14',
    materia: 'Lei Maria da Penha',
    artigoRef: 'Lei 11.340/06, Art. 24-A',
    statement: 'O crime de descumprimento de medida protetiva de urgência admite fiança concedida pela autoridade policial na delegacia quando o agressor for réu primário.',
    isTrue: false,
    highlightSnippet: 'admite fiança concedida pela autoridade policial',
    correctText: 'somente a autoridade judicial poderá conceder fiança',
    explanation: 'ERRADO! Na hipótese de prisão em flagrante pelo descumprimento de medida protetiva (Art. 24-A, § 2º), APENAS o JUIZ pode conceder fiança — delegado nunca!'
  },
  {
    id: 'ls_15',
    materia: 'Lei de Tortura',
    artigoRef: 'Lei 9.455/97, Art. 1º, § 2º',
    statement: 'Aquele que se omite em face das condutas de tortura, quando tinha o dever de evitá-las ou apurá-las, incorre na mesma pena de reclusão de 2 a 8 anos prevista para o autor da tortura.',
    isTrue: false,
    highlightSnippet: 'mesma pena de reclusão de 2 a 8 anos',
    correctText: 'pena de detenção de 1 a 4 anos',
    explanation: 'CLÁSSICO DE PROVA PM! A tortura por omissão (Art. 1º, § 2º) tem pena MENOR: DETENÇÃO de 1 a 4 anos (e não a mesma pena de reclusão de 2 a 8 anos!).'
  },
  {
    id: 'ls_16',
    materia: 'Lei de Tortura',
    artigoRef: 'Lei 9.455/97, Art. 1º, § 5º',
    statement: 'A condenação pelo crime de tortura acarretará a perda do cargo, função ou emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada.',
    isTrue: true,
    highlightSnippet: 'perda do cargo... pelo dobro do prazo da pena aplicada',
    correctText: 'Redação exata do Art. 1º, § 5º (efeito automático!)',
    explanation: 'CORRETO! Na Lei de Tortura a perda do cargo é AUTOMÁTICA e a interdição é pelo DOBRO do prazo da pena aplicada.'
  },
  {
    id: 'ls_17',
    materia: 'Lei de Tortura',
    artigoRef: 'Lei 9.455/97, Art. 2º',
    statement: 'O disposto na Lei de Tortura aplica-se ainda quando o crime não tenha sido cometido em território nacional, sendo a vítima brasileira ou encontrando-se o agente em local sob jurisdição brasileira.',
    isTrue: true,
    highlightSnippet: 'ainda quando o crime não tenha sido cometido em território nacional',
    correctText: 'Extraterritorialidade incondicionada da Lei 9.455/97',
    explanation: 'CORRETO! Extraterritorialidade da Lei de Tortura: vale mesmo fora do Brasil se a vítima for brasileira OU se o agente estiver sob jurisdição brasileira.'
  },
  {
    id: 'ls_18',
    materia: 'Abuso de Autoridade',
    artigoRef: 'Lei 13.869/19, Art. 1º, § 1º',
    statement: 'Os crimes previstos na Lei de Abuso de Autoridade exigem finalidade específica de prejudicar outrem, beneficiar a si mesmo ou a terceiro, ou agir por mero capricho ou satisfação pessoal, admitindo-se também a modalidade culposa por negligência grave.',
    isTrue: false,
    highlightSnippet: 'admitindo-se também a modalidade culposa',
    correctText: 'NÃO admite modalidade culposa (exige dolo específico!)',
    explanation: 'PEGADINHA CERTA EM CONCURSO! Não existe abuso de autoridade CULPOSO; exige sempre DOLO ESPECÍFICO (prejudicar, beneficiar ou mero capricho/satisfação pessoal).'
  },
  {
    id: 'ls_19',
    materia: 'Abuso de Autoridade',
    artigoRef: 'Lei 13.869/19, Art. 4º, parágrafo único',
    statement: 'Na Lei de Abuso de Autoridade, a perda do cargo, do mandato ou da função pública é efeito automático da primeira condenação criminal.',
    isTrue: false,
    highlightSnippet: 'efeito automático da primeira condenação',
    correctText: 'NÃO é automático e depende de REINCIDÊNCIA em crime de abuso de autoridade',
    explanation: 'CONFRONTO MORTAL: na Tortura a perda do cargo é AUTOMÁTICA; no Abuso de Autoridade NÃO é automática — deve ser motivada na sentença e exige REINCIDÊNCIA em abuso de autoridade!'
  },
  {
    id: 'ls_20',
    materia: 'Abuso de Autoridade',
    artigoRef: 'Lei 13.869/19, Art. 3º',
    statement: 'Os crimes previstos na Lei de Abuso de Autoridade são de ação penal pública incondicionada.',
    isTrue: true,
    highlightSnippet: 'ação penal pública incondicionada',
    correctText: 'Redação exata do Art. 3º',
    explanation: 'CORRETO! Ação penal pública incondicionada (cabendo ação penal privada subsidiária da pública se o MP ficar inerte no prazo legal).'
  },
  {
    id: 'ls_21',
    materia: 'Lei de Drogas',
    artigoRef: 'Lei 11.343/06, Art. 28',
    statement: 'Quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo, para consumo pessoal, drogas sem autorização será submetido a pena de detenção de 6 meses a 1 ano, além de advertência e prestação de serviços à comunidade.',
    isTrue: false,
    highlightSnippet: 'pena de detenção de 6 meses a 1 ano',
    correctText: 'NÃO há pena privativa de liberdade (apenas advertência, prestação de serviços ou medida educativa)',
    explanation: 'ERRADO! O porte para consumo pessoal (Art. 28) NÃO prevê prisão (nem reclusão nem detenção)! Só cabem advertência, prestação de serviços à comunidade e medida educativa.'
  },
  {
    id: 'ls_22',
    materia: 'Crimes Hediondos',
    artigoRef: 'Lei 8.072/90, Art. 2º',
    statement: 'Os crimes hediondos, a prática da tortura, o tráfico ilícito de entorpecentes e o terrorismo são insuscetíveis de anistia, graça, indulto e fiança.',
    isTrue: true,
    highlightSnippet: 'insuscetíveis de anistia, graça, indulto e fiança',
    correctText: 'Redação exata da Lei 8.072/90 (lembre-se: CF cita graça/anistia; a Lei acrescenta indulto!)',
    explanation: 'CORRETO! Na Lei 8.072/90 são proibidos G.A.I.F. (Graça, Anistia, Indulto e Fiança). Cuidado: liberdade provisória SEM fiança pode ser analisada pelo juiz!'
  },
  {
    id: 'ls_23',
    materia: 'Estatuto PMPE',
    artigoRef: 'Lei 6.783/74 (Estatuto PMPE)',
    statement: 'A hierarquia e a disciplina são a base institucional da Polícia Militar de Pernambuco, crescendo a autoridade e a responsabilidade com a elevação do grau hierárquico.',
    isTrue: true,
    highlightSnippet: 'hierarquia e a disciplina são a base institucional',
    correctText: 'Princípio basilar do Estatuto dos Policiais Militares de PE',
    explanation: 'CORRETO! Hierarquia (ordenação da autoridade em níveis diferentes) e Disciplina (rigorosa observância das leis e regulamentos) formam a base da PMPE.'
  },
  {
    id: 'ls_24',
    materia: 'Estatuto PMPE',
    artigoRef: 'Lei 6.783/74 (Estatuto PMPE)',
    statement: 'No Estatuto da PMPE, o posto é o grau hierárquico conferido às Praças (Soldados, Cabos e Sargentos), enquanto a graduação é o grau hierárquico privativo dos Oficiais.',
    isTrue: false,
    highlightSnippet: 'posto é o grau hierárquico conferido às Praças... graduação é... dos Oficiais',
    correctText: 'POSTO = Oficiais (Governador) | GRADUAÇÃO = Praças (Comandante-Geral)',
    explanation: 'INVERTEU TUDO! Pegadinha nº 1 de legislação militar: POSTO é de OFICIAL (carta-patente do Governador) e GRADUAÇÃO é de PRAÇA (Soldado a Subtenente)!'
  },
  {
    id: 'ls_25',
    materia: 'Estatuto PMPE',
    artigoRef: 'CDME-PE (Lei 11.817/00)',
    statement: 'No Código Disciplinar dos Militares do Estado de Pernambuco, o pedido de reconsideração de ato é dirigido à autoridade superior àquela que aplicou a sanção disciplinar.',
    isTrue: false,
    highlightSnippet: 'dirigido à autoridade superior àquela que aplicou',
    correctText: 'dirigido à MESMA autoridade que proferiu a decisão',
    explanation: 'PEGADINHA CLÁSSICA DO CDME-PE! Reconsideração de ato é dirigida à PRÓPRIA autoridade que aplicou a punição; o recurso à autoridade superior é o Recurso Disciplinar / Queixa.'
  },
  {
    id: 'ls_26',
    materia: 'Estatuto do Desarmamento',
    artigoRef: 'Lei 10.826/03, Art. 12 vs Art. 14',
    statement: 'Manter sob sua guarda arma de fogo de uso permitido, sem autorização, no interior de sua residência caracteriza o crime de porte ilegal de arma de fogo de uso permitido.',
    isTrue: false,
    highlightSnippet: 'porte ilegal de arma de fogo',
    correctText: 'POSSE irregular de arma de fogo de uso permitido (Art. 12, detenção de 1 a 3 anos)',
    explanation: 'DIFERENÇA DECISIVA! Dentro de casa ou no local de trabalho (sendo titular/responsável) = POSSE IRREGULAR (Art. 12). Na rua/veículo = PORTE ILEGAL (Art. 14, reclusão de 2 a 4 anos)!'
  },
  {
    id: 'ls_27',
    materia: 'ECA (Lei 8.069/90)',
    artigoRef: 'ECA, Art. 2º',
    statement: 'Considera-se criança, para os efeitos do Estatuto da Criança e do Adolescente, a pessoa até doze anos de idade incompletos, e adolescente aquela entre doze e dezoito anos de idade.',
    isTrue: true,
    highlightSnippet: 'até doze anos de idade incompletos... entre doze e dezoito anos',
    correctText: 'Redação exata do Art. 2º do ECA',
    explanation: 'CORRETO! Criança = até 12 anos INCOMPLETOS (11 anos, 11 meses e 29 dias). Fez 12 anos completos já é ADOLESCENTE! A banca ama trocar "incompletos" por "completos".'
  },
  {
    id: 'ls_28',
    materia: 'ECA (Lei 8.069/90)',
    artigoRef: 'ECA, Art. 121, § 3º',
    statement: 'Em nenhuma hipótese o período máximo de internação de adolescente infrator excederá a 5 (cinco) anos, devendo a liberação ser compulsória aos 21 anos de idade.',
    isTrue: false,
    highlightSnippet: 'excederá a 5 (cinco) anos',
    correctText: 'excederá a 3 (três) anos',
    explanation: 'TROCA DE PRAZO! Internação máxima no ECA = **3 ANOS** (com reavaliação obrigatória no máximo a cada 6 meses e liberação compulsória aos 21 anos).'
  },
  {
    id: 'ls_29',
    materia: 'Direitos Humanos',
    artigoRef: 'CF/88, Art. 5º, § 3º',
    statement: 'Os tratados e convenções internacionais sobre direitos humanos que forem aprovados, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, serão equivalentes às emendas constitucionais.',
    isTrue: true,
    highlightSnippet: 'dois turnos, por três quintos... equivalentes às emendas constitucionais',
    correctText: 'Quórum qualificado de Emenda Constitucional (2 turnos + 3/5)',
    explanation: 'CORRETO! Regra do 2x3/5 = status de Emenda Constitucional. Se aprovados por rito comum (como o Pacto de São José da Costa Rica), têm status SUPRALEGAL (acima das leis, abaixo da CF).'
  },
  {
    id: 'ls_30',
    materia: 'Direitos Humanos',
    artigoRef: 'Pacto de São José da Costa Rica (CADH)',
    statement: 'Conforme a Convenção Americana sobre Direitos Humanos (Pacto de São José da Costa Rica), admite-se a prisão civil por dívida tanto do devedor de pensão alimentícia quanto do depositário infiel.',
    isTrue: false,
    highlightSnippet: 'quanto do depositário infiel',
    correctText: 'SOMENTE por inadimplemento de obrigação alimentar (Súmula Vinculante 25 STF)',
    explanation: 'ERRADO! A Súmula Vinculante 25 do STF, aplicando o Pacto de São José (status supralegal), tornou ILÍCITA a prisão civil do depositário infiel. Só existe prisão civil por dívida de ALIMENTOS!'
  },
  {
    id: 'ls_31',
    materia: 'História de Pernambuco',
    artigoRef: 'Revolução Pernambucana (1817) vs Confederação do Equador (1824)',
    statement: 'A Confederação do Equador ocorreu em 1824 como reação ao autoritarismo de Dom Pedro I e à outorga da Constituição de 1824, tendo Frei Caneca como um de seus principais líderes e mártires.',
    isTrue: true,
    highlightSnippet: '1824... outorga da Constituição de 1824... Frei Caneca',
    correctText: 'Fato histórico exato cobrado pela AOCP',
    explanation: 'CORRETO! Não confunda: 1817 = Revolução Pernambucana (contra D. João VI, período joanino); 1824 = Confederação do Equador (contra D. Pedro I, 1º Reinado, Frei Caneca!).'
  },
  {
    id: 'ls_32',
    materia: 'Raciocínio Lógico (RLM)',
    artigoRef: 'Negação do Condicional (Se P, então Q)',
    statement: 'A negação lógica da proposição composta "Se o policial treina, então ele é aprovado" equivale corretamente a "Se o policial não treina, então ele não é aprovado".',
    isTrue: false,
    highlightSnippet: 'Se o policial não treina, então ele não é aprovado',
    correctText: 'Regra do MANÉ: "O policial treina E NÃO é aprovado" (P ∧ ~Q)',
    explanation: 'ARMADILHA CLÁSSICA DE RLM! A negação de "Se P, então Q" NUNCA é outro "Se... então"! Aplique a regra do MANÉ (MAntém a 1ª E NEga a 2ª): "O policial treina E ele NÃO é aprovado".'
  }
];
