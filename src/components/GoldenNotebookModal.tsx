import React, { useEffect, useMemo, useState } from 'react';
import { X, Star, Clock, Trash2, Play, StickyNote, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
import type { QuizQuestion } from '../types/game';
import {
  fetchUserBookmarks,
  getLocalBookmarks,
  toggleQuestionBookmark,
  saveBookmarkNote,
  getSubjectTimingMap,
  formatSecondsClock,
  type GoldenBookmark
} from '../utils/studyProFeatures';
import { sound } from '../utils/sound';

interface GoldenNotebookModalProps {
  userName: string;
  allQuestions: QuizQuestion[];
  initialTab?: 'bookmarks' | 'timing';
  onClose: () => void;
  onStartBookmarksQuiz: (questions: QuizQuestion[]) => void;
}

const SUBJECT_NAMES: Record<string, { name: string; examCount: number }> = {
  portugues: { name: 'Língua Portuguesa', examCount: 10 },
  historia_pe: { name: 'História de Pernambuco', examCount: 10 },
  raciocinio: { name: 'Raciocínio Lógico (RLM)', examCount: 10 },
  informatica: { name: 'Noções de Informática', examCount: 10 },
  constitucional: { name: 'Direito Constitucional', examCount: 5 },
  humanos_leis: { name: 'Direitos Humanos', examCount: 5 },
  legislacao_extravagante: { name: 'Legislação Extravagante', examCount: 5 },
  legislacao_pmpe: { name: 'Legislação / Estatuto PMPE', examCount: 5 }
};

export const GoldenNotebookModal: React.FC<GoldenNotebookModalProps> = ({
  userName,
  allQuestions,
  initialTab = 'bookmarks',
  onClose,
  onStartBookmarksQuiz
}) => {
  const [tab, setTab] = useState<'bookmarks' | 'timing'>(initialTab);
  const [bookmarksMap, setBookmarksMap] = useState<Record<string, GoldenBookmark>>(() => getLocalBookmarks(userName));
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  useEffect(() => {
    fetchUserBookmarks(userName)
      .then((m) => setBookmarksMap(m))
      .catch(() => {});
  }, [userName]);

  const questionsById = useMemo(() => {
    const m = new Map<string, QuizQuestion>();
    allQuestions.forEach((q) => m.set(q.id, q));
    return m;
  }, [allQuestions]);

  const bookmarkedEntries = useMemo(() => {
    return Object.values(bookmarksMap)
      .map((bm) => ({ bm, question: questionsById.get(bm.question_id) }))
      .filter((x): x is { bm: GoldenBookmark; question: QuizQuestion } => Boolean(x.question))
      .sort((a, b) => new Date(b.bm.updated_at).getTime() - new Date(a.bm.updated_at).getTime());
  }, [bookmarksMap, questionsById]);

  // Dados do Radar de Tempo AOCP
  const timingData = useMemo(() => {
    const raw = getSubjectTimingMap(userName);
    const rows = Object.entries(SUBJECT_NAMES).map(([catId, info]) => {
      const stat = raw[catId];
      const avg = stat ? stat.avgSeconds : 0;
      const status: 'sem_dados' | 'rapido' | 'ideal' | 'travando' =
        !stat || stat.answeredCount === 0
          ? 'sem_dados'
          : avg > 195
            ? 'travando'
            : avg <= 110
              ? 'rapido'
              : 'ideal';
      return {
        catId,
        name: info.name,
        examCount: info.examCount,
        answered: stat?.answeredCount || 0,
        avgSeconds: avg,
        projectedSeconds: avg > 0 ? avg * info.examCount : 150 * info.examCount,
        status
      };
    });

    const totalProjectedSec = rows.reduce((acc, r) => acc + r.projectedSeconds, 0);
    // 4h = 240 min; reservando 60 min para a Redação + Cartão = 180 min (10.800s) para as 60 objetivas!
    const totalMeasured = rows.reduce((acc, r) => acc + r.answered, 0);
    const bottlenecks = rows.filter((r) => r.status === 'travando').sort((a, b) => b.avgSeconds - a.avgSeconds);

    return { rows, totalProjectedSec, totalMeasured, bottlenecks };
  }, [userName]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 99998,
      background: 'rgba(4, 6, 10, 0.94)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0.9rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '940px',
        height: '92vh',
        borderRadius: '20px',
        background: 'linear-gradient(180deg, #12141b 0%, #090a0e 100%)',
        border: '1.5px solid rgba(201, 162, 107, 0.5)',
        boxShadow: '0 24px 65px rgba(0,0,0,0.9)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.1rem 1.35rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.7rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(201,162,107,0.18)',
              border: '1px solid rgba(201,162,107,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {tab === 'bookmarks' ? <Star size={22} color="#fbbf24" fill="#fbbf24" /> : <Clock size={22} color="#38bdf8" />}
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                PERFORMANCE CIRÚRGICA • BASE 35 PMPE
              </div>
              <h2 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 900, color: '#ffffff' }}>
                {tab === 'bookmarks' ? 'Caderno de Ouro ⭐ (Favoritas & Notas)' : 'Radar de Tempo por Matéria (Gestão AOCP)'}
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', borderRadius: '10px', padding: '0.5rem', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Abas */}
        <div style={{ padding: '0.75rem 1.35rem', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                sound.playClick();
                setTab('bookmarks');
              }}
              style={{
                padding: '0.48rem 0.9rem',
                borderRadius: '10px',
                background: tab === 'bookmarks' ? 'rgba(201,162,107,0.25)' : 'rgba(255,255,255,0.05)',
                border: tab === 'bookmarks' ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
                color: tab === 'bookmarks' ? '#fde68a' : '#cbd5e1',
                fontWeight: 900,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Star size={14} /> Caderno de Ouro ({bookmarkedEntries.length})
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setTab('timing');
              }}
              style={{
                padding: '0.48rem 0.9rem',
                borderRadius: '10px',
                background: tab === 'timing' ? 'rgba(56,189,248,0.22)' : 'rgba(255,255,255,0.05)',
                border: tab === 'timing' ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.12)',
                color: tab === 'timing' ? '#7dd3fc' : '#cbd5e1',
                fontWeight: 900,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Clock size={14} /> Radar de Tempo AOCP ({timingData.totalMeasured}Q medidas)
            </button>
          </div>

          {tab === 'bookmarks' && bookmarkedEntries.length > 0 && (
            <button
              onClick={() => {
                sound.playLevelUp();
                onClose();
                onStartBookmarksQuiz(bookmarkedEntries.map((e) => e.question));
              }}
              style={{
                padding: '0.52rem 1rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                border: 'none',
                color: '#090a0d',
                fontWeight: 900,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.38rem'
              }}
            >
              <Play size={14} fill="#090a0d" /> Treinar Meu Caderno de Ouro ({bookmarkedEntries.length}Q)
            </button>
          )}
        </div>

        {/* Corpo */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.15rem 1.35rem' }}>
          {tab === 'bookmarks' ? (
            bookmarkedEntries.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
                <Star size={40} color="#c9a26b" style={{ marginBottom: '0.75rem' }} />
                <h3 style={{ margin: '0 0 0.4rem', color: '#ffffff', fontWeight: 900 }}>Seu Caderno de Ouro está vazio</h3>
                <p style={{ margin: '0 auto', maxWidth: '460px', fontSize: '0.83rem', color: '#a1a1aa', lineHeight: 1.55 }}>
                  Durante qualquer treino (Simulado Livre ou Sobrevivência), clique em <strong>⭐ Favoritar</strong> ou <strong>📝 Anotar</strong> nas questões importantes para salvá-las aqui com seus lembretes pessoais!
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {bookmarkedEntries.map(({ bm, question }) => {
                  const isEditing = editingNoteId === bm.question_id;
                  return (
                    <div
                      key={bm.question_id}
                      style={{
                        padding: '1rem',
                        borderRadius: '14px',
                        background: 'rgba(18, 20, 28, 0.94)',
                        border: '1px solid rgba(201,162,107,0.38)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396', padding: '0.15rem 0.5rem', borderRadius: '6px', background: 'rgba(201,162,107,0.16)' }}>
                          {question.materiaNome || question.categoryId}
                        </span>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            onClick={() => {
                              sound.playClick();
                              setEditingNoteId(bm.question_id);
                              setNoteDraft(bm.note || '');
                            }}
                            style={{ padding: '0.32rem 0.65rem', borderRadius: '7px', background: 'rgba(56,189,248,0.16)', border: '1px solid rgba(56,189,248,0.4)', color: '#7dd3fc', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}
                          >
                            <StickyNote size={12} /> {bm.note ? 'Editar Nota' : 'Adicionar Nota'}
                          </button>
                          <button
                            onClick={async () => {
                              sound.playClick();
                              const res = await toggleQuestionBookmark(userName, bm.question_id, bm.category_id);
                              setBookmarksMap({ ...res.map });
                            }}
                            title="Remover do Caderno de Ouro"
                            style={{ padding: '0.32rem 0.5rem', borderRadius: '7px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', color: '#f87171', cursor: 'pointer' }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      <div style={{ fontSize: '0.86rem', color: '#f4f4f5', lineHeight: 1.5, fontWeight: 600 }}>
                        {question.question}
                      </div>

                      <div style={{ fontSize: '0.78rem', color: '#86efac', fontWeight: 800 }}>
                        ✅ Gabarito: ({String.fromCharCode(65 + question.correctIndex)}) {question.options[question.correctIndex]}
                      </div>

                      {isEditing ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                          <textarea
                            rows={2}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="Escreva seu lembrete pessoal..."
                            style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', background: '#090a0e', border: '1px solid #38bdf8', color: '#ffffff', fontSize: '0.8rem', boxSizing: 'border-box' }}
                          />
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
                            <button onClick={() => setEditingNoteId(null)} style={{ padding: '0.32rem 0.65rem', borderRadius: '7px', background: 'rgba(255,255,255,0.06)', border: 'none', color: '#cbd5e1', fontSize: '0.72rem', cursor: 'pointer' }}>Cancelar</button>
                            <button
                              onClick={async () => {
                                sound.playSuccess();
                                const next = await saveBookmarkNote(userName, bm.question_id, bm.category_id, noteDraft);
                                setBookmarksMap({ ...next });
                                setEditingNoteId(null);
                              }}
                              style={{ padding: '0.32rem 0.75rem', borderRadius: '7px', background: '#c9a26b', border: 'none', color: '#090a0d', fontSize: '0.72rem', fontWeight: 900, cursor: 'pointer' }}
                            >
                              Salvar na Nuvem
                            </button>
                          </div>
                        </div>
                      ) : bm.note ? (
                        <div style={{ padding: '0.6rem 0.75rem', borderRadius: '9px', background: 'rgba(56,189,248,0.1)', borderLeft: '3px solid #38bdf8', color: '#bae6fd', fontSize: '0.78rem' }}>
                          📝 <strong>Sua nota:</strong> {bm.note}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            /* ABA 2: RADAR DE TEMPO POR MATÉRIA (GESTÃO DE PROVA AOCP) */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{
                padding: '1rem 1.15rem',
                borderRadius: '14px',
                background: timingData.totalProjectedSec > 10800
                  ? 'linear-gradient(135deg, rgba(220,38,38,0.18), rgba(14,16,22,0.96))'
                  : 'linear-gradient(135deg, rgba(22,163,74,0.16), rgba(14,16,22,0.96))',
                border: timingData.totalProjectedSec > 10800
                  ? '1.5px solid rgba(239,68,68,0.55)'
                  : '1.5px solid rgba(34,197,94,0.5)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.75rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase' }}>
                    PROJEÇÃO NA PROVA OFICIAL PMPE (60 QUESTÕES + REDAÇÃO = 4H00)
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#ffffff', marginTop: '0.2rem' }}>
                    {timingData.totalMeasured === 0
                      ? 'Responda questões no Simulado Livre ou Sobrevivência para calibrar seu relógio!'
                      : timingData.totalProjectedSec > 10800
                        ? `⚠️ Risco de estourar o tempo! Nas 60 objetivas você gastaria ${Math.round(timingData.totalProjectedSec / 60)} min (sobrando menos de 1h pra Redação!).`
                        : `✅ Ritmo excelente! Projeção de ${Math.round(timingData.totalProjectedSec / 60)} min nas 60 objetivas (sobra folga para Redação e Cartão!).`}
                  </div>
                  {timingData.bottlenecks.length > 0 && (
                    <div style={{ fontSize: '0.76rem', color: '#fca5a5', marginTop: '0.25rem' }}>
                      🚨 Gargalo detectado em: <strong>{timingData.bottlenecks.map((b) => `${b.name} (${formatSecondsClock(b.avgSeconds)}/q)`).join(', ')}</strong> — aprenda a pular questões longas e voltar no fim!
                    </div>
                  )}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#a1a1aa' }}>META IDEAL AOCP</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#e2c396', fontFamily: 'monospace' }}>≤ 3m 00s</div>
                  <div style={{ fontSize: '0.7rem', color: '#cbd5e1' }}>por questão</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                {timingData.rows.map((r) => {
                  const color =
                    r.status === 'travando'
                      ? '#ef4444'
                      : r.status === 'rapido'
                        ? '#22c55e'
                        : r.status === 'ideal'
                          ? '#f59e0b'
                          : '#64748b';
                  const badge =
                    r.status === 'travando'
                      ? '⚠️ TRAVANDO (> 3m15s)'
                      : r.status === 'rapido'
                        ? '⚡ RITMO RELÂMPAGO'
                        : r.status === 'ideal'
                          ? '✅ RITMO IDEAL'
                          : 'SEM MEDIÇÃO';
                  const barPct = r.avgSeconds > 0 ? Math.min(100, Math.round((r.avgSeconds / 240) * 100)) : 0;

                  return (
                    <div key={r.catId} style={{ padding: '0.85rem', borderRadius: '12px', background: 'rgba(18,20,28,0.92)', border: `1px solid ${color}44` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                        <span style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.84rem' }}>{r.name}</span>
                        <span style={{ fontSize: '0.65rem', fontWeight: 900, color, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                          {r.status === 'travando' ? <AlertTriangle size={11} /> : r.status === 'rapido' ? <Zap size={11} /> : <CheckCircle2 size={11} />}
                          {badge}
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 900, color: r.avgSeconds > 0 ? '#ffffff' : '#64748b', fontFamily: 'monospace' }}>
                          {r.avgSeconds > 0 ? formatSecondsClock(r.avgSeconds) : '--:--'}
                        </span>
                        <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                          {r.answered}Q medidas • {r.examCount}Q na prova
                        </span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                        <div style={{ width: `${barPct}%`, height: '100%', background: color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
