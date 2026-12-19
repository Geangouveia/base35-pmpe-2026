import type { QuizQuestion } from '../../types/game';

/**
 * CADERNO BASE 35 (200 QUESTÕES INÉDITAS — INSTITUTO AOCP • PMPE 2026 SOLDADO)
 * Bloco III — Parte B (50 Questões: 25 Legislação Extravagante + 25 Legislação da PMPE)
 * 100% autorais, atualizadas (incl. Leis 14.532/23, 14.550/23, 14.751/23, 14.811/24, 14.994/24 e STF RE 635.659)
 */
export const BASE35_200_BLOCO3B: QuizQuestion[] = [
  // =========================================================================
  // LEGISLAÇÃO EXTRAVAGANTE (25 QUESTÕES: base35_200_ext_001 a base35_200_ext_025)
  // =========================================================================
  {
    id: 'base35_200_ext_001',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 13.869/2019 (Abuso de Autoridade) • Efeitos da Condenação (Art. 4º)',
    question:
      'Um agente público primário foi condenado definitivamente pela prática de crime previsto na Lei nº 13.869/2019 (Lei de Abuso de Autoridade), após agir com a finalidade específica de prejudicar um desafeto durante diligência. Considerando o regime jurídico dos efeitos da condenação estabelecido no art. 4º do referido diploma legal, assinale a alternativa correta.',
    options: [
      'A perda do cargo público opera-se de forma automática como efeito imediato de qualquer condenação transitada em julgado por abuso de autoridade, independentemente de fundamentação na sentença.',
      'A inabilitação para o exercício de cargo, mandato ou função pública poderá ser decretada pelo prazo de 2 a 8 anos, bastando que o juiz a fundamente na primeira condenação do réu.',
      'A perda do cargo, do mandato ou da função pública e a inabilitação para seu exercício pelo período de 1 a 5 anos são efeitos condicionados à ocorrência de reincidência em crime de abuso de autoridade e não são automáticos, devendo ser declarados motivadamente na sentença.',
      'A obrigação de indenizar o dano causado pelo crime somente pode ser reconhecida na sentença penal condenatória caso o acusado seja reincidente específico em crimes contra a Administração Pública.',
      'A sentença condenatória por abuso de autoridade impede a aplicação de penas restritivas de direitos substitutivas, obrigando o cumprimento inicial da reprimenda em regime fechado.'
    ],
    correctIndex: 2,
    explanation:
      'Nos termos do art. 4º, parágrafo único, da Lei nº 13.869/2019, os efeitos previstos nos incisos II (inabilitação para o exercício de cargo, mandato ou função pública, pelo período de 1 a 5 anos) e III (perda do cargo, do mandato ou da função pública) são condicionados à ocorrência de reincidência em crime de abuso de autoridade e NÃO são automáticos, devendo ser declarados motivadamente na sentença. Já o dever de tornar certa a obrigação de indenizar (inciso I) não exige reincidência.',
    fundamentacaoLegal: 'Lei nº 13.869/2019, art. 4º, incisos I, II e III, e parágrafo único.',
    hint: 'Lembre-se do duplo requisito para perder o cargo ou ficar inabilitado (1 a 5 anos) na Lei de Abuso: reincidência específica em abuso + declaração motivada!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Abuso de Autoridade (Art. 4º): Perda do cargo e inabilitação (1 a 5 anos) = NÃO automáticos + EXIGEM reincidência em abuso + motivação na sentença.',
    analiseAlternativas: {
      A: 'Incorreta. A perda automática do cargo ocorre na Lei de Tortura (Lei 9.455/97), mas na Lei 13.869/19 exige motivação e reincidência em abuso.',
      B: 'Incorreta. O prazo da inabilitação é de 1 a 5 anos (e não 2 a 8 anos) e exige reincidência em crime de abuso de autoridade.',
      C: 'Correta. Reproduz com exatidão os incisos II e III combinados com o parágrafo único do art. 4º da Lei nº 13.869/2019.',
      D: 'Incorreta. Tornar certa a obrigação de indenizar (art. 4º, I) é efeito da condenação aplicável já na primeira condenação, mediante requerimento do ofendido para fixação de valor mínimo.',
      E: 'Incorreta. O art. 5º da Lei 13.869/19 admite expressamente penas restritivas de direitos substitutivas (prestação de serviços à comunidade e suspensão do exercício do cargo de 1 a 6 meses).'
    },
    porqueErrou: {
      0: 'Você confundiu a Lei de Abuso de Autoridade com a Lei de Tortura: no abuso (art. 4º, parágrafo único), a perda do cargo nunca é automática e exige reincidência em abuso.',
      1: 'Atente aos dois erros: o prazo da inabilitação no art. 4º, II é de 1 a 5 anos, e não basta ser réu primário — exige-se reincidência em crime de abuso de autoridade.',
      3: 'O requisito da reincidência em abuso de autoridade aplica-se apenas aos incisos II e III (inabilitação e perda do cargo), não ao dever de indenizar previsto no inciso I.',
      4: 'O art. 5º da Lei nº 13.869/2019 prevê expressamente a possibilidade de substituição da pena privativa de liberdade por restritivas de direitos.'
    }
  },
  {
    id: 'base35_200_ext_002',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 13.869/2019 (Abuso de Autoridade) • Interrogatório no Repouso Noturno (Art. 18)',
    question:
      'Durante plantão policial às 23h40, uma autoridade decide submeter um indivíduo recolhido à carceragem desde a semana anterior (em cumprimento de mandado de prisão preventiva) a interrogatório policial, com o propósito deliberado de constrangê-lo e prejudicá-lo, mesmo diante da recusa expressa do custodiado e sem assistência defensiva. À luz do art. 18 da Lei nº 13.869/2019, a conduta:',
    options: [
      'Configura crime de abuso de autoridade por submeter o preso a interrogatório policial durante o período de repouso noturno, pois não se trata de captura em flagrante delito nem houve consentimento do preso devidamente assistido.',
      'É penalmente atípica, visto que a Lei de Abuso de Autoridade autoriza o interrogatório em qualquer horário quando o preso estiver custodiado por mandado de prisão preventiva.',
      'Somente configuraria crime se o interrogatório fosse realizado entre 0h e 5h da manhã e resultasse em lesão corporal de natureza grave ou gravíssima no interrogado.',
      'Configura exclusivamente infração disciplinar administrativa, uma vez que o interrogatório noturno foi vetado integralmente na redação vigente da Lei nº 13.869/2019.',
      'Exige, para sua consumação, que o preso permaneça sem advogado por mais de 24 horas após o encerramento do termo de declarações.'
    ],
    correctIndex: 0,
    explanation:
      'O art. 18 da Lei nº 13.869/2019 tipifica a conduta de "submeter o preso a interrogatório policial durante o período de repouso noturno, salvo se capturado em flagrante delito ou se ele, devidamente assistido, consentir em prestar declarações" (pena: detenção, de 6 meses a 2 anos, e multa). Como o custodiado estava preso preventivamente há dias, recusou-se e não estava assistido, restou configurado o crime, presente o dolo específico do art. 1º, § 1º.',
    fundamentacaoLegal: 'Lei nº 13.869/2019, art. 1º, § 1º, e art. 18.',
    hint: 'Quais são as DUAS únicas exceções legais para o interrogatório policial durante o repouso noturno?',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Interrogatório noturno (Art. 18) só é lícito em 2 casos: FLAGRANTE delito OU preso ASSISTIDO + CONSENTIMENTO!',
    analiseAlternativas: {
      A: 'Correta. Presentes o dolo específico e o interrogatório no repouso noturno fora das duas exceções legais (flagrante delito ou consentimento devidamente assistido), incide o art. 18.',
      B: 'Incorreta. A prisão preventiva não figura entre as exceções do art. 18; apenas a captura em flagrante delito autoriza o interrogatório noturno sem consentimento.',
      C: 'Incorreta. A lei não fixa janela rígida de 0h a 5h nem exige lesão corporal; o critério é o período de repouso noturno e o crime consuma-se com a submissão ao interrogatório.',
      D: 'Incorreta. O art. 18 está plenamente em vigor na Lei nº 13.869/2019 com pena de detenção de 6 meses a 2 anos e multa.',
      E: 'Incorreta. Não há exigência temporal de 24 horas sem advogado para consumação do crime previsto no art. 18.'
    },
    porqueErrou: {
      1: 'Cuidado com a pegadinha: a exceção do art. 18 vale para captura em FLAGRANTE delito, e não para preso já custodiado por prisão preventiva.',
      2: 'O art. 18 não exige resultado naturalístico de lesão corporal nem restringe o repouso noturno ao intervalo de 0h às 5h.',
      3: 'O art. 18 da Lei nº 13.869/2019 é tipo penal plenamente vigente, punido com detenção de 6 meses a 2 anos e multa.',
      4: 'O delito do art. 18 consuma-se no instante em que o preso é submetido ao interrogatório no período de repouso noturno fora das exceções legais.'
    }
  },
  {
    id: 'base35_200_ext_003',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 13.869/2019 (Abuso de Autoridade) • Inovação Artificiosa em Diligência Policial (Art. 23)',
    question:
      'Durante o atendimento de uma ocorrência no Recife, um agente de segurança pública, com o intuito específico de se eximir de responsabilidade penal e administrativa por disparo indevido realizado no local, altera deliberadamente a cena dos fatos, posicionando uma arma falsa junto ao abordado para simular legítima defesa perante a perícia. Conforme o art. 23 da Lei nº 13.869/2019, essa conduta:',
    options: [
      'Caracteriza mero crime de prevaricação comum, pois a Lei de Abuso de Autoridade não alcança fraudes cometidas antes da instauração formal de processo judicial.',
      'Subsome-se ao crime de denunciação caluniosa, afastando integralmente a aplicação da Lei nº 13.869/2019 por força do princípio da subsidiariedade.',
      'Somente gera responsabilidade civil do Estado, porquanto o agente agiu para autodefesa e não para obter vantagem patrimonial direta.',
      'Configura crime previsto na Lei de Abuso de Autoridade apenas se a fraude enganar efetivamente o juiz sentenciante, tratando-se de crime material.',
      'Enquadra-se no crime de abuso de autoridade de inovar artificiosamente, no curso de diligência, investigação ou processo, o estado de lugar, de coisa ou de pessoa, com o fim de eximir-se de responsabilidade ou de responsabilizar criminalmente alguém ou agravar-lhe a responsabilidade, incidindo inclusive na forma equiparada se tiver o intuito de omitir dados ou informações ou de divulgar dados ou informações incompletos para desviar o curso da investigação.'
    ],
    correctIndex: 4,
    explanation:
      'O art. 23, caput, da Lei nº 13.869/2019 pune com detenção de 1 a 4 anos e multa quem "inovar artificiosamente, no curso de diligência, de investigação ou de processo, o estado de lugar, de coisa ou de pessoa, com o fim de eximir-se de responsabilidade ou de responsabilizar criminalmente alguém ou agravar-lhe a responsabilidade". O parágrafo único estende a mesma pena a quem pratica a conduta com o intuito de eximir-se de responsabilidade civil ou administrativa por excesso praticado no curso de diligência, ou de omitir/divulgar dados incompletos para desviar o curso da investigação.',
    fundamentacaoLegal: 'Lei nº 13.869/2019, art. 23, caput e parágrafo único, incisos I e II.',
    hint: 'Alterar cena de ocorrência ("plantar" arma ou objeto) para se livrar de responsabilidade ou incriminar alguém é crime específico da Lei de Abuso!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 23 da Lei 13.869/19 = "Fraude processual qualificada pelo abuso": vale já na DILIGÊNCIA (não precisa haver processo ainda)!',
    analiseAlternativas: {
      A: 'Incorreta. O art. 23 alcança expressamente a inovação artificiosa já "no curso de diligência", antes mesmo de inquérito ou processo judicial.',
      B: 'Incorreta. Trata-se de norma especial prevista no art. 23 da Lei nº 13.869/2019, e não de denunciação caluniosa (art. 339 do CP).',
      C: 'Incorreta. O dolo específico do art. 1º, § 1º inclui beneficiar a si mesmo, e o art. 23, caput e parágrafo único, I, criminalizam exatamente a fraude para eximir-se de responsabilidade penal, civil ou administrativa.',
      D: 'Incorreta. É crime formal quanto à finalidade especial: basta inovar artificiosamente o estado de lugar, coisa ou pessoa com o fim previsto, não se exigindo que o juiz seja efetivamente enganado.',
      E: 'Correta. Descreve com rigor o tipo penal do art. 23, caput e parágrafo único, da Lei nº 13.869/2019.'
    },
    porqueErrou: {
      0: 'Diferente da fraude processual genérica, o art. 23 da Lei de Abuso de Autoridade abrange expressamente o curso de simples DILIGÊNCIA policial.',
      1: 'Não é denunciação caluniosa, mas tipo penal autônomo de abuso de autoridade previsto no art. 23 da Lei nº 13.869/2019.',
      2: 'Beneficiar a si mesmo (eximir-se de responsabilidade penal, civil ou administrativa) preenche tanto o dolo específico do art. 1º, § 1º quanto o art. 23.',
      3: 'O art. 23 não depende de o juiz vir a ser enganado na sentença; consuma-se com a inovação artificiosa praticada com a finalidade específica.'
    }
  },
  {
    id: 'base35_200_ext_004',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 11.340/2006 (Maria da Penha) • Medidas Protetivas de Urgência e Lei nº 14.550/2023 (Art. 19)',
    question:
      'Com a atualização promovida pela Lei nº 14.550/2023 no art. 19 da Lei Maria da Penha (Lei nº 11.340/2006), o regime jurídico de concessão e vigência das medidas protetivas de urgência passou a dispor expressamente que:',
    options: [
      'A concessão das medidas protetivas fica condicionada à prévia instauração de inquérito policial e ao oferecimento de denúncia pelo Ministério Público.',
      'As medidas protetivas serão concedidas em juízo de cognição sumária a partir do depoimento da ofendida perante a autoridade policial ou da apresentação de suas alegações escritas, independentemente de tipificação penal da violência, de ajuizamento de ação penal ou cível, da existência de inquérito policial ou de registro de boletim de ocorrência, vigorando enquanto persistir risco.',
      'As medidas protetivas têm prazo legal peremptório de 90 dias, extinguindo-se automaticamente caso a vítima não ajuíze ação principal nesse intervalo.',
      'Somente poderão ser deferidas medidas protetivas após a oitiva prévia do suposto agressor, em respeito absoluto ao contraditório prévio, salvo se houver lesão corporal grave comprovada por laudo pericial.',
      'O indeferimento das medidas protetivas é obrigatório sempre que a violência doméstica decorrer de conflito patrimonial sem histórico prévio de agressões físicas.'
    ],
    correctIndex: 1,
    explanation:
      'A Lei nº 14.550/2023 incluiu os §§ 4º, 5º e 6º ao art. 19 da Lei nº 11.340/2006: as medidas protetivas serão concedidas em juízo de cognição sumária a partir do depoimento da ofendida ou de alegações escritas (§ 4º), independem de tipificação penal, ajuizamento de ação penal/cível, inquérito policial ou registro de boletim de ocorrência (§ 5º), e vigorarão enquanto persistir risco à integridade física, psicológica, sexual, patrimonial ou moral da ofendida ou de seus dependentes (§ 6º).',
    fundamentacaoLegal: 'Lei nº 11.340/2006, art. 19, §§ 4º, 5º e 6º (incluídos pela Lei nº 14.550/2023).',
    hint: 'A Lei 14.550/2023 tornou as medidas protetivas autônomas (sem exigir BO, inquérito ou processo) e sem prazo fixo!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 19 §§ 4º-6º (Lei 14.550/23): SEM BO, SEM IP, SEM ação, SEM tipificação penal e SEM prazo fixo — dura ENQUANTO PERSISTIR O RISCO!',
    analiseAlternativas: {
      A: 'Incorreta. O § 5º do art. 19 dispensa expressamente inquérito policial, boletim de ocorrência e ação penal ou cível.',
      B: 'Correta. Sintetiza com perfeição as inovações dos §§ 4º, 5º e 6º do art. 19 da Lei Maria da Penha introduzidas pela Lei nº 14.550/2023.',
      C: 'Incorreta. Não existe prazo legal fixo de 90 dias; nos termos do § 6º, as medidas vigoram enquanto persistir risco à ofendida ou a seus dependentes.',
      D: 'Incorreta. Pelo art. 19, § 1º e § 4º, as medidas protetivas podem ser concedidas de imediato, independentemente de audiência das partes (inaudita altera parte), em cognição sumária.',
      E: 'Incorreta. A Lei Maria da Penha tutela todas as formas de violência (inclusive a patrimonial), e as medidas só podem ser indeferidas em caso de avaliação de inexistência de risco.'
    },
    porqueErrou: {
      0: 'O § 5º do art. 19 (Lei 14.550/2023) expressamente desvinculou as medidas protetivas da existência de inquérito, ação penal ou mesmo boletim de ocorrência.',
      2: 'Não há prazo automático de caducidade de 90 dias; segundo o art. 19, § 6º, as medidas vigoram enquanto persistir risco à integridade da vítima ou dependentes.',
      3: 'As medidas protetivas são medidas de urgência deferidas em juízo de cognição sumária, podendo prescindir de audiência prévia das partes.',
      4: 'A violência patrimonial está expressamente protegida (art. 7º, IV, e art. 19, § 4º), não sendo exigido histórico de agressão física.'
    }
  },
  {
    id: 'base35_200_ext_005',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 11.340/2006 (Maria da Penha) • Descumprimento de Medida Protetiva e Lei nº 14.994/2024 (Art. 24-A)',
    question:
      'Cientificado formalmente de decisão judicial proferida por vara de família que o proibia de se aproximar de sua ex-companheira a menos de 300 metros, um indivíduo comparece ao local de trabalho da vítima e passa a intimidá-la, sendo preso em flagrante por uma guarnição da PMPE. Considerando o art. 24-A da Lei nº 11.340/2006 com a redação atualizada pela Lei nº 14.994/2024 (Pacote Antifeminicídio), assinale a alternativa correta.',
    options: [
      'A conduta é atípica porque a medida protetiva foi deferida por juízo cível (vara de família) e não por juizado criminal especializado.',
      'A pena cominada ao delito permanece de detenção, de 3 meses a 2 anos, podendo o delegado de polícia arbitrar fiança imediatamente na delegacia.',
      'Trata-se de infração penal de menor potencial ofensivo, devendo a guarnição lavrar apenas Termo Circunstanciado de Ocorrência sem condução para flagrante.',
      'A configuração do crime independe da competência civil ou criminal do juiz que deferiu as medidas; a pena atual é de reclusão, de 2 a 5 anos, e multa; e, na hipótese de prisão em flagrante, apenas a autoridade judicial poderá conceder fiança.',
      'A aplicação das sanções previstas no art. 24-A exclui a possibilidade de decretação de prisão preventiva ou de outras sanções cabíveis pelo mesmo contexto fático.'
    ],
    correctIndex: 3,
    explanation:
      'Com a Lei nº 14.994/2024 (Pacote Antifeminicídio), a pena do art. 24-A da Lei Maria da Penha (descumprimento de medida protetiva de urgência) foi elevada de detenção de 3 meses a 2 anos para RECLUSÃO, de 2 (dois) a 5 (cinco) anos, e multa! Ademais, o § 1º dispõe que a configuração do crime independe da competência civil ou criminal do juiz que deferiu as medidas; o § 2º determina que, na prisão em flagrante, APENAS a autoridade judicial poderá conceder fiança; e o § 3º ressalva que o disposto no artigo não exclui a aplicação de outras sanções cabíveis.',
    fundamentacaoLegal: 'Lei nº 11.340/2006, art. 24-A, caput (redação da Lei nº 14.994/2024) e §§ 1º, 2º e 3º.',
    hint: 'Atenção à atualização da Lei 14.994/2024 no art. 24-A: deixou de ser detenção (3m a 2a) e virou RECLUSÃO (2 a 5 anos) + multa, e o Delegado nunca arbitra fiança!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 24-A atualizado (Lei 14.994/24): RECLUSÃO de 2 a 5 anos + multa; juiz cível OU criminal serve; fiança SÓ PELO JUIZ!',
    analiseAlternativas: {
      A: 'Incorreta. O art. 24-A, § 1º dispõe expressamente que a configuração do crime independe da competência civil ou criminal do juiz que deferiu a medida.',
      B: 'Incorreta. A pena antiga (detenção de 3m a 2a) foi revogada pela Lei 14.994/2024 (agora é reclusão de 2 a 5 anos e multa), e o § 2º veda que o delegado arbitre fiança.',
      C: 'Incorreta. Com pena máxima de 5 anos de reclusão (e ainda vedada a Lei 9.099/95 pelo art. 41 da LMP), jamais se trata de infração de menor potencial ofensivo.',
      D: 'Correta. Reúne perfeitamente o caput atualizado pela Lei 14.994/2024 e os §§ 1º e 2º do art. 24-A da Lei nº 11.340/2006.',
      E: 'Incorreta. O § 3º do art. 24-A estabelece que a tipificação do descumprimento não exclui a aplicação de outras sanções cabíveis (como a prisão preventiva do art. 313, III, CPP).'
    },
    porqueErrou: {
      0: 'O § 1º do art. 24-A é expresso: pouco importa se a medida protetiva foi concedida por juiz cível (vara de família) ou criminal.',
      1: 'Cuidado com legislação desatualizada! A Lei nº 14.994/2024 alterou a pena do art. 24-A para reclusão de 2 a 5 anos e multa, e o delegado nunca pôde conceder fiança nesse crime (§ 2º).',
      2: 'Além da vedação geral da Lei 9.099/95 na violência doméstica (art. 41), a pena atual máxima é de 5 anos de reclusão — cabe prisão em flagrante imediata.',
      4: 'O § 3º do art. 24-A prevê o oposto: a aplicação do crime não exclui outras sanções cabíveis.'
    }
  },
  {
    id: 'base35_200_ext_006',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 11.340/2006 (Maria da Penha) • Súmulas do STJ (536, 542, 588, 589 e 600) e Art. 17',
    question:
      'Um homem agrediu sua namorada em via pública motivado por ciúmes, causando-lhe lesão corporal de natureza leve. Embora o casal jamais tenha residido sob o mesmo teto, a defesa requereu o afastamento da Lei Maria da Penha, a extinção da punibilidade por retratação da ofendida na delegacia e, subsidiariamente, a aplicação da suspensão condicional do processo ou a substituição da pena por doação de cestas básicas. À luz da Lei nº 11.340/2006 e das súmulas do STJ, assinale a afirmativa correta.',
    options: [
      'Todos os pedidos defensivos devem ser rejeitados, pois a incidência da Lei Maria da Penha independe de coabitação (Súmula 600/STJ), a ação penal na lesão corporal contra mulher em contexto doméstico é pública incondicionada (Súmula 542/STJ), são inaplicáveis a suspensão condicional do processo (Súmula 536/STJ) e a substituição por pena restritiva de direitos em crime com violência (Súmula 588/STJ), sendo vedada a pena de cesta básica (art. 17).',
      'A ausência de coabitação impede a incidência da Lei Maria da Penha no namoro, deslocando o caso para o Juizado Especial Criminal com possibilidade de transação penal.',
      'Por se tratar de lesão corporal de natureza leve, a ação penal é pública condicionada à representação, de modo que a retratação na delegacia de polícia extingue a punibilidade.',
      'Embora aplicável a Lei Maria da Penha, o juiz poderá substituir a pena privativa de liberdade por prestação pecuniária ou doação de cestas básicas caso o agressor seja primário e de bons antecedentes.',
      'Aplica-se o princípio da insignificância quando a lesão corporal leve não exigir internação hospitalar, desde que a vítima manifeste perdão expresso em audiência.'
    ],
    correctIndex: 0,
    explanation:
      'A questão reúne cinco pilares sumulados pelo STJ e o art. 17 da LMP: (1) Súmula 600/STJ: para a configuração da violência doméstica e familiar, não se exige a coabitação entre autor e vítima (alcança namoro); (2) Súmula 542/STJ: a ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é pública incondicionada (irrelevante a retratação); (3) Súmula 536/STJ: a suspensão condicional do processo e a transação penal não se aplicam aos delitos sujeitos ao rito da LMP; (4) Súmula 588/STJ: a prática de crime ou contravenção penal contra a mulher com violência ou grave ameaça no ambiente doméstico impossibilita a substituição da pena privativa de liberdade por restritiva de direitos; (5) Súmula 589/STJ: é inaplicável o princípio da insignificância; (6) Art. 17 da LMP: é vedada a aplicação de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique pagamento isolado de multa.',
    fundamentacaoLegal: 'Lei nº 11.340/2006, arts. 5º, III, 17 e 41; Súmulas 536, 542, 588, 589 e 600 do STJ.',
    hint: 'Revise o combo de Súmulas do STJ sobre Maria da Penha: sem coabitação (600), ação incondicionada (542), sem sursis/transação (536), sem PRD (588), sem insignificância (589) e sem cesta básica (Art. 17)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Combo STJ na LMP: 600 (sem coabitação) • 542 (lesão = incondicionada) • 536 (sem JECrim) • 588 (sem PRD) • 589 (sem insignificância) • Art. 17 (sem cesta básica).',
    analiseAlternativas: {
      A: 'Correta. Aplica com absoluta precisão todas as súmulas pertinentes do STJ e a vedação expressa do art. 17 da Lei nº 11.340/2006.',
      B: 'Incorreta. Contraria frontalmente a Súmula 600 do STJ (dispensa coabitação) e o art. 5º, III (relação íntima de afeto).',
      C: 'Incorreta. Pela Súmula 542 do STJ e ADI 4.424/STF, a ação penal na lesão corporal em contexto da LMP é pública incondicionada (mesmo a leve ou culposa).',
      D: 'Incorreta. Viola simultaneamente o art. 17 da LMP (vedação expressa de cesta básica e prestação pecuniária) e a Súmula 588 do STJ.',
      E: 'Incorreta. Contraria a Súmula 589 do STJ, segundo a qual é inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas.'
    },
    porqueErrou: {
      1: 'Pela Súmula 600 do STJ, não é necessária coabitação para incidir a Lei Maria da Penha; relações de namoro estão abrangidas pelo art. 5º, III.',
      2: 'A lesão corporal (mesmo leve) na violência doméstica é de ação penal pública INCONDICIONADA (Súmula 542/STJ), não cabendo retratação.',
      3: 'O art. 17 da LMP proíbe expressamente penas de cesta básica ou prestação pecuniária, e a Súmula 588/STJ veda substituição por restritiva de direitos em crime com violência ou grave ameaça.',
      4: 'A Súmula 589 do STJ proíbe expressamente a aplicação do princípio da insignificância nos crimes e contravenções praticados contra a mulher no âmbito doméstico.'
    }
  },
  {
    id: 'base35_200_ext_007',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 11.343/2006 (Lei de Drogas) • Art. 28, § 2º e Tese do STF no RE 635.659 (Tema 506)',
    question:
      'Durante patrulhamento tático em Olinda, policiais militares abordam um indivíduo portando 22 gramas de maconha (*Cannabis sativa*), porém acondicionados em 18 porções individualizadas, acompanhados de balança de precisão, rolo de papel filme e caderno com anotações de vendas e valores. À luz do art. 28, § 2º, da Lei nº 11.343/2006 e da tese fixada pelo STF no RE 635.659 (Tema 506), assinale a alternativa correta.',
    options: [
      'A guarnição está legalmente proibida de efetuar prisão em flagrante por tráfico, pois o STF fixou presunção absoluta de uso pessoal para qualquer quantidade de maconha inferior a 40 gramas.',
      'O porte de maconha para consumo pessoal passou a ser considerado conduta plenamente lícita no Brasil, não autorizando sequer a apreensão da substância pela Polícia Militar.',
      'Embora o STF tenha estabelecido o patamar de 40 gramas de maconha (ou 6 plantas-fêmeas) como critério de presunção relativa para diferenciar usuário de traficante, a presença de elementos concretos indicativos de mercancia — como balança de precisão, fracionamento e contabilidade do tráfico — afasta essa presunção e autoriza a prisão em flagrante por tráfico de drogas.',
      'O entendimento do STF no Tema 506 estendeu automaticamente o limite quantitativo de 40 gramas a todas as drogas ilícitas, incluindo cocaína, crack e entorpecentes sintéticos.',
      'Ainda que reconhecido o porte exclusivo para consumo pessoal de maconha sem indícios de tráfico, o agente continua respondendo criminalmente e sofre reincidência penal para fins de futuros processos.'
    ],
    correctIndex: 2,
    explanation:
      'No julgamento do RE 635.659 (Tema 506), o STF decidiu que não comete infração penal quem adquire, guarda, deposita, transporta ou traz consigo, para consumo pessoal, a substância *Cannabis sativa* (maconha), configurando ilícito extrapenal/administrativo (sem repercussão penal nem reincidência), sujeito à apreensão da droga e às medidas educativas de advertência e comparecimento a programa educativo. Fixou-se presunção RELATIVA de usuário até 40 gramas ou 6 plantas-fêmeas: havendo elementos concretos de traficância (balança, fracionamento, anotações — art. 28, § 2º), a presunção é afastada e cabe prisão em flagrante por tráfico (art. 33)!',
    fundamentacaoLegal: 'Lei nº 11.343/2006, arts. 28, § 2º, e 33; STF, RE 635.659 (Tema 506 da Repercussão Geral).',
    hint: 'O limite de 40g (ou 6 plantas-fêmeas) fixado pelo STF gera presunção RELATIVA (e não absoluta) e vale especificamente para a maconha!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'STF Tema 506 (Maconha): 40g ou 6 plantas-fêmeas = presunção RELATIVA de usuário! Balança + fracionamento + contabilidade derrubam a presunção → Flagrante por TRÁFICO!',
    analiseAlternativas: {
      A: 'Incorreta. A presunção de até 40 gramas é RELATIVA, podendo ser elidida pela autoridade policial ou judicial mediante indícios concretos de mercancia.',
      B: 'Incorreta. O porte de maconha para uso pessoal permanece um ilícito extrapenal/administrativo, mantendo-se o dever policial de apreender a droga e aplicar as sanções educativas.',
      C: 'Correta. Reflete fielmente a tese fixada pelo Plenário do STF no RE 635.659 (Tema 506) conjugada aos critérios do art. 28, § 2º, da Lei nº 11.343/2006.',
      D: 'Incorreta. A decisão do STF restringe-se expressamente à *Cannabis sativa* (maconha), não se estendendo a cocaína, crack ou outras drogas.',
      E: 'Incorreta. O STF definiu que o porte de maconha para consumo pessoal não possui natureza penal, logo não gera antecedentes criminais nem reincidência.'
    },
    porqueErrou: {
      0: 'A pegadinha está na palavra "absoluta": o STF definiu que o limite de 40g gera presunção RELATIVA, afastada quando há provas concretas de tráfico (balança, porções, contabilidade).',
      1: 'O STF não legalizou a maconha: a conduta segue ilícita na esfera administrativa/extrapenal, impondo a apreensão da substância pela polícia.',
      3: 'O Tema 506 do STF aplica-se exclusivamente à maconha (*Cannabis sativa*), não abrangendo cocaína, crack ou demais entorpecentes.',
      4: 'Para o porte pessoal de maconha (sem mercancia), o STF afastou a natureza penal e todos os efeitos penais secundários, como reincidência e antecedentes.'
    }
  },
  {
    id: 'base35_200_ext_008',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 11.343/2006 (Lei de Drogas) • Tráfico Privilegiado (Art. 33, § 4º) vs. Associação para o Tráfico (Art. 35)',
    question:
      'A respeito do tráfico privilegiado (art. 33, § 4º) e da associação para o tráfico (art. 35), ambos previstos na Lei nº 11.343/2006, considerando a legislação atual e a jurisprudência consolidada dos tribunais superiores, assinale a alternativa correta.',
    options: [
      'A caracterização do crime de associação para o tráfico (art. 35) exige a reunião mínima de quatro agentes estruturalmente ordenados e com divisão de tarefas.',
      'O tráfico privilegiado conserva natureza equiparada a crime hediondo, exigindo cumprimento de 40% da pena para progressão de regime ao réu primário.',
      'O condenado concomitantemente por tráfico de drogas (art. 33) e associação para o tráfico (art. 35) faz jus automaticamente à causa de diminuição do art. 33, § 4º, se for tecnicamente primário.',
      'A mera eventualidade na colaboração entre dois agentes para a prática de um único ato de venda de entorpecentes é suficiente para consumar o crime autônomo do art. 35.',
      'O tráfico privilegiado exige requisitos cumulativos (primariedade, bons antecedentes, não dedicação a atividades criminosas e não integração a organização criminosa), não tem natureza hedionda e mostra-se incompatível com a condenação simultânea pelo crime de associação para o tráfico, que pressupõe vínculo estável e permanente entre duas ou mais pessoas.'
    ],
    correctIndex: 4,
    explanation:
      'O art. 33, § 4º da Lei 11.343/06 permite redução da pena de 1/6 a 2/3 se o agente preencher cumulativamente 4 requisitos: primário, de bons antecedentes, não se dedique a atividades criminosas nem integre organização criminosa. Por força do art. 112, § 5º, da LEP (incluído pelo Pacote Anticrime) e da jurisprudência do STF/STJ, o tráfico privilegiado NÃO é crime hediondo nem equiparado. Ademais, a condenação por associação para o tráfico (art. 35 — 2 ou mais pessoas com estabilidade e permanência) evidencia dedicação a atividade criminosa, sendo incompatível com o privilégio do § 4º.',
    fundamentacaoLegal: 'Lei nº 11.343/2006, arts. 33, § 4º, e 35; LEP, art. 112, § 5º.',
    hint: 'Associação para o tráfico exige 2+ pessoas com ESTABILIDADE e PERMANÊNCIA — quem está associado de forma estável se dedica a atividade criminosa, logo não cabe § 4º!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 35 = 2+ pessoas + Estabilidade e Permanência (incompatível com Tráfico Privilegiado). Tráfico Privilegiado = NÃO É HEDIONDO (Art. 112, § 5º, LEP)!',
    analiseAlternativas: {
      A: 'Incorreta. Quatro ou mais pessoas é requisito de Organização Criminosa (Lei 12.850/13); na associação para o tráfico (art. 35), bastam DUAS ou mais pessoas.',
      B: 'Incorreta. Tanto o STF quanto o art. 112, § 5º, da LEP deixam claro que o tráfico privilegiado NÃO é considerado hediondo ou equiparado.',
      C: 'Incorreta. A jurisprudência pacífica do STJ entende que a condenação por associação para o tráfico (art. 35) impede o reconhecimento do tráfico privilegiado (art. 33, § 4º), pois demonstra dedicação a atividades criminosas.',
      D: 'Incorreta. A colaboração ocasional ou eventual para um único delito configura mero concurso eventual de agentes (art. 29 do CP), não o crime do art. 35, que exige animus associativo estável e permanente.',
      E: 'Correta. Articula com precisão os requisitos do art. 33, § 4º, sua natureza não hedionda, o conceito de estabilidade/permanência do art. 35 e a incompatibilidade entre ambos.'
    },
    porqueErrou: {
      0: 'Não confunda: 4+ pessoas = Organização Criminosa (Lei 12.850/13); 3+ pessoas = Associação Criminosa (art. 288 CP); 2+ pessoas = Associação para o Tráfico (art. 35 Lei de Drogas)!',
      1: 'O art. 112, § 5º, da LEP expressamente afasta a hediondez do tráfico privilegiado (art. 33, § 4º).',
      2: 'A condenação pelo art. 35 prova vínculo estável para traficar (dedicação criminosa), o que afasta obrigatoriamente o tráfico privilegiado.',
      3: 'Sem estabilidade e permanência não há art. 35 — um episódio isolado com comparsa gera apenas concurso de pessoas no tráfico (art. 33 c/c art. 29 CP).'
    }
  },
  {
    id: 'base35_200_ext_009',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 11.343/2006 (Lei de Drogas) • Infiltração de Agentes e Flagrante Diferido (Art. 53)',
    question:
      'Em uma investigação policial complexa visando desarticular uma rede de distribuição de entorpecentes no Agreste pernambucano, a equipe pretende adotar o procedimento investigatório da não atuação policial sobre os portadores de drogas (flagrante diferido ou ação controlada) ou a infiltração de agentes de polícia em tarefas de investigação. Nos exatos termos do art. 53 da Lei nº 11.343/2006, tais medidas são permitidas em qualquer fase da persecução criminal, desde que observados:',
    options: [
      'Apenas prévia comunicação administrativa ao juiz competente, dispensada a oitiva do Ministério Público em razão da urgência policial.',
      'Prévia autorização judicial e oitiva do Ministério Público, devendo a ação controlada (não atuação policial) contar ainda com o conhecimento do provável itinerário e a identificação dos agentes do delito ou de colaboradores.',
      'Exclusivamente autorização fundamentada do Secretário de Defesa Social ou do Delegado-Geral, por se tratarem de técnicas operacionais internas de inteligência.',
      'Autorização judicial posterior em até 48 horas após a captura em flagrante, bastando ratificação pelo Ministério Público no oferecimento da denúncia.',
      'Concordância expressa da Defensoria Pública e instauração prévia de ação penal condenatória, sendo vedada sua utilização durante o inquérito policial.'
    ],
    correctIndex: 1,
    explanation:
      'O art. 53 da Lei nº 11.343/2006 dispõe que, em qualquer fase da persecução criminal relativa aos crimes da Lei de Drogas, são permitidos, além dos previstos em lei, mediante AUTORIZAÇÃO JUDICIAL e OUVIDO O MINISTÉRIO PÚBLICO, os seguintes procedimentos investigatórios: I – a infiltração por agentes de polícia, em tarefas de investigação, constituída pelos órgãos especializados pertinentes; II – a não atuação policial sobre os portadores de drogas, seus precursores químicos ou outros produtos utilizados em sua produção, que se encontrem no território brasileiro, com a finalidade de identificar e responsabilizar maior número de integrantes de operações de tráfico e distribuição, sem prejuízo da ação penal cabível. O parágrafo único exige, para o inciso II (flagrante diferido), que sejam conhecidos o provável itinerário e a identificação dos agentes do delito ou de colaboradores.',
    fundamentacaoLegal: 'Lei nº 11.343/2006, art. 53, incisos I e II, e parágrafo único.',
    hint: 'Atenção à pegadinha clássica entre Lei de Drogas e Lei de OrCrim: na Lei de Drogas (Art. 53), até o flagrante diferido exige AUTORIZAÇÃO JUDICIAL + oitiva do MP!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Ação Controlada: na Lei de OrCrim (12.850) = só COMUNICAÇÃO prévia ao juiz; na Lei de Drogas (11.343, Art. 53) = AUTORIZAÇÃO JUDICIAL + OITIVA DO MP + itinerário e agentes conhecidos!',
    analiseAlternativas: {
      A: 'Incorreta. A mera comunicação prévia ao juiz é regra da Lei de Organizações Criminosas (Lei 12.850/13); na Lei de Drogas (art. 53), exige-se autorização judicial e oitiva do MP.',
      B: 'Correta. Reproduz integralmente os requisitos do art. 53, caput, incisos I e II, e parágrafo único da Lei nº 11.343/2006.',
      C: 'Incorreta. Tanto a infiltração quanto o flagrante diferido na Lei de Drogas submetem-se à cláusula de reserva de jurisdição (autorização judicial), não bastando ordem administrativa.',
      D: 'Incorreta. A autorização judicial deve ser PRÉVIA (e ouvido o MP), não posterior ao flagrante.',
      E: 'Incorreta. O art. 53 admite expressamente tais procedimentos "em qualquer fase da persecução criminal" (inclusive no inquérito policial) e não exige concordância da Defensoria Pública.'
    },
    porqueErrou: {
      0: 'Você caiu na armadilha clássica da AOCP: mera comunicação prévia vale na Lei de OrCrim (12.850/13), mas na Lei de Drogas (art. 53) exige-se autorização judicial e oitiva do MP!',
      2: 'Autoridades administrativas não podem autorizar infiltração policial nem flagrante diferido na Lei de Drogas — exige-se autorização judicial prévia.',
      3: 'Não se admite convalidação judicial posterior em 48h; o art. 53 impõe autorização judicial prévia com manifestação do MP.',
      4: 'Essas técnicas são empregadas justamente durante a investigação (inquérito policial) e não dependem de ação penal já instaurada.'
    }
  },
  {
    id: 'base35_200_ext_010',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 11.343/2006 (Lei de Drogas) • Causas de Aumento de Pena (Art. 40) e Súmula 587 do STJ',
    question:
      'Policiais militares interceptaram na rodoviária de Petrolina/PE um traficante prestes a embarcar em ônibus interestadual com destino a Juazeiro/BA, portando 4 kg de pasta-base de cocaína, antes mesmo de o veículo atravessar a ponte sobre o Rio São Francisco que divide os dois estados. Considerando o art. 40 da Lei nº 11.343/2006 e a Súmula 587 do STJ, é correto afirmar que:',
    options: [
      'A causa de aumento de pena referente à interestadualidade (art. 40, V) não poderá incidir, pois o agente foi preso ainda em território pernambucano, sem ultrapassar efetivamente a divisa estadual.',
      'A causa de aumento de pena prevista no art. 40, V, aplica-se apenas quando a droga provém do exterior, tratando-se de crime de competência da Justiça Federal.',
      'A mera utilização de ônibus público como meio de transporte para levar a droga escondida na bagagem faz incidir automaticamente a majorante do art. 40, III (transporte público), segundo o STJ, mesmo sem intuito de comercialização entre os passageiros.',
      'Para a incidência da majorante do art. 40, V (tráfico entre Estados da Federação), é desnecessária a efetiva transposição de fronteiras, bastando a comprovação inequívoca de que a droga tinha como destino outro Estado, incidindo aumento de pena de 1/6 a 2/3.',
      'As causas de aumento do art. 40 da Lei nº 11.343/2006 elevam a pena privativa de liberdade no patamar fixo de metade a dobro e aplicam-se exclusivamente ao crime do art. 33, caput.'
    ],
    correctIndex: 3,
    explanation:
      'Nos termos da Súmula 587 do STJ, "para a incidência da majorante prevista no art. 40, V, da Lei n. 11.343/2006, é desnecessária a efetiva transposição de fronteiras entre estados da Federação, sendo suficiente a demonstração inequívoca da intenção de realizar o tráfico interestadual". O patamar das causas de aumento do art. 40 é de 1/6 a 2/3 (alcançando os arts. 33 a 37). Além disso, segundo o STJ, a majorante do transporte público (art. 40, III) exige a comercialização efetiva ou potencial da droga no interior do transporte, e não o simples uso do veículo como meio de locomoção.',
    fundamentacaoLegal: 'Lei nº 11.343/2006, art. 40, caput e incisos III e V; Súmula 587 do STJ.',
    hint: 'A Súmula 587 do STJ resolve o caso de Petrolina/PE → Juazeiro/BA: precisa atravessar a divisa estadual para incidir a interestadualidade?',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Súmula 587 STJ: Interestadualidade (Art. 40, V) DISPENSA transposição efetiva da fronteira — basta comprovar o destino interestadual! Aumento = 1/6 a 2/3.',
    analiseAlternativas: {
      A: 'Incorreta. Contraria diretamente a Súmula 587 do STJ, que dispensa a efetiva transposição da divisa estadual.',
      B: 'Incorreta. A procedência/destinação internacional é a transnacionalidade (art. 40, I, competência federal); a interestadualidade (art. 40, V) é entre Estados da Federação e de competência estadual.',
      C: 'Incorreta. A jurisprudência pacífica do STJ exige comercialização dentro do transporte público para incidir o art. 40, III; o simples deslocamento como passageiro levando droga na mala não ativa essa majorante.',
      D: 'Correta. Aplica literalmente a Súmula 587 do STJ e o patamar correto de aumento previsto no caput do art. 40 (1/6 a 2/3).',
      E: 'Incorreta. O aumento do art. 40 é de 1/6 a 2/3 (não metade ao dobro) e incide sobre os arts. 33 a 37 da Lei de Drogas.'
    },
    porqueErrou: {
      0: 'Pela Súmula 587 do STJ, não é preciso cruzar fisicamente a fronteira estadual; basta comprovar inequivocamente que a droga destinava-se a outro Estado.',
      1: 'Não confunda inciso I (transnacionalidade = exterior / Justiça Federal) com inciso V (interestadualidade = entre Estados / Justiça Estadual).',
      2: 'O STJ pacificou que usar ônibus apenas para transportar a droga na bagagem, sem vender aos passageiros, não faz incidir o art. 40, III.',
      4: 'O patamar do art. 40 é de 1/6 a 2/3 e alcança todos os delitos dos arts. 33 a 37 da Lei nº 11.343/2006.'
    }
  },
  {
    id: 'base35_200_ext_011',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 10.826/2003 (Estatuto do Desarmamento) • Arma de Uso Permitido com Numeração Raspada (Art. 16, § 1º, IV)',
    question:
      'Ao cumprir mandado de busca e apreensão domiciliar na residência de um investigado em Caruaru, policiais apreendem no interior do guarda-roupas um revólver calibre .38 (arma de fogo de uso permitido), porém com o número de série completamente raspado e suprimido. Considerando a tipificação prevista no Estatuto do Desarmamento (Lei nº 10.826/2003), o morador responderá pelo crime de:',
    options: [
      'Conduta equiparada à posse ou porte ilegal de arma de fogo de uso restrito (art. 16, § 1º, IV), punida com reclusão de 3 a 6 anos e multa, ainda que a arma seja de uso permitido e tenha sido apreendida no interior da residência.',
      'Posse irregular de arma de fogo de uso permitido (art. 12), punida com detenção de 1 a 3 anos e multa, em razão de o revólver calibre .38 estar guardado no interior do domicílio.',
      'Porte ilegal de arma de fogo de uso permitido (art. 14), em concurso material com o crime de falsidade material de documento público.',
      'Posse ou porte ilegal de arma de fogo de uso proibido (art. 16, § 2º), crime hediondo com pena de reclusão de 4 a 12 anos.',
      'Mera infração administrativa de irregularidade cadastral no SINARM, salvo se comprovado que o próprio morador foi o autor da raspagem.'
    ],
    correctIndex: 0,
    explanation:
      'Trata-se de uma das distinções mais cobradas pela AOCP no Estatuto do Desarmamento! Embora o revólver calibre .38 seja arma de uso permitido e estivesse dentro da residência, a presença de numeração, marca ou qualquer sinal de identificação raspado, suprimido ou adulterado desloca a conduta para a figura equiparada do art. 16, § 1º, IV (pena: reclusão de 3 a 6 anos e multa), que abarca tanto o porte quanto a posse!',
    fundamentacaoLegal: 'Lei nº 10.826/2003, art. 16, caput e § 1º, inciso IV.',
    hint: 'Arma com numeração raspada/suprimida SEMPRE cai no Art. 16, § 1º, IV (pena de uso restrito: 3 a 6 anos), mesmo sendo de uso permitido e dentro de casa!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Numeração RASPADA = Art. 16, § 1º, IV (3 a 6 anos), NÃO importa se é uso permitido nem se estava dentro de casa!',
    analiseAlternativas: {
      A: 'Correta. Aplica exatamente o art. 16, § 1º, IV da Lei nº 10.826/2003, cuja pena é a mesma do caput (reclusão de 3 a 6 anos e multa).',
      B: 'Incorreta. A posse irregular do art. 12 só se aplica se a arma de uso permitido estiver com seus sinais identificadores íntegros; raspada, sobe para o art. 16, § 1º, IV.',
      C: 'Incorreta. Não se trata do art. 14 (porte fora de casa) nem de falsidade documental, mas de tipo específico no art. 16, § 1º, IV.',
      D: 'Incorreta. A forma qualificada e hedionda do art. 16, § 2º (reclusão de 4 a 12 anos) exige arma de fogo de USO PROIBIDO, e não mera arma de uso permitido raspada.',
      E: 'Incorreta. Os núcleos do art. 16, § 1º, IV incluem "possuir" arma já raspada, independentemente de quem efetuou a supressão do número.'
    },
    porqueErrou: {
      1: 'Pegadinha clássica: estar dentro de casa e ser calibre .38 não mantém a conduta no art. 12 quando a numeração está raspada — sobe para o art. 16, § 1º, IV!',
      2: 'Não há concurso com falsidade nem enquadramento no art. 14; a lei criou figura equiparada específica no art. 16, § 1º, IV.',
      3: 'Cuidado! Arma de uso proibido (art. 16, § 2º, 4 a 12 anos, hediondo) não se confunde com arma raspada (art. 16, § 1º, IV, 3 a 6 anos, não hediondo).',
      4: 'O tipo penal pune simplesmente possuir ou portar arma com numeração raspada, pouco importando se foi o próprio agente quem raspou.'
    }
  },
  {
    id: 'base35_200_ext_012',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 10.826/2003 (Estatuto do Desarmamento) • Omissão de Cautela (Art. 13) e Disparo de Arma (Art. 15)',
    question:
      'Acerca dos delitos de omissão de cautela (art. 13) e disparo de arma de fogo (art. 15), tipificados no Estatuto do Desarmamento (Lei nº 10.826/2003), assinale a alternativa correta.',
    options: [
      'A omissão de cautela do art. 13, caput, consuma-se com o simples fato de o proprietário deixar a arma de fogo sobre uma mesa da casa onde reside menor de 18 anos, ainda que este nunca chegue a tocá-la ou dela se apoderar.',
      'O crime de disparo de arma de fogo em via pública (art. 15) admite modalidade culposa quando o disparo decorre de manuseio imprudente sem intenção de acionar o gatilho.',
      'Incorre nas mesmas penas da omissão de cautela (detenção, de 1 a 2 anos, e multa) o proprietário ou diretor responsável de empresa de segurança e transporte de valores que deixar de registrar ocorrência policial e de comunicar à Polícia Federal perda, furto, roubo ou outras formas de extravio de arma de fogo, acessório ou munição que estejam sob sua guarda, nas primeiras 24 horas depois de ocorrido o fato.',
      'O crime de disparo de arma de fogo (art. 15) configura delito autônomo que sempre se soma em concurso material ao crime de homicídio tentado quando o agente dispara em via pública com animus necandi.',
      'O crime de omissão de cautela previsto no art. 13, caput, alcança apenas o apoderamento da arma por criança menor de 12 anos, excluindo adolescentes entre 12 e 18 anos.'
    ],
    correctIndex: 2,
    explanation:
      'O art. 13, parágrafo único, da Lei nº 10.826/2003 prevê a figura equiparada de omissão de cautela (detenção de 1 a 2 anos e multa): incorre nas mesmas penas o proprietário ou diretor responsável de empresa de segurança e transporte de valores que deixar de registrar ocorrência policial e de comunicar à Polícia Federal perda, furto, roubo ou outras formas de extravio de arma de fogo, acessório ou munição que estejam sob sua guarda, nas primeiras 24 (vinte e quatro) horas depois de ocorrido o fato. Já o art. 13, caput, exige o efetivo apoderamento por menor de 18 anos ou pessoa com deficiência mental; e o art. 15 é crime doloso e expressamente subsidiário.',
    fundamentacaoLegal: 'Lei nº 10.826/2003, art. 13, caput e parágrafo único, e art. 15.',
    hint: 'Lembre-se do prazo de 24 horas para empresas de segurança comunicarem extravio à PF (art. 13, parágrafo único) e do caráter subsidiário e doloso do disparo (art. 15)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 13 § único: Empresa de segurança tem 24h para registrar BO + comunicar à PF! Art. 15 (disparo): só DOLOSO e SUBSIDIÁRIO.',
    analiseAlternativas: {
      A: 'Incorreta. A doutrina e a jurisprudência exigem o efetivo apoderamento da arma pelo menor de 18 anos ou pessoa com deficiência mental para a consumação do art. 13, caput.',
      B: 'Incorreta. O art. 15 não prevê forma culposa; disparo acidental por imprudência não configura o crime do art. 15.',
      C: 'Correta. Transcreve com fidelidade o art. 13, parágrafo único, da Lei nº 10.826/2003, incluindo o prazo de 24 horas e a comunicação à Polícia Federal.',
      D: 'Incorreta. O art. 15 traz subsidiariedade expressa ("desde que essa conduta não tenha como finalidade a prática de outro crime"); havendo animus necandi, fica absorvido pelo homicídio tentado.',
      E: 'Incorreta. O art. 13, caput, menciona expressamente "menor de 18 (dezoito) anos ou pessoa com deficiência mental", abrangendo tanto crianças quanto adolescentes.'
    },
    porqueErrou: {
      0: 'Na omissão de cautela (art. 13, caput), é indispensável que o menor de 18 anos ou a pessoa com deficiência mental efetivamente se apodere da arma.',
      1: 'O disparo de arma de fogo (art. 15) é exclusivamente doloso; disparo culposo/acidental é atípico frente ao Estatuto do Desarmamento.',
      3: 'O art. 15 é crime expressamente subsidiário: se o disparo visava matar alguém, o agente responde apenas por tentativa de homicídio.',
      4: 'O texto legal fala em "menor de 18 anos" (crianças e adolescentes), além de "pessoa com deficiência mental".'
    }
  },
  {
    id: 'base35_200_ext_013',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 10.826/2003 (Estatuto do Desarmamento) • Comércio Ilegal, Tráfico Internacional (Arts. 17 a 19) e Porte Funcional PM (Art. 6º)',
    question:
      'Em operação integrada, policiais militares de Pernambuco desarticulam um esquema clandestino de venda de fuzis de uso restrito e importação ilegal de munições, questionando-se ainda a abrangência do porte funcional da própria guarnição. Considerando os arts. 6º, 17, 18 e 19 da Lei nº 10.826/2003 e a Lei nº 8.072/1990, assinale a alternativa correta.',
    options: [
      'Os policiais militares somente podem portar arma de fogo dentro dos limites territoriais do Estado de Pernambuco e estritamente durante o turno de serviço.',
      'A prática do crime de comércio ilegal de arma de fogo (art. 17) exige que o autor possua registro formal de empresa comercial na Junta Comercial, não alcançando atividades clandestinas exercidas em residência.',
      'Os crimes de comércio ilegal (art. 17) e tráfico internacional de arma de fogo (art. 18) não possuem natureza hedionda, sendo equiparados a delitos patrimoniais comuns.',
      'Nos crimes previstos nos arts. 17 e 18, o fato de a arma de fogo ou munição ser de uso restrito ou proibido constitui elementar do tipo, vedando qualquer causa de aumento de pena.',
      'Aos integrantes das Polícias Militares é assegurado o porte de arma de fogo, inclusive fora de serviço, na forma da regulamentação própria; já nos crimes de comércio ilegal (art. 17) e tráfico internacional de arma de fogo (art. 18) — ambos classificados como hediondos —, a pena é aumentada da metade se a arma, acessório ou munição for de uso proibido ou restrito.'
    ],
    correctIndex: 4,
    explanation:
      'Pelo art. 6º, II e § 1º da Lei nº 10.826/2003 (e regulamento federal), os policiais militares têm direito ao porte de arma de fogo em todo o território nacional, inclusive fora de serviço. Quanto aos crimes dos arts. 17 (comércio ilegal — reclusão de 6 a 12 anos, alcançando qualquer atividade comercial/industrial clandestina, inclusive em residência) e 18 (tráfico internacional — reclusão de 8 a 16 anos), ambos foram incluídos no rol dos crimes hediondos (art. 1º, parágrafo único, III e IV, da Lei nº 8.072/1990) e têm a pena aumentada da METADE quando a arma, acessório ou munição for de uso proibido ou restrito (art. 19)!',
    fundamentacaoLegal: 'Lei nº 10.826/2003, arts. 6º, II e § 1º, 17, 18 e 19; Lei nº 8.072/1990, art. 1º, parágrafo único, III e IV.',
    hint: 'Lembre-se do Art. 19 do Estatuto do Desarmamento: Arts. 17 e 18 são HEDIONDOS e têm pena aumentada da METADE se a arma for de uso restrito ou proibido!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Arts. 17 (Comércio) e 18 (Tráfico Internacional) = HEDIONDOS + aumento de 1/2 (METADE) no Art. 19 se uso restrito ou proibido! PM = porte funcional inclusive fora de serviço.',
    analiseAlternativas: {
      A: 'Incorreta. Os integrantes das Polícias Militares possuem porte de arma de fogo em serviço e fora de serviço, com validade nacional, observada a regulamentação.',
      B: 'Incorreta. O art. 17, § 1º equipara à atividade comercial ou industrial qualquer forma de prestação de serviços, fabricação ou comércio irregular ou clandestino, inclusive o exercido em residência.',
      C: 'Incorreta. Desde o Pacote Anticrime (Lei 13.964/19), os arts. 17 e 18 são expressamente crimes hediondos (art. 1º, parágrafo único, III e IV, da Lei 8.072/90).',
      D: 'Incorreta. O art. 19 determina expressamente o aumento de pena da METADE nos crimes dos arts. 17 e 18 quando a arma, acessório ou munição for de uso proibido ou restrito.',
      E: 'Correta. Reúne com precisão o porte funcional dos PMs (art. 6º, II e § 1º), a hediondez dos arts. 17 e 18 e a majorante da metade do art. 19.'
    },
    porqueErrou: {
      0: 'Os policiais militares têm porte funcional inclusive fora de serviço (art. 6º, II e § 1º, da Lei nº 10.826/2003).',
      1: 'O art. 17, § 1º abrange expressamente o comércio clandestino, inclusive exercido dentro de residência.',
      2: 'Os arts. 17 e 18 integram o rol legal de crimes hediondos (art. 1º, parágrafo único, III e IV, da Lei nº 8.072/1990).',
      3: 'O art. 19 da Lei nº 10.826/2003 prevê expressamente aumento de pena da metade se a arma, acessório ou munição for de uso proibido ou restrito.'
    }
  },
  {
    id: 'base35_200_ext_014',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 8.072/1990 (Crimes Hediondos) • Rol Atualizado (Leis nº 13.964/2019 e nº 14.811/2024)',
    question:
      'Com as modificações promovidas na Lei dos Crimes Hediondos (Lei nº 8.072/1990) pelo Pacote Anticrime (Lei nº 13.964/2019) e pela Lei nº 14.811/2024 (proteção de crianças e adolescentes contra a violência), assinale a alternativa que apresenta APENAS crimes atualmente classificados como hediondos no ordenamento jurídico brasileiro.',
    options: [
      'Posse ou porte ilegal de arma de fogo de uso restrito; furto qualificado por rompimento de obstáculo; e sequestro simples contra adulto.',
      'Posse ou porte ilegal de arma de fogo de uso proibido; sequestro e cárcere privado cometido contra menor de 18 anos; tráfico de pessoas cometido contra criança ou adolescente; e induzimento, instigação ou auxílio a suicídio ou a automutilação realizados por meio da rede de computadores, de rede social ou transmitidos em tempo real.',
      'Tráfico privilegiado de drogas (art. 33, § 4º); roubo majorado pelo concurso de pessoas sem restrição da liberdade nem arma de fogo; e lesão corporal leve contra policial militar.',
      'Homicídio culposo na direção de veículo automotor sob efeito de álcool; associação para o tráfico de drogas (art. 35); e posse de arma de uso permitido com numeração raspada.',
      'Furto qualificado mediante abuso de confiança; extorsão simples sem restrição da liberdade da vítima; e epidemia culposa sem resultado morte.'
    ],
    correctIndex: 1,
    explanation:
      'O rol dos crimes hediondos é taxativo (sistema legal). Com a Lei nº 13.964/2019, apenas a posse ou porte ilegal de arma de fogo de USO PROIBIDO (e NÃO mais de uso restrito!) é hediondo (art. 1º, parágrafo único, II). Já a Lei nº 14.811/2024 acrescentou ao art. 1º os incisos X (induzimento, instigação ou auxílio a suicídio ou automutilação pela internet/rede social/tempo real), XI (sequestro e cárcere privado contra menor de 18 anos), XII (tráfico de pessoas contra criança ou adolescente) e o parágrafo único, VII (crimes do art. 240, § 1º, e art. 241-B do ECA).',
    fundamentacaoLegal: 'Lei nº 8.072/1990, art. 1º, incisos X, XI e XII, e parágrafo único, incisos II e VII (com redação das Leis nº 13.964/2019 e nº 14.811/2024).',
    hint: 'Atenção às duas maiores atualizações da Lei 8.072/90: arma só de USO PROIBIDO (não restrito!) + novos crimes hediondos contra crianças/adolescentes da Lei 14.811/2024!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Hediondos atualizados: Arma = SÓ USO PROIBIDO! Lei 14.811/24 adicionou: suicídio/automutilação na internet + sequestro <18 + tráfico de criança/adolescente + ECA (240 §1º e 241-B).',
    analiseAlternativas: {
      A: 'Incorreta. Desde a Lei 13.964/19, posse/porte de arma de uso restrito deixou de ser hediondo (só uso proibido); furto só é hediondo com emprego de explosivo ou artefato análogo.',
      B: 'Correta. Todos os quatro delitos integram expressamente o art. 1º da Lei nº 8.072/1990 após as Leis nº 13.964/2019 e nº 14.811/2024.',
      C: 'Incorreta. Tráfico privilegiado, roubo apenas em concurso de pessoas e lesão corporal leve (mesmo contra PM — só gravíssima ou seguida de morte é hedionda!) não são hediondos.',
      D: 'Incorreta. Nenhum desses delitos consta no rol legal da Lei 8.072/90 (inclusive associação para o tráfico não é equiparada a hediondo segundo o STJ).',
      E: 'Incorreta. Furto só é hediondo com explosivo; extorsão exige restrição de liberdade, lesão grave ou morte; epidemia só é hedionda com resultado morte (dolosa).'
    },
    porqueErrou: {
      0: 'Cuidado com a pegadinha: o Pacote Anticrime retirou a arma de uso RESTRITO dos hediondos, mantendo apenas a arma de uso PROIBIDO!',
      2: 'Tráfico privilegiado não é hediondo (art. 112, § 5º, LEP), e a lesão corporal contra agente de segurança só é hedionda se for GRAVÍSSIMA ou seguida de morte.',
      3: 'Associação para o tráfico (art. 35), homicídio culposo no trânsito e arma raspada de uso permitido não integram o rol taxativo da Lei nº 8.072/1990.',
      4: 'No rol da Lei 8.072/90, epidemia exige resultado morte, furto exige explosivo/artefato análogo, e extorsão exige restrição da liberdade, lesão grave ou morte.'
    }
  },
  {
    id: 'base35_200_ext_015',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 8.072/1990 (Crimes Hediondos) • Vedações, Liberdade Provisória, Regime Inicial e Prisão Temporária (Art. 2º)',
    question:
      'No tocante ao regime processual e executório dos crimes hediondos e equiparados previsto no art. 2º da Lei nº 8.072/1990, interpretado conforme a jurisprudência consolidada do Supremo Tribunal Federal, assinale a alternativa correta.',
    options: [
      'A inafiançabilidade constitucional impede integralmente a concessão de liberdade provisória sem fiança, impondo prisão preventiva obrigatória durante todo o processo.',
      'A pena por crime hediondo deverá ser cumprida obrigatoriamente em regime inicial fechado, independentemente do quantum de pena aplicada ou da primariedade do condenado.',
      'O indulto presidencial pode ser concedido livremente aos condenados por crimes hediondos, pois a Constituição Federal vedou apenas a graça e a anistia.',
      'Os crimes hediondos e equiparados são insuscetíveis de anistia, graça, indulto e fiança; admitem, contudo, liberdade provisória sem fiança quando ausentes os requisitos da prisão preventiva, não impõem regime inicial fechado obrigatório e sujeitam-se a prisão temporária de 30 dias, prorrogável por igual período em caso de extrema e comprovada necessidade.',
      'A prisão temporária em crimes hediondos tem prazo máximo de 5 dias, prorrogáveis por igual período, seguindo a regra geral da Lei nº 7.960/1989.'
    ],
    correctIndex: 3,
    explanation:
      'O art. 2º da Lei nº 8.072/1990 estabelece que os crimes hediondos e equiparados são insuscetíveis de anistia, graça, indulto (vedação validada pelo STF na ADI 2.795) e fiança. Contudo, a Lei nº 11.464/2007 suprimiu a vedação à liberdade provisória (logo, cabe liberdade provisória SEM fiança), o STF declarou inconstitucional o regime inicial fechado obrigatório (HC 111.840), e o art. 2º, § 4º fixa a prisão temporária em 30 dias, prorrogável por igual período em caso de extrema e comprovada necessidade.',
    fundamentacaoLegal: 'Lei nº 8.072/1990, art. 2º, incisos I e II, e § 4º; STF, HC 111.840 e ADI 2.795.',
    hint: 'Hediondos = SEM anistia, graça, indulto e fiança; MAS cabe liberdade provisória sem fiança, regime inicial NÃO é fechado obrigatório e temporária = 30 + 30 dias!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Hediondos (Art. 2º): Veda F-I-G-A (Fiança, Indulto, Graça, Anistia) • Temporária 30+30d • Admite liberdade provisória SEM fiança • Regime inicial fechado obrigatório = INCONSTITUCIONAL!',
    analiseAlternativas: {
      A: 'Incorreta. A vedação constitucional e legal recai sobre a FIANÇA, não impedindo a liberdade provisória sem fiança (vinculada ou com medidas cautelares do art. 319 do CPP).',
      B: 'Incorreta. O STF declarou inconstitucional o art. 2º, § 1º da Lei 8.072/90 (HC 111.840), afastando a obrigatoriedade do regime inicial fechado.',
      C: 'Incorreta. O STF reconheceu a constitucionalidade da vedação ao indulto prevista no art. 2º, I, da Lei 8.072/90, pois a expressão "graça" da CF abrange o indulto.',
      D: 'Correta. Consolida com rigor o texto do art. 2º da Lei nº 8.072/1990 e o entendimento pacificado do STF.',
      E: 'Incorreta. O prazo de 5 + 5 dias é a regra geral para crimes comuns da Lei 7.960/89; nos hediondos e equiparados, o prazo é de 30 + 30 dias (art. 2º, § 4º).'
    },
    porqueErrou: {
      0: 'Inafiançável não significa prisão automática: se não houver requisitos da prisão preventiva, cabe liberdade provisória SEM fiança.',
      1: 'O STF julgou inconstitucional o regime inicial fechado obrigatório nos crimes hediondos (HC 111.840) por violar a individualização da pena.',
      2: 'O art. 2º, I da Lei 8.072/90 veda anistia, graça E indulto — e o STF confirmou que a vedação ao indulto é plenamente constitucional.',
      4: 'Lembre da diferença de prazos da prisão temporária: crimes comuns (Lei 7.960/89) = 5 + 5 dias; hediondos e equiparados (Lei 8.072/90) = 30 + 30 dias!'
    }
  },
  {
    id: 'base35_200_ext_016',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 9.455/1997 (Lei de Tortura) • Modalidades, Tortura-Omissão e Causas de Aumento (Art. 1º)',
    question:
      'Durante uma ocorrência policial, um agente constrange um suspeito mediante violência física causando-lhe intenso sofrimento com o fim de obter confissão de crime, enquanto outro agente, presente no local e com dever legal de impedir a conduta, omite-se dolosamente sem praticar qualquer agressão direta. Considerando a Lei nº 9.455/1997 e o entendimento do STJ, assinale a alternativa correta.',
    options: [
      'O executor responderá por tortura-prova (art. 1º, I, "a"), com pena de reclusão de 2 a 8 anos aumentada de 1/6 a 1/3 por ser agente público (art. 1º, § 4º, I); já o colega que se omitiu responderá por tortura-omissão (art. 1º, § 2º), punida com detenção de 1 a 4 anos, modalidade que, segundo o STJ, não é equiparada a crime hediondo.',
      'Ambos responderão exatamente pela mesma pena de reclusão de 2 a 8 anos, pois a Lei de Tortura equipara integralmente a omissão imprópria à conduta comissiva.',
      'A tortura prevista na Lei nº 9.455/1997 configura crime próprio exclusivo de agentes públicos, não podendo particulares responder por nenhuma de suas modalidades.',
      'A causa de aumento de pena de 1/6 a 1/3 do art. 1º, § 4º incide apenas quando a vítima é criança ou adolescente, não abrangendo pessoas maiores de 60 anos ou gestantes.',
      'O agente que apenas se omite diante da tortura praticada por colega responde exclusivamente por prevaricação (art. 319 do CP), pois a Lei nº 9.455/1997 não tipifica conduta omissiva.'
    ],
    correctIndex: 0,
    explanation:
      'Na Lei nº 9.455/1997, a tortura-prova (art. 1º, I, "a") é crime comum (não exige qualidade de agente público, mas quando praticada por agente público incide causa de aumento de 1/6 a 1/3 do art. 1º, § 4º, I — além de aumentar se contra criança, gestante, portador de deficiência, adolescente ou maior de 60 anos, ou mediante sequestro). Já quem se omite quando tinha o dever de evitar ou apurar a tortura incorre na tortura-omissão do art. 1º, § 2º, com pena menor (detenção de 1 a 4 anos), que, segundo a jurisprudência do STJ, NÃO tem natureza equiparada a hediondo!',
    fundamentacaoLegal: 'Lei nº 9.455/1997, art. 1º, inciso I, alínea "a", § 2º e § 4º, incisos I, II e III.',
    hint: 'Atenção à distinção campeã de prova: tortura-omissão (§ 2º) tem pena MENOR (detenção de 1 a 4 anos) e NÃO é equiparada a hediondo segundo o STJ!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Lei de Tortura: Comissiva = crime COMUM (agente público aumenta 1/6 a 1/3) | Omissão (§ 2º) = detenção 1 a 4 anos e NÃO é hediondo (STJ)!',
    analiseAlternativas: {
      A: 'Correta. Diferencia com rigor a tortura-prova com aumento de agente público (art. 1º, I, "a" c/c § 4º, I) da tortura-omissão (art. 1º, § 2º), inclusive seu tratamento não hediondo no STJ.',
      B: 'Incorreta. A Lei de Tortura adotou exceção à teoria monista/relevância causal: criou tipo autônomo mais brando para a omissão (detenção de 1 a 4 anos no § 2º).',
      C: 'Incorreta. No Brasil, a tortura do art. 1º, I, é crime COMUM (qualquer pessoa pode praticar); apenas a tortura-castigo (art. 1º, II) e a tortura-omissão (§ 2º) exigem condição especial (guarda/poder/autoridade ou dever de evitar/apurar).',
      D: 'Incorreta. O art. 1º, § 4º, II inclui expressamente criança, gestante, portador de deficiência, adolescente e maior de 60 anos.',
      E: 'Incorreta. O art. 1º, § 2º tipifica expressamente a tortura por omissão de quem tinha o dever de evitar ou apurar as condutas.'
    },
    porqueErrou: {
      1: 'Na Lei nº 9.455/1997, quem se omite não recebe a mesma pena do executor (2 a 8 anos): responde pelo tipo autônomo do art. 1º, § 2º (detenção de 1 a 4 anos).',
      2: 'Diferente dos tratados internacionais, a Lei brasileira nº 9.455/1997 definiu a tortura (art. 1º, I) como crime COMUM — ser agente público é causa de aumento (§ 4º, I).',
      3: 'O art. 1º, § 4º, II abrange criança, gestante, portador de deficiência, adolescente e maior de 60 anos.',
      4: 'Existe figura típica expressa de tortura-omissão no art. 1º, § 2º da Lei nº 9.455/1997, afastando a prevaricação comum.'
    }
  },
  {
    id: 'base35_200_ext_017',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 9.455/1997 (Lei de Tortura) • Perda Automática do Cargo e Extraterritorialidade (Art. 1º, § 5º e Art. 2º)',
    question:
      'Um servidor público brasileiro é condenado definitivamente por crime de tortura (art. 1º, caput, da Lei nº 9.455/1997) à pena de 6 anos de reclusão. Além disso, discute-se a aplicação da lei brasileira a um ato de tortura praticado no exterior contra cidadão brasileiro. Com base nos arts. 1º, § 5º, e 2º da Lei nº 9.455/1997, assinale a alternativa correta.',
    options: [
      'A perda do cargo público não é automática, exigindo expressa motivação judicial e reincidência específica em crime hediondo, com interdição pelo mesmo prazo da pena aplicada.',
      'A lei brasileira somente se aplica à tortura praticada no exterior se o agente ingressar voluntariamente no território nacional e o fato também for punível no país estrangeiro.',
      'A condenação acarretará automaticamente a perda do cargo, função ou emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada (no caso, 12 anos); ademais, a Lei de Tortura aplica-se mesmo quando o crime não tenha sido cometido em território nacional, sendo a vítima brasileira ou encontrando-se o agente em local sob jurisdição brasileira.',
      'A interdição para o exercício de função pública limita-se ao máximo legal de 5 anos, sendo vedada sua extensão ao dobro da pena aplicada na sentença.',
      'A extraterritorialidade da Lei nº 9.455/1997 aplica-se exclusivamente quando o autor do crime for militar brasileiro em missão oficial de paz no exterior.'
    ],
    correctIndex: 2,
    explanation:
      'O art. 1º, § 5º da Lei nº 9.455/1997 estabelece que "a condenação acarretará a perda do cargo, função ou emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada" — segundo o STJ e o STF, trata-se de efeito AUTOMÁTICO da condenação, dispensando fundamentação específica na sentença (diferente do art. 92 do CP e do art. 4º da Lei de Abuso!). Ademais, o art. 2º consagra hipótese de extraterritorialidade incondicionada: a lei aplica-se ainda que o crime não tenha sido cometido em território nacional, sendo a vítima brasileira OU encontrando-se o agente em local sob jurisdição brasileira.',
    fundamentacaoLegal: 'Lei nº 9.455/1997, art. 1º, § 5º, e art. 2º.',
    hint: 'Na Tortura: perda do cargo = AUTOMÁTICA + interdição pelo DOBRO da pena (6 x 2 = 12 anos) + extraterritorialidade (vítima brasileira OU agente sob jurisdição brasileira)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Tortura (Art. 1º § 5º e Art. 2º): Perda AUTOMÁTICA + Interdição em DOBRO + Extraterritorialidade (Vítima BR ou Agente sob jurisdição BR)!',
    analiseAlternativas: {
      A: 'Incorreta. A necessidade de reincidência e motivação é regra da Lei de Abuso de Autoridade (Lei 13.869/19), não da Lei de Tortura, onde a perda é automática e a interdição é em dobro.',
      B: 'Incorreta. O art. 2º da Lei 9.455/97 não exige dupla tipicidade nem ingresso voluntário do agente quando a vítima é brasileira — trata-se de extraterritorialidade incondicionada.',
      C: 'Correta. Aplica integralmente o art. 1º, § 5º (perda automática e interdição pelo dobro de 6 anos = 12 anos) e o art. 2º da Lei nº 9.455/1997.',
      D: 'Incorreta. O limite de 1 a 5 anos refere-se à inabilitação na Lei de Abuso de Autoridade; na Tortura, a interdição corresponde exatamente ao DOBRO da pena aplicada.',
      E: 'Incorreta. O art. 2º alcança qualquer autor (civil ou militar), bastando que a vítima seja brasileira ou o agente se encontre em local sob jurisdição brasileira.'
    },
    porqueErrou: {
      0: 'Não misture as leis: na Tortura (art. 1º, § 5º), a perda do cargo é AUTOMÁTICA (independe de reincidência ou motivação extra) e a interdição é pelo DOBRO da pena.',
      1: 'O art. 2º da Lei de Tortura prevê extraterritorialidade incondicionada (dispensa requisitos do art. 7º, § 2º, do CP).',
      3: '1 a 5 anos é o prazo da Lei de Abuso de Autoridade; na Lei de Tortura, é o DOBRO do prazo da pena aplicada (2 × 6 = 12 anos).',
      4: 'A extraterritorialidade do art. 2º não se limita a militares em missão oficial, abrangendo qualquer vítima brasileira ou agente em local sob jurisdição brasileira.'
    }
  },
  {
    id: 'base35_200_ext_018',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 8.069/1990 (ECA) • Criança vs. Adolescente, Ato Infracional e Apreensão (Arts. 2º, 103 a 107 e 178)',
    question:
      'Durante patrulhamento ostensivo no bairro de Boa Viagem, uma equipe da PMPE surpreende em flagrante de furto uma criança de 11 anos de idade e um adolescente de 16 anos. Diante das regras do Estatuto da Criança e do Adolescente (Lei nº 8.069/1990), assinale a alternativa que apresenta a conduta legal e juridicamente correta.',
    options: [
      'Ambos praticam ato infracional e podem receber medida socioeducativa de prestação de serviços à comunidade, pois a responsabilidade socioeducativa inicia-se aos 10 anos completos.',
      'Apenas o adolescente de 16 anos pratica ato infracional; a conduta praticada pela criança de 11 anos não é juridicamente considerada ato infracional pelo ECA.',
      'O adolescente apreendido em flagrante deve ser conduzido obrigatoriamente no compartimento fechado de condução de presos (camburão) da viatura para preservar sua integridade física.',
      'A apreensão do adolescente em flagrante dispensa comunicação à família caso o jovem se recuse a assinar o auto de apreensão, bastando ofício ao Conselho Tutelar em até 72 horas.',
      'Tanto a criança (até 12 anos incompletos) quanto o adolescente (entre 12 e 18 anos) praticam ato infracional, porém à criança aplicam-se exclusivamente medidas de proteção (art. 101), jamais medidas socioeducativas; ademais, a apreensão do adolescente em flagrante e o local onde se encontra recolhido devem ser comunicados incontinenti à autoridade judiciária competente e à família ou pessoa por ele indicada, sendo vedado seu transporte em compartimento fechado de veículo policial em condições atentatórias à sua dignidade.'
    ],
    correctIndex: 4,
    explanation:
      'Conforme o ECA: criança é a pessoa até 12 anos de idade incompletos e adolescente aquela entre 12 e 18 anos (art. 2º). Ambos praticam ato infracional (conduta descrita como crime ou contravenção penal — art. 103), mas ao ato infracional praticado por CRIANÇA correspondem APENAS as medidas de proteção do art. 101 (art. 105), jamais medidas socioeducativas (restritas a adolescentes). Na apreensão de adolescente em flagrante (art. 106), a apreensão e o local de recolhimento serão comunicados INCONTINENTI (imediatamente) à autoridade judiciária competente e à família do apreendido ou à pessoa por ele indicada (art. 107), e o art. 178 veda o transporte em compartimento fechado de veículo policial em condições atentatórias à dignidade ou que impliquem risco à integridade física ou mental.',
    fundamentacaoLegal: 'Lei nº 8.069/1990 (ECA), arts. 2º, 103, 104, 105, 106, 107 e 178.',
    hint: 'Criança pratica ato infracional, mas SÓ recebe medida de PROTEÇÃO (nunca socioeducativa)! E o adolescente apreendido tem comunicação INCONTINENTI e proibição de camburão atentatório!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'ECA: Criança (<12) = ato infracional + SÓ medida de proteção (Art. 105). Adolescente (12 a 18) = pode receber medida socioeducativa + comunicação INCONTINENTI (Art. 107) + vedado camburão indigno (Art. 178)!',
    analiseAlternativas: {
      A: 'Incorreta. O art. 105 do ECA proíbe aplicar qualquer medida socioeducativa à criança (< 12 anos); a ela cabem exclusivamente as medidas de proteção do art. 101.',
      B: 'Incorreta. Pegadinha clássica: a criança PRATICA ato infracional sim (art. 103 e art. 105); o que muda é a consequência jurídica (só medidas de proteção).',
      C: 'Incorreta. O art. 178 do ECA veda expressamente o transporte de adolescente em compartimento fechado de veículo policial em condições atentatórias à sua dignidade ou que impliquem risco à sua integridade.',
      D: 'Incorreta. O art. 107 exige comunicação INCONTINENTI (imediata) ao juiz competente e à família ou pessoa indicada pelo adolescente.',
      E: 'Correta. Consolida com exatidão os arts. 2º, 103, 105, 107 e 178 do ECA.'
    },
    porqueErrou: {
      0: 'Jamais se aplica medida socioeducativa a criança (< 12 anos)! Pelo art. 105 do ECA, à criança aplicam-se exclusivamente medidas de proteção.',
      1: 'Cuidado: criança TAMBÉM pratica ato infracional (art. 105: "Ao ato infracional praticado por criança corresponderão as medidas previstas no art. 101").',
      2: 'O art. 178 do ECA proíbe expressamente o transporte do adolescente em compartimento fechado de viatura policial em condições indignas ou arriscadas.',
      3: 'A comunicação da apreensão e do local ao juiz e à família deve ser INCONTINENTI (imediata), nos termos do art. 107 do ECA.'
    }
  },
  {
    id: 'base35_200_ext_019',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 8.069/1990 (ECA) • Medida Socioeducativa de Internação e Prazos Legais (Arts. 108, 121 e 122)',
    question:
      'A respeito da medida socioeducativa de internação e da internação provisória disciplinadas nos arts. 108, 121 e 122 do Estatuto da Criança e do Adolescente (Lei nº 8.069/1990), assinale a alternativa correta.',
    options: [
      'A internação antes da sentença (provisória) pode ser determinada pelo prazo máximo de 45 dias, prorrogável uma única vez por igual período em casos de ato infracional equiparado a crime hediondo.',
      'A internação antes da sentença tem prazo máximo improrrogável de 45 dias; a internação definitiva sujeita-se à reavaliação periódica no máximo a cada 6 meses, não pode exceder 3 anos, impõe liberação compulsória aos 21 anos de idade e, quando decretada por descumprimento reiterado e injustificável de medida anteriormente imposta (internação-sanção), não poderá ser superior a 3 meses.',
      'A medida de internação comporta prazo determinado fixado previamente na sentença de acordo com a pena abstrata do crime correspondente no Código Penal, podendo atingir 5 anos na hipótese de reincidência.',
      'O ato infracional equiparado a tráfico de drogas, ainda que praticado por adolescente primário sem violência ou grave ameaça, autoriza por si só a decretação imediata de internação definitiva, segundo a Súmula 492 do STJ.',
      'A liberação compulsória do jovem internado ocorre automaticamente no dia em que completar 18 anos de idade, extinguindo-se de pleno direito qualquer medida socioeducativa em curso.'
    ],
    correctIndex: 1,
    explanation:
      'O ECA fixa prazos cirúrgicos muito exigidos pela AOCP: (1) internação provisória antes da sentença = máximo de 45 dias (art. 108 — improrrogável!); (2) a medida de internação não comporta prazo determinado, devendo sua manutenção ser reavaliada, mediante decisão fundamentada, no máximo a cada 6 meses (art. 121, § 2º); (3) período máximo da internação = 3 anos (art. 121, § 3º); (4) liberação compulsória = aos 21 anos de idade (art. 121, § 5º); (5) internação-sanção por descumprimento reiterado e injustificável da medida anteriormente imposta (art. 122, III e § 1º) = prazo máximo de 3 meses!',
    fundamentacaoLegal: 'Lei nº 8.069/1990 (ECA), arts. 108, 121 (§§ 2º, 3º e 5º) e 122 (incisos I a III e § 1º); Súmula 492 do STJ.',
    hint: 'Decore os 5 números de ouro da internação no ECA: 45 dias (provisória) • 6 meses (reavaliação) • 3 anos (máximo) • 21 anos (compulsória) • 3 meses (internação-sanção)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Escada da Internação no ECA: 45d (provisória) → 3m (sanção) → 6m (reavaliação) → 3a (teto) → 21a (compulsória)! E Súmula 492 STJ: tráfico isolado NÃO basta para internação!',
    analiseAlternativas: {
      A: 'Incorreta. O prazo de 45 dias da internação provisória (art. 108) é improrrogável, mesmo em atos equiparados a crimes hediondos.',
      B: 'Correta. Apresenta com precisão matemática todos os cinco prazos legais dos arts. 108, 121 e 122 do ECA.',
      C: 'Incorreta. Pelo art. 121, § 2º e § 3º, a internação NÃO comporta prazo determinado na sentença e o período máximo absoluto é de 3 anos (nunca 5 anos).',
      D: 'Incorreta. A Súmula 492 do STJ diz exatamente o oposto: o ato infracional análogo ao tráfico de drogas, por si só, NÃO conduz obrigatoriamente à imposição de medida socioeducativa de internação.',
      E: 'Incorreta. A liberação compulsória ocorre aos 21 anos de idade (art. 121, § 5º), e não aos 18 anos; atos cometidos antes dos 18 podem ser executados até os 21 anos.'
    },
    porqueErrou: {
      0: 'O prazo máximo da internação provisória (art. 108) é de 45 dias improrrogáveis — não existe prorrogação por igual período.',
      2: 'A internação nunca tem prazo determinado na sentença (art. 121, § 2º) e seu limite máximo legal é de 3 anos (§ 3º).',
      3: 'A Súmula 492 do STJ dispõe exatamente o contrário: o tráfico de drogas, por si só, não justifica automaticamente a internação por faltar violência ou grave ameaça.',
      4: 'Cuidado! A maioridade penal (18 anos) não gera soltura imediata da internação; a liberação compulsória no ECA ocorre aos 21 anos (art. 121, § 5º).'
    }
  },
  {
    id: 'base35_200_ext_020',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 8.069/1990 (ECA) • Crimes em Espécie e Corrupção de Menores (Arts. 230 a 232 e 244-B • Súmula 500 STJ)',
    question:
      'Em uma abordagem na Região Metropolitana do Recife, um adulto é preso em flagrante praticando roubo em comparsa com um adolescente de 17 anos que já possuía diversas passagens anteriores na Vara da Infância. A defesa sustenta a atipicidade do crime de corrupção de menores (art. 244-B do ECA) sob o argumento de que o jovem já era corrompido. À luz dos crimes em espécie previstos no ECA e da jurisprudência sumulada do STJ, assinale a alternativa correta.',
    options: [
      'A tese defensiva merece acolhimento, pois o crime do art. 244-B do ECA é material e exige prova pericial de que o adolescente era previamente íntegro moralmente.',
      'A autoridade policial que deixar de fazer comunicação imediata da apreensão de adolescente ao juiz competente e à família pratica mera irregularidade administrativa sem tipificação penal no ECA.',
      'Os crimes previstos no ECA contra crianças e adolescentes são, em regra, de ação penal pública condicionada à representação dos pais ou responsáveis legais.',
      'A tese defensiva é improcedente, pois, segundo a Súmula 500 do STJ, a configuração do crime do art. 244-B do ECA independe da prova da efetiva corrupção do menor, por se tratar de delito formal; ademais, o ECA também tipifica como crimes privar criança ou adolescente de sua liberdade sem flagrante ou ordem escrita (art. 230), deixar a autoridade policial de comunicar imediatamente a apreensão (art. 231) e submeter menor sob sua guarda ou vigilância a vexame ou constrangimento (art. 232).',
      'O crime de corrupção de menores (art. 244-B) somente se configura quando o maior de 18 anos pratica crime hediondo em companhia de criança menor de 12 anos, não incidindo quando o comparsa é adolescente de 17 anos.'
    ],
    correctIndex: 3,
    explanation:
      'Nos termos da Súmula 500 do STJ, "a configuração do crime do art. 244-B do ECA independe da prova da efetiva corrupção do menor, por se tratar de delito formal" — logo, o fato de o adolescente de 17 anos já possuir antecedentes infracionais não afasta o crime! Ademais, o ECA pune como crimes de ação penal pública incondicionada (art. 227): privar criança/adolescente de liberdade sem flagrante ou ordem escrita da autoridade judiciária (art. 230); deixar a autoridade policial responsável pela apreensão de fazer imediata comunicação ao juiz e à família (art. 231); e submeter criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou constrangimento (art. 232).',
    fundamentacaoLegal: 'Lei nº 8.069/1990 (ECA), arts. 227, 230, 231, 232 e 244-B; Súmula 500 do STJ.',
    hint: 'A Súmula 500 do STJ é presença garantida em provas policiais: corrupção de menores (art. 244-B) é crime FORMAL, pouco importando se o menor já tem passagens!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Súmula 500 STJ: Corrupção de menores (Art. 244-B ECA) = CRIME FORMAL (não precisa provar corrupção efetiva, mesmo se o menor já for reincidente)! Todos os crimes do ECA = ação pública INCONDICIONADA (Art. 227).',
    analiseAlternativas: {
      A: 'Incorreta. Contraria expressamente a Súmula 500 do STJ, que classifica o art. 244-B como crime formal.',
      B: 'Incorreta. Deixar a autoridade policial de fazer a comunicação imediata da apreensão constitui crime expresso previsto no art. 231 do ECA (detenção de 6 meses a 2 anos).',
      C: 'Incorreta. Pelo art. 227 do ECA, todos os crimes definidos no Estatuto são de ação penal pública INCONDICIONADA.',
      D: 'Correta. Aplica com rigor a Súmula 500 do STJ e resume corretamente os crimes funcionais/policiais dos arts. 230, 231 e 232 do ECA.',
      E: 'Incorreta. O art. 244-B alcança qualquer pessoa menor de 18 anos (criança ou adolescente) na prática de qualquer infração penal (não apenas crimes hediondos).'
    },
    porqueErrou: {
      0: 'Pela Súmula 500 do STJ, corrupção de menores é crime FORMAL: independe de prova da efetiva corrupção do jovem, ainda que ele já possua passagens anteriores.',
      1: 'O art. 231 do ECA tipifica expressamente como crime a omissão da autoridade policial em comunicar imediatamente a apreensão ao juiz e à família.',
      2: 'O art. 227 do ECA dispõe que todos os crimes previstos no Estatuto são de ação penal pública INCONDICIONADA.',
      4: 'O art. 244-B abrange qualquer menor de 18 anos (inclusive adolescente de 17 anos) e qualquer infração penal.'
    }
  },
  {
    id: 'base35_200_ext_021',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 7.716/1989 + Lei nº 14.532/2023 • Injúria Racial, Racismo Recreativo e Atividade Esportiva/Cultural',
    question:
      'Durante uma partida de futebol em um estádio no Recife, dois torcedores atuando em conjunto proferiram insultos racistas direcionados a um jogador adversário, alegando posteriormente na delegacia que tudo não passou de "brincadeira e descontração típica de arquibancada". Considerando a Lei nº 7.716/1989 com as profundas alterações da Lei nº 14.532/2023, assinale a alternativa correta.',
    options: [
      'A conduta configura crime de injúria racial previsto expressamente no art. 2º-A da Lei nº 7.716/1989 (reclusão de 2 a 5 anos e multa), de ação penal pública incondicionada, imprescritível e inafiançável, com pena aumentada de metade por ter sido praticada mediante concurso de duas ou mais pessoas, além de o art. 20-A prever causa de aumento de 1/3 até metade se o crime for praticado em contexto ou com intuito de descontração, diversão ou recreação ("racismo recreativo").',
      'Por ter ocorrido ofensa dirigida a uma única pessoa determinada e não a uma coletividade, o crime permanece tipificado no art. 140, § 3º, do Código Penal, sendo afiançável, prescritível e de ação penal condicionada à representação.',
      'A alegação de intuito de descontração ou brincadeira esportiva exclui o dolo específico do tipo penal de injúria racial, desclassificando o fato para injúria simples.',
      'A Lei nº 14.532/2023 proibiu a aplicação da pena restritiva de proibição de frequência a locais destinados a práticas esportivas ou culturais, por violar a liberdade de locomoção.',
      'Na hipótese de o crime de injúria racial ser cometido por duas ou mais pessoas, aplica-se causa de diminuição de pena pela coautoria eventual, desde que não haja violência física.'
    ],
    correctIndex: 0,
    explanation:
      'A Lei nº 14.532/2023 promoveu uma revolução cobradíssima em provas: inseriu a injúria racial expressamente no art. 2º-A da Lei de Racismo (Lei nº 7.716/89), com pena de reclusão de 2 a 5 anos e multa (deixando o art. 140, § 3º, do CP restrito a religião ou condição de pessoa idosa ou com deficiência!). Assim, a injúria racial é inafiançável, imprescritível e de ação penal pública incondicionada; tem pena aumentada de METADE se cometida em concurso de duas ou mais pessoas (art. 2º-A, parágrafo único); tem aumento de 1/3 até metade no chamado "racismo recreativo" — contexto de descontração, diversão ou recreação (art. 20-A); e, quando praticada no contexto de atividades esportivas, religiosas, artísticas ou culturais destinadas ao público, prevê pena de 2 a 5 anos e proibição de frequência por 3 anos a tais locais (art. 20, § 2º-A)!',
    fundamentacaoLegal: 'Lei nº 7.716/1989, arts. 2º-A (caput e parágrafo único), 20 (§ 2º-A) e 20-A (incluídos pela Lei nº 14.532/2023); CF/88, art. 5º, XLII.',
    hint: 'Lei 14.532/2023: Injúria racial foi para o Art. 2º-A da Lei 7.716/89 (2 a 5 anos, inafiançável, imprescritível, pública incondicionada) + concurso de 2+ pessoas (+1/2) + racismo recreativo (+1/3 a 1/2)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Lei 14.532/23: Injúria Racial = Art. 2º-A da Lei de Racismo (2-5a) • 2+ pessoas = +1/2 • "Brincadeira"/Racismo recreativo (Art. 20-A) = +1/3 a 1/2 • Estádio/cultura = proibição de frequência por 3 anos!',
    analiseAlternativas: {
      A: 'Correta. Consolida com absoluta exatidão as alterações da Lei nº 14.532/2023 nos arts. 2º-A e 20-A da Lei nº 7.716/1989.',
      B: 'Incorreta. Desde a Lei nº 14.532/2023, a injúria em razão de raça, cor, etnia ou procedência nacional migrou para o art. 2º-A da Lei 7.716/89, tornando-se pública incondicionada, inafiançável e imprescritível.',
      C: 'Incorreta. Longe de excluir o crime, o contexto de descontração, diversão ou recreação configura causa de AUMENTO de pena de 1/3 até metade (art. 20-A).',
      D: 'Incorreta. O art. 20, § 2º-A da Lei 7.716/89 instituiu expressamente a proibição de frequência, por 3 anos, a locais destinados a práticas esportivas, artísticas ou culturais destinadas ao público.',
      E: 'Incorreta. O concurso de duas ou mais pessoas na injúria racial (art. 2º-A, parágrafo único) gera aumento de pena de METADE, jamais diminuição.'
    },
    porqueErrou: {
      1: 'Desatualizado! A Lei 14.532/2023 transferiu a injúria racial (raça, cor, etnia ou procedência nacional) para o art. 2º-A da Lei nº 7.716/1989, tornando-a inafiançável, imprescritível e de ação pública incondicionada.',
      2: 'Alegar "brincadeira" ou "descontração" não isenta o réu — pelo contrário, o art. 20-A (racismo recreativo) AUMENTA a pena de 1/3 até metade!',
      3: 'A Lei 14.532/2023 criou justamente a sanção de proibição de frequência por 3 anos a locais esportivos, artísticos ou culturais (art. 20, § 2º-A).',
      4: 'O concurso de duas ou mais pessoas no art. 2º-A, parágrafo único, é causa de AUMENTO de pena pela metade.'
    }
  },
  {
    id: 'base35_200_ext_022',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 10.741/2003 (Estatuto da Pessoa Idosa) • Prioridade Especial, Ação Penal, Art. 94 (ADI 3.096/STF) e Crimes',
    question:
      'Considerando as disposições penais e protetivas do Estatuto da Pessoa Idosa (Lei nº 10.741/2003) e a interpretação conforme a Constituição dada pelo STF ao seu art. 94 (ADI 3.096), assinale a alternativa correta.',
    options: [
      'Considera-se pessoa idosa aquela com idade igual ou superior a 65 anos, assegurando-se prioridade especial apenas aos maiores de 85 anos.',
      'Os crimes patrimoniais praticados por filhos contra pais idosos continuam sujeitos às escusas absolutórias (imunidades penais absolutas) previstas no art. 181 do Código Penal.',
      'Os crimes definidos no Estatuto da Pessoa Idosa são de ação penal pública incondicionada (art. 95); reter o cartão magnético de conta bancária relativa a benefícios da pessoa idosa com o fim de assegurar pagamento de dívida constitui crime (art. 104); e, quanto aos crimes com pena máxima privativa de liberdade não superior a 4 anos (art. 94), aplica-se apenas o procedimento sumaríssimo da Lei nº 9.099/1995, sem incidência de institutos despenalizadores que contrariem o patamar constitucional de menor potencial ofensivo.',
      'A aplicação do art. 94 da Lei nº 10.741/2003 autoriza a concessão irrestrita de transação penal e composição civil extintiva da punibilidade para todos os crimes contra idosos cuja pena máxima seja de até 4 anos.',
      'A ação penal nos crimes previstos no Estatuto da Pessoa Idosa depende de representação da vítima idosa ou de seu curador quando a pena máxima não ultrapassar 2 anos.'
    ],
    correctIndex: 2,
    explanation:
      'O Estatuto da Pessoa Idosa (Lei nº 10.741/2003) protege pessoas com idade igual ou superior a 60 anos (art. 1º), assegurando prioridade especial aos maiores de 80 anos (art. 3º, § 2º). Todos os crimes do Estatuto são de ação penal pública incondicionada, NÃO se aplicando as imunidades dos arts. 181 e 182 do CP (art. 95). O art. 104 tipifica reter o cartão magnético de conta bancária relativa a benefícios, proventos ou pensão da pessoa idosa com o objetivo de assegurar recebimento ou ressarcimento de dívida (detenção de 6 meses a 2 anos e multa). Por fim, na ADI 3.096, o STF deu interpretação conforme ao art. 94: para crimes com pena máxima de até 4 anos, aplica-se apenas o PROCEDIMENTO célere (rito sumaríssimo) da Lei 9.099/95, vedada a ampliação indevida de institutos despenalizadores para crimes acima de 2 anos!',
    fundamentacaoLegal: 'Lei nº 10.741/2003, arts. 1º, 3º (§ 2º), 94, 95 e 104; STF, ADI 3.096.',
    hint: 'No Estatuto da Pessoa Idosa: 60+ anos (prioridade especial 80+), ação pública INCONDICIONADA sem imunidade do CP (Art. 95) e Art. 94 = SÓ o rito célere (ADI 3.096)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Idoso (Lei 10.741/03): 60+ (superprioridade 80+) • Art. 95 = pública incondicionada + SEM imunidade de filho • Art. 94 (STF ADI 3.096) = SÓ o rito célere até 4 anos, SEM despenalização!',
    analiseAlternativas: {
      A: 'Incorreta. Idosa é a pessoa com 60 anos ou mais (art. 1º), e a prioridade especial (superprioridade) destina-se aos maiores de 80 anos (art. 3º, § 2º).',
      B: 'Incorreta. O art. 95 do Estatuto da Pessoa Idosa afasta expressamente a aplicação dos arts. 181 e 182 do Código Penal (imunidades patrimoniais familiares).',
      C: 'Correta. Sintetiza com rigor os arts. 94 (à luz da ADI 3.096/STF), 95 e 104 da Lei nº 10.741/2003.',
      D: 'Incorreta. O STF na ADI 3.096 barrou a aplicação automática de medidas despenalizadoras (transação penal) a crimes com pena superior a 2 anos, restringindo o art. 94 ao rito processual célere.',
      E: 'Incorreta. Todos os crimes definidos no Estatuto são de ação penal pública incondicionada (art. 95), independentemente da pena.'
    },
    porqueErrou: {
      0: 'Pessoa idosa = 60 anos ou mais (art. 1º); prioridade especial = maiores de 80 anos (art. 3º, § 2º).',
      1: 'O art. 95 do Estatuto afasta expressamente as escusas absolutórias e imunidades relativas (arts. 181 e 182 do CP) quando a vítima é idosa!',
      3: 'Pegadinha clássica da ADI 3.096/STF: o art. 94 aplica apenas o RITO sumaríssimo (mais rápido para beneficiar a vítima idosa), e não os benefícios despenalizadores ao agressor em penas de até 4 anos.',
      4: 'Pelo art. 95, todos os crimes do Estatuto da Pessoa Idosa são de ação penal pública INCONDICIONADA.'
    }
  },
  {
    id: 'base35_200_ext_023',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 9.503/1997 (CTB — Crimes de Trânsito) • Embriaguez ao Volante (Art. 306)',
    question:
      'Em uma blitz da Operação Lei Seca realizada com apoio da PMPE na Avenida Agamenon Magalhães, um motorista é abordado dirigindo em zigue-zague, com forte odor etílico, fala pastosa e olhos avermelhados, recusando-se a realizar o teste do etilômetro (bafômetro). Considerando o crime de embriaguez ao volante previsto no art. 306 do Código de Trânsito Brasileiro (Lei nº 9.503/1997), assinale a alternativa correta.',
    options: [
      'A recusa em soprar o etilômetro impede categoricamente a prisão em flagrante pelo crime do art. 306, devendo o condutor responder exclusivamente por infração administrativa do art. 165-A do CTB.',
      'O crime de embriaguez ao volante é delito de perigo concreto, exigindo a comprovação de que o motorista colocou em risco efetivo um pedestre ou outro veículo identificado.',
      'Para configurar o crime por concentração alcoólica, exige-se taxa igual ou superior a 10 decigramas de álcool por litro de sangue ou 0,5 miligrama de álcool por litro de ar alveolar.',
      'O art. 306 exige que o condutor seja surpreendido exclusivamente em rodovia federal ou estadual, não se aplicando a vias urbanas ou estacionamentos abertos ao público.',
      'Trata-se de crime de perigo abstrato que se constata tanto por concentração igual ou superior a 6 decigramas de álcool por litro de sangue ou igual ou superior a 0,3 miligrama de álcool por litro de ar alveolar, quanto por sinais que indiquem alteração da capacidade psicomotora, verificáveis mediante exame clínico, perícia, vídeo, prova testemunhal ou outros meios de prova em direito admitidos.'
    ],
    correctIndex: 4,
    explanation:
      'O art. 306 do CTB tipifica a embriaguez ao volante como crime de PERIGO ABSTRATO (dispensa demonstração de vítima determinada ou perigo concreto), cuja alteração da capacidade psicomotora pode ser comprovada de duas formas autônomas (§ 1º): I – concentração igual ou superior a 6 decigramas de álcool por litro de sangue OU igual ou superior a 0,3 miligrama de álcool por litro de ar alveolar; OU II – sinais que indiquem, na forma disciplinada pelo CONTRAN, alteração da capacidade psicomotora. Pelo § 2º, a verificação pode ser obtida mediante teste de alcoolemia ou toxicológico, exame clínico, perícia, vídeo, prova testemunhal ou outros meios de prova em direito admitidos (logo, a recusa ao bafômetro não impede o flagrante se presentes os sinais claros de embriaguez!).',
    fundamentacaoLegal: 'Lei nº 9.503/1997 (CTB), art. 306, caput e §§ 1º e 2º.',
    hint: 'Art. 306 do CTB: crime de perigo ABSTRATO • 6 dg/L sangue ou 0,3 mg/L ar alveolar • OU sinais de alteração provados por vídeo, testemunha ou exame clínico!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 306 CTB: 6 dg/L (sangue) | 0,3 mg/L (ar) | OU sinais por vídeo/testemunha/exame clínico! Recusa ao bafômetro NÃO impede flagrante se houver sinais!',
    analiseAlternativas: {
      A: 'Incorreta. Embora o condutor não seja obrigado a soprar o bafômetro, o art. 306, §§ 1º, II, e 2º autoriza a constatação do crime pelos sinais de alteração da capacidade psicomotora via vídeo, testemunhas ou exame clínico.',
      B: 'Incorreta. Segundo jurisprudência pacífica do STF e do STJ, o art. 306 é crime de perigo ABSTRATO (presumido pela lei).',
      C: 'Incorreta. Os patamares legais são 6 decigramas/L de sangue ou 0,3 miligrama/L de ar alveolar (e não 10 dg/L ou 0,5 mg/L).',
      D: 'Incorreta. O crime configura-se em qualquer via pública ou mesmo vias abertas à circulação (urbanas ou rurais).',
      E: 'Correta. Reproduz integralmente a natureza jurídica (perigo abstrato) e os meios de constatação previstos no art. 306, §§ 1º e 2º, do CTB.'
    },
    porqueErrou: {
      0: 'A recusa ao etilômetro gera a infração administrativa do art. 165-A, mas NÃO impede a prisão em flagrante pelo art. 306 se a embriaguez for demonstrada por sinais clínicos, vídeo ou testemunhas.',
      1: 'O art. 306 do CTB é crime de perigo ABSTRATO — não é preciso provar que quase atropelou alguém específico.',
      2: 'Guarde os números exatos do art. 306, § 1º, I: 6 dg/L de sangue ou 0,3 mg/L de ar alveolar.',
      3: 'O delito do art. 306 ocorre em qualquer via pública (urbana ou rodoviária), não se restringindo a rodovias.'
    }
  },
  {
    id: 'base35_200_ext_024',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 9.503/1997 (CTB — Crimes de Trânsito) • Fuga do Local (Art. 305) e Racha Qualificado (Art. 308)',
    question:
      'Sobre os crimes de afastamento do local do sinistro (art. 305) e de participação em competição ou exibição automobilística não autorizada — "racha" (art. 308), ambos previstos no Código de Trânsito Brasileiro, à luz da jurisprudência vinculante do Supremo Tribunal Federal, assinale a alternativa correta.',
    options: [
      'O Supremo Tribunal Federal declarou inconstitucional o art. 305 do CTB (fuga do local do acidente), sob o fundamento de que ele viola a garantia constitucional contra a autoincriminação (*nemo tenetur se detegere*).',
      'O Supremo Tribunal Federal declarou constitucional o art. 305 do CTB (Tema 907), entendendo que ele não viola o direito à não autoincriminação; já o crime de racha (art. 308) admite formas qualificadas preterdolosas com pena de reclusão de 3 a 6 anos se resultar lesão corporal grave e de 5 a 10 anos se resultar morte, quando as circunstâncias evidenciarem que o agente não quis o resultado nem assumiu o risco de produzi-lo.',
      'O crime de racha (art. 308) consuma-se somente quando há disputa entre dois ou mais veículos, ficando excluída a manobra ou exibição perigosa realizada por um único condutor.',
      'Se do racha resultar morte e ficar comprovado que o motorista assumiu deliberadamente o risco de matar (dolo eventual), aplica-se obrigatoriamente o art. 308, § 2º, do CTB, afastando-se o Tribunal do Júri.',
      'O crime de fuga do local do acidente (art. 305) exige que o sinistro tenha deixado vítimas fatais, sendo atípico quando houver apenas danos materiais ou lesões leves.'
    ],
    correctIndex: 1,
    explanation:
      'No RE 971.959 (Tema 907 da Repercussão Geral), o STF decidiu que a regra que prevê o crime do art. 305 do CTB (afastar-se do local do acidente para fugir à responsabilidade penal ou civil) é CONSTITUCIONAL, não ofendendo o princípio do *nemo tenetur se detegere*. Já o art. 308 (racha, disputa ou exibição/demonstração de perícia em manobra de veículo automotor não autorizada, gerando situação de risco) alcança tanto disputas quanto manobras isoladas e prevê formas qualificadas preterdolosas: lesão corporal de natureza grave → reclusão de 3 a 6 anos (§ 1º); morte → reclusão de 5 a 10 anos (§ 2º), desde que o agente não tenha querido o resultado nem assumido o risco (se houver dolo eventual, vai a homicídio doloso no Tribunal do Júri!).',
    fundamentacaoLegal: 'Lei nº 9.503/1997 (CTB), arts. 305 e 308 (caput e §§ 1º e 2º); STF, RE 971.959 (Tema 907).',
    hint: 'Art. 305 = CONSTITUCIONAL (STF Tema 907)! Art. 308 (racha) = 3 a 6 anos (lesão grave) e 5 a 10 anos (morte) apenas se PRETERDOLOSO (sem dolo eventual)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'STF Tema 907: Fuga do local (Art. 305) É CONSTITUCIONAL! Racha (Art. 308): Lesão grave = 3-6a | Morte = 5-10a (SÓ se NÃO houve dolo eventual; se houve dolo eventual → Júri)!',
    analiseAlternativas: {
      A: 'Incorreta. O STF, no Tema 907 (RE 971.959), afirmou expressamente a CONSTITUCIONALIDADE do art. 305 do CTB.',
      B: 'Correta. Reúne com precisão o Tema 907 do STF e a estrutura preterdolosa das qualificadoras dos §§ 1º e 2º do art. 308 do CTB.',
      C: 'Incorreta. O art. 308 pune também a "exibição ou demonstração de perícia em manobra de veículo automotor" (ex.: "cavalo de pau" ou "grau" arriscado praticado por um único condutor).',
      D: 'Incorreta. Os §§ 1º e 2º do art. 308 só incidem quando o agente NÃO quis o resultado nem assumiu o risco; havendo dolo eventual na morte, responde por homicídio doloso (art. 121 CP) no Tribunal do Júri.',
      E: 'Incorreta. O art. 305 abrange inclusive fuga para escapar de responsabilidade civil por meros danos materiais (não exige vítima fatal).'
    },
    porqueErrou: {
      0: 'Atenção à pegadinha clássica: alguns tribunais estaduais consideravam o art. 305 inconstitucional no passado, mas o STF pacificou no Tema 907 que ele É CONSTITUCIONAL!',
      2: 'A redação atual do art. 308 alcança também manobra isolada de exibição ou demonstração de perícia em via pública gerando situação de risco.',
      3: 'Leia o final do art. 308, § 2º: só incide se o agente NÃO quis o resultado nem assumiu o risco! Com dolo eventual, é homicídio doloso (Júri).',
      4: 'O art. 305 fala em fugir à responsabilidade "penal ou civil", abrangendo sinistros mesmo sem vítimas fatais.'
    }
  },
  {
    id: 'base35_200_ext_025',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 9.503/1997 (CTB — Crimes de Trânsito) • Homicídio/Lesão Culposos Qualificados pela Embriaguez e Art. 312-B',
    question:
      'Um motorista dirigindo sob evidente influência de álcool atropela e mata culposamente um ciclista em uma avenida de Jaboatão dos Guararapes. Condenado definitivamente pelo crime de homicídio culposo qualificado na direção de veículo automotor (art. 302, § 3º, do CTB), sua defesa requer a substituição da pena privativa de liberdade por penas restritivas de direitos (art. 44, I, do Código Penal), argumentando tratar-se de delito culposo. À luz da Lei nº 9.503/1997 (com a alteração da Lei nº 14.071/2020), assinale a alternativa correta.',
    options: [
      'A substituição por pena restritiva de direitos é obrigatória para qualquer crime culposo, independentemente da quantidade de pena aplicada ou da embriaguez do condutor.',
      'O homicídio culposo praticado sob influência de álcool sujeita-se à pena de detenção de 2 a 4 anos, aplicando-se a embriaguez apenas como agravante genérica do art. 298 do CTB.',
      'O condutor responderá em concurso material obrigatório pelo homicídio culposo qualificado (art. 302, § 3º) e pelo crime autônomo de embriaguez ao volante (art. 306), somando-se ambas as penas.',
      'A pena cominada ao homicídio culposo praticado sob influência de álcool ou outra substância psicoativa é de reclusão, de 5 a 8 anos, e suspensão ou proibição do direito de obter a permissão ou habilitação, sendo expressamente vedada pelo art. 312-B do CTB a substituição da pena privativa de liberdade por restritiva de direitos (art. 44, I, do CP) tanto nesse crime quanto na lesão corporal culposa qualificada (art. 303, § 2º).',
      'O art. 312-B do CTB veda a substituição da pena privativa de liberdade por restritiva de direitos apenas se o motorista for reincidente específico em crimes de trânsito.'
    ],
    correctIndex: 3,
    explanation:
      'O art. 302, § 3º, do CTB estabelece pena de RECLUSÃO, de 5 (cinco) a 8 (oito) anos (além de suspensão/proibição do direito de dirigir) se o agente conduz veículo automotor sob a influência de álcool ou de qualquer outra substância psicoativa que determine dependência — absorvendo o delito do art. 306 (consunção), pois a embriaguez já integra a qualificadora. Ademais, a Lei nº 14.071/2020 inseriu o art. 312-B no CTB dispondo expressamente: "Aos crimes previstos no § 3º do art. 302 e no § 2º do art. 303 deste Código não se aplica o disposto no inciso I do caput do art. 44 do Código Penal" — vedando a substituição da pena de prisão por restritiva de direitos mesmo tratando-se de crimes culposos e réu primário!',
    fundamentacaoLegal: 'Lei nº 9.503/1997 (CTB), arts. 302 (§ 3º), 303 (§ 2º) e 312-B (incluído pela Lei nº 14.071/2020).',
    hint: 'Art. 302, § 3º = reclusão de 5 a 8 anos; e o Art. 312-B do CTB (Lei 14.071/2020) PROÍBE substituir prisão por restritiva de direitos no homicídio/lesão culposos qualificados pela embriaguez!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'CTB Embriaguez + Morte (Art. 302 § 3º) = RECLUSÃO 5 a 8 anos! Art. 312-B (Lei 14.071/20) = PROÍBE substituir por restritiva de direitos no 302 § 3º e no 303 § 2º!',
    analiseAlternativas: {
      A: 'Incorreta. Apesar da regra geral do art. 44, I, do CP admitir substituição em crimes culposos qualquer que seja a pena, o art. 312-B do CTB criou exceção legal expressa vedando essa substituição.',
      B: 'Incorreta. Detenção de 2 a 4 anos é a pena do homicídio culposo simples (art. 302, caput); sob influência de álcool (§ 3º), a pena passa a RECLUSÃO de 5 a 8 anos.',
      C: 'Incorreta. A embriaguez já constitui qualificadora do art. 302, § 3º, absorvendo o art. 306 sob pena de bis in idem.',
      D: 'Correta. Aplica com exatidão o art. 302, § 3º, e a vedação expressa do art. 312-B do CTB introduzida pela Lei nº 14.071/2020.',
      E: 'Incorreta. O art. 312-B aplica-se indistintamente a réus primários e reincidentes nos crimes do art. 302, § 3º, e art. 303, § 2º.'
    },
    porqueErrou: {
      0: 'Atenção à exceção da Lei 14.071/2020: o art. 312-B do CTB afastou expressamente o art. 44, I, do CP para o homicídio e a lesão grave/gravíssima culposos sob embriaguez!',
      1: 'Detenção de 2 a 4 anos é o caput (simples). No § 3º (embriaguez), a pena é RECLUSÃO de 5 a 8 anos.',
      2: 'Não há concurso material entre art. 302, § 3º, e art. 306: a embriaguez já qualifica o homicídio, absorvendo o delito autônomo para evitar bis in idem.',
      4: 'O art. 312-B não condiciona a proibição à reincidência — veda a substituição inclusive para réu primário.'
    }
  },

  // =========================================================================
  // LEGISLAÇÃO DA PMPE (25 QUESTÕES: base35_200_pmpe_001 a base35_200_pmpe_025)
  // =========================================================================
  {
    id: 'base35_200_pmpe_001',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Círculos Hierárquicos, Posto e Graduação (Arts. 13 a 16)',
    question:
      'À luz da estrutura hierárquica disciplinada nos arts. 13 a 16 da Lei Estadual nº 6.783/1974 (Estatuto dos Policiais Militares de Pernambuco), acerca da distinção entre posto e graduação e da composição dos círculos hierárquicos, assinale a alternativa correta.',
    options: [
      'Posto é o grau hierárquico da praça, conferido pelo Comandante-Geral da Polícia Militar, enquanto graduação é o grau hierárquico do oficial, conferido por ato do Governador do Estado.',
      'Posto é o grau hierárquico do oficial, conferido por ato do Governador do Estado e confirmado em Carta Patente; graduação é o grau hierárquico da praça, conferido pelo Comandante-Geral; e os Aspirantes-a-Oficial e Alunos-Oficiais integram o círculo de Praças Especiais, podendo frequentar excepcionalmente ou em reuniões sociais o círculo dos Oficiais Subalternos.',
      'O Capitão integra o círculo de Oficiais Superiores juntamente com Major, Tenente-Coronel e Coronel, gozando de precedência hierárquica sobre o Aspirante-a-Oficial apenas quando em serviço operacional.',
      'Os Subtenentes e Sargentos integram o círculo de Oficiais Subalternos em razão da função de chefia intermediária exercida nos batalhões de área.',
      'A disciplina policial-militar consiste na ordenação da autoridade em níveis diferentes dentro da estrutura da corporação, enquanto a hierarquia traduz-se na rigorosa observância e no acatamento integral das leis e regulamentos.'
    ],
    correctIndex: 1,
    explanation:
      'No Estatuto da PMPE (Lei Estadual nº 6.783/1974): hierarquia é a ordenação da autoridade em níveis diferentes; disciplina é a rigorosa observância e o acatamento integral das leis, regulamentos, normas e disposições (art. 13). Posto é o grau hierárquico do Oficial, conferido por ato do Governador do Estado; graduação é o grau hierárquico da Praça, conferido pelo Comandante-Geral (art. 15). Nos círculos hierárquicos (art. 14 e Quadro anexo): Oficiais Superiores (Coronel, Tenente-Coronel, Major); Oficiais Intermediários (Capitão); Oficiais Subalternos (1º e 2º Tenentes); Praças Especiais (Aspirante-a-Oficial e Aluno-Oficial — que frequentam o círculo de oficiais subalternos excepcionalmente ou em reuniões sociais); Praças (Subtenente, Sargentos, Cabos e Soldados).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 13, 14, 15 e 16.',
    hint: 'Posto = Oficial (Governador / Carta Patente) • Graduação = Praça (Comandante-Geral) • Capitão = Oficial Intermediário (sozinho!) • Aspirante/Aluno-Oficial = Praças Especiais!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Círculos na PMPE: Superiores (Cel, TC, Maj) • Intermediário (Cap sozinho!) • Subalternos (1º e 2º Ten) • Praças Especiais (Aspirante e Aluno-Oficial)!',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu exatamente os conceitos: posto pertence ao Oficial (conferido pelo Governador) e graduação pertence à Praça (conferida pelo Comandante-Geral).',
      B: 'Correta. Descreve com fidelidade a distinção entre posto e graduação e o enquadramento estatutário das Praças Especiais.',
      C: 'Incorreta. Capitão é Oficial INTERMEDIÁRIO (e não Superior); Oficiais Superiores são apenas Coronel, Tenente-Coronel e Major.',
      D: 'Incorreta. Subtenentes e Sargentos formam círculo próprio de Praças (Círculo de Subtenentes e Sargentos), jamais de Oficiais Subalternos.',
      E: 'Incorreta. Inverteu as definições do art. 13: ordenação da autoridade = HIERARQUIA; observância e acatamento integral das normas = DISCIPLINA.'
    },
    porqueErrou: {
      0: 'Não inverta: POSTO = Oficial (Governador + Carta Patente); GRADUAÇÃO = Praça (Comandante-Geral).',
      2: 'Lembre-se do macete: o Capitão fica sozinho no círculo de Oficiais INTERMEDIÁRIOS!',
      3: 'Subtenentes e Sargentos são PRAÇAS (possuem círculo próprio de Subtenentes e Sargentos), não Oficiais Subalternos (1º e 2º Tenentes).',
      4: 'A banca inverteu os conceitos do art. 13: ordenação da autoridade é HIERARQUIA, enquanto acatamento das normas e regulamentos é DISCIPLINA.'
    }
  },
  {
    id: 'base35_200_pmpe_002',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Precedência Hierárquica, Precedência Funcional e Antiguidade (Arts. 16 e 17)',
    question:
      'Dois 3º Sargentos da PMPE da ativa foram promovidos na mesma data e possuem idêntica antiguidade na graduação anterior de Cabo, bem como mesma data de praça. Paralelamente, um 2º Tenente da reserva remunerada encontra-se em solenidade militar ao lado de um 2º Tenente da ativa. De acordo com as regras de precedência e antiguidade do Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974), assinale a alternativa correta.',
    options: [
      'Persistindo igualdade quanto à data de promoção, antiguidade nos graus anteriores e data de praça, o desempate entre os dois 3º Sargentos será definido por sorteio realizado pelo Comandante da OPM.',
      'Em igualdade de posto, o 2º Tenente da reserva remunerada possui precedência hierárquica sobre o 2º Tenente da ativa, em homenagem ao maior tempo total de contribuição previdenciária.',
      'A precedência funcional prevista em lei ou regulamento jamais pode prevalecer sobre a antiguidade no mesmo posto ou graduação.',
      'A precedência entre policiais militares da ativa do mesmo grau hierárquico é assegurada pela antiguidade no posto ou na graduação (salvo casos de precedência funcional previstos em lei ou regulamento); esgotados os critérios de antiguidade nos graus anteriores e data de praça, prevalece o de maior idade; e, em igualdade de posto ou graduação, os policiais militares da ativa têm precedência sobre os da inatividade.',
      'Entre o Aspirante-a-Oficial e o Subtenente, a precedência hierárquica pertence ao Subtenente quando este contar mais de 20 anos de efetivo serviço na corporação.'
    ],
    correctIndex: 3,
    explanation:
      'O art. 16 da Lei Estadual nº 6.783/1974 estabelece que a precedência entre policiais militares da ativa do mesmo grau hierárquico é assegurada pela antiguidade no posto ou na graduação, SALVO nos casos de precedência funcional estabelecida em lei ou regulamento. Os critérios sucessivos de antiguidade (§ 2º) são: 1) data de promoção/nomeação/declaração/inclusão; 2) antiguidade no posto ou graduação anterior (ou sucessivamente nos anteriores); 3) data de praça; 4) maior idade! Além disso, em igualdade de posto ou graduação, os policiais militares na ATIVA têm precedência sobre os da INATIVIDADE, e o Aspirante-a-Oficial (Praça Especial) é hierarquicamente superior às demais praças (inclusive ao Subtenente)!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 15, § 2º, 16 e 17.',
    hint: 'Ordem de desempate da antiguidade: data no grau atual → graus anteriores → data de praça → MAIOR IDADE! E Ativa SEMPRE precede Inatividade no mesmo grau!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Desempate na Antiguidade: Data atual → Graus anteriores → Data de praça → MAIOR IDADE (nunca sorteio!). Ativa > Inatividade. Aspirante > Subtenente!',
    analiseAlternativas: {
      A: 'Incorreta. Não existe sorteio como critério de desempate na antiguidade: o critério final estatutário após data de praça é a MAIOR IDADE.',
      B: 'Incorreta. Em igualdade de posto ou graduação, os militares da ATIVA têm precedência sobre os da INATIVIDADE (reserva remunerada ou reformados).',
      C: 'Incorreta. A própria lei ressalva expressamente "salvo nos casos de precedência funcional estabelecida em lei ou regulamento" (ex.: militar investido em função de comando superior).',
      D: 'Correta. Sintetiza com exatidão a precedência funcional, a escada de desempate (culminando na maior idade) e a prevalência da ativa sobre a inatividade.',
      E: 'Incorreta. Os Aspirantes-a-Oficial são hierarquicamente superiores às demais praças (art. 15), independentemente do tempo de serviço do Subtenente.'
    },
    porqueErrou: {
      0: 'Jamais há sorteio para definir antiguidade no Estatuto da PMPE: esgotados graus anteriores e data de praça, prevalece o de MAIOR IDADE.',
      1: 'Regra de ouro do Estatuto: no mesmo posto ou graduação, o militar da ATIVA tem precedência sobre o da INATIVIDADE.',
      2: 'A precedência funcional prevista em lei ou regulamento é justamente a exceção legal à antiguidade dentro do mesmo grau hierárquico.',
      4: 'O Aspirante-a-Oficial (Praça Especial) tem precedência hierárquica sobre o Subtenente independentemente do tempo de serviço.'
    }
  },
  {
    id: 'base35_200_pmpe_003',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Valor Policial-Militar (Art. 26) vs. Ética Policial-Militar (Art. 27)',
    question:
      'A Lei Estadual nº 6.783/1974 distingue expressamente as manifestações essenciais do Valor Policial-Militar (art. 26) dos preceitos da Ética Policial-Militar (art. 27), distinção frequentemente explorada em provas da banca AOCP. Assinale a alternativa que apresenta EXCLUSIVAMENTE manifestações essenciais do VALOR Policial-Militar previstas no art. 26 do Estatuto.',
    options: [
      'O sentimento de servir à comunidade pernambucana; o civismo e o culto das tradições históricas; a fé na elevada missão da Polícia Militar; o espírito de corpo; o amor à profissão policial-militar; e o aprimoramento técnico-profissional.',
      'Amar a verdade e a responsabilidade como fundamento da dignidade pessoal; respeitar a dignidade da pessoa humana; e ser discreto em suas atitudes, maneiras e linguagem.',
      'Abster-se de tratar, fora do âmbito apropriado, de matéria sigilosa; acatar as autoridades civis; e garantir assistência moral e material ao seu lar.',
      'Proceder de maneira ilibada na vida pública e na particular; observar as normas da boa educação; e conduzir-se, mesmo fora do serviço, de modo que não sejam prejudicados os princípios da disciplina.',
      'Exercer com autoridade, eficiência e probidade as funções que lhe couberem; cumprir e fazer cumprir as leis e ordens; e zelar pelo preparo próprio, moral, intelectual e físico.'
    ],
    correctIndex: 0,
    explanation:
      'O art. 26 da Lei Estadual nº 6.783/1974 lista 6 manifestações essenciais do VALOR policial-militar (são SUBSTANTIVOS / sentimentos nobres): I – o sentimento de servir à comunidade; II – o civismo e o culto das tradições históricas; III – a fé na elevada missão da Polícia Militar; IV – o espírito de corpo, orgulho do policial militar pela organização onde serve; V – o amor à profissão policial-militar e o entusiasmo com que é exercida; VI – o aprimoramento técnico-profissional. Já os incisos do art. 27 (ÉTICA policial-militar) vêm expressos como VERBOS NO INFINITIVO (amar, exercer, respeitar, cumprir, ser justo, zelar, empregar, praticar, ser discreto, abster-se, acatar, proceder, observar, garantir, conduzir-se)!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 26 e 27.',
    hint: 'Macete imbatível para diferenciar Valor (Art. 26) de Ética (Art. 27): VALOR vem como SUBSTANTIVOS ("o sentimento, o civismo, a fé, o espírito, o amor, o aprimoramento"); ÉTICA vem com VERBOS no infinitivo ("amar, exercer, respeitar, ser discreto...")!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 26 (VALOR) = 6 SUBSTANTIVOS (Sentimento, Civismo, Fé, Espírito de corpo, Amor à profissão, Aprimoramento)! Art. 27 (ÉTICA) = VERBOS no infinitivo (Amar, Respeitar, Ser discreto, Acatar)!',
    analiseAlternativas: {
      A: 'Correta. Reproduz exatamente os seis incisos do art. 26 (Valor Policial-Militar) do Estatuto da PMPE.',
      B: 'Incorreta. Todos os itens ("amar a verdade", "respeitar a dignidade", "ser discreto") são preceitos da ÉTICA policial-militar (art. 27).',
      C: 'Incorreta. Todos os itens ("abster-se", "acatar", "garantir") constam no rol da ÉTICA policial-militar (art. 27).',
      D: 'Incorreta. Todos os itens ("proceder", "observar", "conduzir-se") são preceitos da ÉTICA policial-militar (art. 27).',
      E: 'Incorreta. Todos os itens ("exercer", "cumprir", "zelar") integram os preceitos da ÉTICA policial-militar (art. 27).'
    },
    porqueErrou: {
      1: 'Note os verbos no infinitivo ("amar", "respeitar", "ser"): esses são preceitos da ÉTICA (art. 27), e não manifestações do VALOR (art. 26)!',
      2: 'Os verbos "abster-se", "acatar" e "garantir" pertencem ao art. 27 (Ética Policial-Militar).',
      3: 'Os verbos "proceder", "observar" e "conduzir-se" integram o art. 27 (Ética Policial-Militar).',
      4: '"Exercer", "cumprir" e "zelar" são preceitos da Ética Policial-Militar (art. 27), não manifestações do Valor (art. 26).'
    }
  },
  {
    id: 'base35_200_pmpe_004',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Deveres, Proibição de Comércio e Manifestações Coletivas (Arts. 28, 30 e 40)',
    question:
      'Um Cabo da PMPE em serviço ativo pretende investir parte de suas economias em uma empresa privada do ramo alimentício no Recife, sem assumir qualquer função de administração, gerência ou direção. Simultaneamente, colegas de seu batalhão propõem organizar um abaixo-assinado coletivo de caráter reivindicatório criticando publicamente ato do Comandante da unidade. À luz do Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974), assinale a alternativa correta.',
    options: [
      'O policial militar da ativa é absolutamente proibido de possuir ações ou quotas em qualquer sociedade empresarial, mesmo sem exercer administração ou gerência.',
      'O policial militar da ativa pode exercer livremente o comércio e administrar empresa privada, desde que fora do horário de expediente da escala de serviço.',
      'As manifestações coletivas de caráter reivindicatório contra atos de superiores são permitidas aos policiais militares da ativa, desde que pacíficas e sem porte de armas.',
      'O policial militar da reserva remunerada ou reformado é igualmente proibido de exercer gestão ou administração em empresa privada, salvo autorização do Secretário de Defesa Social.',
      'Ao policial militar da ativa é vedado comerciar ou tomar parte na administração ou gerência de sociedade ou dela ser sócio ou participar, exceto como acionista ou quotista em sociedade anônima ou por quotas de responsabilidade limitada (sem gerência/administração); ademais, são expressamente proibidas quaisquer manifestações coletivas, tanto sobre atos de superiores quanto as de caráter reivindicatório.'
    ],
    correctIndex: 4,
    explanation:
      'O art. 28 da Lei Estadual nº 6.783/1974 proíbe ao policial militar da ATIVA comerciar ou tomar parte na administração ou gerência de sociedade ou dela ser sócio ou participar, EXCETO como acionista ou quotista em sociedade anônima ou por quotas de responsabilidade limitada (logo, pode ser mero sócio quotista/acionista investidor, sem administrar/gerir!). Além disso, os militares na reserva remunerada, quando convocados, também se submetem a restrições específicas, enquanto os inativos não convocados podem gerir empresas privadas. Por fim, o Estatuto veda terminantemente quaisquer manifestações coletivas, tanto sobre atos de superiores quanto as de caráter reivindicatório (além da proibição constitucional de greve e sindicalização).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 28, 30 e 40 (e CF/88, art. 142, § 3º, IV).',
    hint: 'PM da ativa NÃO pode comerciar nem gerir empresa, MAS PODE ser acionista (S/A) ou quotista (Ltda.) sem administrar! E manifestações coletivas sobre atos de superiores ou reivindicatórias são PROIBIDAS!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'PM da ativa em empresa: GERIR/COMERCIAR = PROIBIDO | ACIONISTA ou QUOTISTA sem gerência = PERMITIDO! Manifestação coletiva reivindicatória = SEMPRE PROIBIDA!',
    analiseAlternativas: {
      A: 'Incorreta. O art. 28 traz exceção expressa permitindo ao PM da ativa ser acionista em sociedade anônima ou quotista em sociedade limitada, sem tomar parte na administração/gerência.',
      B: 'Incorreta. A vedação de comerciar ou administrar empresa vigora para o PM da ativa mesmo fora do horário de serviço.',
      C: 'Incorreta. O Estatuto da PMPE proíbe expressamente quaisquer manifestações coletivas sobre atos de superiores ou de caráter reivindicatório.',
      D: 'Incorreta. A proibição do art. 28 dirige-se aos policiais militares da ATIVA (e aos da reserva quando convocados para serviço ativo), não impedindo inativos de empreender.',
      E: 'Correta. Aplica com exatidão a regra e a exceção do art. 28, bem como a vedação estatutária às manifestações coletivas.'
    },
    porqueErrou: {
      0: 'Atenção à exceção clássica de prova: o PM da ativa PODE sim ser acionista (S/A) ou quotista (Ltda.), desde que não exerça administração ou gerência!',
      1: 'Mesmo fora do horário de escala, o PM da ativa é proibido de comerciar ou administrar/gerir empresa privada (art. 28).',
      2: 'Manifestações coletivas de caráter reivindicatório ou sobre atos de superiores são expressamente vedadas pelo Estatuto da PMPE.',
      3: 'A vedação de comerciar ou administrar sociedade aplica-se ao militar da ATIVA (não aos inativos fora de convocação).'
    }
  },
  {
    id: 'base35_200_pmpe_005',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Comando, Subordinação e Responsabilidade Funcional (Arts. 33 a 39)',
    question:
      'No capítulo "Do Comando e da Subordinação" da Lei Estadual nº 6.783/1974 (Estatuto dos Policiais Militares de Pernambuco), acerca da natureza do comando, dos limites da subordinação e das atribuições dos graus hierárquicos, assinale a alternativa correta.',
    options: [
      'O comando constitui prerrogativa personalíssima vinculada exclusivamente à escolha política do chefe do Executivo, desvinculada do grau hierárquico.',
      'A subordinação implica mitigação temporária da dignidade pessoal do subordinado durante o cumprimento de ordens operacionais de risco.',
      'O comando é vinculado ao grau hierárquico e constitui uma prerrogativa impessoal, em cujo exercício o policial militar se define e se caracteriza como chefe; a subordinação não afeta, de modo algum, a dignidade pessoal do policial militar e decorre exclusivamente da estrutura hierarquizada; e cabe ao policial militar a responsabilidade integral pelas decisões que tomar, pelas ordens que emitir e pelos atos que praticar.',
      'Os Cabos e Soldados exercem essencialmente funções de comando e direção estratégica das Organizações Policiais Militares, enquanto os Subtenentes e Sargentos são exclusivamente elementos de execução.',
      'A ordem emitida por superior hierárquico transfere integralmente a responsabilidade ao executante quando legal, eximindo o superior de responder pelas consequências das decisões tomadas.'
    ],
    correctIndex: 2,
    explanation:
      'Nos exatos termos dos arts. 33 a 39 do Estatuto da PMPE (Lei nº 6.783/1974): o comando é a soma de autoridade, deveres e responsabilidades de que o policial militar é investido legalmente quando conduz homens ou dirige uma organização policial-militar; é vinculado ao grau hierárquico e constitui prerrogativa IMPESSOAL (art. 33). A subordinação NÃO afeta, de modo algum, a dignidade pessoal do policial militar e decorre exclusivamente da estrutura hierarquizada da Polícia Militar (art. 34). O Oficial é preparado para o exercício do comando, da chefia e da direção; os Subtenentes e Sargentos auxiliam e complementam as atividades dos Oficiais; e os Cabos e Soldados são, essencialmente, os elementos de EXECUÇÃO (arts. 35 a 37). Por fim, cabe ao PM a responsabilidade integral pelas decisões que tomar, pelas ordens que emitir e pelos atos que praticar (art. 39)!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 33, 34, 35, 36, 37 e 39.',
    hint: 'Comando = prerrogativa IMPESSOAL vinculada ao grau hierárquico • Subordinação = NÃO afeta a dignidade pessoal • Cabos e Soldados = elementos de EXECUÇÃO!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Arts. 33-39 Estatuto PMPE: Comando = IMPESSOAL | Subordinação = NÃO afeta dignidade | Oficiais = Comando/Chefia/Direção | Subten/Sgt = Auxiliam/Complementam | Cb/Sd = EXECUÇÃO!',
    analiseAlternativas: {
      A: 'Incorreta. O comando é prerrogativa IMPESSOAL (não personalíssima) e é estritamente vinculado ao grau hierárquico (art. 33).',
      B: 'Incorreta. O art. 34 afirma categoricamente que a subordinação "não afeta, de modo algum, a dignidade pessoal do policial-militar".',
      C: 'Correta. Consolida literalmente os pilares dos arts. 33, 34 e 39 da Lei Estadual nº 6.783/1974.',
      D: 'Incorreta. Inverteu os papéis: Cabos e Soldados são essencialmente os elementos de EXECUÇÃO (art. 37), enquanto Oficiais exercem comando/chefia/direção e Subtenentes/Sargentos os auxiliam e complementam.',
      E: 'Incorreta. Pelo art. 39, o policial militar tem responsabilidade INTEGRAL pelas decisões que tomar, pelas ordens que emitir e pelos atos que praticar.'
    },
    porqueErrou: {
      0: 'Pegadinha clássica: o comando é prerrogativa IMPESSOAL (não personalíssima) vinculada ao grau hierárquico.',
      1: 'O Estatuto protege expressamente o subordinado: a subordinação NÃO afeta, de modo algum, a dignidade pessoal do policial militar (art. 34).',
      3: 'Cabos e Soldados são essencialmente os elementos de EXECUÇÃO (art. 37); comando, chefia e direção cabem aos Oficiais (art. 35).',
      4: 'O superior responde integralmente pelas ordens que emitir e decisões que tomar (art. 39).'
    }
  },
  {
    id: 'base35_200_pmpe_006',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Violação das Obrigações, Conselho de Justificação e Conselho de Disciplina (Arts. 41 a 48)',
    question:
      'Um 1º Tenente da PMPE e um 2º Sargento com 14 anos de efetivo serviço (estabilidade assegurada) envolvem-se em fatos gravíssimos incompatíveis com o decoro da classe e com a permanência nas fileiras da corporação. Considerando o regime de violação das obrigações e os processos administrativos especiais previstos na Lei Estadual nº 6.783/1974 (arts. 41 a 48) e na Constituição Federal (art. 125, § 4º), assinale a alternativa correta.',
    options: [
      'Ambos serão submetidos a Conselho de Disciplina, cabendo ao Governador do Estado decretar diretamente a perda do posto do Oficial e a exclusão do Sargento.',
      'O 1º Tenente será submetido a Conselho de Justificação, destinado a julgar a incapacidade de Oficial para permanecer na ativa (cabendo ao Tribunal de Justiça de Pernambuco decidir sobre a perda do posto e da patente); já o 2º Sargento com estabilidade assegurada será submetido a Conselho de Disciplina, cujo julgamento em última instância administrativa compete ao Comandante-Geral da PMPE.',
      'A violação dos preceitos da ética policial-militar é considerada igualmente grave em qualquer nível hierárquico, não havendo previsão estatutária de maior gravidade quanto mais elevado for o grau hierárquico do transgressor.',
      'O Conselho de Disciplina destina-se exclusivamente aos Soldados sem estabilidade, pois as praças com mais de 10 anos de serviço somente podem perder a graduação por sentença do STF.',
      'No concurso de crime militar e transgressão disciplinar prevista no Estatuto da PMPE (art. 41, § 2º), aplicam-se cumulativamente a pena criminal e a pena disciplinar pelo mesmo fato idêntico.'
    ],
    correctIndex: 1,
    explanation:
      'No Estatuto da PMPE (Lei nº 6.783/1974): a violação dos preceitos da ética será tão mais grave quanto mais elevado for o grau hierárquico de quem a cometer (art. 41, § 1º); no concurso de crime militar e transgressão disciplinar, será aplicada somente a pena relativa ao crime (art. 41, § 2º). Quanto aos conselhos especiais: o Conselho de Justificação destina-se a julgar a incapacidade do OFICIAL para permanecer na ativa (ou na inatividade), sendo que o Oficial só perde o posto e a patente por decisão do Tribunal de Justiça (TJPE — art. 125, § 4º, CF e art. 47); já o Conselho de Disciplina destina-se ao ASPIRANTE-A-OFICIAL e às PRAÇAS COM ESTABILIDADE ASSEGURADA (art. 48), competindo ao Comandante-Geral o julgamento em última instância!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 41 (§§ 1º e 2º), 46, 47 e 48; CF/88, art. 125, § 4º.',
    hint: 'Oficial = Conselho de JUSTIFICAÇÃO (decisão de perda de posto/patente = TJPE) • Aspirante e Praça ESTÁVEL = Conselho de DISCIPLINA (última instância = Comandante-Geral)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Justificação = OFICIAL (TJPE decide perda da patente) | Disciplina = ASPIRANTE + PRAÇA ESTÁVEL (Comandante-Geral decide)! Quanto maior o grau hierárquico, MAIS GRAVE a violação!',
    analiseAlternativas: {
      A: 'Incorreta. Oficial submete-se a Conselho de Justificação (e o Governador NÃO pode retirar-lhe posto/patente — só o TJPE!); apenas Aspirante e Praça estável vão a Conselho de Disciplina.',
      B: 'Correta. Traça com precisão cirúrgica a competência do Conselho de Justificação (Oficial / TJPE) e do Conselho de Disciplina (Praça estável / Comandante-Geral).',
      C: 'Incorreta. Pelo art. 41, § 1º do Estatuto da PMPE, a violação das obrigações ou dos deveres policiais-militares será tão mais grave quanto mais elevado for o grau hierárquico de quem a cometer.',
      D: 'Incorreta. O Conselho de Disciplina destina-se justamente ao Aspirante-a-Oficial e às Praças COM estabilidade assegurada (praça sem estabilidade sofre processo sumário/licenciamento, não Conselho de Disciplina).',
      E: 'Incorreta. Pela literalidade do art. 41, § 2º do Estatuto da PMPE, no concurso de crime militar e de transgressão disciplinar, será aplicada somente a pena relativa ao crime (ressalvada a falta residual autônoma, Súmula 18/STF).'
    },
    porqueErrou: {
      0: 'Atenção: Oficial vai a Conselho de JUSTIFICAÇÃO e só perde posto/patente por decisão do Tribunal de Justiça (art. 125, § 4º, CF), nunca por ato isolado do Governador.',
      2: 'O art. 41, § 1º do Estatuto da PMPE diz expressamente o contrário: quanto mais elevado o grau hierárquico de quem viola o dever, MAIS GRAVE é a violação!',
      3: 'Conselho de Disciplina (art. 48) aplica-se exatamente ao Aspirante-a-Oficial e às Praças COM estabilidade assegurada (10+ anos de serviço).',
      4: 'O art. 41, § 2º do Estatuto estabelece expressamente que no concurso de crime militar e transgressão disciplinar aplica-se somente a pena relativa ao crime.'
    }
  },
  {
    id: 'base35_200_pmpe_007',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Direitos, Estabilidade da Praça e Prerrogativas (Arts. 49 e 68 a 73)',
    question:
      'Acerca dos direitos e das prerrogativas dos policiais militares disciplinados na Lei Estadual nº 6.783/1974 (arts. 49 e 68 a 73), assinale a alternativa correta.',
    options: [
      'A praça da PMPE adquire estabilidade quando contar 10 ou mais anos de tempo de efetivo serviço; além disso, constituem prerrogativas do policial militar o uso privativo de títulos, uniformes, distintivos, insígnias e emblemas da corporação, o julgamento em foro especial nos crimes militares e o cumprimento de pena de prisão ou detenção somente em organização policial-militar cujo comandante, chefe ou diretor tenha precedência hierárquica sobre o preso.',
      'A estabilidade da praça da Polícia Militar de Pernambuco é adquirida automaticamente após 3 anos de efetivo exercício no estágio probatório, aplicando-se a regra geral do art. 41 da Constituição Federal aos servidores civis.',
      'Somente os oficiais da ativa possuem direito ao porte de arma de fogo e ao uso de uniformes da PMPE, ficando as praças excluídas das prerrogativas estatutárias.',
      'O policial militar da ativa preso em flagrante por crime comum pode ser recolhido a estabelecimento prisional comum juntamente com civis, não havendo prerrogativa de custódia em organização policial-militar durante a tramitação do processo antes de eventual exclusão.',
      'O policial militar reformado por incapacidade física mantém direito absoluto ao uso irrestrito do uniforme em qualquer atividade político-partidária ou comercial privada.'
    ],
    correctIndex: 0,
    explanation:
      'O art. 49 da Lei Estadual nº 6.783/1974 assegura à praça a estabilidade quando contar 10 (dez) ou mais anos de tempo de efetivo serviço (atenção: não se aplica o prazo civil de 3 anos do art. 41 da CF!). Ademais, os arts. 68 a 73 elencam como prerrogativas: uso privativo de títulos, uniformes, distintivos, insígnias e emblemas da PMPE; honras, tratamento e sinais de respeito; cumprimento de pena de prisão ou detenção somente em Organização Policial-Militar cujo comandante, chefe ou diretor tenha precedência hierárquica sobre o preso; e julgamento em foro especial nos crimes militares (Justiça Militar Estadual).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 49 e 68 a 73.',
    hint: 'Estabilidade da praça na PMPE = 10 anos de efetivo serviço (NÃO 3 anos!) + cumprimento de prisão/detenção em OPM cujo comandante tenha precedência hierárquica sobre o preso!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Estatuto PMPE: Estabilidade da Praça = 10 ANOS (nunca 3!) | Prisão/Detenção = em OPM cujo Comandante tenha PRECEDÊNCIA hierárquica sobre o preso!',
    analiseAlternativas: {
      A: 'Correta. Reúne fielmente o marco de 10 anos da estabilidade da praça (art. 49) e as prerrogativas expressas dos arts. 68 a 73 do Estatuto da PMPE.',
      B: 'Incorreta. O prazo de 3 anos do art. 41 da CF aplica-se aos servidores públicos CIVIS; para a praça da PMPE, a estabilidade estatutária exige 10 anos de efetivo serviço.',
      C: 'Incorreta. Tanto oficiais quanto praças gozam das prerrogativas estatutárias de uniformes, insígnias e porte de arma conforme a lei e a regulamentação.',
      D: 'Incorreta. Enquanto mantiver a condição de policial militar, é prerrogativa estatutária o recolhimento/cumprimento de prisão ou detenção em OPM cujo comandante tenha precedência hierárquica sobre o preso.',
      E: 'Incorreta. O Estatuto veda expressamente o uso do uniforme em manifestações de caráter político-partidário ou em atividades incompatíveis com o decoro militar (arts. 71 a 73).'
    },
    porqueErrou: {
      1: 'Pegadinha recorrente da AOCP: 3 anos é estabilidade de servidor CIVIL (art. 41 CF); a praça militar da PMPE adquire estabilidade com 10 ANOS de efetivo serviço!',
      2: 'As prerrogativas estatutárias (uniforme, foro especial militar, prisão em OPM com superior) alcançam todos os policiais militares (oficiais e praças).',
      3: 'O Estatuto garante expressamente a prerrogativa de custódia em OPM cujo comandante tenha precedência hierárquica sobre o militar preso.',
      4: 'O uso de uniformes em atividades político-partidárias é expressamente proibido pelo Estatuto da PMPE.'
    }
  },
  {
    id: 'base35_200_pmpe_008',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Férias Regulamentares e Interrupção (Art. 61)',
    question:
      'Um Soldado da PMPE está em pleno gozo de suas férias anuais regulamentares quando eclode grave situação de perturbação da ordem pública e extrema necessidade do serviço no Estado. De acordo com o art. 61 da Lei Estadual nº 6.783/1974 (Estatuto dos Policiais Militares de Pernambuco), acerca da concessão, acumulação e interrupção das férias, assinale a alternativa correta.',
    options: [
      'As férias do policial militar jamais podem ser interrompidas após seu início, sob pena de nulidade absoluta do ato convocatório do Comando-Geral.',
      'Os períodos de férias não gozados por necessidade do serviço são perdidos definitivamente ao término do exercício financeiro, vedado qualquer registro em assentamentos.',
      'A concessão de férias sofre desconto proporcional na remuneração e suspende a contagem do tempo de efetivo serviço durante o afastamento.',
      'As férias são afastamentos totais do serviço, anual e obrigatoriamente concedidos aos policiais militares para descanso, a partir do último mês do ano a que se referem e durante todo o ano seguinte; somente nos casos de interesse da segurança nacional, de manutenção da ordem, de extrema necessidade do serviço ou de transferência para a inatividade os policiais militares terão interrompido ou deixarão de gozar o período de férias, registrando-se o fato em seus assentamentos.',
      'Somente os Oficiais Superiores podem ter suas férias interrompidas por manutenção da ordem, sendo assegurada inviolabilidade absoluta às férias das Praças.'
    ],
    correctIndex: 3,
    explanation:
      'Nos exatos termos do art. 61 da Lei Estadual nº 6.783/1974, as férias são afastamentos totais do serviço, anual e obrigatoriamente concedidos aos policiais militares para descanso, a partir do último mês do ano a que se referem e durante todo o ano seguinte (concedidas com remuneração devida e computadas como tempo de efetivo serviço — art. 63). O § 4º dispõe que SOMENTE nos casos de: (1) interesse da segurança nacional; (2) manutenção da ordem; (3) extrema necessidade do serviço; ou (4) transferência para a inatividade, os policiais militares terão interrompido ou deixarão de gozar, na época prevista, o período de férias a que tiverem direito, registrando-se então o fato em seus assentamentos!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 61 e 63.',
    hint: 'Guarde as 4 hipóteses taxativas de interrupção/não gozo de férias na PMPE: Segurança Nacional, Manutenção da Ordem, Extrema Necessidade do Serviço ou Transferência para a Inatividade!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Interrupção de Férias (Art. 61 § 4º) — Mnemônico "S-M-E-I": Segurança nacional | Manutenção da ordem | Extrema necessidade do serviço | Inatividade (transferência)! Registra em assentamentos!',
    analiseAlternativas: {
      A: 'Incorreta. O art. 61, § 4º permite expressamente interromper as férias nos quatro casos taxativos, entre eles manutenção da ordem e extrema necessidade do serviço.',
      B: 'Incorreta. O período não gozado não se perde sem registro: o art. 61, § 4º determina expressamente que o fato seja registrado nos assentamentos do militar.',
      C: 'Incorreta. Pelo art. 63, as férias e os demais afastamentos são concedidos com a remuneração devida e computados como tempo de efetivo serviço.',
      D: 'Correta. Reproduz fielmente o conceito, o período de gozo, as quatro hipóteses taxativas de interrupção e o registro em assentamentos do art. 61.',
      E: 'Incorreta. A regra do art. 61, § 4º aplica-se indistintamente a todos os policiais militares (oficiais e praças).'
    },
    porqueErrou: {
      0: 'O art. 61, § 4º autoriza expressamente a interrupção das férias em 4 hipóteses: segurança nacional, manutenção da ordem, extrema necessidade do serviço ou transferência para inatividade.',
      1: 'O período de férias interrompido ou não gozado deve ser obrigatoriamente registrado nos assentamentos do policial militar (art. 61, § 4º).',
      2: 'Pelo art. 63, férias são concedidas COM remuneração e COMPUTADAS como tempo de efetivo serviço.',
      4: 'Não existe distinção entre Oficiais e Praças quanto às causas legais de interrupção das férias no art. 61.'
    }
  },
  {
    id: 'base35_200_pmpe_009',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Afastamentos Temporários: Núpcias, Luto, Instalação e Trânsito (Arts. 62 e 63)',
    question:
      'Um 3º Sargento da PMPE casou-se em março, sofreu o falecimento de seu pai em junho e, em outubro do mesmo ano, foi transferido de Petrolina para o Recife, necessitando de períodos de deslocamento e organização residencial. Conforme os arts. 62 e 63 da Lei Estadual nº 6.783/1974 (Estatuto dos Policiais Militares de Pernambuco), os prazos máximos regulamentares desses quatro afastamentos totais do serviço e seus efeitos jurídicos são, respectivamente:',
    options: [
      'Núpcias: 5 dias; Luto: 5 dias; Instalação: até 15 dias; Trânsito: até 20 dias — todos com desconto de 50% da remuneração.',
      'Núpcias: 10 dias; Luto: 8 dias; Instalação: até 30 dias; Trânsito: até 10 dias — sem contagem como tempo de efetivo serviço.',
      'Núpcias: 8 dias; Luto: 8 dias; Instalação: até 10 dias; Trânsito: até 30 dias — todos concedidos com a remuneração prevista e computados como tempo de efetivo serviço.',
      'Núpcias: 8 dias; Luto: 15 dias; Instalação: até 8 dias; Trânsito: até 15 dias — computados como tempo de serviço apenas para oficiais.',
      'Núpcias: 7 dias; Luto: 7 dias; Instalação: até 10 dias; Trânsito: até 45 dias — sendo o trânsito não remunerado.'
    ],
    correctIndex: 2,
    explanation:
      'O art. 62 da Lei Estadual nº 6.783/1974 estabelece os quatro afastamentos totais do serviço clássicos da PMPE: I – núpcias: 8 (oito) dias; II – luto: 8 (oito) dias; III – instalação: até 10 (dez) dias; IV – trânsito: até 30 (trinta) dias! E o art. 63 assegura expressamente que as férias e os demais afastamentos mencionados são concedidos com a remuneração prevista na legislação específica e computados como tempo de efetivo serviço para todos os efeitos legais!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 62 (incisos I a IV) e 63.',
    hint: 'Tabela de ouro do Art. 62 da PMPE: Núpcias = 8d | Luto = 8d | Instalação = até 10d | Trânsito = até 30d (e TODOS remunerados e contados como efetivo serviço)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Art. 62 PMPE — "NU-LU-IN-TR": Núpcias (8) • Luto (8) • Instalação (até 10) • Trânsito (até 30)! Ordem crescente: 8 - 8 - 10 - 30! Todos remunerados e efetivo serviço (Art. 63)!',
    analiseAlternativas: {
      A: 'Incorreta. Erra todos os prazos (8, 8, 10 e 30) e erra o efeito financeiro, pois são integrais na remuneração (art. 63).',
      B: 'Incorreta. Inverteu Instalação (até 10 dias) com Trânsito (até 30 dias), errou Núpcias (8 dias) e negou indevidamente a contagem de efetivo serviço.',
      C: 'Correta. Apresenta com precisão exata os quatro prazos do art. 62 (8, 8, até 10 e até 30 dias) e os efeitos remuneratórios e de efetivo serviço do art. 63.',
      D: 'Incorreta. Luto é 8 dias (não 15), Instalação é até 10 dias, Trânsito é até 30 dias, e a contagem de tempo vale para oficiais e praças.',
      E: 'Incorreta. Núpcias e Luto são 8 dias (não 7), Trânsito é até 30 dias (não 45) e todos são remunerados.'
    },
    porqueErrou: {
      0: 'Decore a sequência crescente do art. 62: Núpcias (8d), Luto (8d), Instalação (até 10d) e Trânsito (até 30d) — todos com remuneração integral!',
      1: 'Cuidado com a inversão clássica da banca: INSTALAÇÃO é até 10 dias e TRÂNSITO é até 30 dias (e Núpcias = 8 dias)!',
      3: 'Tanto Núpcias quanto Luto são de 8 dias na PMPE, Instalação até 10 dias e Trânsito até 30 dias, contando como efetivo serviço para todos.',
      4: 'Núpcias/Luto = 8 dias; Trânsito = até 30 dias (e sempre com remuneração, conforme o art. 63).'
    }
  },
  {
    id: 'base35_200_pmpe_010',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Licenças: Especial, LTIP, LTSP e LTSPF (Arts. 64 a 67)',
    question:
      'Acerca das modalidades de licença previstas nos arts. 64 a 67 da Lei Estadual nº 6.783/1974 (Licença Especial, Licença para Tratar de Interesse Particular — LTIP, Licença para Tratamento de Saúde de Pessoa da Família — LTSPF e Licença para Tratamento de Saúde Própria — LTSP), assinale a alternativa correta.',
    options: [
      'A Licença para Tratar de Interesse Particular (LTIP) pode ser concedida já no primeiro ano de ingresso do Soldado, sem prejuízo da remuneração mensal e da contagem de tempo de serviço.',
      'A Licença Especial corresponde a 3 meses a cada 5 anos de serviço, sendo sempre concedida com prejuízo da remuneração e impedindo o gozo de férias no mesmo exercício.',
      'As licenças concedidas ao policial militar nunca podem ser interrompidas antes do término do prazo inicialmente deferido, nem mesmo em caso de mobilização ou estado de guerra.',
      'A Licença para Tratamento de Saúde de Pessoa da Família (LTSPF) somente pode ser concedida sem remuneração e acarreta perda automática da estabilidade da praça.',
      'A Licença para Tratar de Interesse Particular (LTIP) é a autorização para afastamento total do serviço concedida ao policial militar com mais de 10 anos de efetivo serviço que a requerer com essa finalidade, sendo sempre concedida com prejuízo da remuneração e da contagem do tempo de efetivo serviço; já a Licença Especial refere-se originalmente a cada decênio de efetivo serviço (6 meses) sem prejuízo da remuneração, podendo as licenças ser interrompidas a pedido ou nas hipóteses legais, como mobilização, estado de guerra, estado de sítio ou cumprimento de sentença restritiva da liberdade.'
    ],
    correctIndex: 4,
    explanation:
      'Nos arts. 64 a 67 da Lei Estadual nº 6.783/1974: licença é a autorização para o afastamento total do serviço, em caráter temporário, nas 4 modalidades (§ 1º do art. 64): a) Especial; b) para tratar de interesse particular (LTIP); c) para tratamento de saúde de pessoa da família (LTSPF); d) para tratamento de saúde própria (LTSP). A LTIP (art. 66) exige MAIS DE 10 ANOS de efetivo serviço e é SEMPRE concedida COM PREJUÍZO da remuneração e da contagem do tempo de efetivo serviço! Já a Licença Especial (art. 65) tem duração estatutária de 6 meses a cada decênio (10 anos) de efetivo serviço, sem prejuízo da remuneração e do tempo de serviço. Além disso, as licenças podem ser interrompidas a pedido ou em casos de mobilização/estado de guerra, estado de sítio, cumprimento de sentença que importe restrição da liberdade individual, denúncia/pronúncia em processo criminal ou indiciamento em IPM a juízo da autoridade competente.',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 64, 65, 66 e 67.',
    hint: 'Atenção à LTIP na PMPE: exige MAIS DE 10 ANOS de efetivo serviço e é SEMPRE COM PREJUÍZO da remuneração e da contagem de tempo de efetivo serviço!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'LTIP na PMPE = >10 anos de efetivo serviço + SEM salário + SEM contar tempo de serviço! Licença Especial = 6 meses por decênio (10 anos) COM salário e COM contagem de tempo!',
    analiseAlternativas: {
      A: 'Incorreta. A LTIP exige MAIS DE 10 ANOS de efetivo serviço e é sempre concedida COM prejuízo da remuneração e da contagem de tempo de efetivo serviço.',
      B: 'Incorreta. A Licença Especial no texto do Estatuto é de 6 meses por decênio (10 anos), SEM prejuízo da remuneração, e não impede férias.',
      C: 'Incorreta. O art. 67 prevê expressamente diversas hipóteses de interrupção das licenças (a pedido, mobilização, estado de guerra, estado de sítio, cumprimento de sentença etc.).',
      D: 'Incorreta. A LTSPF não acarreta perda da estabilidade nem exclui o amparo legal previsto no Estatuto para assistência a dependentes.',
      E: 'Correta. Apresenta com precisão cirúrgica os requisitos e efeitos da LTIP, da Licença Especial e da interrupção das licenças nos arts. 64 a 67.'
    },
    porqueErrou: {
      0: 'Errou os dois requisitos da LTIP: ela exige MAIS DE 10 ANOS de efetivo serviço e ocorre SEMPRE COM prejuízo da remuneração e do tempo de serviço!',
      1: 'No Estatuto da PMPE (art. 65), a Licença Especial é de 6 meses a cada 10 anos (decênio), SEM prejuízo da remuneração.',
      2: 'O art. 67 do Estatuto elenca expressamente casos em que a licença pode ser interrompida (como mobilização, estado de guerra, estado de sítio ou cumprimento de sentença).',
      3: 'A LTSPF não provoca perda da estabilidade da praça.'
    }
  },
  {
    id: 'base35_200_pmpe_011',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Agregação: Conceito e Hipóteses Temporais (Arts. 75 a 77)',
    question:
      'Em determinada OPM da PMPE, quatro policiais militares da ativa encontram-se nas seguintes situações: (I) um Cabo ultrapassou 1 ano contínuo em Licença para Tratamento de Saúde Própria (LTSP); (II) um 1º Sargento ultrapassou 6 meses contínuos em Licença para Tratar de Interesse Particular (LTIP); (III) um 2º Tenente ultrapassou 6 meses contínuos em Licença para Tratamento de Saúde de Pessoa da Família (LTSPF); e (IV) um Major foi julgado incapaz definitivamente enquanto tramita o processo de reforma. À luz dos arts. 75 a 77 da Lei Estadual nº 6.783/1974, assinale a alternativa correta sobre a agregação.',
    options: [
      'Todos os quatro policiais militares enquadram-se em hipóteses legais de agregação, situação na qual o policial militar da ativa deixa de ocupar vaga na escala hierárquica de seu quadro, nela permanecendo sem número, sendo certo que, na legislação de Pernambuco, o agregado continua considerado na ativa para todos os efeitos.',
      'Apenas os casos I e IV ensejam agregação, pois a LTIP e a LTSPF somente geram agregação após ultrapassarem 2 anos contínuos de afastamento.',
      'A agregação configura hipótese de exclusão definitiva do serviço ativo da PMPE, extinguindo o vínculo hierárquico do militar com a corporação.',
      'Somente os Oficiais podem ser agregados, visto que a agregação não se aplica às Praças (Cabos, Sargentos e Soldados) em nenhuma hipótese.',
      'A agregação por ultrapassar 1 ano contínuo de LTSP exige que a doença tenha sido adquirida exclusivamente em operação policial-militar de combate.'
    ],
    correctIndex: 0,
    explanation:
      'O art. 75 da Lei Estadual nº 6.783/1974 define a agregação como a situação na qual o policial militar da ativa permanece sem número na escala hierárquica de seu quadro (continuando na ATIVA — não é exclusão!). Entre as hipóteses obrigatórias do art. 75, § 1º, constam expressamente: ultrapassar 1 (um) ano contínuo de LTSP ou de incapacidade temporária; ultrapassar 6 (seis) meses contínuos em LTIP; ultrapassar 6 (seis) meses contínuos em LTSPF; e ser julgado incapaz definitivamente enquanto tramita o processo de reforma! Portanto, todos os quatro casos impõem a agregação.',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 75, 76 e 77.',
    hint: 'Prazos de agregação por licenças na PMPE: LTSP (saúde própria) = > 1 ANO contínuo | LTIP e LTSPF (interesse particular e família) = > 6 MESES contínuos! E o agregado continua na ATIVA, sem número!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Agregação (Art. 75) = Continua na ATIVA, SEM NÚMERO na escala! Prazos: Saúde PRÓPRIA (LTSP) = >1 ANO | Interesse particular (LTIP) ou FAMÍLIA (LTSPF) = >6 MESES!',
    analiseAlternativas: {
      A: 'Correta. Identifica corretamente os quatro casos previstos no art. 75, § 1º, bem como o conceito legal de agregação (ativa, sem número na escala).',
      B: 'Incorreta. Tanto a LTIP quanto a LTSPF determinam a agregação assim que ultrapassam 6 MESES contínuos (e não 2 anos).',
      C: 'Incorreta. A agregação NÃO é causa de exclusão do serviço ativo — o militar agregado permanece na ATIVA (apenas sem número na escala hierárquica).',
      D: 'Incorreta. A agregação aplica-se igualmente a Oficiais e Praças da ativa da PMPE.',
      E: 'Incorreta. Ultrapassar 1 ano contínuo em LTSP gera agregação independentemente de a moléstia ter relação com operação policial.'
    },
    porqueErrou: {
      1: 'Guarde a diferença de prazos do art. 75: LTSP (saúde própria) agrega após 1 ANO contínuo; LTIP e LTSPF agregam após apenas 6 MESES contínuos!',
      2: 'Agregação é situação especial do militar da ATIVA (sem número na escala), e NÃO causa de exclusão do serviço ativo.',
      3: 'Tanto Oficiais quanto Praças da ativa podem ser agregados nas hipóteses do art. 75.',
      4: 'Qualquer LTSP contínua superior a 1 ano determina a agregação, independentemente da origem da doença.'
    }
  },
  {
    id: 'base35_200_pmpe_012',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Reversão (Arts. 78 e 79) e Excedente (Art. 80)',
    question:
      'Após cessar o motivo que havia determinado sua agregação, um Capitão da PMPE retorna ao respectivo quadro, fazendo com que o efetivo do posto fique temporariamente acima do limite legal e colocando o Capitão mais moderno da escala em situação especial. Considerando os institutos da reversão e do excedente disciplinados nos arts. 78 a 80 da Lei Estadual nº 6.783/1974, assinale a alternativa correta.',
    options: [
      'A reversão significa o retorno do militar reformado por invalidez definitiva ao serviço ativo, mediante novo concurso público.',
      'Reversão é o ato pelo qual o policial militar agregado retorna ao respectivo quadro tão logo cesse o motivo que determinou a sua agregação, voltando a ocupar o lugar que lhe competir na respectiva escala numérica; e o militar que fica na condição de excedente ocupa a mesma posição relativa em antiguidade (recebendo a abreviatura "Excd") e concorre, em igualdade de condições e sem nenhuma restrição, a qualquer cargo policial-militar e às promoções.',
      'O policial militar na situação de excedente fica impedido de concorrer a promoções por merecimento ou antiguidade enquanto não vagar novo cargo em seu quadro.',
      'A passagem à situação de excedente depende de decreto prévio do Governador do Estado aprovado pela Assembleia Legislativa, nunca ocorrendo de forma automática.',
      'A promoção por bravura sem existência de vaga no respectivo quadro constitui causa imediata de transferência ex officio para a reserva remunerada, não gerando a condição de excedente.'
    ],
    correctIndex: 1,
    explanation:
      'No Estatuto da PMPE (Lei nº 6.783/1974): REVERSÃO (arts. 78 e 79) é o ato pelo qual o policial militar AGREGADO retorna ao respectivo quadro tão logo cesse o motivo que determinou a sua agregação, voltando a ocupar o lugar que lhe competir na respectiva escala numérica, na primeira vaga que ocorrer (ou sendo o mais moderno deslocado para excedente). EXCEDENTE (art. 80) é a situação transitória a que, AUTOMATICAMENTE, passa o PM que: teve cessado o motivo da agregação com quadro completo; aguarda colocação por ter sido promovido por bravura sem haver vaga; foi promovido indevidamente; ou é o mais moderno da escala cujo efetivo foi ultrapassado. O excedente é considerado em efetivo serviço para TODOS os efeitos e concorre, em igualdade de condições e SEM NENHUMA RESTRIÇÃO, a qualquer cargo PM e à promoção!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 78, 79 e 80.',
    hint: 'Reversão = retorno do AGREGADO ao quadro (diferente do servidor civil!) • Excedente = situação transitória AUTOMÁTICA que concorre SEM RESTRIÇÕES a cargos e promoções!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'CUIDADO Direito Adm x Estatuto PMPE: No Estatuto Militar, REVERSÃO é o retorno do AGREGADO ao quadro (não do aposentado)! E EXCEDENTE é automático e concorre a TUDO sem restrição!',
    analiseAlternativas: {
      A: 'Incorreta. Pegadinha clássica com a Lei 8.112/90 (servidores civis): no Estatuto da PMPE, reversão é o retorno do militar AGREGADO ao quadro (arts. 78-79), não do reformado!',
      B: 'Correta. Define com perfeição tanto a reversão (arts. 78-79) quanto a condição e os direitos plenos do excedente (art. 80).',
      C: 'Incorreta. O art. 80, § 1º garante expressamente que o excedente concorre em igualdade de condições e SEM NENHUMA RESTRIÇÃO a cargos e promoções.',
      D: 'Incorreta. O caput do art. 80 dispõe que o policial militar passa à situação de excedente de forma TRANSITÓRIA e AUTOMÁTICA.',
      E: 'Incorreta. A promoção por bravura sem haver vaga é justamente uma das hipóteses clássicas que colocam o militar na situação de EXCEDENTE (art. 80, II).'
    },
    porqueErrou: {
      0: 'Não confunda Estatuto Civil com Estatuto Militar! Na PMPE (art. 78), REVERSÃO é o retorno do militar AGREGADO ao seu quadro assim que cessa o motivo da agregação.',
      2: 'O excedente NÃO sofre prejuízo na carreira: pelo art. 80, concorre em igualdade de condições e sem restrição a cargos e promoções!',
      3: 'A passagem à condição de excedente é AUTOMÁTICA e transitória (art. 80, caput).',
      4: 'Quem é promovido por bravura sem vaga não vai para a reserva — passa automaticamente à condição de EXCEDENTE (art. 80).'
    }
  },
  {
    id: 'base35_200_pmpe_013',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Ausente, Desertor, Desaparecido e Extraviado (Arts. 81 a 84)',
    question:
      'Considere duas ocorrências distintas envolvendo policiais militares da ativa da PMPE: (Situação 1) um Soldado deixou de comparecer ao batalhão sem comunicar motivo de impedimento há 36 horas consecutivas; caso sua ausência injustificada persista e ultrapasse 8 dias, incorrerá em figura penal militar específica; (Situação 2) um Cabo que participava de operação policial em área de desastre climático teve seu paradeiro totalmente ignorado por 10 dias sem qualquer indício de deserção, e, transcorridos 35 dias, continua sem ser localizado. Conforme os arts. 81 a 84 da Lei Estadual nº 6.783/1974, as classificações estatutárias corretas para cada marco temporal são:',
    options: [
      'Situação 1: desertor após 24h e extraviado após 8 dias; Situação 2: ausente após 8 dias e desertor após 30 dias.',
      'Situação 1: ausente após 48h e desertor após 15 dias; Situação 2: extraviado após 8 dias e desaparecido após 30 dias.',
      'Situação 1: desaparecido após 24h e ausente após 8 dias; Situação 2: desertor após 8 dias e reformado automaticamente após 30 dias.',
      'Situação 1: ausente (mais de 24 horas consecutivas sem comparecer ou ausentar-se sem licença — art. 81) e desertor (nos casos previstos na legislação penal militar, ou seja, ausência sem licença por mais de 8 dias — art. 82); Situação 2: desaparecido (paradeiro ignorado em serviço/operação/calamidade por mais de 8 dias sem indício de deserção — art. 83) e extraviado (permanecer desaparecido por mais de 30 dias — art. 84).',
      'Situação 1: ausente após 24h e extraviado após 8 dias; Situação 2: desaparecido após 15 dias e falecido presumido após 30 dias.'
    ],
    correctIndex: 3,
    explanation:
      'Os arts. 81 a 84 do Estatuto da PMPE (Lei nº 6.783/1974) formam uma sequência temporal indispensável para provas da AOCP: Art. 81 (AUSENTE) = mais de 24 horas consecutivas sem comparecer à OPM sem comunicar impedimento ou ausentar-se sem licença; Art. 82 (DESERTOR) = nos casos previstos na legislação penal militar (art. 187 do CPM: ausência sem licença por mais de 8 dias); Art. 83 (DESAPARECIDO) = em desempenho de serviço, viagem, operações PM ou calamidade pública com paradeiro ignorado por mais de 8 dias, sem indício de deserção; Art. 84 (EXTRAVIADO) = policial militar que permanecer desaparecido por mais de 30 dias!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 81, 82, 83 e 84; Código Penal Militar, art. 187.',
    hint: 'Quadro temporal da PMPE: Ausente = >24h | Desertor = >8d (CPM) | Desaparecido = >8d em serviço/calamidade (sem indício de deserção) | Extraviado = >30d desaparecido!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Arts. 81-84 PMPE — Escala dos 4 D/A: Ausente (>24h) → Desertor (>8d sem licença) || Desaparecido (>8d em serviço/calamidade) → Extraviado (>30d desaparecido)!',
    analiseAlternativas: {
      A: 'Incorreta. Trocou todos os institutos e prazos: 24h gera ausência (não deserção) e 8 dias sem licença gera deserção (não extravio).',
      B: 'Incorreta. Os prazos não são 48h nem 15 dias, além de inverter desaparecido (>8 dias) com extraviado (>30 dias).',
      C: 'Incorreta. Mistura as hipóteses voluntárias (ausente/desertor) com as involuntárias em serviço (desaparecido/extraviado).',
      D: 'Correta. Mapeia com precisão absoluta todos os quatro artigos (arts. 81, 82, 83 e 84) e seus marcos exatos (>24h, >8d, >8d e >30d).',
      E: 'Incorreta. Extraviado não decorre de 8 dias de ausência injustificada, e desaparecido exige mais de 8 dias (não 15 dias).'
    },
    porqueErrou: {
      0: 'Não misture: ausência injustificada gera AUSENTE (>24h) → DESERTOR (>8d); sumiço em operação/calamidade gera DESAPARECIDO (>8d) → EXTRAVIADO (>30d)!',
      1: 'Os marcos corretos são >24h (ausente), >8d (desertor ou desaparecido) e >30d (extraviado — sempre depois de desaparecido!).',
      2: 'Desaparecido e extraviado pressupõem serviço, viagem, operação ou calamidade sem indício de deserção — nunca ausência voluntária.',
      4: 'Desaparecido ocorre com mais de 8 dias (art. 83) e extraviado após mais de 30 dias desaparecido (art. 84).'
    }
  },
  {
    id: 'base35_200_pmpe_014',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Exclusão do Serviço Ativo e Transferência para Reserva Remunerada (Arts. 85 a 91)',
    question:
      'Um 1º Sargento da PMPE que completou o tempo legal de serviço requer transferência para a reserva remunerada a pedido, porém constata-se que ele responde atualmente a processo penal perante a Justiça Militar Estadual. Considerando as regras sobre desligamento/exclusão do serviço ativo e transferência para a reserva remunerada (a pedido e *ex officio*) previstas na Lei Estadual nº 6.783/1974 (arts. 85 a 91), assinale a alternativa correta.',
    options: [
      'A transferência para a reserva remunerada a pedido deve ser concedida imediatamente, pois responder a processo criminal não impede o deferimento do requerimento de inatividade.',
      'A agregação e a situação de excedente integram o rol taxativo do art. 85 como formas de desligamento ou exclusão definitiva do serviço ativo da PMPE.',
      'Não será concedida transferência para a reserva remunerada a pedido ao policial militar que estiver respondendo a inquérito ou processo em qualquer jurisdição ou cumprindo pena de qualquer natureza; ademais, o art. 85 elenca como causas de desligamento/exclusão do serviço ativo a transferência para a reserva remunerada, reforma, demissão, perda de posto e patente, licenciamento, exclusão a bem da disciplina, deserção, falecimento e extravio.',
      'A transferência ex officio para a reserva remunerada dispensa previsão em lei e depende de requerimento escrito e irretratável do próprio policial militar.',
      'Uma vez transferido para a reserva remunerada, o policial militar fica dispensado definitivamente da prestação de serviço ativo em qualquer circunstância, inclusive em caso de mobilização ou convocação extraordinária.'
    ],
    correctIndex: 2,
    explanation:
      'O art. 85 da Lei Estadual nº 6.783/1974 lista as 9 formas de desligamento/exclusão do serviço ativo: I – transferência para a reserva remunerada; II – reforma; III – demissão; IV – perda de posto e patente; V – licenciamento; VI – exclusão a bem da disciplina; VII – deserção; VIII – falecimento; IX – extravio. Quanto à reserva remunerada a pedido (art. 89), o Estatuto estabelece vedação expressa: NÃO será concedida transferência para a reserva remunerada a pedido ao PM que estiver respondendo a inquérito ou processo em qualquer jurisdição, ou cumprindo pena de qualquer natureza! E lembre-se: na reserva remunerada (diferente da reforma), o militar ainda fica sujeito à convocação/prestação de serviço na ativa.',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 3º, 85, 88, 89 e 90.',
    hint: 'Reserva remunerada A PEDIDO é proibida se o PM estiver respondendo a inquérito/processo em qualquer jurisdição ou cumprindo pena! E agregação/excedente NÃO excluem da ativa!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Reserva a pedido BLOQUEADA se: respondendo a IP/processo (qualquer jurisdição) OU cumprindo pena! E lembre: Reserva = pode ser convocado; Reforma = dispensa definitiva!',
    analiseAlternativas: {
      A: 'Incorreta. O Estatuto veda expressamente a reserva remunerada a pedido enquanto o PM estiver respondendo a inquérito ou processo em qualquer jurisdição.',
      B: 'Incorreta. Agregação e excedente são situações especiais do militar DA ATIVA, não integrando as hipóteses de desligamento/exclusão do art. 85.',
      C: 'Correta. Expõe com exatidão os impedimentos da reserva remunerada a pedido e o rol integral das nove hipóteses do art. 85 do Estatuto da PMPE.',
      D: 'Incorreta. A transferência *ex officio* (art. 90) ocorre compulsoriamente por determinação legal (ex.: atingir idade-limite ou tempo de permanência), independendo de pedido do militar.',
      E: 'Incorreta. A dispensa definitiva do serviço na ativa caracteriza a REFORMA; o militar na reserva remunerada permanece sujeito à prestação de serviço na ativa mediante convocação.'
    },
    porqueErrou: {
      0: 'Pegadinha clássica: responder a inquérito ou processo em qualquer jurisdição (ou cumprir pena) IMPEDE a transferência para a reserva remunerada a pedido!',
      1: 'Agregação e excedente NÃO excluem o militar da ativa — ambos continuam pertencendo ao serviço ativo.',
      3: 'Transferência *ex officio* significa exatamente "de ofício" (compulsória, por força de lei), dispensando requerimento do militar.',
      4: 'Você confundiu Reserva Remunerada com Reforma: quem fica dispensado definitivamente de qualquer serviço ativo é o REFORMADO.'
    }
  },
  {
    id: 'base35_200_pmpe_015',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Reforma Policial-Militar (Arts. 94 a 103)',
    question:
      'Durante troca de tiros em operação de policiamento ostensivo no Sertão de Pernambuco, um Soldado da PMPE é atingido por disparo de arma de fogo e, após avaliação pela Junta Militar de Saúde, é julgado incapaz definitivamente para todo e qualquer trabalho. A respeito da reforma disciplinada na Lei Estadual nº 6.783/1974 (arts. 94 a 103), assinale a alternativa correta.',
    options: [
      'A reforma é aplicada exclusivamente mediante requerimento voluntário do policial militar, jamais podendo ser efetivada ex officio pela Administração.',
      'O policial militar reformado continua sujeito à convocação ordinária para o policiamento ostensivo em grandes eventos estaduais.',
      'O policial militar da ativa julgado incapaz definitivamente por ferimento recebido na manutenção da ordem pública será reformado com proventos proporcionais ao tempo de serviço, independentemente da gravidade da sequela.',
      'A reforma por condenação judicial ou decisão do Tribunal de Justiça em Conselho de Justificação é vedada pelo Estatuto da PMPE, cabendo apenas em casos de invalidez física.',
      'A passagem à situação de inatividade mediante reforma efetua-se ex officio, dispensa definitivamente o policial militar da prestação de serviço na ativa (continuando a perceber remuneração do Estado) e aplica-se, entre outras hipóteses, por atingimento das idades-limites de permanência na reserva remunerada, por incapacidade definitiva para o serviço ativo — assegurados proventos integrais quando decorrente de ferimento recebido na manutenção da ordem pública — ou por condenação à pena de reforma por sentença transitada em julgado.'
    ],
    correctIndex: 4,
    explanation:
      'No Estatuto da PMPE (Lei Estadual nº 6.783/1974), a REFORMA efetua-se sempre EX OFFICIO (nunca "a pedido"!) e dispensa DEFINITIVAMENTE o policial militar da prestação de serviço na ativa, continuando ele a perceber remuneração (proventos) do Estado. Ocorre quando o PM: atinge as idades-limites de permanência na reserva remunerada; é julgado incapaz definitivamente para o serviço ativo (sendo com remuneração INTEGRAL quando decorrente de ferimento recebido na manutenção da ordem pública, enfermidade contraída nessa situação ou acidente em serviço/moléstia profissional grave prevista em lei); está agregado por mais de 2 anos por incapacidade temporária; é condenado à pena de reforma por sentença passada em julgado; ou é oficial/praça reformado em decisão de Conselho de Justificação (TJPE) ou Conselho de Disciplina!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 3º, II, "b", e arts. 94 a 103.',
    hint: 'Reforma na PMPE é SEMPRE EX OFFICIO (nunca a pedido!) + dispensa DEFINITIVAMENTE da ativa + ferimento na manutenção da ordem pública = proventos INTEGRAIS!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'REFORMA (PMPE): SEMPRE Ex Officio (não existe reforma a pedido!) • Dispensa DEFINITIVA • Ferimento na ordem pública/serviço = proventos INTEGRAIS (não proporcionais)!',
    analiseAlternativas: {
      A: 'Incorreta. A reforma efetua-se sempre EX OFFICIO (jamais a pedido — quem pode ser a pedido ou ex officio é a reserva remunerada!).',
      B: 'Incorreta. O reformado está dispensado DEFINITIVAMENTE da prestação de serviço na ativa (art. 3º, II, "b").',
      C: 'Incorreta. Quando a incapacidade definitiva decorre de ferimento recebido na manutenção da ordem pública (ou acidente em serviço), a reforma assegura remuneração INTEGRAL (e não proporcional ao tempo de serviço)!',
      D: 'Incorreta. O Estatuto prevê expressamente a reforma disciplinar/penal em virtude de condenação à pena de reforma passada em julgado ou decisão em Conselho de Justificação/Disciplina.',
      E: 'Correta. Consolida com rigor a natureza ex officio, a dispensa definitiva da ativa, a integralidade dos proventos por ferimento em operação e as demais hipóteses estatutárias.'
    },
    porqueErrou: {
      0: 'Cuidado: Reserva Remunerada pode ser a pedido ou ex officio; REFORMA é sempre EX OFFICIO!',
      1: 'Quem pode ser convocado é o militar da Reserva Remunerada; o REFORMADO está definitivamente dispensado do serviço ativo.',
      2: 'Ferimento recebido na manutenção da ordem pública garante reforma com proventos INTEGRAIS, independentemente do tempo de serviço!',
      3: 'O Estatuto prevê expressamente a reforma decorrente de condenação à pena de reforma ou decisão do TJPE em Conselho de Justificação.'
    }
  },
  {
    id: 'base35_200_pmpe_016',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) • Demissão (Oficiais), Licenciamento (Praças) e Exclusão a Bem da Disciplina',
    question:
      'No sistema de desligamento punitivo e voluntário do Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974), a correta correspondência entre o instituto jurídico e o destinatário na escala hierárquica é tema clássico do Instituto AOCP. Assinale a alternativa correta.',
    options: [
      'A demissão aplica-se exclusivamente aos Oficiais (a pedido ou ex officio); o licenciamento aplica-se às Praças (a pedido ou ex officio, abrangendo conclusão de tempo de serviço, conveniência do serviço ou a bem da disciplina para praça sem estabilidade); e a exclusão a bem da disciplina é aplicada ex officio ao Aspirante-a-Oficial e às Praças com estabilidade assegurada.',
      'A demissão a pedido aplica-se indistintamente a Soldados, Cabos, Sargentos e Oficiais da PMPE, enquanto o licenciamento é instituto privativo de Coronéis e Tenentes-Coronéis.',
      'A exclusão a bem da disciplina aplica-se exclusivamente aos Oficiais Superiores condenados pela Justiça Comum, dispensando prévio julgamento pelo Tribunal de Justiça.',
      'O policial militar demitido ou excluído a bem da disciplina mantém integralmente o direito à remuneração vitalícia proporcional ao tempo de serviço militar.',
      'A demissão a pedido do Oficial é sempre concedida gratuitamente, sem necessidade de indenização ao Estado ainda que tenha realizado curso de formação há menos de 5 anos.'
    ],
    correctIndex: 0,
    explanation:
      'Essa trilogia estatutária cai em quase toda prova de PM! Na Lei Estadual nº 6.783/1974: (1) DEMISSÃO (arts. 104 a 108) aplica-se EXCLUSIVAMENTE aos OFICIAIS (a pedido — sem indenização se contar mais de 5 anos de oficialato, ou COM indenização das despesas de formação se contar menos de 5 anos — ou *ex officio*, perdendo posto e patente sem direito a remuneração); (2) LICENCIAMENTO (arts. 109 a 112) aplica-se às PRAÇAS (a pedido ou *ex officio*: conclusão de tempo de serviço, conveniência do serviço ou a bem da disciplina para praças SEM estabilidade); (3) EXCLUSÃO A BEM DA DISCIPLINA (arts. 113 a 115) aplica-se EX OFFICIO ao ASPIRANTE-A-OFICIAL e às PRAÇAS COM ESTABILIDADE ASSEGURADA!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 104 a 115.',
    hint: 'Trilogia obrigatória da PMPE: DEMISSÃO = só OFICIAL | LICENCIAMENTO = PRAÇA (e a bem da disciplina se SEM estabilidade) | EXCLUSÃO A BEM DA DISCIPLINA = ASPIRANTE + PRAÇA ESTÁVEL!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Quem sofre o quê na PMPE: Oficial → DEMISSÃO (e indeniza curso se pedir com <5 anos!) • Praça sem estabilidade → LICENCIAMENTO • Aspirante e Praça ESTÁVEL → EXCLUSÃO a bem da disciplina!',
    analiseAlternativas: {
      A: 'Correta. Estabelece com perfeição cirúrgica a quem se aplica demissão, licenciamento e exclusão a bem da disciplina na PMPE.',
      B: 'Incorreta. Inverteu totalmente os institutos: demissão é exclusiva de OFICIAIS e licenciamento aplica-se às PRAÇAS.',
      C: 'Incorreta. Exclusão a bem da disciplina aplica-se a Aspirante-a-Oficial e Praças com estabilidade (Oficiais perdem posto/patente mediante decisão do TJPE e sofrem demissão *ex officio*).',
      D: 'Incorreta. Tanto a demissão quanto a exclusão a bem da disciplina retiram do militar o direito a qualquer remuneração ou indenização (salvo eventuais verbas salariais já trabalhadas).',
      E: 'Incorreta. A demissão a pedido do Oficial com menos de 5 anos de oficialato exige indenização ao Estado pelas despesas feitas com sua preparação e formação (art. 105).'
    },
    porqueErrou: {
      1: 'Lembre-se do quadro fixo do Estatuto: DEMISSÃO é exclusiva de OFICIAIS; PRAÇAS sofrem LICENCIAMENTO ou EXCLUSÃO a bem da disciplina!',
      2: 'Oficiais não sofrem "exclusão a bem da disciplina" — sofrem perda de posto/patente pelo TJPE (art. 125, § 4º, CF) e demissão *ex officio*.',
      3: 'Quem é demitido ou excluído a bem da disciplina perde o vínculo sem direito à remuneração militar vitalícia.',
      4: 'O Oficial com menos de 5 anos de oficialato que pede demissão deve indenizar o Estado pelas despesas de sua formação/preparação (art. 105).'
    }
  },
  {
    id: 'base35_200_pmpe_017',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023) • Princípios e Diretrizes (Arts. 3º e 4º)',
    question:
      'A Lei Federal nº 14.751/2023 instituiu a Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares dos Estados, do Distrito Federal e dos Territórios, fixando normas gerais de organização, princípios e diretrizes. À luz dos arts. 3º e 4º desse diploma federal, assinale a alternativa correta.',
    options: [
      'A Lei Orgânica Nacional extinguiu a subordinação das Polícias Militares aos Governadores dos Estados, vinculando-as diretamente ao Ministério da Justiça e Segurança Pública.',
      'Constituem princípios básicos das Polícias Militares a hierarquia, a disciplina, a proteção, promoção e respeito aos direitos humanos (inclusive tratados internacionais de que o Brasil seja parte), a legalidade, impessoalidade, moralidade, publicidade, eficiência, razoabilidade e proporcionalidade; e figuram como diretrizes o atendimento permanente ao cidadão, a integração ao Sistema Único de Segurança Pública (SUSP) e o uso racional da força e progressivo/diferenciado dos meios visando à preservação da vida e à redução de danos.',
      'A Lei nº 14.751/2023 revogou o princípio da hierarquia e disciplina, substituindo-o pelo modelo civil de gestão sindicalizada nas corporações estaduais.',
      'Entre as diretrizes do art. 4º da Lei nº 14.751/2023, prevê-se a proibição expressa de interação comunitária e policiamento preventivo, concentrando a atuação policial militar exclusivamente em ações repressivas de choque.',
      'A Lei Orgânica Nacional das Polícias Militares aplica-se exclusivamente à Polícia Militar do Distrito Federal, não alcançando os Estados federados como Pernambuco.'
    ],
    correctIndex: 1,
    explanation:
      'A Lei Federal nº 14.751/2023 (editada com fundamento no art. 22, XXI, da CF/88) estabelece normas gerais aplicáveis a TODAS as Polícias Militares e Corpos de Bombeiros Militares dos Estados, do DF e dos Territórios, mantendo expressamente sua natureza de instituições permanentes, forças auxiliares e reserva do Exército, subordinadas aos respectivos Governadores! Seu art. 3º consagra princípios como hierarquia, disciplina, proteção/promoção/respeito aos direitos humanos, legalidade, impessoalidade, moralidade, publicidade, eficiência, razoabilidade e proporcionalidade; e o art. 4º prevê diretrizes como atendimento permanente ao cidadão, planejamento estratégico e sistêmico, integração ao SUSP e à comunidade, e uso racional da força e diferenciado dos meios priorizando a preservação da vida e redução de danos.',
    fundamentacaoLegal: 'Lei Federal nº 14.751/2023 (Lei Orgânica Nacional das PMs e CBMs), arts. 1º, 2º, 3º e 4º.',
    hint: 'Lei 14.751/2023 = Lei Orgânica Nacional de TODAS as PMs e CBMs do Brasil! Mantém subordinação aos Governadores + Direitos Humanos + SUSP + Uso racional da força!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Lei 14.751/23 (LONPM): Normas gerais para TODAS as PMs/CBMs • Mantém subordinação aos Governadores • Princípios: Hierarquia, Disciplina, Direitos Humanos, LIMPE • Diretriz: Uso racional da força + SUSP + Polícia comunitária!',
    analiseAlternativas: {
      A: 'Incorreta. A subordinação das PMs aos Governadores dos Estados decorre da própria Constituição Federal (art. 144, § 6º) e é reafirmada pela Lei nº 14.751/2023.',
      B: 'Correta. Sintetiza com rigor os princípios básicos do art. 3º e as diretrizes estruturantes do art. 4º da Lei nº 14.751/2023.',
      C: 'Incorreta. Hierarquia e disciplina continuam sendo princípios basilares expressos no art. 3º, e militares permanecem proibidos de sindicalização e greve.',
      D: 'Incorreta. O art. 4º incentiva exatamente o oposto: atuação preventiva, polícia ostensiva e integração com a comunidade.',
      E: 'Incorreta. Trata-se de Lei Orgânica NACIONAL com normas gerais para todos os Estados (incluindo a PMPE), o DF e eventuais Territórios.'
    },
    porqueErrou: {
      0: 'As Polícias Militares continuam subordinadas aos Governadores dos Estados e do DF (art. 144, § 6º, CF e Lei 14.751/2023).',
      2: 'Hierarquia e disciplina foram mantidos como princípios basilares expressos no art. 3º da Lei nº 14.751/2023.',
      3: 'A Lei Orgânica Nacional valoriza a prevenção, o policiamento ostensivo e a interação comunitária (art. 4º).',
      4: 'A Lei nº 14.751/2023 tem alcance nacional (Estados, DF e Territórios), aplicando-se plenamente à PMPE.'
    }
  },
  {
    id: 'base35_200_pmpe_018',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023) • Competências das PMs e Ingresso nas Carreiras',
    question:
      'Considerando as competências institucionais das Polícias Militares e os parâmetros gerais de ingresso e formação profissional estabelecidos na Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares (Lei Federal nº 14.751/2023), assinale a alternativa correta.',
    options: [
      'A Lei nº 14.751/2023 transferiu às Polícias Militares a competência exclusiva de polícia judiciária comum, extinguindo a atribuição da Polícia Civil na apuração de crimes comuns.',
      'A Lei Orgânica Nacional dispensou a realização de concurso público para ingresso no quadro de praças, autorizando a contratação temporária simplificada por análise curricular.',
      'O ingresso no Quadro de Oficiais de Estado-Maior (QOEM) das Polícias Militares, segundo a Lei nº 14.751/2023, exige exclusivamente formação de nível médio técnico em segurança do trabalho.',
      'Compete às Polícias Militares, nos termos da Lei nº 14.751/2023, planejar, coordenar, dirigir e executar a polícia ostensiva, a preservação da ordem pública e a polícia judiciária militar estadual (apuração de infrações penais militares praticadas por seus membros), além do policiamento ostensivo de trânsito rodoviário e urbano; quanto ao ingresso nas instituições, exige-se concurso público de provas ou de provas e títulos e nível superior, requerendo-se bacharelado em Direito para o Quadro de Oficiais de Estado-Maior (QOEM) da Polícia Militar.',
      'Os cursos superiores de graduação e pós-graduação mantidos pelas academias das Polícias Militares são proibidos de obter equivalência educacional frente à Lei de Diretrizes e Bases da Educação Nacional (LDB).'
    ],
    correctIndex: 3,
    explanation:
      'A Lei nº 14.751/2023 consolidou no plano nacional as competências das Polícias Militares (art. 5º): polícia ostensiva, preservação da ordem pública, polícia judiciária militar estadual (apuração de crimes militares de seus integrantes), policiamento ostensivo de trânsito (como integrante do SNT) e ambiental, entre outras — sem invadir a polícia judiciária comum da Polícia Civil! Quanto ao ingresso (respeitada a iniciativa legislativa estadual e regras de transição), exige-se concurso público de provas ou de provas e títulos e escolaridade de nível superior, exigindo-se especificamente o bacharelado em Direito para o Quadro de Oficiais de Estado-Maior (QOEM) das Polícias Militares, além do reconhecimento da equivalência dos cursos superiores militares nos termos da LDB!',
    fundamentacaoLegal: 'Lei Federal nº 14.751/2023 (Lei Orgânica Nacional das PMs e CBMs), arts. 5º, 10, 14 e 15.',
    hint: 'Na Lei 14.751/2023: PM exerce polícia ostensiva + preservação da ordem + polícia judiciária MILITAR estadual; ingresso por concurso + nível superior, sendo QOEM da PM = Bacharel em Direito!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Lei 14.751/23: PM = Polícia Ostensiva + Ordem Pública + Polícia Judiciária MILITAR (não comum!). QOEM (Oficiais combatentes da PM) = Bacharel em DIREITO! Cursos militares = equivalência na LDB!',
    analiseAlternativas: {
      A: 'Incorreta. A PM exerce polícia judiciária MILITAR estadual (crimes militares), mantendo-se íntegra a competência da Polícia Civil para infrações penais comuns (art. 144, § 4º, CF).',
      B: 'Incorreta. O ingresso nas corporações militares exige obrigatoriamente concurso público de provas ou de provas e títulos.',
      C: 'Incorreta. Para o QOEM das Polícias Militares, a Lei nº 14.751/2023 estabelece especificamente a exigência de bacharelado em Direito.',
      D: 'Correta. Reúne com precisão as competências do art. 5º e os requisitos gerais de concurso, nível superior e bacharelado em Direito para o QOEM previstos na Lei nº 14.751/2023.',
      E: 'Incorreta. A Lei Orgânica Nacional prevê justamente o reconhecimento e a equivalência dos cursos superiores de formação militar nos termos da LDB.'
    },
    porqueErrou: {
      0: 'Atenção: a PM exerce polícia judiciária MILITAR (para crimes militares de seus integrantes), jamais substituindo a Polícia Civil na polícia judiciária comum.',
      1: 'O ingresso exige concurso público de provas ou de provas e títulos — nunca simples contratação sem concurso.',
      2: 'A Lei nº 14.751/2023 exige nível superior, com bacharelado em Direito para o Quadro de Oficiais de Estado-Maior (QOEM) das Polícias Militares.',
      4: 'Os cursos superiores promovidos pelas academias militares têm equivalência educacional reconhecida nos termos da LDB.'
    }
  },
  {
    id: 'base35_200_pmpe_019',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar dos Militares de PE (Lei Estadual nº 11.817/2000) • Transgressões, Tempo e Classificação',
    question:
      'À luz da Lei Estadual nº 11.817/2000 (Código Disciplinar dos Militares do Estado de Pernambuco — CDMEPE), acerca do conceito, do momento da prática, da classificação das transgressões disciplinares e das causas de justificação, assinale a alternativa correta.',
    options: [
      'O Código Disciplinar dos Militares de Pernambuco aplica-se exclusivamente aos policiais militares da ativa, excluindo os militares da reserva remunerada e os integrantes do Corpo de Bombeiros Militar.',
      'Quanto ao tempo da transgressão (art. 14), o CDMEPE adotou a teoria do resultado, considerando-se praticada a falta disciplinar somente no instante em que o dano administrativo se concretiza.',
      'Transgressão disciplinar militar é toda ação ou omissão praticada por militar estadual que viole os preceitos da ética, os valores militares ou contrarie os deveres e obrigações (desde que não configure crime ou contravenção penal), considera-se praticada no momento da ação ou omissão ainda que outro seja o do resultado (teoria da atividade), classifica-se quanto à gravidade em leve, média ou grave, e admite causas de justificação que excluem a punição disciplinar.',
      'As transgressões disciplinares no CDMEPE classificam-se em apenas dois graus: ordinárias e gravíssimas, inexistindo a categoria de transgressão de natureza média.',
      'A existência de causa de justificação, como a legítima defesa própria ou de outrem ou motivo de força maior plenamente comprovado, serve apenas como circunstância atenuante, não impedindo a aplicação da pena disciplinar.'
    ],
    correctIndex: 2,
    explanation:
      'Na Lei Estadual nº 11.817/2000 (CDMEPE — aplicável tanto à PMPE quanto ao CBMPE, inclusive militares da ativa, reserva remunerada e reformados nos limites legais): o art. 13 conceitua transgressão disciplinar como toda ação ou omissão que viole os preceitos da ética, valores, deveres e obrigações, não constituindo crime ou contravenção; o art. 14 adota a TEORIA DA ATIVIDADE (considera-se praticada a transgressão no momento da ação ou omissão, ainda que outro seja o do resultado!); quanto à gravidade, classificam-se em LEVES, MÉDIAS e GRAVES; e quando há causa de justificação (como legítima defesa, força maior, benefício do serviço, obediência a ordem legal), NÃO HÁ punição disciplinar (exclui a transgressão)!',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDMEPE), arts. 1º, 2º, 13, 14 e disposições sobre classificação e causas de justificação.',
    hint: 'No CDMEPE (Lei 11.817/2000): vale para PMPE + CBMPE • Tempo da transgressão = Teoria da ATIVIDADE (Art. 14) • Gravidade = Leve, Média, Grave • Causa de justificação = EXCLUI a punição!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'CDMEPE (Lei 11.817/00): PMPE + CBMPE • Art. 14 = Teoria da ATIVIDADE (ação/omissão) • Graus: LEVE, MÉDIA, GRAVE • Justificação = ZERA a punição (não é mera atenuante)!',
    analiseAlternativas: {
      A: 'Incorreta. A Lei nº 11.817/2000 aplica-se aos militares de ambas as corporações estaduais (PMPE e CBMPE), abrangendo ativa, reserva remunerada e reformados conforme regras da lei.',
      B: 'Incorreta. O art. 14 adotou a TEORIA DA ATIVIDADE (momento da ação ou omissão, ainda que outro seja o momento do resultado), e não a teoria do resultado.',
      C: 'Correta. Reproduz com absoluta exatidão o conceito (art. 13), a teoria da atividade (art. 14), a tríplice classificação (leve/média/grave) e o efeito excludente das causas de justificação.',
      D: 'Incorreta. A classificação legal no CDMEPE é tripartite: transgressões LEVES, MÉDIAS e GRAVES.',
      E: 'Incorreta. As causas de justificação excluem a própria transgressão/punição disciplinar (não são meras circunstâncias atenuantes).'
    },
    porqueErrou: {
      0: 'O CDMEPE (Lei nº 11.817/2000) rege tanto a PMPE quanto o CBMPE, alcançando militares da ativa e da inatividade nos termos da lei.',
      1: 'Assim como o art. 4º do CP, o art. 14 do CDMEPE adotou a teoria da ATIVIDADE (momento da ação ou omissão), e não do resultado.',
      3: 'As transgressões disciplinares no CDMEPE dividem-se em três graus: leves, médias e graves.',
      4: 'Causas de justificação afastam totalmente a punibilidade disciplinar; não se confundem com circunstâncias atenuantes.'
    }
  },
  {
    id: 'base35_200_pmpe_020',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar de PE (Lei nº 11.817/2000) + Lei Federal nº 13.967/2019 • Sanções Disciplinares e Vedação de Prisão Administrativa',
    question:
      'O art. 28 da Lei Estadual nº 11.817/2000 (CDMEPE) previu originalmente cinco sanções disciplinares em ordem crescente de gravidade: repreensão, detenção, prisão, licenciamento a bem da disciplina e exclusão a bem da disciplina. Contudo, em 2019, foi sancionada a Lei Federal nº 13.967/2019, que alterou o art. 18 do Decreto-Lei nº 667/1969, impactando o regime disciplinar de todas as Polícias Militares e Corpos de Bombeiros Militares estaduais. Sobre esse tema, assinale a alternativa correta.',
    options: [
      'A Lei Federal nº 13.967/2019 ampliou o limite máximo da pena de prisão disciplinar administrativa nas Polícias Militares estaduais de 30 para 60 dias.',
      'A Lei Federal nº 13.967/2019 extinguiu o crime militar de deserção e proibiu a prisão em flagrante de policiais militares pela prática de crimes militares.',
      'O Código Disciplinar de Pernambuco prevê a pena de advertência verbal como sanção disciplinar principal acima da detenção no rol do art. 28.',
      'A pena de exclusão a bem da disciplina prevista no art. 28 do CDMEPE aplica-se como punição ordinária para transgressões disciplinares de natureza leve praticadas por praças com comportamento excepcional.',
      'A Lei Federal nº 13.967/2019 determinou que as Polícias Militares e Corpos de Bombeiros Militares sejam regidos por Código de Ética e Disciplina aprovado por lei estadual, observando, dentre outros princípios, a dignidade da pessoa humana, a legalidade, a presunção de inocência, o devido processo legal, o contraditório e a ampla defesa, a razoabilidade e proporcionalidade e a vedação expressa de medida privativa e restritiva de liberdade por transgressão disciplinar administrativa.'
    ],
    correctIndex: 4,
    explanation:
      'Questão atualizadíssima e predileta de bancas policiais! O art. 28 da Lei Estadual nº 11.817/2000 elenca originariamente: I – repreensão; II – detenção; III – prisão; IV – licenciamento a bem da disciplina; V – exclusão a bem da disciplina. Porém, a Lei Federal nº 13.967/2019 alterou o art. 18 do Decreto-Lei nº 667/1969 para VEDAR expressamente a aplicação de medida privativa e restritiva de liberdade (prisão/detenção disciplinar administrativa!) por transgressão disciplinar nas PMs e CBMs, determinando a observância dos princípios constitucionais (dignidade da pessoa humana, legalidade, presunção de inocência, devido processo legal, contraditório e ampla defesa, razoabilidade e proporcionalidade) — lembrando que isso NÃO extingue prisão por CRIME militar (que continua existindo no CPM/CPPM)!',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDMEPE), art. 28; Lei Federal nº 13.967/2019 (nova redação do art. 18 do Decreto-Lei nº 667/1969).',
    hint: 'Lei 13.967/2019 extinguiu a prisão disciplinar ADMINISTRATIVA nas PMs/CBMs (vedação de medida privativa e restritiva de liberdade por transgressão), mas manteve a prisão por CRIME militar!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Lei 13.967/19: Fim da PRISÃO DISCIPLINAR (transgressão administrativa) nas PMs e CBMs! Prisão por CRIME militar continua existindo normalmente!',
    analiseAlternativas: {
      A: 'Incorreta. A Lei nº 13.967/2019 fez exatamente o oposto: VEDOU a aplicação de medida privativa e restritiva de liberdade por transgressão disciplinar.',
      B: 'Incorreta. A Lei nº 13.967/2019 tratou apenas das transgressões disciplinares administrativas; crimes militares (como deserção) e prisão em flagrante penal continuam plenamente vigentes.',
      C: 'Incorreta. No art. 28 da Lei 11.817/2000, a sanção mais branda é a REPREENSÃO (e jamais acima da detenção).',
      D: 'Incorreta. A exclusão a bem da disciplina é a sanção disciplinar extrema voltada a condutas gravíssimas/incompatibilidade com o serviço militar, jamais para falta leve isolada.',
      E: 'Correta. Reflete exatamente os sete princípios do art. 18 do Decreto-Lei nº 667/1969 com a redação dada pela Lei Federal nº 13.967/2019.'
    },
    porqueErrou: {
      0: 'A Lei nº 13.967/2019 aboliu — e não ampliou — a prisão disciplinar administrativa nas Polícias Militares estaduais!',
      1: 'Não confunda esfera administrativa com penal: a Lei 13.967/19 vedou prisão por TRANSGRESSÃO disciplinar, mas os CRIMES militares e sua prisão processual/penal continuam existindo.',
      2: 'O art. 28 do CDMEPE elenca: repreensão, detenção, prisão, licenciamento a bem da disciplina e exclusão a bem da disciplina.',
      3: 'A exclusão a bem da disciplina é a penalidade máxima aplicável às praças estáveis em casos graves de incompatibilidade, nunca por falta leve isolada.'
    }
  },
  {
    id: 'base35_200_pmpe_021',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar dos Militares de PE (Lei nº 11.817/2000) • Classificação do Comportamento Militar das Praças (Art. 46)',
    question:
      'Um Cabo da Polícia Militar de Pernambuco completou exatamente 6 anos de efetivo serviço na corporação sem jamais ter sofrido qualquer pena disciplinar, enquanto um Soldado recém-formado acaba de ser incluído nas fileiras da PMPE. Conforme o art. 46 da Lei Estadual nº 11.817/2000 (Código Disciplinar dos Militares de PE, com a atualização da Lei Estadual nº 15.204/2014), sobre a classificação do comportamento militar das praças, assinale a alternativa correta.',
    options: [
      'Ao ingressar na PMPE, a praça inicia no comportamento Excepcional, somente rebaixando de conceito caso sofra punição grave.',
      'Ao ser incluída na corporação, a praça é classificada inicialmente no comportamento Bom; o comportamento Excepcional é alcançado quando, no período de 6 anos de efetivo serviço, não tenha sofrido qualquer pena; o Ótimo, quando em 4 anos tenha cometido apenas uma transgressão leve; o Bom, quando em 2 anos tenha cometido até duas leves ou uma média; o Insuficiente, quando em 1 ano tenha cometido até duas penas médias ou uma grave; e o Mau, quando em 1 ano tenha cometido mais de duas penas médias ou mais de uma grave.',
      'A classificação de comportamento militar prevista no art. 46 do CDMEPE aplica-se exclusivamente aos Oficiais Subalternos e Intermediários, não abrangendo as Praças.',
      'Para atingir o comportamento Excepcional na PMPE, exige-se o período de 10 anos de efetivo serviço sem punições, enquanto o comportamento Ótimo exige 8 anos sem faltas graves.',
      'O comportamento Mau ocorre apenas quando o militar sofre condenação penal transitada em julgado por crime hediondo, inexistindo previsão baseada em transgressões disciplinares no período de 1 ano.'
    ],
    correctIndex: 1,
    explanation:
      'Conforme o art. 46 da Lei Estadual nº 11.817/2000 (CDMEPE, com redação atualizada pela Lei Estadual nº 15.204/2014), o comportamento militar das PRAÇAS (ao ingressar, inicia-se no comportamento BOM!) classifica-se em 5 graus: I – EXCEPCIONAL: 6 anos de efetivo serviço sem sofrer qualquer pena; II – ÓTIMO: 4 anos de efetivo serviço com apenas 1 transgressão leve; III – BOM: 2 anos de efetivo serviço com até 2 transgressões leves ou 1 média; IV – INSUFICIENTE: 1 ano de efetivo serviço com até 2 penas médias ou 1 grave; V – MAU: 1 ano de efetivo serviço com mais de 2 penas médias ou mais de 1 grave!',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDMEPE), art. 46 (com redação da Lei Estadual nº 15.204/2014).',
    hint: 'Escadinha dos anos no Art. 46 do CDMEPE (PE): 6 anos (Excepcional: zero pena) • 4 anos (Ótimo: 1 leve) • 2 anos (Bom: até 2 leves ou 1 média) • 1 ano (Insuficiente: até 2 médias ou 1 grave) • 1 ano (Mau: >2 médias ou >1 grave)! E entra no BOM!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Comportamento PMPE (Art. 46): Anos = 6 - 4 - 2 - 1 - 1! Excepcional (6a/0) | Ótimo (4a/1L) | Bom (2a/≤2L ou 1M) | Insuficiente (1a/≤2M ou 1G) | Mau (1a/>2M ou >1G)! Ingresso = BOM!',
    analiseAlternativas: {
      A: 'Incorreta. Ao ser incluída na corporação, a praça inicia no comportamento BOM (nunca no Excepcional).',
      B: 'Correta. Traz com precisão total o comportamento inicial (Bom) e os cinco patamares temporais e disciplinares do art. 46 do CDMEPE atualizado.',
      C: 'Incorreta. A classificação de comportamento militar no art. 46 destina-se às PRAÇAS (e não aos Oficiais).',
      D: 'Incorreta. Os prazos corretos em Pernambuco são 6 anos (Excepcional) e 4 anos (Ótimo), e não 10 e 8 anos (que pertencem a regulamentos de outros entes federativos/Forças Armadas).',
      E: 'Incorreta. O comportamento Mau decorre de critério disciplinar objetivo no período de 1 ano (mais de duas penas de natureza média ou mais de uma grave).'
    },
    porqueErrou: {
      0: 'Ao ingressar na PMPE, a praça é classificada inicialmente no comportamento BOM — só chega ao Excepcional após 6 anos sem qualquer pena!',
      2: 'A classificação de comportamento militar (art. 46 do CDMEPE) aplica-se às PRAÇAS, e não aos Oficiais.',
      3: 'Cuidado com regulamentos de outros estados/Exército (8 anos)! Em Pernambuco (CDMEPE, art. 46), Excepcional = 6 anos e Ótimo = 4 anos!',
      4: 'O comportamento Mau no art. 46, V é definido por mais de 2 penas médias ou mais de 1 grave no período de 1 ano de efetivo serviço.'
    }
  },
  {
    id: 'base35_200_pmpe_022',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar dos Militares de PE (Lei nº 11.817/2000) • Recursos Disciplinares e Prazo de Reconsideração (Art. 51 e ss.)',
    question:
      'Um Soldado da PMPE considera-se injustiçado por ato disciplinar aplicado por seu Comandante de Companhia e deseja impugnar administrativamente a decisão perante a própria autoridade que a proferiu, dentro do sistema recursal previsto na Lei Estadual nº 11.817/2000 (CDMEPE). Considerando os recursos disciplinares previstos no art. 51 e seguintes desse Código, assinale a alternativa correta.',
    options: [
      'O militar deverá apresentar Pedido de Reconsideração de Ato, dirigido diretamente à autoridade que praticou o ato impugnado, no prazo máximo de 2 dias úteis a contar da data em que tomar conhecimento oficial do ato; além dele, o art. 51 do CDMEPE prevê como recursos disciplinares a Queixa, a Representação e a Revisão Disciplinar.',
      'O Pedido de Reconsideração de Ato deve ser endereçado diretamente ao Governador do Estado, no prazo decadencial de 30 dias corridos.',
      'A Queixa é o recurso dirigido à mesma autoridade que aplicou a punição, enquanto a Reconsideração de Ato é dirigida ao superior imediato desta.',
      'O Código Disciplinar dos Militares de Pernambuco veda a interposição de qualquer recurso administrativo contra sanção disciplinar, admitindo apenas ação judicial anulatória.',
      'A Revisão Disciplinar substitui integralmente o pedido de reconsideração e somente pode ser requerida pelo Ministério Público Estadual.'
    ],
    correctIndex: 0,
    explanation:
      'O art. 51 da Lei Estadual nº 11.817/2000 (CDMEPE) assegura quatro recursos disciplinares ao militar que se julgar prejudicado, ofendido ou injustiçado: (1) Reconsideração de Ato — dirigida à PRÓPRIA autoridade que praticou o ato, no prazo máximo de 2 (dois) dias úteis a contar da ciência oficial; (2) Queixa — dirigida ao SUPERIOR IMEDIATO da autoridade contra a qual é apresentada (em regra após solucionado o pedido de reconsideração); (3) Representação; e (4) Revisão Disciplinar (recurso extraordinário voltado à correção de injustiça grave ou fatos novos após punição definitiva).',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDMEPE), art. 51 e seguintes.',
    hint: '4 recursos do CDMEPE (Art. 51): Reconsideração de Ato (à MESMA autoridade • prazo de 2 dias úteis), Queixa (ao SUPERIOR imediato), Representação e Revisão Disciplinar!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'CDMEPE Recursos — "R-Q-R-R": Reconsideração (MESMA autoridade, 2 dias úteis!) • Queixa (SUPERIOR imediato) • Representação • Revisão Disciplinar!',
    analiseAlternativas: {
      A: 'Correta. Identifica exatamente o cabimento, o destinatário e o prazo de 2 dias úteis da Reconsideração de Ato, bem como os quatro recursos do art. 51 do CDMEPE.',
      B: 'Incorreta. A Reconsideração de Ato é dirigida à própria autoridade prolatora do ato (não ao Governador) e seu prazo é de 2 dias úteis (não 30 dias corridos).',
      C: 'Incorreta. Inverteu os destinatários: Reconsideração vai à MESMA autoridade; Queixa vai ao SUPERIOR imediato.',
      D: 'Incorreta. O art. 51 do CDMEPE assegura expressamente quatro espécies de recursos disciplinares em respeito à ampla defesa e ao contraditório.',
      E: 'Incorreta. A Revisão Disciplinar não substitui a reconsideração ordinária e pode ser provocada pelo próprio militar interessado (ou familiares/autoridades) diante de fato novo ou ilegalidade grave.'
    },
    porqueErrou: {
      1: 'O Pedido de Reconsideração de Ato dirige-se à PRÓPRIA autoridade que aplicou o ato, no prazo rigoroso de 2 dias úteis (e não 30 dias ao Governador).',
      2: 'Não inverta: Reconsideração = MESMA autoridade ("re-considerar" o que ela própria decidiu); Queixa = SUPERIOR imediato!',
      3: 'O CDMEPE (art. 51) prevê expressamente quatro recursos disciplinares administrativos (Reconsideração, Queixa, Representação e Revisão Disciplinar).',
      4: 'A Revisão Disciplinar é um dos quatro recursos do art. 51, com finalidade extraordinária, não substituindo o pedido de reconsideração.'
    }
  },
  {
    id: 'base35_200_pmpe_023',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Complementar Estadual nº 108/2008 (atualizada pela LC nº 498/2022) • Critérios de Ingresso na PMPE',
    question:
      'Um candidato pernambucano do sexo masculino com 29 anos completos na data de inscrição, 1,62 m de altura, Ensino Médio completo e CNH categoria B, bem como uma candidata do sexo feminino com 30 anos completos na data de inscrição, 1,56 m de altura, Ensino Médio completo e CNH categoria B, pretendem concorrer ao cargo de Soldado da PMPE. À luz da Lei Complementar Estadual nº 108/2008 (com as alterações promovidas pela LC nº 498/2022 e normas correlatas de ingresso na PMPE), assinale a alternativa correta.',
    options: [
      'Ambos estão impedidos de concorrer por excederem o limite máximo de 28 anos de idade, patamar que jamais foi alterado pela legislação complementar pernambucana.',
      'A candidata está eliminada por possuir altura inferior a 1,60 m, visto que a legislação da PMPE exige 1,65 m para homens e 1,60 m para mulheres.',
      'Ambos estão inaptos porque a legislação estadual exige obrigatoriamente CNH categoria D ou E no momento da inscrição para Soldado da PMPE.',
      'Ambos preenchem os requisitos de idade, altura, escolaridade e habilitação exigidos para o ingresso na carreira de Soldado da PMPE, visto que a legislação estadual atualizada fixou idade mínima de 18 anos no ingresso e máxima de 30 anos completos na data de inscrição (ampliada pela LC nº 498/2022), altura mínima de 1,60 m para homens e 1,55 m para mulheres, Ensino Médio completo e CNH no mínimo categoria B.',
      'O candidato de 29 anos atende aos requisitos, mas a candidata de 30 anos completos está automaticamente eliminada, pois o limite máximo é de 29 anos na data de inscrição.'
    ],
    correctIndex: 3,
    explanation:
      'A Lei Complementar Estadual nº 108/2008 (que regula o ingresso nas Corporações Militares de Pernambuco), atualizada pela Lei Complementar nº 498/2022, estabeleceu os seguintes marcos essenciais para Soldado da PMPE: (1) Idade mínima de 18 anos completos na data de ingresso e máxima de 30 anos completos na data de inscrição no concurso (ampliada em relação aos antigos 28 anos!); (2) Altura mínima de 1,60 m para candidatos do sexo masculino e 1,55 m para candidatas do sexo feminino; (3) Ensino Médio completo; e (4) CNH no mínimo categoria B! Portanto, ambos os candidatos (homem: 29 anos, 1,62 m; mulher: 30 anos completos, 1,56 m) atendem integralmente aos requisitos!',
    fundamentacaoLegal: 'Lei Complementar Estadual nº 108/2008 (com alterações da Lei Complementar Estadual nº 498/2022).',
    hint: 'Requisitos atualizados da PMPE (LC 108/08 + LC 498/22): Idade 18 (ingresso) a 30 anos completos (inscrição) • Altura 1,60m (H) / 1,55m (M) • CNH mín. B • Ensino Médio!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Ingresso Soldado PMPE (LC 108/08 + LC 498/22): 18 a 30 anos (não mais 28!) • Altura 1,60m (H) / 1,55m (M) • CNH B • Ensino Médio!',
    analiseAlternativas: {
      A: 'Incorreta. A LC nº 498/2022 alterou o teto etário anterior de 28 anos para 30 anos completos na data de inscrição no concurso.',
      B: 'Incorreta. As alturas mínimas vigentes na PMPE são 1,60 m para homens e 1,55 m para mulheres (logo, 1,56 m atende plenamente).',
      C: 'Incorreta. Exige-se CNH no mínimo categoria B (não D ou E).',
      D: 'Correta. Aplica com rigor os requisitos vigentes da LC nº 108/2008 atualizada pela LC nº 498/2022.',
      E: 'Incorreta. O limite máximo é de 30 anos COMPLETOS na data de inscrição (ou seja, não ter completado 31 anos até a inscrição); logo, quem tem 30 anos completos pode se inscrever.'
    },
    porqueErrou: {
      0: 'Atenção à atualização estadual: a LC nº 498/2022 elevou a idade máxima de 28 para 30 anos completos na data de inscrição!',
      1: 'As alturas mínimas na PMPE são 1,60 m (homens) e 1,55 m (mulheres) — portanto 1,62 m e 1,56 m estão aprovados.',
      2: 'A exigência legal de habilitação para Soldado da PMPE é CNH no mínimo categoria B.',
      4: 'Com 30 anos completos na data de inscrição a candidata ainda está dentro do limite máximo (só estaria fora ao completar 31 anos).'
    }
  },
  {
    id: 'base35_200_pmpe_024',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Constituição do Estado de Pernambuco (Arts. 100 a 105) • Segurança Pública e Disposições sobre a PMPE',
    question:
      'Acerca das normas sobre os Militares do Estado e a Segurança Pública previstas nos arts. 100 a 105 da Constituição do Estado de Pernambuco de 1989 (com suas emendas atualizadas), assinale a alternativa correta.',
    options: [
      'A Constituição Estadual de Pernambuco autoriza aos militares da ativa a sindicalização e o exercício do direito de greve, desde que mantido efetivo mínimo de 30% nas ruas.',
      'O Comandante-Geral da Polícia Militar de Pernambuco deve ser escolhido obrigatoriamente mediante eleição direta realizada entre todos os praças e oficiais da ativa e da reserva.',
      'Os integrantes da Polícia Militar e do Corpo de Bombeiros Militar são denominados Militares do Estado (art. 100), sendo conferidas pelo Governador as patentes dos oficiais; à Polícia Militar, força auxiliar e reserva do Exército, cabem com exclusividade a polícia ostensiva e a preservação da ordem pública (art. 105), sendo o Comandante-Geral nomeado em comissão pelo Governador do Estado dentre os oficiais da ativa do último posto da corporação.',
      'A Constituição de Pernambuco restringe o rol de órgãos permanentes de segurança pública à Polícia Civil e à Polícia Militar, não mencionando a Polícia Penal nem o Corpo de Bombeiros Militar.',
      'As atividades de segurança pública no Estado de Pernambuco são coordenadas diretamente pelo Presidente do Tribunal de Justiça Estadual, sem participação do Governador ou de Conselho de Defesa Social.'
    ],
    correctIndex: 2,
    explanation:
      'A Constituição do Estado de Pernambuco (arts. 100 a 105) prevê: Art. 100 – os membros da PMPE e do CBMPE são denominados Militares do Estado; as patentes dos oficiais são conferidas pelo Governador do Estado; são proibidas sindicalização, greve e filiação político-partidária na ativa; Art. 101 – a segurança pública é exercida por órgãos permanentes (incluindo Polícia Civil, Polícia Militar, Corpo de Bombeiros Militar, Polícia Penal, Guardas Municipais e órgãos de trânsito), sendo a política de defesa social e coordenação estabelecidas pelo Governador assessorado pelo Conselho de Defesa Social; Art. 105 – à Polícia Militar, força auxiliar e reserva do Exército, cabem com exclusividade a POLÍCIA OSTENSIVA e a PRESERVAÇÃO DA ORDEM PÚBLICA, e o Comandante-Geral é nomeado em comissão pelo Governador dentre os oficiais da ativa do último posto (Coronel)!',
    fundamentacaoLegal: 'Constituição do Estado de Pernambuco de 1989, arts. 100, 101, 102 e 105.',
    hint: 'Constituição de PE (Arts. 100-105): PMPE + CBMPE = Militares do Estado • PMPE = exclusividade na polícia ostensiva e preservação da ordem pública • Comandante-Geral = nomeado pelo Governador dentre oficiais da ativa do último posto (Coronel)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Constituição PE: Art. 100 (Militares do Estado • patentes pelo Governador • sem greve/sindicato/partido) • Art. 105 (PM = polícia ostensiva + ordem pública • Cmt-Geral = Oficial da ativa do último posto, nomeado pelo Governador)!',
    analiseAlternativas: {
      A: 'Incorreta. Tanto o art. 142, § 3º, IV, da CF/88 quanto o art. 100 da Constituição de PE proíbem terminantemente sindicalização e greve aos militares.',
      B: 'Incorreta. Não há eleição para Comandante-Geral: ele é nomeado em comissão pelo Governador dentre os oficiais da ativa do último posto (Coronel).',
      C: 'Correta. Sintetiza com fidelidade os arts. 100 e 105 da Constituição do Estado de Pernambuco.',
      D: 'Incorreta. O art. 101 da Constituição de PE abrange Polícia Civil, Polícia Militar, Corpo de Bombeiros Militar, Polícia Penal, Guardas Municipais e órgãos executivos de trânsito.',
      E: 'Incorreta. Pelo art. 101, a política de defesa social e a coordenação das ações competem ao Governador do Estado, assessorado pelo Conselho de Defesa Social.'
    },
    porqueErrou: {
      0: 'Militares estaduais são expressamente proibidos de sindicalização e greve (CF/88 art. 142, § 3º, IV e art. 100 da Constituição de PE).',
      1: 'O Comandante-Geral da PMPE é nomeado em comissão pelo Governador do Estado dentre os oficiais da ativa do último posto (Coronel).',
      3: 'O art. 101 da Constituição Estadual de PE contempla também o Corpo de Bombeiros Militar, a Polícia Penal, as Guardas Municipais e os órgãos de segurança viária.',
      4: 'A coordenação da segurança pública estadual compete ao Governador do Estado (Poder Executivo), assessorado por um Conselho de Defesa Social (art. 101).'
    }
  },
  {
    id: 'base35_200_pmpe_025',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto da PMPE (Lei nº 6.783/1974) + CF/88 (Art. 14, § 8º e Art. 142, § 3º) • Militar Candidato a Cargo Eletivo',
    question:
      'Em ano eleitoral municipal em Pernambuco, dois policiais militares da ativa decidem concorrer ao cargo eletivo de Vereador: o 2º Sargento Lucas, que conta 12 anos de efetivo serviço na PMPE, e o Soldado Mateus, que conta 6 anos de efetivo serviço. Considerando conjuntamente a Constituição Federal (art. 14, § 8º, e art. 142, § 3º, V), a Constituição Estadual de Pernambuco (art. 100) e o Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974), assinale a alternativa correta.',
    options: [
      'Ambos os policiais militares são absolutamente inelegíveis enquanto permanecerem na PMPE, independentemente do tempo de serviço prestado.',
      'Ambos podem filiar-se normalmente a partido político dois anos antes das eleições, mantendo-se no policiamento ostensivo diário durante toda a campanha eleitoral.',
      'O 2º Sargento Lucas (12 anos) deverá ser demitido definitivamente ao registrar candidatura, enquanto o Soldado Mateus (6 anos) será apenas agregado com direito de retorno se não for eleito.',
      'Caso eleito, o 2º Sargento Lucas poderá acumular o mandato eletivo de Vereador com o serviço ativo de policiamento ostensivo na PMPE, bastando compatibilidade de horários.',
      'Embora vedada a filiação partidária enquanto em serviço ativo, o militar alistável é elegível atendidas as condições constitucionais: o Soldado Mateus (menos de 10 anos de serviço) deverá afastar-se definitivamente da atividade (excluído/licenciado do serviço ativo ao registrar candidatura); já o 2º Sargento Lucas (mais de 10 anos de serviço) será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade (reserva remunerada proporcional), retornando ao serviço ativo via reversão caso não seja eleito.'
    ],
    correctIndex: 4,
    explanation:
      'Regra constitucional e estatutária campeã absoluta de provas da AOCP! O militar da ativa não pode estar filiado a partido político (art. 142, § 3º, V, CF — a escolha em convenção partidária supre a filiação prévia conforme jurisprudência do TSE!), mas sendo alistável é elegível nas seguintes condições do art. 14, § 8º, da CF c/c Estatuto da PMPE: (I) se contar MENOS de 10 anos de serviço (Soldado Mateus, 6 anos), deverá AFASTAR-SE DA ATIVIDADE (exclusão/licenciamento definitivo do serviço ativo, sem direito a retorno automático se perder a eleição!); (II) se contar MAIS de 10 anos de serviço (2º Sargento Lucas, 12 anos), será AGREGADO pela autoridade superior e, SE ELEITO, passará automaticamente, no ato da DIPLOMAÇÃO (atenção: não é na posse!), para a INATIVIDADE (reserva remunerada)! Se não for eleito, reverte ao serviço ativo!',
    fundamentacaoLegal: 'CF/88, art. 14, § 8º, I e II, e art. 142, § 3º, V; Constituição de PE, art. 100; Lei Estadual nº 6.783/1974 (Estatuto da PMPE), arts. 51 e 75.',
    hint: 'Regra de ouro dos 10 anos para militar candidato: MENOS de 10 anos = afasta-se DEFINITIVAMENTE da atividade | MAIS de 10 anos = AGREGADO e, se eleito, passa para a INATIVIDADE no ato da DIPLOMAÇÃO!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    dicaMacete: 'Militar Candidato (Art. 14 § 8º CF + Estatuto PMPE): < 10 anos = SAI da atividade (definitivo!) | ≥ 10 anos = AGREGADO → Se eleito = INATIVIDADE no ato da DIPLOMAÇÃO (não na posse!) → Se perder = REVERSÃO!',
    analiseAlternativas: {
      A: 'Incorreta. O militar alistável É elegível (art. 14, § 8º, CF), desde que observadas as regras de tempo de serviço (menos ou mais de 10 anos).',
      B: 'Incorreta. Ao militar da ativa é proibida a filiação a partidos políticos (art. 142, § 3º, V, CF), e durante a candidatura ele fica afastado (menos de 10 anos) ou agregado (mais de 10 anos).',
      C: 'Incorreta. Inverteu exatamente os dois militares: quem se afasta definitivamente é quem tem MENOS de 10 anos (Mateus); quem é agregado é quem tem MAIS de 10 anos (Lucas).',
      D: 'Incorreta. Não há acumulação de cargo militar da ativa com mandato eletivo de Vereador (regra civil do art. 38, III, CF não se aplica aos militares!): o militar com >10 anos passa automaticamente à inatividade na diplomação.',
      E: 'Correta. Aplica com perfeição tanto a vedação à filiação partidária quanto os incisos I e II do art. 14, § 8º, da CF combinados com a agregação e a reversão do Estatuto da PMPE.'
    },
    porqueErrou: {
      0: 'Militares alistáveis são elegíveis (art. 14, § 8º, CF); apenas os conscritos durante o serviço militar obrigatório são inalistáveis e inelegíveis.',
      1: 'Militar da ativa é proibido de filiar-se a partido político (art. 142, § 3º, V, CF) e não permanece no policiamento normal como candidato.',
      2: 'Você inverteu o critério dos 10 anos: MENOS de 10 anos = afasta-se definitivamente; MAIS de 10 anos = agregado (e, se eleito, vai à inatividade na diplomação).',
      3: 'A regra de acumular cargo de Vereador com compatibilidade de horários (art. 38, III, CF) vale para servidores CIVIS; o militar eleito com >10 anos passa automaticamente para a INATIVIDADE na diplomação!'
    }
  }
];
