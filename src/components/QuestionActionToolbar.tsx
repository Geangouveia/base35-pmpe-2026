import React, { useEffect, useRef, useState } from 'react';
import { Star, StickyNote, Flag, Clock, Check, X, Send } from 'lucide-react';
import {
  getLocalBookmarks,
  toggleQuestionBookmark,
  saveBookmarkNote,
  submitQuestionReport,
  recordQuestionTiming,
  setActiveQuestionContext,
  clearActiveQuestionContext
} from '../utils/studyProFeatures';
import { sound } from '../utils/sound';

interface QuestionActionToolbarProps {
  userName?: string | null;
  questionId: string;
  categoryId: string;
  questionText: string;
  isAnswered: boolean;
}

export const QuestionActionToolbar: React.FC<QuestionActionToolbarProps> = ({
  userName,
  questionId,
  categoryId,
  questionText,
  isAnswered
}) => {
  const safeUser = userName || 'Soldado';
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [noteSavedFlash, setNoteSavedFlash] = useState(false);

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('Lei desatualizada / alteração recente');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSending, setReportSending] = useState(false);
  const [reportSent, setReportSent] = useState(false);

  // Cronômetro real por questão (alimenta o Radar de Tempo AOCP!)
  const [elapsedSec, setElapsedSec] = useState(0);
  const recordedForRef = useRef<string>('');
  const startMsRef = useRef<number>(Date.now());

  useEffect(() => {
    const map = getLocalBookmarks(safeUser);
    const existing = map[questionId];
    setIsBookmarked(Boolean(existing));
    setNoteText(existing?.note || '');
    setShowNoteEditor(false);
    setNoteSavedFlash(false);
    setReportSent(false);
    setElapsedSec(0);
    startMsRef.current = Date.now();
    recordedForRef.current = '';
    setActiveQuestionContext({
      questionId,
      categoryId,
      questionText,
      sourceMode: 'Treino de Questões'
    });
    return () => {
      clearActiveQuestionContext(questionId);
    };
  }, [questionId, safeUser, categoryId, questionText]);

  useEffect(() => {
    if (isAnswered) {
      if (recordedForRef.current !== questionId) {
        recordedForRef.current = questionId;
        const total = Math.max(1, Math.round((Date.now() - startMsRef.current) / 1000));
        setElapsedSec(total);
        recordQuestionTiming(safeUser, categoryId, total);
      }
      return;
    }
    const t = setInterval(() => {
      setElapsedSec(Math.round((Date.now() - startMsRef.current) / 1000));
    }, 1000);
    return () => clearInterval(t);
  }, [isAnswered, questionId, safeUser, categoryId]);

  const handleToggleStar = async () => {
    sound.playClick();
    const res = await toggleQuestionBookmark(safeUser, questionId, categoryId);
    setIsBookmarked(res.bookmarked);
    if (!res.bookmarked) {
      setNoteText('');
      setShowNoteEditor(false);
    }
  };

  const handleSaveNote = async () => {
    sound.playSuccess();
    await saveBookmarkNote(safeUser, questionId, categoryId, noteText);
    setIsBookmarked(true);
    setNoteSavedFlash(true);
    setTimeout(() => {
      setNoteSavedFlash(false);
      setShowNoteEditor(false);
    }, 900);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setReportSending(true);
    sound.playClick();
    try {
      await submitQuestionReport({
        questionId,
        categoryId,
        questionSnippet: questionText,
        reporterName: safeUser,
        reason: reportReason,
        details: reportDetails
      });
      sound.playSuccess();
      setReportSent(true);
      setReportDetails('');
      setTimeout(() => {
        setShowReportModal(false);
      }, 1400);
    } finally {
      setReportSending(false);
    }
  };

  const paceColor = elapsedSec >= 195 ? '#ef4444' : elapsedSec >= 150 ? '#fbbf24' : '#94a3b8';
  const mm = Math.floor(elapsedSec / 60);
  const ss = String(elapsedSec % 60).padStart(2, '0');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.65rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.45rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleToggleStar}
            title="Salvar esta questão no seu Caderno de Ouro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.32rem 0.65rem',
              borderRadius: '8px',
              fontSize: '0.72rem',
              fontWeight: 800,
              cursor: 'pointer',
              background: isBookmarked ? 'rgba(201,162,107,0.24)' : 'rgba(255,255,255,0.05)',
              border: isBookmarked ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
              color: isBookmarked ? '#fde68a' : '#cbd5e1'
            }}
          >
            <Star size={13} fill={isBookmarked ? '#fbbf24' : 'none'} color={isBookmarked ? '#fbbf24' : '#cbd5e1'} />
            <span>{isBookmarked ? 'No Caderno de Ouro' : 'Favoritar'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setShowNoteEditor((v) => !v);
            }}
            title="Escrever um lembrete pessoal nesta questão"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.32rem 0.65rem',
              borderRadius: '8px',
              fontSize: '0.72rem',
              fontWeight: 800,
              cursor: 'pointer',
              background: noteText ? 'rgba(56,189,248,0.18)' : 'rgba(255,255,255,0.05)',
              border: noteText ? '1px solid rgba(56,189,248,0.5)' : '1px solid rgba(255,255,255,0.12)',
              color: noteText ? '#7dd3fc' : '#cbd5e1'
            }}
          >
            <StickyNote size={13} />
            <span>{noteText ? 'Ver/Editar Nota' : 'Anotar'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setShowReportModal(true);
            }}
            title="Avisar o Comandante sobre erro ou lei desatualizada nesta questão"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.28rem',
              padding: '0.32rem 0.6rem',
              borderRadius: '8px',
              fontSize: '0.71rem',
              fontWeight: 700,
              cursor: 'pointer',
              background: reportSent ? 'rgba(34,197,94,0.18)' : 'rgba(255,255,255,0.04)',
              border: reportSent ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.1)',
              color: reportSent ? '#86efac' : '#94a3b8'
            }}
          >
            <Flag size={12} />
            <span>{reportSent ? 'Reportado ✓' : 'Reportar Erro'}</span>
          </button>
        </div>

        <div
          title="Tempo nesta questão (meta oficial AOCP PMPE: até 3m15s/questão)"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.28rem',
            padding: '0.25rem 0.55rem',
            borderRadius: '8px',
            background: 'rgba(0,0,0,0.4)',
            border: `1px solid ${paceColor}55`,
            color: paceColor,
            fontSize: '0.71rem',
            fontWeight: 900,
            fontFamily: 'monospace'
          }}
        >
          <Clock size={12} />
          <span>{mm}:{ss}</span>
          {elapsedSec >= 195 && <span>⚠️</span>}
        </div>
      </div>

      {/* Editor rápido de Anotação Pessoal */}
      {showNoteEditor && (
        <div style={{
          padding: '0.7rem',
          borderRadius: '10px',
          background: 'rgba(15, 23, 36, 0.95)',
          border: '1px solid rgba(56, 189, 248, 0.45)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem'
        }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#7dd3fc' }}>
            📝 Sua Anotação Pessoal (salva no seu Caderno de Ouro na nuvem):
          </div>
          <textarea
            rows={2}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Ex: Cuidado! Na Lei Maria da Penha o prazo do Art. 12-C é 24h e não 48h!"
            style={{
              width: '100%',
              padding: '0.5rem 0.65rem',
              borderRadius: '8px',
              background: '#090b10',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#ffffff',
              fontSize: '0.8rem',
              resize: 'vertical',
              boxSizing: 'border-box'
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
            <button
              type="button"
              onClick={() => setShowNoteEditor(false)}
              style={{ padding: '0.35rem 0.65rem', borderRadius: '7px', background: 'rgba(255,255,255,0.06)', border: 'none', color: '#cbd5e1', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}
            >
              Fechar
            </button>
            <button
              type="button"
              onClick={handleSaveNote}
              style={{
                padding: '0.35rem 0.8rem',
                borderRadius: '7px',
                background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                border: 'none',
                color: '#090a0d',
                fontSize: '0.73rem',
                fontWeight: 900,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.28rem'
              }}
            >
              <Check size={13} /> {noteSavedFlash ? 'Salvo!' : 'Salvar Nota'}
            </button>
          </div>
        </div>
      )}

      {/* Modal rápido Reportar Erro */}
      {showReportModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100002,
          background: 'rgba(4,6,10,0.88)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          <form
            onSubmit={handleSubmitReport}
            style={{
              width: '100%',
              maxWidth: '450px',
              borderRadius: '16px',
              background: '#11131a',
              border: '1.5px solid rgba(239,68,68,0.5)',
              padding: '1.2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 900, color: '#fca5a5', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Flag size={16} /> Reportar Erro na Questão
              </div>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ fontSize: '0.74rem', color: '#a1a1aa' }}>
              ID: <code style={{ color: '#e2c396' }}>{questionId}</code> — Seu aviso vai direto para o Painel do Comandante Gean!
            </div>
            <select
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              style={{ padding: '0.58rem 0.7rem', borderRadius: '9px', background: '#090a0e', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
            >
              <option value="Lei desatualizada / alteração recente">Lei desatualizada / alteração recente</option>
              <option value="Gabarito divergente">Gabarito divergente</option>
              <option value="Erro de digitação / texto cortado">Erro de digitação / texto cortado</option>
              <option value="Comentário incompleto / sugestão">Comentário incompleto / sugestão</option>
            </select>
            <textarea
              rows={3}
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              placeholder="Explique brevemente o que encontrou (opcional)..."
              style={{ padding: '0.6rem 0.7rem', borderRadius: '9px', background: '#090a0e', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.8rem' }}
            />
            {reportSent ? (
              <div style={{ color: '#4ade80', fontWeight: 900, fontSize: '0.82rem', textAlign: 'center' }}>
                ✅ Reporte enviado ao Comandante Gean com sucesso! Obrigado!
              </div>
            ) : (
              <button
                type="submit"
                disabled={reportSending}
                style={{
                  padding: '0.7rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <Send size={15} /> {reportSending ? 'Enviando...' : 'Enviar para o Comandante'}
              </button>
            )}
          </form>
        </div>
      )}
    </div>
  );
};
