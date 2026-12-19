import type { QuizQuestion } from '../../types/game';

/**
 * CADERNO EXTRA 200 BASE 35 — BLOCO I (INSTITUTO AOCP • PMPE 2026 SOLDADO)
 * 50 questões 100% inéditas e autorais:
 * - 25 questões de Língua Portuguesa (base35_extra200_port_001 a base35_extra200_port_025)
 * - 25 questões de História de Pernambuco — ZERO Geografia (base35_extra200_hist_001 a base35_extra200_hist_025)
 */
export const BASE35_EXTRA200_BLOCO1: QuizQuestion[] = [
  // =========================================================================
  // LÍNGUA PORTUGUESA (25 QUESTÕES)
  // =========================================================================
  {
    id: 'base35_extra200_port_001',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Sintaxe do Período Composto • Orações Subordinadas Substantivas',
    question:
      'No período "A chefia de operações tem plena convicção de que o planejamento integrado reduzirá os índices de criminalidade", a oração destacada ("de que o planejamento integrado reduzirá os índices de criminalidade") classifica-se sintaticamente como oração subordinada substantiva:',
    options: [
      'objetiva indireta, pois complementa o sentido do verbo transitivo indireto "ter".',
      'completiva nominal, pois completa o sentido do substantivo abstrato "convicção" por meio de preposição obrigatória.',
      'predicativa, uma vez que atribui característica ao sujeito "A chefia de operações" mediante verbo de ligação.',
      'subjetiva, visto que funciona como sujeito oracional da forma verbal principal.',
      'apositiva, pois explica e resume o termo nominal imediatamente anterior.'
    ],
    correctIndex: 1,
    explanation:
      'Na oração principal ("A chefia de operações tem plena convicção"), o verbo "ter" é transitivo direto e seu objeto direto é o sintagma nominal "plena convicção". A oração preposicionada "de que o planejamento integrado reduzirá os índices de criminalidade" completa o sentido do substantivo abstrato "convicção" (quem tem convicção tem convicção DE algo), configurando uma oração subordinada substantiva completiva nominal.',
    fundamentacaoLegal: 'Gramática Normativa • Sintaxe do Período Composto por Subordinação (Bechara; Rocha Lima).',
    hint: 'Observe se a oração iniciada por "de que" está ligada diretamente a um verbo ou a um substantivo abstrato.',
    dicaMacete: 'Preposição + QUE ligando-se a NOME (convicção, certeza, necessidade) = Completiva Nominal; ligando-se a VERBO = Objetiva Indireta!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O verbo "ter" é transitivo direto (seu complemento é "plena convicção"); a oração preposicionada liga-se ao nome "convicção", não ao verbo.',
      B: 'Correta. "Convicção" é substantivo abstrato transitivo que exige preposição "de"; logo, a oração subordinada substantiva é completiva nominal.',
      C: 'Incorreta. Não há verbo de ligação na oração principal; a oração predicativa exige verbo de ligação ligando o sujeito à oração subordinada ("O certo é que...").',
      D: 'Incorreta. A oração principal já possui sujeito explícito e determinado ("A chefia de operações"), afastando a classificação como subjetiva.',
      E: 'Incorreta. A oração apositiva geralmente aparece após dois-pontos ou vírgula sem preposição regida por transitividade nominal ("Tenho uma convicção: que venceremos").'
    },
    porqueErrou: {
      0: 'Armadilha clássica da AOCP: a preposição "de" é exigida pelo nome "convicção" (completiva nominal), e não pelo verbo "ter".',
      2: 'Oração predicativa exige verbo de ligação ("ser", "parecer") introduzindo o predicativo do sujeito, o que não ocorre aqui.',
      3: 'O sujeito da oração principal já está expresso ("A chefia de operações"); portanto, a subordinada não pode ser subjetiva.',
      4: 'A oração apositiva não é regida por preposição de complemento nominal e vem separada por pausa (geralmente dois-pontos).'
    }
  },
  {
    id: 'base35_extra200_port_002',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Sintaxe do Período Composto • Função Sintática do Pronome Relativo',
    question:
      'Nas orações subordinadas adjetivas, o pronome relativo retoma um antecedente e exerce função sintática própria na oração subordinada. Assinale a alternativa em que o pronome relativo destacado desempenha a função de OBJETO INDIRETO:',
    options: [
      'O manual técnico QUE orienta a conduta nas abordagens foi atualizado pela Diretoria de Ensino.',
      'A ocorrência policial QUE os soldados registraram durante a madrugada ocorreu na zona oeste.',
      'O município ONDE o novo batalhão especializado foi inaugurado pertence ao Agreste pernambucano.',
      'O regulamento disciplinar A QUE os recrutas obedecem prevê sanções proporcionais à gravidade da falta.',
      'O sargento POR QUEM o relatório circunstanciado foi redigido recebeu elogio individual em boletim.'
    ],
    correctIndex: 3,
    explanation:
      'Substituindo o pronome relativo pelo antecedente na oração subordinada, obtém-se: "os recrutas obedecem ao regulamento disciplinar". Como o verbo "obedecer" é transitivo indireto e exige a preposição "a", o termo "a que" desempenha a função sintática de objeto indireto.',
    fundamentacaoLegal: 'Gramática Normativa • Orações Subordinadas Adjetivas e Funções dos Pronomes Relativos.',
    hint: 'Reescreva mentalmente a oração adjetiva substituindo o pronome relativo pelo substantivo antecedente para descobrir seu papel sintático.',
    dicaMacete: 'Substitua o relativo pelo antecedente na 2ª oração: "obedecem AO regulamento" = Objeto Indireto!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Em "o manual técnico orienta a conduta", o pronome relativo "que" desempenha a função de sujeito.',
      B: 'Incorreta. Em "os soldados registraram a ocorrência policial", o pronome relativo "que" exerce função de objeto direto.',
      C: 'Incorreta. Em "o novo batalhão foi inaugurado no município", o relativo "onde" funciona como adjunto adverbial de lugar.',
      D: 'Correta. Em "os recrutas obedecem ao regulamento disciplinar", o relativo preposicionado "a que" atua como objeto indireto do verbo "obedecer".',
      E: 'Incorreta. Em "o relatório foi redigido pelo sargento" (voz passiva analítica), o relativo "por quem" exerce a função de agente da passiva.'
    },
    porqueErrou: {
      0: 'Aqui o relativo "que" pratica a ação de orientar ("o manual orienta"), funcionando como sujeito.',
      1: 'Em "os soldados registraram a ocorrência", o relativo "que" completa verbo transitivo direto sem preposição (objeto direto).',
      2: '"Onde" indica circunstância espacial ("no município"), exercendo a função de adjunto adverbial de lugar.',
      4: '"Por quem" indica quem pratica a ação na voz passiva analítica ("foi redigido pelo sargento"), ou seja, agente da passiva.'
    }
  },
  {
    id: 'base35_extra200_port_003',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Sintaxe do Período Composto • Orações Subordinadas Adverbiais',
    question:
      'Analise as orações subordinadas adverbiais destacadas nos dois períodos abaixo:\nI. "COMO as chuvas intensas alagaram a avenida principal, o efetivo desviou o tráfego para a via paralela."\nII. "O pelotão executou o isolamento do perímetro CONSOANTE estabelece o protocolo operacional padrão."\nAs orações destacadas expressam, respectivamente, circunstâncias adverbiais de:',
    options: [
      'causa e conformidade.',
      'comparação e conformidade.',
      'conformidade e condição.',
      'causa e proporção.',
      'consequência e finalidade.'
    ],
    correctIndex: 0,
    explanation:
      'No período I, o conectivo "Como" introduz uma oração anteposta que exprime o motivo/razão do desvio do tráfego ("Visto que / Já que as chuvas intensas alagaram..."), configurando oração subordinada adverbial causal. No período II, "consoante" equivale a "conforme" ou "segundo", estabelecendo adequação a uma norma — oração subordinada adverbial conformativa.',
    fundamentacaoLegal: 'Gramática Normativa • Classificação das Orações Subordinadas Adverbiais (Cunha & Cintra).',
    hint: 'Teste substituir "Como" por "Já que" e "consoante" por "conforme" para confirmar os valores semânticos.',
    dicaMacete: 'COMO no início da frase dando motivo = CAUSAL; CONSOANTE = CONFORME / SEGUNDO = CONFORMATIVA!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. Em I, "Como" indica a causa do desvio de tráfego; em II, "consoante" indica acordo/conformidade com o protocolo.',
      B: 'Incorreta. No período I não há confronto entre dois elementos (comparação), mas relação de causa e efeito.',
      C: 'Incorreta. Nem I indica acordo (conformidade) nem II apresenta hipótese necessária (condição).',
      D: 'Incorreta. O período II não expressa gradação simultânea (proporção), mas conformidade com o padrão previsto.',
      E: 'Incorreta. A oração destacada em I é a causa (e não a consequência), e II não expressa objetivo (finalidade).'
    },
    porqueErrou: {
      1: 'O "como" anteposto explicando o porquê da ação principal é causal, e não comparativo.',
      2: '"Consoante" significa "de acordo com" (conformidade), jamais estabelecendo hipótese condicional.',
      3: 'Proporção exige conectivos como "à medida que" ou "à proporção que", diferentemente de "consoante" (conformidade).',
      4: 'O alagamento é a causa (não a consequência) do desvio, e "consoante" exprime conformidade, não finalidade.'
    }
  },
  {
    id: 'base35_extra200_port_004',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Regência Verbal • Verbos de Dupla Transitividade e Casos Especiais',
    question:
      'Assinale a alternativa em que a regência de TODOS os verbos empregados obedece integralmente à norma-padrão exigida em provas de concursos públicos:',
    options: [
      'A reestruturação das rondas noturnas implica em redução imediata das ocorrências patrimoniais.',
      'Muitos aspirantes preferem muito mais o serviço de patrulhamento tático do que a rotina cartorária.',
      'Os novos recrutas se simpatizaram rapidamente com o instrutor de defesa pessoal da academia.',
      'O direito à remarcação do exame físico não assiste os candidatos que faltaram sem justificativa legal.',
      'O escrivão procedeu à leitura integral do termo circunstanciado, medida que implica rigorosa observância dos prazos legais.'
    ],
    correctIndex: 4,
    explanation:
      'O verbo "proceder", no sentido de realizar ou dar início a algo, é transitivo indireto e rege a preposição "a" ("procedeu à leitura", com crase diante do substantivo feminino "leitura"). Já o verbo "implicar", na acepção de acarretar ou trazer como consequência, é transitivo direto, dispensando a preposição "em" ("implica rigorosa observância").',
    fundamentacaoLegal: 'Gramática Normativa • Dicionário Prático de Regência Verbal (Celso Pedro Luft; Bechara).',
    hint: 'Revise a transitividade normativa de "implicar" (acarretar), "preferir", "simpatizar", "assistir" (caber direito) e "proceder" (realizar).',
    dicaMacete: 'IMPLICAR (acarretar) odeia "em"; PROCEDER (realizar) exige "a"; SIMPATIZAR nunca aceita "se"!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. No sentido de acarretar, "implicar" é transitivo direto e rejeita a preposição "em" ("implica redução imediata").',
      B: 'Incorreta. O verbo "preferir" não admite intensificadores ("muito mais") nem a locução "do que"; exige preposição "a" ("preferem o serviço... à rotina").',
      C: 'Incorreta. "Simpatizar" (assim como "antipatizar") não é verbo pronominal na norma culta ("simpatizaram com o instrutor").',
      D: 'Incorreta. "Assistir" no sentido de caber/pertencer é transitivo indireto e exige preposição "a" ("não assiste aos candidatos").',
      E: 'Correta. "Proceder a" (realizar) exige a preposição "a" (com crase em "à leitura"), e "implicar" (acarretar) é corretamente usado sem preposição.'
    },
    porqueErrou: {
      0: 'Usar "implicar em" no sentido de acarretar é desvio frequente; a norma-padrão exige "implica redução".',
      1: 'Quem prefere, prefere uma coisa A outra — nunca "muito mais... do que".',
      2: 'Os verbos "simpatizar" e "antipatizar" não se conjugam com pronome reflexivo ("se").',
      3: '"Assistir" no sentido de caber direito exige preposição "a": "não assiste aos candidatos".'
    }
  },
  {
    id: 'base35_extra200_port_005',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Regência Nominal • Preposições Específicas',
    question:
      'A regência nominal estabelece a preposição exigida por substantivos, adjetivos e advérbios para se ligarem a seus complementos. Assinale a alternativa redigida em plena conformidade com a regência nominal culta:',
    options: [
      'O servidor mostrou-se alheio com as recomendações técnicas expedidas pela corregedoria estadual.',
      'A unidade policial, situada à Rua da Aurora, tornou-se acessível por todos os moradores da região.',
      'O novo posto comunitário, sito na zona norte do Recife e contíguo à avenida principal, mantém conduta compatível com os direitos humanos.',
      'O infrator revelou-se averso por normas disciplinares e imune sobre qualquer advertência verbal.',
      'A infração relatada no auto é passível a punição severa, sendo análoga com o precedente julgado.'
    ],
    correctIndex: 2,
    explanation:
      'Na norma culta, o particípio/adjetivo "sito" (situado/localizado) rege a preposição "em" ("sito na zona norte"); o adjetivo "contíguo" exige a preposição "a" ("contíguo à avenida"); e o adjetivo "compatível" rege a preposição "com" ("compatível com os direitos humanos"). Todas as regências estão perfeitamente respeitadas.',
    fundamentacaoLegal: 'Gramática Normativa • Dicionário Prático de Regência Nominal (Celso Pedro Luft).',
    hint: 'Atenção às preposições corretas para "sito/situado", "contíguo", "passível", "alheio", "averso" e "análogo".',
    dicaMacete: 'SITO/SITUADO/RESIDENTE pedem EM (jamais A); PASSÍVEL pede DE; AVERSO, CONTÍGUO, ALHEIO e ANÁLOGO pedem A!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O adjetivo "alheio" rege a preposição "a" ("alheio às recomendações"), e não "com".',
      B: 'Incorreta. "Situado" exige preposição "em" ("situada na Rua da Aurora"), e "acessível" rege "a" ("acessível a todos").',
      C: 'Correta. Emprega rigorosamente "sito em" ("na zona norte"), "contíguo a" ("à avenida") e "compatível com".',
      D: 'Incorreta. "Averso" rege a preposição "a" ("averso a normas") e "imune" rege "a" ou "de" (nunca "sobre").',
      E: 'Incorreta. "Passível" exige preposição "de" ("passível de punição") e "análogo" exige preposição "a" ("análoga ao precedente").'
    },
    porqueErrou: {
      0: 'Quem está alheio está alheio A algo ("alheio às recomendações"), não "com".',
      1: 'Ninguém mora ou se situa "à rua", mas "na rua" (em + a); além disso, algo é acessível A todos.',
      3: '"Averso" exige preposição "a", e "imune" exige "a" ou "de" — jamais "por" ou "sobre".',
      4: 'O correto é "passível de punição" e "análoga ao precedente".'
    }
  },
  {
    id: 'base35_extra200_port_006',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Morfossintaxe • Funções da Palavra "QUE"',
    question:
      'A palavra "que" pode assumir diferentes classes gramaticais e papéis sintáticos conforme o contexto frasal. Assinale a alternativa em que o vocábulo destacado atua como PARTÍCULA EXPLETIVA (OU DE REALCE):',
    options: [
      'Quase QUE a patrulha não alcança o veículo suspeito antes do bloqueio rodoviário.',
      'O perito criminal confirmou QUE as impressões digitais coincidiam com o banco de dados.',
      'Os policiais vistoriaram o galpão QUE armazenava a carga desviada na rodovia federal.',
      'O efetivo de plantão teve QUE reforçar o perímetro externo durante a madrugada chuvosa.',
      'A neblina estava tão densa na serra QUE reduziu drasticamente a visibilidade dos condutores.'
    ],
    correctIndex: 0,
    explanation:
      'Na frase "Quase que a patrulha não alcança o veículo suspeito...", a palavra "que" não exerce função sintática e pode ser suprimida sem prejuízo gramatical ou de sentido ("Quase a patrulha não alcança o veículo suspeito..."). Trata-se, portanto, de partícula expletiva ou de realce, empregada apenas para ênfase expressiva.',
    fundamentacaoLegal: 'Gramática Normativa • Valores Morfossintáticos do Vocábulo "QUE" (Cunha & Cintra; Pestana).',
    hint: 'Teste retirar a palavra "que" da frase: se o enunciado continuar completo e gramaticalmente íntegro, trata-se de partícula de realce.',
    dicaMacete: 'Tirou o QUE e a frase ficou intacta ("Quase a patrulha não alcança")? É partícula expletiva/de realce!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. O "que" após "quase" pode ser retirado sem dano estrutural ou semântico, caracterizando partícula expletiva (de realce).',
      B: 'Incorreta. Introduz oração subordinada substantiva objetiva direta ("confirmou ISSO"), atuando como conjunção subordinativa integrante.',
      C: 'Incorreta. Retoma o substantivo "galpão" (= o qual), exercendo papel de pronome relativo.',
      D: 'Incorreta. Na locução verbal "ter que" (= ter de), o vocábulo "que" funciona como preposição acidental.',
      E: 'Incorreta. Correlacionado ao intensificador "tão", introduz oração subordinada adverbial consecutiva (conjunção consecutiva).'
    },
    porqueErrou: {
      1: 'Aqui "que" inicia uma oração completiva de "confirmou" (= confirmou ISSO), sendo conjunção integrante.',
      2: 'Aqui "que" equivale a "o qual" (retoma "galpão"), atuando como pronome relativo.',
      3: 'Em "teve que reforçar" (= teve de reforçar), "que" assume o papel de preposição.',
      4: 'A estrutura "tão... que" marca conjunção subordinativa consecutiva, introduzindo a consequência da neblina densa.'
    }
  },
  {
    id: 'base35_extra200_port_007',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Morfossintaxe e Semântica • Valores da Palavra "COMO"',
    question:
      'Assinale a alternativa em que o vocábulo "como" atua como CONJUNÇÃO SUBORDINATIVA CAUSAL, equivalendo semanticamente a "visto que" ou "uma vez que":',
    options: [
      'Os formandos executaram a ordem unida exatamente COMO o instrutor demonstrou no ensaio.',
      'A viatura elétrica avançou pela via tão silenciosamente COMO uma bicicleta em descida.',
      'O delegado atuou COMO mediador oficial na reunião comunitária com os comerciantes locais.',
      'COMO o sistema principal de rádio sofreu instabilidade temporária, a equipe acionou o canal reserva.',
      'Ninguém na portaria soube esclarecer COMO o cadeado do portão lateral havia sido violado.'
    ],
    correctIndex: 3,
    explanation:
      'Quando introduz uma oração subordinada anteposta à principal expressando o motivo ou fundamento do fato subsequente ("Visto que o sistema principal de rádio sofreu instabilidade..."), o conectivo "como" classifica-se como conjunção subordinativa adverbial causal.',
    fundamentacaoLegal: 'Gramática Normativa • Empregos e Valores Semânticos do Vocábulo "COMO".',
    hint: 'A conjunção causal "como" aparece caracteristicamente no início do período, antecipando a razão do fato principal.',
    dicaMacete: 'COMO causal SEMPRE vem antes da oração principal e aceita troca imediata por "JÁ QUE" / "VISTO QUE"!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Equivale a "conforme" ou "segundo", sendo conjunção subordinativa adverbial conformativa.',
      B: 'Incorreta. Em correlação com "tão", estabelece confronto entre termos, atuando como conjunção comparativa.',
      C: 'Incorreta. Equivale a "na qualidade de" / "na função de", atuando como conectivo predicativo (preposição acidental / palavra denotativa).',
      D: 'Correta. Introduz oração anteposta que exprime a causa do acionamento do canal reserva ("Uma vez que o sistema sofreu instabilidade...").',
      E: 'Incorreta. Introduz oração interrogativa indireta com valor de modo ("de que modo"), atuando como advérbio interrogativo de modo.'
    },
    porqueErrou: {
      0: 'Em "exatamente como o instrutor demonstrou", "como" significa "conforme" (conformativa), não causa.',
      1: 'A correlação "tão... como" marca clara relação de comparação.',
      2: 'Em "atuou como mediador", "como" equivale a "na qualidade de", introduzindo predicativo do sujeito.',
      4: 'Em "esclarecer como o cadeado havia sido violado", "como" indica o modo da ação em pergunta indireta.'
    }
  },
  {
    id: 'base35_extra200_port_008',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Emprego do Sinal Indicativo de Crase • Locuções Femininas',
    question:
      'Quanto ao uso do acento grave indicativo de crase em locuções adverbiais, prepositivas e conjuntivas, assinale a alternativa integralmente correta segundo a norma-padrão:',
    options: [
      'A equipe operava a custa de grande sacrifício, deslocando-se às pressas e a revelia do comando.',
      'À medida que o efetivo ocupava a praça, a audiência pública transcorreu às claras e à vista de toda a comunidade.',
      'O suspeito evadiu-se à pé pela travessa estreita, abandonando a mochila à mostra junto ao muro.',
      'A fiscalização teve início à partir das seis horas, ficando as viaturas à disposição da central.',
      'Os agentes permaneceram frente à frente com os manifestantes, à espera de novas diretrizes.'
    ],
    correctIndex: 1,
    explanation:
      'Levam acento grave obrigatório as locuções conjuntivas, adverbiais e prepositivas de núcleo feminino: "À medida que" (locução conjuntiva proporcional), "às claras" (locução adverbial de modo) e "à vista de" (locução prepositiva). Todas ocorrem com rigor normativo na alternativa B.',
    fundamentacaoLegal: 'Gramática Normativa • Emprego da Crase em Locuções Femininas (Bechara; Cunha & Cintra).',
    hint: 'Lembre-se dos casos de crase proibida (antes de palavra masculina, verbo no infinitivo e palavras repetidas) e obrigatória (locuções femininas).',
    dicaMacete: 'Locução feminina = CRASE (à medida que, às claras, à vista de, à custa de, à revelia); antes de verbo, masculino ou palavras repetidas = PROIBIDA!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Faltou o acento grave obrigatório nas locuções femininas "à custa de" e "à revelia".',
      B: 'Correta. Todas as três locuções de núcleo feminino ("À medida que", "às claras" e "à vista de") estão devidamente craseadas.',
      C: 'Incorreta. Não há crase antes de palavra masculina ("a pé"); "à mostra" está correta, mas o primeiro erro invalida o item.',
      D: 'Incorreta. Jamais ocorre crase antes de verbo no infinitivo ("a partir das seis horas").',
      E: 'Incorreta. Não se emprega crase em expressões formadas por palavras repetidas ("frente a frente", "face a face", "gota a gota").'
    },
    porqueErrou: {
      0: 'As locuções femininas "à custa de" e "à revelia" exigem acento grave obrigatório.',
      2: '"Pé" é substantivo masculino; logo, "a pé" jamais admite crase.',
      3: '"Partir" é verbo no infinitivo, caso clássico de proibição absoluta de crase ("a partir de").',
      4: 'Expressões com palavras repetidas ("frente a frente") não levam acento grave.'
    }
  },
  {
    id: 'base35_extra200_port_009',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Crase • Paralelismo Sintático e Palavra "Distância"',
    question:
      'Observando o princípio do paralelismo sintático e a regra normativa de crase diante da palavra "distância", assinale a alternativa gramaticalmente correta:',
    options: [
      'O protocolo da corregedoria funciona de segunda à sexta-feira, das 8h a 18h, em regime presencial.',
      'Os agentes monitoraram a movimentação suspeita à distância, mantendo-se fora do campo visual.',
      'O curso de nivelamento ocorrerá de 10 à 28 de novembro, com instruções de 7h às 13h.',
      'A barreira de fiscalização foi instalada a distância de quinhentos metros do posto rodoviário.',
      'O atendimento ao público na sede do comando funciona das 8h às 17h, de segunda a sexta-feira, havendo estacionamento exclusivo à distância de cem metros da portaria.'
    ],
    correctIndex: 4,
    explanation:
      'Pelo paralelismo sintático, se o primeiro termo traz artigo ("das 8h"), o segundo também o recebe com crase ("às 17h"); se o primeiro termo vem sem artigo ("de segunda"), o segundo igualmente dispensa artigo e crase ("a sexta-feira"). Quanto à palavra "distância", quando determinada/especificada ("de cem metros"), a crase é obrigatória ("à distância de cem metros").',
    fundamentacaoLegal: 'Gramática Normativa • Paralelismo Sintático e Casos Especiais de Crase.',
    hint: 'Compare o uso de artigo nos pares "de... a..." vs. "da... à..." e verifique se a distância está especificada ou indeterminada.',
    dicaMacete: 'DE... A... (sem artigo dos dois lados) | DA... À... (com artigo dos dois lados) | Distância DETERMINADA = À distância de!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Quebra o paralelismo duas vezes: o correto é "de segunda a sexta-feira" (sem artigo) e "das 8h às 18h" (com artigo).',
      B: 'Incorreta. Quando a palavra "distância" aparece indeterminada (sem especificação métrica), não se emprega crase ("a distância").',
      C: 'Incorreta. Antes de numeral cardinal indicando dia sem artigo ("de 10 a 28") não há crase, e "de 7h às 13h" viola o paralelismo ("das 7h às 13h").',
      D: 'Incorreta. Quando "distância" está determinada ("de quinhentos metros"), o acento grave é obrigatório ("à distância de quinhentos metros").',
      E: 'Correta. Mantém paralelismo rigoroso em "das 8h às 17h" e "de segunda a sexta-feira", além de crasear corretamente "à distância de cem metros".'
    },
    porqueErrou: {
      0: 'Há dupla quebra de paralelismo: "de... a..." (sem crase) e "das... às..." (com crase).',
      1: 'Sem especificação numérica, "a distância" não recebe acento grave (ex.: "ensino a distância", "observar a distância").',
      2: 'Não se usa crase em "de 10 a 28", e "de 7h às 13h" quebra o paralelismo (o correto é "das 7h às 13h").',
      3: 'Estando especificada ("de quinhentos metros"), a locução exige crase: "à distância de quinhentos metros".'
    }
  },
  {
    id: 'base35_extra200_port_010',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Pontuação • Emprego de Dois-Pontos e Travessão',
    question:
      'Leia o período a seguir:\n"O comandante encerrou a preleção com uma advertência categórica: nenhuma estratégia operacional — por mais sofisticada que pareça — substitui o respeito irrestrito aos direitos fundamentais."\nNesse enunciado, os dois-pontos e o par de travessões foram empregados, respectivamente, para:',
    options: [
      'introduzir uma enumeração de termos equivalentes e isolar um vocativo.',
      'marcar a fala direta de um personagem em diálogo e sinalizar elipse verbal.',
      'introduzir o esclarecimento do termo catafórico anterior e isolar, com ênfase, uma oração intercalada de valor concessivo.',
      'separar orações coordenadas adversativas e delimitar um aposto enumerativo.',
      'indicar interrupção brusca do raciocínio e substituir ponto e vírgula em enumeração extensa.'
    ],
    correctIndex: 2,
    explanation:
      'Os dois-pontos introduzem a explicitação/esclarecimento do teor anunciado pela expressão catafórica "uma advertência categórica". Já o par de travessões isola, com maior realce estilístico que vírgulas simples, a oração subordinada adverbial concessiva intercalada ("por mais sofisticada que pareça", equivalente a "embora pareça muito sofisticada").',
    fundamentacaoLegal: 'Gramática Normativa • Sintaxe de Pontuação: Dois-Pontos e Travessão (Cunha & Cintra; Bechara).',
    hint: 'Analise o que os dois-pontos explicam em relação a "advertência categórica" e qual é o valor semântico de "por mais... que".',
    dicaMacete: 'Dois-pontos após termo anunciador = esclarecimento/explicitação; "por mais + adjetivo + que" entre travessões = concessiva intercalada com ênfase!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Não há lista enumerativa após os dois-pontos, tampouco chamamento ao interlocutor (vocativo) entre os travessões.',
      B: 'Incorreta. Trata-se de explicitação em discurso narrativo/expositivo (não há diálogo direto com aspas/travessão de fala), e não há verbo oculto (elipse).',
      C: 'Correta. Os dois-pontos explicitam o conteúdo da "advertência categórica" e os travessões destacam a oração concessiva intercalada.',
      D: 'Incorreta. Não há conjunção adversativa coordenando orações nem lista de elementos formando aposto enumerativo.',
      E: 'Incorreta. A interrupção brusca do pensamento é função típica das reticências, não dos dois-pontos.'
    },
    porqueErrou: {
      0: 'Não existe enumeração depois dos dois-pontos nem chamamento (vocativo) entre os travessões.',
      1: 'Os travessões duplos aqui funcionam como recurso de intercalação enfática (equivalentes a vírgulas ou parênteses), não como elipse.',
      3: 'A oração "por mais sofisticada que pareça" é adverbial concessiva, e não aposto enumerativo.',
      4: 'Suspensão brusca do pensamento marca-se com reticências, não com dois-pontos.'
    }
  },
  {
    id: 'base35_extra200_port_011',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Pontuação • Emprego do Ponto e Vírgula',
    question:
      'O ponto e vírgula marca uma pausa intermediária entre a vírgula e o ponto final, sendo frequentemente cobrado pela banca em estruturas paralelas. Assinale a alternativa em que o ponto e vírgula está empregado corretamente:',
    options: [
      'Os policiais escalados para o evento esportivo; apresentaram-se no estádio com duas horas de antecedência.',
      'O primeiro pelotão assumirá o patrulhamento do centro histórico; o segundo, o reforço das estações de metrô; o terceiro, a ronda nos corredores comerciais.',
      'O delegado de plantão determinou que; todas as testemunhas presenciais fossem ouvidas ainda naquela tarde.',
      'Durante a vistoria no galpão interditado; os fiscais apreenderam cargas sem documentação fiscal.',
      'A corporação adquiriu coletes balísticos; rádios digitais e lanternas táticas para o novo batalhão.'
    ],
    correctIndex: 1,
    explanation:
      'O ponto e vírgula é empregado com perfeição para separar orações coordenadas paralelas que já contêm vírgulas internas — no caso, vírgulas usadas para marcar a elipse (zeugma) do verbo "assumirá" na segunda e na terceira orações, garantindo clareza hierárquica à pontuação.',
    fundamentacaoLegal: 'Gramática Normativa • Emprego do Ponto e Vírgula (Bechara; Rocha Lima).',
    hint: 'Procure a frase em que há orações coordenadas simétricas com vírgulas internas indicando supressão de verbo já mencionado.',
    dicaMacete: 'Orações coordenadas em série que JÁ têm vírgulas internas (ex.: zeugma) = separam-se por PONTO E VÍRGULA!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Separa indevidamente o sujeito ("Os policiais escalados...") do verbo ("apresentaram-se").',
      B: 'Correta. Separa orações coordenadas paralelas que possuem vírgulas internas marcando elipse verbal ("assumirá").',
      C: 'Incorreta. Interrompe indevidamente a conjunção integrante "que" da oração subordinada substantiva por ela introduzida.',
      D: 'Incorreta. Adjunto adverbial antecipado separa-se por vírgula, jamais por ponto e vírgula.',
      E: 'Incorreta. Enumeração simples de objetos diretos sem vírgulas internas separa-se por vírgula ("coletes balísticos, rádios digitais e lanternas táticas").'
    },
    porqueErrou: {
      0: 'Nunca se separa sujeito de predicado com vírgula ou ponto e vírgula.',
      2: 'Não se emprega pontuação isolando a conjunção integrante do restante da oração subordinada.',
      3: 'Adjunto adverbial deslocado no início da frase pede vírgula, não ponto e vírgula.',
      4: 'Em série simples de complementos sem pausa interna, usa-se vírgula, não ponto e vírgula.'
    }
  },
  {
    id: 'base35_extra200_port_012',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Pontuação e Sintaxe • Aposto e Vocativo',
    question:
      'Assinale a alternativa que apresenta, simultaneamente, pontuação correta segundo a norma-padrão e classificação sintática exata do termo destacado:',
    options: [
      'A cidade DO RECIFE sediará o encontro nacional de polícia comunitária no próximo semestre. — Aposto explicativo.',
      'SENHORES RECRUTAS prestem rigorosa atenção às regras de manejo no estande de tiro. — Vocativo corretamente pontuado.',
      'O comandante, CORONEL DA RESERVA, proferiu a aula magna de encerramento do curso. — Vocativo intercalado.',
      'Viaturas, rádios, coletes e lanternas — TUDO — foi inspecionado antes da saída das equipes. — Aposto resumidor corretamente pontuado.',
      'Cumpram rigorosamente o protocolo de abordagem, SOLDADOS, pois a segurança da guarnição depende dessa disciplina. — Vocativo intercalado.'
    ],
    correctIndex: 4,
    explanation:
      'O vocativo ("soldados") é o termo independente usado para interpelar/chamar o interlocutor e deve vir obrigatoriamente separado por vírgula(s) qualquer que seja sua posição na frase. Por estar no meio do período, aparece corretamente isolado entre vírgulas.',
    fundamentacaoLegal: 'Gramática Normativa • Pontuação do Aposto e do Vocativo (Cunha & Cintra).',
    hint: 'Diferencie aposto (explica/especifica/resume outro termo) de vocativo (chama alguém e SEMPRE exige vírgula).',
    dicaMacete: 'VOCATIVO chama o ouvinte e SEMPRE leva vírgula; APOSTO ESPECIFICATIVO ("cidade do Recife") NÃO leva vírgula!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A pontuação está certa, mas "do Recife" é aposto ESPECIFICATIVO (individualiza o substantivo genérico "cidade"), e não explicativo.',
      B: 'Incorreta. O vocativo "Senhores recrutas" exige vírgula obrigatória separando-o da oração ("Senhores recrutas, prestem...").',
      C: 'Incorreta. "Coronel da reserva" esclarece quem é "O comandante" (3ª pessoa); trata-se de aposto explicativo, e não vocativo.',
      D: 'Incorreta. O aposto resumidor ("tudo") não pode ser separado do verbo por travessão ou vírgula ("...e lanternas — tudo foi inspecionado").',
      E: 'Correta. "Soldados" interpela diretamente os ouvintes (vocativo) e está corretamente isolado entre vírgulas por encontrar-se intercalado.'
    },
    porqueErrou: {
      0: 'Aposto sem vírgulas que individualiza um substantivo comum ("cidade do Recife", "rua da Aurora") é especificativo, não explicativo.',
      1: 'O vocativo jamais dispensa vírgula: faltou a vírgula logo após "Senhores recrutas".',
      2: '"Coronel da reserva" não está chamando ninguém; apenas explica o sujeito "O comandante" (aposto explicativo).',
      3: 'O segundo travessão separou indevidamente o sujeito resumido ("tudo") do verbo ("foi inspecionado").'
    }
  },
  {
    id: 'base35_extra200_port_013',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Concordância Verbal • Expressões Numéricas, Porcentagem e Topônimos Plurais',
    question:
      'A respeito da concordância verbal com expressões numéricas, percentuais e nomes próprios de forma plural, assinale a alternativa plenamente correta:',
    options: [
      'Mais de um formando cumprimentaram-se emocionados após a solenidade, e 1% dos candidatos inscritos optou por atendimento especializado.',
      'Os Estados Unidos enviou representantes técnicos para acompanhar o intercâmbio de policiamento preventivo.',
      'Mais de um pelotão participaram da escolta oficial realizada nas avenidas do Recife nesta manhã.',
      'Cerca de trezentos candidatos participou da etapa de avaliação médica promovida pela banca examinadora.',
      'Os 30% do efetivo alocado no Sertão recebeu novas viaturas traçadas na última semana.'
    ],
    correctIndex: 0,
    explanation:
      'Com a expressão "mais de um", a regra geral é o singular, mas o plural torna-se obrigatório quando o verbo exprime reciprocidade ("cumprimentaram-se", isto é, uns aos outros). Já com percentual seguido de substantivo ("1% dos candidatos"), admite-se a concordância tanto com o numeral ("1%... optou") quanto com o especificador plural ("dos candidatos... optaram").',
    fundamentacaoLegal: 'Gramática Normativa • Concordância Verbal com Numerais, Percentuais e Nomes Próprios Plurais.',
    hint: 'Verifique a exceção de reciprocidade em "mais de um", a influência do artigo antes de percentuais/topônimos e a regra de "cerca de".',
    dicaMacete: '"Mais de um" com reciprocidade (abraçaram-se, cumprimentaram-se) vai ao PLURAL; "Os 30%" e "Os Estados Unidos" (com artigo plural) exigem PLURAL!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. "Mais de um" + ação recíproca exige plural ("cumprimentaram-se"), e "1% dos candidatos" admite concordância no singular com o numeral ("optou").',
      B: 'Incorreta. Nome próprio plural precedido de artigo no plural ("Os Estados Unidos") exige verbo obrigatoriamente no plural ("enviaram").',
      C: 'Incorreta. Sem reciprocidade nem repetição da expressão, "mais de um" exige verbo no singular ("participou").',
      D: 'Incorreta. Com "cerca de", "perto de" ou "mais de" seguido de numeral superior a um, o verbo vai ao plural ("participaram").',
      E: 'Incorreta. Quando o percentual vem precedido de determinante no plural ("Os 30%"), o verbo concorda obrigatoriamente com esse determinante no plural ("receberam").'
    },
    porqueErrou: {
      1: 'Se o topônimo plural traz artigo plural ("Os Estados Unidos", "As Minas Gerais"), o verbo vai obrigatoriamente ao plural ("enviaram").',
      2: 'Sem ideia de reciprocidade, "mais de um" leva o verbo para o singular: "Mais de um pelotão participou".',
      3: '"Cerca de trezentos candidatos" exige verbo no plural: "participaram".',
      4: 'O artigo "Os" antes de "30%" obriga a concordância no plural: "Os 30% ... receberam".'
    }
  },
  {
    id: 'base35_extra200_port_014',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Concordância Verbal • Verbos Impessoais (Haver, Fazer, Ser) e Locuções',
    question:
      'Assinale a alternativa em que a concordância envolvendo verbos impessoais ("haver", "fazer", "ser") e suas locuções verbais atende rigorosamente à norma culta:',
    options: [
      'Devem haver registros arquivados na sala de inteligência desde o encerramento da operação anterior.',
      'Fazem exatamente doze anos que o batalhão especializado iniciou o patrulhamento rural na região.',
      'Vai fazer três meses amanhã que não ocorre nenhum delito grave naquele corredor, embora ainda possam existir pontos vulneráveis.',
      'Houveram diversas manifestações culturais nas praças centrais durante o fim de semana prolongado.',
      'Era exatamente onze horas da noite quando a central recebeu o chamado prioritário.'
    ],
    correctIndex: 2,
    explanation:
      'O verbo "fazer" indicando tempo decorrido é impessoal e transmite essa impessoalidade ao verbo auxiliar da locução ("Vai fazer três meses", na 3ª pessoa do singular). Em contrapartida, o verbo "existir" é pessoal e concorda normalmente com o sujeito plural "pontos vulneráveis", levando o auxiliar ao plural ("possam existir").',
    fundamentacaoLegal: 'Gramática Normativa • Orações sem Sujeito e Verbos Impessoais em Locuções Verbais.',
    hint: 'Lembre-se: "haver" (existir/ocorrer) e "fazer" (tempo) contaminam o auxiliar com a impessoalidade; "existir" e "ocorrer" são pessoais!',
    dicaMacete: 'HAVER/FAZER impessoais travam o auxiliar no singular ("Deve haver", "Vai fazer"); EXISTIR é pessoal ("Podem existir")!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Haver" (no sentido de existir) é impessoal e mantém o auxiliar na 3ª pessoa do singular ("Deve haver registros").',
      B: 'Incorreta. "Fazer" indicando tempo decorrido é impessoal e não se flexiona no plural ("Faz exatamente doze anos").',
      C: 'Correta. "Vai fazer" permanece no singular (impessoalidade transferida ao auxiliar), enquanto "possam existir" concorda no plural com o sujeito "pontos vulneráveis".',
      D: 'Incorreta. "Haver" (no sentido de ocorrer/acontecer) é impessoal, exigindo a forma singular ("Houve diversas manifestações").',
      E: 'Incorreta. Na indicação de horas, o verbo "ser" concorda com o numeral ("Eram exatamente onze horas").'
    },
    porqueErrou: {
      0: 'Na locução com "haver" impessoal, o verbo auxiliar também fica na 3ª pessoa do singular: "Deve haver".',
      1: '"Fazer" exprimindo tempo transcorrido é impessoal e permanece no singular: "Faz exatamente doze anos".',
      3: '"Haver" com sentido de acontecer/existir jamais vai ao plural: o correto é "Houve diversas manifestações".',
      4: 'Com horas e distâncias, o verbo "ser" concorda com a expressão numérica: "Eram exatamente onze horas".'
    }
  },
  {
    id: 'base35_extra200_port_015',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Colocação Pronominal • Locuções Verbais e Tempos Compostos',
    question:
      'Acerca da colocação dos pronomes oblíquos átonos em locuções verbais e tempos compostos, assinale a alternativa redigida em conformidade com a norma-padrão:',
    options: [
      'O comandante tinha informado-nos sobre o remanejamento do efetivo ainda na sexta-feira.',
      'Os peritos não tinham-se manifestado acerca do laudo balístico até o fim do expediente.',
      'Nunca deve-se negligenciar a inspeção prévia dos equipamentos de proteção individual.',
      'Os agentes não puderam afastar-se do perímetro isolado até a chegada da equipe de perícia.',
      'Quando o relatório foi entregue-lhe, o chefe da seção determinou a instauração de sindicância.'
    ],
    correctIndex: 3,
    explanation:
      'Em locuções verbais formadas por verbo auxiliar + infinitivo com palavra atrativa antes ("não puderam afastar"), a norma-padrão admite tanto a próclise ao verbo auxiliar ("não se puderam afastar") quanto a ênclise ao verbo principal no infinitivo ("não puderam afastar-se").',
    fundamentacaoLegal: 'Gramática Normativa • Colocação Pronominal em Locuções Verbais (Bechara; Rocha Lima).',
    hint: 'Rejeite qualquer ênclise ao particípio e qualquer ênclise ao verbo auxiliar quando houver palavra negativa atrativa imediatamente antes.',
    dicaMacete: 'Particípio NUNCA aceita ênclise; fator atrativo PROÍBE ênclise no auxiliar, mas LIBERA ênclise no infinitivo ("não puderam afastar-se")!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A gramática normativa proíbe categoricamente a ênclise ao particípio ("informado-nos"); o correto seria "tinha-nos informado" ou "tinha nos informado".',
      B: 'Incorreta. A palavra negativa "não" impede a ênclise ao auxiliar ("tinham-se"); o padrão exige "não se tinham manifestado".',
      C: 'Incorreta. O advérbio negativo "Nunca" proíbe a ênclise ao verbo auxiliar ("deve-se"); o correto é "Nunca se deve negligenciar" ou "Nunca deve negligenciar-se".',
      D: 'Correta. Mesmo com o fator atrativo "não", o verbo principal no infinitivo admite regularmente a ênclise ("não puderam afastar-se").',
      E: 'Incorreta. Além de haver conjunção atrativa ("Quando"), é proibida a ênclise ao particípio ("entregue-lhe"); o correto é "Quando lhe foi entregue".'
    },
    porqueErrou: {
      0: 'Jamais se emprega pronome átono enclítico ao particípio ("informado-nos").',
      1: 'Havendo palavra negativa ("não"), proíbe-se a ênclise ao verbo auxiliar ("tinham-se").',
      2: 'O advérbio negativo "Nunca" impede a ênclise ao auxiliar "deve"; use "Nunca se deve negligenciar" ou "Nunca deve negligenciar-se".',
      4: 'Particípio ("entregue") não admite ênclise, e "Quando" atrai o pronome para antes do auxiliar ("Quando o relatório lhe foi entregue").'
    }
  },
  {
    id: 'base35_extra200_port_016',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Semântica • Polissemia e Ambiguidade Estrutural',
    question:
      'A ambiguidade estrutural compromete a clareza redacional quando a organização sintática ou o emprego de certos pronomes permite mais de uma interpretação igualmente válida. Assinale a alternativa em que ocorre ambiguidade dessa natureza:',
    options: [
      'O sargento comunicou ao cabo que seu relatório de ocorrência havia sido elogiado pela chefia.',
      'A patrulha rural percorreu quarenta quilômetros por estradas vicinais durante a madrugada.',
      'Todos os candidatos aprovados no exame objetivo realizarão o teste de aptidão física no mês seguinte.',
      'O regulamento interno veda expressamente o uso de aparelhos particulares durante o serviço de guarda.',
      'A Secretaria de Defesa Social divulgou nesta terça-feira o balanço trimestral das operações integradas.'
    ],
    correctIndex: 0,
    explanation:
      'O pronome possessivo de 3ª pessoa "seu" gera ambiguidade referencial/estrutural, pois não deixa claro se o relatório elogiado pertence ao "sargento" ou ao "cabo". Na redação oficial e normativa, desfaz-se a ambiguidade substituindo "seu" por "o relatório deste" / "o relatório daquele" ou "o próprio relatório".',
    fundamentacaoLegal: 'Semântica e Redação Oficial • Clareza, Coesão Referencial e Eliminação de Ambiguidades.',
    hint: 'Procure um pronome possessivo de 3ª pessoa ("seu/sua") que possa retomar dois referentes distintos mencionados anteriormente.',
    dicaMacete: 'Dois sujeitos/pessoas na frase + possessivo SEU/SUA = clássica ambiguidade de 3ª pessoa em questões da AOCP!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. O possessivo "seu" pode referir-se tanto ao sargento quanto ao cabo, tornando impossível determinar de quem é o relatório elogiado.',
      B: 'Incorreta. O enunciado apresenta sentido único e perfeitamente objetivo.',
      C: 'Incorreta. Não há duplo sentido estrutural nem imprecisão referencial na frase.',
      D: 'Incorreta. A proibição regulamentar está redigida com total univocidade.',
      E: 'Incorreta. Os termos sintáticos articulam-se sem margem para dupla interpretação.'
    },
    porqueErrou: {
      1: 'Não há nenhum elemento ambíguo nesse período; todos os termos possuem referência clara.',
      2: 'A oração transmite informação única, sem possibilidade de dupla leitura sintática.',
      3: 'O enunciado é totalmente objetivo e unívoco.',
      4: 'Não existe dupla possibilidade de referência ou interpretação nesse período.'
    }
  },
  {
    id: 'base35_extra200_port_017',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Acentuação Gráfica • Hiatos Tônicos Pós-Acordo Ortográfico',
    question:
      'Considerando as regras vigentes do Novo Acordo Ortográfico acerca da acentuação de hiatos tônicos com as vogais "i" e "u", assinale a alternativa em que TODAS as palavras estão grafadas corretamente:',
    options: [
      'saída – baú – feiúra – raízes – saúde',
      'juíz – país – egoísmo – balaústre – rainha',
      'Piauí – saúde – balaústre – bocaiuva – moinho',
      'baiúca – heroísmo – atraí-lo – juízes – faísca',
      'raíz – graúdo – conteúdo – construí-la – tainha'
    ],
    correctIndex: 2,
    explanation:
      'Estão perfeitamente grafadas: "Piauí" (oxítona com "i" tônico em hiato após ditongo — a queda do acento após ditongo aplica-se apenas a paroxítonas, mantendo-se nas oxítonas!), "saúde" e "balaústre" ("u" tônico em hiato sozinho ou seguido de "s" na sílaba), "bocaiuva" (paroxítona com "u" após ditongo perdeu o acento) e "moinho" ("i" seguido de "nh" não leva acento).',
    fundamentacaoLegal: 'Acordo Ortográfico da Língua Portuguesa (Decreto nº 6.583/2008) • Base X (Acentuação dos Hiatos).',
    hint: 'Lembre-se de três pegadinhas: "i/u" antes de "z" ou "nh" não tem acento; após ditongo, cai nas paroxítonas ("feiura", "baiuca"), mas PERMANECE nas oxítonas ("Piauí")!',
    dicaMacete: 'Hiato após ditongo: PAROXÍTONA perde (feiura, baiuca, bocaiuva), OXÍTONA mantém (Piauí, tuiuiú)! Antes de NH ou Z = sem acento!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Feiura" perdeu o acento agudo no Novo Acordo por ser paroxítona com "u" tônico após ditongo decrescente.',
      B: 'Incorreta. "Juiz" não leva acento, pois o "i" tônico não está sozinho na sílaba nem seguido de "s", mas sim de "z" (diferente do plural "juízes").',
      C: 'Correta. "Piauí" (oxítona após ditongo mantém acento), "saúde", "balaústre", "bocaiuva" (paroxítona sem acento) e "moinho" (antes de "nh", sem acento) estão impecáveis.',
      D: 'Incorreta. "Baiuca" perdeu o acento pelo Novo Acordo por ser paroxítona com hiato "u" após ditongo.',
      E: 'Incorreta. "Raiz" não recebe acento porque a sílaba termina em "z" (somente o plural "raízes" recebe acento).'
    },
    porqueErrou: {
      0: 'Pelo Novo Acordo Ortográfico, "feiura" não tem mais acento agudo.',
      1: '"Juiz" (como "raiz") não é acentuado porque o "i" divide a sílaba com a consoante "z".',
      3: '"Baiuca" perdeu o acento por ser paroxítona com "u" precedido de ditongo.',
      4: '"Raiz" não leva acento gráfico; apenas no plural ("raízes") o "i" fica sozinho na sílaba e recebe acento.'
    }
  },
  {
    id: 'base35_extra200_port_018',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Acentuação Gráfica • Acentos Diferenciais e Verbos Ter/Vir e Derivados',
    question:
      'Com a vigência do Novo Acordo Ortográfico, diversos acentos diferenciais foram suprimidos, enquanto outros permaneceram obrigatórios. Assinale a alternativa integralmente correta quanto à acentuação gráfica:',
    options: [
      'O pelotão pára periodicamente no posto avançado para conferir o itinerário no mapa.',
      'Os oficiais detém a prerrogativa de fiscalizar as equipes que intervém em ocorrências de alto risco.',
      'A viatura atravessou pêlo viaduto no instante em que o sargento pôde acionar os sinais sonoros.',
      'O regulamento estadual contêm diretrizes claras sobre o momento em que o efetivo vem ao pátio.',
      'Ele não pôde pôr em dúvida a conclusão pericial, pois os laudos mantêm critérios técnicos que convêm à investigação.'
    ],
    correctIndex: 4,
    explanation:
      'Permaneceram obrigatórios os acentos diferenciais de "pôde" (pretérito perfeito de poder, distinguindo-se de "pode") e "pôr" (verbo, distinguindo-se da preposição "por"). Além disso, nos verbos derivados de "ter" e "vir", a 3ª pessoa do plural exige acento circunflexo ("os laudos mantêm"; "critérios técnicos que convêm").',
    fundamentacaoLegal: 'Acordo Ortográfico da Língua Portuguesa (Decreto nº 6.583/2008) • Base IX (Acentos Diferenciais).',
    hint: 'Relembre os diferenciais abolidos (para, pelo, polo, pera) e a regra agudo (singular) vs. circunflexo (plural) nos derivados de "ter" e "vir".',
    dicaMacete: 'Sobraram obrigatórios: PÔDE, PÔR e o plural TÊM/VÊM/MANTÊM/CONVÊM! Caíram: para, pelo, pera, polo!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A forma verbal "para" (do verbo parar) perdeu o acento diferencial no Novo Acordo Ortográfico.',
      B: 'Incorreta. Com sujeitos plurais ("Os oficiais", "as equipes"), os derivados de "ter" e "vir" exigem acento circunflexo ("detêm", "intervêm").',
      C: 'Incorreta. A contração "pelo" (bem como o substantivo "pelo") não recebe mais acento diferencial.',
      D: 'Incorreta. Com sujeito singular ("O regulamento estadual"), o derivado de "ter" recebe acento agudo ("contém"), e não circunflexo.',
      E: 'Correta. Emprega com exatidão os diferenciais mantidos ("pôde" e "pôr") e o circunflexo na 3ª pessoa do plural ("mantêm" e "convêm").'
    },
    porqueErrou: {
      0: 'O verbo "para" perdeu o acento diferencial; grafa-se "para", igual à preposição.',
      1: 'No plural, os derivados de "ter" e "vir" recebem circunflexo: "detêm" e "intervêm".',
      2: 'A palavra "pelo" não possui mais acento circunflexo após o Acordo Ortográfico.',
      3: 'Sujeito singular ("O regulamento") exige acento agudo: "contém" (o circunflexo "contêm" é exclusivo do plural).'
    }
  },
  {
    id: 'base35_extra200_port_019',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Ortografia Oficial • Emprego de X/CH e G/J',
    question:
      'Segundo o Vocabulário Ortográfico da Língua Portuguesa (VOLP), assinale a alternativa em que TODAS as palavras apresentam grafia oficial correta quanto ao uso de "x/ch" e "g/j":',
    options: [
      'enxame – mecher – gorjeta – berinjela – pichar',
      'enxergar – pichar – cafajeste – majestade – tigela',
      'enxarcar – flecha – jeito – viajem (substantivo) – sarjeta',
      'mochila – enxada – jiló – privilégio – magestade',
      'pechincha – enxoval – rigidez – beringela – ultraje'
    ],
    correctIndex: 1,
    explanation:
      'Todas as palavras da alternativa B estão grafadas em exata consonância com o VOLP: "enxergar" (com X após a sílaba inicial "en-"), "pichar" (com CH), "cafajeste" e "majestade" (com J) e "tigela" (com G).',
    fundamentacaoLegal: 'Vocabulário Ortográfico da Língua Portuguesa (VOLP • Academia Brasileira de Letras).',
    hint: 'Fique atento às armadilhas clássicas de ortografia: "mexer", "encharcar" (de charco), "viagem" (substantivo), "majestade" e "berinjela".',
    dicaMacete: 'EnCHarcar vem de CHarco; meXer é com X; maJestade, cafaJeste, berinJela e gorJeta são com J; tiGela e viaGem (subst.) são com G!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O verbo correto é "mexer" (com X, após a sílaba inicial "me-", exceção apenas para "mecha" de cabelo).',
      B: 'Correta. Todas as cinco palavras ("enxergar", "pichar", "cafajeste", "majestade", "tigela") seguem rigorosamente o VOLP.',
      C: 'Incorreta. Há erro duplo: "encharcar" (derivado de "charco") escreve-se com CH, e o substantivo "viagem" grafa-se com G ("viajem" é verbo).',
      D: 'Incorreta. "Majestade" grafa-se com J, e não com G.',
      E: 'Incorreta. "Berinjela" escreve-se com J segundo o VOLP.'
    },
    porqueErrou: {
      0: 'A grafia oficial do verbo é "mexer", com X.',
      2: '"Encharcar" deriva de "charco" (CH) e o substantivo "viagem" grafa-se com G.',
      3: '"Majestade" escreve-se com J (e não com G).',
      4: '"Berinjela" escreve-se com J na ortografia oficial.'
    }
  },
  {
    id: 'base35_extra200_port_020',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Ortografia Oficial • Emprego de S, Z, SS, Ç e SC',
    question:
      'Assinale a alternativa em que TODAS as palavras estão grafadas corretamente de acordo com as normas ortográficas relativas a "s", "z", "ss", "ç" e "sc":',
    options: [
      'excessão – paralisar – ascensão – pretensão – concessão',
      'obsessão – analizar – pesquisa – distensão – discussão',
      'exceção – extenção – deslizar – apreensão – escassez',
      'ascensão – obsessão – paralisar – pretensão – exceção',
      'ressuscitar – paralizar – compreensão – repercussão – abstenção'
    ],
    correctIndex: 3,
    explanation:
      'Na alternativa D, todas as grafias seguem as raízes etimológicas e regras morfológicas oficiais: "ascensão" (SC + S), "obsessão" (S + SS), "paralisar" (com S, derivado de "paralisia"), "pretensão" (com S, correlato ao verbo "pretender" terminado em -nder) e "exceção" (com X e Ç).',
    fundamentacaoLegal: 'Vocabulário Ortográfico da Língua Portuguesa (VOLP) • Regras de Ortografia Oficial.',
    hint: 'Lembre-se das correlações verbais: verbos em -nder/-ndir formam nomes em -são (estender -> extensão; pretender -> pretensão); palavras com "s" na raiz geram verbos em -isar (análise -> analisar; paralisia -> paralisar).',
    dicaMacete: 'ParaliSia → paraliSar | AnáliSe → analiSar | -NDER → -SÃO (estender → extensão, pretender → pretensão) | ExceÇão é com Ç!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A grafia oficial é "exceção" (com Ç), e não "excessão".',
      B: 'Incorreta. Como "análise" tem S na raiz, o verbo correspondente grafa-se "analisar" (com S).',
      C: 'Incorreta. Correlato a "estender" (-nder), o substantivo grafa-se "extensão" (com S), e não "extenção".',
      D: 'Correta. "Ascensão", "obsessão", "paralisar", "pretensão" e "exceção" apresentam grafia integralmente exata.',
      E: 'Incorreta. Derivado de "paralisia" (com S), o verbo grafa-se "paralisar", e não "paralizar".'
    },
    porqueErrou: {
      0: 'Não existe "excessão": o substantivo correto é "exceção" (com Ç).',
      1: 'O verbo derivado de "análise" escreve-se com S: "analisar".',
      2: 'O correto é "extensão" (com S, seguindo a regra dos derivados de verbos em -nder).',
      4: 'Como "paralisia" possui S na última sílaba do radical, o verbo é "paralisar" (com S).'
    }
  },
  {
    id: 'base35_extra200_port_021',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Tipologia e Gêneros Textuais • Marcas Linguísticas e Finalidade Comunicativa',
    question:
      'Leia o excerto retirado de um protocolo de atuação policial:\n"Ao chegar ao local de crime, isole imediatamente o perímetro com fita zebrada, impeça o acesso de pessoas não autorizadas, preserve integralmente os vestígios sem manuseá-los e acione a central para requisição da perícia criminal."\nConsiderando as marcas linguísticas predominantes (uso sistemático do modo imperativo e sequenciamento de procedimentos voltados a dirigir a conduta do leitor), a tipologia textual predominante nesse trecho é:',
    options: [
      'descritiva, pois retrata propriedades estáticas do ambiente sem progressão de ações.',
      'narrativa, visto que relata acontecimentos pretéritos vivenciados por personagens em um enredo.',
      'dissertativo-argumentativa, pois sustenta uma tese opinativa por meio de provas e contra-argumentos.',
      'expositiva, uma vez que se limita a explicar conceitos teóricos com distanciamento impessoal.',
      'injuntiva, uma vez que prescreve condutas e orienta passo a passo o comportamento do interlocutor.'
    ],
    correctIndex: 4,
    explanation:
      'A tipologia textual injuntiva (ou instrucional) caracteriza-se pela função conativa/apelativa voltada a orientar, prescrever ou determinar ações ao destinatário, utilizando de forma recorrente verbos no modo imperativo ("isole", "impeça", "preserve", "acione"), típica de manuais técnicos, protocolos operacionais, receitas e regulamentos.',
    fundamentacaoLegal: 'Linguística Textual • Tipologia Textual e Gêneros Discursivos (Marcuschi; Koch).',
    hint: 'Repare na sequência de verbos no imperativo ("isole", "impeça", "preserve", "acione") indicando o que o leitor deve fazer.',
    dicaMacete: 'Verbos no imperativo + instruções/ordens de procedimento (manual, protocolo, bula, receita) = Tipologia INJUNTIVA!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A descrição focaliza características físicas ou psicológicas com predomínio de adjetivos e verbos de estado, e não comandos operacionais.',
      B: 'Incorreta. Não há relato de fato ocorrido no passado com narrador, conflito e desfecho.',
      C: 'Incorreta. Não há defesa persuasiva de um ponto de vista controverso com tese e argumentação.',
      D: 'Incorreta. O texto não apenas informa ou define conceitos; ele ordena e instrui condutas concretas.',
      E: 'Correta. O emprego encadeado de verbos no imperativo prescrevendo procedimentos operacionais define a tipologia injuntiva.'
    },
    porqueErrou: {
      0: 'O trecho não descreve o cenário; ele comanda ações operacionais a serem cumpridas.',
      1: 'Não se narra uma história passada; prescrevem-se passos futuros de conduta.',
      2: 'Não existe tese controversa sendo debatida, mas sim ordens objetivas de procedimento.',
      3: 'Textos puramente expositivos explicam conceitos de modo informativo, sem comandar o leitor com imperativos.'
    }
  },
  {
    id: 'base35_extra200_port_022',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Reescrita de Frases • Preservação de Sentido e Correção Gramatical',
    question:
      'Observe o período original:\n"Conquanto os recursos logísticos fossem limitados, a corporação ampliou o policiamento comunitário sem comprometer o atendimento às ocorrências emergenciais."\nAssinale a alternativa que reescreve o período mantendo integralmente o sentido original e a correção gramatical:',
    options: [
      'Uma vez que os recursos logísticos eram limitados, a corporação ampliou o policiamento comunitário, comprometendo o atendimento emergencial.',
      'A despeito de os recursos logísticos serem limitados, a corporação expandiu o policiamento comunitário sem prejudicar o atendimento às ocorrências emergenciais.',
      'Porquanto os recursos logísticos fossem limitados, a corporação ampliou o policiamento comunitário, não obstante tenha comprometido o atendimento emergencial.',
      'Ainda que os recursos logísticos sejam limitados, a corporação ampliará o policiamento comunitário sem comprometer o atendimento às emergências.',
      'Apesar dos recursos logísticos serem limitados, a corporação ampliou o policiamento comunitário; portanto, não comprometeu o atendimento às emergências.'
    ],
    correctIndex: 1,
    explanation:
      '"Conquanto" é conjunção subordinativa concessiva (= embora, apesar de, a despeito de). A alternativa B preserva a concessão com a locução "A despeito de", respeita a proibição normativa de contrair a preposição com o sujeito do infinitivo ("de os recursos... serem"), e mantém o sentido com sinônimos fiéis ("expandiu" e "sem prejudicar").',
    fundamentacaoLegal: 'Gramática Normativa • Reescrita, Valores das Conjunções e Contração Antes de Sujeito do Infinitivo.',
    hint: 'Atenção à diferença clássica entre "conquanto" (concessiva) e "porquanto" (causal/explicativa), além da regra de não contrair preposição + artigo do sujeito do infinitivo.',
    dicaMacete: 'CONquanto = CONcessão (embora, a despeito de); PORquanto = PORque (causa)! E NUNCA contraia "de + os" quando "os..." for sujeito do infinitivo!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Altera concessão para causa ("Uma vez que") e inverte o sentido final ("comprometendo" em vez de "sem comprometer").',
      B: 'Correta. Preserva a relação concessiva ("A despeito de"), evita a contração indevida antes de sujeito de infinitivo ("de os recursos... serem") e mantém intacto o sentido.',
      C: 'Incorreta. Troca a concessiva "conquanto" pela causal "porquanto" e inverte o sentido da segunda parte.',
      D: 'Incorreta. Altera o tempo verbal do passado para presente/futuro ("sejam" / "ampliará"), modificando a referência temporal do período original.',
      E: 'Incorreta. Comete contração condenada pela norma culta antes de sujeito de infinitivo ("Apesar dos recursos serem") e insere valor conclusivo ("portanto") inexistente no original.'
    },
    porqueErrou: {
      0: 'Substituiu ideia de concessão por causa e negou a preservação do atendimento emergencial.',
      2: '"Porquanto" equivale a "porque" (causa), nunca a "conquanto" (concessão); além disso, alterou o sentido final.',
      3: 'Mudar os verbos do pretérito para o futuro altera o sentido factual da frase original.',
      4: 'Na norma-padrão não se contrai a preposição com o artigo do sujeito do infinitivo ("Apesar de os recursos serem"), e "portanto" criou relação conclusiva inexistente.'
    }
  },
  {
    id: 'base35_extra200_port_023',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Verbos • Tempos Compostos e Correlação Verbal',
    question:
      'A correlação verbal assegura coerência lógico-temporal entre as formas verbais das orações de um mesmo período. Assinale a alternativa que apresenta correlação verbal e flexão integralmente adequadas à norma-padrão:',
    options: [
      'Se o efetivo tivesse recebido o alerta mais cedo, interceptava imediatamente o veículo na barreira.',
      'Quando o candidato concluir todas as etapas e manter conduta ilibada, tomaria posse no cargo público.',
      'Caso a corregedoria requeresse as gravações de câmera, o batalhão entregará os arquivos no mesmo dia.',
      'Se os técnicos houvessem revisado os rádios antes da operação, não teria ocorrido falha de comunicação durante o cerco.',
      'Embora o comando já tenha definido a escala mensal, era imprescindível que todos os sargentos compareçam ontem à reunião.'
    ],
    correctIndex: 3,
    explanation:
      'A alternativa D emprega perfeitamente o pretérito mais-que-perfeito composto do subjuntivo ("Se... houvessem revisado") em correlação rigorosa com o futuro do pretérito composto do indicativo ("teria ocorrido", no singular concordando com o sujeito "falha de comunicação"), expressando hipótese irrealizada no passado e sua consequência hipotética.',
    fundamentacaoLegal: 'Gramática Normativa • Correlação de Tempos e Modos Verbais (Bechara; Cunha & Cintra).',
    hint: 'Associe corretamente: Imperfeito/Mais-que-perfeito do Subjuntivo ↔ Futuro do Pretérito; Futuro do Subjuntivo ↔ Futuro do Presente.',
    dicaMacete: 'SE + -SSE / HOUVESSE + particípio ↔ -RIA / TERIA + particípio! QUANDO + futuro do subjuntivo (mantiver) ↔ futuro do presente (tomará)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A norma culta rigorosa exige futuro do pretérito ("teria interceptado" ou "interceptaria") em correlação com "tivesse recebido", evitando o uso coloquial do imperfeito ("interceptava").',
      B: 'Incorreta. O futuro do subjuntivo de "manter" é "mantiver" (não "manter"), e a correlação exige futuro do presente ("tomará"), não futuro do pretérito ("tomaria").',
      C: 'Incorreta. O pretérito imperfeito do subjuntivo ("requeresse") correlaciona-se com o futuro do pretérito ("entregaria"), e não com o futuro do presente ("entregará").',
      D: 'Correta. Correlaciona com precisão o pretérito mais-que-perfeito composto do subjuntivo ("houvessem revisado") ao futuro do pretérito composto do indicativo ("teria ocorrido").',
      E: 'Incorreta. Há grave incompatibilidade temporal entre "era" (passado), "compareçam" (presente do subjuntivo) e o advérbio "ontem" (o correto seria "tivessem comparecido" ou "comparecessem").'
    },
    porqueErrou: {
      0: 'Na norma-padrão, "Se tivesse recebido" pede "teria interceptado" (ou "interceptaria"), não "interceptava".',
      1: 'O verbo "manter" conjuga-se "mantiver" no futuro do subjuntivo, e o correlato adequado é "tomará".',
      2: '"Caso requeresse" (imperfeito do subjuntivo) exige "entregaria" (futuro do pretérito), não "entregará".',
      4: 'O presente do subjuntivo "compareçam" é incompatível com o passado "era" e com o advérbio "ontem".'
    }
  },
  {
    id: 'base35_extra200_port_024',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Vozes Verbais • Transposição com Pronomes Oblíquos',
    question:
      'Considere a oração na voz ativa:\n"O corregedor encaminhou-os imediatamente à autoridade judiciária."\nAssinale a alternativa que efetua a transposição rigorosamente correta desse período para a voz passiva analítica:',
    options: [
      'Eles foram encaminhados imediatamente à autoridade judiciária pelo corregedor.',
      'A autoridade judiciária foi encaminhada imediatamente a eles pelo corregedor.',
      'Eles eram encaminhados imediatamente à autoridade judiciária pelo corregedor.',
      'Encaminharam-se imediatamente à autoridade judiciária pelo corregedor.',
      'Eles tinham sido encaminhados imediatamente à autoridade judiciária pelo corregedor.'
    ],
    correctIndex: 0,
    explanation:
      'Na transposição para a voz passiva analítica: o objeto direto pronominal oblíquo ("os") converte-se no sujeito paciente com pronome reto ("Eles"); o verbo "encaminhou" (pretérito perfeito simples do indicativo) passa para "ser" no mesmo tempo + particípio concordando com o sujeito ("foram encaminhados"); o objeto indireto ("à autoridade judiciária") e o adjunto adverbial ("imediatamente") permanecem intactos; e o sujeito agente ("O corregedor") torna-se agente da passiva ("pelo corregedor").',
    fundamentacaoLegal: 'Gramática Normativa • Conversão de Voz Ativa em Voz Passiva Analítica.',
    hint: 'Transforme o pronome objeto direto ("os") em sujeito ("Eles"), mantenha o mesmo tempo verbal (pretérito perfeito) e nunca promova o objeto indireto a sujeito!',
    dicaMacete: 'Voz passiva mantém o MESMO tempo verbal (encaminhou → foram encaminhados) e só promove Objeto DIRETO ("os" → "Eles") a sujeito!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. Converte "os" em sujeito "Eles", preserva o pretérito perfeito ("foram encaminhados"), mantém o objeto indireto e explicita o agente da passiva ("pelo corregedor").',
      B: 'Incorreta. Promoveu indevidamente o objeto indireto ("à autoridade judiciária") à posição de sujeito paciente, alterando totalmente o sentido.',
      C: 'Incorreta. Trocou o tempo verbal de pretérito perfeito ("foram") para pretérito imperfeito ("eram").',
      D: 'Incorreta. Empregou estrutura sintética com "se" (não analítica), gerando ambiguidade reflexiva e mantendo indevidamente agente da passiva explícito.',
      E: 'Incorreta. Modificou o tempo verbal para pretérito mais-que-perfeito composto ("tinham sido encaminhados"), quando o original está no pretérito perfeito simples.'
    },
    porqueErrou: {
      1: 'Objeto indireto ("à autoridade judiciária") não vira sujeito paciente na conversão para a voz passiva.',
      2: 'A forma "eram encaminhados" está no pretérito imperfeito, violando a equivalência com o pretérito perfeito "encaminhou".',
      3: 'O enunciado pede voz passiva analítica (auxiliar ser + particípio), e não sintética com "se".',
      4: '"Tinham sido encaminhados" corresponde ao mais-que-perfeito composto, alterando o tempo original.'
    }
  },
  {
    id: 'base35_extra200_port_025',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Morfossintaxe • Funções da Partícula "SE"',
    question:
      'O vocábulo "se" é um dos mais versáteis da Língua Portuguesa e recorrente em provas do Instituto AOCP. Assinale a alternativa em que a partícula "se" destacada funciona como PARTE INTEGRANTE DO VERBO (verbo essencialmente pronominal):',
    options: [
      'Alugam-SE galpões logísticos nas proximidades do complexo portuário.',
      'Necessita-SE de investimentos contínuos em tecnologia de inteligência policial.',
      'O suspeito arrependeu-SE tardiamente da conduta praticada durante a fiscalização.',
      'Os dois oficiais cumprimentaram-SE cordialmente após o encerramento da solenidade.',
      'O comando reforçará o policiamento na orla SE houver aumento expressivo de visitantes.'
    ],
    correctIndex: 2,
    explanation:
      'O verbo "arrepender-se" é essencialmente pronominal (não se conjuga sem pronome oblíquo átono de mesma pessoa que o sujeito — assim como "queixar-se", "suicidar-se", "dignar-se" e "apiedar-se"). Nesses verbos, o "se" não desempenha função sintática autônoma, atuando como parte integrante do verbo (PIV).',
    fundamentacaoLegal: 'Gramática Normativa • Classificação Morfossintática da Partícula "SE" (Bechara; Rocha Lima).',
    hint: 'Procure o verbo que só existe conjugado com pronome oblíquo (não faz sentido dizer que alguém "arrependeu" outra pessoa).',
    dicaMacete: 'Verbos de sentimento/atitude que só existem com pronome (arrepender-se, queixar-se, orgulhar-se, dignar-se) = SE é Parte Integrante do Verbo!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Com verbo transitivo direto ("alugar") e sujeito paciente ("galpões logísticos"), o "se" é pronome apassivador ("Galpões são alugados").',
      B: 'Incorreta. Com verbo transitivo indireto ("necessitar de"), o "se" atua como índice de indeterminação do sujeito.',
      C: 'Correta. "Arrepender-se" é verbo essencialmente pronominal; logo, o "se" constitui parte integrante do verbo.',
      D: 'Incorreta. Em "cumprimentaram-se" (= um ao outro), o "se" é pronome reflexivo com valor recíproco (função de objeto direto).',
      E: 'Incorreta. Introduz hipótese/condição ("caso haja aumento"), classificando-se como conjunção subordinativa condicional.'
    },
    porqueErrou: {
      0: '"Alugam-se galpões" equivale a "Galpões são alugados": o "se" é pronome apassivador.',
      1: 'Verbo transitivo indireto ("necessitar de") + "se" configura índice de indeterminação do sujeito.',
      3: 'Em "cumprimentaram-se", há ação mútua (um cumprimentou o outro), sendo "se" pronome recíproco.',
      4: 'Aqui "se" equivale a "caso", atuando como conjunção subordinativa condicional.'
    }
  },
  // =========================================================================
  // HISTÓRIA DE PERNAMBUCO (25 QUESTÕES — ZERO GEOGRAFIA)
  // =========================================================================
  {
    id: 'base35_extra200_hist_001',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Colonização e Administração • Foral de Olinda (1537) e Capitania de Pernambuco',
    question:
      'Outorgado em 12 de março de 1537 pelo primeiro donatário Duarte Coelho, o Foral de Olinda constitui um marco jurídico-administrativo fundamental da História de Pernambuco colonial porque:',
    options: [
      'decretou a extinção imediata do sistema de capitanias hereditárias e instituiu o Governo-Geral sediado em Olinda.',
      'estabeleceu a livre exportação de pau-brasil e açúcar diretamente para os portos holandeses sem interferência da Coroa portuguesa.',
      'formalizou a condição de vila de Olinda, delimitou seu termo e rocio públicos, organizou a distribuição de terras urbanas e regulou direitos e servidões dos moradores.',
      'criou a primeira comarca independente de Alagoas, desmembrando-a do território da Nova Lusitânia ainda no século XVI.',
      'outorgou a elevação simultânea do povoado do Recife à categoria de cidade-capital da Capitania de Pernambuco.'
    ],
    correctIndex: 2,
    explanation:
      'Concedido por Duarte Coelho em 12 de março de 1537 (dois anos após sua chegada em 1535), o Foral de Olinda é considerado o documento fundador da organização municipal olindense: confirmou Olinda como vila e sede da Capitania de Pernambuco (Nova Lusitânia), definiu seus limites territoriais e terras de uso comum (rocio, fontes, pastos e lenha), e normatizou a concessão de terrenos e obrigações administrativas dos colonos.',
    fundamentacaoLegal: 'Historiografia de Pernambuco • Foral de Olinda (12/03/1537) e Administração Donatarial (Duarte Coelho).',
    hint: 'Lembre-se do papel das cartas de foral municipais na consolidação das vilas coloniais portuguesas no século XVI.',
    dicaMacete: '1534 = Carta de Doação | 1535 = Chegada de Duarte Coelho | 12/03/1537 = FORAL DE OLINDA (organização da vila, termo e rocio)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O Governo-Geral só foi criado em 1548 (com sede em Salvador, sob Tomé de Sousa) e não extinguiu imediatamente as capitanias hereditárias.',
      B: 'Incorreta. O pacto colonial reservava o monopólio comercial à Coroa portuguesa, proibindo comércio direto independente com outras potências.',
      C: 'Correta. O Foral de Olinda (1537) consolidou a vila como núcleo administrativo, definindo limites, bens comunais (rocio, águas, matas) e deveres dos moradores.',
      D: 'Incorreta. O desmembramento de Alagoas só ocorreu em 1817, como retaliação de D. João VI à Revolução Pernambucana.',
      E: 'Incorreta. O Recife permaneceu como povoado portuário subordinado a Olinda por mais de um século e meio, só sendo elevado a vila em 1709/1710.'
    },
    porqueErrou: {
      0: 'O Governo-Geral foi criado em 1548 em Salvador (Bahia), não em 1537 em Olinda.',
      1: 'O monopólio metropolitano português vigorava sobre o pau-brasil e o comércio colonial.',
      3: 'Alagoas só foi separada de Pernambuco em setembro de 1817.',
      4: 'O Recife era apenas o porto de Olinda no século XVI; sua emancipação como vila originou a Guerra dos Mascates (1710–1711).'
    }
  },
  {
    id: 'base35_extra200_hist_002',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Povos Indígenas em Pernambuco • Caetés, Tabajaras e Conquista Colonial',
    question:
      'No processo de ocupação quinhentista da Capitania de Pernambuco, as relações entre os colonizadores portugueses e os povos indígenas litorâneos foram marcadas por alianças estratégicas e violentos conflitos. Sobre a atuação de Tabajaras e Caetés nesse período, assinale a alternativa historicamente correta:',
    options: [
      'A aliança com os Tabajaras — simbolizada pela união de Jerônimo de Albuquerque com Maria do Espírito Santo Arco Verde — fortaleceu os colonos contra a resistência armada dos Caetés, posteriormente alvo de "guerra justa" após a morte do bispo D. Pero Fernandes Sardinha.',
      'Os Caetés submeteram-se pacificamente a Duarte Coelho logo em 1535, cedendo o território de Olinda sem conflitos em troca do monopólio da coleta de pau-brasil.',
      'Os Tabajaras uniram-se aos traficantes franceses e expulsaram definitivamente os portugueses de Igarassu até a chegada dos holandeses em 1630.',
      'O episódio do naufrágio e morte do bispo D. Pero Fernandes Sardinha (1556) levou a Coroa portuguesa a decretar a proibição absoluta da escravização indígena em Pernambuco.',
      'Caetés e Tabajaras formavam uma confederação unificada que impediu a implantação de engenhos de açúcar na Zona da Mata pernambucana durante todo o século XVI.'
    ],
    correctIndex: 0,
    explanation:
      'Para viabilizar a colonização da Nova Lusitânia, os portugueses combinaram guerra de extermínio contra os Caetés (hostis à ocupação e frequentemente articulados com contrabandistas franceses) com a aliança política e matrimonial junto aos Tabajaras — destacada pela união do cunhado de Duarte Coelho, Jerônimo de Albuquerque, com a indígena batizada Maria do Espírito Santo Arco Verde. Em 1556, a morte e antropofagia do primeiro bispo do Brasil, D. Pero Fernandes Sardinha, pelos Caetés na costa sul da capitania serviu de pretexto para a decretação da "guerra justa" (1562), legitimando sua escravização e dizimação.',
    fundamentacaoLegal: 'Historiografia Colonial de Pernambuco • Contatos Interétnicos: Tabajaras, Caetés e Guerra Justa.',
    hint: 'Associe corretamente qual grupo estabeleceu aliança matrimonial com Jerônimo de Albuquerque e qual grupo protagonizou o episódio do bispo Sardinha.',
    dicaMacete: 'TABAJARAS = aliança (Arco Verde + Jerônimo de Albuquerque); CAETÉS = resistência + episódio do Bispo Sardinha (1556) → Guerra Justa!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. Sintetiza com precisão a aliança luso-tabajara (Arco Verde/Jerônimo de Albuquerque) e a ofensiva de "guerra justa" desencadeada contra os Caetés após 1556.',
      B: 'Incorreta. Os Caetés ofereceram intensa resistência militar aos portugueses desde o desembarque em 1535, incluindo o cerco a Igarassu.',
      C: 'Incorreta. Os Tabajaras aliaram-se aos portugueses (não os expulsaram de Igarassu), ajudando a garantir a sobrevivência inicial da colônia.',
      D: 'Incorreta. O efeito foi exatamente o oposto: o episódio justificou a carta régia / sentença de "guerra justa" que liberou a escravização generalizada dos Caetés.',
      E: 'Incorreta. Tabajaras e Caetés mantinham rivalidades entre si (exploradas pelos portugueses), e Pernambuco tornou-se o maior polo açucareiro do século XVI.'
    },
    porqueErrou: {
      1: 'Os Caetés não se submeteram pacificamente; foram o principal foco de resistência indígena no litoral pernambucano.',
      2: 'Os Tabajaras foram aliados (e não algozes) dos colonos portugueses na consolidação de Igarassu e Olinda.',
      3: 'A morte do bispo Sardinha serviu justamente para legitimar a escravização e o extermínio dos Caetés por meio da "guerra justa".',
      4: 'Ao contrário, a Zona da Mata pernambucana prosperou rapidamente com dezenas de engenhos já no século XVI.'
    }
  },
  {
    id: 'base35_extra200_hist_003',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Povos Indígenas no Sertão • Confederação dos Cariris (Guerra dos Bárbaros)',
    question:
      'Entre o final do século XVII e as primeiras décadas do século XVIII, a expansão das fazendas de gado pelo interior nordestino — impulsionada por grandes sesmeiros como a Casa da Torre — provocou forte reação armada de povos indígenas sertanejos, episódio conhecido como Guerra dos Bárbaros ou Confederação dos Cariris. Sobre esse conflito, é correto afirmar que:',
    options: [
      'consistiu em uma rebelião exclusivamente litorânea liderada pelos senhores de engenho de Olinda contra o aumento dos impostos sobre o açúcar.',
      'resultou na criação imediata de uma república indígena autônoma reconhecida pela Coroa portuguesa no vale do São Francisco.',
      'foi deflagrado por tropas holandesas da WIC que retornaram ao sertão pernambucano após a Capitulação do Campo do Taborda.',
      'teve caráter estritamente pacífico, restringindo-se a negociações diplomáticas mediadas pelos jesuítas sem confronto armado.',
      'envolveu a resistência de etnias genericamente chamadas de "tapuias" (como Cariris, Janduís e Tarairius) contra a expropriação de suas terras pela pecuária extensiva, sendo reprimida por forças coloniais e bandeirantes paulistas contratados.'
    ],
    correctIndex: 4,
    explanation:
      'A chamada Guerra dos Bárbaros (ou Confederação dos Cariris, c. 1683–1713) expressou a longa e feroz resistência armada de diversos povos indígenas do sertão nordestino (classificados pelos portugueses como "tapuias", entre eles Cariris, Janduís, Paiacus e Tarairius) contra a usurpação de suas terras e fontes d\'água pelo avanço da pecuária extensiva (como os currais da Casa da Torre). Diante da dificuldade das milícias locais, as autoridades coloniais contrataram bandeirantes paulistas — como Domingos Jorge Velho e Matias Cardoso de Almeida — para esmagar a resistência.',
    fundamentacaoLegal: 'Historiografia do Nordeste Colonial • Guerra dos Bárbaros / Confederação dos Cariris (Pedro Puntoni; Capistrano de Abreu).',
    hint: 'Relacione o avanço do gado no interior (sertão) ao choque com os povos "tapuias" e à contratação de bandeirantes paulistas pela Coroa.',
    dicaMacete: 'Confederação dos Cariris / Guerra dos Bárbaros = PECUÁRIA no sertão x povos TAPUIAS (Cariris, Janduís) + repressão por BANDEIRANTES paulistas!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Não foi um levante de senhores de engenho no litoral, mas resistência indígena no sertão frente à expansão pecuarista.',
      B: 'Incorreta. O conflito terminou com violenta subjugação, dizimação e aldeamento compulsório dos povos indígenas sertanejos.',
      C: 'Incorreta. Os holandeses já haviam sido expulsos definitivamente em 1654 e não patrocinaram a Confederação dos Cariris no final do século XVII.',
      D: 'Incorreta. Foi uma das guerras mais prolongadas e sangrentas do período colonial brasileiro, estendendo-se por décadas.',
      E: 'Correta. Identifica com precisão a causa econômica (expansão da pecuária sobre territórios indígenas), os sujeitos ("tapuias" como Cariris e Janduís) e a repressão com auxílio de bandeirantes.'
    },
    porqueErrou: {
      0: 'O palco do conflito foi o sertão pecuarista, e os protagonistas da resistência foram povos indígenas sertanejos.',
      1: 'Nunca houve reconhecimento de república indígena independente; a Coroa respondeu com guerra de extermínio e aldeamentos.',
      2: 'Os holandeses não retornaram ao sertão pernambucano após 1654.',
      3: 'A Guerra dos Bárbaros foi marcada por emboscadas, destruição de fazendas e campanhas militares violentíssimas.'
    }
  },
  {
    id: 'base35_extra200_hist_004',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Quilombos e Resistência Negra • Palmares, Ganga Zumba e o Tratado de Cucaú (1678)',
    question:
      'Instalado na Serra da Barriga — então território da Capitania de Pernambuco —, o Quilombo dos Palmares resistiu por quase um século ao sistema escravista. Sobre a liderança de Ganga Zumba e o Tratado de Cucaú (1678), assinale a alternativa correta:',
    options: [
      'O Tratado de Cucaú determinou a abolição integral da escravidão em toda a Capitania de Pernambuco em troca do encerramento dos ataques aos engenhos.',
      'Firmado entre Ganga Zumba e o governador de Pernambuco Pedro de Almeida, o acordo concedia terras no vale do Cucaú e alforria apenas aos palmarinos nascidos livres em Palmares, mantendo a escravidão para os fugitivos e provocando o rompimento liderado por Zumbi.',
      'Ganga Zumba recusou qualquer negociação diplomática com as autoridades do Recife, sendo o Acordo de Cucaú assinado unilateralmente por Zumbi dos Palmares.',
      'O acordo garantiu aos quilombolas o controle exclusivo do porto do Recife e o direito de eleger representantes na Câmara de Olinda.',
      'O Tratado de Cucaú foi mediado por Maurício de Nassau em 1640, durante o auge do domínio holandês em Pernambuco.'
    ],
    correctIndex: 1,
    explanation:
      'Em 1678, após décadas de expedições militares desgastantes, o chefe supremo de Palmares, Ganga Zumba, celebrou em Recife com o governador de Pernambuco, Pedro de Almeida, o Acordo (Tratado) de Cucaú. O pacto oferecia terras no vale do Cucaú (em Serinhaém) e reconhecia a liberdade somente dos nascidos em Palmares, exigindo a devolução ou submissão dos africanos fugidos dos engenhos. Essa cláusula provocou forte dissidência interna liderada por Zumbi, que rejeitou a submissão à Coroa e manteve a resistência armada na Serra da Barriga.',
    fundamentacaoLegal: 'Historiografia de Pernambuco • Quilombo dos Palmares e Acordo de Cucaú (1678) (Décio Freitas; Flávio Gomes).',
    hint: 'Recorde quem assinou o acordo de 1678 com o governador Pedro de Almeida e por que Zumbi se opôs frontalmente aos seus termos.',
    dicaMacete: '1678 = GANGA ZUMBA + Gov. Pedro de Almeida = Acordo de CUCAÚ (liberdade só aos nascidos em Palmares → ZUMBI rompe e resiste)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Coroa jamais cogitou abolir a escravidão em Pernambuco no século XVII; o acordo restringia a liberdade aos nascidos em Palmares.',
      B: 'Correta. Descreve com fidelidade os signatários (Ganga Zumba e Pedro de Almeida), os termos restritivos de Cucaú e a ruptura encabeçada por Zumbi.',
      C: 'Incorreta. Os papéis estão invertidos: foi Ganga Zumba quem negociou o pacto de Cucaú, e Zumbi quem o rejeitou.',
      D: 'Incorreta. Os palmarinos não receberam controle portuário nem assentos na Câmara de Olinda, mas sim um aldeamento controlado sob jurisdição colonial.',
      E: 'Incorreta. O Acordo de Cucaú ocorreu em 1678, mais de duas décadas após a expulsão definitiva dos holandeses (1654).'
    },
    porqueErrou: {
      0: 'O acordo de Cucaú não aboliu a escravidão; pelo contrário, obrigava à entrega de novos fugitivos.',
      2: 'Quem aceitou negociar o acordo de 1678 foi Ganga Zumba; Zumbi liderou a ala intransigente que rejeitou o pacto.',
      3: 'Não houve concessão de poder portuário ou representação na Câmara de Olinda.',
      4: 'Maurício de Nassau governou entre 1637 e 1644; o Tratado de Cucaú é de 1678, sob governo luso-pernambucano.'
    }
  },
  {
    id: 'base35_extra200_hist_005',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Quilombos e Palmares • Zumbi e as Expedições de Pernambuco (1687–1695)',
    question:
      'Após a ruptura do Acordo de Cucaú e a ascensão de Zumbi dos Palmares à chefia do Mocambo do Macaco, as autoridades coloniais de Pernambuco intensificaram os esforços militares para destruir o quilombo. Sobre a fase final da guerra contra Palmares, assinale a alternativa correta:',
    options: [
      'A destruição da cerca real do Macaco ocorreu exclusivamente por meio de bloqueio naval promovido pela esquadra holandesa no rio São Francisco.',
      'O governo de Pernambuco contratou tropas mercenárias francesas sediadas no Maranhão, que prenderam Zumbi em 1678 e o deportaram para Lisboa.',
      'Zumbi aceitou render-se pacificamente ao governador Caetano de Melo e Castro em 1694, recebendo sesmaria na Zona da Mata Sul.',
      'Diante do fracasso de expedições anteriores, o governo de Pernambuco contratou o bandeirante paulista Domingos Jorge Velho — apoiado por tropas locais como as de Bernardo Vieira de Melo —, culminando na destruição do Macaco em 1694 e na morte de Zumbi em 20 de novembro de 1695.',
      'A queda de Palmares encerrou imediatamente todas as formas de fuga e resistência escrava em Pernambuco durante o século XVIII.'
    ],
    correctIndex: 3,
    explanation:
      'Após sucessivos malogros de expedições luso-pernambucanas (inclusive a de Fernão Carrilho), o governador de Pernambuco João da Cunha Souto Maior firmou contrato (1687) com o bandeirante paulista Domingos Jorge Velho — prometendo-lhe sesmarias, soldo e parcela dos prisioneiros. Com reforço decisivo de milícias pernambucanas comandadas por Bernardo Vieira de Melo e Sebastião Dias, a ofensiva com artilharia derrubou a cerca real do Macaco em fevereiro de 1694. Zumbi escapou ferido, mas foi delatado, emboscado e morto em 20 de novembro de 1695, tendo sua cabeça exposta no Pátio do Carmo, no Recife.',
    fundamentacaoLegal: 'Historiografia de Pernambuco • Destruição de Palmares (1694) e Morte de Zumbi (20/11/1695).',
    hint: 'Associe a ofensiva final contra Palmares ao contrato firmado pelo governo de Pernambuco com um famoso bandeirante paulista e à data da Consciência Negra.',
    dicaMacete: 'Gov. de PE contrata DOMINGOS JORGE VELHO (+ Bernardo Vieira de Melo) → queda do Macaco (1694) → morte de Zumbi (20/11/1695)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Não houve esquadra holandesa envolvida (os holandeses haviam partido em 1654), e Palmares localizava-se em área serrana interiorana.',
      B: 'Incorreta. Não foram mercenários franceses, nem Zumbi foi deportado para Lisboa; ele combateu até ser morto em emboscada em 1695.',
      C: 'Incorreta. Zumbi jamais se rendeu nem recebeu sesmaria; manteve a resistência armada até sua morte em 1695.',
      D: 'Correta. Sintetiza com rigor histórico o contrato de Domingos Jorge Velho pelo governo pernambucano, o apoio de forças locais (Bernardo Vieira de Melo), a queda de 1694 e a morte de Zumbi em 20/11/1695.',
      E: 'Incorreta. Fugas, rebeliões e formação de novos mocambos (como os quilombos do Catucá no século XIX) continuaram a marcar a história de Pernambuco.'
    },
    porqueErrou: {
      0: 'Os holandeses já não estavam em Pernambuco na década de 1690, e a guerra foi terrestre na Serra da Barriga.',
      1: 'O contratado foi o bandeirante paulista Domingos Jorge Velho, e Zumbi foi morto em 1695, não deportado em 1678.',
      2: 'Zumbi nunca aceitou rendição; após escapar em 1694, continuou a resistência até a emboscada de 20/11/1695.',
      4: 'A resistência escrava prosseguiu fortemente em Pernambuco nos séculos XVIII e XIX (ex.: Quilombo do Catucá).'
    }
  },
  {
    id: 'base35_extra200_hist_006',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Economia Açucareira Colonial • Engenhos, Casa-Grande, Senzala e Estrutura Social',
    question:
      'A historiografia sobre a sociedade açucareira pernambucana dos séculos XVI e XVII demonstra que o engenho banguê não se resumia apenas à polaridade entre o senhor da Casa-Grande e os africanos escravizados da Senzala. Sobre a organização produtiva e social dos engenhos coloniais em Pernambuco, assinale a alternativa correta:',
    options: [
      'Toda a cana moída nos engenhos pernambucanos era cultivada exclusivamente por trabalhadores europeus assalariados, reservando-se os escravizados apenas aos serviços domésticos.',
      'A Casa-Grande restringia-se a funções residenciais simples, sem qualquer papel político, religioso ou jurídico nas decisões locais da capitania.',
      'A economia açucareira prescindiu inteiramente de capitais mercantis europeus, sendo autofinanciada desde o início pela venda de ouro extraído no Sertão.',
      'A unidade açucareira adotava trabalho assalariado igualitário, eliminando hierarquias entre proprietários de engenho, lavradores e artesãos.',
      'Embora sustentada pela exploração majoritária do trabalho escravizado nos canaviais e nas casas de moenda e caldeiras, a produção açucareira articulava também lavradores de cana (em regime de parceria/arrendamento) e trabalhadores livres assalariados especializados, como o mestre de açúcar e o purgador.'
    ],
    correctIndex: 4,
    explanation:
      'O engenho colonial pernambucano constituía um complexo agroindustrial hierarquizado: sua base produtiva era o trabalho compulsório de africanos escravizados (alojados na senzala), submetidos a jornadas exaustivas no corte da cana, na moenda e nas fornalhas. Contudo, ao lado dessa polaridade central (Casa-Grande e Senzala), operavam segmentos intermediários indispensáveis, como os lavradores de cana ("partidos" de cana moídos no engenho do senhor em troca de parcela do açúcar) e trabalhadores livres especializados remunerados — com destaque para o mestre de açúcar (técnico responsável pelo ponto do melado), o purgador, o feitor, o carpinteiro e o capelão.',
    fundamentacaoLegal: 'Historiografia Econômica Colonial • Estrutura dos Engenhos Açucareiros (Stuart Schwartz; Gilberto Freyre; Evaldo Cabral de Mello).',
    hint: 'Lembre-se de quem eram os "lavradores de cana" e os profissionais técnicos remunerados (como o mestre de açúcar) dentro do engenho colonial.',
    dicaMacete: 'Engenho = Escravizados (base produtiva) + Lavradores de cana (parceiros/arrendatários) + Técnicos livres assalariados (Mestre de Açúcar, Purgador)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A força de trabalho predominante nos canaviais e no fabrico do açúcar era africana escravizada, não europeia assalariada.',
      B: 'Incorreta. Como destacou Gilberto Freyre e a historiografia colonial, a Casa-Grande era centro de poder político, patriarcal, econômico e religioso.',
      C: 'Incorreta. A montagem dos engenhos dependeu fortemente de crédito e financiamento de mercadores portugueses, flamengos/holandeses e cristãos-novos (não havia mineração aurífera no Sertão).',
      D: 'Incorreta. A sociedade açucareira colonial era profundamente estratificada, patriarcal e desigual.',
      E: 'Correta. Reflete com precisão a coexistência da base escravista com lavradores de cana e trabalhadores livres especializados (mestre de açúcar, purgador).'
    },
    porqueErrou: {
      0: 'A base laboral dos canaviais e das moendas era a mão de obra africana escravizada, não assalariada europeia.',
      1: 'A Casa-Grande concentrava funções econômicas, políticas, militares e religiosas no mundo açucareiro.',
      2: 'O financiamento dos engenhos veio do capital mercantil europeu (português e holandês), não de ouro sertanejo.',
      3: 'O engenho era uma estrutura altamente hierarquizada e escravista, distante de qualquer igualitarismo.'
    }
  },
  {
    id: 'base35_extra200_hist_007',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Domínio Holandês • WIC, União Ibérica e Arraial do Bom Jesus (1630–1635)',
    question:
      'A invasão holandesa a Pernambuco em fevereiro de 1630 inseriu a capitania no centro das disputas geopolíticas europeias do século XVII. Acerca da Companhia das Índias Ocidentais (WIC) e da resistência inicial luso-pernambucana, assinale a alternativa correta:',
    options: [
      'A invasão resultou do apoio militar da Espanha aos Países Baixos, que buscavam impedir a expansão da Inglaterra sobre o porto de Olinda.',
      'No contexto da União Ibérica (1580–1640) e do embargo espanhol ao comércio neerlandês de açúcar, a WIC invadiu Olinda e o Recife em 1630, enfrentando durante cinco anos a resistência de guerrilha organizada por Matias de Albuquerque a partir do Arraial do Bom Jesus.',
      'Matias de Albuquerque rendeu Olinda sem resistência e transferiu imediatamente a sede do governo colonial português para o Recife holandês.',
      'A WIC era uma ordem religiosa calvinista sem finalidades lucrativas, voltada unicamente à catequese dos povos indígenas da Zona da Mata.',
      'A resistência do Arraial do Bom Jesus venceu definitivamente os invasores já em 1632, impedindo que os holandeses conquistassem qualquer engenho no interior.'
    ],
    correctIndex: 1,
    explanation:
      'Durante a União Ibérica (1580–1640), Portugal passou ao domínio da Coroa espanhola — inimiga das Províncias Unidas (Países Baixos). O bloqueio espanhol ao comércio holandês nos portos ibéricos motivou a criação, em 1621, da Companhia das Índias Ocidentais (WIC), sociedade mercantil-militar que conquistou Olinda e Recife em 1630 visando controlar a produção açucareira. O governador Matias de Albuquerque organizou a resistência no Arraial do Bom Jesus (1630–1635) por meio da "guerra brasílica" (emboscadas), que conteve os invasores até a mudança de lado de Domingos Fernandes Calabar (1632) e a queda do Arraial em 1635.',
    fundamentacaoLegal: 'Historiografia do Brasil Holandês • WIC, União Ibérica e Resistência do Arraial do Bom Jesus (Evaldo Cabral de Mello; Boxer).',
    hint: 'Conecte a União Ibérica (Espanha x Holanda) à criação da WIC (1621) e à resistência de guerrilha comandada por Matias de Albuquerque.',
    dicaMacete: 'União Ibérica → Embargo espanhol → WIC (1621) → Invasão de PE (1630) → Matias de Albuquerque resiste no ARRAIAL DO BOM JESUS (1630–1635)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Espanha estava em guerra contra os Países Baixos (independência neerlandesa), e não aliada a eles.',
      B: 'Correta. Articula com exatidão a União Ibérica, o embargo açucareiro, o papel da WIC em 1630 e a resistência do Arraial do Bom Jesus sob Matias de Albuquerque.',
      C: 'Incorreta. Matias de Albuquerque comandou a resistência armada por cinco anos (1630–1635) e, ao recuar, incendiou armazéns de açúcar para negar recursos ao inimigo.',
      D: 'Incorreta. A WIC (West-Indische Compagnie) era uma poderosa companhia mercantil monopolista de ações voltada ao lucro comercial e ao controle atlântico do açúcar e de escravizados.',
      E: 'Incorreta. Em 1632 ocorreu justamente a adesão de Calabar aos holandeses, que passaram a conquistar os engenhos do interior e tomaram o Arraial do Bom Jesus em 1635.'
    },
    porqueErrou: {
      0: 'Espanha e Holanda eram potências inimigas durante a União Ibérica, e a invasão visava o controle do açúcar brasileiro.',
      2: 'Matias de Albuquerque não se rendeu em 1630; organizou a resistência no Arraial do Bom Jesus até 1635.',
      3: 'A WIC era uma empresa comercial-militar de capital privado com privilégios estatais, e não uma ordem religiosa.',
      4: 'O Arraial do Bom Jesus resistiu até cair em 1635; os holandeses avançaram sobre o interior justamente a partir de 1632.'
    }
  },
  {
    id: 'base35_extra200_hist_008',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Domínio Holandês • Câmara dos Escabinos e Sinagoga Kahal Zur Israel',
    question:
      'Durante a administração de João Maurício de Nassau-Siegen (1637–1644) no Brasil Holandês, o Recife vivenciou expressivas transformações institucionais e socioculturais. Sobre a Câmara dos Escabinos e a presença judaica na cidade, assinale a alternativa correta:',
    options: [
      'Nassau instituiu Câmaras dos Escabinos com participação conjunta de holandeses e luso-brasileiros na administração local e promoveu relativa tolerância religiosa que permitiu a organização aberta da comunidade judaica no Recife e a fundação da Sinagoga Kahal Zur Israel, primeira das Américas.',
      'A Câmara dos Escabinos funcionava como tribunal da Inquisição católica subordinado diretamente a Lisboa, destinado a perseguir cristãos-novos no Recife.',
      'A Sinagoga Kahal Zur Israel foi construída apenas no século XIX, após a Proclamação da República, quando a Constituição garantiu liberdade de culto.',
      'Maurício de Nassau proibiu a permanência de judeus e católicos em Mauritsstad, restringindo a residência urbana exclusivamente a imigrantes calvinistas neerlandeses.',
      'Após a expulsão dos holandeses em 1654, todos os membros da comunidade judaica recifense foram incorporados à nobreza açucareira da Câmara de Olinda.'
    ],
    correctIndex: 0,
    explanation:
      'Para pacificar a colônia e atrair capitais, Maurício de Nassau implantou as Câmaras dos Escabinos — conselhos municipais com funções administrativas e judiciárias compostos por holandeses e luso-brasileiros (chegando inclusive a convocar uma Assembleia Legislativa em 1640) — e garantiu liberdade de culto relativa a católicos e judeus. Nesse contexto, a comunidade judaica sefardita (muitos egressos da Península Ibérica e de Amsterdã) estruturou a Sinagoga Kahal Zur Israel ("Rocha de Israel"), na antiga Rua dos Judeus (atual Rua do Bom Jesus), conduzida pelo rabino Isaac Aboab da Fonseca e reconhecida como a primeira sinagoga das Américas.',
    fundamentacaoLegal: 'Historiografia do Pernambuco Holandês • Câmaras dos Escabinos e Sinagoga Kahal Zur Israel (José Antônio Gonsalves de Mello).',
    hint: 'Associe a política de conciliação de Nassau à participação mista nos órgãos municipais e ao marco histórico da Rua do Bom Jesus (antiga Rua dos Judeus).',
    dicaMacete: 'Nassau (1637–1644) = CÂMARA DOS ESCABINOS (holandeses + luso-brasileiros) + tolerância religiosa + SINAGOGA KAHAL ZUR ISRAEL (1ª das Américas)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. Descreve com rigor a composição mista das Câmaras dos Escabinos e o florescimento da Sinagoga Kahal Zur Israel sob a tolerância religiosa de Nassau.',
      B: 'Incorreta. A Câmara dos Escabinos era órgão civil municipal e judiciário neerlandês (sem relação com a Inquisição católica portuguesa, suspensa sob domínio holandês).',
      C: 'Incorreta. A Sinagoga Kahal Zur Israel funcionou no século XVII (décadas de 1630–1650), sendo a mais antiga das Américas.',
      D: 'Incorreta. Embora o calvinismo fosse a religião oficial da WIC, Nassau assegurou relativa tolerância a católicos e judeus para estabilizar a economia.',
      E: 'Incorreta. Com a Capitulação de 1654 e o retorno da jurisdição católica/inquisitorial portuguesa, os judeus tiveram de deixar Pernambuco — parte deles fundando a primeira comunidade judaica de Nova Amsterdã (atual Nova York).'
    },
    porqueErrou: {
      1: 'Os escabinos compunham câmaras municipais administrativas e judiciárias holandesas, e não tribunais inquisitoriais.',
      2: 'A Kahal Zur Israel data do período holandês (século XVII), sendo a primeira sinagoga das Américas.',
      3: 'Nassau notabilizou-se justamente pela relativa liberdade religiosa concedida a judeus e católicos no Recife.',
      4: 'Após 1654, os judeus deixaram Pernambuco (muitos seguiram para Amsterdã, Caribe e Nova Amsterdã/Nova York).'
    }
  },
  {
    id: 'base35_extra200_hist_009',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Insurreição Pernambucana • Batalhas do Monte das Tabocas e de Casa Forte (1645)',
    question:
      'Deflagrada em 1645 após o endurecimento fiscal da WIC e a saída de Maurício de Nassau, a Insurreição Pernambucana obteve dois triunfos iniciais decisivos ainda no mês de agosto daquele ano. Sobre as Batalhas do Monte das Tabocas e de Casa Forte, assinale a alternativa correta:',
    options: [
      'A Batalha do Monte das Tabocas ocorreu no Recife Antigo em 1654 e marcou a rendição naval da esquadra da WIC.',
      'Ambas as batalhas terminaram com vitória esmagadora das tropas holandesas, encerrando a Insurreição Pernambucana ainda em 1645.',
      'Os combates de 1645 foram travados exclusivamente por regimentos europeus enviados diretamente por D. João IV, sem participação de negros ou indígenas.',
      'Vencida pelos insurretos sob comando de João Fernandes Vieira em 3 de agosto de 1645 (em Santo Antão), a Batalha do Monte das Tabocas abriu caminho para a vitória de 17 de agosto na Batalha de Casa Forte, na qual atuaram também forças de André Vidal de Negreiros, Henrique Dias e Filipe Camarão.',
      'A Batalha de Casa Forte foi um conflito interno entre Olinda e Recife ocorrido durante a Guerra dos Mascates, sem ligação com a expulsão dos holandeses.'
    ],
    correctIndex: 3,
    explanation:
      'Em 3 de agosto de 1645, no Monte das Tabocas (atual município de Vitória de Santo Antão), os insurretos luso-pernambucanos comandados por João Fernandes Vieira derrotaram a tropa holandesa liderada por Hendrik van Haus, obtendo o primeiro grande triunfo da "Guerra da Luz Divina". Duas semanas depois, em 17 de agosto de 1645, no engenho de Casa Forte (no Recife), os rebeldes — já reforçados por André Vidal de Negreiros, pelo terço de homens negros comandado por Henrique Dias e pelos indígenas de Antônio Filipe Camarão — cercaram e derrotaram novamente os holandeses, consolidando o avanço que levou ao cerco do Recife.',
    fundamentacaoLegal: 'Historiografia da Restauração Pernambucana • Batalhas de Tabocas (03/08/1645) e Casa Forte (17/08/1645).',
    hint: 'Recorde a sequência de agosto de 1645 que abriu a ofensiva militar vitoriosa da Insurreição Pernambucana antes mesmo das Batalhas dos Guararapes.',
    dicaMacete: 'Agosto de 1645 = TABOCAS (03/08, Vitória de Santo Antão) + CASA FORTE (17/08, Recife) → triunfos iniciais da Insurreição Pernambucana!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Monte das Tabocas ocorreu em 3 de agosto de 1645 em Santo Antão (atual Vitória de Santo Antão); a capitulação de 1654 foi no Campo do Taborda.',
      B: 'Incorreta. Ambas resultaram em vitórias expressivas dos insurretos pernambucanos, dando impulso decisivo à guerra de restauração.',
      C: 'Incorreta. Em 1645, Portugal (em trégua diplomática com a Holanda) sequer apoiava oficialmente os rebeldes; o movimento reuniu tropas locais, o terço de negros de Henrique Dias e os indígenas de Filipe Camarão.',
      D: 'Correta. Apresenta corretamente as datas (3 e 17 de agosto de 1645), os locais e as lideranças-chave (João Fernandes Vieira, André Vidal de Negreiros, Henrique Dias e Filipe Camarão).',
      E: 'Incorreta. Casa Forte (1645) pertence à Insurreição Pernambucana contra os holandeses, e não à Guerra dos Mascates (1710–1711).'
    },
    porqueErrou: {
      0: 'Monte das Tabocas aconteceu em agosto de 1645 no interior (Santo Antão), não em 1654 no porto.',
      1: 'Os insurretos venceram tanto no Monte das Tabocas quanto em Casa Forte.',
      2: 'Houve participação decisiva de combatentes locais, negros (Henrique Dias) e indígenas (Filipe Camarão), sem apoio aberto inicial de Lisboa.',
      4: 'A Batalha de Casa Forte (1645) foi um combate antiholandês da Insurreição Pernambucana.'
    }
  },
  {
    id: 'base35_extra200_hist_010',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Pós-Restauração Pernambucana • Capitulação do Campo do Taborda (1654) e Consequências',
    question:
      'Em 26 de janeiro de 1654, foi assinada no Recife a Capitulação do Campo do Taborda, encerrando quase vinte e quatro anos de presença holandesa no Nordeste. Sobre esse evento e seus desdobramentos imediatos para Pernambuco, assinale a alternativa correta:',
    options: [
      'A rendição foi firmada sem qualquer bloqueio naval português, garantindo aos holandeses o direito permanente de explorar o porto do Recife em condomínio com Lisboa.',
      'Com a expulsão dos holandeses, Pernambuco recuperou imediatamente o monopólio mundial absoluto do açúcar, vivendo seu período de maior riqueza na segunda metade do século XVII.',
      'A Capitulação da Campina do Taborda — firmada em frente ao Forte das Cinco Pontas após o cerco terrestre e o bloqueio naval da Companhia Geral do Comércio — selou a retirada militar holandesa, mas o pós-restauração trouxe forte crise açucareira devido à concorrência do açúcar produzido pelos holandeses nas Antilhas.',
      'O acordo de 1654 estabeleceu a independência política de Pernambuco em relação a Portugal, com reconhecimento diplomático imediato da Coroa espanhola.',
      'As dívidas diplomáticas entre Portugal e as Províncias Unidas foram perdoadas integralmente em 1654, dispensando qualquer tratado posterior ou indenização.'
    ],
    correctIndex: 2,
    explanation:
      'Pressionados pelo cerco terrestre dos restauradores (comandados por Francisco Barreto de Meneses) e pelo bloqueio marítimo da esquadra da Companhia Geral do Comércio do Brasil (sob Pedro Jacques de Magalhães), os holandeses capitularam em 26 de janeiro de 1654 na Campina (ou Campo) do Taborda, junto ao Forte das Cinco Pontas. Embora vitoriosa militarmente, a restauração inaugurou uma severa crise econômica em Pernambuco: além da destruição de engenhos e do aumento tributário para pagar a indenização diplomática acordada na Paz de Haia (1661), os holandeses levaram capitais e técnica açucareira para as Antilhas, quebrando o quase monopólio brasileiro no mercado europeu.',
    fundamentacaoLegal: 'Historiografia de Pernambuco • Capitulação do Campo do Taborda (26/01/1654) e Tratado de Haia (1661).',
    hint: 'Lembre-se do local da rendição de 1654 e do grande paradoxo econômico do pós-restauração: vitória militar seguida de concorrência antilhana e crise.',
    dicaMacete: '26/01/1654 = CAPITULAÇÃO DO CAMPO DO TABORDA (Recife) → Holandeses vão para as ANTILHAS → Concorrência derruba o açúcar de PE + Paz de Haia (1661)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O bloqueio naval da Companhia Geral do Comércio foi decisivo para a rendição, e os holandeses evacuaram todas as praças ocupadas.',
      B: 'Incorreta. Ao contrário, a segunda metade do século XVII foi marcada por queda dos preços e perda do monopólio frente ao açúcar antilhano.',
      C: 'Correta. Articulação exata entre a assinatura da capitulação no Campo do Taborda (1654), o bloqueio conjunto e a crise posterior gerada pela concorrência das Antilhas.',
      D: 'Incorreta. A restauração devolveu Pernambuco à soberania da Coroa portuguesa (D. João IV), sem proclamar independência.',
      E: 'Incorreta. A questão diplomática só foi encerrada na Paz de Haia (1661), na qual Portugal comprometeu-se a pagar vultosa indenização aos Países Baixos.'
    },
    porqueErrou: {
      0: 'Houve bloqueio naval português decisivo, e os holandeses entregaram integralmente o território sem condomínio portuário.',
      1: 'Após 1654, o açúcar antilhano provocou severa concorrência e crise econômica nos engenhos pernambucanos.',
      3: 'Pernambuco retornou ao domínio da Coroa portuguesa; não houve independência em 1654.',
      4: 'Portugal precisou firmar a Paz de Haia (1661) e pagar pesada indenização financeira à Holanda (em parte custeada por tributos sobre Pernambuco).'
    }
  },
  {
    id: 'base35_extra200_hist_011',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Guerra dos Mascates (1710–1711) • Bernardo Vieira de Melo e o "Grito de República"',
    question:
      'No bojo das tensões socioeconômicas da Guerra dos Mascates (1710–1711), que opôs a aristocracia rural de Olinda aos comerciantes portugueses do Recife, ganhou notoriedade histórica a atuação do sargento-mor Bernardo Vieira de Melo porque ele:',
    options: [
      'propôs, em sessão do Senado da Câmara de Olinda em 10 de novembro de 1710, que Pernambuco rompesse com a tutela do governador e se constituísse em uma república autônoma nos moldes de Veneza, proposta rejeitada pela maioria conservadora da Câmara.',
      'liderou a facção dos comerciantes recifenses ("mascates") na derrubada da Câmara de Olinda e na execução do governador Sebastião de Castro e Caldas.',
      'assinou, como governador nomeado pela Coroa, o decreto real que transferiu definitivamente a sede do Bispado de Olinda para o Recife em 1710.',
      'organizou um levante abolicionista em 1711 exigindo a libertação imediata de todos os escravizados dos engenhos olindenses.',
      'chefiou a esquadra enviada por D. João V que pacificou o conflito e rebaixou o Recife novamente à condição de simples povoado subordinado a Olinda.'
    ],
    correctIndex: 0,
    explanation:
      'Durante o auge da Guerra dos Mascates, após a fuga do governador Sebastião de Castro e Caldas (que apoiara a elevação do Recife à vila), o sargento-mor Bernardo Vieira de Melo — representante da aristocracia açucareira olindense — apresentou na Câmara de Olinda, em 10 de novembro de 1710, a célebre proposta de proclamar Pernambuco uma república independente inspirada no modelo aristocrático de Veneza ("Grito de República"). Embora derrotada na votação da Câmara (que preferiu aguardar a mediação do bispo e da Coroa), a iniciativa marcou a memória política pernambucana; preso após a pacificação conduzida pelo novo governador Félix José Machado de Mendonça (1711), Bernardo Vieira de Melo morreu no cárcere do Limoeiro, em Lisboa.',
    fundamentacaoLegal: 'Historiografia Colonial de Pernambuco • Guerra dos Mascates e o Episódio de 10 de Novembro de 1710 (Evaldo Cabral de Mello).',
    hint: 'Associe Bernardo Vieira de Melo à histórica sessão da Câmara de Olinda de 10 de novembro de 1710 e ao modelo político italiano citado em seu discurso.',
    dicaMacete: '10/11/1710 • BERNARDO VIEIRA DE MELO na Câmara de Olinda = propôs REPÚBLICA aos moldes de VENEZA durante a Guerra dos Mascates!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. Registra com exatidão o episódio de 10 de novembro de 1710 na Câmara de Olinda, o modelo republicano veneziano proposto por Bernardo Vieira de Melo e sua rejeição pela maioria.',
      B: 'Incorreta. Bernardo Vieira de Melo pertencia à nobreza da terra olindense (senhores de engenho), adversária dos mascates recifenses, e Castro e Caldas fugiu para a Bahia (não foi executado).',
      C: 'Incorreta. Quem patrocinou a elevação do Recife a vila foi o governador Sebastião de Castro e Caldas, e o Bispado permaneceu em Olinda.',
      D: 'Incorreta. A proposta de Bernardo Vieira de Melo tinha caráter oligárquico/aristocrático (inspirado em Veneza), sem qualquer pauta abolicionista.',
      E: 'Incorreta. O pacificador enviado pela Coroa em 1711 foi Félix José Machado de Mendonça, que manteve a autonomia do Recife como vila.'
    },
    porqueErrou: {
      1: 'Bernardo Vieira de Melo era líder da aristocracia olindense (e não dos mascates recifenses), e Castro e Caldas fugiu para a Bahia.',
      2: 'Bernardo Vieira de Melo não era governador nomeado pela Coroa; era sargento-mor ligado à nobreza açucareira de Olinda.',
      3: 'A proposta republicana de 1710 era aristocrática (modelo veneziano) e não defendia a abolição da escravidão.',
      4: 'O novo governador pacificador foi Félix José Machado de Mendonça (1711), e o Recife manteve seu status de vila.'
    }
  },
  {
    id: 'base35_extra200_hist_012',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Iluminismo em Pernambuco • Seminário de Olinda (1800) e Azeredo Coutinho',
    question:
      'Inaugurado em 1800 pelo bispo D. José Joaquim da Cunha de Azeredo Coutinho, o Seminário de Olinda ocupou lugar de destaque na história intelectual e política de Pernambuco no início do século XIX porque:',
    options: [
      'restaurou integralmente o ensino escolástico medieval conduzido pelos jesuítas, proibindo o estudo de ciências naturais e matemática.',
      'funcionou exclusivamente como escola militar de artilharia voltada à formação de oficiais absolutistas fiéis à Corte do Rio de Janeiro.',
      'foi fundado pelo governo provisório da Revolução de 1817 após o fechamento definitivo da Faculdade de Direito de Olinda.',
      'incorporou diretrizes ilustradas e reformistas ao currículo — integrando matemática, ciências naturais, filosofia e história — e tornou-se importante foco de difusão de ideias liberais, formando ou reunindo lideranças dos movimentos de 1817 e 1824, como Padre Miguelinho e Frei Caneca.',
      'dedicava-se estritamente à alfabetização de trabalhadores livres das fábricas têxteis recifenses durante o Segundo Reinado.'
    ],
    correctIndex: 3,
    explanation:
      'O Seminário de Nossa Senhora da Graça de Olinda, criado em 1800 pelo bispo ilustrado D. José Joaquim da Cunha de Azeredo Coutinho, representou uma ruptura modernizadora na educação colonial brasileira ao adotar princípios do Iluminismo e do reformismo pombalino. Além da formação eclesiástica, ensinava ciências experimentais (física, química, história natural, botânica), matemática, geometria, filosofia racional e história. Esse ambiente intelectual contribuiu decisivamente para a difusão de ideias liberais em Pernambuco, tendo entre seus alunos e docentes figuras centrais de 1817 e 1824, como Padre Miguelinho, Padre João Ribeiro e Frei Caneca.',
    fundamentacaoLegal: 'Historiografia das Ideias em Pernambuco • Seminário de Olinda (1800) e Reformismo Ilustrado (Guilherme Mota; Evaldo Cabral de Mello).',
    hint: 'Lembre-se do perfil iluminista do currículo organizado por Azeredo Coutinho e do apelido historiográfico do Seminário como "escola de revolucionários".',
    dicaMacete: '1800 • Bispo AZEREDO COUTINHO → SEMINÁRIO DE OLINDA = Iluminismo + Ciências Naturais + berço intelectual de 1817 e 1824 (Pe. Miguelinho, Frei Caneca)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Os jesuítas haviam sido expulsos em 1759 por Pombal, e o Seminário justamente superou a escolástica tradicional ao introduzir ciências naturais e matemática.',
      B: 'Incorreta. Tratava-se de instituição de ensino eclesiástico e secundário ilustrado (não escola militar), que acabou disseminando ideias críticas ao absolutismo.',
      C: 'Incorreta. Foi fundado em 1800 (antes de 1817), e o Curso Jurídico de Olinda só seria criado em 1827 (instalado em 1828).',
      D: 'Correta. Sintetiza o currículo iluminista implantado por Azeredo Coutinho e o impacto do Seminário na formação dos protagonistas de 1817 e 1824.',
      E: 'Incorreta. Data de 1800 (período colonial), muito antes da industrialização têxtil do Segundo Reinado.'
    },
    porqueErrou: {
      0: 'O Seminário de Olinda rompeu com a escolástica tradicional ao valorizar ciências naturais, matemática e filosofia ilustrada.',
      1: 'Não era academia militar absolutista, mas seminário e centro educacional iluminista.',
      2: 'O Seminário nasceu em 1800 (17 anos antes da Revolução de 1817 e 27 anos antes do Curso Jurídico de Olinda).',
      4: 'Foi fundado em 1800 no período colonial, não no Segundo Reinado para operários têxteis.'
    }
  },
  {
    id: 'base35_extra200_hist_013',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução Pernambucana de 1817 • Eclosão, Domingos José Martins e Padre João Ribeiro',
    question:
      'Deflagrada em 6 de março de 1817 no Recife, a Revolução Pernambucana foi o único movimento emancipacionista do período joanino a superar a fase conspiratória e constituir efetivamente um governo republicano. Sobre a eclosão do movimento e a atuação de Domingos José Martins e do Padre João Ribeiro, assinale a alternativa correta:',
    options: [
      'O levante iniciou-se por ordem direta de D. João VI para destituir o governador Caetano Pinto de Miranda Montenegro e instalar uma monarquia constitucional.',
      'A ordem de prisão expedida pelo governador Caetano Pinto precipitou a reação armada no quartel (com a morte do brigadeiro Barbosa de Castro pelo capitão José de Barros Lima), levando à instalação de um Governo Provisório integrado por cinco representantes — entre eles o comerciante Domingos José Martins e o Padre João Ribeiro Pessoa de Melo Montenegro.',
      'Domingos José Martins comandou as tropas reais baianas enviadas pelo Conde dos Arcos para reprimir o Governo Provisório republicano no Recife.',
      'O Padre João Ribeiro negociou a anistia plena dos revolucionários junto à Corte do Rio de Janeiro, assumindo posteriormente o cargo de senador do Império.',
      'O Governo Provisório de 1817 restringiu sua composição exclusivamente a oficiais portugueses nascidos em Lisboa, excluindo clérigos e comerciantes.'
    ],
    correctIndex: 1,
    explanation:
      'Diante das denúncias de conspiração nas academias e lojas maçônicas, o governador Caetano Pinto de Miranda Montenegro ordenou prisões em 6 de março de 1817. No quartel do Regimento de Artilharia, o capitão José de Barros Lima ("Leão Coroado") reagiu matando o brigadeiro Barbosa de Castro, detonando a insurreição. Após a capitulação do governador, instalou-se um Governo Provisório republicano composto por cinco membros representativos de segmentos da sociedade: Domingos José Martins (comércio), Padre João Ribeiro Pessoa de Melo Montenegro (clero), Domingos Teotônio Jorge (militares), José Luís de Mendonça (magistratura) e Manuel Correia de Araújo (agricultura). Na repressão, Padre João Ribeiro suicidou-se em Paulista para não se entregar, e Domingos José Martins foi executado na Bahia.',
    fundamentacaoLegal: 'Historiografia da Revolução Pernambucana de 1817 • Eclosão (06/03/1817) e Governo Provisório.',
    hint: 'Lembre-se do episódio no quartel do Regimento de Artilharia (6 de março de 1817) e da composição colegiada de cinco representantes no Governo Provisório.',
    dicaMacete: '06/03/1817 = "Leão Coroado" reage à prisão → Governo Provisório de 5 membros (DOMINGOS JOSÉ MARTINS = comércio; PE. JOÃO RIBEIRO = clero)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Revolução de 1817 teve caráter republicano e separatista contra a Corte joanina do Rio de Janeiro, sendo violentamente reprimida por D. João VI.',
      B: 'Correta. Relata fielmente o estopim de 6 de março de 1817 e a integração de Domingos José Martins e do Padre João Ribeiro no Governo Provisório republicano.',
      C: 'Incorreta. Domingos José Martins foi um dos principais líderes revolucionários (não repressor), sendo fuzilado na Bahia por ordem do Conde dos Arcos.',
      D: 'Incorreta. Com a derrota militar em maio de 1817, o Padre João Ribeiro suicidou-se em Paulista para evitar a captura pelas forças reais.',
      E: 'Incorreta. O Governo Provisório era formado por lideranças patriotas ligadas à terra e integrava representantes do clero, comércio, agricultura, magistratura e militares.'
    },
    porqueErrou: {
      0: 'O movimento de 1817 foi republicano e antijoanino, duramente combatido por D. João VI.',
      2: 'Domingos José Martins foi líder revolucionário (e não comandante realista), executado no Campo da Pólvora na Bahia.',
      3: 'Padre João Ribeiro suicidou-se em Paulista em maio de 1817 após a derrota militar do movimento.',
      4: 'O Governo Provisório incluiu cinco segmentos (clero, comércio, agricultura, magistratura e militares), com forte sentimento antilusitano.'
    }
  },
  {
    id: 'base35_extra200_hist_014',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução de 1817 • Bandeira de Pernambuco e Punições Territoriais (1817 vs. 1824)',
    question:
      'A Revolução Pernambucana de 1817 legou símbolos duradouros à identidade estadual e provocou graves retaliações político-territoriais da Coroa. Comparando corretamente a criação da Bandeira de Pernambuco e os desmembramentos territoriais sofridos pela província no início do século XIX, assinale a alternativa correta:',
    options: [
      'A atual Bandeira de Pernambuco foi criada apenas na Constituição de 1988, sem qualquer vínculo iconográfico com o movimento de 1817.',
      'Como retaliação imediata à Revolução de 1817, D. João VI desmembrou a Comarca do Rio São Francisco de Pernambuco e manteve Alagoas integrada ao território pernambucano até a Proclamação da República.',
      'A bandeira concebida em 1817 exibia a coroa imperial dos Bragança como prova de fidelidade dos revolucionários à monarquia portuguesa.',
      'Durante a Revolução de 1817, Pernambuco anexou definitivamente o Ceará e a Bahia, ampliando sua área territorial após a assinatura de acordo com a Corte.',
      'A bandeira elaborada em 1817 (com arco-íris, estrela, sol e cruz — oficialmente readotada como símbolo estadual em 1917) expressava o ideário republicano do movimento; já em represália à revolução, D. João VI desmembrou a Comarca de Alagoas em setembro de 1817 — punição territorial distinta do posterior desmembramento da Comarca do Rio São Francisco, decretado por D. Pedro I em 1824 após a Confederação do Equador.'
    ],
    correctIndex: 4,
    explanation:
      'Concebida sob orientação do Padre João Ribeiro e pintada por Antônio Álvares durante a Revolução de 1817, a bandeira trazia o azul, o branco, o arco-íris (união), a estrela (originalmente três estrelas, depois uma única na versão estadual readotada oficialmente em 1917 pelo governador Manoel Borba), o sol e a cruz vermelha. Quanto às punições territoriais — pegadinha frequente em concursos —, o Alvará de 16 de setembro de 1817 (de D. João VI) puniu Pernambuco pela Revolução de 1817 desmembrando a Comarca de Alagoas; já o desmembramento da Comarca do Rio São Francisco ocorreu apenas em 7 de julho de 1824 (por decreto de D. Pedro I), em represália à Confederação do Equador.',
    fundamentacaoLegal: 'História Política e Territorial de Pernambuco • Alvará de 16/09/1817 (Alagoas) vs. Decreto de 07/07/1824 (Comarca do São Francisco).',
    hint: 'Não confunda as duas perdas territoriais de Pernambuco: 1817 (D. João VI) tirou uma comarca; 1824 (D. Pedro I) tirou outra!',
    dicaMacete: '1817 (Rev. Pernambucana / D. João VI) → Bandeira de PE + perda de ALAGOAS! | 1824 (Conf. do Equador / D. Pedro I) → perda da COMARCA DO SÃO FRANCISCO!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A bandeira tem origem direta na Revolução de 1817 e foi oficializada como Bandeira de Pernambuco no centenário do movimento, em 1917.',
      B: 'Incorreta. Inverteu as datas e os fatos: em 1817 D. João VI desmembrou Alagoas; a Comarca do São Francisco só foi retirada em 1824 por D. Pedro I.',
      C: 'Incorreta. A Revolução de 1817 era republicana e suprimiu símbolos monárquicos da bandeira (substituindo a coroa pelos elementos do arco-íris, estrela, sol e cruz).',
      D: 'Incorreta. Longe de ampliar seu território, Pernambuco sofreu dura repressão militar e perdeu a Comarca de Alagoas.',
      E: 'Correta. Distingue com rigor histórico a simbologia da Bandeira de 1817 (readotada em 1917) e as duas punições territoriais distintas (Alagoas em 1817; Comarca do São Francisco em 1824).'
    },
    porqueErrou: {
      0: 'A Bandeira de Pernambuco nasceu na Revolução de 1817 e foi oficializada pelo Estado em 1917 (no centenário).',
      1: 'Pegadinha clássica: Alagoas saiu em 1817 (D. João VI); a Comarca do São Francisco saiu em 1824 (D. Pedro I).',
      2: 'Os revolucionários de 1817 eram republicanos e baniram símbolos da monarquia bragantina.',
      3: 'Pernambuco foi derrotado e punido territorialmente com a perda de Alagoas em setembro de 1817.'
    }
  },
  {
    id: 'base35_extra200_hist_015',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Confederação do Equador (1824) • Constituição de 1824, Typhis Pernambucano e Frei Caneca',
    question:
      'A Confederação do Equador (1824) representou a mais vigorosa reação nordestina ao autoritarismo centralizador do Primeiro Reinado. Sobre a crítica constitucional veiculada no periódico "Typhis Pernambucano" e o desfecho imposto a Frei Caneca e à província, assinale a alternativa correta:',
    options: [
      'Frei Caneca utilizou o jornal "Typhis Pernambucano" para defender a outorga da Constituição de 1824 e a criação do Poder Moderador como garantia da autonomia provincial.',
      'A Confederação do Equador limitou-se a um protesto pacífico na Câmara do Recife, sem julgamento militar nem execuções de lideranças.',
      'Opondo-se à dissolução da Constituinte de 1823 e à Constituição outorgada de 1824 — cujo Poder Moderador denunciou no "Typhis Pernambucano" como instrumento de opressão —, Frei Caneca foi condenado por Comissão Militar e fuzilado no Forte das Cinco Pontas em janeiro de 1825, enquanto D. Pedro I puniu Pernambuco com o desmembramento da Comarca do Rio São Francisco.',
      'Em razão da pressão popular, D. Pedro I comutou a pena de Frei Caneca em exílio na França e devolveu imediatamente a Comarca do Rio São Francisco a Pernambuco em 1825.',
      'O "Typhis Pernambucano" era o órgão oficial do Partido Conservador criado em 1848 durante a Revolução Praieira.'
    ],
    correctIndex: 2,
    explanation:
      'No periódico "Typhis Pernambucano" (fundado em dezembro de 1823) e em seu célebre voto na Câmara de Olinda contra o juramento do projeto constitucional, Frei Joaquim do Amor Divino Caneca combateu o fechamento da Assembleia Constituinte de 1823 e a outorga da Constituição de 1824 — chamando o Poder Moderador de "chave mestra da opressão da nação brasileira". Derrotada a Confederação do Equador (proclamada em 2 de julho de 1824 por Manuel de Carvalho Paes de Andrade), Frei Caneca foi julgado por Comissão Militar sumária e, após a recusa dos carrascos em enforcá-lo, foi fuzilado junto ao muro do Forte das Cinco Pontas em 13 de janeiro de 1825. Territorialmente, o Decreto de 7 de julho de 1824 desligou de Pernambuco a Comarca do Rio São Francisco.',
    fundamentacaoLegal: 'Historiografia da Confederação do Equador (1824) • Typhis Pernambucano, Fuzilamento de Frei Caneca (13/01/1825) e Decreto de 07/07/1824.',
    hint: 'Relacione a oposição de Frei Caneca ao Poder Moderador (Constituição de 1824), o nome de seu jornal, o local de sua execução e a perda territorial de 1824.',
    dicaMacete: '1824 = Constituição outorgada (Poder Moderador) → Frei Caneca no TYPHIS PERNAMBUCANO → fuzilado no FORTE DAS CINCO PONTAS (13/01/1825) + perda da Comarca do SÃO FRANCISCO!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Frei Caneca atacou frontalmente a Constituição outorgada e o Poder Moderador no "Typhis Pernambucano".',
      B: 'Incorreta. Houve intensa guerra civil (com bloqueio naval de Lord Cochrane e tropas do Brigadeiro Lima e Silva), instalação de Comissão Militar e dezesseis execuções.',
      C: 'Correta. Articula com precisão os motivos constitucionais (1823/1824), o jornal "Typhis Pernambucano", o fuzilamento no Forte das Cinco Pontas (1825) e a perda da Comarca do São Francisco.',
      D: 'Incorreta. Não houve indulto a Frei Caneca (foi fuzilado), e a Comarca do São Francisco jamais retornou a Pernambuco (passou a Minas Gerais em 1824 e à Bahia em 1827).',
      E: 'Incorreta. O jornal da Revolução Praieira (1848) era o "Diário Novo"; o "Typhis Pernambucano" pertence ao ciclo de 1823–1824 (Frei Caneca).'
    },
    porqueErrou: {
      0: 'Frei Caneca foi o maior crítico (não defensor) da Constituição outorgada de 1824 e do Poder Moderador.',
      1: 'A Confederação do Equador teve confronto militar sangrento e severa repressão com execuções sumárias.',
      3: 'Frei Caneca foi fuzilado em 13 de janeiro de 1825, e a Comarca do São Francisco nunca foi devolvida a Pernambuco.',
      4: 'O "Typhis Pernambucano" foi fundado por Frei Caneca em 1823–1824; o jornal praieiro de 1848 era o "Diário Novo".'
    }
  },
  {
    id: 'base35_extra200_hist_016',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Período Regencial em Pernambuco • Setembrizada e Novembrada (1831)',
    question:
      'Logo após a abdicação de D. Pedro I em abril de 1831, a Província de Pernambuco viveu uma onda de revoltas urbanas e militares no Recife, entre as quais se destacaram a Setembrizada e a Novembrada (1831). Sobre esses dois levantes do início do Período Regencial, assinale a alternativa correta:',
    options: [
      'Foram campanhas eleitorais pacíficas organizadas pelo Partido Conservador para apoiar a volta imediata de D. Pedro I ao trono brasileiro.',
      'Envolveram motins de soldados da guarnição e setores populares urbanos no Recife — marcados por forte sentimento antilusitano, protestos contra a disciplina militar e a carestia, saques a estabelecimentos comerciais (na Setembrizada) e ocupação do Forte das Cinco Pontas exigindo a demissão de portugueses de cargos públicos (na Novembrada).',
      'Consistiram em rebeliões rurais de senhores de engenho do Sertão do Araripe em defesa da anexação de Pernambuco à Província da Bahia.',
      'Foram movimentos abolicionistas vitoriosos que extinguiram o trabalho escravizado no Recife cinquenta anos antes da Lei Áurea.',
      'Representaram a reação do Exército brasileiro à promulgação do Ato Adicional de 1834 e à criação da Guarda Nacional por Duque de Caxias.'
    ],
    correctIndex: 1,
    explanation:
      'O vazio político aberto pela abdicação de D. Pedro I (7 de abril de 1831) exacerbou as tensões sociais, militares e antilusitanas no Recife. Na Setembrizada (14–16 de setembro de 1831), praças aquartelados rebelaram-se contra maus-tratos, soldos atrasados e o rigor disciplinar, desencadeando saques no comércio recifense (especialmente de comerciantes portugueses) até serem contidos por voluntários civis e estudantes do Curso Jurídico de Olinda. Dois meses depois, na Novembrada (15–17 de novembro de 1831), militares e populares ocuparam a Fortaleza das Cinco Pontas exigindo a expulsão ou demissão de portugueses de cargos civis e militares e a substituição de autoridades provinciais, sendo igualmente reprimidos.',
    fundamentacaoLegal: 'Historiografia do Período Regencial em Pernambuco • Setembrizada e Novembrada (1831) (Marcus Carvalho; Amaro Quintas).',
    hint: 'Associe 1831 (início da Regência) aos motins de soldados e populares no Recife com forte pauta antilusitana.',
    dicaMacete: '1831 (pós-abdicação) = SETEMBRIZADA (motim de soldados + saques no Recife) e NOVEMBRADA (Forte das Cinco Pontas + antilusitanismo)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Não foram campanhas pacíficas nem restauradoras (a pauta restauradora só marcaria a Abrilada em 1832); em 1831 predominou forte antilusitanismo e radicalismo urbano/militar.',
      B: 'Correta. Caracteriza com precisão ambos os levantes de 1831 no Recife: base social (tropa e populares), sentimento antilusitano, saques na Setembrizada e ocupação do Forte das Cinco Pontas na Novembrada.',
      C: 'Incorreta. Foram revoltas urbanas e militares no Recife, e não levantes rurais sertanejos de anexação à Bahia.',
      D: 'Incorreta. Não eram movimentos abolicionistas vitoriosos; a escravidão permaneceu intacta até 1888.',
      E: 'Incorreta. Ocorreram em 1831, três anos antes do Ato Adicional de 1834.'
    },
    porqueErrou: {
      0: 'Setembrizada e Novembrada foram levantes armados de forte teor antilusitano, e não campanhas pacíficas pela volta de D. Pedro I.',
      2: 'Os acontecimentos ocorreram na capital (Recife), protagonizados por soldados e camadas populares urbanas.',
      3: 'Nenhum dos dois motins de 1831 aboliu a escravidão em Pernambuco.',
      4: 'O Ato Adicional é de 1834; Setembrizada e Novembrada ocorreram em setembro e novembro de 1831.'
    }
  },
  {
    id: 'base35_extra200_hist_017',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Período Regencial em Pernambuco • Cabanada / Guerra dos Cabanos (1832–1835)',
    question:
      'Entre 1832 e 1835, a Zona da Mata Sul de Pernambuco e o norte de Alagoas foram palco da Cabanada (ou Guerra dos Cabanos), um dos mais complexos conflitos rurais do Período Regencial. Sobre a liderança de Vicente Ferreira de Paula e a composição social dos cabanos, assinale a alternativa correta:',
    options: [
      'A Cabanada pernambucana confundiu-se com a Cabanagem paraense, sendo comandada por Eduardo Angelim a partir da cidade de Belém.',
      'O movimento limitou-se à cidade de Olinda e foi composto exclusivamente por estudantes do Curso Jurídico que defendiam a República Federalista.',
      'Vicente Ferreira de Paula era o comandante das forças imperiais encarregado de reprimir os rebeldes de Panelas de Miranda.',
      'Com a morte de D. Pedro I em 1834, todos os combatentes de Panelas e Jacuípe receberam anistia imediata e foram indenizados com grandes engenhos.',
      'Tendo como principais redutos Panelas de Miranda e Jacuípe, a Cabanada assumiu rapidamente caráter de guerra popular guerrilheira sob liderança de Vicente Ferreira de Paula, aglutinando pequenos posseiros, indígenas aldeados de Jacuípe e negros fugidos ("papa-méis"), só sendo parcialmente desmobilizada em 1835 com mediação do bispo de Olinda D. João da Purificação Marques Perdigão.'
    ],
    correctIndex: 4,
    explanation:
      'Originada após a derrota da Abrilada (1832) no Recife com discurso inicial restaurador (retorno de D. Pedro I), a Cabanada (1832–1835) deslocou-se para as matas de Panelas de Miranda (atual Panelas/PE) e Jacuípe (fronteira com Alagoas), transformando-se numa intensa guerrilha rural popular. Liderada por Vicente Ferreira de Paula (antigo sargento miliciano), reuniu pequenos lavradores/posseiros, índios aldeados de Jacuípe e escravizados fugidos conhecidos como "papa-méis". Mesmo após a morte de D. Pedro I (1834), a resistência social prosseguiu, sendo enfraquecida em 1835 pela mediação pastoral do bispo de Olinda, D. João da Purificação Marques Perdigão (embora Vicente de Paula só tenha sido capturado em 1850 e desterrado para Fernando de Noronha).',
    fundamentacaoLegal: 'Historiografia Regencial de Pernambuco • Guerra dos Cabanos / Cabanada (1832–1835) (Dirceu Lindoso; Manuel Correia de Andrade).',
    hint: 'Não confunda Cabanada (PE/AL, 1832–1835, Panelas/Jacuípe, Vicente de Paula, "papa-méis") com Cabanagem (Grão-Pará, 1835–1840)!',
    dicaMacete: 'CABANADA (PE/AL, 1832–1835) = Panelas + Jacuípe + VICENTE DE PAULA + índios + negros "PAPA-MÉIS" + mediação do Bispo Perdigão (1835)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Cabanagem ocorreu no Grão-Pará (1835–1840); a Cabanada (Guerra dos Cabanos) ocorreu em Pernambuco e Alagoas (1832–1835).',
      B: 'Incorreta. Foi uma guerra rural guerrilheira nas matas de Panelas e Jacuípe, e não um protesto estudantil republicano em Olinda.',
      C: 'Incorreta. Vicente Ferreira de Paula foi o principal líder guerrilheiro dos cabanos (e não o comandante das forças imperiais).',
      D: 'Incorreta. A morte de D. Pedro I em 1834 não encerrou o conflito nem gerou concessão de engenhos; os cabanos seguiram lutando por terra e liberdade, e muitos negros foram reescravizados.',
      E: 'Correta. Reúne todos os elementos centrais da Cabanada: redutos (Panelas e Jacuípe), liderança de Vicente de Paula, base popular heterogênea ("papa-méis", indígenas e posseiros) e mediação do bispo Perdigão em 1835.'
    },
    porqueErrou: {
      0: 'Armadilha clássica: Cabanagem = Pará (1835–1840); Cabanada = Pernambuco e Alagoas (1832–1835).',
      1: 'A Cabanada foi um conflito rural de guerrilha nas matas do sul pernambucano, não urbano-estudantil em Olinda.',
      2: 'Vicente Ferreira de Paula comandava os rebeldes cabanos, não o exército repressor.',
      3: 'Mesmo após a morte de D. Pedro I (1834), a luta social continuou sem distribuição de engenhos aos cabanos.'
    }
  },
  {
    id: 'base35_extra200_hist_018',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução Praieira (1848–1850) • Diário Novo e Batalha do Recife (1849)',
    question:
      'Última grande insurreição provincial do Império do Brasil, a Revolução Praieira (1848–1850) mobilizou intensa disputa jornalística e confrontos armados em Pernambuco. Sobre o jornal "Diário Novo" e a Batalha do Recife, assinale a alternativa correta:',
    options: [
      'O Partido da Praia recebeu essa denominação por sediar seu jornal porta-voz — o "Diário Novo" — na Rua da Praia, no Recife, defendendo reformas como a nacionalização do comércio a retalho; militarmente, o levante sofreu seu golpe decisivo na Batalha do Recife (2 de fevereiro de 1849), na qual morreu em combate o desembargador e líder praieiro Joaquim Nunes Machado.',
      'O "Diário Novo" era o periódico oficial dos conservadores ("guabirus"), criado na Rua da Praia para defender o monopólio comercial português e a família Cavalcanti.',
      'Na Batalha do Recife (1849), as colunas praieiras derrotaram definitivamente o Exército imperial e instalaram uma república parlamentar que durou até 1889.',
      'A Revolução Praieira rejeitava qualquer participação da imprensa política, restringindo suas reivindicações ao retorno da Constituição portuguesa de 1822.',
      'O desembargador Joaquim Nunes Machado comandou as tropas conservadoras do governo imperial na defesa do Palácio do Campo das Princesas contra os praieiros.'
    ],
    correctIndex: 0,
    explanation:
      'O Partido da Praia (dissidência liberal pernambucana) tomou o nome da Rua da Praia, no Recife, onde funcionava a tipografia do jornal "Diário Novo" (fundado em 1842), seu principal veículo de combate ao predomínio político da oligarquia conservadora (os "guabirus", associados aos Cavalcanti) e ao controle português sobre o varejo urbano (pauta da nacionalização do comércio a retalho). Deflagrada a luta armada em novembro de 1848 (e publicado o "Manifesto ao Mundo" em 1º de janeiro de 1849 por Borges da Fonseca), os praieiros lançaram a grande ofensiva sobre a capital na Batalha do Recife (2 de fevereiro de 1849), mas foram derrotados pelas tropas legalistas — episódio marcado pela morte em combate do líder praieiro Joaquim Nunes Machado no bairro da Soledade.',
    fundamentacaoLegal: 'Historiografia da Revolução Praieira (1848–1850) • Diário Novo e Batalha do Recife (02/02/1849) (Izabel Marson; Amaro Quintas).',
    hint: 'Associe a origem do nome "Praieiro" ao jornal da Rua da Praia e lembre-se do desfecho trágico do ataque ao Recife em 2 de fevereiro de 1849.',
    dicaMacete: 'Rua da Praia + jornal DIÁRIO NOVO = Partido da Praia (contra "guabirus" e varejo português) → 02/02/1849 = BATALHA DO RECIFE (morte de Nunes Machado)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. Explica a origem do nome "Praieiro" ("Diário Novo", Rua da Praia), a pauta antilusitana do varejo e o impacto decisivo da Batalha do Recife (02/02/1849) com a morte de Nunes Machado.',
      B: 'Incorreta. O "Diário Novo" era o órgão dos liberais praieiros, ferrenhos adversários dos "guabirus" (conservadores) e da família Cavalcanti.',
      C: 'Incorreta. Os praieiros foram derrotados na Batalha do Recife (2 de fevereiro de 1849), entrando em refluxo guerrilheiro até 1850.',
      D: 'Incorreta. A imprensa ("Diário Novo", "O Nazareno", "A Voz do Brasil") foi instrumento central de mobilização praieira, e o movimento tinha pauta liberal/nacionalista brasileira (não portuguesa).',
      E: 'Incorreta. Joaquim Nunes Machado era um dos maiores líderes do campo praieiro (não conservador), morto combatendo ao lado dos insurretos.'
    },
    porqueErrou: {
      1: 'O "Diário Novo" era o jornal dos liberais praieiros — justamente contra os "guabirus" conservadores e o varejo português.',
      2: 'A Batalha do Recife (02/02/1849) resultou na derrota (e não na vitória) das forças praieiras.',
      3: 'A imprensa teve papel protagonista na Praieira, cuja pauta era liberal-reformista brasileira (ex.: Manifesto ao Mundo).',
      4: 'Joaquim Nunes Machado era líder dos praieiros, e não comandante das forças conservadoras do governo.'
    }
  },
  {
    id: 'base35_extra200_hist_019',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Imprensa e Abolicionismo em Pernambuco • Diário de Pernambuco (1825) e Joaquim Nabuco',
    question:
      'Ao longo do século XIX, Pernambuco destacou-se no cenário nacional tanto pela precocidade de sua imprensa periódica quanto pelo protagonismo no debate abolicionista. Sobre o "Diário de Pernambuco" e a atuação de Joaquim Nabuco, assinale a alternativa correta:',
    options: [
      'O "Diário de Pernambuco" foi fundado somente após a Lei Áurea (1888) por Joaquim Nabuco como panfleto republicano de curta duração.',
      'Joaquim Nabuco liderou a ala escravista do Senado Imperial, opondo-se à Lei Áurea sob o argumento de que a abolição arruinaria os engenhos pernambucanos.',
      'Fundado em 7 de novembro de 1825 no Recife por Antonino José de Miranda Falcão, o "Diário de Pernambuco" tornou-se o jornal mais antigo em circulação contínua na América Latina; já no campo abolicionista, o deputado e intelectual recifense Joaquim Nabuco — autor de "O Abolicionismo" (1883) — defendeu a extinção da escravidão pela via parlamentar e reformista como condição para a modernização social do Brasil.',
      'A obra "O Abolicionismo" (1883), escrita por Frei Caneca, defendia a insurreição armada imediata dos escravizados sob liderança do Clube do Cupim.',
      'O "Diário de Pernambuco" circulou exclusivamente durante o período holandês, sob patrocínio direto de Maurício de Nassau e de Frans Post.'
    ],
    correctIndex: 2,
    explanation:
      'Criado em 7 de novembro de 1825 pelo tipógrafo Antonino José de Miranda Falcão como folha de anúncios e notícias do Recife, o "Diário de Pernambuco" consolidou-se como o periódico mais antigo em circulação contínua da América Latina, sendo fonte vital da vida política e social nordestina. Já o pernambucano Joaquim Nabuco (1849–1910), deputado pelo Recife e cofundador da Sociedade Brasileira contra a Escravidão, publicou em Londres sua obra clássica "O Abolicionismo" (1883), na qual denunciou a escravidão como obstáculo estrutural ao progresso moral, econômico e democrático do país, defendendo a abolição legal/parlamentar conjugada a reformas sociais (como a democratização do acesso à terra).',
    fundamentacaoLegal: 'História Cultural e Política de Pernambuco • Fundação do Diário de Pernambuco (07/11/1825) e Joaquim Nabuco (O Abolicionismo, 1883).',
    hint: 'Recorde a data histórica do mais antigo jornal em circulação na América Latina (1825) e o perfil parlamentar/reformista da obra de Joaquim Nabuco.',
    dicaMacete: '07/11/1825 = DIÁRIO DE PERNAMBUCO (Antonino José de Miranda Falcão, mais antigo da América Latina) | JOAQUIM NABUCO = "O Abolicionismo" (1883), via parlamentar e reformista!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O "Diário de Pernambuco" foi fundado em 1825 (por Antonino José de Miranda Falcão), e Joaquim Nabuco era monarquista parlamentarista (não republicano).',
      B: 'Incorreta. Joaquim Nabuco foi um dos maiores expoentes do movimento abolicionista brasileiro (nunca escravista).',
      C: 'Correta. Reúne com exatidão a fundação do "Diário de Pernambuco" (1825) e o papel intelectual e parlamentar de Joaquim Nabuco ("O Abolicionismo", 1883).',
      D: 'Incorreta. "O Abolicionismo" (1883) é de autoria de Joaquim Nabuco (Frei Caneca morreu em 1825), e Nabuco propunha a via legal/parlamentar, distinguindo-se da ação direta clandestina do Clube do Cupim.',
      E: 'Incorreta. A imprensa só foi autorizada no Brasil com a chegada da Família Real em 1808; o "Diário de Pernambuco" nasceu em 1825.'
    },
    porqueErrou: {
      0: 'O "Diário de Pernambuco" nasceu em 7 de novembro de 1825, fundado por Antonino José de Miranda Falcão.',
      1: 'Joaquim Nabuco foi um dos líderes máximos do abolicionismo brasileiro, jamais defensor da escravidão.',
      3: '"O Abolicionismo" (1883) foi escrito por Joaquim Nabuco (Frei Caneca foi executado em 1825) e defendia a via parlamentar reformista.',
      4: 'Não existia imprensa periódica regular no Brasil Holandês; o jornal foi fundado em 1825.'
    }
  },
  {
    id: 'base35_extra200_hist_020',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução de 1930 em Pernambuco • Levante da Soledade e Carlos de Lima Cavalcanti',
    question:
      'Pernambuco desempenhou papel decisivo na Revolução de 1930, encerrando o domínio das oligarquias da Primeira República no Estado. Sobre os acontecimentos de outubro de 1930 no Recife e o governo de Carlos de Lima Cavalcanti, assinale a alternativa correta:',
    options: [
      'A Revolução de 1930 não atingiu Pernambuco, mantendo-se o governador Estácio Coimbra no poder com o apoio direto de Getúlio Vargas até 1945.',
      'O levante de 1930 no Recife foi liderado pelo interventor Agamenon Magalhães para depor Miguel Arraes e implantar o Estado Novo.',
      'Carlos de Lima Cavalcanti era um comandante militar paulista enviado por Washington Luís para impedir a adesão de Pernambuco à Aliança Liberal.',
      'Na madrugada de 4 de outubro de 1930, rebeldes ligados à Aliança Liberal tomaram o depósito bélico da Soledade no Recife, levando à queda e fuga do governador Estácio Coimbra e à ascensão de Carlos de Lima Cavalcanti — primeiro como interventor federal nomeado por Vargas e depois como governador constitucional (1935), até ser deposto no golpe do Estado Novo (1937).',
      'Com a vitória da Revolução de 1930, Pernambuco recusou a autoridade do Governo Provisório de Getúlio Vargas e declarou autonomia federativa durante a Revolução Constitucionalista de 1932.'
    ],
    correctIndex: 3,
    explanation:
      'O assassinato do presidente paraibano João Pessoa no Recife (26 de julho de 1930, na Confeitaria Glória) inflamou a oposição liberal em Pernambuco. Na madrugada de 4 de outubro de 1930, revolucionários (incluindo civis e oficiais tenentistas) tomaram o quartel/depósito de material bélico da Soledade, vencendo a resistência governista e provocando a fuga do governador perrepista Estácio Coimbra. Assumiu o comando do Estado o usineiro e jornalista liberal Carlos de Lima Cavalcanti (dono do "Diário da Manhã"), nomeado interventor por Getúlio Vargas e eleito governador pela Assembleia Constituinte estadual em 1935 — cargo que ocupou até ser destituído em novembro de 1937 com o golpe do Estado Novo, quando foi substituído por Agamenon Magalhães.',
    fundamentacaoLegal: 'História Contemporânea de Pernambuco • Revolução de 1930 (04/10/1930) e Governo Carlos de Lima Cavalcanti (1930–1937).',
    hint: 'Lembre-se de quem foi deposto em outubro de 1930 (Estácio Coimbra), quem governou Pernambuco entre 1930 e 1937 e quem o substituiu no Estado Novo.',
    dicaMacete: '04/10/1930 (Quartel da Soledade) → cai ESTÁCIO COIMBRA → sobe CARLOS DE LIMA CAVALCANTI (1930–1937) → golpe de 1937 → entra AGAMENON MAGALHÃES!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Pernambuco foi palco de intensos combates urbanos em 4 de outubro de 1930, que derrubaram Estácio Coimbra.',
      B: 'Incorreta. Grave anacronismo: Agamenon Magalhães assumiu apenas em 1937 (Estado Novo), e Miguel Arraes só foi eleito governador em 1962 (deposto em 1964).',
      C: 'Incorreta. Carlos de Lima Cavalcanti era usineiro e jornalista pernambucano, principal articulador civil da Aliança Liberal no Estado.',
      D: 'Correta. Traça corretamente a eclosão na Soledade (04/10/1930), a queda de Estácio Coimbra e a trajetória de Carlos de Lima Cavalcanti até sua destituição em 1937.',
      E: 'Incorreta. O governo Carlos de Lima Cavalcanti alinhou-se ao Governo Provisório de Vargas, inclusive enviando forças pernambucanas contra os paulistas em 1932.'
    },
    porqueErrou: {
      0: 'Estácio Coimbra (aliado de Washington Luís) foi derrubado pelos revolucionários de 1930 no Recife.',
      1: 'Mistura três períodos distintos (1930, 1937 e 1964): em 1930 quem caiu foi Estácio Coimbra e quem subiu foi Carlos de Lima Cavalcanti.',
      2: 'Carlos de Lima Cavalcanti era pernambucano e líder civil da Aliança Liberal, não militar paulista de Washington Luís.',
      4: 'Pernambuco, sob Carlos de Lima Cavalcanti, permaneceu fiel a Getúlio Vargas em 1932.'
    }
  },
  {
    id: 'base35_extra200_hist_021',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Estado Novo em Pernambuco (1937–1945) • Liga Social Contra o Mocambo',
    question:
      'Criada em 1939 durante a interventoria estadual de Agamenon Magalhães, a Liga Social Contra o Mocambo constituiu uma das políticas públicas mais emblemáticas do Estado Novo em Pernambuco. Sobre seus objetivos e impactos socioespaciais no Recife, assinale a alternativa correta:',
    options: [
      'Articulando discurso higienista, propaganda trabalhista-autoritária e controle social, a campanha promoveu a erradicação de milhares de mocambos nos manguezais e áreas centrais do Recife, combinando a construção de vilas operárias populares com a remoção da população pobre para áreas periféricas e morros.',
      'A Liga tinha como meta preservar arquitetonicamente os mocambos sobre os manguezais do Recife como patrimônio histórico tombado pelo Estado Novo.',
      'O programa foi idealizado pelas Ligas Camponesas de Francisco Julião para distribuir terras urbanas gratuitas aos trabalhadores rurais da Zona da Mata.',
      'A iniciativa garantiu autonomia sindical plena e direito irrestrito de greve aos moradores das vilas operárias construídas no Recife.',
      'A campanha ocorreu apenas durante a Ditadura Militar (1964–1985), sob coordenação do governador Cid Sampaio.'
    ],
    correctIndex: 0,
    explanation:
      'Sob a interventoria de Agamenon Magalhães (1937–1945), a Liga Social Contra o Mocambo (1939) foi o carro-chefe da política urbana e ideológica do Estado Novo em Pernambuco — amplamente propagandeada pelo jornal governista "Folha da Manhã". Mesclando sanitarismo higienista, assistencialismo paternalista e rigoroso controle policial-anticomunista, a Liga derrubou dezenas de milhares de mocambos (casebres de palha e taipa situados em áreas alagadas centrais, vistas como "focos de doenças e subversão"), erguendo vilas operárias limitadas e empurrando parcela expressiva dos trabalhadores pobres para a periferia e os morros da capital.',
    fundamentacaoLegal: 'Historiografia Urbana e Política de Pernambuco • Interventoria Agamenon Magalhães e Liga Social Contra o Mocambo (1939) (Dulce Pandolfi; Marcus Carvalho).',
    hint: 'Lembre-se do duplo caráter da política de Agamenon Magalhães: assistencialismo/vilas operárias de um lado, higienismo e remoção periférica de outro.',
    dicaMacete: '1939 • Agamenon Magalhães (Estado Novo) → LIGA SOCIAL CONTRA O MOCAMBO = higienismo + controle social + derrubada de mocambos + vilas operárias / ida aos morros!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Correta. Sintetiza com rigor historiográfico o caráter higienista/autoritário, a remoção dos mocambos centrais, a construção de vilas operárias e o deslocamento popular para morros e periferias.',
      B: 'Incorreta. O objetivo explícito da Liga era erradicar (derrubar) os mocambos, vistos pelo regime como insalubres e incompatíveis com a modernização urbana.',
      C: 'Incorreta. As Ligas Camponesas surgiram apenas em 1955 no campo (Engenho Galiléia), sem qualquer relação com a política estado-novista de 1939.',
      D: 'Incorreta. O Estado Novo impôs forte intervenção estatal sobre os sindicatos, proibição de greves e intensa perseguição a opositores políticos.',
      E: 'Incorreta. A Liga Social Contra o Mocambo foi criada em 1939 no Estado Novo por Agamenon Magalhães (Cid Sampaio governou de 1959 a 1963, antes do golpe de 1964).'
    },
    porqueErrou: {
      1: 'A Liga buscava erradicar — e não preservar — os mocambos das áreas centrais e alagadas do Recife.',
      2: 'A Liga Social Contra o Mocambo foi uma ação estatal de Agamenon Magalhães (1939), não das Ligas Camponesas (1955).',
      3: 'O Estado Novo suprimiu a autonomia sindical e proibiu greves, exercendo rígido controle sobre os trabalhadores.',
      4: 'O programa pertence ao Estado Novo (1939, Agamenon Magalhães), e não à Ditadura Militar.'
    }
  },
  {
    id: 'base35_extra200_hist_022',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Lutas Sociais no Campo • Ligas Camponesas, Foro, Cambão e Reforma Agrária (1955–1964)',
    question:
      'A partir de meados da década de 1950, o Engenho Galiléia (em Vitória de Santo Antão) tornou-se o berço das Ligas Camponesas, projetando Pernambuco no centro do debate nacional pela reforma agrária. Sobre as reivindicações originárias e a conquista simbólica de 1959, assinale a alternativa correta:',
    options: [
      'As Ligas Camponesas foram criadas pelos usineiros da Zona da Mata com o objetivo de manter o sistema de "cambão" e ampliar a jornada de trabalho nos canaviais.',
      'A Sociedade Agrícola e Pecuária de Plantadores de Pernambuco (SAPPP) nasceu em 1955 como partido político voltado exclusivamente à eleição de prefeitos na Região Metropolitana.',
      'Nascida em 1955 como sociedade de ajuda mútua entre foreiros (SAPPP) para resistir ao aumento do "foro", à ameaça de despejo e à prática servil do "cambão", a mobilização ganhou projeção política com o advogado e deputado Francisco Julião e conquistou, em 1959 (no governo Cid Sampaio), a desapropriação do Engenho Galiléia.',
      'O "cambão" correspondia ao salário-mínimo rural pago integralmente em moeda pelo proprietário de engenho desde o início do século XX.',
      'Após o golpe civil-militar de 1964, as Ligas Camponesas receberam apoio financeiro do regime militar para coordenar a reforma agrária em toda a Zona da Mata.'
    ],
    correctIndex: 2,
    explanation:
      'Em 1955, foreiros do Engenho Galiléia (Vitória de Santo Antão) — sob iniciativa de trabalhadores como José dos Prazeres e Zezé da Galiléia — fundaram a Sociedade Agrícola e Pecuária de Plantadores de Pernambuco (SAPPP), inicialmente voltada à assistência mútua (inclusive compra de caixões para enterros dignos) e à defesa contra o aumento abusivo do "foro" (arrendamento anual), o despejo e o "cambão" (dias de trabalho gratuito impostos ao camponês pelo dono da terra). Defendidos juridicamente pelo advogado e deputado estadual Francisco Julião, os camponeses expandiram as Ligas Camponesas e obtiveram, em dezembro de 1959 (governo Cid Sampaio), a histórica desapropriação do Engenho Galiléia — marco da luta pela reforma agrária até o desmantelamento repressivo imposto após o golpe de 1964.',
    fundamentacaoLegal: 'História Social Contemporânea de Pernambuco • Ligas Camponesas (1955–1964) e Desapropriação do Engenho Galiléia (1959).',
    hint: 'Recorde o significado dos termos históricos "foro" e "cambão", a sigla SAPPP, o papel de Francisco Julião e o marco de 1959 no governo Cid Sampaio.',
    dicaMacete: '1955 = SAPPP (Engenho Galiléia) contra FORO (aluguel) e CAMBÃO (trabalho gratuito) + FRANCISCO JULIÃO → 1959 = Desapropriação (Gov. Cid Sampaio)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. As Ligas Camponesas eram organizações de trabalhadores rurais (foreiros/camponeses) justamente contra o cambão e os abusos patronais.',
      B: 'Incorreta. A SAPPP nasceu como sociedade civil beneficente e de resistência camponesa no campo (Vitória de Santo Antão), não como partido urbano.',
      C: 'Correta. Sintetiza com exatidão a origem na SAPPP (1955), o combate ao foro e ao cambão, a atuação de Francisco Julião e a desapropriação pioneira de 1959.',
      D: 'Incorreta. O "cambão" era justamente o oposto de salário: consistia em dias de trabalho gratuito prestados obrigatoriamente pelo morador/foreiro ao proprietário da terra.',
      E: 'Incorreta. Com o golpe de 1964, as Ligas Camponesas foram colocadas na ilegalidade e violentamente reprimidas, sendo seus líderes presos, assassinados ou exilados (como Francisco Julião).'
    },
    porqueErrou: {
      0: 'As Ligas foram fundadas por camponeses foreiros para combater — e não manter — o cambão e os despejos.',
      1: 'A SAPPP surgiu em 1955 como associação camponesa de ajuda mútua no Engenho Galiléia, não como partido político metropolitano.',
      3: 'Cambão significava dias de trabalho gratuito devidos pelo camponês ao proprietário (prática semifeudal/servil), não salário em dinheiro.',
      4: 'O golpe militar de 1964 fechou e reprimiu brutalmente as Ligas Camponesas, exilando Francisco Julião.'
    }
  },
  {
    id: 'base35_extra200_hist_023',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Cultura Pernambucana • Movimento Armorial (1970) e Ariano Suassuna',
    question:
      'Lançado oficialmente em 18 de outubro de 1970 no Pátio de São Pedro, no Recife, sob liderança intelectual de Ariano Suassuna, o Movimento Armorial consolidou-se como um dos mais originais projetos estéticos nascidos em Pernambuco porque propunha:',
    options: [
      'substituir as manifestações populares nordestinas por modelos exclusivamente vanguardistas importados da indústria pop norte-americana.',
      'abandonar completamente a literatura escrita e a música de câmara, limitando-se à reedição literal de folhetos antigos sem criação autoral.',
      'restringir a produção artística pernambucana a temas do ciclo industrial recifense e da cultura eletrônica dos mangues.',
      'subordinar todas as artes plásticas do Nordeste às normas acadêmicas europeias do neoclassicismo francês do século XIX.',
      'criar uma arte erudita brasileira genuína a partir das matrizes da cultura popular nordestina — integrando literatura de cordel, xilogravura, heráldica sertaneja, cantoria de viola e música de rabeca e pífano (exemplificada pelo Quinteto Armorial).'
    ],
    correctIndex: 4,
    explanation:
      'Idealizado por Ariano Suassuna com apoio da Universidade Federal de Pernambuco (UFPE) e inaugurado em 18 de outubro de 1970 no Pátio de São Pedro (com o concerto "Três Séculos de Música Nordestina — do Barroco ao Armorial" e exposição plástica), o Movimento Armorial propôs a construção de uma arte erudita autenticamente brasileira enraizada no universo popular nordestino. Reuniu literatura, teatro, música (Quinteto Armorial, Antônio José Madureira, rabeca, viola e pífano) e artes visuais (xilogravura, Gilvan Samico, Francisco Brennand), tomando o folheto de cordel e os brasões/ferros de marcar gado sertanejos (daí o termo "armorial") como fios condutores estéticos.',
    fundamentacaoLegal: 'História Cultural de Pernambuco • Movimento Armorial (18/10/1970) e Obra de Ariano Suassuna.',
    hint: 'Associe a palavra "armorial" (heráldica/brasões) ao projeto de Ariano Suassuna de unir cultura erudita e raízes populares nordestinas.',
    dicaMacete: '1970 (Pátio de São Pedro) • ARIANO SUASSUNA → MOVIMENTO ARMORIAL = arte ERUDITA brasileira com raízes POPULARES nordestinas (cordel, xilogravura, rabeca, Quinteto Armorial)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Ariano Suassuna criticava justamente a descaracterização cultural pela importação acrítica da cultura de massa estrangeira.',
      B: 'Incorreta. O movimento estimulava intensa criação erudita autoral (romances, peças, música de câmara e gravuras) inspirada nas matrizes populares.',
      C: 'Incorreta. A fusão de ritmos regionais com rock/eletrônica e a metáfora dos mangues caracterizaram o Movimento Manguebeat (década de 1990), não o Armorial (1970).',
      D: 'Incorreta. O projeto armorial rejeitava a imitação subalterna de academismos europeus, valorizando a síntese ibérico-indígena-africana do Nordeste.',
      E: 'Correta. Define com fidelidade a proposta estética do Movimento Armorial, suas fontes populares (cordel, xilogravura, viola, rabeca) e sua expressão musical no Quinteto Armorial.'
    },
    porqueErrou: {
      0: 'O Movimento Armorial combateu a pasteurização estrangeira, buscando fortalecer a identidade artístico-popular brasileira.',
      1: 'O Armorial produziu rica obra erudita autoral em literatura, música de câmara e artes plásticas.',
      2: 'A estética ligada aos mangues e à música eletrônica/rock pertence ao Movimento Manguebeat (anos 1990), não ao Armorial (1970).',
      3: 'Em vez do neoclassicismo francês, o Armorial inspirou-se no barroco nordestino, no cordel, na xilogravura e na música sertaneja.'
    }
  },
  {
    id: 'base35_extra200_hist_024',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Redemocratização em Pernambuco • Anistia (1979), Diretas Já (1984) e Volta ao Voto Direto',
    question:
      'Entre o final da década de 1970 e a promulgação da Constituição de 1988, Pernambuco protagonizou intensas mobilizações cívicas pela redemocratização do país. Sobre o retorno de lideranças exiladas e a campanha das "Diretas Já" no Estado, assinale a alternativa correta:',
    options: [
      'A Lei da Anistia de 1979 manteve cassados os direitos políticos de Miguel Arraes até 1990, impedindo sua participação nas eleições estaduais da década de 1980.',
      'Com a Lei da Anistia (1979), o ex-governador Miguel Arraes retornou do exílio na Argélia sob forte acolhida popular no Recife; entre 1983 e 1984, amplos setores políticos, sindicais e estudantis pernambucanos integraram a campanha das "Diretas Já" (pela Emenda Dante de Oliveira), fortalecendo a transição democrática que culminou na eleição direta de Arraes ao governo estadual em 1986.',
      'A campanha das "Diretas Já" em Pernambuco teve por finalidade exclusiva exigir a aprovação de eleições indiretas via Colégio Eleitoral para o governo estadual.',
      'A Emenda Dante de Oliveira foi aprovada pela Câmara dos Deputados em abril de 1984, garantindo a eleição direta do Presidente da República ainda em janeiro de 1985.',
      'Durante o processo de abertura política (1979–1985), permaneceu em vigor o bipartidarismo rígido (ARENA e MDB), só extinto após a Constituição de 1988.'
    ],
    correctIndex: 1,
    explanation:
      'A sanção da Lei da Anistia (agosto de 1979) permitiu o regresso de perseguidos políticos pernambucanos — com destaque para o ex-governador Miguel Arraes (deposto em 1964 e exilado na Argélia), recebido em setembro de 1979 por uma multidão no Recife. Na sequência da abertura, Pernambuco viveu grandes atos públicos pela campanha das "Diretas Já" (1983–1984), em apoio à Emenda Constitucional Dante de Oliveira (rejeitada na Câmara em abril de 1984, mas decisiva para deslegitimar o regime militar). Esse acúmulo democrático — já sob o pluripartidarismo restaurado pela reforma partidária de 1979 — refletiu-se na eleição direta de Miguel Arraes para o governo de Pernambuco em 1986.',
    fundamentacaoLegal: 'História Recente de Pernambuco • Lei da Anistia (1979), Campanha das Diretas Já (1984) e Redemocratização.',
    hint: 'Lembre-se do retorno de Miguel Arraes após a Anistia de 1979, da mobilização pelas Diretas Já (1984) e da rejeição da Emenda Dante de Oliveira.',
    dicaMacete: '1979 (Anistia + fim do bipartidarismo) → volta de ARRAES (Argélia → Recife) → 1984 (DIRETAS JÁ no Recife) → 1986 (Arraes eleito governador pelo voto direto)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Anistia de 1979 permitiu o retorno de Miguel Arraes, que se elegeu deputado federal em 1982 e governador de Pernambuco em 1986.',
      B: 'Correta. Articula com precisão a volta de Arraes em 1979, a mobilização pernambucana pelas Diretas Já (1983–1984) e sua eleição direta ao governo estadual em 1986.',
      C: 'Incorreta. As "Diretas Já" exigiam justamente o oposto: o fim do Colégio Eleitoral indireto e a restauração do voto popular direto para Presidente da República.',
      D: 'Incorreta. A Emenda Dante de Oliveira não alcançou o quórum qualificado na Câmara em 25 de abril de 1984, razão pela qual Tancredo Neves foi eleito indiretamente em janeiro de 1985.',
      E: 'Incorreta. O bipartidarismo (ARENA/MDB) foi extinto já em novembro de 1979 pela reforma partidária do governo Figueiredo.'
    },
    porqueErrou: {
      0: 'Miguel Arraes recuperou os direitos políticos com a Anistia (1979), elegendo-se deputado em 1982 e governador em 1986.',
      2: 'A campanha das Diretas Já lutava pelo voto popular direto, contra as eleições indiretas do Colégio Eleitoral.',
      3: 'A Emenda Dante de Oliveira foi derrotada na Câmara em abril de 1984 (faltaram 22 votos); a primeira eleição presidencial direta pós-regime só ocorreu em 1989.',
      4: 'O pluripartidarismo foi restabelecido em novembro de 1979, quase nove anos antes da Constituição de 1988.'
    }
  },
  {
    id: 'base35_extra200_hist_025',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Patrimônio Histórico de Olinda e Recife • Reconhecimento Mundial e Marcos Arquitetônicos',
    question:
      'A preservação da memória material e arquitetônica de Olinda e do Recife sintetiza diferentes camadas da História de Pernambuco, desde o período colonial até o século XX. Acerca do patrimônio histórico dessas duas cidades, assinale a alternativa correta:',
    options: [
      'O conjunto urbano colonial de Olinda preservou-se intacto desde 1537 sem jamais ter sofrido incêndios ou reconstruções durante as guerras coloniais.',
      'O Forte de São Tiago das Cinco Pontas, no Recife, foi construído apenas na década de 1930 por Agamenon Magalhães para sediar a Liga Social Contra o Mocambo.',
      'A UNESCO conferiu ao Bairro do Recife (Recife Antigo) o título de Patrimônio Cultural da Humanidade em 1954, mantendo o Centro Histórico de Olinda fora de qualquer proteção patrimonial.',
      'Em dezembro de 1982, o Centro Histórico de Olinda foi declarado Patrimônio Histórico e Cultural da Humanidade pela UNESCO — destacando-se pelo traçado urbano colonial reconstruído após o incêndio holandês de 1631 e por monumentos barrocos como o Mosteiro de São Bento e o Convento de São Francisco —, enquanto o Recife reúne marcos históricos de múltiplas épocas, como os Fortes do Brum e das Cinco Pontas e o conjunto histórico do Bairro do Recife.',
      'O patrimônio cultural de Pernambuco protegido por organismos internacionais restringe-se exclusivamente a edificações de pedra e cal, não incluindo manifestações imateriais como o Frevo.'
    ],
    correctIndex: 3,
    explanation:
      'Em 14 de dezembro de 1982, a UNESCO inscreveu o Centro Histórico de Olinda na lista do Patrimônio Cultural da Humanidade (já protegido nacionalmente pelo IPHAN desde 1968), valorizando a harmonia entre seu traçado quinhentista/seiscentista — reconstruído pelos luso-pernambucanos após o incêndio promovido pelos holandeses em novembro de 1631 —, suas igrejas e conventos barrocos (Mosteiro de São Bento, Convento de São Francisco, Igreja da Sé) e os jardins tropicais. No Recife, o patrimônio histórico integra fortificações originadas no ciclo holandês e reestruturadas pelos portugueses (Forte de São Tiago das Cinco Pontas — palco da execução de Frei Caneca em 1825 — e Forte de São João Batista do Brum), o conjunto arquitetônico do Bairro do Recife (Recife Antigo) e bens imateriais como o Frevo (Patrimônio Imaterial da Humanidade pela UNESCO em 2012).',
    fundamentacaoLegal: 'Patrimônio Histórico-Cultural de Pernambuco • Tombamento IPHAN e Título da UNESCO ao Centro Histórico de Olinda (14/12/1982).',
    hint: 'Lembre-se do ano em que Olinda recebeu o título mundial da UNESCO (1982), do incêndio de 1631 que marcou sua reconstrução e das fortificações históricas do Recife.',
    dicaMacete: 'OLINDA = Patrimônio Mundial da UNESCO (14/12/1982), reconstruída após o incêndio holandês de 1631 | RECIFE = Fortes do Brum e Cinco Pontas + Recife Antigo + Frevo (UNESCO 2012)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Em novembro de 1631, os holandeses incendiaram Olinda para concentrar esforços militares no Recife; a cidade foi reconstruída pelos pernambucanos sobretudo a partir da segunda metade do século XVII.',
      B: 'Incorreta. O Forte das Cinco Pontas tem origem em 1630 (Forte Frederik Hendrik, erguido pelos holandeses e posteriormente reconstruído pelos portugueses), sendo inclusive palco da execução de Frei Caneca em 1825.',
      C: 'Incorreta. Quem recebeu o título de Patrimônio Cultural da Humanidade pela UNESCO em 1982 foi o Centro Histórico de Olinda (e não o Bairro do Recife em 1954).',
      D: 'Correta. Articula com precisão o reconhecimento da UNESCO a Olinda (1982), sua reconstrução pós-1631, seus monumentos barrocos e os principais marcos patrimoniais do Recife.',
      E: 'Incorreta. Além do patrimônio material, o Frevo (expressão cultural pernambucana) foi reconhecido pela UNESCO em 2012 como Patrimônio Cultural Imaterial da Humanidade.'
    },
    porqueErrou: {
      0: 'Olinda foi incendiada pelos holandeses em 1631 e posteriormente reconstruída, exibindo forte marca barroca dos séculos XVII e XVIII.',
      1: 'O Forte das Cinco Pontas data do período holandês (1630), quase trezentos anos antes de Agamenon Magalhães.',
      2: 'O título mundial da UNESCO (1982) foi concedido ao Centro Histórico de Olinda.',
      4: 'A UNESCO reconhece também o patrimônio imaterial pernambucano, como o Frevo (tombado mundialmente em 2012).'
    }
  }
];
