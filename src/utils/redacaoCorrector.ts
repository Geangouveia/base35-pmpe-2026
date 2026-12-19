/**
 * CORRETOR AUTOMÁTICO DE REDAÇÃO (PADRÃO INSTITUTO AOCP • PMPE 2026)
 * + LEITOR OCR DE REDAÇÃO MANUSCRITA VIA FOTO (TESSERACT.JS PT-BR)
 *
 * Avalia os 5 critérios oficiais da banca AOCP (8 pontos cada = 40 pontos; corte mínimo 24 pts):
 *  1. Estrutura Dissertativo-Argumentativa & Extensão Oficial (20 a 30 linhas)
 *  2. Adequação ao Tema Proposto & Argumentação (Detecção de Fuga/Tangenciamento e 1ª Pessoa)
 *  3. Coesão & Coerência Textual (Conectivos Inter/Intraparágrafos & Repetições Léxicas)
 *  4. Repertório Sociocultural / Jurídico & Proposta de Intervenção Completa
 *  5. Domínio da Norma Culta (Ortografia, Regência, Concordância, Oralidade e Pontuação)
 */

import type { RedacaoTema } from '../data/redacaoData';

export interface CriterionEvaluation {
  id: string;
  title: string;
  score: number;
  maxScore: number;
  status: 'excelente' | 'bom' | 'atencao' | 'critico';
  feedback: string;
  highlights: string[];
}

export interface EssayGrammarIssue {
  excerpt: string;
  reason: string;
  fix: string;
}

export interface RedacaoCorrectionReport {
  totalScore: number; // 0 a 40 pontos (escala oficial AOCP PMPE)
  maxScore: number; // 40
  percentage: number; // 0 a 100%
  verdict: string;
  verdictColor: string;
  eliminationRisk: boolean;
  eliminationReasons: string[];
  criteria: CriterionEvaluation[];
  strengths: string[];
  errorsFound: EssayGrammarIssue[];
  actionPlan: string[];
  metrics: {
    lines: number;
    words: number;
    paragraphs: number;
    connectorsCount: number;
    repertoireCount: number;
    interventionElementsCount: number;
    themeMatchPercent: number;
  };
  checklistAuto: {
    c1_tipologia: boolean;
    c2_tema: boolean;
    c3_coesao: boolean;
    c4_gramatica: boolean;
    c5_intervencao: boolean;
  };
}

function normalizeStr(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const STOPWORDS = new Set([
  'para', 'como', 'mais', 'pelo', 'pela', 'pelos', 'pelas', 'esse', 'essa', 'esses', 'essas',
  'este', 'esta', 'estes', 'estas', 'isso', 'isto', 'aqui', 'onde', 'quando', 'porque', 'pois',
  'entre', 'sobre', 'ainda', 'muito', 'muita', 'muitos', 'muitas', 'todos', 'todas', 'todo',
  'toda', 'cada', 'seus', 'suas', 'nosso', 'nossa', 'nossos', 'nossas', 'eles', 'elas', 'voce',
  'voces', 'como', 'qual', 'quais', 'quem', 'cujo', 'cuja', 'assim', 'entao', 'tambem', 'mesmo',
  'mesma', 'pode', 'podem', 'deve', 'devem', 'sendo', 'sido', 'esta', 'estao', 'foram', 'seja',
  'sejam', 'porem', 'contudo', 'portanto', 'alem', 'disso', 'dessa', 'desse', 'desta', 'deste',
  'nesse', 'nessa', 'neste', 'nesta', 'através', 'atraves', 'atraves', 'meio', 'forma', 'modo',
  'social', 'brasil', 'brasileiro', 'brasileira', 'pais', 'sociedade', 'pessoas', 'forma'
]);

const CONNECTORS_LIST = [
  'hodiernamente', 'atualmente', 'na contemporaneidade', 'em primeiro plano', 'primeiramente',
  'inicialmente', 'sob essa otica', 'nesse sentido', 'dessa forma', 'desse modo', 'assim',
  'ademais', 'outrossim', 'alem disso', 'em segundo plano', 'somado a isso', 'paralelamente',
  'contudo', 'entretanto', 'todavia', 'no entanto', 'por outro lado', 'embora', 'conquanto',
  'portanto', 'logo', 'diante do exposto', 'em suma', 'infere-se', 'por conseguinte',
  'consequentemente', 'haja vista', 'uma vez que', 'visto que', 'ja que', 'conforme',
  'segundo', 'de acordo com', 'a fim de', 'com vistas a', 'por meio de', 'mediante',
  'em decorrencia', 'porquanto', 'destarte', 'dessarte', 'nesse vies', 'sob esse vies'
];

const REPERTOIRE_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'Constituição Federal / CF-88', regex: /constitui[cç][aã]o\s+federal|carta\s+magna|cf[\s/]*88|constitui[cç][aã]o\s+de\s+1988/i },
  { label: 'Art. 144 (Segurança Pública)', regex: /art(?:igo|\.)?\s*144/i },
  { label: 'Art. 5º / Direitos Fundamentais', regex: /art(?:igo|\.)?\s*5[º°o]?|direitos\s+fundamentais/i },
  { label: 'Art. 37 / Princípios da Adm. Pública', regex: /art(?:igo|\.)?\s*37|princ[ií]pio\s+da\s+(efici[eê]ncia|legalidade|publicidade|impessoalidade|moralidade)/i },
  { label: 'Direitos Humanos / ONU / DUDH', regex: /direitos\s+humanos|declara[cç][aã]o\s+universal|dudh|\bonu\b|pacto\s+de\s+s[aã]o\s+jos[eé]/i },
  { label: 'Legislação / Estatuto / LGPD', regex: /\blgpd\b|lei\s+maria\s+da\s+penha|estatuto|c[oó]digo\s+penal|lei\s+n[º°]?|legisla[cç][aã]o/i },
  { label: 'Repertório Filosófico / Sociológico', regex: /bauman|hobbes|locke|kant|rousseau|arist[oó]teles|durkheim|foucault|habermas|bobbio|dimenstein|freire|robert\s+peel|maquiavel|montesquieu|hannah\s+arendt/i },
  { label: 'Dados / Instituições de Pesquisa', regex: /f[oó]rum\s+brasileiro|ibge|ipea|pesquisa|estat[ií]stica|dados\s+oficiais|relat[oó]rio|atlas\s+da\s+viol[eê]ncia|\d+\s*%/i },
  { label: 'Policiamento / Segurança Cidadã', regex: /policiamento\s+comunit[aá]rio|seguran[cç]a\s+cidad[aã]|pol[ií]ticas\s+p[uú]blicas|pol[ií]cia\s+militar|pmpe|defesa\s+social/i }
];

const GRAMMAR_CHECKS: { regex: RegExp; reason: string; fix: string }[] = [
  { regex: /\ba\s+gente\b/gi, reason: 'Expressão coloquial/oral ("a gente") inadequada para dissertação formal.', fix: 'Substitua por "a sociedade", "os cidadãos" ou construa na 3ª pessoa impessoal.' },
  { regex: /\b(pra|pro|pras|pros)\b/gi, reason: 'Contração informal da fala ("pra/pro") penalizada pela banca AOCP.', fix: 'Use a forma culta "para", "para o" ou "para a".' },
  { regex: /\b(t[aá]|t[oô]|tava|tavam)\b/gi, reason: 'Redução oral do verbo estar ("tá/tô/tava").', fix: 'Escreva integralmente "está", "estou", "estava" ou "estavam".' },
  { regex: /\b(n[eé]|tipo\s+assim|coisa|coisas)\b/gi, reason: 'Marca de oralidade ou termo vago ("né", "tipo assim", "coisa").', fix: 'Substitua por termos precisos como "fator", "aspecto", "fenômeno" ou "medida".' },
  { regex: /\bfazem\s+(anos|meses|dias|s[eé]culos|d[eé]cadas)\b/gi, reason: 'Erro clássico de concordância: verbo "fazer" indicando tempo decorrido é impessoal.', fix: 'Use no singular: "faz anos", "faz meses", "faz décadas".' },
  { regex: /\bhouveram\b/gi, reason: 'Erro clássico AOCP: verbo "haver" no sentido de existir é impessoal e não vai ao plural.', fix: 'Substitua por "houve" (ou "existiram").' },
  { regex: /\bhaja\s+visto\b/gi, reason: 'Locução incorreta ("haja visto").', fix: 'A forma culta invariável é "haja vista".' },
  { regex: /\ba\s+n[ií]vel\s+de\b/gi, reason: 'Modismo rejeitado em provas discursivas ("a nível de").', fix: 'Use "em nível de", "no âmbito de" ou "na esfera".' },
  { regex: /\bmenas\b/gi, reason: 'Erro grave de norma culta: "menos" é invariável.', fix: 'Substitua por "menos".' },
  { regex: /\bmais\s+(grande|pequeno|bom|mau)\b/gi, reason: 'Comparativo analítico incorreto.', fix: 'Use "maior", "menor", "melhor" ou "pior".' },
  { regex: /\bconcerteza\b/gi, reason: 'Erro ortográfico ("concerteza" junto).', fix: 'Escreva separado: "com certeza" (ou prefira "certamente", "indubitavelmente").' },
  { regex: /\batravez\b/gi, reason: 'Erro ortográfico ("atravez" com Z).', fix: 'Escreva "através" (com S e acento agudo).' },
  { regex: /\bexcess[aã]o\b/gi, reason: 'Erro ortográfico ("excessão").', fix: 'A grafia correta é "exceção" (com Ç).' },
  { regex: /\bprevil[eé]gio/gi, reason: 'Erro ortográfico ("previlégio").', fix: 'A grafia correta é "privilégio".' },
  { regex: /\bbeneficiente\b/gi, reason: 'Erro ortográfico ("beneficiente").', fix: 'A grafia correta é "beneficente".' },
  { regex: /\b(eu\s+acho|na\s+minha\s+opini[aã]o|eu\s+penso|eu\s+acredito|para\s+mim)\b/gi, reason: 'Uso de 1ª pessoa do singular/subjetividade explícita (reduz impessoalidade exigida pela AOCP).', fix: 'Reescreva em 3ª pessoa: "Observa-se que...", "Nota-se que...", "É evidente que...".' },
  { regex: /\bhoje\s+em\s+dia\b/gi, reason: 'Clichê de redação ("hoje em dia") que empobrece o vocabulário.', fix: 'Troque por "atualmente", "hodiernamente" ou "na contemporaneidade".' },
  { regex: /\bdesde\s+os\s+prim[oó]rdios\b/gi, reason: 'Clichê genérico desgastado ("desde os primórdios").', fix: 'Contextualize com um marco histórico concreto ou dispositivo constitucional.' },
  { regex: /\bpara\s+mim\s+(fazer|ver|ir|estudar|resolver|combater)\b/gi, reason: 'Erro de pronome antes de infinitivo ("para mim fazer").', fix: 'Antes de verbo no infinitivo, use "eu": "para eu fazer" (ou impessoalize).' },
  { regex: /\bseje\b|\besteje\b/gi, reason: 'Conjugação incorreta do subjuntivo ("seje/esteje").', fix: 'Use "seja" ou "esteja".' }
];

/**
 * Pré-processa imagem da redação (rotação + escala ideal + alto contraste em escala de cinza)
 * para melhorar significativamente a leitura OCR de texto manuscrito em papel pautado.
 */
export async function preprocessEssayImageForOcr(
  imageDataUrl: string,
  rotationDeg: number = 0
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 1850;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        const scale = Math.min(1, maxDim / Math.max(w, h));
        w = Math.round(w * scale);
        h = Math.round(h * scale);

        const rad = ((rotationDeg % 360) * Math.PI) / 180;
        const swap = rotationDeg % 180 !== 0;

        const canvas = document.createElement('canvas');
        canvas.width = swap ? h : w;
        canvas.height = swap ? w : h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(imageDataUrl);
          return;
        }

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(rad);
        ctx.drawImage(img, -w / 2, -h / 2, w, h);
        ctx.restore();

        // Converte para escala de cinza com reforço de contraste (destaca tinta azul/preta sobre papel)
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;
        const contrast = 1.48;
        for (let i = 0; i < data.length; i += 4) {
          const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          let enhanced = (gray - 128) * contrast + 132;
          // Clareia fundo do papel e escurece traço da caneta
          if (enhanced > 210) enhanced = 255;
          else if (enhanced < 75) enhanced = Math.max(0, enhanced * 0.72);
          const v = Math.max(0, Math.min(255, Math.round(enhanced)));
          data[i] = v;
          data[i + 1] = v;
          data[i + 2] = v;
        }
        ctx.putImageData(imgData, 0, 0);

        resolve(canvas.toDataURL('image/jpeg', 0.92));
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Não foi possível carregar a imagem da redação.'));
    img.src = imageDataUrl;
  });
}

/**
 * Executa OCR em Português (por) diretamente no navegador via Tesseract.js (sem servidor pago).
 */
export async function recognizeEssayPhotoPortuguese(
  processedDataUrl: string,
  onProgress?: (percent: number, statusLabel: string) => void
): Promise<{ text: string; confidence: number }> {
  onProgress?.(5, 'Inicializando leitor óptico PT-BR...');
  const Tesseract = await import('tesseract.js');

  const worker = await Tesseract.createWorker('por', 1, {
    logger: (m: { status?: string; progress?: number }) => {
      if (!onProgress) return;
      const p = typeof m.progress === 'number' ? Math.round(m.progress * 100) : 0;
      if (m.status === 'loading tesseract core') {
        onProgress(Math.max(8, Math.round(p * 0.2)), 'Carregando motor OCR...');
      } else if (m.status === 'loading language traineddata') {
        onProgress(20 + Math.round(p * 0.3), 'Baixando dicionário de Português (PT-BR)...');
      } else if (m.status === 'recognizing text') {
        onProgress(50 + Math.round(p * 0.48), `Lendo linhas da redação... ${p}%`);
      }
    }
  });

  try {
    const result = await worker.recognize(processedDataUrl);
    const rawText = (result.data.text || '').trim();
    const confidence = Math.round(result.data.confidence || 0);

    // Limpeza inteligente de ruído típico de linhas pautadas e OCR
    const cleaned = rawText
      .replace(/[|_=~`^]{2,}/g, ' ')
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .split('\n')
      .map((line) => line.replace(/^\s*\d{1,2}\s*[.)|-]?\s+(?=[A-Za-zÀ-ÿ])/, '').trim())
      .filter((line) => line.length > 0)
      .join('\n');

    onProgress?.(100, 'Leitura concluída! Aplicando critérios da Banca AOCP...');
    return { text: cleaned, confidence };
  } finally {
    await worker.terminate();
  }
}

/**
 * Motor completo de correção discursiva no padrão Instituto AOCP (PMPE 2026 — 40 pontos).
 */
export function evaluateRedacaoAocp(
  rawText: string,
  tema: RedacaoTema
): RedacaoCorrectionReport {
  const text = rawText.trim();
  const normalized = normalizeStr(text);

  // Separa parágrafos reais (respeitando quebras duplas ou parágrafos longos)
  const rawParagraphs = text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  // Estima linhas oficiais de folha pautada (~66 caracteres por linha manuscrita padrão AOCP)
  let estimatedLines = 0;
  for (const p of rawParagraphs) {
    estimatedLines += Math.max(1, Math.ceil(p.length / 66));
  }
  const lines = Math.min(45, estimatedLines);
  const wordsArr = text.split(/\s+/).filter(Boolean);
  const words = wordsArr.length;
  const paragraphs = rawParagraphs.length;

  const eliminationReasons: string[] = [];
  const strengths: string[] = [];
  const errorsFound: EssayGrammarIssue[] = [];
  const actionPlan: string[] = [];

  // =========================================================================
  // CRITÉRIO 1: ESTRUTURA DISSERTATIVA & EXTENSÃO OFICIAL (20 A 30 LINHAS)
  // =========================================================================
  let c1Score = 8;
  const c1Highlights: string[] = [];
  let c1Feedback = '';

  if (lines < 20) {
    eliminationReasons.push(`Texto com apenas ${lines} linhas estimadas (o edital AOCP exige mínimo obrigatório de 20 linhas).`);
    c1Score = Math.max(1, Math.round((lines / 20) * 4 * 2) / 2);
    c1Feedback = `Atenção máxima: seu texto tem aproximadamente ${lines} linhas. No edital PMPE (Instituto AOCP), redações com menos de 20 linhas recebem nota ZERO (eliminação).`;
    actionPlan.push(`Expanda sua redação para ficar entre 24 e 29 linhas (faltam cerca de ${20 - lines} linhas para atingir o mínimo).`);
  } else if (lines > 30) {
    c1Score = 5.5;
    c1Feedback = `Seu texto passou do limite de 30 linhas (${lines} linhas estimadas). Tudo o que exceder a linha 30 é ignorado pela banca.`;
    actionPlan.push('Enxugue períodos longos para caber rigorosamente entre 24 e 30 linhas.');
  } else {
    c1Highlights.push(`Extensão dentro do edital (${lines} linhas)`);
    strengths.push(`Extensão perfeita no padrão AOCP (${lines} linhas, dentro da faixa 20–30).`);
  }

  if (paragraphs === 1) {
    c1Score = Math.min(c1Score, 3);
    c1Feedback += ' Texto escrito em bloco único ("monobloco"), sem divisão em Introdução, Desenvolvimento e Conclusão.';
    actionPlan.push('Divida sua redação em exatamente 4 parágrafos bem demarcados (Introdução, D1, D2 e Conclusão).');
  } else if (paragraphs === 2) {
    c1Score = Math.min(c1Score, 5);
    c1Feedback += ' Apenas 2 parágrafos identificados — falta estrutura completa de 2 desenvolvimentos + conclusão.';
    actionPlan.push('Estruture em 4 parágrafos: 1 Introdução (5-6 linhas), 2 Desenvolvimentos (7-8 linhas cada) e 1 Conclusão (5-6 linhas).');
  } else if (paragraphs === 3) {
    c1Score = Math.min(c1Score, 6.5);
    c1Highlights.push('3 parágrafos estruturados');
    if (!c1Feedback) c1Feedback = 'Boa estrutura em 3 parágrafos, mas a banca AOCP premia melhor 4 parágrafos (Intro + D1 + D2 + Conclusão).';
  } else if (paragraphs >= 4 && paragraphs <= 5) {
    c1Highlights.push(`${paragraphs} parágrafos bem divididos (padrão dissertativo)`);
    strengths.push(`Estrutura macrotextual organizada em ${paragraphs} parágrafos (Introdução, Desenvolvimentos e Conclusão).`);
    if (!c1Feedback) c1Feedback = `Excelente macroestrutura com ${paragraphs} parágrafos e ${lines} linhas estimadas.`;
  } else if (paragraphs > 5) {
    c1Score = Math.min(c1Score, 6.5);
    c1Feedback = `Muitos parágrafos curtos (${paragraphs}). Prefira concentrar em 4 parágrafos densos e bem desenvolvidos.`;
  }

  // =========================================================================
  // CRITÉRIO 2: ADEQUAÇÃO AO TEMA & IMPESSOALIDADE (FUGA / TANGENCIAMENTO)
  // =========================================================================
  const themeSource = normalizeStr(
    `${tema.titulo} ${tema.eixoTematico} ${tema.repertoriosSugeridos.join(' ')} ${tema.textosMotivadores.join(' ')}`
  );
  const themeKeywords = Array.from(
    new Set(
      themeSource
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 5 && !STOPWORDS.has(w))
    )
  );

  // Palavras principais do título têm peso dobrado
  const titleKeywords = Array.from(
    new Set(
      normalizeStr(tema.titulo)
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 4 && !STOPWORDS.has(w))
    )
  );

  const matchedTitle = titleKeywords.filter((kw) => normalized.includes(kw.slice(0, Math.max(4, kw.length - 2))));
  const matchedTheme = themeKeywords.filter((kw) => normalized.includes(kw.slice(0, Math.max(5, kw.length - 2))));
  const titleRatio = titleKeywords.length > 0 ? matchedTitle.length / titleKeywords.length : 1;
  const broadRatio = themeKeywords.length > 0 ? Math.min(1, matchedTheme.length / Math.min(8, themeKeywords.length)) : 1;
  const themeMatchPercent = Math.round((titleRatio * 0.65 + broadRatio * 0.35) * 100);

  let c2Score = 8;
  let c2Feedback = '';
  const c2Highlights: string[] = [];

  if (themeMatchPercent < 22) {
    c2Score = 1.5;
    eliminationReasons.push(`Baixíssima aderência ao tema "${tema.titulo}" — risco severo de FUGA AO TEMA.`);
    c2Feedback = `Risco grave de fuga ao tema! Quase nenhum termo central do recorte "${tema.titulo}" apareceu no texto.`;
    actionPlan.push(`Retome explicitamente as palavras-chave do tema ("${titleKeywords.slice(0, 4).join('", "')}") já na introdução e nos desenvolvimentos.`);
  } else if (themeMatchPercent < 48) {
    c2Score = 5;
    c2Feedback = `Tangenciamento parcial do tema (${themeMatchPercent}% de aderência). Você tocou no assunto geral, mas faltou focar no recorte exato pedido pela banca.`;
    actionPlan.push('Releia o título do tema e conecte cada parágrafo de desenvolvimento diretamente à problemática central.');
  } else if (themeMatchPercent < 72) {
    c2Score = 6.5;
    c2Highlights.push(`Boa aderência ao tema (${themeMatchPercent}%)`);
    c2Feedback = `Boa abordagem do tema (${themeMatchPercent}% de foco temático). Aprofunde ainda mais os argumentos específicos do recorte.`;
  } else {
    c2Score = 8;
    c2Highlights.push(`Foco temático alto (${themeMatchPercent}%)`);
    strengths.push(`Forte aderência ao recorte temático "${tema.titulo}" (${themeMatchPercent}%).`);
    c2Feedback = 'Tema abordado de forma direta, sem tangenciamento e mantendo progressão argumentativa.';
  }

  // Penalidade leve por 1ª pessoa do singular
  const firstPersonMatches = text.match(/\b(eu\s+acho|na\s+minha\s+opini[aã]o|eu\s+penso|eu\s+acredito|eu\s+vejo|para\s+mim)\b/gi) || [];
  if (firstPersonMatches.length > 0) {
    c2Score = Math.max(1, c2Score - 1.5);
    c2Feedback += ` Detectado uso de 1ª pessoa ("${firstPersonMatches[0]}") — a dissertação AOCP exige 3ª pessoa impessoal.`;
  }

  // =========================================================================
  // CRITÉRIO 3: COESÃO & COERÊNCIA (CONECTIVOS + REPETIÇÃO LÉXICA)
  // =========================================================================
  const connectorsFound = CONNECTORS_LIST.filter((conn) => normalized.includes(conn));
  const connectorsCount = connectorsFound.length;

  // Detecta repetições viciosas de palavras substantivas
  const freqMap: Record<string, number> = {};
  for (const w of normalized.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)) {
    if (w.length >= 5 && !STOPWORDS.has(w)) {
      freqMap[w] = (freqMap[w] || 0) + 1;
    }
  }
  const overusedWords = Object.entries(freqMap)
    .filter(([, cnt]) => cnt >= 6)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  let c3Score = 8;
  const c3Highlights: string[] = [];
  let c3Feedback = '';

  if (connectorsCount >= 6) {
    c3Score = 8;
    c3Highlights.push(`${connectorsCount} operadores argumentativos encontrados`);
    strengths.push(`Excelente articulação coesiva com conectivos variados (${connectorsFound.slice(0, 5).join(', ')}).`);
    c3Feedback = `Ótimo uso de conectivos (${connectorsCount} identificados), garantindo fluidez entre os períodos e parágrafos.`;
  } else if (connectorsCount >= 3) {
    c3Score = 6.5;
    c3Highlights.push(`${connectorsCount} conectivos identificados`);
    c3Feedback = `Uso razoável de conectivos (${connectorsFound.join(', ')}). Inclua conectivos fortes no início de D1 ("Em primeiro plano"), D2 ("Ademais") e Conclusão ("Portanto").`;
    actionPlan.push('Inicie obrigatoriamente o 2º, 3º e 4º parágrafos com conectivos interparágrafos claros ("Sob essa ótica", "Outrossim", "Portanto").');
  } else {
    c3Score = 4;
    c3Feedback = `Poucos conectivos argumentativos detectados (${connectorsCount}). Isso deixa o texto truncado aos olhos do corretor da AOCP.`;
    actionPlan.push('Memorize e utilize conectivos coringa: "Hodiernamente", "Em primeiro plano", "Ademais", "Contudo" e "Portanto".');
  }

  if (overusedWords.length > 0) {
    c3Score = Math.max(2, c3Score - 1);
    const listStr = overusedWords.map(([w, c]) => `"${w}" (${c}x)`).join(', ');
    c3Feedback += ` Repetição excessiva de palavras: ${listStr}.`;
    actionPlan.push(`Substitua palavras repetidas em excesso por sinônimos: ${listStr}.`);
  }

  // =========================================================================
  // CRITÉRIO 4: REPERTÓRIO SOCIOCULTURAL / JURÍDICO & PROPOSTA DE INTERVENÇÃO
  // =========================================================================
  const repertoireFound = REPERTOIRE_PATTERNS.filter((rp) => rp.regex.test(text)).map((rp) => rp.label);
  const repertoireCount = repertoireFound.length;

  // Analisa o último parágrafo (Conclusão) buscando os elementos da proposta de intervenção
  const lastParagraph = rawParagraphs.length > 0 ? rawParagraphs[rawParagraphs.length - 1] : text;
  const lastNorm = normalizeStr(lastParagraph);

  const hasConclusionMarker = /portanto|logo|diante do exposto|em suma|assim|infere-se|urge|faz-se necessario|conclui-se/.test(lastNorm);
  const hasAgent = /estado|governo|ministerio|secretaria|poder publico|policia|pmpe|escolas|sociedade|municipios|orgaos|uniao|legislativo|executivo/.test(lastNorm);
  const hasAction = /deve|devem|urge|promover|implementar|investir|ampliar|criar|capacitar|garantir|fiscalizar|adotar|fortalecer|fomentar|desenvolver|assegurar/.test(lastNorm);
  const hasMeans = /por meio de|mediante|atraves de|por intermedio de|com o uso de|a partir de|via |com investimentos|com parcerias/.test(lastNorm);
  const hasPurpose = /a fim de|para que|com o objetivo de|com vistas a|visando|para reduzir|para garantir|para combater|para assegurar|para promover|de modo a/.test(lastNorm);

  const interventionElementsCount = [hasConclusionMarker, hasAgent, hasAction, hasMeans, hasPurpose].filter(Boolean).length;

  let c4Score = 0;
  // Até 4 pts de repertório + até 4 pts de intervenção
  const repPts = repertoireCount >= 2 ? 4 : repertoireCount === 1 ? 3 : 1.5;
  const intPts = interventionElementsCount >= 4 ? 4 : interventionElementsCount === 3 ? 3 : interventionElementsCount === 2 ? 2 : 1;
  c4Score = Math.min(8, repPts + intPts);

  const c4Highlights: string[] = [];
  if (repertoireCount > 0) {
    c4Highlights.push(`Repertório: ${repertoireFound.slice(0, 3).join(' • ')}`);
    strengths.push(`Uso produtivo de repertório jurídico/sociocultural (${repertoireFound.slice(0, 2).join(', ')}).`);
  } else {
    actionPlan.push('Cite pelo menos 1 dispositivo constitucional (ex: Art. 144 ou Art. 5º da CF/88) e 1 dado/pensador para legitimar sua tese.');
  }

  const missingIntervention: string[] = [];
  if (!hasConclusionMarker) missingIntervention.push('conectivo conclusivo ("Portanto")');
  if (!hasAgent) missingIntervention.push('Agente (quem fará: Estado/SDS/PMPE)');
  if (!hasAction) missingIntervention.push('Ação concreta');
  if (!hasMeans) missingIntervention.push('Meio/Modo ("por meio de...")');
  if (!hasPurpose) missingIntervention.push('Finalidade ("a fim de...")');

  if (missingIntervention.length === 0) {
    c4Highlights.push('Proposta de intervenção completa (5/5 elementos)');
    strengths.push('Conclusão completa com conectivo, agente, ação, meio e finalidade.');
  } else {
    actionPlan.push(`Complete a conclusão incluindo: ${missingIntervention.join(', ')}.`);
  }

  const c4Feedback =
    repertoireCount >= 2 && missingIntervention.length <= 1
      ? `Repertório consistente (${repertoireFound.slice(0, 2).join(', ')}) aliado a uma conclusão bem articulada.`
      : `Repertórios identificados: ${repertoireCount}. Na conclusão, faltou explicitar: ${missingIntervention.join(', ') || 'nenhum item crítico'}.`;

  // =========================================================================
  // CRITÉRIO 5: DOMÍNIO DA NORMA CULTA (GRAMÁTICA, ORTOGRAFIA E PONTUAÇÃO)
  // =========================================================================
  for (const rule of GRAMMAR_CHECKS) {
    const match = text.match(rule.regex);
    if (match && match.length > 0) {
      errorsFound.push({
        excerpt: match[0],
        reason: rule.reason,
        fix: rule.fix
      });
    }
  }

  // Checa parágrafos sem pontuação final
  const unpunctuatedParas = rawParagraphs.filter((p) => p.length > 25 && !/[.!?"]$/.test(p.trim()));
  if (unpunctuatedParas.length > 0) {
    errorsFound.push({
      excerpt: `...${unpunctuatedParas[0].slice(-32)}`,
      reason: `${unpunctuatedParas.length} parágrafo(s) sem ponto final no encerramento.`,
      fix: 'Revise o fechamento de todos os parágrafos garantindo pontuação final adequada.'
    });
  }

  // Checa períodos excessivamente longos (> 65 palavras sem ponto final)
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
  const giantSentence = sentences.find((s) => s.split(/\s+/).length > 65);
  if (giantSentence) {
    errorsFound.push({
      excerpt: `"${giantSentence.slice(0, 55)}..."`,
      reason: 'Período muito longo (mais de 65 palavras sem ponto final), prejudicando a clareza sintática.',
      fix: 'Quebre em dois períodos menores usando ponto final e conectivo de retomada.'
    });
  }

  let c5Score = Math.max(2, 8 - errorsFound.length * 1.0);
  if (words < 90) c5Score = Math.min(c5Score, 4);
  const c5Highlights =
    errorsFound.length === 0
      ? ['Zero desvios críticos de norma culta detectados']
      : [`${errorsFound.length} ponto(s) de revisão gramatical/formalidade`];
  const c5Feedback =
    errorsFound.length === 0
      ? 'Ótima adequação ao registro formal culto, sem marcas de oralidade ou vícios comuns de concurso.'
      : `Foram detectados ${errorsFound.length} desvios/alertas de norma culta e formalidade listados abaixo para correção imediata.`;

  if (errorsFound.length === 0 && words >= 180) {
    strengths.push('Linguagem formal adequada à norma culta exigida pelo Instituto AOCP.');
  }

  // =========================================================================
  // NOTA FINAL (0 A 40 PONTOS — ESCALA OFICIAL PMPE / AOCP)
  // =========================================================================
  const roundHalf = (n: number) => Math.round(n * 2) / 2;
  c1Score = roundHalf(c1Score);
  c2Score = roundHalf(c2Score);
  c3Score = roundHalf(c3Score);
  c4Score = roundHalf(c4Score);
  c5Score = roundHalf(c5Score);

  const rawTotal = roundHalf(c1Score + c2Score + c3Score + c4Score + c5Score);
  const eliminationRisk = eliminationReasons.length > 0;
  const totalScore = eliminationRisk ? Math.min(rawTotal, 16) : Math.min(40, rawTotal);
  const percentage = Math.round((totalScore / 40) * 100);

  let verdict = 'APROVADO NO PADRÃO AOCP';
  let verdictColor = '#22c55e';
  if (eliminationRisk) {
    verdict = '🚨 RISCO DE ELIMINAÇÃO NO EDITAL';
    verdictColor = '#ef4444';
  } else if (totalScore >= 34) {
    verdict = '🏆 REDAÇÃO NOTA DE ELITE (PADRÃO APROVAÇÃO)';
    verdictColor = '#22c55e';
  } else if (totalScore >= 24) {
    verdict = '✅ ACIMA DA NOTA DE CORTE (≥ 24/40 PTS)';
    verdictColor = '#e2c396';
  } else {
    verdict = '⚠️ ABAIXO DO MÍNIMO (24 PTS) — REESCREVER';
    verdictColor = '#f87171';
  }

  const statusOf = (score: number): CriterionEvaluation['status'] => {
    if (score >= 7) return 'excelente';
    if (score >= 5.5) return 'bom';
    if (score >= 4) return 'atencao';
    return 'critico';
  };

  const criteria: CriterionEvaluation[] = [
    {
      id: 'c1',
      title: '1. Estrutura Dissertativa & Linhas (20–30)',
      score: c1Score,
      maxScore: 8,
      status: statusOf(c1Score),
      feedback: c1Feedback,
      highlights: c1Highlights
    },
    {
      id: 'c2',
      title: '2. Adequação ao Tema & Impessoalidade',
      score: c2Score,
      maxScore: 8,
      status: statusOf(c2Score),
      feedback: c2Feedback,
      highlights: c2Highlights
    },
    {
      id: 'c3',
      title: '3. Coesão, Conectivos & Fluidez',
      score: c3Score,
      maxScore: 8,
      status: statusOf(c3Score),
      feedback: c3Feedback,
      highlights: c3Highlights
    },
    {
      id: 'c4',
      title: '4. Repertório & Proposta de Intervenção',
      score: c4Score,
      maxScore: 8,
      status: statusOf(c4Score),
      feedback: c4Feedback,
      highlights: c4Highlights
    },
    {
      id: 'c5',
      title: '5. Norma Culta & Gramática AOCP',
      score: c5Score,
      maxScore: 8,
      status: statusOf(c5Score),
      feedback: c5Feedback,
      highlights: c5Highlights
    }
  ];

  return {
    totalScore,
    maxScore: 40,
    percentage,
    verdict,
    verdictColor,
    eliminationRisk,
    eliminationReasons,
    criteria,
    strengths,
    errorsFound,
    actionPlan,
    metrics: {
      lines,
      words,
      paragraphs,
      connectorsCount,
      repertoireCount,
      interventionElementsCount,
      themeMatchPercent
    },
    checklistAuto: {
      c1_tipologia: c1Score >= 6,
      c2_tema: c2Score >= 6,
      c3_coesao: c3Score >= 6,
      c4_gramatica: c5Score >= 6,
      c5_intervencao: c4Score >= 6
    }
  };
}
