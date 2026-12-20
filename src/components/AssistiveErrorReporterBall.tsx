import React, { useEffect, useRef, useState } from 'react';
import { Flag, X, Send, CheckCircle2, AlertTriangle, HelpCircle, Inbox } from 'lucide-react';
import {
  ACTIVE_QUESTION_EVENT,
  getActiveQuestionContext,
  submitQuestionReport,
  type ActiveQuestionContext
} from '../utils/studyProFeatures';
import { isMasterUser } from '../utils/authManager';
import { sound } from '../utils/sound';

interface AssistiveErrorReporterBallProps {
  userName?: string | null;
  openReportsCount?: number;
  onOpenCommanderReportsInbox?: () => void;
}

const BALL_SIZE = 54;
const EDGE_MARGIN = 10;
const POS_STORAGE_KEY = 'base35_assistive_ball_pos_v1';

const ERROR_REASONS = [
  'Gabarito errado',
  'Lei desatualizada / revogada',
  'Erro de digitação / enunciado confuso',
  'Alternativa duplicada ou sem resposta'
];

interface SavedBallPos {
  side: 'left' | 'right';
  topRatio: number;
}

function loadSavedPos(): SavedBallPos {
  try {
    const raw = localStorage.getItem(POS_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if ((p.side === 'left' || p.side === 'right') && typeof p.topRatio === 'number') {
        return {
          side: p.side,
          topRatio: Math.min(0.84, Math.max(0.14, p.topRatio))
        };
      }
    }
  } catch {
    // fallback
  }
  return { side: 'right', topRatio: 0.62 };
}

function computeCoordsFromSaved(saved: SavedBallPos): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 20, y: 300 };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const x = saved.side === 'right' ? vw - BALL_SIZE - EDGE_MARGIN : EDGE_MARGIN;
  const y = Math.min(
    vh - BALL_SIZE - 24,
    Math.max(76, Math.round(vh * saved.topRatio))
  );
  return { x, y };
}

export const AssistiveErrorReporterBall: React.FC<AssistiveErrorReporterBallProps> = ({
  userName,
  openReportsCount = 0,
  onOpenCommanderReportsInbox
}) => {
  const isCommander = isMasterUser(userName || '');
  const [pos, setPos] = useState<{ x: number; y: number }>(() => computeCoordsFromSaved(loadSavedPos()));
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [activeCtx, setActiveCtx] = useState<{
    current: ActiveQuestionContext | null;
    last: ActiveQuestionContext | null;
  }>(() => getActiveQuestionContext());

  const [useDetectedQuestion, setUseDetectedQuestion] = useState(true);
  const [manualTopic, setManualTopic] = useState('');
  const [reason, setReason] = useState(ERROR_REASONS[0]);
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Refs de arraste estilo AssistiveTouch do iPhone
  const dragRef = useRef<{
    pointerId: number | null;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    originX: 0,
    originY: 0,
    moved: false
  });

  // Escuta trocas da questão ativa na tela (Quiz, Simulado, Sobrevivência, Boss)
  useEffect(() => {
    const syncCtx = () => setActiveCtx(getActiveQuestionContext());
    window.addEventListener(ACTIVE_QUESTION_EVENT, syncCtx);
    return () => window.removeEventListener(ACTIVE_QUESTION_EVENT, syncCtx);
  }, []);

  // Reajusta posição ao redimensionar tela / girar celular
  useEffect(() => {
    const handleResize = () => {
      setPos(computeCoordsFromSaved(loadSavedPos()));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const openReportDialog = () => {
    sound.playClick();
    const latest = getActiveQuestionContext();
    setActiveCtx(latest);
    setUseDetectedQuestion(Boolean(latest.current || latest.last));
    setManualTopic('');
    setReason(ERROR_REASONS[0]);
    setDetails('');
    setSentSuccess(false);
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragRef.current.startClientX;
    const dy = e.clientY - dragRef.current.startClientY;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > 8) {
      dragRef.current.moved = true;
    }
    if (!dragRef.current.moved) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const nextX = Math.min(vw - BALL_SIZE - EDGE_MARGIN, Math.max(EDGE_MARGIN, dragRef.current.originX + dx));
    const nextY = Math.min(vh - BALL_SIZE - 16, Math.max(66, dragRef.current.originY + dy));
    setPos({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragRef.current.pointerId !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const wasDrag = dragRef.current.moved;
    dragRef.current.pointerId = null;
    setIsDragging(false);

    if (!wasDrag) {
      openReportDialog();
      return;
    }

    // Encaixe magnético na borda esquerda ou direita (igual AssistiveTouch do iPhone!)
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const centerX = pos.x + BALL_SIZE / 2;
    const side: 'left' | 'right' = centerX >= vw / 2 ? 'right' : 'left';
    const snappedX = side === 'right' ? vw - BALL_SIZE - EDGE_MARGIN : EDGE_MARGIN;
    const clampedY = Math.min(vh - BALL_SIZE - 20, Math.max(70, pos.y));
    setPos({ x: snappedX, y: clampedY });

    try {
      localStorage.setItem(
        POS_STORAGE_KEY,
        JSON.stringify({ side, topRatio: clampedY / Math.max(1, vh) })
      );
    } catch {
      // ignore
    }
  };

  const targetQuestion = useDetectedQuestion ? (activeCtx.current || activeCtx.last) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!targetQuestion && !manualTopic.trim() && !details.trim()) {
      sound.playError();
      setErrorMsg('Informe qual questão apresentou erro ou descreva o problema abaixo.');
      return;
    }

    setSending(true);
    sound.playClick();
    try {
      const qId = targetQuestion?.questionId || `MANUAL_${Date.now().toString(36).toUpperCase()}`;
      const catId = targetQuestion?.categoryId || 'geral';
      const snippet = targetQuestion
        ? `[${targetQuestion.sourceMode || 'Treino'}] ${targetQuestion.questionText}`
        : manualTopic.trim() || 'Relato geral de questão pela Bolinha Flutuante';

      await submitQuestionReport({
        questionId: qId,
        categoryId: catId,
        questionSnippet: snippet,
        reporterName: userName || 'Aluno BASE 35',
        reason,
        details: details.trim()
      });

      sound.playSuccess();
      setSentSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setSentSuccess(false);
      }, 1800);
    } catch {
      sound.playError();
      setErrorMsg('Falha temporária de conexão. Tente enviar novamente.');
    } finally {
      setSending(false);
    }
  };

  const hasLiveQuestion = Boolean(activeCtx.current);

  return (
    <>
      {/* BOLINHA FLUTUANTE ESTILO ASSISTIVETOUCH DO IPHONE */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Reportar erro na questão"
        title="Achou erro na questão? Toque para avisar (ou arraste para mover)"
        style={{
          position: 'fixed',
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: `${BALL_SIZE}px`,
          height: `${BALL_SIZE}px`,
          zIndex: 99980,
          borderRadius: '18px',
          background: 'rgba(18, 20, 26, 0.82)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: hasLiveQuestion
            ? '1.5px solid rgba(251, 146, 60, 0.72)'
            : '1.5px solid rgba(255, 255, 255, 0.24)',
          boxShadow: isDragging
            ? '0 14px 36px rgba(0, 0, 0, 0.75), 0 0 18px rgba(249, 115, 22, 0.5)'
            : '0 8px 24px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
          cursor: isDragging ? 'grabbing' : 'grab',
          opacity: isDragging || isHovered || isModalOpen ? 1 : 0.74,
          transform: isDragging ? 'scale(1.08)' : isHovered ? 'scale(1.04)' : 'scale(1)',
          transition: isDragging
            ? 'transform 0.12s ease, opacity 0.15s ease'
            : 'left 0.28s cubic-bezier(0.22, 1, 0.36, 1), top 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.18s ease, opacity 0.2s ease',
          touchAction: 'none',
          userSelect: 'none'
        }}
      >
        {/* Anéis concêntricos clássicos do AssistiveTouch */}
        <span
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1.5px solid rgba(255, 255, 255, 0.26)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none'
          }}
        >
          <span
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: hasLiveQuestion
                ? 'radial-gradient(circle at 35% 35%, #fdba74, #ea580c)'
                : 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.92), rgba(203,213,225,0.72))',
              boxShadow: hasLiveQuestion
                ? '0 0 12px rgba(249, 115, 22, 0.65)'
                : '0 0 10px rgba(255, 255, 255, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Flag
              size={14}
              color={hasLiveQuestion ? '#ffffff' : '#0f172a'}
              strokeWidth={2.6}
            />
          </span>
        </span>

        {/* Pontinho indicador (ou contador de avisos pendentes para o Comandante Gean) */}
        {isCommander && openReportsCount > 0 ? (
          <span
            style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              minWidth: '20px',
              height: '20px',
              padding: '0 4px',
              borderRadius: '999px',
              background: '#ef4444',
              border: '2px solid #0a0b0f',
              color: '#ffffff',
              fontSize: '0.66rem',
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 10px rgba(239, 68, 68, 0.9)',
              pointerEvents: 'none'
            }}
          >
            {openReportsCount > 99 ? '99+' : openReportsCount}
          </span>
        ) : hasLiveQuestion && (
          <span
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '9px',
              height: '9px',
              borderRadius: '50%',
              background: '#22c55e',
              border: '1.5px solid #0a0b0f',
              boxShadow: '0 0 8px rgba(34, 197, 94, 0.9)',
              pointerEvents: 'none'
            }}
          />
        )}
      </button>

      {/* MODAL RÁPIDO DE REPORTAR ERRO / PEDIR CORREÇÃO */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100020,
            background: 'rgba(4, 6, 10, 0.86)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '470px',
              maxHeight: '92vh',
              overflowY: 'auto',
              borderRadius: '20px',
              background: 'linear-gradient(180deg, #141722 0%, #090b10 100%)',
              border: '1.5px solid rgba(249, 115, 22, 0.55)',
              boxShadow: '0 24px 65px rgba(0, 0, 0, 0.92)',
              padding: '1.25rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  background: 'rgba(249, 115, 22, 0.18)',
                  border: '1px solid rgba(249, 115, 22, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Flag size={19} color="#fb923c" />
                </div>
                <div>
                  <div style={{ fontSize: '0.66rem', fontWeight: 900, color: '#fdba74', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    CENTRAL DE CORREÇÃO • BASE 35
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#ffffff' }}>
                    Achou erro nesta questão?
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#ffffff',
                  borderRadius: '9px',
                  padding: '0.4rem',
                  cursor: 'pointer'
                }}
              >
                <X size={17} />
              </button>
            </div>

            {isCommander && onOpenCommanderReportsInbox && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setIsModalOpen(false);
                  onOpenCommanderReportsInbox();
                }}
                style={{
                  width: '100%',
                  marginBottom: '0.85rem',
                  padding: '0.78rem 0.9rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(201,162,107,0.28), rgba(249,115,22,0.24))',
                  border: '1.5px solid rgba(251,146,60,0.75)',
                  color: '#ffedd5',
                  fontWeight: 900,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Inbox size={17} color="#fb923c" />
                  <span>Abrir Caixa de Erros do Comandante Gean</span>
                </span>
                <span style={{
                  padding: '0.16rem 0.55rem',
                  borderRadius: '999px',
                  background: openReportsCount > 0 ? '#ef4444' : 'rgba(255,255,255,0.14)',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                  fontWeight: 900
                }}>
                  {openReportsCount} pendente(s)
                </span>
              </button>
            )}

            {sentSuccess ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0.75rem' }}>
                <CheckCircle2 size={46} color="#22c55e" style={{ marginBottom: '0.6rem' }} />
                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#86efac', marginBottom: '0.35rem' }}>
                  Aviso enviado para correção!
                </div>
                <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                  Obrigado por ajudar o Pelotão! O Comandante recebeu o alerta desta questão e, assim que corrigir, a atualização entra automaticamente para todos os alunos.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {/* Bloco de questão detectada automaticamente */}
                {(activeCtx.current || activeCtx.last) && (
                  <div style={{
                    padding: '0.7rem 0.85rem',
                    borderRadius: '12px',
                    background: useDetectedQuestion ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255,255,255,0.03)',
                    border: useDetectedQuestion ? '1px solid rgba(34, 197, 94, 0.4)' : '1px solid rgba(255,255,255,0.1)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#4ade80', textTransform: 'uppercase' }}>
                        {activeCtx.current ? '● Questão aberta na tela' : '↺ Última questão visualizada'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setUseDetectedQuestion((v) => !v)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: '#93c5fd',
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textDecoration: 'underline',
                          padding: 0
                        }}
                      >
                        {useDetectedQuestion ? 'Reportar outra' : 'Usar esta questão'}
                      </button>
                    </div>
                    {useDetectedQuestion && targetQuestion && (
                      <>
                        <div style={{ fontSize: '0.72rem', color: '#fde68a', fontFamily: 'monospace', fontWeight: 800, marginBottom: '0.2rem' }}>
                          ID: {targetQuestion.questionId} • {targetQuestion.sourceMode || 'Treino'}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#e4e4e7', lineHeight: 1.4 }}>
                          "{targetQuestion.questionText.slice(0, 155)}{targetQuestion.questionText.length > 155 ? '...' : ''}"
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Se não estiver dentro de uma questão (ou quiser informar outra manualmente) */}
                {!targetQuestion && (
                  <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.74rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                      <HelpCircle size={13} color="#fdba74" /> Qual questão / matéria você encontrou erro?
                    </label>
                    <input
                      type="text"
                      value={manualTopic}
                      onChange={(e) => setManualTopic(e.target.value)}
                      placeholder="Ex: Questão de Crase, Estatuto PMPE, Simulado de Domingo Q12..."
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.8rem',
                        borderRadius: '10px',
                        background: '#090a0e',
                        border: '1px solid rgba(255,255,255,0.16)',
                        color: '#ffffff',
                        fontSize: '0.82rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                )}

                {/* Motivo rápido em botões clicáveis */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.35rem' }}>
                    Qual tipo de erro você encontrou?
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
                    {ERROR_REASONS.map((r) => {
                      const active = reason === r;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            sound.playClick();
                            setReason(r);
                          }}
                          style={{
                            padding: '0.52rem 0.6rem',
                            borderRadius: '10px',
                            border: active ? '1.5px solid #fb923c' : '1px solid rgba(255,255,255,0.12)',
                            background: active ? 'rgba(249, 115, 22, 0.22)' : 'rgba(255,255,255,0.03)',
                            color: active ? '#ffedd5' : '#cbd5e1',
                            fontSize: '0.74rem',
                            fontWeight: active ? 900 : 700,
                            cursor: 'pointer',
                            textAlign: 'left',
                            lineHeight: 1.25
                          }}
                        >
                          {r}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Explicação do aluno */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                    Explique o erro ou qual deveria ser o gabarito correto:
                  </label>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ex: O gabarito marcou letra C, mas pela lei atualizada a resposta certa é letra B..."
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.8rem',
                      borderRadius: '10px',
                      background: '#090a0e',
                      border: '1px solid rgba(255,255,255,0.16)',
                      color: '#ffffff',
                      fontSize: '0.82rem',
                      resize: 'vertical',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {errorMsg && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', color: '#fca5a5', background: 'rgba(239,68,68,0.16)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: '9px', padding: '0.5rem 0.7rem' }}>
                    <AlertTriangle size={15} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    width: '100%',
                    padding: '0.82rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #f97316, #ea580c)',
                    border: 'none',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.88rem',
                    cursor: sending ? 'wait' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    boxShadow: '0 8px 22px rgba(249, 115, 22, 0.35)'
                  }}
                >
                  <Send size={16} />
                  {sending ? 'Enviando aviso...' : 'Enviar Erro para Correção'}
                </button>

                <div style={{ fontSize: '0.68rem', color: '#94a3b8', textAlign: 'center' }}>
                  💡 Dica: você pode arrastar essa bolinha flutuante para qualquer lado da tela.
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
