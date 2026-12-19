import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  PenTool,
  Clock,
  FileText,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Copy,
  Printer,
  Save,
  Trash2,
  X,
  Sparkles,
  Layers,
  Award,
  ChevronRight,
  Shield,
  HelpCircle,
  Target,
  Camera,
  Upload,
  RotateCw,
  ScanText,
  Sparkles as WandSparkles,
  Lock
} from 'lucide-react';
import { 
  TEMAS_REDACAO_PMPE, 
  ESQUELETOS_CORINGA, 
  REPERTORIOS_BOLSO,
  type RedacaoTema,
  type RedacaoEsqueleto,
  type RepertorioSociocultural
} from '../data/redacaoData';
import {
  preprocessEssayImageForOcr,
  recognizeEssayPhotoPortuguese,
  evaluateRedacaoAocp,
  type RedacaoCorrectionReport
} from '../utils/redacaoCorrector';
import {
  fetchStudentEssays,
  getLocalStudentEssays,
  saveStudentEssayToCloud,
  deleteStudentEssay
} from '../utils/supabaseModules';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface RedacaoPmpeModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  hasBase35Update?: boolean;
  onRequestUpgrade?: (featureLabel: string) => void;
}

interface SavedEssay {
  id: string;
  themeTitle: string;
  text: string;
  linesCount: number;
  score: number;
  source?: 'editor' | 'foto_ocr';
  createdAt: string;
}

export const RedacaoPmpeModal: React.FC<RedacaoPmpeModalProps> = ({
  isOpen,
  onClose,
  userName = 'Soldado Recruta',
  hasBase35Update = true,
  onRequestUpgrade
}) => {
  const [activeTab, setActiveTab] = useState<'editor' | 'foto' | 'temas' | 'esqueletos' | 'repertorios' | 'historico'>('editor');
  const [selectedTema, setSelectedTema] = useState<RedacaoTema>(TEMAS_REDACAO_PMPE[0]);
  const [essayText, setEssayText] = useState<string>('');
  const [secondsRemaining, setSecondsRemaining] = useState<number>(60 * 60); // 60 minutos oficiais
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Estados do Corretor por Foto (Câmera + OCR PT-BR + Avaliação Banca AOCP)
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoRotation, setPhotoRotation] = useState<number>(0);
  const [isReadingOcr, setIsReadingOcr] = useState<boolean>(false);
  const [ocrProgress, setOcrProgress] = useState<number>(0);
  const [ocrStatusText, setOcrStatusText] = useState<string>('');
  const [ocrConfidence, setOcrConfidence] = useState<number | null>(null);
  const [ocrError, setOcrError] = useState<string | null>(null);
  const [correctionReport, setCorrectionReport] = useState<RedacaoCorrectionReport | null>(null);

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [savedEssays, setSavedEssays] = useState<SavedEssay[]>(() =>
    getLocalStudentEssays(userName).map((e) => ({
      id: e.id,
      themeTitle: e.theme_title,
      text: e.essay_text,
      linesCount: e.lines_count,
      score: e.score,
      source: e.source,
      createdAt: new Date(e.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    }))
  );

  // Sincroniza histórico de redações da conta no Supabase PostgreSQL ao abrir
  useEffect(() => {
    if (!isOpen || !userName) return;
    fetchStudentEssays(userName)
      .then((list) => {
        setSavedEssays(
          list.map((e) => ({
            id: e.id,
            themeTitle: e.theme_title,
            text: e.essay_text,
            linesCount: e.lines_count,
            score: e.score,
            source: e.source,
            createdAt: new Date(e.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
          }))
        );
      })
      .catch(() => {});
  }, [isOpen, userName]);

  // Checklist de autocorreção pelos critérios do Instituto AOCP (total 40 pontos)
  const [checklist, setChecklist] = useState({
    c1_tipologia: false,    // Tipologia dissertativo-argumentativa com tese explícita (8 pts)
    c2_tema: false,         // Abordagem completa do tema sem tangenciamento (8 pts)
    c3_coesao: false,       // Conectivos inter e intraparágrafos sem repetições viciosas (8 pts)
    c4_gramatica: false,    // Norma culta (crase, concordância, regência e pontuação) (8 pts)
    c5_intervencao: false   // Fechamento articulado com proposta coerente ao papel estatal (8 pts)
  });

  const estimatedScore = useMemo(() => {
    let score = 0;
    if (checklist.c1_tipologia) score += 8;
    if (checklist.c2_tema) score += 8;
    if (checklist.c3_coesao) score += 8;
    if (checklist.c4_gramatica) score += 8;
    if (checklist.c5_intervencao) score += 8;
    return score;
  }, [checklist]);

  // Contagem de linhas e palavras
  const stats = useMemo(() => {
    if (!essayText.trim()) return { lines: 0, words: 0, chars: 0 };
    // Divide por quebras de linha ou calcula por densidade média de caracteres por linha pautada (aprox 70 chars)
    const rawLines = essayText.split('\n');
    let estimatedVisualLines = 0;
    for (const line of rawLines) {
      if (line.trim().length === 0) {
        estimatedVisualLines += 1;
      } else {
        estimatedVisualLines += Math.max(1, Math.ceil(line.length / 68));
      }
    }
    const words = essayText.trim().split(/\s+/).filter(Boolean).length;
    return {
      lines: Math.min(45, estimatedVisualLines),
      words,
      chars: essayText.length
    };
  }, [essayText]);

  // Timer de 60 minutos
  useEffect(() => {
    let timer: any = null;
    if (isTimerRunning && secondsRemaining > 0) {
      timer = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            sound.playError();
            alert('Tempo esgotado! Seus 60 minutos de redação foram concluídos.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isTimerRunning, secondsRemaining]);

  if (!isOpen) return null;

  const formatTimer = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSaveEssay = async () => {
    if (!essayText.trim()) {
      alert('Escreva ou fotografe sua redação antes de salvar!');
      return;
    }
    sound.playSuccess();
    const finalScore = correctionReport ? correctionReport.totalScore : estimatedScore;
    const saved = await saveStudentEssayToCloud({
      userName,
      themeTitle: selectedTema.titulo,
      essayText,
      linesCount: stats.lines,
      score: finalScore,
      source: photoDataUrl ? 'foto_ocr' : 'editor',
      criteria: correctionReport ? { verdict: correctionReport.verdict, criteria: correctionReport.criteria } : { checklist }
    });
    const newEssay: SavedEssay = {
      id: saved.id,
      themeTitle: saved.theme_title,
      text: saved.essay_text,
      linesCount: saved.lines_count,
      score: saved.score,
      source: saved.source,
      createdAt: new Date(saved.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    };
    setSavedEssays((prev) => [newEssay, ...prev.filter((e) => e.id !== newEssay.id)]);

    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#c9a26b', '#22c55e', '#ef4444', '#ffffff']
    });
    alert(`Redação salva na sua conta (Supabase) com nota ${finalScore}/40 pontos!`);
  };

  // Executa a correção automática completa pelos 5 critérios oficiais do Instituto AOCP
  const handleRunAutomaticCorrection = (textOverride?: string, fromPhoto = false) => {
    if (!hasBase35Update) {
      sound.playError();
      onRequestUpgrade?.('Corretor Automático de Redação AOCP (Foto + Nota 0–40)');
      return;
    }
    const targetText = (typeof textOverride === 'string' ? textOverride : essayText).trim();
    if (!targetText) {
      alert('Escreva sua redação ou envie uma foto primeiro para rodar a correção da banca AOCP!');
      return;
    }
    const report = evaluateRedacaoAocp(targetText, selectedTema);
    setCorrectionReport(report);
    setChecklist(report.checklistAuto);

    // Salva automaticamente no histórico da conta (Supabase) para evolução & Painel do Comandante!
    saveStudentEssayToCloud({
      userName,
      themeTitle: selectedTema.titulo,
      essayText: targetText,
      linesCount: report.metrics.lines,
      score: report.totalScore,
      source: fromPhoto ? 'foto_ocr' : 'editor',
      criteria: { verdict: report.verdict, criteria: report.criteria }
    })
      .then((saved) => {
        const entry: SavedEssay = {
          id: saved.id,
          themeTitle: saved.theme_title,
          text: saved.essay_text,
          linesCount: saved.lines_count,
          score: saved.score,
          source: saved.source,
          createdAt: new Date(saved.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        };
        setSavedEssays((prev) => [entry, ...prev.filter((e) => e.id !== entry.id)]);
      })
      .catch(() => {});

    if (!report.eliminationRisk && report.totalScore >= 24) {
      sound.playLevelUp();
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.45 },
        colors: ['#c9a26b', '#22c55e', '#e2c396', '#ffffff']
      });
    } else {
      sound.playError();
    }
  };

  // Carrega foto tirada pela câmera ou selecionada da galeria e já dispara a leitura + correção
  const handlePhotoSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOcrError(null);
    setOcrConfidence(null);
    setPhotoRotation(0);
    setActiveTab('foto');

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      setPhotoDataUrl(dataUrl);
      await handleScanPhotoAndCorrect(dataUrl, 0);
    };
    reader.onerror = () => {
      setOcrError('Não foi possível abrir a imagem selecionada. Tente tirar outra foto com boa iluminação.');
    };
    reader.readAsDataURL(file);
    // Reseta o input para permitir fotografar novamente o mesmo arquivo/câmera
    e.target.value = '';
  };

  const handleScanPhotoAndCorrect = async (imgUrl?: string, rotDeg?: number) => {
    const src = imgUrl || photoDataUrl;
    const rot = typeof rotDeg === 'number' ? rotDeg : photoRotation;
    if (!src) return;

    setIsReadingOcr(true);
    setOcrError(null);
    setOcrProgress(5);
    setOcrStatusText('Preparando imagem e reforçando contraste da tinta...');

    try {
      const processed = await preprocessEssayImageForOcr(src, rot);
      const { text, confidence } = await recognizeEssayPhotoPortuguese(processed, (pct, statusLabel) => {
        setOcrProgress(pct);
        setOcrStatusText(statusLabel);
      });

      setOcrConfidence(confidence);

      if (!text || text.length < 15) {
        setOcrError(
          'Não foi possível ler texto suficiente nesta foto. Dica: tire a foto bem de frente, em local iluminado, sem sombras e com a folha reta (ou gire a foto 90°).'
        );
        setIsReadingOcr(false);
        return;
      }

      setEssayText(text);
      handleRunAutomaticCorrection(text, true);
    } catch (err) {
      console.error('Erro OCR redação:', err);
      setOcrError(
        'Falha ao processar a leitura óptica da foto. Verifique sua conexão na primeira vez (para baixar o dicionário PT-BR) ou revise/digite o texto abaixo para corrigir imediatamente.'
      );
    } finally {
      setIsReadingOcr(false);
    }
  };

  const handleDeleteSaved = async (id: string) => {
    sound.playClick();
    setSavedEssays((prev) => prev.filter((e) => e.id !== id));
    await deleteStudentEssay(userName, id);
  };

  const handleCopyText = () => {
    sound.playClick();
    navigator.clipboard.writeText(essayText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handlePrint = () => {
    sound.playLevelUp();
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Permita pop-ups no seu navegador para imprimir!');
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Redação Oficial PMPE 2026 - ${userName}</title>
        <style>
          @page { size: A4; margin: 1.5cm; }
          body { font-family: 'Times New Roman', serif; color: #000; padding: 20px; line-height: 1.6; }
          .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 15px; }
          .header h2 { margin: 0; font-size: 16pt; text-transform: uppercase; }
          .header p { margin: 3px 0; font-size: 11pt; }
          .theme-box { background: #f3f4f6; border: 1px solid #000; padding: 10px; margin-bottom: 20px; font-size: 11pt; }
          .lines-container { border: 1px solid #000; padding: 15px 25px; min-height: 550px; }
          .pauta-line { border-bottom: 1px solid #aaa; height: 28px; display: flex; align-items: flex-end; font-size: 11pt; }
          .line-num { width: 30px; font-size: 9pt; color: #555; user-select: none; }
          .content { white-space: pre-wrap; font-size: 11pt; line-height: 28px; }
          .footer { margin-top: 20px; font-size: 10pt; text-align: right; border-top: 1px solid #ccc; padding-top: 5px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>POLÍCIA MILITAR DE PERNAMBUCO • EDITAL OFICIAL 2026</h2>
          <p>FOLHA OFICIAL DE RESPOSTA DISCURSIVA • INSTITUTO AOCP</p>
          <p><strong>Candidato:</strong> ${userName} | <strong>Data:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        </div>
        <div class="theme-box">
          <strong>TEMA PROPOSTO:</strong> ${selectedTema.titulo} (${selectedTema.eixoTematico})
        </div>
        <div class="lines-container">
          <div class="content">${essayText || '(Folha pautada em branco para treino manuscrito)'}</div>
        </div>
        <div class="footer">
          Total de linhas produzidas: ${stats.lines} (Mínimo: 20 | Máximo: 30) • Nota Autoavaliada: ${estimatedScore}/40 pontos
        </div>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(3, 7, 18, 0.95)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.85rem',
        animation: 'fadeIn 0.25s ease'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1120px',
          maxHeight: '95vh',
          background: 'linear-gradient(180deg, #0c0e14 0%, #07080a 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.45)',
          borderRadius: '20px',
          boxShadow: '0 0 50px rgba(0, 0, 0, 0.9), 0 0 30px rgba(201, 162, 107, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* CABEÇALHO TÁTICO BOPE */}
        <div
          style={{
            padding: '1.15rem 1.4rem',
            background: 'linear-gradient(90deg, rgba(201, 162, 107, 0.18) 0%, rgba(12, 14, 20, 0.98) 100%)',
            borderBottom: '1px solid rgba(201, 162, 107, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #c9a26b, #d97706)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(201, 162, 107, 0.45)',
                color: '#000000'
              }}
            >
              <PenTool size={22} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.04em' }}>
                  QG DA REDAÇÃO PMPE 2026
                </h2>
                <span
                  style={{
                    background: 'rgba(201, 162, 107, 0.25)',
                    border: '1px solid #c9a26b',
                    color: '#e2c396',
                    padding: '0.12rem 0.5rem',
                    borderRadius: '6px',
                    fontSize: '0.7rem',
                    fontWeight: 900
                  }}
                >
                  SIMULADOR OFICIAL AOCP • 40 PONTOS
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                Folha Pautada Oficial (20 a 30 linhas), Cronômetro de 60 minutos, Modelos Coringa e Repertórios.
              </div>
            </div>
          </div>

          {/* CRONÔMETRO REGRESSIVO & CONTROLES */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: secondsRemaining < 600 ? 'rgba(220, 38, 38, 0.3)' : 'rgba(201, 162, 107, 0.15)',
                border: secondsRemaining < 600 ? '1px solid #ef4444' : '1px solid rgba(201, 162, 107, 0.4)',
                padding: '0.35rem 0.85rem',
                borderRadius: '10px',
                color: secondsRemaining < 600 ? '#fca5a5' : '#e2c396',
                fontWeight: 900,
                fontSize: '0.92rem'
              }}
            >
              <Clock size={16} />
              <span>{formatTimer(secondsRemaining)}</span>
              <button
                onClick={() => {
                  sound.playClick();
                  setIsTimerRunning(prev => !prev);
                }}
                style={{
                  background: isTimerRunning ? '#dc2626' : '#16a34a',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '0.2rem 0.5rem',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  marginLeft: '0.35rem'
                }}
              >
                {isTimerRunning ? 'Pausar' : 'Iniciar 60min'}
              </button>
            </div>

            <button
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* BARRA DE NAVEGAÇÃO DE ABAS */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.65rem 1.4rem',
            background: 'rgba(8, 9, 13, 0.95)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            flexWrap: 'wrap'
          }}
        >
          {[
            { id: 'editor', label: '✍️ Folha Pautada & Corretor', icon: PenTool },
            { id: 'foto', label: hasBase35Update ? '📸 Foto da Redação (Câmera + Correção)' : '🔒 Foto da Redação (BASE 35)', icon: Camera },
            { id: 'temas', label: `🎯 Banco de Temas (${TEMAS_REDACAO_PMPE.length})`, icon: Target },
            { id: 'esqueletos', label: '⚡ Esqueletos / Modelos Coringa', icon: Layers },
            { id: 'repertorios', label: '📚 Repertórios de Bolso', icon: BookOpen },
            { id: 'historico', label: `📂 Minhas Redações (${savedEssays.length})`, icon: FileText }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClick();
                  setActiveTab(tab.id as any);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.4rem 0.85rem',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: 'none',
                  background: isActive ? '#c9a26b' : 'rgba(255, 255, 255, 0.05)',
                  color: isActive ? '#000000' : '#ffffff',
                  boxShadow: isActive ? '0 0 12px rgba(201, 162, 107, 0.4)' : 'none'
                }}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* INPUTS OCULTOS PARA CÂMERA TRASEIRA (MOBILE) E GALERIA/PC */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handlePhotoSelected}
          style={{ display: 'none' }}
        />
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoSelected}
          style={{ display: 'none' }}
        />

        {/* CONTEÚDO DAS ABAS */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.4rem' }}>
          {/* ABA NOVA: 📸 FOTO DA REDAÇÃO MANUSCRITA + LEITURA OCR + CORREÇÃO AUTOMÁTICA AOCP */}
          {activeTab === 'foto' && !hasBase35Update && (
            <div
              style={{
                maxWidth: '580px',
                margin: '1.5rem auto',
                padding: '2rem 1.5rem',
                borderRadius: '18px',
                background: 'linear-gradient(145deg, rgba(24, 22, 18, 0.98), rgba(11, 12, 16, 0.99))',
                border: '1.5px solid rgba(201, 162, 107, 0.55)',
                textAlign: 'center',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)'
              }}
            >
              <div
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  margin: '0 auto 0.9rem',
                  background: 'rgba(201, 162, 107, 0.16)',
                  border: '1.5px solid #e2c396',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Lock size={28} color="#e2c396" />
              </div>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.22rem', fontWeight: 900, color: '#ffffff' }}>
                Corretor de Redação por Foto • Exclusivo Atualização BASE 35
              </h3>
              <p style={{ margin: '0 auto 1.25rem', fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.55, maxWidth: '460px' }}>
                Tire uma foto da sua redação escrita no papel e receba a leitura automática + nota completa de 0 a 40 pontos nos 5 critérios oficiais do Instituto AOCP. Disponível para alunos que ativarem a Atualização BASE 35 pelo WhatsApp do Comandante Gean.
              </p>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onRequestUpgrade?.('Corretor de Redação por Foto (Câmera + OCR AOCP)');
                }}
                style={{
                  padding: '0.85rem 1.4rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #22c55e, #15803d)',
                  border: '1px solid #4ade80',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: '0 6px 22px rgba(34, 197, 94, 0.35)'
                }}
              >
                🔓 Desbloquear Atualização BASE 35 no WhatsApp
              </button>
            </div>
          )}

          {activeTab === 'foto' && hasBase35Update && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* TEMA ATIVO + INSTRUÇÕES DE FOTO */}
              <div
                style={{
                  background: 'linear-gradient(135deg, rgba(24, 22, 18, 0.96) 0%, rgba(12, 13, 18, 0.98) 100%)',
                  border: '1.5px solid rgba(201, 162, 107, 0.5)',
                  borderRadius: '14px',
                  padding: '1rem 1.2rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.85rem'
                }}
              >
                <div style={{ flex: 1, minWidth: '240px' }}>
                  <div style={{ fontSize: '0.72rem', color: '#e2c396', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    📸 Corretor por Foto • Padrão Instituto AOCP (Tema Ativo):
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 900, color: '#ffffff', marginTop: '0.2rem' }}>
                    {selectedTema.titulo}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#a1a1aa', marginTop: '0.25rem' }}>
                    Escreveu a redação no papel? Tire uma foto bem iluminada e reta — o sistema lê seu texto automaticamente e corrige nos 5 critérios da banca AOCP (20 a 30 linhas, tema, coesão, repertório, proposta e gramática).
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      cameraInputRef.current?.click();
                    }}
                    disabled={isReadingOcr}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.7rem 1.15rem',
                      borderRadius: '11px',
                      background: 'linear-gradient(135deg, #d7b27c 0%, #946f40 100%)',
                      border: '1px solid #f0d7b0',
                      color: '#07080a',
                      fontWeight: 900,
                      fontSize: '0.86rem',
                      cursor: 'pointer',
                      boxShadow: '0 6px 20px rgba(201, 162, 107, 0.35)'
                    }}
                  >
                    <Camera size={17} />
                    <span>Tirar Foto Agora</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      galleryInputRef.current?.click();
                    }}
                    disabled={isReadingOcr}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.68rem 1rem',
                      borderRadius: '11px',
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(201, 162, 107, 0.4)',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      cursor: 'pointer'
                    }}
                  >
                    <Upload size={16} color="#e2c396" />
                    <span>Enviar Foto da Galeria / PC</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('temas')}
                    style={{
                      padding: '0.62rem 0.85rem',
                      borderRadius: '10px',
                      background: 'rgba(201, 162, 107, 0.12)',
                      border: '1px solid rgba(201, 162, 107, 0.35)',
                      color: '#e2c396',
                      fontWeight: 800,
                      fontSize: '0.76rem',
                      cursor: 'pointer'
                    }}
                  >
                    Trocar Tema
                  </button>
                </div>
              </div>

              {/* BARRA DE PROGRESSO DO OCR */}
              {isReadingOcr && (
                <div
                  style={{
                    padding: '1rem 1.2rem',
                    borderRadius: '12px',
                    background: 'rgba(201, 162, 107, 0.1)',
                    border: '1.5px solid rgba(201, 162, 107, 0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', fontWeight: 800, color: '#e2c396' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <ScanText size={17} />
                      <span>{ocrStatusText || 'Lendo foto da redação...'}</span>
                    </span>
                    <span>{ocrProgress}%</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', borderRadius: '6px', background: 'rgba(0,0,0,0.6)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${ocrProgress}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #946f40, #e2c396)',
                        transition: 'width 0.25s ease'
                      }}
                    />
                  </div>
                </div>
              )}

              {/* ERRO DE LEITURA */}
              {ocrError && (
                <div
                  style={{
                    padding: '0.9rem 1.1rem',
                    borderRadius: '12px',
                    background: 'rgba(220, 38, 38, 0.15)',
                    border: '1.5px solid rgba(239, 68, 68, 0.5)',
                    color: '#fecaca',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <AlertTriangle size={18} color="#f87171" style={{ flexShrink: 0 }} />
                  <span>{ocrError}</span>
                </div>
              )}

              {/* PREVIEW DA FOTO + TEXTO RECONHECIDO EDITÁVEL LADO A LADO */}
              {photoDataUrl ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                  {/* Lado Esquerdo: Foto Capturada */}
                  <div
                    style={{
                      padding: '0.9rem',
                      borderRadius: '14px',
                      background: 'rgba(12, 14, 20, 0.96)',
                      border: '1px solid rgba(201, 162, 107, 0.35)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.7rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase' }}>
                        Foto da Folha Manuscrita
                      </span>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          type="button"
                          disabled={isReadingOcr}
                          onClick={() => {
                            sound.playClick();
                            const nextRot = (photoRotation + 90) % 360;
                            setPhotoRotation(nextRot);
                            handleScanPhotoAndCorrect(photoDataUrl, nextRot);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            padding: '0.32rem 0.65rem',
                            borderRadius: '7px',
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(255,255,255,0.18)',
                            color: '#ffffff',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            cursor: 'pointer'
                          }}
                        >
                          <RotateCw size={13} />
                          <span>Girar 90° & Reler</span>
                        </button>
                      </div>
                    </div>

                    <div
                      style={{
                        borderRadius: '10px',
                        overflow: 'hidden',
                        background: '#050608',
                        border: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        maxHeight: '380px'
                      }}
                    >
                      <img
                        src={photoDataUrl}
                        alt="Foto da redação manuscrita"
                        style={{
                          maxWidth: '100%',
                          maxHeight: '370px',
                          objectFit: 'contain',
                          transform: `rotate(${photoRotation}deg)`,
                          transition: 'transform 0.2s ease'
                        }}
                      />
                    </div>
                  </div>

                  {/* Lado Direito: Texto Transcrito (Editável) + Botão Re-corrigir */}
                  <div
                    style={{
                      padding: '0.9rem',
                      borderRadius: '14px',
                      background: 'rgba(12, 14, 20, 0.96)',
                      border: '1px solid rgba(201, 162, 107, 0.35)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.6rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 900, color: '#ffffff', textTransform: 'uppercase' }}>
                        Texto Lido da Foto (Editável)
                      </span>
                      {ocrConfidence !== null && (
                        <span
                          style={{
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            padding: '0.14rem 0.45rem',
                            borderRadius: '6px',
                            background: ocrConfidence >= 65 ? 'rgba(34,197,94,0.16)' : 'rgba(201,162,107,0.18)',
                            color: ocrConfidence >= 65 ? '#86efac' : '#e2c396'
                          }}
                        >
                          Nitidez OCR: {ocrConfidence}%
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.72rem', color: '#9ca3af', margin: 0 }}>
                      Se alguma palavra da letra cursiva ficou trocada na leitura da foto, ajuste rapidamente abaixo e clique em <strong>Reavaliar Nota AOCP</strong>.
                    </p>
                    <textarea
                      value={essayText}
                      onChange={(e) => setEssayText(e.target.value)}
                      placeholder="O texto extraído da foto aparecerá aqui..."
                      style={{
                        flex: 1,
                        minHeight: '260px',
                        width: '100%',
                        background: '#07080c',
                        border: '1px solid rgba(201, 162, 107, 0.35)',
                        borderRadius: '10px',
                        color: '#f8fafc',
                        padding: '0.75rem',
                        fontSize: '0.88rem',
                        lineHeight: 1.55,
                        outline: 'none',
                        resize: 'vertical',
                        boxSizing: 'border-box'
                      }}
                    />
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => handleRunAutomaticCorrection()}
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.4rem',
                          padding: '0.62rem 1rem',
                          borderRadius: '9px',
                          background: 'linear-gradient(135deg, #d7b27c, #946f40)',
                          color: '#07080a',
                          border: 'none',
                          fontWeight: 900,
                          fontSize: '0.82rem',
                          cursor: 'pointer'
                        }}
                      >
                        <WandSparkles size={15} />
                        <span>Reavaliar Nota (Banca AOCP)</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveEssay}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.62rem 0.9rem',
                          borderRadius: '9px',
                          background: '#16a34a',
                          color: '#ffffff',
                          border: 'none',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          cursor: 'pointer'
                        }}
                      >
                        <Save size={15} />
                        <span>Salvar</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* ESTADO VAZIO INICIAL DO MODO FOTO */
                <div
                  style={{
                    padding: '2.2rem 1.5rem',
                    borderRadius: '16px',
                    border: '2px dashed rgba(201, 162, 107, 0.42)',
                    background: 'rgba(15, 17, 23, 0.75)',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.85rem'
                  }}
                >
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '18px',
                      background: 'linear-gradient(135deg, rgba(201,162,107,0.22), rgba(148,111,64,0.12))',
                      border: '1px solid rgba(201,162,107,0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Camera size={32} color="#e2c396" />
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>
                    Escreva no Papel, Tire uma Foto e Receba Sua Nota AOCP na Hora!
                  </h3>
                  <p style={{ margin: 0, maxWidth: '580px', fontSize: '0.84rem', color: '#a1a1aa', lineHeight: 1.5 }}>
                    No dia da prova da PMPE você escreve de caneta preta na folha pautada. Fotografe sua redação manuscrita (ou clique em Enviar Foto) para leitura automática + diagnóstico completo de linhas (20–30), aderência ao tema, conectivos, repertório, proposta de intervenção e desvios gramaticais.
                  </p>
                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.35rem' }}>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        cameraInputRef.current?.click();
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.75rem 1.35rem',
                        borderRadius: '11px',
                        background: 'linear-gradient(135deg, #d7b27c, #946f40)',
                        border: 'none',
                        color: '#07080a',
                        fontWeight: 900,
                        fontSize: '0.88rem',
                        cursor: 'pointer'
                      }}
                    >
                      <Camera size={18} />
                      <span>Abrir Câmera & Fotografar Redação</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        galleryInputRef.current?.click();
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.75rem 1.2rem',
                        borderRadius: '11px',
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(201,162,107,0.45)',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.86rem',
                        cursor: 'pointer'
                      }}
                    >
                      <Upload size={17} color="#e2c396" />
                      <span>Escolher Imagem da Galeria</span>
                    </button>
                  </div>
                </div>
              )}

              {/* LAUDO COMPLETO DA CORREÇÃO AUTOMÁTICA AOCP (TAMBÉM VISÍVEL NA ABA FOTO) */}
              {correctionReport && (
                <div
                  style={{
                    background: 'linear-gradient(160deg, rgba(16, 18, 25, 0.99), rgba(9, 10, 14, 0.99))',
                    border: `1.5px solid ${correctionReport.eliminationRisk ? '#ef4444' : 'rgba(201, 162, 107, 0.55)'}`,
                    borderRadius: '16px',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}
                >
                  {/* Cabeçalho da Nota */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem', paddingBottom: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#c9a26b', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        BOLETIM OFICIAL DE CORREÇÃO • INSTITUTO AOCP (PMPE 2026)
                      </div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 900, color: correctionReport.verdictColor, marginTop: '0.2rem' }}>
                        {correctionReport.verdict}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#a1a1aa', marginTop: '0.15rem' }}>
                        {correctionReport.metrics.lines} linhas estimadas • {correctionReport.metrics.paragraphs} parágrafos • {correctionReport.metrics.words} palavras • Aderência ao tema: {correctionReport.metrics.themeMatchPercent}%
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '0.65rem 1.25rem',
                        borderRadius: '14px',
                        background: correctionReport.eliminationRisk ? 'rgba(220,38,38,0.2)' : 'rgba(201,162,107,0.16)',
                        border: `1.5px solid ${correctionReport.verdictColor}`,
                        textAlign: 'center'
                      }}
                    >
                      <div style={{ fontSize: '1.75rem', fontWeight: 900, color: correctionReport.verdictColor, lineHeight: 1 }}>
                        {correctionReport.totalScore.toFixed(1)} / 40
                      </div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#e5e7eb', marginTop: '0.2rem' }}>
                        {correctionReport.percentage}% (Corte: 24,0 pts)
                      </div>
                    </div>
                  </div>

                  {/* Alertas de Eliminação */}
                  {correctionReport.eliminationReasons.length > 0 && (
                    <div style={{ padding: '0.85rem 1rem', borderRadius: '10px', background: 'rgba(220, 38, 38, 0.18)', border: '1.5px solid #ef4444' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#fca5a5', marginBottom: '0.35rem' }}>
                        🚨 ALERTA DE ELIMINAÇÃO NO EDITAL PMPE:
                      </div>
                      {correctionReport.eliminationReasons.map((r, idx) => (
                        <div key={idx} style={{ fontSize: '0.8rem', color: '#fecaca', marginTop: '0.15rem' }}>
                          • {r}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 5 Competências Oficiais AOCP */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.7rem' }}>
                    {correctionReport.criteria.map((c) => {
                      const pct = Math.round((c.score / c.maxScore) * 100);
                      const barColor =
                        c.status === 'excelente' ? '#22c55e' : c.status === 'bom' ? '#e2c396' : c.status === 'atencao' ? '#f59e0b' : '#ef4444';
                      return (
                        <div
                          key={c.id}
                          style={{
                            padding: '0.85rem 0.95rem',
                            borderRadius: '11px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.09)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.4rem'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                            <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#ffffff' }}>{c.title}</span>
                            <span style={{ fontSize: '0.82rem', fontWeight: 900, color: barColor, flexShrink: 0 }}>
                              {c.score.toFixed(1)}/{c.maxScore}
                            </span>
                          </div>
                          <div style={{ width: '100%', height: '6px', borderRadius: '4px', background: 'rgba(0,0,0,0.6)', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: barColor }} />
                          </div>
                          <p style={{ margin: 0, fontSize: '0.75rem', color: '#cbd5e1', lineHeight: 1.45 }}>{c.feedback}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Erros Gramaticais / Formalidade Encontrados */}
                  {correctionReport.errorsFound.length > 0 && (
                    <div style={{ padding: '0.9rem 1rem', borderRadius: '11px', background: 'rgba(220, 38, 38, 0.08)', border: '1px solid rgba(239, 68, 68, 0.35)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#fca5a5', marginBottom: '0.45rem' }}>
                        🔎 DESVIOS E ALERTAS DE NORMA CULTA ENCONTRADOS ({correctionReport.errorsFound.length}):
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {correctionReport.errorsFound.map((err, idx) => (
                          <div key={idx} style={{ fontSize: '0.76rem', color: '#e5e7eb', padding: '0.45rem 0.65rem', borderRadius: '8px', background: 'rgba(0,0,0,0.35)' }}>
                            <div>
                              <strong style={{ color: '#f87171' }}>Trecho:</strong> "{err.excerpt}" — {err.reason}
                            </div>
                            <div style={{ color: '#86efac', marginTop: '0.15rem' }}>
                              <strong>Como corrigir:</strong> {err.fix}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Pontos Fortes & Plano de Ação */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                    {correctionReport.strengths.length > 0 && (
                      <div style={{ padding: '0.85rem 1rem', borderRadius: '11px', background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#86efac', marginBottom: '0.35rem' }}>
                          ✅ PONTOS FORTES DA SUA REDAÇÃO
                        </div>
                        {correctionReport.strengths.map((s, idx) => (
                          <div key={idx} style={{ fontSize: '0.75rem', color: '#dcfce7', marginTop: '0.2rem' }}>• {s}</div>
                        ))}
                      </div>
                    )}
                    {correctionReport.actionPlan.length > 0 && (
                      <div style={{ padding: '0.85rem 1rem', borderRadius: '11px', background: 'rgba(201, 162, 107, 0.09)', border: '1px solid rgba(201, 162, 107, 0.35)' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#e2c396', marginBottom: '0.35rem' }}>
                          🎯 O QUE MELHORAR PARA SUBIR SUA NOTA
                        </div>
                        {correctionReport.actionPlan.map((act, idx) => (
                          <div key={idx} style={{ fontSize: '0.75rem', color: '#f3f4f6', marginTop: '0.2rem' }}>• {act}</div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ABA 1: SIMULADOR DE FOLHA PAUTADA OFICIAL */}
          {activeTab === 'editor' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* TEMA ATIVO SELECIONADO */}
              <div
                style={{
                  background: 'linear-gradient(135deg, rgba(20, 24, 34, 0.95) 0%, rgba(12, 15, 22, 0.98) 100%)',
                  border: '1px solid rgba(201, 162, 107, 0.35)',
                  borderRadius: '12px',
                  padding: '0.9rem 1.15rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#c9a26b', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Tema Oficial em Treinamento ({selectedTema.eixoTematico}):
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>
                    {selectedTema.titulo}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      cameraInputRef.current?.click();
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #d7b27c, #946f40)',
                      border: 'none',
                      color: '#07080a',
                      padding: '0.4rem 0.85rem',
                      borderRadius: '8px',
                      fontSize: '0.76rem',
                      fontWeight: 900,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <Camera size={14} />
                    <span>📸 Tirar Foto da Redação</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('temas')}
                    style={{
                      background: 'rgba(201, 162, 107, 0.15)',
                      border: '1px solid #c9a26b',
                      color: '#e2c396',
                      padding: '0.38rem 0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    Trocar de Tema
                  </button>
                </div>
              </div>

              {/* BARRA DE MONITORAMENTO: LINHAS, PALAVRAS E NOTA */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                {/* Linhas */}
                <div
                  style={{
                    background: stats.lines < 20 
                      ? 'rgba(220, 38, 38, 0.15)' 
                      : stats.lines <= 30 
                        ? 'rgba(34, 197, 94, 0.15)' 
                        : 'rgba(220, 38, 38, 0.25)',
                    border: stats.lines < 20 || stats.lines > 30 
                      ? '1.5px solid #ef4444' 
                      : '1.5px solid #22c55e',
                    borderRadius: '10px',
                    padding: '0.75rem 1rem'
                  }}
                >
                  <div style={{ fontSize: '0.72rem', color: stats.lines < 20 || stats.lines > 30 ? '#fca5a5' : '#86efac', fontWeight: 900 }}>
                    LINHAS OFICIAIS (20 a 30)
                  </div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: stats.lines < 20 || stats.lines > 30 ? '#ef4444' : '#22c55e', marginTop: '0.1rem' }}>
                    {stats.lines} / 30 linhas
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                    {stats.lines < 20 && '⚠️ Abaixo de 20 linhas (Eliminação pelo edital)'}
                    {stats.lines >= 20 && stats.lines <= 30 && '✅ Tamanho ideal no padrão da banca AOCP'}
                    {stats.lines > 30 && '⚠️ Excedeu 30 linhas (linhas extras desconsideradas)'}
                  </div>
                </div>

                {/* Palavras e Caracteres */}
                <div style={{ background: 'rgba(15, 20, 28, 0.8)', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '10px', padding: '0.75rem 1rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 900 }}>EXTENSÃO TEXTUAL</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', marginTop: '0.1rem' }}>
                    {stats.words} palavras
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    {stats.chars} caracteres totais
                  </div>
                </div>

                {/* Nota da Avaliação AOCP */}
                <div style={{ background: 'rgba(201, 162, 107, 0.1)', border: '1px solid rgba(201, 162, 107, 0.35)', borderRadius: '10px', padding: '0.75rem 1rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#fef08a', fontWeight: 900 }}>
                    {correctionReport ? 'CORREÇÃO AUTOMÁTICA AOCP' : 'AUTOAVALIAÇÃO AOCP'}
                  </div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: correctionReport ? correctionReport.verdictColor : '#e2c396', marginTop: '0.1rem' }}>
                    {correctionReport ? correctionReport.totalScore.toFixed(1) : estimatedScore} / 40 pts
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                    {(correctionReport ? correctionReport.totalScore : estimatedScore) >= 24
                      ? '✅ Acima do corte mínimo (60%)'
                      : '⚠️ Abaixo do mínimo de 24 pts'}
                  </div>
                </div>
              </div>

              {/* ÁREA DA FOLHA PAUTADA (EDITOR) */}
              <div
                style={{
                  display: 'flex',
                  background: 'rgba(12, 14, 20, 0.98)',
                  border: '1.5px solid rgba(201, 162, 107, 0.4)',
                  borderRadius: '12px',
                  boxShadow: 'inset 0 0 15px rgba(0, 0, 0, 0.8)',
                  overflow: 'hidden'
                }}
              >
                {/* Numeração de Linhas 1 a 30 */}
                <div
                  style={{
                    width: '38px',
                    background: 'rgba(0, 0, 0, 0.5)',
                    borderRight: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0.85rem 0',
                    userSelect: 'none',
                    textAlign: 'center',
                    fontFamily: 'monospace',
                    fontSize: '0.82rem',
                    color: '#64748b',
                    lineHeight: '26px'
                  }}
                >
                  {Array.from({ length: 30 }, (_, i) => (
                    <div
                      key={i + 1}
                      style={{
                        color: i + 1 >= 20 ? (i + 1 <= 30 ? '#22c55e' : '#ef4444') : '#c9a26b',
                        fontWeight: i + 1 === 20 || i + 1 === 30 ? 900 : 400
                      }}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>

                {/* Caixa de Texto Pautada */}
                <textarea
                  value={essayText}
                  onChange={(e) => setEssayText(e.target.value)}
                  placeholder={`Escreva sua redação aqui no padrão oficial da PMPE 2026 (20 a 30 linhas)...

Dica do Comandante Gean:
• Parágrafo 1: Introdução contextualizada com tese explícita (5 a 7 linhas)
• Parágrafo 2: Desenvolvimento 1 com repertório e causa primária (6 a 8 linhas)
• Parágrafo 3: Desenvolvimento 2 com análise crítica e pensador (6 a 8 linhas)
• Parágrafo 4: Conclusão com intervenção estatal articulada (5 a 7 linhas)`}
                  style={{
                    flex: 1,
                    minHeight: '440px',
                    background: 'transparent',
                    border: 'none',
                    color: '#f8fafc',
                    fontFamily: 'var(--font-body), sans-serif',
                    fontSize: '0.98rem',
                    lineHeight: '26px',
                    padding: '0.85rem 1.15rem',
                    resize: 'vertical',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* BOTÕES DE AÇÃO: SALVAR, COPIAR, IMPRIMIR */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.65rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={handleCopyText}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      color: '#ffffff',
                      padding: '0.55rem 0.95rem',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    <Copy size={15} />
                    <span>{isCopied ? 'Copiado!' : 'Copiar Texto'}</span>
                  </button>

                  <button
                    onClick={handlePrint}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      background: 'rgba(201, 162, 107, 0.15)',
                      border: '1px solid #c9a26b',
                      color: '#e2c396',
                      padding: '0.55rem 0.95rem',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    <Printer size={15} />
                    <span>Imprimir Folha A4</span>
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => handleRunAutomaticCorrection()}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      background: 'linear-gradient(135deg, #d7b27c, #946f40)',
                      color: '#07080a',
                      border: '1px solid #f0d7b0',
                      padding: '0.65rem 1.2rem',
                      borderRadius: '10px',
                      fontSize: '0.86rem',
                      fontWeight: 900,
                      cursor: 'pointer',
                      boxShadow: '0 0 16px rgba(201, 162, 107, 0.35)'
                    }}
                  >
                    <WandSparkles size={16} />
                    <span>Corrigir Automaticamente (Banca AOCP)</span>
                  </button>

                  <button
                    onClick={handleSaveEssay}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      background: 'linear-gradient(135deg, #16a34a, #15803d)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.65rem 1.35rem',
                      borderRadius: '10px',
                      fontSize: '0.88rem',
                      fontWeight: 900,
                      cursor: 'pointer',
                      boxShadow: '0 0 15px rgba(22, 163, 74, 0.4)'
                    }}
                  >
                    <Save size={16} />
                    <span>Salvar no Meu Histórico</span>
                  </button>
                </div>
              </div>

              {/* LAUDO AUTOMÁTICO DA BANCA AOCP NA ABA EDITOR */}
              {correctionReport && (
                <div
                  style={{
                    background: 'linear-gradient(160deg, rgba(16, 18, 25, 0.99), rgba(9, 10, 14, 0.99))',
                    border: `1.5px solid ${correctionReport.eliminationRisk ? '#ef4444' : 'rgba(201, 162, 107, 0.55)'}`,
                    borderRadius: '14px',
                    padding: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#c9a26b', textTransform: 'uppercase' }}>
                        DIAGNÓSTICO AUTOMÁTICO • CRITÉRIOS BANCA AOCP
                      </div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: correctionReport.verdictColor }}>
                        {correctionReport.verdict} — {correctionReport.totalScore.toFixed(1)}/40 pts ({correctionReport.percentage}%)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('foto')}
                      style={{
                        padding: '0.4rem 0.8rem',
                        borderRadius: '8px',
                        background: 'rgba(201, 162, 107, 0.15)',
                        border: '1px solid rgba(201, 162, 107, 0.45)',
                        color: '#e2c396',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      Ver Boletim Completo / Enviar Foto ➔
                    </button>
                  </div>

                  {correctionReport.eliminationReasons.length > 0 && (
                    <div style={{ padding: '0.65rem 0.85rem', borderRadius: '8px', background: 'rgba(220, 38, 38, 0.18)', border: '1px solid #ef4444', fontSize: '0.78rem', color: '#fecaca' }}>
                      {correctionReport.eliminationReasons.map((r, i) => <div key={i}>🚨 {r}</div>)}
                    </div>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.55rem' }}>
                    {correctionReport.criteria.map((c) => (
                      <div key={c.id} style={{ padding: '0.65rem 0.8rem', borderRadius: '9px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 900, color: '#ffffff' }}>
                          <span>{c.title}</span>
                          <span style={{ color: c.score >= 6 ? '#86efac' : '#f87171' }}>{c.score.toFixed(1)}/8</span>
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#a1a1aa', marginTop: '0.2rem' }}>{c.feedback}</div>
                      </div>
                    ))}
                  </div>

                  {correctionReport.errorsFound.length > 0 && (
                    <div style={{ fontSize: '0.76rem', color: '#fca5a5' }}>
                      <strong>Desvios encontrados ({correctionReport.errorsFound.length}):</strong>{' '}
                      {correctionReport.errorsFound.slice(0, 4).map((e) => `"${e.excerpt}" (${e.fix})`).join(' • ')}
                    </div>
                  )}
                </div>
              )}

              {/* CHECKLIST DE AUTOCORREÇÃO OFICIAL DA BANCA AOCP */}
              <div
                style={{
                  background: 'rgba(14, 18, 26, 0.95)',
                  border: '1.5px solid rgba(201, 162, 107, 0.3)',
                  borderRadius: '14px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={18} color="#e2c396" />
                    <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase' }}>
                      Checklist de Autocorreção (Critérios Oficiais AOCP)
                    </span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    Cada competência vale 8 pontos (Total: 40 pts)
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[
                    { key: 'c1_tipologia', label: '1. Tipologia Textual: Meu texto é estritamente dissertativo-argumentativo com tese clara na introdução?' },
                    { key: 'c2_tema', label: '2. Abordagem Temática: Abordei todos os aspectos dos textos motivadores sem tangenciar nem fugir ao tema?' },
                    { key: 'c3_coesao', label: '3. Coesão e Conectivos: Utilizei conectivos no início dos parágrafos ("Nesse contexto", "Ademais", "Portanto")?' },
                    { key: 'c4_gramatica', label: '4. Norma-Padrão: Revisei crase, concordância, regência verbal e pontuação sem erros graves?' },
                    { key: 'c5_intervencao', label: '5. Conclusão Propositiva: Minha conclusão fecha o raciocínio com uma proposta institucional coerente para a segurança?' }
                  ].map(item => {
                    const isChecked = checklist[item.key as keyof typeof checklist];
                    return (
                      <label
                        key={item.key}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          background: isChecked ? 'rgba(34, 197, 94, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                          border: isChecked ? '1px solid #22c55e' : '1px solid rgba(255, 255, 255, 0.08)',
                          borderRadius: '8px',
                          padding: '0.65rem 0.85rem',
                          color: isChecked ? '#86efac' : '#cbd5e1',
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          fontWeight: isChecked ? 700 : 400
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            sound.playClick();
                            setChecklist(prev => ({ ...prev, [item.key]: e.target.checked }));
                          }}
                          style={{ width: '16px', height: '16px', accentColor: '#22c55e' }}
                        />
                        <span>{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ABA 2: BANCO DE TEMAS QUENTES */}
          {activeTab === 'temas' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '0.86rem', color: '#94a3b8' }}>
                Selecione um tema quente cotado para o concurso da PMPE para carregar no simulador:
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '0.85rem' }}>
                {TEMAS_REDACAO_PMPE.map(tema => {
                  const isSelected = selectedTema.id === tema.id;
                  return (
                    <div
                      key={tema.id}
                      onClick={() => {
                        sound.playClick();
                        setSelectedTema(tema);
                        setActiveTab('editor');
                      }}
                      style={{
                        background: isSelected ? 'rgba(201, 162, 107, 0.15)' : 'rgba(15, 20, 28, 0.9)',
                        border: isSelected ? '1.5px solid #c9a26b' : '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '1.15rem',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.85rem',
                        transition: 'all 0.15s'
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontSize: '0.68rem',
                            padding: '0.15rem 0.5rem',
                            borderRadius: '6px',
                            background: 'rgba(220, 38, 38, 0.25)',
                            color: '#fca5a5',
                            fontWeight: 900
                          }}
                        >
                          {tema.eixoTematico}
                        </span>
                        <h4 style={{ margin: '0.5rem 0 0.4rem', fontSize: '0.98rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.4 }}>
                          {tema.titulo}
                        </h4>
                        <div style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.45 }}>
                          {tema.textosMotivadores[0].slice(0, 120)}...
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                        <span style={{ fontSize: '0.72rem', color: '#e2c396', fontWeight: 800 }}>
                          {tema.repertoriosSugeridos.length} repertórios disponíveis
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          Treinar neste Tema <ChevronRight size={14} />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ABA 3: ESQUELETOS / MODELOS CORINGA */}
          {activeTab === 'esqueletos' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ fontSize: '0.86rem', color: '#cbd5e1' }}>
                Utilize nossos <strong>Modelos Coringa Nota 10</strong> estruturados especificamente para o padrão do <strong>Instituto AOCP</strong>. Cada modelo é dividido em 4 parágrafos prontos com conectivos de transição que você pode adaptar:
              </div>

              {ESQUELETOS_CORINGA.map(esq => (
                <div
                  key={esq.id}
                  style={{
                    background: 'rgba(14, 18, 26, 0.95)',
                    border: '1.5px solid rgba(201, 162, 107, 0.4)',
                    borderRadius: '14px',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', background: '#c9a26b', color: '#000000', fontWeight: 900, padding: '0.1rem 0.45rem', borderRadius: '4px' }}>
                        {esq.eixo}
                      </span>
                      <h3 style={{ margin: '0.35rem 0 0', fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>
                        {esq.nome}
                      </h3>
                      <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                        {esq.descricao}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        sound.playSuccess();
                        const fullSkeleton = `${esq.estrutura.introducao}\n\n${esq.estrutura.desenvolvimento1}\n\n${esq.estrutura.desenvolvimento2}\n\n${esq.estrutura.conclusao}`;
                        setEssayText(fullSkeleton);
                        setActiveTab('editor');
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #c9a26b, #d97706)',
                        color: '#000000',
                        border: 'none',
                        padding: '0.55rem 1.15rem',
                        borderRadius: '8px',
                        fontSize: '0.82rem',
                        fontWeight: 900,
                        cursor: 'pointer'
                      }}
                    >
                      Copiar Modelo para o Editor
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.86rem', color: '#e2e8f0', lineHeight: 1.6 }}>
                    <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '0.85rem', borderRadius: '8px', borderLeft: '4px solid #c9a26b' }}>
                      <strong style={{ color: '#e2c396' }}>1. INTRODUÇÃO (Apresentação do Tema + Tese Clara):</strong>
                      <p style={{ margin: '0.35rem 0 0' }}>{esq.estrutura.introducao}</p>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '0.85rem', borderRadius: '8px', borderLeft: '4px solid #38bdf8' }}>
                      <strong style={{ color: '#38bdf8' }}>2. DESENVOLVIMENTO 1 (Causa / Fator Primário + Filosofia de Hobbes):</strong>
                      <p style={{ margin: '0.35rem 0 0' }}>{esq.estrutura.desenvolvimento1}</p>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '0.85rem', borderRadius: '8px', borderLeft: '4px solid #a855f7' }}>
                      <strong style={{ color: '#c084fc' }}>3. DESENVOLVIMENTO 2 (Consequência / Desafio Prático + Dimenstein):</strong>
                      <p style={{ margin: '0.35rem 0 0' }}>{esq.estrutura.desenvolvimento2}</p>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '0.85rem', borderRadius: '8px', borderLeft: '4px solid #22c55e' }}>
                      <strong style={{ color: '#4ade80' }}>4. CONCLUSÃO (Proposta Institucional de Ação Operacional):</strong>
                      <p style={{ margin: '0.35rem 0 0' }}>{esq.estrutura.conclusao}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ABA 4: ARSENAL DE REPERTÓRIOS DE BOLSO */}
          {activeTab === 'repertorios' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '0.86rem', color: '#94a3b8' }}>
                Consultório rápido de <strong>repertórios socioculturais legítimos e produtivos</strong> para fundamentar seus argumentos perante a banca examinadora:
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '0.85rem' }}>
                {REPERTORIOS_BOLSO.map(rep => (
                  <div
                    key={rep.id}
                    style={{
                      background: 'rgba(15, 20, 28, 0.9)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      padding: '1.15rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.45rem', borderRadius: '4px', background: 'rgba(59, 130, 246, 0.25)', color: '#93c5fd', fontWeight: 800 }}>
                        {rep.fonte}
                      </span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#e2c396' }}>
                        {rep.autorOuDocumento}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#ffffff' }}>
                      {rep.conceitoChave}
                    </div>

                    <div style={{ background: 'rgba(0, 0, 0, 0.4)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '8px', padding: '0.75rem', fontStyle: 'italic', color: '#cbd5e1', fontSize: '0.82rem', lineHeight: 1.5 }}>
                      {rep.fraseOuCitacao}
                    </div>

                    <div style={{ fontSize: '0.76rem', color: '#a3e635', lineHeight: 1.45 }}>
                      💡 <strong>Como usar na redação:</strong> {rep.comoAplicar}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ABA 5: HISTÓRICO DE REDAÇÕES SALVAS */}
          {activeTab === 'historico' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {savedEssays.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'rgba(201, 162, 107, 0.15)',
                      border: '2px solid #c9a26b',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1.25rem',
                      color: '#e2c396'
                    }}
                  >
                    <FileText size={32} />
                  </div>
                  <h3 style={{ color: '#ffffff', fontSize: '1.2rem', margin: 0, fontWeight: 900 }}>
                    Nenhuma Redação Salva Ainda
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.86rem', maxWidth: '420px', margin: '0.65rem auto 1.25rem', lineHeight: 1.5 }}>
                    Escreva sua primeira redação no simulador e clique em "Salvar no Meu Histórico" para acompanhar sua evolução rumo à nota 40 na PMPE.
                  </p>
                  <button
                    onClick={() => setActiveTab('editor')}
                    style={{
                      background: 'linear-gradient(135deg, #c9a26b, #d97706)',
                      color: '#000000',
                      border: 'none',
                      padding: '0.65rem 1.4rem',
                      borderRadius: '10px',
                      fontWeight: 900,
                      cursor: 'pointer'
                    }}
                  >
                    Começar a Escrever Agora
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                  {/* GRÁFICO DE EVOLUÇÃO DAS NOTAS DA REDAÇÃO (0–40 PTS) */}
                  <div style={{
                    padding: '1rem 1.15rem',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, rgba(201,162,107,0.14), rgba(15,20,28,0.96))',
                    border: '1px solid rgba(201,162,107,0.4)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#e2c396' }}>
                          📈 Evolução das Suas Notas de Redação (0–40 pts)
                        </div>
                        <div style={{ fontSize: '0.73rem', color: '#cbd5e1' }}>
                          Salvo na nuvem Supabase • Média atual: <strong>{Math.round(savedEssays.reduce((a, b) => a + b.score, 0) / savedEssays.length)}/40 pts</strong> • Melhor nota: <strong style={{ color: '#4ade80' }}>{Math.max(...savedEssays.map((e) => e.score))}/40 pts</strong>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#86efac', padding: '0.2rem 0.55rem', borderRadius: '999px', background: 'rgba(34,197,94,0.18)', border: '1px solid rgba(34,197,94,0.4)' }}>
                        {savedEssays.length} {savedEssays.length === 1 ? 'REDAÇÃO' : 'REDAÇÕES'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.55rem', height: '100px', paddingTop: '0.5rem' }}>
                      {savedEssays.slice(0, 10).reverse().map((e, idx) => {
                        const pct = Math.max(12, Math.round((e.score / 40) * 100));
                        const color = e.score >= 30 ? '#22c55e' : e.score >= 20 ? '#f59e0b' : '#ef4444';
                        return (
                          <div key={e.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', height: '100%', justifyContent: 'flex-end' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 900, color }}>{e.score}</span>
                            <div style={{ width: '100%', maxWidth: '34px', height: `${pct}%`, borderRadius: '6px 6px 2px 2px', background: color }} />
                            <span style={{ fontSize: '0.62rem', color: '#94a3b8' }}>#{idx + 1}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {savedEssays.map(essay => (
                    <div
                      key={essay.id}
                      style={{
                        background: 'rgba(15, 20, 28, 0.95)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: '12px',
                        padding: '1.15rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div>
                          <h4 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 900, color: '#ffffff' }}>
                            {essay.themeTitle}
                          </h4>
                          <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                            Salva em: {essay.createdAt} • {essay.linesCount} linhas produzidas • Nota autoavaliada: {essay.score}/40
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.45rem' }}>
                          <button
                            onClick={() => {
                              sound.playClick();
                              setEssayText(essay.text);
                              setActiveTab('editor');
                            }}
                            style={{
                              background: 'rgba(59, 130, 246, 0.2)',
                              border: '1px solid #3b82f6',
                              color: '#93c5fd',
                              padding: '0.35rem 0.75rem',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            Carregar no Editor
                          </button>

                          <button
                            onClick={() => handleDeleteSaved(essay.id)}
                            style={{
                              background: 'rgba(220, 38, 38, 0.2)',
                              border: '1px solid #ef4444',
                              color: '#fca5a5',
                              padding: '0.35rem 0.55rem',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              cursor: 'pointer'
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div
                        style={{
                          background: 'rgba(0, 0, 0, 0.35)',
                          borderRadius: '8px',
                          padding: '0.75rem 1rem',
                          fontSize: '0.86rem',
                          color: '#cbd5e1',
                          whiteSpace: 'pre-wrap',
                          maxHeight: '180px',
                          overflowY: 'auto',
                          lineHeight: 1.55
                        }}
                      >
                        {essay.text}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
