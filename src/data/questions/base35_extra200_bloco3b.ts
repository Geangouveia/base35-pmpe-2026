import type { QuizQuestion } from '../../types/game';

/**
 * SUPER CADERNO EXTRA BASE 35 • BLOCO III-B (50 QUESTÕES INÉDITAS • ZERO REPETIÇÃO)
 * - 25 Questões de Legislação Extravagante (atualizadas 2024–2026)
 * - 25 Questões de Legislação da PMPE (Lei 6.783/74, Lei 11.817/00, Lei 14.751/23, LC 108/08, CE/PE)
 * Padrão Instituto AOCP • Gabaritos equilibrados (20% A, B, C, D, E).
 */
export const BASE35_EXTRA200_BLOCO3B: QuizQuestion[] = [
  // =========================================================================
  // LEGISLAÇÃO EXTRAVAGANTE (25 QUESTÕES INÉDITAS — BLOCO III)
  // =========================================================================
  {
    id: 'base35_extra200_ext_001',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 13.869/2019 (Abuso de Autoridade) • Dolo Específico e Ação Penal',
    question: 'De acordo com os artigos 1º e 3º da Lei nº 13.869/2019 (Lei de Abuso de Autoridade), acerca do elemento subjetivo exigido e da natureza da ação penal nos crimes nela previstos, assinale a alternativa CORRETA:',
    options: [
      'Exige-se dolo específico (finalidade de prejudicar outrem, beneficiar a si ou a terceiro, ou agir por mero capricho ou satisfação pessoal), e os crimes são de ação penal pública incondicionada, admitindo-se ação penal privada subsidiária da pública se o Ministério Público não oferecer denúncia no prazo legal.',
      'Os crimes de abuso de autoridade admitem modalidade culposa quando o agente público atua com negligência grave.',
      'A ação penal nos crimes de abuso de autoridade é sempre pública condicionada à representação escrita do ofendido.',
      'A divergência razoável na interpretação da lei ou na avaliação de fatos e provas configura automaticamente crime de abuso de autoridade.',
      'A ação penal privada subsidiária da pública deve ser ajuizada no prazo decadencial de 30 dias após a inércia do Ministério Público.'
    ],
    correctIndex: 0,
    explanation: 'Nos termos do Art. 1º, §§ 1º e 2º, da Lei nº 13.869/2019: não há modalidade culposa e exige-se dolo específico (prejudicar outrem, beneficiar a si/terceiro, ou mero capricho/satisfação pessoal); a divergência interpretativa razoável não configura crime (vedação ao crime de hermenêutica). Pelo Art. 3º, a ação penal é pública incondicionada, admitindo-se ação privada subsidiária no prazo de 6 meses após a inércia do MP.',
    fundamentacaoLegal: 'Lei nº 13.869/2019, Arts. 1º (§§ 1º e 2º) e 3º (§§ 1º e 2º)',
    hint: 'Lei 13.869/19: ZERO modalidade culposa + dolo específico obrigatório + ação penal pública incondicionada (+ subsidiária em 6 meses).',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Abuso de Autoridade = Dolo Específico ("Pre-Be-Ca-Sa": Prejudicar, Beneficiar, Capricho, Satisfação) + Ação Pública Incondicionada!',
    analiseAlternativas: {
      A: 'Correta. Reproduz fielmente os Arts. 1º, § 1º, e 3º da Lei nº 13.869/2019.',
      B: 'Incorreta. Não existe crime de abuso de autoridade na forma culposa.',
      C: 'Incorreta. A ação penal é pública INCONDICIONADA (Art. 3º, caput).',
      D: 'Incorreta. O Art. 1º, § 2º, exclui expressamente a divergência interpretativa (crime de hermenêutica).',
      E: 'Incorreta. O prazo decadencial para a ação penal privada subsidiária é de 6 meses (Art. 3º, § 2º), e não 30 dias.'
    },
    porqueErrou: {
      1: 'Todos os crimes da Lei de Abuso de Autoridade são exclusivamente DOLOSOS (com finalidade específica).',
      2: 'A ação penal é pública INCONDICIONADA — independe de representação da vítima.',
      3: 'O Art. 1º, § 2º, protege a independência técnica: divergir na interpretação da lei não configura abuso.',
      4: 'O prazo da ação privada subsidiária na Lei 13.869/19 é de 6 MESES (Art. 3º, § 2º).'
    }
  },
  {
    id: 'base35_extra200_ext_002',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 13.869/2019 • Violação de Domicílio Noturna (Art. 22) e Horário Legal',
    question: 'Conforme o art. 22, § 1º, inciso III, da Lei nº 13.869/2019, incorre na mesma pena do crime de invasão/violação de domicílio o agente público que cumpre mandado de busca e apreensão domiciliar em qual faixa horária (exceto flagrante delito, desastre ou socorro)?',
    options: [
      'Apenas entre 22h e 6h.',
      'Após as 21h (vinte e uma horas) ou antes das 5h (cinco horas).',
      'Após as 18h ou antes das 6h, exclusivamente segundo critério astronômico do pôr do sol.',
      'Apenas entre meia-noite e 4h da manhã.',
      'Em qualquer horário de domingo ou feriado nacional, mesmo às 14h.'
    ],
    correctIndex: 1,
    explanation: 'A Lei de Abuso de Autoridade (Art. 22, § 1º, III) positivou um critério cronológico objetivo para cumprimento de mandado de busca e apreensão domiciliar: constitui crime cumpri-lo APÓS AS 21 HORAS ou ANTES DAS 5 HORAS (salvo flagrante delito, desastre, prestação de socorro ou consentimento do morador).',
    fundamentacaoLegal: 'Lei nº 13.869/2019, Art. 22, § 1º, inciso III',
    hint: 'Horário objetivo positivado na Lei 13.869/2019: das 5h às 21h pode cumprir mandado; das 21h às 5h é crime!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Mandado de busca (Lei 13.869/19 Art. 22): PODE entre 5h e 21h | PROIBIDO após 21h e antes das 5h!',
    analiseAlternativas: {
      A: 'Incorreta. Os limites objetivos da Lei 13.869/19 são 21h e 5h, não 22h e 6h.',
      B: 'Correta. Redação literal do Art. 22, § 1º, III, da Lei nº 13.869/2019.',
      C: 'Incorreta. A lei fixou limite cronológico objetivo (21h às 5h), superando a controvérsia do pôr do sol para esse tipo penal.',
      D: 'Incorreta. A proibição começa às 21h e vai até as 5h.',
      E: 'Incorreta. Não há proibição de cumprimento de mandado durante o dia (5h–21h) em domingos ou feriados.'
    },
    porqueErrou: {
      0: 'Atenção aos números exatos do Art. 22, § 1º, III: após as 21h ou antes das 5h!',
      2: 'A Lei 13.869/19 trouxe horário cronológico exato: 21h às 5h.',
      3: 'O intervalo proibido para mandado de busca é muito mais amplo: 21h até 5h.',
      4: 'Mandado de busca pode ser cumprido de dia (5h–21h) inclusive em finais de semana.'
    }
  },
  {
    id: 'base35_extra200_ext_003',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 13.869/2019 • Presos de Sexos Diferentes e Constrangimento de Preso (Arts. 13 e 21)',
    question: 'Segundo o art. 21 da Lei nº 13.869/2019, manter presos de ambos os sexos na mesma cela ou espaço de confinamento constitui crime de abuso de autoridade. Conforme o parágrafo único do mesmo artigo, incorre na mesma pena quem:',
    options: [
      'Mantém dois presos adultos do mesmo sexo na mesma cela provisória em delegacia.',
      'Transfere preso definitivo para presídio estadual sem autorização do prefeito local.',
      'Mantém, na mesma cela, criança ou adolescente na companhia de maior de idade ou em ambiente inadequado, observado o disposto no ECA.',
      'Mantém preso recolhido em cela individual durante o período noturno por medida de segurança.',
      'Realiza revista pessoal em preso antes de seu ingresso no estabelecimento prisional.'
    ],
    correctIndex: 2,
    explanation: 'O Art. 21, parágrafo único, da Lei nº 13.869/2019 equipara à manutenção de presos de ambos os sexos na mesma cela a conduta de manter, na mesma cela, criança ou adolescente na companhia de maior de idade ou em ambiente inadequado, observado o ECA (pena de detenção de 1 a 4 anos e multa).',
    fundamentacaoLegal: 'Lei nº 13.869/2019, Art. 21, caput e parágrafo único',
    hint: 'Misturar sexos diferentes OU misturar criança/adolescente com maior de idade na mesma cela = crime do Art. 21!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 21 Abuso de Autoridade = Misturar sexos diferentes OU criança/adolescente com maior na mesma cela!',
    analiseAlternativas: {
      A: 'Incorreta. A lei não proíbe presos adultos do mesmo sexo compartilharem cela.',
      B: 'Incorreta. Prefeito não tem atribuição sobre transferência de presos.',
      C: 'Correta. Redação literal do Art. 21, parágrafo único, da Lei nº 13.869/2019.',
      D: 'Incorreta. Recolhimento em cela individual para segurança não configura o crime do art. 21.',
      E: 'Incorreta. Revista de segurança no ingresso prisional é procedimento regular (desde que respeitada a dignidade).'
    },
    porqueErrou: {
      0: 'O crime do art. 21 refere-se a sexos diferentes ou criança/adolescente junto com maior de idade.',
      1: 'Prefeitos não autorizam transferências prisionais.',
      3: 'Cela individual não configura mistura ilícita de custodiados.',
      4: 'Revista de segurança regular no ingresso do presídio não é crime.'
    }
  },
  {
    id: 'base35_extra200_ext_004',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei Maria da Penha (Lei nº 11.340/2006) • Afastamento do Lar pelo Policial (Art. 12-C)',
    question: 'Em uma ocorrência de violência doméstica no interior de Pernambuco, em município que NÃO é sede de comarca e no qual NÃO há delegado de polícia disponível no momento da denúncia, verifica-se risco atual ou iminente à vida ou à integridade física da mulher. Conforme o art. 12-C da Lei nº 11.340/2006, o policial militar que atende a ocorrência:',
    options: [
      'Nada pode fazer quanto ao afastamento do agressor, devendo aguardar o expediente forense da comarca vizinha.',
      'Pode decretar a prisão preventiva definitiva do agressor por 30 dias sem comunicação judicial.',
      'Somente pode afastar o agressor se a vítima apresentar laudo médico assinado por dois peritos oficiais.',
      'Deve determinar imediatamente o afastamento do agressor do lar, domicílio ou local de convivência com a ofendida, comunicando o juiz no prazo máximo de 24 horas (o qual decidirá em igual prazo sobre a manutenção ou revogação).',
      'Pode apenas aplicar multa administrativa ao agressor e deixá-lo permanecer na residência.'
    ],
    correctIndex: 3,
    explanation: 'Nos termos do Art. 12-C da Lei Maria da Penha (incluído pela Lei nº 13.827/2019 e validado pelo STF na ADI 6.138): verificada existência de risco atual ou iminente à vida ou integridade física ou psicológica da mulher, o agressor será imediatamente afastado do lar: I — pela autoridade judicial; II — pelo delegado, se o município não for sede de comarca; III — pelo POLICIAL, se o município não for sede de comarca E não houver delegado disponível no momento, devendo o juiz ser comunicado no prazo máximo de 24h (e decidir em igual prazo de 24h).',
    fundamentacaoLegal: 'Lei nº 11.340/2006, Art. 12-C, incisos I a III e § 1º • STF ADI 6.138',
    hint: 'Escadinha do Art. 12-C: Juiz → (sem sede de comarca) Delegado → (sem delegado disponível) POLICIAL! Comunica juiz em 24h!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 12-C Maria da Penha: Policial afasta agressor do lar se NÃO sede de comarca + NÃO há delegado → comunica juiz em 24h (juiz decide em 24h)!',
    analiseAlternativas: {
      A: 'Incorreta. A lei autoriza expressamente o afastamento imediato pelo policial nessa hipótese excepcional.',
      B: 'Incorreta. Policial não decreta prisão preventiva (reserva de jurisdição); aplica a medida protetiva de afastamento do lar (ou prende em flagrante se houver crime).',
      C: 'Incorreta. Não se exige laudo médico prévio para o afastamento emergencial.',
      D: 'Correta. Reproduz com exatidão o Art. 12-C, III e § 1º, da Lei nº 11.340/2006.',
      E: 'Incorreta. Não existe "multa administrativa" substitutiva ao afastamento.'
    },
    porqueErrou: {
      0: 'O Art. 12-C, III, dá poder expressamente ao POLICIAL para afastar o agressor quando não há sede de comarca nem delegado disponível.',
      1: 'Prisão preventiva só pode ser decretada por juiz; o policial executa o afastamento imediato do lar.',
      2: 'A medida é urgente diante do risco atual ou iminente, dispensando laudo prévio.',
      4: 'Deixar o agressor na casa sob risco à vítima viola o dever legal do Art. 12-C.'
    }
  },
  {
    id: 'base35_extra200_ext_005',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Pacote Antifeminicídio (Lei nº 14.994/2024) • Feminicídio como Crime Autônomo (Art. 121-A CP)',
    question: 'Com o advento da Lei Federal nº 14.994/2024 (Pacote Antifeminicídio), ocorreram alterações profundas no Código Penal e na Lei Maria da Penha. Assinale a alternativa CORRETA sobre o regime jurídico atual do feminicídio:',
    options: [
      'O feminicídio permaneceu exclusivamente como mera qualificadora do art. 121, § 2º, VI, com pena de 12 a 30 anos.',
      'A pena do crime de descumprimento de medida protetiva (art. 24-A da Lei Maria da Penha) foi reduzida para detenção de 3 meses a 1 ano.',
      'O feminicídio deixou de constar no rol dos crimes hediondos da Lei nº 8.072/1990.',
      'O condenado por feminicídio passou a progredir de regime após cumprir apenas 25% da pena.',
      'O feminicídio passou a ser crime autônomo previsto no art. 121-A do Código Penal, com pena de reclusão de 20 a 40 anos, mantendo natureza hedionda e elevando a pena do art. 24-A da Lei Maria da Penha para reclusão de 2 a 5 anos e multa.'
    ],
    correctIndex: 4,
    explanation: 'A Lei nº 14.994/2024 promoveu mudança histórica cobradíssima em 2025/2026: tornou o feminicídio crime autônomo no Art. 121-A do CP com pena de reclusão de 20 a 40 anos (a maior pena base do CP!), manteve seu caráter hediondo (Art. 1º, I-B, Lei 8.072/90), aumentou o descumprimento de medida protetiva (Art. 24-A da Lei 11.340/06) para reclusão de 2 a 5 anos e multa, e elevou o patamar de progressão de regime para 55% (se primário).',
    fundamentacaoLegal: 'Lei nº 14.994/2024 • CP Art. 121-A • Lei nº 11.340/2006 Art. 24-A • LEP Art. 112, VI-A',
    hint: 'Atualização legislativa quente para 2026: Art. 121-A CP (20 a 40 anos) + Art. 24-A Maria da Penha (reclusão de 2 a 5 anos)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Lei 14.994/2024: Feminicídio virou crime AUTÔNOMO (Art. 121-A CP, 20–40 anos!) + Descumprir MPU subiu para RECLUSÃO 2–5 anos + Progressão 55%!',
    analiseAlternativas: {
      A: 'Incorreta. A Lei 14.994/24 revogou a qualificadora no art. 121 e criou o tipo autônomo no art. 121-A (20 a 40 anos).',
      B: 'Incorreta. A pena do art. 24-A foi AUMENTADA de detenção (3m–2a) para RECLUSÃO de 2 a 5 anos e multa.',
      C: 'Incorreta. O feminicídio (art. 121-A) permanece expressamente no rol da Lei dos Crimes Hediondos.',
      D: 'Incorreta. A Lei 14.994/24 elevou a fração de progressão para 55% para condenado primário por feminicídio (art. 112, VI-A, LEP), vedado livramento condicional.',
      E: 'Correta. Reflete fielmente as inovações da Lei nº 14.994/2024.'
    },
    porqueErrou: {
      0: 'Atualize sua lei! Desde outubro de 2024 (Lei 14.994/24), o feminicídio é crime AUTÔNOMO (Art. 121-A CP, pena 20 a 40 anos).',
      1: 'O descumprimento de medida protetiva (Art. 24-A) subiu para RECLUSÃO de 2 a 5 anos e multa!',
      2: 'Feminicídio continua sendo crime hediondo (Art. 1º, I-B, Lei 8.072/90).',
      3: 'A progressão de regime no feminicídio subiu para 55% (primário), sem direito a livramento condicional.'
    }
  },
  {
    id: 'base35_extra200_ext_006',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei de Drogas (Lei nº 11.343/2006) • Financiamento (Art. 36), Informante (Art. 37) e Colaboração Premiada (Art. 41)',
    question: 'Sobre os crimes correlatos ao tráfico na Lei de Drogas (Lei nº 11.343/2006), qual é o tipo penal que possui a MAIOR pena em abstrato da lei (reclusão de 8 a 20 anos e pagamento de 1.500 a 4.000 dias-multa)?',
    options: [
      'Financiar ou custear a prática de qualquer dos crimes previstos nos arts. 33, caput e § 1º, e 34 da Lei de Drogas (Art. 36).',
      'Tráfico privilegiado de entorpecentes (Art. 33, § 4º).',
      'Colaborar, como informante, com grupo, organização ou associação destinados à prática de tráfico (Art. 37).',
      'Prescrever ou ministrar, culposamente, drogas sem necessidade (Art. 38).',
      'Conduzir embarcação ou aeronave após o consumo de drogas, expondo a dano potencial a incolumidade de outrem (Art. 39).'
    ],
    correctIndex: 0,
    explanation: 'O Art. 36 da Lei nº 11.343/2006 (financiar ou custear o tráfico ou petrechos) comina pena de RECLUSÃO DE 8 A 20 ANOS e 1.500 a 4.000 dias-multa — a mais severa de toda a Lei de Drogas (superior inclusive ao tráfico do Art. 33 caput, que é de 5 a 15 anos).',
    fundamentacaoLegal: 'Lei nº 11.343/2006, Arts. 33 a 39',
    hint: 'Quem bota o dinheiro para financiar o tráfico (Art. 36) recebe pena ainda mais pesada (8 a 20 anos) que o traficante comum (5 a 15 anos)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Penas Lei de Drogas: Art. 33 (5–15a) | Art. 34 Petrechos (3–10a) | Art. 35 Associação (3–10a) | Art. 36 Financiador (8–20a — MAIOR!) | Art. 37 Informante (2–6a)!',
    analiseAlternativas: {
      A: 'Correta. O financiador/custeador (Art. 36) responde por reclusão de 8 a 20 anos — a maior pena da Lei 11.343/06.',
      B: 'Incorreta. O tráfico privilegiado reduz a pena do art. 33 de 1/6 a 2/3 e sequer é hediondo.',
      C: 'Incorreta. O informante/olheiro (Art. 37) tem pena bem menor: reclusão de 2 a 6 anos.',
      D: 'Incorreta. O Art. 38 é crime culposo de menor potencial ofensivo (detenção de 6 meses a 2 anos).',
      E: 'Incorreta. O Art. 39 prevê detenção de 6 meses a 3 anos.'
    },
    porqueErrou: {
      1: 'O tráfico privilegiado (§ 4º) é causa de DIMINUIÇÃO de pena (1/6 a 2/3).',
      2: 'O informante/fogueteiro (Art. 37) tem pena de 2 a 6 anos; o financiador (Art. 36) pega 8 a 20 anos!',
      3: 'O Art. 38 (prescrição culposa) é punido apenas com detenção de 6 meses a 2 anos.',
      4: 'O Art. 39 (embarcação/aeronave) tem pena de detenção de 6 meses a 3 anos.'
    }
  },
  {
    id: 'base35_extra200_ext_007',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei de Drogas (Lei nº 11.343/2006) • Destruição de Drogas (Arts. 50 e 50-A) e Prescrição do Art. 28',
    question: 'Acerca da destruição de drogas apreendidas prevista nos artigos 50 e 50-A da Lei nº 11.343/2006 e da prescrição do art. 28 (art. 30), assinale a alternativa CORRETA:',
    options: [
      'A destruição de drogas apreendidas em flagrante dispensa qualquer ordem judicial e ocorre em 48 horas.',
      'Na apreensão com prisão em flagrante, o juiz determinará a destruição das drogas em 15 dias (guardando-se amostra para contraprova); na apreensão sem flagrante, a destruição ocorre por incineração no prazo máximo de 30 dias da apreensão; e prescrevem em 2 anos a imposição e a execução das penas do art. 28.',
      'As penas previstas no art. 28 da Lei de Drogas prescrevem em 5 anos.',
      'É proibido guardar amostra da droga apreendida após a destruição determinada pelo juiz.',
      'Em caso de apreensão sem prisão em flagrante, a droga só pode ser incinerada após o trânsito em julgado de ação penal que dure até 8 anos.'
    ],
    correctIndex: 1,
    explanation: 'Prazos clássicos de prova na Lei nº 11.343/2006: (1) Com flagrante (Art. 50, § 4º): destruição determinada pelo juiz e executada pelo delegado em 15 DIAS na presença do MP e autoridade sanitária, guardando-se amostra necessária para o laudo definitivo; (2) Sem flagrante (Art. 50-A): destruição por incineração em no máximo 30 DIAS da apreensão, guardando-se amostra; (3) Prescrição do Art. 28 (Art. 30): 2 ANOS.',
    fundamentacaoLegal: 'Lei nº 11.343/2006, Arts. 30, 50 (§§ 3º e 4º) e 50-A',
    hint: 'Decore o trio de prazos da Lei de Drogas: Com flagrante = 15 dias | Sem flagrante = 30 dias | Prescrição Art. 28 = 2 anos!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Drogas Prazos: Com flagrante = 15d | Sem flagrante = 30d | Prescrição Art. 28 = 2 anos (SEMPRE guarda amostra)!',
    analiseAlternativas: {
      A: 'Incorreta. Com flagrante depende de determinação judicial após verificação da regularidade do auto, com execução em 15 dias.',
      B: 'Correta. Crava com precisão os três prazos legais (15 dias, 30 dias e 2 anos) + guarda de amostra.',
      C: 'Incorreta. O Art. 30 fixa prazo prescricional de 2 anos (não 5 anos) para o art. 28.',
      D: 'Incorreta. A lei determina expressamente a preservação da amostra necessária à realização do laudo definitivo.',
      E: 'Incorreta. Sem flagrante a incineração ocorre no prazo máximo de 30 dias da apreensão (Art. 50-A).'
    },
    porqueErrou: {
      0: 'Na apreensão com flagrante, o juiz verifica o auto e manda destruir em 15 dias (na presença do MP e autoridade sanitária).',
      2: 'O Art. 30 da Lei de Drogas estabelece prescrição de 2 ANOS para o art. 28.',
      3: 'Guardar amostra para laudo definitivo/contraprova é obrigatório (Arts. 50 § 3º e 50-A).',
      4: 'Sem flagrante, o Art. 50-A prevê incineração no prazo máximo de 30 dias da apreensão.'
    }
  },
  {
    id: 'base35_extra200_ext_008',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Estatuto do Desarmamento (Lei nº 10.826/2003) • Posse Irregular (Art. 12) vs Porte Ilegal (Art. 14) vs Uso Proibido (Art. 16 § 2º)',
    question: 'Durante policiamento ostensivo no Recife, uma guarnição da PMPE aborda três indivíduos em situações distintas: (1) João mantinha uma pistola calibre .380 (uso permitido) sem registro dentro do guarda-roupa de sua residência; (2) Pedro caminhava na praça portando um revólver calibre .38 (uso permitido) sem autorização; (3) Lucas portava um fuzil de uso proibido. Quais os enquadramentos legais corretos no Estatuto do Desarmamento e qual(is) configura(m) crime hediondo?',
    options: [
      'Todos respondem pelo art. 14 e todos praticaram crime hediondo.',
      'João: art. 14; Pedro: art. 12; Lucas: art. 16 caput (nenhum é hediondo).',
      'João: art. 12 (posse irregular de uso permitido — detenção 1–3a); Pedro: art. 14 (porte ilegal de uso permitido — reclusão 2–4a); Lucas: art. 16, § 2º (uso proibido — reclusão 4–12a), sendo APENAS a conduta de Lucas (arma de uso proibido) crime hediondo.',
      'João e Pedro respondem pelo art. 12 (crime hediondo) e Lucas pelo art. 15.',
      'Apenas Pedro e Lucas respondem por crime; a conduta de João é mera infração administrativa.'
    ],
    correctIndex: 2,
    explanation: 'Pela Lei nº 10.826/2003 e Lei nº 8.072/1990 (alterada pelo Pacote Anticrime, Lei nº 13.964/2019): João praticou POSSE irregular de uso permitido em residência (Art. 12, detenção 1–3a); Pedro praticou PORTE ilegal de uso permitido em via pública (Art. 14, reclusão 2–4a); Lucas praticou porte de arma de USO PROIBIDO (Art. 16, § 2º, reclusão 4–12a) — e somente a posse ou porte ilegal de arma de fogo de USO PROIBIDO é crime hediondo (uso restrito deixou de ser hediondo com a Lei 13.964/19)!',
    fundamentacaoLegal: 'Lei nº 10.826/2003, Arts. 12, 14 e 16 (§ 2º) • Lei nº 8.072/1990, Art. 1º, parágrafo único, inciso II',
    hint: 'Em casa = Posse (Art. 12); Na rua = Porte (Art. 14); Uso PROIBIDO = Art. 16 § 2º (ÚNICO hediondo entre posse/porte após Pacote Anticrime!).',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Desarmamento + Hediondo (pós-Pacote Anticrime): SÓ USO PROIBIDO (Art. 16 § 2º) é hediondo (além do comércio ilegal Art. 17 e tráfico internacional Art. 18)!',
    analiseAlternativas: {
      A: 'Incorreta. Arts. 12 e 14 não são hediondos e João praticou posse (art. 12), não porte.',
      B: 'Incorreta. Inverteu posse (art. 12) com porte (art. 14) e ignorou que uso proibido (art. 16, § 2º) é hediondo.',
      C: 'Correta. Enquadramento exato dos três agentes e da hediondez restrita ao art. 16, § 2º (uso proibido).',
      D: 'Incorreta. Art. 15 é disparo de arma de fogo, e Art. 12 não é hediondo.',
      E: 'Incorreta. Manter arma sem registro em casa é crime (Art. 12), não mera infração administrativa.'
    },
    porqueErrou: {
      0: 'Posse irregular (Art. 12) e porte de uso permitido (Art. 14) NÃO são crimes hediondos!',
      1: 'Posse (casa/trabalho) = Art. 12; Porte (rua) = Art. 14; Uso PROIBIDO = Art. 16 § 2º (É hediondo!).',
      3: 'Art. 15 tipifica disparo de arma de fogo em lugar habitado/via pública.',
      4: 'Possuir arma sem registro dentro de casa é crime previsto no Art. 12 da Lei 10.826/03.'
    }
  },
  {
    id: 'base35_extra200_ext_009',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Estatuto do Desarmamento • SINARM vs SIGMA e Encaminhamento de Armas Apreendidas (Art. 25)',
    question: 'Sobre os sistemas de controle de armas de fogo no Brasil (SINARM e SIGMA) e o destino das armas apreendidas (art. 25 da Lei nº 10.826/2003), assinale a alternativa CORRETA:',
    options: [
      'O SINARM é gerido pelo Exército Brasileiro e controla exclusivamente as armas das Forças Armadas.',
      'As armas de fogo apreendidas em ocorrências policiais devem ser destruídas imediatamente no pátio do batalhão antes mesmo da elaboração do laudo pericial.',
      'O SIGMA é instituído no âmbito do Ministério da Justiça e Segurança Pública pela Polícia Federal.',
      'O SINARM é instituído no Ministério da Justiça no âmbito da Polícia Federal, enquanto o SIGMA é gerenciado pelo Comando do Exército; ademais, armas apreendidas após perícia e não mais interessando ao processo são encaminhadas pelo juiz ao Comando do Exército em até 48 horas para destruição ou doação aos órgãos de segurança pública ou Forças Armadas.',
      'É vedada pela Lei nº 10.826/2003 a doação de armas apreendidas aos órgãos de segurança pública, impondo-se sempre a destruição.'
    ],
    correctIndex: 3,
    explanation: 'Pela Lei nº 10.826/2003: o SINARM pertence à Polícia Federal (MJSP) e o SIGMA pertence ao Comando do Exército (Defesa). Pelo Art. 25 (com redação da Lei nº 13.886/2019), após elaboração do laudo pericial e juntada aos autos, quando não mais interessarem à persecução penal, as armas apreendidas serão encaminhadas pelo juiz ao Comando do Exército no prazo máximo de 48 HORAS para destruição ou DOAÇÃO aos órgãos de segurança pública ou às Forças Armadas.',
    fundamentacaoLegal: 'Lei nº 10.826/2003, Arts. 1º, 2º e 25 (redação Lei nº 13.886/2019)',
    hint: 'SINARM = Polícia Federal | SIGMA = Exército | Art. 25: juiz encaminha ao Exército em 48h para destruição OU doação à segurança pública!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'SINARM = PF (civis/uso geral) | SIGMA = Exército (Militares/CACs/Forças Armadas) | Arma apreendida = 48h ao Exército (destruir ou DOAR à polícia)!',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu SINARM (PF) com SIGMA (Exército).',
      B: 'Incorreta. A arma apreendida deve passar por perícia e encaminhamento judicial ao Comando do Exército.',
      C: 'Incorreta. O SIGMA é do Comando do Exército; o SINARM é da Polícia Federal.',
      D: 'Correta. Reproduz com exatidão a divisão SINARM/SIGMA e a regra do Art. 25.',
      E: 'Incorreta. O Art. 25 prevê expressamente a possibilidade de DOAÇÃO aos órgãos de segurança pública e às Forças Armadas.'
    },
    porqueErrou: {
      0: 'SINARM é da Polícia Federal; SIGMA ("M" de Militar/Exército) é do Comando do Exército.',
      1: 'Nunca se destrói arma apreendida antes da perícia e de determinação judicial.',
      2: 'SIGMA é gerido pelo Exército Brasileiro (SINARM é da PF).',
      4: 'O Art. 25 autoriza expressamente a doação das armas apreendidas em bom estado às polícias e Forças Armadas.'
    }
  },
  {
    id: 'base35_extra200_ext_010',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei dos Crimes Hediondos (Lei nº 8.072/1990) • Progressão de Regime Atualizada (Art. 112 LEP)',
    question: 'Conforme o art. 112 da Lei de Execução Penal (alterado pelo Pacote Anticrime — Lei nº 13.964/2019), qual é o percentual de cumprimento de pena exigido para progressão de regime ao apenado REINCIDENTE na prática de crime hediondo ou equiparado COM RESULTADO MORTE?',
    options: [
      '40% da pena, admitido o livramento condicional.',
      '50% da pena, admitido o livramento condicional.',
      '60% da pena, vedado o livramento condicional.',
      '3/5 (60%) da pena, com progressão automática após 2 anos.',
      '70% da pena, vedado o livramento condicional.'
    ],
    correctIndex: 4,
    explanation: 'A tabela de progressão de regime da LEP (Art. 112, incisos V a VIII) para crimes hediondos/equiparados é: 40% (primário sem morte) | 50% (primário COM morte — vedado livramento condicional) | 60% (reincidente sem morte) | 70% (reincidente COM morte — vedado livramento condicional). (Obs.: para feminicídio primário, a Lei 14.994/24 inseriu o patamar específico de 55%, vedado livramento condicional).',
    fundamentacaoLegal: 'Lei nº 7.210/1984 (LEP), Art. 112, inciso VIII (Lei nº 13.964/2019)',
    hint: 'Escadinha mágica dos Hediondos na LEP: 40% → 50% → 60% → 70%! (Morte = SEM livramento condicional!).',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Progressão Hediondos (LEP 112): Primário s/ morte 40% | Primário c/ morte 50% (s/ LC) | Reinc. s/ morte 60% | Reinc. c/ morte 70% (s/ LC)!',
    analiseAlternativas: {
      A: 'Incorreta. 40% aplica-se ao condenado primário por crime hediondo SEM resultado morte.',
      B: 'Incorreta. 50% aplica-se ao condenado primário por crime hediondo COM resultado morte (e sem livramento condicional).',
      C: 'Incorreta. 60% aplica-se ao reincidente em hediondo SEM resultado morte.',
      D: 'Incorreta. Os antigos patamares de 2/5 e 3/5 foram substituídos pelos percentuais do Pacote Anticrime.',
      E: 'Correta. 70% da pena e vedação ao livramento condicional (Art. 112, VIII, da LEP).'
    },
    porqueErrou: {
      0: '40% é para primário em hediondo SEM morte.',
      1: '50% (sem LC) é para primário em hediondo COM morte.',
      2: '60% é para reincidente em hediondo SEM morte.',
      3: 'O Pacote Anticrime substituiu 2/5 e 3/5 pelos percentuais 40%, 50%, 60% e 70%.'
    }
  },
  {
    id: 'base35_extra200_ext_011',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei de Tortura (Lei nº 9.455/1997) • Crime Comum vs Crime Próprio e Modalidades do Art. 1º',
    question: 'Sobre as modalidades do crime de tortura previstas na Lei nº 9.455/1997, assinale a alternativa CORRETA:',
    options: [
      'Em regra, a tortura na legislação brasileira (art. 1º, I) é crime COMUM (pode ser praticada por qualquer pessoa, não exigindo qualidade de agente público), enquanto a tortura-castigo (art. 1º, II) é crime próprio por exigir relação de guarda, poder ou autoridade sobre a vítima.',
      'A Lei nº 9.455/1997 exige que o autor de qualquer modalidade de tortura seja obrigatoriamente servidor público civil ou militar.',
      'A tortura-omissão (art. 1º, § 2º) possui a mesma pena de reclusão de 2 a 8 anos prevista para quem executa diretamente a tortura.',
      'A condenação por crime de tortura NÃO acarreta a perda do cargo público automaticamente, dependendo de motivação judicial específica como na Lei de Abuso de Autoridade.',
      'O crime de tortura é suscetível de anistia e graça, desde que concedidas por decreto presidencial.'
    ],
    correctIndex: 0,
    explanation: 'Diferente da Convenção da ONU (que exige agente público), a Lei Brasileira de Tortura (Lei nº 9.455/1997) tipificou a tortura do Art. 1º, I (prova, crime, discriminação) como crime COMUM (qualquer pessoa pode praticar; se for agente público, aumenta a pena de 1/6 a 1/3). Já a tortura-castigo (Art. 1º, II) é crime próprio (exige guarda, poder ou autoridade). A tortura-omissão (§ 2º) tem pena menor (detenção 1–4a), e a perda do cargo é AUTOMÁTICA (§ 5º)!',
    fundamentacaoLegal: 'Lei nº 9.455/1997, Art. 1º, incisos I e II, §§ 2º, 4º, 5º e 6º',
    hint: 'No Brasil, tortura (Art. 1º, I) é crime COMUM (agente público é causa de AUMENTO de pena, não elementar)! E perda do cargo é AUTOMÁTICA!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Tortura (9.455/97): Art. 1º I = Crime COMUM | Agente público = +1/6 a 1/3 | Omissão = detenção 1–4a | Perda do cargo = AUTOMÁTICA + interdição em DOBRO!',
    analiseAlternativas: {
      A: 'Correta. Distingue perfeitamente a tortura comum (art. 1º, I) da tortura-castigo própria (art. 1º, II).',
      B: 'Incorreta. Essa exigência existe na Convenção da ONU, mas NÃO na Lei nº 9.455/1997.',
      C: 'Incorreta. A tortura-omissão (art. 1º, § 2º) tem pena de DETENÇÃO de 1 a 4 anos (não reclusão de 2 a 8 anos).',
      D: 'Incorreta. Na Lei de Tortura (art. 1º, § 5º), a perda do cargo e a interdição pelo dobro do prazo são efeitos AUTOMÁTICOS (ao contrário da Lei de Abuso de Autoridade).',
      E: 'Incorreta. O art. 1º, § 6º (e CF Art. 5º, XLIII) veda fiança, graça e anistia.'
    },
    porqueErrou: {
      1: 'Pegadinha clássica! Na lei brasileira (9.455/97), qualquer particular pode cometer tortura (crime comum); ser agente público AUMENTA a pena de 1/6 a 1/3.',
      2: 'A tortura-omissão (art. 1º, § 2º) tem pena menor: detenção de 1 a 4 anos.',
      3: 'Cuidado na comparação: Abuso de Autoridade = perda NÃO automática (exige motivação + reincidência); Tortura = perda AUTOMÁTICA!',
      4: 'Tortura é inafiançável e insuscetível de graça ou anistia (Art. 1º, § 6º).'
    }
  },
  {
    id: 'base35_extra200_ext_012',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'ECA (Lei nº 8.069/1990) • Medidas Socioeducativas (Art. 112) e Corrupção de Menores (Súmula 500 STJ)',
    question: 'Em relação ao Estatuto da Criança e do Adolescente (Lei nº 8.069/1990) e à jurisprudência sumulada do STJ, assinale a alternativa CORRETA:',
    options: [
      'À criança (menor de 12 anos incompletos) que pratica ato infracional grave pode ser aplicada medida socioeducativa de internação por até 6 meses.',
      'A configuração do crime de corrupção de menores (art. 244-B do ECA) independe da prova da efetiva corrupção do menor, por se tratar de delito formal (Súmula 500 do STJ); ademais, é vedada a prestação de trabalho forçado ao adolescente em cumprimento de medida socioeducativa.',
      'O adolescente infrator pode ser submetido à medida socioeducativa de prestação de serviços à comunidade pelo prazo máximo de 2 anos.',
      'A medida socioeducativa de semiliberdade exige obrigatoriamente que o adolescente tenha passado antes pelo regime de internação fechada.',
      'Para o STJ, o crime de corrupção de menores exige comprovação pericial de que o adolescente nunca havia praticado ato infracional anterior.'
    ],
    correctIndex: 1,
    explanation: 'Pela Súmula 500 do STJ, a configuração do crime do Art. 244-B do ECA independe da prova da efetiva corrupção do menor, tratando-se de crime FORMAL (basta praticar crime em concurso com menor de 18 anos, mesmo que o adolescente já seja reincidente em atos infracionais). Além disso, o Art. 112, § 2º, proíbe absolutamente trabalho forçado, e a criança (<12 anos) recebe apenas medidas de PROTEÇÃO (Art. 101), nunca socioeducativas!',
    fundamentacaoLegal: 'Lei nº 8.069/1990 (ECA), Arts. 105, 112 (§ 2º), 117, 120 e 244-B • Súmula 500 do STJ',
    hint: 'Súmula 500 STJ = Corrupção de menores é crime FORMAL! E criança (<12) NUNCA sofre medida socioeducativa!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'ECA: Criança (<12) = SÓ medida protetiva | Prestação de serviços = máx. 6 meses (8h/sem) | Súmula 500 STJ = Corrupção de menores é crime FORMAL!',
    analiseAlternativas: {
      A: 'Incorreta. Criança (< 12 anos) NÃO sofre medida socioeducativa (Art. 105), somente medidas protetivas do art. 101.',
      B: 'Correta. Combina com exatidão a Súmula 500 do STJ e o Art. 112, § 2º, do ECA.',
      C: 'Incorreta. A prestação de serviços à comunidade (Art. 117) não pode exceder 6 MESES (jornada máxima de 8h semanais).',
      D: 'Incorreta. A semiliberdade (Art. 120) pode ser determinada desde o início OU como forma de transição para o meio aberto.',
      E: 'Incorreta. Contraria frontalmente a Súmula 500 do STJ (independe de o menor já ser corrompido).'
    },
    porqueErrou: {
      0: 'NUNCA se aplica internação ou qualquer medida socioeducativa a criança (< 12 anos) — apenas medidas de proteção!',
      2: 'O prazo máximo da prestação de serviços à comunidade no ECA é de 6 MESES (Art. 117).',
      3: 'A semiliberdade pode ser aplicada desde o início (Art. 120, caput).',
      4: 'Pela Súmula 500 do STJ, o crime é FORMAL — não precisa provar que o menor "se corrompeu" naquele ato.'
    }
  },
  {
    id: 'base35_extra200_ext_013',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 7.716/1989 + Lei nº 14.532/2023 • Injúria Racial (Art. 2º-A) e Aumento de Pena',
    question: 'Com a reforma promovida pela Lei nº 14.532/2023 na Lei do Racismo (Lei nº 7.716/1989), o crime de injúria racial foi deslocado para o art. 2º-A dessa lei. Sobre o seu regime jurídico atual, assinale a alternativa CORRETA:',
    options: [
      'A injúria racial continua sendo de ação penal pública condicionada à representação da vítima e prescreve em 8 anos.',
      'A pena da injúria racial (art. 2º-A) passou a ser de detenção de 6 meses a 1 ano, permitindo transação penal.',
      'A injúria racial passou a integrar a Lei nº 7.716/1989 (art. 2º-A) com pena de reclusão de 2 a 5 anos e multa, ação penal pública incondicionada, sendo inafiançável e imprescritível, e com aumento de pena pela metade se cometida mediante concurso de duas ou mais pessoas.',
      'A injúria praticada contra pessoa idosa ou com deficiência também foi deslocada para o art. 2º-A da Lei nº 7.716/1989.',
      'O denominado "racismo recreativo" (em contexto de descontração ou recreação) exclui a tipicidade penal segundo a Lei nº 14.532/2023.'
    ],
    correctIndex: 2,
    explanation: 'A Lei nº 14.532/2023 tipificou a injúria racial (raça, cor, etnia ou procedência nacional) no Art. 2º-A da Lei nº 7.716/1989 com pena de RECLUSÃO DE 2 A 5 ANOS e multa, ação penal pública INCONDICIONADA, inafiançável e imprescritível (conforme já havia decidido o STF), com aumento de 1/2 se em concurso de 2 ou mais pessoas (e aumento de 1/3 até 1/2 no Art. 20-A se em contexto recreativo/esportivo/artístico). Já a injúria ligada a religião, idoso ou pessoa com deficiência permaneceu no art. 140, § 3º, do CP!',
    fundamentacaoLegal: 'Lei nº 7.716/1989, Arts. 2º-A e 20-A (incluídos pela Lei nº 14.532/2023) • CP Art. 140, § 3º',
    hint: 'Injúria racial (Art. 2º-A da 7.716/89): Reclusão 2 a 5 anos + pública incondicionada + imprescritível/inafiançável + +1/2 se 2+ pessoas!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Lei 14.532/23: Injúria RACIAL → Art. 2º-A Lei 7.716/89 (2–5a, imprescritível). Injúria RELIGIÃO/IDOSO/PCD → ficou no Art. 140 § 3º CP (1–3a)!',
    analiseAlternativas: {
      A: 'Incorreta. Passou a ser pública incondicionada e imprescritível (como espécie do gênero racismo).',
      B: 'Incorreta. A pena é de RECLUSÃO de 2 a 5 anos e multa (não cabe transação penal).',
      C: 'Correta. Sintetiza com rigor o Art. 2º-A e seu parágrafo único da Lei nº 7.716/1989.',
      D: 'Incorreta. Religião, condição de pessoa idosa ou com deficiência permaneceram no art. 140, § 3º, do Código Penal.',
      E: 'Incorreta. Pelo contrário: o Art. 20-A AUMENTA a pena de 1/3 até a metade no contexto de descontração, diversão ou recreação.'
    },
    porqueErrou: {
      0: 'Desde o STF (HC 154.248) e a Lei 14.532/23, a injúria racial é imprescritível, inafiançável e de ação penal pública incondicionada.',
      1: 'A pena da injúria racial subiu para reclusão de 2 a 5 anos e multa.',
      3: 'Atenção à pegadinha! Injúria por religião, idoso ou PcD continuou no Código Penal (Art. 140, § 3º).',
      4: 'O chamado "racismo recreativo" (Art. 20-A) é causa de AUMENTO de pena (1/3 a 1/2), jamais excludente!'
    }
  },
  {
    id: 'base35_extra200_ext_014',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei das Organizações Criminosas (Lei nº 12.850/2013) • Conceito Legal de ORCRIM',
    question: 'Para fins da Lei nº 12.850/2013 (Lei das Organizações Criminosas), considera-se organização criminosa a associação estruturalmente ordenada e caracterizada pela divisão de tarefas, ainda que informalmente, com objetivo de obter vantagem de qualquer natureza mediante a prática de infrações penais:',
    options: [
      'Composta por 2 (duas) ou mais pessoas, para infrações com pena máxima igual ou superior a 2 anos.',
      'Composta por 3 (três) ou mais pessoas, para qualquer contravenção penal.',
      'Composta por 5 (cinco) ou mais pessoas, exclusivamente para crimes hediondos.',
      'Composta por 4 (quatro) ou mais pessoas, para infrações penais cujas penas máximas sejam SUPERIORES a 4 (quatro) anos, ou que sejam de caráter transnacional.',
      'Composta por 4 (quatro) ou mais pessoas, para infrações cujas penas máximas sejam iguais ou superiores a 4 anos, excluindo-se crimes transnacionais.'
    ],
    correctIndex: 3,
    explanation: 'Memorize a diferença clássica cobrada em todas as provas policiais: Associação Criminosa (Art. 288 CP) = 3+ pessoas (crimes); Associação para o Tráfico (Art. 35 Lei 11.343/06) = 2+ pessoas; Organização Criminosa (Art. 1º, § 1º, Lei 12.850/13) = 4 ou mais pessoas + divisão estruturada de tarefas + infrações com pena máxima SUPERIOR a 4 anos (ou caráter transnacional)!',
    fundamentacaoLegal: 'Lei nº 12.850/2013, Art. 1º, § 1º',
    hint: 'Regra do 4 + >4: quatro ou mais pessoas, pena máxima SUPERIOR a 4 anos (cuidado: "superior a 4", não "igual ou superior"!) OU transnacional.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Tráfico (Art. 35) = 2+ | Associação Criminosa (CP 288) = 3+ | ORCRIM (12.850/13) = 4+ pessoas e pena máxima SUPERIOR (>4) a 4 anos ou transnacional!',
    analiseAlternativas: {
      A: 'Incorreta. 2 ou mais pessoas caracteriza associação para o tráfico (Art. 35 da Lei 11.343/06), não ORCRIM.',
      B: 'Incorreta. 3 ou mais pessoas caracteriza associação criminosa (Art. 288 CP), não ORCRIM.',
      C: 'Incorreta. A lei exige 4 ou mais pessoas e não restringe a crimes hediondos.',
      D: 'Correta. Redação literal do Art. 1º, § 1º, da Lei nº 12.850/2013.',
      E: 'Incorreta. Dupla pegadinha: a lei diz pena máxima SUPERIOR a 4 anos (não "igual ou superior") e INCLUI infrações transnacionais.'
    },
    porqueErrou: {
      0: '2+ pessoas = Associação para o Tráfico (Art. 35 Lei de Drogas). ORCRIM exige 4+ pessoas.',
      1: '3+ pessoas = Associação Criminosa (Art. 288 CP). ORCRIM exige 4+ pessoas.',
      2: 'O número mínimo legal da ORCRIM é 4 pessoas (não 5).',
      4: 'Pegadinha cirúrgica da AOCP! É pena máxima SUPERIOR a 4 anos (>4), e crimes transnacionais estão incluídos.'
    }
  },
  {
    id: 'base35_extra200_ext_015',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'CTB (Lei nº 9.503/1997) • Crimes de Trânsito (Arts. 309 e 310 — Súmula 575 STJ)',
    question: 'Em uma blitz da PMPE em Caruaru, o condutor não habilitado dirige normalmente sem realizar manobras arriscadas nem gerar risco concreto a terceiros, mas o veículo foi entregue voluntariamente a ele por seu irmão (proprietário), ciente da falta de CNH. À luz dos artigos 309 e 310 do CTB e da Súmula nº 575 do STJ, assinale a alternativa CORRETA:',
    options: [
      'Ambos praticaram crime de perigo concreto e respondem igualmente pelos arts. 309 e 310.',
      'Nenhum dos dois praticou crime de trânsito, respondendo ambos apenas por infrações administrativas.',
      'O condutor sem CNH responde pelo crime do art. 309 (perigo abstrato), enquanto o proprietário responde apenas administrativamente.',
      'Ambos respondem por crime hediondo de trânsito.',
      'O condutor sem CNH NÃO praticou o crime do art. 309 (pois este exige perigo concreto de dano, ausente no caso, restando infração administrativa), mas o irmão proprietário PRATICOU o crime do art. 310 do CTB (entregar direção a pessoa não habilitada), que é delito de PERIGO ABSTRATO segundo a Súmula 575 do STJ.'
    ],
    correctIndex: 4,
    explanation: 'Clássico absoluto das bancas policiais! Art. 309 CTB (dirigir sem CNH "gerando perigo de dano") é crime de PERIGO CONCRETO (sem manobra perigosa, é só infração administrativa). Já o Art. 310 CTB (permitir, confiar ou entregar direção a pessoa não habilitada) é crime de PERIGO ABSTRATO conforme a Súmula nº 575 do STJ: consuma-se pela simples entrega das chaves, independentemente de perigo concreto de dano!',
    fundamentacaoLegal: 'Lei nº 9.503/1997 (CTB), Arts. 309 e 310 • Súmula nº 575 do STJ',
    hint: 'Art. 309 (dirigir sem CNH) = perigo CONCRETO; Art. 310 (entregar direção a inabilitado — Súmula 575 STJ) = perigo ABSTRATO!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'CTB Pegadinha Máxima: Art. 309 = Perigo CONCRETO (exige direção perigosa) | Art. 310 (Súmula 575 STJ) = Perigo ABSTRATO (entregou, consumou)!',
    analiseAlternativas: {
      A: 'Incorreta. O art. 309 exige perigo concreto; sem perigo concreto, o condutor não pratica o crime do art. 309.',
      B: 'Incorreta. Pela Súmula 575 do STJ, o irmão que entregou o veículo consumou o crime do art. 310 (perigo abstrato).',
      C: 'Incorreta. Inverteu completamente a natureza dos crimes (309 = concreto; 310 = abstrato).',
      D: 'Incorreta. Crimes do CTB não integram o rol de crimes hediondos.',
      E: 'Correta. Aplica com perfeição os arts. 309 e 310 do CTB e a Súmula 575 do STJ.'
    },
    porqueErrou: {
      0: 'Sem manobra perigosa (perigo concreto), o condutor sem CNH não comete o crime do art. 309, apenas infração administrativa.',
      1: 'Pela Súmula 575 do STJ, o crime do art. 310 (entregar carro a inabilitado) é de perigo ABSTRATO — independe de risco concreto!',
      2: 'Você inverteu: 309 = perigo concreto; 310 = perigo abstrato (Súmula 575 STJ).',
      3: 'Nenhum crime do Código de Trânsito Brasileiro é hediondo.'
    }
  },
  {
    id: 'base35_extra200_ext_016',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'CTB (Lei nº 9.503/1997) • Omissão de Socorro (Art. 304) e Fuga do Local (Art. 305)',
    question: 'Em um acidente de trânsito sem culpa do motorista (a vítima atravessou repentinamente fora da faixa), o condutor, podendo prestar socorro sem risco pessoal, deixa de socorrer a vítima ferida e ainda foge do local. Caso outro transeunte já preste socorro imediato no local, qual é a regra expressa do parágrafo único do art. 304 do CTB?',
    options: [
      'Incide nas penas do crime de omissão de socorro (art. 304) o condutor do veículo, AINDA QUE a sua omissão seja suprida por terceiros ou que se trate de vítima com morte instantânea ou com ferimentos leves.',
      'Se terceiros prestarem socorro imediatamente, o condutor fica automaticamente isento do crime do art. 304 do CTB.',
      'Se a vítima teve morte instantânea, jamais incide o parágrafo único do art. 304 do CTB.',
      'O crime de omissão de socorro do art. 304 somente se aplica se o motorista tiver sido o culpado pelo acidente.',
      'Se o condutor fugir do local sem prestar socorro após causar homicídio culposo, responderá em concurso material pelo art. 302 + art. 304, vedada a causa de aumento do art. 302, § 1º.'
    ],
    correctIndex: 0,
    explanation: 'O Art. 304, parágrafo único, do CTB é texto literal super cobrado pela AOCP: "Incide nas penas previstas neste artigo o condutor do veículo, ainda que a sua omissão seja suprida por terceiros ou que se trate de vítima com morte instantânea ou com ferimentos leves." Além disso, o art. 304 aplica-se ao motorista NÃO culpado pelo acidente (se for culpado pela morte/lesão, aplica-se a majorante de omissão de socorro do art. 302, § 1º, III, ou art. 303, § 1º).',
    fundamentacaoLegal: 'Lei nº 9.503/1997 (CTB), Art. 304, caput e parágrafo único',
    hint: 'Literalidade pura do Art. 304, § único, do CTB: incide AINDA QUE suprida por terceiros, morte instantânea ou ferimentos leves!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 304 § único CTB (Omissão de socorro): responde AINDA QUE socorrido por terceiros, morte instantânea ou ferimentos leves!',
    analiseAlternativas: {
      A: 'Correta. Transcrição exata do parágrafo único do Art. 304 do CTB.',
      B: 'Incorreta. A lei afirma expressamente que responde ainda que sua omissão seja suprida por terceiros.',
      C: 'Incorreta. O texto legal inclui expressamente a hipótese de morte instantânea.',
      D: 'Incorreta. Pelo contrário: se for culpado por lesão/homicídio culposo, a omissão funciona como majorante (art. 302 § 1º III / 303 § 1º), e não crime autônomo do art. 304 (evita bis in idem).',
      E: 'Incorreta. Nesse caso aplica-se a causa de aumento de 1/3 à metade do art. 302, § 1º, III, evitando bis in idem.'
    },
    porqueErrou: {
      1: 'O parágrafo único do Art. 304 do CTB diz expressamente: AINDA QUE a omissão seja suprida por terceiros!',
      2: 'A letra da lei no Art. 304, § único, inclui expressamente "morte instantânea ou ferimentos leves".',
      3: 'O art. 304 autônomo alcança justamente o condutor envolvido sem culpa (no culpado, vira causa de aumento de pena).',
      4: 'No homicídio culposo com omissão, aplica-se a majorante do art. 302, § 1º, III, não concurso material com art. 304.'
    }
  },
  {
    id: 'base35_extra200_ext_017',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei Maria da Penha (Lei nº 11.340/2006) • Formas de Violência (Art. 7º)',
    question: 'Durante atendimento policial no bairro de Boa Viagem, a vítima relata que o ex-companheiro escondeu propositalmente seu passaporte, destruiu seu celular e reteve sua carteira de trabalho para impedi-la de aceitar um emprego, além de espalhar mentiras nas redes sociais imputando-lhe falsamente um crime de furto. Nos termos do art. 7º da Lei Maria da Penha, essas condutas caracterizam, respectivamente, violência:',
    options: [
      'Física e sexual.',
      'Patrimonial e moral.',
      'Psicológica exclusiva e institucional.',
      'Sexual e patrimonial.',
      'Moral e física.'
    ],
    correctIndex: 1,
    explanation: 'Conforme o Art. 7º da Lei nº 11.340/2006 (5 formas exemplificativas: Física, Psicológica, Sexual, Patrimonial e Moral): reter, subtrair ou destruir documentos pessoais, bens ou instrumentos de trabalho configura violência PATRIMONIAL (inciso IV); imputar falsamente crime (calúnia), difamar ou injuriar configura violência MORAL (inciso V).',
    fundamentacaoLegal: 'Lei nº 11.340/2006, Art. 7º, incisos IV e V',
    hint: 'Reter/destruir celular e documentos (passaporte/CTPS) = Patrimonial; Calúnia/difamação/injúria = Moral!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 7º Maria da Penha: Documentos/bens/instrumentos de trabalho = PATRIMONIAL | Calúnia, Difamação, Injúria = MORAL!',
    analiseAlternativas: {
      A: 'Incorreta. Não houve ofensa à integridade corporal nem constrangimento sexual.',
      B: 'Correta. Reter/destruir documentos e celular = Patrimonial (IV); calúnia = Moral (V).',
      C: 'Incorreta. Embora possa gerar abalo emocional, o enquadramento típico direto de retenção de documentos e calúnia é patrimonial e moral.',
      D: 'Incorreta. Não há conduta de natureza sexual no caso descrito.',
      E: 'Incorreta. Inverte a ordem e menciona violência física inexistente na narrativa.'
    },
    porqueErrou: {
      0: 'Violência física ofende a integridade/saúde corporal — não ocorreu no relato.',
      2: 'Reter passaporte/CTPS e quebrar celular é exemplo literal de violência PATRIMONIAL (Art. 7º, IV); calúnia é MORAL (Art. 7º, V).',
      3: 'Não há elementos de violência sexual no caso.',
      4: 'Atenção à ordem "respectivamente": primeiro retenção/destruição de documentos e celular (Patrimonial), depois calúnia (Moral).'
    }
  },
  {
    id: 'base35_extra200_ext_018',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 13.869/2019 • Negar Acesso a Autos de Investigação ao Advogado (Art. 32 e SV 14)',
    question: 'Em harmonia com a Súmula Vinculante nº 14 do STF, o art. 32 da Lei de Abuso de Autoridade (Lei nº 13.869/2019) tipifica a conduta de negar ao interessado, seu defensor ou advogado acesso aos autos de investigação preliminar, termo circunstanciado, inquérito ou qualquer outro procedimento investigatório. Contudo, o próprio art. 32 RESSALVA expressamente o acesso a:',
    options: [
      'Todos os depoimentos já colhidos e reduzidos a termo no inquérito policial.',
      'Laudos periciais já concluídos e juntados aos autos.',
      'Peças relativas a diligências em curso, ou que indiquem a realização de diligências futuras, cujo sigilo seja imprescindível.',
      'O auto de prisão em flagrante e a nota de culpa entregues ao investigado.',
      'A qualificação formal do investigado na portaria de instauração do inquérito.'
    ],
    correctIndex: 2,
    explanation: 'Tanto a Súmula Vinculante nº 14 do STF quanto o Art. 32 da Lei nº 13.869/2019 asseguram ao defensor amplo acesso aos elementos de prova JÁ DOCUMENTADOS nos autos, ressalvando expressamente as peças relativas a DILIGÊNCIAS EM CURSO ou que indiquem diligências futuras cujo sigilo seja imprescindível (ex.: interceptação telefônica em andamento).',
    fundamentacaoLegal: 'Lei nº 13.869/2019, Art. 32 • Súmula Vinculante nº 14 do STF',
    hint: 'Já documentado nos autos = acesso obrigatório; diligência ainda EM ANDAMENTO que depende de surpresa = sigilo ressalvado!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 32 Abuso + SV 14 STF: Advogado vê tudo que JÁ ESTÁ DOCUMENTADO, menos diligências EM CURSO/futuras sigilosas!',
    analiseAlternativas: {
      A: 'Incorreta. Depoimentos já reduzidos a termo são elementos documentados de acesso obrigatório ao defensor.',
      B: 'Incorreta. Laudos já juntados aos autos integram o acesso garantido pela SV 14.',
      C: 'Correta. Redação literal da ressalva do Art. 32 da Lei nº 13.869/2019.',
      D: 'Incorreta. O auto de prisão em flagrante é acessível de imediato ao advogado.',
      E: 'Incorreta. A portaria já documentada não se enquadra na ressalva de diligência futura sigilosa.'
    },
    porqueErrou: {
      0: 'O que já foi colhido e documentado no inquérito deve ser franqueado ao advogado (SV 14).',
      1: 'Laudos já juntados são elementos documentados de acesso garantido.',
      3: 'O advogado tem direito imediato de acesso ao auto de prisão em flagrante.',
      4: 'Apenas diligências em curso ou futuras cujo sigilo seja imprescindível ficam fora do acesso.'
    }
  },
  {
    id: 'base35_extra200_ext_019',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 12.850/2013 • Infiltração de Agentes e Ação Controlada (Arts. 8º a 14)',
    question: 'À luz da Lei nº 12.850/2013 (Organizações Criminosas), sobre os meios especiais de obtenção de prova "ação controlada" e "infiltração de agentes policiais", assinale a alternativa CORRETA:',
    options: [
      'A infiltração de agentes policiais pode ser determinada diretamente pelo Comandante da PM ou Delegado sem prévia autorização judicial.',
      'A infiltração de agentes é admitida pelo prazo inicial de até 2 anos, vedada qualquer renovação.',
      'O agente infiltrado que cometer excessos desproporcionais em sua atuação goza de imunidade penal absoluta.',
      'A infiltração de agentes policiais depende de prévia, circunstanciada, motivada e sigilosa autorização judicial (prazo de até 6 meses, admitidas renovações), não sendo punível a prática de infração pelo agente infiltrado no curso da investigação quando inexigível conduta diversa; já a ação controlada exige prévia comunicação ao juiz competente.',
      'Na ação controlada, o policial é proibido de retardar a intervenção policial sob pena de prevaricação.'
    ],
    correctIndex: 3,
    explanation: 'Pela Lei nº 12.850/2013: (1) Ação Controlada (Art. 8º): consiste em retardar a intervenção policial/flagrante para o momento mais eficaz à formação de provas e exige prévia COMUNICAÇÃO ao juiz competente (diferente da Lei de Drogas Art. 53, que exige autorização judicial + oitiva do MP!). (2) Infiltração de Agentes (Arts. 10 a 14): exige prévia autorização judicial, prazo de até 6 meses (renováveis), e pelo Art. 13, parágrafo único, NÃO é punível a prática de crime pelo agente infiltrado quando inexigível conduta diversa (mas responde pelos excessos!).',
    fundamentacaoLegal: 'Lei nº 12.850/2013, Arts. 8º, 10 (§ 3º) e 13 (parágrafo único)',
    hint: 'ORCRIM: Ação Controlada = comunica juiz; Infiltração = autorização judicial prévia, 6 meses renováveis, sem punição se inexigível conduta diversa!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Lei 12.850/13: Infiltração = Juiz autoriza + 6 meses (renováveis) + excludente de culpabilidade (inexigibilidade de conduta diversa) | Ação Controlada = prévia COMUNICAÇÃO ao juiz!',
    analiseAlternativas: {
      A: 'Incorreta. A infiltração exige prévia autorização judicial fundamentada (Art. 10).',
      B: 'Incorreta. O prazo é de até 6 MESES, sem prejuízo de eventuais renovações comprovada a necessidade (Art. 10, § 3º).',
      C: 'Incorreta. O Art. 13, caput, determina expressamente que o agente que não guardar a devida proporcionalidade responderá pelos excessos.',
      D: 'Correta. Reúne com precisão as regras dos Arts. 8º, 10 e 13 da Lei nº 12.850/2013.',
      E: 'Incorreta. A ação controlada justamente legaliza o retardamento do flagrante para desmantelar toda a organização.'
    },
    porqueErrou: {
      0: 'Infiltração policial NUNCA dispensa autorização judicial prévia (Art. 10).',
      1: 'O prazo da infiltração na Lei 12.850/13 é de até 6 MESES, renováveis.',
      2: 'O agente infiltrado responde normalmente pelos excessos desproporcionais (Art. 13, caput).',
      4: 'Retardar o flagrante na ação controlada é expressamente autorizado pelo Art. 8º (flagrante diferido/prorrogado).'
    }
  },
  {
    id: 'base35_extra200_ext_020',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei nº 14.811/2024 • Novos Crimes Hediondos contra Criança e Adolescente (Lei 8.072/1990)',
    question: 'Em janeiro de 2024, a Lei nº 14.811/2024 promoveu relevante ampliação no rol dos crimes hediondos (Lei nº 8.072/1990), acrescentando novos delitos voltados à proteção de crianças e adolescentes. Entre os crimes que PASSARAM A SER HEDIONDOS por força da Lei nº 14.811/2024, encontra-se:',
    options: [
      'Apenas o furto simples praticado contra estabelecimento escolar.',
      'A injúria simples verbal praticada entre adultos no ambiente de trabalho.',
      'A contravenção penal de perturbação do sossego próxima a escolas.',
      'A lesão corporal culposa na direção de veículo automotor.',
      'O sequestro e cárcere privado cometido contra menor de 18 anos, o tráfico de pessoas cometido contra criança ou adolescente, e o induzimento/instigação/auxílio a suicídio ou automutilação realizados por meio da rede de computadores/rede social ou transmitidos em tempo real.'
    ],
    correctIndex: 4,
    explanation: 'A Lei nº 14.811/2024 (tema quentíssimo para provas 2025/2026!) incluiu no rol dos crimes hediondos (Art. 1º da Lei nº 8.072/1990): (1) induzimento, instigação ou auxílio a suicídio ou automutilação realizados por rede de computadores, rede social ou transmitidos em tempo real; (2) sequestro e cárcere privado contra menor de 18 anos; (3) tráfico de pessoas contra criança ou adolescente; e (4) crimes de pornografia infantojuvenil e agenciamento previstos nos Arts. 240 § 1º, 241, 241-A, 241-B, 241-C e 241-D do ECA.',
    fundamentacaoLegal: 'Lei nº 8.072/1990, Art. 1º, incisos X, XI, XII e parágrafo único, VII (incluídos pela Lei nº 14.811/2024)',
    hint: 'Lei 14.811/2024 blindou crianças e adolescentes na Lei dos Crimes Hediondos (sequestro <18, tráfico de criança/adolescente, suicídio/automutilação online e crimes sexuais/pornografia do ECA)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Novos Hediondos (Lei 14.811/24): Suicídio/Automutilação ONLINE + Sequestro <18 + Tráfico de criança/adolescente + Pornografia infantil (ECA)!',
    analiseAlternativas: {
      A: 'Incorreta. Furto simples não é crime hediondo (apenas furto qualificado pelo emprego de explosivo — Art. 155 § 4º-A).',
      B: 'Incorreta. Injúria simples não é crime hediondo.',
      C: 'Incorreta. Contravenções penais jamais são crimes hediondos.',
      D: 'Incorreta. Crimes culposos não integram o rol de crimes hediondos.',
      E: 'Correta. Elenca com fidelidade as novidades inseridas pela Lei nº 14.811/2024 na Lei nº 8.072/1990.'
    },
    porqueErrou: {
      0: 'Furto simples não é hediondo (somente o furto qualificado com explosivo, art. 155 § 4º-A CP).',
      1: 'Injúria simples entre adultos é crime de menor potencial ofensivo.',
      2: 'Nenhuma contravenção penal é hedionda.',
      3: 'Nenhum crime culposo consta no rol da Lei dos Crimes Hediondos.'
    }
  },
  {
    id: 'base35_extra200_ext_021',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'ECA (Lei nº 8.069/1990) • Crimes em Espécie (Venda de Bebida Alcoólica e Arma — Arts. 242 e 243)',
    question: 'Durante policiamento em festa popular no Agreste pernambucano, um comerciante é flagrado vendendo garrafas de cerveja para adolescentes de 15 anos. Nos termos do art. 243 do Estatuto da Criança e do Adolescente (com a redação dada pela Lei nº 13.106/2015), essa conduta configura:',
    options: [
      'Crime previsto no art. 243 do ECA (vender, fornecer, servir, ministrar ou entregar, ainda que gratuitamente, bebida alcoólica ou outros produtos que causem dependência a criança ou adolescente), punido com detenção de 2 a 4 anos e multa, se o fato não constitui crime mais grave.',
      'Mera contravenção penal de servir bebidas alcoólicas a menor (art. 63 da LCP), punida apenas com multa.',
      'Fato atípico penalmente, sujeito apenas a cassação de alvará municipal pela prefeitura.',
      'Crime hediondo equiparado ao tráfico internacional de entorpecentes.',
      'Ato ilícito punível somente se comprovado que o adolescente chegou ao estado de coma alcoólico.'
    ],
    correctIndex: 0,
    explanation: 'Desde a Lei nº 13.106/2015, vender, fornecer, servir, ministrar ou entregar, ainda que gratuitamente, BEBIDA ALCOÓLICA a criança ou adolescente deixou de ser contravenção penal (art. 63 da LCP revogado nessa parte) e passou expressamente a ser CRIME do Art. 243 do ECA (detenção de 2 a 4 anos e multa, se não constituir crime mais grave — crime formal de perigo abstrato)!',
    fundamentacaoLegal: 'Lei nº 8.069/1990 (ECA), Art. 243 (redação dada pela Lei nº 13.106/2015)',
    hint: 'Vender ou entregar bebida alcoólica a menor de 18 anos NÃO é mais contravenção: é CRIME do Art. 243 do ECA (2 a 4 anos)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Bebida alcoólica para menor = CRIME do Art. 243 do ECA (detenção 2–4a + multa) — mesmo gratuitamente!',
    analiseAlternativas: {
      A: 'Correta. Redação exata do Art. 243 do ECA (Lei nº 13.106/2015).',
      B: 'Incorreta. A antiga contravenção penal do art. 63, I, da LCP foi revogada para menores e elevada a crime no art. 243 do ECA.',
      C: 'Incorreta. É crime penal expresso no ECA, independentemente de sanções administrativas.',
      D: 'Incorreta. Não se trata de crime hediondo nem de tráfico de drogas.',
      E: 'Incorreta. Consuma-se com a simples entrega/venda da bebida, sem exigir embriaguez ou coma.'
    },
    porqueErrou: {
      1: 'Pegadinha clássica! A Lei 13.106/2015 revogou a contravenção e tornou CRIME expresso no Art. 243 do ECA.',
      2: 'Além de multa administrativa, o comerciante pode ser preso em flagrante pelo crime do Art. 243 do ECA.',
      3: 'O Art. 243 do ECA não é crime hediondo.',
      4: 'O crime consuma-se no ato da entrega/venda da bebida ao menor, independentemente de embriaguez.'
    }
  },
  {
    id: 'base35_extra200_ext_022',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei de Drogas • Colaboração Premiada (Art. 41) e Causas de Aumento (Art. 40)',
    question: 'Um réu primário investigado por tráfico de drogas colabora voluntariamente com o inquérito policial e com o processo criminal, identificando os demais coautores do cartel e possibilitando a recuperação total do produto do crime. Nos termos do art. 41 da Lei nº 11.343/2006, em caso de condenação, sua pena poderá ser reduzida em qual fração?',
    options: [
      'De 1/6 a 1/3.',
      'De 1/3 a 2/3.',
      'De 1/2 a 4/5.',
      'Extinção automática obrigatória da punibilidade em 100% dos casos.',
      'Redução fixa e invariável de exatamente 1/4.'
    ],
    correctIndex: 1,
    explanation: 'O Art. 41 da Lei de Drogas (Lei nº 11.343/2006) dispõe que o indiciado ou acusado que colaborar voluntariamente com a investigação policial e o processo criminal na identificação dos demais coautores/partícipes e na recuperação total ou parcial do produto do crime terá, no caso de condenação, a pena reduzida de 1/3 (UM TERÇO) A 2/3 (DOIS TERÇOS).',
    fundamentacaoLegal: 'Lei nº 11.343/2006, Art. 41',
    hint: 'Não confunda as frações na Lei de Drogas: Tráfico privilegiado (Art. 33 § 4º) e Causas de aumento (Art. 40) = 1/6 a 2/3; Colaboração premiada (Art. 41) = 1/3 a 2/3!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Frações Lei de Drogas: Art. 33 § 4º (1/6 a 2/3) | Art. 40 Aumento (1/6 a 2/3) | Art. 41 Delação (1/3 a 2/3)!',
    analiseAlternativas: {
      A: 'Incorreta. 1/6 a 1/3 não é a fração do art. 41 da Lei de Drogas.',
      B: 'Correta. Redação literal do Art. 41 da Lei nº 11.343/2006 (redução de 1/3 a 2/3).',
      C: 'Incorreta. Fração inexistente na Lei de Drogas.',
      D: 'Incorreta. O art. 41 da Lei de Drogas prevê redução de pena (1/3 a 2/3), não perdão judicial automático obrigatório.',
      E: 'Incorreta. A fração é variável entre 1/3 e 2/3 conforme a eficácia da colaboração.'
    },
    porqueErrou: {
      0: 'Atenção à tabela de frações: na colaboração premiada do Art. 41 da Lei de Drogas, a redução é de 1/3 a 2/3!',
      2: 'O intervalo legal previsto no Art. 41 é 1/3 a 2/3.',
      3: 'A Lei 11.343/06 prevê diminuição de 1/3 a 2/3 da pena, não perdão judicial automático.',
      4: 'Não existe redução fixa de 1/4 no art. 41.'
    }
  },
  {
    id: 'base35_extra200_ext_023',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'CTB (Lei nº 9.503/1997) • Velocidade Incompatível (Art. 311) e Fraude Processual no Trânsito (Art. 312)',
    question: 'Após atropelar um pedestre em uma avenida de Olinda, o condutor do veículo remove propositalmente pedaços da carenagem quebrada e desloca o carro de posição antes da chegada da perícia com o objetivo específico de induzir a erro o agente policial, o perito ou o juiz. Nos termos do CTB (Lei nº 9.503/1997), essa conduta tipifica:',
    options: [
      'Apenas infração administrativa grave sem repercussão penal.',
      'Crime de racha ou disputa automobilística (art. 308 do CTB).',
      'Crime de fraude processual de trânsito (art. 312 do CTB — inovar artificiosamente o estado de lugar, coisa ou pessoa em caso de acidente automobilístico com vítima, punido com detenção de 6 meses a 1 ano ou multa).',
      'Crime de embriaguez ao volante por equiparação (art. 306 do CTB).',
      'Crime de desobediência militar previsto no Código Penal Militar.'
    ],
    correctIndex: 2,
    explanation: 'O Art. 312 do CTB tipifica a fraude processual específica de trânsito: "Inovar artificiosamente, em caso de acidente automobilístico com vítima, na pendência do respectivo procedimento policial preparatório, inquérito policial ou processo penal, o estado de lugar, de coisa ou de pessoa, a fim de induzir a erro o agente policial, o perito, ou juiz" (detenção de 6 meses a 1 ano ou multa) — prevalecendo sobre o art. 347 do CP pelo princípio da especialidade.',
    fundamentacaoLegal: 'Lei nº 9.503/1997 (CTB), Art. 312',
    hint: 'Alterar cena de acidente de trânsito COM VÍTIMA para enganar policial/perito/juiz = Art. 312 do CTB!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 312 CTB = Fraude Processual no Trânsito (alterar cena de acidente COM VÍTIMA para enganar policial/perito/juiz)!',
    analiseAlternativas: {
      A: 'Incorreta. Trata-se de crime expressamente previsto no Art. 312 do CTB.',
      B: 'Incorreta. O art. 308 trata de corrida, disputa ou competição automobilística não autorizada.',
      C: 'Correta. Enquadramento exato no Art. 312 do Código de Trânsito Brasileiro.',
      D: 'Incorreta. Não há menção a álcool ou substância psicoativa.',
      E: 'Incorreta. Trata-se de crime comum de trânsito previsto no CTB, não crime militar.'
    },
    porqueErrou: {
      0: 'Alterar deliberadamente a cena de acidente com vítima para enganar perícia/polícia é crime do Art. 312 do CTB.',
      1: 'Art. 308 refere-se a "racha" ou exibição de manobra perigosa.',
      3: 'Art. 306 tipifica embriaguez ao volante.',
      4: 'O autor é civil em crime de trânsito comum (CTB), não crime militar.'
    }
  },
  {
    id: 'base35_extra200_ext_024',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Estatuto da Pessoa Idosa (Lei nº 10.741/2003) • Crimes em Espécie e Ação Penal (Art. 95)',
    question: 'De acordo com a Lei nº 10.741/2003 (Estatuto da Pessoa Idosa — denominação atualizada pela Lei nº 14.423/2022), acerca da natureza da ação penal dos crimes nele previstos e da retenção de cartão magnético de benefício previdenciário de pessoa idosa (art. 104), assinale a alternativa CORRETA:',
    options: [
      'Todos os crimes do Estatuto da Pessoa Idosa são de ação penal privada mediante queixa do idoso.',
      'Reter o cartão magnético de conta bancária relativa a benefícios, proventos ou pensão da pessoa idosa é mera infração civil de direito do consumidor.',
      'Os crimes do Estatuto da Pessoa Idosa beneficiam-se das escusas absolutórias patrimoniais do art. 181 do Código Penal quando cometidos pelo filho contra o pai idoso.',
      'Os crimes definidos no Estatuto da Pessoa Idosa são de ação penal pública INCONDICIONADA, não se lhes aplicando os arts. 181 e 182 do Código Penal; e reter cartão magnético de benefício da pessoa idosa com o fim de assegurar recebimento ou ressarcimento de dívida constitui crime previsto no art. 104.',
      'Considera-se pessoa idosa para os fins do Estatuto aquela com idade igual ou superior a 65 anos.'
    ],
    correctIndex: 3,
    explanation: 'Pela Lei nº 10.741/2003: (1) Art. 1º: pessoa idosa = idade igual ou superior a 60 ANOS (cuidado: 65 anos é só para gratuidade do transporte coletivo/BPC!); (2) Art. 95: TODOS os crimes do Estatuto são de ação penal pública INCONDICIONADA, NÃO se aplicando as escusas/imunidades dos arts. 181 e 182 do CP; (3) Art. 104: reter cartão magnético de conta bancária relativa a benefícios/proventos/pensão de pessoa idosa para assegurar dívida é CRIME (detenção 6m–2a e multa)!',
    fundamentacaoLegal: 'Lei nº 10.741/2003, Arts. 1º, 95 e 104',
    hint: 'Estatuto da Pessoa Idosa: 60+ anos | Ação penal = SEMPRE Pública Incondicionada (sem imunidade dos arts. 181/182 CP) | Reter cartão = Crime (Art. 104)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Idoso (10.741/03): 60 anos (65 só transporte/BPC) | Art. 95 = Ação Pública INCONDICIONADA e NÃO aplica arts. 181/182 CP | Art. 104 = Reter cartão é CRIME!',
    analiseAlternativas: {
      A: 'Incorreta. Todos os crimes do Estatuto são de ação penal pública INCONDICIONADA (Art. 95).',
      B: 'Incorreta. Constitui crime expresso do Art. 104 do Estatuto.',
      C: 'Incorreta. O Art. 95 (e o art. 183, III, do CP) afasta expressamente as escusas dos arts. 181 e 182 quando a vítima tem 60 anos ou mais.',
      D: 'Correta. Combina com fidelidade os Arts. 95 e 104 da Lei nº 10.741/2003.',
      E: 'Incorreta. Idoso para o Estatuto é a pessoa com idade igual ou superior a 60 ANOS (Art. 1º).'
    },
    porqueErrou: {
      0: 'O Art. 95 determina ação penal pública INCONDICIONADA para todos os crimes do Estatuto.',
      1: 'Reter cartão magnético de aposentadoria/pensão de idoso para cobrar dívida é crime do Art. 104!',
      2: 'Filho que furta ou dá golpe no pai idoso (60+) NÃO tem imunidade penal — o art. 183, III, CP e o art. 95 do Estatuto afastam os arts. 181 e 182!',
      4: 'Pegadinha clássica: pessoa idosa começa aos 60 anos (65 anos é só para gratuidade de ônibus e BPC).'
    }
  },
  {
    id: 'base35_extra200_ext_025',
    categoryId: 'legislacao_extravagante',
    bloco: 'bloco_3',
    materiaNome: 'Legislação Extravagante',
    topicoEdital: 'Lei Maria da Penha • Atuação Policial (Art. 11) e Atendimento Especializado (Art. 10-A)',
    question: 'No atendimento policial a mulher em situação de violência doméstica e familiar, conforme os artigos 10-A e 11 da Lei nº 11.340/2006, assinale a alternativa CORRETA sobre os deveres da autoridade policial e o procedimento de oitiva da vítima:',
    options: [
      'A vítima deve ser inquirida obrigatoriamente na mesma sala e em contato visual direto com o agressor para confronto imediato de versões.',
      'A autoridade policial deve exigir que a própria ofendida entregue pessoalmente a notificação judicial ao agressor.',
      'A autoridade policial não pode acompanhar a ofendida ao domicílio para assegurar a retirada de seus pertences sem mandado de juiz desembargador.',
      'O atendimento policial deve ser prestado exclusivamente por policiais do sexo masculino.',
      'O atendimento policial e pericial especializado será prestado preferencialmente por servidoras do sexo feminino, evitando-se o contato direto da vítima com o investigado e a revitimização por sucessivas inquirições; além disso, cabe à autoridade policial garantir proteção, encaminhamento médico/hospitalar e acompanhamento para retirada de pertences, se necessário.'
    ],
    correctIndex: 4,
    explanation: 'Os Arts. 10-A e 11 da Lei Maria da Penha determinam: atendimento especializado ininterrupto prestado PREFERENCIALMENTE por servidoras do sexo feminino; garantia de não contato direto da vítima com o agressor ou pessoas ligadas a ele; proibição de revitimização com perguntas repetitivas sobre o mesmo fato; e providências imediatas da polícia (proteção, transporte a hospital/abrigo e acompanhamento para retirada de pertences do lar). Além disso, o Art. 21, § 2º, PROÍBE que a mulher entregue notificação ao agressor!',
    fundamentacaoLegal: 'Lei nº 11.340/2006, Arts. 10-A, 11 e 21 (§ 2º)',
    hint: 'PREFERENCIALMENTE (não "exclusivamente"!) por servidoras mulheres + zero contato com agressor + zero revitimização + apoio para retirar pertences!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Maria da Penha (Arts. 10-A e 11): Atendimento PREFERENCIALMENTE por mulheres + ZERO contato com agressor + Polícia acompanha retirada de pertences + Mulher NUNCA entrega intimação!',
    analiseAlternativas: {
      A: 'Incorreta. O Art. 10-A, § 1º, II, exige a garantia de que em NENHUMA hipótese a mulher terá contato direto com o investigado.',
      B: 'Incorreta. O Art. 21, § 2º, proíbe expressamente que a ofendida entregue intimação ou notificação ao agressor.',
      C: 'Incorreta. O Art. 11, IV, atribui diretamente à autoridade policial acompanhar a ofendida para retirada de pertences se necessário.',
      D: 'Incorreta. A lei determina atendimento PREFERENCIALMENTE por servidoras do sexo FEMININO (Art. 10-A).',
      E: 'Correta. Sintetiza fielmente os Arts. 10-A e 11 da Lei nº 11.340/2006.'
    },
    porqueErrou: {
      0: 'O Art. 10-A proíbe em qualquer hipótese o contato direto da vítima com o agressor durante o atendimento.',
      1: 'A mulher JAMAIS pode entregar intimação ao agressor (Art. 21, § 2º).',
      2: 'Acompanhar a vítima para retirar pertences do lar é dever expresso da polícia (Art. 11, IV).',
      3: 'O Art. 10-A prevê atendimento PREFERENCIALMENTE por servidoras do sexo FEMININO.'
    }
  },
  // =========================================================================
  // LEGISLAÇÃO DA PMPE (25 QUESTÕES INÉDITAS — BLOCO III)
  // =========================================================================
  {
    id: 'base35_extra200_pmpe_001',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Estatuto dos PMs de PE (Lei Estadual nº 6.783/1974) • Destinação, Subordinação e Força Auxiliar',
    question: 'Nos termos dos artigos 2º e 3º da Lei Estadual nº 6.783/1974 (Estatuto dos Policiais Militares de Pernambuco) em consonância com a CF/88 e a Constituição de Pernambuco, a Polícia Militar de Pernambuco é instituída para a manutenção da ordem pública e segurança interna no Estado, sendo considerada:',
    options: [
      'Força auxiliar e reserva do Exército, subordinada diretamente ao Governador do Estado, com policiais militares da ativa e da inatividade.',
      'Órgão civil vinculado ao Poder Judiciário Estadual, sem vínculo de reserva com o Exército.',
      'Força auxiliar da Marinha do Brasil, subordinada diretamente ao Prefeito da Capital.',
      'Autarquia federal autônoma vinculada ao Ministério Público Estadual.',
      'Organização exclusivamente voltada à polícia judiciária estadual, vedado o policiamento ostensivo.'
    ],
    correctIndex: 0,
    explanation: 'Pelo Art. 2º da Lei Estadual nº 6.783/1974 e Art. 144, § 6º, da CF/88, a Polícia Militar de Pernambuco é Força Auxiliar e Reserva do Exército, subordinada ao Governador do Estado, integrando a segurança pública estadual com militares na ativa e na inatividade (reserva remunerada e reformados).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Arts. 2º e 3º • CF/88 Art. 144, § 6º',
    hint: 'PMPE = Força Auxiliar e Reserva do EXÉRCITO + subordinada ao GOVERNADOR do Estado!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'PMPE e CBMPE = Forças Auxiliares e Reserva do EXÉRCITO + Subordinadas ao GOVERNADOR!',
    analiseAlternativas: {
      A: 'Correta. Reflete fielmente os Arts. 2º e 3º do Estatuto PMPE e o Art. 144, § 6º, da CF/88.',
      B: 'Incorreta. A PMPE é instituição militar estadual do Poder Executivo, força auxiliar do Exército.',
      C: 'Incorreta. É reserva do Exército (não da Marinha) e subordina-se ao Governador (não ao Prefeito).',
      D: 'Incorreta. Não é autarquia federal nem vinculada ao Ministério Público.',
      E: 'Incorreta. A missão precípua da PMPE é o policiamento ostensivo e a preservação da ordem pública.'
    },
    porqueErrou: {
      1: 'A PMPE é força auxiliar e reserva do Exército, integrante do Poder Executivo estadual.',
      2: 'PMs são reserva do Exército Brasileiro e subordinam-se ao Governador do Estado.',
      3: 'A PMPE é órgão da Administração Direta Estadual, subordinado ao Governador.',
      4: 'Polícia judiciária comum cabe à Polícia Civil; à PMPE cabe o policiamento ostensivo e a preservação da ordem pública.'
    }
  },
  {
    id: 'base35_extra200_pmpe_002',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Círculos Hierárquicos (Oficiais e Praças)',
    question: 'No Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974, Art. 15 e Quadro de Escala Hierárquica), os postos e graduações agrupam-se em Círculos Hierárquicos. Qual grupo compõe EXATAMENTE o Círculo de Oficiais Subalternos da PMPE?',
    options: [
      'Coronel, Tenente-Coronel e Major.',
      'Primeiro-Tenente e Segundo-Tenente.',
      'Capitão e Primeiro-Tenente.',
      'Aspirante-a-Oficial e Aluno-Oficial (Cadete).',
      'Subtenente, Primeiro-Sargento, Segundo-Sargento e Terceiro-Sargento.'
    ],
    correctIndex: 1,
    explanation: 'Na escala hierárquica oficial da PMPE (Lei Estadual nº 6.783/1974): Oficiais Superiores = Coronel, Tenente-Coronel e Major; Oficiais Intermediários = Capitão (posto único!); Oficiais Subalternos = 1º Tenente e 2º Tenente; Praças Especiais = Aspirante-a-Oficial e Aluno-Oficial PM; Círculo de Subtenentes e Sargentos = Subtenente, 1º, 2º e 3º Sargento; Círculo de Cabos e Soldados = Cabo e Soldado.',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Arts. 14 e 15 (Escala Hierárquica PMPE)',
    hint: 'Capitão fica sozinho nos Intermediários! Abaixo dele vêm os Subalternos: 1º Tenente e 2º Tenente.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Oficiais PMPE: Superiores (Cel, TC, Maj) | Intermediário (CAP — sozinho!) | Subalternos (1º Ten, 2º Ten) | Praças Especiais (Aspirante e Cadete)!',
    analiseAlternativas: {
      A: 'Incorreta. Coronel, Tenente-Coronel e Major formam o Círculo de Oficiais SUPERIORES.',
      B: 'Correta. 1º Tenente e 2º Tenente compõem exatamente o Círculo de Oficiais SUBALTERNOS.',
      C: 'Incorreta. Capitão integra o Círculo de Oficiais INTERMEDIÁRIOS (isoladamente).',
      D: 'Incorreta. Aspirante-a-Oficial e Aluno-Oficial são PRAÇAS ESPECIAIS (frequentam o círculo de Oficiais Subalternos excepcionalmente, mas não são Oficiais Subalternos).',
      E: 'Incorreta. Compõem o Círculo de Subtenentes e Sargentos (Praças).'
    },
    porqueErrou: {
      0: 'Coronel, Tenente-Coronel e Major são Oficiais SUPERIORES.',
      2: 'Pegadinha clássica: Capitão é o único posto dos Oficiais INTERMEDIÁRIOS!',
      3: 'Aspirante-a-Oficial e Aluno-Oficial são PRAÇAS ESPECIAIS (ainda não possuem patente de Oficial).',
      4: 'Subtenente e Sargentos integram o Círculo de Praças (Subtenentes e Sargentos).'
    }
  },
  {
    id: 'base35_extra200_pmpe_003',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Precedência Funcional e Igualdade de Posto/Graduação',
    question: 'Segundo o art. 16 da Lei Estadual nº 6.783/1974, em igualdade de posto ou graduação entre policiais militares de Pernambuco, os policiais militares da ATIVA têm precedência hierárquica sobre os da inatividade. E quando ambos são da ATIVA no mesmo posto ou graduação, qual é o PRIMEIRO critério legal de desempate para definir a antiguidade?',
    options: [
      'A idade civil do militar, prevalecendo sempre o mais jovem.',
      'A altura física medida no exame biométrico de ingresso.',
      'A data da última promoção (ou declaração/inclusão); persistindo o empate, recorre-se sucessivamente às datas das promoções anteriores, data de praça e, por fim, a maior idade.',
      'O sorteio público realizado anualmente pelo Comandante-Geral.',
      'A ordem alfabética do nome de guerra registrado no boletim geral.'
    ],
    correctIndex: 2,
    explanation: 'Pelo Art. 16 da Lei Estadual nº 6.783/1974: em igualdade de posto/graduação, a precedência se define pela ANTIGUIDADE (contada a partir da data do ato da promoção/declaração/nomeação/inclusão). Em caso de igualdade de data, recorre-se às datas dos graus hierárquicos anteriores, depois à data de praça e, persistindo o empate, tem precedência o MAIS IDOSO (nunca o mais jovem!).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 16, §§ 1º e 2º',
    hint: 'Primeiro olha a data da promoção atual; se empatar, promoções anteriores → data de praça → o MAIS VELHO!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Desempate de Antiguidade (Art. 16): 1º Data promoção atual → 2º Promoções anteriores → 3º Data de praça → 4º MAIS IDOSO (e Ativa vence Inativa)!',
    analiseAlternativas: {
      A: 'Incorreta. Além de a idade ser o último critério (não o primeiro), prevalece o mais IDOSO, nunca o mais jovem.',
      B: 'Incorreta. Altura física jamais é critério de antiguidade militar.',
      C: 'Correta. Descreve com rigor a ordem sucessiva de desempate prevista no Art. 16 do Estatuto.',
      D: 'Incorreta. Não existe sorteio anual de antiguidade.',
      E: 'Incorreta. Ordem alfabética não define precedência militar.'
    },
    porqueErrou: {
      0: 'A idade é critério subsidiário final, e prevalece o mais IDOSO (não o mais jovem).',
      1: 'Altura não guarda qualquer relação com antiguidade hierárquica.',
      3: 'Antiguidade obedece a critérios objetivos previstos no Art. 16 do Estatuto.',
      4: 'Nome de guerra em ordem alfabética não estabelece precedência.'
    }
  },
  {
    id: 'base35_extra200_pmpe_004',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Cargo Policial-Militar Vago e Cargo Interino (Arts. 19 a 23)',
    question: 'Conforme o Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974, Art. 21), considera-se também vago o cargo policial-militar cujo ocupante tenha:',
    options: [
      'Entrado no gozo regular de férias anuais de 30 dias.',
      'Sido dispensado do serviço por 8 dias em razão de núpcias.',
      'Recebido elogio individual publicado em Boletim Geral da Corporação.',
      'Falecido, sido considerado extraviado ou sido considerado desertor.',
      'Sido escalado para serviço extraordinário de policiamento em feriado.'
    ],
    correctIndex: 3,
    explanation: 'Nos termos literais do Art. 21, parágrafo único, da Lei Estadual nº 6.783/1974, consideram-se também vagos os cargos policiais-militares cujos ocupantes tenham: I — falecido; II — sido considerados extraviados; e III — sido considerados desertores.',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 21, parágrafo único, incisos I, II e III',
    hint: 'Mnemônico "FA-EX-DE": Falecido, Extraviado ou Desertor deixa o cargo PM vago!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Cargo PM VAGO (Art. 21 § único) = FA-EX-DE (Falecido, Extraviado ou Desertor)!',
    analiseAlternativas: {
      A: 'Incorreta. Férias regulamentares não tornam vago o cargo do militar.',
      B: 'Incorreta. Afastamento por núpcias (8 dias) é licença temporária e não gera vacância.',
      C: 'Incorreta. Elogio é recompensa disciplinar, sem relação com vacância de cargo.',
      D: 'Correta. Transcrição exata das três hipóteses do Art. 21, parágrafo único, da Lei nº 6.783/1974.',
      E: 'Incorreta. Escala extraordinária não gera vacância de cargo.'
    },
    porqueErrou: {
      0: 'Férias não geram vacância de cargo — apenas substituição temporária.',
      1: 'Núpcias é afastamento temporário de 8 dias (Art. 62) e não torna o cargo vago.',
      2: 'Elogio é recompensa militar e não causa vacância.',
      4: 'Serviço extraordinário é exercício normal da função policial-militar.'
    }
  },
  {
    id: 'base35_extra200_pmpe_005',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Responsabilidade Civil, Penal e Disciplinar (Art. 41)',
    question: 'Sobre a cumulação de responsabilidades do policial militar de Pernambuco prevista no Estatuto (Lei Estadual nº 6.783/1974, Art. 41 e seguintes), caso um militar cometa uma falta grave que configure simultaneamente crime comum e transgressão disciplinar, qual é a regra legal aplicável?',
    options: [
      'A punição disciplinar administrativa impede automaticamente a instauração de ação penal pela Justiça.',
      'O policial militar não responde civilmente por danos causados a terceiros em nenhuma hipótese.',
      'A absolvição penal por insuficiência de provas impede sempre a aplicação de sanção disciplinar pelo resíduo administrativo.',
      'A sanção disciplinar aplicada pelo Comandante absorve e extingue o crime militar ou comum.',
      'As responsabilidades administrativa (disciplinar), civil e penal são independentes entre si e podem ser cumuladas, sendo que, no concurso de crime militar e transgressão disciplinar, será aplicada somente a pena relativa ao crime (nos termos do Estatuto/Código Disciplinar).'
    ],
    correctIndex: 4,
    explanation: 'Pela sistemática do Estatuto PMPE (Art. 41, § 2º) e do Código Disciplinar de PE (Lei Estadual nº 11.817/2000, Art. 14): as esferas penal, civil e administrativa são independentes em regra, mas atenção à famosa regra militar da Lei 6.783/74 (Art. 41, § 2º): "No concurso de CRIME MILITAR e de transgressão disciplinar, será aplicada SOMENTE a pena relativa ao crime" (absorção no concurso específico de crime militar + transgressão pelo mesmo fato)!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 41, §§ 1º e 2º',
    hint: 'Esferas civil, penal e disciplinar são independentes — mas no concurso entre CRIME MILITAR e transgressão pelo mesmo fato, o Art. 41 § 2º manda aplicar SOMENTE a pena relativa ao crime!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 41 § 2º Estatuto PMPE: Concurso de CRIME MILITAR + Transgressão Disciplinar = aplica-se SOMENTE a pena relativa ao crime!',
    analiseAlternativas: {
      A: 'Incorreta. A esfera disciplinar não impede a persecução penal na Justiça.',
      B: 'Incorreta. Há responsabilidade civil regressiva em caso de dolo ou culpa (Art. 37, § 6º, CF).',
      C: 'Incorreta. Somente a absolvição penal por negativa de autoria ou inexistência do fato vincula e afasta a esfera disciplinar (não a insuficiência de provas).',
      D: 'Incorreta. Punição disciplinar nunca extingue crime.',
      E: 'Correta. Reproduz com exatidão a independência das esferas e a regra específica do Art. 41, § 2º, da Lei nº 6.783/1974.'
    },
    porqueErrou: {
      0: 'Sanção administrativa jamais impede o processo penal.',
      1: 'O militar responde civilmente (ação regressiva do Estado ou reparação direta) quando age com dolo ou culpa.',
      2: 'Absolvição por falta de provas NÃO impede punição disciplinar pelo resíduo administrativo (Súmula 18 STF).',
      3: 'A sanção disciplinar jamais absorve ou apaga um crime.'
    }
  },
  {
    id: 'base35_extra200_pmpe_006',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Direitos e Prerrogativas (Estabilidade da Praça — Art. 49)',
    question: 'Nos termos do art. 49, inciso IV, alínea "a", da Lei Estadual nº 6.783/1974 (Estatuto da PMPE), a partir de quantos anos de tempo de efetivo serviço a PRAÇA (Soldado/Cabo/Sargento/Subtenente) adquire a estabilidade na Polícia Militar de Pernambuco?',
    options: [
      '10 (dez) anos ou mais de tempo de efetivo serviço.',
      '3 (três) anos de efetivo exercício, idêntico ao servidor público civil estatutário.',
      '2 (dois) anos contados da matrícula no Curso de Formação de Soldados.',
      '5 (cinco) anos de efetivo serviço na mesma companhia.',
      '15 (quinze) anos de efetivo serviço, somente após promoção a 3º Sargento.'
    ],
    correctIndex: 0,
    explanation: 'Pegadinha clássica entre Direito Administrativo Civil e Estatuto Militar! Enquanto o servidor civil adquire estabilidade em 3 anos (Art. 41 CF), no Estatuto dos Policiais Militares de Pernambuco (Art. 49, IV, "a", da Lei nº 6.783/1974), a PRAÇA só adquire estabilidade com 10 (DEZ) ANOS OU MAIS de tempo de efetivo serviço! (Já o Oficial goza da garantia de patente desde a nomeação).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 49, inciso IV, alínea "a"',
    hint: 'Civil = 3 anos; Praça Militar PMPE = 10 ANOS de efetivo serviço!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Estabilidade da PRAÇA na PMPE (Art. 49, IV, "a") = 10 ANOS ou mais de efetivo serviço (NÃO confunda com os 3 anos do servidor civil)!',
    analiseAlternativas: {
      A: 'Correta. Redação expressa do Art. 49, IV, "a", da Lei Estadual nº 6.783/1974 (10 anos ou mais).',
      B: 'Incorreta. 3 anos é a regra do servidor civil do Art. 41 da CF/88, não da praça militar.',
      C: 'Incorreta. 2 anos não confere estabilidade no Estatuto PMPE.',
      D: 'Incorreta. O estatuto exige 10 anos de efetivo serviço, não 5 anos.',
      E: 'Incorreta. Não exige 15 anos nem promoção prévia a Sargento.'
    },
    porqueErrou: {
      1: 'Pegadinha mortal da AOCP! 3 anos é para servidor público CIVIL; para PRAÇA da PMPE são 10 ANOS de efetivo serviço!',
      2: 'Não existe estabilidade de praça em 2 anos na Lei 6.783/74.',
      3: 'O prazo estatutário de estabilidade da praça é de 10 anos ou mais.',
      4: 'A estabilidade da praça independe de alcançar a graduação de Sargento — exige 10 anos ou mais de efetivo serviço.'
    }
  },
  {
    id: 'base35_extra200_pmpe_007',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Policial Militar Candidato a Cargo Eletivo (Art. 51 / CF Art. 14 § 8º)',
    question: 'Um Cabo da PMPE com 12 (doze) anos de efetivo serviço decide concorrer ao cargo de Vereador em seu município e tem sua candidatura registrada pela Justiça Eleitoral. De acordo com a Constituição Federal (art. 14, § 8º) e o Estatuto da PMPE (Lei nº 6.783/1974), qual será a sua situação funcional durante a campanha e caso seja eleito?',
    options: [
      'Como possui mais de 10 anos de serviço, deverá ser demitido a bem da disciplina assim que registrar a candidatura.',
      'Será AGREGADO pela autoridade superior durante a campanha e, se eleito, passará AUTOMATICAMENTE, no ato da diplomação, para a inatividade (reserva remunerada).',
      'Por possuir mais de 10 anos de serviço, deverá pedir afastamento definitivo (licenciamento ex officio) antes das eleições, sem direito a retorno caso perca.',
      'Poderá acumular o exercício ativo do cargo de Vereador com o policiamento ostensivo fardado em tempo integral.',
      'O policial militar estadual é absolutamente inelegível enquanto estiver na ativa, qualquer que seja seu tempo de serviço.'
    ],
    correctIndex: 1,
    explanation: 'Regra de ouro em Constitucional + Estatuto PMPE (Art. 14, § 8º, CF/88 e Art. 51 da Lei 6.783/74): Militar alistável é elegível nas seguintes condições: (I) se contar MENOS de 10 anos de serviço → deverá afastar-se definitivamente da atividade (demissão/licenciamento); (II) se contar MAIS de 10 anos de serviço → será AGREGADO pela autoridade superior e, se eleito, passará AUTOMATICAMENTE, no ato da DIPLOMAÇÃO, para a inatividade!',
    fundamentacaoLegal: 'CF/88 Art. 14, § 8º, incisos I e II • Lei Estadual nº 6.783/1974, Art. 51',
    hint: '< 10 anos = afasta-se definitivamente; > 10 anos = AGREGADO na campanha + INATIVIDADE automática na DIPLOMAÇÃO!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Militar Candidato: <10 anos = sai da PM (definitivo) | >10 anos = AGREGADO → se eleito, INATIVIDADE na DIPLOMAÇÃO (não na posse)!',
    analiseAlternativas: {
      A: 'Incorreta. Concorrer a cargo eletivo é direito constitucional e não constitui infração disciplinar.',
      B: 'Correta. Regra exata do Art. 14, § 8º, II, da CF/88 e Art. 51 do Estatuto PMPE (atenção: no ato da DIPLOMAÇÃO!).',
      C: 'Incorreta. O afastamento definitivo ocorre apenas para quem tem MENOS de 10 anos de serviço.',
      D: 'Incorreta. Se eleito, o militar passa automaticamente para a inatividade no ato da diplomação.',
      E: 'Incorreta. O militar alistável é elegível atendidas as condições do art. 14, § 8º, da CF/88.'
    },
    porqueErrou: {
      0: 'Candidatar-se não gera punição disciplinar alguma.',
      2: 'Afastar-se definitivamente é regra para quem tem MENOS de 10 anos; com 12 anos, o Cabo é AGREGADO.',
      3: 'Militar eleito não acumula mandato eletivo com serviço ativo na PM — vai para a inatividade na diplomação.',
      4: 'Apenas conscritos durante o serviço militar obrigatório são inalistáveis/inelegíveis; PMs de carreira são elegíveis.'
    }
  },
  {
    id: 'base35_extra200_pmpe_008',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Férias Anuais e Hipóteses de Interrupção/Afastamento (Art. 61)',
    question: 'Conforme o art. 61 da Lei Estadual nº 6.783/1974, as férias dos policiais militares de Pernambuco são afastamentos totais do serviço concedidos anualmente por 30 dias. Em quais situações excepcionais o policial militar poderá ter suas férias interrompidas ou deixar de gozá-las na época prevista?',
    options: [
      'Apenas por conveniência particular do próprio policial militar.',
      'Em nenhuma hipótese, sendo as férias militares absolutamente ininterruptíveis mesmo em estado de guerra.',
      'Somente nos casos de interesse da segurança nacional, de manutenção da ordem, de extrema necessidade do serviço ou de transferência para a inatividade (e ainda para cumprimento de punição grave/baixa a hospital, nos termos estatutários).',
      'Sempre que houver falta de efetivo em festas particulares de clubes privados.',
      'Exclusivamente mediante decisão judicial do Tribunal de Justiça de Pernambuco.'
    ],
    correctIndex: 2,
    explanation: 'O Art. 61, § 4º, da Lei Estadual nº 6.783/1974 prevê expressamente que somente em casos de interesse da segurança nacional, de manutenção da ordem, de extrema necessidade do serviço ou de transferência para a inatividade, os policiais militares terão interrompido ou deixarão de gozar, na época prevista, o período de férias a que tiverem direito (registrando-se nos assentamentos o saldo remanescente).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 61, §§ 1º a 4º',
    hint: 'Segurança nacional, manutenção da ordem, extrema necessidade do serviço ou transferência para a inatividade!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Interrupção de Férias PMPE (Art. 61 § 4º): Segurança Nacional | Manutenção da Ordem | Extrema Necessidade do Serviço | Transferência p/ Inatividade!',
    analiseAlternativas: {
      A: 'Incorreta. A interrupção/adiamento das férias obedece ao interesse público militar previsto no § 4º do art. 61.',
      B: 'Incorreta. O Estatuto elenca expressamente hipóteses excepcionais de interrupção das férias.',
      C: 'Correta. Reproduz fielmente as hipóteses do Art. 61, § 4º, da Lei nº 6.783/1974.',
      D: 'Incorreta. Eventos privados não justificam interrupção de férias regulamentares.',
      E: 'Incorreta. Trata-se de ato administrativo da autoridade militar competente, não judicial.'
    },
    porqueErrou: {
      0: 'As férias militares só são interrompidas por razões excepcionais de interesse do serviço/ordem/segurança.',
      1: 'Férias podem sim ser interrompidas nas hipóteses taxativas do Art. 61, § 4º.',
      3: 'A PMPE não interrompe férias de militares para festas particulares.',
      4: 'A interrupção é ato administrativo da autoridade militar, sem depender de decisão judicial.'
    }
  },
  {
    id: 'base35_extra200_pmpe_009',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Agregação por LTSP e Exercício de Cargo Civil Temporário (Art. 75)',
    question: 'Segundo o art. 75 da Lei Estadual nº 6.783/1974, a agregação é a situação na qual o policial militar da ativa deixa de ocupar vaga na escala hierárquica de seu quadro, nela permanecendo sem número. Entre as hipóteses legais de agregação, o policial militar será agregado quando:',
    options: [
      'Afastar-se em licença para tratamento de saúde própria (LTSP) por apenas 15 dias.',
      'Gozar licença-núpcias de 8 dias ou licença-luto de 8 dias.',
      'For promovido por merecimento ao posto ou graduação imediatamente superior.',
      'Ultrapassar 1 (um) ano contínuo em licença para tratamento de saúde própria (LTSP) ou passar à disposição de órgão civil temporário não eletivo da administração pública (ou após ultrapassar 6 meses em licença para tratar de interesse particular / saúde de pessoa da família).',
      'Receber punição disciplinar de advertência escrita.'
    ],
    correctIndex: 3,
    explanation: 'Pelo Art. 75 da Lei Estadual nº 6.783/1974, ocorre agregação (militar fica sem número no quadro) entre outras hipóteses quando: ultrapassar 1 ANO contínuo em LTSP (saúde própria); ultrapassar 6 MESES contínuos em LTIP (interesse particular) ou LTSPF (saúde de pessoa da família); for nomeado para cargo/emprego público civil temporário não eletivo; candidatar-se a cargo eletivo com +10 anos; for considerado desertor ou extraviado; ou aguardar transferência para a inatividade.',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 75, incisos I a III',
    hint: 'Prazos de agregação no Art. 75: LTSP (saúde própria) > 1 ANO contínuo | LTIP / LTSPF > 6 MESES contínuos!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Agregação (Art. 75 — "sem número no quadro"): LTSP > 1 ano | LTIP ou LTSPF > 6 meses | Cargo civil temporário | Candidato >10a!',
    analiseAlternativas: {
      A: 'Incorreta. 15 dias de LTSP não geram agregação — exige ultrapassar 1 ano contínuo.',
      B: 'Incorreta. Afastamentos curtos do art. 62 (núpcias/luto) jamais geram agregação.',
      C: 'Incorreta. Promoção regular ocupa vaga no novo grau hierárquico (só fica excedente se promovido indevidamente ou em ressarcimento sem vaga).',
      D: 'Correta. Sintetiza com rigor os prazos e hipóteses de agregação do Art. 75 do Estatuto.',
      E: 'Incorreta. Advertência é a sanção disciplinar mais branda e não gera agregação.'
    },
    porqueErrou: {
      0: 'A agregação por LTSP só ocorre após ultrapassar 1 ANO contínuo de licença.',
      1: 'Núpcias e luto (8 dias) são afastamentos temporários que mantêm o militar numerado no quadro.',
      2: 'Promoção regular não agrega o militar.',
      4: 'Advertência disciplinar não retira o militar da escala hierárquica.'
    }
  },
  {
    id: 'base35_extra200_pmpe_010',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Ausente vs Desertor vs Desaparecido vs Extraviado (Arts. 80 a 84)',
    question: 'O Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974, Arts. 80 a 84) define quatro situações distintas de afastamento irregular ou por calamidade/operação. Assinale a alternativa que associa CORRETAMENTE o prazo legal a cada instituto:',
    options: [
      'Ausente: mais de 8 dias sem licença; Desertor: mais de 24 horas sem licença.',
      'Desaparecido: após 30 dias sem notícias; Extraviado: após 24 horas sem notícias.',
      'Ausente: mais de 48 horas; Extraviado: mais de 15 dias.',
      'Desaparecido e Extraviado são expressões perfeitamente sinônimas sem prazo legal distinto.',
      'Ausente: mais de 24 horas consecutivas sem autorização; Desertor: ausente por prazo superior ao previsto no CPM (mais de 8 dias); Desaparecido: quando em operação/calamidade tem paradeiro ignorado por mais de 8 dias; Extraviado: o desaparecido que assim permanecer por mais de 30 dias.'
    ],
    correctIndex: 4,
    explanation: 'Tabela campeã de prova na PMPE (Arts. 80 a 84 da Lei 6.783/74): (1) AUSENTE = mais de 24 horas consecutivas sem autorização; (2) DESERTOR = configura crime militar no CPM após mais de 8 dias de ausência (Art. 187 CPM); (3) DESAPARECIDO = paradeiro ignorado em operação/calamidade por mais de 8 dias; (4) EXTRAVIADO = o desaparecido cujo paradeiro continue ignorado por mais de 30 dias!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Arts. 80, 81, 82, 83 e 84 • CPM Art. 187',
    hint: 'Decore a escada dos 4 prazos: Ausente (>24h) → Desertor (>8d) | Desaparecido (>8d) → Extraviado (>30d)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Escada Estatuto PMPE: Ausente > 24h | Desertor > 8 dias | Desaparecido > 8 dias | Extraviado > 30 dias!',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu os prazos de Ausente (>24h) e Desertor (>8 dias).',
      B: 'Incorreta. Inverteu e distorceu os prazos de Desaparecido (>8 dias) e Extraviado (>30 dias).',
      C: 'Incorreta. Ausente é >24h (não 48h) e Extraviado é >30 dias (não 15 dias).',
      D: 'Incorreta. O Estatuto diferencia claramente Desaparecido (>8 dias) de Extraviado (>30 dias).',
      E: 'Correta. Todos os quatro institutos com seus prazos legais exatos.'
    },
    porqueErrou: {
      0: 'Ausente é > 24 horas; Desertor é > 8 dias (Art. 187 CPM).',
      1: 'Primeiro é Desaparecido (> 8 dias); depois de > 30 dias passa a ser considerado Extraviado.',
      2: 'Os prazos corretos são > 24h (Ausente) e > 30 dias (Extraviado).',
      3: 'O Extraviado é a evolução do Desaparecido após ultrapassar 30 dias sem notícias.'
    }
  },
  {
    id: 'base35_extra200_pmpe_011',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Reversão e Excedente (Arts. 77 e 78)',
    question: 'Cessado o motivo que determinou a agregação de um policial militar da ativa da PMPE, qual é o nome técnico do ato pelo qual o militar retorna ao respectivo quadro/escala hierárquica, e como se denomina a situação transitória caso ele retorne mas não haja vaga aberta no seu posto ou graduação?',
    options: [
      'Reversão e Excedente, respectivamente.',
      'Reforma e Agregado, respectivamente.',
      'Demissão e Licenciado, respectivamente.',
      'Readaptação e Desertor, respectivamente.',
      'Exclusão e Inativo, respectivamente.'
    ],
    correctIndex: 0,
    explanation: 'Nos termos dos Arts. 77 e 78 da Lei Estadual nº 6.783/1974: REVERSÃO é o ato pelo qual o policial militar agregado retorna ao respectivo quadro tão logo cesse o motivo que determinou a sua agregação; e EXCEDENTE é a situação transitória a que passa automaticamente o militar que, entre outras hipóteses, aguarda a colocação a que faz jus na escala hierárquica após haver sido transferido de quadro ou revertido sem vaga aberta (sendo considerado em efetivo serviço para todos os efeitos!).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Arts. 77, 78 e 79',
    hint: 'Sai do quadro = Agregação | Volta pro quadro = REVERSÃO | Voltou mas não tem vaga ainda = EXCEDENTE!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Fluxo Estatuto PMPE: Agregado (sem número) → cessou motivo = REVERSÃO → sem vaga no quadro = EXCEDENTE (conta serviço normal)!',
    analiseAlternativas: {
      A: 'Correta. Reversão (Art. 77) e Excedente (Art. 78).',
      B: 'Incorreta. Reforma é passagem definitiva à inatividade (sem retorno à ativa).',
      C: 'Incorreta. Demissão e licenciamento desligam o militar do serviço ativo.',
      D: 'Incorreta. Desertor refere-se a crime militar de ausência prolongada.',
      E: 'Incorreta. Exclusão retira o militar do serviço ativo.'
    },
    porqueErrou: {
      1: 'Reforma é inatividade definitiva; retorno da agregação ao quadro chama-se REVERSÃO.',
      2: 'Demissão e licenciamento são formas de exclusão/desligamento da ativa.',
      3: 'Readaptação não é o termo do Art. 77 do Estatuto PMPE (o termo legal é Reversão).',
      4: 'Exclusão desliga do serviço ativo, o oposto do retorno da agregação.'
    }
  },
  {
    id: 'base35_extra200_pmpe_012',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Reforma vs Reserva Remunerada (Diferença Essencial)',
    question: 'No Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974), qual é a principal diferença jurídica entre o policial militar da Reserva Remunerada e o policial militar Reformado?',
    options: [
      'O militar da Reserva Remunerada deixa de receber remuneração estadual, enquanto o Reformado continua recebendo proventos.',
      'O militar da Reserva Remunerada permanece sujeito à convocação/designação para o serviço ativo em situações previstas em lei, enquanto o Reformado fica definitivamente dispensado da prestação de serviço na ativa (sem retorno ao serviço ativo).',
      'O militar Reformado pode ser convocado livremente para patrulhamento ostensivo noturno a qualquer tempo.',
      'A Reserva Remunerada aplica-se apenas a Oficiais e a Reforma aplica-se apenas a Praças.',
      'O militar da Reserva Remunerada perde definitivamente o direito ao uso de seu título hierárquico.'
    ],
    correctIndex: 1,
    explanation: 'Ambos (Reserva Remunerada e Reformado) pertencem à INATIVIDADE e percebem remuneração/proventos do Estado. A diferença essencial (Art. 3º, § 1º, "b", da Lei 6.783/74) é que o militar na Reserva Remunerada ainda pode ser convocado/designado para o serviço ativo nas hipóteses legais, enquanto o REFORMADO está definitivamente dispensado da prestação de serviço na ativa (por idade-limite de permanência na reserva, incapacidade definitiva ou reforma disciplinar/judicial)!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 3º (§ 1º, "b") e Arts. 95 a 106',
    hint: 'Reserva = "banco de reservas" (pode voltar a jogar/ser convocado); Reformado = "aposentado definitivo" (dispensado em definitivo da ativa)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Reserva Remunerada = inativo convocável | Reformado = inativo DEFINITIVO (não volta mais para a ativa)! Ambos recebem proventos!',
    analiseAlternativas: {
      A: 'Incorreta. O próprio nome "Reserva REMUNERADA" indica que o militar continua percebendo proventos.',
      B: 'Correta. Distinção clássica prevista no Art. 3º, § 1º, "b", da Lei Estadual nº 6.783/1974.',
      C: 'Incorreta. O Reformado é dispensado definitivamente da prestação de serviço na ativa.',
      D: 'Incorreta. Tanto Oficiais quanto Praças podem ir para a Reserva Remunerada e posteriormente para a Reforma.',
      E: 'Incorreta. O uso de títulos e designações hierárquicas é prerrogativa preservada na inatividade.'
    },
    porqueErrou: {
      0: 'Tanto o militar da Reserva Remunerada quanto o Reformado percebem remuneração na inatividade.',
      2: 'Quem pode ser convocado é o militar da RESERVA REMUNERADA, não o Reformado.',
      3: 'Tanto Oficiais quanto Praças passam pela Reserva Remunerada e pela Reforma.',
      4: 'Militares da reserva mantêm suas prerrogativas de posto/graduação (ex.: "Major PM RR").'
    }
  },
  {
    id: 'base35_extra200_pmpe_013',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Demissão vs Licenciamento vs Exclusão a Bem da Disciplina',
    question: 'No Estatuto da PMPE (Lei Estadual nº 6.783/1974), as formas de desligamento definitivo do serviço ativo possuem destinatários específicos conforme o círculo hierárquico. Assinale a correspondência CORRETA:',
    options: [
      'A Demissão aplica-se exclusivamente às Praças sem estabilidade, e o Licenciamento aplica-se exclusivamente aos Oficiais.',
      'A Exclusão a Bem da Disciplina aplica-se aos Oficiais Superiores mediante simples portaria de Capitão.',
      'A Demissão aplica-se EXCLUSIVAMENTE aos Oficiais; o Licenciamento aplica-se apenas às Praças; e a Exclusão a Bem da Disciplina aplica-se ex officio ao Aspirante-a-Oficial PM ou às Praças com estabilidade assegurada (nos termos legais).',
      'O Licenciamento a pedido só pode ser concedido a Oficiais com mais de 25 anos de serviço.',
      'A perda do posto e da patente do Oficial da PMPE pode ser decretada diretamente pelo Comandante-Geral por ato administrativo unilateral.'
    ],
    correctIndex: 2,
    explanation: 'Divisão terminológica cirúrgica da Lei nº 6.783/1974 (Arts. 107 a 121) + CF/88 Art. 142, § 3º, VI: (1) DEMISSÃO → exclusiva de OFICIAIS (a pedido ou ex officio); (2) LICENCIAMENTO → exclusivo de PRAÇAS (a pedido ou ex officio); (3) EXCLUSÃO A BEM DA DISCIPLINA → aplicada ex officio ao Aspirante-a-Oficial e às Praças com estabilidade assegurada; (4) Perda do posto/patente do Oficial → SOMENTE por decisão do Tribunal competente (TJPE, em Pernambuco)!',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Arts. 107, 114 e 118 • CF/88 Art. 42, § 1º c/c Art. 142, § 3º, VI',
    hint: 'Oficial = DEMISSÃO (e só perde patente no Tribunal!) | Praça = LICENCIAMENTO ou EXCLUSÃO A BEM DA DISCIPLINA!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'DEMISSÃO = Só OFICIAL | LICENCIAMENTO = Só PRAÇA | EXCLUSÃO A BEM DA DISCIPLINA = Aspirante e Praça Estável!',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu exatamente os destinatários de Demissão (Oficiais) e Licenciamento (Praças).',
      B: 'Incorreta. Oficiais não sofrem exclusão a bem da disciplina por portaria; perdem posto/patente apenas por decisão judicial do Tribunal competente.',
      C: 'Correta. Correspondência exata dos Arts. 107, 114 e 118 da Lei Estadual nº 6.783/1974.',
      D: 'Incorreta. Licenciamento aplica-se somente às Praças (Art. 114).',
      E: 'Incorreta. O Oficial só perde o posto e a patente se julgado indigno ou incompatível pelo Tribunal competente (TJPE).'
    },
    porqueErrou: {
      0: 'Não inverta! Na legislação militar, DEMISSÃO é exclusiva de OFICIAIS e LICENCIAMENTO é exclusivo de PRAÇAS!',
      1: 'Oficiais só perdem posto/patente por sentença/acórdão do Tribunal competente.',
      3: 'Licenciamento é instituto exclusivo das Praças (para Oficial o nome é Demissão).',
      4: 'Nenhum Comandante-Geral pode cassar administrativamente a patente de um Oficial — reserva de jurisdição do Tribunal (CF Art. 142, § 3º, VI).'
    }
  },
  {
    id: 'base35_extra200_pmpe_014',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar de PE (Lei Estadual nº 11.817/2000) • Classificação das Transgressões e Lei Federal nº 13.967/2019',
    question: 'Considerando o Código Disciplinar dos Militares do Estado de Pernambuco (Lei Estadual nº 11.817/2000) e a alteração superveniente da Lei Federal nº 13.967/2019 (que modificou o Decreto-Lei nº 667/1969), assinale a alternativa CORRETA sobre o regime de sanções disciplinares aplicável aos militares estaduais:',
    options: [
      'A Lei Federal nº 13.967/2019 ampliou para 60 dias o prazo máximo da pena disciplinar de prisão em cela fechada para policiais militares.',
      'As transgressões disciplinares na Lei Estadual nº 11.817/2000 classificam-se em apenas dois graus: simples e gravíssimas.',
      'A advertência disciplinar de Pernambuco consiste em recolhimento do militar ao quartel por até 72 horas.',
      'A Lei Estadual nº 11.817/2000 classifica as transgressões disciplinares segundo sua intensidade em LEVES, MÉDIAS e GRAVES; ademais, a Lei Federal nº 13.967/2019 vedou a aplicação de medida privativa ou restritiva de liberdade como sanção disciplinar administrativa nas Polícias Militares e Corpos de Bombeiros Militares.',
      'As normas do Código Disciplinar de Pernambuco aplicam-se somente aos militares da ativa, excluindo-se totalmente os militares da reserva remunerada.'
    ],
    correctIndex: 3,
    explanation: 'Pela Lei Estadual nº 11.817/2000 (CDME/PE): (1) Art. 16: as transgressões classificam-se em LEVES, MÉDIAS e GRAVES; (2) Art. 2º: o Código aplica-se aos militares da ATIVA, da RESERVA REMUNERADA e aos REFORMADOS (observadas exceções legais); (3) Pela Lei Federal nº 13.967/2019 (que alterou o art. 18 do DL 667/69), foram VEDADAS medidas privativas e restritivas de liberdade (prisão/detenção disciplinar administrativa) nos regulamentos disciplinares das PMs e CBMs!',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDME/PE), Arts. 2º e 16 • Lei Federal nº 13.967/2019 (DL 667/69, Art. 18, VII)',
    hint: 'Transgressões = Leves, Médias e Graves; e a Lei Federal 13.967/2019 EXTINGUIU a prisão disciplinar administrativa nas PMs!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Lei 11.817/00: Leves/Médias/Graves + vale p/ Ativa, Reserva e Reformados! Lei 13.967/19 = VEDOU prisão/detenção disciplinar administrativa!',
    analiseAlternativas: {
      A: 'Incorreta. A Lei Federal nº 13.967/2019 fez exatamente o oposto: VEDOU medida privativa/restritiva de liberdade como punição disciplinar.',
      B: 'Incorreta. Classificam-se em três graus: LEVES, MÉDIAS e GRAVES (Art. 16 da Lei 11.817/00).',
      C: 'Incorreta. Advertência é a forma mais branda de punição (admoestação formal), jamais recolhimento ao quartel.',
      D: 'Correta. Combina com exatidão o Art. 16 da Lei Estadual nº 11.817/2000 e o Art. 18, VII, do DL 667/69 (Lei nº 13.967/2019).',
      E: 'Incorreta. O Art. 2º do CDME/PE abrange militares da ativa, da reserva remunerada e reformados.'
    },
    porqueErrou: {
      0: 'A Lei Federal 13.967/2019 PROIBIU a prisão administrativa disciplinar nas PMs e CBMs.',
      1: 'As transgressões na Lei 11.817/2000 dividem-se em LEVES, MÉDIAS e GRAVES.',
      2: 'Advertência não priva liberdade — é mera admoestação formal.',
      4: 'O Código Disciplinar de PE também alcança militares da reserva remunerada e reformados (Art. 2º).'
    }
  },
  {
    id: 'base35_extra200_pmpe_015',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar de PE (Lei Estadual nº 11.817/2000) • Comportamento Militar (Art. 46)',
    question: 'No Código Disciplinar dos Militares de Pernambuco (Lei Estadual nº 11.817/2000, Art. 46), o comportamento militar das Praças espelha o seu procedimento civil e militar sob o ponto de vista disciplinar. Qual é a classificação oficial dos 5 (cinco) níveis de comportamento militar e em qual comportamento a Praça INGRESSA na Corporação?',
    options: [
      'Excelente, Muito Bom, Regular, Ruim e Péssimo — ingressando no Regular.',
      'Excepcional, Ótimo, Bom, Regular e Mau — ingressando no Ótimo.',
      'Ótimo, Bom, Suficiente, Insuficiente e Mau — ingressando no Excepcional.',
      'Excepcional, Bom, Médio, Fraco e Mau — ingressando no Médio.',
      'Excepcional, Ótimo, Bom, Insuficiente e Mau — ingressando a Praça no comportamento BOM.'
    ],
    correctIndex: 4,
    explanation: 'Pelo Art. 46 da Lei Estadual nº 11.817/2000, o comportamento militar das Praças é classificado em 5 níveis: EXCEPCIONAL, ÓTIMO, BOM, INSUFICIENTE e MAU. Ao ingressar na Corporação (praça), o militar é classificado inicialmente no comportamento BOM (Art. 47)!',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDME/PE), Arts. 46 e 47',
    hint: 'Mnemônico "E-O-B-I-M": Excepcional, Ótimo, BOM (onde entra!), Insuficiente e Mau!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Comportamento das Praças (CDME/PE Art. 46): E-O-B-I-M (Excepcional, Ótimo, BOM [ingresso!], Insuficiente, Mau)!',
    analiseAlternativas: {
      A: 'Incorreta. Não existem os graus "Regular", "Ruim" ou "Péssimo" no CDME/PE.',
      B: 'Incorreta. Não existe "Regular" (é Insuficiente), e o ingresso é no BOM, não no Ótimo.',
      C: 'Incorreta. O grau máximo é Excepcional e não existe "Suficiente".',
      D: 'Incorreta. Não existem os graus "Médio" ou "Fraco".',
      E: 'Correta. Excepcional, Ótimo, Bom, Insuficiente e Mau — com ingresso no comportamento BOM.'
    },
    porqueErrou: {
      0: 'Os 5 nomes oficiais do Art. 46 são: Excepcional, Ótimo, Bom, Insuficiente e Mau.',
      1: 'Não existe "Regular" na escala, e o recruta ingressa no comportamento BOM (Art. 47).',
      2: 'O grau mais alto é Excepcional, e o 4º grau chama-se Insuficiente.',
      3: 'Memorize a sigla E-O-B-I-M e que o ingresso ocorre exatamente no meio: BOM.'
    }
  },
  {
    id: 'base35_extra200_pmpe_016',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar de PE (Lei Estadual nº 11.817/2000) • Causas de Justificação (Art. 18)',
    question: 'Nos termos do art. 18 do Código Disciplinar dos Militares do Estado de Pernambuco (Lei Estadual nº 11.817/2000), NÃO haverá aplicação de punição disciplinar quando for reconhecida qualquer causa de justificação da transgressão. Assinale a alternativa que apresenta uma causa de justificação prevista na lei:',
    options: [
      'Ter sido a transgressão cometida na prática de ação meritória, no interesse do serviço ou da ordem pública, ou em legítima defesa própria ou de outrem, ou por motivo de força maior plenamente comprovado.',
      'Reincidência específica em transgressão da mesma natureza.',
      'Prática de transgressão em conluio de dois ou mais militares.',
      'Ter sido cometida a falta em presença de subordinado ou de tropa formada.',
      'Cometimento da falta sob efeito voluntário de bebida alcoólica fora de serviço.'
    ],
    correctIndex: 0,
    explanation: 'Pelo Art. 18 da Lei Estadual nº 11.817/2000, são CAUSAS DE JUSTIFICAÇÃO (afastam a punição!): I — motivo de força maior ou caso fortuito plenamente comprovado; II — benefício do serviço, da preservação da ordem pública ou do interesse público (ação meritória); III — legítima defesa própria ou de outrem; IV — obediência a ordem superior não manifestamente ilegal; V — uso imperativo de meios violentos para compelir subordinado a cumprir rigorosamente seu dever em caso de perigo/calamidade/manutenção da ordem. Já reincidência, conluio e presença de tropa são AGRAVANTES (Art. 20)!',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDME/PE), Arts. 18 e 20',
    hint: 'Ação meritória, legítima defesa e força maior JUSTIFICAM (isentam pena); reincidência, conluio e presença de tropa AGRAVAM!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'CDME/PE Art. 18 (Justificação = ZERO pena): Força maior/caso fortuito | Interesse do serviço/ação meritória | Legítima defesa | Ordem superior legal!',
    analiseAlternativas: {
      A: 'Correta. Elenca causas de justificação expressas do Art. 18 da Lei nº 11.817/2000.',
      B: 'Incorreta. Reincidência é circunstância AGRAVANTE (Art. 20).',
      C: 'Incorreta. Conluio de duas ou mais pessoas é circunstância AGRAVANTE (Art. 20).',
      D: 'Incorreta. Praticar falta em presença de subordinado ou de tropa é circunstância AGRAVANTE (Art. 20).',
      E: 'Incorreta. Embriaguez voluntária não constitui causa de justificação disciplinar.'
    },
    porqueErrou: {
      1: 'Reincidência agrava a punição (Art. 20), jamais a justifica.',
      2: 'Conluio entre militares é agravante expressa (Art. 20).',
      3: 'Cometer falta na frente de subordinados ou tropa formada é agravante (Art. 20).',
      4: 'Embriaguez voluntária não isenta o militar de responsabilidade disciplinar.'
    }
  },
  {
    id: 'base35_extra200_pmpe_017',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023) • Princípios, Garantias e Organização',
    question: 'Em dezembro de 2023 foi sancionada a Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares (Lei Federal nº 14.751/2023), tema altamente atual para o concurso da PMPE 2026. Segundo o texto expresso dessa Lei Federal, assinale a alternativa CORRETA:',
    options: [
      'A Lei nº 14.751/2023 extinguiu o regime jurídico militar estadual e transformou as Polícias Militares em guardas civis municipais.',
      'A Lei nº 14.751/2023 estabelece normas gerais de organização, efetivos, material bélico, garantias, convocação, mobilização, inatividades e pensões das PMs e CBMs, assegurando o exercício exclusivo dos cargos de comando por oficiais do Quadro de Oficiais Policiais Militares (QOPM/QOBM) da ativa da respectiva instituição.',
      'A Lei nº 14.751/2023 autorizou que qualquer civil sem concurso seja nomeado Comandante-Geral da Polícia Militar Estadual.',
      'A Lei nº 14.751/2023 retirou das Polícias Militares a condição de forças auxiliares e reserva do Exército.',
      'A Lei nº 14.751/2023 proibiu os Estados de exigirem curso superior para o ingresso nas carreiras policiais militares.'
    ],
    correctIndex: 1,
    explanation: 'A Lei Federal nº 14.751/2023 instituiu a Lei Orgânica Nacional das PMs e CBMs (Art. 22, XXI, CF/88), estabelecendo normas gerais sobre organização, competências, direitos, garantias e carreiras — entre elas a exigência de que o cargo de Comandante-Geral seja ocupado por Oficial da ativa do último posto (Coronel) do Quadro de Oficiais de Estado-Maior/Combatentes da própria corporação, reafirmando a condição de instituições permanentes, forças auxiliares e reserva do Exército.',
    fundamentacaoLegal: 'Lei Federal nº 14.751/2023 (Lei Orgânica Nacional das PMs e CBMs), Arts. 1º a 8º e 15',
    hint: 'Lei 14.751/2023 fortaleceu a institucionalidade militar estadual: normas gerais nacionais + Comandante-Geral = Coronel da ativa do quadro de oficiais da própria instituição!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Lei Orgânica Nacional PM/CBM (14.751/23): Normas gerais da União + Comandante-Geral = Coronel da ativa da própria PM + continua Força Auxiliar do Exército!',
    analiseAlternativas: {
      A: 'Incorreta. A lei reafirma o caráter militar permanente das PMs e CBMs.',
      B: 'Correta. Reflete os pilares normativos da Lei Federal nº 14.751/2023.',
      C: 'Incorreta. A lei exige justamente que o Comandante-Geral seja Oficial da ativa do último posto do quadro de oficiais da própria corporação.',
      D: 'Incorreta. Reafirma expressamente a condição constitucional de forças auxiliares e reserva do Exército.',
      E: 'Incorreta. A Lei 14.751/2023 inclusive prevê nível superior como diretriz nacional de ingresso (respeitadas regras de transição e leis estaduais).'
    },
    porqueErrou: {
      0: 'A Lei 14.751/2023 manteve e regulamentou as instituições militares estaduais (PMs e CBMs).',
      2: 'A lei veda civil no comando da PM — exige Oficial do último posto (Coronel) da ativa da própria corporação.',
      3: 'A condição de força auxiliar e reserva do Exército está na própria Constituição (Art. 144, § 6º) e reafirmada na Lei 14.751/23.',
      4: 'Pelo contrário, a Lei Orgânica prevê escolaridade de nível superior como padrão.'
    }
  },
  {
    id: 'base35_extra200_pmpe_018',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Complementar Estadual nº 108/2008 (atualizada pela LC nº 498/2022) • Requisitos de Ingresso na PMPE',
    question: 'Com base na Lei Complementar Estadual nº 108/2008 de Pernambuco (com as alterações promovidas pela Lei Complementar Estadual nº 498/2022, aplicadas ao concurso de Soldado PMPE), qual é a faixa etária e o requisito de habilitação veicular exigidos para o ingresso no cargo de Praça (Soldado PMPE)?',
    options: [
      'Idade mínima de 21 anos e máxima de 28 anos, dispensada CNH.',
      'Idade mínima de 18 anos e máxima de 25 anos, exigindo obrigatoriamente CNH categoria "D".',
      'Idade mínima de 18 anos e máxima de 30 anos (na data de inscrição no concurso, nos termos da LC 498/2022), além de Carteira Nacional de Habilitação (CNH) no mínimo categoria "B".',
      'Idade mínima de 16 anos e máxima de 45 anos, sem limite de altura ou CNH.',
      'Idade mínima de 18 anos e máxima de 35 anos exclusivamente para Soldado combatente, exigindo CNH categoria "A" apenas.'
    ],
    correctIndex: 2,
    explanation: 'A Lei Complementar Estadual nº 498/2022 atualizou a LC nº 108/2008 elevando a idade máxima de ingresso para Praça (Soldado) e Oficial (QOPM) de 28 para 30 ANOS (aferida na data de inscrição no concurso, sendo mínimo de 18 anos na data de matrícula/inclusão), mantendo escolaridade mínima de Ensino Médio completo para Soldado (conforme edital vigente em PE), altura mínima (1,65m masculino / 1,60m feminino) e CNH no mínimo categoria "B"!',
    fundamentacaoLegal: 'Lei Complementar Estadual nº 108/2008 (alterada pela LC Estadual nº 498/2022)',
    hint: 'LC 498/2022 aumentou a idade máxima da PMPE de 28 para 30 anos! E a CNH mínima exigida é categoria "B" (carro)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Ingresso Soldado PMPE (LC 108/08 + LC 498/22): 18 a 30 anos | Altura 1,65m (H) / 1,60m (M) | CNH mín. "B"!',
    analiseAlternativas: {
      A: 'Incorreta. A LC 498/2022 alterou o limite máximo de 28 para 30 anos, e CNH categoria "B" é obrigatória.',
      B: 'Incorreta. Nem o teto é 25 anos nem se exige categoria "D".',
      C: 'Correta. Retrata exatamente os requisitos atualizados da LC 108/2008 com a reforma da LC 498/2022.',
      D: 'Incorreta. Não há ingresso aos 16 anos nem teto de 45 anos para Soldado PMPE.',
      E: 'Incorreta. O limite máximo para Soldado/QOPM na LC 498/22 é 30 anos (não 35) e a CNH mínima é "B" (não apenas "A").'
    },
    porqueErrou: {
      0: 'Lembre-se da atualização da LC 498/2022: a idade máxima subiu de 28 para 30 anos, e CNH "B" é obrigatória!',
      1: 'O limite máximo é 30 anos e a CNH mínima exigida é categoria "B".',
      3: 'A LC 108/2008 exige mínimo 18 anos, máximo 30 anos, altura mínima e CNH "B".',
      4: '35 anos não é o limite de Soldado PMPE (é 30 anos), e a CNH exigida é no mínimo categoria "B".'
    }
  },
  {
    id: 'base35_extra200_pmpe_019',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Constituição do Estado de Pernambuco (Arts. 100 a 105) • Segurança Pública Estadual',
    question: 'Conforme o Capítulo da Segurança Pública da Constituição do Estado de Pernambuco (Arts. 100 a 105), os órgãos estaduais incumbidos da segurança pública em Pernambuco são a Polícia Civil, a Polícia Militar e o Corpo de Bombeiros Militar, subordinados diretamente:',
    options: [
      'À Assembleia Legislativa do Estado de Pernambuco (ALEPE).',
      'Ao Tribunal de Justiça de Pernambuco (TJPE).',
      'Ao Ministério Público de Pernambuco (MPPE).',
      'Ao Governador do Estado de Pernambuco, cabendo à Polícia Militar o policiamento ostensivo e a preservação da ordem pública, e ao Corpo de Bombeiros Militar, além das atribuições legais, a execução de atividades de defesa civil.',
      'Ao Comando Militar do Nordeste (Exército Brasileiro) em tempo de paz ordinário.'
    ],
    correctIndex: 3,
    explanation: 'Nos termos dos Arts. 100 a 105 da Constituição do Estado de Pernambuco (alinhados ao Art. 144, § 6º, da CF/88), a Polícia Civil, a Polícia Militar e o Corpo de Bombeiros Militar subordinam-se ao GOVERNADOR DO ESTADO. À PMPE compete a polícia ostensiva e a preservação da ordem pública; ao CBMPE, além das atribuições definidas em lei, a execução de atividades de defesa civil.',
    fundamentacaoLegal: 'Constituição do Estado de Pernambuco, Arts. 100 a 105 • CF/88 Art. 144, §§ 5º e 6º',
    hint: 'Subordinação direta das polícias estaduais em tempo de paz = GOVERNADOR DO ESTADO!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'CE/PE (Arts. 100–105): PC + PMPE + CBMPE = subordinados ao GOVERNADOR! PMPE = ostensiva/ordem pública | CBMPE = defesa civil!',
    analiseAlternativas: {
      A: 'Incorreta. A ALEPE é Poder Legislativo; as forças de segurança pertencem ao Poder Executivo.',
      B: 'Incorreta. O TJPE pertence ao Poder Judiciário.',
      C: 'Incorreta. O MPPE exerce controle externo da atividade policial, mas não tem subordinação hierárquica administrativa sobre a PMPE.',
      D: 'Correta. Reproduz com exatidão a subordinação e as competências previstas na CE/PE e na CF/88.',
      E: 'Incorreta. Em tempo de paz, a subordinação é ao Governador do Estado (e não ao Comando Militar do Nordeste).'
    },
    porqueErrou: {
      0: 'ALEPE é o Poder Legislativo estadual — não comanda a PMPE.',
      1: 'TJPE é o Poder Judiciário estadual.',
      2: 'O Ministério Público faz o controle externo da atividade policial, mas a PMPE subordina-se ao Governador.',
      4: 'Mesmo sendo reserva do Exército, a subordinação operacional e administrativa da PMPE é ao Governador do Estado.'
    }
  },
  {
    id: 'base35_extra200_pmpe_020',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Conselho de Justificação vs Conselho de Disciplina (Art. 47)',
    question: 'Segundo o art. 47 do Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974), um Oficial presumivelmente incapaz de permanecer como policial militar da ativa e uma Praça com estabilidade assegurada na mesma situação serão submetidos, respectivamente, a:',
    options: [
      'Conselho de Disciplina e Conselho de Justificação.',
      'Inquérito Civil Público e Sindicância Sumária Municipal.',
      'Conselho de Sentença do Júri e Processo Administrativo Civil.',
      'Apenas advertência verbal do Comandante de Companhia em ambos os casos.',
      'Conselho de Justificação (para o Oficial) e Conselho de Disciplina (para o Aspirante-a-Oficial e a Praça com estabilidade assegurada).'
    ],
    correctIndex: 4,
    explanation: 'Clássico absoluto de concursos militares! Art. 47 da Lei Estadual nº 6.783/1974: (1) CONSELHO DE JUSTIFICAÇÃO → destina-se a julgar a incapacidade de OFICIAIS permanecerem na ativa/inatividade (decisão final sobre perda do posto/patente cabe ao TJPE!); (2) CONSELHO DE DISCIPLINA → destina-se ao ASPIRANTE-A-OFICIAL e às PRAÇAS COM ESTABILIDADE ASSEGURADA (para praça sem estabilidade, basta processo administrativo disciplinar sumário de licenciamento).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 47 e §§ • Lei Estadual nº 11.929/2001',
    hint: 'Mnemônico infalível: "O-J" (Oficial → Justificação) | "P-D" (Praça estável e Aspirante → Disciplina)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'OJ / PD: OFICIAL → Conselho de JUSTIFICAÇÃO | PRAÇA ESTÁVEL (e Aspirante) → Conselho de DISCIPLINA!',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu exatamente os dois conselhos.',
      B: 'Incorreta. Não são procedimentos da legislação militar estadual.',
      C: 'Incorreta. Tribunal do Júri julga crimes dolosos contra a vida, não capacidade ético-disciplinar na ativa.',
      D: 'Incorreta. Incapacidade de permanência exige processo regular em Conselho específico com ampla defesa.',
      E: 'Correta. Conselho de Justificação (Oficial) e Conselho de Disciplina (Aspirante e Praça estável).'
    },
    porqueErrou: {
      0: 'Pegadinha de inversão! Oficial = Conselho de JUSTIFICAÇÃO; Praça estável e Aspirante = Conselho de DISCIPLINA.',
      1: 'Os conselhos militares chamam-se Conselho de Justificação e Conselho de Disciplina.',
      2: 'Conselho de Sentença é do Tribunal do Júri penal comum.',
      3: 'Perda de cargo/patente jamais ocorre por simples advertência verbal.'
    }
  },
  {
    id: 'base35_extra200_pmpe_021',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Afastamentos Temporários do Serviço (Art. 62 — Núpcias, Luto, Instalação e Trânsito)',
    question: 'Conforme o art. 62 do Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974), o policial militar tem direito a afastamentos totais do serviço, obedecidas as disposições legais, nos casos de núpcias, luto, instalação e trânsito. Quais são os prazos MÁXIMOS previstos nesse dispositivo, respectivamente, para Núpcias, Luto, Instalação e Trânsito?',
    options: [
      'Núpcias: 8 dias; Luto: 8 dias; Instalação: até 10 dias; Trânsito: até 30 dias.',
      'Núpcias: 5 dias; Luto: 3 dias; Instalação: 15 dias; Trânsito: 15 dias.',
      'Núpcias: 10 dias; Luto: 10 dias; Instalação: 30 dias; Trânsito: 10 dias.',
      'Núpcias: 15 dias; Luto: 8 dias; Instalação: 5 dias; Trânsito: 60 dias.',
      'Núpcias: 8 dias; Luto: 5 dias; Instalação: 8 dias; Trânsito: 20 dias.'
    ],
    correctIndex: 0,
    explanation: 'Tabela literal do Art. 62 da Lei Estadual nº 6.783/1974 (cobrados insistentemente pela AOCP): I — Núpcias = 8 dias; II — Luto = 8 dias; III — Instalação = até 10 dias; IV — Trânsito = até 30 dias.',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 62, incisos I a IV',
    hint: 'Sequência numérica fácil de decorar: 8 — 8 — 10 — 30 (Núpcias 8, Luto 8, Instalação até 10, Trânsito até 30)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 62 Estatuto PMPE ("NU-LU-IN-TRA"): Núpcias 8 | Luto 8 | Instalação até 10 | Trânsito até 30!',
    analiseAlternativas: {
      A: 'Correta. Exatamente 8 dias (Núpcias), 8 dias (Luto), até 10 dias (Instalação) e até 30 dias (Trânsito).',
      B: 'Incorreta. Errou todos os quatro prazos do Art. 62.',
      C: 'Incorreta. Inverteu Instalação (10) com Trânsito (30) e errou Núpcias/Luto (8).',
      D: 'Incorreta. Núpcias são 8 dias (não 15) e Trânsito até 30 dias (não 60).',
      E: 'Incorreta. Luto são 8 dias, Instalação até 10 e Trânsito até 30.'
    },
    porqueErrou: {
      1: 'Grave a sequência 8-8-10-30 do Art. 62 da Lei 6.783/74!',
      2: 'Não troque Instalação (até 10 dias) com Trânsito (até 30 dias)!',
      3: 'Trânsito é de até 30 dias e Núpcias são 8 dias.',
      4: 'Luto também são 8 dias (igual a Núpcias), Instalação até 10 e Trânsito até 30.'
    }
  },
  {
    id: 'base35_extra200_pmpe_022',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Proibição de Comércio e Manifestações Coletivas (Arts. 28 e 44)',
    question: 'De acordo com o Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974, Art. 28 e Art. 44), acerca do exercício de atividade comercial pelo policial militar da ativa e de manifestações coletivas, assinale a alternativa CORRETA:',
    options: [
      'O policial militar da ativa pode exercer livremente o cargo de gerente ou sócio-administrador de empresa comercial privada, desde que fora do horário de expediente.',
      'Ao policial militar da ativa é vedado comerciar ou tomar parte na administração ou gerência de sociedade ou dela ser sócio ou participar, EXCETO como acionista ou quotista em sociedade anônima ou por quotas de responsabilidade limitada; além disso, são proibidas quaisquer manifestações coletivas sobre atos de superiores ou de caráter reivindicatório.',
      'O policial militar da ativa sequer pode comprar ações na bolsa de valores ou ser simples quotista sem poderes de gerência em sociedade limitada.',
      'São permitidas manifestações coletivas fardadas de caráter reivindicatório em frente aos quartéis, desde que realizadas aos sábados.',
      'A proibição de exercer comércio estende-se integralmente aos policiais militares da reserva remunerada e reformados.'
    ],
    correctIndex: 1,
    explanation: 'Pelo Art. 28 da Lei Estadual nº 6.783/1974: ao policial militar da ATIVA é vedado comerciar ou administrar/gerenciar sociedade comercial, RESSALVADA expressamente a condição de mero ACIONISTA (S/A) ou QUOTISTA (Ltda., sem administração/gerência)! E o Art. 44 proíbe manifestações coletivas tanto sobre atos de superiores quanto de caráter reivindicatório (em harmonia com o Art. 142, § 3º, IV, CF/88, que veda greve e sindicalização aos militares).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Arts. 28 e 44 • CF/88 Art. 142, § 3º, IV',
    hint: 'PM da ativa NÃO pode gerir/administrar comércio, MAS PODE ser mero acionista ou quotista! E greve/manifestação coletiva reivindicatória é PROIBIDA!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 28 PMPE: Ativa NÃO pode gerir comércio, mas PODE ser acionista (S/A) ou quotista (Ltda.)! (Na inatividade pode exercer comércio livremente!).',
    analiseAlternativas: {
      A: 'Incorreta. É expressamente vedado ao PM da ativa exercer administração ou gerência de sociedade comercial.',
      B: 'Correta. Combina com fidelidade a exceção do Art. 28 e a vedação do Art. 44 da Lei nº 6.783/1974.',
      C: 'Incorreta. O Art. 28 permite expressamente ser acionista (S/A) ou quotista (Ltda.) sem gerência.',
      D: 'Incorreta. O Art. 44 proíbe expressamente manifestações coletivas sobre atos de superiores ou reivindicatórias.',
      E: 'Incorreta. A vedação do Art. 28 aplica-se ao policial militar da ATIVA (inativos podem exercer comércio).'
    },
    porqueErrou: {
      0: 'PM da ativa NÃO pode ser sócio-gerente nem administrador de empresa comercial (Art. 28).',
      2: 'O Art. 28 abre exceção expressa para acionista (S/A) e quotista (Ltda.) sem administração.',
      3: 'Manifestações coletivas de caráter reivindicatório ou contra atos de superiores são proibidas pelo Art. 44.',
      4: 'Militares na inatividade (reserva remunerada/reformados) podem exercer comércio livremente.'
    }
  },
  {
    id: 'base35_extra200_pmpe_023',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Promoções na PMPE (Critérios: Antiguidade, Merecimento, Bravura e Post Mortem)',
    question: 'Segundo o art. 58 da Lei Estadual nº 6.783/1974, o acesso na hierarquia policial-militar é seletivo, gradual e sucessivo e realiza-se mediante promoções. Quais são os critérios clássicos de promoção previstos no Estatuto da PMPE?',
    options: [
      'Apenas por indicação política direta de deputados estaduais.',
      'Somente por antiguidade e sorteio anual.',
      'Por antiguidade e por merecimento, podendo ocorrer, em casos extraordinários previstos em lei, promoção por bravura e promoção post mortem (além de ressarcimento de preterição).',
      'Exclusivamente por tempo de serviço, vedado o critério de merecimento ou bravura.',
      'Apenas por aprovação em novo concurso público externo a cada mudança de graduação.'
    ],
    correctIndex: 2,
    explanation: 'Pelo Art. 58 da Lei Estadual nº 6.783/1974 (e Lei de Promoções da PMPE): as promoções regulares ocorrem pelos critérios de ANTIGUIDADE e MERECIMENTO; em casos extraordinários, podem ocorrer promoções por BRAVURA e POST MORTEM (além do ressarcimento de preterição quando reconhecido direito preterido indevidamente).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 58, §§ 1º a 3º',
    hint: 'Regra = Antiguidade e Merecimento | Extraordinárias = Bravura e Post Mortem (+ Ressarcimento de Preterição)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Promoções PMPE (Art. 58): Ordinárias = Antiguidade e Merecimento | Extraordinárias = Bravura e Post Mortem!',
    analiseAlternativas: {
      A: 'Incorreta. Promoção militar obedece a critérios legais objetivos e meritórios, não a indicação política.',
      B: 'Incorreta. Não existe promoção por sorteio.',
      C: 'Correta. Reproduz fielmente os critérios do Art. 58 da Lei Estadual nº 6.783/1974.',
      D: 'Incorreta. O Estatuto consagra tanto merecimento quanto bravura e post mortem.',
      E: 'Incorreta. A ascensão dentro do mesmo quadro de praças ou oficiais ocorre por promoção na carreira, não por novo concurso externo a cada degrau.'
    },
    porqueErrou: {
      0: 'Promoções na PMPE seguem critérios estatutários rigorosos (antiguidade, merecimento, bravura e post mortem).',
      1: 'Nunca existe sorteio para promoções militares.',
      3: 'Merecimento, bravura e post mortem estão expressamente previstos no Art. 58.',
      4: 'As graduações sobem por promoção interna na carreira conforme critérios estatutários.'
    }
  },
  {
    id: 'base35_extra200_pmpe_024',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Código Disciplinar de PE (Lei Estadual nº 11.817/2000) • Recursos Disciplinares e Prazo (Art. 51)',
    question: 'Um Soldado da PMPE recebe punição disciplinar publicada em Boletim Interno e entende ter sofrido injustiça. Nos termos do art. 51 do Código Disciplinar dos Militares do Estado de Pernambuco (Lei Estadual nº 11.817/2000), qual é o recurso cabível dirigido à PRÓPRIA autoridade que aplicou a punição e qual o prazo legal previsto para sua interposição?',
    options: [
      'Recurso Extraordinário ao STF, no prazo de 30 dias úteis.',
      'Queixa Disciplinar dirigida à própria autoridade punidora, no prazo de 60 dias.',
      'Agravo de Instrumento ao Governador, no prazo de 15 dias.',
      'Reconsideração de Ato, dirigida à própria autoridade que proferiu a decisão punitiva, no prazo de 2 (dois) dias úteis (nos termos do CDME/PE).',
      'Não cabe nenhum recurso administrativo contra punição disciplinar militar em Pernambuco.'
    ],
    correctIndex: 3,
    explanation: 'Pelo Art. 51 da Lei Estadual nº 11.817/2000 (CDME/PE), os recursos disciplinares são: (1) RECONSIDERAÇÃO DE ATO — dirigido à PRÓPRIA autoridade que aplicou a sanção; (2) QUEIXA — dirigida ao superior imediato da autoridade que aplicou a punição (após indeferida ou não decidida a reconsideração); (3) REPRESENTAÇÃO — contra ato/omissão que atinja direito ou prejudique subordinado. O prazo previsto no Art. 51, § 1º, para interposição da Reconsideração de Ato é de 2 (DOIS) DIAS ÚTEIS contados do conhecimento oficial!',
    fundamentacaoLegal: 'Lei Estadual nº 11.817/2000 (CDME/PE), Arts. 50 e 51',
    hint: 'Para a PRÓPRIA autoridade = Reconsideração de Ato (prazo curtíssimo no CDME/PE: 2 dias úteis!). Para o superior = Queixa!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Recursos CDME/PE (Art. 51): Reconsideração de Ato = PRÓPRIA autoridade (2 dias úteis!) | Queixa = SUPERIOR imediato!',
    analiseAlternativas: {
      A: 'Incorreta. Recurso Extraordinário é recurso judicial constitucional, não recurso administrativo disciplinar.',
      B: 'Incorreta. A Queixa é dirigida ao SUPERIOR imediato, não à própria autoridade que puniu.',
      C: 'Incorreta. Agravo de Instrumento é recurso do Processo Civil.',
      D: 'Correta. Reconsideração de Ato à própria autoridade no prazo de 2 dias úteis (Art. 51 do CDME/PE).',
      E: 'Incorreta. O devido processo legal e os recursos disciplinares são expressamente assegurados no CDME/PE.'
    },
    porqueErrou: {
      0: 'Recurso Extraordinário pertence ao Poder Judiciário (STF), não ao processo administrativo disciplinar.',
      1: 'Cuidado na distinção: para a PRÓPRIA autoridade = Reconsideração de Ato; para o SUPERIOR = Queixa!',
      2: 'Agravo de Instrumento é recurso judicial cível.',
      4: 'O militar tem assegurado o direito de defesa e de interposição de recursos disciplinares (Art. 51).'
    }
  },
  {
    id: 'base35_extra200_pmpe_025',
    categoryId: 'legislacao_pmpe',
    bloco: 'bloco_3',
    materiaNome: 'Legislação da PMPE (Estatuto)',
    topicoEdital: 'Lei Estadual nº 6.783/1974 • Tempo de Efetivo Serviço vs Anos de Serviço (Arts. 122 a 126)',
    question: 'O Estatuto dos Policiais Militares de Pernambuco (Lei Estadual nº 6.783/1974, Arts. 122 a 126) distingue "Tempo de Efetivo Serviço" de "Anos de Serviço" e arrola situações que NÃO são computáveis para nenhum efeito. Assinale a alternativa que apresenta uma situação que NÃO É COMPUTÁVEL para qualquer efeito na contagem de tempo de serviço do militar:',
    options: [
      'O tempo de serviço prestado em policiamento ostensivo regular na Região Metropolitana do Recife.',
      'O período de férias regulamentares anuais regularmente gozadas.',
      'O período de afastamento por núpcias (8 dias) ou por luto (8 dias).',
      'O tempo passado no Curso de Formação de Soldados na Academia da PMPE.',
      'O tempo passado como desertor ou o tempo decorrido em cumprimento de pena de suspensão do exercício do posto, graduação, cargo ou função, por sentença passada em julgado.'
    ],
    correctIndex: 4,
    explanation: 'Nos termos expressos do Art. 126 da Lei Estadual nº 6.783/1974, NÃO é computável para efeito algum o tempo: I — que ultrapassar de 1 ano, contínuo ou não, em licença para tratamento de saúde de pessoa da família; II — passado em licença para tratar de interesse particular (LTIP); III — passado como DESERTOR; IV — decorrido em cumprimento de pena de suspensão do exercício do posto, graduação, cargo ou função por sentença passada em julgado; V — decorrido em cumprimento de pena restritiva de liberdade por sentença passada em julgado (salvo se concedida suspensão condicional da pena).',
    fundamentacaoLegal: 'Lei Estadual nº 6.783/1974, Art. 126, incisos I a V',
    hint: 'Desertor, LTIP, LTSPF > 1 ano e pena de suspensão transitada em julgado NÃO contam tempo de serviço para efeito algum!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Art. 126 PMPE (NÃO conta tempo p/ NADA): LTIP | LTSPF > 1 ano | Desertor | Pena de suspensão ou prisão transitada em julgado!',
    analiseAlternativas: {
      A: 'Incorreta. Serviço ostensivo regular é o núcleo do tempo de efetivo serviço.',
      B: 'Incorreta. Férias regulamentares contam integralmente como tempo de efetivo serviço.',
      C: 'Incorreta. Núpcias e luto (Art. 62) são computados integralmente.',
      D: 'Incorreta. O tempo de curso de formação militar na Corporação é computado como efetivo serviço.',
      E: 'Correta. Reproduz textualmente os incisos III e IV do Art. 126 da Lei Estadual nº 6.783/1974.'
    },
    porqueErrou: {
      0: 'Serviço ostensivo regular conta normalmente como tempo de efetivo serviço.',
      1: 'Férias anuais são computadas normalmente no tempo de serviço.',
      2: 'Afastamentos legais do Art. 62 (núpcias e luto) não descontam tempo de serviço.',
      3: 'O período de formação militar na PMPE conta normalmente como serviço.'
    }
  }
];
