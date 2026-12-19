import React, { useEffect, useRef, useState } from 'react';
import { Timer, Play, Pause, RotateCcw, Volume2, ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { sound } from '../utils/sound';

interface MilitaryPomodoroWidgetProps {
  onFocusCycleComplete?: (minutesFocused: number) => void;
}

type PresetKey = '25_5' | '50_10' | '15_3';

const PRESETS: Record<PresetKey, { label: string; focusMin: number; breakMin: number }> = {
  '25_5': { label: '25/5 Tático', focusMin: 25, breakMin: 5 },
  '50_10': { label: '50/10 Quartel', focusMin: 50, breakMin: 10 },
  '15_3': { label: '15/3 Relâmpago', focusMin: 15, breakMin: 3 }
};

/**
 * Sintetiza um Toque de Corneta Militar autêntico via Web Audio API (sem arquivo externo!)
 */
function playMilitaryBugleCall(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    // Notas clássicas de alvorada / atenção militar (C5 - E5 - G5 - C6 - G5 - C6)
    const notes = [
      { freq: 523.25, start: 0.0, dur: 0.16 },
      { freq: 659.25, start: 0.17, dur: 0.16 },
      { freq: 783.99, start: 0.34, dur: 0.18 },
      { freq: 1046.5, start: 0.54, dur: 0.34 },
      { freq: 783.99, start: 0.9, dur: 0.16 },
      { freq: 1046.5, start: 1.08, dur: 0.5 }
    ];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.connect(ctx.destination);

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.16, now + n.start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    });
  } catch {
    sound.playLevelUp();
  }
}

export const MilitaryPomodoroWidget: React.FC<MilitaryPomodoroWidgetProps> = ({
  onFocusCycleComplete
}) => {
  const [expanded, setExpanded] = useState(false);
  const [preset, setPreset] = useState<PresetKey>('25_5');
  const [phase, setPhase] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);
  const phaseRef = useRef(phase);
  const presetRef = useRef(preset);

  useEffect(() => {
    phaseRef.current = phase;
    presetRef.current = preset;
  }, [phase, preset]);

  useEffect(() => {
    if (!isRunning) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        // Fim do ciclo! Dispara Toque de Corneta!
        playMilitaryBugleCall();
        const cfg = PRESETS[presetRef.current];
        if (phaseRef.current === 'focus') {
          setCompletedCycles((c) => c + 1);
          onFocusCycleComplete?.(cfg.focusMin);
          setPhase('break');
          return cfg.breakMin * 60;
        } else {
          setPhase('focus');
          return cfg.focusMin * 60;
        }
      });
    }, 1000);
    return () => clearInterval(t);
  }, [isRunning, onFocusCycleComplete]);

  const handleSelectPreset = (key: PresetKey) => {
    sound.playClick();
    setIsRunning(false);
    setPreset(key);
    setPhase('focus');
    setSecondsLeft(PRESETS[key].focusMin * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const isBreak = phase === 'break';

  if (!expanded) {
    return (
      <button
        type="button"
        onClick={() => {
          sound.playClick();
          setExpanded(true);
        }}
        title="Abrir Pomodoro Militar com Toque de Corneta"
        style={{
          position: 'fixed',
          left: '1rem',
          bottom: '1rem',
          zIndex: 99980,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.52rem 0.9rem',
          borderRadius: '999px',
          background: isRunning
            ? isBreak
              ? 'linear-gradient(135deg, #16a34a, #15803d)'
              : 'linear-gradient(135deg, #c9a26b, #8f6b3a)'
            : 'rgba(15, 17, 24, 0.95)',
          border: isRunning ? '1.5px solid #ffffff55' : '1.5px solid rgba(201, 162, 107, 0.55)',
          color: isRunning && !isBreak ? '#090a0d' : '#ffffff',
          fontWeight: 900,
          fontSize: '0.78rem',
          fontFamily: isRunning ? 'monospace' : 'inherit',
          cursor: 'pointer',
          boxShadow: '0 10px 28px rgba(0,0,0,0.75)'
        }}
      >
        <Timer size={15} />
        <span>{isRunning ? `${isBreak ? 'PAUSA' : 'FOCO'} ${mm}:${ss}` : 'Pomodoro Militar'}</span>
        <ChevronUp size={14} />
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      left: '1rem',
      bottom: '1rem',
      zIndex: 99985,
      width: '285px',
      borderRadius: '16px',
      background: 'linear-gradient(160deg, rgba(19,21,29,0.98), rgba(9,10,14,0.99))',
      border: isBreak ? '1.5px solid #22c55e' : '1.5px solid rgba(201,162,107,0.6)',
      boxShadow: '0 18px 48px rgba(0,0,0,0.88)',
      padding: '0.9rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.65rem'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 900, color: isBreak ? '#4ade80' : '#e2c396' }}>
          <Shield size={14} />
          <span>{isBreak ? 'DESCANSO TÁTICO' : 'POMODORO MILITAR'}</span>
        </div>
        <button
          type="button"
          onClick={() => setExpanded(false)}
          style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '0.15rem' }}
          title="Recolher"
        >
          <ChevronDown size={17} />
        </button>
      </div>

      {/* Presets */}
      <div style={{ display: 'flex', gap: '0.3rem' }}>
        {(Object.keys(PRESETS) as PresetKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => handleSelectPreset(k)}
            style={{
              flex: 1,
              padding: '0.28rem 0.2rem',
              borderRadius: '7px',
              fontSize: '0.66rem',
              fontWeight: 900,
              cursor: 'pointer',
              background: preset === k ? 'rgba(201,162,107,0.25)' : 'rgba(255,255,255,0.05)',
              border: preset === k ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.1)',
              color: preset === k ? '#fde68a' : '#a1a1aa'
            }}
          >
            {PRESETS[k].label}
          </button>
        ))}
      </div>

      {/* Relógio */}
      <div style={{ textAlign: 'center', padding: '0.35rem 0' }}>
        <div style={{ fontSize: '2.2rem', fontWeight: 900, fontFamily: 'monospace', color: isBreak ? '#4ade80' : '#ffffff', lineHeight: 1 }}>
          {mm}:{ss}
        </div>
        <div style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: '0.2rem' }}>
          Ciclos cumpridos hoje: <strong style={{ color: '#e2c396' }}>{completedCycles}</strong> (+50 XP/ciclo)
        </div>
      </div>

      {/* Controles */}
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setIsRunning((r) => !r);
          }}
          style={{
            flex: 1,
            padding: '0.55rem',
            borderRadius: '9px',
            background: isRunning ? 'rgba(239,68,68,0.22)' : 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
            border: isRunning ? '1px solid #ef4444' : 'none',
            color: isRunning ? '#fca5a5' : '#090a0d',
            fontWeight: 900,
            fontSize: '0.78rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem'
          }}
        >
          {isRunning ? <Pause size={15} /> : <Play size={15} />}
          <span>{isRunning ? 'Pausar' : 'Iniciar Foco'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setIsRunning(false);
            setPhase('focus');
            setSecondsLeft(PRESETS[preset].focusMin * 60);
          }}
          title="Reiniciar"
          style={{ padding: '0.5rem', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#cbd5e1', cursor: 'pointer' }}
        >
          <RotateCcw size={15} />
        </button>

        <button
          type="button"
          onClick={() => playMilitaryBugleCall()}
          title="Testar Toque de Corneta Militar"
          style={{ padding: '0.5rem', borderRadius: '9px', background: 'rgba(201,162,107,0.16)', border: '1px solid rgba(201,162,107,0.4)', color: '#e2c396', cursor: 'pointer' }}
        >
          <Volume2 size={15} />
        </button>
      </div>
    </div>
  );
};
