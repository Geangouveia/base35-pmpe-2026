import React, { useState, useRef, useEffect } from 'react';
import { 
  Volume2, VolumeX, Trophy, PlusCircle, Flame, Sparkles, LogOut, UserCheck, 
  ShieldCheck, Calendar, FileText, MessageSquare, BookOpen, 
  Target, Award, Gamepad2, ChevronDown, ChevronUp, Zap, Swords, PenTool, Radar,
  Headphones, AlertTriangle, Activity, Mic, MicOff, Clock, Lock, Flag
} from 'lucide-react';
import type { PlayerStats } from '../types/game';
import { sound } from '../utils/sound';
import { StreakFlame } from './StreakFlame';
import { PmpeBrasaoLogo } from './PmpeBrasaoLogo';
import { isMasterUser } from '../utils/authManager';
import { formatStudyDuration } from '../utils/platformTracker';
import {
  testIronicVoice,
  getIronicVoiceStyle,
  toggleIronicVoiceStyle,
  IRONIC_VOICE_STYLE_EVENT,
  type IronicVoiceStyle
} from '../utils/ironicVoice';

interface HeaderProps {
  stats: PlayerStats;
  isMuted: boolean;
  onToggleMute: () => void;
  isIronicVoiceOn?: boolean;
  onToggleIronicVoice?: () => void;
  timeTodaySeconds?: number;
  totalTimeSeconds?: number;
  onOpenStudyReport?: () => void;
  onOpenAchievements: () => void;
  onOpenDeckCreator: () => void;
  onResetToHome: () => void;
  userName?: string;
  onLogout?: () => void;
  onOpenAnalytics?: () => void;
  onOpenDuel?: () => void;
  onOpenMotivation?: () => void;
  onOpenCommanderAccess?: () => void;
  pendingUsersCount?: number;
  onOpenQuestionReportsInbox?: () => void;
  openQuestionReportsCount?: number;
  onOpenSchedule?: () => void;
  onOpenPdfExport?: () => void;
  onOpenOrders?: () => void;
  onOpenLawBooklet?: () => void;
  onOpenCompetition?: () => void;
  onOpenMistakes?: () => void;
  mistakesCount?: number;
  onOpenSundaySimulado?: () => void;
  isRondaNoturnaActive?: boolean;
  onOpenActionGame?: () => void;
  onOpenInvestorPitch?: () => void;
  onOpenRlmGuide?: () => void;
  onOpenRedacao?: () => void;
  onOpenRadar?: () => void;
  onOpenFlashcards?: () => void;
  onOpenTaf?: () => void;
  hasPaidTafAccess?: boolean;
  onOpenPegadinhas?: () => void;
  onOpenCertificate?: () => void;
  onOpenRetaFinal?: () => void;
  onOpenPodcast?: () => void;
  onOpenVoiceStudio?: () => void;
  hasBase35Update?: boolean;
  onRequestUpgrade?: (featureLabel: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  stats,
  isMuted,
  onToggleMute,
  isIronicVoiceOn = true,
  onToggleIronicVoice,
  timeTodaySeconds = 0,
  totalTimeSeconds = 0,
  onOpenStudyReport,
  onOpenAchievements,
  onOpenDeckCreator,
  onResetToHome,
  userName,
  onLogout,
  onOpenAnalytics,
  onOpenDuel,
  onOpenMotivation,
  onOpenCommanderAccess,
  pendingUsersCount,
  onOpenQuestionReportsInbox,
  openQuestionReportsCount,
  onOpenSchedule,
  onOpenPdfExport,
  onOpenOrders,
  onOpenLawBooklet,
  onOpenCompetition,
  onOpenMistakes,
  mistakesCount = 0,
  onOpenSundaySimulado,
  isRondaNoturnaActive = false,
  onOpenActionGame,
  onOpenInvestorPitch,
  onOpenRlmGuide,
  onOpenRedacao,
  onOpenRadar,
  onOpenFlashcards,
  onOpenTaf,
  hasPaidTafAccess = false,
  onOpenPegadinhas,
  onOpenCertificate,
  onOpenRetaFinal,
  onOpenPodcast,
  onOpenVoiceStudio,
  hasBase35Update = true,
  onRequestUpgrade,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [voiceStyle, setVoiceStyle] = useState<IronicVoiceStyle>(() => getIronicVoiceStyle());
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onStyleChange = (ev: Event) => {
      const ce = ev as CustomEvent<IronicVoiceStyle>;
      if (ce.detail === 'real' || ce.detail === 'sargento') {
        setVoiceStyle(ce.detail);
      }
    };
    window.addEventListener(IRONIC_VOICE_STYLE_EVENT, onStyleChange);
    return () => window.removeEventListener(IRONIC_VOICE_STYLE_EVENT, onStyleChange);
  }, []);

  // Fecha o menu suspenso ao clicar fora dele
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Cálculo de XP para o próximo nível (100 XP por nível com escala suave)
  const xpCurrentLevel = stats.xp % 100;
  const xpPercentage = Math.min(100, Math.max(0, xpCurrentLevel));
  const unlockedBadgesCount = stats.achievements.filter(a => a.unlocked).length;

  return (
    <header className="main-header" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      {/* LINHA 1: IDENTIDADE & UTILIDADES DO RECRUTA */}
      <div className="header-brand-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem', width: '100%' }}>
        {/* Lado Esquerdo: Marca & Logo Oficial BASE 35 • P. SANTOS */}
        <div 
          className="brand-section" 
          onClick={() => {
            sound.playClick();
            onResetToHome();
          }}
          title="Voltar ao Menu Principal"
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.2s ease'
          }}>
            <PmpeBrasaoLogo size={46} showText={false} />
          </div>
          <div>
            <div className="brand-title">
              BASE 35
              <span className="brand-badge">
                P. SANTOS
              </span>
            </div>
            <div style={{ fontSize: '0.76rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span>Preparatório PMPE 2026 • Instituto AOCP</span>
              <span style={{ color: 'rgba(197, 202, 210, 0.25)' }}>•</span>
              <span style={{ fontSize: '0.68rem', color: '#6b7280' }}>Powered by</span>
              <span style={{
                fontFamily: '"Caveat", "Dancing Script", cursive',
                fontSize: '1.05rem',
                fontWeight: 900,
                color: '#c9a26b',
                textShadow: '0 0 8px rgba(201, 162, 107, 0.4)',
                lineHeight: 1
              }}>
                GEAN
              </span>
            </div>
          </div>
        </div>

        {/* Lado Direito: Ações de Utilidade (Tema Espartano BASE 35: Obsidiana, Aço & Bronze) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {userName && (
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.38rem 0.75rem',
                borderRadius: '10px',
                background: 'rgba(197, 202, 210, 0.05)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                fontSize: '0.78rem',
                color: '#f3f4f6',
                fontWeight: 700
              }}
              title={`Guerreiro autenticado: ${userName}`}
            >
              <span className="live-pulse-dot" title="Sessão online em tempo real" />
              <UserCheck size={14} color="#c9a26b" />
              <span>{userName}</span>
            </div>
          )}

          {/* Botão de Comando militar (Apenas Master Gean) */}
          {isMasterUser(userName || '') && onOpenCommanderAccess && (
            <button 
              className="btn-secondary"
              style={{
                padding: '0.4rem 0.8rem',
                fontSize: '0.8rem',
                borderRadius: '10px',
                background: (pendingUsersCount && pendingUsersCount > 0)
                  ? 'linear-gradient(135deg, rgba(220, 38, 38, 0.25) 0%, rgba(185, 28, 28, 0.2) 100%)'
                  : 'rgba(201, 162, 107, 0.1)',
                borderColor: (pendingUsersCount && pendingUsersCount > 0)
                  ? '#dc2626'
                  : 'rgba(201, 162, 107, 0.48)',
                color: (pendingUsersCount && pendingUsersCount > 0) ? '#fca5a5' : '#e2c396',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: (pendingUsersCount && pendingUsersCount > 0)
                  ? '0 0 15px rgba(220, 38, 38, 0.35)'
                  : 'none'
              }}
              onClick={() => {
                sound.playClick();
                onOpenCommanderAccess();
              }}
              title="Painel de Comando & Monitoramento em Tempo Real (Exclusivo Comandante Gean)"
            >
              <ShieldCheck size={15} color={pendingUsersCount && pendingUsersCount > 0 ? '#ef4444' : '#c9a26b'} />
              <span>Comando {pendingUsersCount && pendingUsersCount > 0 ? `(${pendingUsersCount})` : ''}</span>
            </button>
          )}

          {/* Caixa Exclusiva de Erros nas Questões (Apenas Comandante Gean) */}
          {isMasterUser(userName || '') && onOpenQuestionReportsInbox && (
            <button
              className="btn-secondary"
              style={{
                padding: '0.4rem 0.78rem',
                fontSize: '0.78rem',
                borderRadius: '10px',
                background: (openQuestionReportsCount && openQuestionReportsCount > 0)
                  ? 'linear-gradient(135deg, rgba(249, 115, 22, 0.34), rgba(220, 38, 38, 0.28))'
                  : 'rgba(249, 115, 22, 0.14)',
                borderColor: (openQuestionReportsCount && openQuestionReportsCount > 0)
                  ? '#fb923c'
                  : 'rgba(251, 146, 60, 0.45)',
                color: '#ffedd5',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                boxShadow: (openQuestionReportsCount && openQuestionReportsCount > 0)
                  ? '0 0 16px rgba(249, 115, 22, 0.45)'
                  : 'none'
              }}
              onClick={() => {
                sound.playClick();
                onOpenQuestionReportsInbox();
              }}
              title="Caixa de Erros nas Questões reportados pelos alunos (Exclusivo Comandante Gean)"
            >
              <Flag size={14} color="#fb923c" />
              <span>
                Caixa Erros{openQuestionReportsCount && openQuestionReportsCount > 0 ? ` (${openQuestionReportsCount})` : ''}
              </span>
            </button>
          )}

          {/* Dúvidas e Pedidos */}
          {onOpenOrders && (
            <button
              className="icon-btn"
              style={{
                background: 'rgba(197, 202, 210, 0.05)',
                borderColor: 'rgba(201, 162, 107, 0.32)',
                color: '#c9a26b'
              }}
              onClick={() => {
                sound.playClick();
                onOpenOrders();
              }}
              title="Canal de Pedidos & Dúvidas com o Comandante Gean"
            >
              <MessageSquare size={17} color="#c9a26b" />
            </button>
          )}

          {/* Conquistas e Medalhas */}
          <button 
            className="icon-btn" 
            style={{
              background: 'rgba(197, 202, 210, 0.05)',
              borderColor: 'rgba(201, 162, 107, 0.32)',
              color: '#c9a26b'
            }}
            onClick={() => {
              sound.playClick();
              onOpenAchievements();
            }}
            title="Conquistas e Medalhas Militares"
          >
            <Trophy size={17} color="#c9a26b" />
            {unlockedBadgesCount > 0 && (
              <span className="badge-counter" style={{ background: '#b91c1c', color: '#ffffff' }}>{unlockedBadgesCount}</span>
            )}
          </button>

          {/* Toggle Voz Irônica Motivacional ao Errar */}
          {onToggleIronicVoice && (
            <button
              className="icon-btn"
              style={{
                background: !hasBase35Update
                  ? 'rgba(201, 162, 107, 0.08)'
                  : isIronicVoiceOn
                    ? 'rgba(201, 162, 107, 0.14)'
                    : 'rgba(197, 202, 210, 0.04)',
                borderColor: !hasBase35Update
                  ? 'rgba(201, 162, 107, 0.38)'
                  : isIronicVoiceOn
                    ? 'rgba(201, 162, 107, 0.55)'
                    : 'rgba(197, 202, 210, 0.2)',
                color: isIronicVoiceOn ? '#e2c396' : '#6b7280'
              }}
              onClick={() => {
                if (!hasBase35Update) {
                  sound.playError();
                  onRequestUpgrade?.('Sargento BASE 35 (74 Áudios Masculinos PT-BR)');
                  return;
                }
                onToggleIronicVoice();
              }}
              title={
                !hasBase35Update
                  ? '🔒 Sargento BASE 35 — Clique para desbloquear'
                  : isIronicVoiceOn
                    ? `Sargento BASE 35 (${voiceStyle === 'real' ? 'Voz Real' : 'Áudio PT-BR'}): ATIVO (clique para desativar)`
                    : 'Sargento BASE 35: DESATIVADO (clique para ativar)'
              }
            >
              {!hasBase35Update ? (
                <Lock size={16} color="#e2c396" />
              ) : isIronicVoiceOn ? (
                <Mic size={17} color="#e2c396" />
              ) : (
                <MicOff size={17} color="#6b7280" />
              )}
            </button>
          )}

          {/* Som Ativo/Mudo */}
          <button 
            className="icon-btn" 
            style={{
              background: 'rgba(197, 202, 210, 0.05)',
              borderColor: 'rgba(201, 162, 107, 0.32)',
              color: '#c9a26b'
            }}
            onClick={onToggleMute}
            title={isMuted ? 'Ativar Efeitos Sonoros' : 'Mutar Sons'}
          >
            {isMuted ? <VolumeX size={17} color="var(--text-dim)" /> : <Volume2 size={17} color="#c9a26b" />}
          </button>

          {/* Sair do Jogo */}
          {onLogout && (
            <button
              className="header-logout-btn"
              style={{
                background: 'rgba(185, 28, 28, 0.16)',
                borderColor: 'rgba(220, 38, 38, 0.38)',
                color: '#fca5a5'
              }}
              onClick={() => {
                sound.playClick();
                onLogout();
              }}
              title="Encerrar Sessão / Sair do Jogo"
            >
              <LogOut size={15} />
              <span>Sair</span>
            </button>
          )}
        </div>
      </div>

      {/* DIVISÓRIA METÁLICA BASE 35 (AÇO & BRONZE) */}
      <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(201, 162, 107, 0.42) 0%, rgba(197, 202, 210, 0.22) 52%, transparent 100%)' }} />

      {/* LINHA 2: HUD DO GUERREIRO & AÇÕES OPERACIONAIS PRINCIPAIS */}
      <div className="player-hud" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem', width: '100%' }}>
        {/* Esquerda: Nível & Barra de XP + Fogo Sagrado + Tempo na Plataforma */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div 
            className="hud-stat-pill" 
            title={`Nível Espartano ${stats.level} • ${xpCurrentLevel}/100 XP (Cada questão correta eleva o XP)`}
            style={{
              background: 'linear-gradient(135deg, rgba(20, 21, 26, 0.96) 0%, rgba(11, 12, 15, 0.98) 100%)',
              border: '1px solid rgba(201, 162, 107, 0.35)',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.5)',
              padding: '0.45rem 0.85rem'
            }}
          >
            <div style={{
              width: '26px',
              height: '26px',
              borderRadius: '7px',
              background: 'linear-gradient(135deg, #d7b27c, #946f40)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 10px rgba(201, 162, 107, 0.32)'
            }}>
              <Sparkles size={15} color="#080809" />
            </div>
            <div className="xp-progress-bar-wrap" style={{ minWidth: '125px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', gap: '0.5rem' }}>
                <span style={{ color: '#e2c396', fontWeight: 900, letterSpacing: '0.04em' }}>NÍVEL {stats.level}</span>
                <span style={{ color: '#9ca3af', fontWeight: 700 }}>{xpCurrentLevel}/100 XP</span>
              </div>
              <div className="xp-bar-track" style={{ height: '6px', background: 'rgba(0, 0, 0, 0.65)' }}>
                <div 
                  className="xp-bar-fill" 
                  style={{ 
                    width: `${xpPercentage}%`,
                    background: 'linear-gradient(90deg, #8a6539 0%, #c9a26b 65%, #e2c396 100%)',
                    boxShadow: '0 0 10px rgba(201, 162, 107, 0.45)'
                  }} 
                />
              </div>
            </div>
          </div>

          {/* Fogo Sagrado / Dias Ativos */}
          <StreakFlame days={stats.streakDays} size="sm" />

          {/* Tempo Permanente Acumulado na Conta + Hoje (Clicável para abrir o Relatório Completo) */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenStudyReport?.();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.42rem',
              padding: '0.42rem 0.82rem',
              borderRadius: '30px',
              background: 'rgba(20, 21, 26, 0.94)',
              border: '1px solid rgba(201, 162, 107, 0.42)',
              fontSize: '0.76rem',
              color: '#e5e7eb',
              fontWeight: 800,
              cursor: onOpenStudyReport ? 'pointer' : 'default'
            }}
            title="Tempo total acumulado na sua conta (nunca zera!) — Clique para abrir seu Relatório Completo de Estudos e Entradas/Saídas"
          >
            <Clock size={14} color="#c9a26b" />
            <span style={{ color: '#9ca3af', fontWeight: 700 }}>Total:</span>
            <span style={{ color: '#e2c396', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>
              {formatStudyDuration(Math.max(totalTimeSeconds, timeTodaySeconds))}
            </span>
            <span style={{ color: 'rgba(255,255,255,0.22)' }}>|</span>
            <span style={{ color: '#86efac', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
              Hoje {formatStudyDuration(timeTodaySeconds)}
            </span>
          </button>
        </div>

        {/* Direita: Ações Prioritárias & Menu Tático Suspenso */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          {/* QG da Redação PMPE */}
          {onOpenRedacao && (
            <button 
              className="btn-secondary"
              style={{
                padding: '0.48rem 0.95rem',
                fontSize: '0.84rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(20, 22, 28, 0.98) 0%, rgba(12, 13, 17, 0.98) 100%)',
                borderColor: 'rgba(201, 162, 107, 0.45)',
                color: '#f4f4f5',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                cursor: 'pointer'
              }}
              onClick={() => {
                sound.playClick();
                onOpenRedacao();
              }}
              title="QG da Redação PMPE: Folha Pautada Oficial (20-30 Linhas), Temas Quentes e Modelos Coringa"
            >
              <PenTool size={16} color="#c9a26b" />
              <span>✍️ Redação PMPE</span>
            </button>
          )}

          {/* Raio-X Radar de Fraquezas */}
          {onOpenRadar && (
            <button 
              className="btn-secondary"
              style={{
                padding: '0.48rem 0.95rem',
                fontSize: '0.84rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(20, 22, 28, 0.98) 0%, rgba(12, 13, 17, 0.98) 100%)',
                borderColor: 'rgba(201, 162, 107, 0.45)',
                color: '#f4f4f5',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                cursor: 'pointer'
              }}
              onClick={() => {
                sound.playClick();
                onOpenRadar();
              }}
              title="Raio-X de Proficiência: Gráfico Radar de Fraquezas nas 8 Matérias do Edital AOCP"
            >
              <Radar size={16} color="#c9a26b" />
              <span>🕸️ Radar AOCP</span>
            </button>
          )}

          {/* MENU TÁTICO ORGANIZADO (PADRÃO BOPE - ALINHADO & COMPACTO) */}
          <div ref={menuRef} style={{ position: 'relative' }}>
            <button
              onClick={() => {
                sound.playClick();
                setIsMenuOpen(!isMenuOpen);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.48rem 0.95rem',
                borderRadius: '10px',
                background: isMenuOpen 
                  ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.25) 0%, rgba(185, 28, 28, 0.25) 100%)' 
                  : 'linear-gradient(135deg, #111319 0%, #0a0b0e 100%)',
                border: isMenuOpen ? '1.5px solid #c9a26b' : '1px solid rgba(201, 162, 107, 0.45)',
                color: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 800,
                cursor: 'pointer',
                boxShadow: isMenuOpen ? '0 0 15px rgba(201, 162, 107, 0.35)' : '0 2px 8px rgba(0,0,0,0.6)',
                transition: 'all 0.2s ease'
              }}
              title="Acesse todas as ferramentas táticas do aplicativo em um só lugar"
            >
              <Zap size={16} color="#c9a26b" />
              <span style={{ letterSpacing: '0.04em' }}>Menu Tático</span>
              {isMenuOpen ? <ChevronUp size={15} color="#c9a26b" /> : <ChevronDown size={15} color="#a1a1aa" />}
            </button>

            {/* PAINEL DROPDOWN SUSPENSO (BOPE MILITAR: PRETO, DOURADO, VERMELHO E BRANCO) */}
            {isMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  width: '340px',
                  maxWidth: '92vw',
                  maxHeight: 'min(80vh, 640px)',
                  overflowY: 'auto',
                  background: 'linear-gradient(180deg, #0d0f15 0%, #06070a 100%)',
                  border: '1.5px solid rgba(201, 162, 107, 0.45)',
                  borderRadius: '14px',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.95), 0 0 25px rgba(201, 162, 107, 0.15)',
                  backdropFilter: 'blur(20px)',
                  padding: '0.85rem',
                  zIndex: 9999,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  animation: 'fadeIn 0.15s ease'
                }}
              >
                {/* GRUPO 1: ESTUDO & CADERNOS */}
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#c9a26b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <BookOpen size={13} color="#c9a26b" />
                    <span>Estudos & Legislação</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {onOpenRedacao && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenRedacao();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#f4f4f5',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <PenTool size={15} color="#c9a26b" />
                          <span>QG da Redação PMPE</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#946f40', color: '#07080a', fontWeight: 900 }}>
                          20-30 LINHAS
                        </span>
                      </button>
                    )}

                    {onOpenRadar && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenRadar();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#f4f4f5',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Radar size={15} color="#c9a26b" />
                          <span>Radar de Fraquezas AOCP</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#946f40', color: '#07080a', fontWeight: 900 }}>
                          RAIO-X
                        </span>
                      </button>
                    )}

                    {onOpenPegadinhas && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenPegadinhas();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(185, 28, 28, 0.15)',
                          border: '1px solid rgba(220, 38, 38, 0.4)',
                          color: '#fca5a5',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <AlertTriangle size={15} color="#dc2626" />
                          <span>Pegadinhas da AOCP</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#dc2626', color: '#ffffff', fontWeight: 900 }}>
                          ARMADILHAS
                        </span>
                      </button>
                    )}

                    {onOpenPodcast && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenPodcast();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#f4f4f5',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Headphones size={15} color="#c9a26b" />
                          <span>Podcast Tático PMPE</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#946f40', color: '#07080a', fontWeight: 900 }}>
                          8 AULAS
                        </span>
                      </button>
                    )}

                    {onOpenFlashcards && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenFlashcards();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#f4f4f5',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Zap size={15} color="#c9a26b" />
                          <span>Flashcards Táticos</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#946f40', color: '#07080a', fontWeight: 900 }}>
                          MNEMÔNICOS
                        </span>
                      </button>
                    )}
                    {onOpenLawBooklet && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenLawBooklet();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.25)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <BookOpen size={15} color="#e2c396" />
                          <span>Caderno de Leis Secas</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.25)', color: '#e2c396', fontWeight: 800 }}>
                          VADE MECUM
                        </span>
                      </button>
                    )}

                    {onOpenRlmGuide && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenRlmGuide();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.25)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <BookOpen size={15} color="#c9a26b" />
                          <span>Guia Raciocínio Lógico (RLM)</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#d97706', color: '#000000', fontWeight: 900 }}>
                          MANÉ & TABELA
                        </span>
                      </button>
                    )}

                    {onOpenMistakes && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenMistakes();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(220, 38, 38, 0.12)',
                          border: '1px solid rgba(220, 38, 38, 0.35)',
                          color: '#fee2e2',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Target size={15} color="#ef4444" />
                          <span>Caderno de Erros</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#dc2626', color: '#ffffff', fontWeight: 900 }}>
                          {mistakesCount || 0} FALHAS
                        </span>
                      </button>
                    )}

                    {onOpenSchedule && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenSchedule();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.25)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Calendar size={15} color="#e2c396" />
                          <span>Cronograma de Estudos</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.25)', color: '#e2c396', fontWeight: 800 }}>
                          VIP
                        </span>
                      </button>
                    )}

                    {onOpenPdfExport && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenPdfExport();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <FileText size={15} color="#e2e8f0" />
                          <span>Baixar Caderno em PDF</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'rgba(255, 255, 255, 0.15)', color: '#ffffff', fontWeight: 800 }}>
                          IMPRIMIR
                        </span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsMenuOpen(false);
                        onOpenDeckCreator();
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 0.65rem',
                        borderRadius: '8px',
                        background: 'rgba(201, 162, 107, 0.08)',
                        border: '1px solid rgba(201, 162, 107, 0.25)',
                        color: '#ffffff',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <PlusCircle size={15} color="#e2c396" />
                      <span>Criar / Importar Decks</span>
                    </button>
                  </div>
                </div>

                <div style={{ height: '1px', background: 'rgba(201, 162, 107, 0.2)' }} />

                {/* GRUPO 2: OPERAÇÕES & SIMULADOS */}
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Award size={13} color="#ef4444" />
                    <span>Simulados & Disputas</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {onOpenRetaFinal && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenRetaFinal();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.22) 0%, rgba(185, 28, 28, 0.28) 100%)',
                          border: '1px solid rgba(239, 68, 68, 0.5)',
                          color: '#fecaca',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left',
                          boxShadow: '0 0 12px rgba(220, 38, 38, 0.25)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Target size={15} color="#ef4444" />
                          <span>Operação Reta Final</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#dc2626', color: '#ffffff', fontWeight: 900 }}>
                          15 DIAS
                        </span>
                      </button>
                    )}

                    {onOpenTaf && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenTaf();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#f4f4f5',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Activity size={15} color={hasPaidTafAccess ? '#c9a26b' : '#f87171'} />
                          <span>Central TAF &amp; IA Coach</span>
                        </div>
                        <span
                          style={{
                            fontSize: '0.62rem',
                            padding: '0.1rem 0.35rem',
                            borderRadius: '4px',
                            background: hasPaidTafAccess ? '#22c55e' : 'rgba(239, 68, 68, 0.22)',
                            color: hasPaidTafAccess ? '#07080a' : '#fca5a5',
                            border: hasPaidTafAccess ? 'none' : '1px solid rgba(239, 68, 68, 0.45)',
                            fontWeight: 900
                          }}
                        >
                          {hasPaidTafAccess ? 'IA COACH' : '🔒 PAGANTES'}
                        </span>
                      </button>
                    )}

                    {onOpenCertificate && (
                      <button
                        onClick={() => {
                          sound.playMilitaryAchievement();
                          setIsMenuOpen(false);
                          onOpenCertificate();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#f4f4f5',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <ShieldCheck size={15} color="#e2c396" />
                          <span>Certificado Militar</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#d97706', color: '#000000', fontWeight: 900 }}>
                          A4 / DIPLOMA
                        </span>
                      </button>
                    )}
                    {onOpenSundaySimulado && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenSundaySimulado();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(220, 38, 38, 0.1)',
                          border: '1px solid rgba(220, 38, 38, 0.3)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Award size={15} color="#ef4444" />
                          <span>Simulado Oficial 60Q</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'rgba(220, 38, 38, 0.3)', color: '#fca5a5', fontWeight: 800 }}>
                          DOMINGO
                        </span>
                      </button>
                    )}

                    {onOpenDuel && (
                      <button
                        onClick={() => {
                          sound.playGunshot38();
                          setIsMenuOpen(false);
                          onOpenDuel();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.1)',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Swords size={15} color="#c9a26b" />
                          <span>Duelo 1 vs 1 do Pelotão</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#946f40', color: '#080809', fontWeight: 900 }}>
                          5 TIROS
                        </span>
                      </button>
                    )}

                    {onOpenStudyReport && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenStudyReport();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(34, 197, 94, 0.12)',
                          border: '1px solid rgba(34, 197, 94, 0.4)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Clock size={15} color="#4ade80" />
                          <span>Meu Relatório de Tempo & Sessões</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#15803d', color: '#dcfce7', fontWeight: 900 }}>
                          HISTÓRICO
                        </span>
                      </button>
                    )}

                    {onOpenAnalytics && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenAnalytics();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.28)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Activity size={15} color="#e2c396" />
                          <span>Estatísticas do Pelotão (Ao Vivo)</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'rgba(34, 197, 94, 0.22)', color: '#86efac', fontWeight: 900 }}>
                          AO VIVO
                        </span>
                      </button>
                    )}

                    {isMasterUser(userName || '') && onOpenInvestorPitch && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenInvestorPitch();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.2) 0%, rgba(220, 38, 38, 0.2) 100%)',
                          border: '1px solid rgba(201, 162, 107, 0.5)',
                          color: '#e2c396',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Award size={15} color="#e2c396" />
                          <span>Pitch do Investidor (Restrito)</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#c9a26b', color: '#000000', fontWeight: 900 }}>
                          COMANDO
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                <div style={{ height: '1px', background: 'rgba(201, 162, 107, 0.2)' }} />

                {/* GRUPO 3: DESCOMPRESSÃO */}
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#f8fafc', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Gamepad2 size={13} color="#f8fafc" />
                    <span>Descompressão & Moral</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {onOpenActionGame && (
                      <button
                        onClick={() => {
                          sound.playGunshot38();
                          setIsMenuOpen(false);
                          onOpenActionGame();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(220, 38, 38, 0.1)',
                          border: '1px solid rgba(220, 38, 38, 0.3)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Gamepad2 size={15} color="#ef4444" />
                          <span>Operação Rua 16-Bit</span>
                        </div>
                        <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'rgba(220, 38, 38, 0.3)', color: '#fca5a5' }}>
                          SNES
                        </span>
                      </button>
                    )}

                    {onOpenVoiceStudio && (
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          if (!hasBase35Update) {
                            sound.playError();
                            onRequestUpgrade?.('Estúdio de Áudio BASE 35');
                            return;
                          }
                          sound.playClick();
                          onOpenVoiceStudio();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.2), rgba(220, 38, 38, 0.16))',
                          border: '1px solid rgba(201, 162, 107, 0.5)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {hasBase35Update ? <Mic size={15} color="#e2c396" /> : <Lock size={14} color="#e2c396" />}
                          <span>Gravar / Enviar Voz Real</span>
                        </div>
                        <span style={{ fontSize: '0.6rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: '#c9a26b', color: '#07080a', fontWeight: 900 }}>
                          {hasBase35Update ? 'ESTÚDIO' : '🔒 BASE 35'}
                        </span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        if (!hasBase35Update) {
                          sound.playError();
                          onRequestUpgrade?.('Sargento BASE 35 (74 Áudios Masculinos PT-BR)');
                          return;
                        }
                        testIronicVoice(userName, voiceStyle);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.5rem 0.65rem',
                        borderRadius: '8px',
                        background: 'rgba(220, 38, 38, 0.14)',
                        border: '1px solid rgba(239, 68, 68, 0.45)',
                        color: '#fecaca',
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {hasBase35Update ? <Mic size={15} color="#f87171" /> : <Lock size={14} color="#f87171" />}
                        <span>Testar Cobrança de Quartel</span>
                      </div>
                      <span style={{ fontSize: '0.62rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: !hasBase35Update ? '#c9a26b' : isIronicVoiceOn ? '#dc2626' : 'rgba(255,255,255,0.12)', color: !hasBase35Update ? '#07080a' : '#ffffff', fontWeight: 900 }}>
                        {!hasBase35Update ? '🔒 BASE 35' : isIronicVoiceOn ? 'ATIVA' : 'OFF'}
                      </span>
                    </button>

                    {onOpenMotivation && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setIsMenuOpen(false);
                          onOpenMotivation();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '8px',
                          background: 'rgba(201, 162, 107, 0.08)',
                          border: '1px solid rgba(201, 162, 107, 0.25)',
                          color: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <Flame size={15} color="#e2c396" />
                        <span>Ordem do Dia (Motivação)</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
