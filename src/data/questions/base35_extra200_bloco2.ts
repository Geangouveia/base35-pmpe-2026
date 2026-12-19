import type { QuizQuestion } from '../../types/game';

/**
 * CADERNO EXTRA BASE35 200 — BLOCO II (50 QUESTÕES INÉDITAS INSTITUTO AOCP • PMPE 2026 SOLDADO)
 * - 25 Questões de Raciocínio Lógico-Matemático (base35_extra200_rlm_001 a base35_extra200_rlm_025)
 * - 25 Questões de Noções de Informática (base35_extra200_info_001 a base35_extra200_info_025)
 * Autoria 100% individual, matemática e fórmulas conferidas passo a passo e zero repetição no acervo.
 */
export const BASE35_EXTRA200_BLOCO2: QuizQuestion[] = [
  // =========================================================================
  // RACIOCÍNIO LÓGICO-MATEMÁTICO (25 QUESTÕES)
  // =========================================================================
  {
    id: 'base35_extra200_rlm_001',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Tabela-Verdade • Bicondicional, Disjunção Exclusiva e Classificação (Contingência)',
    question:
      'Considere a proposição composta S: (P ↔ Q) ⊻ (P → ~Q), em que o símbolo ⊻ representa a disjunção exclusiva ("ou... ou..."). Construindo-se a tabela-verdade completa de S a partir das 4 combinações possíveis para P e Q, assinale a alternativa que apresenta corretamente a quantidade de linhas com valor lógico VERDADEIRO e a classificação de S.',
    options: [
      '4 linhas verdadeiras; trata-se de uma tautologia.',
      '2 linhas verdadeiras e 2 falsas; trata-se de uma contingência.',
      '3 linhas verdadeiras e 1 falsa; trata-se de uma contingência.',
      '1 linha verdadeira e 3 falsas; trata-se de uma contingência.',
      '0 linhas verdadeiras; trata-se de uma contradição.'
    ],
    correctIndex: 2,
    explanation:
      'Avaliando as 4 linhas de (P, Q): para (V, V), temos V ⊻ F = V; para (V, F), temos F ⊻ V = V; para (F, V), temos F ⊻ V = V; e para (F, F), temos V ⊻ V = F. Como a coluna final apresenta 3 valores Verdadeiros e 1 valor Falso (mistura de V e F), a fórmula S classifica-se como uma contingência.',
    fundamentacaoLegal: 'Lógica Proposicional Clássica • Tabela-Verdade dos Conectivos (↔, ⊻, →, ~) e Classificação de Fórmulas.',
    hint: 'Monte as 4 linhas (VV, VF, FV, FF) lembrando que a bicondicional (↔) é V para valores iguais e a disjunção exclusiva (⊻) é V para valores diferentes.',
    dicaMacete: '↔ gosta de IGUAIS (VV ou FF = V); ⊻ gosta de DIFERENTES (VF ou FV = V); → só é F em V → F (Vera Fischer)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Listar as 4 linhas de (P, Q) com ~Q: (1) P=V, Q=V (~Q=F); (2) P=V, Q=F (~Q=V); (3) P=F, Q=V (~Q=F); (4) P=F, Q=F (~Q=V).',
      '2º passo — Calcular (P ↔ Q) em cada linha: L1: V↔V = V; L2: V↔F = F; L3: F↔V = F; L4: F↔F = V.',
      '3º passo — Calcular (P → ~Q) em cada linha: L1: V→F = F; L2: V→V = V; L3: F→F = V; L4: F→V = V.',
      '4º passo — Aplicar a disjunção exclusiva (⊻), que é V apenas quando os dois lados têm valores OPOSTOS: L1: V⊻F = V; L2: F⊻V = V; L3: F⊻V = V; L4: V⊻V = F.',
      '5º passo — Contar e classificar: obtêm-se 3 linhas V e 1 linha F (apenas em P=F, Q=F). Como há mistura de V e F, S é uma CONTINGÊNCIA (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Na quarta linha (P=F, Q=F), ambos os parênteses resultam em V, tornando V ⊻ V = F; logo não é tautologia.',
      B: 'Incorreta. Ocorre quando o candidato erra (F → F), atribuindo F em vez de V à condicional com antecedente falso.',
      C: 'Correta. São exatamente 3 valores verdadeiros e 1 falso, caracterizando uma contingência.',
      D: 'Incorreta. Resulta de confundir disjunção exclusiva (⊻) com conjunção (∧) ou bicondicional (↔) na etapa final.',
      E: 'Incorreta. Para ser contradição, todas as 4 linhas precisariam ser falsas, o que não ocorre.'
    },
    porqueErrou: {
      0: 'Atenção à 4ª linha (P=F, Q=F): (F ↔ F) = V e (F → V) = V; na disjunção exclusiva, V ⊻ V resulta em FALSO!',
      1: 'Revise a 3ª linha (P=F, Q=V): na condicional, antecedente FALSO sempre torna a condicional VERDADEIRA (F → F = V), dando F ⊻ V = V.',
      3: 'Você provavelmente tratou ⊻ como ↔ (que daria V só na 4ª linha): lembre que ⊻ exige valores DIFERENTES para ser verdadeiro.',
      4: 'Há três linhas verdadeiras na coluna final (VV, VF e FV); logo a fórmula não é uma contradição.'
    }
  },
  {
    id: 'base35_extra200_rlm_002',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Equivalências Lógicas • Equivalência da Bicondicional',
    question:
      'Em uma norma interna da Secretaria de Defesa Social de Pernambuco, consta a regra: "O acesso ao módulo de inteligência é liberado se, e somente se, a credencial funcional estiver ativa." Assinale a alternativa que apresenta uma proposição logicamente EQUIVALENTE a essa norma.',
    options: [
      'O acesso ao módulo de inteligência é liberado e a credencial funcional está ativa, ou o acesso não é liberado e a credencial funcional não está ativa.',
      'Se o acesso ao módulo de inteligência é liberado, então a credencial funcional está ativa.',
      'Ou o acesso ao módulo de inteligência é liberado, ou a credencial funcional está ativa.',
      'O acesso ao módulo de inteligência é liberado e a credencial funcional não está ativa, ou o acesso não é liberado e a credencial funcional está ativa.',
      'Se o acesso ao módulo de inteligência é liberado, então a credencial funcional está ativa, ou se a credencial funcional está ativa, então o acesso é liberado.'
    ],
    correctIndex: 0,
    explanation:
      'A bicondicional P ↔ Q assume valor verdadeiro exatamente nos dois casos em que P e Q têm valores lógicos iguais: ambos verdadeiros (P ∧ Q) ou ambos falsos (~P ∧ ~Q). Portanto, P ↔ Q ≡ (P ∧ Q) ∨ (~P ∧ ~Q), reproduzido integralmente na alternativa A.',
    fundamentacaoLegal: 'Equivalências Lógicas da Bicondicional • P ↔ Q ≡ (P → Q) ∧ (Q → P) ≡ (P ∧ Q) ∨ (~P ∧ ~Q).',
    hint: 'Lembre-se das duas linhas em que P ↔ Q é Verdadeira: quando P e Q são AMBAS verdadeiras ou quando P e Q são AMBAS falsas.',
    dicaMacete: 'Bicondicional (P ↔ Q) = "ou os dois V, ou os dois F" → (P ∧ Q) ∨ (~P ∧ ~Q)! Cuidado: (P ∧ ~Q) ∨ (~P ∧ Q) é a NEGAÇÃO (⊻)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Simbolizar: P = "o acesso ao módulo de inteligência é liberado"; Q = "a credencial funcional está ativa". Norma original: P ↔ Q.',
      '2º passo — Analisar a tabela-verdade de P ↔ Q: (V,V)→V; (V,F)→F; (F,V)→F; (F,F)→V.',
      '3º passo — Expressar os casos verdadeiros como disjunção de conjunções: (P ∧ Q) ∨ (~P ∧ ~Q).',
      '4º passo — Conferir as tabelas: quando P=V, Q=V → V∨F = V; quando P=V, Q=F → F∨F = F; quando P=F, Q=V → F∨F = F; quando P=F, Q=F → F∨V = V. Identidade absoluta!',
      '5º passo — Traduzir para o português: "O acesso... é liberado e a credencial... está ativa, ou o acesso não é liberado e a credencial... não está ativa" (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. Expressa exatamente a forma normal disjuntiva equivalente à bicondicional: (P ∧ Q) ∨ (~P ∧ ~Q).',
      B: 'Incorreta. Traz apenas uma condicional unilateral (P → Q), que fica verdadeira quando P=F e Q=V, diferentemente de P ↔ Q.',
      C: 'Incorreta. Representa a disjunção exclusiva (P ⊻ Q), que é justamente a NEGAÇÃO da bicondicional, e não sua equivalência.',
      D: 'Incorreta. Representa (P ∧ ~Q) ∨ (~P ∧ Q), forma expandida de P ⊻ Q — ou seja, a negação da proposição original.',
      E: 'Incorreta. Substituiu o conectivo "e" por "ou" entre as duas condicionais: (P → Q) ∨ (Q → P) é uma tautologia, não equivalendo a P ↔ Q.'
    },
    porqueErrou: {
      1: 'Uma bicondicional (P ↔ Q) equivale à conjunção de DUAS condicionais — (P → Q) ∧ (Q → P) — e nunca a apenas uma delas.',
      2: '"Ou... ou..." (⊻) tem tabela-verdade exatamente oposta à de "se, e somente se" (↔): trata-se da negação, não da equivalência.',
      3: 'Você escolheu os casos em que P e Q têm valores OPOSTOS, o que corresponde à negação ~(P ↔ Q), e não à equivalência.',
      4: 'Pegadinha cirúrgica da AOCP: entre as duas condicionais da bicondicional deve haver "E" ((P→Q) ∧ (Q→P)), jamais "OU"!'
    }
  },
  {
    id: 'base35_extra200_rlm_003',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Equivalências Lógicas • Contrapositiva com Conjunção no Antecedente',
    question:
      'No protocolo de troca de turno de uma Companhia Independente da PMPE, vigora a seguinte orientação: "Se o turno noturno termina e a vistoria da viatura está concluída, então o sargento encerra o relatório de plantão." Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa orientação.',
    options: [
      'Se o sargento não encerra o relatório de plantão, então o turno noturno não termina e a vistoria da viatura não está concluída.',
      'Se o turno noturno não termina ou a vistoria da viatura não está concluída, então o sargento não encerra o relatório de plantão.',
      'Se o sargento encerra o relatório de plantão, então o turno noturno termina e a vistoria da viatura está concluída.',
      'O turno noturno termina e a vistoria da viatura está concluída, ou o sargento encerra o relatório de plantão.',
      'Se o sargento não encerra o relatório de plantão, então o turno noturno não termina ou a vistoria da viatura não está concluída.'
    ],
    correctIndex: 4,
    explanation:
      'A proposição tem forma (A ∧ B) → C. Pela equivalência contrapositiva, obtemos ~C → ~(A ∧ B). Aplicando a 1ª Lei de De Morgan ao consequente, ~(A ∧ B) transforma-se em (~A ∨ ~B), resultando em ~C → (~A ∨ ~B): "Se o sargento não encerra o relatório de plantão, então o turno noturno não termina ou a vistoria da viatura não está concluída."',
    fundamentacaoLegal: 'Equivalência Contrapositiva (X → Y ≡ ~Y → ~X) combinada à 1ª Lei de De Morgan (~(A ∧ B) ≡ ~A ∨ ~B).',
    hint: 'Faça a contrapositiva invertendo e negando os dois lados, mas NÃO esqueça de aplicar De Morgan ao negar o conectivo "e"!',
    dicaMacete: 'Contrapositiva com "E" no antecedente: cruza, nega tudo e TROCA o "E" por "OU"! (A ∧ B) → C ≡ ~C → (~A ∨ ~B).',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Definir as proposições simples: A = "o turno noturno termina"; B = "a vistoria da viatura está concluída"; C = "o sargento encerra o relatório de plantão".',
      '2º passo — Escrever a estrutura original: (A ∧ B) → C.',
      '3º passo — Aplicar a contrapositiva (X → Y ≡ ~Y → ~X): ~C → ~(A ∧ B).',
      '4º passo — Aplicar a 1ª Lei de De Morgan em ~(A ∧ B): nega A, nega B e troca ∧ por ∨, obtendo (~A ∨ ~B).',
      '5º passo — Unir o resultado final: ~C → (~A ∨ ~B), isto é, "Se o sargento não encerra o relatório de plantão, então o turno noturno não termina ou a vistoria da viatura não está concluída" (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Pegadinha clássica: inverteu e negou os termos, mas manteve o conectivo "e" em vez de trocá-lo por "ou" pela Lei de De Morgan.',
      B: 'Incorreta. Apenas negou ambos os lados sem inverter a ordem (inversa: ~(A∧B) → ~C), que não é equivalente à condicional original.',
      C: 'Incorreta. Apenas inverteu a ordem sem negar os lados (recíproca: C → (A∧B)), não mantendo equivalência lógica.',
      D: 'Incorreta. Na regra NEOU (X → Y ≡ ~X ∨ Y), seria necessário NEGAR o antecedente (obtendo ~A ∨ ~B ∨ C), e não mantê-lo afirmativo.',
      E: 'Correta. Aplica corretamente a contrapositiva associada à 1ª Lei de De Morgan: ~C → (~A ∨ ~B).'
    },
    porqueErrou: {
      0: 'Armadilha clássica da AOCP: ao negar (A ∧ B), a Lei de De Morgan obriga a trocar o conectivo "e" por "ou" (~A ∨ ~B)!',
      1: 'Negar os dois lados sem inverter a ordem forma a inversa (~X → ~Y), que NÃO equivale à proposição original.',
      2: 'Trocar os lados de lugar sem negá-los forma a recíproca (Y → X), que NÃO equivale à proposição original.',
      3: 'Para eliminar o "Se... então" usando "ou" (regra NEOU), é obrigatório negar a primeira parte antes do "ou".'
    }
  },
  {
    id: 'base35_extra200_rlm_004',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Negação de Proposições Compostas • Regra do MANÉ com Três Conectivos e De Morgan',
    question:
      'Considere a proposição composta registrada em uma ordem de serviço: "Se o efetivo está completo ou o reforço chegou a tempo, então a escolta parte no horário e o trajeto segue pelo itinerário principal." A negação lógica dessa proposição está corretamente expressa em:',
    options: [
      'O efetivo não está completo e o reforço não chegou a tempo, e a escolta não parte no horário ou o trajeto não segue pelo itinerário principal.',
      'O efetivo está completo ou o reforço chegou a tempo, e a escolta não parte no horário ou o trajeto não segue pelo itinerário principal.',
      'O efetivo está completo ou o reforço chegou a tempo, e a escolta não parte no horário e o trajeto não segue pelo itinerário principal.',
      'Se o efetivo não está completo e o reforço não chegou a tempo, então a escolta não parte no horário ou o trajeto não segue pelo itinerário principal.',
      'O efetivo está completo e o reforço chegou a tempo, ou a escolta não parte no horário e o trajeto não segue pelo itinerário principal.'
    ],
    correctIndex: 1,
    explanation:
      'A proposição tem conectivo principal condicional: (P ∨ Q) → (R ∧ S). Pela regra da negação da condicional (MANÉ — mantém a primeira E nega a segunda), obtém-se (P ∨ Q) ∧ ~(R ∧ S). Aplicando De Morgan à segunda parte, ~(R ∧ S) ≡ (~R ∨ ~S). Logo, a negação completa é (P ∨ Q) ∧ (~R ∨ ~S).',
    fundamentacaoLegal: 'Negação da Condicional (~(X → Y) ≡ X ∧ ~Y) e 1ª Lei de De Morgan (~(R ∧ S) ≡ ~R ∨ ~S).',
    hint: 'Identifique o conectivo principal ("Se... então"), mantenha o antecedente INTACTO, troque "Se... então" por "e", e aplique De Morgan no consequente!',
    dicaMacete: 'Negar (P ∨ Q) → (R ∧ S): MAntém (P ∨ Q) intacto, troca a seta por E (∧) e NEga (R ∧ S) virando (~R ∨ ~S)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Simbolizar: P = "efetivo está completo"; Q = "reforço chegou a tempo"; R = "escolta parte no horário"; S = "trajeto segue pelo itinerário principal".',
      '2º passo — Escrever a proposição original com seus 3 conectivos: (P ∨ Q) → (R ∧ S).',
      '3º passo — Negar o conectivo principal (condicional) via regra do MANÉ (~(X → Y) ≡ X ∧ ~Y): manter X = (P ∨ Q) intacto, inserir ∧ e negar Y = ~(R ∧ S).',
      '4º passo — Aplicar a 1ª Lei de De Morgan em ~(R ∧ S): nega R, nega S e troca ∧ por ∨ → (~R ∨ ~S).',
      '5º passo — Juntar tudo: (P ∨ Q) ∧ (~R ∨ ~S) — "O efetivo está completo ou o reforço chegou a tempo, e a escolta não parte no horário ou o trajeto não segue pelo itinerário principal" (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Negou o antecedente (P ∨ Q), violando a regra do MANÉ, que exige manter o antecedente exatamente como está.',
      B: 'Correta. Mantém (P ∨ Q), substitui a condicional por conjunção e nega (R ∧ S) corretamente como (~R ∨ ~S).',
      C: 'Incorreta. Manteve o conectivo "e" no consequente em vez de trocá-lo por "ou" ao negar (R ∧ S).',
      D: 'Incorreta. A negação de uma condicional nunca é outra condicional — deve eliminar o "Se... então" e usar "e".',
      E: 'Incorreta. Trocou todos os conectivos indevidamente, violando tanto a regra do MANÉ quanto a Lei de De Morgan.'
    },
    porqueErrou: {
      0: 'Na negação de X → Y, a primeira parte X é MANTIDA intacta (MA-NÉ); você não deve negar (P ∨ Q).',
      2: 'Você aplicou o MANÉ direitinho, mas esqueceu De Morgan na segunda parte: a negação de (R ∧ S) é (~R ∨ ~S), com "OU"!',
      3: 'Regra de ouro: a negação de um "Se... então" JAMAIS começa com "Se... então" — ela vira uma conjunção ("... e ...").',
      4: 'Não se trocam os conectivos do antecedente na regra do MANÉ; apenas o conectivo principal vira "e" e o consequente sofre De Morgan.'
    }
  },
  {
    id: 'base35_extra200_rlm_005',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Lógica de Predicados • Equivalências e Negação de Quantificadores ("Nenhum" e "Algum")',
    question:
      'Em um balanço do concurso de Soldado da PMPE, afirmou-se: "Nenhum candidato aprovado no exame médico foi eliminado na investigação social." Assinale a alternativa que apresenta, respectivamente, uma proposição logicamente EQUIVALENTE à afirmação dada e a NEGAÇÃO lógica da afirmação dada.',
    options: [
      '"Todo candidato aprovado no exame médico foi eliminado na investigação social" e "Algum candidato aprovado no exame médico não foi eliminado na investigação social."',
      '"Algum candidato aprovado no exame médico não foi eliminado na investigação social" e "Todo candidato aprovado no exame médico foi eliminado na investigação social."',
      '"Nenhum candidato reprovado no exame médico foi eliminado na investigação social" e "Algum candidato aprovado no exame médico não foi eliminado na investigação social."',
      '"Todo candidato aprovado no exame médico não foi eliminado na investigação social" e "Pelo menos um candidato aprovado no exame médico foi eliminado na investigação social."',
      '"Todo candidato eliminado na investigação social foi aprovado no exame médico" e "Existe candidato aprovado no exame médico que não foi eliminado na investigação social."'
    ],
    correctIndex: 3,
    explanation:
      'A proposição categórica universal negativa "Nenhum A é B" equivale logicamente a "Todo A não é B" (bem como a "Nenhum B é A"). Já sua negação lógica é a particular afirmativa "Algum A é B" (ou "Pelo menos um A é B" / "Existe A que é B"). Assim, a alternativa D traz corretamente ambos os enunciados pedidos.',
    fundamentacaoLegal: 'Lógica de Primeira Ordem • Quadrado das Oposições e Negação de Quantificadores Universais Negativos.',
    hint: 'Lembre-se do Quadrado das Oposições: "Nenhum A é B" equivale a "Todo A não é B" e é negado por "Algum A é B" (nunca por "Todo A é B"!).',
    dicaMacete: 'NENHUM A é B ≡ TODO A NÃO é B! E para NEGAR "Nenhum", basta achar UM contraexemplo: "Pelo menos um / Algum A É B"!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Definir os predicados: A(x) = "x é candidato aprovado no exame médico"; B(x) = "x foi eliminado na investigação social".',
      '2º passo — Formalizar a proposição original ("Nenhum A é B"): ∀x [A(x) → ~B(x)], isto é, para todo x, se x é A, então x NÃO é B.',
      '3º passo — Ler diretamente a equivalência dessa fórmula: "Todo candidato aprovado no exame médico NÃO foi eliminado na investigação social."',
      '4º passo — Negar formalmente ∀x [A(x) → ~B(x)]: ~∀x [A(x) → ~B(x)] ≡ ∃x ~[A(x) → ~B(x)] ≡ ∃x [A(x) ∧ B(x)].',
      '5º passo — Traduzir a negação ∃x [A(x) ∧ B(x)]: "Pelo menos um (ou algum) candidato aprovado no exame médico foi eliminado na investigação social" (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. "Todo A é B" é contrária (não equivalente) a "Nenhum A é B", e "Algum A não é B" é a negação de "Todo A é B", não de "Nenhum A é B".',
      B: 'Incorreta. A negação de "Nenhum A é B" jamais é "Todo A é B" (basta um único caso para derrubar "Nenhum", não todos).',
      C: 'Incorreta. Altera o sujeito para "reprovado" na primeira frase e usa negação indevida ("algum não") na segunda.',
      D: 'Correta. "Todo A não é B" equivale a "Nenhum A é B", e "Pelo menos um A é B" é sua negação exata.',
      E: 'Incorreta. Ambas as proposições invertem o valor lógico do predicado B.'
    },
    porqueErrou: {
      0: 'Dizer "Todo A é B" afirma o oposto extremo de "Nenhum A é B"; para ser equivalente, o verbo precisa manter o "não" ("Todo A não é B").',
      1: 'Erro clássico de prova: a negação de "Nenhum" NÃO é "Todo"! Para provar que "Nenhum" é falso, basta existir PELO MENOS UM caso.',
      2: 'Além de trocar "aprovado" por "reprovado", a negação de "Nenhum A é B" é afirmativa ("Algum A É B"), não "Algum A não é B".',
      4: '"Nenhum A é B" diz que os conjuntos A e B são disjuntos; logo nenhum B é A — nunca "Todo B é A".'
    }
  },
  {
    id: 'base35_extra200_rlm_006',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Lógica de Argumentação • Validade, Dilema Construtivo e Modus Ponens',
    question:
      'No planejamento operacional do São João de Caruaru, o comando da PMPE adota como rigorosamente verdadeiras as quatro premissas a seguir:\nP1: Se chove forte no Pátio de Eventos, então o policiamento redireciona o fluxo para o acesso norte.\nP2: Se a lotação supera 60 mil pessoas, então a central aciona o segundo pelotão de choque.\nP3: Chove forte no Pátio de Eventos ou a lotação supera 60 mil pessoas.\nP4: Se o policiamento redireciona o fluxo para o acesso norte ou a central aciona o segundo pelotão de choque, então o posto de comando emite alerta amarelo.\nA partir exclusivamente dessas premissas, conclui-se com absoluta certeza lógica que:',
    options: [
      'o posto de comando emite alerta amarelo.',
      'chove forte no Pátio de Eventos e a lotação supera 60 mil pessoas.',
      'o policiamento redireciona o fluxo para o acesso norte.',
      'a central aciona o segundo pelotão de choque.',
      'não chove forte no Pátio de Eventos, mas a lotação supera 60 mil pessoas.'
    ],
    correctIndex: 0,
    explanation:
      'Aplicando o Dilema Construtivo às premissas P1 (C → N), P2 (L → S) e P3 (C ∨ L), deduz-se necessariamente a disjunção dos consequentes (N ∨ S). Em seguida, aplicando Modus Ponens com P4 ((N ∨ S) → A) e o resultado (N ∨ S), conclui-se validamente A ("o posto de comando emite alerta amarelo"). Nenhuma das causas ou medidas isoladas (C, L, N ou S) pode ser garantida sozinha.',
    fundamentacaoLegal: 'Lógica de Argumentação Dedutiva • Regras de Inferência (Dilema Construtivo e Modus Ponens).',
    hint: 'Como P3 garante que pelo menos UM dos antecedentes de P1 e P2 ocorre, pelo menos UM dos consequentes também ocorre — agora ligue isso à P4!',
    dicaMacete: 'Dilema Construtivo: (C→N), (L→S) e (C∨L) garantem (N∨S)! Depois, Modus Ponens em (N∨S)→A garante A com 100% de certeza!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Simbolizar as premissas: P1: C → N; P2: L → S; P3: C ∨ L; P4: (N ∨ S) → A.',
      '2º passo — Aplicar o Dilema Construtivo em P1, P2 e P3: como (C ∨ L) é V, há dois cenários possíveis: ou C é V (o que por P1 força N = V), ou L é V (o que por P2 força S = V).',
      '3º passo — Em ambos os cenários, pelo menos uma entre N e S é verdadeira; logo, (N ∨ S) = V com certeza lógica.',
      '4º passo — Aplicar Modus Ponens em P4: tendo (N ∨ S) → A = V e (N ∨ S) = V, conclui-se obrigatoriamente que A = V ("o posto de comando emite alerta amarelo").',
      '5º passo — Descartar conclusões inválidas: C=V, L=F, N=V, S=F, A=V satisfaz todas as premissas (refutando B, D e E); e C=F, L=V, N=F, S=V, A=V também satisfaz todas (refutando C). Única conclusão necessária: alternativa A.'
    ],
    analiseAlternativas: {
      A: 'Correta. Decorre necessariamente da combinação das regras válidas do Dilema Construtivo e do Modus Ponens.',
      B: 'Incorreta. P3 traz uma disjunção inclusiva ("ou"), bastando que uma das duas ocorrências aconteça; não se pode garantir ambas simultaneamente.',
      C: 'Incorreta. Pode não chover (C=F) e a lotação superar 60 mil (L=V), caso em que não há garantia de redirecionamento ao acesso norte (N pode ser F).',
      D: 'Incorreta. Pode chover forte (C=V) sem lotação acima de 60 mil (L=F), caso em que não há obrigação de acionar o segundo pelotão de choque (S pode ser F).',
      E: 'Incorreta. Não há nenhuma premissa afirmando que não chove forte no Pátio de Eventos.'
    },
    porqueErrou: {
      1: 'O conectivo "ou" em P3 garante que PELO MENOS UM dos fatos ocorre, mas não obriga que os dois ocorram ao mesmo tempo.',
      2: 'Não sabemos se foi a chuva ou a lotação que ocorreu: se apenas a lotação ocorreu, o fluxo norte não precisa ser acionado.',
      3: 'Se apenas a chuva ocorreu (sem lotação > 60 mil), o segundo pelotão de choque não precisa ser acionado.',
      4: 'Nenhuma premissa nega a chuva forte; assumir ~C é uma suposição sem base dedutiva.'
    }
  },
  {
    id: 'base35_extra200_rlm_007',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Lógica Dedutiva • Problemas de Verdades e Mentiras',
    question:
      'Quatro suspeitos — Arthur, Bernardo, Caio e Davi — foram conduzidos à delegacia de plantão em Petrolina após o furto de uma motocicleta, sabendo-se que EXATAMENTE UM deles é o autor do crime. No interrogatório, cada suspeito fez uma única declaração:\n• Arthur: "O autor foi Bernardo."\n• Bernardo: "O autor foi Davi."\n• Caio: "Eu não fui o autor."\n• Davi: "Bernardo está mentindo."\nSabendo-se que EXATAMENTE UM dos quatro suspeitos disse a VERDADE e os outros três mentiram, conclui-se que o autor do furto e quem falou a verdade são, respectivamente:',
    options: [
      'Arthur e Caio.',
      'Bernardo e Arthur.',
      'Davi e Bernardo.',
      'Caio e Davi.',
      'Caio e Caio.'
    ],
    correctIndex: 3,
    explanation:
      'Observe que Bernardo ("O autor foi Davi") e Davi ("Bernardo está mentindo") fazem declarações contraditórias: exatamente um deles diz a verdade e o outro mente. Como há APENAS UM falante verdadeiro entre os quatro, tanto Arthur quanto Caio devem necessariamente estar MENTINDO! Se Caio mente ao dizer "Eu não fui o autor", então Caio é o autor do furto. Sendo Caio o autor, Bernardo mente ao acusar Davi e, portanto, Davi diz a verdade.',
    fundamentacaoLegal: 'Raciocínio Lógico Dedutivo • Princípio da Contradição e do Terceiro Excluído em Problemas de Verdades e Mentiras.',
    hint: 'Procure um par de declarações diretamente contraditórias (Bernardo e Davi): a única verdade está obrigatoriamente nesse par, logo todos os outros mentem!',
    dicaMacete: 'Achou CONTRADIÇÃO entre 2 pessoas e só existe 1 VERDADE? Então TODOS os outros mentem! Se Caio mente dizendo "não fui eu", Caio é o culpado!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar contradição direta: Bernardo afirma "O autor foi Davi" e Davi afirma "Bernardo está mentindo". Pelo princípio do terceiro excluído e não contradição, exatamente 1 deles diz a verdade e o outro mente.',
      '2º passo — Usar a restrição de apenas 1 verdade: como essa única verdade pertence à dupla {Bernardo, Davi}, os demais (Arthur e Caio) obrigatoriamente MENTIRAM.',
      '3º passo — Extrair o autor da mentira de Caio: Caio disse "Eu não fui o autor" (FALSO) ⇒ logo, CAIO É O AUTOR do furto.',
      '4º passo — Confirmar quem disse a verdade com Caio = autor: Arthur ("foi Bernardo") = F; Bernardo ("foi Davi") = F; Caio ("não fui eu") = F; Davi ("Bernardo mentiu") = V.',
      '5º passo — Prova real: exatamente 1 verdade (Davi) e 3 mentiras (Arthur, Bernardo e Caio), com único autor (Caio) ✓ (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Se Arthur fosse o autor, tanto Caio quanto Davi estariam dizendo a verdade (2 verdades, violando a regra de apenas 1).',
      B: 'Incorreta. Se Bernardo fosse o autor, Arthur, Caio e Davi falariam a verdade (3 verdades).',
      C: 'Incorreta. Se Davi fosse o autor, tanto Bernardo quanto Caio falariam a verdade (2 verdades).',
      D: 'Correta. Apenas com Caio sendo o autor obtém-se exatamente uma declaração verdadeira (a de Davi).',
      E: 'Incorreta. Se Caio é o autor, sua declaração "Eu não fui o autor" é falsa, não podendo ser ele quem falou a verdade.'
    },
    porqueErrou: {
      0: 'Teste a hipótese Arthur = autor: Caio ("não fui eu") seria V e Davi ("Bernardo mentiu") também seria V — duas verdades!',
      1: 'Se Bernardo fosse o autor, Arthur, Caio e Davi diriam todos a verdade (3 verdades em vez de 1).',
      2: 'Se Davi fosse o autor, Bernardo acertaria (V) e Caio também falaria a verdade ("não fui eu" = V), gerando 2 verdades.',
      4: 'Se Caio é o autor, então ao dizer "Eu não fui o autor" ele mentiu! Quem falou a única verdade foi Davi.'
    }
  },
  {
    id: 'base35_extra200_rlm_008',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Orientação Espacial • Pontos Cardeais, Deslocamento Ortogonal e Teorema de Pitágoras',
    question:
      'Durante uma patrulha a pé em área plana, uma dupla de soldados parte de sua base operacional e executa o seguinte percurso sequencial em ângulos retos:\n1º) caminha 500 metros na direção Norte;\n2º) gira 90° à direita e caminha 900 metros;\n3º) gira 90° à direita e caminha 100 metros;\n4º) gira 90° à direita e caminha 600 metros.\nAo encerrar o quarto deslocamento, qual é a distância em linha reta da dupla até a base operacional e em qual direção (quadrante) a dupla se encontra em relação à base?',
    options: [
      '700 metros, a Noroeste da base.',
      '500 metros, a Nordeste da base.',
      '500 metros, a Sudeste da base.',
      '600 metros, a Nordeste da base.',
      '400 metros, a Sudoeste da base.'
    ],
    correctIndex: 1,
    explanation:
      'Partindo da origem (0, 0): 500 m ao Norte leva a (0, 500); giro de 90° à direita (Leste) por 900 m leva a (900, 500); novo giro de 90° à direita (Sul) por 100 m leva a (900, 400); novo giro de 90° à direita (Oeste) por 600 m leva a (300, 400). A posição final está 300 m a Leste e 400 m ao Norte (Nordeste da base), e a distância em linha reta é √(300² + 400²) = √250.000 = 500 metros.',
    fundamentacaoLegal: 'Geometria Plana e Orientação Espacial • Sistema Cartesiano Ortogonal, Rosa dos Ventos e Teorema de Pitágoras.',
    hint: 'Acompanhe cada giro de 90° à direita no sentido horário (Norte → Leste → Sul → Oeste), calcule o saldo Norte/Sul e Leste/Oeste e aplique o triângulo pitagórico 3-4-5!',
    dicaMacete: 'Giro de 90° à DIREITA segue o relógio: N → L → S → O! Saldo: 300 L e 400 N ⇒ triângulo 3-4-5 multiplicado por 100 = 500 m a Nordeste!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Fixar a base na origem (0, 0) com eixo x = Leste (+)/Oeste (-) e eixo y = Norte (+)/Sul (-).',
      '2º passo — 1º trecho (Norte, 500 m): vai para (0, +500), voltado para o Norte.',
      '3º passo — 2º trecho (90° à direita = Leste, 900 m): vai para (+900, +500), voltado para o Leste.',
      '4º passo — 3º trecho (90° à direita = Sul, 100 m): vai para (+900, +400), voltado para o Sul.',
      '5º passo — 4º trecho (90° à direita = Oeste, 600 m): vai para (900 - 600, 400) = (+300, +400), isto é, 300 m a Leste e 400 m ao Norte (NORDESTE da base).',
      '6º passo — Calcular distância em linha reta por Pitágoras: d = √(300² + 400²) = √(90.000 + 160.000) = √250.000 = 500 metros (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 700 m equivale à soma dos catetos (300 + 400) em vez da hipotenusa, e o saldo horizontal é positivo (Leste), não Oeste.',
      B: 'Correta. Saldo final (+300 Leste, +400 Norte) posiciona a dupla a Nordeste da base, a √(300² + 400²) = 500 m de distância.',
      C: 'Incorreta. A distância está correta (500 m), mas o saldo vertical é +400 m ao Norte (não ao Sul).',
      D: 'Incorreta. Aplica mal o cálculo da hipotenusa do triângulo retângulo de catetos 300 m e 400 m.',
      E: 'Incorreta. Confunde a distância com apenas um dos catetos (400 m) e inverte o quadrante (Sudoeste seria a direção de retorno à base, não a posição em relação à base).'
    },
    porqueErrou: {
      0: 'Distância em linha reta usa Pitágoras (√(300² + 400²) = 500), e não a soma 300 + 400 = 700; além disso, 900 L - 600 O = 300 L (Nordeste).',
      2: 'A dupla andou 500 m ao Norte e voltou apenas 100 m ao Sul, permanecendo 400 m ao Norte da base (Nordeste, não Sudeste).',
      3: 'Os catetos são 300 m e 400 m; pelo famoso triângulo 3-4-5, a hipotenusa vale exatamente 500 m.',
      4: 'Cuidado com a pergunta: a dupla ESTÁ a Nordeste da base (Sudoeste seria o rumo para voltar à base), e a distância é 500 m.'
    }
  },
  {
    id: 'base35_extra200_rlm_009',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Aritmética Modular e Calendários • Dias da Semana e Ano Bissexto',
    question:
      'Um curso de especialização tática da Academia de Polícia Militar de Pernambuco terá início em uma quinta-feira, dia 10 de fevereiro de 2028 (ano bissexto). Sabendo-se que a cerimônia de encerramento ocorrerá exatamente 100 dias corridos após a data de início, em qual dia da semana e em qual data se realizará o encerramento?',
    options: [
      'Sexta-feira, 20 de maio de 2028.',
      'Sábado, 21 de maio de 2028.',
      'Domingo, 20 de maio de 2028.',
      'Sábado, 19 de maio de 2028.',
      'Sábado, 20 de maio de 2028.'
    ],
    correctIndex: 4,
    explanation:
      'Para o dia da semana, dividimos 100 por 7: 100 = 14 × 7 + 2, logo avançamos 2 dias a partir de quinta-feira, chegando ao sábado. Para a data do calendário, como 2028 é bissexto, fevereiro possui 29 dias: restam 29 - 10 = 19 dias em fevereiro; descontam-se 31 dias de março (sobram 50 dias) e 30 dias de abril (sobram 20 dias), caindo exatamente em 20 de maio de 2028.',
    fundamentacaoLegal: 'Aritmética Modular (Módulo 7) e Regras do Calendário Gregoriano (Anos Bissextos).',
    hint: 'Divida 100 por 7 para achar o resto dos dias da semana; depois subtraia os dias restantes de fevereiro (lembrando que 2028 é BISSEXTO = 29 dias!), março (31) e abril (30).',
    dicaMacete: 'Ano bissexto = fevereiro tem 29 dias! 100 ÷ 7 deixa resto 2 (quinta + 2 = sábado). Datas: 19 (fev) + 31 (mar) + 30 (abr) = 80; faltam 20 dias → 20 de maio!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Determinar o dia da semana usando resto da divisão por 7: 100 ÷ 7 = 14 semanas completas e resto 2 (pois 14 × 7 = 98).',
      '2º passo — Avançar 2 dias a partir de quinta-feira: quinta + 1 = sexta; quinta + 2 = SÁBADO.',
      '3º passo — Contar os dias restantes em fevereiro de 2028 (como 2028 é múltiplo de 4 e bissexto, tem 29 dias): 29 - 10 = 19 dias (chega-se a 29/02; restam 100 - 19 = 81 dias).',
      '4º passo — Avançar março (31 dias): 81 - 31 = 50 dias restantes (chega-se a 31/03).',
      '5º passo — Avançar abril (30 dias): 50 - 30 = 20 dias restantes (chega-se a 30/04).',
      '6º passo — Contar os últimos 20 dias em maio: chega-se exatamente a Sábado, 20 de maio de 2028 (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Acerta a data (20/05/2028), mas erra o resto de 100 ÷ 7 (avança apenas 1 dia em vez de 2).',
      B: 'Incorreta. Pegadinha clássica de esquecer que 2028 é ano bissexto (contando fevereiro com 28 dias em vez de 29, o que deslocaria a data para 21 de maio).',
      C: 'Incorreta. Acerta a data, mas avança 3 dias da semana em vez de 2.',
      D: 'Incorreta. Erra a contagem dos dias de março/abril (março tem 31 e abril tem 30).',
      E: 'Correta. 100 ≡ 2 (mod 7) dá sábado, e 19 + 31 + 30 + 20 = 100 dias leva exatamente a 20 de maio de 2028.'
    },
    porqueErrou: {
      0: 'Confira o resto da divisão: 100 = 14 × 7 + 2. Avançando 2 dias de quinta-feira: sexta (1), sábado (2)!',
      1: 'Você caiu na armadilha do ano bissexto! 2028 é bissexto, portanto fevereiro tem 29 dias (sobram 19 dias após 10/02, e não 18).',
      2: '14 × 7 = 98; sobram apenas 2 dias (quinta + 2 = sábado, não domingo).',
      3: 'Some os dias de cada mês: 19 (restante de fev/29) + 31 (março) + 30 (abril) = 80; faltam exatamente 20 dias em maio.'
    }
  },
  {
    id: 'base35_extra200_rlm_010',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Sequências Numéricas • Progressão Aritmética (Termo Geral e Soma dos Termos)',
    question:
      'Preparando-se para o Teste de Aptidão Física (TAF) do concurso de Soldado da PMPE, um candidato montou uma planilha de corrida de 12 semanas em progressão aritmética: na 1ª semana correu 14 km no total e, a cada semana seguinte, aumentou a quilometragem semanal em exatamente 3 km (14 km, 17 km, 20 km, ...). Ao cumprir integralmente o plano, qual será a distância corrida na 12ª semana e a distância TOTAL acumulada ao longo das 12 semanas, respectivamente?',
    options: [
      '47 km e 352 km.',
      '50 km e 384 km.',
      '47 km e 366 km.',
      '44 km e 348 km.',
      '50 km e 366 km.'
    ],
    correctIndex: 2,
    explanation:
      'Temos uma PA com primeiro termo a1 = 14, razão r = 3 e número de termos n = 12. Pelo termo geral: a12 = a1 + (12 - 1) × r = 14 + 11 × 3 = 14 + 33 = 47 km. Pela fórmula da soma dos termos: S12 = (a1 + a12) × 12 / 2 = (14 + 47) × 6 = 61 × 6 = 366 km.',
    fundamentacaoLegal: 'Sequências e Séries • Progressão Aritmética: an = a1 + (n - 1)·r e Sn = (a1 + an)·n / 2.',
    hint: 'Atenção ao termo geral da PA: na 12ª semana somam-se 11 razões (n - 1), e não 12 razões! Depois aplique a soma de Gauss.',
    dicaMacete: 'Na PA, o 12º termo pula 11 degraus: a12 = a1 + 11r! Soma = (Primeiro + Último) × Metade da quantidade!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar os parâmetros da PA: a1 = 14 km, razão r = 3 km e n = 12 semanas.',
      '2º passo — Calcular o 12º termo: a12 = a1 + (n - 1) × r = 14 + 11 × 3 = 14 + 33 = 47 km.',
      '3º passo — Aplicar a fórmula da soma dos 12 primeiros termos: S12 = (a1 + a12) × n / 2.',
      '4º passo — Substituir os valores: S12 = (14 + 47) × 12 / 2 = 61 × 6 = 366 km.',
      '5º passo — Conferência: média semanal = (14 + 47)/2 = 30,5 km; 30,5 × 12 = 366 km ✓ (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Acerta a12 = 47 km, mas erra a multiplicação na fórmula da soma.',
      B: 'Incorreta. Erro clássico de calcular a12 = 14 + 12 × 3 = 50 (usando n em vez de n - 1), propagando o erro para a soma.',
      C: 'Correta. a12 = 47 km e S12 = 366 km.',
      D: 'Incorreta. Calcula o 11º termo (44 km) em vez do 12º termo.',
      E: 'Incorreta. Acerta o valor 366 km, mas erra o 12º termo ao somar uma razão a mais (50 km).'
    },
    porqueErrou: {
      0: 'Refaça a soma com calma: (14 + 47) = 61; 61 × 6 = 366 km (não 352 km).',
      1: 'Pegadinha clássica: da 1ª até a 12ª semana existem 11 intervalos (12 - 1), não 12! Por isso a12 = 14 + 11×3 = 47 km.',
      3: '44 km é a distância da 11ª semana (14 + 10×3); na 12ª semana chega-se a 47 km.',
      4: 'O 12º termo é 14 + 11 × 3 = 47 km (e não 50 km).'
    }
  },
  {
    id: 'base35_extra200_rlm_011',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Sequências Numéricas • Progressão Geométrica (Soma Finita de PG)',
    question:
      'Em um simulado de mobilização de emergência no Comando de Operações da PMPE, o oficial de serviço envia um alerta inicial para 3 comandantes de companhia (1ª rodada: 3 novos avisados). A cada rodada subsequente de 5 minutos, cada militar recém-avisado repassa o alerta a exatamente 2 novos policiais que ainda não haviam recebido a mensagem (2ª rodada: 6 novos avisados; 3ª rodada: 12 novos avisados, e assim por diante). Sem contar o oficial emissor inicial, quantos policiais terão recebido o alerta AO TODO ao final da 6ª rodada?',
    options: [
      '96 policiais.',
      '189 policiais.',
      '192 policiais.',
      '190 policiais.',
      '93 policiais.'
    ],
    correctIndex: 1,
    explanation:
      'A quantidade de novos policiais avisados em cada rodada forma uma Progressão Geométrica de primeiro termo a1 = 3, razão q = 2 e n = 6 rodadas: (3, 6, 12, 24, 48, 96). A soma total acumulada ao final da 6ª rodada é S6 = a1 · (q^6 - 1) / (q - 1) = 3 · (64 - 1) / 1 = 3 · 63 = 189 policiais.',
    fundamentacaoLegal: 'Sequências e Séries • Progressão Geométrica Finita: Sn = a1 · (q^n - 1) / (q - 1).',
    hint: 'Atenção: o enunciado pergunta quantos receberam o alerta AO TODO (soma acumulada das 6 rodadas), e não apenas na 6ª rodada!',
    dicaMacete: 'PG com razão 2: basta listar ou usar S6 = a1 × (2^6 - 1) = 3 × 63 = 189! Cuidado para não parar no termo a6 (96)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar a PG dos novos avisados por rodada: a1 = 3, razão q = 2, número de rodadas n = 6.',
      '2º passo — Listar os 6 termos: R1 = 3; R2 = 6; R3 = 12; R4 = 24; R5 = 48; R6 = 96.',
      '3º passo — Aplicar a fórmula da soma da PG: S6 = a1 × (q^6 - 1) / (q - 1) = 3 × (2^6 - 1) / (2 - 1).',
      '4º passo — Calcular: 2^6 = 64 ⇒ S6 = 3 × (64 - 1) / 1 = 3 × 63 = 189 policiais.',
      '5º passo — Conferência por soma direta: 3 + 6 + 12 + 24 + 48 + 96 = 9 + 12 = 21 + 24 = 45 + 48 = 93 + 96 = 189 ✓ (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 96 corresponde apenas aos novos policiais avisados na 6ª rodada (termo a6), ignorando os já avisados nas 5 rodadas anteriores.',
      B: 'Correta. A soma acumulada 3 + 6 + 12 + 24 + 48 + 96 totaliza exatamente 189 policiais.',
      C: 'Incorreta. Resulta de esquecer o "- 1" na fórmula da soma da PG, calculando 3 × 64 = 192.',
      D: 'Incorreta. Soma o oficial emissor inicial (189 + 1 = 190), embora o enunciado tenha excluído expressamente o emissor.',
      E: 'Incorreta. 93 corresponde à soma até a 5ª rodada (3 + 6 + 12 + 24 + 48), faltando somar os 96 da 6ª rodada.'
    },
    porqueErrou: {
      0: '96 é apenas o total de novos avisados NA 6ª rodada; o comando pede o total acumulado AO TODO (soma S6 = 189).',
      2: 'Na fórmula da soma da PG, subtrai-se 1 da potência: 3 × (2^6 - 1) = 3 × 63 = 189 (e não 3 × 64 = 192).',
      3: 'Releia o comando final: "Sem contar o oficial emissor inicial" — por isso a resposta é 189, e não 190.',
      4: '93 é a soma apenas das 5 primeiras rodadas (3 + 6 + 12 + 24 + 48); ainda falta somar a 6ª rodada (+96 = 189).'
    }
  },
  {
    id: 'base35_extra200_rlm_012',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Teoria dos Conjuntos • Diagrama de Venn com 2 Conjuntos ("Apenas Um")',
    question:
      'Em um pelotão de formação com 180 alunos-soldados da PMPE, 15 estão temporariamente dispensados por atestado médico e não praticam nenhuma modalidade complementar. Entre os demais, 105 praticam natação e 92 praticam defesa pessoal. Quantos alunos-soldados desse pelotão praticam APENAS UMA dessas duas modalidades?',
    options: [
      '32 alunos.',
      '73 alunos.',
      '165 alunos.',
      '101 alunos.',
      '133 alunos.'
    ],
    correctIndex: 4,
    explanation:
      'Retirando os 15 dispensados, restam 180 - 15 = 165 alunos na união |N ∪ D|. Como |N| + |D| = 105 + 92 = 197, o excesso corresponde à interseção (ambas): |N ∩ D| = 197 - 165 = 32 alunos. Logo, praticam apenas natação 105 - 32 = 73 alunos e apenas defesa pessoal 92 - 32 = 60 alunos. Somando os dois grupos exclusivos: 73 + 60 = 133 alunos.',
    fundamentacaoLegal: 'Teoria dos Conjuntos • Princípio da Inclusão-Exclusão e Diferença Simétrica (A Δ B).',
    hint: 'Primeiro ache quantos praticam AMBAS (interseção) descontando os 15 dispensados; depois subtraia essa interseção de cada conjunto — ou subtraia a interseção diretamente da união!',
    dicaMacete: 'Atalho relâmpago: Apenas Uma = União − Interseção! Aqui: União = 165, Interseção = 197 − 165 = 32 ⇒ Apenas Uma = 165 − 32 = 133!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Calcular a união |N ∪ D| (alunos que praticam ao menos uma modalidade): 180 - 15 = 165 alunos.',
      '2º passo — Calcular a interseção |N ∩ D| (ambas): |N ∩ D| = |N| + |D| - |N ∪ D| = 105 + 92 - 165 = 197 - 165 = 32 alunos.',
      '3º passo — Calcular quem pratica SOMENTE natação: 105 - 32 = 73 alunos.',
      '4º passo — Calcular quem pratica SOMENTE defesa pessoal: 92 - 32 = 60 alunos.',
      '5º passo — Somar quem pratica APENAS UMA modalidade: 73 + 60 = 133 alunos. Prova real: 73 + 60 + 32 + 15 = 180 ✓ (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 32 é a quantidade de alunos que praticam AMBAS as modalidades (interseção), e não apenas uma.',
      B: 'Incorreta. 73 corresponde apenas aos que praticam exclusivamente natação, faltando somar os 60 exclusivos de defesa pessoal.',
      C: 'Incorreta. 165 é o total da união (inclui os 32 que praticam as duas modalidades juntas).',
      D: 'Incorreta. Resulta de subtrair 32 apenas uma vez de forma equivocada ou ignorar os 15 dispensados no cálculo da interseção (197 - 180 = 17).',
      E: 'Correta. 73 (só natação) + 60 (só defesa pessoal) = 133 alunos.'
    },
    porqueErrou: {
      0: '32 é a interseção (os que fazem Natação E Defesa Pessoal); o comando pediu os que fazem APENAS UMA modalidade (165 - 32 = 133).',
      1: '73 é só quem faz exclusivamente natação; faltou somar os 60 que fazem exclusivamente defesa pessoal (73 + 60 = 133).',
      2: '165 inclui quem faz as duas modalidades ao mesmo tempo (32); retirando a interseção, restam 133.',
      3: 'Cuidado para não esquecer os 15 alunos fora dos círculos: a união é 180 - 15 = 165, gerando interseção 32 (e não 17).'
    }
  },
  {
    id: 'base35_extra200_rlm_013',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Teoria dos Conjuntos • Diagrama de Venn com 3 Conjuntos ("Pelo Menos Dois")',
    question:
      'Em um levantamento com 200 policiais militares sobre habilitações operacionais em Motocicleta (M), Blindado (B) e Embarcação (E), registrou-se:\n• 95 possuem M; 80 possuem B; 70 possuem E;\n• 28 possuem M e B; 22 possuem M e E; 18 possuem B e E;\n• 8 possuem as três habilitações (M, B e E).\nCom base nesses dados, quantos policiais pesquisados possuem PELO MENOS DUAS dessas habilitações e quantos NÃO possuem nenhuma das três, respectivamente?',
    options: [
      '52 e 15.',
      '68 e 15.',
      '44 e 15.',
      '52 e 23.',
      '60 e 15.'
    ],
    correctIndex: 0,
    explanation:
      'Preenchendo o Diagrama de Venn de dentro para fora: os 3 juntos = 8; somente M e B = 28 - 8 = 20; somente M e E = 22 - 8 = 14; somente B e E = 18 - 8 = 10. Assim, "pelo menos duas" = 20 + 14 + 10 + 8 = 52 policiais. Pela Inclusão-Exclusão, a união vale 95 + 80 + 70 - 28 - 22 - 18 + 8 = 185; logo, nenhum = 200 - 185 = 15 policiais.',
    fundamentacaoLegal: 'Teoria dos Conjuntos • Diagrama de Venn (3 Conjuntos) e Princípio da Inclusão-Exclusão.',
    hint: 'Sempre preencha o diagrama de DENTRO PARA FORA descontando os 8 da interseção tripla de cada par; lembre que "pelo menos duas" inclui exatamente duas + todas as três!',
    dicaMacete: '3 Conjuntos = de dentro para fora! "Exatamente duas" soma (20+14+10 = 44); "Pelo menos duas" inclui o miolo (+8 = 52)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Começar pelo centro (M ∩ B ∩ E): 8 policiais.',
      '2º passo — Calcular as interseções exclusivas de 2 conjuntos: Só M∩B = 28 - 8 = 20; Só M∩E = 22 - 8 = 14; Só B∩E = 18 - 8 = 10.',
      '3º passo — Calcular "PELO MENOS DUAS" (exatamente duas + as três): 20 + 14 + 10 + 8 = 52 policiais.',
      '4º passo — Calcular as regiões exclusivas de 1 conjunto: Só M = 95 - 20 - 14 - 8 = 53; Só B = 80 - 20 - 10 - 8 = 42; Só E = 70 - 14 - 10 - 8 = 38.',
      '5º passo — Somar todas as 7 regiões disjuntas da união: 53 + 42 + 38 + 20 + 14 + 10 + 8 = 185 (conferência por fórmula: 95 + 80 + 70 - 28 - 22 - 18 + 8 = 185 ✓).',
      '6º passo — Calcular quem não possui nenhuma: 200 - 185 = 15 policiais. Resposta: 52 e 15 (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. 52 policiais possuem pelo menos duas habilitações e 15 não possuem nenhuma.',
      B: 'Incorreta. 68 resulta de somar 28 + 22 + 18 diretamente sem descontar a tripla contagem dos 8 policiais que possuem as três.',
      C: 'Incorreta. 44 corresponde a EXATAMENTE duas habilitações (20 + 14 + 10), esquecendo de incluir os 8 que possuem todas as três.',
      D: 'Incorreta. Erra o total de "nenhuma" (23 resulta de esquecer de somar novamente os 8 na fórmula da Inclusão-Exclusão).',
      E: 'Incorreta. 60 resulta de subtrair 8 apenas uma vez de 68, quando na verdade ele foi contado 3 vezes e precisa ser descontado 2 vezes (68 - 16 = 52).'
    },
    porqueErrou: {
      1: 'Somar 28 + 22 + 18 = 68 conta os 8 policiais do centro TRÊS vezes! Subtraindo os excessos: 20 + 14 + 10 + 8 = 52.',
      2: 'Atenção à expressão "PELO MENOS DUAS": quem tem 3 habilitações também tem pelo menos duas! 44 (só 2) + 8 (todas as 3) = 52.',
      3: 'Na fórmula da união de 3 conjuntos, não esqueça de SOMAR a interseção tripla no final (+8): 245 - 68 + 8 = 185, sobrando 15.',
      4: 'Como o grupo de 8 aparece nos três pares (28, 22 e 18), ele foi somado 3 vezes: para contá-lo 1 única vez, faça 68 - 2×8 = 52.'
    }
  },
  {
    id: 'base35_extra200_rlm_014',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Princípio Fundamental da Contagem com Algarismos Distintos e Paridade',
    question:
      'Para identificar lotes de coletes balísticos na Diretoria de Logística da PMPE, serão gerados números inteiros PARES de 3 algarismos DISTINTOS utilizando apenas os algarismos do conjunto {0, 1, 2, 3, 4, 5}. Sabendo-se que um número de 3 algarismos não pode começar por zero, quantos números distintos podem ser formados?',
    options: [
      '48 números.',
      '60 números.',
      '52 números.',
      '56 números.',
      '36 números.'
    ],
    correctIndex: 2,
    explanation:
      'Como o algarismo 0 afeta simultaneamente a 1ª posição (não pode ser 0) e a última posição (precisa ser par: 0, 2 ou 4), deve-se separar o cálculo em dois casos disjuntos: Caso 1 (termina em 0): 5 × 4 × 1 = 20 números; Caso 2 (termina em 2 ou 4): 4 × 4 × 2 = 32 números. Somando os casos: 20 + 32 = 52 números.',
    fundamentacaoLegal: 'Análise Combinatória • Princípio Fundamental da Contagem (PFC) e Princípio Aditivo em Casos Disjuntos.',
    hint: 'Sempre que o ZERO puder ocupar a última casa (número par) e for proibido na primeira casa, DIVIDA EM DOIS CASOS: terminados em 0 e terminados em 2 ou 4!',
    dicaMacete: 'Par com ZERO no conjunto e algarismos distintos? QUEBRA EM 2 CASOS! Termina em 0 (5×4×1 = 20) + Termina em 2 ou 4 (4×4×2 = 32) = 52!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar as restrições: 3 algarismos distintos de {0, 1, 2, 3, 4, 5} (6 dígitos), 1º dígito ≠ 0 e último dígito ∈ {0, 2, 4}.',
      '2º passo — Por causa do conflito do 0 (proibido no início, permitido no fim), separar em dois casos mutuamente exclusivos.',
      '3º passo — Caso 1 (termina em 0): última casa = 1 opção (o 0); 1ª casa = 5 opções (1, 2, 3, 4 ou 5); 2ª casa = 4 opções restantes ⇒ 5 × 4 × 1 = 20 números.',
      '4º passo — Caso 2 (termina em 2 ou 4): última casa = 2 opções (2 ou 4); 1ª casa = 4 opções (não pode ser 0 nem o dígito usado no fim); 2ª casa = 4 opções (o 0 volta a estar disponível, restando 6 - 2 = 4 dígitos) ⇒ 4 × 4 × 2 = 32 números.',
      '5º passo — Somar os dois casos disjuntos: 20 + 32 = 52 números distintos (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 48 resulta do erro clássico de não separar o zero e fazer 4 × 4 × 3 = 48 (penalizando a 1ª casa mesmo quando o zero foi usado no fim).',
      B: 'Incorreta. 60 resulta de ignorar a proibição do zero na 1ª casa (5 × 4 × 3 = 60, incluindo números começados por 0).',
      C: 'Correta. 20 (terminados em 0) + 32 (terminados em 2 ou 4) = 52 números.',
      D: 'Incorreta. Erro aritmético ao contabilizar as opções da casa das dezenas no segundo caso.',
      E: 'Incorreta. Desconsidera equivocadamente o zero na casa das dezenas (4 × 3 × 3 = 36).'
    },
    porqueErrou: {
      0: 'Armadilha mais famosa de PFC! Fazer 4 × 4 × 3 = 48 erra porque, quando o 0 fica no final, sobram 5 opções para a primeira casa (não 4).',
      1: 'Fazer 5 × 4 × 3 = 60 conta indevidamente números como 024 e 042, que não são números válidos de 3 algarismos.',
      3: 'Separe em dois casos: terminados em 0 dão 5×4×1 = 20; terminados em 2 ou 4 dão 4×4×2 = 32; soma = 52.',
      4: 'O algarismo 0 só é proibido na 1ª posição (centenas); ele PODE ocupar livremente a casa do meio (dezenas)!'
    }
  },
  {
    id: 'base35_extra200_rlm_015',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Permutação Circular com Restrição de Bloco Junto',
    question:
      'Para uma reunião tática de planejamento na sede do Comando Geral, 6 integrantes — o Comandante, o Subcomandante e 4 Chefes de Seção — devem sentar-se em 6 cadeiras igualmente espaçadas ao redor de uma MESA CIRCULAR. De quantas maneiras distintas (considerando apenas as posições relativas ao redor da mesa) eles podem se acomodar de modo que o Comandante e o Subcomandante fiquem sempre LADO A LADO?',
    options: [
      '24 maneiras.',
      '120 maneiras.',
      '240 maneiras.',
      '48 maneiras.',
      '720 maneiras.'
    ],
    correctIndex: 3,
    explanation:
      'Agrupando o Comandante e o Subcomandante em um único bloco indivisível, passamos a permutar 5 elementos ao redor da mesa circular (o bloco + os 4 Chefes de Seção). O número de permutações circulares de 5 elementos é PC(5) = (5 - 1)! = 4! = 24. Como dentro do bloco o Comandante e o Subcomandante podem trocar de lugar entre si de 2! = 2 maneiras, o total é 24 × 2 = 48 maneiras.',
    fundamentacaoLegal: 'Análise Combinatória • Permutação Circular PC(n) = (n - 1)! associada ao Método do Bloco.',
    hint: 'Amarre o Comandante e o Subcomandante como 1 único bloco (totalizando 5 blocos no círculo), aplique (n - 1)! e depois multiplique pelas trocas internas do bloco!',
    dicaMacete: 'Mesa CIRCULAR + 2 JUNTOS: junta os 2 num bloco (6 vira 5), faz circular (5 - 1)! = 4! = 24 e multiplica pela troca dentro do bloco (× 2!) = 48!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Agrupar o Comandante (C) e o Subcomandante (S) em um bloco único [C, S].',
      '2º passo — Contar os elementos a dispor no círculo: 1 bloco + 4 Chefes de Seção = 5 elementos.',
      '3º passo — Aplicar a fórmula da Permutação Circular para 5 elementos: PC(5) = (5 - 1)! = 4! = 4 × 3 × 2 × 1 = 24.',
      '4º passo — Contar as permutações internas do bloco [C, S]: podem sentar como (C à esquerda de S) ou (S à esquerda de C) ⇒ 2! = 2 formas.',
      '5º passo — Multiplicar pelo Princípio Fundamental da Contagem: 24 × 2 = 48 maneiras distintas (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Calcula apenas PC(5) = 4! = 24, esquecendo de multiplicar pelas 2! = 2 trocas internas entre Comandante e Subcomandante.',
      B: 'Incorreta. 120 = (6 - 1)! é o total de permutações circulares dos 6 integrantes SEM a restrição de ficarem lado a lado.',
      C: 'Incorreta. 240 = 5! × 2! seria a resposta para uma FILA LINEAR, não para uma mesa circular.',
      D: 'Correta. PC(5) × 2! = 4! × 2! = 24 × 2 = 48 maneiras.',
      E: 'Incorreta. 720 = 6! representa a permutação linear total sem nenhuma restrição.'
    },
    porqueErrou: {
      0: 'Você lembrou da permutação circular (4! = 24), mas esqueceu que dentro do bloco Comandante e Subcomandante podem trocar de posição (× 2! = 48)!',
      1: '120 = 5! é a permutação circular livre de 6 pessoas (sem obrigar os dois oficiais a ficarem juntos).',
      2: 'Cuidado com o enunciado: é uma MESA CIRCULAR, não uma fila reta! Na circular divide-se por 5 (4! × 2! = 48, e não 5! × 2! = 240).',
      4: '6! = 720 ignora tanto a mesa circular quanto a exigência de bloco junto.'
    }
  },
  {
    id: 'base35_extra200_rlm_016',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Combinação Simples com Restrição ("Pelo Menos Um")',
    question:
      'Em um destacamento da PMPE há 4 oficiais e 6 praças disponíveis para compor uma equipe de diligência com 4 militares, sem distinção de funções internas. De quantas maneiras distintas essa equipe pode ser formada de modo que contenha PELO MENOS 1 oficial e PELO MENOS 1 praça?',
    options: [
      '210 maneiras.',
      '195 maneiras.',
      '180 maneiras.',
      '209 maneiras.',
      '194 maneiras.'
    ],
    correctIndex: 4,
    explanation:
      'Pelo método complementar, calculamos todas as equipes possíveis de 4 militares dentre os 10 disponíveis: C(10, 4) = 210. Em seguida, subtraímos as equipes proibidas: só praças C(6, 4) = 15 e só oficiais C(4, 4) = 1. Logo, há 210 - 15 - 1 = 194 equipes válidas. Conferência por soma direta: (1O,3P) = 4×20 = 80; (2O,2P) = 6×15 = 90; (3O,1P) = 4×6 = 24 ⇒ 80 + 90 + 24 = 194.',
    fundamentacaoLegal: 'Análise Combinatória • Combinação Simples C(n, p) = n! / [p!(n - p)!] e Método Complementar.',
    hint: 'Use o método do TOTAL MENOS O PROIBIDO: Total C(10, 4) menos equipes só de praças C(6, 4) e menos equipes só de oficiais C(4, 4)!',
    dicaMacete: '"Pelo menos 1 de cada" = Total − (só de um tipo) − (só do outro tipo)! C(10,4) − C(6,4) − C(4,4) = 210 − 15 − 1 = 194!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Verificar que a ordem não importa (sem distinção de funções) ⇒ usar Combinação Simples.',
      '2º passo — Calcular o total sem restrições (escolher 4 dentre 4 + 6 = 10 militares): C(10, 4) = (10 × 9 × 8 × 7) / (4 × 3 × 2 × 1) = 5.040 / 24 = 210.',
      '3º passo — Calcular as equipes proibidas com 0 oficiais (4 praças dentre 6): C(6, 4) = C(6, 2) = (6 × 5) / 2 = 15.',
      '4º passo — Calcular as equipes proibidas com 0 praças (4 oficiais dentre 4): C(4, 4) = 1.',
      '5º passo — Subtrair os casos proibidos do total: 210 - 15 - 1 = 194 maneiras.',
      '6º passo — Prova real por soma de casos: C(4,1)·C(6,3) + C(4,2)·C(6,2) + C(4,3)·C(6,1) = (4×20) + (6×15) + (4×6) = 80 + 90 + 24 = 194 ✓ (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 210 = C(10, 4) é o total sem restrições, incluindo equipes formadas apenas por oficiais ou apenas por praças.',
      B: 'Incorreta. 195 = 210 - 15 exclui apenas as equipes formadas só por praças, esquecendo de excluir a equipe formada só pelos 4 oficiais (C(4,4) = 1).',
      C: 'Incorreta. Erro ao calcular as combinações parciais.',
      D: 'Incorreta. 209 = 210 - 1 exclui apenas a equipe de 4 oficiais, esquecendo das 15 equipes só de praças.',
      E: 'Correta. 210 - 15 - 1 = 194 equipes válidas.'
    },
    porqueErrou: {
      0: '210 inclui as equipes proibidas (4 praças e 4 oficiais); subtraia C(6,4) = 15 e C(4,4) = 1 para obter 194.',
      1: 'Quase lá! Você subtraiu as 15 equipes só de praças (210 - 15 = 195), mas esqueceu de tirar também a 1 equipe formada só pelos 4 oficiais!',
      2: 'Verifique os produtos: 1O+3P = 80, 2O+2P = 90 e 3O+1P = 24; somando 80 + 90 + 24 = 194.',
      3: 'Você descontou apenas a equipe de 4 oficiais (1), esquecendo das 15 equipes formadas exclusivamente por praças.'
    }
  },
  {
    id: 'base35_extra200_rlm_017',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Arranjo Simples Aplicado à Alocação de Viaturas',
    question:
      'Um batalhão metropolitano dispõe de 7 viaturas operacionais distintas (prefixos V01 a V07) para posicionar uma única viatura em cada um de 3 pontos-base específicos de Recife: Marco Zero, Parque da Jaqueira e Orla de Boa Viagem. De quantas maneiras diferentes essa alocação pode ser realizada?',
    options: [
      '35 maneiras.',
      '343 maneiras.',
      '210 maneiras.',
      '42 maneiras.',
      '105 maneiras.'
    ],
    correctIndex: 2,
    explanation:
      'Como os 3 pontos-base são locais distintos e específicos, trocar duas viaturas de local gera uma alocação diferente — portanto, a ordem importa (Arranjo Simples). Para o Marco Zero há 7 escolhas; para a Jaqueira, 6 escolhas restantes; para Boa Viagem, 5 escolhas restantes: A(7, 3) = 7 × 6 × 5 = 210 maneiras.',
    fundamentacaoLegal: 'Análise Combinatória • Arranjo Simples A(n, p) = n! / (n - p)! e Princípio Multiplicativo.',
    hint: 'Pergunte-se: mandar V01 para o Marco Zero e V02 para Boa Viagem é diferente de mandar V02 para o Marco Zero e V01 para Boa Viagem? Se sim, a ordem importa (Arranjo)!',
    dicaMacete: 'Locais DISTINTOS = a ordem IMPORTA = ARRANJO! 7 opções × 6 opções × 5 opções = 210!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Definir se a ordem importa: os 3 destinos (Marco Zero, Jaqueira e Boa Viagem) são distintos; trocar duas viaturas entre destinos cria nova escala ⇒ Arranjo Simples.',
      '2º passo — Identificar n = 7 viaturas distintas e p = 3 pontos-base (sem repetição, pois uma mesma viatura não pode estar em dois locais ao mesmo tempo).',
      '3º passo — Aplicar a fórmula A(7, 3) = 7! / (7 - 3)! = 7! / 4! = 7 × 6 × 5.',
      '4º passo — Efetuar o produto: 7 × 6 = 42; 42 × 5 = 210 maneiras diferentes (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 35 = C(7, 3) trata o problema como Combinação (dividindo por 3! = 6), desconsiderando que os três pontos-base são distintos.',
      B: 'Incorreta. 343 = 7³ corresponde a arranjo com repetição, o que é fisicamente impossível (a mesma viatura não pode ocupar dois pontos ao mesmo tempo).',
      C: 'Correta. A(7, 3) = 7 × 6 × 5 = 210 alocações distintas.',
      D: 'Incorreta. 42 = 7 × 6 aloca viaturas em apenas 2 pontos-base, esquecendo o 3º local.',
      E: 'Incorreta. 105 = 210 / 2 divide indevidamente o arranjo por 2.'
    },
    porqueErrou: {
      0: 'Você usou Combinação C(7, 3) = 35, mas os três bairros são destinos DIFERENTES: trocar V01 com V02 muda a alocação! Use Arranjo: 7 × 6 × 5 = 210.',
      1: '7³ = 343 permitiria colocar a mesma viatura em dois lugares ao mesmo tempo; sem repetição temos 7 × 6 × 5 = 210.',
      3: '42 (7 × 6) cobre apenas dois pontos-base; falta multiplicar pelas 5 viaturas restantes para o terceiro ponto (42 × 5 = 210).',
      4: 'Não há simetria entre os três destinos específicos que justifique dividir por 2; o total é exatamente 7 × 6 × 5 = 210.'
    }
  },
  {
    id: 'base35_extra200_rlm_018',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Probabilidade • Retirada Sucessiva Sem Reposição',
    question:
      'Em uma urna utilizada para sorteio de roteiros de inspeção da PMPE há 12 envelopes idênticos: 5 contêm roteiros da Zona Norte e 7 contêm roteiros da Zona Sul. Retirando-se sucessivamente 2 envelopes ao acaso e SEM reposição, qual é a probabilidade de que AMBOS contenham roteiros da Zona Norte?',
    options: [
      '5/33.',
      '25/144.',
      '5/12.',
      '10/33.',
      '7/33.'
    ],
    correctIndex: 0,
    explanation:
      'Na primeira retirada, há 5 envelopes da Zona Norte em 12 (probabilidade 5/12). Como não há reposição, restam 4 envelopes da Zona Norte em 11 envelopes totais na segunda retirada (probabilidade 4/11). Multiplicando as probabilidades: P = (5/12) × (4/11) = 20/132. Simplificando por 4, obtém-se 5/33.',
    fundamentacaoLegal: 'Teoria das Probabilidades • Regra do Produto para Eventos Dependentes (Amostragem Sem Reposição).',
    hint: 'Como NÃO há reposição, lembre-se de diminuir em 1 tanto o numerador quanto o denominador na segunda retirada!',
    dicaMacete: 'SEM reposição = tira 1 de cima e 1 de baixo na próxima retirada! (5/12) × (4/11) = 20/132 ⇒ simplifica por 4 ⇒ 5/33!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Definir o espaço inicial: 12 envelopes no total (5 Zona Norte e 7 Zona Sul).',
      '2º passo — Probabilidade de o 1º envelope ser da Zona Norte: P(1º = N) = 5 / 12.',
      '3º passo — Como NÃO há reposição, restam 11 envelopes, dos quais 4 são da Zona Norte: P(2º = N | 1º = N) = 4 / 11.',
      '4º passo — Multiplicar as probabilidades: P(ambos N) = (5 / 12) × (4 / 11) = 20 / 132.',
      '5º passo — Simplificar a fração dividindo numerador e denominador por 4: (20 ÷ 4) / (132 ÷ 4) = 5 / 33. Conferência por combinações: C(5,2)/C(12,2) = 10/66 = 5/33 ✓ (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. (5/12) × (4/11) = 20/132 = 5/33.',
      B: 'Incorreta. 25/144 = (5/12)² corresponde à retirada COM reposição, contrariando o enunciado.',
      C: 'Incorreta. 5/12 é a probabilidade de retirar apenas o primeiro envelope da Zona Norte.',
      D: 'Incorreta. 10/33 resulta de multiplicar indevidamente o resultado por 2 (como se houvesse duas ordens distintas entre envelopes do mesmo tipo).',
      E: 'Incorreta. 7/33 corresponde à probabilidade de retirar 2 envelopes da Zona Sul: (7/12) × (6/11) = 42/132 = 7/22, nem sequer 7/33.'
    },
    porqueErrou: {
      1: '25/144 = (5/12) × (5/12) pressupõe reposição! Como é SEM reposição, a segunda fração cai para 4/11, resultando em 5/33.',
      2: '5/12 é a chance só na primeira retirada; para ambos serem da Zona Norte, multiplique por 4/11.',
      3: 'Como ambos os eventos são iguais (N e N), só existe uma sequência possível (N, N); não se multiplica por 2.',
      4: 'Multiplique (5/12) × (4/11) = 20/132 e simplifique por 4 para obter 5/33.'
    }
  },
  {
    id: 'base35_extra200_rlm_019',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Probabilidade • Evento Complementar ("Pelo Menos Um") e Eventos Independentes',
    question:
      'Em um treinamento de tiro defensivo, dois policiais — Sargento Elias e Cabo Renato — efetuam, de maneira totalmente independente, um único disparo cada um contra o mesmo alvo. Sabe-se que a probabilidade de o Sargento Elias acertar o alvo é de 3/4 e a de o Cabo Renato acertar o alvo é de 2/3. Qual é a probabilidade de que o alvo seja atingido por PELO MENOS UM dos dois disparos?',
    options: [
      '1/2.',
      '1/12.',
      '5/6.',
      '11/12.',
      '7/12.'
    ],
    correctIndex: 3,
    explanation:
      'Para calcular "pelo menos um acertar", o caminho mais seguro é o evento complementar: 1 − P(nenhum acertar). Como os disparos são independentes, P(Elias errar) = 1 − 3/4 = 1/4 e P(Renato errar) = 1 − 2/3 = 1/3. Logo, P(ambos errarem) = (1/4) × (1/3) = 1/12. Portanto, P(pelo menos um acertar) = 1 − 1/12 = 11/12.',
    fundamentacaoLegal: 'Teoria das Probabilidades • Independência de Eventos e Probabilidade Complementar: P(A ∪ B) = 1 − P(Aᶜ)·P(Bᶜ).',
    hint: 'Sempre que aparecer "PELO MENOS UM", calcule a chance de NINGUÉM acertar (os dois errarem) e subtraia de 1!',
    dicaMacete: 'P(pelo menos 1) = 1 − P(ninguém)! Erram: (1/4) × (1/3) = 1/12 ⇒ Pelo menos 1 acerta = 1 − 1/12 = 11/12!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Calcular as probabilidades individuais de ERRO (complementares): P(~E) = 1 - 3/4 = 1/4; P(~R) = 1 - 2/3 = 1/3.',
      '2º passo — Como os eventos são independentes, calcular a probabilidade de AMBOS errarem: P(~E ∩ ~R) = (1/4) × (1/3) = 1/12.',
      '3º passo — Aplicar o complementar para "pelo menos um acertar": P(E ∪ R) = 1 - P(~E ∩ ~R) = 1 - 1/12 = 11/12.',
      '4º passo — Prova real pela regra da união: P(E ∪ R) = P(E) + P(R) - P(E)·P(R) = 3/4 + 2/3 - (3/4)(2/3) = 9/12 + 8/12 - 6/12 = 11/12 ✓ (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 1/2 = (3/4) × (2/3) corresponde à probabilidade de AMBOS acertarem simultaneamente, não de pelo menos um acertar.',
      B: 'Incorreta. 1/12 é a probabilidade complementar de NENHUM dos dois acertar o alvo.',
      C: 'Incorreta. Erro ao reduzir ao mesmo denominador ou subtrair a interseção.',
      D: 'Correta. 1 - (1/4)(1/3) = 1 - 1/12 = 11/12.',
      E: 'Incorreta. 7/12 resulta de um erro na soma de frações ou cálculo parcial apenas de "exatamente um acertar" (5/12 é exatamente um).'
    },
    porqueErrou: {
      0: '1/2 = (3/4)×(2/3) é a chance de OS DOIS acertarem juntos! "Pelo menos um" inclui apenas Elias, apenas Renato ou os dois (11/12).',
      1: '1/12 é a chance de AMBOS ERRAREM! Faltou o passo final: subtrair de 1 (1 - 1/12 = 11/12).',
      2: 'Verifique os denominadores: 3/4 + 2/3 - 1/2 = 9/12 + 8/12 - 6/12 = 11/12 (e não 10/12 = 5/6).',
      4: 'Use o caminho complementar: erram com (1/4)×(1/3) = 1/12; logo pelo menos um acerta com 1 - 1/12 = 11/12.'
    }
  },
  {
    id: 'base35_extra200_rlm_020',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Probabilidade • Distribuição Binomial Simples',
    question:
      'Um portal rodoviário com câmeras de reconhecimento óptico de placas (OCR) em Pernambuco apresenta probabilidade constante de 80% (4/5) de efetuar a leitura perfeita de cada placa, de forma independente entre veículos. Ao passarem 3 veículos consecutivos pelo portal, qual é a probabilidade de que o sistema realize a leitura perfeita de EXATAMENTE 2 dessas 3 placas?',
    options: [
      '12,8%.',
      '38,4%.',
      '51,2%.',
      '25,6%.',
      '64,0%.'
    ],
    correctIndex: 1,
    explanation:
      'Trata-se de uma distribuição binomial com n = 3 tentativas independentes, k = 2 sucessos, probabilidade de sucesso p = 4/5 (0,8) e de falha q = 1/5 (0,2). Aplicando a fórmula P(X = 2) = C(3, 2) × (0,8)² × (0,2)¹ = 3 × 0,64 × 0,2 = 0,384, ou seja, 38,4%.',
    fundamentacaoLegal: 'Teoria das Probabilidades • Distribuição Binomial: P(X = k) = C(n, k) · p^k · (1 - p)^(n - k).',
    hint: 'Não esqueça de multiplicar pelo número de ordens possíveis em que o único erro pode ocorrer (1º, 2º ou 3º veículo ⇒ C(3, 2) = 3)!',
    dicaMacete: 'Binomial = (Quantas ordens?) × (Acerto)^k × (Erro)^(n−k)! Aqui: 3 ordens × (0,8)² × 0,2 = 3 × 0,128 = 0,384 = 38,4%!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar os parâmetros binomiais: n = 3 veículos, k = 2 leituras perfeitas, p = 0,8 (4/5) e q = 1 - 0,8 = 0,2 (1/5).',
      '2º passo — Calcular a probabilidade de UMA sequência específica com 2 acertos e 1 erro (ex.: Acerto, Acerto, Erro): 0,8 × 0,8 × 0,2 = 0,128 (ou 16/125).',
      '3º passo — Contar quantas sequências distintas possuem exatamente 2 acertos e 1 erro: (A,A,E), (A,E,A) e (E,A,A) ⇒ C(3, 2) = 3 sequências.',
      '4º passo — Multiplicar: P(X = 2) = 3 × 0,128 = 0,384 = 38,4% (ou 48/125).',
      '5º passo — Conferência completa da distribuição: P(3)=51,2%, P(2)=38,4%, P(1)=9,6%, P(0)=0,8% ⇒ soma = 100,0% ✓ (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 12,8% = 0,8² × 0,2 considera apenas UMA ordem fixa (ex.: só o último errar), esquecendo de multiplicar por C(3, 2) = 3.',
      B: 'Correta. 3 × (0,8)² × (0,2) = 0,384 = 38,4%.',
      C: 'Incorreta. 51,2% = (0,8)³ corresponde à probabilidade de o sistema ler perfeitamente TODAS as 3 placas (X = 3).',
      D: 'Incorreta. Multiplica 12,8% por 2 em vez de 3.',
      E: 'Incorreta. 64,0% = (0,8)² desconsidera a probabilidade do terceiro veículo (falha de 0,2) e o coeficiente binomial.'
    },
    porqueErrou: {
      0: 'Armadilha clássica de Binomial! 12,8% vale para uma única ordem fixa (AAE), mas o erro pode acontecer no 1º, no 2º ou no 3º veículo (× 3 = 38,4%)!',
      2: '51,2% = 0,8³ é a probabilidade de acertar TODAS as 3 placas, e não exatamente 2.',
      3: 'Existem C(3, 2) = 3 posições possíveis para a falha (AAE, AEA, EAA), logo multiplica-se 12,8% por 3 (= 38,4%).',
      4: '64% = 0,8² calcula apenas dois acertos sem incluir o erro do 3º veículo (× 0,2) nem as 3 combinações possíveis.'
    }
  },
  {
    id: 'base35_extra200_rlm_021',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Razão e Proporção • Divisão em Partes Inversamente Proporcionais',
    question:
      'O Comando Regional destinou uma verba de R$ 31.000,00 para aquisição de rádios portáteis a ser repartida entre três batalhões (A, B e C) de forma INVERSAMENTE proporcional ao número de pendências administrativas de cada unidade: o batalhão A possui 2 pendências, o batalhão B possui 3 pendências e o batalhão C possui 5 pendências. Qual valor será repassado ao batalhão A?',
    options: [
      'R$ 6.200,00.',
      'R$ 10.000,00.',
      'R$ 12.400,00.',
      'R$ 15.000,00.',
      'R$ 15.500,00.'
    ],
    correctIndex: 3,
    explanation:
      'Na divisão inversamente proporcional a 2, 3 e 5, temos A = k/2, B = k/3 e C = k/5. Somando as partes: k(1/2 + 1/3 + 1/5) = 31.000. Com MMC(2, 3, 5) = 30, obtém-se k × (15 + 10 + 6)/30 = 31.000 ⇒ 31k/30 = 31.000 ⇒ k = 30.000. Logo, o batalhão A receberá k/2 = 30.000 / 2 = R$ 15.000,00.',
    fundamentacaoLegal: 'Aritmética Comercial • Razão, Proporção e Divisão em Partes Inversamente Proporcionais.',
    hint: 'Quem tem MENOS pendências recebe MAIS verba! Escreva A = k/2, B = k/3 e C = k/5 e tire o MMC(2, 3, 5) = 30!',
    dicaMacete: 'Inversamente proporcional a 2, 3 e 5 = DIRETAMENTE proporcional aos numeradores do MMC(30): 15, 10 e 6! Soma das cotas = 31 ⇒ cada cota vale R$ 1.000 ⇒ A = 15 × 1.000 = R$ 15.000!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Montar a relação inversamente proporcional com constante k: A = k/2, B = k/3 e C = k/5.',
      '2º passo — Somar as três parcelas igualando ao total: k/2 + k/3 + k/5 = 31.000.',
      '3º passo — Aplicar o MMC(2, 3, 5) = 30: (15k + 10k + 6k) / 30 = 31.000 ⇒ 31k / 30 = 31.000.',
      '4º passo — Isolar k: k = (31.000 × 30) / 31 = 1.000 × 30 = 30.000.',
      '5º passo — Calcular cada batalhão: A = 30.000/2 = R$ 15.000,00; B = 30.000/3 = R$ 10.000,00; C = 30.000/5 = R$ 6.000,00.',
      '6º passo — Prova real: 15.000 + 10.000 + 6.000 = 31.000 ✓ e 15.000×2 = 10.000×3 = 6.000×5 = 30.000 ✓ (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. R$ 6.200,00 resulta de dividir DIRETAMENTE proporcional a 2, 3 e 5 (2/10 de 31.000), contrariando o enunciado.',
      B: 'Incorreta. R$ 10.000,00 é o valor destinado ao batalhão B (com 3 pendências), não ao batalhão A.',
      C: 'Incorreta. Valor sem correspondência com a constante de proporcionalidade inversa k = 30.000.',
      D: 'Correta. O batalhão A (menor número de pendências = 2) recebe a maior parcela: R$ 15.000,00.',
      E: 'Incorreta. R$ 15.500,00 divide equivocadamente o total por 2 (31.000 / 2), ignorando a proporção com B e C.'
    },
    porqueErrou: {
      0: 'Atenção à palavra INVERSAMENTE! R$ 6.200,00 seria divisão diretamente proporcional; na inversa, quem tem menos pendências (2) recebe mais (R$ 15.000,00).',
      1: 'R$ 10.000,00 é a parcela do batalhão B (k/3 = 30.000/3); o enunciado pediu o batalhão A (k/2 = R$ 15.000,00).',
      2: 'Use cotas pelo MMC(2,3,5) = 30: as cotas são 15, 10 e 6 (soma 31); 31.000 ÷ 31 = 1.000 por cota ⇒ A recebe 15 × 1.000 = R$ 15.000.',
      4: 'O batalhão A recebe k/2 (metade da constante k = 30.000), e não metade da verba total de R$ 31.000.'
    }
  },
  {
    id: 'base35_extra200_rlm_022',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Proporcionalidade • Regra de Três Simples Inversa com Tempo Decorrido',
    question:
      'Um posto avançado da PMPE no Sertão dispõe de reserva de água potável suficiente para abastecer 24 policiais durante 15 dias, considerando consumo diário idêntico por militar. Decorridos exatamente 5 dias com esses 24 policiais, chegam mais 6 policiais de reforço ao posto, elevando o efetivo para 30 militares. Mantido o mesmo consumo diário individual, por quantos dias AINDA durará a água restante a partir da chegada do reforço?',
    options: [
      '12 dias.',
      '8 dias.',
      '10 dias.',
      '7 dias.',
      '9 dias.'
    ],
    correctIndex: 1,
    explanation:
      'Após decorridos 5 dias, a água restante sustentaria os 24 policiais originais por mais 15 − 5 = 10 dias. Com a chegada do reforço, o efetivo sobe para 24 + 6 = 30 policiais. Como efetivo e duração do estoque são grandezas INVERSAMENTE proporcionais (mais policiais → menos dias), multiplicamos em linha: 24 × 10 = 30 × x ⇒ 240 = 30x ⇒ x = 8 dias.',
    fundamentacaoLegal: 'Aritmética e Proporcionalidade • Regra de Três Simples com Grandezas Inversamente Proporcionais.',
    hint: 'DESCONTE primeiro os 5 dias que já se passaram! A água restante duraria 10 dias para 24 policiais; agora calcule para 30 policiais (regra inversa)!',
    dicaMacete: 'Regra de Três com reforço no meio do caminho: primeiro SUBTRAIA os dias já gastos (15 − 5 = 10), depois multiplique EM LINHA (24 × 10 = 30 × x)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Descontar o consumo dos 5 primeiros dias: sem o reforço, a água restante abasteceria os 24 policiais por 15 - 5 = 10 dias.',
      '2º passo — Determinar o novo efetivo após o reforço: 24 + 6 = 30 policiais.',
      '3º passo — Verificar a relação entre as grandezas: aumentando o número de policiais, o número de dias que a água dura DIMINUI ⇒ grandezas INVERSAMENTE proporcionais.',
      '4º passo — Montar a equação (multiplicação horizontal): 24 × 10 = 30 × x ⇒ 240 = 30x.',
      '5º passo — Resolver: x = 240 / 30 = 8 dias. Prova real em "rações diárias": estoque inicial = 24×15 = 360; gastos em 5 dias = 24×5 = 120; saldo = 240; 240 ÷ 30 = 8 dias ✓ (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 12 dias resulta da pegadinha clássica de esquecer de descontar os 5 dias já decorridos (24 × 15 / 30 = 12).',
      B: 'Correta. O estoque restante de 240 cotas diárias divide-se entre 30 militares por exatos 8 dias.',
      C: 'Incorreta. 10 dias seria a duração restante apenas se nenhum reforço tivesse chegado.',
      D: 'Incorreta. Subestima a duração do estoque restante de 240 cotas.',
      E: 'Incorreta. Resulta de erro ao dividir 240 por 30.'
    },
    porqueErrou: {
      0: 'Pegadinha mais cobrada nesse tipo de questão: você usou 15 dias em vez de descontar os 5 dias já consumidos! Restam apenas 10 dias de água para 24 pessoas → 240 ÷ 30 = 8 dias.',
      2: '10 dias seria o tempo restante para 24 policiais; com 30 policiais consumindo a mesma reserva, o tempo cai para 8 dias.',
      3: 'Divida o estoque restante (24 × 10 = 240 cotas) pelo novo efetivo (30 militares): 240 ÷ 30 = 8 dias exatos.',
      4: 'Confira a divisão: 24 × 10 = 240; 240 ÷ 30 = 8 dias (e não 9).'
    }
  },
  {
    id: 'base35_extra200_rlm_023',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Proporcionalidade • Regra de Três Composta Aplicada à Frota Policial',
    question:
      'Em uma operação de bloqueio rodoviário, 4 viaturas idênticas percorrem, cada uma, 150 km por dia durante 5 dias, consumindo juntas exatamente 300 litros de combustível. Mantendo-se o mesmo rendimento de combustível por quilômetro rodado, quantos litros de combustível serão consumidos ao todo por 6 dessas viaturas percorrendo, cada uma, 120 km por dia durante 7 dias?',
    options: [
      '420 litros.',
      '480 litros.',
      '540 litros.',
      '450 litros.',
      '504 litros.'
    ],
    correctIndex: 4,
    explanation:
      'Todas as três grandezas (número de viaturas, km/dia por viatura e número de dias) são DIRETAMENTE proporcionais ao consumo total de combustível. Assim: 300 / x = (4/6) × (150/120) × (5/7) = (2/3) × (5/4) × (5/7) = 50/84 = 25/42 ⇒ x = 300 × 42 / 25 = 12 × 42 = 504 litros. Pelo rendimento unitário: 4 × 150 × 5 = 3.000 km consomem 300 L (10 km/L); logo 6 × 120 × 7 = 5.040 km consomem 504 litros.',
    fundamentacaoLegal: 'Aritmética e Proporcionalidade • Regra de Três Composta (Grandezas Diretamente Proporcionais).',
    hint: 'Você pode resolver pela Regra de Três Composta OU calcular o total de quilômetros rodados nos dois cenários e achar o consumo em km/litro!',
    dicaMacete: 'Atalho infalível de frota: calcule a quilometragem total! 1º caso: 4×150×5 = 3.000 km para 300 L (10 km/L). 2º caso: 6×120×7 = 5.040 km ÷ 10 = 504 L!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Organizar os dados: 4 viat | 150 km/dia | 5 dias → 300 L; 6 viat | 120 km/dia | 7 dias → x L.',
      '2º passo — Analisar proporcionalidade em relação a Litros (x): mais viaturas → mais litros (DIRETA); mais km/dia → mais litros (DIRETA); mais dias → mais litros (DIRETA).',
      '3º passo — Montar a proporção mantendo todas as razões diretas: 300 / x = (4 / 6) × (150 / 120) × (5 / 7).',
      '4º passo — Simplificar cada fração: 4/6 = 2/3; 150/120 = 5/4; 5/7 = 5/7 ⇒ 300 / x = (2 × 5 × 5) / (3 × 4 × 7) = 50 / 84 = 25 / 42.',
      '5º passo — Resolver: x = (300 × 42) / 25 = 12 × 42 = 504 litros.',
      '6º passo — Prova real pelo rendimento: 3.000 km ÷ 300 L = 10 km/L; no novo cenário rodam 6 × 120 × 7 = 5.040 km ⇒ 5.040 ÷ 10 = 504 litros ✓ (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Resulta de esquecer o aumento de 5 para 7 dias ou simplificar incorretamente uma das razões.',
      B: 'Incorreta. Erro aritmético ao calcular o produto final das frações.',
      C: 'Incorreta. Resulta de ignorar a redução da quilometragem diária de 150 km para 120 km e arredondar o resultado.',
      D: 'Incorreta. 450 L equivale apenas ao aumento proporcional de 4 para 6 viaturas (300 × 1,5), ignorando mudança nos dias e km/dia.',
      E: 'Correta. 5.040 km totais ao rendimento de 10 km/L consomem exatamente 504 litros.'
    },
    porqueErrou: {
      0: 'Confira a quilometragem total do 2º cenário: 6 × 120 × 7 = 5.040 km; dividindo por 10 km/L, chega-se a 504 litros.',
      1: 'Verifique a multiplicação final: 300 ÷ 25 = 12; e 12 × 42 = 504 (não 480).',
      2: 'A quilometragem diária diminuiu de 150 para 120 km (fator 4/5); o consumo final exato é 504 litros.',
      3: '450 L considera apenas o aumento de viaturas (4 → 6), mas tanto a distância diária (150 → 120) quanto os dias (5 → 7) mudaram.'
    }
  },
  {
    id: 'base35_extra200_rlm_024',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Matemática Financeira • Juros Simples (Taxa Mensal e Conversão de Prazo)',
    question:
      'Uma associação de praças aplicou o capital de R$ 12.000,00 em regime de JUROS SIMPLES durante 1 ano e 3 meses, resgatando ao final do período um montante de R$ 14.700,00. Qual foi a taxa MENSAL de juros simples praticada nessa aplicação?',
    options: [
      '1,25% ao mês.',
      '1,80% ao mês.',
      '1,50% ao mês.',
      '2,25% ao mês.',
      '18,0% ao mês.'
    ],
    correctIndex: 2,
    explanation:
      'Os juros obtidos correspondem à diferença entre montante e capital: J = 14.700 − 12.000 = R$ 2.700,00. Como a taxa pedida é MENSAL, convertemos o prazo para meses: t = 1 ano e 3 meses = 12 + 3 = 15 meses. Aplicando J = C · i · t: 2.700 = 12.000 · i · 15 ⇒ 2.700 = 180.000 · i ⇒ i = 2.700 / 180.000 = 0,015 = 1,50% ao mês.',
    fundamentacaoLegal: 'Matemática Financeira • Regime de Capitalização Simples: M = C + J e J = C · i · t.',
    hint: 'Primeiro ache os JUROS (M − C) e transforme "1 ano e 3 meses" em MESES (15 meses) para a unidade do tempo bater com a taxa mensal!',
    dicaMacete: 'J = C·i·t! Sempre iguale a unidade de tempo (1 ano e 3 meses = 15 meses)! Juros por mês = 2.700 ÷ 15 = R$ 180; 180 / 12.000 = 1,5%!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Calcular os juros auferidos: J = M - C = 14.700 - 12.000 = R$ 2.700,00.',
      '2º passo — Converter o prazo para meses (mesma unidade da taxa pedida): 1 ano e 3 meses = 12 + 3 = 15 meses.',
      '3º passo — Substituir em J = C × i × t: 2.700 = 12.000 × i × 15 ⇒ 2.700 = 180.000 × i.',
      '4º passo — Isolar i: i = 2.700 / 180.000 = 27 / 1.800 = 3 / 200 = 0,015.',
      '5º passo — Converter para porcentagem: 0,015 × 100% = 1,50% ao mês.',
      '6º passo — Prova real: 1,5% de 12.000 = R$ 180/mês; em 15 meses = 180 × 15 = R$ 2.700; montante = 12.000 + 2.700 = R$ 14.700 ✓ (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. A 1,25% a.m., os juros em 15 meses seriam de apenas R$ 2.250,00 (montante de R$ 14.250,00).',
      B: 'Incorreta. Resulta de erro na conversão do prazo ou da divisão de 2.700 por 150.000.',
      C: 'Correta. J = 2.700 em 15 meses sobre R$ 12.000 corresponde exatamente a 1,50% ao mês.',
      D: 'Incorreta. 2,25% resulta de calcular 2.700 / 12.000 = 22,5% e mover a vírgula erroneamente em vez de dividir por 15 meses.',
      E: 'Incorreta. 18,0% é a taxa ANUAL equivalente (1,5% × 12), e não a taxa mensal solicitada no enunciado.'
    },
    porqueErrou: {
      0: 'Teste 1,25% a.m.: 12.000 × 0,0125 × 15 = R$ 2.250 (faltam R$ 450 para alcançar R$ 2.700). A taxa correta é 1,50% a.m.',
      1: 'Divida os juros mensais (2.700 ÷ 15 = R$ 180) pelo capital (12.000): 180 ÷ 12.000 = 0,015 = 1,50% a.m.',
      3: '22,5% é a taxa TOTAL acumulada nos 15 meses (2.700 / 12.000); dividindo 22,5% por 15 meses obtém-se 1,50% ao mês!',
      4: 'Pegadinha de unidade: 18% é a taxa AO ANO (1,5% × 12); a questão pediu a taxa MENSAL (1,50% ao mês).'
    }
  },
  {
    id: 'base35_extra200_rlm_025',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Álgebra Elementar • Sistemas Lineares do 1º Grau Aplicados à Rotina Policial',
    question:
      'No pátio de um batalhão da PMPE estão estacionados ao todo 34 veículos operacionais entre viaturas de 4 rodas e motocicletas de 2 rodas. Sabendo-se que a contagem total de rodas em contato com o solo nesses 34 veículos é igual a 104 rodas (desconsiderando estepes), qual é a DIFERENÇA entre o número de viaturas e o número de motocicletas estacionadas?',
    options: [
      '2 veículos.',
      '4 veículos.',
      '16 veículos.',
      '18 veículos.',
      '6 veículos.'
    ],
    correctIndex: 0,
    explanation:
      'Chamando de V o número de viaturas e M o número de motocicletas, montamos o sistema: V + M = 34 e 4V + 2M = 104. Simplificando a segunda equação por 2, temos 2V + M = 52. Subtraindo a primeira da segunda: (2V + M) − (V + M) = 52 − 34 ⇒ V = 18 viaturas. Substituindo na primeira: M = 34 − 18 = 16 motocicletas. Logo, a diferença V − M é 18 − 16 = 2 veículos.',
    fundamentacaoLegal: 'Álgebra Elementar • Resolução de Sistemas Lineares 2×2 do 1º Grau (Adição/Substituição).',
    hint: 'Resolva o sistema V + M = 34 e 4V + 2M = 104, mas leia o final com máxima atenção: a questão pede a DIFERENÇA (V − M), e não o número de viaturas!',
    dicaMacete: 'Atalho da "Falsa Suposição": se os 34 fossem motos, teríamos 68 rodas; sobram 104 − 68 = 36 rodas extras; cada viatura adiciona +2 rodas ⇒ 36 ÷ 2 = 18 viaturas, 16 motos ⇒ diferença = 2!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    passoAPassoConta: [
      '1º passo — Montar o sistema linear com V (viaturas, 4 rodas) e M (motocicletas, 2 rodas): (I) V + M = 34; (II) 4V + 2M = 104.',
      '2º passo — Dividir a equação (II) por 2 para simplificar: (II\') 2V + M = 52.',
      '3º passo — Subtrair (I) de (II\') para eliminar M: (2V + M) - (V + M) = 52 - 34 ⇒ V = 18 viaturas.',
      '4º passo — Substituir V = 18 em (I): 18 + M = 34 ⇒ M = 16 motocicletas.',
      '5º passo — Conferir as rodas: (18 × 4) + (16 × 2) = 72 + 32 = 104 rodas ✓.',
      '6º passo — Responder exatamente ao que foi pedido (DIFERENÇA): V - M = 18 - 16 = 2 veículos (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. São 18 viaturas e 16 motocicletas; logo a diferença é 18 - 16 = 2 veículos.',
      B: 'Incorreta. Resulta de erro algébrico ao isolar V ou M no sistema.',
      C: 'Incorreta. 16 é a quantidade absoluta de motocicletas, e não a diferença pedida no comando.',
      D: 'Incorreta. 18 é a quantidade absoluta de viaturas, caindo na pegadinha de leitura da pergunta final.',
      E: 'Incorreta. Com diferença 6 e soma 34, teríamos 20 viaturas e 14 motos (20×4 + 14×2 = 108 rodas ≠ 104).'
    },
    porqueErrou: {
      1: 'Se a diferença fosse 4 (com soma 34), teríamos 19 viaturas e 15 motos: 19×4 + 15×2 = 76 + 30 = 106 rodas (passou de 104).',
      2: 'Você acertou o número de motocicletas (16), mas o enunciado pediu a DIFERENÇA entre viaturas e motos (18 - 16 = 2)!',
      3: 'Pegadinha clássica da AOCP: você encontrou V = 18 corretamente, mas esqueceu de calcular a DIFERENÇA (18 - 16 = 2)!',
      4: 'Verifique a conta: 20 viaturas e 14 motos dariam 108 rodas; o único par que fecha 104 rodas é 18 e 16 (diferença 2).'
    }
  },

  // =========================================================================
  // NOÇÕES DE INFORMÁTICA (25 QUESTÕES INÉDITAS — BLOCO II)
  // =========================================================================
  {
    id: 'base35_extra200_info_001',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Windows 10/11 • Áreas de Trabalho Virtuais e Produtividade',
    question: 'Um policial militar da seção de planejamento da PMPE utiliza o Windows 11 com múltiplas janelas abertas e deseja criar rapidamente uma nova Área de Trabalho Virtual e alternar entre as áreas criadas usando apenas o teclado. Quais atalhos nativos do Windows executam, respectivamente, a criação de uma nova área de trabalho virtual e a alternância para a área à direita?',
    options: [
      'Win + Ctrl + D e Win + Ctrl + Seta para a Direita.',
      'Alt + Tab e Ctrl + Shift + Seta para a Direita.',
      'Win + Shift + N e Win + Alt + Seta para a Direita.',
      'Win + Tab e Ctrl + Alt + Seta para a Direita.',
      'Ctrl + Shift + D e Win + Seta para a Direita.'
    ],
    correctIndex: 0,
    explanation: 'No Windows 10 e 11, o atalho Win + Ctrl + D cria instantaneamente uma nova Área de Trabalho Virtual; Win + Ctrl + Seta Esquerda/Direita alterna entre as áreas existentes, e Win + Ctrl + F4 fecha a área virtual ativa.',
    fundamentacaoLegal: 'Documentação Oficial Microsoft • Atalhos de Teclado do Windows 10/11',
    hint: 'Todos os atalhos de gestão direta das Áreas de Trabalho Virtuais combinam Win + Ctrl.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Desktop Virtual = Win + Ctrl + (D cria | Setas troca | F4 fecha).',
    analiseAlternativas: {
      A: 'Correta. Win + Ctrl + D cria nova área virtual e Win + Ctrl + Seta Direita navega para a área seguinte.',
      B: 'Incorreta. Alt + Tab alterna janelas na mesma área e Ctrl + Shift + Seta seleciona palavras em editores de texto.',
      C: 'Incorreta. Win + Shift + N não cria áreas de trabalho virtuais.',
      D: 'Incorreta. Win + Tab abre a Visão de Tarefas (Task View), mas não cria diretamente nova área sem clique adicional.',
      E: 'Incorreta. Win + Seta para a Direita realiza o ajuste lateral de janela (Snap Assist), e não troca de área virtual.'
    },
    porqueErrou: {
      1: 'Alt + Tab apenas alterna janelas abertas; gerenciamento de Áreas de Trabalho Virtuais exige Win + Ctrl.',
      2: 'Os atalhos oficiais de desktop virtual no Windows 10/11 são Win + Ctrl + D (criar) e Win + Ctrl + Setas (alternar).',
      3: 'Win + Tab exibe a Visão de Tarefas, mas não cria diretamente uma nova área de trabalho virtual.',
      4: 'Win + Seta para a Direita encaixa a janela atual na metade direita da tela (Snap Assist).'
    }
  },
  {
    id: 'base35_extra200_info_002',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Windows 10/11 • Criptografia de Unidade BitLocker e SmartScreen',
    question: 'Para impedir que terceiros acessem boletins sigilosos armazenados no SSD de um notebook institucional da PMPE em caso de furto do equipamento, o setor de TI ativou o recurso nativo do Windows que criptografa integralmente o volume do disco e integra-se ao chip TPM da placa-mãe. Esse recurso denomina-se:',
    options: [
      'Windows Defender SmartScreen.',
      'BitLocker.',
      'Controle de Conta de Usuário (UAC).',
      'Windows Sandbox.',
      'Restauração do Sistema (Pontos de Restauração).'
    ],
    correctIndex: 1,
    explanation: 'O BitLocker é a ferramenta nativa das edições Pro/Enterprise do Windows destinada à criptografia completa de unidades de disco (FDE), utilizando preferencialmente o chip TPM (Trusted Platform Module) para proteger as chaves contra acesso offline em caso de roubo ou furto do dispositivo.',
    fundamentacaoLegal: 'Microsoft Windows Security • BitLocker Drive Encryption',
    hint: 'Pense em "trancar bits" do disco inteiro contra leitura física fora do sistema.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'BitLocker = Criptografia de Disco + TPM; SmartScreen = Filtro contra sites/downloads maliciosos.',
    analiseAlternativas: {
      A: 'Incorreta. O SmartScreen protege contra sites de phishing e arquivos baixados não reconhecidos/maliciosos.',
      B: 'Correta. O BitLocker criptografa volumes inteiros (disco interno ou unidade removível via BitLocker To Go).',
      C: 'Incorreta. O UAC solicita confirmação/elevação de privilégios administrativos antes de alterações críticas no sistema.',
      D: 'Incorreta. O Windows Sandbox cria um ambiente temporário isolado para testar executáveis suspeitos.',
      E: 'Incorreta. A Restauração do Sistema reverte arquivos de sistema e registro para um estado anterior, sem criptografar o disco.'
    },
    porqueErrou: {
      0: 'SmartScreen filtra URLs de phishing e aplicativos desconhecidos da internet, não criptografa o SSD.',
      2: 'UAC (Controle de Conta de Usuário) bloqueia alterações não autorizadas de privilégio em execução, não protege disco furtado.',
      3: 'Windows Sandbox serve para isolar testes de software descartáveis, não para criptografia de volume.',
      4: 'Restauração do Sistema recupera configurações anteriores do Windows e não oferece proteção criptográfica.'
    }
  },
  {
    id: 'base35_extra200_info_003',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Windows 10/11 • Exclusão de Arquivos e Lixeira',
    question: 'No Explorador de Arquivos do Windows 11, ao selecionar um arquivo localizado em um pendrive (unidade USB removível) e pressionar a tecla Delete (sem segurar Shift), qual é o comportamento padrão do sistema operacional?',
    options: [
      'O arquivo é enviado automaticamente para a Lixeira do disco C: e permanece lá por 30 dias.',
      'O arquivo é ocultado no pendrive com o atributo de sistema, podendo ser recuperado pelo atalho Ctrl + Z após desconectar o USB.',
      'O arquivo é excluído permanentemente sem passar pela Lixeira, mediante caixa de confirmação de exclusão permanente.',
      'O Windows bloqueia a operação e exige que o pendrive seja formatado em NTFS antes de permitir a exclusão.',
      'O arquivo é compactado em formato .ZIP dentro de uma pasta oculta denominada Recycled_USB.'
    ],
    correctIndex: 2,
    explanation: 'Por padrão no Windows, arquivos excluídos de unidades removíveis (pendrives, cartões SD) ou compartilhamentos de rede NÃO vão para a Lixeira: o sistema exibe aviso de exclusão permanente imediatamente, mesmo pressionando apenas Delete.',
    fundamentacaoLegal: 'Sistema de Arquivos Windows • Gerenciamento de Lixeira em Unidades Removíveis',
    hint: 'A Lixeira padrão atua apenas sobre volumes locais fixos (HD/SSD internos), não em pendrives ou pastas de rede.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Pendrive / Rede + Delete = Exclusão PERMANENTE direta (não vai pra Lixeira)!',
    analiseAlternativas: {
      A: 'Incorreta. Unidades removíveis USB não utilizam a Lixeira do disco C:.',
      B: 'Incorreta. O arquivo não é simplesmente ocultado nem recuperável por Ctrl + Z após remoção física.',
      C: 'Correta. Excluir arquivos de pendrives ou pastas de rede elimina permanentemente sem passagem pela Lixeira.',
      D: 'Incorreta. A exclusão funciona normalmente em FAT32, exFAT ou NTFS sem exigir formatação.',
      E: 'Incorreta. Não existe compactação automática em .ZIP na exclusão de arquivos.'
    },
    porqueErrou: {
      0: 'Pegadinha clássica da AOCP! Pendrive e pasta de rede NÃO mandam arquivos para a Lixeira do Windows.',
      1: 'O Windows pergunta se você deseja excluir o item permanentemente; não aplica atributo oculto.',
      3: 'Arquivos podem ser apagados livremente em pendrives FAT32 ou exFAT sem conversão para NTFS.',
      4: 'O sistema nunca gera arquivos .ZIP ao apagar itens.'
    }
  },
  {
    id: 'base35_extra200_info_004',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Microsoft Excel / Calc • Funções SOMASE e Critérios',
    question: 'Em uma planilha do Microsoft Excel (PT-BR), o intervalo A1:A5 contém nomes de batalhões ("1º BPM", "2º BPM", "1º BPM", "3º BPM", "1º BPM") e o intervalo B1:B5 contém as ocorrências atendidas (12, 8, 15, 20, 13). Qual será o valor retornado pela fórmula =SOMASE(A1:A5;"1º BPM";B1:B5)?',
    options: [
      '27',
      '35',
      '68',
      '40',
      '3'
    ],
    correctIndex: 3,
    explanation: 'A função =SOMASE(intervalo_critério; critério; intervalo_soma) soma os valores de B1:B5 cujas linhas correspondentes em A1:A5 sejam iguais a "1º BPM": linhas 1 (12), 3 (15) e 5 (13). Logo: 12 + 15 + 13 = 40.',
    fundamentacaoLegal: 'Microsoft Excel / LibreOffice Calc • Sintaxe da Função SOMASE',
    hint: 'Some apenas as células de B onde a coluna A mostra "1º BPM" (linhas 1, 3 e 5).',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'SOMASE(onde_olhar; "o_que_procurar"; o_que_somar). 12 + 15 + 13 = 40!',
    analiseAlternativas: {
      A: 'Incorreta. 27 corresponde apenas a 12 + 15, esquecendo a linha 5 (13).',
      B: 'Incorreta. 35 não corresponde à soma das ocorrências do 1º BPM.',
      C: 'Incorreta. 68 é a soma de todos os batalhões (12 + 8 + 15 + 20 + 13), ignorando o critério.',
      D: 'Correta. 12 (A1) + 15 (A3) + 13 (A5) = 40.',
      E: 'Incorreta. 3 seria o resultado da função =CONT.SE(A1:A5;"1º BPM"), que conta ocorrências e não soma.'
    },
    porqueErrou: {
      0: 'Você somou apenas A1 (12) + A3 (15) = 27 e esqueceu que A5 também é "1º BPM" (+13 = 40).',
      1: 'Confira os valores das linhas 1, 3 e 5: 12 + 15 + 13 = 40.',
      2: '68 é a SOMA total da coluna B, sem filtrar por "1º BPM".',
      4: '3 seria retornado por CONT.SE (contagem); SOMASE soma os valores da coluna B (40).'
    }
  },
  {
    id: 'base35_extra200_info_005',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Microsoft Excel • Erros de Fórmula (#DIV/0!, #REF!, #NOME?, #N/D, #VALOR!)',
    question: 'Durante a conferência de uma planilha de escala policial no Excel, um militar digitou a fórmula =SOMA(B1:B10) com erro de grafia como =SOMAR(B1:B10). Qual código de erro o Excel exibirá nessa célula?',
    options: [
      '#DIV/0!',
      '#REF!',
      '#VALOR!',
      '#N/D',
      '#NOME?'
    ],
    correctIndex: 4,
    explanation: 'O erro #NOME? ocorre sempre que o Excel não reconhece o texto de uma fórmula — o caso mais clássico é erro de digitação no nome de uma função (como "=SOMAR" em vez de "=SOMA") ou texto sem aspas dentro da fórmula.',
    fundamentacaoLegal: 'Microsoft Excel • Códigos de Erro de Fórmulas',
    hint: 'Qual código literalmente acusa que o NOME da função não foi reconhecido?',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: '#NOME? = nome errado | #REF! = célula apagada | #VALOR! = tipo de dado errado | #N/D = PROCV não achou.',
    analiseAlternativas: {
      A: 'Incorreta. #DIV/0! ocorre apenas quando há divisão por zero ou por célula vazia.',
      B: 'Incorreta. #REF! indica referência inválida (ex.: coluna/linha referenciada foi excluída).',
      C: 'Incorreta. #VALOR! ocorre ao tentar realizar operação aritmética incompatível, como multiplicar número por texto.',
      D: 'Incorreta. #N/D (Não Disponível) aparece tipicamente quando PROCV/CORRESP não localiza o valor pesquisado.',
      E: 'Correta. #NOME? indica função inexistente ou grafada incorretamente ("SOMAR" não existe no Excel PT-BR).'
    },
    porqueErrou: {
      0: '#DIV/0! é exclusivo de divisão por zero.',
      1: '#REF! surge quando a célula/coluna citada na fórmula é deletada.',
      2: '#VALOR! ocorre quando há tipo de dado incompatível na conta (ex.: =A1+"texto").',
      3: '#N/D aparece em buscas sem correspondência (ex.: PROCV).'
    }
  },
  {
    id: 'base35_extra200_info_006',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Microsoft Excel / Calc • Referências Mistas ($A1 e A$1)',
    question: 'Em uma planilha do Excel, a célula C2 contém a fórmula =$A2+B$1. Caso essa fórmula seja copiada e colada (Ctrl + C / Ctrl + V) na célula E5, qual será a fórmula resultante em E5?',
    options: [
      '=$A5+D$1',
      '=$A2+B$1',
      '=$C5+D$4',
      '=A$5+$D1',
      '=$A5+E$1'
    ],
    correctIndex: 0,
    explanation: 'De C2 para E5 houve deslocamento de +2 colunas (C → E) e +3 linhas (2 → 5). Em $A2, a coluna A está travada ($A) e a linha varia (+3 → 5), resultando em $A5. Em B$1, a coluna varia (+2 → D) e a linha 1 está travada ($1), resultando em D$1. Logo: =$A5+D$1.',
    fundamentacaoLegal: 'Microsoft Excel / LibreOffice Calc • Referências Relativas, Absolutas e Mistas',
    hint: 'O cifrão ($) trava SOMENTE o elemento imediatamente à sua direita (coluna ou linha).',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Deslocamento C2 → E5: +2 colunas, +3 linhas. Quem tem $ não mexe; quem não tem $ anda!',
    analiseAlternativas: {
      A: 'Correta. $A mantém-se A, linha 2+3=5 ($A5); coluna B+2=D, $1 mantém-se 1 (D$1).',
      B: 'Incorreta. Isso só ocorreria se a fórmula original tivesse cifrão em tudo (=$A$2+$B$1).',
      C: 'Incorreta. Ignorou as travas de coluna ($A) e de linha ($1).',
      D: 'Incorreta. Inverteu as posições dos cifrões ao copiar, o que nunca acontece.',
      E: 'Incorreta. B avançando 2 colunas vai para D (B → C → D), não para E.'
    },
    porqueErrou: {
      1: 'As referências são MISTAS ($A2 e B$1), não totalmente absolutas; as partes sem $ se ajustam ao copiar.',
      2: 'O cifrão ($) antes de A trava a coluna A, e antes de 1 trava a linha 1.',
      3: 'Copiar fórmulas nunca troca o cifrão de lugar entre letra e número.',
      4: 'C → E são +2 colunas; aplicando +2 em B obtemos D (B+1=C, B+2=D), e não E.'
    }
  },
  {
    id: 'base35_extra200_info_007',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Microsoft Excel • Diferença entre CONT.NÚM e CONT.VALORES',
    question: 'Em uma planilha do Excel, o intervalo A1:A6 possui os seguintes conteúdos: A1=10, A2="PMPE", A3=(vazia), A4=0, A5="2026" (texto formatado como string), A6=VERDADEIRO. Os resultados de =CONT.NÚM(A1:A6) e =CONT.VALORES(A1:A6) serão, respectivamente:',
    options: [
      '3 e 6.',
      '2 e 5.',
      '4 e 5.',
      '2 e 6.',
      '3 e 5.'
    ],
    correctIndex: 1,
    explanation: 'CONT.NÚM conta APENAS células com valores estritamente numéricos: A1 (10) e A4 (0) → total = 2 (textos como "2026" e lógicos como VERDADEIRO em intervalo não entram em CONT.NÚM). Já CONT.VALORES conta todas as células NÃO VAZIAS: A1, A2, A4, A5 e A6 → total = 5 (apenas A3 vazia fica fora).',
    fundamentacaoLegal: 'Microsoft Excel • Funções Estatísticas CONT.NÚM e CONT.VALORES',
    hint: 'Zero (0) é número! Célula vazia não conta em CONT.VALORES; string "2026" e VERDADEIRO não são números em intervalo para CONT.NÚM.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'CONT.NÚM = só números reais (inclui 0). CONT.VALORES = tudo que NÃO está vazio!',
    analiseAlternativas: {
      A: 'Incorreta. Nem "2026" como texto nem a célula vazia A3 entram nessas contagens.',
      B: 'Correta. Apenas A1 (10) e A4 (0) são numéricos (2); cinco células não estão vazias (5).',
      C: 'Incorreta. CONT.NÚM ignora strings e valores booleanos armazenados em intervalos.',
      D: 'Incorreta. A3 está vazia, portanto CONT.VALORES retorna 5 e não 6.',
      E: 'Incorreta. "2026" formatado como texto não é contabilizado por CONT.NÚM em referência de intervalo.'
    },
    porqueErrou: {
      0: 'Lembre-se: texto numérico ("2026") em célula de intervalo não é contado por CONT.NÚM, e A3 vazia não entra em CONT.VALORES.',
      2: 'Em intervalos, CONT.NÚM ignora texto ("PMPE", "2026") e booleanos (VERDADEIRO), contando apenas 10 e 0 (2).',
      3: 'CONT.VALORES ignora células vazias (A3), logo conta 5 células preenchidas.',
      4: 'A5 foi explicitada como texto/string — CONT.NÚM conta apenas números verdadeiros em intervalos (A1 e A4 = 2).'
    }
  },
  {
    id: 'base35_extra200_info_008',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Microsoft Word / LibreOffice Writer • Mala Direta e Controle de Alterações',
    question: 'Um sargento precisa emitir 180 certificados individuais de conclusão de curso no Microsoft Word, mantendo o mesmo modelo visual e alterando automaticamente apenas o nome e a matrícula de cada militar a partir de uma planilha do Excel. Qual recurso nativo do Word automatiza essa tarefa?',
    options: [
      'Controle de Alterações (Guia Revisão).',
      'Pincel de Formatação (Guia Página Inicial).',
      'Mala Direta (Guia Correspondências).',
      'Referência Cruzada (Guia Referências).',
      'Hifenização Automática (Guia Layout).'
    ],
    correctIndex: 2,
    explanation: 'A Mala Direta (Mail Merge), localizada na guia Correspondências do Microsoft Word, mescla um documento-modelo (cartas, certificados, etiquetas, ofícios) com uma fonte de dados externa (como planilha Excel ou lista de contatos), gerando documentos personalizados em lote.',
    fundamentacaoLegal: 'Microsoft Word • Guia Correspondências / Mala Direta',
    hint: 'Mesclar um documento fixo com uma lista variável do Excel (nomes/matrículas) é o objetivo clássico da guia Correspondências.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: '1 modelo + lista Excel = Mala Direta (Correspondências)!',
    analiseAlternativas: {
      A: 'Incorreta. O Controle de Alterações registra edições feitas por revisores para posterior aceitação ou rejeição.',
      B: 'Incorreta. O Pincel de Formatação apenas copia formatação visual (fonte, cor, negrito) de um trecho para outro.',
      C: 'Correta. A Mala Direta integra a base de dados do Excel aos campos de mesclagem do documento Word.',
      D: 'Incorreta. Referência Cruzada cria links internos para títulos, tabelas ou figuras dentro do mesmo documento.',
      E: 'Incorreta. Hifenização controla a quebra silábica de palavras ao final das linhas.'
    },
    porqueErrou: {
      0: 'Controle de Alterações serve para revisão colaborativa de texto, não para gerar certificados em lote.',
      1: 'Pincel de Formatação replica estilos visuais, não puxa dados de planilhas.',
      3: 'Referência Cruzada aponta para elementos internos (ex.: "ver Tabela 2"), não para planilhas externas.',
      4: 'Hifenização apenas divide palavras no fim da margem direita.'
    }
  },
  {
    id: 'base35_extra200_info_009',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Microsoft Word • Sumário Automático e Estilos de Título',
    question: 'Para que o recurso Sumário Automático do Microsoft Word (guia Referências) identifique corretamente os capítulos e subcapítulos de um Manual Operacional da PMPE e atualize os números de página automaticamente, é condição indispensável que o autor:',
    options: [
      'Aplique manualmente negrito, caixa alta e fonte tamanho 14 em todos os títulos.',
      'Insira quebras de página manuais antes de cada parágrafo do texto.',
      'Converta o documento primeiro para o formato PDF/A antes de gerar o sumário.',
      'Aplique Estilos de Título internos (Título 1, Título 2, etc.) ou níveis de tópico aos cabeçalhos desejados.',
      'Ative o modo de exibição Rascunho e proteja o documento contra edição.'
    ],
    correctIndex: 3,
    explanation: 'O Sumário Automático do Word (e do LibreOffice Writer) lê a hierarquia estrutural definida pelos Estilos de Título (Título 1, Título 2, Título 3...) ou níveis de estrutura de tópicos. Formatar apenas manualmente com negrito/tamanho maior não inclui o texto no sumário automático.',
    fundamentacaoLegal: 'Microsoft Word • Guia Referências / Sumário Automático',
    hint: 'O Word não "adivinha" o que é título pela fonte em negrito; ele depende da marcação semântica de Estilos.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Sumário Automático exige ESTILOS (Título 1, Título 2, Título 3) — negrito manual NÃO entra!',
    analiseAlternativas: {
      A: 'Incorreta. Formatação direta manual (negrito/tamanho) não atribui nível hierárquico de tópico para o sumário.',
      B: 'Incorreta. Quebras de página não têm relação com a captura automática de entradas do sumário.',
      C: 'Incorreta. PDF/A é formato de arquivamento final, não pré-requisito para criar sumário no Word.',
      D: 'Correta. Os Estilos de Título (Título 1, 2, 3...) alimentam diretamente o Sumário Automático e o Painel de Navegação.',
      E: 'Incorreta. Proteger o documento impediria a inserção ou atualização do sumário.'
    },
    porqueErrou: {
      0: 'Pegadinha frequente: colocar negrito e fonte 14 manualmente NÃO faz o texto aparecer no Sumário Automático.',
      1: 'Quebras de página apenas empurram texto para a próxima folha.',
      2: 'O sumário é construído ainda no arquivo editável (.docx) usando Estilos de Título.',
      4: 'O modo Rascunho e a proteção contra edição não geram sumário automático.'
    }
  },
  {
    id: 'base35_extra200_info_010',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Protocolos TCP vs UDP',
    question: 'Na arquitetura TCP/IP, aplicações de transmissão de áudio/vídeo ao vivo e chamadas VoIP usadas em centrais de despacho policial priorizam baixa latência em vez de retransmissão de pacotes perdidos, enquanto transferências de arquivos e páginas web exigem entrega ordenada e garantida. Os protocolos da camada de Transporte associados, respectivamente, a esses dois perfis são:',
    options: [
      'TCP e ICMP.',
      'ARP e UDP.',
      'HTTP e FTP.',
      'ICMP e TCP.',
      'UDP e TCP.'
    ],
    correctIndex: 4,
    explanation: 'Na Camada de Transporte: o UDP (User Datagram Protocol) não é orientado à conexão e não realiza retransmissão/confirmação, sendo muito rápido e ideal para streaming ao vivo, VoIP e DNS; já o TCP (Transmission Control Protocol) é orientado à conexão (three-way handshake) e garante entrega confiável e ordenada.',
    fundamentacaoLegal: 'Arquitetura TCP/IP • Camada de Transporte (RFC 793 / RFC 768)',
    hint: 'Note a ordem pedida no enunciado: PRIMEIRO baixa latência/VoIP, DEPOIS entrega ordenada e garantida.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'UDP = Rápido, sem garantia (VoIP/Streaming/DNS). TCP = Confiável, ordenado, Handshake (Web/E-mail/Arquivos).',
    analiseAlternativas: {
      A: 'Incorreta. Inverte a ordem e cita ICMP (protocolo de controle/diagnóstico da camada de Rede/Internet).',
      B: 'Incorreta. ARP atua na resolução de IP para endereço físico MAC, não é protocolo de transporte de streaming.',
      C: 'Incorreta. HTTP e FTP pertencem à camada de Aplicação, não à camada de Transporte.',
      D: 'Incorreta. ICMP é usado em diagnósticos como ping/traceroute, não para transporte de VoIP.',
      E: 'Correta. UDP (rápido, não orientado à conexão) para VoIP/ao vivo e TCP (confiável e ordenado) para arquivos/web.'
    },
    porqueErrou: {
      0: 'Atente-se à ordem "respectivamente": primeiro pediu o protocolo ágil sem retransmissão (UDP) e depois o confiável (TCP).',
      1: 'ARP traduz IP em MAC na rede local; os dois protocolos clássicos da Camada de Transporte são UDP e TCP.',
      2: 'HTTP e FTP são protocolos da camada de Aplicação (que rodam sobre TCP).',
      3: 'ICMP é protocolo de mensagens de controle/erro (camada Internet), usado pelo comando ping.'
    }
  },
  {
    id: 'base35_extra200_info_011',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Diagnóstico (PING, TRACERT e Protocolo ICMP)',
    question: 'Um técnico de redes da PMPE precisa verificar se um servidor de consultas criminais está acessível e mapear cada roteador (salto) percorrido pelos pacotes até o destino. Quais comandos do Prompt do Windows e qual protocolo de controle da camada de Internet estão diretamente associados a esses testes?',
    options: [
      'ping e tracert, utilizando mensagens do protocolo ICMP.',
      'ipconfig e netstat, utilizando exclusivamente o protocolo SMTP.',
      'nslookup e arp, utilizando o protocolo POP3.',
      'chkdsk e format, utilizando o protocolo DHCP.',
      'tasklist e regedit, utilizando o protocolo SNMP.'
    ],
    correctIndex: 0,
    explanation: 'O comando ping testa conectividade e latência (Echo Request/Echo Reply) e o tracert (traceroute no Linux) mapeia a rota salto a salto até o destino manipulando o campo TTL — ambos baseados no protocolo ICMP (Internet Control Message Protocol).',
    fundamentacaoLegal: 'Redes TCP/IP • Utilitários de Diagnóstico Windows e Protocolo ICMP',
    hint: 'Qual dupla de comandos mede resposta de um host e traça a rota até ele?',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'PING (testa resposta) + TRACERT (mostra rota/saltos) = protocolo ICMP!',
    analiseAlternativas: {
      A: 'Correta. ping verifica conectividade/latência e tracert mapeia cada roteador da rota via ICMP.',
      B: 'Incorreta. SMTP é protocolo de envio de e-mails, sem relação com ipconfig ou mapeamento de saltos.',
      C: 'Incorreta. POP3 é protocolo de recebimento de e-mails.',
      D: 'Incorreta. chkdsk e format são utilitários de disco/sistema de arquivos, não de rede.',
      E: 'Incorreta. tasklist lista processos e regedit abre o Editor do Registro do Windows.'
    },
    porqueErrou: {
      1: 'ipconfig mostra a configuração de IP local e SMTP serve apenas para enviar e-mails.',
      2: 'nslookup consulta servidores DNS e POP3 baixa e-mails.',
      3: 'chkdsk verifica erros no disco rígido e format formata volumes.',
      4: 'tasklist e regedit são ferramentas administrativas locais do Windows, não de diagnóstico de rotas.'
    }
  },
  {
    id: 'base35_extra200_info_012',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes Sem Fio • Padrões de Segurança Wi-Fi (WEP, WPA2 e WPA3) e SSID',
    question: 'Ao configurar o roteador Wi-Fi de uma companhia da PMPE, o administrador definiu o nome público da rede (SSID) e escolheu o protocolo criptográfico mais moderno e seguro entre os padrões comerciais atuais, que substitui o antigo handshake vulnerável por SAE (Simultaneous Authentication of Equals) e oferece sigilo perfeito de encaminhamento. Esse protocolo é o:',
    options: [
      'WEP (Wired Equivalent Privacy).',
      'WPA3.',
      'HTTP Basic Auth.',
      'Telnet Wireless.',
      'FTP Anônimo.'
    ],
    correctIndex: 1,
    explanation: 'O WPA3 (Wi-Fi Protected Access 3) é o padrão mais atual e seguro para redes Wi-Fi, substituindo o PSK do WPA2 pelo protocolo SAE (resistente a ataques de dicionário offline) e garantindo Forward Secrecy (sigilo perfeito de encaminhamento). WEP é obsoleto e facilmente quebrável.',
    fundamentacaoLegal: 'Wi-Fi Alliance • Especificação WPA3 / Segurança em Redes Sem Fio',
    hint: 'Evolução da segurança Wi-Fi: WEP (quebrado) → WPA → WPA2 → versão 3.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Segurança Wi-Fi crescente: WEP (pior/obsoleto) < WPA < WPA2 (AES) < WPA3 (mais seguro, SAE)!',
    analiseAlternativas: {
      A: 'Incorreta. WEP é um protocolo antigo, gravemente vulnerável e totalmente obsoleto.',
      B: 'Correta. WPA3 utiliza autenticação SAE e oferece proteção robusta contra ataques de força bruta offline.',
      C: 'Incorreta. HTTP Basic Auth é método de autenticação web em texto codificado Base64, não padrão Wi-Fi.',
      D: 'Incorreta. Telnet é protocolo de acesso remoto em texto claro e não existe "Telnet Wireless" como padrão Wi-Fi.',
      E: 'Incorreta. FTP é protocolo de transferência de arquivos.'
    },
    porqueErrou: {
      0: 'WEP é o padrão mais antigo e inseguro — pode ser quebrado em minutos.',
      2: 'HTTP Basic Auth pertence a requisições web, não à criptografia de rede sem fio.',
      3: 'Telnet transmite credenciais em texto puro e não é protocolo de segurança Wi-Fi.',
      4: 'FTP é protocolo de transferência de arquivos na camada de Aplicação.'
    }
  },
  {
    id: 'base35_extra200_info_013',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Endereço MAC vs Endereço IP e Protocolo ARP',
    question: 'Na comunicação dentro de uma rede local (LAN) Ethernet de um quartel, cada placa de rede possui um identificador físico único de 48 bits gravado de fábrica em notação hexadecimal (ex.: 00:1A:2B:3C:4D:5E), enquanto os dispositivos também recebem endereços lógicos IP. O identificador físico da placa de rede e o protocolo responsável por descobrir esse endereço físico a partir de um IP conhecido na rede local são, respectivamente:',
    options: [
      'Endereço DNS e protocolo DHCP.',
      'Endereço URL e protocolo HTTP.',
      'Endereço MAC e protocolo ARP.',
      'Endereço IPv6 e protocolo SMTP.',
      'Endereço Port e protocolo NAT.'
    ],
    correctIndex: 2,
    explanation: 'O endereço MAC (Media Access Control) é o endereço físico de 48 bits (6 octetos hexadecimais) da interface de rede na Camada de Enlace. O protocolo ARP (Address Resolution Protocol) traduz um endereço lógico IP conhecido no respectivo endereço físico MAC dentro da mesma rede local.',
    fundamentacaoLegal: 'IEEE 802.3 / RFC 826 • Endereçamento MAC e Protocolo ARP',
    hint: 'Endereço físico da placa = MAC; tradutor de IP → MAC na LAN = ARP.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'MAC = físico (48 bits, hex, Enlace). ARP = descobre o MAC a partir do IP!',
    analiseAlternativas: {
      A: 'Incorreta. DNS traduz nomes de domínio em IP e DHCP atribui IPs automaticamente.',
      B: 'Incorreta. URL é endereço de recurso web e HTTP transfere páginas web.',
      C: 'Correta. Endereço MAC (físico, 48 bits) e ARP (resolução de IP para MAC na LAN).',
      D: 'Incorreta. IPv6 é endereço lógico de 128 bits e SMTP envia e-mails.',
      E: 'Incorreta. Portas identificam processos/serviços e NAT traduz endereços IP privados em públicos.'
    },
    porqueErrou: {
      0: 'DNS resolve nomes (ex.: pm.pe.gov.br → IP), não descobre endereço físico MAC.',
      1: 'URL e HTTP operam na camada de Aplicação web.',
      3: 'IPv6 tem 128 bits e é endereço lógico (Camada de Rede), não físico.',
      4: 'NAT traduz IPs privados da LAN para um IP público na Internet.'
    }
  },
  {
    id: 'base35_extra200_info_014',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação (CERT.br) • Ransomware vs Rootkit vs Keylogger',
    question: 'De acordo com a Cartilha de Segurança para Internet do CERT.br, um código malicioso que se infiltra em um servidor policial, criptografa os bancos de dados e exige pagamento de resgate (geralmente em criptomoedas) para fornecer a chave de descriptografia, e outro conjunto de programas projetado especificamente para esconder e assegurar a presença contínua de um invasor com privilégios elevados no sistema são classificados, respectivamente, como:',
    options: [
      'Spyware e Adware.',
      'Worm e Cavalo de Troia.',
      'Keylogger e Phishing.',
      'Ransomware e Rootkit.',
      'Backdoor e Pharming.'
    ],
    correctIndex: 3,
    explanation: 'Segundo o CERT.br, Ransomware torna inacessíveis os dados armazenados (geralmente por criptografia) e exige pagamento de resgate; já o Rootkit é um conjunto de programas e técnicas voltado a esconder e assegurar a presença de um invasor ou de outro malware em um computador comprometido.',
    fundamentacaoLegal: 'Cartilha de Segurança para Internet — CERT.br (Cap. Códigos Maliciosos)',
    hint: '"Ransom" em inglês significa resgate; "Root" + "Kit" remete a esconder acesso privilegiado no sistema.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Ransomware = sequestro/criptografia + resgate | Rootkit = camuflagem/ocultação do invasor!',
    analiseAlternativas: {
      A: 'Incorreta. Spyware monitora atividades da vítima e Adware exibe propagandas indesejadas.',
      B: 'Incorreta. Worm propaga-se automaticamente pela rede explorando vulnerabilidades; Trojan disfarça-se de arquivo legítimo.',
      C: 'Incorreta. Keylogger captura teclas digitadas e Phishing é golpe de engenharia social.',
      D: 'Correta. Ransomware (sequestro digital com resgate) e Rootkit (ocultação persistente do invasor).',
      E: 'Incorreta. Backdoor abre porta de retorno e Pharming corrompe a resolução DNS.'
    },
    porqueErrou: {
      0: 'Spyware espiona e Adware mostra anúncios; nenhum dos dois sequestra arquivos exigindo resgate.',
      1: 'Worm faz autopropagação em rede e Trojan se passa por programa útil.',
      2: 'Keylogger grava o que é digitado no teclado, sem criptografar discos exigindo resgate.',
      4: 'Backdoor permite retorno do invasor, mas a técnica específica de camuflar/esconder a invasão é o Rootkit.'
    }
  },
  {
    id: 'base35_extra200_info_015',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação (CERT.br) • Worm vs Vírus vs Cavalo de Troia',
    question: 'Qual é a diferença técnica fundamental entre um Vírus de computador e um Worm (verme), segundo a classificação oficial do CERT.br cobrada recorrentemente pelo Instituto AOCP?',
    options: [
      'O Vírus propaga-se sozinho pela rede sem hospedeiro, enquanto o Worm depende obrigatoriamente de infectar um arquivo hospedeiro.',
      'O Vírus só ataca sistemas Linux e o Worm só ataca sistemas Windows.',
      'O Worm exige que o usuário clique manualmente em um anexo de e-mail para se multiplicar, ao passo que o Vírus se replica apenas por hardware.',
      'Ambos são sinônimos perfeitos na taxonomia do CERT.br, variando apenas a extensão do arquivo (.exe ou .dll).',
      'O Vírus precisa de um programa ou arquivo hospedeiro e da execução deste para se propagar, enquanto o Worm é autônomo e propaga-se automaticamente pelas redes explorando vulnerabilidades.'
    ],
    correctIndex: 4,
    explanation: 'Para o CERT.br, o Vírus insere cópias de si mesmo em outros arquivos/programas (hospedeiros) e depende da execução desse hospedeiro para se espalhar. Já o Worm não necessita de hospedeiro nem de execução manual direta: explora falhas de rede/serviços e envia cópias de si mesmo automaticamente de máquina em máquina.',
    fundamentacaoLegal: 'Cartilha de Segurança para Internet — CERT.br (Malwares)',
    hint: 'Vírus = parasita (precisa de hospedeiro); Worm = verme autônomo que rasteja pela rede sozinho.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'VÍRUS = precisa de HOSPEDEIRO | WORM = autônomo na REDE (consome banda e recursos)!',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu exatamente os conceitos de Vírus e Worm.',
      B: 'Incorreta. Ambos podem ser desenvolvidos para diversos sistemas operacionais.',
      C: 'Incorreta. O Worm destaca-se justamente pela propagação automática pela rede, sem depender de execução de hospedeiro.',
      D: 'Incorreta. O CERT.br distingue claramente Vírus, Worm, Trojan, Bot, Spyware, Ransomware e Rootkit.',
      E: 'Correta. Distinção exata entre dependência de hospedeiro (Vírus) e autopropagação autônoma em rede (Worm).'
    },
    porqueErrou: {
      0: 'Pegadinha de inversão! Quem depende de hospedeiro é o VÍRUS; quem se propaga sozinho pela rede é o WORM.',
      1: 'Não há exclusividade por sistema operacional entre Vírus e Worm.',
      2: 'Vírus não se replica apenas por hardware e Worm é conhecido pela propagação automática em rede.',
      3: 'Vírus e Worm são categorias distintas no CERT.br.'
    }
  },
  {
    id: 'base35_extra200_info_016',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Engenharia Social (Vishing, Smishing e Baiting)',
    question: 'Um golpista envia mensagens SMS fingindo ser do setor de RH da corporação com um link falso para "atualização cadastral obrigatória", enquanto outro criminoso deixa propositalmente um pendrive etiquetado como "Folha Salarial 2026" no estacionamento do quartel para que algum servidor o conecte na rede interna. Essas duas técnicas de Engenharia Social denominam-se, respectivamente:',
    options: [
      'Smishing e Baiting.',
      'Vishing e Sniffing.',
      'Spoofing e Defacement.',
      'DDoS e SQL Injection.',
      'Ransomware e Keylogging.'
    ],
    correctIndex: 0,
    explanation: 'Smishing (SMS + Phishing) é o golpe de phishing aplicado via mensagens de texto SMS; Baiting ("isca") consiste em oferecer um atrativo físico ou digital (como um pendrive "esquecido" ou download gratuito) para induzir a vítima a executar malware. (Vishing seria por chamada de voz/telefone).',
    fundamentacaoLegal: 'CERT.br / Boas Práticas de Segurança • Técnicas de Engenharia Social',
    hint: 'SMS + Phishing = Smishing; "Bait" em inglês significa isca física ou digital.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'SMS = Smishing | Voz/Telefone = Vishing | Isca (pendrive largado) = Baiting!',
    analiseAlternativas: {
      A: 'Correta. Smishing (phishing via SMS) e Baiting (isca física de pendrive infectado).',
      B: 'Incorreta. Vishing usa ligação de voz (Voice) e Sniffing é interceptação de tráfego na rede.',
      C: 'Incorreta. Spoofing falsifica identidade técnica (IP/e-mail) e Defacement é pichação/desfiguração de sites.',
      D: 'Incorreta. DDoS visa indisponibilidade por sobrecarga e SQL Injection explora falhas em bancos de dados.',
      E: 'Incorreta. São malwares, não os nomes das duas técnicas de engenharia social descritas.'
    },
    porqueErrou: {
      1: 'Vishing vem de Voice (ligação telefônica); quando o golpe chega por SMS chama-se Smishing.',
      2: 'Defacement altera visualmente a página inicial de um site invadido.',
      3: 'DDoS derruba serviços por excesso de requisições e SQL Injection injeta comandos SQL maliciosos.',
      4: 'O pendrive infectado pode até conter malware, mas a técnica psicológica da "isca" é chamada de Baiting.'
    }
  },
  {
    id: 'base35_extra200_info_017',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Função Hash (SHA-256) e Cadeia de Custódia Digital',
    question: 'Ao apreender um vídeo de câmera de segurança em uma ocorrência, a perícia gera um código resumo criptográfico SHA-256 do arquivo original para garantir que qualquer alteração de um único bit no futuro seja imediatamente detectada. Qual princípio da Segurança da Informação é assegurado diretamente por uma função Hash criptográfica?',
    options: [
      'Confidencialidade.',
      'Integridade.',
      'Disponibilidade.',
      'Anonimato absoluto.',
      'Compactação reversível.'
    ],
    correctIndex: 1,
    explanation: 'A função Hash (como SHA-256) é unidirecional (não reversível) e gera uma "impressão digital" única de tamanho fixo para o arquivo. Se apenas um bit for alterado, o hash muda drasticamente — assegurando diretamente o princípio da INTEGRIDADE (não criptografa o conteúdo para sigilo).',
    fundamentacaoLegal: 'Segurança da Informação (NBR ISO/IEC 27001) • Funções Hash e Cadeia de Custódia',
    hint: 'Hash NÃO esconde o conteúdo do arquivo (não dá sigilo) — ele prova que o arquivo NÃO FOI ALTERADO.',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'HASH (SHA-256/MD5) = INTEGRIDADE (prova que não alterou) | Não é reversível!',
    analiseAlternativas: {
      A: 'Incorreta. Confidencialidade é garantida por criptografia (simétrica/assimétrica), não por função Hash.',
      B: 'Correta. O Hash valida que o arquivo permanece íntegro e inalterado desde a coleta.',
      C: 'Incorreta. Disponibilidade depende de redundância, backup e proteção contra falhas/DDoS.',
      D: 'Incorreta. Função Hash não tem finalidade de anonimato de rede.',
      E: 'Incorreta. Função Hash é irreversível (não permite reconstruir o arquivo original a partir do resumo).'
    },
    porqueErrou: {
      0: 'Pegadinha clássica da AOCP! Hash NÃO garante confidencialidade (o arquivo continua legível); ele garante INTEGRIDADE.',
      2: 'Disponibilidade garante que o sistema/arquivo esteja acessível quando necessário.',
      3: 'Anonimato não é o objetivo da geração de hash em prova digital.',
      4: 'Diferente de .ZIP, o hash é uma via de mão única (irreversível).'
    }
  },
  {
    id: 'base35_extra200_info_018',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Certificação Digital • ICP-Brasil, Autoridade Certificadora e Assinatura Digital',
    question: 'No processo de assinatura digital de um boletim de ocorrência eletrônico no âmbito da ICP-Brasil, utilizando criptografia assimétrica, quais chaves são empregadas, respectivamente, pelo policial que ASSINA o documento e pelo destinatário que VALIDA a autenticidade e a integridade dessa assinatura?',
    options: [
      'Chave pública do destinatário para assinar e chave privada do remetente para validar.',
      'Chave simétrica única compartilhada tanto para assinar quanto para validar.',
      'Chave privada do remetente (assinante) para assinar e chave pública do remetente para validar.',
      'Chave pública do remetente para assinar e chave privada da Autoridade Certificadora para validar.',
      'Chave privada do destinatário para assinar e chave pública da rede Wi-Fi para validar.'
    ],
    correctIndex: 2,
    explanation: 'Na Assinatura Digital (autenticidade + integridade + não repúdio): o assinante gera o hash do documento e o cifra com a SUA própria CHAVE PRIVADA. Qualquer destinatário valida a assinatura utilizando a CHAVE PÚBLICA do assinante (constante no certificado emitido pela Autoridade Certificadora).',
    fundamentacaoLegal: 'MP nº 2.200-2/2001 (ICP-Brasil) • Criptografia Assimétrica e Assinatura Digital',
    hint: 'Só o dono possui a chave privada — por isso assinar com a própria chave privada prova que foi ele (não repúdio)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'ASSINAR = Chave PRIVADA do Remetente → VALIDAR = Chave PÚBLICA do Remetente! (Para SIGILO é o inverso: Pública do Destinatário → Privada do Destinatário).',
    analiseAlternativas: {
      A: 'Incorreta. Usar chave pública do destinatário garante confidencialidade (sigilo), não assinatura digital.',
      B: 'Incorreta. Assinatura digital usa criptografia assimétrica (par de chaves), não chave simétrica única.',
      C: 'Correta. Assina com a chave privada do autor e qualquer pessoa verifica com a chave pública do autor.',
      D: 'Incorreta. A chave privada da AC assina certificados digitais, não valida diretamente a assinatura com chave pública invertida.',
      E: 'Incorreta. O destinatário jamais entrega sua chave privada a terceiros.'
    },
    porqueErrou: {
      0: 'Você confundiu SIGILO com ASSINATURA: para sigilo usa-se a pública do destinatário; para ASSINAR usa-se a PRIVADA do remetente.',
      1: 'Chave simétrica não garante irretratabilidade (não repúdio), pois ambos possuem a mesma chave.',
      3: 'A chave pública do remetente nunca serve para assinar (qualquer um teria acesso a ela).',
      4: 'Chave privada é pessoal e intransferível — nunca é usada por outra pessoa.'
    }
  },
  {
    id: 'base35_extra200_info_019',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Backup e Contingência • Regra 3-2-1 de Backup',
    question: 'Para proteger os sistemas críticos de despacho policial contra incêndios, falhas de disco e ataques de ransomware, as boas práticas de segurança recomendam a chamada "Regra de Backup 3-2-1". O que significam, respectivamente, os números 3, 2 e 1 dessa regra?',
    options: [
      '3 senhas por usuário, 2 antivírus simultâneos e 1 firewall físico.',
      '3 backups por hora, 2 pendrives na mesma sala e 1 impressão em papel.',
      '3 firewalls em cascata, 2 roteadores Wi-Fi e 1 servidor local.',
      '3 cópias dos dados (original + 2 backups), armazenadas em 2 tipos de mídia diferentes, sendo pelo menos 1 cópia fora do local físico (off-site / nuvem).',
      '3 discos no mesmo computador (RAID 0), 2 senhas administrativas e 1 cabo de rede blindado.'
    ],
    correctIndex: 3,
    explanation: 'A Regra 3-2-1 de Backup é padrão clássico de continuidade de negócios: manter 3 cópias dos dados (os dados em produção + 2 cópias de backup), em pelo menos 2 mídias/dispositivos distintos (ex.: servidor NAS + fita/disco externo), com no mínimo 1 cópia mantida externamente (off-site ou nuvem isolada contra sinistros locais e ransomware).',
    fundamentacaoLegal: 'Boas Práticas de Segurança da Informação / CERT.br • Estratégias de Backup',
    hint: '3 cópias, 2 mídias distintas, 1 fora do prédio (off-site).',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Regra 3-2-1: 3 cópias • 2 mídias diferentes • 1 fora do local (off-site/nuvem)!',
    analiseAlternativas: {
      A: 'Incorreta. Ter dois antivírus residentes simultâneos inclusive causa conflito e degradação do sistema.',
      B: 'Incorreta. Guardar cópias na mesma sala não protege contra incêndio ou furto físico.',
      C: 'Incorreta. A regra 3-2-1 trata especificamente de cópias de segurança (backup), não de firewalls.',
      D: 'Correta. Definição exata da estratégia 3-2-1 (3 cópias, 2 mídias diferentes, 1 cópia off-site).',
      E: 'Incorreta. RAID 0 sequer oferece redundância (se 1 disco falhar, perde-se tudo).'
    },
    porqueErrou: {
      0: '3-2-1 refere-se a cópias de segurança (backup), não a quantidade de senhas ou antivírus.',
      1: 'Se as cópias ficam na mesma sala física, um incêndio destrói tudo.',
      2: 'A regra 3-2-1 é de backup de dados, não de topologia de firewalls.',
      4: 'RAID não substitui backup (especialmente RAID 0, que não tem tolerância a falhas).'
    }
  },
  {
    id: 'base35_extra200_info_020',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Navegadores Web (Chrome/Edge/Firefox) • Atalhos de Teclado e Cache',
    question: 'Um policial pesquisava legislação no Google Chrome e fechou por engano uma aba importante; em seguida, ao reabri-la, quis forçar o recarregamento completo da página ignorando o cache local armazenado no navegador. Quais atalhos realizam, respectivamente, a reabertura da última aba fechada e a atualização forçada sem cache?',
    options: [
      'Ctrl + T e F2.',
      'Ctrl + W e Alt + F4.',
      'Ctrl + H e Ctrl + R.',
      'Ctrl + J e Shift + Delete.',
      'Ctrl + Shift + T e Ctrl + F5 (ou Ctrl + Shift + R).'
    ],
    correctIndex: 4,
    explanation: 'Nos principais navegadores (Chrome, Edge e Firefox), Ctrl + Shift + T reabre imediatamente a última guia fechada (na ordem inversa de fechamento), e Ctrl + F5 (ou Ctrl + Shift + R) recarrega a página ignorando o conteúdo armazenado em cache local.',
    fundamentacaoLegal: 'Documentação Oficial Google Chrome / Microsoft Edge / Mozilla Firefox',
    hint: 'Ctrl + T abre nova aba em branco; com Shift no meio (Ctrl + Shift + T) ressuscita a aba fechada!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Ctrl+Shift+T = ressuscita aba fechada | Ctrl+F5 = recarrega limpando cache da página!',
    analiseAlternativas: {
      A: 'Incorreta. Ctrl + T abre uma nova guia em branco e F2 renomeia arquivos no Windows (não atualiza navegador).',
      B: 'Incorreta. Ctrl + W fecha a aba atual e Alt + F4 fecha toda a janela do navegador.',
      C: 'Incorreta. Ctrl + H abre o Histórico e Ctrl + R faz recarregamento normal (usando cache).',
      D: 'Incorreta. Ctrl + J abre a aba de Downloads.',
      E: 'Correta. Ctrl + Shift + T reabre a guia fechada e Ctrl + F5 (ou Ctrl + Shift + R) força reload sem cache.'
    },
    porqueErrou: {
      0: 'Ctrl + T abre guia nova vazia; para reabrir a fechada é preciso adicionar Shift (Ctrl + Shift + T).',
      1: 'Ctrl + W fecha a guia atual em vez de reabri-la.',
      2: 'Ctrl + H abre o Histórico completo, não reabre instantaneamente a última guia fechada.',
      3: 'Ctrl + J abre a lista de Downloads do navegador.'
    }
  },
  {
    id: 'base35_extra200_info_021',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes e Segurança • Proxy Reverso, Proxy de Cache e Navegação Corporativa',
    question: 'Na rede administrativa da PMPE, todo o tráfego web dos computadores das seções passa por um servidor intermediário configurado para filtrar acessos a sites não autorizados, registrar logs de navegação e armazenar temporariamente páginas frequentemente acessadas para acelerar a resposta. Esse servidor intermediário denomina-se:',
    options: [
      'Servidor Proxy.',
      'Servidor DHCP.',
      'Servidor NTP.',
      'Repetidor Passivo.',
      'Modem ADSL.'
    ],
    correctIndex: 0,
    explanation: 'O Servidor Proxy atua como intermediário entre os clientes da rede interna e a Internet, realizando filtragem de conteúdo, controle de acesso, registro de auditoria (logs), ocultação dos IPs internos e cache de objetos web para economizar banda.',
    fundamentacaoLegal: 'Redes de Computadores • Serviços Intermediários (Servidor Proxy)',
    hint: 'Qual servidor atua "como procurador/intermediário" entre os computadores dos usuários e a Internet?',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'PROXY = intermediário da rede (filtra sites + faz cache + registra logs de acesso)!',
    analiseAlternativas: {
      A: 'Correta. O Servidor Proxy intermedia requisições web, aplicando filtros de conteúdo, logs e cache.',
      B: 'Incorreta. O DHCP distribui automaticamente endereços IP, máscara, gateway e DNS aos dispositivos.',
      C: 'Incorreta. O NTP (Network Time Protocol) sincroniza o relógio/horário dos computadores da rede.',
      D: 'Incorreta. Repetidor atua na Camada Física apenas regenerando o sinal elétrico/óptico.',
      E: 'Incorreta. Modem faz modulação/demodulação de sinal de acesso à operadora, sem função de proxy corporativo.'
    },
    porqueErrou: {
      1: 'DHCP apenas entrega configurações de IP automaticamente na rede.',
      2: 'NTP sincroniza data e hora dos servidores e estações.',
      3: 'Repetidor opera na Camada 1 (Física) e não filtra sites nem faz cache HTTP.',
      4: 'Modem apenas converte sinais entre a linha da operadora e a rede local.'
    }
  },
  {
    id: 'base35_extra200_info_022',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Transferência Segura de Arquivos • FTP vs SFTP e HTTP vs HTTPS',
    question: 'Um analista de TI precisa transferir relatórios sigilosos para um servidor remoto substituindo o protocolo FTP tradicional — que transmite usuário, senha e dados em texto claro — por uma alternativa segura encapsulada em túnel SSH na porta padrão 22. Esse protocolo denomina-se:',
    options: [
      'TFTP.',
      'SFTP.',
      'SNMP.',
      'Telnet.',
      'POP3.'
    ],
    correctIndex: 1,
    explanation: 'O SFTP (SSH File Transfer Protocol) realiza transferência segura de arquivos utilizando um túnel criptografado pelo protocolo SSH (porta padrão TCP 22), protegendo credenciais e dados contra interceptação (sniffing).',
    fundamentacaoLegal: 'Arquitetura TCP/IP • Protocolos Seguros de Aplicação (SFTP / SSH)',
    hint: 'Transferência de arquivos (FTP) protegida sobre SSH na porta 22.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'FTP = texto claro (20/21) | SFTP = FTP seguro sobre SSH (porta 22)!',
    analiseAlternativas: {
      A: 'Incorreta. TFTP (Trivial FTP) é versão simplificada sobre UDP (porta 69), SEM criptografia nem autenticação.',
      B: 'Correta. SFTP usa túnel criptografado SSH na porta padrão 22.',
      C: 'Incorreta. SNMP é protocolo de gerenciamento e monitoramento de equipamentos de rede.',
      D: 'Incorreta. Telnet é protocolo de terminal remoto inseguro em texto claro (porta 23).',
      E: 'Incorreta. POP3 é protocolo de recebimento de e-mails (porta 110).'
    },
    porqueErrou: {
      0: 'Pegadinha! TFTP é "Trivial FTP" (mais simples e ainda mais inseguro, via UDP 69), não seguro.',
      2: 'SNMP monitora roteadores/switches, não transfere relatórios sigilosos sobre SSH.',
      3: 'Telnet transmite tudo em texto aberto (inseguro); seu substituto seguro é o SSH.',
      4: 'POP3 serve para baixar mensagens de correio eletrônico.'
    }
  },
  {
    id: 'base35_extra200_info_023',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Microsoft Excel • Funções Lógicas E / OU Combinadas com SE',
    question: 'Em uma planilha do Excel usada no TAF da PMPE, o candidato só é considerado "APTO" se obtiver nota ≥ 7 na corrida (célula B2) E nota ≥ 7 na barra fixa (célula C2). Sabendo que B2 = 8 e C2 = 6, qual fórmula expressa corretamente essa regra e qual será o resultado exibido?',
    options: [
      '=SE(OU(B2>=7;C2>=7);"APTO";"INAPTO") → retorna "APTO".',
      '=SE(E(B2>7;C2>7);"APTO";"INAPTO") → retorna "APTO".',
      '=SE(E(B2>=7;C2>=7);"APTO";"INAPTO") → retorna "INAPTO".',
      '=SE(OU(B2>=7;C2>=7);"INAPTO";"APTO") → retorna "APTO".',
      '=SE(E(B2<=7;C2<=7);"APTO";"INAPTO") → retorna "INAPTO".'
    ],
    correctIndex: 2,
    explanation: 'Como o edital exige AMBAS as condições simultaneamente (nota ≥ 7 em B2 E nota ≥ 7 em C2), deve-se usar a função lógica E(B2>=7;C2>=7). Para B2=8 (VERDADEIRO) e C2=6 (FALSO), E(VERDADEIRO;FALSO) resulta em FALSO, disparando o 3º argumento de SE: "INAPTO".',
    fundamentacaoLegal: 'Microsoft Excel / LibreOffice Calc • Funções Lógicas SE, E, OU',
    hint: 'Exigir os dois critérios ao mesmo tempo usa E(...), com sinal >= (maior ou igual). Como C2=6 falhou, o resultado é INAPTO.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'E(...) exige TUDO verdadeiro; OU(...) aceita apenas UM verdadeiro. Atenção ao ">=" vs ">"!',
    analiseAlternativas: {
      A: 'Incorreta. OU(...) aprovaria quem passou em apenas uma prova, violando a regra do enunciado.',
      B: 'Incorreta. Além de usar ">" em vez de ">=", para B2=8 e C2=6 jamais retornaria "APTO".',
      C: 'Correta. Sintaxe exata =SE(E(B2>=7;C2>=7);"APTO";"INAPTO") e resultado exato "INAPTO" (pois 6 < 7).',
      D: 'Incorreta. A condição e a ordem dos resultados estão invertidas e erradas para o critério exigido.',
      E: 'Incorreta. Usou "<=" (menor ou igual), aprovando quem tirasse notas baixas.'
    },
    porqueErrou: {
      0: 'OU exige apenas uma condição verdadeira; o enunciado exigiu AMBAS (conectivo E).',
      1: 'Note que 6 não é maior que 7, então o resultado jamais seria "APTO", além de faltar o sinal "=" em ">=".',
      3: 'OU não representa a obrigatoriedade simultânea nas duas provas.',
      4: 'O operador "<=" significa "menor ou igual", o oposto de "maior ou igual" (>=).'
    }
  },
  {
    id: 'base35_extra200_info_024',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Editores de Texto • PDF/A, Cabeçalho Diferente na 1ª Página e Quebra de Seção',
    question: 'Ao elaborar o relatório anual de produtividade da PMPE no Microsoft Word, o oficial deseja que a capa (página 1) NÃO exiba numeração nem cabeçalho, que as páginas 2 a 4 tenham orientação Retrato e que a página 5 (mapa tático largo) fique isoladamente em orientação Paisagem. Quais recursos permitem obter esse resultado no mesmo arquivo .docx?',
    options: [
      'Apenas inserir Quebra de Página (Ctrl + Enter) antes da página 5 e ocultar o rodapé com espaços em branco.',
      'Ativar a opção "Colunas" na guia Layout e alterar o zoom da página 5 para 50%.',
      'Converter a página 5 em nota de rodapé e aplicar recuo negativo nas margens.',
      'Ativar "Primeira página diferente" nas opções de Cabeçalho/Rodapé e inserir Quebras de Seção (Próxima Página) delimitando a página 5 para alterar sua orientação para Paisagem.',
      'Não é possível misturar orientações Retrato e Paisagem dentro do mesmo documento no Microsoft Word.'
    ],
    correctIndex: 3,
    explanation: 'No Microsoft Word (e Writer), "Primeira página diferente" suprime o cabeçalho/rodapé apenas da capa (página 1), enquanto Quebras de Seção (Próxima Página) permitem aplicar configurações independentes de página — como orientação Paisagem — em apenas uma seção isolada do mesmo arquivo.',
    fundamentacaoLegal: 'Microsoft Word • Layout de Página, Quebras de Seção e Cabeçalho/Rodapé',
    hint: 'Mudar orientação (Retrato ↔ Paisagem) em apenas uma parte do documento EXIGE Quebra de Seção, nunca Quebra de Página simples.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Misturar Retrato e Paisagem no mesmo arquivo = QUEBRA DE SEÇÃO (Próxima Página)!',
    analiseAlternativas: {
      A: 'Incorreta. Quebra de Página simples mantém a mesma seção; trocar para Paisagem viraria o documento inteiro.',
      B: 'Incorreta. Colunas e zoom não alteram a orientação de impressão da folha.',
      C: 'Incorreta. Notas de rodapé não permitem alternar orientação da página.',
      D: 'Correta. Combina exatamente "Primeira página diferente" (capa limpa) com Quebras de Seção (página 5 em Paisagem).',
      E: 'Incorreta. É perfeitamente possível combinar Retrato e Paisagem no mesmo documento usando Quebras de Seção.'
    },
    porqueErrou: {
      0: 'Quebra de Página (Ctrl + Enter) NÃO isola a orientação da página; para isso é obrigatório usar Quebra de SEÇÃO.',
      1: 'Zoom altera apenas a visualização na tela, não a orientação da página.',
      2: 'Notas de rodapé são referências no pé da página, sem relação com orientação Paisagem.',
      4: 'O Word permite sim páginas em Retrato e Paisagem no mesmo arquivo, desde que separadas por Quebra de Seção.'
    }
  },
  {
    id: 'base35_extra200_info_025',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação e LGPD • URLs Homógrafas, Phishing e Proteção de Dados',
    question: 'Um servidor da PMPE recebeu um e-mail aparentemente oficial direcionando-o ao endereço "https://pmpe-gov-br.suporte-acesso.xyz/login", exibindo cadeado verde (HTTPS) na barra do navegador. Sobre esse cenário, assinale a afirmação tecnicamente CORRETA segundo as orientações do CERT.br:',
    options: [
      'A presença do cadeado (HTTPS) garante automaticamente que o site é legítimo, oficial e livre de golpes de phishing.',
      'O domínio principal real do site é "pmpe-gov-br", pois aparece primeiro logo após "https://".',
      'Sites maliciosos jamais conseguem obter certificados SSL/TLS válidos para exibir HTTPS no navegador.',
      'O cadeado HTTPS indica que a senha digitada é validada diretamente pelo banco de dados do Governo de Pernambuco.',
      'O cadeado (HTTPS) garante apenas que a comunicação até aquele servidor é criptografada, mas NÃO garante legitimidade: o domínio real é "suporte-acesso.xyz" e trata-se de típico golpe de phishing.'
    ],
    correctIndex: 4,
    explanation: 'O protocolo HTTPS (cadeado) assegura apenas que o tráfego entre o navegador e o servidor acessado está criptografado (TLS). Criminosos obtêm certificados gratuitos facilmente para páginas de phishing. Além disso, o domínio real fica imediatamente antes da primeira barra simples ("suporte-acesso.xyz"); "pmpe-gov-br" é apenas um subdomínio enganoso.',
    fundamentacaoLegal: 'Cartilha de Segurança CERT.br • Phishing, Análise de URLs e HTTPS',
    hint: 'Cadeado = túnel criptografado (inclusive para um site golpista!). Olhe sempre o domínio principal logo antes da barra "/login".',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_extra_200_base35',
    dicaMacete: 'Cadeado HTTPS ≠ Site Seguro/Oficial! Olhe o domínio REAL imediatamente antes da barra "/" ("suporte-acesso.xyz")!',
    analiseAlternativas: {
      A: 'Incorreta. Grande mito cobrado em concurso: o cadeado HTTPS não certifica honestidade nem oficialidade do site.',
      B: 'Incorreta. "pmpe-gov-br" é apenas um subdomínio criado pelo atacante dentro do domínio real "suporte-acesso.xyz".',
      C: 'Incorreta. Atacantes emitem certificados TLS gratuitos (ex.: Let’s Encrypt) em minutos para páginas falsas.',
      D: 'Incorreta. O cadeado apenas indica TLS com o servidor da URL acessada, não autenticação governamental.',
      E: 'Correta. Explica com precisão o limite do HTTPS e identifica o domínio real ("suporte-acesso.xyz") do phishing.'
    },
    porqueErrou: {
      0: 'Pegadinha clássica da AOCP! Mais de 80% dos sites de phishing hoje usam cadeado HTTPS!',
      1: 'A leitura do domínio real vai da direita para a esquerda antes da barra "/": o domínio real é "suporte-acesso.xyz", não "pmpe-gov-br".',
      2: 'Qualquer pessoa pode emitir um certificado HTTPS gratuito para um domínio recém-registrado.',
      3: 'HTTPS apenas criptografa o envio da sua senha — que neste caso irá criptografada direto para o golpista!'
    }
  }
];
