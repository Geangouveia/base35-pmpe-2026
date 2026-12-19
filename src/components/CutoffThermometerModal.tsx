import React, { useMemo, useState } from 'react';
import {
  X,
  Gauge,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Target,
  PenTool,
  Activity,
  Award,
  Sliders
} from 'lucide-react';
import type { PlayerStats } from '../types/game';
import { getSundaySimuladoHistory } from '../utils/sundaySimuladoManager';
import { sound } from '../utils/sound';

interface CutoffThermometerModalProps {
  userName: string;
  stats: PlayerStats;
  onClose: () => void;
  onOpenSundaySimulado?: () => void;
  onOpenRedacao?: () => void;
  onOpenTaf?: () => void;
}

/**
 * Lê a melhor/última nota da Redação PMPE salva localmente pelo aluno (0 a 40 pontos)
 */
function getLatestRedacaoScore(userName: string): number | null {
  try {
    const safe = userName.trim().toLowerCase().replace(/\s+/g, '_');
    const candidateKeys = [
      `base35_redacao_last_score_${safe}`,
      `pmpe_redacao_history_${safe}`,
      'pmpe_redacao_submissions'
    ];
    for (const k of candidateKeys) {
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'number' && parsed >= 0 && parsed <= 40) return parsed;
      if (Array.isArray(parsed) && parsed.length > 0) {
        const last = parsed[0];
        if (typeof last?.totalScore === 'number') return last.totalScore;
        if (typeof last?.score === 'number') return last.score;
      }
      if (parsed && typeof parsed.totalScore === 'number') return parsed.totalScore;
    }
  } catch {
    // fallback
  }
  return null;
}

export const CutoffThermometerModal: React.FC<CutoffThermometerModalProps> = ({
  userName,
  stats,
  onClose,
  onOpenSundaySimulado,
  onOpenRedacao,
  onOpenTaf
}) => {
  const sundayHistory = useMemo(() => getSundaySimuladoHistory(userName), [userName]);
  const detectedRedacao = useMemo(() => getLatestRedacaoScore(userName), [userName]);

  // Calcula desempenho base por bloco (prioriza Simulados de Domingo; se ainda não fez, estima pelas estatísticas reais de bloco!)
  const realBaseline = useMemo(() => {
    if (sundayHistory.length > 0) {
      const latest = sundayHistory[0];
      const b1 = latest.bloco1Correct ?? Math.round((latest.correctCount / 60) * 20);
      const b2 = latest.bloco2Correct ?? Math.round((latest.correctCount / 60) * 20);
      const b3 = latest.bloco3Correct ?? Math.max(0, latest.correctCount - b1 - b2);
      return {
        source: `Último Simulado de Domingo (Edição #${latest.editionNumber})`,
        bloco1: Math.min(20, Math.max(0, b1)),
        bloco2: Math.min(20, Math.max(0, b2)),
        bloco3: Math.min(20, Math.max(0, b3)),
        hasRealSimulado: true
      };
    }

    const overallRate = stats.totalAnswered > 0 ? stats.correctAnswers / stats.totalAnswered : 0.52;
    const b1Rate = stats.bloco1Stats && stats.bloco1Stats.answered >= 3
      ? stats.bloco1Stats.correct / stats.bloco1Stats.answered
      : overallRate;
    const b2Rate = stats.bloco2Stats && stats.bloco2Stats.answered >= 3
      ? stats.bloco2Stats.correct / stats.bloco2Stats.answered
      : overallRate;
    const b3Rate = stats.bloco3Stats && stats.bloco3Stats.answered >= 3
      ? stats.bloco3Stats.correct / stats.bloco3Stats.answered
      : overallRate;

    return {
      source: stats.totalAnswered > 0
        ? `Estimativa pelos seus ${stats.totalAnswered} exercícios resolvidos`
        : 'Simulação inicial (faça um Simulado de Domingo para calibração exata)',
      bloco1: Math.round(b1Rate * 20),
      bloco2: Math.round(b2Rate * 20),
      bloco3: Math.round(b3Rate * 20),
      hasRealSimulado: false
    };
  }, [sundayHistory, stats]);

  // Sliders interativos ("E se eu subir X questões em cada bloco?")
  const [simB1, setSimB1] = useState<number>(realBaseline.bloco1);
  const [simB2, setSimB2] = useState<number>(realBaseline.bloco2);
  const [simB3, setSimB3] = useState<number>(realBaseline.bloco3);
  const [simRedacao, setSimRedacao] = useState<number>(detectedRedacao ?? 28);
  const [tafApto, setTafApto] = useState<boolean>(true);

  const objetivaTotal = simB1 + simB2 + simB3; // 0 a 60
  const notaFinal = objetivaTotal + simRedacao; // 0 a 100

  // Regras eliminatórias reais do edital PMPE / Instituto AOCP
  const b1Eliminado = simB1 < 6; // mínimo 30% de 20 = 6 acertos
  const b2Eliminado = simB2 < 6;
  const b3Eliminado = simB3 < 6;
  const objetivaEliminada = objetivaTotal < 18 || b1Eliminado || b2Eliminado || b3Eliminado;
  const redacaoEliminada = simRedacao < 20; // mínimo 50% (20 de 40 pts)

  // Faixas históricas PMPE (Soldado - Ampla Concorrência / Projeção 2026)
  const CORTE_RESERVA = 64;
  const CORTE_VAGAS = 74;

  let statusLabel = 'ABAIXO DO CORTE';
  let statusColor = '#ef4444';
  let statusDesc = `Faltam +${Math.max(1, CORTE_RESERVA - notaFinal)} pontos para entrar no Cadastro Reserva e +${Math.max(1, CORTE_VAGAS - notaFinal)} pontos para as Vagas Imediatas.`;

  if (!tafApto) {
    statusLabel = 'ELIMINADO NO TAF';
    statusColor = '#ef4444';
    statusDesc = 'Mesmo com nota alta na prova, o TAF é eliminatório na PMPE. Treine barra, abdominal, salto e corrida 2.400m!';
  } else if (objetivaEliminada) {
    const blocosReprovados: string[] = [];
    if (b1Eliminado) blocosReprovados.push(`Bloco I (${simB1}/20)`);
    if (b2Eliminado) blocosReprovados.push(`Bloco II (${simB2}/20)`);
    if (b3Eliminado) blocosReprovados.push(`Bloco III (${simB3}/20)`);
    statusLabel = 'ELIMINADO POR REGRA DE BLOCO (AOCP)';
    statusColor = '#ef4444';
    statusDesc = `Regra mortal da AOCP: é obrigatório acertar no mínimo 30% (6/20) em CADA bloco. Reprovou em: ${blocosReprovados.join(', ')}.`;
  } else if (redacaoEliminada) {
    statusLabel = 'ELIMINADO NA REDAÇÃO (< 20 PTS)';
    statusColor = '#ef4444';
    statusDesc = `A Redação PMPE vale 40 pontos e exige mínimo de 20 pontos (50%). Faltam +${20 - simRedacao} pts na dissertação.`;
  } else if (notaFinal >= CORTE_VAGAS) {
    statusLabel = 'DENTRO DAS VAGAS IMEDIATAS PMPE';
    statusColor = '#22c55e';
    statusDesc = `Excelente! Com ${notaFinal}/100 pts (Objetiva ${objetivaTotal}/60 + Redação ${simRedacao}/40) e TAF Apto, você está na zona de nomeação direta!`;
  } else if (notaFinal >= CORTE_RESERVA) {
    statusLabel = 'ZONA DE CADASTRO RESERVA (CLASSIFICADO)';
    statusColor = '#f59e0b';
    statusDesc = `Você passou do corte mínimo! Faltam apenas +${CORTE_VAGAS - notaFinal} pontos para garantir as Vagas Imediatas com folga.`;
  }

  const thermometerPct = Math.min(100, Math.max(0, notaFinal));

  // Diagnóstico cirúrgico do bloco mais fraco
  const weakestBlock = [
    { name: 'Bloco I (Português & História PE)', score: simB1, target: 15 },
    { name: 'Bloco II (RLM & Informática)', score: simB2, target: 14 },
    { name: 'Bloco III (Constitucional, DH & Leis)', score: simB3, target: 16 }
  ].sort((a, b) => a.score - b.score)[0];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99998,
        background: 'rgba(4, 6, 10, 0.92)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        overflowY: 'auto'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '860px',
          maxHeight: '94vh',
          overflowY: 'auto',
          borderRadius: '20px',
          background: 'linear-gradient(180deg, #111318 0%, #090a0d 100%)',
          border: `1.5px solid ${statusColor}66`,
          boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
          padding: '1.35rem'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: `${statusColor}20`,
              border: `1.5px solid ${statusColor}66`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Gauge size={26} color={statusColor} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                PROJEÇÃO OFICIAL EDITAL PMPE / INSTITUTO AOCP
              </div>
              <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>
                Termômetro de Nota de Corte • {userName}
              </h2>
              <div style={{ fontSize: '0.78rem', color: '#a1a1aa', marginTop: '0.15rem' }}>
                Base de cálculo: <strong style={{ color: '#e4e4e7' }}>{realBaseline.source}</strong>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#e4e4e7',
              borderRadius: '10px',
              padding: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Painel de Veredito Principal + Termômetro Visual */}
        <div
          style={{
            padding: '1.15rem',
            borderRadius: '16px',
            background: `linear-gradient(135deg, ${statusColor}18 0%, rgba(15,17,23,0.95) 100%)`,
            border: `1.5px solid ${statusColor}66`,
            marginBottom: '1.1rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.8rem' }}>
            <div>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.28rem 0.7rem',
                borderRadius: '999px',
                fontSize: '0.74rem',
                fontWeight: 900,
                background: `${statusColor}26`,
                color: statusColor,
                border: `1px solid ${statusColor}77`
              }}>
                {statusColor === '#22c55e' ? <ShieldCheck size={14} /> : <AlertTriangle size={14} />}
                {statusLabel}
              </span>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.88rem', color: '#e4e4e7', lineHeight: 1.45 }}>
                {statusDesc}
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#a1a1aa', textTransform: 'uppercase' }}>
                Nota Projetada
              </div>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: statusColor, lineHeight: 1 }}>
                {notaFinal}<span style={{ fontSize: '1rem', color: '#a1a1aa' }}>/100</span>
              </div>
              <div style={{ fontSize: '0.74rem', color: '#cbd5e1', marginTop: '0.2rem' }}>
                Obj {objetivaTotal}/60 + Red {simRedacao}/40
              </div>
            </div>
          </div>

          {/* Barra do Termômetro com Marcadores 64 (Reserva) e 74 (Vagas) */}
          <div style={{ position: 'relative', marginTop: '1rem', paddingTop: '1.4rem', paddingBottom: '0.4rem' }}>
            <div style={{
              position: 'absolute',
              left: `${CORTE_RESERVA}%`,
              top: 0,
              transform: 'translateX(-50%)',
              fontSize: '0.67rem',
              fontWeight: 900,
              color: '#fbbf24',
              whiteSpace: 'nowrap'
            }}>
              Reserva ({CORTE_RESERVA})
            </div>
            <div style={{
              position: 'absolute',
              left: `${CORTE_VAGAS}%`,
              top: 0,
              transform: 'translateX(-50%)',
              fontSize: '0.67rem',
              fontWeight: 900,
              color: '#4ade80',
              whiteSpace: 'nowrap'
            }}>
              Vagas ({CORTE_VAGAS}+)
            </div>

            <div style={{
              height: '18px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.08)',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid rgba(255,255,255,0.12)'
            }}>
              <div style={{
                width: `${thermometerPct}%`,
                height: '100%',
                borderRadius: '999px',
                background: statusColor === '#22c55e'
                  ? 'linear-gradient(90deg, #f59e0b, #22c55e)'
                  : statusColor === '#f59e0b'
                    ? 'linear-gradient(90deg, #ef4444, #f59e0b)'
                    : 'linear-gradient(90deg, #991b1b, #ef4444)',
                transition: 'width 0.25s ease'
              }} />
              <div style={{ position: 'absolute', left: `${CORTE_RESERVA}%`, top: 0, bottom: 0, width: '2px', background: '#fbbf24' }} />
              <div style={{ position: 'absolute', left: `${CORTE_VAGAS}%`, top: 0, bottom: 0, width: '2px', background: '#4ade80' }} />
            </div>
          </div>
        </div>

        {/* Simulador Interativo por Bloco + Redação + TAF */}
        <div style={{
          padding: '1.1rem',
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.09)',
          marginBottom: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', fontWeight: 900, color: '#e2c396' }}>
              <Sliders size={16} /> Simulador "E se eu evoluir?" (Arraste para testar cenários)
            </div>
            <button
              onClick={() => {
                sound.playClick();
                setSimB1(realBaseline.bloco1);
                setSimB2(realBaseline.bloco2);
                setSimB3(realBaseline.bloco3);
                setSimRedacao(detectedRedacao ?? 28);
                setTafApto(true);
              }}
              style={{
                padding: '0.3rem 0.65rem',
                borderRadius: '8px',
                background: 'rgba(201,162,107,0.14)',
                border: '1px solid rgba(201,162,107,0.4)',
                color: '#e2c396',
                fontSize: '0.73rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Voltar aos meus números reais
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
            {[
              { label: 'Bloco I • Português & Hist. PE', val: simB1, set: setSimB1, max: 20, minPass: 6, elim: b1Eliminado },
              { label: 'Bloco II • RLM & Informática', val: simB2, set: setSimB2, max: 20, minPass: 6, elim: b2Eliminado },
              { label: 'Bloco III • Constitucional, DH & Leis', val: simB3, set: setSimB3, max: 20, minPass: 6, elim: b3Eliminado },
              { label: 'Redação Dissertativa PMPE', val: simRedacao, set: setSimRedacao, max: 40, minPass: 20, elim: redacaoEliminada }
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  padding: '0.8rem',
                  borderRadius: '12px',
                  background: 'rgba(10,12,18,0.85)',
                  border: row.elim ? '1px solid rgba(239,68,68,0.6)' : '1px solid rgba(255,255,255,0.08)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#e4e4e7' }}>{row.label}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 900, color: row.elim ? '#f87171' : '#e2c396' }}>
                    {row.val}/{row.max}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={row.max}
                  value={row.val}
                  onChange={(e) => row.set(Number(e.target.value))}
                  style={{ width: '100%', accentColor: row.elim ? '#ef4444' : '#c9a26b', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: row.elim ? '#fca5a5' : '#94a3b8', marginTop: '0.2rem' }}>
                  <span>Mín. Edital: {row.minPass}/{row.max}</span>
                  <span>{row.elim ? '❌ ELIMINADO' : `✅ ${Math.round((row.val / row.max) * 100)}%`}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Toggle TAF + Recomendação Cirúrgica */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginTop: '0.9rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', fontWeight: 800, color: '#e4e4e7', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={tafApto}
                onChange={(e) => setTafApto(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: '#22c55e' }}
              />
              <Activity size={16} color={tafApto ? '#4ade80' : '#f87171'} />
              Status no TAF PMPE: <strong style={{ color: tafApto ? '#4ade80' : '#f87171' }}>{tafApto ? 'APTO' : 'INAPTO (ELIMINADO)'}</strong>
            </label>

            <div style={{ fontSize: '0.78rem', color: '#fbbf24', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <TrendingUp size={15} />
              Prioridade imediata: subir {weakestBlock.name} (meta {weakestBlock.target}/20)
            </div>
          </div>
        </div>

        {/* Botões de Ação Direta */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'flex-end' }}>
          {onOpenSundaySimulado && (
            <button
              onClick={() => {
                sound.playClick();
                onClose();
                onOpenSundaySimulado();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.65rem 1rem',
                borderRadius: '10px',
                background: 'rgba(201,162,107,0.18)',
                border: '1px solid rgba(201,162,107,0.5)',
                color: '#e2c396',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <Target size={16} /> Fazer Simulado de Domingo
            </button>
          )}
          {onOpenRedacao && (
            <button
              onClick={() => {
                sound.playClick();
                onClose();
                onOpenRedacao();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.65rem 1rem',
                borderRadius: '10px',
                background: 'rgba(56,189,248,0.14)',
                border: '1px solid rgba(56,189,248,0.45)',
                color: '#7dd3fc',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <PenTool size={16} /> Corrigir Redação (0–40 pts)
            </button>
          )}
          {onOpenTaf && (
            <button
              onClick={() => {
                sound.playClick();
                onClose();
                onOpenTaf();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.65rem 1rem',
                borderRadius: '10px',
                background: 'rgba(34,197,94,0.14)',
                border: '1px solid rgba(34,197,94,0.45)',
                color: '#86efac',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <Award size={16} /> Simular TAF
            </button>
          )}
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.65rem 1.1rem',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
              border: 'none',
              color: '#090a0d',
              fontWeight: 900,
              fontSize: '0.82rem',
              cursor: 'pointer'
            }}
          >
            <CheckCircle2 size={16} /> Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
