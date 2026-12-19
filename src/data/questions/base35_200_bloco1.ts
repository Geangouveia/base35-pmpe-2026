import type { QuizQuestion } from '../../types/game';

/**
 * CADERNO 200 BASE 35 — BLOCO I (INSTITUTO AOCP • PMPE 2026 SOLDADO)
 * 50 questões 100% inéditas e autorais:
 * - 25 questões de Língua Portuguesa (base35_200_port_001 a base35_200_port_025)
 * - 25 questões de História de Pernambuco — ZERO Geografia (base35_200_hist_001 a base35_200_hist_025)
 */
export const BASE35_200_BLOCO1: QuizQuestion[] = [
  // =========================================================================
  // LÍNGUA PORTUGUESA (25 QUESTÕES)
  // =========================================================================
  {
    id: 'base35_200_port_001',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Colocação Pronominal • Próclise, Mesóclise e Ênclise',
    question:
      'Considerando as prescrições da norma-padrão acerca da colocação dos pronomes oblíquos átonos (próclise, mesóclise e ênclise), assinale a alternativa gramaticalmente impecável:',
    options: [
      'Não realizar-se-á a solenidade cívica sem a presença do comandante-geral.',
      'Nos apresentaremos no pátio do batalhão antes do toque de alvorada.',
      'Em se tratando de policiamento preventivo, realizar-se-ão novas oficinas comunitárias no trimestre.',
      'O oficial havia comunicado-lhes as alterações do itinerário durante a manhã.',
      'Quando solicitarem-me o relatório circunstanciado, remeterei imediatamente à corregedoria.'
    ],
    correctIndex: 2,
    explanation:
      'Na construção "em + gerúndio", a próclise é obrigatória ("Em se tratando"). Na oração principal, após a pausa marcada pela vírgula (que impede atração) e diante de verbo no futuro do presente sem palavra atrativa, impõe-se a mesóclise ("realizar-se-ão"), com o verbo no plural concordando com o sujeito paciente "novas oficinas comunitárias".',
    fundamentacaoLegal: 'Gramática Normativa • Regras de Colocação Pronominal (Bechara; Cunha & Cintra).',
    hint: 'Atenção à estrutura "em + se + gerúndio" e à obrigatoriedade da mesóclise no futuro sem fator de atração.',
    dicaMacete: 'EM + SE + GERÚNDIO = próclise obrigatória; futuro após vírgula sem atrativo = mesóclise!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A palavra negativa "Não" é fator obrigatório de próclise e prevalece sobre a mesóclise ("Não se realizará").',
      B: 'Incorreta. A norma-padrão proíbe iniciar período com pronome oblíquo átono; no futuro do presente, exige-se mesóclise ("Apresentar-nos-emos").',
      C: 'Correta. Emprega adequadamente a próclise obrigatória em "Em se tratando" e a mesóclise em "realizar-se-ão", pois não há palavra atrativa após a vírgula.',
      D: 'Incorreta. É proibida a ênclise ao particípio ("comunicado-lhes"); o correto seria "havia-lhes comunicado" ou "havia lhes comunicado".',
      E: 'Incorreta. A conjunção subordinativa temporal "Quando" atrai obrigatoriamente o pronome para antes do verbo ("Quando me solicitarem").'
    },
    porqueErrou: {
      0: 'Palavra negativa ("Não") anula a mesóclise e exige próclise obrigatória: "Não se realizará".',
      1: 'Não se inicia período com pronome oblíquo átono na norma culta; o correto é "Apresentar-nos-emos".',
      3: 'Jamais se coloca pronome átono enclítico ao particípio ("comunicado-lhes" está errado).',
      4: 'Conjunções subordinativas como "Quando" são atrativas e exigem próclise: "Quando me solicitarem".'
    }
  },
  {
    id: 'base35_200_port_002',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Regência Verbal e Nominal com Pronome Relativo',
    question:
      'Na norma culta, quando o verbo ou o nome exige preposição, esta deve anteceder o pronome relativo. Assinale a alternativa em que a regência antes do pronome relativo está rigorosamente correta:',
    options: [
      'A portaria a que o comando aludiu estabelece critérios de que os candidatos precisam para a inspeção de saúde.',
      'O regulamento cujo o cumprimento todos aspiram foi atualizado pela Diretoria de Ensino.',
      'A solenidade que assistimos no Quartel do Derby emocionou os familiares dos formandos.',
      'O município onde o pelotão se dirigiu fica situado no Sertão do Moxotó.',
      'Os princípios éticos com os quais a corporação obedece norteiam o serviço ostensivo.'
    ],
    correctIndex: 0,
    explanation:
      'O verbo "aludir" é transitivo indireto e rege a preposição "a" (aludir a algo -> "a portaria a que o comando aludiu"). Da mesma forma, "precisar" rege a preposição "de" (precisar de algo -> "critérios de que os candidatos precisam"). Ambas as preposições estão corretamente antepostas aos pronomes relativos.',
    fundamentacaoLegal: 'Gramática Normativa • Regência Verbal e Emprego dos Pronomes Relativos.',
    hint: 'Verifique a preposição exigida por cada verbo da oração adjetiva e confirme se ela aparece antes do relativo.',
    dicaMacete: 'Verbo pede preposição? Ela pula para a frente do QUE, QUAL, QUEM, CUJO ou ONDE!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. "Aludir" rege "a" ("a que") e "precisar" rege "de" ("de que"), ambos em perfeita conformidade normativa.',
      B: 'Incorreta. Há erro duplo: "cujo" não admite artigo posposto ("cujo o") e "aspirar" (almejar) exige preposição "a" ("a cujo cumprimento").',
      C: 'Incorreta. "Assistir" no sentido de presenciar é transitivo indireto e exige preposição "a" ("A solenidade a que assistimos").',
      D: 'Incorreta. O verbo "dirigir-se" indica movimento e exige preposição "a", requerendo "aonde" ou "ao qual", e não "onde".',
      E: 'Incorreta. O verbo "obedecer" rege a preposição "a" ("aos quais"), e não a preposição "com".'
    },
    porqueErrou: {
      1: 'Nunca se emprega artigo após "cujo", e "aspirar" no sentido de desejar pede preposição "a" ("a cujo cumprimento").',
      2: '"Assistir" (ver/presenciar) exige preposição "a": o correto é "A solenidade a que assistimos".',
      3: 'Com verbo de movimento ("dirigir-se a"), usa-se "aonde" ou "ao qual", jamais "onde".',
      4: '"Obedecer" rege a preposição "a" ("aos quais"), não "com os quais".'
    }
  },
  {
    id: 'base35_200_port_003',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Concordância Verbal • Sujeito Composto',
    question:
      'Acerca das regras de concordância verbal com sujeito composto, assinale a alternativa redigida em plena consonância com o padrão culto da língua:',
    options: [
      'As viaturas, os rádios comunicadores e os coletes balísticos, tudo foram conferidos antes do turno.',
      'Ou o tenente ou o capitão assumirão a chefia exclusiva da seção de logística amanhã.',
      'Os documentos sigilosos e o laudo pericial desapareceu misteriosamente do cofre do setor.',
      'Tu e o cabo de dia entregará o relatório consolidado à chefia de operações.',
      'Chegou ao pátio do quartel, sob forte chuva, o coronel e sua equipe de assessores.'
    ],
    correctIndex: 4,
    explanation:
      'Quando o sujeito composto aparece posposto (depois) ao verbo ("o coronel e sua equipe de assessores"), a norma-padrão faculta duas concordâncias: no plural ("Chegaram") ou no singular, concordando por atração com o núcleo mais próximo ("Chegou... o coronel").',
    fundamentacaoLegal: 'Gramática Normativa • Concordância Verbal com Sujeito Composto Posposto.',
    hint: 'Lembre-se de como funciona a concordância quando o sujeito composto vem DEPOIS do verbo.',
    dicaMacete: 'Sujeito composto DEPOIS do verbo? Pode ir para o plural OU concordar com o vizinho mais próximo!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Quando os núcleos são resumidos por aposto recapitulativo ("tudo"), o verbo deve concordar no singular com o termo resumidor ("tudo foi conferido").',
      B: 'Incorreta. Com a conjunção "ou" expressando exclusão (apenas um exercerá a chefia exclusiva), o verbo vai obrigatoriamente para o singular ("assumirá").',
      C: 'Incorreta. Com sujeito composto anteposto de núcleos distintos, o verbo deve ir obrigatoriamente para o plural ("desapareceram").',
      D: 'Incorreta. Sujeito composto de 2ª e 3ª pessoas ("Tu e o cabo") exige plural ("entregareis" ou "entregarão"), nunca singular.',
      E: 'Correta. Estando posposto o sujeito composto, admite-se a concordância atrativa com o núcleo mais próximo ("Chegou... o coronel").'
    },
    porqueErrou: {
      0: 'O aposto resumidor "tudo" obriga o verbo a ficar no singular: "tudo foi conferido".',
      1: 'Se a chefia é exclusiva, "ou" tem valor excludente e exige verbo no singular: "assumirá".',
      2: 'Sujeito composto antes do verbo exige plural: "desapareceram".',
      3: 'Dois núcleos antepostos ("Tu e o cabo") jamais levam o verbo para a 3ª pessoa do singular.'
    }
  },
  {
    id: 'base35_200_port_004',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Concordância Verbal • Expressões Partitivas e Partícula "SE"',
    question:
      'Assinale a alternativa em que a concordância verbal envolvendo expressões partitivas ou a partícula "se" obedece integralmente à norma-padrão:',
    options: [
      'Tratam-se de diretrizes estratégicas que orientam o policiamento nas divisas estaduais.',
      'Grande parte dos candidatos aprovados na etapa objetiva já iniciaram o preparo físico, pois se exige deles rigoroso condicionamento.',
      'Divulgou-se, no Diário Oficial de ontem, os novos critérios de promoção por merecimento.',
      'Confiaram-se nos novos sensores biométricos instalados na entrada da academia policial.',
      'Precisam-se de peritos papiloscopistas para reforçar o plantão do fim de semana.'
    ],
    correctIndex: 1,
    explanation:
      'Com expressão partitiva seguida de substantivo plural ("Grande parte dos candidatos"), o verbo admite tanto o singular ("iniciou") quanto o plural ("iniciaram"). Na segunda oração, o verbo transitivo direto "exigir" acompanhado do pronome apassivador "se" concorda com o sujeito paciente singular ("rigoroso condicionamento" -> "se exige").',
    fundamentacaoLegal: 'Gramática Normativa • Expressões Partitivas, Voz Passiva Sintética e Índice de Indeterminação.',
    hint: 'Separe VTD + SE (o verbo varia conforme o sujeito paciente) de VTI + SE (o verbo trava na 3ª pessoa do singular).',
    dicaMacete: 'Verbo COM preposição + SE = trava no singular (Trata-se de, Precisa-se de, Confia-se em)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Tratar-se de" é verbo transitivo indireto com índice de indeterminação do sujeito; deve ficar no singular ("Trata-se de diretrizes").',
      B: 'Correta. A expressão partitiva com especificador plural admite plural ("iniciaram"), e "se exige" concorda no singular com o sujeito paciente "rigoroso condicionamento".',
      C: 'Incorreta. "Divulgar" é VTD com pronome apassivador; o sujeito paciente plural ("os novos critérios") exige verbo no plural ("Divulgaram-se").',
      D: 'Incorreta. "Confiar em" é VTI com índice de indeterminação do sujeito; o verbo permanece na 3ª pessoa do singular ("Confiou-se nos novos sensores").',
      E: 'Incorreta. "Precisar de" é VTI com índice de indeterminação do sujeito; o verbo não vai para o plural ("Precisa-se de peritos").'
    },
    porqueErrou: {
      0: 'Com verbo transitivo indireto ("tratar de") + "se", o sujeito é indeterminado e o verbo trava no singular: "Trata-se".',
      2: '"Os novos critérios" é sujeito paciente de "divulgar" (VTD + se); logo, o verbo deve ir ao plural: "Divulgaram-se".',
      3: '"Confiar em" é VTI + "se" (sujeito indeterminado): o correto é "Confiou-se nos novos sensores".',
      4: '"Precisar de" é VTI + "se" (sujeito indeterminado): o correto é "Precisa-se de peritos".'
    }
  },
  {
    id: 'base35_200_port_005',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Emprego do Sinal Indicativo de Crase • Casos Especiais',
    question:
      'Considerando casos especiais de ocorrência e proibição do acento grave indicativo de crase (palavra "distância", paralelismo, pronomes e locuções), assinale a alternativa correta:',
    options: [
      'O curso de atualização será ministrado à distância para todos os praças do interior.',
      'O atendimento ao cidadão na delegacia funciona de segunda à sexta-feira, sem interrupção.',
      'Os recrutas entregaram o requerimento assinado à Vossa Senhoria ainda no período matutino.',
      'O pelotão manteve-se à distância de trezentos metros do imóvel e recorreu àquele protocolo de mediação.',
      'A aquisição das novas viaturas blindadas foi quitada à prazo, conforme o edital licitatório.'
    ],
    correctIndex: 3,
    explanation:
      'A palavra "distância" recebe crase obrigatória quando vem especificada/determinada ("à distância de trezentos metros"). Em "recorreu àquele", o verbo "recorrer" rege a preposição "a", que se funde ao "a" inicial do pronome demonstrativo "aquele".',
    fundamentacaoLegal: 'Gramática Normativa • Regras Especiais de Emprego da Crase.',
    hint: '"Distância" só pede crase se vier determinada; e "recorrer a + aquele" forma crase.',
    dicaMacete: 'A distância (sem número) = SEM crase; À distância de 300m (determinada) = COM crase!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Sem especificação/determinação, a locução "a distância" não recebe acento grave.',
      B: 'Incorreta. Pelo paralelismo na correlação "de... a...", ausente o artigo em "de segunda", não há crase em "a sexta-feira".',
      C: 'Incorreta. Não se usa crase antes de pronomes de tratamento como "Vossa Senhoria", pois não admitem artigo feminino.',
      D: 'Correta. "Distância" está determinada ("de trezentos metros") e "recorrer a" funde-se corretamente ao demonstrativo "aquele" ("àquele").',
      E: 'Incorreta. Não ocorre crase antes de substantivo masculino ("a prazo").'
    },
    porqueErrou: {
      0: 'Quando "distância" não está determinada, não se emprega crase: "a distância".',
      1: 'Na estrutura "de segunda a sexta-feira", a ausência de artigo no primeiro termo impede crase no segundo.',
      2: 'Pronomes de tratamento como "Vossa Senhoria" rejeitam artigo e, portanto, não admitem crase.',
      4: '"Prazo" é palavra masculina; o correto é "a prazo", sem acento grave.'
    }
  },
  {
    id: 'base35_200_port_006',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Crase • Emprego Facultativo vs. Obrigatório',
    question:
      'Considerando as regras de emprego facultativo e obrigatório do sinal indicativo de crase, assinale a alternativa em que a retirada do acento grave NÃO provocaria erro gramatical nem alteração de sentido:',
    options: [
      'A guarnição deslocou-se às pressas para conter o tumulto no terminal rodoviário.',
      'O comandante encaminhou elogio formal à sua equipe pelo desempenho na operação integrada.',
      'As recomendações do comando referem-se àquela ocorrência registrada no bairro da Boa Vista.',
      'O desfile cívico-militar terá início exatamente às oito horas da manhã na Avenida Guararapes.',
      'O sargento permaneceu atento à medida que o efetivo avançava pelo corredor principal.'
    ],
    correctIndex: 1,
    explanation:
      'Antes de pronome possessivo feminino adjetivo no singular que acompanha substantivo expresso ("sua equipe"), o emprego do artigo definido é facultativo; por conseguinte, a crase também é facultativa ("à sua equipe" ou "a sua equipe").',
    fundamentacaoLegal: 'Gramática Normativa • Casos Facultativos do Sinal Indicativo de Crase.',
    hint: 'Procure um dos três casos clássicos de crase facultativa: pronome possessivo feminino singular, nome próprio feminino ou após "até".',
    dicaMacete: 'Crase facultativa = "ATÉ a Maria (nome) usar SUA (possessivo singular) farda"!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Às pressas" é locução adverbial feminina de modo, de crase obrigatória.',
      B: 'Correta. Diante de pronome possessivo feminino adjetivo no singular ("sua equipe"), a crase é facultativa, podendo ser retirada sem erro.',
      C: 'Incorreta. "Referir-se a" + "aquela" exige obrigatoriamente a fusão "àquela".',
      D: 'Incorreta. Na indicação de horas exatas ("às oito horas"), o emprego da crase é obrigatório.',
      E: 'Incorreta. "À medida que" é locução conjuntiva proporcional feminina, exigindo acento grave obrigatório.'
    },
    porqueErrou: {
      0: '"Às pressas" é locução adverbial feminina; a retirada do acento gera erro gramatical.',
      2: 'A fusão da preposição "a" com o demonstrativo "aquela" ("àquela") é obrigatória.',
      3: 'Antes de numeral indicativo de hora exata ("às oito horas"), a crase é obrigatória.',
      4: '"À medida que" é locução conjuntiva feminina com crase obrigatória.'
    }
  },
  {
    id: 'base35_200_port_007',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Pontuação • Orações Subordinadas Adjetivas Restritivas e Explicativas',
    question:
      'Considere a frase publicada em um edital de concurso público: "Os candidatos que entregaram a documentação fora do prazo previsto foram eliminados do certame." Caso o redator inserisse uma vírgula após "candidatos" e outra após "previsto", mantendo o restante inalterado, ocorreria:',
    options: [
      'apenas melhora rítmica para facilitar a leitura em voz alta, sem qualquer alteração de sentido ou classificação sintática.',
      'erro gramatical grave, por separar indevidamente o sujeito simples de seu predicado verbal.',
      'transformação da oração subordinada substantiva objetiva direta em oração coordenada explicativa.',
      'preservação do sentido restritivo original, pois o pronome relativo "que" impede interpretações generalizantes.',
      'alteração substancial de sentido, pois a oração deixaria de ser adjetiva restritiva e passaria a adjetiva explicativa, dando a entender que todos os candidatos entregaram a documentação fora do prazo e foram eliminados.'
    ],
    correctIndex: 4,
    explanation:
      'Sem vírgulas, a oração "que entregaram a documentação fora do prazo previsto" é subordinada adjetiva restritiva, delimitando apenas o subconjunto dos candidatos eliminados. Isolada por vírgulas, torna-se adjetiva explicativa, atribuindo o atraso e a eliminação à totalidade dos candidatos do certame.',
    fundamentacaoLegal: 'Sintaxe do Período Composto • Orações Adjetivas e Efeitos Semânticos da Pontuação.',
    hint: 'Compare o alcance da afirmação: "só os atrasados" (sem vírgulas) versus "todos os candidatos" (entre vírgulas).',
    dicaMacete: 'Adjetiva SEM vírgula = Restritiva (uma parte); COM vírgulas = Explicativa (o todo)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A pontuação em orações adjetivas não é meramente rítmica; ela modifica a classificação sintática e o valor semântico do período.',
      B: 'Incorreta. Isolar uma oração subordinada adjetiva explicativa intercalada com duas vírgulas é gramaticalmente correto, embora altere o sentido.',
      C: 'Incorreta. A oração introduzida pelo pronome relativo "que" é adjetiva, e não substantiva objetiva direta nem coordenada.',
      D: 'Incorreta. Justamente a presença das vírgulas retira o caráter restritivo e confere sentido generalizante (explicativo).',
      E: 'Correta. As vírgulas transformam a adjetiva restritiva em explicativa, generalizando o fato a todos os candidatos.'
    },
    porqueErrou: {
      0: 'As vírgulas nas orações adjetivas alteram diretamente o sentido da frase; não são meramente rítmicas.',
      1: 'Uma oração intercalada entre duas vírgulas não infringe a regra de proibição de vírgula entre sujeito e verbo.',
      2: 'Trata-se de oração subordinada adjetiva (introduzida por pronome relativo), não substantiva nem coordenada.',
      3: 'O pronome relativo "que" introduz tanto adjetivas restritivas quanto explicativas, a depender da pontuação.'
    }
  },
  {
    id: 'base35_200_port_008',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Pontuação • Adjunto Adverbial Deslocado, Zeugma e Conjunção Posposta',
    question:
      'Considerando as regras normativas que regem o emprego da vírgula em adjuntos adverbiais deslocados, elipses verbais (zeugma) e conjunções adversativas pospostas, assinale a alternativa inteiramente correta:',
    options: [
      'Durante toda a madrugada de sábado no bairro do Recife, os agentes monitoraram o perímetro; o relatório técnico, porém, apontou ajustes: o primeiro pelotão assumiu o setor norte, e o segundo, o setor sul.',
      'Os integrantes da comissão organizadora do certame estadual, aprovaram ontem o cronograma das provas.',
      'O inspetor comunicou aos presentes, que a vistoria nos alojamentos começaria ao meio-dia.',
      'A equipe realizou buscas ostensivas, mas, não localizou o veículo mencionado na denúncia.',
      'Os soldados revisaram, o equipamento de proteção, o rádio tático e a documentação da viatura.'
    ],
    correctIndex: 0,
    explanation:
      'Na alternativa A: o adjunto adverbial longo deslocado está separado por vírgula; o ponto e vírgula separa orações coordenadas já pontuadas internamente; a conjunção adversativa deslocada "porém" vem isolada por vírgulas; os dois-pontos introduzem o esclarecimento; a vírgula antes de "e" justifica-se pelos sujeitos distintos; e a vírgula após "o segundo" marca corretamente a elipse (zeugma) do verbo "assumiu".',
    fundamentacaoLegal: 'Gramática Normativa • Emprego da Vírgula, Ponto e Vírgula e Dois-Pontos.',
    hint: 'Elimine imediatamente qualquer frase que coloque vírgula entre sujeito e verbo ou entre verbo e objeto direto.',
    dicaMacete: 'Nunca separe S-V-O por vírgula única; conjunção deslocada ("porém") vai entre vírgulas; verbo omitido (zeugma) pede vírgula!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Todos os sinais — adjunto adverbial longo, ponto e vírgula, "porém" deslocado, dois-pontos e zeugma verbal — seguem rigorosamente a norma culta.',
      B: 'Incorreta. Separa indevidamente o sujeito ("Os integrantes da comissão organizadora do certame estadual") do verbo ("aprovaram").',
      C: 'Incorreta. Coloca vírgula proibida entre o verbo transitivo ("comunicou") e sua oração subordinada substantiva objetiva direta ("que a vistoria...").',
      D: 'Incorreta. A conjunção "mas" em início de oração não admite vírgula logo depois de si ("mas, não").',
      E: 'Incorreta. Separa por vírgula o verbo transitivo direto ("revisaram") de seu complemento ("o equipamento de proteção...").'
    },
    porqueErrou: {
      1: 'É proibido separar o sujeito do verbo com vírgula, ainda que o sujeito seja extenso.',
      2: 'Não se separa o verbo transitivo de sua oração objetiva direta por vírgula.',
      3: 'Não se usa vírgula após "mas" quando não há termo intercalado imediatamente seguinte.',
      4: 'A vírgula após "revisaram" separa indevidamente o verbo de seu objeto direto.'
    }
  },
  {
    id: 'base35_200_port_009',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Valores Semânticos das Conjunções • Concessivas',
    question:
      'Leia o período a seguir: "POSTO QUE as condições de visibilidade na serra fossem precárias, a aeronave de resgate concluiu o pouso com segurança." A locução conjuntiva destacada ("posto que") estabelece relação de sentido idêntica à da frase original — preservando a correção gramatical — caso seja substituída por:',
    options: [
      'porquanto',
      'consoante',
      'contanto que',
      'ainda que',
      'à medida que'
    ],
    correctIndex: 3,
    explanation:
      'Na norma culta, a locução conjuntiva "posto que" tem valor CONCESSIVO (equivale a "embora", "conquanto", "ainda que", "se bem que"), expressando um obstáculo que não impede a realização da ação principal e regendo o verbo no subjuntivo ("fossem"). Sua substituta exata é "ainda que".',
    fundamentacaoLegal: 'Sintaxe do Período Composto • Orações Subordinadas Adverbiais Concessivas.',
    hint: 'Não confunda "posto que" com "visto que"! Observe também o verbo no imperfeito do subjuntivo ("fossem").',
    dicaMacete: 'POSTO QUE = CONQUANTO = EMBORA = AINDA QUE (tudo é CONCESSÃO!). Já VISTO QUE = CAUSA!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Porquanto" tem valor causal ou explicativo (equivale a "porque", "visto que"), alterando o sentido concessivo.',
      B: 'Incorreta. "Consoante" é conjunção conformativa (equivale a "conforme", "segundo").',
      C: 'Incorreta. "Contanto que" expressa condição (equivale a "desde que"), e não concessão.',
      D: 'Correta. "Ainda que" é locução concessiva exata, mantém o sentido de ressalva e combina perfeitamente com o verbo no subjuntivo ("fossem").',
      E: 'Incorreta. "À medida que" indica proporcionalidade simultânea, não concessão.'
    },
    porqueErrou: {
      0: '"Porquanto" equivale a "porque" (causa/explicação), enquanto "posto que" é concessivo.',
      1: '"Consoante" significa "conforme" (conformidade), o que quebra a lógica do período.',
      2: '"Contanto que" exprime condição ("desde que"), não concessão.',
      4: '"À medida que" traduz proporção, não oposição/concessão.'
    }
  },
  {
    id: 'base35_200_port_010',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Valores Semânticos das Conjunções • Finais, Proporcionais e Consecutivas',
    question:
      'Analise as relações lógico-semânticas estabelecidas pelos conectivos em destaque nos três períodos abaixo:\nI. "A corporação ampliou o efetivo nas vias expressas, PARA QUE o tempo de resposta às emergências caísse pela metade."\nII. "QUANTO MAIS os dados criminais eram georreferenciados, MAIS rápido o comando redistribuía as rondas nos bairros críticos."\nIII. "O sistema de rádio operou com TAMANHA estabilidade QUE nenhuma equipe perdeu contato durante o temporal."\nOs conectivos destacados expressam, respectivamente:',
    options: [
      'I. Consequência; II. Conformidade; III. Comparação.',
      'I. Causa; II. Temporalidade; III. Finalidade.',
      'I. Finalidade; II. Proporcionalidade; III. Consequência.',
      'I. Finalidade; II. Adversidade; III. Explicação.',
      'I. Condição; II. Proporcionalidade; III. Restrição.'
    ],
    correctIndex: 2,
    explanation:
      'Em I, "para que" introduz o objetivo pretendido (oração subordinada adverbial final). Em II, a correlação "Quanto mais..., mais..." estabelece progressão concomitante entre dois fatos (proporcionalidade). Em III, o intensificador "tamanha" correlacionado a "que" introduz o efeito produzido (consequência — oração consecutiva).',
    fundamentacaoLegal: 'Sintaxe do Período Composto • Orações Subordinadas Adverbiais Finais, Proporcionais e Consecutivas.',
    hint: 'Identifique o termo intensificador "tamanha... que" no item III — marca clássica de consequência!',
    dicaMacete: 'PARA QUE = Fim; QUANTO MAIS... MAIS = Proporção; TÃO/TANTO/TAMANHO + QUE = Consequência!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverte finalidade com consequência em I e classifica erroneamente II e III.',
      B: 'Incorreta. "Para que" não indica causa, e "tamanha... que" indica consequência, não finalidade.',
      C: 'Correta. Identifica exatamente: I = Finalidade ("para que"), II = Proporcionalidade ("quanto mais... mais") e III = Consequência ("tamanha... que").',
      D: 'Incorreta. Acerta apenas o item I; II não é adversidade e III não é explicação.',
      E: 'Incorreta. Acerta apenas o item II; I não é condição e III não é restrição.'
    },
    porqueErrou: {
      0: '"Para que" exprime objetivo (finalidade), não consequência; e "tamanha... que" exprime consequência, não comparação.',
      1: '"Para que" é final (não causal) e "tamanha... que" introduz consequência (não finalidade).',
      3: '"Quanto mais... mais" indica proporcionalidade (não adversidade), e "tamanha... que" indica consequência.',
      4: '"Para que" introduz finalidade (não condição), e "tamanha... que" introduz consequência.'
    }
  },
  {
    id: 'base35_200_port_011',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Coesão Referencial • Anáfora, Catáfora e Pronomes Demonstrativos',
    question:
      'Leia o excerto a seguir:\n"A prevenção primária e a repressão qualificada compõem pilares complementares da segurança pública contemporânea: esta atua de modo focalizado sobre delitos já desencadeados, enquanto aquela busca reduzir vulnerabilidades sociais antes da eclosão do crime. Os gestores estaduais compreendem isto: nenhuma estratégia isolada sustenta resultados duradouros."\nCom base nos mecanismos de coesão referencial empregados no texto, assinale a alternativa correta:',
    options: [
      'O pronome "esta" retoma "prevenção primária", por se tratar do primeiro termo enunciado no período.',
      'O pronome "aquela" exerce função catafórica, anunciando a expressão "vulnerabilidades sociais".',
      'O pronome "isto" atua como elemento anafórico, resumindo exclusivamente a atuação da repressão qualificada.',
      'Os pronomes "esta" e "aquela" exercem coesão anafórica, retomando respectivamente "repressão qualificada" e "prevenção primária", ao passo que "isto" exerce coesão catafórica ao anunciar a declaração que se segue aos dois-pontos.',
      'A substituição de "esta" por "essa" e de "isto" por "isso" manteria integralmente o rigor normativo da referenciação interna de elementos próximos e catafóricos.'
    ],
    correctIndex: 3,
    explanation:
      'Na coesão referencial normativa, ao retomar dois termos citados anteriormente (anáfora), "esta" refere-se ao último/mais próximo ("repressão qualificada") e "aquela" refere-se ao primeiro/mais distante ("prevenção primária"). Já "isto" antecipa uma informação ainda não enunciada ("nenhuma estratégia isolada sustenta resultados duradouros"), configurando catáfora.',
    fundamentacaoLegal: 'Linguística Textual e Gramática Normativa • Coesão Referencial Anafórica e Catafórica.',
    hint: 'Na retomada de dois termos já ditos: ESTE = o mais perto (último); AQUELE = o mais longe (primeiro). ISTO = o que ainda vai ser dito!',
    dicaMacete: 'ANÁFORA olha para TRÁS ("esta"/"aquela"); CATÁFORA aponta para FRENTE ("isto: ...").',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Na enumeração prévia de dois termos, "esta" retoma o último citado ("repressão qualificada"), e não o primeiro.',
      B: 'Incorreta. "Aquela" retoma um elemento já mencionado ("prevenção primária"), exercendo função anafórica, não catafórica.',
      C: 'Incorreta. "Isto" aponta para a oração posterior aos dois-pontos (catáfora), não para o trecho anterior.',
      D: 'Correta. Descreve com precisão os referentes anafóricos de "esta" e "aquela" e a função catafórica de "isto".',
      E: 'Incorreta. No padrão culto cobrado em provas, usa-se "isto" (com T) para anunciar o que virá (catáfora) e "este/aquele" no contraste de dois antecedentes.'
    },
    porqueErrou: {
      0: 'Quando há dois referentes anteriores, "esta" retoma o mais próximo ("repressão qualificada"), não o primeiro.',
      1: '"Aquela" aponta para trás ("prevenção primária"), caracterizando anáfora, e não catáfora.',
      2: '"Isto" anuncia a frase depois dos dois-pontos, sendo elemento catafórico.',
      4: 'Na norma rigorosa, "isto" introduz catáfora e "este/aquele" distingue o referente próximo do distante.'
    }
  },
  {
    id: 'base35_200_port_012',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Coesão Sequencial e Operadores Argumentativos',
    question:
      'Observe o encadeamento argumentativo do parágrafo a seguir:\n"O policiamento orientado para a resolução de problemas reduz reincidências locais; ademais, fortalece a legitimidade institucional perante os moradores. Destarte, investir em capacitação mediadora deixa de ser acessório para tornar-se prioridade estratégica."\nAssinale a alternativa que apresenta, respectivamente, o valor semântico dos operadores "ademais" e "destarte" e substitutos perfeitamente equivalentes no contexto:',
    options: [
      'Oposição ("todavia") e explicação ("porquanto").',
      'Alternância ("ora") e concessão ("conquanto").',
      'Adição argumentativa ("outrossim" / "além disso") e conclusão ("portanto" / "logo").',
      'Conclusão ("dessarte") e finalidade ("para que").',
      'Restrição ("senão") e condição ("caso").'
    ],
    correctIndex: 2,
    explanation:
      'O operador "ademais" soma um argumento de mesma orientação discursiva ao anterior, equivalendo a "além disso" ou "outrossim" (adição). Já "destarte" (variante de "dessarte") significa "deste modo", "assim sendo", exercendo função conclusiva equivalente a "portanto" ou "logo".',
    fundamentacaoLegal: 'Coesão Sequencial e Semântica Textual • Operadores Argumentativos.',
    hint: '"Ademais" = a mais (soma); "destarte" = desta arte / desta maneira (conclusão).',
    dicaMacete: 'ADEMAIS / OUTROSSIM = Além disso (soma); DESTARTE / DESSARTE = Portanto (conclusão)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Ademais" não opõe argumentos, e "destarte" é conclusivo, não explicativo.',
      B: 'Incorreta. Nem alternância nem concessão correspondem aos operadores presentes no parágrafo.',
      C: 'Correta. "Ademais" introduz acréscimo de argumento ("outrossim"/"além disso") e "destarte" introduz conclusão ("portanto"/"logo").',
      D: 'Incorreta. Inverte a ordem e confunde o segundo operador com finalidade.',
      E: 'Incorreta. Nenhum dos dois termos expressa restrição ou hipótese condicional.'
    },
    porqueErrou: {
      0: '"Ademais" soma argumentos (não opõe) e "destarte" conclui o raciocínio (não explica).',
      1: 'Os conectivos empregados indicam adição e conclusão, não alternância e concessão.',
      3: '"Ademais" significa "além disso" (não conclusão) e "destarte" é conclusivo (não final).',
      4: '"Ademais" é aditivo e "destarte" é conclusivo; nenhum expressa restrição ou condição.'
    }
  },
  {
    id: 'base35_200_port_013',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Reescrita de Frases • Preservação de Sentido e Correção Gramatical',
    question:
      'Considere a frase original: "Como o protocolo de triagem foi reformulado pela equipe de inteligência, os atendimentos prioritários ganharam agilidade."\nAssinale a alternativa em que a reescrita preserva integralmente o sentido original e atende rigorosamente à norma-padrão da Língua Portuguesa:',
    options: [
      'Embora a equipe de inteligência tenha reformulado o protocolo de triagem, os atendimentos prioritários ganharam agilidade.',
      'Os atendimentos prioritários ganharam agilidade porque a equipe de inteligência reformulou o protocolo de triagem.',
      'A equipe de inteligência reformulou o protocolo de triagem, a fim de que os atendimentos prioritários ganhassem agilidade.',
      'Os atendimentos prioritários ganharam agilidade; entretanto, o protocolo de triagem foi reformulado pela equipe de inteligência.',
      'Os atendimentos prioritários, uma vez que reformulado o protocolo de triagem, ganhou agilidade pela equipe de inteligência.'
    ],
    correctIndex: 1,
    explanation:
      'No período original, a conjunção "Como" anteposta à oração principal introduz uma CAUSA ("o protocolo de triagem foi reformulado pela equipe de inteligência" — voz passiva), cujo efeito foi o ganho de agilidade. Na alternativa B, a oração causal foi corretamente transposta para a voz ativa ("a equipe de inteligência reformulou o protocolo de triagem") e introduzida pela conjunção causal "porque", mantendo sentido e gramática intactos.',
    fundamentacaoLegal: 'Reescrita de Frases e Equivalência Sintático-Semântica • Padrão Instituto AOCP.',
    hint: 'Identifique primeiro o valor da conjunção "Como" no início do período: causa, comparação ou conformidade?',
    dicaMacete: 'COMO no início da frase (antes da principal) quase sempre = PORQUE / JÁ QUE (Causa)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Troca a relação de causa ("Como") por concessão ("Embora"), distorcendo a lógica do enunciado.',
      B: 'Correta. Preserva o nexo causal ("porque"), transpõe fielmente a voz passiva para a ativa e mantém perfeita correção gramatical.',
      C: 'Incorreta. Substitui um resultado efetivamente ocorrido por uma finalidade/intenção ("a fim de que... ganhassem"), alterando o sentido.',
      D: 'Incorreta. Introduz oposição ("entretanto"), anulando a relação de causa e efeito original.',
      E: 'Incorreta. Apresenta erro grave de concordância verbal ("Os atendimentos prioritários... ganhou") e incoerência no agente da ação.'
    },
    porqueErrou: {
      0: '"Embora" é concessivo e inverte a relação causal expressa por "Como".',
      2: '"A fim de que" expressa intenção/objetivo, não garantindo que a agilidade realmente ocorreu como efeito.',
      3: '"Entretanto" marca oposição (adversidade), destruindo o sentido causal original.',
      4: 'Há erro de concordância ("Os atendimentos... ganhou") e construção truncada.'
    }
  },
  {
    id: 'base35_200_port_014',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Reescrita de Frases • Orações Subordinadas Reduzidas e Desenvolvidas',
    question:
      'No período "Ao revisarem os registros da central de monitoramento, os analistas detectaram a falha no encaminhamento das ocorrências", a oração inicial é reduzida de infinitivo com valor temporal. Assinale a alternativa em que sua transposição para a forma desenvolvida preserva o sentido original e a correção gramatical:',
    options: [
      'Caso revisem os registros da central de monitoramento, os analistas detectaram a falha no encaminhamento das ocorrências.',
      'Ainda que revisassem os registros da central de monitoramento, os analistas detectaram a falha no encaminhamento das ocorrências.',
      'Para que revisassem os registros da central de monitoramento, os analistas detectaram a falha no encaminhamento das ocorrências.',
      'Conquanto revisaram os registros da central de monitoramento, os analistas detectaram a falha no encaminhamento das ocorrências.',
      'Quando revisaram os registros da central de monitoramento, os analistas detectaram a falha no encaminhamento das ocorrências.'
    ],
    correctIndex: 4,
    explanation:
      'A estrutura "Ao + infinitivo" ("Ao revisarem") equivale a uma oração subordinada adverbial temporal. Seu desenvolvimento correto exige uma conjunção temporal ("Quando") seguida do verbo flexionado em tempo compatível com a oração principal no pretérito perfeito ("Quando revisaram... detectaram").',
    fundamentacaoLegal: 'Sintaxe do Período Composto • Desenvolvimento de Orações Reduzidas.',
    hint: 'Desenvolver uma oração reduzida exige introduzir a conjunção de mesmo valor semântico (tempo) e conjugar o verbo em modo e tempo coerentes.',
    dicaMacete: 'AO + INFINITIVO ("Ao revisarem") = QUANDO + VERBO CONJUGADO ("Quando revisaram")!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Muda o valor temporal para condicional ("Caso") e viola a correlação verbal ("revisem" / "detectaram").',
      B: 'Incorreta. Introduz valor concessivo ("Ainda que"), alterando o sentido original.',
      C: 'Incorreta. Estabelece valor final ("Para que"), invertendo a relação entre os fatos.',
      D: 'Incorreta. "Conquanto" expressa concessão (não tempo) e exige verbo no modo subjuntivo, não no indicativo.',
      E: 'Correta. Mantém o valor temporal ("Quando") e assegura perfeita correlação verbal no pretérito perfeito ("revisaram" / "detectaram").'
    },
    porqueErrou: {
      0: '"Caso" expressa condição e não combina com "detectaram" no passado.',
      1: '"Ainda que" altera a circunstância de tempo para concessão.',
      2: '"Para que" indica finalidade, descaracterizando o sentido temporal original.',
      3: '"Conquanto" é conjunção concessiva e ainda exige verbo no subjuntivo.'
    }
  },
  {
    id: 'base35_200_port_015',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Estilística • Figuras de Linguagem',
    question:
      'Leia os três fragmentos abaixo:\nI. "O silêncio ensurdecedor da praça vazia anunciava a tensão daquela noite."\nII. "Sentia-se no ar o aroma áspero da fumaça misturado ao brilho frio das sirenes."\nIII. "O motorista reduziu a marcha ao atravessar o braço do rio sob o pé da serra."\nAssinale a alternativa que identifica, correta e respectivamente, as figuras de linguagem predominantes em I, II e III:',
    options: [
      'I. Paradoxo (ou oxímoro); II. Sinestesia; III. Catacrese.',
      'I. Eufemismo; II. Prosopopeia; III. Hipérbole.',
      'I. Pleonasmo; II. Metonímia; III. Antítese.',
      'I. Ironia; II. Gradação; III. Metáfora.',
      'I. Antítese; II. Hipérbato; III. Silepse.'
    ],
    correctIndex: 0,
    explanation:
      'Em I, "silêncio ensurdecedor" funde conceitos logicamente contraditórios em um mesmo sintagma (paradoxo/oxímoro). Em II, "aroma áspero" (olfato + tato) e "brilho frio" (visão + tato/temperatura) fundem sentidos humanos distintos (sinestesia). Em III, "braço do rio" e "pé da serra" constituem metáforas desgastadas pelo uso por falta de termo próprio na língua (catacrese).',
    fundamentacaoLegal: 'Estilística da Língua Portuguesa • Figuras de Palavras e de Pensamento.',
    hint: 'Observe a fusão de órgãos dos sentidos no item II e expressões cristalizadas como "pé da serra" no item III.',
    dicaMacete: 'Misturou sentidos (cheiro áspero, brilho frio) = SINESTESIA; "pé da serra / braço do rio" = CATACRESE!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Identifica exatamente oxímoro/paradoxo em I ("silêncio ensurdecedor"), sinestesia em II (mistura sensorial) e catacrese em III ("braço do rio", "pé da serra").',
      B: 'Incorreta. Não há suavização (eufemismo) em I nem exagero intencional (hipérbole) em III.',
      C: 'Incorreta. "Silêncio ensurdecedor" não é redundância (pleonasmo), e II não apresenta substituição por contiguidade (metonímia).',
      D: 'Incorreta. Não há ironia em I nem sequência crescente/decrescente (gradação) em II.',
      E: 'Incorreta. Não ocorre inversão sintática acentuada (hipérbato) em II nem concordância ideológica (silepse) em III.'
    },
    porqueErrou: {
      1: '"Silêncio ensurdecedor" é contradição (paradoxo/oxímoro), e "pé da serra" é catacrese, não hipérbole.',
      2: 'Não há pleonasmo em I nem metonímia em II; "aroma áspero" é sinestesia.',
      3: 'I expressa contradição (paradoxo), II mistura sentidos (sinestesia) e III exemplifica catacrese.',
      4: 'II não é inversão sintática (hipérbato) e III não é concordância ideológica (silepse).'
    }
  },
  {
    id: 'base35_200_port_016',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Morfologia • Estrutura e Formação de Palavras',
    question:
      'Assinale a alternativa em que a classificação do processo de formação de palavras está rigorosamente correta em TODOS os vocábulos apresentados:',
    options: [
      '"anoitecer" (derivação parassintética); "deslealdade" (derivação prefixal e sufixal); "o resgate" (derivação regressiva).',
      '"infelizmente" (derivação parassintética); "planalto" (composição por justaposição); "o olhar" (derivação regressiva).',
      '"emudecer" (derivação prefixal e sufixal); "aguardente" (composição por justaposição); "combate" (derivação imprópria).',
      '"passatempo" (composição por aglutinação); "envelhecer" (derivação sufixal); "desrespeito" (derivação parassintética).',
      '"girassol" (composição por aglutinação); "amanhecer" (composição por justaposição); "o jantar" (derivação parassintética).'
    ],
    correctIndex: 0,
    explanation:
      'Em "anoitecer" (a- + noit- + -ecer), prefixo e sufixo agregam-se simultaneamente, pois não existem "*anoite" nem "*noitecer" (parassíntese). Em "deslealdade" (des- + leal + -dade), existem tanto "desleal" quanto "lealdade" (derivação prefixal e sufixal). Em "o resgate" (de resgatar), há redução da terminação verbal para formar substantivo abstrato de ação (derivação regressiva/deverbal).',
    fundamentacaoLegal: 'Morfologia da Língua Portuguesa • Processos de Derivação e Composição.',
    hint: 'Teste a parassíntese retirando um afixo de cada vez: se a palavra restante não existir na língua, é parassíntese!',
    dicaMacete: 'Tirou prefixo ou sufixo e a palavra QUEBROU ("*noitecer") = PARASSÍNTESE; se sobreviveu ("desleal"/"lealdade") = PREFIXAL E SUFIXAL!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Classifica com exatidão "anoitecer" (parassintética), "deslealdade" (prefixal e sufixal) e "o resgate" (regressiva/deverbal).',
      B: 'Incorreta. "Infelizmente" é prefixal e sufixal (existe "infeliz" e "felizmente"); "planalto" é aglutinação ("plano + alto"); "o olhar" é derivação imprópria.',
      C: 'Incorreta. "Emudecer" é parassintética; "aguardente" é aglutinação; "combate" (de combater) é derivação regressiva.',
      D: 'Incorreta. "Passatempo" é justaposição; "envelhecer" é parassintética; "desrespeito" é derivação prefixal.',
      E: 'Incorreta. "Girassol" é justaposição (o "ss" apenas mantém a pronúncia); "amanhecer" é parassintética; "o jantar" é derivação imprópria.'
    },
    porqueErrou: {
      1: '"Infelizmente" não é parassintética (existem "infeliz" e "felizmente"), e "planalto" sofreu perda fonética (aglutinação).',
      2: '"Emudecer" exige ambos os afixos ao mesmo tempo (parassíntese), e "aguardente" é aglutinação.',
      3: '"Passatempo" não perde fonemas (justaposição), e "desrespeito" possui apenas prefixo.',
      4: '"Girassol" é justaposição e "o jantar" é mudança de classe sem alteração formal (derivação imprópria).'
    }
  },
  {
    id: 'base35_200_port_017',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Vozes Verbais • Transposição com Tempo Composto',
    question:
      'Considere a seguinte oração na voz ativa: "A comissão técnica havia validado os novos protocolos de atendimento pré-hospitalar."\nAo transpor esse enunciado para a voz passiva analítica, preservando exatamente o tempo e o modo verbais originais, obtém-se:',
    options: [
      'Os novos protocolos de atendimento pré-hospitalar foram validados pela comissão técnica.',
      'Os novos protocolos de atendimento pré-hospitalar tinham validado a comissão técnica.',
      'Os novos protocolos de atendimento pré-hospitalar seriam validados pela comissão técnica.',
      'Os novos protocolos de atendimento pré-hospitalar haviam sido validados pela comissão técnica.',
      'Os novos protocolos de atendimento pré-hospitalar haveriam de ser validados pela comissão técnica.'
    ],
    correctIndex: 3,
    explanation:
      'Na transposição da voz ativa para a voz passiva analítica, o tempo verbal deve ser mantido rigorosamente. O pretérito mais-que-perfeito composto ativo ("havia validado") ganha o auxiliar "ser" no particípio ("sido"), resultando em "haviam sido validados", concordando com o novo sujeito paciente plural ("Os novos protocolos").',
    fundamentacaoLegal: 'Sintaxe e Morfossintaxe Verbal • Conversão de Vozes Verbais.',
    hint: 'Na passiva analítica, você sempre acrescenta o verbo SER na mesma forma do verbo principal original ("validado" -> "sido validados").',
    dicaMacete: 'Transposição de voz: conta os verbos! Ativa tem 2 ("havia validado") -> Passiva terá 3 ("haviam sido validados")!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Alterou o pretérito mais-que-perfeito composto ("havia validado") para pretérito perfeito simples ("foram validados").',
      B: 'Incorreta. Permanece na voz ativa e inverte absurdamente o sentido da frase.',
      C: 'Incorreta. Alterou o tempo verbal para o futuro do pretérito ("seriam validados").',
      D: 'Correta. Conserva o pretérito mais-que-perfeito composto na passiva analítica ("haviam sido validados") com concordância exata.',
      E: 'Incorreta. Introduz futuro do pretérito com ideia de obrigatoriedade ("haveriam de ser"), modificando tempo e sentido.'
    },
    porqueErrou: {
      0: '"Foram validados" corresponde à ativa "validou" (pretérito perfeito), não a "havia validado".',
      1: 'A frase continua na voz ativa e atribui aos protocolos a ação de validar a comissão.',
      2: '"Seriam validados" corresponde ao futuro do pretérito ("validaria"), não ao mais-que-perfeito.',
      4: '"Haveriam de ser validados" altera o tempo verbal e cria nuance modal ausente no original.'
    }
  },
  {
    id: 'base35_200_port_018',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Tempos e Modos Verbais • Conjugação de Verbos Irregulares e Derivados',
    question:
      'Assinale a alternativa em que TODAS as formas verbais estão conjugadas em estrita conformidade com a norma-padrão da Língua Portuguesa:',
    options: [
      'Se o perito intervir no procedimento e reaver as provas, o laudo ficará pronto hoje.',
      'Quando o comandante ver os relatórios e propor alterações, a escala será republicada.',
      'Se a equipe mantiver a calma quando vir o foco de incêndio e puser em prática o plano de evacuação, ninguém se ferirá.',
      'Caso o efetivo deter o suspeito antes que ele destruisse os vestígios, a perícia será imediata.',
      'Quando vocês virem da instrução no interior e fazerem o balanço mensal, procurem a diretoria.'
    ],
    correctIndex: 2,
    explanation:
      'No futuro do subjuntivo, os verbos derivados seguem seus primitivos: "manter" (de ter) faz "mantiver"; "ver" faz "vir"; e "pôr" faz "puser". Todas as formas da alternativa C estão rigorosamente corretas, assim como a próclise em "ninguém se ferirá".',
    fundamentacaoLegal: 'Morfologia Verbal • Conjugação de Verbos Irregulares e Derivados (Ter, Vir, Ver, Pôr, Haver).',
    hint: 'Lembre-se do clássico cruzamento no futuro do subjuntivo: VER -> quando eu VIR; VIR -> quando eu VIER!',
    dicaMacete: 'Derivado copia o pai! Intervir segue VIR (intervier); Manter segue TER (mantiver); Propor segue PÔR (propuser); Reaver segue HAVER (reouver)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Intervir" segue "vir" ("intervier"), e "reaver" segue "haver" ("reouver").',
      B: 'Incorreta. O futuro do subjuntivo de "ver" é "vir", e "propor" segue "pôr" ("propuser").',
      C: 'Correta. Emprega com exatidão "mantiver" (manter), "vir" (ver) e "puser" (pôr) no futuro do subjuntivo.',
      D: 'Incorreta. Com "Caso", usa-se presente do subjuntivo ("detenha", e não "deter"); além disso, "destruísse" exige acento agudo no hiato.',
      E: 'Incorreta. "Vir" (deslocar-se) no futuro do subjuntivo é "vierem" ("virem" vem de "ver"), e "fazer" faz "fizerem".'
    },
    porqueErrou: {
      0: 'As formas corretas no futuro do subjuntivo são "intervier" e "reouver".',
      1: 'No futuro do subjuntivo, o correto é "Quando o comandante vir... e propuser".',
      3: '"Caso" exige presente do subjuntivo ("detenha"), e "destruísse" leva acento agudo.',
      4: 'O verbo "vir" conjuga-se "vierem" (não "virem"), e "fazer" conjuga-se "fizerem" (não "fazerem").'
    }
  },
  {
    id: 'base35_200_port_019',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Ortografia Oficial • Emprego do Hífen pelo Novo Acordo Ortográfico',
    question:
      'De acordo com o Acordo Ortográfico vigente na Língua Portuguesa, assinale a alternativa em que TODAS as palavras estão grafadas corretamente quanto ao emprego ou dispensa do hífen:',
    options: [
      'anti-inflamatório, auto-escola, micro-ondas, co-autor.',
      'anti-higiênico, contrarregra, infraestrutura, sub-região.',
      'super-homem, inter-estadual, extra-oficial, mal-humorado.',
      'semicírculo, hiper-mercado, antissocial, pré-requisito.',
      'sub-oficial, co-responsável, micro-ônibus, vice-comandante.'
    ],
    correctIndex: 1,
    explanation:
      'Usa-se hífen diante de "h" ("anti-higiênico") e após o prefixo "sub-" antes de "r" ("sub-região"). Quando o prefixo termina em vogal e a palavra seguinte inicia por "r" ou "s", dobra-se a consoante sem hífen ("contrarregra"). Vogais diferentes aglutinam-se sem hífen ("infraestrutura").',
    fundamentacaoLegal: 'Acordo Ortográfico da Língua Portuguesa (Base XVI • Do Hífen em Formações por Prefixação).',
    hint: 'Os opostos se atraem (vogais diferentes juntam sem hífen) e os iguais se repelem (letras iguais levam hífen, exceto com CO-).',
    dicaMacete: 'Vogais diferentes juntam (infraestrutura, autoescola); vogal + R/S dobra (contrarregra, antissocial); SUB + R/B/H usa hífen (sub-região)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Autoescola" (vogais diferentes) e "coautor" (prefixo "co-") escrevem-se sem hífen.',
      B: 'Correta. Todas as quatro palavras — "anti-higiênico", "contrarregra", "infraestrutura" e "sub-região" — seguem o VOLP.',
      C: 'Incorreta. "Interestadual" e "extraoficial" grafam-se sem hífen.',
      D: 'Incorreta. "Hipermercado" (consoantes diferentes r + m) escreve-se sem hífen.',
      E: 'Incorreta. "Suboficial" e "corresponsável" escrevem-se sem hífen.'
    },
    porqueErrou: {
      0: 'Pelo Novo Acordo, "autoescola" e "coautor" perderam o hífen.',
      2: '"Interestadual" e "extraoficial" escrevem-se juntos, sem hífen.',
      3: 'Prefixo terminado em "r" + palavra iniciada por "m" não leva hífen: "hipermercado".',
      4: '"Suboficial" (sub + vogal) e "corresponsável" (co + r dobra o r) não levam hífen.'
    }
  },
  {
    id: 'base35_200_port_020',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Semântica e Ortografia • Parônimos e Homônimos',
    question:
      'Assinale a alternativa em que TODOS os vocábulos parônimos ou homônimos empregados atendem com exatidão semântica à norma-padrão da Língua Portuguesa:',
    options: [
      'O juiz expediu o mandato de prisão preventiva após o vultuoso desvio de verbas apurado pela perícia.',
      'A campanha preventiva sortiu excelente efeito, reduzindo o número de sinistros nas rodovias estaduais.',
      'O sargento acendeu ao posto de tenente por merecimento após concluir o curso de habilitação.',
      'O regulamento prescreveu os antigos métodos abusivos, banindo-os definitivamente das práticas de instrução.',
      'A nova diretriz proscreveu condutas discriminatórias, surtiu efeito imediato no ambiente institucional e respaldou o cumprimento do mandado judicial.'
    ],
    correctIndex: 4,
    explanation:
      '"Proscrever" significa abolir, banir ou proibir (diferente de "prescrever", que é ordenar/receitar ou perder validade pelo decurso do tempo). "Surtir" significa produzir efeito ou resultado (diferente de "sortir", que é abastecer/variar). "Mandado" designa ordem judicial escrita (diferente de "mandato", que é procuração ou período de cargo eletivo).',
    fundamentacaoLegal: 'Semântica Lexical • Emprego Culto de Vocábulos Parônimos e Homônimos.',
    hint: 'Diferencie bem: "mandado" (ordem do juiz) vs "mandato" (cargo); "surtir" (dar resultado) vs "sortir" (abastecer); "proscrever" (banir) vs "prescrever" (ordenar).',
    dicaMacete: 'PROscrever = PROibir/banir; SURtir = produzir reSULtado; manDADO = ordem DADA pelo juiz!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Ordem judicial é "mandado" (não "mandato"), e grande quantia é "vultoso" ("vultuoso" refere-se a inchaço facial).',
      B: 'Incorreta. Produzir resultado é "surtir" ("surtiu excelente efeito"); "sortir" significa abastecer ou variar.',
      C: 'Incorreta. Elevar-se ou subir de posto é "ascendeu" (com "sc"); "acender" significa atear fogo ou ligar luz.',
      D: 'Incorreta. No sentido de banir/abolir, o verbo correto é "proscreveu" (e não "prescreveu").',
      E: 'Correta. "Proscreveu" (baniu), "surtiu" (produziu resultado) e "mandado" (ordem judicial) estão empregados com perfeição.'
    },
    porqueErrou: {
      0: 'Há dois deslizes: ordem judicial é "mandado" e quantia expressiva é "vultoso" (sem "u").',
      1: 'O verbo que significa produzir efeito é "surtir" ("surtiu"), e não "sortir".',
      2: 'Subir na carreira é "ascendeu" (de ascensão), não "acendeu".',
      3: 'Banir ou proibir práticas é "proscrever" ("proscreveu"), não "prescrever".'
    }
  },
  {
    id: 'base35_200_port_021',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Ortografia e Morfossintaxe • Emprego dos "Porquês"',
    question:
      'Assinale a alternativa que preenche, correta e respectivamente, as lacunas do trecho a seguir:\n"A corregedoria deseja esclarecer o ________ de o relatório não ter sido protocolado ontem, bem como saber ________ caminhos os documentos circularam antes do extravio. O encarregado não apresentou justificativa ________ estava em diligência externa, mas os auditores ainda indagam: o registro ficou pendente ________?"',
    options: [
      'porque — por quê — por que — porquê',
      'por que — porque — porquê — por quê',
      'porquê — porque — por que — por quê',
      'por quê — por que — porque — porquê',
      'porquê — por que — porque — por quê'
    ],
    correctIndex: 4,
    explanation:
      '1ª lacuna: "o porquê" (junto e com acento), pois está substantivado pelo artigo "o" (= o motivo). 2ª lacuna: "por que" (separado e sem acento), pois equivale a "por quais" (preposição + pronome interrogativo). 3ª lacuna: "porque" (junto e sem acento), conjunção causal (= pois / visto que). 4ª lacuna: "por quê" (separado e com acento), por situar-se imediatamente antes do ponto de interrogação.',
    fundamentacaoLegal: 'Gramática Normativa • Regras de Emprego das Formas "Por que", "Porque", "Por quê" e "Porquê".',
    hint: 'Verifique a presença do artigo "o" na 1ª lacuna e do ponto de interrogação logo após a 4ª lacuna.',
    dicaMacete: 'Com artigo = PORQUÊ; "por qual/quais" = POR QUE; "pois" = PORQUE; antes de ponto = POR QUÊ!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Erra todas as quatro lacunas ao confundir substantivo, causal e interrogativo final.',
      B: 'Incorreta. Acerta apenas a 4ª lacuna; na 1ª o artigo "o" exige "porquê".',
      C: 'Incorreta. Inverte a 2ª e a 3ª lacunas ("por que caminhos" e "porque estava").',
      D: 'Incorreta. Troca a 1ª ("porquê") com a 4ª ("por quê").',
      E: 'Correta. Sequência exata: "o porquê" (substantivo), "por que caminhos" (por quais), "porque estava" (causal) e "pendente por quê?" (fim de frase).'
    },
    porqueErrou: {
      0: 'Precedido de artigo ("o"), usa-se "porquê"; em fim de frase interrogativa, "por quê".',
      1: 'O artigo "o" exige o substantivo "porquê", e "estava em diligência" exige a conjunção causal "porque".',
      2: 'Em "________ caminhos", equivale a "por quais caminhos" ("por que"); na 3ª lacuna há causa ("porque").',
      3: '"Por quê" (separado e acentuado) vai no final da frase, enquanto o substantivo "o porquê" vai junto.'
    }
  },
  {
    id: 'base35_200_port_022',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Ortografia e Semântica • Onde/Aonde, Mal/Mau e Senão/Se Não',
    question:
      'Preencha as lacunas do enunciado abaixo em consonância com a norma-padrão e assinale a alternativa correta:\n"O oficial verificou ________ ficava a sala de custódia e ________ haviam sido conduzidas as testemunhas. Explicou ainda que um ________ planejamento compromete a operação e que a equipe precisava agir imediatamente, ________ o flagrante se perderia; ________ houver registro fotográfico, o laudo ficará incompleto."',
    options: [
      'aonde — onde — mal — se não — senão',
      'onde — aonde — mau — senão — se não',
      'onde — onde — mal — senão — se não',
      'aonde — aonde — mau — se não — senão',
      'onde — aonde — mal — senão — senão'
    ],
    correctIndex: 1,
    explanation:
      '1ª lacuna: "onde" (verbo estático "ficar em"). 2ª lacuna: "aonde" (verbo de movimento "conduzir a"). 3ª lacuna: "mau" (adjetivo qualificando "planejamento", oposto de "bom"). 4ª lacuna: "senão" (valor de "caso contrário" / "do contrário"). 5ª lacuna: "se não" (conjunção condicional "se" + advérbio "não", equivalente a "caso não").',
    fundamentacaoLegal: 'Gramática Normativa • Distinção entre Onde/Aonde, Mal/Mau e Senão/Se Não.',
    hint: 'Substitua mentalmente: "bom" -> "mau"; "caso contrário" -> "senão"; "caso não" -> "se não".',
    dicaMacete: 'MAU x BOM (adjetivo) | MAL x BEM (advérbio); SENÃO = caso contrário | SE NÃO = caso não!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverte todos os pares ("onde/aonde", "mau/mal" e "senão/se não").',
      B: 'Correta. Aplica com rigor: "onde ficava" (estático), "aonde conduzidas" (movimento), "mau planejamento" (bom), "senão" (caso contrário) e "se não houver" (caso não).',
      C: 'Incorreta. Usa "onde" com verbo de movimento ("conduzir a") e confunde "mau" com "mal".',
      D: 'Incorreta. Usa "aonde" com verbo estático ("ficar") e inverte "senão" com "se não".',
      E: 'Incorreta. Emprega "mal" diante de substantivo ("planejamento") e "senão" no lugar de "se não" condicional.'
    },
    porqueErrou: {
      0: '"Ficar" pede "onde" (estático), "conduzir" pede "aonde" (movimento), e "planejamento" pede o adjetivo "mau".',
      2: '"Conduzir a algum lugar" exige "aonde", e o antônimo de "bom planejamento" é "mau planejamento".',
      3: '"Ficar" não indica movimento (exige "onde"), e "caso contrário" escreve-se junto ("senão").',
      4: '"Planejamento" é substantivo (exige adjetivo "mau"), e "caso não houver" escreve-se separado ("se não").'
    }
  },
  {
    id: 'base35_200_port_023',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Concordância Nominal • Casos Especiais',
    question:
      'Analise a concordância nominal nas frases a seguir e assinale a única alternativa inteiramente de acordo com o padrão culto da Língua Portuguesa:',
    options: [
      'Os cadetes mantiveram-se alerta durante a vigília, apresentaram bastantes evidências no relatório e permaneceram a sós com o instrutor.',
      'A sargento ficou meia preocupada com o atraso da escolta, mas disse "muito obrigado" ao apoio aéreo.',
      'Seguem em anexas as cópias autenticadas das escalas de serviço, já que é proibida entrada de estranhos.',
      'Havia menas viaturas disponíveis no setor oeste, motivo pelo qual as equipes pareciam bastantes cansadas.',
      'Os laudos estão quite com a secretaria, e os agentes receberam instruções o mais claras possíveis.'
    ],
    correctIndex: 0,
    explanation:
      'Na alternativa A: "alerta" (advérbio = atentamente) permanece invariável; "bastantes" (pronome indefinido adjetivo = muitas) flexiona-se no plural acompanhando o substantivo "evidências"; e a locução "a sós" é invariável no plural.',
    fundamentacaoLegal: 'Gramática Normativa • Concordância Nominal (Alerta, Bastante, Meio, Anexo, Menos, Quite, A sós).',
    hint: 'Troque "bastante" por "muito/muitos" para saber se varia; e lembre-se de que "menos" e "em anexo" jamais variam.',
    dicaMacete: 'BASTANTES evidências = MUITAS evidências (varia); BASTANTE cansadas = MUITO cansadas (não varia)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. "Alerta" (invariável), "bastantes evidências" (variável antes de substantivo) e "a sós" (locução fixa) respeitam plenamente a norma-padrão.',
      B: 'Incorreta. "Meio" com sentido de "um pouco" é advérbio invariável ("meio preocupada"), e mulher diz "muito obrigada".',
      C: 'Incorreta. A locução "em anexo" é invariável, e "é proibido entrada" (sem artigo) permanece no masculino singular.',
      D: 'Incorreta. "Menos" é invariável (não existe "menas"), e "bastante" modificando adjetivo ("cansadas") é advérbio invariável.',
      E: 'Incorreta. O adjetivo "quite" deve concordar no plural ("quites"), e com "o mais" no singular, "possível" fica no singular ("o mais claras possível").'
    },
    porqueErrou: {
      1: '"Meio" (= um pouco) não varia ("meio preocupada") e "obrigada" concorda com "A sargento".',
      2: '"Em anexo" é invariável, e sem artigo antes de "entrada" diz-se "é proibido entrada".',
      3: 'Não existe a forma "menas", e "bastante" antes do adjetivo "cansadas" não vai para o plural.',
      4: '"Quite" concorda com "Os laudos" ("quites"), e "o mais... possível" mantém "possível" no singular.'
    }
  },
  {
    id: 'base35_200_port_024',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Sintaxe da Oração • Complemento Nominal vs. Adjunto Adnominal',
    question:
      'Na análise sintática, distinguir o complemento nominal do adjunto adnominal exige observar a classe do termo regente e o valor agente ou paciente do termo preposicionado. Assinale a alternativa em que a expressão em destaque (em caixa alta) exerce a função sintática de COMPLEMENTO NOMINAL:',
    options: [
      'O parecer DO PROMOTOR fundamentou o pedido de arquivamento do procedimento.',
      'As viaturas DE PATRULHAMENTO passaram por revisão mecânica preventiva.',
      'O respeito ÀS GARANTIAS CONSTITUCIONAIS fortalece a legitimidade da atividade policial.',
      'A atuação DA EQUIPE TÁTICA evitou o agravamento da crise no estabelecimento.',
      'Os uniformes DE CAMPANHA foram distribuídos aos novos soldados na formatura.'
    ],
    correctIndex: 2,
    explanation:
      'Em "O respeito às garantias constitucionais", o núcleo "respeito" é um substantivo abstrato e o termo preposicionado "às garantias constitucionais" tem valor PACIENTE (sofre/recebe a ação de ser respeitado). Logo, trata-se de complemento nominal.',
    fundamentacaoLegal: 'Sintaxe dos Termos Integrantes e Acessórios • Complemento Nominal e Adjunto Adnominal.',
    hint: 'Substantivo concreto só aceita adjunto adnominal. Com substantivo abstrato: quem PRATICA = adjunto adnominal; quem RECEBE = complemento nominal.',
    dicaMacete: 'Substantivo abstrato + termo PACIENTE (alvo da ação) = COMPLEMENTO NOMINAL; termo AGENTE = ADJUNTO ADNOMINAL!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. "Do promotor" indica o agente que emitiu o parecer; logo, é adjunto adnominal.',
      B: 'Incorreta. "Viaturas" é substantivo concreto; termo preposicionado ligado a substantivo concreto ("de patrulhamento") é adjunto adnominal.',
      C: 'Correta. "Às garantias constitucionais" completa o sentido do substantivo abstrato "respeito" com valor paciente (elas são respeitadas): complemento nominal.',
      D: 'Incorreta. "Da equipe tática" tem valor agente (a equipe atuou), sendo adjunto adnominal.',
      E: 'Incorreta. "Uniformes" é substantivo concreto; "de campanha" caracteriza-o como adjunto adnominal.'
    },
    porqueErrou: {
      0: 'O promotor é o agente que produz o parecer; valor agente = adjunto adnominal.',
      1: 'Termo preposicionado ligado a substantivo concreto ("viaturas") é sempre adjunto adnominal.',
      3: 'A equipe tática praticou a ação de atuar (valor agente = adjunto adnominal).',
      4: '"Uniformes" é substantivo concreto, logo "de campanha" atua como adjunto adnominal.'
    }
  },
  {
    id: 'base35_200_port_025',
    categoryId: 'portugues',
    bloco: 'bloco_1',
    materiaNome: 'Língua Portuguesa',
    topicoEdital: 'Compreensão e Interpretação Textual • Inferência e Coerência',
    question:
      'Leia o texto a seguir:\n"A eficácia da segurança pública não se mede apenas pelo volume de prisões efetuadas, mas sobretudo pela capacidade de prevenir conflitos antes que eles se convertam em violência letal. Quando o policiamento ostensivo atua integrado à inteligência de dados e ao diálogo comunitário, a presença do Estado deixa de ser percebida apenas como reação pontual e passa a funcionar como fator contínuo de confiança cívica. Sem essa articulação, operações isoladas produzem alívio efêmero, mas raramente alteram as dinâmicas estruturais da criminalidade."\nDe acordo com as ideias apresentadas no texto, é correto inferir que:',
    options: [
      'o autor defende a extinção das prisões e do policiamento ostensivo, considerando-os inúteis para a preservação da ordem social.',
      'operações policiais isoladas são suficientes para erradicar definitivamente as causas estruturais da criminalidade.',
      'o diálogo comunitário dispensa o emprego de inteligência de dados, pois a confiança cívica substitui o planejamento técnico.',
      'a redução duradoura da violência requer a articulação entre presença ostensiva, análise inteligente de informações e aproximação com a comunidade, superando respostas meramente reativas e isoladas.',
      'o volume de detenções realizadas constitui o único critério objetivo aceito pelo Estado para avaliar a eficácia policial.'
    ],
    correctIndex: 3,
    explanation:
      'O texto defende que o policiamento ostensivo integrado à inteligência de dados e ao diálogo comunitário constrói confiança cívica contínua e supera o caráter meramente reativo e efêmero de operações isoladas, viabilizando impacto duradouro sobre a criminalidade.',
    fundamentacaoLegal: 'Compreensão e Interpretação de Textos • Inferência Autorizada e Combate à Extrapolação.',
    hint: 'Desconfie de termos absolutistas ("único", "extinção", "dispensa", "suficientes") que contrariam as matizes do texto.',
    dicaMacete: 'Foco no marcador "não se mede APENAS... mas SOBRETUDO": o texto soma prevenção e integração, não elimina o ostensivo!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Extrapolação abusiva: o texto afirma que a eficácia "não se mede apenas" por prisões e valoriza o policiamento ostensivo integrado.',
      B: 'Incorreta. Contradição direta: o período final destaca que operações isoladas geram apenas "alívio efêmero" e raramente alteram dinâmicas estruturais.',
      C: 'Incorreta. Contradição: o texto propõe integração entre policiamento ostensivo, inteligência de dados e diálogo comunitário, sem dispensar nenhum deles.',
      D: 'Correta. Sintetiza com fidelidade a tese central do texto, articulando prevenção, ostensividade, inteligência e vínculo comunitário.',
      E: 'Incorreta. Contradição explícita com o período inicial, que rejeita o volume de prisões como único parâmetro de eficácia.'
    },
    porqueErrou: {
      0: 'O texto não rejeita prisões nem policiamento ostensivo; apenas afirma que eles não bastam isoladamente.',
      1: 'O texto afirma exatamente o oposto: operações isoladas produzem alívio efêmero.',
      2: 'Inteligência de dados e diálogo comunitário são tratados como complementares, nunca excludentes.',
      4: 'O texto critica justamente medir a eficácia apenas pelo número de prisões.'
    }
  },
  // =========================================================================
  // HISTÓRIA DE PERNAMBUCO — ZERO GEOGRAFIA (25 QUESTÕES)
  // =========================================================================
  {
    id: 'base35_200_hist_001',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Capitania de Pernambuco • Administração de Duarte Coelho',
    question:
      'Nas cartas enviadas ao rei D. João III entre 1542 e 1550, o donatário Duarte Coelho registrou os desafios da consolidação da Capitania de Pernambuco (Nova Lusitânia). Sobre as reivindicações e a posição administrativa de Duarte Coelho nesse período, assinale a alternativa correta:',
    options: [
      'Solicitou à Coroa o envio maciço de degredados condenados em Portugal para compor a guarda pessoal de Olinda, elogiando sua disciplina militar.',
      'Recusou categoricamente o cultivo da cana-de-açúcar em favor da pecuária extensiva no litoral, temendo conflitos com a Coroa espanhola.',
      'Subordinou voluntariamente todos os poderes judiciários e fiscais de Pernambuco ao governador-geral Tomé de Sousa logo em 1549, abdicando de sua Carta de Doação.',
      'Protestou energicamente contra a remessa de degredados à capitania — comparando-os à "peçonha" —, pleiteou licença para importar escravizados da Guiné e defendeu a autonomia jurisdicional de Pernambuco frente ao recém-criado Governo-Geral.',
      'Transferiu a sede administrativa da capitania de Olinda para o interior do Sertão do Pajeú em 1545 visando escapar dos ataques dos holandeses.'
    ],
    correctIndex: 3,
    explanation:
      'Em correspondência célebre a D. João III, Duarte Coelho criticou duramente o envio de degredados ("são piores na terra que peçonha"), pediu autorização para introduzir mão de obra africana da Guiné nos engenhos e obteve da Coroa a preservação da autonomia administrativa de Pernambuco diante da instalação do Governo-Geral na Bahia (1549).',
    fundamentacaoLegal: 'História Colonial de Pernambuco • Cartas de Duarte Coelho a D. João III (1542–1550).',
    hint: 'Lembre-se do perfil exigente de Duarte Coelho ao selecionar colonos e de sua defesa firme das prerrogativas da Carta de Doação.',
    dicaMacete: 'Duarte Coelho = "Degredados são peçonha!" + pedido de escravizados da Guiné + autonomia diante de Tomé de Sousa!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Duarte Coelho condenou veementemente o envio de degredados, considerando-os prejudiciais à ordem e aos costumes da capitania.',
      B: 'Incorreta. Duarte Coelho foi justamente o maior impulsionador dos engenhos açucareiros no Brasil quinhentista.',
      C: 'Incorreta. Pelo contrário, Pernambuco foi resguardado da interferência direta do Governo-Geral da Bahia no Regimento de 1548/1549.',
      D: 'Correta. Sintetiza com rigor documental as famosas cartas de Duarte Coelho a D. João III e o estatuto autônomo da Nova Lusitânia.',
      E: 'Incorreta. Olinda manteve-se sede da capitania, e a invasão holandesa em Pernambuco ocorreu apenas quase um século depois (1630).'
    },
    porqueErrou: {
      0: 'Duarte Coelho fez exatamente o oposto: protestou contra a vinda de degredados, chamando-os de "peçonha".',
      1: 'A cana-de-açúcar foi a base econômica deliberadamente implantada por Duarte Coelho na Nova Lusitânia.',
      2: 'Duarte Coelho defendeu e manteve a autonomia jurisdicional de Pernambuco frente ao Governo-Geral de 1549.',
      4: 'As invasões holandesas só ocorreram em 1630, e a sede permaneceu em Olinda durante o século XVI.'
    }
  },
  {
    id: 'base35_200_hist_002',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Sociedade Açucareira Colonial • Engenhos, Casa-Grande e Senzala',
    question:
      'A sociedade açucareira construída em Pernambuco nos séculos XVI e XVII, embora centrada na polarização entre a casa-grande e a senzala, apresentava uma estratificação social interna mais complexa. A esse respeito, assinale a alternativa historicamente correta:',
    options: [
      'A produção de açúcar dispensava completamente trabalhadores livres e assalariados, sendo todas as etapas — inclusive o refino técnico e a contabilidade — executadas exclusivamente por indígenas aldeados.',
      'Entre os senhores de engenho e os escravizados situavam-se camadas intermediárias relevantes, como os lavradores de cana (que cultivavam canaviais em terras próprias ou arrendadas e moíam sua safra no engenho) e artesãos especializados assalariados, a exemplo do mestre de açúcar.',
      'Os engenhos coloniais pernambucanos funcionavam sob regime de pequena propriedade policultora familiar, no qual a casa-grande tinha papel meramente simbólico sem autoridade patriarcal.',
      'O senhor de engenho era proibido pela Coroa portuguesa de exercer cargos nas câmaras municipais, razão pela qual os "homens bons" de Olinda eram recrutados apenas entre marinheiros estrangeiros.',
      'A capela do engenho servia apenas para cerimônias fúnebres da família senhorial, sendo terminantemente proibida a cristianização ou o batismo dos africanos escravizados.'
    ],
    correctIndex: 1,
    explanation:
      'A historiografia sobre o açúcar pernambucano (como Stuart Schwartz, Evaldo Cabral de Mello e Gilberto Freyre) demonstra que o engenho reunia não apenas senhores e escravizados, mas também lavradores de cana (proprietários ou arrendatários que dependiam da moenda senhorial) e técnicos livres assalariados essenciais à produção, como o mestre de açúcar, o purgador e o feitor-mor.',
    fundamentacaoLegal: 'História Social de Pernambuco • Estrutura do Engenho Colonial e Sociedade Patriarcal.',
    hint: 'Nem só de senhor e escravizado vivia o engenho: pense nos lavradores de cana e nos técnicos especializados assalariados!',
    dicaMacete: 'Engenho = Senhor + Escravizados + Camada intermediária (Lavradores de cana + Mestre de açúcar assalariado)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Funções técnicas decisivas, como a do mestre de açúcar, purgador, carpinteiro e caixeiro, contavam com trabalhadores livres e assalariados.',
      B: 'Correta. Retrata fielmente a presença estratégica dos lavradores de cana e dos oficiais especializados na hierarquia social do engenho colonial.',
      C: 'Incorreta. A economia açucareira baseava-se no latifúndio monocultor escravista (plantation) e no forte poder patriarcal da casa-grande.',
      D: 'Incorreta. Os senhores de engenho constituíam justamente o núcleo dominante dos "homens bons" do Senado da Câmara de Olinda.',
      E: 'Incorreta. A Igreja e a capela do engenho promoviam o batismo e a catequese compulsória dos escravizados como parte da ordem colonial.'
    },
    porqueErrou: {
      0: 'O engenho dependia de especialistas assalariados livres, como o mestre de açúcar, além do trabalho escravizado africano.',
      2: 'O sistema açucareiro caracterizava-se pelo latifúndio monocultor e pelo poder patriarcal, não pela pequena propriedade familiar.',
      3: 'Os senhores de engenho dominavam a Câmara de Olinda como "homens bons" da nobreza da terra.',
      4: 'A cristianização e o batismo dos escravizados eram práticas regulares e incentivadas no sistema colonial português.'
    }
  },
  {
    id: 'base35_200_hist_003',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Pernambuco Holandês • Maurício de Nassau e Mauritsstad',
    question:
      'Durante a administração do conde João Maurício de Nassau-Siegen no Brasil Holandês (1637–1644), o projeto de modernização do Recife ganhou projeção singular na América do século XVII. Assinale a alternativa que identifica corretamente realizações institucionais e urbanas do período nassoviano:',
    options: [
      'A implantação planejada de Mauritsstad (Cidade Maurícia) na Ilha de Antônio Vaz, com canais, pontes ligando o Recife ao continente, o Palácio de Friburgo (Vrijburg), um observatório astronômico pioneiro nas Américas e a convocação da Assembleia Geral de 1640 com representantes luso-brasileiros e holandeses.',
      'A destruição deliberada das pontes sobre o Rio Capibaribe para isolar o porto do Recife e concentrar toda a sede do governo da WIC nas colinas de Olinda.',
      'A instauração de um tribunal inquisitorial calvinista encarregado de expulsar todos os judeus sefarditas e proibir qualquer culto católico no Recife.',
      'A abolição imediata do trabalho escravo africano em todos os engenhos da Nova Holanda, substituindo-o por camponeses assalariados vindos de Amsterdã.',
      'A criação da Faculdade de Direito do Recife e do Corpo de Polícia de Pernambuco como órgãos permanentes da Companhia das Índias Ocidentais.'
    ],
    correctIndex: 0,
    explanation:
      'Sob o traçado de Pieter Post, Nassau ergueu Mauritsstad na Ilha de Antônio Vaz, construiu pontes (como a que ligou o Recife a Antônio Vaz), edificou o Palácio de Friburgo com jardim botânico, zoológico e o observatório astronômico utilizado por Georg Marcgrave, além de convocar em 1640 a Assembleia Geral reunindo escabinos e representantes locais.',
    fundamentacaoLegal: 'História de Pernambuco • Domínio Holandês e Governo de Maurício de Nassau (1637–1644).',
    hint: 'Relacione Nassau à Ilha de Antônio Vaz (Mauritsstad), ao Palácio de Friburgo, às pontes e à participação política na Assembleia de 1640.',
    dicaMacete: 'Nassau = Mauritsstad + Palácio de Friburgo + 1º Observatório das Américas + Assembleia de 1640 + Tolerância religiosa!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Reúne realizações documentadas de Maurício de Nassau em Mauritsstad, urbanismo, ciência e política local.',
      B: 'Incorreta. Nassau construiu pontes (não as destruiu) e consolidou o Recife/Mauritsstad — e não Olinda, incendiada em 1631 — como centro administrativo.',
      C: 'Incorreta. Nassau promoveu relativa tolerância religiosa, permitindo a primeira sinagoga das Américas (Kahal Zur Israel) e cultos católicos.',
      D: 'Incorreta. A WIC não aboliu a escravidão; pelo contrário, intensificou o tráfico atlântico de africanos ao conquistar entrepostos como São Jorge da Mina e Angola.',
      E: 'Incorreta. A Faculdade de Direito foi criada em 1827 e o Corpo de Polícia de Pernambuco (PMPE) em 1825, já no Brasil Império.'
    },
    porqueErrou: {
      1: 'Nassau construiu as primeiras grandes pontes do Recife e escolheu Antônio Vaz (Mauritsstad), não Olinda, como sede.',
      2: 'O governo de Nassau destacou-se pela tolerância religiosa frente a judeus e católicos, não por perseguição inquisitorial.',
      3: 'O domínio holandês manteve e ampliou o trabalho escravizado africano para sustentar a economia açucareira.',
      4: 'A Faculdade de Direito (1827) e a PMPE (1825) são instituições do século XIX (Primeiro Reinado), não do século XVII.'
    }
  },
  {
    id: 'base35_200_hist_004',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Pernambuco Holandês • Missão Artística e Produção Científica',
    question:
      'A comitiva artístico-científica trazida por Maurício de Nassau legou um dos mais preciosos registros visuais e naturalistas sobre Pernambuco e o Nordeste no século XVII. Sobre os integrantes dessa missão e suas obras, assinale a alternativa correta:',
    options: [
      'Frans Post dedicou-se exclusivamente a tratados médicos sobre doenças tropicais, enquanto Willem Piso pintou telas paisagísticas dos engenhos de Olinda.',
      'Georg Marcgrave redigiu a Constituição republicana de Mauritsstad, sendo o responsável militar pela tomada de Olinda em 1630.',
      'Albert Eckhout concentrou sua produção em projetos arquitetônicos de fortalezas militares, sem registrar tipos humanos nem elementos da flora brasileira.',
      'Os registros científicos da missão foram destruídos por ordem da Universidade de Leiden em 1648, não restando obras impressas daquele período.',
      'Frans Post destacou-se pelas paisagens pernambucanas com engenhos, rios e igrejas; Albert Eckhout produziu célebres retratos etnográficos de indígenas, africanos e mestiços e naturezas-mortas; e Willem Piso e Georg Marcgrave assinaram a obra científica "Historia Naturalis Brasiliae" (1648).'
    ],
    correctIndex: 4,
    explanation:
      'A missão cultural de Nassau diferenciou-se por especialidades complementares: Frans Post foi o grande paisagista do Brasil holandês; Albert Eckhout imortalizou tipos humanos coloniais (índios tupis e tapuias, africanos, mamelucos) e frutas tropicais; e o médico Willem Piso junto ao naturalista/astrônomo Georg Marcgrave compuseram a monumental "Historia Naturalis Brasiliae" (1648).',
    fundamentacaoLegal: 'História Cultural de Pernambuco • Missão Nassoviana e Historia Naturalis Brasiliae (1648).',
    hint: 'Associe cada nome à sua área: Post (paisagens), Eckhout (etnografia/retratos), Piso e Marcgrave (medicina/história natural).',
    dicaMacete: 'POST = Paisagens; ECKHOUT = Etnografia (retratos humanos); PISO & MARCGRAVE = Pesquisa científica (Historia Naturalis Brasiliae)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverte completamente as funções: Frans Post era pintor paisagista e Willem Piso era o médico-cientista.',
      B: 'Incorreta. Georg Marcgrave era naturalista, cartógrafo e astrônomo, não comandante militar da invasão de 1630.',
      C: 'Incorreta. O arquiteto urbanista foi Pieter Post; Albert Eckhout ficou célebre exatamente pelos retratos etnográficos e naturezas-mortas.',
      D: 'Incorreta. A "Historia Naturalis Brasiliae" foi publicada em 1648 na Holanda e preservou-se como marco científico mundial.',
      E: 'Correta. Distribui com precisão histórica as contribuições de Frans Post, Albert Eckhout, Willem Piso e Georg Marcgrave.'
    },
    porqueErrou: {
      0: 'As atribuições estão trocadas: Frans Post pintava paisagens e Willem Piso era o médico responsável pelos estudos de saúde tropical.',
      1: 'Georg Marcgrave foi astrônomo e naturalista da expedição nassoviana, não general invasor de 1630.',
      2: 'Albert Eckhout é mundialmente conhecido justamente por seus retratos etnográficos de indígenas, africanos e mestiços.',
      3: 'A obra "Historia Naturalis Brasiliae" foi efetivamente publicada em 1648 e tornou-se referência internacional.'
    }
  },
  {
    id: 'base35_200_hist_005',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Insurreição Pernambucana • Batalhas dos Guararapes e Capitulação (1645–1661)',
    question:
      'A expulsão definitiva dos holandeses de Pernambuco, processo conhecido como Insurreição Pernambucana ou "Guerra da Luz Divina" (1645–1654), combinou fatores econômicos, religiosos e táticos. Sobre esse conflito e seu desfecho, assinale a alternativa correta:',
    options: [
      'A revolta teve início imediato em 1637, em protesto contra o perdão de dívidas concedido por Maurício de Nassau aos senhores de engenho.',
      'As vitórias luso-pernambucanas nas duas Batalhas dos Montes Guararapes (1648 e 1649) decorreram de combates navais em alto-mar conduzidos exclusivamente pela Armada Espanhola.',
      'Recorrendo a táticas de emboscada adaptadas ao terreno ("guerra brasílica") e reunindo lideranças como João Fernandes Vieira, André Vidal de Negreiros, Henrique Dias e Antônio Felipe Camarão sob comando geral de Francisco Barreto de Meneses, os insurgentes venceram nos Guararapes e impuseram aos holandeses a Capitulação da Campina do Taborda (1654), selada diplomaticamente na Paz de Haia (1661).',
      'Com a rendição holandesa na Campina do Taborda em 1654, a Holanda aceitou renunciar imediatamente ao Nordeste sem exigir qualquer indenização financeira ou compensação comercial de Portugal.',
      'Henrique Dias comandou o terço de indígenas potiguares, enquanto Antônio Felipe Camarão liderou o batalhão formado por comerciantes flamengos dissidentes.'
    ],
    correctIndex: 2,
    explanation:
      'Iniciada em 1645 após a saída de Nassau e a cobrança rigorosa de dívidas pela WIC, a Insurreição Pernambucana combinou a "guerra brasílica" com a mobilização multiétnica (João Fernandes Vieira, André Vidal de Negreiros, Henrique Dias no Terço dos Homens Pretos e Camarão no Terço dos Índios). As vitórias nos Montes Guararapes (1648 e 1649) abriram caminho para a Capitulação da Campina do Taborda (26/01/1654), reconhecida formalmente na Paz de Haia (1661) mediante indenização paga por Portugal.',
    fundamentacaoLegal: 'História Militar de Pernambuco • Insurreição Pernambucana (1645–1654) e Paz de Haia (1661).',
    hint: 'Atenção à sequência: saída de Nassau (1644) -> Tabocas (1645) -> Guararapes (1648/49) -> Taborda (1654) -> Paz de Haia (1661).',
    dicaMacete: 'Henrique Dias (Pretos/Pardos) + Camarão (Indígenas) + Vidal de Negreiros & Fernandes Vieira -> Taborda (1654) -> Haia (1661)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Insurreição eclodiu em 1645, após a saída de Nassau (1644) e justamente pelo aperto na cobrança de dívidas pela WIC.',
      B: 'Incorreta. Guararapes foram batalhas terrestres em Jaboatão dos Guararapes, e Portugal já havia se separado da Espanha em 1640 (Restauração).',
      C: 'Correta. Articula com exatidão os comandantes, a tática da guerra brasílica, Guararapes, a Capitulação do Taborda (1654) e a Paz de Haia (1661).',
      D: 'Incorreta. Pelo Tratado de Haia (1661), Portugal teve de pagar pesada indenização em dinheiro, sal e privilégios comerciais à Holanda.',
      E: 'Incorreta. Henrique Dias comandou o Terço dos Homens Pretos e Pardos, e Antônio Felipe Camarão liderou os indígenas potiguares.'
    },
    porqueErrou: {
      0: 'A revolta começou em 1645, depois da saída de Nassau, motivada pela cobrança impiedosa das dívidas pela WIC.',
      1: 'As Batalhas dos Guararapes foram terrestres (não navais) e ocorreram após Portugal romper a União Ibérica (1640).',
      3: 'Na Paz de Haia (1661), Portugal precisou indenizar a Holanda para obter o reconhecimento definitivo da posse do Nordeste.',
      4: 'Henrique Dias liderou os homens pretos e pardos; Antônio Felipe Camarão liderou os indígenas aliados.'
    }
  },
  {
    id: 'base35_200_hist_006',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Guerra dos Mascates (1710–1711) • Crise Açucareira e Emancipação do Recife',
    question:
      'Na interpretação historiográfica contemporânea, a Guerra dos Mascates (1710–1711) transcendeu uma simples rixa bairrista entre Olinda e Recife, revelando profundas tensões econômicas e políticas da capitania. Assinale a alternativa que explica corretamente as causas e o desfecho desse conflito:',
    options: [
      'A queda internacional do preço do açúcar diante da concorrência antilhana endividou a açucarocracia olindense junto aos comerciantes reinóis do Recife; quando a Carta Régia de 1709 emancipou o Recife à condição de Vila, os nobres de Olinda perderam o monopólio fiscal e político exercido pela sua Câmara, desencadeando guerra civil encerrada com a manutenção da autonomia recifense.',
      'O conflito foi provocado pela tentativa dos comerciantes portugueses do Recife de proclamar a independência do Brasil frente a Lisboa e abolir imediatamente o tráfico negreiro.',
      'Os senhores de engenho de Olinda apoiaram entusiasticamente a elevação do Recife à condição de Vila e a instalação do pelourinho em 1710, entrando em guerra apenas contra o governador por questões religiosas.',
      'A guerra terminou com a vitória militar definitiva de Olinda e a demolição permanente do porto do Recife, que só voltou a ser vila no século XIX após a Independência.',
      'O sargento-mor Bernardo Vieira de Melo liderou os mercadores do Recife contra os engenhos de Olinda, exigindo que a Coroa transferisse o Senado da Câmara para o Sertão.'
    ],
    correctIndex: 0,
    explanation:
      'Após a expulsão dos holandeses e a concorrência do açúcar produzido nas Antilhas, os senhores de engenho de Olinda contraíram pesadas dívidas com os mercadores reinóis ("mascates") do Recife. A Carta Régia de 19 de novembro de 1709, elevando o Recife à condição de Vila (com Câmara própria e pelourinho erguido em 1710), retirou de Olinda o controle político-tributário sobre o porto, detonando o conflito encerrado em 1711 com a confirmação da emancipação do Recife.',
    fundamentacaoLegal: 'História Colonial de Pernambuco • Guerra dos Mascates (1710–1711) e Carta Régia de 1709.',
    hint: 'Associe a crise do açúcar após 1654 ao endividamento de Olinda perante os credores do Recife e ao peso político de virar Vila.',
    dicaMacete: 'Olinda (senhores endividados, "nobreza da terra") x Recife (comerciantes credores, "mascates") -> Carta Régia de 1709 elevou Recife a Vila!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Explica com profundidade econômica e institucional a crise do açúcar, as dívidas, a Carta Régia de 1709 e a manutenção do Recife como Vila.',
      B: 'Incorreta. Os comerciantes reinóis do Recife eram fiéis à Coroa portuguesa e nunca propuseram abolição do tráfico nem independência.',
      C: 'Incorreta. A aristocracia olindense opôs-se ferozmente à elevação do Recife a Vila e derrubou o pelourinho recifense em 1710.',
      D: 'Incorreta. Com a chegada do governador Félix José Machado (1711), confirmou-se o estatuto de Vila para o Recife, consolidando sua ascensão.',
      E: 'Incorreta. Bernardo Vieira de Melo integrava a nobreza de Olinda (não os mascates) e propôs no Senado da Câmara olindense a criação de uma república ao estilo de Veneza.'
    },
    porqueErrou: {
      1: 'Os "mascates" eram mercadores portugueses aliados à Coroa, não separatistas nem abolicionistas.',
      2: 'Os olindenses reagiram com armas contra o pelourinho e a emancipação do Recife, pois perdiam arrecadação e poder político.',
      3: 'O desfecho de 1711 confirmou definitivamente o Recife como Vila autônoma, e não a vitória de Olinda.',
      4: 'Bernardo Vieira de Melo pertencia à facção olindense, sendo adversário dos mascates do Recife.'
    }
  },
  {
    id: 'base35_200_hist_007',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Movimentos Pré-Emancipacionistas • Conspiração dos Suassunas (1801)',
    question:
      'Em maio de 1801, uma devassa instaurada pela Junta Governativa de Pernambuco trouxe à tona a chamada "Conspiração dos Suassunas", episódio precursor do ciclo revolucionário pernambucano do século XIX. Sobre esse acontecimento histórico, assinale a alternativa correta:',
    options: [
      'Foi um levante armado de soldados mercenários holandeses remanescentes que tentaram retomar o Forte do Brum no início do século XIX.',
      'Teve como objetivo restaurar o absolutismo de D. João VI contra o avanço das tropas liberais da Convenção de Beberibe.',
      'Envolveu os irmãos Cavalcanti de Albuquerque, senhores do Engenho Suassuna (Jaboatão), ligados ao ideário iluminista do Areópago de Itambé e denunciados por supostamente planejarem a proclamação de uma república em Pernambuco sob proteção da França napoleônica.',
      'Resultou na imediata proclamação da República de Pernambuco por 75 dias, com promulgação da Lei Orgânica e envio de Cruz Cabugá aos Estados Unidos.',
      'Consistiu em uma greve de trabalhadores rurais foreiros em Vitória de Santo Antão contra a cobrança do cambão e do foro anual.'
    ],
    correctIndex: 2,
    explanation:
      'A Conspiração dos Suassunas (1801) envolveu os irmãos Francisco de Paula, Luís Francisco e José Francisco de Paula Cavalcanti de Albuquerque, do Engenho Suassuna (Jaboatão), associados ao Areópago de Itambé. Denunciados por tramarem a independência republicana de Pernambuco com apoio da França de Napoleão Bonaparte, foram presos na devassa de 1801 e libertados em 1802 por falta de provas documentais conclusivas.',
    fundamentacaoLegal: 'História de Pernambuco • Areópago de Itambé e Conspiração dos Suassunas (1801).',
    hint: 'Associe "Suassuna" ao engenho em Jaboatão pertencente aos irmãos Cavalcanti de Albuquerque e às ideias iluministas francesas de 1801.',
    dicaMacete: '1801 = Conspiração dos Suassunas (irmãos Cavalcanti de Albuquerque + Areópago de Itambé + suspeita de apoio da França napoleônica)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Não houve qualquer levante holandês em Pernambuco em 1801; a expulsão ocorreu em 1654.',
      B: 'Incorreta. A Convenção de Beberibe ocorreu apenas em 1821, e os conspiradores de 1801 eram associados a ideias iluministas/republicanas, não absolutistas.',
      C: 'Correta. Identifica exatamente os protagonistas (irmãos Cavalcanti de Albuquerque), o local (Engenho Suassuna), o vínculo com o Areópago de Itambé e a acusação de buscar proteção francesa.',
      D: 'Incorreta. Esses fatos referem-se à Revolução Pernambucana de 1817, dezesseis anos depois.',
      E: 'Incorreta. Essa descrição refere-se às Ligas Camponesas no Engenho Galiléia na década de 1950.'
    },
    porqueErrou: {
      0: 'Os holandeses foram expulsos em 1654; a Conspiração dos Suassunas ocorreu em 1801 sob influência iluminista.',
      1: 'Os acusados em 1801 eram ligados a ideias iluministas e republicanas, não ao absolutismo português.',
      3: 'O governo de 75 dias, a Lei Orgânica e a missão de Cruz Cabugá pertencem à Revolução de 1817.',
      4: 'A luta contra o foro e o cambão em Vitória de Santo Antão ocorreu nas Ligas Camponesas (1955).'
    }
  },
  {
    id: 'base35_200_hist_008',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução Pernambucana de 1817 • Lideranças e Governo Provisório',
    question:
      'Deflagrada em 6 de março de 1817, a Revolução Pernambucana organizou um Governo Provisório colegiado que espelhava os principais segmentos sociais envolvidos na insurreição. Assinale a alternativa que associa corretamente os protagonistas de 1817 às suas atuações históricas:',
    options: [
      'Frei Caneca presidiu o Governo Provisório de 1817 e redigiu o jornal "Typhis Pernambucano" como órgão oficial da junta republicana.',
      'Antônio Borges da Fonseca liderou a missão diplomática aos Estados Unidos em 1817, enquanto o capitão Pedro Ivo comandou o Quartel de Artilharia.',
      'Joaquim Nabuco e José Mariano integraram o Governo Provisório de 1817 representando a magistratura e a imprensa abolicionista do Recife.',
      'O governador Caetano Pinto de Miranda Montenegro aderiu imediatamente à causa republicana e assumiu a pasta militar do novo governo.',
      'O Governo Provisório reuniu cinco representantes setoriais — entre eles Domingos José Martins (comércio) e o Padre João Ribeiro (clero) —, tendo ainda o Padre Miguelinho como secretário de governo e Antônio Gonçalves da Cruz (Cruz Cabugá) enviado como emissário diplomático aos Estados Unidos.'
    ],
    correctIndex: 4,
    explanation:
      'O Governo Provisório de 1817 foi composto por cinco membros representando cinco setores da sociedade pernambucana: Domingos José Martins (comércio), Padre João Ribeiro Pessoa de Melo Montenegro (clero), Manoel Correia de Araújo (agricultura), Domingos Teotônio Jorge (forças armadas) e José Luís de Mendonça (magistratura). Padre Miguelinho atuou como secretário e Cruz Cabugá foi enviado aos EUA em busca de reconhecimento e armamentos.',
    fundamentacaoLegal: 'História de Pernambuco • Revolução Pernambucana de 1817 (Data Magna de Pernambuco).',
    hint: 'Separe bem os personagens de 1817 (Martins, Padre João Ribeiro, Miguelinho, Cruz Cabugá) dos de 1824 e 1848!',
    dicaMacete: '1817 = 5 segmentos no Governo Provisório (Martins, Pe. João Ribeiro, Teotônio Jorge, Correia de Araújo, Mendonça) + Pe. Miguelinho + Cruz Cabugá nos EUA!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Embora Frei Caneca tenha participado de 1817, ele não presidiu o Governo Provisório e o "Typhis Pernambucano" é de 1823–1824 (Confederação do Equador).',
      B: 'Incorreta. Borges da Fonseca e Pedro Ivo foram protagonistas da Revolução Praieira (1848–1850), não de 1817.',
      C: 'Incorreta. Joaquim Nabuco e José Mariano atuaram no movimento abolicionista da década de 1880.',
      D: 'Incorreta. Caetano Pinto de Miranda Montenegro era o governador português deposto pelos revolucionários em março de 1817.',
      E: 'Correta. Identifica fielmente a composição colegiada do Governo Provisório (incluindo Martins e Padre João Ribeiro), o papel de Padre Miguelinho e a missão de Cruz Cabugá.'
    },
    porqueErrou: {
      0: 'Frei Caneca não presidiu o governo de 1817, e o jornal "Typhis Pernambucano" pertence ao contexto da Confederação do Equador (1824).',
      1: 'Borges da Fonseca e Pedro Ivo são líderes da Revolução Praieira (1848), não de 1817.',
      2: 'Joaquim Nabuco e José Mariano são figuras do abolicionismo da década de 1880.',
      3: 'Caetano Pinto de Miranda Montenegro era o representante régio que foi derrubado pelos insurgentes.'
    }
  },
  {
    id: 'base35_200_hist_009',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução Pernambucana de 1817 • Lei Orgânica e Limites Sociais',
    question:
      'A "Lei Orgânica" promulgada pelos revolucionários de Pernambuco em março de 1817 representou uma notável experiência constitucional inspirada no Iluminismo, mas também revelou os limites sociais do movimento. Sobre o conteúdo político-social dessa experiência republicana, assinale a alternativa correta:',
    options: [
      'A Lei Orgânica decretou a abolição imediata e irrestrita da escravidão sem indenização, confiscando todos os engenhos da Zona da Mata para distribuí-los aos libertos.',
      'Estabeleceu princípios avançados para a época — como divisão de poderes, liberdade de imprensa, tolerância religiosa e abolição de títulos nobiliárquicos em favor do tratamento de "patriota" —, mas preservou o regime escravista para não romper o apoio dos proprietários rurais e evitar uma revolta servil.',
      'Restaurou o absolutismo monárquico em Pernambuco, fechando todas as tipografias e submetendo a imprensa à censura prévia do Santo Ofício.',
      'Limitou a cidadania exclusivamente aos nascidos em Portugal ("marinheiros"), excluindo os brasileiros natos dos cargos públicos e militares.',
      'Subordinou a República Pernambucana diretamente ao Vice-Reino do Rio da Prata, adotando o espanhol como língua oficial da administração.'
    ],
    correctIndex: 1,
    explanation:
      'A Lei Orgânica de 1817 consagrou valores liberais-iluministas (liberdade de imprensa e de culto, divisão de poderes, igualdade jurídica entre homens livres e substituição de títulos honoríficos por "vós" e "patriota"). Contudo, por ser sustentada em grande medida por proprietários e senhores de engenho receosos do "haitianismo", a República de 1817 manteve a escravidão, prometendo em proclamação pública apenas uma emancipação gradual futura.',
    fundamentacaoLegal: 'História Constitucional e Social de Pernambuco • Lei Orgânica da República de 1817.',
    hint: 'Pense na tensão entre o discurso iluminista de liberdade e os interesses econômicos dos senhores de engenho que apoiavam a revolução.',
    dicaMacete: 'Lei Orgânica de 1817: avançou nas liberdades políticas (imprensa, culto, "patriota"), MAS manteve a escravidão!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Revolução de 1817 não aboliu a escravidão nem promoveu reforma agrária nos engenhos.',
      B: 'Correta. Evidencia exatamente o contraste entre as conquistas liberais da Lei Orgânica e a preservação da escravidão.',
      C: 'Incorreta. O movimento era republicano e anticolonial, garantindo liberdade de imprensa e rompendo com o absolutismo joanino.',
      D: 'Incorreta. Pelo contrário, o movimento era marcado por forte sentimento antilusitano contra os privilégios dos "marinheiros" (portugueses).',
      E: 'Incorreta. Não houve subordinação ao Rio da Prata nem mudança de idioma oficial.'
    },
    porqueErrou: {
      0: 'Apesar das ideias iluministas, o governo de 1817 preservou a escravidão para assegurar a coesão dos proprietários rurais.',
      2: 'A Lei Orgânica era republicana e consagrou a liberdade de imprensa, oposta ao absolutismo.',
      3: 'O movimento de 1817 contestava justamente os privilégios dos comerciantes e militares portugueses ("marinheiros").',
      4: 'A República de 1817 buscou reconhecimento diplomático autônomo, nunca submissão ao Rio da Prata.'
    }
  },
  {
    id: 'base35_200_hist_010',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Independência em Pernambuco • Junta de Goiana e Convenção de Beberibe (1821)',
    question:
      'No contexto da Revolução Liberal do Porto (1820) e da crise do governo autoritário do general português Luís do Rego Barreto em Pernambuco, a assinatura da Convenção de Beberibe em 5 de outubro de 1821 constituiu marco decisivo porque:',
    options: [
      'formalizou a rendição dos revolucionários de 1817 diante das tropas da Bahia enviadas por D. João VI, culminando no desmembramento das Alagoas.',
      'estabeleceu o tratado de paz definitivo entre o Partido Praieiro e os conservadores "guabirus" após o ataque ao Recife de 1849.',
      'assinou a entrega militar da Ilha de Antônio Vaz à Companhia das Índias Ocidentais em troca da liberdade de culto católico.',
      'selou o armistício entre a Junta Constitucionalista de Goiana e o governador Luís do Rego Barreto, resultando na retirada das tropas portuguesas de Pernambuco e na eleição da Junta Governativa presidida por Gervásio Pires Ferreira — antecipando a expulsão das forças lusitanas quase um ano antes do 7 de Setembro de 1822.',
      'submeteu Pernambuco à Constituição outorgada por D. Pedro I em 1824, reconhecendo a autoridade do Poder Moderador na província.'
    ],
    correctIndex: 3,
    explanation:
      'Reagindo ao governo despótico de Luís do Rego Barreto (enviado após 1817), patriotas pernambucanos instalaram em agosto de 1821 a Junta de Goiana, travaram combates armados (como em Igarassu) e cercaram o Recife. A Convenção de Beberibe (5/10/1821) consolidou a capitulação política do governador português, a partida das tropas lusitanas e a instalação da Junta Governativa autônoma liderada por Gervásio Pires Ferreira.',
    fundamentacaoLegal: 'História Política de Pernambuco • Movimento Constitucionalista de Goiana e Convenção de Beberibe (1821).',
    hint: 'Situe 1821 entre 1817 e a Independência de 1822: Pernambuco expulsou as tropas portuguesas antes mesmo do Grito do Ipiranga!',
    dicaMacete: 'Beberibe (05/10/1821) = Junta de Goiana vence Luís do Rego Barreto -> tropas portuguesas fora de PE antes de 1822 -> Junta de Gervásio Pires!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A repressão a 1817 e o desmembramento das Alagoas ocorreram em 1817, antes mesmo da Revolução do Porto (1820).',
      B: 'Incorreta. A disputa entre praieiros e guabirus pertence à Revolução Praieira (1848–1850).',
      C: 'Incorreta. O conflito holandês ocorreu no século XVII (1630–1654), e não em 1821.',
      D: 'Correta. Descreve com precisão a Junta de Goiana, a queda de Luís do Rego Barreto, a Convenção de Beberibe (1821) e a eleição de Gervásio Pires Ferreira.',
      E: 'Incorreta. A Constituição de 1824 gerou a Confederação do Equador, três anos após Beberibe.'
    },
    porqueErrou: {
      0: 'O desmembramento de Alagoas ocorreu em 1817; Beberibe (1821) foi a vitória dos pernambucanos sobre o governador Luís do Rego Barreto.',
      1: 'Praieiros e guabirus pertencem à Revolução Praieira (1848–1850), quase trinta anos depois.',
      2: 'Os holandeses foram expulsos em 1654, quase dois séculos antes de Beberibe.',
      4: 'Beberibe (1821) antecede a Independência (1822) e a Constituição outorgada de 1824.'
    }
  },
  {
    id: 'base35_200_hist_011',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Confederação do Equador (1824) • Causas, Paes de Andrade e Frei Caneca',
    question:
      'Em 2 de julho de 1824, Manuel de Carvalho Pais de Andrade proclamou no Recife a Confederação do Equador, movimento que teve em Frei Caneca seu maior formulador político através do jornal "Typhis Pernambucano". Entre os fatores determinantes que precipitaram essa insurreição contra o governo de D. Pedro I, destacam-se:',
    options: [
      'a promulgação da Lei Áurea sem indenização aos senhores de engenho e o fim da guarda municipal recifense.',
      'a recusa de D. Pedro I em assinar o tratado de comércio com a Holanda e a transferência da capital do Império para Salvador.',
      'o fechamento violento da Assembleia Constituinte em novembro de 1823, a outorga autoritária da Constituição de 1824 — que instituiu o Poder Moderador centralizador — e a insistência imperial em impor Francisco Pais Barreto (Morgado do Cabo) como presidente de Pernambuco contra a escolha local por Manuel de Carvalho Pais de Andrade.',
      'a criação do Imposto Único sobre o algodão sertanejo e a prisão preventiva dos deputados da Faculdade de Direito do Recife em 1823.',
      'o apoio de D. Pedro I ao movimento republicano de Cipriano Barata na Bahia e a extinção do Senado da Câmara de Olinda.'
    ],
    correctIndex: 2,
    explanation:
      'A Confederação do Equador (1824) nasceu da convergência entre o descontentamento constitucional e o conflito político provincial: D. Pedro I dissolveu a Constituinte (Noite da Agonia, 1823), outorgou uma Carta centralizadora com Poder Moderador (março de 1824) e tentou impor Francisco Pais Barreto (Morgado do Cabo) como presidente da província, recusando o nome eleito pelos pernambucanos, Manuel de Carvalho Pais de Andrade.',
    fundamentacaoLegal: 'História Imperial de Pernambuco • Confederação do Equador (1824) e Typhis Pernambucano.',
    hint: 'Lembre-se do tripé de 1824: fechamento da Constituinte + Carta outorgada com Poder Moderador + recusa de Pais Barreto (Morgado do Cabo).',
    dicaMacete: 'Confederação do Equador (1824) = Contra a Carta outorgada + Poder Moderador + imposição do Morgado do Cabo no lugar de Pais de Andrade!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Lei Áurea foi sancionada apenas em 1888, no final do Segundo Reinado.',
      B: 'Incorreta. Não houve transferência da capital imperial para Salvador nem tratado comercial holandês como estopim de 1824.',
      C: 'Correta. Sintetiza com rigor os três gatilhos centrais da Confederação do Equador em Pernambuco.',
      D: 'Incorreta. A Faculdade de Direito do Recife (inicialmente em Olinda) só foi criada em 1827.',
      E: 'Incorreta. D. Pedro I mandou prender Cipriano Barata, jamais apoiou seu projeto radical.'
    },
    porqueErrou: {
      0: 'A Lei Áurea é de 1888; em 1824 o conflito era contra o absolutismo centralizador de D. Pedro I.',
      1: 'O estopim de 1824 foi constitucional e político (Carta outorgada e nomeação do presidente provincial), não diplomático com a Holanda.',
      3: 'A Faculdade de Direito só foi fundada em 1827, três anos após a Confederação do Equador.',
      4: 'Cipriano Barata era opositor radical de D. Pedro I e foi perseguido e preso pelo governo imperial.'
    }
  },
  {
    id: 'base35_200_hist_012',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Confederação do Equador (1824) • Cipriano Barata, Repressão e Punição Territorial',
    question:
      'Sobre os desdobramentos políticos, jornalísticos, repressivos e territoriais da Confederação do Equador (1824–1825) em Pernambuco, assinale a alternativa historicamente correta:',
    options: [
      'A rebelião ficou estritamente confinada ao bairro do Recife, não recebendo adesão de nenhuma outra província nordestina.',
      'Após ser preso por tropas imperiais, Frei Caneca recebeu perdão imediato de D. Pedro I e tornou-se senador vitalício do Império.',
      'O jornalista Cipriano Barata posicionou-se a favor do absolutismo de D. Pedro I, utilizando o jornal "Sentinela da Liberdade" para defender o Poder Moderador.',
      'Como recompensa por aceitar o fim dos combates, a Coroa imperial anexou a província do Ceará ao território de Pernambuco em 1825.',
      'O movimento contou com intensa agitação prévia do jornalista Cipriano Barata (editor da "Sentinela da Liberdade na Guarita de Pernambuco"), expandiu-se por províncias como Paraíba, Rio Grande do Norte e Ceará, culminou no fuzilamento de Frei Caneca junto ao Forte das Cinco Pontas (13/01/1825) e custou a Pernambuco o desmembramento da Comarca do Rio São Francisco.'
    ],
    correctIndex: 4,
    explanation:
      'Cipriano Barata inflamou o debate constitucionalista no Recife com a "Sentinela da Liberdade na Guarita de Pernambuco". A Confederação alcançou Paraíba, RN e Ceará antes de ser esmagada pelas forças de Francisco de Lima e Silva e de Lorde Cochrane. Condenado à forca, Frei Caneca acabou fuzilado em 13 de janeiro de 1825 junto ao Forte das Cinco Pontas após a recusa dos carrascos em enforcá-lo. Como castigo territorial, D. Pedro I desligou de Pernambuco a vasta Comarca do Rio São Francisco (passada provisoriamente a Minas Gerais e depois à Bahia).',
    fundamentacaoLegal: 'História de Pernambuco • Decreto de 7 de julho de 1824 e Comissão Militar de 1825.',
    hint: 'Compare os dois grandes castigos territoriais sofridos por Pernambuco: em 1817 perdeu Alagoas; em 1824 perdeu a Comarca do Rio São Francisco!',
    dicaMacete: '1817 = Perdeu Alagoas | 1824 = Perdeu Comarca do São Francisco (hoje oeste da Bahia) + Fuzilamento de Frei Caneca (Cinco Pontas)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Confederação do Equador teve adesão expressiva na Paraíba, no Rio Grande do Norte e no Ceará.',
      B: 'Incorreta. Frei Caneca foi condenado por Comissão Militar sumária e fuzilado em 13 de janeiro de 1825 no Recife.',
      C: 'Incorreta. Cipriano Barata era um dos mais combativos críticos do autoritarismo imperial e do fechamento da Constituinte.',
      D: 'Incorreta. Pernambuco não recebeu territórios; sofreu severa mutilação com a perda da Comarca do Rio São Francisco.',
      E: 'Correta. Articula fielmente Cipriano Barata, a adesão nordestina, o fuzilamento de Frei Caneca nas Cinco Pontas e a perda da Comarca do São Francisco.'
    },
    porqueErrou: {
      0: 'Além de Pernambuco, a Confederação do Equador espalhou-se por Paraíba, Rio Grande do Norte e Ceará.',
      1: 'Frei Caneca não foi anistiado; foi condenado à morte e fuzilado em 13 de janeiro de 1825.',
      2: 'Cipriano Barata combateu duramente o autoritarismo de D. Pedro I através da "Sentinela da Liberdade".',
      3: 'Em vez de anexar o Ceará, Pernambuco perdeu toda a Comarca do Rio São Francisco por decreto de D. Pedro I.'
    }
  },
  {
    id: 'base35_200_hist_013',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Período Regencial em Pernambuco • Cabanada / Guerra dos Cabanos (1832–1835)',
    question:
      'Entre 1832 e 1835, durante o Período Regencial, a Zona da Mata Sul de Pernambuco (Panelas, Jacuípe, Água Preta) e o norte de Alagoas foram sacudidos pela Cabanada (ou Guerra dos Cabanos). Sobre a dinâmica social e política peculiar dessa rebelião, assinale a alternativa correta:',
    options: [
      'Foi uma revolta estritamente urbana protagonizada por professores da Faculdade de Direito de Olinda que exigiam a imediata proclamação da República Federativa.',
      'Não deve ser confundida com o movimento do Pará; em Pernambuco, a Cabanada limitou-se a uma disputa pacífica na Assembleia Provincial sem combates armados.',
      'Teve como líder principal o abolicionista Joaquim Nabuco, que recrutou jangadeiros do Recife para invadir os engenhos do sul da província.',
      'Embora inicialmente articulada por proprietários e setores restauradores ("caramurus") favoráveis ao retorno de D. Pedro I, escapou rapidamente ao controle das elites e transformou-se em guerrilha rural popular reunindo camponeses pobres, indígenas de Jacuípe e escravizados fugidos ("papa-méis") sob a liderança de Vicente Ferreira de Paula.',
      'Concluiu-se em 1835 com a vitória dos rebeldes sobre a Guarda Nacional e o retorno definitivo de D. Pedro I ao trono brasileiro.'
    ],
    correctIndex: 3,
    explanation:
      'A Cabanada pernambucana/alagoana (1832–1835) começou como insurreição restauradora ligada aos "caramurus" que defendiam o retorno de D. Pedro I após a abdicação de 1831. Entretanto, com a morte do ex-imperador em 1834 e a radicalização nas matas, o conflito assumiu forte caráter popular-camponês, unindo indígenas aldeados de Jacuípe, escravizados fugidos ("papa-méis") e posseiros sob liderança de Vicente Ferreira de Paula, encerrando-se após dura repressão e mediação do bispo de Olinda, D. João da Purificação Marques Perdigão.',
    fundamentacaoLegal: 'História Regencial de Pernambuco • Guerra dos Cabanos / Cabanada (1832–1835).',
    hint: 'Não confunda Cabanagem (Pará) com Cabanada (PE/AL)! Lembre-se da virada de movimento restaurador para guerrilha popular de Vicente de Paula.',
    dicaMacete: 'Cabanada (PE/AL, 1832–35) = Começa "caramuru" (pró-D. Pedro I), vira guerrilha de índios + "papa-méis" + camponeses com Vicente de Paula!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Cabanada foi essencialmente rural e florestal (Mata Sul de PE e norte de AL), e não universitária nem republicana.',
      B: 'Incorreta. A Guerra dos Cabanos foi extremamente violenta, envolvendo três anos de guerrilha intensa nas matas.',
      C: 'Incorreta. Joaquim Nabuco nasceu apenas em 1849, catorze anos após o encerramento da Cabanada.',
      D: 'Correta. Retrata com rigor a transição de revolta restauradora ("caramuru") para movimento popular-guerrilheiro comandado por Vicente Ferreira de Paula.',
      E: 'Incorreta. D. Pedro I faleceu em Portugal em 1834, e os cabanos foram subjugados/pacificados em 1835.'
    },
    porqueErrou: {
      0: 'A Cabanada ocorreu nas matas do sul de Pernambuco e norte de Alagoas, não nas salas de aula de Olinda.',
      1: 'Foi um sangrento conflito armado de guerrilha rural, e não uma disputa parlamentar pacífica.',
      2: 'Joaquim Nabuco ainda nem havia nascido na década de 1830 (nasceu em 1849).',
      4: 'D. Pedro I morreu em 1834 e jamais retornou ao Brasil; o movimento foi reprimido e pacificado em 1835.'
    }
  },
  {
    id: 'base35_200_hist_014',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução Praieira (1848–1850) • "Guabirus", Praieiros e Manifesto ao Mundo',
    question:
      'A Revolução Praieira (1848–1850), último grande levante provincial do Brasil Império, refletiu tanto a disputa partidária em Pernambuco quanto profundas insatisfações socioeconômicas urbanas e rurais. Assinale a alternativa que caracteriza corretamente o contexto e o programa expresso no "Manifesto ao Mundo" (1849):',
    options: [
      'O Partido da Praia (batizado pela sede de seu jornal "Diário Novo", na Rua da Praia) opunha-se ao monopólio político-fundiário dos conservadores ("guabirus", ligados à família Cavalcanti) e ao controle do comércio varejista por portugueses; o "Manifesto ao Mundo", redigido por Antônio Borges da Fonseca, reivindicava voto livre e universal, liberdade de imprensa, nacionalização do comércio a retalho, federalismo e extinção do Poder Moderador.',
      'Os "guabirus" representavam os trabalhadores urbanos pobres e artesãos do Recife, enquanto os "praieiros" defendiam o monopólio português sobre o comércio a retalho e o fortalecimento do Poder Moderador.',
      'O "Manifesto ao Mundo", redigido por Duarte Coelho e publicado no jornal "Folha da Manhã", exigia a recolonização de Pernambuco por Portugal e o fechamento das fronteiras comerciais.',
      'O movimento praieiro teve caráter exclusivamente religioso e sebastianista, não apresentando reivindicações eleitorais, federativas nem econômicas.',
      'A Revolução Praieira contou com apoio militar direto de D. Pedro II, que enviou tropas imperiais ao Recife para derrubar o Partido Conservador e implantar o voto universal.'
    ],
    correctIndex: 0,
    explanation:
      'O Partido da Praia — dissidência liberal ligada ao jornal "Diário Novo" (Rua da Praia) — enfrentava os conservadores "guabirus" (aristocracia açucareira liderada pelos Cavalcanti e Rego Barros) e canalizava a revolta popular contra o monopólio português no comércio varejista. Em 1º de janeiro de 1849, Antônio Borges da Fonseca redigiu o "Manifesto ao Mundo", defendendo voto livre e universal, liberdade de imprensa, garantia de trabalho, comércio a retalho exclusivo para brasileiros, federação e fim do Poder Moderador.',
    fundamentacaoLegal: 'História do Segundo Reinado em Pernambuco • Revolução Praieira e Manifesto ao Mundo (1849).',
    hint: 'Associe "Praia" à Rua da Praia (Diário Novo) e "guabirus" aos conservadores ligados à oligarquia dos Cavalcanti.',
    dicaMacete: 'Praieira (1848–50) = Manifesto ao Mundo (Borges da Fonseca): Voto universal + Comércio a retalho para brasileiros + Federação + Fim do Poder Moderador!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Resume com exatidão o antagonismo praieiros x guabirus, as causas socioeconômicas e os pontos centrais do Manifesto ao Mundo.',
      B: 'Incorreta. Inverte completamente os lados: os "guabirus" eram os conservadores aristocráticos e os "praieiros" combatiam o monopólio varejista português e o Poder Moderador.',
      C: 'Incorreta. Mistura épocas totalmente distintas: Duarte Coelho é do século XVI e "Folha da Manhã" é do Estado Novo (Agamenon Magalhães).',
      D: 'Incorreta. A Praieira teve pauta marcadamente política, liberal-radical e socioeconômica (influenciada inclusive pela Primavera dos Povos europeia de 1848).',
      E: 'Incorreta. O gabinete conservador imperial de D. Pedro II reprimiu militarmente os praieiros.'
    },
    porqueErrou: {
      1: 'Os papéis estão trocados: "guabirus" eram os conservadores ligados aos Cavalcanti, e os praieiros lutavam contra o Poder Moderador.',
      2: 'O "Manifesto ao Mundo" (1849) foi redigido por Antônio Borges da Fonseca no contexto da Revolução Praieira.',
      3: 'A pauta praieira era essencialmente política, eleitoral e econômica, não sebastianista.',
      4: 'O governo imperial de D. Pedro II enviou forças para derrotar — e não apoiar — os praieiros.'
    }
  },
  {
    id: 'base35_200_hist_015',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Revolução Praieira (1848–1850) • Combates, Nunes Machado e Pedro Ivo',
    question:
      'No plano militar da Revolução Praieira, o ataque ao Recife em 2 de fevereiro de 1849 e a fase subsequente de resistência definiram os rumos finais do movimento. Sobre esses episódios e seus protagonistas, assinale a alternativa correta:',
    options: [
      'A ofensiva de 2 de fevereiro de 1849 resultou na tomada imediata do Palácio do Campo das Princesas pelos praieiros, que governaram Pernambuco de modo independente por cinco anos.',
      'No fracassado assalto ao Recife em 2 de fevereiro de 1849, tombou em combate o desembargador e deputado Joaquim Nunes Machado — principal liderança política praieira —, enquanto o capitão Pedro Ivo Veloso da Silveira sustentou a resistência guerrilheira nas matas do sul até 1850, encerrando o ciclo de insurreições provinciais do Império.',
      'O capitão Pedro Ivo rendeu-se antes mesmo do início das hostilidades em Olinda, passando a comandar a repressão imperial contra os liberais.',
      'Joaquim Nunes Machado fugiu para a Inglaterra a bordo de um navio de Lorde Cochrane, abandonando a tropa praieira em Jaboatão.',
      'A derrota praieira provocou o desmembramento da Comarca de Goiana, que foi incorporada ao território da Paraíba por decreto de D. Pedro II.'
    ],
    correctIndex: 1,
    explanation:
      'O ataque praieiro ao Recife em 2 de fevereiro de 1849 foi repelido pelas forças legalistas e marcou a perda irreparável do deputado Joaquim Nunes Machado, morto no combate do bairro da Soledade. Mesmo após o revés urbano, o capitão Pedro Ivo Veloso da Silveira manteve intensa guerra de guerrilhas na Mata Sul (Água Preta/Palmares) até render-se em 1850, encerrando o grande ciclo de revoltas armadas do Brasil Império.',
    fundamentacaoLegal: 'História Militar de Pernambuco • Combate de 2 de Fevereiro de 1849 e Guerrilha de Pedro Ivo.',
    hint: 'Recorde os dois nomes militares/políticos centrais da fase armada da Praieira: um morreu no ataque ao Recife (1849); o outro resistiu nas matas até 1850.',
    dicaMacete: 'Praieira em armas: 02/02/1849 = Morte de Nunes Machado no Recife; 1849–1850 = Guerrilha de Pedro Ivo nas matas do sul!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O assalto ao Recife fracassou no mesmo dia (2 de fevereiro de 1849), não havendo governo independente praieiro.',
      B: 'Correta. Relata com exatidão a morte de Joaquim Nunes Machado em 02/02/1849 e a resistência guerrilheira de Pedro Ivo até 1850.',
      C: 'Incorreta. Pedro Ivo foi o comandante militar mais aguerrido dos praieiros, jamais tendo aderido à repressão imperial.',
      D: 'Incorreta. Quem escapou em embarcação estrangeira foi Manuel de Carvalho Pais de Andrade (em 1824); Nunes Machado morreu lutando no Recife em 1849.',
      E: 'Incorreta. Não houve desmembramento de Goiana após a Praieira; as perdas territoriais ocorreram em 1817 (Alagoas) e 1824 (Comarca do São Francisco).'
    },
    porqueErrou: {
      0: 'As tropas praieiras foram repelidas no ataque ao Recife em 2 de fevereiro de 1849.',
      2: 'Pedro Ivo liderou até 1850 a guerrilha praieira nas matas do sul, nunca serviu à repressão.',
      3: 'Joaquim Nunes Machado morreu em combate no Recife em 2 de fevereiro de 1849; Lorde Cochrane atuou em 1824.',
      4: 'Goiana jamais foi desmembrada de Pernambuco; as mutilações territoriais foram Alagoas (1817) e São Francisco (1824).'
    }
  },
  {
    id: 'base35_200_hist_016',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'História Institucional • Criação da Polícia Militar de Pernambuco (1825)',
    question:
      'A fundação histórica da Polícia Militar de Pernambuco (PMPE) está diretamente inserida no cenário de reorganização da segurança interna do Primeiro Reinado, logo após a repressão à Confederação do Equador. Sobre esse marco institucional, assinale a alternativa correta:',
    options: [
      'A corporação foi criada em 1535 por Duarte Coelho sob o nome de Guarda Real de Olinda, mantendo ininterruptamente o mesmo estatuto até o século XXI.',
      'Sua origem formal remonta à Constituição Federal de 1988, quando os antigos vigias municipais do Recife foram unificados em força estadual.',
      'Foi fundada em 1937 por decreto do interventor Agamenon Magalhães exclusivamente para executar a demolição de mocambos na capital.',
      'Originou-se da fusão entre o Terço de Henrique Dias e a Assembleia dos Escabinos, formalizada por Maurício de Nassau em 1640.',
      'Teve seu marco fundador no Decreto Imperial de 11 de junho de 1825, assinado por D. Pedro I, que instituiu o Corpo de Polícia de Pernambuco com a finalidade de manter a ordem pública, garantir a tranquilidade interna e estruturar o policiamento na província.'
    ],
    correctIndex: 4,
    explanation:
      'Em 11 de junho de 1825 — poucos meses após a pacificação da Confederação do Equador —, o imperador D. Pedro I assinou o Decreto Imperial criando o Corpo de Polícia de Pernambuco, célula mater da atual Polícia Militar de Pernambuco (PMPE), posteriormente denominada também Força Pública e Brigada Militar ao longo de sua trajetória bicentenária.',
    fundamentacaoLegal: 'História da PMPE • Decreto Imperial de 11 de junho de 1825.',
    hint: 'Guarde a data sagrada de todo candidato à PMPE: 11 de junho de 1825 — Corpo de Polícia de Pernambuco!',
    dicaMacete: '11/06/1825 = D. Pedro I cria o Corpo de Polícia de Pernambuco (berço oficial da PMPE)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Embora tenham existido ordenanças e milícias coloniais, o marco fundador oficial da PMPE é de 1825 (Império).',
      B: 'Incorreta. A Constituição de 1988 consagrou o papel constitucional atual das PMs (art. 144), mas a PMPE já existia há mais de um século e meio.',
      C: 'Incorreta. A corporação foi fundada em 1825, mais de um século antes do Estado Novo.',
      D: 'Incorreta. Henrique Dias lutou contra os holandeses (não se fundiu aos escabinos de Nassau), e a PMPE foi fundada em 1825.',
      E: 'Correta. Identifica com precisão a data (11 de junho de 1825), a autoridade (D. Pedro I), o nome original (Corpo de Polícia de Pernambuco) e sua finalidade.'
    },
    porqueErrou: {
      0: 'O ato fundador oficial da PMPE ocorreu no Império (11/06/1825), e não na capitania de Duarte Coelho.',
      1: 'A PMPE foi fundada em 1825, sendo muito anterior à Constituição de 1988.',
      2: 'A criação da corporação ocorreu em 1825; Agamenon Magalhães governou Pernambuco entre 1937 e 1945.',
      3: 'Henrique Dias combateu os holandeses no século XVII e nada teve a ver com o decreto de fundação de 1825.'
    }
  },
  {
    id: 'base35_200_hist_017',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Abolicionismo em Pernambuco • Joaquim Nabuco e Clube do Cupim',
    question:
      'Na década de 1880, Pernambuco destacou-se no cenário nacional por combinar duas frentes complementares de combate à escravidão: a atuação parlamentar-intelectual e a ação direta clandestina. Assinale a alternativa que representa corretamente essas duas vertentes do abolicionismo pernambucano:',
    options: [
      'No campo parlamentar e doutrinário, destacou-se o recifense Joaquim Nabuco — autor de "O Abolicionismo" (1883) e fundador da Sociedade Brasileira Contra a Escravidão —, enquanto na ação direta clandestina sobressaiu o "Clube do Cupim" (1884), articulado por lideranças como José Mariano e João Ramos para esconder e embarcar escravizados em fuga rumo ao Ceará (província já livre desde março de 1884).',
      'Joaquim Nabuco liderou guerrilhas armadas no Engenho Galiléia exigindo a estatização dos engenhos, ao passo que o Clube do Cupim era uma associação de senhores de engenho dedicada a capturar fugitivos.',
      'O Clube do Cupim atuava exclusivamente dentro do Senado Imperial no Rio de Janeiro, defendendo a indenização milionária aos proprietários escravistas antes de qualquer alforria.',
      'Tanto Joaquim Nabuco quanto o Clube do Cupim opuseram-se à Lei Áurea de 1888, pois defendiam que a abolição só deveria ocorrer após o ano de 1900.',
      'A campanha abolicionista em Pernambuco foi conduzida apenas por oficiais da Marinha inglesa, sem participação de jangadeiros, tipógrafos ou parlamentares pernambucanos.'
    ],
    correctIndex: 0,
    explanation:
      'O abolicionismo pernambucano articulou a brilhante atuação parlamentar, diplomática e intelectual de Joaquim Nabuco (que em "O Abolicionismo", de 1883, defendeu a abolição associada a reformas sociais e acesso à terra) com a corajosa ação subterrânea do Clube do Cupim (fundado no Recife em 1884 por José Mariano, João Ramos e outros), cujo lema "corroer a escravidão por dentro" concretizava-se na compra de alforrias e no embarque clandestino de cativos em barcaças e jangadas rumo ao Ceará livre.',
    fundamentacaoLegal: 'História Social de Pernambuco • Movimento Abolicionista (Década de 1880).',
    hint: 'Lembre-se do porquê do nome "Clube do Cupim": roer silenciosamente, por dentro, as vigas da escravidão — enviando fugitivos ao Ceará!',
    dicaMacete: 'Abolicionismo PE = Joaquim Nabuco (Parlamento + "O Abolicionismo") + Clube do Cupim (José Mariano/João Ramos -> fugas em jangadas para o Ceará)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Sintetiza com perfeição as duas frentes complementares — Joaquim Nabuco e o Clube do Cupim — e a rota de fugas rumo ao Ceará livre.',
      B: 'Incorreta. Nabuco defendia a via parlamentar/reformista (não guerrilhas no Galiléia, que é dos anos 1950), e o Clube do Cupim libertava escravizados, nunca os capturava.',
      C: 'Incorreta. O Clube do Cupim era uma sociedade secreta recifense de ação direta, radicalmente oposta aos interesses escravistas.',
      D: 'Incorreta. Ambos lutaram pela abolição imediata e celebraram a promulgação da Lei Áurea em 1888.',
      E: 'Incorreta. O movimento teve enorme participação popular local, envolvendo jangadeiros, estudantes, jornalistas, tipógrafos e lideranças como Nabuco e José Mariano.'
    },
    porqueErrou: {
      1: 'Nabuco atuou pela via parlamentar/intelectual e o Clube do Cupim promovia fugas e alforrias — nunca a captura de escravizados.',
      2: 'O Clube do Cupim atuava clandestinamente no Recife para libertar escravizados, e não defendendo indenizações no Senado.',
      3: 'Tanto Nabuco quanto o Clube do Cupim combateram pela abolição imediata da escravidão.',
      4: 'O abolicionismo pernambucano teve intenso protagonismo local, desde o Parlamento até os jangadeiros e o Clube do Cupim.'
    }
  },
  {
    id: 'base35_200_hist_018',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Primeira República em Pernambuco • Oligarquias, "Rosismo" e Salvação de 1911',
    question:
      'Durante a Primeira República (1889–1930), a política pernambucana foi marcada pela hegemonia oligárquica conhecida como "rosismo" e pela violenta crise sucessória de 1911. Sobre esse período histórico estadual, assinale a alternativa correta:',
    options: [
      'A Primeira República em Pernambuco caracterizou-se pelo voto secreto eletrônico e pela ausência total de fraudes eleitorais ou controle coronelista no interior.',
      'A longa hegemonia do conselheiro Francisco de Assis Rosa e Silva ("rosismo"), alinhada à Política dos Governadores, foi quebrada em 1911 no bojo da "Política das Salvações" do presidente Hermes da Fonseca, quando a candidatura oposicionista do general Emídio Dantas Barreto triunfou após sangrentos confrontos de rua no Recife e forte mobilização popular urbana.',
      'Em 1911, o governador Miguel Arraes venceu as eleições diretas em Pernambuco com apoio do Partido Comunista e do Movimento de Cultura Popular.',
      'O "rosismo" recebeu esse nome em homenagem à Imperatriz Leopoldina e propunha a restauração imediata da monarquia parlamentarista em Pernambuco.',
      'O general Emídio Dantas Barreto governou Pernambuco como interventor nomeado por Getúlio Vargas durante o Estado Novo (1937–1945).'
    ],
    correctIndex: 1,
    explanation:
      'Entre o fim do século XIX e 1911, o político Francisco de Assis Rosa e Silva consolidou rígido domínio oligárquico em Pernambuco ("rosismo"). Na eleição estadual de 1911, no contexto da "Política das Salvações" promovida pelo governo federal de Hermes da Fonseca, a candidatura do general pernambucano Emídio Dantas Barreto — apoiada por massas urbanas e opositores locais — derrubou o rosismo após violentos tiroteios e barricadas no Recife.',
    fundamentacaoLegal: 'História Republicana de Pernambuco • Oligarquia Rosista e Campanha Salvacionista de 1911.',
    hint: 'Associe 1911 em Pernambuco ao embate entre a máquina oligárquica de Rosa e Silva e o "salvacionismo" do general Dantas Barreto.',
    dicaMacete: 'República Velha PE: "Rosismo" (Rosa e Silva) derrubado em 1911 pela "Salvação" do General Dantas Barreto!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Primeira República foi marcada pelo voto aberto ("voto de cabresto"), fraudes ("bico de pena") e domínio coronelista.',
      B: 'Correta. Descreve fielmente a hegemonia de Rosa e Silva ("rosismo") e sua queda diante da campanha salvacionista de Dantas Barreto em 1911.',
      C: 'Incorreta. Miguel Arraes foi eleito governador pela primeira vez apenas em 1962 (República Populista).',
      D: 'Incorreta. "Rosismo" deriva do sobrenome de Francisco de Assis Rosa e Silva, político republicano (inclusive vice-presidente da República entre 1898 e 1902).',
      E: 'Incorreta. O interventor de Vargas no Estado Novo em Pernambuco foi Agamenon Magalhães (1937–1945); Dantas Barreto governou entre 1911 e 1915.'
    },
    porqueErrou: {
      0: 'Na Primeira República vigorava o voto aberto, o coronelismo e as fraudes eleitorais sistemáticas.',
      2: 'Miguel Arraes e o MCP pertencem ao início da década de 1960, não a 1911.',
      3: '"Rosismo" refere-se à oligarquia republicana do Conselheiro Francisco de Assis Rosa e Silva.',
      4: 'Quem foi interventor no Estado Novo (1937–1945) foi Agamenon Magalhães; Dantas Barreto assumiu em 1911.'
    }
  },
  {
    id: 'base35_200_hist_019',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Cangaço no Sertão Pernambucano • Dinâmica Social e Forças Volantes',
    question:
      'Entre o final do século XIX e a década de 1930, o Sertão de Pernambuco — especialmente regiões como o Pajeú e o São Francisco — foi um dos epicentros do fenômeno histórico do Cangaço. Sobre suas raízes sociais e o seu enfrentamento pelas forças públicas estaduais, assinale a alternativa correta:',
    options: [
      'O cangaço pernambucano possuía um programa político marxista-leninista unificado, cujo objetivo declarado era implantar o socialismo agrário em todo o Nordeste.',
      'Os cangaceiros atuavam em total isolamento social, jamais mantendo acordos, trocas de favores ou proteção ("coito") junto a fazendeiros e coronéis locais.',
      'Virgulino Ferreira da Silva ("Lampião") nasceu na capital recifense e concentrou suas ações exclusivamente em assaltos marítimos no porto do Recife.',
      'Enraizado na concentração fundiária, nas secas periódicas, nas disputas familiares e na fragilidade do poder judiciário no sertão, o cangaço — marcado por nomes como Antônio Silvino e o serra-talhadense Virgulino Ferreira (Lampião) — manteve relações ambíguas com coronéis coiteiros e foi combatido pelas Forças Volantes da Polícia Militar de Pernambuco, com forte destaque para combatentes recrutados em Nazaré do Pico (os "nazarenos").',
      'O combate policial ao cangaço no Sertão pernambucano foi realizado exclusivamente por tropas da Marinha de Guerra, pois a Polícia Militar de Pernambuco foi dissolvida entre 1900 e 1938.'
    ],
    correctIndex: 3,
    explanation:
      'O cangaço expressava as contradições estruturais do sertão (latifúndio, mandonismo coronelista, secas e vingança de sangue), não sendo um movimento revolucionário ideológico, mas tampouco um crime descontextualizado. Lampião (nascido em Vila Bela, atual Serra Talhada-PE) e outros chefes alternavam confrontos e alianças com coiteiros, enfrentando as aguerridas Forças Volantes da PMPE — especialmente os famosos "nazarenos" de Nazaré do Pico (Floresta), a exemplo do coronel Manoel Neto.',
    fundamentacaoLegal: 'História do Sertão Pernambucano • Cangaço e Atuação das Forças Volantes da PMPE.',
    hint: 'Lembre-se da naturalidade pernambucana de Lampião (Vila Bela / Serra Talhada), dos "coiteiros" e dos "nazarenos" nas Volantes da PMPE.',
    dicaMacete: 'Lampião = Serra Talhada (Vila Bela, Pajeú-PE); combate pela PMPE = Forças Volantes (com destaque aos "nazarenos" de Nazaré do Pico)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O cangaço não tinha ideologia marxista nem projeto revolucionário de reforma agrária coletivista.',
      B: 'Incorreta. A sobrevivência dos bandos dependia fortemente da rede de "coiteiros" (fazendeiros, comerciantes e coronéis que forneciam abrigo, munição e informações).',
      C: 'Incorreta. Lampião nasceu em Vila Bela (hoje Serra Talhada, no Sertão do Pajeú) e atuava no interior sertanejo, jamais em pirataria marítima.',
      D: 'Correta. Explica com rigor historiográfico as causas sociais do cangaço, o papel dos coiteiros e o protagonismo das Forças Volantes da PMPE e dos "nazarenos".',
      E: 'Incorreta. A PMPE (então Força Pública) teve papel central no combate ao cangaço no sertão por meio das Volantes.'
    },
    porqueErrou: {
      0: 'O cangaço era um banditismo social ligado à estrutura coronelista e às vinganças familiares, não um movimento marxista.',
      1: 'Os cangaceiros mantinham complexas redes de apoio e abrigo com fazendeiros e coronéis ("coiteiros").',
      2: 'Lampião era sertanejo, nascido em Vila Bela (atual Serra Talhada-PE), e operava na caatinga.',
      4: 'A Força Pública / PMPE liderou o enfrentamento ao cangaço no sertão por meio de suas Forças Volantes.'
    }
  },
  {
    id: 'base35_200_hist_020',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Estado Novo em Pernambuco • Interventoria de Agamenon Magalhães (1937–1945)',
    question:
      'Nomeado por Getúlio Vargas após o golpe de novembro de 1937, o interventor federal Agamenon Magalhães governou Pernambuco durante todo o Estado Novo (1937–1945). Assinale a alternativa que retrata corretamente as marcas políticas, sociais e culturais de sua interventoria:',
    options: [
      'Aboliu a censura estatal à imprensa no Recife, legalizou o Partido Comunista e garantiu plena autonomia sindical fora da estrutura do Ministério do Trabalho.',
      'Inaugurou o Movimento de Cultura Popular (MCP) ao lado de Paulo Freire e financiou a organização das Ligas Camponesas na Zona da Mata.',
      'Combinou forte propaganda oficial (pelo jornal "Folha da Manhã") e dura repressão policial a opositores políticos e cultos afro-brasileiros (xangôs) com a criação da "Liga Social Contra o Mocambo" (1939), campanha higienista e autoritária que demoliu milhares de habitações populares nos alagados do Recife.',
      'Liderou uma insurreição armada estadual contra Getúlio Vargas em 1940, declarando Pernambuco neutro diante da Segunda Guerra Mundial.',
      'Rejeitou qualquer investimento em habitação ou controle trabalhista, limitando sua atuação à abertura de fronteiras agrícolas no Acre.'
    ],
    correctIndex: 2,
    explanation:
      'A interventoria de Agamenon Magalhães traduziu fielmente o projeto autoritário e modernizador do Estado Novo em Pernambuco: estruturou máquina de propaganda na "Folha da Manhã", intensificou a vigilância da DOPS sobre comunistas, integralistas e terreiros de xangô, e lançou em 1939 a célebre "Liga Social Contra o Mocambo", removendo populações pobres das áreas alagadas centrais sob retórica sanitária e disciplinadora.',
    fundamentacaoLegal: 'História Contemporânea de Pernambuco • Estado Novo e Liga Social Contra o Mocambo (1939).',
    hint: 'Lembre-se do binômio mais cobrado sobre Agamenon Magalhães no Estado Novo: repressão (DOPS / xangôs) + Liga Social Contra o Mocambo.',
    dicaMacete: 'Agamenon Magalhães (Estado Novo, 1937–45) = Folha da Manhã + Liga Social Contra o Mocambo + Repressão a dissidentes e xangôs!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O Estado Novo impôs censura rigorosa, fechou partidos políticos, perseguiu comunistas e atrelou os sindicatos ao Estado.',
      B: 'Incorreta. O MCP (1960) e as Ligas Camponesas (1955) são fenômenos posteriores, ligados a Miguel Arraes, Paulo Freire e Francisco Julião.',
      C: 'Correta. Descreve com fidelidade histórica a "Folha da Manhã", a perseguição política e religiosa aos xangôs e a "Liga Social Contra o Mocambo".',
      D: 'Incorreta. Agamenon Magalhães foi um dos aliados mais fiéis de Vargas, e o Recife sediou base estratégica dos Aliados (4ª Frota dos EUA) na 2ª Guerra.',
      E: 'Incorreta. A questão habitacional dos mocambos e o enquadramento trabalhista foram eixos centrais de sua gestão em Pernambuco.'
    },
    porqueErrou: {
      0: 'Durante o Estado Novo vigorou forte censura, fechamento partidário e tutela estatal sobre os sindicatos.',
      1: 'O MCP (1960) e as Ligas Camponesas (1955) surgiram bem depois da interventoria de Agamenon (1937–1945).',
      3: 'Agamenon Magalhães foi fiel aliado de Vargas, e Pernambuco teve papel estratégico ao lado dos Aliados na 2ª Guerra.',
      4: 'A campanha contra os mocambos no Recife foi justamente a marca urbanístico-social mais famosa da gestão Agamenon.'
    }
  },
  {
    id: 'base35_200_hist_021',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Lutas Sociais no Campo • Ligas Camponesas e Engenho Galiléia',
    question:
      'Na segunda metade da década de 1950, um conflito agrário iniciado no município de Vitória de Santo Antão projetou Pernambuco no centro do debate nacional e internacional sobre a reforma agrária. Sobre a gênese e o desenvolvimento das Ligas Camponesas, assinale a alternativa correta:',
    options: [
      'Nasceram em 1955 como partido político urbano fundado por grandes usineiros para exigir subsídios governamentais à exportação de açúcar refinado.',
      'Originadas em 1955 no Engenho Galiléia com a fundação da Sociedade Agrícola e Pecuária dos Plantadores de Pernambuco (SAPPP) por foreiros que buscavam auxílio mútuo e resistência contra o aumento do foro e do "cambão" (trabalho gratuito), ganharam projeção política sob assessoria jurídica do advogado e deputado Francisco Julião e conquistaram a desapropriação do engenho em 1959.',
      'Foram criadas pelo governo militar após o golpe de 1964 com o intuito de substituir os sindicatos rurais independentes na Zona da Mata.',
      'Tiveram sua primeira sede na Serra da Barriga durante o século XVII, sendo lideradas por Ganga Zumba e Zumbi contra os senhores holandeses.',
      'Defendiam exclusivamente a mecanização imediata das usinas e a substituição dos foreiros por arrendatários estrangeiros europeus.'
    ],
    correctIndex: 1,
    explanation:
      'Em 1955, foreiros do Engenho Galiléia (Vitória de Santo Antão) — entre eles José dos Prazeres e Zezé da Galiléia — fundaram a SAPPP, inicialmente para adquirir caixões funerários e amparar famílias contra o aumento do foro (aluguel da terra) e a imposição do cambão (dias de trabalho não remunerado ao proprietário). Ameaças de expulsão levaram os camponeses a procurar o advogado e deputado Francisco Julião, transformando a entidade na primeira Liga Camponesa e culminando na desapropriação do Engenho Galiléia pelo governador Cid Sampaio em dezembro de 1959.',
    fundamentacaoLegal: 'História Social de Pernambuco • Ligas Camponesas e Desapropriação do Engenho Galiléia (1955–1959).',
    hint: 'Associe Engenho Galiléia (Vitória de Santo Antão) -> SAPPP -> luta contra o foro e o cambão -> advogado Francisco Julião!',
    dicaMacete: 'Ligas Camponesas (1955) = Engenho Galiléia (Vitória de Santo Antão) + SAPPP + Fim do foro/cambão + Francisco Julião!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. As Ligas foram organizadas por camponeses pobres (foreiros), enfrentando justamente os proprietários rurais e usineiros.',
      B: 'Correta. Apresenta com precisão o Engenho Galiléia (1955), a SAPPP, o combate ao foro e ao cambão, o papel de Francisco Julião e a desapropriação em 1959.',
      C: 'Incorreta. O regime militar de 1964 reprimiu duramente as Ligas Camponesas, cassou Francisco Julião e dissolveu o movimento.',
      D: 'Incorreta. Confunde as Ligas Camponesas (século XX) com o Quilombo dos Palmares (século XVII).',
      E: 'Incorreta. A bandeira central das Ligas era a permanência dos camponeses na terra e a reforma agrária ("na lei ou na marra").'
    },
    porqueErrou: {
      0: 'As Ligas Camponesas eram movimentos de trabalhadores rurais foreiros, não associações de usineiros.',
      2: 'O golpe de 1964 desarticulou e reprimiu as Ligas Camponesas; elas nasceram em 1955.',
      3: 'Ganga Zumba e Zumbi lideraram o Quilombo dos Palmares no século XVII, não as Ligas Camponesas.',
      4: 'Os camponeses lutavam pelo direito à terra e pelo fim do foro e do cambão, não por sua substituição.'
    }
  },
  {
    id: 'base35_200_hist_022',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Educação e Cultura Política • Movimento de Cultura Popular (MCP) e Paulo Freire',
    question:
      'Criado no Recife em maio de 1960 durante a administração municipal de Miguel Arraes, o Movimento de Cultura Popular (MCP) tornou-se referência latino-americana em educação e arte voltadas às camadas populares. Sobre a atuação do MCP e sua relação com o educador Paulo Freire, assinale a alternativa correta:',
    options: [
      'O MCP restringia-se a cursos privados de línguas estrangeiras para a elite recifense, rejeitando manifestações folclóricas como o mamulengo, o maracatu e o cordel.',
      'Paulo Freire formulou no MCP um método rigidamente mecânico baseado apenas na memorização repetitiva de cartilhas importadas da Europa, sem relação com o cotidiano dos alunos.',
      'O movimento foi instituído durante a ditadura militar de 1964 como braço cultural da Censura Federal para fiscalizar peças teatrais em Olinda.',
      'Reunindo intelectuais e artistas como Germano Coelho, Paulo Freire, Abelardo da Hora, Ariano Suassuna e Hermilo Borba Filho, o MCP articulou praças de cultura, teatro popular e alfabetização crítica de adultos — servindo de laboratório para o método Paulo Freire, estruturado em círculos de cultura e "palavras geradoras" extraídas da vivência dos trabalhadores.',
      'A atuação do MCP concentrou-se na erradicação do analfabetismo exclusivamente entre oficiais superiores do Exército, proibindo a matrícula de operários e camponeses.'
    ],
    correctIndex: 3,
    explanation:
      'Fundado em 1960 na prefeitura de Miguel Arraes, o MCP congregou figuras notáveis da cultura pernambucana (Germano Coelho, Paulo Freire, Abelardo da Hora, Ariano Suassuna, Hermilo Borba Filho, Anita Paes Barreto). Promoveu praças de cultura, artes populares e alfabetização de jovens e adultos; foi nesse contexto que Paulo Freire gestou sua pedagogia emancipadora, baseada em círculos de cultura e "palavras geradoras" ligadas à realidade social do educando, posteriormente encerrada pelo golpe de 1964.',
    fundamentacaoLegal: 'História Cultural e Educacional de Pernambuco • Movimento de Cultura Popular (1960–1964).',
    hint: 'Associe MCP (1960, gestão Miguel Arraes no Recife) a Paulo Freire, círculos de cultura, palavras geradoras e valorização da arte popular.',
    dicaMacete: 'MCP (Recife, 1960) = Arraes + Paulo Freire + Suassuna + Abelardo da Hora -> Círculos de cultura & "palavras geradoras"!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O MCP valorizava intensamente a cultura popular nordestina (teatro de bonecos, música, artesanato, folclore) em espaços públicos.',
      B: 'Incorreta. Paulo Freire criticava justamente a "educação bancária" e cartilhas descontextualizadas, propondo o diálogo a partir da realidade vivida.',
      C: 'Incorreta. O golpe de 1964 extinguiu o MCP, destruiu materiais de ensino e perseguiu seus fundadores.',
      D: 'Correta. Identifica fielmente os criadores, as frentes artístico-educacionais do MCP e os pilares do método de Paulo Freire.',
      E: 'Incorreta. O público-alvo primordial do MCP eram trabalhadores urbanos, moradores de bairros populares e camponeses.'
    },
    porqueErrou: {
      0: 'O MCP tinha como marca a democratização cultural e a valorização das manifestações populares pernambucanas.',
      1: 'O método Paulo Freire rejeitava cartilhas mecânicas e baseava-se em "palavras geradoras" da realidade dos alunos.',
      2: 'O MCP foi criado em 1960 (governo democrático) e fechado pela ditadura instalada em 1964.',
      4: 'O MCP era voltado prioritariamente à alfabetização e formação crítica de trabalhadores populares.'
    }
  },
  {
    id: 'base35_200_hist_023',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Ditadura Civil-Militar em Pernambuco • Golpe de 1964, Miguel Arraes e Dom Hélder Câmara',
    question:
      'O golpe civil-militar de 1964 teve repercussão imediata e dramática em Pernambuco, onde as mobilizações sociais rurais e urbanas haviam alcançado grande visibilidade. Sobre os acontecimentos de abril de 1964 e a resistência democrática no estado, assinale a alternativa correta:',
    options: [
      'Em 1º de abril de 1964, o governador Miguel Arraes aderiu espontaneamente ao comando do IV Exército e permaneceu no Palácio do Campo das Princesas até 1970 como aliado do regime.',
      'Dom Hélder Câmara, nomeado arcebispo de Olinda e Recife em 1964, notabilizou-se pelo apoio irrestrito ao Ato Institucional nº 5 (AI-5) e pela defesa da censura aos jornais católicos.',
      'Cercado no Palácio do Campo das Princesas por tropas do IV Exército em 1º de abril de 1964, o governador constitucional Miguel Arraes recusou-se a renunciar, foi deposto e preso (sendo levado a Fernando de Noronha e depois exilado na Argélia); nos anos seguintes, o arcebispo de Olinda e Recife Dom Hélder Câmara tornou-se referência internacional na defesa dos direitos humanos e na denúncia das torturas, sofrendo dura censura e o assassinato de seu auxiliar Padre Antônio Henrique em 1969.',
      'A deposição do governo estadual em 1964 transcorreu sem qualquer protesto de rua ou violência letal no Recife, não havendo registro de estudantes feridos ou mortos.',
      'Após 1964, o arquipélago de Fernando de Noronha foi cedido aos Estados Unidos como colônia permanente, retornando a Pernambuco apenas no século XXI.'
    ],
    correctIndex: 2,
    explanation:
      'Em 1º de abril de 1964, tropas do IV Exército (sob o general Justino Alves Bastos) cercaram o Palácio do Campo das Princesas. Miguel Arraes negou-se a renunciar ao mandato conferido pelo voto popular, sendo deposto, preso (incluindo detenção em Fernando de Noronha) e posteriormente exilado na Argélia. Assumindo a Arquidiocese de Olinda e Recife em abril de 1964, Dom Hélder Câmara tornou-se voz mundial contra a miséria e as violações de direitos humanos da ditadura, enfrentando censura absoluta na imprensa e o brutal assassinato de seu assessor Padre Antônio Henrique Pereira Neto (1969).',
    fundamentacaoLegal: 'História Contemporânea de Pernambuco • Golpe de 1964 e Arquidiocese de Olinda e Recife.',
    hint: 'Lembre-se da postura de Miguel Arraes no Campo das Princesas ("não renuncio") e do papel profético de Dom Hélder Câmara pelos direitos humanos.',
    dicaMacete: '1964 em PE = Arraes deposto (preso em Noronha -> exílio na Argélia) + Dom Hélder Câmara (Direitos Humanos, censura e martírio do Pe. Antônio Henrique em 1969)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Miguel Arraes recusou-se a aderir ao golpe e a renunciar, sendo deposto, preso e exilado até a Anistia de 1979.',
      B: 'Incorreta. Dom Hélder Câmara foi um dos mais corajosos críticos da ditadura e do AI-5, sendo proibido pela censura de ter seu nome citado na imprensa brasileira.',
      C: 'Correta. Retrata com rigor a deposição e o exílio de Miguel Arraes e a atuação emblemática de Dom Hélder Câmara durante o regime militar.',
      D: 'Incorreta. No próprio dia 1º de abril de 1964, a repressão a manifestantes no centro do Recife vitimou fatalmente os estudantes Jonas José de Albuquerque Barros e Ivan Rocha Aguiar.',
      E: 'Incorreta. Fernando de Noronha permaneceu sob soberania brasileira (como Território Federal administrado pelos militares) até ser reincorporado a Pernambuco pela Constituição de 1988.'
    },
    porqueErrou: {
      0: 'Miguel Arraes opôs-se ao golpe, recusou-se a renunciar e foi deposto e preso em 1º de abril de 1964.',
      1: 'Dom Hélder Câmara combateu firmemente o autoritarismo e a tortura, sendo censurado pelo regime militar.',
      3: 'Houve protestos reprimidos a tiros no centro do Recife em 1º de abril de 1964, com a morte de dois estudantes.',
      4: 'Fernando de Noronha nunca foi cedido como colônia aos EUA; era Território Federal brasileiro reintegrado a PE em 1988.'
    }
  },
  {
    id: 'base35_200_hist_024',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Patrimônio Histórico-Cultural de Pernambuco • Frevo e Maracatu',
    question:
      'O Frevo e o Maracatu constituem expressões emblemáticas da formação histórico-cultural de Pernambuco, ambas reconhecidas como patrimônio cultural brasileiro (e o Frevo também como Patrimônio Cultural Imaterial da Humanidade pela UNESCO). Assinale a alternativa historicamente correta sobre suas origens e características:',
    options: [
      'O Frevo surgiu na década de 1990 nos estúdios de rock de Olinda, tendo como único instrumento tradicional o berimbau eletrônico.',
      'Não existe distinção histórica entre o Maracatu Nação e o Maracatu Rural, pois ambos surgiram exclusivamente nas fazendas de gado do Sertão do Araripe no século XX.',
      'O passo do Frevo foi criado em salões aristocráticos europeus do século XVII e trazido intacto ao Recife pela corte de Maurício de Nassau.',
      'O Maracatu Nação (Baque Virado) tem como figura central obrigatória o caboclo de lança da Zona da Mata, dispensando tambores alfaias e vínculos com tradições afro-religiosas.',
      'O Frevo formou-se no Recife no final do século XIX a partir da fusão de marchas, dobrados, polcas e maxixes executados por bandas militares rivais — acompanhados à frente por capoeiristas cujos golpes deram origem ao passo e à sombrinha —, enquanto o Maracatu desdobra-se historicamente no Maracatu Nação (Baque Virado, urbano, ligado às coroações de Reis do Congo e aos terreiros de xangô) e no Maracatu Rural (Baque Solto, da Zona da Mata Norte, marcado pelo caboclo de lança).'
    ],
    correctIndex: 4,
    explanation:
      'O Frevo (cujo nome deriva de "ferver", popularizado na imprensa recifense em 1907) nasceu no encontro das bandas militares rivais do Recife oitocentista com a destreza corporal dos capoeiristas que abriam caminho diante dos clubes carnavalescos. Já o Maracatu apresenta duas matrizes históricas distintas e riquíssimas em Pernambuco: o Maracatu Nação (ou Baque Virado), tradição urbana afro-pernambucana ligada às irmandades e coroações dos Reis do Congo e aos terreiros de xangô (com alfaias e boneca calunga), e o Maracatu Rural (ou Baque Solto), expressão dos trabalhadores canavieiros da Zona da Mata Norte simbolizada pelo caboclo de lança.',
    fundamentacaoLegal: 'História Cultural de Pernambuco • IPHAN e UNESCO (Frevo — 2012; Maracatus — 2014).',
    hint: 'Diferencie as duas vertentes do Maracatu (Nação/Baque Virado urbano vs Rural/Baque Solto da Mata Norte) e lembre da capoeira na origem do Frevo!',
    dicaMacete: 'Frevo = Bandas militares + Capoeiristas (fim séc. XIX); Maracatu Nação = Baque Virado (Reis do Congo/urbano) | Maracatu Rural = Baque Solto (Caboclo de Lança/Mata Norte)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O Frevo nasceu no final do século XIX no Recife (muito antes dos anos 1990) e caracteriza-se por orquestras de metais/sopros e percussão.',
      B: 'Incorreta. Há clara distinção histórica, musical e social entre o Maracatu Nação (urbano/Recife-Olinda) e o Maracatu Rural (Zona da Mata Norte).',
      C: 'Incorreta. O passo do Frevo nasceu popularmente nas ruas do Recife a partir da adaptação coreográfica dos golpes dos capoeiristas.',
      D: 'Incorreta. Inverte os traços: o caboclo de lança é o símbolo do Maracatu Rural (Baque Solto), enquanto o Maracatu Nação (Baque Virado) usa alfaias e vincula-se aos terreiros e Reis do Congo.',
      E: 'Correta. Sintetiza com rigor histórico-cultural a gênese do Frevo e a distinção entre Maracatu Nação (Baque Virado) e Maracatu Rural (Baque Solto).'
    },
    porqueErrou: {
      0: 'O Frevo surgiu no final do século XIX no Recife (o movimento dos anos 1990 é o Manguebeat).',
      1: 'Maracatu Nação (Baque Virado, urbano) e Maracatu Rural (Baque Solto, Mata Norte) possuem histórias e formações distintas.',
      2: 'O passo do Frevo desenvolveu-se no final do século XIX a partir dos movimentos dos capoeiristas recifenses, não na corte de Nassau.',
      3: 'O caboclo de lança pertence ao Maracatu Rural (Baque Solto); as alfaias e os vínculos afro-religiosos dos Reis do Congo caracterizam o Maracatu Nação.'
    }
  },
  {
    id: 'base35_200_hist_025',
    categoryId: 'historia_pe',
    bloco: 'bloco_1',
    materiaNome: 'História de Pernambuco',
    topicoEdital: 'Cultura Pernambucana • Literatura de Cordel e Movimento Manguebeat',
    question:
      'Da tradição impressa dos folhetos populares à vanguarda musical urbana da virada do século XX, Pernambuco consolidou expressões culturais de alcance universal. Sobre a Literatura de Cordel e o Movimento Manguebeat em Pernambuco, assinale a alternativa correta:',
    options: [
      'A Literatura de Cordel consolidou-se editorialmente em Pernambuco entre o fim do século XIX e o início do XX — tendo o Recife como grande polo gráfico de folhetos metrificados ilustrados em xilogravura, com pioneiros como Leandro Gomes de Barros —, enquanto o Manguebeat emergiu no Recife dos anos 1990, sintetizado no manifesto "Caranguejos com Cérebro" (Fred Zero Quatro) e na obra de Chico Science & Nação Zumbi, fundindo ritmos regionais (maracatu, coco, embolada) à música pop/rock sob a metáfora da "parabólica enfiada na lama".',
      'A Literatura de Cordel surgiu em Pernambuco apenas após a popularização da internet na década de 1990, sendo proibida sua impressão em folhetos de papel e o uso de xilogravuras.',
      'O Movimento Manguebeat rejeitava qualquer diálogo com a cultura popular nordestina, propondo extinguir o maracatu e o coco em favor de óperas clássicas europeias.',
      'O manifesto "Caranguejos com Cérebro" foi redigido por Joaquim Nabuco em 1883 para denunciar a destruição dos engenhos durante a Guerra dos Mascates.',
      'Leandro Gomes de Barros foi o principal baterista da banda Nação Zumbi nos anos 1990, responsável por substituir os versos metrificados por letras exclusivamente em língua inglesa.'
    ],
    correctIndex: 0,
    explanation:
      'Pernambuco — especialmente o Recife e cidades do Agreste/Sertão como Caruaru e o Pajeú — desempenhou papel central na consolidação da Literatura de Cordel (folhetos em versos rigorosamente metrificados e ilustrados por xilogravuras, com destaque pioneiro para o poeta paraibano radicado no Recife Leandro Gomes de Barros). Um século depois, no início dos anos 1990, o Manguebeat (Chico Science & Nação Zumbi, Fred Zero Quatro / Mundo Livre S/A) reergueu a cena cultural recifense ao conectar a tradição popular pernambucana à modernidade global ("uma parabólica enfiada na lama"), dialogando criticamente com o legado de Josué de Castro.',
    fundamentacaoLegal: 'História Cultural de Pernambuco • Literatura de Cordel (IPHAN 2018) e Movimento Manguebeat (Anos 1990).',
    hint: 'Una dois patrimônios pernambucanos: os folhetos em xilogravura do Recife (Leandro Gomes de Barros) e a "parabólica na lama" do Manguebeat!',
    dicaMacete: 'Cordel = Folhetos + Xilogravura + Leandro Gomes de Barros (polo gráfico no Recife) | Manguebeat (1990s) = "Caranguejos com Cérebro" + Chico Science + Maracatu + Rock!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Articula com precisão histórica o polo editorial do Cordel em Pernambuco (xilogravura, métrica, Leandro Gomes de Barros) e a proposta estético-social do Manguebeat nos anos 1990.',
      B: 'Incorreta. A Literatura de Cordel consolidou-se nos folhetos impressos entre fins do século XIX e início do século XX, tendo na xilogravura um de seus símbolos maiores.',
      C: 'Incorreta. O Manguebeat valorizou profundamente ritmos populares pernambucanos (como o maracatu, o coco e a embolada), fundindo-os ao rock, funk e hip-hop.',
      D: 'Incorreta. "Caranguejos com Cérebro" foi redigido por Fred Zero Quatro em 1992; Joaquim Nabuco publicou "O Abolicionismo" em 1883.',
      E: 'Incorreta. Leandro Gomes de Barros (1865–1918) foi o patriarca da Literatura de Cordel no Nordeste, jamais integrante da Nação Zumbi.'
    },
    porqueErrou: {
      1: 'O Cordel firmou-se em folhetos impressos com xilogravura entre o final do século XIX e o início do XX, muito antes da internet.',
      2: 'A essência do Manguebeat era justamente resgatar e fundir maracatu, coco e embolada com gêneros globais contemporâneos.',
      3: 'O manifesto "Caranguejos com Cérebro" é de 1992 (Fred Zero Quatro), ligado ao Manguebeat, não de Joaquim Nabuco.',
      4: 'Leandro Gomes de Barros foi pioneiro da Literatura de Cordel na virada do século XIX para o XX.'
    }
  }
];
