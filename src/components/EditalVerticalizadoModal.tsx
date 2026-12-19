import React, { useEffect, useMemo, useState } from 'react';
import { X, CheckSquare, BookOpen, RefreshCw, Scale, Target, Flame, Filter } from 'lucide-react';
import type { CategoryId, QuizQuestion } from '../types/game';
import { EDITAL_VERTICALIZADO_PMPE, type EditalTopic } from '../data/editalVerticalizadoData';
import { getUserQuestionHistory } from '../utils/questionHistoryManager';
import { cloudGetJson, cloudPutJson } from '../utils/cloudStorage';
import { normalizeUserName } from '../utils/authManager';
import { sound } from '../utils/sound';

interface TopicProgress {
  teoria: boolean;
  revisao: boolean;
  leiQuestoes: boolean;
}

type EditalProgressMap = Record<string, TopicProgress>;

interface EditalVerticalizadoModalProps {
  userName: string;
  allQuestions: QuizQuestion[];
  onClose: () => void;
  onTrainTopic: (categoryId: CategoryId, searchKeyword: string) => void;
}

function getLocalKey(userName: string): string {
  return `base35_edital_progress_v1_${normalizeUserName(userName)}`;
}

export const EditalVerticalizadoModal: React.FC<EditalVerticalizadoModalProps> = ({
  userName,
  allQuestions,
  onClose,
  onTrainTopic
}) => {
  const [selectedBloco, setSelectedBloco] = useState<'all' | 'Bloco I' | 'Bloco II' | 'Bloco III'>('all');
  const [onlyHot, setOnlyHot] = useState(false);
  const [progressMap, setProgressMap] = useState<EditalProgressMap>(() => {
    try {
      const raw = localStorage.getItem(getLocalKey(userName));
      if (raw) return JSON.parse(raw);
    } catch {}
    return {};
  });

  // Hidrata progresso do Edital Verticalizado da nuvem (Supabase/KVdb)
  useEffect(() => {
    const cloudKey = `edital_progress_${normalizeUserName(userName)}`;
    cloudGetJson<EditalProgressMap>(cloudKey)
      .then((remote) => {
        if (remote && typeof remote === 'object') {
          setProgressMap((prev) => {
            const merged = { ...remote, ...prev };
            try {
              localStorage.setItem(getLocalKey(userName), JSON.stringify(merged));
            } catch {}
            return merged;
          });
        }
      })
      .catch(() => {});
  }, [userName]);

  const toggleCheck = (topicId: string, field: keyof TopicProgress) => {
    sound.playClick();
    setProgressMap((prev) => {
      const cur = prev[topicId] || { teoria: false, revisao: false, leiQuestoes: false };
      const next: EditalProgressMap = {
        ...prev,
        [topicId]: { ...cur, [field]: !cur[field] }
      };
      try {
        localStorage.setItem(getLocalKey(userName), JSON.stringify(next));
      } catch {}
      cloudPutJson(`edital_progress_${normalizeUserName(userName)}`, next).catch(() => {});
      return next;
    });
  };

  // Cruza automaticamente os 52 tópicos com as questões respondidas/erradas do aluno!
  const topicMetrics = useMemo(() => {
    const history = getUserQuestionHistory(userName);
    const correctSet = new Set(history.correctIds);
    const wrongSet = new Set(history.wrongIds);
    const answeredSet = new Set(history.answeredIds);

    const map: Record<string, { bankCount: number; answered: number; correct: number; accuracy: number | null }> = {};

    for (const topic of EDITAL_VERTICALIZADO_PMPE) {
      const kw = topic.searchKeyword.toLowerCase();
      const matching = allQuestions.filter((q) => {
        if (q.categoryId !== topic.categoryId) return false;
        const hay = `${q.question} ${q.topicoEdital || ''} ${q.explanation || ''}`.toLowerCase();
        return hay.includes(kw);
      });
      const pool = matching.length > 0 ? matching : allQuestions.filter((q) => q.categoryId === topic.categoryId);
      let ans = 0;
      let cor = 0;
      for (const q of pool) {
        if (answeredSet.has(q.id)) {
          ans += 1;
          if (correctSet.has(q.id) && !wrongSet.has(q.id)) cor += 1;
        }
      }
      map[topic.id] = {
        bankCount: matching.length > 0 ? matching.length : pool.length,
        answered: ans,
        correct: cor,
        accuracy: ans > 0 ? Math.round((cor / ans) * 100) : null
      };
    }
    return map;
  }, [allQuestions, userName]);

  const totalChecksPossible = EDITAL_VERTICALIZADO_PMPE.length * 3;
  const totalChecksDone = useMemo(() => {
    return EDITAL_VERTICALIZADO_PMPE.reduce((acc, t) => {
      const p = progressMap[t.id];
      if (!p) return acc;
      return acc + (p.teoria ? 1 : 0) + (p.revisao ? 1 : 0) + (p.leiQuestoes ? 1 : 0);
    }, 0);
  }, [progressMap]);
  const completionPct = Math.round((totalChecksDone / Math.max(1, totalChecksPossible)) * 100);

  const visibleTopics = useMemo(() => {
    return EDITAL_VERTICALIZADO_PMPE.filter((t) => {
      if (selectedBloco !== 'all' && t.bloco !== selectedBloco) return false;
      if (onlyHot && !t.hotAocp) return false;
      return true;
    });
  }, [selectedBloco, onlyHot]);

  const groupedByMateria = useMemo(() => {
    const groups = new Map<string, EditalTopic[]>();
    for (const t of visibleTopics) {
      const list = groups.get(t.materia) || [];
      list.push(t);
      groups.set(t.materia, list);
    }
    return Array.from(groups.entries());
  }, [visibleTopics]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99998,
        background: 'rgba(4, 6, 10, 0.94)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.85rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1040px',
          height: '94vh',
          borderRadius: '20px',
          background: 'linear-gradient(180deg, #111319 0%, #090a0d 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.5)',
          boxShadow: '0 24px 65px rgba(0,0,0,0.9)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.1rem 1.35rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(17, 19, 27, 0.96)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
              <CheckSquare size={22} color="#e2c396" />
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                CHECKLIST OFICIAL • INSTITUTO AOCP • 52 TÓPICOS
              </div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                Edital Verticalizado PMPE 2026
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#a1a1aa', textTransform: 'uppercase' }}>
                Domínio do Edital
              </div>
              <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#4ade80' }}>
                {completionPct}% ({totalChecksDone}/{totalChecksPossible})
              </div>
            </div>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#ffffff',
                borderRadius: '10px',
                padding: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Barra de Progresso + Filtros */}
        <div style={{ padding: '0.8rem 1.35rem', borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(9,10,14,0.9)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div style={{ width: `${completionPct}%`, height: '100%', background: 'linear-gradient(90deg, #c9a26b, #22c55e)', transition: 'width 0.3s' }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Filter size={14} color="#a1a1aa" />
              {(['all', 'Bloco I', 'Bloco II', 'Bloco III'] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => {
                    sound.playClick();
                    setSelectedBloco(b);
                  }}
                  style={{
                    padding: '0.35rem 0.72rem',
                    borderRadius: '999px',
                    fontSize: '0.73rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    background: selectedBloco === b ? 'rgba(201,162,107,0.25)' : 'rgba(255,255,255,0.05)',
                    border: selectedBloco === b ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
                    color: selectedBloco === b ? '#fde68a' : '#cbd5e1'
                  }}
                >
                  {b === 'all' ? 'Todos os Blocos' : b}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                sound.playClick();
                setOnlyHot((v) => !v);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.35rem 0.75rem',
                borderRadius: '999px',
                fontSize: '0.73rem',
                fontWeight: 900,
                cursor: 'pointer',
                background: onlyHot ? 'rgba(220,38,38,0.25)' : 'rgba(255,255,255,0.05)',
                border: onlyHot ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.12)',
                color: onlyHot ? '#fca5a5' : '#cbd5e1'
              }}
            >
              <Flame size={13} color="#ef4444" /> Só Assuntos Mais Cobrados AOCP
            </button>
          </div>
        </div>

        {/* Lista de Tópicos por Disciplina */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {groupedByMateria.map(([materia, topics]) => (
            <div key={materia} style={{ borderRadius: '14px', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.09)', overflow: 'hidden' }}>
              <div style={{ padding: '0.7rem 1rem', background: 'rgba(201,162,107,0.1)', borderBottom: '1px solid rgba(201,162,107,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 900, color: '#e2c396', fontSize: '0.9rem' }}>
                  {materia} <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>({topics[0]?.bloco})</span>
                </span>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1' }}>
                  {topics.length} tópicos
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {topics.map((t) => {
                  const prog = progressMap[t.id] || { teoria: false, revisao: false, leiQuestoes: false };
                  const met = topicMetrics[t.id];
                  const accColor = met?.accuracy === null
                    ? '#94a3b8'
                    : met.accuracy >= 80
                      ? '#4ade80'
                      : met.accuracy >= 60
                        ? '#fbbf24'
                        : '#f87171';

                  return (
                    <div
                      key={t.id}
                      style={{
                        padding: '0.7rem 1rem',
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.65rem'
                      }}
                    >
                      <div style={{ flex: '1 1 320px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#f4f4f5' }}>{t.title}</span>
                          {t.hotAocp && (
                            <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'rgba(239,68,68,0.2)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.45)', fontWeight: 900 }}>
                              🔥 CAI MUITO
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#a1a1aa', marginTop: '0.15rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                          <span>Banco: <strong style={{ color: '#cbd5e1' }}>{met?.bankCount || 0}Q</strong></span>
                          <span>
                            Seu desempenho real:{' '}
                            <strong style={{ color: accColor }}>
                              {met?.accuracy !== null ? `${met.accuracy}% (${met.correct}/${met.answered})` : 'Ainda não treinado'}
                            </strong>
                          </span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {[
                          { key: 'teoria' as const, label: 'Teoria', icon: <BookOpen size={12} /> },
                          { key: 'revisao' as const, label: 'Revisão', icon: <RefreshCw size={12} /> },
                          { key: 'leiQuestoes' as const, label: 'Questões', icon: <Scale size={12} /> }
                        ].map((chk) => {
                          const on = prog[chk.key];
                          return (
                            <button
                              key={chk.key}
                              type="button"
                              onClick={() => toggleCheck(t.id, chk.key)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.28rem',
                                padding: '0.32rem 0.55rem',
                                borderRadius: '8px',
                                fontSize: '0.7rem',
                                fontWeight: 800,
                                cursor: 'pointer',
                                background: on ? 'rgba(34,197,94,0.22)' : 'rgba(255,255,255,0.05)',
                                border: on ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.12)',
                                color: on ? '#86efac' : '#94a3b8'
                              }}
                            >
                              {chk.icon} {chk.label} {on ? '✓' : ''}
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => {
                            sound.playClick();
                            onClose();
                            onTrainTopic(t.categoryId, t.searchKeyword);
                          }}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            padding: '0.34rem 0.68rem',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                            border: 'none',
                            color: '#090a0d',
                            fontWeight: 900,
                            fontSize: '0.72rem',
                            cursor: 'pointer'
                          }}
                        >
                          <Target size={12} /> Treinar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
