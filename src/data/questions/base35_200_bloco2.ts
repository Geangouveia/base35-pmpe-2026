import type { QuizQuestion } from '../../types/game';

/**
 * CADERNO BASE35 200 — BLOCO II (50 QUESTÕES INÉDITAS INSTITUTO AOCP • PMPE 2026 SOLDADO)
 * - 25 Questões de Raciocínio Lógico-Matemático (base35_200_rlm_001 a base35_200_rlm_025)
 * - 25 Questões de Noções de Informática (base35_200_info_001 a base35_200_info_025)
 * Autoria 100% individual, matemática conferida passo a passo e zero repetição no acervo.
 */
export const BASE35_200_BLOCO2: QuizQuestion[] = [
  // =========================================================================
  // RACIOCÍNIO LÓGICO-MATEMÁTICO (25 QUESTÕES)
  // =========================================================================
  {
    id: 'base35_200_rlm_001',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Estruturas Lógicas • Proposições Simples, Compostas e Sentenças Não Proposicionais',
    question:
      'Em uma aula de revisão voltada ao concurso de Soldado da PMPE, o instrutor listou quatro sentenças no quadro:\nI. "Recife é a capital de Pernambuco e o Cabo de Santo Agostinho integra a Região Metropolitana."\nII. "Confira imediatamente o lacre da caixa de munições no paiol!"\nIII. "Esta frase que você está lendo agora é falsa."\nIV. "O número natural k satisfaz a inequação 2k + 3 > 15."\nConsiderando os fundamentos da lógica proposicional clássica, assinale a alternativa correta.',
    options: [
      'As sentenças I e IV são proposições lógicas, pois ambas possuem verbo e sentido completo.',
      'Apenas as sentenças I e III são proposições lógicas, sendo III valorada como falsa.',
      'Apenas a sentença I constitui proposição lógica, classificando-se como composta por duas proposições simples ligadas por conjunção.',
      'As sentenças I, II e IV são proposições lógicas, enquanto apenas a sentença III é excluída por ser paradoxal.',
      'A sentença I é uma proposição lógica simples, pois expressa um único fato geográfico verdadeiro.'
    ],
    correctIndex: 2,
    explanation:
      'Na lógica bivalente clássica, somente orações declarativas fechadas suscetíveis de receber exatamente um valor lógico (Verdadeiro ou Falso) são proposições. A sentença I reúne duas proposições simples independentes ligadas pelo conectivo "e" (conjunção), configurando proposição composta. A sentença II é imperativa (ordem), a III é um paradoxo autorreferente (não admite V nem F sem contradição) e a IV é sentença aberta com variável livre k sem quantificador.',
    fundamentacaoLegal: 'Lógica Proposicional Clássica • Princípios da Bivalência, Não Contradição e Terceiro Excluído.',
    hint: 'Elimine frases imperativas, paradoxos e expressões com variável livre não quantificada; depois conte quantos verbos/orações declarativas há na frase restante.',
    dicaMacete: 'Não são proposições: PI-E-O-A-P (Perguntas, Imperativas, Exclamativas, Optativas, Abertas com x/k/ele e Paradoxos).',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Avaliar I: "Recife é a capital de Pernambuco" (P, declarativa fechada) + conectivo "e" (∧) + "o Cabo de Santo Agostinho integra a Região Metropolitana" (Q, declarativa fechada). Logo, I é proposição lógica COMPOSTA.',
      '2º passo — Avaliar II: "Confira imediatamente..." está no modo imperativo (ordem). Frases imperativas não podem ser julgadas como V ou F; não é proposição.',
      '3º passo — Avaliar III: "Esta frase... é falsa" gera contradição ao assumir V (seria F) e ao assumir F (seria V). Trata-se de paradoxo; não é proposição.',
      '4º passo — Avaliar IV: "2k + 3 > 15" depende do valor atribuído à variável livre k (sem quantificador "para todo" ou "existe"). Trata-se de sentença aberta; não é proposição.',
      '5º passo — Conclusão: apenas I é proposição lógica e ela é composta por 2 proposições simples em conjunção (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. A sentença IV é uma sentença aberta porque a variável k não foi quantificada nem substituída por um valor específico.',
      B: 'Incorreta. A sentença III é o paradoxo do mentiroso: atribuir valor F a torna verdadeira, violando a consistência lógica.',
      C: 'Correta. Somente I é proposição lógica, sendo composta pelas proposições simples P e Q unidas pelo conectivo de conjunção ("e").',
      D: 'Incorreta. Nem frases imperativas (II) nem sentenças abertas (IV) admitem valoração lógica única.',
      E: 'Incorreta. A sentença I apresenta duas orações declarativas independentes ligadas pelo conectivo "e", sendo composta e não simples.'
    },
    porqueErrou: {
      0: 'A sentença IV contém a incógnita livre "k": sem saber quem é k (ou sem um quantificador), não há como dizer se 2k + 3 > 15 é V ou F.',
      1: 'Paradoxos como "Esta frase é falsa" não são proposições falsas; eles ficam fora do conjunto das proposições lógicas.',
      3: 'Ordens no imperativo (II) e inequações com variável livre (IV) jamais recebem valor lógico V ou F.',
      4: 'O conectivo "e" une duas afirmações independentes (duas orações com verbos distintos), caracterizando proposição composta.'
    }
  },
  {
    id: 'base35_200_rlm_002',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Tabela-Verdade • Valoração de Proposições Compostas e Conectivos',
    question:
      'Sabendo-se que a proposição composta (P ∧ ~Q) → (R ∨ Q) assume valor lógico FALSO, determine os valores lógicos únicos de P, Q e R e avalie a proposição (P ↔ R) ⊻ (~Q ∧ P), em que o símbolo ⊻ representa a disjunção exclusiva ("ou... ou..."). Assinale a alternativa correta.',
    options: [
      'P é verdadeira, Q é falsa, R é falsa e a proposição avaliada tem valor lógico Verdadeiro.',
      'P é verdadeira, Q é falsa, R é falsa e a proposição avaliada tem valor lógico Falso.',
      'P é verdadeira, Q é verdadeira, R é falsa e a proposição avaliada tem valor lógico Verdadeiro.',
      'P é falsa, Q é falsa, R é falsa e a proposição avaliada tem valor lógico Falso.',
      'P é verdadeira, Q é falsa, R é verdadeira e a proposição avaliada tem valor lógico Verdadeiro.'
    ],
    correctIndex: 0,
    explanation:
      'Uma condicional só é falsa quando o antecedente é verdadeiro e o consequente é falso (Vera Fischer). Assim, (P ∧ ~Q) = V impõe P = V e ~Q = V (logo Q = F); já (R ∨ Q) = F impõe R = F e Q = F. Substituindo em (P ↔ R) ⊻ (~Q ∧ P): (V ↔ F) = F e (V ∧ V) = V; como a disjunção exclusiva é verdadeira quando os lados têm valores distintos (F ⊻ V), o resultado final é Verdadeiro.',
    fundamentacaoLegal: 'Tabela-Verdade dos Conectivos Lógicos (Conjunção, Disjunção, Condicional, Bicondicional e Disjunção Exclusiva).',
    hint: 'Comece pela condicional falsa: antecedente obrigatoriamente V e consequente obrigatoriamente F.',
    dicaMacete: 'Condicional falsa = V → F ("Vera Fischer é Falsa"). Disjunção exclusiva (⊻) = verdadeira quando os valores são DIFERENTES.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Condicional falsa: para (P ∧ ~Q) → (R ∨ Q) ser F, devemos ter (P ∧ ~Q) = V e (R ∨ Q) = F.',
      '2º passo — Analisar a conjunção verdadeira (P ∧ ~Q) = V: ambas as partes precisam ser V, logo P = V e ~Q = V, o que implica Q = F.',
      '3º passo — Analisar a disjunção falsa (R ∨ Q) = F: ambas as partes precisam ser F, logo R = F e Q = F (totalmente compatível com o 2º passo).',
      '4º passo — Avaliar (P ↔ R): substituindo P = V e R = F, obtemos (V ↔ F) = F (a bicondicional exige valores iguais para ser V).',
      '5º passo — Avaliar (~Q ∧ P): como Q = F, temos ~Q = V; logo (V ∧ V) = V.',
      '6º passo — Resultado final: F ⊻ V = V, pois na disjunção exclusiva valores lógicos diferentes resultam em Verdadeiro (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. Obtêm-se P = V, Q = F e R = F, resultando em (V ↔ F) ⊻ (V ∧ V) = F ⊻ V = V.',
      B: 'Incorreta. Os valores de P, Q e R estão corretos, mas o candidato confundiu a disjunção exclusiva (⊻) com conjunção ou bicondicional.',
      C: 'Incorreta. Se Q fosse verdadeira, ~Q seria falsa e o antecedente (P ∧ ~Q) seria falso, tornando a condicional verdadeira.',
      D: 'Incorreta. Se P fosse falsa, o antecedente (P ∧ ~Q) seria falso e a condicional seria verdadeira, contrariando o enunciado.',
      E: 'Incorreta. Se R fosse verdadeira, o consequente (R ∨ Q) seria verdadeiro, impedindo que a condicional fosse falsa.'
    },
    porqueErrou: {
      1: 'Você acertou P, Q e R, mas errou a etapa final: na disjunção exclusiva (⊻), F ⊻ V é VERDADEIRO porque os dois lados têm valores opostos.',
      2: 'Com Q = V, teríamos ~Q = F e a conjunção (P ∧ ~Q) ficaria falsa, o que não torna a condicional falsa.',
      3: 'Para a conjunção (P ∧ ~Q) ser verdadeira, P obrigatoriamente precisa ser verdadeira.',
      4: 'Na disjunção (R ∨ Q) = F, tanto R quanto Q devem ser falsas; se R fosse V, o consequente ficaria verdadeiro.'
    }
  },
  {
    id: 'base35_200_rlm_003',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Tautologia, Contradição e Contingência',
    question:
      'Ao estudar a classificação das fórmulas proposicionais por meio da tabela-verdade, um candidato ao cargo de Soldado da PMPE analisou as duas fórmulas a seguir:\nFórmula I: [(P → Q) ∧ (Q → R)] → (P → R)\nFórmula II: (P ∨ ~Q) ∧ (~P ∧ Q)\nAssinale a alternativa que classifica corretamente as Fórmulas I e II, nessa ordem.',
    options: [
      'Uma contingência e uma contradição.',
      'Uma tautologia e uma contingência.',
      'Uma contradição e uma tautologia.',
      'Duas tautologias.',
      'Uma tautologia e uma contradição.'
    ],
    correctIndex: 4,
    explanation:
      'A Fórmula I expressa a lei do Silogismo Hipotético (transitividade da condicional), resultando em Verdadeiro em todas as 8 linhas da tabela-verdade (tautologia). Na Fórmula II, pela Lei de De Morgan, (~P ∧ Q) é exatamente a negação de (P ∨ ~Q); logo, a expressão tem a forma X ∧ ~X, resultando em Falso em todas as 4 linhas (contradição).',
    fundamentacaoLegal: 'Classificação das Fórmulas Proposicionais • Tautologia, Contradição e Leis de De Morgan.',
    hint: 'Tente forçar a Fórmula I a ser Falsa; na Fórmula II, aplique De Morgan para comparar os dois parênteses.',
    dicaMacete: 'Tautologia = TUDO V; Contradição = TUDO F (formato X ∧ ~X); Contingência = mistura V e F.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Testar se a Fórmula I pode ser Falsa: seria necessário (P → R) = F (ou seja, P = V e R = F) simultaneamente a (P → Q) ∧ (Q → R) = V.',
      '2º passo — Verificar os dois casos para Q quando P = V e R = F: se Q = V, então (Q → R) = (V → F) = F; se Q = F, então (P → Q) = (V → F) = F.',
      '3º passo — Como em nenhum caso o antecedente é V quando o consequente é F, a Fórmula I nunca é Falsa: é uma TAUTOLOGIA.',
      '4º passo — Simplificar a Fórmula II aplicando De Morgan ao primeiro parêntese: ~(P ∨ ~Q) ≡ ~P ∧ ~(~Q) ≡ ~P ∧ Q.',
      '5º passo — Logo, a Fórmula II equivale a X ∧ ~X, onde X = (P ∨ ~Q). Pelo Princípio da Não Contradição, X ∧ ~X é sempre Falsa em todas as linhas: é uma CONTRADIÇÃO (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. A Fórmula I não assume nenhum valor F em sua tabela-verdade, não sendo contingência.',
      B: 'Incorreta. A Fórmula II nunca resulta em verdadeiro, pois exige que (P ∨ ~Q) e sua própria negação ocorram juntas.',
      C: 'Incorreta. Inverte completamente a classificação das duas fórmulas.',
      D: 'Incorreta. Apenas a Fórmula I é tautologia; a Fórmula II é sempre falsa.',
      E: 'Correta. A Fórmula I é sempre verdadeira (tautologia) e a Fórmula II é sempre falsa (contradição).'
    },
    porqueErrou: {
      0: 'Na Fórmula I, é impossível obter F no consequente com V no antecedente: trata-se da regra válida do silogismo hipotético (tautologia).',
      1: 'Observe que (~P ∧ Q) é exatamente a negação de (P ∨ ~Q); conjunção entre uma fórmula e sua negação é sempre contradição.',
      2: 'A ordem foi invertida: a transitividade da condicional é sempre V (tautologia), e X ∧ ~X é sempre F (contradição).',
      3: 'A Fórmula II exige P = F e Q = V para validar o segundo parêntese, mas esses mesmos valores tornam (P ∨ ~Q) falso.'
    }
  },
  {
    id: 'base35_200_rlm_004',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Equivalências Lógicas • Contrapositiva da Condicional',
    question:
      'No procedimento padrão do 19º BPM, em Boa Viagem, estabeleceu-se a regra: "Se o alarme perimetral não dispara, então a equipe tática permanece em ronda preventiva." Assinale a alternativa que apresenta uma proposição logicamente equivalente a essa regra.',
    options: [
      'Se o alarme perimetral dispara, então a equipe tática não permanece em ronda preventiva.',
      'Se a equipe tática não permanece em ronda preventiva, então o alarme perimetral dispara.',
      'Se a equipe tática permanece em ronda preventiva, então o alarme perimetral não dispara.',
      'O alarme perimetral não dispara e a equipe tática não permanece em ronda preventiva.',
      'O alarme perimetral não dispara ou a equipe tática não permanece em ronda preventiva.'
    ],
    correctIndex: 1,
    explanation:
      'Representando a frase original por (~A → B), sua equivalência contrapositiva obtém-se invertendo a ordem e negando ambas as proposições: (~B → ~(~A)), que simplifica pela dupla negação em (~B → A): "Se a equipe tática não permanece em ronda preventiva, então o alarme perimetral dispara."',
    fundamentacaoLegal: 'Equivalência Lógica da Condicional • Contrapositiva (P → Q ≡ ~Q → ~P) e Dupla Negação.',
    hint: 'Para formar a contrapositiva, troque as duas partes de lugar e negue ambas (lembre que negar uma frase já negada retira o "não").',
    dicaMacete: 'Contrapositiva = CRUZA e NEGA TUDO! (~A → B ≡ ~B → A).',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Simbolizar: A = "o alarme perimetral dispara"; B = "a equipe tática permanece em ronda preventiva".',
      '2º passo — Escrever a proposição original: ~A → B.',
      '3º passo — Aplicar a equivalência contrapositiva (X → Y ≡ ~Y → ~X): ~B → ~(~A).',
      '4º passo — Aplicar a dupla negação (~(~A) ≡ A): ~B → A.',
      '5º passo — Traduzir para o português: "Se a equipe tática não permanece em ronda preventiva, então o alarme perimetral dispara" (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Apenas negou as duas partes sem inverter a ordem (inversa: A → ~B), o que não preserva equivalência.',
      B: 'Correta. É exatamente a contrapositiva (~B → A), possuindo tabela-verdade idêntica à proposição original.',
      C: 'Incorreta. Apenas inverteu a ordem sem negar (recíproca: B → ~A), não sendo equivalente.',
      D: 'Incorreta. Corresponde à negação (~A ∧ ~B) pela regra do MANÉ, e não à equivalência.',
      E: 'Incorreta. A equivalência pela regra NEOU de (~A → B) seria (A ∨ B), e não (~A ∨ ~B).'
    },
    porqueErrou: {
      0: 'Negar os dois lados mantendo a mesma ordem gera a inversa (A → ~B), que não equivale à condicional original.',
      2: 'Apenas trocar os lados sem negar gera a recíproca (B → ~A), erro clássico em provas do Instituto AOCP.',
      3: 'Você aplicou a regra da NEGAÇÃO (MANÉ: ~A ∧ ~B) quando o enunciado pediu uma proposição EQUIVALENTE.',
      4: 'Na equivalência NEOU de (~A → B), nega-se a primeira (virando A) e mantém-se a segunda (B): ficaria "A ou B".'
    }
  },
  {
    id: 'base35_200_rlm_005',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Equivalências Lógicas • Transformação entre Disjunção e Condicional (Regra NEOU)',
    question:
      'Considere a proposição composta: "O rádio comunicador está sem bateria ou a central em Caruaru recebe o sinal de alerta." Assinale a alternativa que apresenta uma proposição logicamente equivalente em formato condicional.',
    options: [
      'Se o rádio comunicador está sem bateria, então a central em Caruaru recebe o sinal de alerta.',
      'Se a central em Caruaru recebe o sinal de alerta, então o rádio comunicador está sem bateria.',
      'Se o rádio comunicador não está sem bateria, então a central em Caruaru não recebe o sinal de alerta.',
      'Se a central em Caruaru não recebe o sinal de alerta, então o rádio comunicador está sem bateria.',
      'O rádio comunicador está sem bateria e a central em Caruaru não recebe o sinal de alerta.'
    ],
    correctIndex: 3,
    explanation:
      'A disjunção inclusiva (P ∨ Q) equivale tanto a (~P → Q) quanto a (~Q → P), já que pela propriedade comutativa P ∨ Q ≡ Q ∨ P e pela regra NEOU (X → Y ≡ ~X ∨ Y). Aplicando (~Q → P), obtém-se: "Se a central em Caruaru não recebe o sinal de alerta, então o rádio comunicador está sem bateria."',
    fundamentacaoLegal: 'Equivalência da Condicional com a Disjunção (Regra NEOU) e Comutatividade da Disjunção.',
    hint: 'Uma disjunção (P ∨ Q) só é falsa quando ambos são falsos; teste qual condicional também só é falsa quando P = F e Q = F.',
    dicaMacete: 'Para voltar do OU para o SE...ENTÃO: NEGA uma das partes (vira antecedente) e MANTÉM a outra (vira consequente)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Definir: P = "O rádio comunicador está sem bateria" e Q = "A central em Caruaru recebe o sinal de alerta".',
      '2º passo — A proposição original é (P ∨ Q), que só é falsa na linha P = F e Q = F.',
      '3º passo — Pela comutatividade, P ∨ Q ≡ Q ∨ P. Pela equivalência condicional (X → Y ≡ ~X ∨ Y), reescrevemos Q ∨ P como ~(~Q) ∨ P ≡ ~Q → P.',
      '4º passo — Conferir falsidade de (~Q → P): é falsa apenas quando ~Q = V (ou seja, Q = F) e P = F — exatamente a mesma linha de (P ∨ Q)!',
      '5º passo — Tradução de (~Q → P): "Se a central em Caruaru não recebe o sinal de alerta, então o rádio comunicador está sem bateria" (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. (P → Q) equivale a (~P ∨ Q), que é falsa quando P = V e Q = F, enquanto (P ∨ Q) é verdadeira nessa linha.',
      B: 'Incorreta. (Q → P) equivale a (~Q ∨ P), divergindo de (P ∨ Q) quando P = F e Q = V.',
      C: 'Incorreta. (~P → ~Q) equivale a (P ∨ ~Q), distinta da proposição original.',
      D: 'Correta. (~Q → P) equivale a (~(~Q) ∨ P) = (Q ∨ P) = (P ∨ Q), preservando integralmente a tabela-verdade.',
      E: 'Incorreta. Além de não estar no formato condicional pedido, (P ∧ ~Q) não equivale à disjunção.'
    },
    porqueErrou: {
      0: 'Ao passar de (P ∨ Q) para condicional, é indispensável NEGAR a proposição que vai para o antecedente; em (P → Q), P não foi negada.',
      1: 'Em (Q → P), faltou negar o antecedente Q; assim ela equivale a (~Q ∨ P), e não a (P ∨ Q).',
      2: 'Você negou as duas partes (~P → ~Q), mas na conversão entre OU e SE...ENTÃO nega-se apenas o antecedente e mantém-se o consequente.',
      4: 'O enunciado exigiu equivalência em formato condicional, e a conjunção (P ∧ ~Q) tem tabela-verdade distinta de (P ∨ Q).'
    }
  },
  {
    id: 'base35_200_rlm_006',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Negação de Proposições Compostas • Regra do MANÉ combinada com De Morgan',
    question:
      'Um oficial da Corregedoria registrou a seguinte afirmação: "Se a guarnição concluiu o boletim de ocorrência, então o armamento foi conferido e a viatura retornou ao quartel." Assinale a alternativa que expressa corretamente a negação lógica dessa afirmação.',
    options: [
      'A guarnição concluiu o boletim de ocorrência, e o armamento não foi conferido e a viatura não retornou ao quartel.',
      'A guarnição concluiu o boletim de ocorrência, e o armamento não foi conferido ou a viatura não retornou ao quartel.',
      'Se a guarnição não concluiu o boletim de ocorrência, então o armamento não foi conferido ou a viatura não retornou ao quartel.',
      'A guarnição não concluiu o boletim de ocorrência, ou o armamento não foi conferido ou a viatura não retornou ao quartel.',
      'O armamento foi conferido e a viatura retornou ao quartel, mas a guarnição não concluiu o boletim de ocorrência.'
    ],
    correctIndex: 1,
    explanation:
      'A estrutura é P → (Q ∧ R). Para negar uma condicional, aplica-se a regra do MANÉ: mantém-se o antecedente (P), troca-se "se... então" por "e", e nega-se o consequente ~(Q ∧ R). Pela 1ª Lei de De Morgan, ~(Q ∧ R) ≡ (~Q ∨ ~R). Portanto, a negação completa é P ∧ (~Q ∨ ~R).',
    fundamentacaoLegal: 'Negação da Condicional (MANÉ: ~(P → X) ≡ P ∧ ~X) e 1ª Lei de De Morgan (~(Q ∧ R) ≡ ~Q ∨ ~R).',
    hint: 'Aplique o MANÉ na condicional principal e lembre-se de usar De Morgan ao negar a conjunção que está no consequente.',
    dicaMacete: 'Negação de P → (Q ∧ R): MANÉ fora + De Morgan dentro = P ∧ (~Q ∨ ~R)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Simbolizar: P = "a guarnição concluiu o boletim"; Q = "o armamento foi conferido"; R = "a viatura retornou ao quartel".',
      '2º passo — Estrutura original: P → (Q ∧ R).',
      '3º passo — Aplicar MANÉ para negar a condicional: ~[P → (Q ∧ R)] ≡ P ∧ ~(Q ∧ R).',
      '4º passo — Aplicar a 1ª Lei de De Morgan em ~(Q ∧ R): troca-se "∧" por "∨" e negam-se ambas, gerando (~Q ∨ ~R).',
      '5º passo — Reunir o resultado: P ∧ (~Q ∨ ~R), isto é, "A guarnição concluiu o boletim de ocorrência, e o armamento não foi conferido ou a viatura não retornou ao quartel" (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Aplicou o MANÉ, mas esqueceu de trocar o segundo "e" por "ou" ao negar (Q ∧ R) por De Morgan.',
      B: 'Correta. Mantém P, conecta por "e" e aplica De Morgan no consequente, obtendo P ∧ (~Q ∨ ~R).',
      C: 'Incorreta. Jamais se nega uma condicional mantendo o conectivo "se... então".',
      D: 'Incorreta. Utilizou o conectivo "ou" após negar P, confundindo negação com equivalência NEOU.',
      E: 'Incorreta. Inverteu a regra do MANÉ, mantendo o consequente e negando o antecedente.'
    },
    porqueErrou: {
      0: 'Pegadinha clássica: ao negar "(Q e R)", pela Lei de De Morgan o "e" obrigatoriamente vira "ou" (~Q ou ~R).',
      2: 'A negação de uma condicional ("se... então") NUNCA continua sendo uma condicional; ela vira conjunção ("e").',
      3: 'Trocar o "se... então" por "ou" negando a primeira parte é regra de equivalência (NEOU), não de negação.',
      4: 'No MANÉ, você MANTÉM a primeira (P) e NEGA a segunda (Q ∧ R), nunca o contrário.'
    }
  },
  {
    id: 'base35_200_rlm_007',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Negação de Proposições Compostas • 2ª Lei de De Morgan',
    question:
      'Considere a proposição composta extraída de um despacho de investigação: "O perito criminal não compareceu ao local do sinistro ou as câmeras de monitoramento gravaram a fuga." De acordo com as Leis de De Morgan, a negação lógica dessa proposição é:',
    options: [
      'O perito criminal não compareceu ao local do sinistro e as câmeras de monitoramento não gravaram a fuga.',
      'O perito criminal compareceu ao local do sinistro ou as câmeras de monitoramento não gravaram a fuga.',
      'Se o perito criminal compareceu ao local do sinistro, então as câmeras de monitoramento não gravaram a fuga.',
      'O perito criminal não compareceu ao local do sinistro e as câmeras de monitoramento gravaram a fuga.',
      'O perito criminal compareceu ao local do sinistro e as câmeras de monitoramento não gravaram a fuga.'
    ],
    correctIndex: 4,
    explanation:
      'A proposição tem forma (~P ∨ Q). Pela 2ª Lei de De Morgan, para negar uma disjunção inclusiva, nega-se cada parcela e substitui-se o "ou" por "e": ~(~P ∨ Q) ≡ ~(~P) ∧ ~Q ≡ P ∧ ~Q. Assim: "O perito criminal compareceu ao local do sinistro e as câmeras de monitoramento não gravaram a fuga."',
    fundamentacaoLegal: '2ª Lei de De Morgan (~(A ∨ B) ≡ ~A ∧ ~B) e Lei da Dupla Negação (~(~P) ≡ P).',
    hint: 'Para negar o OU: negue as duas partes e troque o OU por E. Atenção à dupla negação na primeira frase!',
    dicaMacete: 'Negar OU = "NEGA TUDO e troca OU por E". Negar "não compareceu" vira "compareceu"!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Definir: P = "O perito criminal compareceu ao local do sinistro" e Q = "As câmeras de monitoramento gravaram a fuga".',
      '2º passo — Forma original: ~P ∨ Q.',
      '3º passo — Aplicar a 2ª Lei de De Morgan: ~(~P ∨ Q) ≡ ~(~P) ∧ ~Q.',
      '4º passo — Eliminar a dupla negação em ~(~P) = P, obtendo P ∧ ~Q.',
      '5º passo — Reescrever: "O perito criminal compareceu ao local do sinistro e as câmeras de monitoramento não gravaram a fuga" (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Esqueceu de negar a primeira parcela (~P), mantendo "não compareceu".',
      B: 'Incorreta. Negou as duas parcelas corretamente, mas esqueceu de trocar o conectivo "ou" por "e".',
      C: 'Incorreta. Transformou em condicional (P → ~Q), que equivale a (~P ∨ ~Q) e não à negação de (~P ∨ Q).',
      D: 'Incorreta. Apenas trocou "ou" por "e" sem negar nenhuma das duas proposições simples.',
      E: 'Correta. Aplicou integralmente De Morgan e a dupla negação, chegando a P ∧ ~Q.'
    },
    porqueErrou: {
      0: 'Como a primeira parte já tinha "não" (~P), negá-la remove o "não" (dupla negação), virando "compareceu".',
      1: 'Pela Lei de De Morgan, além de negar ambas as parcelas, é obrigatório trocar "ou" por "e".',
      2: 'A negação de uma disjunção inclusiva (∨) é uma conjunção (∧), não uma condicional (→).',
      3: 'Trocar o conectivo sem inverter o valor lógico de cada proposição simples não produz a negação.'
    }
  },
  {
    id: 'base35_200_rlm_008',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Lógica de Predicados • Negação do Quantificador Universal ("Todo")',
    question:
      'No relatório operacional do batalhão sediado em Garanhuns, constava a seguinte declaração: "Todo policial militar lotado em Garanhuns possui curso de atendimento pré-hospitalar tático." A negação lógica rigorosa dessa proposição categórica é:',
    options: [
      'Pelo menos um policial militar lotado em Garanhuns não possui curso de atendimento pré-hospitalar tático.',
      'Nenhum policial militar lotado em Garanhuns possui curso de atendimento pré-hospitalar tático.',
      'Todo policial militar lotado em Garanhuns não possui curso de atendimento pré-hospitalar tático.',
      'Algum policial militar que não é lotado em Garanhuns possui curso de atendimento pré-hospitalar tático.',
      'Nenhum policial militar que possui curso de atendimento pré-hospitalar tático é lotado em Garanhuns.'
    ],
    correctIndex: 0,
    explanation:
      'Para falsificar uma afirmação universal ("Todo A é B"), não é necessário que nenhum A seja B; basta existir ao menos uma exceção ("Pelo menos um / Existe algum / Algum A não é B"). Pela regra PEA + NÃO, a negação é: "Pelo menos um policial militar lotado em Garanhuns não possui curso de atendimento pré-hospitalar tático."',
    fundamentacaoLegal: 'Lógica de Primeira Ordem • Negação do Quantificador Universal: ~(∀x (A(x) → B(x))) ≡ ∃x (A(x) ∧ ~B(x)).',
    hint: 'Qual é o mínimo necessário para provar que "Todo A é B" é mentira? Apenas UM contraexemplo!',
    dicaMacete: 'Negação do TODO = PEA + NÃO (Pelo menos um / Existe um / Algum ... + NÃO)! Jamais troque TODO por NENHUM!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar a proposição categórica: "Todo A é B", com A = "policial militar lotado em Garanhuns" e B = "possui curso de APH tático".',
      '2º passo — Aplicar a negação do quantificador universal: ~(Todo A é B) ≡ "Algum A não é B" (ou "Pelo menos um A não é B").',
      '3º passo — Substituir A e B: "Pelo menos um policial militar lotado em Garanhuns não possui curso de atendimento pré-hospitalar tático".',
      '4º passo — Confirmar que o domínio A ("lotado em Garanhuns") é preservado e o predicado B é negado (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. Aplica perfeitamente a regra PEA + NÃO, apontando a existência de ao menos um contraexemplo dentro do mesmo conjunto.',
      B: 'Incorreta. "Nenhum A é B" é a contrária de "Todo A é B", e não sua negação contraditória (ambas podem ser falsas ao mesmo tempo).',
      C: 'Incorreta. "Todo A não é B" tem o mesmo sentido lógico de "Nenhum A é B", errando a negação do quantificador universal.',
      D: 'Incorreta. Negou o sujeito ("não é lotado em Garanhuns") em vez de negar o predicado.',
      E: 'Incorreta. Equivale novamente a "Nenhum A é B" (contrária, e não contraditória).'
    },
    porqueErrou: {
      1: 'Erro mais comum em concursos: a negação de "Todo" NÃO é "Nenhum"! Se apenas 1 policial não tiver o curso, "Todo" já é falso sem que "Nenhum" seja verdadeiro.',
      2: '"Todo ... não possui" equivale a "Nenhum ... possui", que continua sendo uma proposição universal e não a negação existencial exigida.',
      3: 'Você negou o conjunto de referência (lotação) em vez de negar a propriedade (possuir o curso).',
      4: 'Essa alternativa afirma que os dois conjuntos são totalmente disjuntos ("Nenhum"), o que é forte demais para negar "Todo".'
    }
  },
  {
    id: 'base35_200_rlm_009',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Lógica de Predicados • Negação do Quantificador Existencial ("Existe pelo menos um")',
    question:
      'Em uma inspeção de frota do 11º BPM, o mecânico chefe afirmou: "Existe pelo menos uma viatura do 11º BPM que está com a sirene inoperante." Assinale a alternativa que apresenta a negação lógica dessa afirmação.',
    options: [
      'Alguma viatura do 11º BPM não está com a sirene inoperante.',
      'Toda viatura do 11º BPM está com a sirene inoperante.',
      'Nenhuma viatura do 11º BPM está com a sirene inoperante.',
      'Existem viaturas fora do 11º BPM que estão com a sirene inoperante.',
      'Pelo menos duas viaturas do 11º BPM estão com a sirene operante.'
    ],
    correctIndex: 2,
    explanation:
      'A negação de uma proposição existencial afirmativa ("Existe pelo menos um A que é B" / "Algum A é B") é a universal negativa ("Nenhum A é B" ou, equivalentemente, "Todo A não é B"). Logo, negar que existe ao menos uma viatura com sirene inoperante equivale a afirmar que nenhuma viatura do 11º BPM está com a sirene inoperante.',
    fundamentacaoLegal: 'Lógica de Primeira Ordem • Negação do Quantificador Existencial: ~(∃x (A(x) ∧ B(x))) ≡ ∀x (A(x) → ~B(x)).',
    hint: 'Para tornar falsa a existência de "pelo menos um" caso, quantos casos podem existir? Exatamente ZERO!',
    dicaMacete: 'Negação de ALGUM/EXISTE (afirmativo) = NENHUM (ou TODO... NÃO). Negação de NENHUM = ALGUM (PEA).',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Reconhecer a forma lógica: "Existe pelo menos um A que é B" (proposição particular afirmativa, tipo I).',
      '2º passo — No quadrado das oposições lógicas, a contraditória (negação) da particular afirmativa ("Algum A é B") é a universal negativa ("Nenhum A é B").',
      '3º passo — Aplicar ao contexto: "Nenhuma viatura do 11º BPM está com a sirene inoperante" (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. "Algum A não é B" é subcontrária de "Algum A é B"; ambas podem ser verdadeiras simultaneamente (ex.: uma viatura com defeito e outra perfeita).',
      B: 'Incorreta. "Toda viatura está inoperante" intensifica a afirmação original em vez de negá-la.',
      C: 'Correta. Se não existe sequer uma viatura com sirene inoperante, então nenhuma viatura do 11º BPM está nessa condição.',
      D: 'Incorreta. Altera o universo de discurso para viaturas fora do 11º BPM.',
      E: 'Incorreta. Ter duas ou mais viaturas operantes não impede que exista pelo menos uma inoperante.'
    },
    porqueErrou: {
      0: 'Armadilha clássica: "Algum é" e "Algum não é" podem ser VERDADEIRAS ao mesmo tempo (basta haver 1 inoperante e 1 operante), logo uma não nega a outra!',
      1: '"Toda está inoperante" implica a frase original, em vez de contradizê-la.',
      3: 'A negação deve permanecer estritamente dentro do conjunto das viaturas do 11º BPM.',
      4: 'Mesmo havendo duas viaturas com sirene funcionando perfeitamente, outra viatura ainda poderia estar inoperante.'
    }
  },
  {
    id: 'base35_200_rlm_010',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Diagramas Lógicos • Silogismos Categóricos',
    question:
      'Considere absolutamente verdadeiras as duas premissas a seguir:\nPremissa 1: "Todo integrante do BOPE tem preparo físico de alto rendimento."\nPremissa 2: "Algum policial formado em Petrolina não tem preparo físico de alto rendimento."\nA partir exclusivamente dessas premissas, conclui-se necessariamente que:',
    options: [
      'Nenhum policial formado em Petrolina é integrante do BOPE.',
      'Algum integrante do BOPE não foi formado em Petrolina.',
      'Todo policial que tem preparo físico de alto rendimento é integrante do BOPE.',
      'Algum policial formado em Petrolina não é integrante do BOPE.',
      'Algum integrante do BOPE foi formado em Petrolina.'
    ],
    correctIndex: 3,
    explanation:
      'Pela Premissa 1, o conjunto BOPE está inteiramente contido no conjunto "Alto Rendimento" (BOPE ⊆ AR). Pela Premissa 2, existe pelo menos um elemento x pertencente a "Petrolina" que está FORA de AR. Como BOPE está dentro de AR, qualquer elemento fora de AR também está obrigatoriamente fora de BOPE. Logo, esse policial formado em Petrolina não é integrante do BOPE.',
    fundamentacaoLegal: 'Lógica Aristotélica e Diagramas de Euler-Venn • Silogismo Válido (Modo Baroco).',
    hint: 'Desenhe o círculo BOPE dentro do círculo Alto Rendimento; depois marque um ponto "x" em Petrolina FORA de Alto Rendimento.',
    dicaMacete: 'Se A está dentro de B, quem está FORA do maior (B) está obrigatoriamente FORA do menor (A)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Representar Premissa 1 em conjuntos: BOPE ⊆ AR (todo elemento de BOPE pertence a AR).',
      '2º passo — Representar Premissa 2: existe ao menos um indivíduo x tal que x ∈ Petrolina e x ∉ AR.',
      '3º passo — Aplicar inclusão de conjuntos (ou contrapositiva): se x ∈ BOPE implicaria x ∈ AR, então x ∉ AR implica necessariamente x ∉ BOPE.',
      '4º passo — Combinar os atributos de x: x ∈ Petrolina e x ∉ BOPE.',
      '5º passo — Conclusão necessária: "Algum policial formado em Petrolina não é integrante do BOPE" (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. A premissa diz "algum", o que não impede que outros policiais formados em Petrolina integrem o BOPE.',
      B: 'Incorreta. As premissas não descartam a hipótese de todos os integrantes do BOPE terem sido formados em Petrolina.',
      C: 'Incorreta. "Todo A é B" não implica "Todo B é A" (falácia da conversão simples).',
      D: 'Correta. O elemento de Petrolina situado fora de AR necessariamente também está fora de BOPE.',
      E: 'Incorreta. Os conjuntos Petrolina e BOPE podem perfeitamente ser disjuntos sem violar nenhuma premissa.'
    },
    porqueErrou: {
      0: 'Generalização indevida: saber que "algum" não é do BOPE não autoriza concluir que "nenhum" seja.',
      1: 'É possível desenhar o conjunto Petrolina englobando todo o BOPE e ainda sobrando uma parte fora de AR; logo, B não é necessária.',
      2: 'Inverter "Todo A é B" para "Todo B é A" é uma falácia clássica; existem outros policiais com alto rendimento fora do BOPE.',
      4: 'O diagrama permite que o conjunto Petrolina não encoste no conjunto BOPE; portanto, não se pode garantir interseção.'
    }
  },
  {
    id: 'base35_200_rlm_011',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Lógica de Argumentação • Regras de Inferência (Modus Tollens e Silogismo Disjuntivo)',
    question:
      'Em uma operação de cerco na Região Metropolitana do Recife, o comandante parte de quatro premissas rigorosamente verdadeiras:\nI. Se o suspeito fugiu pela BR-101, então o bloqueio na saída sul falhou.\nII. Se o bloqueio na saída sul falhou, então o rádio da barreira ficou mudo.\nIII. O drone de monitoramento perdeu o sinal ou o suspeito fugiu pela BR-101.\nIV. O rádio da barreira não ficou mudo.\nCom base nessas premissas, conclui-se necessariamente que:',
    options: [
      'O drone de monitoramento perdeu o sinal e o bloqueio na saída sul não falhou.',
      'O drone de monitoramento não perdeu o sinal e o suspeito fugiu pela BR-101.',
      'O bloqueio na saída sul falhou e o drone de monitoramento perdeu o sinal.',
      'O suspeito fugiu pela BR-101, embora o rádio da barreira não tenha ficado mudo.',
      'O drone de monitoramento perdeu o sinal, mas o bloqueio na saída sul falhou.'
    ],
    correctIndex: 0,
    explanation:
      'Partindo da premissa simples IV (~R = V): pela II (B → R), como R é falsa, B também precisa ser falsa (~B = V, Modus Tollens). Pela I (F → B), como B é falsa, F precisa ser falsa (~F = V). Por fim, pela III (D ∨ F = V), sendo F falsa, obrigatoriamente D é verdadeira (Silogismo Disjuntivo). Portanto, o drone perdeu o sinal (D) e o bloqueio não falhou (~B).',
    fundamentacaoLegal: 'Dedução Natural • Modus Tollens e Silogismo Disjuntivo.',
    hint: 'Comece sempre pela premissa simples (IV) e caminhe de trás para frente nas condicionais.',
    dicaMacete: 'Em argumentos longos, ataque primeiro a proposição simples isolada e aplique "se o consequente é F, o antecedente tem que ser F"!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Simbolizar: F = "suspeito fugiu pela BR-101"; B = "bloqueio na saída sul falhou"; R = "rádio da barreira ficou mudo"; D = "drone perdeu o sinal".',
      '2º passo — Premissa IV fornece o ponto de partida: ~R = V, logo R = F.',
      '3º passo — Substituir R = F na Premissa II (B → R = V): para não gerar V → F, obrigatoriamente B = F ("o bloqueio na saída sul não falhou").',
      '4º passo — Substituir B = F na Premissa I (F → B = V): para não gerar V → F, obrigatoriamente F = F ("o suspeito não fugiu pela BR-101").',
      '5º passo — Substituir F = F na Premissa III (D ∨ F = V): para a disjunção ser verdadeira, obrigatoriamente D = V ("o drone perdeu o sinal").',
      '6º passo — Conclusão: D ∧ ~B é necessariamente verdadeira (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. Combina duas deduções válidas obrigatórias: D = V e ~B = V.',
      B: 'Incorreta. Contradiz ambas as conclusões válidas (D é verdadeira e F é falsa).',
      C: 'Incorreta. Erra ao afirmar que o bloqueio falhou (B = F).',
      D: 'Incorreta. Se F fosse verdadeira, por transitividade R seria verdadeira, contradizendo a premissa IV.',
      E: 'Incorreta. Acerta D = V, mas erra ao afirmar B = V.'
    },
    porqueErrou: {
      1: 'Como ~R é verdadeira, a cadeia de Modus Tollens força B = F e F = F; logo o suspeito NÃO fugiu pela BR-101.',
      2: 'Se o bloqueio tivesse falhado (B = V), pela premissa II o rádio teria ficado mudo (R = V), contradizendo IV.',
      3: 'Assumir que o suspeito fugiu pela BR-101 força B = V e R = V, violando diretamente a premissa IV.',
      4: 'A segunda parte ("o bloqueio falhou") é falsa pela aplicação do Modus Tollens na premissa II.'
    }
  },
  {
    id: 'base35_200_rlm_012',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Associação Lógica • Correlação de Atributos',
    question:
      'Três soldados da PMPE — Bruno, Camila e Diego — foram designados para cidades distintas (Olinda, Paulista e Camaragibe) utilizando veículos diferentes (motocicleta, caminhonete e viatura hatch), um para cada militar. Sabe-se que:\n1. Bruno não foi designado para Olinda e não conduz a motocicleta.\n2. Quem conduz a caminhonete foi designado para Paulista.\n3. Camila conduz a motocicleta, mas não atua em Camaragibe.\n4. Diego não foi designado para Paulista.\nAssinale a alternativa que apresenta a associação inteiramente correta.',
    options: [
      'Bruno: Camaragibe / caminhonete; Camila: Olinda / motocicleta; Diego: Paulista / viatura hatch.',
      'Bruno: Paulista / viatura hatch; Camila: Olinda / motocicleta; Diego: Camaragibe / caminhonete.',
      'Bruno: Olinda / caminhonete; Camila: Paulista / motocicleta; Diego: Camaragibe / viatura hatch.',
      'Bruno: Paulista / caminhonete; Camila: Olinda / motocicleta; Diego: Camaragibe / viatura hatch.',
      'Bruno: Paulista / caminhonete; Camila: Camaragibe / motocicleta; Diego: Olinda / viatura hatch.'
    ],
    correctIndex: 3,
    explanation:
      'Pela pista 3, Camila conduz a motocicleta e não atua em Camaragibe; pela pista 2, Paulista está ligada à caminhonete, logo Camila também não atua em Paulista — restando Olinda para Camila. Como Diego não atua em Paulista (pista 4), Diego fica em Camaragibe e Bruno em Paulista (recebendo a caminhonete pela pista 2). Por eliminação, Diego conduz a viatura hatch.',
    fundamentacaoLegal: 'Raciocínio Dedutivo • Problemas de Associação Lógica por Eliminação em Matriz.',
    hint: 'Cruze as pistas 2 e 3 para descobrir imediatamente a cidade de Camila; depois use a pista 4.',
    dicaMacete: 'Monte uma mini tabela Nome × Cidade × Veículo e elimine primeiro quem tem mais restrições combinadas!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Pista 3: Camila = Motocicleta e Camila ≠ Camaragibe.',
      '2º passo — Cruzar Pista 2 (Caminhonete = Paulista) com Camila = Motocicleta: como Camila não usa caminhonete, Camila ≠ Paulista.',
      '3º passo — Como Camila ≠ Camaragibe e Camila ≠ Paulista, conclui-se: Camila = Olinda e Motocicleta.',
      '4º passo — Restam Paulista e Camaragibe para Bruno e Diego. Pela Pista 4 (Diego ≠ Paulista), tem-se: Diego = Camaragibe e Bruno = Paulista.',
      '5º passo — Pela Pista 2 (Paulista = Caminhonete): Bruno = Paulista e Caminhonete. Por eliminação, Diego = Camaragibe e Viatura hatch (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Viola a pista 2 (coloca caminhonete em Camaragibe) e a pista 4 (coloca Diego em Paulista).',
      B: 'Incorreta. Viola a pista 2 ao associar Paulista à viatura hatch em vez da caminhonete.',
      C: 'Incorreta. Viola a pista 1 (Bruno não foi para Olinda) e a pista 2 (Paulista é da caminhonete).',
      D: 'Correta. Satisfaz simultaneamente todas as quatro pistas sem qualquer contradição.',
      E: 'Incorreta. Viola diretamente a pista 3, que afirma que Camila não atua em Camaragibe.'
    },
    porqueErrou: {
      0: 'A pista 4 proíbe Diego em Paulista e a pista 2 vincula obrigatoriamente caminhonete a Paulista.',
      1: 'A pista 2 crava que quem está em Paulista conduz a caminhonete — logo não pode ser viatura hatch.',
      2: 'A pista 1 informa expressamente que Bruno não foi designado para Olinda.',
      4: 'A pista 3 afirma claramente que Camila não atua em Camaragibe.'
    }
  },
  {
    id: 'base35_200_rlm_013',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Sequências Lógicas • Progressão de 2ª Ordem (Diferenças em PA)',
    question:
      'O núcleo de estatística do Comando Geral contabilizou o total semanal de ações preventivas em cinco semanas consecutivas segundo uma sequência numérica regular: 7, 12, 21, 34, 51, ... . Mantendo-se rigorosamente essa lei de formação, qual será o 7º termo dessa sequência?',
    options: [
      '72',
      '97',
      '93',
      '88',
      '101'
    ],
    correctIndex: 1,
    explanation:
      'Calculando as diferenças sucessivas entre termos consecutivos, encontramos: 12 - 7 = 5; 21 - 12 = 9; 34 - 21 = 13; 51 - 34 = 17. Essas diferenças crescem de 4 em 4 (PA de razão 4). Assim, a próxima diferença é 17 + 4 = 21 (6º termo = 51 + 21 = 72) e a seguinte é 21 + 4 = 25 (7º termo = 72 + 25 = 97).',
    fundamentacaoLegal: 'Sequências Numéricas • Progressão Aritmética de 2ª Ordem.',
    hint: 'Subtraia cada termo do seguinte para descobrir o padrão oculto das diferenças e atenção: a questão pede o 7º termo, não o 6º!',
    dicaMacete: 'Não achou razão fixa na 1ª diferença? Calcule a 2ª diferença (diferença das diferenças) e marque com círculo qual posição o enunciado pediu!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Listar os termos dados: a1 = 7, a2 = 12, a3 = 21, a4 = 34, a5 = 51.',
      '2º passo — Calcular as diferenças de 1ª ordem: 12 - 7 = +5; 21 - 12 = +9; 34 - 21 = +13; 51 - 34 = +17.',
      '3º passo — Observar as diferenças de 2ª ordem: 9 - 5 = 4; 13 - 9 = 4; 17 - 13 = 4 (constante igual a +4).',
      '4º passo — Obter o 6º termo (a6): próxima diferença = 17 + 4 = 21 → a6 = 51 + 21 = 72.',
      '5º passo — Obter o 7º termo (a7): próxima diferença = 21 + 4 = 25 → a7 = 72 + 25 = 97 (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 72 é o 6º termo da sequência, e não o 7º termo solicitado pelo enunciado.',
      B: 'Correta. Somando +21 para alcançar o 6º termo (72) e +25 para alcançar o 7º termo, obtém-se 97.',
      C: 'Incorreta. Resulta de somar +21 duas vezes consecutivas (72 + 21 = 93), esquecendo de aumentar a diferença em +4.',
      D: 'Incorreta. Erro aritmético ao somar 16 em vez de 25 a partir do 6º termo.',
      E: 'Incorreta. Resulta de somar +29 em vez de +25 ao 6º termo.'
    },
    porqueErrou: {
      0: 'Atenção máxima ao comando da questão: 72 é o 6º termo! Faltou dar mais um passo (+25) para chegar ao 7º termo.',
      2: 'A diferença não fica congelada em +21; como ela cresce de 4 em 4, do 6º para o 7º termo soma-se 21 + 4 = 25.',
      3: 'Refaça as diferenças: +5, +9, +13, +17, +21 (dando 72) e +25 (dando 97).',
      4: 'Você pulou um degrau nas diferenças somando +29; o incremento correto após +21 é +25.'
    }
  },
  {
    id: 'base35_200_rlm_014',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Sequências Lógicas Periódicas • Aritmética Modular e Ciclos',
    question:
      'Uma companhia do CIPMoto organiza a inspeção diária de motocicletas repetindo ciclicamente seis equipes na ordem fixa: ALFA, BRAVO, CHARLIE, DELTA, ECHO, FOXTROT, ALFA, BRAVO, ... . Sabendo que no 1º dia a inspeção foi realizada pela equipe ALFA, qual equipe será responsável pela inspeção no 203º dia dessa escala ininterrupta?',
    options: [
      'ALFA.',
      'BRAVO.',
      'CHARLIE.',
      'DELTA.',
      'ECHO.'
    ],
    correctIndex: 4,
    explanation:
      'O ciclo possui período igual a 6 equipes. Dividindo 203 por 6, temos quociente 33 e resto 5 (pois 6 × 33 = 198 e 203 - 198 = 5). O resto 5 indica a 5ª equipe do ciclo ordenado: 1=ALFA, 2=BRAVO, 3=CHARLIE, 4=DELTA, 5=ECHO.',
    fundamentacaoLegal: 'Raciocínio Lógico-Matemático • Sequências Periódicas e Divisão Euclidiana.',
    hint: 'Divida a posição pedida (203) pelo tamanho do ciclo (6) e use o RESTO da divisão para localizar a equipe.',
    dicaMacete: 'Em ciclos que começam na posição 1: resto 1 = 1º termo, resto 2 = 2º termo, ..., resto 0 = último termo do ciclo!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar o tamanho do ciclo repetitivo: 6 equipes (1: ALFA, 2: BRAVO, 3: CHARLIE, 4: DELTA, 5: ECHO, 6 ou resto 0: FOXTROT).',
      '2º passo — Efetuar a divisão euclidiana de 203 por 6: 6 × 33 = 198.',
      '3º passo — Determinar o resto: 203 - 198 = 5.',
      '4º passo — Conferir a contagem após o 33º ciclo completo (dia 198 = FOXTROT): dia 199 = ALFA, dia 200 = BRAVO, dia 201 = CHARLIE, dia 202 = DELTA, dia 203 = ECHO.',
      '5º passo — Conclusão: equipe ECHO (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. ALFA corresponde ao resto 1 (dias 199, 205, ...).',
      B: 'Incorreta. BRAVO corresponde ao resto 2 (dia 200).',
      C: 'Incorreta. CHARLIE corresponde ao resto 3 (dia 201).',
      D: 'Incorreta. DELTA corresponde ao resto 4 (dia 202).',
      E: 'Correta. Como 203 = 6 × 33 + 5, o resto 5 corresponde exatamente à 5ª equipe: ECHO.'
    },
    porqueErrou: {
      0: 'O dia 199 é ALFA (resto 1); no dia 203 o resto da divisão por 6 é 5.',
      1: 'BRAVO assume no dia 200 (resto 2), três dias antes do 203º dia.',
      2: 'CHARLIE assume no dia 201 (resto 3); atenção ao calcular 203 - 198 = 5.',
      3: 'DELTA assume no dia 202 (resto 4); no dia 203 a vez é da 5ª equipe (ECHO).'
    }
  },
  {
    id: 'base35_200_rlm_015',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Teoria dos Conjuntos • Diagrama de Venn com 2 Conjuntos',
    question:
      'Em um levantamento realizado com 120 candidatos aprovados no Teste de Aptidão Física (TAF) da PMPE, verificou-se que 74 possuem CNH na categoria A, 68 possuem na categoria B e 14 não possuem habilitação em nenhuma dessas duas categorias. Quantos desses candidatos possuem habilitação EXCLUSIVAMENTE na categoria A?',
    options: [
      '32 candidatos.',
      '36 candidatos.',
      '38 candidatos.',
      '42 candidatos.',
      '52 candidatos.'
    ],
    correctIndex: 2,
    explanation:
      'Dos 120 candidatos, 14 não possuem A nem B; logo, 120 - 14 = 106 pertencem à união A ∪ B. Como n(A) + n(B) = 74 + 68 = 142, a interseção (ambas as categorias) é 142 - 106 = 36. Subtraindo a interseção do total da categoria A, obtém-se 74 - 36 = 38 candidatos exclusivamente na categoria A.',
    fundamentacaoLegal: 'Teoria dos Conjuntos • Princípio da Inclusão-Exclusão para Dois Conjuntos.',
    hint: 'Primeiro retire os 14 que estão fora dos dois círculos para achar a união; depois encontre a interseção e subtraia-a de 74.',
    dicaMacete: 'Interseção (2 conjuntos) = (Soma das partes) - (Total - Nenhum). E lembre: "Exclusivamente A" = n(A) - Interseção!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Calcular a união n(A ∪ B): Total (120) - Nenhum (14) = 106 candidatos.',
      '2º passo — Aplicar n(A ∪ B) = n(A) + n(B) - n(A ∩ B): 106 = 74 + 68 - n(A ∩ B).',
      '3º passo — Isolar a interseção: n(A ∩ B) = 142 - 106 = 36 candidatos possuem ambas (A e B).',
      '4º passo — Calcular EXCLUSIVAMENTE A: n(A) - n(A ∩ B) = 74 - 36 = 38 candidatos.',
      '5º passo — Prova real: Somente A (38) + Ambas (36) + Somente B (68 - 36 = 32) + Nenhuma (14) = 38 + 36 + 32 + 14 = 120 ✓ (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 32 representa o total de candidatos que possuem exclusivamente a categoria B (68 - 36).',
      B: 'Incorreta. 36 é a interseção (candidatos que possuem ambas as categorias A e B).',
      C: 'Correta. 74 - 36 = 38 candidatos possuem apenas a categoria A.',
      D: 'Incorreta. Valor sem correspondência com a inclusão-exclusão correta.',
      E: 'Incorreta. Resulta de ignorar os 14 sem habilitação (achando interseção falsa 142 - 120 = 22 e calculando 74 - 22 = 52).'
    },
    porqueErrou: {
      0: '32 é o grupo de "somente categoria B" (68 - 36); a questão pediu exclusivamente a categoria A (74 - 36 = 38).',
      1: 'Você parou na interseção (36 têm A e B), esquecendo de subtraí-la de 74 para achar quem tem SOMENTE A.',
      3: 'Refaça a conta: união = 120 - 14 = 106; interseção = 142 - 106 = 36; somente A = 74 - 36 = 38.',
      4: 'Você esqueceu de descontar os 14 candidatos que não possuem nenhuma das categorias antes de achar a interseção.'
    }
  },
  {
    id: 'base35_200_rlm_016',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Teoria dos Conjuntos • Diagrama de Venn com 3 Conjuntos',
    question:
      'Em um levantamento com 150 policiais militares de um batalhão no Recife sobre a conclusão de três cursos — Tiro Defensivo (T), Direção Evasiva (D) e Abordagem Comunitária (C) — apurou-se que: 65 possuem T; 58 possuem D; 52 possuem C; 22 possuem T e D; 18 possuem T e C; 15 possuem D e C; e 8 possuem os três cursos simultaneamente. Quantos policiais desse grupo NÃO possuem nenhum dos três cursos?',
    options: [
      '14 policiais.',
      '18 policiais.',
      '30 policiais.',
      '22 policiais.',
      '38 policiais.'
    ],
    correctIndex: 3,
    explanation:
      'Pelo Princípio da Inclusão-Exclusão para 3 conjuntos: n(T ∪ D ∪ C) = (65 + 58 + 52) - (22 + 18 + 15) + 8 = 175 - 55 + 8 = 128 policiais com pelo menos um curso. Subtraindo do universo de 150 policiais, restam 150 - 128 = 22 policiais sem nenhum dos três cursos.',
    fundamentacaoLegal: 'Teoria dos Conjuntos • Princípio da Inclusão-Exclusão para 3 Conjuntos.',
    hint: 'Preencha o diagrama de 3 círculos de dentro para fora (começando pelo 8 central) ou aplique: soma individuais - soma duplas + tripla.',
    dicaMacete: 'União de 3 conjuntos = SOMA(1 a 1) - SOMA(2 a 2) + INTERSEÇÃO(3)! Depois faça Total - União.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Começar pelo centro (os 3 cursos): T ∩ D ∩ C = 8.',
      '2º passo — Calcular apenas duplas: Somente T e D = 22 - 8 = 14; Somente T e C = 18 - 8 = 10; Somente D e C = 15 - 8 = 7.',
      '3º passo — Calcular apenas individuais: Somente T = 65 - (14 + 10 + 8) = 33; Somente D = 58 - (14 + 7 + 8) = 29; Somente C = 52 - (10 + 7 + 8) = 27.',
      '4º passo — Somar todas as 7 regiões da união: 33 + 29 + 27 + 14 + 10 + 7 + 8 = 128 (confere com 175 - 55 + 8 = 128).',
      '5º passo — Calcular quem não possui nenhum curso: 150 - 128 = 22 policiais (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Equivale a somar 8 duas vezes na união (136), gerando 150 - 136 = 14.',
      B: 'Incorreta. Não corresponde ao total complementar obtido pela inclusão-exclusão.',
      C: 'Incorreta. Resulta de esquecer de somar de volta a interseção tripla (+8), ficando com união 120 e 150 - 120 = 30.',
      D: 'Correta. A união soma 128 policiais, restando exatamente 150 - 128 = 22 sem nenhum dos cursos.',
      E: 'Incorreta. Resulta de SUBTRAIR 8 em vez de SOMAR 8 (175 - 55 - 8 = 112 → 150 - 112 = 38).'
    },
    porqueErrou: {
      0: 'Confira o sinal na fórmula da união: 175 - 55 + 8 = 128, logo 150 - 128 = 22.',
      1: 'Ao preencher de dentro para fora, lembre de descontar os 8 centrais de cada interseção dupla antes de calcular os grupos exclusivos.',
      2: 'Você esqueceu de somar de volta a interseção dos três (+8)! Ao subtrair as três duplas, o miolo de 8 foi descontado em excesso.',
      4: 'Na inclusão-exclusão de 3 conjuntos, a interseção tripla entra SOMANDO (+8), não subtraindo (-8).'
    }
  },
  {
    id: 'base35_200_rlm_017',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Princípio Fundamental da Contagem com Restrição',
    question:
      'Para cadastrar senhas numéricas de 4 algarismos distintos nos cofres das companhias independentes da PMPE, determinou-se que serão usados apenas os algarismos do conjunto {1, 2, 3, 4, 5, 6} e que cada senha deve formar um número PAR. Quantas senhas distintas podem ser criadas atendendo a todas essas exigências?',
    options: [
      '180 senhas.',
      '360 senhas.',
      '648 senhas.',
      '120 senhas.',
      '216 senhas.'
    ],
    correctIndex: 0,
    explanation:
      'Inicia-se pela casa com restrição (último algarismo): para o número ser par, há 3 opções {2, 4, 6}. Como os 4 algarismos devem ser distintos, restam 5 opções para a 1ª posição, 4 para a 2ª e 3 para a 3ª. Pelo Princípio Fundamental da Contagem: 5 × 4 × 3 × 3 = 180 senhas distintas.',
    fundamentacaoLegal: 'Análise Combinatória • Princípio Fundamental da Contagem (Regra do Produto).',
    hint: 'Comece sempre preenchendo a posição que tem restrição (a casa das unidades precisa ser par: 2, 4 ou 6)!',
    dicaMacete: 'Em problemas de contagem com restrição: RESOLVA A RESTRIÇÃO PRIMEIRO e depois distribua os restantes sem repetir!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar os 6 algarismos disponíveis {1, 2, 3, 4, 5, 6}, dos quais 3 são pares {2, 4, 6}.',
      '2º passo — Preencher primeiro a 4ª posição (unidades, restrição de ser par): 3 possibilidades.',
      '3º passo — Como os algarismos são distintos, já usamos 1 algarismo; restam 5 para a 1ª posição.',
      '4º passo — Para a 2ª posição restam 4 possibilidades e para a 3ª posição restam 3 possibilidades.',
      '5º passo — Multiplicar pelo PFC: 5 × 4 × 3 × 3 = 60 × 3 = 180 senhas (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. 5 × 4 × 3 × 3 = 180 (metade de todos os 360 números de 4 algarismos distintos).',
      B: 'Incorreta. 360 = 6 × 5 × 4 × 3 ignora a restrição de o número ser par (conta pares e ímpares).',
      C: 'Incorreta. 648 = 6 × 6 × 6 × 3 desconsidera a exigência de algarismos distintos.',
      D: 'Incorreta. 120 = 5 × 4 × 3 × 2 considera erroneamente apenas 2 algarismos pares disponíveis.',
      E: 'Incorreta. 216 = 6³ não modela nem a quantidade de dígitos nem a distinção.'
    },
    porqueErrou: {
      1: '360 contabiliza todos os números (pares e ímpares); como metade termina em par {2,4,6}, o total correto é 360 / 2 = 180.',
      2: 'Você permitiu repetição de algarismos (6 × 6 × 6 × 3 = 648), violando a palavra "distintos" no enunciado.',
      3: 'Entre {1, 2, 3, 4, 5, 6} existem TRÊS algarismos pares (2, 4 e 6), não dois.',
      4: 'São 4 casas com algarismos distintos e final par: fixe as 3 opções finais e multiplique por 5 × 4 × 3 = 180.'
    }
  },
  {
    id: 'base35_200_rlm_018',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Permutação com Repetição e Anagramas',
    question:
      'Considerando todas as letras da palavra POLICIAL, quantos anagramas distintos podem ser formados de modo que TODOS eles comecem obrigatoriamente pela letra P?',
    options: [
      '5.040 anagramas.',
      '2.520 anagramas.',
      '1.260 anagramas.',
      '10.080 anagramas.',
      '630 anagramas.'
    ],
    correctIndex: 2,
    explanation:
      'A palavra POLICIAL tem 8 letras (P, O, L, I, C, I, A, L). Fixando a letra P na 1ª posição, restam 7 letras para permutar (O, L, I, C, I, A, L), nas quais a letra L aparece 2 vezes e a letra I aparece 2 vezes. Aplicando permutação com repetição: P7^(2,2) = 7! / (2! × 2!) = 5.040 / 4 = 1.260 anagramas.',
    fundamentacaoLegal: 'Análise Combinatória • Permutação com Elementos Repetidos: Pn^(a,b) = n! / (a! · b!).',
    hint: 'Trave a letra P na primeira casa e conte quantas letras sobraram — não esqueça de dividir pelo fatorial das letras repetidas (L e I)!',
    dicaMacete: 'Letra fixa sai da permutação! Nas que sobraram, divida sempre pelo fatorial de cada letra que se repete!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Contar as letras de P-O-L-I-C-I-A-L: 8 letras no total.',
      '2º passo — Fixar "P" na 1ª posição (1 única forma). Restam 7 letras: O(1), C(1), A(1), L(2) e I(2).',
      '3º passo — Montar a permutação com repetição das 7 letras restantes: 7! / (2! × 2!).',
      '4º passo — Calcular 7! = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5.040; e 2! × 2! = 2 × 2 = 4.',
      '5º passo — Dividir: 5.040 / 4 = 1.260 anagramas (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 5.040 = 7! esqueceu de dividir pelas repetições das letras L (2×) e I (2×).',
      B: 'Incorreta. 2.520 = 7! / 2! descontou apenas uma das duas letras repetidas.',
      C: 'Correta. 7! / (2! × 2!) = 5.040 / 4 = 1.260 anagramas começando com P.',
      D: 'Incorreta. 10.080 = 8! / (2! × 2!) calcula todos os anagramas da palavra sem fixar o P no início.',
      E: 'Incorreta. Dividiu indevidamente por 8 em vez de 4.'
    },
    porqueErrou: {
      0: 'A palavra POLICIAL tem letras repetidas: dois "L" e dois "I"! Sem dividir por 2! × 2!, você conta anagramas idênticos várias vezes.',
      1: 'Você percebeu apenas uma letra repetida e dividiu só por 2!, mas tanto L quanto I aparecem duas vezes.',
      3: '10.080 é o total geral de anagramas de POLICIAL; como P fica fixo na 1ª posição, permutam-se apenas as 7 letras restantes.',
      4: 'O denominador é 2! × 2! = 4 (e não 2 × 2 × 2 = 8); 5.040 / 4 = 1.260.'
    }
  },
  {
    id: 'base35_200_rlm_019',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Arranjo Simples',
    question:
      'Em um torneio de tiro de precisão promovido pela Academia de Polícia Militar do Paudalho, 9 finalistas disputam um pódio formado por três colocações distintas: 1º lugar (ouro), 2º lugar (prata) e 3º lugar (bronze). Não havendo possibilidade de empate, de quantas maneiras diferentes esse pódio pode ser constituído?',
    options: [
      '84 maneiras.',
      '504 maneiras.',
      '729 maneiras.',
      '252 maneiras.',
      '27 maneiras.'
    ],
    correctIndex: 1,
    explanation:
      'Como as posições do pódio são distintas (1º, 2º e 3º lugares), a ordem dos escolhidos altera o resultado — trata-se de Arranjo Simples A(9, 3) = 9! / (9 - 3)! = 9 × 8 × 7 = 504 maneiras distintas.',
    fundamentacaoLegal: 'Análise Combinatória • Arranjo Simples: A(n, p) = n! / (n - p)!.',
    hint: 'Trocar o 1º colocado com o 2º colocado muda o pódio? Sim! Então a ordem importa (Arranjo).',
    dicaMacete: 'Pódio, senha, diretoria com cargos diferentes = ORDEM IMPORTA = ARRANJO (multiplica decrescendo: 9 × 8 × 7)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Verificar se a ordem importa: ouro, prata e bronze são prêmios diferentes, logo a ordem importa (Arranjo Simples).',
      '2º passo — Para o 1º lugar há 9 candidatos possíveis.',
      '3º passo — Definido o 1º lugar, restam 8 candidatos para o 2º lugar.',
      '4º passo — Definidos o 1º e o 2º, restam 7 candidatos para o 3º lugar.',
      '5º passo — Multiplicar: 9 × 8 × 7 = 72 × 7 = 504 maneiras (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 84 = C(9,3) utiliza Combinação, tratando os três lugares do pódio como se fossem prêmios idênticos.',
      B: 'Correta. A(9,3) = 9 × 8 × 7 = 504 pódios distintos.',
      C: 'Incorreta. 729 = 9³ permite que o mesmo atirador ocupe duas ou três posições do pódio simultaneamente.',
      D: 'Incorreta. Divisão indevida do arranjo por 2.',
      E: 'Incorreta. Multiplicou simplesmente 9 × 3 = 27.'
    },
    porqueErrou: {
      0: '84 seria o total de grupos sem distinção de medalha (Combinação); como ouro, prata e bronze são diferentes, NÃO se divide por 3!.',
      2: '9 × 9 × 9 = 729 significaria o mesmo finalista ganhar ouro e prata ao mesmo tempo, o que é impossível.',
      3: 'No Arranjo Simples A(9,3) = 9 × 8 × 7 = 504, não há divisão por 2.',
      4: 'Cada escolha reduz o total de finalistas disponíveis e multiplica as possibilidades anteriores: 9 × 8 × 7 = 504.'
    }
  },
  {
    id: 'base35_200_rlm_020',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Análise Combinatória • Combinação Simples e Multiplicação de Equipes',
    question:
      'Para compor uma força-tarefa especial no Sertão do São Francisco, o comando formará uma comissão sem hierarquia interna integrada por exatamente 2 sargentos e 3 cabos. Sabendo que há 6 sargentos e 8 cabos disponíveis, quantas comissões distintas podem ser formadas?',
    options: [
      '71 comissões.',
      '420 comissões.',
      '1.680 comissões.',
      '2.002 comissões.',
      '840 comissões.'
    ],
    correctIndex: 4,
    explanation:
      'Como a comissão não possui hierarquia interna, a ordem de escolha dentro de cada patente não importa (Combinação). Para escolher 2 sargentos entre 6: C(6,2) = (6 × 5) / 2 = 15. Para escolher 3 cabos entre 8: C(8,3) = (8 × 7 × 6) / 6 = 56. Como a comissão exige sargentos E cabos simultaneamente, multiplica-se: 15 × 56 = 840 comissões.',
    fundamentacaoLegal: 'Análise Combinatória • Combinação Simples C(n, p) = n! / [p!(n - p)!] e Princípio Multiplicativo.',
    hint: 'Calcule separadamente a combinação dos sargentos e a combinação dos cabos; como o enunciado diz "2 sargentos E 3 cabos", multiplique os dois resultados!',
    dicaMacete: 'Comissão sem cargos = COMBINAÇÃO! Conectivo "E" na combinatória = MULTIPLICA; conectivo "OU" = SOMA.',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Escolher 2 sargentos dentre 6 (ordem não importa): C(6,2) = (6 × 5) / (2 × 1) = 30 / 2 = 15.',
      '2º passo — Escolher 3 cabos dentre 8 (ordem não importa): C(8,3) = (8 × 7 × 6) / (3 × 2 × 1) = 8 × 7 = 56.',
      '3º passo — Aplicar o Princípio Multiplicativo ("2 sargentos E 3 cabos"): 15 × 56.',
      '4º passo — Efetuar o produto: 10 × 56 = 560; 5 × 56 = 280; 560 + 280 = 840 comissões (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 71 resulta de SOMAR 15 + 56 em vez de multiplicar as escolhas simultâneas.',
      B: 'Incorreta. 420 resulta de dividir 840 por 2 indevidamente.',
      C: 'Incorreta. 1.680 = 30 × 56 usou Arranjo em vez de Combinação para os sargentos.',
      D: 'Incorreta. 2.002 = C(14,5) escolhe 5 militares quaisquer dentre 14, desrespeitando a proporção exata de 2 sargentos e 3 cabos.',
      E: 'Correta. C(6,2) × C(8,3) = 15 × 56 = 840 comissões distintas.'
    },
    porqueErrou: {
      0: 'Erro clássico: somar 15 + 56 só vale para eventos alternativos ("OU"); quando a equipe precisa das duas partes juntas ("E"), multiplica-se!',
      1: 'Não há fator extra de divisão por 2: C(6,2) já dividiu por 2! dando 15, e 15 × 56 = 840.',
      2: 'Para os sargentos também se usa Combinação (6×5/2 = 15), não Arranjo (30), pois não há hierarquia na comissão.',
      3: 'C(14,5) inclui equipes com 5 cabos e 0 sargentos, descumprindo a composição exata exigida.'
    }
  },
  {
    id: 'base35_200_rlm_021',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Probabilidade • Espaço Amostral Equiprovável (Lançamento de Dois Dados)',
    question:
      'Em uma oficina de raciocínio probabilístico, dois dados comuns de 6 faces (numeradas de 1 a 6), honestos e distinguíveis, são lançados simultaneamente. Qual é a probabilidade de a SOMA dos pontos obtidos nas duas faces superiores ser MAIOR OU IGUAL a 9?',
    options: [
      '1/6',
      '1/9',
      '1/4',
      '13/18',
      '5/18'
    ],
    correctIndex: 4,
    explanation:
      'O espaço amostral possui 6 × 6 = 36 pares ordenados igualmente prováveis. Os pares cuja soma é maior ou igual a 9 são: soma 9 → (3,6), (4,5), (5,4), (6,3) [4]; soma 10 → (4,6), (5,5), (6,4) [3]; soma 11 → (5,6), (6,5) [2]; soma 12 → (6,6) [1]. Total favorável = 10 casos. Logo, P = 10/36 = 5/18.',
    fundamentacaoLegal: 'Teoria das Probabilidades • Definição Clássica de Laplace: P(E) = n(E) / n(Ω).',
    hint: 'O espaço amostral de dois dados tem 36 resultados; liste separadamente os pares ordenados que somam 9, 10, 11 e 12 e simplifique a fração.',
    dicaMacete: 'Dois dados = denominador 36! Lembre da escadinha das somas: 12(1), 11(2), 10(3), 9(4), 8(5), 7(6)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Espaço amostral de dois dados: n(Ω) = 6 × 6 = 36 pares ordenados.',
      '2º passo — Contar soma = 9: (3,6), (4,5), (5,4), (6,3) → 4 casos.',
      '3º passo — Contar soma = 10: (4,6), (5,5), (6,4) → 3 casos.',
      '4º passo — Contar soma = 11: (5,6), (6,5) → 2 casos; e soma = 12: (6,6) → 1 caso.',
      '5º passo — Total de casos favoráveis: 4 + 3 + 2 + 1 = 10.',
      '6º passo — Probabilidade: P = 10/36; simplificando por 2, obtemos 5/18 (alternativa E).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 1/6 = 6/36 corresponde apenas à soma ESTRITAMENTE maior que 9 (somas 10, 11 e 12).',
      B: 'Incorreta. 1/9 = 4/36 contabiliza somente a soma exatamente igual a 9.',
      C: 'Incorreta. 1/4 = 9/36 omite um dos 10 pares favoráveis.',
      D: 'Incorreta. 13/18 = 26/36 representa o evento complementar (soma estritamente menor que 9).',
      E: 'Correta. 10/36 simplificado por 2 resulta exatamente em 5/18.'
    },
    porqueErrou: {
      0: 'O enunciado pediu "MAIOR OU IGUAL a 9", incluindo os 4 casos de soma 9 (6 + 4 = 10 casos, não apenas 6).',
      1: '4/36 = 1/9 representa apenas a soma igual a 9, deixando de fora as somas 10, 11 e 12.',
      2: 'Cuidado na contagem: (4,5) e (5,4) são resultados distintos em dois dados, assim como (4,6)/(6,4) e (5,6)/(6,5), somando 10 casos.',
      3: '13/18 é a probabilidade contrária (soma menor que 9 = 26/36); você calculou o complementar!'
    }
  },
  {
    id: 'base35_200_rlm_022',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Probabilidade • Probabilidade da União de Eventos',
    question:
      'Em uma caixa de custódia contendo 40 lacres numerados consecutivamente de 1 a 40, retira-se aleatoriamente um único lacre para auditoria. Qual é a probabilidade de o número sorteado ser múltiplo de 4 OU múltiplo de 6?',
    options: [
      '40,0%',
      '35,0%',
      '32,5%',
      '25,0%',
      '7,5%'
    ],
    correctIndex: 2,
    explanation:
      'Entre 1 e 40 existem 10 múltiplos de 4 (40/4 = 10) e 6 múltiplos de 6 (parte inteira de 40/6 = 6). Como os múltiplos simultâneos de 4 e 6 são os múltiplos de MMC(4,6) = 12, existem 3 números na interseção (12, 24 e 36). Pela fórmula da união: n(A ∪ B) = 10 + 6 - 3 = 13. Logo, P = 13/40 = 0,325 = 32,5%.',
    fundamentacaoLegal: 'Teoria das Probabilidades • Adição / União de Eventos: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).',
    hint: 'Atenção aos números que são múltiplos de 4 e de 6 ao mesmo tempo (múltiplos de 12): subtraia-os para não contá-los em dobro!',
    dicaMacete: 'Múltiplo de A OU múltiplo de B: conte A + conte B - conte MMC(A, B)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Espaço amostral: n(Ω) = 40 lacres.',
      '2º passo — Evento A (múltiplos de 4 de 1 a 40): 40 ÷ 4 = 10 números {4, 8, 12, 16, 20, 24, 28, 32, 36, 40}.',
      '3º passo — Evento B (múltiplos de 6 de 1 a 40): parte inteira de 40 ÷ 6 = 6 números {6, 12, 18, 24, 30, 36}.',
      '4º passo — Interseção A ∩ B (múltiplos de MMC(4,6) = 12): parte inteira de 40 ÷ 12 = 3 números {12, 24, 36}.',
      '5º passo — União: n(A ∪ B) = 10 + 6 - 3 = 13 casos favoráveis.',
      '6º passo — Probabilidade: P = 13 / 40 = 0,325 = 32,5% (alternativa C).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. 40,0% = 16/40 somou 10 + 6 sem subtrair os 3 múltiplos de 12 contados em duplicidade.',
      B: 'Incorreta. 35,0% = 14/40 descontou apenas 2 múltiplos comuns em vez de 3.',
      C: 'Correta. 13/40 = 0,325 = 32,5%.',
      D: 'Incorreta. 25,0% = 10/40 considerou apenas os múltiplos de 4.',
      E: 'Incorreta. 7,5% = 3/40 calculou a probabilidade da interseção ("múltiplo de 4 E de 6") em vez da união ("OU").'
    },
    porqueErrou: {
      0: 'Os números 12, 24 e 36 pertencem aos dois conjuntos; ao fazer 10 + 6 = 16 sem subtrair 3, você os contou duas vezes.',
      1: 'Entre 1 e 40 há TRÊS múltiplos de 12 (12, 24 e 36), logo 10 + 6 - 3 = 13, e 13/40 = 32,5%.',
      3: '10/40 = 25% contempla somente os múltiplos de 4, esquecendo 6, 18 e 30.',
      4: '3/40 = 7,5% corresponde ao conectivo "E" (interseção), mas o enunciado pediu "OU" (união).'
    }
  },
  {
    id: 'base35_200_rlm_023',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Probabilidade • Probabilidade Condicional',
    question:
      'Em um batalhão composto por 80 policiais militares, 48 são do sexo masculino e 32 do sexo feminino. Entre os homens, 18 possuem certificação para pilotar drones táticos; entre as mulheres, 12 possuem essa mesma certificação. Sorteando-se ao acaso um policial desse batalhão e sabendo-se previamente que a pessoa sorteada POSSUI certificação para pilotar drones táticos, qual é a probabilidade de tratar-se de uma policial do sexo feminino?',
    options: [
      '40,0%',
      '15,0%',
      '37,5%',
      '60,0%',
      '30,0%'
    ],
    correctIndex: 0,
    explanation:
      'A informação prévia ("sabendo-se que possui certificação para drones") reduz o espaço amostral exclusivamente aos policiais certificados: 18 homens + 12 mulheres = 30 policiais. Dentre esses 30, 12 são mulheres. Logo, P(Mulher | Drone) = 12/30 = 2/5 = 0,40 = 40,0%.',
    fundamentacaoLegal: 'Teoria das Probabilidades • Probabilidade Condicional: P(A | B) = P(A ∩ B) / P(B).',
    hint: 'Sempre que o enunciado disser "sabendo-se que..." ou "dado que...", o denominador deixa de ser o total geral (80) e passa a ser apenas o grupo da condição!',
    dicaMacete: 'Probabilidade condicional = REDUZ O DENOMINADOR! Novo total = apenas quem tem certificação de drone (18 + 12 = 30).',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Identificar a condição dada (novo espaço amostral): policiais com certificação de drone.',
      '2º passo — Calcular o tamanho do novo universo: n(Drone) = 18 (homens) + 12 (mulheres) = 30 policiais.',
      '3º passo — Identificar os casos favoráveis dentro desse universo: n(Mulher ∩ Drone) = 12.',
      '4º passo — Calcular P(Mulher | Drone) = 12 / 30.',
      '5º passo — Simplificar e converter em percentual: 12/30 = 2/5 = 0,40 = 40,0% (alternativa A).'
    ],
    analiseAlternativas: {
      A: 'Correta. Reduzido o universo aos 30 pilotos de drone, 12/30 = 40,0% são do sexo feminino.',
      B: 'Incorreta. 15,0% = 12/80 ignora a condição prévia, calculando a probabilidade incondicional de interseção.',
      C: 'Incorreta. 37,5% = 12/32 inverte a condicional, calculando P(Drone | Mulher) em vez de P(Mulher | Drone).',
      D: 'Incorreta. 60,0% = 18/30 corresponde à probabilidade de ser do sexo masculino dado que pilota drone.',
      E: 'Incorreta. Confunde a quantidade absoluta de 30 pilotos com o percentual de 30%.'
    },
    porqueErrou: {
      1: 'Você dividiu 12 pelo batalhão inteiro (80), mas o enunciado já garantiu que o sorteado possui certificação de drone (universo = 30).',
      2: 'Você inverteu a condição: 12/32 seria a chance de ter drone sabendo que é mulher; o enunciado pediu o inverso (ser mulher sabendo que tem drone = 12/30).',
      3: '18/30 = 60% refere-se aos policiais do sexo masculino; a questão perguntou sobre o sexo feminino (12/30 = 40%).',
      4: '30 é o denominador (total de certificados), não o resultado percentual.'
    }
  },
  {
    id: 'base35_200_rlm_024',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Matemática Aplicada • Regra de Três Composta',
    question:
      'Na Diretoria de Apoio Logístico da PMPE, 6 servidores cadastram 360 rádios digitais em 4 dias, trabalhando 5 horas por dia. Mantendo-se rigorosamente a mesma produtividade individual, em quantos dias 8 servidores, trabalhando 6 horas por dia, conseguirão cadastrar 720 rádios digitais?',
    options: [
      '3 dias.',
      '4 dias.',
      '6 dias.',
      '5 dias.',
      '8 dias.'
    ],
    correctIndex: 3,
    explanation:
      'Relacionando cada grandeza com Dias (x): mais servidores → menos dias (inversa: 8/6); mais rádios → mais dias (direta: 360/720); mais horas/dia → menos dias (inversa: 6/5). Montando a proporção: 4/x = (8/6) × (360/720) × (6/5) = (8/6) × (1/2) × (6/5) = 8/10 = 4/5. Logo, x = 5 dias.',
    fundamentacaoLegal: 'Aritmética e Proporcionalidade • Regra de Três Composta (Grandezas Direta e Inversamente Proporcionais).',
    hint: 'Compare cada coluna separadamente com a coluna dos DIAS; inverta a fração das grandezas inversamente proporcionais (servidores e horas/dia).',
    dicaMacete: 'Método do Processo × Produto: (Servidores × Dias × Horas) / Rádios é constante! (6×4×5)/360 = (8×x×6)/720 → 120/360 = 48x/720 → x = 5!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Organizar os dados: 6 serv | 360 rádios | 5 h/dia | 4 dias → 8 serv | 720 rádios | 6 h/dia | x dias.',
      '2º passo — Analisar relação com Dias: Servidores (INVERSA), Rádios (DIRETA), Horas/dia (INVERSA).',
      '3º passo — Montar a equação invertendo as inversas: 4 / x = (8 / 6) × (360 / 720) × (6 / 5).',
      '4º passo — Simplificar as frações: cancelar 6 com 6 e reduzir 360/720 para 1/2 → 4 / x = (8 / 5) × (1 / 2) = 4 / 5.',
      '5º passo — Concluir: 4 / x = 4 / 5 ⇒ x = 5 dias. Prova real: 6×4×5 = 120 h-servidor para 360 rádios (3 rádios/h-servidor); 720 ÷ 3 = 240 h-servidor; 240 ÷ (8×6) = 240 ÷ 48 = 5 dias ✓ (alternativa D).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Subestima o impacto da duplicação da carga de trabalho (de 360 para 720 rádios).',
      B: 'Incorreta. Mantém o prazo original desconsiderando que o ganho de capacidade (48/30 = 1,6×) é menor que o aumento de serviço (2×).',
      C: 'Incorreta. Erro ao simplificar as frações na proporção composta.',
      D: 'Correta. 4/x = 4/5 resulta exatamente em 5 dias.',
      E: 'Incorreta. Resulta de dobrar os 4 dias ignorando o aumento no número de servidores e na jornada diária.'
    },
    porqueErrou: {
      0: 'Embora haja mais servidores e mais horas/dia, o volume de rádios dobrou (360 → 720), exigindo 240 horas-servidor ÷ 48 = 5 dias.',
      1: 'Antes faziam 6×5 = 30 h-servidor/dia; agora fazem 8×6 = 48 h-servidor/dia (aumento de 60%), enquanto o serviço subiu 100% — logo o tempo sobe para 5 dias.',
      2: 'Verifique os cancelamentos: (8/6) × (1/2) × (6/5) = 8/10 = 4/5, dando 4/x = 4/5 → x = 5.',
      4: 'Você considerou apenas que os rádios dobraram (4 × 2 = 8), mas esqueceu de dividir pelo aumento de servidores e horas diárias.'
    }
  },
  {
    id: 'base35_200_rlm_025',
    categoryId: 'raciocinio',
    bloco: 'bloco_2',
    materiaNome: 'Raciocínio Lógico-Matemático',
    topicoEdital: 'Porcentagem • Aumentos e Descontos Percentuais Sucessivos',
    question:
      'Segundo o relatório estatístico de uma Área Integrada de Segurança (AIS) em Pernambuco, o número de furtos de veículos registrou aumento de 20% no primeiro semestre e, após a intensificação do policiamento ostensivo da PMPE, sofreu redução de 25% no segundo semestre em relação ao patamar do primeiro semestre. Comparando-se o encerramento do segundo semestre ao patamar inicial anterior às duas variações, o índice de furtos:',
    options: [
      'apresentou redução líquida de 5%.',
      'apresentou redução líquida de 10%.',
      'apresentou aumento líquido de 5%.',
      'permaneceu exatamente igual ao patamar inicial (0%).',
      'apresentou redução líquida de 15%.'
    ],
    correctIndex: 1,
    explanation:
      'Em variações percentuais sucessivas, multiplicam-se os fatores de atualização (nunca se somam ou subtraem diretamente os percentuais). Partindo de base 100: após aumento de 20%, passa a 100 × 1,20 = 120; após redução de 25% sobre 120, passa a 120 × 0,75 = 90. Comparando 90 com 100, verifica-se uma redução líquida de 10%.',
    fundamentacaoLegal: 'Matemática Financeira e Comercial • Fatores Multiplicativos de Variações Percentuais Sucessivas.',
    hint: 'Atribua um valor inicial fácil, como 100 ocorrências, aplique +20% e depois retire 25% sobre o NOVO valor obtido!',
    dicaMacete: 'Nunca some/subtraia percentuais sucessivos! Use base 100 ou multiplique os fatores: 1,20 × 0,75 = 0,90 (-10%)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    passoAPassoConta: [
      '1º passo — Adotar base inicial conveniente: V0 = 100 ocorrências.',
      '2º passo — Aplicar aumento de 20% no 1º semestre: V1 = 100 × (1 + 0,20) = 100 × 1,20 = 120.',
      '3º passo — Aplicar redução de 25% sobre V1 no 2º semestre: 25% de 120 = 120 ÷ 4 = 30.',
      '4º passo — Subtrair o desconto: V2 = 120 - 30 = 90 (ou diretamente 120 × 0,75 = 90).',
      '5º passo — Comparar V2 com V0: 90 - 100 = -10 em base 100, isto é, redução líquida de 10% (alternativa B).'
    ],
    analiseAlternativas: {
      A: 'Incorreta. Pegadinha clássica de somar algebricamente +20% - 25% = -5%, ignorando que a redução incide sobre a base aumentada (120).',
      B: 'Correta. 1,20 × 0,75 = 0,90, correspondendo a uma redução líquida de 10%.',
      C: 'Incorreta. Além de usar soma direta indevida, ainda inverte o sinal da variação.',
      D: 'Incorreta. O retorno ao patamar inicial (0%) ocorreria com aumento de 25% seguido de queda de 20% (1,25 × 0,80 = 1,00), não o contrário.',
      E: 'Incorreta. Valor incompatível com o produto dos fatores 1,20 e 0,75.'
    },
    porqueErrou: {
      0: 'Armadilha mais clássica de porcentagem: você fez +20% - 25% = -5%! Como a queda de 25% recai sobre 120 (e não sobre 100), cai 30 pontos, terminando em 90 (-10%).',
      2: 'A queda de 25% sobre um valor já ampliado reduz o total abaixo do nível inicial, jamais gerando aumento.',
      3: 'Quem zera a variação é +25% seguido de -20% (1,25 × 0,80 = 1); aqui temos +20% seguido de -25% (1,20 × 0,75 = 0,90).',
      4: 'Multiplique os fatores: 1,20 × 0,75 = 0,90, que representa queda de 10%, não de 15%.'
    }
  },
  // =========================================================================
  // NOÇÕES DE INFORMÁTICA (25 QUESTÕES)
  // =========================================================================
  {
    id: 'base35_200_info_001',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Sistema Operacional Windows 10/11 • Atalhos de Teclado e Gerenciador de Tarefas',
    question:
      'Em um computador com Windows 11 utilizado na sala de operações de um batalhão, um programa travou e deixou de responder aos comandos do mouse. Qual combinação de teclas abre DIRETAMENTE o Gerenciador de Tarefas, sem exibir previamente a tela intermediária de opções de segurança do sistema?',
    options: [
      'Ctrl + Alt + Del',
      'Ctrl + Shift + Esc',
      'Tecla Windows + L',
      'Tecla Windows + D',
      'Alt + F4'
    ],
    correctIndex: 1,
    explanation:
      'No Windows 10 e no Windows 11, o atalho Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente, permitindo encerrar processos travados de imediato. Já Ctrl + Alt + Del abre a tela de opções de segurança (Bloquear, Trocar usuário, Sair, Alterar senha e Gerenciador de Tarefas).',
    fundamentacaoLegal: 'Documentação Oficial Microsoft • Atalhos de Teclado do Windows 10 e Windows 11.',
    hint: 'Diferencie o atalho que abre a tela azul de segurança daquele que abre o Gerenciador de Tarefas imediatamente!',
    dicaMacete: 'Ctrl + Shift + ESC = ESCapa do travamento direto no Gerenciador de Tarefas! Ctrl + Alt + Del = tela de opções!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Ctrl + Alt + Del aciona a tela intermediária de opções de segurança do Windows, exigindo um clique adicional para abrir o Gerenciador de Tarefas.',
      B: 'Correta. Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente.',
      C: 'Incorreta. Tecla Windows + L bloqueia a estação de trabalho ou alterna a conta de usuário.',
      D: 'Incorreta. Tecla Windows + D minimiza todas as janelas para exibir (ou restaurar) a Área de Trabalho.',
      E: 'Incorreta. Alt + F4 fecha a janela ou aplicativo atualmente ativo (ou abre a caixa de desligamento na Área de Trabalho).'
    },
    porqueErrou: {
      0: 'Pegadinha clássica da AOCP: Ctrl + Alt + Del passa antes pela tela de opções de segurança; o atalho DIRETO é Ctrl + Shift + Esc.',
      2: 'Win + L serve para bloquear (Lock) rapidamente a tela do Windows quando o militar se ausenta da mesa.',
      3: 'Win + D mostra ou oculta a Área de Trabalho (Desktop), não abrindo o Gerenciador de Tarefas.',
      4: 'Alt + F4 tenta fechar a janela ativa, mas não abre o Gerenciador de Tarefas.'
    }
  },
  {
    id: 'base35_200_info_002',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Sistema Operacional Windows 10/11 • Explorador de Arquivos e Operações de Arrastar',
    question:
      'No Explorador de Arquivos do Windows 10/11, ao arrastar um documento de texto com o botão esquerdo do mouse de uma pasta no disco local C: para uma pasta em um pendrive conectado na unidade E: (unidades distintas), sem manter pressionada nenhuma tecla modificadora, qual ação padrão o sistema executa?',
    options: [
      'Move o arquivo para a unidade E:, removendo-o da unidade C:.',
      'Cria automaticamente um atalho na unidade E: apontando para o arquivo em C:.',
      'Compacta o arquivo em formato ZIP na unidade E: antes de gravá-lo.',
      'Copia o arquivo para a unidade E:, mantendo o arquivo original preservado na unidade C:.',
      'Envia o arquivo original de C: para a Lixeira após concluir a gravação em E:.'
    ],
    correctIndex: 3,
    explanation:
      'No Explorador de Arquivos do Windows, o comportamento padrão ao arrastar arquivos com o botão esquerdo depende da origem e do destino: na MESMA unidade/partição, o padrão é MOVER; entre UNIDADES DIFERENTES (como C: para pendrive E:), o padrão é COPIAR (preservando o original na origem).',
    fundamentacaoLegal: 'Documentação Oficial Microsoft • Gerenciamento de Arquivos no Explorador de Arquivos do Windows.',
    hint: 'Lembre da regra de ouro do arrastar-e-soltar no Windows: mesma unidade = move; unidades diferentes = ...',
    dicaMacete: 'Arrastar sem teclas: MESMA unidade = MOVE; unidades DIFERENTES = COPIA! (Forçar Mover = Shift; Forçar Copiar = Ctrl; Atalho = Alt).',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Mover é a ação padrão apenas quando origem e destino ficam na mesma unidade lógica (ou segurando Shift entre unidades distintas).',
      B: 'Incorreta. Criar atalho por padrão ocorre ao arrastar arquivos executáveis (.exe) ou mantendo pressionada a tecla Alt (ou Ctrl + Shift).',
      C: 'Incorreta. O Explorador de Arquivos não compacta arquivos automaticamente ao arrastá-los para mídias removíveis.',
      D: 'Correta. Entre unidades distintas (C: → E:), arrastar com o botão esquerdo sem modificadores executa CÓPIA.',
      E: 'Incorreta. O Windows não envia o original para a Lixeira em operações de arrastar entre unidades.'
    },
    porqueErrou: {
      0: 'Mover por padrão acontece dentro da MESMA unidade (ex.: C: para C:); entre unidades distintas (C: para E:), o Windows COPIA por segurança.',
      1: 'Para criar um atalho arrastando um documento comum, seria necessário segurar Alt (ou Ctrl + Shift).',
      2: 'A compactação em ZIP exige ação explícita no menu de contexto ("Compactar para arquivo ZIP").',
      4: 'Nenhuma operação padrão de arrastar envia arquivos para a Lixeira.'
    }
  },
  {
    id: 'base35_200_info_003',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Sistema Operacional Windows 10/11 • Sistema de Arquivos NTFS e Permissões',
    question:
      'Em uma estação corporativa com Windows 11 utilizando o sistema de arquivos NTFS, o administrador configurou permissões de segurança por grupo em uma pasta de relatórios disciplinares. Acerca das características do NTFS e de suas permissões de acesso, assinale a alternativa correta.',
    options: [
      'Quando um usuário pertence a múltiplos grupos com permissões NTFS sobre o mesmo objeto, as permissões são cumulativas, mas uma permissão explícita de "Negar" (Deny) prevalece sobre qualquer permissão de "Permitir" (Allow).',
      'O sistema de arquivos FAT32 oferece exatamente os mesmos controles de permissões NTFS por usuário e criptografia nativa EFS que o NTFS.',
      'Ao copiar um arquivo entre duas pastas diferentes na mesma partição NTFS, o arquivo copiado preserva obrigatoriamente as permissões da pasta de origem e rejeita a herança da pasta de destino.',
      'O sistema de arquivos NTFS impõe o limite máximo rígido de 4 GB para o tamanho de um único arquivo armazenado.',
      'Na avaliação de acesso NTFS, permissões herdadas da pasta pai sempre prevalecem sobre permissões definidas explicitamente no arquivo filho.'
    ],
    correctIndex: 0,
    explanation:
      'No NTFS, as permissões efetivas de um usuário são a união cumulativa das permissões atribuídas diretamente a ele e aos grupos dos quais participa, obedecendo à regra de precedência: permissões explícitas prevalecem sobre herdadas, e Negar (Deny) explícito prevalece sobre Permitir (Allow).',
    fundamentacaoLegal: 'Documentação Microsoft Windows Server/Client • NTFS File System Permissions & Access Control Lists (ACL).',
    hint: 'Avalie qual regra rege o conflito entre "Permitir" e "Negar" no NTFS e lembre que o limite de 4 GB pertence ao FAT32.',
    dicaMacete: 'Precedência NTFS: Explícita vence Herdada; NEGAR (Deny) explícito vence PERMITIR (Allow)! Copiar = herda destino; Mover na mesma partição = mantém origem!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Permissões NTFS se acumulam entre grupos, porém o "Negar" explícito tem precedência absoluta sobre o "Permitir".',
      B: 'Incorreta. FAT32 não possui suporte nativo a ACLs/permissões NTFS granulares nem à criptografia EFS.',
      C: 'Incorreta. Um arquivo COPIADO herda as permissões da pasta de destino; apenas ao MOVER na mesma partição NTFS preservam-se as permissões originais.',
      D: 'Incorreta. O limite de 4 GB por arquivo individual é característica do FAT32, não do NTFS.',
      E: 'Incorreta. A hierarquia é oposta: permissões explícitas definidas diretamente no objeto prevalecem sobre permissões herdadas.'
    },
    porqueErrou: {
      1: 'FAT32 é legado, limitado a arquivos de até 4 GB e não oferece ACL por usuário nem EFS.',
      2: 'Você inverteu copiar com mover: copiar cria novo objeto herdando as permissões do destino; mover na mesma partição NTFS mantém as originais.',
      3: '4 GB por arquivo é o teto do FAT32; o NTFS suporta arquivos gigantescos (terabytes/petabytes).',
      4: 'No NTFS, a regra mais específica (permissão explícita no objeto filho) sempre vence a regra genérica herdada da pasta pai.'
    }
  },
  {
    id: 'base35_200_info_004',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Sistema Operacional Windows 10/11 • Políticas de Backup (Completo, Incremental e Diferencial)',
    question:
      'Para garantir a continuidade dos serviços de um batalhão, a equipe de TI executa um backup Completo (Full) todo domingo e backups Incrementais diariamente de segunda a sexta-feira. Se o servidor sofrer falha irreversível no disco na quinta-feira à noite, quais mídias serão estritamente necessárias para restaurar integralmente os dados até o estado da quinta-feira?',
    options: [
      'Apenas o backup Incremental de quinta-feira, pois ele contém todos os arquivos da semana.',
      'O backup Completo de domingo e apenas o backup Incremental de quinta-feira.',
      'Apenas os backups Incrementais de segunda a quinta-feira, dispensando o Completo de domingo.',
      'Apenas um Ponto de Restauração do Sistema do Windows criado na quinta-feira.',
      'O backup Completo de domingo somado a todos os backups Incrementais de segunda, terça, quarta e quinta-feira, em ordem cronológica.'
    ],
    correctIndex: 4,
    explanation:
      'O backup Incremental copia apenas os arquivos criados ou modificados desde o ÚLTIMO backup de qualquer tipo (desmarcando o bit de arquivo morto). Por isso, ele é o mais rápido para gravar, porém exige na restauração o último backup Completo somado a TODOS os incrementais subsequentes em sequência.',
    fundamentacaoLegal: 'Gestão de Cópias de Segurança e Continuidade de Negócios • Tipos de Backup (Full, Incremental e Diferencial).',
    hint: 'Compare Incremental (cadeia contínua desde o último backup) com Diferencial (sempre desde o último Completo).',
    dicaMacete: 'INCREMENTAL = grava rápido, restaura LENTO (Completo + TODOS os incrementais). DIFERENCIAL = restaura em 2 passos (Completo + ÚLTIMO diferencial)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O incremental de quinta armazena apenas o que mudou entre quarta e quinta-feira.',
      B: 'Incorreta. Restaurar usando apenas o Completo de domingo + o último conjunto de quinta descreve a política DIFERENCIAL, não a Incremental.',
      C: 'Incorreta. Sem o backup Completo de base (domingo), todos os arquivos inalterados desde domingo seriam perdidos.',
      D: 'Incorreta. A Restauração do Sistema do Windows reverte arquivos de sistema, registro e drivers, mas não faz backup de documentos pessoais do usuário.',
      E: 'Correta. A cadeia incremental requer o Full de domingo mais cada incremental diário consecutivo (segunda, terça, quarta e quinta).'
    },
    porqueErrou: {
      0: 'O backup incremental grava somente o delta do dia em relação ao backup anterior; sozinho, ele não contém o restante da base.',
      1: 'Atenção: "Completo + apenas o último" é a vantagem do backup DIFERENCIAL! No INCREMENTAL, todos os dias intermediários são obrigatórios.',
      2: 'Os arquivos que não foram modificados durante a semana existem apenas no backup Completo de domingo.',
      3: 'Ponto de Restauração do Windows não protege documentos, planilhas ou bancos de dados contra falha física do disco.'
    }
  },
  {
    id: 'base35_200_info_005',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Sistema Operacional Windows 10/11 • Gerenciador de Tarefas',
    question:
      'No Gerenciador de Tarefas do Windows 10/11, qual guia permite ao usuário verificar o nível de impacto (Alto, Médio ou Baixo) dos aplicativos configurados para iniciar automaticamente junto com o logon e desabilitá-los sem desinstalá-los do sistema?',
    options: [
      'Desempenho.',
      'Histórico de aplicativos.',
      'Inicializar (ou Aplicativos de inicialização).',
      'Detalhes.',
      'Usuários.'
    ],
    correctIndex: 2,
    explanation:
      'A guia "Inicializar" (no Windows 10) / "Aplicativos de inicialização" (no Windows 11) lista os programas carregados automaticamente no logon, exibe o impacto estimado no tempo de boot e permite habilitar ou desabilitar cada item com um clique, mantendo o software instalado para uso manual posterior.',
    fundamentacaoLegal: 'Documentação Oficial Microsoft • Guias do Gerenciador de Tarefas do Windows 10/11.',
    hint: 'Busque a guia cujo próprio nome remete aos programas que sobem junto com o arranque do sistema.',
    dicaMacete: 'Gerenciador de Tarefas: Processos (uso por app), Desempenho (gráficos CPU/RAM/Disco/Rede), Inicializar (impacto no boot)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A guia Desempenho mostra gráficos em tempo real de CPU, Memória, Disco, Ethernet/Wi-Fi e GPU.',
      B: 'Incorreta. Histórico de aplicativos exibe o consumo acumulado de CPU e rede por aplicativos modernos da Microsoft Store.',
      C: 'Correta. A guia Inicializar / Aplicativos de inicialização exibe o impacto de inicialização e permite desabilitar o carregamento automático.',
      D: 'Incorreta. A guia Detalhes exibe informações técnicas avançadas de processos em execução (PID, status, prioridade e afinidade).',
      E: 'Incorreta. A guia Usuários apresenta as sessões de usuários conectados e os recursos consumidos por cada conta.'
    },
    porqueErrou: {
      0: 'Desempenho monitora gráficos de hardware (CPU, RAM, Disco, Rede), não a lista de programas do logon.',
      1: 'Histórico de aplicativos contabiliza uso passado de apps UWP (Store), não gerencia o arranque automático.',
      3: 'Detalhes mostra PID e prioridade de processos já em execução, não o impacto de inicialização no boot.',
      4: 'Usuários mostra quem está logado na máquina e permite desconectar sessões.'
    }
  },
  {
    id: 'base35_200_info_006',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Planilhas Eletrônicas (MS Excel / LibreOffice Calc) • Referências Relativas e Absolutas ($)',
    question:
      'Em uma planilha do Microsoft Excel (ou LibreOffice Calc) de controle de combustível de viaturas, a célula B1 armazena o valor fixo do litro (6,00), a célula A2 contém 10 (litros da viatura 1) e a célula A3 contém 15 (litros da viatura 2). Na célula C2 foi inserida a fórmula =A2*$B$1. Ao copiar C2 e colá-la na célula C3, qual será a fórmula resultante em C3 e o valor exibido?',
    options: [
      '=A3*$B$1, exibindo o valor 90,00.',
      '=A3*$B$2, exibindo o valor 0,00.',
      '=A2*$B$1, exibindo o valor 60,00.',
      '=B3*$B$1, exibindo erro #VALOR!.',
      '=A3*B2, exibindo o valor 90,00.'
    ],
    correctIndex: 0,
    explanation:
      'Na fórmula =A2*$B$1, a referência A2 é relativa (desloca-se uma linha para baixo ao ir de C2 para C3, tornando-se A3), enquanto $B$1 é absoluta (os cifrões travam tanto a coluna B quanto a linha 1, permanecendo $B$1). Assim, C3 recebe =A3*$B$1, calculando 15 × 6,00 = 90,00.',
    fundamentacaoLegal: 'Documentação MS Excel e LibreOffice Calc • Referências Relativas, Mistas e Absolutas.',
    hint: 'O símbolo $ congela a coluna ou a linha que vem logo depois dele; o que não tem $ acompanha o deslocamento da cópia.',
    dicaMacete: 'Cifrão ($) = CADEADO! $B$1 trava coluna B e linha 1 para sempre; sem cifrão (A2), desceu 1 linha vira A3! Atalho no Excel: tecla F4!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. A2 desloca para A3 (15) e $B$1 permanece travada (6,00), produzindo =A3*$B$1 = 90,00.',
      B: 'Incorreta. O cifrão antes do 1 ($1) impede que a linha 1 seja alterada para 2.',
      C: 'Incorreta. Como A2 não tem cifrão, ela se ajusta automaticamente para A3 ao ser copiada para a linha 3.',
      D: 'Incorreta. Não houve deslocamento de coluna (permaneceu na coluna C), logo a coluna A não se altera para B.',
      E: 'Incorreta. A referência absoluta não perde os cifrões nem muda de B1 para B2 ao ser copiada.'
    },
    porqueErrou: {
      1: 'O cifrão antes do número 1 em $B$1 trava a linha 1, impedindo que ela vire $B$2.',
      2: 'A2 é referência relativa (sem cifrão); descendo uma linha de C2 para C3, ela obrigatoriamente muda para A3.',
      3: 'Você deslocou apenas 1 linha para baixo (C2 → C3), na mesma coluna C, portanto a letra A não muda para B.',
      4: 'O símbolo $ permanece preservado na cópia e mantém a referência fixa na célula B1.'
    }
  },
  {
    id: 'base35_200_info_007',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Planilhas Eletrônicas (MS Excel / LibreOffice Calc) • Funções SE, CONT.SE, MÉDIA e SOMA',
    question:
      'Considere uma planilha do Microsoft Excel em português cujas células A1 até A5 contêm respectivamente os valores numéricos: A1=12, A2=18, A3=20, A4=10 e A5=30. Qual valor será exibido pela fórmula =SE(CONT.SE(A1:A5;">15")>=3; MÉDIA(A1:A5); SOMA(A1:A3))?',
    options: [
      '50',
      '90',
      '18',
      '22,67',
      '3'
    ],
    correctIndex: 2,
    explanation:
      'Primeiro avalia-se o teste lógico: CONT.SE(A1:A5;">15") conta quantos valores em {12, 18, 20, 10, 30} são estritamente maiores que 15 — são três valores (18, 20 e 30). Como 3 >= 3 é VERDADEIRO, a função SE executa o segundo argumento: MÉDIA(A1:A5) = (12 + 18 + 20 + 10 + 30) / 5 = 90 / 5 = 18.',
    fundamentacaoLegal: 'Documentação MS Excel / LibreOffice Calc • Sintaxe das Funções SE, CONT.SE, MÉDIA e SOMA.',
    hint: 'Resolva de dentro para fora: primeiro calcule CONT.SE(A1:A5;">15"), veja se é >= 3 e execute o ramo verdadeiro ou falso da função SE.',
    dicaMacete: 'Função SE(condição; se_VERDADEIRO; se_FALSO): resolva a condição com calma antes de calcular os ramos!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. 50 é o resultado de SOMA(A1:A3) = 12 + 18 + 20, que seria executado apenas se o teste lógico fosse FALSO.',
      B: 'Incorreta. 90 é a SOMA total de A1:A5, esquecendo de dividir por 5 para obter a MÉDIA.',
      C: 'Correta. Como CONT.SE retorna 3 e 3 >= 3 é verdadeiro, calcula-se MÉDIA(A1:A5) = 90 / 5 = 18.',
      D: 'Incorreta. 22,67 seria a média apenas dos três valores maiores que 15 (68/3), mas a fórmula usa MÉDIA(A1:A5), não MÉDIASE.',
      E: 'Incorreta. 3 é apenas o resultado intermediário de CONT.SE(A1:A5;">15").'
    },
    porqueErrou: {
      0: 'Os valores maiores que 15 são 18, 20 e 30 (total = 3). Como 3 >= 3 é VERDADEIRO, entra em MÉDIA(A1:A5) = 18, e não em SOMA(A1:A3) = 50.',
      1: '90 é a soma dos 5 números; a função pedida no ramo verdadeiro é MÉDIA(A1:A5) = 90 ÷ 5 = 18.',
      3: 'A função no ramo verdadeiro é MÉDIA(A1:A5) — engloba todas as 5 células, não apenas as maiores que 15.',
      4: '3 é apenas a contagem interna do CONT.SE usada no teste lógico >= 3.'
    }
  },
  {
    id: 'base35_200_info_008',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Planilhas Eletrônicas (MS Excel / LibreOffice Calc) • Função PROCV',
    question:
      'Em uma planilha do Microsoft Excel em português, o intervalo A1:C4 armazena na coluna A as matrículas (101, 102, 103 e 104), na coluna B os nomes dos policiais e na coluna C as unidades de lotação (1º BPM, 6º BPM, 12º BPM e 19º BPM, respectivamente). Ao inserir a fórmula =PROCV(103; A1:C4; 3; FALSO), qual será o retorno da função e qual é a finalidade do quarto argumento (FALSO)?',
    options: [
      'Retornará o nome do policial de matrícula 103, indicando o argumento FALSO que a tabela não possui cabeçalho.',
      'Retornará "12º BPM", indicando o argumento FALSO uma busca aproximada que exige ordenação decrescente da coluna A.',
      'Retornará o erro #REF!, pois a função PROCV realiza buscas apenas na primeira linha horizontal da matriz.',
      'Retornará "19º BPM", pois o índice de coluna do PROCV inicia a contagem a partir do zero.',
      'Retornará "12º BPM", sendo o argumento FALSO responsável por exigir correspondência exata do valor procurado na primeira coluna da matriz.'
    ],
    correctIndex: 4,
    explanation:
      'A função PROCV(valor_procurado; matriz_tabela; núm_índice_coluna; [procurar_intervalo]) localiza 103 na 1ª coluna da matriz A1:C4 (3ª linha) e retorna o conteúdo da 3ª coluna da matriz (coluna C → "12º BPM"). O quarto argumento FALSO (ou 0) determina correspondência exata, dispensando ordenação da 1ª coluna e retornando #N/D se o valor não existir.',
    fundamentacaoLegal: 'Documentação Oficial Microsoft Excel e LibreOffice Calc • Função PROCV (VLOOKUP).',
    hint: 'No PROCV, a contagem de colunas começa em 1 (A=1, B=2, C=3) e o último parâmetro define se a busca é exata (FALSO/0) ou aproximada (VERDADEIRO/1).',
    dicaMacete: 'PROCV = Procura na VERTICAL (1ª coluna)! FALSO (0) = EXATO (não precisa ordenar); VERDADEIRO (1) = APROXIMADO (precisa ordenar crescente)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O nome está na 2ª coluna (B), não na 3ª (C); e FALSO indica busca exata, não ausência de cabeçalho.',
      B: 'Incorreta. Busca aproximada corresponde a VERDADEIRO (ou 1) e exige ordenação crescente, não decrescente.',
      C: 'Incorreta. A busca na primeira linha horizontal é realizada pela função PROCH, e não pelo PROCV.',
      D: 'Incorreta. A indexação de colunas no PROCV começa em 1 (A=1, B=2, C=3), e não em zero.',
      E: 'Correta. Localiza 103 na linha 3 da coluna A e retorna a 3ª coluna (C3 = "12º BPM") exigindo correspondência exata.'
    },
    porqueErrou: {
      0: 'Coluna 1 = A (matrícula), Coluna 2 = B (nome), Coluna 3 = C (unidade → 12º BPM).',
      1: 'Você inverteu o significado do 4º argumento: FALSO (0) = correspondência EXATA; VERDADEIRO (1) = correspondência aproximada.',
      2: 'PROCV procura na Vertical (1ª coluna); quem procura na Horizontal (1ª linha) é o PROCH.',
      3: 'No Excel e no Calc, a primeira coluna da matriz tem índice 1 (não 0), logo o índice 3 corresponde à coluna C.'
    }
  },
  {
    id: 'base35_200_info_009',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Editores de Texto (MS Word vs LibreOffice Writer) • Atalhos Padrão em Português',
    question:
      'Um soldado elabora ofícios no Microsoft Word (interface em português do Brasil) em uma seção e, em outra unidade, edita documentos no LibreOffice Writer (também em português do Brasil). Assinale a alternativa que indica corretamente os atalhos de teclado padrão para aplicar NEGRITO e SALVAR o arquivo, respectivamente, nos dois programas.',
    options: [
      'No MS Word: Ctrl + B (Negrito) e Ctrl + S (Salvar); no LibreOffice Writer: Ctrl + N (Negrito) e Ctrl + B (Salvar).',
      'No MS Word: Ctrl + N (Negrito) e Ctrl + B (Salvar); no LibreOffice Writer: Ctrl + B (Negrito) e Ctrl + S (Salvar).',
      'No MS Word: Ctrl + N (Negrito) e Ctrl + S (Salvar); no LibreOffice Writer: Ctrl + N (Negrito) e Ctrl + S (Salvar).',
      'No MS Word: Ctrl + S (Negrito) e Ctrl + B (Salvar); no LibreOffice Writer: Ctrl + B (Negrito) e Ctrl + N (Salvar).',
      'Em ambos os editores, utiliza-se exclusivamente Ctrl + N para Negrito e Ctrl + B para Salvar.'
    ],
    correctIndex: 1,
    explanation:
      'No Microsoft Word em português do Brasil, os atalhos foram localizados: Ctrl + N aplica Negrito, Ctrl + S aplica Sublinhado e Ctrl + B executa Salvar. Já no LibreOffice Writer (mesmo em português), preservam-se os atalhos derivados do inglês: Ctrl + B aplica Negrito (Bold), Ctrl + S executa Salvar (Save) e Ctrl + N cria Novo documento (New).',
    fundamentacaoLegal: 'Documentação Oficial Microsoft Word (PT-BR) e LibreOffice Writer • Tabela de Atalhos Padrão.',
    hint: 'Lembre da maior pegadinha de editores de texto em concursos: o Word PT-BR traduziu os atalhos (Ctrl+B salva!), enquanto o LibreOffice mantém a lógica do inglês (Bold/Save)!',
    dicaMacete: 'WORD PT-BR: Ctrl+N (Negrito), Ctrl+S (Sublinhado), Ctrl+B (Salvar). WRITER: Ctrl+B (Bold/Negrito), Ctrl+S (Save/Salvar), Ctrl+N (New/Novo)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu completamente os atalhos do MS Word com os do LibreOffice Writer.',
      B: 'Correta. Retrata exatamente a divergência clássica entre os atalhos padrão do Word PT-BR e do Writer.',
      C: 'Incorreta. No Word PT-BR, Ctrl + S aplica Sublinhado (não Salvar); no Writer, Ctrl + N cria Novo documento (não Negrito).',
      D: 'Incorreta. Ctrl + S no Word aplica Sublinhado, e Ctrl + N no Writer cria um documento novo.',
      E: 'Incorreta. Os dois programas não compartilham os mesmos atalhos padrão para Negrito e Salvar.'
    },
    porqueErrou: {
      0: 'Você trocou os dois editores! O LibreOffice Writer usa o padrão inglês (Ctrl+B = Bold, Ctrl+S = Save), enquanto o Word PT-BR usa Ctrl+N (Negrito) e Ctrl+B (Salvar).',
      2: 'Cuidado: no Word em português, Ctrl+S é SUBLINHADO (quem salva é Ctrl+B)! E no Writer, Ctrl+N abre um NOVO documento.',
      3: 'Revise o quadro comparativo: Word (N=Negrito, B=Salvar, S=Sublinhado) × Writer (B=Negrito, S=Salvar, U=Sublinhado, N=Novo).',
      4: 'Essa divergência entre Word PT-BR e LibreOffice Writer é uma das questões mais recorrentes do Instituto AOCP.'
    }
  },
  {
    id: 'base35_200_info_010',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Editores de Texto (MS Word e LibreOffice Writer) • Formatação de Página e Quebra de Seção',
    question:
      'Ao diagramar um relatório tático de 10 páginas no Microsoft Word, o servidor precisa que as páginas 1 a 4 fiquem na orientação Retrato, a página 5 (que contém uma tabela larga de efetivo) fique na orientação Paisagem e as páginas 6 a 10 retornem à orientação Retrato dentro do mesmo arquivo. Qual recurso é tecnicamente necessário inserir antes e depois da página 5?',
    options: [
      'Apenas uma Quebra de Página simples (Ctrl + Enter), pois cada página passa a aceitar orientação independente automaticamente.',
      'Uma Quebra de Coluna, pois ela divide o documento em layouts horizontais e verticais independentes.',
      'Marcas de Tabulação e Recuo de Primeira Linha na régua superior.',
      'Quebras de Seção (como Quebra de Seção — Próxima Página), pois a orientação de página é propriedade de seção e não de quebras simples de página.',
      'O Pincel de Formatação aplicado ao cabeçalho da página 5.'
    ],
    correctIndex: 3,
    explanation:
      'No Microsoft Word, atributos de layout como orientação (Retrato/Paisagem), margens, tamanho de papel e cabeçalhos/rodapés independentes aplicam-se por SEÇÃO. Inserir apenas Quebra de Página simples (Ctrl + Enter) mantém todas as páginas na mesma seção; portanto, são indispensáveis Quebras de Seção antes e depois da página 5 (no LibreOffice Writer, o equivalente é a quebra manual com alteração de Estilo de Página).',
    fundamentacaoLegal: 'Documentação Oficial Microsoft Word • Layout de Página e Quebras de Seção.',
    hint: 'Se você apenas apertar Ctrl + Enter e mudar a orientação para Paisagem, o documento inteiro vira Paisagem! Qual quebra isola configurações de layout?',
    dicaMacete: 'Quebra de PÁGINA (Ctrl+Enter) só pula de folha. Quebra de SEÇÃO isola Orientação, Margens, Colunas e Cabeçalhos diferentes no mesmo arquivo!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. A Quebra de Página simples apenas força o texto para a próxima folha dentro da mesma seção, sem isolar orientação ou margens.',
      B: 'Incorreta. A Quebra de Coluna move o texto para a coluna jornalística seguinte na mesma página.',
      C: 'Incorreta. Tabulação e recuo controlam alinhamento horizontal de parágrafos, nunca orientação da folha.',
      D: 'Correta. As Quebras de Seção criam divisões independentes que permitem alternar Retrato e Paisagem no mesmo documento.',
      E: 'Incorreta. O Pincel de Formatação copia atributos de fonte/parágrafo, não cria seções de layout.'
    },
    porqueErrou: {
      0: 'Se você usar apenas Quebra de Página (Ctrl+Enter) e mudar para Paisagem, todas as 10 páginas mudarão juntas!',
      1: 'Quebra de Coluna atua em textos divididos em colunas (estilo jornal), não na orientação Retrato/Paisagem da folha.',
      2: 'Tabulações e recuos atuam no nível do parágrafo, não na configuração física da página.',
      4: 'O Pincel de Formatação (Ctrl+Shift+C / Ctrl+Shift+V) copia formatação visual de texto, não altera a orientação de folhas isoladas.'
    }
  },
  {
    id: 'base35_200_info_011',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Modelo OSI e Equipamentos (Hub, Switch e Roteador)',
    question:
      'Com base no modelo de referência OSI da ISO e no funcionamento tradicional dos equipamentos de interconexão de redes, assinale a alternativa que associa corretamente cada dispositivo à sua camada principal de atuação e comportamento técnico.',
    options: [
      'O Hub opera na Camada 2 (Enlace) filtrando quadros por endereço MAC, enquanto o Switch tradicional opera na Camada 1 (Física).',
      'O Roteador opera na Camada 2 (Enlace) utilizando endereços MAC para conectar redes locais distintas sem segmentar domínios de broadcast.',
      'O Hub opera na Camada 3 (Rede) decidindo rotas por endereço IP e isolando cada porta em um domínio de colisão separado.',
      'O Switch tradicional (L2) opera na Camada 4 (Transporte), controlando portas TCP e UDP em substituição ao roteador.',
      'O Hub opera na Camada 1 (Física) replicando sinais para todas as portas, o Switch tradicional opera na Camada 2 (Enlace) encaminhando quadros por endereço MAC, e o Roteador opera na Camada 3 (Rede) encaminhando pacotes por endereço IP e segmentando domínios de broadcast.'
    ],
    correctIndex: 4,
    explanation:
      'No modelo OSI: (1) Hub (Camada 1 — Física) apenas repete sinais elétricos/bits para todas as portas, formando um único domínio de colisão e broadcast; (2) Switch tradicional (Camada 2 — Enlace) aprende endereços MAC e encaminha quadros apenas à porta de destino, isolando domínios de colisão por porta; (3) Roteador (Camada 3 — Rede) interliga redes distintas com base em endereços IP, segmentando também domínios de broadcast.',
    fundamentacaoLegal: 'Modelo de Referência OSI (ISO/IEC 7498-1) • Equipamentos de Interconexão de Redes.',
    hint: 'Associe a escala crescente 1-2-3 do modelo OSI: Física (bits/Hub) → Enlace (MAC/Switch) → Rede (IP/Roteador).',
    dicaMacete: 'Escadinha OSI 1-2-3: Camada 1 = HUB (burro, repete bits); Camada 2 = SWITCH (MAC, quebra colisão); Camada 3 = ROTEADOR (IP, quebra broadcast)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu as camadas do Hub (Camada 1) e do Switch (Camada 2).',
      B: 'Incorreta. O Roteador opera na Camada 3 usando endereços IP e justamente segmenta domínios de broadcast.',
      C: 'Incorreta. O Hub não interpreta endereços IP nem isola domínios de colisão; é um repetidor multiporta de Camada 1.',
      D: 'Incorreta. Switch L2 opera na Camada 2 (Enlace), não na Camada 4 (Transporte).',
      E: 'Correta. Apresenta com precisão as camadas 1, 2 e 3 e os respectivos mecanismos de Hub, Switch e Roteador.'
    },
    porqueErrou: {
      0: 'Hub é Camada 1 (Física, não entende MAC) e Switch tradicional é Camada 2 (Enlace, usa tabela MAC).',
      1: 'Roteador pertence à Camada 3 (Rede), decide rotas por IP e cria fronteiras de broadcast entre sub-redes.',
      2: 'Hub compartilha o mesmo domínio de colisão entre todas as portas (half-duplex), ao contrário do Switch.',
      3: 'Camada 4 (Transporte) corresponde a protocolos como TCP e UDP, não ao funcionamento padrão de um Switch L2.'
    }
  },
  {
    id: 'base35_200_info_012',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Protocolos de Correio Eletrônico (SMTP, POP3 e IMAP)',
    question:
      'Um sargento acessa a mesma caixa de e-mail institucional no computador da seção, no notebook de casa e no smartphone funcional, necessitando enviar despachos e manter todas as mensagens lidas, pastas organizadas e rascunhos permanentemente sincronizados no servidor em todos os aparelhos. Quais protocolos atendem, respectivamente, ao ENVIO das mensagens e à LEITURA SINCRONIZADA no servidor?',
    options: [
      'POP3 e SMTP.',
      'SMTP e IMAP.',
      'SNMP e IMAP.',
      'SMTP e POP3.',
      'IMAP e FTP.'
    ],
    correctIndex: 1,
    explanation:
      'O SMTP (Simple Mail Transfer Protocol) é o protocolo responsável pelo ENVIO e encaminhamento de e-mails. Para recebimento e leitura em múltiplos dispositivos com sincronização em tempo real de pastas e status (lida/não lida) mantidos no servidor, utiliza-se o IMAP (Internet Message Access Protocol). O POP3 foi concebido para baixar mensagens localmente para um único cliente, em geral removendo-as do servidor.',
    fundamentacaoLegal: 'RFC 5321 (SMTP), RFC 9051 / 3501 (IMAP) e RFC 1939 (POP3) • Protocolos de E-mail.',
    hint: 'Lembre-se do macete de envio ("Sua Mensagem Tá Partindo") e da diferença entre baixar para um único PC (POP3) vs sincronizar no servidor (IMAP).',
    dicaMacete: 'SMTP = Sua Mensagem Tá Partindo (Envio). POP3 = Puxa pro PC. IMAP = Interage e Mantém sincronizado no servidor!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverte o papel de envio/recebimento e usa POP3, que não sincroniza pastas entre múltiplos dispositivos.',
      B: 'Correta. SMTP envia mensagens; IMAP mantém e sincroniza mensagens, pastas e status no servidor entre todos os aparelhos.',
      C: 'Incorreta. SNMP (Simple Network Management Protocol) é protocolo de gerenciamento/monitoramento de redes, pegadinha sonora com SMTP!',
      D: 'Incorreta. Acerta o SMTP para envio, mas o POP3 não oferece sincronização bidirecional de pastas no servidor entre vários dispositivos.',
      E: 'Incorreta. IMAP não realiza o envio de mensagens e FTP serve para transferência de arquivos.'
    },
    porqueErrou: {
      0: 'POP3 é protocolo de recebimento (não de envio), e SMTP é de envio (não de leitura).',
      2: 'Pegadinha clássica de sigla: SNMP é gerenciamento de rede (Network Management), enquanto o protocolo de envio de e-mail é SMTP (Mail Transfer)!',
      3: 'O POP3 baixa as mensagens para o dispositivo local sem sincronizar pastas e status lido/não lido entre múltiplos aparelhos como o IMAP.',
      4: 'FTP transfere arquivos entre cliente e servidor, não sendo protocolo de leitura de e-mails.'
    }
  },
  {
    id: 'base35_200_info_013',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Protocolos da Camada de Aplicação (DHCP, DNS, SSH, Telnet e RDP)',
    question:
      'Ao conectar um novo computador na rede interna da Diretoria de Tecnologia da PMPE, o equipamento recebe automaticamente seu endereço IP, máscara de sub-rede, gateway padrão e endereço do servidor DNS. Em seguida, o analista abre uma sessão remota em linha de comando criptografada para administrar um servidor Linux da corporação. Os protocolos empregados nessas duas tarefas são, respectivamente:',
    options: [
      'DNS e Telnet.',
      'ARP e FTP.',
      'DHCP e Telnet.',
      'DHCP e SSH.',
      'ICMP e RDP.'
    ],
    correctIndex: 3,
    explanation:
      'O DHCP (Dynamic Host Configuration Protocol) atribui dinamicamente parâmetros de rede (IP, máscara, gateway e DNS) aos hosts recém-conectados. O SSH (Secure Shell, porta TCP 22) fornece acesso remoto seguro em linha de comando com criptografia de ponta a ponta, substituindo o antigo Telnet (que trafegava credenciais em texto claro).',
    fundamentacaoLegal: 'RFC 2131 (DHCP) e RFC 4251 (SSH) • Protocolos da Arquitetura TCP/IP.',
    hint: 'Qual protocolo distribui IPs automaticamente na rede? E qual protocolo garante terminal remoto CRIPTOGRAFADO (ao contrário do Telnet)?',
    dicaMacete: 'DHCP = Distribui IP dinâmico. SSH = Secure SHell (terminal remoto CRIPTOGRAFADO, porta 22). Telnet = texto claro (inseguro, porta 23)!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. DNS traduz nomes de domínio em endereços IP (não distribui configurações IP), e Telnet não possui criptografia.',
      B: 'Incorreta. ARP mapeia IP em endereço MAC na rede local, e FTP transfere arquivos.',
      C: 'Incorreta. Acerta o DHCP, mas erra ao indicar Telnet, pois o Telnet trafega comandos e senhas em texto plano sem criptografia.',
      D: 'Correta. DHCP configura automaticamente os parâmetros IP do host e SSH realiza acesso remoto criptografado via terminal.',
      E: 'Incorreta. ICMP é protocolo de diagnóstico/erros (ex.: ping), e RDP (porta 3389) é protocolo de Área de Trabalho Remota gráfica.'
    },
    porqueErrou: {
      0: 'DNS resolve nomes (ex.: pm.pe.gov.br → IP), não entrega IP automático às estações; além disso, Telnet não é criptografado.',
      1: 'ARP traduz IP em MAC na LAN e FTP transfere arquivos — nenhum dos dois realiza as funções descritas.',
      2: 'Atenção à palavra "criptografada": o Telnet transmite tudo em texto claro; o acesso remoto seguro em CLI é o SSH!',
      4: 'ICMP serve para mensagens de controle/diagnóstico (ping/traceroute) e não para concessão dinâmica de IP.'
    }
  },
  {
    id: 'base35_200_info_014',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Endereçamento IPv4, IPv6 e Máscaras de Sub-rede',
    question:
      'Acerca das características estruturais dos protocolos de endereçamento IPv4 e IPv6 e do uso de máscaras de sub-rede, assinale a alternativa correta.',
    options: [
      'Enquanto o IPv4 emprega endereços de 32 bits expressos em quatro octetos decimais separados por pontos, o IPv6 emprega endereços de 128 bits escritos em notação hexadecimal em oito grupos separados por dois-pontos.',
      'O IPv6 utiliza endereços de 64 bits em notação decimal pontuada, mantendo total compatibilidade sintática com endereços IPv4 sem qualquer alteração de cabeçalho.',
      'Um endereço IPv4 como 192.168.300.15 é plenamente válido em redes privadas corporativas de classe C.',
      'Uma sub-rede IPv4 com máscara /24 (255.255.255.0) disponibiliza exatamente 256 endereços úteis atribuíveis simultaneamente a computadores hosts.',
      'O protocolo IPv6 manteve os pacotes tradicionais de broadcast de rede exatamente nos mesmos moldes do IPv4.'
    ],
    correctIndex: 0,
    explanation:
      'O IPv4 utiliza endereços de 32 bits divididos em 4 octetos decimais (cada um variando de 0 a 255). Para superar o esgotamento do IPv4, o IPv6 passou a utilizar 128 bits representados em 8 grupos de 4 dígitos hexadecimais separados por dois-pontos (:), eliminando o broadcast clássico (substituído por multicast e anycast).',
    fundamentacaoLegal: 'RFC 791 (IPv4) e RFC 8200 (IPv6) • Arquitetura de Endereçamento TCP/IP.',
    hint: 'Compare o tamanho em bits (32 vs 128), o limite de cada octeto IPv4 (0 a 255) e os dois endereços reservados em toda sub-rede IPv4 (rede e broadcast).',
    dicaMacete: 'IPv4 = 32 bits (4 octetos de 0 a 255; /24 tem 254 hosts úteis). IPv6 = 128 bits (8 blocos HEX separados por ":", SEM broadcast)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Define com exatidão o tamanho em bits e a notação padrão de IPv4 (32 bits decimais) e IPv6 (128 bits hexadecimais).',
      B: 'Incorreta. O IPv6 tem 128 bits (não 64), usa notação hexadecimal (não decimal) e possui formato de cabeçalho distinto do IPv4.',
      C: 'Incorreta. Cada octeto IPv4 tem 8 bits, variando exclusivamente de 0 a 255; o valor 300 torna o endereço inválido.',
      D: 'Incorreta. Em uma rede /24 há 256 endereços totais, mas 2 são reservados (endereço da rede .0 e broadcast .255), restando apenas 254 hosts úteis.',
      E: 'Incorreta. O IPv6 aboliu o broadcast tradicional, utilizando endereçamento unicast, multicast e anycast.'
    },
    porqueErrou: {
      1: 'O IPv6 possui 128 bits (não 64) e é representado em hexadecimal separado por dois-pontos (:).',
      2: 'Pegadinha de octeto: o maior número representável em 8 bits é 255 (2^8 - 1); logo "300" é impossível em IPv4!',
      3: 'Em qualquer sub-rede IPv4 (como /24), sempre subtraia 2 endereços (identificação da rede e broadcast): 2^8 - 2 = 254 hosts úteis.',
      4: 'Uma das grandes evoluções do IPv6 foi eliminar o tráfego de broadcast, substituindo-o por grupos multicast.'
    }
  },
  {
    id: 'base35_200_info_015',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Intranet, Extranet e VPN',
    question:
      'A Polícia Militar de Pernambuco opera um portal corporativo interno acessível exclusivamente a militares autenticados, construído com os mesmos padrões e protocolos da Internet (TCP/IP e HTTPS). Para que um oficial em deslocamento no interior acesse esse portal com sigilo utilizando a rede Wi-Fi pública de um hotel, estabelece-se um túnel criptografado sobre a Internet. Os dois conceitos descritos correspondem, respectivamente, a:',
    options: [
      'Extranet e DMZ (Zona Desmilitarizada).',
      'Deep Web e Proxy transparente.',
      'Intranet e VPN (Virtual Private Network).',
      'Intranet e HTTP sem criptografia.',
      'Extranet e Hub repetidor.'
    ],
    correctIndex: 2,
    explanation:
      'A Intranet é uma rede privada de uso interno da organização que emprega os mesmos protocolos da Internet (TCP/IP, HTTP/HTTPS). Para interligar com segurança um usuário remoto à rede corporativa atravessando uma rede pública (Internet), utiliza-se uma VPN (Rede Privada Virtual), que cria um túnel criptografado garantindo confidencialidade e integridade no tráfego.',
    fundamentacaoLegal: 'Arquitetura de Redes Corporativas • Intranet, Extranet e Túneis VPN (IPsec/TLS).',
    hint: 'Rede interna privada usando protocolos web = Intranet; túnel criptografado pela Internet pública para acessar a rede interna = ...',
    dicaMacete: 'INTRANET = interna da organização. EXTRANET = extensão controlada a parceiros/externos. VPN = túnel criptografado seguro sobre rede pública!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Extranet estende parte da rede a terceiros externos (fornecedores/parceiros), e DMZ é uma sub-rede perimetral para servidores expostos à Internet.',
      B: 'Incorreta. Deep Web designa páginas não indexadas por buscadores comuns, e proxy transparente não estabelece túnel criptografado ponta a ponta.',
      C: 'Correta. Intranet (rede privada interna com protocolos TCP/IP) e VPN (túnel criptografado sobre a Internet pública).',
      D: 'Incorreta. HTTP simples não oferece criptografia alguma e exporia credenciais na rede Wi-Fi do hotel.',
      E: 'Incorreta. Hub é um equipamento físico local de camada 1, sem qualquer relação com tunelamento criptografado remoto.'
    },
    porqueErrou: {
      0: 'Como o acesso é exclusivo a militares internos da própria instituição, trata-se de Intranet (não Extranet), e o túnel seguro é uma VPN (não DMZ).',
      1: 'Deep Web refere-se a conteúdo não indexado em motores de busca, conceito diferente da arquitetura corporativa Intranet + VPN.',
      3: 'Tráfego em HTTP puro via Wi-Fi público fica vulnerável a interceptação (sniffing); o túnel seguro é a VPN.',
      4: 'Extranet volta-se a agentes externos autorizados e Hub é um repetidor físico local.'
    }
  },
  {
    id: 'base35_200_info_016',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Redes de Computadores • Portas Padrão (Well-Known Ports) de Protocolos',
    question:
      'Durante a revisão das regras de filtragem do firewall perimetral de um centro integrado de operações, o técnico conferiu as portas padrão (well-known ports) de quatro protocolos fundamentais da arquitetura TCP/IP. Assinale a alternativa em que TODOS os protocolos estão corretamente vinculados às suas respectivas portas padrão.',
    options: [
      'HTTP (443), HTTPS (80), FTP (53) e SSH (25).',
      'HTTP (80), HTTPS (443), SMTP (110) e POP3 (25).',
      'HTTP (80), HTTPS (443), DNS (53) e SSH (22).',
      'HTTP (21), HTTPS (22), DNS (80) e RDP (443).',
      'HTTP (80), HTTPS (8080 obrigatória), DNS (23) e SSH (21).'
    ],
    correctIndex: 2,
    explanation:
      'Segundo o registro oficial da IANA para portas conhecidas: HTTP utiliza porta TCP 80; HTTPS (HTTP sobre TLS/SSL) utiliza porta TCP 443; DNS utiliza porta UDP/TCP 53; e SSH utiliza porta TCP 22.',
    fundamentacaoLegal: 'IANA Service Name and Transport Protocol Port Number Registry • Well-Known Ports (0–1023).',
    hint: 'Confirme as quatro campeãs de prova: HTTP=80, HTTPS=443, DNS=53 e SSH=22 (lembre também: FTP=21/20, Telnet=23, SMTP=25, POP3=110, IMAP=143).',
    dicaMacete: 'Decore o bloco de ouro: FTP 20/21 • SSH 22 • Telnet 23 • SMTP 25 • DNS 53 • HTTP 80 • POP3 110 • IMAP 143 • HTTPS 443 • RDP 3389!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu HTTP (80) com HTTPS (443), atribuiu 53 (DNS) ao FTP e 25 (SMTP) ao SSH.',
      B: 'Incorreta. Acerta HTTP e HTTPS, mas inverteu SMTP (25/587) com POP3 (110).',
      C: 'Correta. HTTP (80), HTTPS (443), DNS (53) e SSH (22) estão todos exatamente conforme o padrão IANA.',
      D: 'Incorreta. Porta 21 é FTP controle, 22 é SSH, 80 é HTTP e 443 é HTTPS (RDP usa 3389).',
      E: 'Incorreta. HTTPS padrão é 443 (8080 é alternativa comum de HTTP/proxy), 23 é Telnet e 21 é FTP.'
    },
    porqueErrou: {
      0: 'HTTP é porta 80 e HTTPS é porta 443 (o "S" seguro fica na 443); além disso, 53 é DNS e 25 é SMTP.',
      1: 'Pegadinha perigosa: SMTP usa porta 25 (e submissão 587), enquanto POP3 usa porta 110 — elas foram trocadas!',
      3: 'RDP (Área de Trabalho Remota) utiliza a porta 3389, HTTP usa 80 e DNS usa 53.',
      4: 'A porta padrão oficial do HTTPS é 443, do DNS é 53 e do SSH é 22.'
    }
  },
  {
    id: 'base35_200_info_017',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Princípios Fundamentais (CID, Autenticidade e Irretratabilidade)',
    question:
      'Um policial militar assinou eletronicamente um termo de cautela de armamento utilizando seu certificado digital ICP-Brasil. Meses depois, durante uma sindicância, o sistema comprovou tecnicamente que (1) o militar não poderia negar validamente a autoria da assinatura aposta no documento e que (2) o texto do termo não sofreu qualquer modificação indevida desde o momento da assinatura. Quais princípios da Segurança da Informação foram diretamente assegurados nos pontos (1) e (2), respectivamente?',
    options: [
      'Confidencialidade e Disponibilidade.',
      'Disponibilidade e Confidencialidade.',
      'Confidencialidade e Irretratabilidade.',
      'Disponibilidade e Integridade.',
      'Irretratabilidade (Não Repúdio) e Integridade.'
    ],
    correctIndex: 4,
    explanation:
      'A assinatura digital com certificado ICP-Brasil assegura Autenticidade (identidade do signatário), Irretratabilidade / Não Repúdio (impossibilidade de o autor negar validamente a autoria do ato) e Integridade (garantia de que o documento não foi alterado após assinado). Atenção: assinar digitalmente NÃO garante Confidencialidade (sigilo do conteúdo), pois o texto pode permanecer legível.',
    fundamentacaoLegal: 'ABNT NBR ISO/IEC 27001 e MP nº 2.200-2/2001 (ICP-Brasil) • Princípios da Segurança da Informação.',
    hint: 'Não poder negar a autoria = Não Repúdio (Irretratabilidade); garantia de que o conteúdo não foi adulterado = Integridade. Cuidado: assinatura digital NÃO implica sigilo!',
    dicaMacete: 'Assinatura Digital garante A-I-I (Autenticidade, Integridade e Irretratabilidade), MAS NÃO garante Confidencialidade!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Assinatura digital não cifra o corpo do documento para torná-lo secreto (Confidencialidade) nem trata de uptime do servidor (Disponibilidade).',
      B: 'Incorreta. Nenhum dos dois pontos trata de Disponibilidade ou de Confidencialidade.',
      C: 'Incorreta. Confidencialidade protege contra acesso não autorizado (sigilo), o que não é garantido apenas por uma assinatura digital.',
      D: 'Incorreta. O ponto (1) refere-se à impossibilidade de negar autoria (Irretratabilidade), e não à Disponibilidade.',
      E: 'Correta. Impedir a negativa de autoria é Irretratabilidade (Não Repúdio); provar ausência de alteração é Integridade.'
    },
    porqueErrou: {
      0: 'Armadilha recorrente: assinatura digital por si só NÃO garante Confidencialidade — um documento assinado pode até ser público!',
      1: 'Disponibilidade garante que o sistema/dado esteja acessível quando necessário, não tratando de autoria ou inalterabilidade.',
      2: 'Você confundiu integridade/não repúdio com Confidencialidade (sigilo), que exige cifragem do conteúdo do documento.',
      3: 'O ponto (2) é realmente Integridade, mas o ponto (1) ("não poder negar a autoria") define Irretratabilidade / Não Repúdio.'
    }
  },
  {
    id: 'base35_200_info_018',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Códigos Maliciosos (Malwares)',
    question:
      'Segundo a classificação adotada pela Cartilha de Segurança do CERT.br, durante um incidente cibernético identificou-se primeiro um artefato malicioso capaz de se autopropagar automaticamente pelas estações da rede explorando falhas de software, sem depender de um arquivo hospedeiro nem de cliques dos usuários. Em seguida, detectou-se um conjunto de ferramentas ocultas no sistema operacional destinado a esconder processos, arquivos e conexões maliciosas para manter acesso privilegiado sem detecção pelo antivírus. Esses dois malwares são, respectivamente:',
    options: [
      'Vírus de macro e Adware.',
      'Worm e Rootkit.',
      'Cavalo de Troia (Trojan) e Keylogger.',
      'Ransomware e Botnet.',
      'Spyware e Backdoor simples.'
    ],
    correctIndex: 1,
    explanation:
      'O Worm (verme) caracteriza-se pela propagação autônoma em redes explorando vulnerabilidades, sem precisar infectar arquivos hospedeiros nem exigir execução manual pelo usuário (diferentemente do vírus comum). Já o Rootkit é um conjunto de programas e técnicas projetado para esconder e assegurar a presença de invasores ou outros malwares em um sistema comprometido, camuflando processos e arquivos das ferramentas de detecção.',
    fundamentacaoLegal: 'Cartilha de Segurança para Internet (CERT.br / NIC.br) • Taxonomia de Códigos Maliciosos.',
    hint: 'Propagação automática pela rede sem arquivo hospedeiro = Worm; kit que esconde a invasão e processos no nível do sistema = ...',
    dicaMacete: 'WORM = propaga SOZINHO pela rede. TROJAN = presente de grego (não se propaga sozinho). ROOTKIT = capa da invisibilidade do invasor!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Vírus de macro depende de documentos hospedeiros (Word/Excel) e Adware exibe propagandas indesejadas.',
      B: 'Correta. Worm (autopropagação em rede explorando vulnerabilidades) e Rootkit (ocultação de processos/arquivos maliciosos no sistema).',
      C: 'Incorreta. O Trojan disfarça-se de software legítimo e não se autopropaga pela rede; o Keylogger captura teclas digitadas pelo usuário.',
      D: 'Incorreta. Ransomware criptografa/bloqueia dados exigindo resgate; Botnet é uma rede de máquinas zumbis controladas remotamente.',
      E: 'Incorreta. Spyware monitora atividades/dados do usuário para terceiros, sem ser definido pela autopropagação explorando falhas de rede.'
    },
    porqueErrou: {
      0: 'Vírus precisa de arquivo hospedeiro e execução; Adware foca em anúncios, não em camuflar invasão no sistema.',
      2: 'Trojan NÃO se autopropaga pela rede (precisa enganar o usuário para ser instalado), e Keylogger apenas registra o que é digitado no teclado.',
      3: 'Ransomware sequestra arquivos pedindo resgate (criptografia); Botnet é o exército de computadores zumbis usados em ataques como DDoS.',
      4: 'Spyware coleta informações de forma sorrateira, mas o malware famoso por autopropagar-se automaticamente pela rede é o Worm.'
    }
  },
  {
    id: 'base35_200_info_019',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Ataques Cibernéticos (Pharming, Phishing, DDoS e SQL Injection)',
    question:
      'Um servidor público digitou CORRETAMENTE na barra de endereços do navegador o domínio oficial de seu banco, sem ter clicado em nenhum link recebido por e-mail ou mensagem. Contudo, como o roteador da rede havia sofrido envenenamento de cache DNS (DNS poisoning), o navegador o redirecionou silenciosamente para uma página fraudulenta idêntica à do banco com o objetivo de roubar suas credenciais. Essa modalidade específica de ataque é denominada:',
    options: [
      'Phishing tradicional por engenharia social.',
      'Ataque de Negação de Serviço Distribuído (DDoS).',
      'SQL Injection.',
      'Pharming.',
      'Ataque de Força Bruta (Brute Force).'
    ],
    correctIndex: 3,
    explanation:
      'O Pharming é uma variação técnica avançada de fraude que redireciona o usuário para um site falso MESMO quando ele digita corretamente a URL legítima no navegador, mediante comprometimento do serviço DNS (DNS poisoning) ou alteração maliciosa do arquivo hosts local.',
    fundamentacaoLegal: 'Cartilha de Segurança para Internet (CERT.br) • Golpes na Internet (Phishing vs Pharming).',
    hint: 'A vítima NÃO clicou em link falso — digitou a URL certinha, mas o DNS foi envenenado para levá-la a um site clone!',
    dicaMacete: 'PHISHING = pescaria (usuário clica em isca/link falso). PHARMING = corrupção do DNS/hosts (usuário digita certo e cai no site falso)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. O Phishing tradicional depende de persuadir a vítima a clicar em um link ou anexo enganoso (isca de engenharia social).',
      B: 'Incorreta. O ataque DDoS visa esgotar recursos de rede/servidor para derrubar o serviço (ataque à Disponibilidade), não redirecionar DNS para roubar senhas.',
      C: 'Incorreta. SQL Injection explora falhas de validação de entrada em aplicações web para injetar comandos maliciosos diretamente no banco de dados.',
      D: 'Correta. O Pharming manipula a resolução DNS (DNS poisoning) ou o arquivo hosts para sequestrar acessos a domínios legítimos digitados corretamente.',
      E: 'Incorreta. Força Bruta consiste em testar sistematicamente milhares/milhões de combinações de senhas até acertar.'
    },
    porqueErrou: {
      0: 'Distinção clássica de prova: no Phishing a vítima cai numa isca/link; quando o usuário digita a URL CERTA e é redirecionado por corrupção de DNS, chama-se PHARMING!',
      1: 'DDoS derruba servidores por sobrecarga de requisições (afeta a Disponibilidade), sem clonar páginas via DNS.',
      2: 'SQL Injection injeta instruções SQL maliciosas em formulários ou parâmetros web para acessar/alterar bancos de dados.',
      4: 'Força Bruta tenta adivinhar credenciais por tentativa e erro automatizada, não envenena DNS.'
    }
  },
  {
    id: 'base35_200_info_020',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Criptografia Simétrica vs Assimétrica e Assinatura Digital',
    question:
      'Na criptografia assimétrica (de chave pública) aplicada à ASSINATURA DIGITAL de um ofício eletrônico enviado por Alice para Bruno, qual sequência de chaves e resumo criptográfico é utilizada por Alice para gerar a assinatura e por Bruno para verificar sua validade?',
    options: [
      'Alice calcula o resumo criptográfico (hash) do ofício e o cifra com a sua própria chave privada; Bruno decifra a assinatura com a chave pública de Alice e compara o hash obtido com o hash recalculado do ofício recebido.',
      'Alice cifra o ofício inteiro com a chave pública de Bruno; Bruno valida a assinatura decifrando o ofício com a sua própria chave privada.',
      'Alice assina o hash do ofício com a sua própria chave pública; Bruno verifica a assinatura aplicando a chave privada de Alice.',
      'Alice e Bruno compartilham previamente uma mesma chave secreta simétrica AES para gerar e comprovar a assinatura irretratável do ofício.',
      'Alice cifra o hash do ofício com a chave privada de Bruno; Bruno valida a assinatura usando a chave pública de Alice.'
    ],
    correctIndex: 0,
    explanation:
      'Na assinatura digital: o remetente (Alice) gera o hash do documento e o cifra usando SUA PRÓPRIA CHAVE PRIVADA (que só ela possui, garantindo autoria e não repúdio). Qualquer destinatário (Bruno) verifica a assinatura aplicando a CHAVE PÚBLICA DE ALICE sobre a assinatura para recuperar o hash original e comparando-o com o hash recém-calculado do documento recebido (garantindo integridade).',
    fundamentacaoLegal: 'Infraestrutura de Chaves Públicas (PKI / ICP-Brasil) • Criptografia Assimétrica (RSA/ECDSA) e Funções Hash.',
    hint: 'Não confunda SIGILO (que usa chaves do destinatário) com ASSINATURA DIGITAL (que usa o par de chaves do REMETENTE)!',
    dicaMacete: 'SIGILO = chaves do DESTINATÁRIO (cifra com Pública dele, abre com Privada dele). ASSINATURA = chaves do REMETENTE (assina com Privada própria, confere com Pública própria)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Assinatura digital utiliza o par de chaves do remetente (Alice): privada para assinar o hash, pública para qualquer pessoa verificar.',
      B: 'Incorreta. Cifrar com a chave pública de Bruno e decifrar com a privada de Bruno é o processo de CONFIDENCIALIDADE (sigilo), e não de assinatura digital.',
      C: 'Incorreta. A chave privada de Alice é secreta e jamais é entregue a Bruno; além disso, ninguém assina com chave pública.',
      D: 'Incorreta. Criptografia simétrica (mesma chave nos dois lados) não garante não repúdio, pois Bruno também teria a chave capaz de forjar a assinatura.',
      E: 'Incorreta. Alice não tem acesso à chave privada de Bruno, e chaves de titulares distintos não formam par matemático válido.'
    },
    porqueErrou: {
      1: 'Pegadinha nível difícil: você descreveu a criptografia para CONFIDENCIALIDADE (chaves de Bruno)! Para ASSINATURA DIGITAL, usam-se as chaves de ALICE (remetente).',
      2: 'A chave privada nunca sai da posse de seu titular; é com ela que Alice assina, e é a chave pública de Alice que Bruno usa na conferência.',
      3: 'Chave simétrica (AES) garante sigilo rápido, mas NÃO serve para assinatura digital irretratável porque ambos possuem a mesma chave.',
      4: 'Alice não possui a chave privada de Bruno — cada usuário mantém exclusivamente a própria chave privada em sigilo.'
    }
  },
  {
    id: 'base35_200_info_021',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Defesa de Perímetro (Firewall, IDS e IPS)',
    question:
      'Na arquitetura de segurança de redes corporativas, empregam-se controles complementares como Firewall, IDS (Intrusion Detection System) e IPS (Intrusion Prevention System). Assinale a alternativa que apresenta corretamente a principal diferença operacional entre um IDS e um IPS.',
    options: [
      'O IDS atua bloqueando ativamente pacotes maliciosos na camada física, enquanto o IPS apenas gera relatórios mensais sem bloquear o tráfego.',
      'Tanto o IDS quanto o IPS substituem integralmente a necessidade de backups periódicos e de criptografia contra perda física de discos.',
      'O Firewall filtra exclusivamente mensagens de spam em caixas postais, enquanto o IDS substitui o servidor DNS da rede local.',
      'O IDS atua de forma passiva monitorando o tráfego para detectar atividades suspeitas e gerar alertas aos administradores, enquanto o IPS atua em linha (inline) podendo bloquear ou descartar ativamente pacotes maliciosos em tempo real.',
      'O IPS opera apenas desconectado da rede analisando arquivos em mídias removíveis, enquanto o IDS atua somente em redes Wi-Fi domésticas.'
    ],
    correctIndex: 3,
    explanation:
      'A letra central da sigla revela a essência: IDS (Detection) monitora cópias do tráfego de forma passiva (fora da linha principal) para detectar assinaturas ou anomalias e emitir alertas/logs; já o IPS (Prevention) fica posicionado em linha (inline) no fluxo da rede, sendo capaz de detectar E bloquear/descartar pacotes ou derrubar conexões maliciosas proativamente em tempo real.',
    fundamentacaoLegal: 'NIST SP 800-94 • Guide to Intrusion Detection and Prevention Systems (IDPS).',
    hint: 'Traduza o "D" de IDS (Detection = detectar/avisar) e o "P" de IPS (Prevention = prevenir/bloquear em linha)!',
    dicaMacete: 'IDS = Detecção (câmera/alarme: vê e AVISA). IPS = Prevenção (guarda na porta/inline: vê e BLOQUEIA)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu os papéis: quem bloqueia ativamente em tempo real é o IPS, e não o IDS.',
      B: 'Incorreta. Segurança em profundidade não dispensa backups nem criptografia; IDS/IPS não recuperam dados perdidos por falha física.',
      C: 'Incorreta. Firewall filtra tráfego de rede (IPs, portas, protocolos/aplicações) e IDS não tem relação com resolução de nomes DNS.',
      D: 'Correta. Distingue exatamente a postura passiva/alerta do IDS frente à postura inline/bloqueio proativo do IPS.',
      E: 'Incorreta. Ambos são sistemas de segurança de rede/host em operação contínua, não ferramentas offline de pendrive.'
    },
    porqueErrou: {
      0: 'Você trocou as siglas: "D" (Detection) apenas detecta e alerta passivamente; "P" (Prevention) previne e bloqueia em linha (inline)!',
      1: 'Nenhum controle de rede substitui uma política de backup contra falhas físicas ou desastres.',
      2: 'Firewall atua no controle de fluxo de rede por regras/políticas, não sendo um mero filtro antispam.',
      4: 'O IPS precisa estar inline no tráfego de rede justamente para interromper ataques em tempo real.'
    }
  },
  {
    id: 'base35_200_info_022',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Segurança da Informação • Autenticação em Dois Fatores (2FA / MFA)',
    question:
      'Com o intuito de reforçar a proteção do portal de consultas operacionais, a diretoria de TI tornou obrigatória a Autenticação em Dois Fatores (2FA). Assinale a alternativa que exemplifica corretamente uma autenticação legítima em DOIS FATORES distintos.',
    options: [
      'Informar uma senha alfanumérica pessoal (algo que o usuário sabe) e confirmar o logon com um código temporário TOTP gerado no aplicativo autenticador do celular cadastrado (algo que o usuário possui).',
      'Informar uma senha alfanumérica pessoal e, na etapa seguinte, digitar um PIN numérico de 6 dígitos memorizado pelo usuário.',
      'Digitar o número da matrícula funcional e responder corretamente à pergunta secreta cadastrada previamente.',
      'Digitar a senha pessoal em letras maiúsculas e resolver um desafio visual CAPTCHA selecionando imagens de semáforos.',
      'Efetuar o logon utilizando janela anônima do navegador com preenchimento automático de senha.'
    ],
    correctIndex: 0,
    explanation:
      'A autenticação multifator (2FA/MFA) exige a combinação de pelo menos DUAS categorias distintas de fatores: (1) algo que você SABE (senha, PIN), (2) algo que você POSSUI (token físico, smartphone com app autenticador, smart card) e (3) algo que você É (biometria: digital, face, íris). Combinar senha + código gerado no smartphone reúne dois fatores distintos (conhecimento + posse).',
    fundamentacaoLegal: 'NIST SP 800-63B (Digital Identity Guidelines) e Cartilha CERT.br • Autenticação em Dois Fatores (2FA).',
    hint: 'Cuidado com a pegadinha: duas senhas diferentes (ex.: senha + PIN) continuam sendo apenas UM fator ("algo que você sabe")!',
    dicaMacete: '3 fatores de MFA: SABE (senha/PIN) • TEM (token/celular/cartão) • É (biometria). Para ser 2FA real, tem que misturar DUAS categorias diferentes!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Correta. Combina dois fatores de categorias diferentes: conhecimento (senha) + posse (dispositivo físico com app TOTP).',
      B: 'Incorreta. Senha e PIN memorizado pertencem ambos à mesma categoria ("algo que você sabe"), configurando verificação em duas etapas de fator único.',
      C: 'Incorreta. Matrícula (identificador) e pergunta secreta baseiam-se apenas em conhecimento ("algo que você sabe").',
      D: 'Incorreta. CAPTCHA verifica se o cliente é humano (anti-bot), não constituindo fator de autenticação da identidade do usuário.',
      E: 'Incorreta. Janela anônima não adiciona nenhum fator de autenticação; apenas não salva histórico local da sessão.'
    },
    porqueErrou: {
      1: 'Pegadinha clássica: pedir senha + PIN memorizado usa o MESMO fator duas vezes ("algo que você sabe") — não é 2FA verdadeiro!',
      2: 'Pergunta secreta também pertence ao fator de conhecimento ("algo que você sabe"), sem envolver posse ou biometria.',
      3: 'CAPTCHA serve para barrar robôs automatizados, não para comprovar a identidade do militar por um segundo fator.',
      4: 'Navegação anônima atua na privacidade local do navegador e não acrescenta autenticação multifator.'
    }
  },
  {
    id: 'base35_200_info_023',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Navegadores Web • Navegação Anônima (Chrome) / InPrivate (Edge)',
    question:
      'Em um computador compartilhado do alojamento, um servidor abriu uma janela de Navegação Anônima (Google Chrome) / InPrivate (Microsoft Edge), consultou um sistema web institucional e baixou um arquivo PDF de escala de serviço. Ao fechar TODAS as janelas anônimas abertas, o que efetivamente acontece?',
    options: [
      'O arquivo PDF baixado é automaticamente apagado do disco rígido e o endereço IP real do computador permanece oculto para todos os sites visitados.',
      'O provedor de internet (ISP) e o administrador da rede corporativa ficam tecnicamente impedidos de registrar os domínios acessados.',
      'O histórico de navegação, o cache e os cookies gerados naquela sessão são descartados pelo navegador, mas o arquivo PDF baixado permanece gravado no computador e a navegação continuou visível ao provedor de internet e ao firewall da rede.',
      'Todos os favoritos adicionados durante a sessão anônima são excluídos automaticamente junto com os arquivos da pasta Downloads.',
      'A janela anônima bloqueia integralmente ataques de phishing, keyloggers e malwares presentes no sistema operacional.'
    ],
    correctIndex: 2,
    explanation:
      'A Navegação Anônima / InPrivate oferece privacidade estritamente LOCAL no navegador: ao encerrar todas as janelas anônimas, descartam-se histórico, cookies, cache e dados de formulários daquela sessão. Contudo, ARQUIVOS BAIXADOS (downloads) e FAVORITOS criados permanecem salvos no computador, e o tráfego continua perfeitamente visível ao provedor de internet (ISP), ao firewall/proxy corporativo e aos sites acessados.',
    fundamentacaoLegal: 'Documentação Oficial Google Chrome, Microsoft Edge e Mozilla Firefox • Funcionamento da Navegação Privativa.',
    hint: 'A aba anônima NÃO é VPN nem antivírus! Lembre do que FICA salvo localmente (downloads e favoritos) e de quem continua vendo seu acesso.',
    dicaMacete: 'Aba anônima APAGA ao fechar: histórico, cookies e cache. NÃO APAGA: Downloads e Favoritos! NÃO ESCONDE de: ISP, firewall da empresa e sites!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Downloads não são apagados ao fechar a aba anônima e ela não mascara o endereço IP como uma VPN ou rede Tor.',
      B: 'Incorreta. O tráfego de rede continua passando normalmente pelo roteador/firewall da rede e pelo provedor de internet.',
      C: 'Correta. Resume com rigor o que é descartado localmente e as limitações reais da navegação anônima (downloads preservados + visibilidade na rede).',
      D: 'Incorreta. Tanto os favoritos criados quanto os downloads feitos na aba anônima permanecem preservados após fechá-la.',
      E: 'Incorreta. Navegação anônima não oferece proteção contra phishing, vírus ou keyloggers instalados na máquina.'
    },
    porqueErrou: {
      0: 'Downloads feitos na aba anônima FICAM gravados na pasta Downloads do PC, e o IP público do computador não é ocultado!',
      1: 'Aba anônima não cria túnel criptografado nem oculta domínios do provedor de internet ou do firewall corporativo.',
      3: 'Tanto favoritos quanto arquivos baixados sobrevivem ao fechamento de todas as janelas anônimas.',
      4: 'Navegação anônima não substitui antivírus nem impede que um keylogger capture o que é digitado.'
    }
  },
  {
    id: 'base35_200_info_024',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Navegadores Web • Cookies e Cache de Navegação',
    question:
      'Nos navegadores web modernos (Google Chrome, Mozilla Firefox e Microsoft Edge), os mecanismos de Cookies e Cache desempenham funções técnicas distintas e complementares. Assinale a alternativa que caracteriza corretamente ambos os recursos.',
    options: [
      'Cookies armazenam arquivos pesados de vídeo e imagens em alta resolução para acelerar a página, enquanto o Cache armazena exclusivamente senhas bancárias criptografadas.',
      'Cookies são programas executáveis maliciosos instalados automaticamente por sites, enquanto o Cache é o módulo antivírus embutido no navegador.',
      'O Cache do navegador é armazenado exclusivamente nos servidores remotos do provedor de conteúdo, nunca ocupando espaço no disco do usuário.',
      'Limpar o Cache desconecta obrigatoriamente o usuário de todos os sites autenticados, enquanto apagar os Cookies jamais encerra sessões ativas de login.',
      'Cookies são pequenos arquivos de texto gravados pelo navegador a pedido dos sites para manter estado de sessão, autenticação e preferências do usuário, enquanto o Cache guarda cópias locais temporárias de recursos estáticos (como imagens, CSS e scripts) para agilizar recarregamentos.'
    ],
    correctIndex: 4,
    explanation:
      'Como o protocolo HTTP é originalmente sem estado (stateless), os Cookies (pequenos arquivos de texto) permitem aos sites manter sessões autenticadas, carrinhos de compras e preferências. Já o Cache armazena temporariamente no dispositivo local recursos estáticos já baixados (imagens, folhas de estilo CSS, JavaScript) para reduzir o tráfego de rede e acelerar carregamentos futuros.',
    fundamentacaoLegal: 'RFC 6265 (HTTP State Management Mechanism — Cookies) e RFC 9111 (HTTP Caching).',
    hint: 'Pense no que faz você continuar logado em um site (Cookies) e no que evita baixar novamente o logotipo do site toda vez que abre a página (Cache)!',
    dicaMacete: 'COOKIES = crachá/lembrete de texto (sessão, login, preferências). CACHE = cópia local de mídia/layout para carregar mais RÁPIDO!',
    difficulty: 'medium',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Inverteu parcialmente e errou o propósito: imagens/mídias ficam no Cache, e o Cache não serve para guardar senhas bancárias.',
      B: 'Incorreta. Cookies legítimos são arquivos de texto passivos (não executáveis nem vírus), e Cache não é antivírus.',
      C: 'Incorreta. O cache do navegador fica armazenado justamente no disco/memória local do dispositivo do usuário.',
      D: 'Incorreta. É o oposto: apagar os COOKIES encerra sessões autenticadas (faz logout); limpar o Cache apenas força baixar novamente os arquivos estáticos.',
      E: 'Correta. Descreve com precisão técnica a finalidade distinta de Cookies (estado/sessão) e Cache (desempenho/reaproveitamento local).'
    },
    porqueErrou: {
      0: 'Cookies são arquivos minúsculos de texto (até ~4 KB) para sessão/preferências — quem armazena imagens e arquivos estáticos da página é o Cache.',
      1: 'Cookies são apenas arquivos de texto (não executam código), embora cookies de terceiros possam ser usados para rastreamento publicitário.',
      2: 'O cache do navegador fica gravado localmente no computador/celular do usuário para evitar baixá-lo de novo pela Internet.',
      3: 'Quem mantém você logado são os Cookies de sessão! Apagar Cookies faz sair das contas; apagar o Cache apenas recarrega imagens e estilos.'
    }
  },
  {
    id: 'base35_200_info_025',
    categoryId: 'informatica',
    bloco: 'bloco_2',
    materiaNome: 'Noções de Informática',
    topicoEdital: 'Computação em Nuvem (Cloud Computing) • Modelos de Serviço (SaaS, PaaS e IaaS)',
    question:
      'A Secretaria de Defesa Social contratou três soluções distintas em computação em nuvem:\n(1) um serviço pronto de webmail corporativo e edição colaborativa de documentos acessado diretamente pelo navegador pelos usuários finais;\n(2) um ambiente gerenciado onde os programadores publicam diretamente o código-fonte de aplicações web e APIs, sem administrar o sistema operacional dos servidores;\n(3) máquinas virtuais, redes virtuais e volumes de armazenamento elásticos nos quais a própria equipe de TI instala e gerencia o sistema operacional e todas as aplicações.\nEsses três modelos de serviço correspondem, respectivamente, a:',
    options: [
      'IaaS, PaaS e SaaS.',
      'SaaS, PaaS e IaaS.',
      'PaaS, SaaS e IaaS.',
      'SaaS, IaaS e PaaS.',
      'IaaS, SaaS e PaaS.'
    ],
    correctIndex: 1,
    explanation:
      'Segundo a definição padrão do NIST (SP 800-145): (1) aplicação pronta para o usuário final via navegador (ex.: Gmail, Microsoft 365) é SaaS (Software as a Service); (2) plataforma gerenciada para desenvolvedores implantarem apenas seu código sem gerir o SO (ex.: Google App Engine, Azure App Service) é PaaS (Platform as a Service); (3) infraestrutura virtualizada com controle do SO pelo cliente (ex.: AWS EC2, Compute Engine) é IaaS (Infrastructure as a Service).',
    fundamentacaoLegal: 'NIST SP 800-145 • The NIST Definition of Cloud Computing (Modelos IaaS, PaaS e SaaS).',
    hint: 'Associe o público principal de cada camada: usuário final (Software = SaaS), desenvolvedor de código (Plataforma = PaaS) e administrador de servidores/SO (Infraestrutura = IaaS).',
    dicaMacete: 'Pirâmide da Nuvem (do topo para a base): SaaS = Usuário final (Software pronto) • PaaS = Programador (Plataforma de código) • IaaS = Admin de TI (Infraestrutura/VMs)!',
    difficulty: 'hard',
    banca: 'Instituto AOCP',
    simuladoOrigem: 'caderno_200_base35',
    analiseAlternativas: {
      A: 'Incorreta. Apresenta exatamente a ordem inversa à descrita no enunciado.',
      B: 'Correta. (1) webmail/docs prontos = SaaS; (2) plataforma gerenciada para deploy de código = PaaS; (3) VMs/redes/discos com gestão de SO pelo cliente = IaaS.',
      C: 'Incorreta. Inverteu SaaS com PaaS nos itens (1) e (2).',
      D: 'Incorreta. Inverteu PaaS com IaaS nos itens (2) e (3).',
      E: 'Incorreta. Classificou o serviço pronto ao usuário final como IaaS e a infraestrutura de VMs como PaaS.'
    },
    porqueErrou: {
      0: 'A ordem foi invertida: o item (1) é software pronto no navegador (SaaS) e o item (3) é infraestrutura de VMs e redes (IaaS).',
      2: 'O usuário final acessando webmail pronto consome SaaS (Software); PaaS é voltado a desenvolvedores que publicam código.',
      3: 'Quando o cliente instala e gerencia o próprio sistema operacional em máquinas virtuais (item 3), o modelo é IaaS (Infraestrutura), e não PaaS.',
      4: 'Lembre da correspondência direta: (1) Software pronto = SaaS, (2) Plataforma de desenvolvimento = PaaS, (3) Infraestrutura virtual = IaaS.'
    }
  }
];
