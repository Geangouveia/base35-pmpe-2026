import React, { useEffect, useMemo, useState } from 'react';
import {
  Flag,
  RefreshCw,
  Edit3,
  Save,
  RotateCcw,
  Search,
  CheckCircle2,
  Trash2,
  X,
  MessageCircle,
  Clock,
  User,
  Inbox
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/questions';
import {
  fetchAllQuestionReportsForCommander,
  updateQuestionReportStatus,
  deleteQuestionReport,
  fetchQuestionOverridesFromCloud,
  getLocalQuestionOverrides,
  saveQuestionOverrideToCloud,
  removeQuestionOverrideFromCloud,
  QUESTION_REPORTS_EVENT,
  type QuestionErrorReport,
  type QuestionOverrideRecord
} from '../utils/studyProFeatures';
import { getLocalUsersRegistry, findUserKey } from '../utils/authManager';
import { sound } from '../utils/sound';

interface CommanderQuestionReportsBoxProps {
  /** Se true, renderiza como modal flutuante com overlay; se false, renderiza inline dentro do Painel do Comandante */
  asModal?: boolean;
  onClose?: () => void;
  onNotify?: (msg: string) => void;
  onOpenCountChange?: (openCount: number) => void;
}

function buildStudentReplyWhatsApp(reporterName: string, questionId: string, reason: string): string {
  const registry = getLocalUsersRegistry();
  const key = findUserKey(registry, reporterName);
  const phoneRaw = key ? registry[key]?.phoneNumber : '';
  const digits = (phoneRaw || '').replace(/\D/g, '');
  const text = `Fala ${reporterName}! Aqui é o Comandante Gean da BASE 35 PMPE ⚔️.\n\nRecebi seu aviso sobre a questão (${questionId} • ${reason}) e já revisei/corrigi na plataforma!\n\nValeu demais por ajudar o Pelotão. Bons estudos rumo à farda! 🫡`;
  if (digits.length >= 10) {
    const normalized = digits.startsWith('55') ? digits : `55${digits}`;
    return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
  }
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
}

export const CommanderQuestionReportsBox: React.FC<CommanderQuestionReportsBoxProps> = ({
  asModal = false,
  onClose,
  onNotify,
  onOpenCountChange
}) => {
  const [reports, setReports] = useState<QuestionErrorReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'resolved' | 'dismissed'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // Correções ao vivo na nuvem
  const [overrides, setOverrides] = useState<Record<string, QuestionOverrideRecord>>(() => getLocalQuestionOverrides());
  const [bankSearch, setBankSearch] = useState('');
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [editingReportId, setEditingReportId] = useState<string | null>(null);
  const [editQText, setEditQText] = useState('');
  const [editQOptions, setEditQOptions] = useState<string[]>([]);
  const [editQCorrectIndex, setEditQCorrectIndex] = useState(0);
  const [editQExplanation, setEditQExplanation] = useState('');
  const [editQDisabled, setEditQDisabled] = useState(false);
  const [savingOverride, setSavingOverride] = useState(false);

  const flashMsg = (msg: string) => {
    setFeedbackBanner(msg);
    onNotify?.(msg);
    setTimeout(() => setFeedbackBanner(null), 4000);
  };

  const loadAll = async () => {
    setLoading(true);
    try {
      const [repRows, ovMap] = await Promise.all([
        fetchAllQuestionReportsForCommander(),
        fetchQuestionOverridesFromCloud()
      ]);
      setReports(repRows);
      setOverrides(ovMap);
      onOpenCountChange?.(repRows.filter((r) => r.status === 'open').length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    const onRefresh = () => {
      fetchAllQuestionReportsForCommander()
        .then((rows) => {
          setReports(rows);
          onOpenCountChange?.(rows.filter((r) => r.status === 'open').length);
        })
        .catch(() => {});
    };
    window.addEventListener(QUESTION_REPORTS_EVENT, onRefresh);
    return () => window.removeEventListener(QUESTION_REPORTS_EVENT, onRefresh);
  }, []);

  const openCount = useMemo(() => reports.filter((r) => r.status === 'open').length, [reports]);
  const resolvedCount = useMemo(() => reports.filter((r) => r.status === 'resolved').length, [reports]);
  const activeOverridesCount = useMemo(() => Object.keys(overrides).length, [overrides]);

  const filteredReports = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return reports.filter((r) => {
      if (filterStatus !== 'all' && r.status !== filterStatus) return false;
      if (!term) return true;
      return (
        r.reporter_name.toLowerCase().includes(term) ||
        r.question_id.toLowerCase().includes(term) ||
        r.question_snippet.toLowerCase().includes(term) ||
        r.reason.toLowerCase().includes(term) ||
        (r.details || '').toLowerCase().includes(term)
      );
    });
  }, [reports, filterStatus, searchTerm]);

  const bankMatches = useMemo(() => {
    const term = bankSearch.trim().toLowerCase();
    if (term.length < 3) return [];
    return ALL_QUESTIONS.filter(
      (q) => q.id.toLowerCase().includes(term) || q.question.toLowerCase().includes(term)
    ).slice(0, 6);
  }, [bankSearch]);

  const openEditorForQuestion = (questionId: string, linkedReportId?: string | null) => {
    const baseQ = ALL_QUESTIONS.find((q) => q.id === questionId);
    if (!baseQ) {
      flashMsg(`Questão "${questionId}" foi relatada manualmente — use a barra de busca abaixo para achar a questão pelo trecho!`);
      return;
    }
    const existingOv = overrides[questionId];
    setEditingQuestionId(questionId);
    setEditingReportId(linkedReportId || null);
    setEditQText(existingOv?.question || baseQ.question);
    setEditQOptions(existingOv?.options && existingOv.options.length >= 2 ? [...existingOv.options] : [...baseQ.options]);
    setEditQCorrectIndex(typeof existingOv?.correctIndex === 'number' ? existingOv.correctIndex : baseQ.correctIndex);
    setEditQExplanation(existingOv?.explanation !== undefined ? existingOv.explanation : (baseQ.explanation || ''));
    setEditQDisabled(Boolean(existingOv?.disabled));
    sound.playClick();
  };

  const handleSaveOverride = async () => {
    if (!editingQuestionId) return;
    setSavingOverride(true);
    sound.playClick();
    try {
      const nextOv = await saveQuestionOverrideToCloud({
        questionId: editingQuestionId,
        question: editQText.trim(),
        options: editQOptions.map((o) => o.trim()),
        correctIndex: editQCorrectIndex,
        explanation: editQExplanation.trim(),
        disabled: editQDisabled,
        updatedBy: 'Comandante Gean',
        updatedAt: new Date().toISOString()
      });
      setOverrides(nextOv);
      if (editingReportId) {
        await updateQuestionReportStatus(editingReportId, 'resolved');
        setReports((prev) => {
          const next = prev.map((x) => (x.id === editingReportId ? { ...x, status: 'resolved' as const } : x));
          onOpenCountChange?.(next.filter((r) => r.status === 'open').length);
          return next;
        });
      }
      sound.playLevelUp();
      flashMsg(`✅ Questão ${editingQuestionId} corrigida na nuvem! Todos os alunos já recebem a versão atualizada.`);
      setEditingQuestionId(null);
      setEditingReportId(null);
    } finally {
      setSavingOverride(false);
    }
  };

  const handleStatusChange = async (id: string, status: 'open' | 'resolved' | 'dismissed') => {
    sound.playClick();
    await updateQuestionReportStatus(id, status);
    setReports((prev) => {
      const next = prev.map((x) => (x.id === id ? { ...x, status } : x));
      onOpenCountChange?.(next.filter((r) => r.status === 'open').length);
      return next;
    });
  };

  const handleDelete = async (id: string) => {
    sound.playClick();
    await deleteQuestionReport(id);
    setReports((prev) => {
      const next = prev.filter((x) => x.id !== id);
      onOpenCountChange?.(next.filter((r) => r.status === 'open').length);
      return next;
    });
    flashMsg('Aviso removido da caixa de entrada.');
  };

  const content = (
    <div style={{
      background: 'linear-gradient(180deg, #131620 0%, #090b10 100%)',
      borderRadius: asModal ? '22px' : '20px',
      border: '1.5px solid rgba(249, 115, 22, 0.55)',
      boxShadow: asModal ? '0 26px 70px rgba(0,0,0,0.92)' : '0 10px 30px rgba(0,0,0,0.55)',
      padding: asModal ? '1.35rem' : '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '100%',
      maxWidth: asModal ? '860px' : '100%',
      maxHeight: asModal ? '92vh' : 'none',
      overflowY: asModal ? 'auto' : 'visible',
      boxSizing: 'border-box'
    }}>
      {/* Cabeçalho da Caixa */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.09)', paddingBottom: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '13px',
            background: 'linear-gradient(135deg, rgba(249,115,22,0.28), rgba(234,88,12,0.12))',
            border: '1.5px solid rgba(251,146,60,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Inbox size={23} color="#fb923c" />
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#fdba74', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              CAIXA EXCLUSIVA DO COMANDANTE GEAN • SUPABASE AO VIVO
            </div>
            <h2 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 900, color: '#ffffff' }}>
              🚩 Caixa de Erros nas Questões ({reports.length})
            </h2>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              loadAll();
            }}
            style={{
              padding: '0.5rem 0.85rem',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <RefreshCw size={14} /> {loading ? 'Atualizando...' : 'Atualizar Caixa'}
          </button>
          {asModal && onClose && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                padding: '0.5rem',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.16)',
                color: '#ffffff',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* KPIs rápidos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.65rem' }}>
        <div style={{ padding: '0.75rem 0.9rem', borderRadius: '12px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.4)' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#fca5a5', textTransform: 'uppercase' }}>🔴 Pendentes p/ Revisar</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>{openCount}</div>
        </div>
        <div style={{ padding: '0.75rem 0.9rem', borderRadius: '12px', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#86efac', textTransform: 'uppercase' }}>✅ Resolvidos</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>{resolvedCount}</div>
        </div>
        <div style={{ padding: '0.75rem 0.9rem', borderRadius: '12px', background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.4)' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#7dd3fc', textTransform: 'uppercase' }}>✏️ Corrigidas na Nuvem</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>{activeOverridesCount}</div>
        </div>
      </div>

      {feedbackBanner && (
        <div style={{
          padding: '0.65rem 0.9rem',
          borderRadius: '10px',
          background: 'rgba(34,197,94,0.16)',
          border: '1px solid rgba(34,197,94,0.5)',
          color: '#86efac',
          fontSize: '0.8rem',
          fontWeight: 800
        }}>
          {feedbackBanner}
        </div>
      )}

      {/* Filtros + Busca na Caixa */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {([
            { id: 'all', label: `Todos (${reports.length})` },
            { id: 'open', label: `🔴 Pendentes (${openCount})` },
            { id: 'resolved', label: `✅ Resolvidos (${resolvedCount})` },
            { id: 'dismissed', label: 'Descartados' }
          ] as const).map((tab) => {
            const active = filterStatus === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  sound.playClick();
                  setFilterStatus(tab.id);
                }}
                style={{
                  padding: '0.42rem 0.78rem',
                  borderRadius: '9px',
                  border: active ? '1px solid #fb923c' : '1px solid rgba(255,255,255,0.12)',
                  background: active ? 'rgba(249,115,22,0.25)' : 'rgba(255,255,255,0.04)',
                  color: active ? '#ffedd5' : '#cbd5e1',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filtrar por aluno, motivo ou texto..."
          style={{
            minWidth: '210px',
            flex: '0 1 260px',
            padding: '0.48rem 0.75rem',
            borderRadius: '9px',
            background: '#07090e',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#ffffff',
            fontSize: '0.78rem'
          }}
        />
      </div>

      {/* EDITOR DE CORREÇÃO AO VIVO */}
      {editingQuestionId && (
        <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(15, 23, 42, 0.96)', border: '1.5px solid rgba(56, 189, 248, 0.7)', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#7dd3fc', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Edit3 size={16} /> Corrigindo Questão <code style={{ color: '#fde68a' }}>{editingQuestionId}</code>
            </div>
            <button
              type="button"
              onClick={() => {
                setEditingQuestionId(null);
                setEditingReportId(null);
              }}
              style={{ padding: '0.32rem 0.7rem', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#cbd5e1', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer' }}
            >
              Fechar Editor
            </button>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Enunciado:</label>
            <textarea
              rows={3}
              value={editQText}
              onChange={(e) => setEditQText(e.target.value)}
              style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '9px', background: '#07090e', border: '1px solid rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.8rem', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1' }}>Alternativas (clique na letra correta para marcar o gabarito):</label>
            {editQOptions.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isCorrect = editQCorrectIndex === idx;
              return (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setEditQCorrectIndex(idx);
                    }}
                    style={{
                      padding: '0.42rem 0.6rem',
                      borderRadius: '8px',
                      background: isCorrect ? 'rgba(34,197,94,0.28)' : 'rgba(255,255,255,0.06)',
                      border: isCorrect ? '1.5px solid #22c55e' : '1px solid rgba(255,255,255,0.14)',
                      color: isCorrect ? '#86efac' : '#94a3b8',
                      fontWeight: 900,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      minWidth: '58px'
                    }}
                  >
                    {isCorrect ? `✓ ${letter}` : letter}
                  </button>
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const next = [...editQOptions];
                      next[idx] = e.target.value;
                      setEditQOptions(next);
                    }}
                    style={{ flex: 1, padding: '0.48rem 0.65rem', borderRadius: '8px', background: '#07090e', border: isCorrect ? '1px solid rgba(34,197,94,0.55)' : '1px solid rgba(255,255,255,0.15)', color: '#ffffff', fontSize: '0.78rem' }}
                  />
                </div>
              );
            })}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Comentário / Explicação Oficial:</label>
            <textarea
              rows={2}
              value={editQExplanation}
              onChange={(e) => setEditQExplanation(e.target.value)}
              style={{ width: '100%', padding: '0.55rem 0.75rem', borderRadius: '9px', background: '#07090e', border: '1px solid rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.78rem', boxSizing: 'border-box' }}
            />
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.76rem', fontWeight: 800, color: editQDisabled ? '#fca5a5' : '#cbd5e1', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={editQDisabled}
              onChange={(e) => setEditQDisabled(e.target.checked)}
              style={{ accentColor: '#ef4444' }}
            />
            Anular / ocultar esta questão para todos os alunos
          </label>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              disabled={savingOverride}
              onClick={handleSaveOverride}
              style={{ padding: '0.62rem 1.1rem', borderRadius: '10px', background: 'linear-gradient(135deg, #22c55e, #15803d)', border: 'none', color: '#ffffff', fontSize: '0.8rem', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Save size={15} /> {savingOverride ? 'Salvando na nuvem...' : 'Salvar Correção na Nuvem (Aplica p/ Todos)'}
            </button>
            {overrides[editingQuestionId] && (
              <button
                type="button"
                onClick={async () => {
                  sound.playClick();
                  const nextOv = await removeQuestionOverrideFromCloud(editingQuestionId);
                  setOverrides(nextOv);
                  flashMsg(`Questão ${editingQuestionId} restaurada para o original.`);
                  setEditingQuestionId(null);
                  setEditingReportId(null);
                }}
                style={{ padding: '0.62rem 0.9rem', borderRadius: '10px', background: 'rgba(239,68,68,0.16)', border: '1px solid rgba(239,68,68,0.45)', color: '#fca5a5', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <RotateCcw size={14} /> Restaurar Original
              </button>
            )}
          </div>
        </div>
      )}

      {/* LISTA DOS AVISOS ENVIADOS PELOS ALUNOS */}
      {loading && reports.length === 0 ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.86rem' }}>
          Carregando avisos dos alunos no Supabase...
        </div>
      ) : filteredReports.length === 0 ? (
        <div style={{ padding: '2.2rem 1rem', textAlign: 'center', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(255,255,255,0.12)' }}>
          <CheckCircle2 size={38} color="#4ade80" style={{ marginBottom: '0.5rem' }} />
          <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>
            {reports.length === 0 ? 'Nenhum erro enviado pelos alunos ainda!' : 'Nenhum aviso encontrado nesse filtro.'}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.25rem' }}>
            Assim que qualquer aluno clicar na bolinha flutuante e reportar um problema em uma questão, ele aparece aqui na hora.
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {filteredReports.map((rep) => {
            const canDirectEdit = ALL_QUESTIONS.some((q) => q.id === rep.question_id);
            const hasOverride = Boolean(overrides[rep.question_id]);
            const formattedDate = rep.created_at
              ? new Date(rep.created_at).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })
              : '';
            return (
              <div
                key={rep.id}
                style={{
                  padding: '0.95rem 1.05rem',
                  borderRadius: '14px',
                  background: rep.status === 'open'
                    ? 'linear-gradient(135deg, rgba(249,115,22,0.11), rgba(10,12,18,0.96))'
                    : 'rgba(10,12,18,0.88)',
                  border: rep.status === 'open'
                    ? '1.5px solid rgba(249,115,22,0.52)'
                    : '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem'
                }}
              >
                {/* Linha superior: Aluno + Data + Status + Tipo */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.84rem', fontWeight: 900, color: '#ffffff' }}>
                      <User size={14} color="#e2c396" /> {rep.reporter_name}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.72rem', color: '#94a3b8' }}>
                      <Clock size={12} /> {formattedDate}
                    </span>
                    <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#ffedd5', padding: '0.14rem 0.5rem', borderRadius: '6px', background: 'rgba(249,115,22,0.28)', border: '1px solid rgba(251,146,60,0.45)' }}>
                      <Flag size={10} style={{ display: 'inline', marginRight: '0.25rem' }} />
                      {rep.reason}
                    </span>
                    <span style={{
                      fontSize: '0.67rem',
                      fontWeight: 900,
                      padding: '0.12rem 0.48rem',
                      borderRadius: '6px',
                      background: rep.status === 'open' ? 'rgba(239,68,68,0.22)' : rep.status === 'resolved' ? 'rgba(34,197,94,0.22)' : 'rgba(148,163,184,0.18)',
                      color: rep.status === 'open' ? '#fca5a5' : rep.status === 'resolved' ? '#86efac' : '#cbd5e1'
                    }}>
                      {rep.status === 'open' ? '🔴 PENDENTE' : rep.status === 'resolved' ? '✅ RESOLVIDO' : 'DESCARTADO'}
                    </span>
                    {hasOverride && (
                      <span style={{ fontSize: '0.67rem', fontWeight: 900, color: '#7dd3fc', background: 'rgba(56,189,248,0.2)', padding: '0.12rem 0.48rem', borderRadius: '6px' }}>
                        ✏️ CORRIGIDA NA NUVEM
                      </span>
                    )}
                  </div>
                  <code style={{ fontSize: '0.72rem', color: '#fde68a', background: 'rgba(201,162,107,0.14)', padding: '0.14rem 0.48rem', borderRadius: '6px', fontWeight: 800 }}>
                    {rep.question_id}
                  </code>
                </div>

                {/* Enunciado / Assunto */}
                <div style={{ fontSize: '0.8rem', color: '#e4e4e7', background: 'rgba(0,0,0,0.35)', padding: '0.55rem 0.75rem', borderRadius: '9px', borderLeft: '3px solid #c9a26b', lineHeight: 1.45 }}>
                  <strong style={{ color: '#e2c396', fontSize: '0.72rem', display: 'block', marginBottom: '0.15rem' }}>
                    QUESTÃO / ASSUNTO:
                  </strong>
                  {rep.question_snippet}
                </div>

                {/* Explicação digitada pelo aluno */}
                {rep.details && (
                  <div style={{ fontSize: '0.82rem', color: '#dbeafe', background: 'rgba(59,130,246,0.14)', padding: '0.6rem 0.78rem', borderRadius: '9px', border: '1px solid rgba(59,130,246,0.35)', lineHeight: 1.45 }}>
                    <strong style={{ color: '#93c5fd', fontSize: '0.72rem', display: 'block', marginBottom: '0.15rem' }}>
                      💬 O QUE O ALUNO ESCREVEU:
                    </strong>
                    "{rep.details}"
                  </div>
                )}

                {/* Botões de ação do Comandante */}
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', paddingTop: '0.15rem' }}>
                  {canDirectEdit && (
                    <button
                      type="button"
                      onClick={() => openEditorForQuestion(rep.question_id, rep.id)}
                      style={{ padding: '0.42rem 0.8rem', borderRadius: '8px', background: 'linear-gradient(135deg, #0284c7, #0369a1)', border: '1px solid #38bdf8', color: '#ffffff', fontSize: '0.74rem', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.32rem' }}
                    >
                      <Edit3 size={13} /> Corrigir Questão Agora
                    </button>
                  )}

                  {rep.status !== 'resolved' ? (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(rep.id, 'resolved')}
                      style={{ padding: '0.42rem 0.78rem', borderRadius: '8px', background: 'rgba(34,197,94,0.2)', border: '1px solid #22c55e', color: '#86efac', fontSize: '0.74rem', fontWeight: 900, cursor: 'pointer' }}
                    >
                      ✓ Marcar Resolvido
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(rep.id, 'open')}
                      style={{ padding: '0.42rem 0.75rem', borderRadius: '8px', background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.45)', color: '#fdba74', fontSize: '0.74rem', fontWeight: 800, cursor: 'pointer' }}
                    >
                      ↺ Reabrir
                    </button>
                  )}

                  <a
                    href={buildStudentReplyWhatsApp(rep.reporter_name, rep.question_id, rep.reason)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sound.playClick()}
                    style={{ padding: '0.42rem 0.78rem', borderRadius: '8px', background: 'rgba(37,211,102,0.18)', border: '1px solid rgba(37,211,102,0.45)', color: '#4ade80', fontSize: '0.74rem', fontWeight: 800, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <MessageCircle size={13} /> Responder Aluno
                  </a>

                  <button
                    type="button"
                    onClick={() => handleDelete(rep.id)}
                    title="Apagar aviso"
                    style={{ marginLeft: 'auto', padding: '0.42rem 0.65rem', borderRadius: '8px', background: 'rgba(239,68,68,0.14)', border: '1px solid rgba(239,68,68,0.4)', color: '#f87171', fontSize: '0.74rem', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}
                  >
                    <Trash2 size={13} /> Apagar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Busca direta no banco (caso o aluno tenha enviado um relato manual sem ID) */}
      <div style={{ padding: '0.85rem', borderRadius: '12px', background: 'rgba(201,162,107,0.07)', border: '1px solid rgba(201,162,107,0.32)' }}>
        <div style={{ fontSize: '0.74rem', fontWeight: 900, color: '#e2c396', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Search size={14} /> Procurar qualquer questão das 2.926 para editar agora (por ID ou trecho):
        </div>
        <input
          type="text"
          value={bankSearch}
          onChange={(e) => setBankSearch(e.target.value)}
          placeholder="Digite um trecho da questão que o aluno citou (mín. 3 letras)..."
          style={{ width: '100%', padding: '0.55rem 0.8rem', borderRadius: '9px', background: '#07090e', border: '1px solid rgba(255,255,255,0.15)', color: '#ffffff', fontSize: '0.8rem', boxSizing: 'border-box' }}
        />
        {bankMatches.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.5rem' }}>
            {bankMatches.map((mq) => (
              <div key={mq.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', padding: '0.48rem 0.7rem', borderRadius: '9px', background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.09)' }}>
                <div style={{ fontSize: '0.75rem', color: '#e4e4e7', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <code style={{ color: '#fde68a', marginRight: '0.45rem' }}>{mq.id}</code>
                  {mq.question.slice(0, 115)}...
                </div>
                <button
                  type="button"
                  onClick={() => openEditorForQuestion(mq.id, null)}
                  style={{ padding: '0.32rem 0.7rem', borderRadius: '7px', background: 'rgba(56,189,248,0.22)', border: '1px solid rgba(56,189,248,0.55)', color: '#7dd3fc', fontSize: '0.72rem', fontWeight: 900, cursor: 'pointer', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}
                >
                  <Edit3 size={12} /> Corrigir
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (!asModal) return content;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100030,
        background: 'rgba(4, 6, 10, 0.9)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '860px' }}>
        {content}
      </div>
    </div>
  );
};
