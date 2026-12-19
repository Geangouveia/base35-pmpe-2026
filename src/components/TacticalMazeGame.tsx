import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import type { QuizQuestion, CategoryId } from '../types/game';
import { 
  ShieldAlert, 
  ShieldCheck, 
  ArrowRight, 
  RotateCcw, 
  Award, 
  AlertTriangle, 
  Crosshair, 
  Sparkles,
  Flame,
  Volume2,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Footprints,
  Skull
} from 'lucide-react';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TacticalMazeGameProps {
  questions: QuizQuestion[];
  selectedCategory: CategoryId | 'all' | 'bloco_1' | 'bloco_2' | 'bloco_3';
  onBack: () => void;
  onFinishGame: (summary: {
    title: string;
    score: number;
    xpEarned: number;
    statsDetail: { label: string; value: string | number }[];
  }) => void;
  onQuestionAnswered?: (isCorrect: boolean, xpGained: number, questionId?: string) => void;
}

interface MazeSectorConfig {
  sectorNum: number;
  name: string;
  code: string;
  theme: string;
  banditName: string;
  ambientColor: string;
  description: string;
}

const SECTORS: MazeSectorConfig[] = [
  {
    sectorNum: 1,
    name: 'Beco da Periferia (Recruta)',
    code: 'SETOR ALPHA-01 • MUITO FÁCIL',
    theme: 'Perímetro Externo',
    banditName: 'Sentinela Armado',
    ambientColor: '#a1a1aa',
    description: 'Incursão inicial no perímetro. Neutralize a sentinela armada para abrir o portão tático.'
  },
  {
    sectorNum: 2,
    name: 'Corredores do Galpão (Soldado Aluno)',
    code: 'SETOR BRAVO-02 • FÁCIL',
    theme: 'Complexo Logístico',
    banditName: 'Guarda do Depósito',
    ambientColor: '#cbd5e1',
    description: 'Labirinto entre contêineres e máquinas industriais. Cuidado com disparos nos ângulos mortos.'
  },
  {
    sectorNum: 3,
    name: 'Pátio dos Contêineres (Soldado Combatente)',
    code: 'SETOR CHARLIE-03 • MEIO MÉDIO',
    theme: 'Pátio Central',
    banditName: 'Vigia Noturno',
    ambientColor: '#b88e58',
    description: 'Área aberta com visibilidade restrita. Avance com cuidado e mantenha cobertura.'
  },
  {
    sectorNum: 4,
    name: 'Túnel Subterrâneo (Cabo PMPE)',
    code: 'SETOR DELTA-04 • MÉDIO',
    theme: 'Subsolo Tático',
    banditName: 'Tirador do Tráfico',
    ambientColor: '#c9a26b',
    description: 'Visibilidade reduzida e eco de disparos. Avance com lanterna e escudo tático em prontidão.'
  },
  {
    sectorNum: 5,
    name: 'Subsolo Industrial (3º Sargento)',
    code: 'SETOR ECHO-05 • MEIO DIFÍCIL',
    theme: 'Sala de Máquinas',
    banditName: 'Especialista em Armas Pesadas',
    ambientColor: '#e2c396',
    description: 'Tubulações de vapor e barulho de geradores. O inimigo atira com precisão.'
  },
  {
    sectorNum: 6,
    name: 'Corredores Blindados (Subtenente)',
    code: 'SETOR FOXTROT-06 • DIFÍCIL',
    theme: 'Ala de Segurança Máxima',
    banditName: 'Guarda-Costas do Chefe',
    ambientColor: '#c9a26b',
    description: 'Portas reforçadas e câmeras. Alta resistência e respostas rápidas exigidas.'
  },
  {
    sectorNum: 7,
    name: 'Bunker de Comando (Tenente Oficial)',
    code: 'SETOR GOLF-07 • MUITO DIFÍCIL',
    theme: 'Centro Tático Inimigo',
    banditName: 'Subcomandante da Facção',
    ambientColor: '#dc2626',
    description: 'Sala de monitoramento e rádio. Inimigos bem treinados e tempo reduzido.'
  },
  {
    sectorNum: 8,
    name: 'QG Central do Inimigo (Elite Caveira AOCP)',
    code: 'SETOR HOTEL-08 • DIFÍCIL AO EXTREMO',
    theme: 'QG Fortificado',
    banditName: 'Líder da Facção Criminosa',
    ambientColor: '#b91c1c',
    description: 'A incursão final. Neutralize o comandante supremo para retomar o controle absoluto do labirinto.'
  }
];

export const TacticalMazeGame: React.FC<TacticalMazeGameProps> = ({
  questions,
  selectedCategory,
  onBack,
  onFinishGame,
  onQuestionAnswered
}) => {
  const MAX_LIVES = 4;
  const GOAL_SHOTS_PER_SECTOR = 6;
  const BANDIT_MAX_HP = 600;

  // Estado do Jogo
  const [sectorIdx, setSectorIdx] = useState(0);
  const [copProgress, setCopProgress] = useState(0); // 0 a 6
  const [banditHp, setBanditHp] = useState(BANDIT_MAX_HP);
  const [lives, setLives] = useState(MAX_LIVES);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  // Animações de Ação e Combate
  const [isCopFiring, setIsCopFiring] = useState(false);
  const [isCopWalking, setIsCopWalking] = useState(false);
  const [isBanditFiring, setIsBanditFiring] = useState(false);
  const [isBanditHit, setIsBanditHit] = useState(false);
  const [isScreenShaking, setIsScreenShaking] = useState(false);
  const [copBulletActive, setCopBulletActive] = useState(false);
  const [banditBulletActive, setBanditBulletActive] = useState(false);
  const [damagePopup, setDamagePopup] = useState<string | null>(null);
  const [shellCasingActive, setShellCasingActive] = useState(false);
  const [isNvgMode, setIsNvgMode] = useState(false);
  const [banditTaunt, setBanditTaunt] = useState('Aqui você não passa, recruta!');
  const [copVoice, setCopVoice] = useState('PMPE: Elemento na mira!');

  // Estados de Perguntas
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isSectorCleared, setIsSectorCleared] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameCompleted, setIsGameCompleted] = useState(false);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);

  const currentSector = SECTORS[sectorIdx] || SECTORS[0];

  // Estados do Modo Interativo Jogável (Comandante Gean)
  const [tacticalAmmo, setTacticalAmmo] = useState(3);
  const [copPosX, setCopPosX] = useState(0); // 0 a 220px
  const [isAiming, setIsAiming] = useState(false);
  const [isShieldActive, setIsShieldActive] = useState(false);
  const [isPlayablePhase, setIsPlayablePhase] = useState(false);
  const [enemyThreatCountdown, setEnemyThreatCountdown] = useState<number | null>(null);

  // Pool de Questões
  const availableQuestions = useMemo(() => {
    let pool = questions.filter(q => {
      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'bloco_1') return q.bloco === 'bloco_1';
      if (selectedCategory === 'bloco_2') return q.bloco === 'bloco_2';
      if (selectedCategory === 'bloco_3') return q.bloco === 'bloco_3';
      return q.categoryId === selectedCategory;
    });
    return pool.length > 0 ? pool : questions;
  }, [questions, selectedCategory]);

  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);

  const pickNextQuestion = useCallback(() => {
    const unasked = availableQuestions.filter(q => !answeredIds.includes(q.id));
    const pool = unasked.length > 0 ? unasked : availableQuestions;
    const random = pool[Math.floor(Math.random() * pool.length)];
    setCurrentQuestion(random);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowExplanation(false);
    setDamagePopup(null);
    setShellCasingActive(false);
    setIsPlayablePhase(false);
    setEnemyThreatCountdown(null);

    const TAUNTS = [
      'Aqui é território dominado!',
      'Tenta a sorte na AOCP, recruta!',
      'Minha mira não falha no beco!',
      'Você tá cercado, soldado!',
      'Quero ver acertar essa da lei!'
    ];
    setBanditTaunt(TAUNTS[Math.floor(Math.random() * TAUNTS.length)]);
    setCopVoice('PMPE: Elemento hostil enquadrado!');
  }, [availableQuestions, answeredIds]);

  useEffect(() => {
    pickNextQuestion();
  }, [sectorIdx]);

  // AÇÃO 1 DO JOGADOR: Mover Policial para Frente (Avanço no Beco)
  const handleMoveForward = useCallback(() => {
    sound.playClick();
    setIsCopWalking(true);
    setCopPosX(prev => Math.min(220, prev + 25));
    setCopProgress(prev => Math.min(GOAL_SHOTS_PER_SECTOR, prev + 1));
    setCopVoice('PMPE: Avançando no terreno! Fechando o cerco!');
    setTimeout(() => setIsCopWalking(false), 250);
  }, []);

  // AÇÃO 2 DO JOGADOR: Mover Policial para Trás (Buscar Abrigo)
  const handleMoveBack = useCallback(() => {
    sound.playClick();
    setIsCopWalking(true);
    setCopPosX(prev => Math.max(0, prev - 25));
    setCopVoice('PMPE: Tomando abrigo tático!');
    setTimeout(() => setIsCopWalking(false), 250);
  }, []);

  // AÇÃO 3 DO JOGADOR: Alternar Mira Laser (Red Dot no Alvo)
  const handleToggleAim = useCallback(() => {
    sound.playClick();
    setIsAiming(prev => {
      const next = !prev;
      setCopVoice(next ? 'PMPE: Retículo laser travado no alvo!' : 'PMPE: Mira livre!');
      return next;
    });
  }, []);

  // AÇÃO 4 DO JOGADOR: Erguer Escudo Balístico (Defesa)
  const handleRaiseShield = useCallback(() => {
    sound.playClick();
    setIsShieldActive(true);
    setCopVoice('PMPE: Escudo balístico em posição!');
    setTimeout(() => setIsShieldActive(false), 3000);
  }, []);

  // Contra-ataque Automático do Bandido
  const executeBanditShot = useCallback(() => {
    setIsBanditFiring(true);
    setBanditBulletActive(true);
    setBanditTaunt('TOMA ESSA! Cuidado com a pegadinha!');
    sound.playGunshot38();

    setTimeout(() => {
      setBanditBulletActive(false);
      setIsScreenShaking(true);
      setDamagePopup('⚠️ COLETE ROMPIDO!');
      sound.playBossHit();

      setTimeout(() => {
        setIsBanditFiring(false);
        setIsScreenShaking(false);
      }, 450);
    }, 220);
  }, []);

  // AÇÃO 5 DO JOGADOR: PUXAR O GATILHO / DISPARAR MANUALMENTE
  const handleManualShoot = useCallback(() => {
    if (tacticalAmmo <= 0 || isCopFiring || banditHp <= 0) {
      if (tacticalAmmo <= 0) {
        sound.playError();
        setCopVoice('PMPE: Sem munição! Acerte a questão para carregar cartuchos!');
      }
      return;
    }

    setTacticalAmmo(prev => prev - 1);
    setIsCopFiring(true);
    setCopBulletActive(true);
    setShellCasingActive(true);
    sound.playGunshot38();
    setCopVoice('PMPE: FOGO! Disparo tático efetuado!');

    // Dano baseado na aproximação do policial
    const isClose = copPosX >= 140;
    const isMid = copPosX >= 70;
    const baseDmg = isClose ? 150 : isMid ? 115 : 90;
    const aimBonus = isAiming ? 45 : 0;
    const totalDmg = baseDmg + aimBonus;

    setTimeout(() => {
      setCopBulletActive(false);
      setIsBanditHit(true);
      sound.playBossHit();
      setDamagePopup(`-${totalDmg} HP! ${isClose ? '💥 QUEIMA-ROUPA!' : isAiming ? '🎯 NA CABEÇA!' : '💥 IMPACTO!'}`);
      setBanditTaunt('AI! O policial me acertou!');

      setBanditHp(prevHp => {
        const nextHp = Math.max(0, prevHp - totalDmg);
        if (nextHp <= 0) {
          setTimeout(() => {
            sound.playLevelUp();
            confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
            setIsSectorCleared(true);
            setIsPlayablePhase(false);
            setEnemyThreatCountdown(null);
          }, 500);
        }
        return nextHp;
      });

      setScore(prev => prev + 100);
      setXp(prev => prev + 25);

      setTimeout(() => {
        setIsBanditHit(false);
        setIsCopFiring(false);
        setShellCasingActive(false);
      }, 350);
    }, 220);
  }, [tacticalAmmo, isCopFiring, banditHp, copPosX, isAiming]);

  // Contagem Regressiva de Disparo Inimigo no Modo Jogável
  useEffect(() => {
    if (enemyThreatCountdown === null || isGameOver || isSectorCleared || banditHp <= 0) return;

    if (enemyThreatCountdown <= 0) {
      if (isShieldActive) {
        sound.playClick();
        setDamagePopup('🛡️ TIRO INIMIGO DEFENDIDO NO ESCUDO!');
        setCopVoice('PMPE: Escudo absorveu o tiro do bandido!');
        setBanditTaunt('Droga! Ele ergueu o escudo balístico!');
      } else {
        executeBanditShot();
        setLives(prev => {
          const next = prev - 1;
          if (next <= 0) {
            setTimeout(() => setIsGameOver(true), 600);
          }
          return Math.max(0, next);
        });
      }
      setEnemyThreatCountdown(null);
      return;
    }

    const timer = setInterval(() => {
      setEnemyThreatCountdown(prev => (prev !== null && prev > 0 ? prev - 1 : null));
    }, 1000);

    return () => clearInterval(timer);
  }, [enemyThreatCountdown, isShieldActive, isGameOver, isSectorCleared, banditHp, executeBanditShot]);

  // Teclado Interativo (Setas / A, D, W, E, Espaço)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGameOver || isSectorCleared) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleManualShoot();
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        handleMoveForward();
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        handleMoveBack();
      } else if (e.code === 'KeyW' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleToggleAim();
      } else if (e.code === 'KeyE') {
        e.preventDefault();
        handleRaiseShield();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleManualShoot, handleMoveForward, handleMoveBack, handleToggleAim, handleRaiseShield, isGameOver, isSectorCleared]);

  // Processa Seleção da Resposta da Questão
  const handleAnswer = (optionIdx: number) => {
    if (isAnswered || !currentQuestion) return;

    setSelectedOption(optionIdx);
    setIsAnswered(true);
    setAnsweredIds(prev => [...prev, currentQuestion.id]);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    onQuestionAnswered?.(isCorrect, isCorrect ? 60 : 0, currentQuestion?.id);

    if (isCorrect) {
      sound.playSuccess();
      // O jogador ganha munições táticas e entra no modo jogável!
      setTacticalAmmo(prev => prev + 3);
      setIsPlayablePhase(true);
      setCopVoice('PMPE: Gabarito correto! Assumindo controle tático do policial!');
      setBanditTaunt('Eles estão avançando no corredor!');

      const newScore = score + 120 + (streak * 20);
      const newXp = xp + 60;
      setScore(newScore);
      setXp(newXp);
      setStreak(prev => prev + 1);

      // Inicia timer de ameaça do bandido (adrenalina real)
      setEnemyThreatCountdown(5);
    } else {
      sound.playError();
      executeBanditShot();
      setStreak(0);

      const nextLives = lives - 1;
      setLives(nextLives);

      if (nextLives <= 0) {
        setTimeout(() => {
          setIsGameOver(true);
          sound.playError();
        }, 900);
      }
    }
  };

  // Próxima fase do Labirinto
  const handleNextSector = () => {
    if (sectorIdx + 1 < SECTORS.length) {
      setSectorIdx(prev => prev + 1);
      setCopProgress(0);
      setBanditHp(BANDIT_MAX_HP);
      setIsSectorCleared(false);
      setLives(MAX_LIVES);
    } else {
      setIsGameCompleted(true);
      sound.playMilitaryAchievement();
      confetti({ particleCount: 160, spread: 100, origin: { y: 0.5 } });
    }
  };

  // Reiniciar Labirinto
  const handleRestart = () => {
    setCopProgress(0);
    setBanditHp(BANDIT_MAX_HP);
    setLives(MAX_LIVES);
    setIsGameOver(false);
    setIsSectorCleared(false);
    setIsGameCompleted(false);
    setStreak(0);
    pickNextQuestion();
  };

  return (
    <div 
      className={isScreenShaking ? 'tactical-screen-shake' : ''}
      style={{
        maxWidth: '1020px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        paddingBottom: '3rem',
        transition: 'transform 0.1s ease'
      }}
    >
      {/* HUD MILITAR SUPERIOR */}
      <div className="glass-panel" style={{
        padding: '1.1rem 1.4rem',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, rgba(14, 25, 18, 0.98), rgba(8, 16, 11, 0.98))',
        border: '1.5px solid rgba(34, 197, 94, 0.35)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(34, 197, 94, 0.08)',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
              <span style={{
                background: 'rgba(34, 197, 94, 0.2)',
                color: '#4ade80',
                fontSize: '0.72rem',
                fontWeight: 900,
                padding: '0.2rem 0.6rem',
                borderRadius: '6px',
                border: '1px solid rgba(34, 197, 94, 0.4)',
                letterSpacing: '0.05em'
              }}>
                {currentSector.code}
              </span>
              <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>• {currentSector.name}</span>
            </div>
            <h1 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>
              🎯 Labirinto Tático: Incursão Policial
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', flexWrap: 'wrap' }}>
            {/* 4 Coletes Táticos de Vida */}
            <div style={{
              background: 'rgba(0, 0, 0, 0.45)',
              padding: '0.45rem 0.85rem',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                Coletes Táticos
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {Array.from({ length: MAX_LIVES }).map((_, i) => {
                  const active = i < lives;
                  return (
                    <div 
                      key={i} 
                      style={{ 
                        color: active ? '#22c55e' : '#ef4444',
                        filter: active ? 'drop-shadow(0 0 6px rgba(34, 197, 94, 0.6))' : 'none',
                        opacity: active ? 1 : 0.25,
                        transition: 'all 0.3s ease'
                      }}
                      title={active ? `Colete ${i + 1} Intacto` : `Colete Rompido`}
                    >
                      {active ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pontos & XP */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              background: 'rgba(201, 162, 107, 0.12)',
              border: '1px solid rgba(201, 162, 107, 0.35)',
              padding: '0.45rem 0.95rem',
              borderRadius: '10px'
            }}>
              <div>
                <div style={{ fontSize: '0.62rem', color: '#c9a26b', fontWeight: 800, textTransform: 'uppercase' }}>Pontuação</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#e2c396' }}>{score}</div>
              </div>
              <div style={{ width: '1px', height: '24px', background: 'rgba(201, 162, 107, 0.25)' }} />
              <div>
                <div style={{ fontSize: '0.62rem', color: '#22c55e', fontWeight: 800, textTransform: 'uppercase' }}>XP Ganho</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#4ade80' }}>+{xp}</div>
              </div>
            </div>

            {/* Botão de Visão Noturna NVG */}
            <button
              onClick={() => {
                sound.playClick();
                setIsNvgMode(!isNvgMode);
              }}
              style={{
                background: isNvgMode ? 'rgba(34, 197, 94, 0.35)' : 'rgba(255, 255, 255, 0.08)',
                border: isNvgMode ? '1.5px solid #22c55e' : '1px solid rgba(255, 255, 255, 0.15)',
                color: isNvgMode ? '#86efac' : '#e2e8f0',
                padding: '0.5rem 0.85rem',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '0.78rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span>{isNvgMode ? '🟢' : '🕶️'}</span>
              <span>{isNvgMode ? 'NVG ATIVO' : 'VISÃO NOTURNA'}</span>
            </button>

            <button
              onClick={onBack}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#e2e8f0',
                padding: '0.55rem 0.95rem',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '0.82rem',
                fontWeight: 800
              }}
            >
              Voltar
            </button>
          </div>
        </div>
      </div>

      {/* ARENA VISUAL 2D DE COMBATE ANIMADO (CORREDOR DO LABIRINTO) */}
      <div 
        className={`glass-panel ${isNvgMode ? 'nvg-mode-active' : ''}`} 
        style={{
          borderRadius: '18px',
          border: '2px solid rgba(34, 197, 94, 0.3)',
          background: 'linear-gradient(180deg, #0b140e 0%, #060a08 60%, #030504 100%)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 15px 35px rgba(0, 0, 0, 0.7), inset 0 0 30px rgba(0, 0, 0, 0.8)',
          minHeight: '270px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        {/* Parede Tática de Fundo do Labirinto com Luz de Radar & Vigas de Concreto */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(34, 197, 94, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 197, 94, 0.05) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          pointerEvents: 'none'
        }} />

        {/* Holofote Tático Superior */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '30%',
          right: '30%',
          height: '140px',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(34, 197, 94, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        {/* Linha de Chão Militar com Faixa Amarela Tática */}
        <div style={{
          position: 'absolute',
          bottom: '22px',
          left: 0,
          right: 0,
          height: '4px',
          background: 'repeating-linear-gradient(90deg, #c9a26b 0, #c9a26b 16px, #1e293b 16px, #1e293b 32px)',
          opacity: 0.75,
          zIndex: 1
        }} />

        {/* CABEÇALHO DA ARENA: STATUS DE HP E DISTÂNCIA */}
        <div style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.85rem 1.25rem',
          background: 'rgba(0, 0, 0, 0.55)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          {/* Lado Policial Militar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ fontSize: '1.25rem' }}>👮‍♂️</span>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#4ade80', textTransform: 'uppercase' }}>
                Policial Militar PMPE
              </div>
              <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
                Posição no Corredor: {copProgress} / {GOAL_SHOTS_PER_SECTOR} passos
              </div>
            </div>
          </div>

          {/* Medidor Central de Incursão Tática */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.2rem'
          }}>
            <span style={{ fontSize: '0.68rem', color: '#c9a26b', fontWeight: 900, letterSpacing: '0.08em' }}>
              DISTÂNCIA DE ENGAGEMENT: {(GOAL_SHOTS_PER_SECTOR - copProgress) * 6}M
            </span>
            {damagePopup && (
              <span className="damage-float-badge" style={{
                position: 'absolute',
                top: '55px',
                fontWeight: 900,
                fontSize: '1rem',
                color: damagePopup.includes('HP') ? '#4ade80' : '#ef4444',
                background: 'rgba(0, 0, 0, 0.85)',
                padding: '0.3rem 0.85rem',
                borderRadius: '8px',
                border: damagePopup.includes('HP') ? '1.5px solid #22c55e' : '1.5px solid #ef4444',
                boxShadow: damagePopup.includes('HP') ? '0 0 15px rgba(34, 197, 94, 0.8)' : '0 0 15px rgba(239, 68, 68, 0.8)',
                zIndex: 25
              }}>
                {damagePopup}
              </span>
            )}
          </div>

          {/* Lado Bandido Armado */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textAlign: 'right' }}>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#f87171', textTransform: 'uppercase' }}>
                {currentSector.banditName}
              </div>
              <div style={{ fontSize: '0.68rem', color: '#fca5a5', fontWeight: 700 }}>
                HP: {banditHp} / {BANDIT_MAX_HP}
              </div>
            </div>
            <span style={{ fontSize: '1.25rem' }}>🥷</span>
          </div>
        </div>

        {/* CENÁRIO DE COMBATE: POLICIAL, PROJÉTEIS E BANDIDO */}
        <div style={{
          position: 'relative',
          flex: 1,
          minHeight: '170px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2.5rem',
          zIndex: 4
        }}>
          {/* BONECO DO POLICIAL MILITAR PMPE (LADO ESQUERDO) */}
          <div 
            className={`${isCopWalking ? 'cop-walking' : ''} ${isCopFiring ? 'cop-fire-recoil' : ''}`}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `translateX(${copPosX}px)`,
              transition: 'transform 0.25s ease'
            }}
          >
            {/* Escudo Balístico Tático Operacional */}
            {isShieldActive && (
              <div style={{
                position: 'absolute',
                right: '-18px',
                top: '25px',
                zIndex: 12,
                filter: 'drop-shadow(0 0 10px rgba(34, 197, 94, 0.8))',
                animation: 'pulse 1s infinite'
              }}>
                <svg width="42" height="75" viewBox="0 0 40 70" fill="none">
                  <rect x="2" y="2" width="36" height="66" rx="8" fill="#1e293b" stroke="#22c55e" strokeWidth="2.5" />
                  <rect x="8" y="10" width="24" height="14" rx="3" fill="rgba(56, 189, 248, 0.4)" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="20" y="44" fill="#e2c396" fontSize="7" fontWeight="900" textAnchor="middle">PMPE</text>
                  <text x="20" y="54" fill="#ffffff" fontSize="5.5" fontWeight="800" textAnchor="middle">ESCUDO</text>
                </svg>
              </div>
            )}

            {/* SVG DETALHADO DO POLICIAL MILITAR PMPE */}
            <svg width="78" height="120" viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Sombra no chão */}
              <ellipse cx="40" cy="116" rx="26" ry="4" fill="rgba(0,0,0,0.6)" />

              {/* Pernas do Policial (Calça Militar Operacional Cinza) */}
              <rect x="26" y="74" width="10" height="38" rx="4" fill="#334155" />
              <rect x="44" y="74" width="10" height="38" rx="4" fill="#334155" />
              {/* Coturnos Pretos */}
              <rect x="24" y="106" width="13" height="8" rx="3" fill="#0f172a" />
              <rect x="43" y="106" width="13" height="8" rx="3" fill="#0f172a" />

              {/* Tronco / Colete Tático PMPE */}
              <rect x="22" y="34" width="36" height="42" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="2" />
              <rect x="26" y="38" width="28" height="20" rx="3" fill="#0f172a" />
              {/* Distintivo / Letreiro PMPE */}
              <rect x="29" y="44" width="22" height="7" rx="2" fill="#22c55e" />
              <text x="40" y="50" fill="#ffffff" fontSize="5.5" fontWeight="900" textAnchor="middle">PMPE</text>

              {/* Braço Esquerdo de Apoio */}
              <rect x="15" y="38" width="8" height="24" rx="4" fill="#334155" />

              {/* Cabeça e Boina Militar */}
              <circle cx="40" cy="24" r="10" fill="#fbcfe8" /> {/* Rosto */}
              {/* Boina Militar Preta / Verde Escura com Brasão Dourado */}
              <path d="M26 21 C26 12, 54 12, 55 21 Z" fill="#0f172a" />
              <circle cx="34" cy="18" r="2.5" fill="#c9a26b" /> {/* Brasão da Boina */}
              {/* Óculos Escuros Táticos */}
              <rect x="34" y="22" width="14" height="4" rx="1.5" fill="#0f172a" />

              {/* Braço Direito em Riste Segurando a Pistola */}
              <g transform={isCopFiring ? 'rotate(-6 48 42)' : 'none'}>
                {/* Braço */}
                <rect x="42" y="38" width="20" height="8" rx="3" fill="#334155" />
                {/* Mão */}
                <circle cx="62" cy="42" r="3.5" fill="#fbcfe8" />
                {/* Pistola Tática Preta */}
                <rect x="62" y="37" width="14" height="6" rx="1" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
                <rect x="63" y="41" width="5" height="6" rx="1" fill="#1e293b" />
              </g>

              {/* Muzzle Flash do Disparo do Policial */}
              {copBulletActive && (
                <g className="muzzle-flash-active" transform="translate(77, 36)">
                  <polygon points="0,4 12,0 8,4 18,3 9,6 14,9 0,5" fill="#c9a26b" />
                  <polygon points="0,4 8,2 5,4 12,3 6,5 9,7 0,5" fill="#fef08a" />
                </g>
              )}
            </svg>

            {/* Crachá do Policial */}
            <span style={{
              fontSize: '0.68rem',
              fontWeight: 900,
              color: '#86efac',
              background: 'rgba(20, 83, 45, 0.85)',
              padding: '0.15rem 0.5rem',
              borderRadius: '6px',
              border: '1px solid #22c55e',
              marginTop: '0.2rem'
            }}>
              SOLDADO PMPE
            </span>

            {/* Voz Tática do Policial */}
            <span style={{
              fontSize: '0.6rem',
              color: '#cbd5e1',
              fontStyle: 'italic',
              marginTop: '0.15rem'
            }}>
              {copVoice}
            </span>

            {/* Ejeção de Cápsula de Bala ao Atirar */}
            {shellCasingActive && (
              <div className="shell-casing-ejecting" style={{ left: '55px', top: '34px' }} />
            )}
          </div>

          {/* MIRA LASER VERMELHA DO BANDIDO EM DIREÇÃO AO POLICIAL */}
          {!isBanditHit && <div className="tactical-laser-sight" />}

          {/* PROJÉTEIS TRAÇANTES EM MOVIMENTO */}
          {copBulletActive && <div className="bullet-cop-flying" />}
          {banditBulletActive && <div className="bullet-bandit-flying" />}

          {/* BONECO DO BANDIDO ARMADO (LADO DIREITO) */}
          <div 
            className={`${isBanditHit ? 'bandit-recoil' : ''}`}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `translateX(-${Math.max(0, 160 - copPosX * 0.7)}px)`,
              transition: 'transform 0.4s ease'
            }}
          >
            {/* Retículo Laser de Mira no Bandido */}
            {isAiming && (
              <div style={{
                position: 'absolute',
                top: '32%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
                zIndex: 15,
                animation: 'pulse 0.8s infinite'
              }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: '2px solid #ef4444',
                  boxShadow: '0 0 15px rgba(239, 68, 68, 0.9), inset 0 0 10px rgba(239, 68, 68, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#ff0000' }} />
                  <div style={{ position: 'absolute', top: '-6px', width: '2px', height: '10px', background: '#ef4444' }} />
                  <div style={{ position: 'absolute', bottom: '-6px', width: '2px', height: '10px', background: '#ef4444' }} />
                  <div style={{ position: 'absolute', left: '-6px', width: '10px', height: '2px', background: '#ef4444' }} />
                  <div style={{ position: 'absolute', right: '-6px', width: '10px', height: '2px', background: '#ef4444' }} />
                </div>
                <span style={{
                  fontSize: '0.58rem',
                  fontWeight: 900,
                  color: '#ef4444',
                  background: 'rgba(0,0,0,0.85)',
                  padding: '0.1rem 0.35rem',
                  borderRadius: '4px',
                  border: '1px solid #ef4444',
                  display: 'block',
                  marginTop: '2px',
                  textAlign: 'center',
                  letterSpacing: '0.04em'
                }}>
                  ALVO TRAVADO
                </span>
              </div>
            )}

            {/* Balão de Fala / Provocação do Bandido */}
            <div 
              className="speech-bubble-pop"
              style={{
                position: 'absolute',
                top: '-32px',
                right: '0',
                background: 'rgba(239, 68, 68, 0.95)',
                color: '#ffffff',
                padding: '0.25rem 0.65rem',
                borderRadius: '8px',
                fontSize: '0.68rem',
                fontWeight: 900,
                whiteSpace: 'nowrap',
                boxShadow: '0 0 10px rgba(239, 68, 68, 0.7)',
                zIndex: 10
              }}
            >
              {banditTaunt}
              <div style={{
                position: 'absolute',
                bottom: '-4px',
                right: '25px',
                width: 0,
                height: 0,
                borderLeft: '4px solid transparent',
                borderRight: '4px solid transparent',
                borderTop: '5px solid rgba(239, 68, 68, 0.95)'
              }} />
            </div>

            {/* SVG DETALHADO DO BANDIDO ARMADO */}
            <svg width="78" height="120" viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Sombra no chão */}
              <ellipse cx="40" cy="116" rx="26" ry="4" fill="rgba(0,0,0,0.6)" />

              {/* Pernas do Bandido (Calça Preta / Jeans Escuro) */}
              <rect x="26" y="74" width="10" height="38" rx="4" fill="#0f172a" />
              <rect x="44" y="74" width="10" height="38" rx="4" fill="#0f172a" />
              {/* Tênis Vermelho/Preto */}
              <rect x="23" y="106" width="13" height="8" rx="3" fill="#b91c1c" />
              <rect x="43" y="106" width="13" height="8" rx="3" fill="#b91c1c" />

              {/* Jaqueta Escura / Camiseta */}
              <rect x="22" y="34" width="36" height="42" rx="6" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
              <path d="M30 36 L40 50 L50 36" stroke="#ef4444" strokeWidth="2" fill="none" />

              {/* Braço Direito */}
              <rect x="57" y="38" width="8" height="24" rx="4" fill="#18181b" />

              {/* Cabeça com Balaclava / Máscara Preta */}
              <circle cx="40" cy="24" r="10" fill="#09090b" />
              {/* Abertura dos Olhos na Balaclava */}
              <rect x="32" y="21" width="16" height="5" rx="2" fill="#fed7aa" />
              <circle cx="36" cy="23.5" r="1.5" fill="#ef4444" /> {/* Olho ameaçador */}
              <circle cx="44" cy="23.5" r="1.5" fill="#ef4444" />

              {/* Braço Esquerdo Apontando a Arma em Direção ao Policial */}
              <g transform={isBanditFiring ? 'rotate(5 32 42)' : 'none'}>
                {/* Braço virado para a esquerda */}
                <rect x="18" y="38" width="20" height="8" rx="3" fill="#18181b" />
                {/* Mão */}
                <circle cx="17" cy="42" r="3.5" fill="#fed7aa" />
                {/* Pistola do Bandido Virada para o Policial */}
                <rect x="4" y="37" width="14" height="6" rx="1" fill="#27272a" stroke="#71717a" strokeWidth="0.8" />
                <rect x="12" y="41" width="5" height="6" rx="1" fill="#3f3f46" />
              </g>

              {/* Muzzle Flash do Disparo do Bandido */}
              {banditBulletActive && (
                <g className="muzzle-flash-active" transform="translate(0, 36) scale(-1, 1)">
                  <polygon points="0,4 12,0 8,4 18,3 9,6 14,9 0,5" fill="#ef4444" />
                  <polygon points="0,4 8,2 5,4 12,3 6,5 9,7 0,5" fill="#fca5a5" />
                </g>
              )}

              {/* Efeito de Impacto quando Atingido */}
              {isBanditHit && (
                <g transform="translate(30, 40)">
                  <circle cx="10" cy="10" r="14" fill="rgba(239, 68, 68, 0.6)" />
                  <polygon points="10,0 13,7 20,5 15,12 18,19 11,15 5,19 8,12 2,6 9,7" fill="#facc15" />
                </g>
              )}
            </svg>

            {/* Barra de Vida do Bandido */}
            <div style={{
              width: '80px',
              height: '8px',
              background: 'rgba(0, 0, 0, 0.7)',
              borderRadius: '4px',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              overflow: 'hidden',
              marginTop: '0.2rem'
            }}>
              <div style={{
                height: '100%',
                background: 'linear-gradient(90deg, #ef4444, #dc2626)',
                width: `${(banditHp / BANDIT_MAX_HP) * 100}%`,
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>
        </div>

        {/* PAINEL TÁTICO JOGÁVEL: CONTROLE DO POLICIAL NO TERRENO (COMANDANTE GEAN) */}
        <div style={{
          position: 'relative',
          zIndex: 6,
          padding: '0.85rem 1.25rem',
          background: 'linear-gradient(135deg, rgba(10, 20, 14, 0.95), rgba(5, 12, 8, 0.98))',
          borderTop: '1.5px solid rgba(34, 197, 94, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}>
          {/* Banner Dinâmico de Instrução de Jogo & Ameaça */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            padding: '0.45rem 0.85rem',
            borderRadius: '10px',
            background: enemyThreatCountdown !== null 
              ? 'rgba(239, 68, 68, 0.25)' 
              : isPlayablePhase 
              ? 'rgba(34, 197, 94, 0.2)' 
              : 'rgba(255, 255, 255, 0.05)',
            border: enemyThreatCountdown !== null 
              ? '1.5px solid #ef4444' 
              : isPlayablePhase 
              ? '1px solid #22c55e' 
              : '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.1rem' }}>
                {enemyThreatCountdown !== null ? '⚠️' : isPlayablePhase ? '🎮' : '🎯'}
              </span>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: 900,
                color: enemyThreatCountdown !== null ? '#fca5a5' : isPlayablePhase ? '#86efac' : '#cbd5e1'
              }}>
                {enemyThreatCountdown !== null 
                  ? `PERIGO! O BANDIDO VAI ATIRAR EM ${enemyThreatCountdown}s! APERTE ESPAÇO PARA ATIRAR OU 'E' PARA O ESCUDO!`
                  : isPlayablePhase 
                  ? 'MODO COMBATE JOGÁVEL ATIVO! Mova o policial, mire no alvo e aperte para atirar!'
                  : 'Responda à questão para abastecer munição tática (.40) e assumir o controle do policial!'}
              </span>
            </div>

            {/* Contador de Munição */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 800 }}>Munição:</span>
              <div style={{ display: 'flex', gap: '3px' }}>
                {Array.from({ length: Math.min(6, tacticalAmmo) }).map((_, bIdx) => (
                  <span key={bIdx} style={{ fontSize: '0.85rem', filter: 'drop-shadow(0 0 4px #e2c396)' }}>🟡</span>
                ))}
              </div>
              <span style={{
                fontSize: '0.78rem',
                fontWeight: 900,
                color: tacticalAmmo > 0 ? '#4ade80' : '#f87171',
                marginLeft: '4px'
              }}>
                ({tacticalAmmo} balas)
              </span>
            </div>
          </div>

          {/* BOTÕES DE CONTROLE JOGÁVEL INTERATIVO */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.65rem'
          }}>
            {/* Botão Recuar / Abrigo */}
            <button
              type="button"
              onClick={handleMoveBack}
              disabled={isGameOver || isSectorCleared}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.6rem 0.95rem',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#e2e8f0',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
              title="Recuar policial em direção à viatura (Tecla A ou Seta Esquerda)"
            >
              <span>◀️ Recuar [A]</span>
            </button>

            {/* Botão Avançar no Corredor */}
            <button
              type="button"
              onClick={handleMoveForward}
              disabled={isGameOver || isSectorCleared}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.6rem 0.95rem',
                borderRadius: '10px',
                background: 'rgba(34, 197, 94, 0.15)',
                border: '1px solid rgba(34, 197, 94, 0.4)',
                color: '#86efac',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
              title="Avançar policial no corredor até o bandido (Tecla D ou Seta Direita)"
            >
              <span>Avançar Passo [D] ▶️</span>
            </button>

            {/* Botão Alternar Mira Laser */}
            <button
              type="button"
              onClick={handleToggleAim}
              disabled={isGameOver || isSectorCleared}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.6rem 0.95rem',
                borderRadius: '10px',
                background: isAiming ? 'rgba(239, 68, 68, 0.3)' : 'rgba(255, 255, 255, 0.08)',
                border: isAiming ? '1.5px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.2)',
                color: isAiming ? '#fca5a5' : '#cbd5e1',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
              title="Ligar mira laser red dot no bandido (Tecla W)"
            >
              <Crosshair size={16} color={isAiming ? '#ef4444' : '#ffffff'} />
              <span>{isAiming ? '🔴 Mira Laser [ON]' : '🎯 Mirar [W]'}</span>
            </button>

            {/* Botão Erguer Escudo Balístico */}
            <button
              type="button"
              onClick={handleRaiseShield}
              disabled={isGameOver || isSectorCleared || isShieldActive}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.6rem 0.95rem',
                borderRadius: '10px',
                background: isShieldActive ? 'rgba(56, 189, 248, 0.35)' : 'rgba(56, 189, 248, 0.15)',
                border: isShieldActive ? '1.5px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.3)',
                color: '#7dd3fc',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: isShieldActive ? 'default' : 'pointer'
              }}
              title="Erguer escudo balístico para bloquear tiros (Tecla E)"
            >
              <ShieldCheck size={16} color="#38bdf8" />
              <span>{isShieldActive ? '🛡️ Escudo Ativo!' : '🛡️ Escudo [E]'}</span>
            </button>

            {/* SUPER BOTÃO GIGANTE: PUXAR GATILHO / ATIRAR NA HORA */}
            <button
              type="button"
              onClick={handleManualShoot}
              disabled={isGameOver || isSectorCleared || tacticalAmmo <= 0}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.7rem 1.6rem',
                borderRadius: '12px',
                background: tacticalAmmo > 0 
                  ? 'linear-gradient(135deg, #c9a26b 0%, #d97706 50%, #b45309 100%)' 
                  : 'rgba(255, 255, 255, 0.08)',
                border: tacticalAmmo > 0 ? '2px solid #fef08a' : '1px solid rgba(255, 255, 255, 0.15)',
                color: tacticalAmmo > 0 ? '#0f172a' : '#64748b',
                fontWeight: 900,
                fontSize: '0.98rem',
                letterSpacing: '0.04em',
                cursor: tacticalAmmo > 0 ? 'pointer' : 'not-allowed',
                boxShadow: tacticalAmmo > 0 ? '0 0 20px rgba(201, 162, 107, 0.7)' : 'none',
                transform: isCopFiring ? 'scale(0.97)' : 'scale(1)',
                transition: 'all 0.15s ease'
              }}
              title="Disparar a pistola militar contra o bandido (Barra de Espaço)"
            >
              <span style={{ fontSize: '1.25rem' }}>💥</span>
              <span>PUXAR GATILHO (POW!) [Espaço]</span>
              <span style={{
                background: '#0f172a',
                color: '#e2c396',
                padding: '0.15rem 0.5rem',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 900
              }}>
                {tacticalAmmo}
              </span>
            </button>
          </div>
        </div>

        {/* MINIMAPA DOS 4 SETORES DO LABIRINTO */}
        <div style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.6rem 1.25rem',
          background: 'rgba(5, 10, 7, 0.9)',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            {SECTORS.map((sec, idx) => {
              const isCurrent = sectorIdx === idx;
              const isCleared = sectorIdx > idx;

              return (
                <div
                  key={sec.code}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.3rem 0.65rem',
                    borderRadius: '8px',
                    background: isCurrent 
                      ? 'rgba(34, 197, 94, 0.25)' 
                      : isCleared 
                      ? 'rgba(21, 128, 61, 0.2)' 
                      : 'rgba(255, 255, 255, 0.04)',
                    border: isCurrent 
                      ? '1.5px solid #22c55e' 
                      : isCleared 
                      ? '1px solid #16a34a' 
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: isCurrent ? '#4ade80' : isCleared ? '#86efac' : '#94a3b8'
                  }}
                >
                  <span>{isCleared ? '✅' : isCurrent ? '🔫' : '🔒'}</span>
                  <span>{sec.name}</span>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: '0.74rem', color: '#e2c396', fontWeight: 800 }}>
            🔥 Combo: {streak}x Tiros Certeiros
          </div>
        </div>
      </div>

      {/* CONTEÚDO PRINCIPAL: PERGUNTA TÁTICA DA BANCA AOCP */}
      {currentQuestion && !isSectorCleared && !isGameOver && !isGameCompleted && (
        <div className="glass-panel" style={{
          padding: '1.5rem',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(16, 26, 20, 0.98), rgba(10, 18, 13, 0.98))',
          border: '1.5px solid rgba(34, 197, 94, 0.35)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
        }}>
          {/* Header da Pergunta */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{
                background: 'rgba(201, 162, 107, 0.2)',
                color: '#e2c396',
                fontSize: '0.72rem',
                fontWeight: 900,
                padding: '0.2rem 0.6rem',
                borderRadius: '6px',
                border: '1px solid rgba(201, 162, 107, 0.35)'
              }}>
                BANCA INSTITUTO AOCP
              </span>
              <span style={{
                background: 'rgba(34, 197, 94, 0.15)',
                color: '#4ade80',
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '0.2rem 0.6rem',
                borderRadius: '6px'
              }}>
                {currentQuestion.topicoEdital || currentQuestion.materiaNome || 'Conhecimentos do Edital PMPE'}
              </span>
            </div>

            <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700 }}>
              Alvo: Tiro {copProgress + 1} de {GOAL_SHOTS_PER_SECTOR}
            </div>
          </div>

          {/* Enunciado */}
          <h2 style={{
            fontSize: '1.08rem',
            lineHeight: 1.6,
            color: '#f8fafc',
            fontWeight: 800,
            margin: '0 0 1.25rem'
          }}>
            {currentQuestion.question}
          </h2>

          {/* Alternativas de Resposta */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {currentQuestion.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D', 'E'][idx] || `${idx + 1}`;
              const isChosen = selectedOption === idx;
              const isCorrect = isAnswered && idx === currentQuestion.correctIndex;
              const isWrong = isAnswered && isChosen && !isCorrect;

              let btnBg = 'rgba(255, 255, 255, 0.04)';
              let border = '1px solid rgba(255, 255, 255, 0.12)';
              let textColor = '#e2e8f0';

              if (isCorrect) {
                btnBg = 'rgba(34, 197, 94, 0.25)';
                border = '2px solid #22c55e';
                textColor = '#86efac';
              } else if (isWrong) {
                btnBg = 'rgba(239, 68, 68, 0.25)';
                border = '2px solid #ef4444';
                textColor = '#fca5a5';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleAnswer(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.9rem 1.15rem',
                    borderRadius: '12px',
                    background: btnBg,
                    border: border,
                    color: textColor,
                    cursor: isAnswered ? 'default' : 'pointer',
                    textAlign: 'left',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    transition: 'all 0.2s ease',
                    boxShadow: isCorrect ? '0 0 15px rgba(34, 197, 94, 0.35)' : 'none'
                  }}
                >
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: isCorrect 
                      ? '#22c55e' 
                      : isWrong 
                      ? '#ef4444' 
                      : 'rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    flexShrink: 0
                  }}>
                    {letter}
                  </div>
                  <span style={{ flex: 1 }}>{opt}</span>
                  {isCorrect && <CheckCircle2 size={20} color="#22c55e" />}
                  {isWrong && <XCircle size={20} color="#ef4444" />}
                </button>
              );
            })}
          </div>

          {/* JUSTIFICATIVA PEDAGÓGICA & BOTÃO DE AVANÇO */}
          {isAnswered && (
            <div style={{
              marginTop: '1.25rem',
              padding: '1.15rem 1.35rem',
              borderRadius: '12px',
              background: selectedOption === currentQuestion.correctIndex 
                ? 'rgba(34, 197, 94, 0.12)' 
                : 'rgba(239, 68, 68, 0.12)',
              border: selectedOption === currentQuestion.correctIndex 
                ? '1.5px solid rgba(34, 197, 94, 0.4)' 
                : '1.5px solid rgba(239, 68, 68, 0.4)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <Crosshair size={18} color={selectedOption === currentQuestion.correctIndex ? '#4ade80' : '#f87171'} />
                <span style={{
                  fontWeight: 900,
                  fontSize: '0.88rem',
                  color: selectedOption === currentQuestion.correctIndex ? '#4ade80' : '#f87171'
                }}>
                  {selectedOption === currentQuestion.correctIndex 
                    ? '🎯 TIRO CERTO! INIMIGO ATINGIDO!' 
                    : '🚨 ALERTA: FOGO INIMIGO ABSORVIDO PELO COLETE!'}
                </span>
              </div>

              <p style={{ margin: 0, fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                {currentQuestion.explanation || 'Mantenha a atenção à pegadinha literal da banca Instituto AOCP.'}
              </p>

              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={pickNextQuestion}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.7rem 1.4rem',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.88rem',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 6px 15px rgba(34, 197, 94, 0.35)'
                  }}
                >
                  <span>Avançar no Corredor</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TELA DE SETOR LIBERADO (VITÓRIA NO SETOR) */}
      {isSectorCleared && (
        <div className="glass-panel" style={{
          textAlign: 'center',
          padding: '2.5rem 1.5rem',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, rgba(20, 83, 45, 0.95), rgba(10, 40, 22, 0.98))',
          border: '2px solid #22c55e',
          boxShadow: '0 0 35px rgba(34, 197, 94, 0.4)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🚪🔓</div>
          <span style={{
            background: 'rgba(34, 197, 94, 0.25)',
            color: '#4ade80',
            fontWeight: 900,
            fontSize: '0.78rem',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            border: '1px solid #22c55e',
            textTransform: 'uppercase'
          }}>
            SETOR NEUTRALIZADO COM SUCESSO!
          </span>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#ffffff', margin: '0.8rem 0 0.35rem' }}>
            Portão Aberto: {currentSector.name} Limpo!
          </h2>
          <p style={{ color: '#86efac', fontSize: '0.92rem', maxWidth: '520px', margin: '0 auto 1.5rem' }}>
            Excelente disparo, recruta! O bandido deste perímetro foi contido e o caminho está seguro para invadir a próxima ala do labirinto.
          </p>

          <button
            type="button"
            onClick={handleNextSector}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.95rem 2rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #c9a26b 0%, #d97706 100%)',
              color: '#0f172a',
              fontWeight: 900,
              fontSize: '1rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(201, 162, 107, 0.4)'
            }}
          >
            <span>Invadir Próximo Setor</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}

      {/* TELA DE GAME OVER (4 COLETES ROMPIDOS) */}
      {isGameOver && (
        <div className="glass-panel" style={{
          textAlign: 'center',
          padding: '2.5rem 1.5rem',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, rgba(80, 15, 15, 0.95), rgba(40, 8, 8, 0.98))',
          border: '2px solid #ef4444',
          boxShadow: '0 0 35px rgba(239, 68, 68, 0.4)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🚨🛡️</div>
          <span style={{
            background: 'rgba(239, 68, 68, 0.25)',
            color: '#f87171',
            fontWeight: 900,
            fontSize: '0.78rem',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            border: '1px solid #ef4444',
            textTransform: 'uppercase'
          }}>
            EMBOSCADA NO LABIRINTO!
          </span>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#ffffff', margin: '0.8rem 0 0.35rem' }}>
            Todos os 4 Coletes Foram Rompidos
          </h2>
          <p style={{ color: '#fca5a5', fontSize: '0.92rem', maxWidth: '520px', margin: '0 auto 1.5rem' }}>
            O fogo inimigo superou suas defesas táticas. Reorganize seus conhecimentos das disciplinas do edital e tente a incursão novamente!
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem' }}>
            <button
              type="button"
              onClick={handleRestart}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.85rem 1.6rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.92rem',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <RotateCcw size={16} />
              <span>Tentar Incursão Novamente</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              style={{
                padding: '0.85rem 1.4rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.92rem',
                cursor: 'pointer'
              }}
            >
              Voltar ao Quartel
            </button>
          </div>
        </div>
      )}

      {/* TELA DE LABIRINTO COMPLETO (VITÓRIA TOTAL) */}
      {isGameCompleted && (
        <div className="glass-panel" style={{
          textAlign: 'center',
          padding: '2.8rem 1.5rem',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, rgba(20, 83, 45, 0.98), rgba(10, 40, 22, 0.98))',
          border: '2px solid #c9a26b',
          boxShadow: '0 0 45px rgba(201, 162, 107, 0.5)'
        }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>🏆👮‍♂️</div>
          <span style={{
            background: 'rgba(201, 162, 107, 0.25)',
            color: '#e2c396',
            fontWeight: 900,
            fontSize: '0.82rem',
            padding: '0.25rem 0.85rem',
            borderRadius: '20px',
            border: '1px solid #c9a26b',
            textTransform: 'uppercase'
          }}>
            MISSÃO CUMPRIDA • LABIRINTO DOMINADO!
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#ffffff', margin: '0.8rem 0 0.35rem' }}>
            Todas as Fases Foram Conquistadas!
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '0.95rem', maxWidth: '540px', margin: '0 auto 1.5rem' }}>
            Você cruzou todos os 4 setores do labirinto tático, neutralizou os alvos armados e demonstrou pontaria afiada no conteúdo da banca AOCP!
          </p>

          <button
            type="button"
            onClick={() => {
              onFinishGame({
                title: 'Labirinto Tático Policial',
                score,
                xpEarned: xp,
                statsDetail: [
                  { label: 'Setores Conquistados', value: '4 / 4 Setores' },
                  { label: 'Pontuação Tática', value: score },
                  { label: 'XP Conquistado', value: `+${xp} XP` },
                  { label: 'Coletes Restantes', value: `${lives} / ${MAX_LIVES}` }
                ]
              });
            }}
            style={{
              padding: '0.95rem 2.2rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #c9a26b 0%, #d97706 100%)',
              color: '#0f172a',
              fontWeight: 900,
              fontSize: '1rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(201, 162, 107, 0.4)'
            }}
          >
            Registrar Conquista e Voltar ao Quartel
          </button>
        </div>
      )}
    </div>
  );
};
