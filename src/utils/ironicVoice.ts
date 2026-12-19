/**
 * VOZ MASCULINA FORTE DE QUARTEL • BASE 35 (100% PORTUGUÊS DO BRASIL)
 * 65 rajadas curtas e diretas com BARALHO SEM REPETIÇÃO (Fisher-Yates persistente):
 *  - 'sargento' (Padrão): 65 áudios masculinos fortes PT-BR
 *    (52 erros variados + 4 de 2º erro + 3 de 3º erro + 2 de 4º erro + 2 de 5º erro + 2 tempo esgotado)
 *  - 'real': Áudios reais gravados no microfone, enviados (MP3/OGG WhatsApp) ou gerados via ElevenLabs no Estúdio de Voz
 *
 * GARANTIA ANTI-REPETIÇÃO:
 *  - Nunca repete a mesma frase enquanto houver frases inéditas no baralho!
 *  - Frases de "2 erros", "3 erros", "4 erros" e "5 erros" tocam EXCLUSIVAMENTE no número exato da sequência
 *    (jamais diz "três erros seguidos" quando o aluno está no 4º, 5º ou 6º erro!).
 */

import { sound } from './sound';
import { getCachedCustomVoiceClips } from './customVoiceStore';

const IRONIC_VOICE_STORAGE_KEY = 'base35_ironic_voice_enabled';
const IRONIC_VOICE_STYLE_KEY = 'base35_drill_voice_style_br_v5';
const BASE_DECK_STORAGE_KEY = 'base35_voice_base_deck_v3';
const LAST_PLAYED_ID_KEY = 'base35_voice_last_clip_id_v3';
export const IRONIC_VOICE_EVENT = 'base35-ironic-voice-spoken';
export const IRONIC_VOICE_STYLE_EVENT = 'base35-ironic-voice-style-changed';

export type IronicVoiceStyle = 'sargento' | 'real';

export interface IronicVoiceEventDetail {
  phrase: string;
  consecutiveErrors: number;
  consecutiveHits?: number;
  mode?: 'error' | 'praise';
  subjectName?: string;
  voiceStyle: IronicVoiceStyle;
  personaLabel: string;
  timestamp: number;
}

export interface VoiceClip {
  id: string;
  category: 'base' | 'streak2' | 'streak3' | 'streak4' | 'streak5' | 'timeout';
  text: string;
}

const DRILL_CLIPS: VoiceClip[] = [
  { id: 'erro_01', category: 'base', text: 'Acorda bisonho, que papelão foi esse, paga trinta agora e acerta a próxima!' },
  { id: 'erro_02', category: 'base', text: 'Padrão zero recruta, aqui é quartel, se não aguenta a pressão pede pra sair!' },
  { id: 'erro_03', category: 'base', text: 'Que chute patético zero um, nem leu o enunciado direito, larga de moleza!' },
  { id: 'erro_04', category: 'base', text: 'Tá de palhaçada recruta, errar uma questão dada dessas é falta de vergonha!' },
  { id: 'erro_05', category: 'base', text: 'Bisonho, a banca passou o trator em cima de você, foco total agora!' },
  { id: 'erro_06', category: 'base', text: 'Padrão nulo, cola o queixo no peito, lê esse comentário e esmaga a próxima!' },
  { id: 'erro_07', category: 'base', text: 'Caiu na armadilha igual amador, para de chutar no escuro e lê direito!' },
  { id: 'erro_08', category: 'base', text: 'Reprovado recruta, com esse erro grosseiro teu nome nem entra na lista!' },
  { id: 'erro_09', category: 'base', text: 'A farda da PMPE pesa recruta, com essa preguiça tu não dura um dia!' },
  { id: 'erro_10', category: 'base', text: 'Que resposta sem noção, na rua quem vacila roda e na prova reprova!' },
  { id: 'erro_11', category: 'base', text: 'Mais um ponto no lixo, o examinador tá rindo da tua cara agora!' },
  { id: 'erro_12', category: 'base', text: 'Larga de preguiça zero um, a resposta tava na tua cara e tu errou!' },
  { id: 'erro_13', category: 'base', text: 'Quer carregar pistola sem conseguir ler um enunciado até o fim, acorda!' },
  { id: 'erro_14', category: 'base', text: 'Chega de moleza recruta, sai do conforto e honra a Base 35!' },
  { id: 'erro_15', category: 'base', text: 'Tomou uma surra da banca, quem não sofre no treino sangra na prova!' },
  { id: 'erro_16', category: 'base', text: 'Desliga o piloto automático bisonho, tá entregando a vaga pro concorrente!' },
  { id: 'erro_17', category: 'base', text: 'Que vergonha pro pelotão, tu entrou nessa questão dormindo em pé!' },
  { id: 'erro_18', category: 'base', text: 'Não aceito esse nível amador aqui, lê o gabarito e reage agora!' },
  { id: 'erro_19', category: 'base', text: 'Chutou com fé e esqueceu da lei seca, assim tu vai ver o concorrente tomar posse!' },
  { id: 'erro_20', category: 'base', text: 'Errar o básico é inaceitável recruta, levanta essa guarda e concentra!' },
  { id: 'erro_21', category: 'base', text: 'No curso de formação tu já tava pagando canguru no sol quente por esse vacilo!' },
  { id: 'erro_22', category: 'base', text: 'A banca agradece esse presente embrulhado com laço, acorda pra vida!' },
  { id: 'erro_23', category: 'base', text: 'Passou tão longe que nem raspou no gabarito, ajusta essa mira agora!' },
  { id: 'erro_24', category: 'base', text: 'Enquanto tu vacila no óbvio, tem candidato ralando o dobro pela tua vaga!' },
  { id: 'erro_25', category: 'base', text: 'Para de responder na pressa igual desesperado, lê cada vírgula com calma!' },
  { id: 'erro_26', category: 'base', text: 'Que deslize ridículo zero um, tu sabe muito mais do que essa vergonha aí!' },
  { id: 'erro_27', category: 'base', text: 'Se a prova fosse hoje tu já tava fora do corte, acorda e estuda o erro!' },
  { id: 'erro_28', category: 'base', text: 'O examinador montou a pegadinha mais velha do edital e tu pulou de cabeça!' },
  { id: 'erro_29', category: 'base', text: 'Endireita a coluna nessa cadeira recruta, aqui se treina pra vencer e não pra passear!' },
  { id: 'erro_30', category: 'base', text: 'Doeu errar essa, ótimo, usa essa raiva pra destruir a próxima questão!' },
  { id: 'erro_31', category: 'base', text: 'Falta de atenção mata na ocorrência e reprova no concurso, liga o cérebro!' },
  { id: 'erro_32', category: 'base', text: 'Tá achando que a aprovação vai bater na tua porta, rala que ninguém te dá nada!' },
  { id: 'erro_33', category: 'base', text: 'Engoliu o anzol da banca inteirinho, grava esse artigo pra nunca mais cair!' },
  { id: 'erro_34', category: 'base', text: 'Nível abaixo da crítica recruta, limpa a poeira e mostra sangue nos olhos!' },
  { id: 'erro_35', category: 'base', text: 'Com essa distração tu não passa nem no aquecimento, foco absoluto agora!' },
  { id: 'erro_36', category: 'base', text: 'Zero desculpa recruta, os fracos inventam motivo e os fortes engolem o erro!' },
  { id: 'erro_37', category: 'base', text: 'Tu marcou a alternativa que o examinador botou só pra pegar quem não estuda!' },
  { id: 'erro_38', category: 'base', text: 'Chega de brincar de concurseiro, entra em modo combate e acerta a próxima!' },
  { id: 'erro_39', category: 'base', text: 'Eita vacilo feio recruta, essa aí tava de graça e tu jogou no ralo!' },
  { id: 'erro_40', category: 'base', text: 'Olha a casca de banana aí bisonho, escorregou bonito na pegadinha da banca!' },
  { id: 'erro_41', category: 'base', text: 'Tá chutando igual loteria zero um, aqui só passa quem domina o edital!' },
  { id: 'erro_42', category: 'base', text: 'Bateu na trave não vale ponto, na prova oficial isso te tira das vagas!' },
  { id: 'erro_43', category: 'base', text: 'Lê essa alternativa de novo recruta, tu caiu no conto mais manjado do concurso!' },
  { id: 'erro_44', category: 'base', text: 'A farda não cai do céu guerreiro, acorda esse foco e corrige esse erro agora!' },
  { id: 'erro_45', category: 'base', text: 'Paga vinte flexões mentais aí, errou porque respondeu no automático sem pensar!' },
  { id: 'erro_46', category: 'base', text: 'Se o examinador quisesse um presente ele não pedia melhor que esse teu chute!' },
  { id: 'erro_47', category: 'base', text: 'Tá faltando malícia de prova zero um, grava essa exceção pra nunca mais cair!' },
  { id: 'erro_48', category: 'base', text: 'Esqueceu a letra da lei na hora H, confere o comentário e blinda tua mente!' },
  { id: 'erro_49', category: 'base', text: 'Bobeou perdeu espaço na fila do curso de formação, reage imediatamente!' },
  { id: 'erro_50', category: 'base', text: 'Que apagão foi esse bisonho, tu tem capacidade pra acertar essa de olho fechado!' },
  { id: 'erro_51', category: 'base', text: 'A banca agradeceu a doação de pontos, chega de caridade e parte pra cima!' },
  { id: 'erro_52', category: 'base', text: 'Marca esse erro no caderno com sangue frio, da próxima vez tu não cai nessa!' },
  // 2º erro consecutivo (EXCLUSIVAMENTE quando consecutiveErrors === 2)
  { id: 'streak2_01', category: 'streak2', text: 'Dois erros seguidos recruta, paga cinquenta agora e para de chutar!' },
  { id: 'streak2_02', category: 'streak2', text: 'Segundo erro seguido zero um, tá testando a minha paciência, acorda agora!' },
  { id: 'streak2_03', category: 'streak2', text: 'Dois vacilos em sequência, desliga o piloto automático e lê palavra por palavra!' },
  { id: 'streak2_04', category: 'streak2', text: 'Mais uma seguida pro lixo recruta, para de correr e lê o comando direito!' },
  // 3º erro consecutivo (EXCLUSIVAMENTE quando consecutiveErrors === 3)
  { id: 'streak3_01', category: 'streak3', text: 'Três erros seguidos, que desastre, respira fundo e prova que não é frouxo!' },
  { id: 'streak3_02', category: 'streak3', text: 'Três seguidas pra banca recruta, já chega de passar vergonha, vira esse jogo agora!' },
  { id: 'streak3_03', category: 'streak3', text: 'Terceira seguida na conta da banca, acorda essa cabeça e vira a chave agora!' },
  // 4º erro consecutivo (EXCLUSIVAMENTE quando consecutiveErrors === 4)
  { id: 'streak4_01', category: 'streak4', text: 'Quatro erros seguidos recruta, tá de brincadeira comigo, acorda e vira esse jogo agora!' },
  { id: 'streak4_02', category: 'streak4', text: 'Quarta seguida na conta da banca, para tudo, respira e mostra sangue de policial!' },
  // 5º erro consecutivo (EXCLUSIVAMENTE quando consecutiveErrors === 5)
  { id: 'streak5_01', category: 'streak5', text: 'Cinco erros seguidos zero um, isso aqui é guerra, levanta a cabeça e acerta a próxima!' },
  { id: 'streak5_02', category: 'streak5', text: 'Quinta paulada seguida da banca, chega de entregar ponto de graça, lê com calma e reage!' },
  // Tempo esgotado
  { id: 'timeout_01', category: 'timeout', text: 'Tempo esgotado recruta, ficou parado igual estátua, acelera esse raciocínio!' },
  { id: 'timeout_02', category: 'timeout', text: 'Acabou o tempo e tu nem atirou, policial que hesita perde a vaga!' }
];

// Reconhecimento seco de quartel nas sequências de acertos (5x / 10x / 15x+) — FEATURE #12
interface PraiseClip {
  id: string;
  tier: 'hit5' | 'hit10' | 'hit15';
  text: string;
}

const PRAISE_CLIPS: PraiseClip[] = [
  { id: 'acerto5_01', tier: 'hit5', text: 'Cinco acertos seguidos recruta, não fez mais que a obrigação, mantém a guarda alta!' },
  { id: 'acerto5_02', tier: 'hit5', text: 'Cinco seguidas na mira zero um, agora sim tá parecendo candidato à farda, continua!' },
  { id: 'acerto5_03', tier: 'hit5', text: 'Cinco acertos em sequência, sem comemorar cedo demais, segue no foco absoluto!' },
  { id: 'acerto10_01', tier: 'hit10', text: 'Dez acertos seguidos na conta da Base 35, padrão de elite, não tira o pé do acelerador!' },
  { id: 'acerto10_02', tier: 'hit10', text: 'Dez seguidas sem errar uma recruta, a banca já tá sentindo a pressão, continua amassando!' },
  { id: 'acerto10_03', tier: 'hit10', text: 'Dez acertos em linha zero um, disciplina de quartel dando resultado, mantém essa pegada!' },
  { id: 'acerto15_01', tier: 'hit15', text: 'Quinze seguidas sem piscar guerreiro, é esse o ritmo de quem entra dentro das vagas da PMPE!' },
  { id: 'acerto15_02', tier: 'hit15', text: 'Quinze acertos seguidos, padrão operacional máximo, a farda tá ficando cada vez mais perto!' },
  { id: 'acerto15_03', tier: 'hit15', text: 'Sequência brutal recruta, tá passando o trator em cima do edital, não baixa a guarda agora!' }
];

const sessionUsedPraiseIds = new Set<string>();

const CLIP_BY_ID = new Map<string, VoiceClip>(DRILL_CLIPS.map((c) => [c.id, c]));

export function getDrillClipScripts(): VoiceClip[] {
  return DRILL_CLIPS.map((c) => ({ ...c }));
}

function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Baralhos sem reposição por categoria (garantia matemática de ZERO repetição!)
let baseDeck: string[] = [];
const sessionUsedStreakIds = new Set<string>();
let customDeck: string[] = [];
let lastPlayedClipId: string = '';
let lastCustomId: string = '';

let activeAudio: HTMLAudioElement | null = null;
let pendingTimer: number | null = null;

function getLastPlayedId(): string {
  if (lastPlayedClipId) return lastPlayedClipId;
  try {
    lastPlayedClipId = localStorage.getItem(LAST_PLAYED_ID_KEY) || '';
  } catch {}
  return lastPlayedClipId;
}

function setLastPlayedId(id: string): void {
  lastPlayedClipId = id;
  try {
    localStorage.setItem(LAST_PLAYED_ID_KEY, id);
  } catch {}
}

function loadOrBuildBaseDeck(): string[] {
  const validIds = new Set(DRILL_CLIPS.filter((c) => c.category === 'base').map((c) => c.id));
  if (baseDeck.length === 0) {
    try {
      const raw = localStorage.getItem(BASE_DECK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          baseDeck = parsed.filter((id) => typeof id === 'string' && validIds.has(id));
        }
      }
    } catch {}
  }

  if (baseDeck.length === 0) {
    baseDeck = fisherYatesShuffle(Array.from(validIds));
    // Garante que a 1ª carta do novo baralho nunca seja igual à última tocada!
    const lastId = getLastPlayedId();
    if (baseDeck.length > 1 && baseDeck[0] === lastId) {
      const swapIdx = 1 + Math.floor(Math.random() * (baseDeck.length - 1));
      [baseDeck[0], baseDeck[swapIdx]] = [baseDeck[swapIdx], baseDeck[0]];
    }
  }
  return baseDeck;
}

function saveBaseDeck(deck: string[]): void {
  baseDeck = deck;
  try {
    localStorage.setItem(BASE_DECK_STORAGE_KEY, JSON.stringify(deck));
  } catch {}
}

function drawNextBaseClip(): VoiceClip {
  const deck = loadOrBuildBaseDeck();
  const lastId = getLastPlayedId();

  let pickedId = deck.shift();
  if (pickedId === lastId && deck.length > 0) {
    const alt = deck.shift()!;
    deck.push(pickedId);
    pickedId = alt;
  }

  saveBaseDeck(deck);
  const clip = (pickedId ? CLIP_BY_ID.get(pickedId) : undefined) || DRILL_CLIPS[0];
  setLastPlayedId(clip.id);
  return clip;
}

function drawUniqueMilestoneClip(category: 'streak2' | 'streak3' | 'streak4' | 'streak5' | 'timeout'): VoiceClip | null {
  const pool = DRILL_CLIPS.filter((c) => c.category === category);
  const lastId = getLastPlayedId();

  // Para timeout, alterna entre todos disponíveis sem repetir o último
  if (category === 'timeout') {
    const candidates = pool.filter((c) => c.id !== lastId);
    const chosen = (candidates.length > 0 ? candidates : pool)[Math.floor(Math.random() * Math.max(1, candidates.length || pool.length))];
    if (chosen) {
      setLastPlayedId(chosen.id);
      return chosen;
    }
    return null;
  }

  // Para streak2/3/4/5: só usa falas ainda NÃO ouvidas nesta sessão!
  // Quando todas dessa faixa já foram ouvidas, retorna null para puxar uma frase totalmente nova das 52 do baralho base!
  const fresh = pool.filter((c) => !sessionUsedStreakIds.has(c.id) && c.id !== lastId);
  if (fresh.length === 0) {
    return null;
  }
  const chosen = fresh[Math.floor(Math.random() * fresh.length)];
  sessionUsedStreakIds.add(chosen.id);
  setLastPlayedId(chosen.id);
  return chosen;
}

export function getIronicVoiceStyle(): IronicVoiceStyle {
  try {
    const saved = localStorage.getItem(IRONIC_VOICE_STYLE_KEY);
    if (saved === 'real' || saved === 'sargento') return saved;
  } catch {
    // fallback
  }
  return 'sargento'; // Padrão exclusivo masculino forte PT-BR
}

export function setIronicVoiceStyle(style: IronicVoiceStyle): void {
  try {
    localStorage.setItem(IRONIC_VOICE_STYLE_KEY, style);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent<IronicVoiceStyle>(IRONIC_VOICE_STYLE_EVENT, { detail: style }));
    }
  } catch {
    // fallback
  }
}

export function toggleIronicVoiceStyle(): IronicVoiceStyle {
  const current = getIronicVoiceStyle();
  const hasReal = getCachedCustomVoiceClips().length > 0;
  const next: IronicVoiceStyle = hasReal && current === 'sargento' ? 'real' : 'sargento';
  setIronicVoiceStyle(next);
  return next;
}

export function getIronicVoicePersonaLabel(style?: IronicVoiceStyle): string {
  const activeStyle = style || getIronicVoiceStyle();
  if (activeStyle === 'real') return 'Voz Real do Comandante • BASE 35';
  return 'Sargento BASE 35 • Quartel BR';
}

export function isIronicVoiceEnabled(): boolean {
  try {
    const saved = localStorage.getItem(IRONIC_VOICE_STORAGE_KEY);
    if (saved === null) return true;
    return saved === 'true';
  } catch {
    return true;
  }
}

export function setIronicVoiceEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(IRONIC_VOICE_STORAGE_KEY, String(enabled));
    if (!enabled) {
      stopIronicVoice();
    }
  } catch {
    // fallback
  }
}

export function toggleIronicVoice(): boolean {
  const next = !isIronicVoiceEnabled();
  setIronicVoiceEnabled(next);
  return next;
}

export function stopIronicVoice(): void {
  if (pendingTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingTimer);
    pendingTimer = null;
  }

  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // fallback
    }
    activeAudio = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // fallback
    }
  }
}

function resolveAudioUrl(clipId: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}audio/instrutor/sargento/${clipId}.mp3?v=8`;
}

export function speakIronicMotivation(options?: {
  userName?: string;
  consecutiveErrors?: number;
  subjectName?: string;
  isTimeout?: boolean;
  forceSpeak?: boolean;
  styleOverride?: IronicVoiceStyle;
}): string {
  const requestedStyle: IronicVoiceStyle = options?.styleOverride || getIronicVoiceStyle();
  const consecutiveErrors = options?.consecutiveErrors ?? 1;
  const isTimeout = Boolean(options?.isTimeout);
  const customClips = getCachedCustomVoiceClips();

  let effectiveStyle: IronicVoiceStyle = requestedStyle;
  let audioUrl = '';
  let displayPhrase = '';

  if (requestedStyle === 'real' && customClips.length > 0) {
    // Baralho sem reposição também para áudios gravados/ElevenLabs!
    const validCustomIds = new Set(customClips.map((c) => c.id));
    customDeck = customDeck.filter((id) => validCustomIds.has(id));
    if (customDeck.length === 0) {
      customDeck = fisherYatesShuffle(customClips.map((c) => c.id));
      if (customDeck.length > 1 && customDeck[0] === lastCustomId) {
        const swap = 1 + Math.floor(Math.random() * (customDeck.length - 1));
        [customDeck[0], customDeck[swap]] = [customDeck[swap], customDeck[0]];
      }
    }
    const pickedCustomId = customDeck.shift()!;
    lastCustomId = pickedCustomId;
    const chosen = customClips.find((c) => c.id === pickedCustomId) || customClips[0];
    audioUrl = chosen.objectUrl;
    displayPhrase = `🎙️ ${chosen.label}`;
  } else {
    effectiveStyle = 'sargento';
    let chosenClip: VoiceClip | null = null;

    // Roteamento EXATO por número da sequência (nunca diz "três erros" no 4º, 5º ou 6º!)
    if (isTimeout) {
      chosenClip = drawUniqueMilestoneClip('timeout');
    } else if (consecutiveErrors === 2) {
      chosenClip = drawUniqueMilestoneClip('streak2');
    } else if (consecutiveErrors === 3) {
      chosenClip = drawUniqueMilestoneClip('streak3');
    } else if (consecutiveErrors === 4) {
      chosenClip = drawUniqueMilestoneClip('streak4');
    } else if (consecutiveErrors === 5) {
      chosenClip = drawUniqueMilestoneClip('streak5');
    }

    // 1º erro, 6º+ erros, ou se já ouviu as especiais daquela faixa -> puxa frase inédita do baralho de 52!
    if (!chosenClip) {
      chosenClip = drawNextBaseClip();
    }

    audioUrl = resolveAudioUrl(chosenClip.id);
    displayPhrase = chosenClip.text;
  }

  const personaLabel = getIronicVoicePersonaLabel(effectiveStyle);

  if (typeof window !== 'undefined') {
    const detail: IronicVoiceEventDetail = {
      phrase: displayPhrase,
      consecutiveErrors,
      subjectName: options?.subjectName,
      voiceStyle: effectiveStyle,
      personaLabel,
      timestamp: Date.now()
    };
    window.dispatchEvent(new CustomEvent<IronicVoiceEventDetail>(IRONIC_VOICE_EVENT, { detail }));
  }

  const shouldSpeak = options?.forceSpeak || (isIronicVoiceEnabled() && !sound.getIsMuted());
  if (!shouldSpeak || typeof window === 'undefined') {
    return displayPhrase;
  }

  stopIronicVoice();

  const audio = new Audio(audioUrl);
  audio.preload = 'auto';
  audio.volume = 1.0;
  activeAudio = audio;

  const startPlayback = () => {
    if (!options?.forceSpeak && (!isIronicVoiceEnabled() || sound.getIsMuted())) {
      return;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Silencioso para nunca acionar a voz robótica do navegador
      });
    }
  };

  audio.onended = () => {
    if (activeAudio === audio) {
      activeAudio = null;
    }
  };

  // Dispara SINCRONAMENTE dentro do gesto de clique do aluno (evita bloqueio de autoplay no celular iOS/Android!)
  startPlayback();

  return displayPhrase;
}

export function testIronicVoice(userName?: string, styleOverride?: IronicVoiceStyle): string {
  return speakIronicMotivation({
    userName,
    consecutiveErrors: 1,
    forceSpeak: true,
    styleOverride
  });
}

/**
 * Reconhecimento seco de quartel quando o aluno engata 5x, 10x ou 15x+ acertos seguidos (ou fecha 3/3 Missões Diárias)
 */
export function speakStreakPraise(options: {
  consecutiveHits: number;
  userName?: string;
  forceSpeak?: boolean;
}): string {
  const hits = options.consecutiveHits;
  const tier: 'hit5' | 'hit10' | 'hit15' = hits >= 15 ? 'hit15' : hits >= 10 ? 'hit10' : 'hit5';
  const pool = PRAISE_CLIPS.filter((c) => c.tier === tier);
  const fresh = pool.filter((c) => !sessionUsedPraiseIds.has(c.id));
  const candidates = fresh.length > 0 ? fresh : pool;
  if (fresh.length === 0) {
    pool.forEach((c) => sessionUsedPraiseIds.delete(c.id));
  }
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || PRAISE_CLIPS[0];
  sessionUsedPraiseIds.add(chosen.id);

  const audioUrl = resolveAudioUrl(chosen.id);

  if (typeof window !== 'undefined') {
    const detail: IronicVoiceEventDetail = {
      phrase: chosen.text,
      consecutiveErrors: 0,
      consecutiveHits: hits,
      mode: 'praise',
      voiceStyle: 'sargento',
      personaLabel: 'Sargento BASE 35 • Reconhecimento',
      timestamp: Date.now()
    };
    window.dispatchEvent(new CustomEvent<IronicVoiceEventDetail>(IRONIC_VOICE_EVENT, { detail }));
  }

  const shouldSpeak = options.forceSpeak || (isIronicVoiceEnabled() && !sound.getIsMuted());
  if (!shouldSpeak || typeof window === 'undefined') {
    return chosen.text;
  }

  stopIronicVoice();
  const audio = new Audio(audioUrl);
  audio.preload = 'auto';
  audio.volume = 1.0;
  activeAudio = audio;
  audio.onended = () => {
    if (activeAudio === audio) activeAudio = null;
  };
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }
  return chosen.text;
}
