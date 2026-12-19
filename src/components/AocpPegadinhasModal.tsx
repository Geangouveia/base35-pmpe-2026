import React, { useState, useMemo } from 'react';
import {
  AlertTriangle,
  Search,
  Eye,
  ShieldAlert,
  Sparkles,
  BookOpen,
  Volume2,
  VolumeX,
  X,
  CheckCircle2,
  ChevronRight,
  Filter,
  Zap,
  XCircle,
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import { PEGADINHAS_AOCP_DATABASE, type PegadinhaItem } from '../data/pegadinhasData';
import { LEI_SECA_TRAPS, type LeiSecaTrapCard } from '../data/leiSecaTrapsData';
import { sound } from '../utils/sound';
import { speakQuestion, stopSpeaking } from '../utils/speechNarrator';
import { speakIronicMotivation, speakStreakPraise } from '../utils/ironicVoice';

interface AocpPegadinhasModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTrapAnswered?: (isCorrect: boolean, xpEarned: number) => void;
}

export const AocpPegadinhasModal: React.FC<AocpPegadinhasModalProps> = ({
  isOpen,
  onClose,
  onTrapAnswered
}) => {
  const [modalMode, setModalMode] = useState<'blitz' | 'catalog'>('blitz');
  const [selectedMateria, setSelectedMateria] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);

  // Estado do Bate-Pronto Lei Seca (Certo ou Errado Rápido)
  const [blitzOrder, setBlitzOrder] = useState<LeiSecaTrapCard[]>(() =>
    [...LEI_SECA_TRAPS].sort(() => Math.random() - 0.5)
  );
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzChoice, setBlitzChoice] = useState<boolean | null>(null);
  const [blitzHits, setBlitzHits] = useState(0);
  const [blitzTotal, setBlitzTotal] = useState(0);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [blitzErrStreak, setBlitzErrStreak] = useState(0);

  const currentTrap = useMemo(() => blitzOrder[blitzIdx] || LEI_SECA_TRAPS[0], [blitzOrder, blitzIdx]);

  const handleBlitzAnswer = (answeredTrue: boolean) => {
    if (blitzChoice !== null || !currentTrap) return;
    setBlitzChoice(answeredTrue);
    const isCorrect = answeredTrue === currentTrap.isTrue;
    setBlitzTotal((t) => t + 1);
    if (isCorrect) {
      sound.playSuccess();
      const nextStreak = blitzStreak + 1;
      setBlitzHits((h) => h + 1);
      setBlitzStreak(nextStreak);
      setBlitzErrStreak(0);
      if (nextStreak === 5 || nextStreak === 10 || nextStreak === 15) {
        speakStreakPraise({ consecutiveHits: nextStreak });
      }
      onTrapAnswered?.(true, 20);
    } else {
      sound.playError();
      const nextErr = blitzErrStreak + 1;
      setBlitzStreak(0);
      setBlitzErrStreak(nextErr);
      speakIronicMotivation({ consecutiveErrors: nextErr, subjectName: currentTrap.materia });
      onTrapAnswered?.(false, 0);
    }
  };

  const handleNextTrap = () => {
    sound.playClick();
    setBlitzChoice(null);
    if (blitzIdx + 1 >= blitzOrder.length) {
      setBlitzOrder([...LEI_SECA_TRAPS].sort(() => Math.random() - 0.5));
      setBlitzIdx(0);
    } else {
      setBlitzIdx((i) => i + 1);
    }
  };

  const handleRestartBlitz = () => {
    sound.playClick();
    setBlitzOrder([...LEI_SECA_TRAPS].sort(() => Math.random() - 0.5));
    setBlitzIdx(0);
    setBlitzChoice(null);
    setBlitzHits(0);
    setBlitzTotal(0);
    setBlitzStreak(0);
    setBlitzErrStreak(0);
  };

  const renderHighlightedStatement = (trap: LeiSecaTrapCard, revealed: boolean) => {
    if (!revealed || !trap.highlightSnippet) return trap.statement;
    const idx = trap.statement.toLowerCase().indexOf(trap.highlightSnippet.toLowerCase());
    if (idx === -1) return trap.statement;
    const before = trap.statement.slice(0, idx);
    const match = trap.statement.slice(idx, idx + trap.highlightSnippet.length);
    const after = trap.statement.slice(idx + trap.highlightSnippet.length);
    return (
      <>
        {before}
        <mark
          style={{
            background: trap.isTrue ? 'rgba(34, 197, 94, 0.28)' : 'rgba(239, 68, 68, 0.35)',
            color: trap.isTrue ? '#86efac' : '#fecaca',
            border: trap.isTrue ? '1px solid #22c55e' : '1px solid #ef4444',
            padding: '0.08rem 0.32rem',
            borderRadius: '6px',
            fontWeight: 900,
            textDecoration: trap.isTrue ? 'none' : 'line-through'
          }}
        >
          {match}
        </mark>
        {after}
      </>
    );
  };

  if (!isOpen) return null;

  const materias = [
    { id: 'all', label: 'Todas as Matérias' },
    { id: 'Direito Constitucional', label: '⚖️ Constitucional' },
    { id: 'Raciocínio Lógico (RLM)', label: '🧠 RLM' },
    { id: 'Língua Portuguesa', label: '📖 Português' },
    { id: 'História de Pernambuco', label: '🦁 História de PE' },
    { id: 'Legislação Extravagante', label: '🚨 Leis Extravagantes' },
    { id: 'Legislação PMPE', label: '🛡️ Estatuto PMPE' },
    { id: 'Informática', label: '💻 Informática' },
    { id: 'Direitos Humanos', label: '🕊️ Direitos Humanos' }
  ];

  const filteredItems = PEGADINHAS_AOCP_DATABASE.filter((item) => {
    const matchMateria = selectedMateria === 'all' || item.materia === selectedMateria;
    const matchSearch =
      searchTerm === '' ||
      item.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.enunciadoFalsoOuCapcioso.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.antidotoTatico.toLowerCase().includes(searchTerm.toLowerCase());

    return matchMateria && matchSearch;
  });

  const toggleReveal = (id: string) => {
    sound.playGunshot38();
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAudio = (item: PegadinhaItem) => {
    if (activeSpeechId === item.id) {
      stopSpeaking();
      setActiveSpeechId(null);
    } else {
      stopSpeaking();
      setActiveSpeechId(item.id);
      const text = `Atenção guerreiro. Armadilha da Banca: ${item.titulo}. Enunciado falso da prova: ${item.enunciadoFalsoOuCapcioso}. Onde a banca tentou te derrubar: ${item.ondeABancaTentouDerrubar}. Antídoto tático: ${item.antidotoTatico}`;
      speakQuestion(text, [], {
        onStart: () => setActiveSpeechId(item.id),
        onEnd: () => setActiveSpeechId(null),
        onError: () => setActiveSpeechId(null)
      });
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(4, 7, 14, 0.96)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        animation: 'fadeIn 0.25s ease'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1050px',
          maxHeight: '94vh',
          background: 'linear-gradient(180deg, #111216 0%, #08080a 100%)',
          border: '2px solid rgba(239, 68, 68, 0.45)',
          borderRadius: '20px',
          boxShadow: '0 0 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(239, 68, 68, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* CABEÇALHO */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            background: 'linear-gradient(90deg, rgba(185, 28, 28, 0.35) 0%, rgba(12, 13, 16, 0.98) 100%)',
            borderBottom: '1px solid rgba(239, 68, 68, 0.35)',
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
                background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(239, 68, 68, 0.5)',
                color: '#ffffff'
              }}
            >
              <ShieldAlert size={24} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                  LABORATÓRIO DE PEGADINHAS DA AOCP (CASCAS DE BANANA)
                </h2>
                <span
                  style={{
                    background: 'rgba(239, 68, 68, 0.25)',
                    border: '1px solid #ef4444',
                    color: '#fca5a5',
                    padding: '0.15rem 0.55rem',
                    borderRadius: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 900
                  }}
                >
                  BLINDAGEM COGNITIVA
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                Aprenda a detectar onde o examinador do Instituto AOCP esconde as armadilhas para derrubar os candidatos desatentos.
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              sound.playClick();
              onClose();
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* SELETOR DE MODO: BATE-PRONTO CERTO/ERRADO VS CATÁLOGO */}
        <div
          style={{
            padding: '0.7rem 1.5rem',
            background: 'rgba(12, 13, 18, 0.98)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.6rem'
          }}
        >
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                sound.playClick();
                setModalMode('blitz');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.95rem',
                borderRadius: '10px',
                background: modalMode === 'blitz' ? 'linear-gradient(135deg, #dc2626, #991b1b)' : 'rgba(255,255,255,0.05)',
                border: modalMode === 'blitz' ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.12)',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              <Zap size={15} /> Bate-Pronto Lei Seca (Certo ou Errado • {LEI_SECA_TRAPS.length} Cards)
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setModalMode('catalog');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.95rem',
                borderRadius: '10px',
                background: modalMode === 'catalog' ? 'linear-gradient(135deg, #c9a26b, #8f6b3a)' : 'rgba(255,255,255,0.05)',
                border: modalMode === 'catalog' ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
                color: modalMode === 'catalog' ? '#090a0d' : '#e4e4e7',
                fontWeight: 900,
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              <BookOpen size={15} /> Catálogo Completo de Armadilhas ({PEGADINHAS_AOCP_DATABASE.length})
            </button>
          </div>

          {modalMode === 'blitz' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.78rem', fontWeight: 800 }}>
              <span style={{ color: '#4ade80' }}>Acertos: {blitzHits}/{blitzTotal}</span>
              <span style={{ color: '#fbbf24' }}>🔥 Combo: {blitzStreak}x</span>
              <button
                onClick={handleRestartBlitz}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  padding: '0.3rem 0.55rem',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#cbd5e1',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                <RotateCcw size={13} /> Embaralhar
              </button>
            </div>
          )}
        </div>

        {modalMode === 'blitz' && currentTrap ? (
          <div style={{ flex: 1, overflowY: 'auto', padding: '1.35rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              style={{
                padding: '1.35rem',
                borderRadius: '16px',
                background: 'linear-gradient(145deg, rgba(20, 22, 29, 0.98), rgba(10, 11, 16, 0.98))',
                border: blitzChoice === null
                  ? '1.5px solid rgba(201, 162, 107, 0.45)'
                  : blitzChoice === currentTrap.isTrue
                    ? '1.5px solid rgba(34, 197, 94, 0.7)'
                    : '1.5px solid rgba(239, 68, 68, 0.75)',
                boxShadow: '0 12px 34px rgba(0,0,0,0.6)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span style={{
                    padding: '0.22rem 0.6rem',
                    borderRadius: '6px',
                    background: 'rgba(201,162,107,0.18)',
                    border: '1px solid rgba(201,162,107,0.45)',
                    color: '#e2c396',
                    fontSize: '0.72rem',
                    fontWeight: 900
                  }}>
                    {currentTrap.materia}
                  </span>
                  <span style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>
                    {currentTrap.artigoRef}
                  </span>
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#a1a1aa' }}>
                  CARD {blitzIdx + 1} DE {blitzOrder.length}
                </span>
              </div>

              <p style={{
                fontSize: '1.08rem',
                lineHeight: 1.65,
                color: '#ffffff',
                fontWeight: 600,
                margin: '0 0 1.25rem'
              }}>
                "{renderHighlightedStatement(currentTrap, blitzChoice !== null)}"
              </p>

              {blitzChoice === null ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                  <button
                    onClick={() => handleBlitzAnswer(true)}
                    style={{
                      padding: '0.95rem',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, rgba(22,163,74,0.22), rgba(21,128,61,0.15))',
                      border: '1.5px solid rgba(34,197,94,0.55)',
                      color: '#86efac',
                      fontWeight: 900,
                      fontSize: '1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <CheckCircle2 size={20} /> CERTO (LEI FIEL)
                  </button>
                  <button
                    onClick={() => handleBlitzAnswer(false)}
                    style={{
                      padding: '0.95rem',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, rgba(220,38,38,0.25), rgba(153,27,27,0.15))',
                      border: '1.5px solid rgba(239,68,68,0.6)',
                      color: '#fca5a5',
                      fontWeight: 900,
                      fontSize: '1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <XCircle size={20} /> ERRADO (PEGADINHA!)
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <div style={{
                    padding: '0.85rem 1rem',
                    borderRadius: '12px',
                    background: blitzChoice === currentTrap.isTrue ? 'rgba(22, 101, 52, 0.28)' : 'rgba(153, 27, 27, 0.28)',
                    border: blitzChoice === currentTrap.isTrue ? '1px solid #22c55e' : '1px solid #ef4444',
                    color: '#ffffff'
                  }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 900, marginBottom: '0.35rem', color: blitzChoice === currentTrap.isTrue ? '#86efac' : '#fca5a5' }}>
                      {blitzChoice === currentTrap.isTrue
                        ? `🎯 NA MOSCA! (+20 XP) — A afirmação está ${currentTrap.isTrue ? 'CERTA' : 'ERRADA (ADULTERADA)'}!`
                        : `🚨 CAIU NA PEGADINHA! A afirmação estava ${currentTrap.isTrue ? 'CERTA' : 'ERRADA'}!`}
                    </div>
                    {!currentTrap.isTrue && (
                      <div style={{ fontSize: '0.83rem', color: '#86efac', fontWeight: 800, marginBottom: '0.35rem' }}>
                        ✅ Redação verdadeira da lei: "{currentTrap.correctText}"
                      </div>
                    )}
                    <div style={{ fontSize: '0.82rem', color: '#e4e4e7', lineHeight: 1.5 }}>
                      {currentTrap.explanation}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      onClick={handleNextTrap}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.75rem 1.35rem',
                        borderRadius: '11px',
                        background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                        border: 'none',
                        color: '#090a0d',
                        fontWeight: 900,
                        fontSize: '0.88rem',
                        cursor: 'pointer'
                      }}
                    >
                      <span>Próxima Pegadinha de Lei Seca</span>
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
        <>
        {/* BARRA DE FILTROS & BUSCA */}
        <div
          style={{
            padding: '0.85rem 1.5rem',
            background: 'rgba(6, 10, 20, 0.95)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '220px', position: 'relative' }}>
              <input
                type="text"
                placeholder="Pesquisar por assunto ou palavra-chave (Ex: Mandado, MANÉ, Crase, Frei Caneca)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.45rem 2.2rem 0.45rem 0.8rem',
                  borderRadius: '8px',
                  background: '#07090e',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  color: '#ffffff',
                  fontSize: '0.85rem',
                  outline: 'none'
                }}
              />
              <Search
                size={16}
                color="#f87171"
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }}
              />
            </div>

            <div style={{ fontSize: '0.8rem', color: '#e2c396', fontWeight: 800 }}>
              {filteredItems.length} {filteredItems.length === 1 ? 'armadilha cadastrada' : 'armadilhas cadastradas'}
            </div>
          </div>

          {/* Pílulas de Matéria */}
          <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.2rem' }}>
            {materias.map((m) => {
              const isSelected = selectedMateria === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedMateria(m.id);
                  }}
                  style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '16px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    background: isSelected ? '#ef4444' : 'rgba(255,255,255,0.06)',
                    border: isSelected ? '1px solid #ffffff' : '1px solid rgba(255,255,255,0.12)',
                    color: isSelected ? '#ffffff' : '#cbd5e1',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* LISTA DE PEGADINHAS */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          {filteredItems.map((item) => {
            const isRevealed = !!revealedIds[item.id];
            const isSpeaking = activeSpeechId === item.id;

            return (
              <div
                key={item.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: isRevealed ? '1.5px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '14px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  boxShadow: isRevealed ? '0 0 25px rgba(239, 68, 68, 0.15)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                {/* Cabeçalho do Card */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 900,
                        padding: '0.15rem 0.5rem',
                        borderRadius: '4px',
                        background: 'rgba(239, 68, 68, 0.2)',
                        color: '#fca5a5',
                        border: '1px solid rgba(239, 68, 68, 0.4)'
                      }}
                    >
                      {item.materia}
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 900, color: '#ffffff' }}>
                      {item.titulo}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <button
                      onClick={() => handleToggleAudio(item)}
                      style={{
                        background: isSpeaking ? 'rgba(239, 68, 68, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                        border: isSpeaking ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.15)',
                        color: isSpeaking ? '#fca5a5' : '#e2e8f0',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        cursor: 'pointer'
                      }}
                    >
                      {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
                      <span>{isSpeaking ? 'Parar Áudio' : 'Ouvir Exame'}</span>
                    </button>
                  </div>
                </div>

                {/* Enunciado Capcioso */}
                <div
                  style={{
                    background: 'rgba(10, 15, 26, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    padding: '0.85rem 1rem',
                    fontSize: '0.94rem',
                    lineHeight: 1.55,
                    color: '#f8fafc'
                  }}
                >
                  <strong style={{ color: '#e2c396' }}>Como a prova formula: </strong>
                  {item.enunciadoFalsoOuCapcioso}
                </div>

                {/* BOTÃO PARA REVELAR ONDE ESTÁ A CASCA DE BANANA */}
                {!isRevealed ? (
                  <button
                    onClick={() => toggleReveal(item.id)}
                    style={{
                      alignSelf: 'flex-start',
                      padding: '0.55rem 1.15rem',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.82rem',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      boxShadow: '0 0 12px rgba(220, 38, 38, 0.35)'
                    }}
                  >
                    <Eye size={16} />
                    <span>Revelar a Armadilha da Banca</span>
                  </button>
                ) : (
                  /* ÁREA REVELADA COM TRECHO E ANTÍDOTO */
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      background: 'rgba(239, 68, 68, 0.06)',
                      border: '1.5px solid rgba(239, 68, 68, 0.4)',
                      borderRadius: '12px',
                      padding: '1rem',
                      animation: 'fadeIn 0.2s ease-out'
                    }}
                  >
                    {/* Trecho Traiçoeiro */}
                    <div>
                      <span style={{ fontSize: '0.72rem', color: '#fca5a5', textTransform: 'uppercase', fontWeight: 900 }}>
                        🚨 Trecho Traiçoeiro da Alternativa:
                      </span>
                      <div
                        style={{
                          fontSize: '0.92rem',
                          fontWeight: 800,
                          color: '#fca5a5',
                          background: 'rgba(0, 0, 0, 0.45)',
                          padding: '0.45rem 0.75rem',
                          borderRadius: '6px',
                          marginTop: '0.25rem',
                          borderLeft: '4px solid #ef4444'
                        }}
                      >
                        "{item.trechoArmadilha}"
                      </div>
                    </div>

                    {/* Análise da Pegadinha */}
                    <div style={{ fontSize: '0.86rem', color: '#e2e8f0', lineHeight: 1.5 }}>
                      <strong style={{ color: '#e2c396' }}>Onde a Banca Tentou te Derrubar: </strong>
                      {item.ondeABancaTentouDerrubar}
                    </div>

                    {/* Antídoto Tático */}
                    <div
                      style={{
                        background: 'rgba(34, 197, 94, 0.1)',
                        border: '1px solid rgba(34, 197, 94, 0.35)',
                        borderRadius: '8px',
                        padding: '0.65rem 0.85rem',
                        fontSize: '0.84rem',
                        color: '#86efac',
                        lineHeight: 1.5
                      }}
                    >
                      <strong style={{ color: '#4ade80' }}>🛡️ Antídoto Tático da PMPE: </strong>
                      {item.antidotoTatico}
                    </div>

                    <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                      Fundamentação: <strong>{item.artigoOuRegra}</strong> • Foco: <em>{item.bancaFoco}</em>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </>
        )}

        {/* RODAPÉ */}
        <div
          style={{
            padding: '1rem 1.5rem',
            background: 'rgba(12, 13, 16, 0.97)',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            A banca AOCP não cria novas leis; ela apenas manipula as palavras para pegar quem lê na pressa!
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              sound.playClick();
              onClose();
            }}
            style={{
              padding: '0.65rem 1.5rem',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.88rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Blindado contra a Banca!
          </button>
        </div>
      </div>
    </div>
  );
};
