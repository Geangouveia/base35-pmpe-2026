import React, { useMemo } from 'react';
import type { Category, CategoryId, GameMode, QuizQuestion } from '../types/game';
import {
  BookOpen,
  Landmark,
  BrainCircuit,
  Laptop,
  Scale,
  ShieldAlert,
  Shield,
  Layers,
  Sparkles,
  Gavel,
  Search,
  X,
  Play,
  ClipboardCheck,
  Swords,
  Flame,
  Filter,
  Lock,
  Zap
} from 'lucide-react';
import { sound } from '../utils/sound';

interface CategorySelectorProps {
  categories: Category[];
  selectedCategoryId: CategoryId | 'all' | 'bloco_1' | 'bloco_2' | 'bloco_3';
  onSelectCategory: (id: CategoryId | 'all' | 'bloco_1' | 'bloco_2' | 'bloco_3') => void;
  hasCustomDecks: boolean;
  selectedSimulado?: string;
  onSelectSimulado?: (simuladoId: string) => void;
  totalFilteredQuestions?: number;
  allQuestions?: QuizQuestion[];
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onQuickStartMode?: (mode: GameMode) => void;
  hasBase35Update?: boolean;
  onRequestUpgrade?: (featureLabel: string) => void;
  isTrialMode?: boolean;
  totalFullBankCount?: number;
  onRequestTrialUpgrade?: (featureLabel: string) => void;
  smartFilter?: 'all' | 'unseen' | 'wrong';
  onSelectSmartFilter?: (mode: 'all' | 'unseen' | 'wrong') => void;
  unseenCount?: number;
  wrongCount?: number;
  onStartWeakBlitz?: () => void;
  weakSubjectsPreview?: string;
}

function matchesSimulado(item: QuizQuestion, simuladoId: string): boolean {
  if (simuladoId === 'all') return true;
  if (simuladoId === 'caderno_extra_200_base35') {
    return item.simuladoOrigem === 'caderno_extra_200_base35' || Boolean(item.id?.startsWith('base35_extra200_'));
  }
  if (simuladoId === 'caderno_200_base35') {
    return item.simuladoOrigem === 'caderno_200_base35' || Boolean(item.id?.startsWith('base35_200_'));
  }
  if (simuladoId === 'caderno_elite_dificil') {
    return item.simuladoOrigem === 'caderno_elite_dificil' || Boolean(item.id?.startsWith('elite_'));
  }
  if (simuladoId === 'caderno_edital_aocp_300') {
    return item.simuladoOrigem === 'caderno_edital_aocp_300';
  }
  if (simuladoId === 'caderno_600_ineditas_edital') {
    return item.simuladoOrigem === 'Caderno Oficial Edital AOCP 100 Inéditas';
  }
  if (simuladoId === 'caderno_400_novas_edital') {
    return Boolean(item.id?.includes('_50_edital_'));
  }
  if (simuladoId === 'caderno_100_portugues_aocp') {
    return item.categoryId === 'portugues' && Boolean(item.id?.startsWith('port_inedita_100'));
  }
  if (simuladoId === 'caderno_100_historia_pe_aocp') {
    return item.categoryId === 'historia_pe' && Boolean(item.id?.startsWith('hist_pe_inedita_100'));
  }
  if (simuladoId === 'caderno_100_rlm_aocp') {
    return item.categoryId === 'raciocinio' && Boolean(item.id?.startsWith('rlm_inedita_100'));
  }
  if (simuladoId === 'caderno_100_informatica_aocp') {
    return item.categoryId === 'informatica' && Boolean(item.id?.startsWith('info_inedita_100'));
  }
  if (simuladoId === 'caderno_100_constitucional_aocp') {
    return item.categoryId === 'constitucional' && Boolean(item.id?.startsWith('const_inedita_100'));
  }
  if (simuladoId === 'caderno_100_humanos_leis_aocp') {
    return item.categoryId === 'humanos_leis' && Boolean(item.id?.startsWith('humanos_leis_inedita_100'));
  }
  if (simuladoId === 'caderno_100_leg_extravagante_aocp') {
    return item.categoryId === 'legislacao_extravagante' && Boolean(item.id?.startsWith('leg_ext_inedita_100'));
  }
  if (simuladoId === 'caderno_100_legislacao_pmpe_aocp') {
    return item.categoryId === 'legislacao_pmpe' && Boolean(item.id?.startsWith('leg_pmpe_inedita_100'));
  }
  if (simuladoId === 'caderno_direitos_humanos') {
    return item.categoryId === 'humanos_leis';
  }
  if (simuladoId === 'caderno_leg_extravagante') {
    return item.categoryId === 'legislacao_extravagante';
  }
  if (simuladoId === 'caderno_rlm_probabilidade') {
    return item.categoryId === 'raciocinio';
  }
  if (simuladoId === 'caderno_informatica') {
    return item.categoryId === 'informatica';
  }
  if (simuladoId === 'caderno_historia_pe') {
    return item.categoryId === 'historia_pe';
  }
  if (simuladoId === 'caderno_const_pmpe') {
    return item.categoryId === 'constitucional';
  }
  if (simuladoId === 'caderno_portugues_aocp') {
    return item.categoryId === 'portugues';
  }
  if (simuladoId === 'caderno_pmpe_estatuto') {
    return item.categoryId === 'legislacao_pmpe';
  }
  if (simuladoId === 'semana_1') return Boolean(item.simuladoOrigem?.includes('1ª Semana'));
  if (simuladoId === 'semana_2') return Boolean(item.simuladoOrigem?.includes('2ª Semana'));
  if (simuladoId === 'semana_3') return Boolean(item.simuladoOrigem?.includes('3ª Semana'));
  if (simuladoId === 'semana_4') return Boolean(item.simuladoOrigem?.includes('4ª Semana'));
  if (simuladoId === 'nuce_completo') return Boolean(item.simuladoOrigem?.includes('Completo'));
  if (simuladoId === 'aocp_elite') return Boolean(item.simuladoOrigem?.includes('Elite'));
  if (simuladoId === 'aocp_especial') return Boolean(item.simuladoOrigem?.includes('Especial'));
  return true;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  hasCustomDecks,
  selectedSimulado = 'all',
  onSelectSimulado,
  totalFilteredQuestions,
  allQuestions = [],
  searchQuery = '',
  onSearchChange,
  onQuickStartMode,
  hasBase35Update = true,
  onRequestUpgrade,
  isTrialMode = false,
  totalFullBankCount,
  onRequestTrialUpgrade,
  smartFilter = 'all',
  onSelectSmartFilter,
  unseenCount,
  wrongCount,
  onStartWeakBlitz,
  weakSubjectsPreview
}) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'portugues':
        return <BookOpen size={16} />;
      case 'historia_pe':
        return <Landmark size={16} />;
      case 'raciocinio':
        return <BrainCircuit size={16} />;
      case 'informatica':
        return <Laptop size={16} />;
      case 'constitucional':
        return <Scale size={16} />;
      case 'humanos_leis':
        return <ShieldAlert size={16} />;
      case 'legislacao_extravagante':
        return <Gavel size={16} />;
      case 'legislacao_pmpe':
        return <Shield size={16} />;
      default:
        return <Layers size={16} />;
    }
  };

  // Questões pertencentes ao caderno atualmente selecionado (para mostrar contagens reais por bloco e matéria)
  const simuladoScopedQuestions = useMemo(() => {
    return allQuestions.filter((q) => matchesSimulado(q, selectedSimulado));
  }, [allQuestions, selectedSimulado]);

  // Contagens reais dinâmicas por caderno principal
  const cadernoCounts = useMemo(() => {
    const countOf = (id: string) => allQuestions.filter((q) => matchesSimulado(q, id)).length;
    return {
      all: allQuestions.length,
      caderno_extra_200_base35: countOf('caderno_extra_200_base35'),
      caderno_200_base35: countOf('caderno_200_base35'),
      caderno_elite_dificil: countOf('caderno_elite_dificil'),
      caderno_600_ineditas_edital: countOf('caderno_600_ineditas_edital'),
      caderno_400_novas_edital: countOf('caderno_400_novas_edital'),
      caderno_edital_aocp_300: countOf('caderno_edital_aocp_300'),
      caderno_100_portugues_aocp: countOf('caderno_100_portugues_aocp'),
      caderno_100_historia_pe_aocp: countOf('caderno_100_historia_pe_aocp'),
      caderno_100_rlm_aocp: countOf('caderno_100_rlm_aocp'),
      caderno_100_informatica_aocp: countOf('caderno_100_informatica_aocp'),
      caderno_100_constitucional_aocp: countOf('caderno_100_constitucional_aocp'),
      caderno_100_humanos_leis_aocp: countOf('caderno_100_humanos_leis_aocp'),
      caderno_100_leg_extravagante_aocp: countOf('caderno_100_leg_extravagante_aocp'),
      caderno_100_legislacao_pmpe_aocp: countOf('caderno_100_legislacao_pmpe_aocp'),
      aocp_elite: countOf('aocp_elite'),
      aocp_especial: countOf('aocp_especial'),
      nuce_completo: countOf('nuce_completo'),
      semana_1: countOf('semana_1'),
      semana_2: countOf('semana_2'),
      semana_3: countOf('semana_3'),
      semana_4: countOf('semana_4')
    };
  }, [allQuestions]);

  // Contagens reais por bloco e por disciplina no caderno ativo
  const countsByGroup = useMemo(() => {
    const map: Record<string, number> = {
      all: simuladoScopedQuestions.length,
      bloco_1: 0,
      bloco_2: 0,
      bloco_3: 0
    };
    for (const q of simuladoScopedQuestions) {
      if (q.bloco) map[q.bloco] = (map[q.bloco] || 0) + 1;
      map[q.categoryId] = (map[q.categoryId] || 0) + 1;
    }
    return map;
  }, [simuladoScopedQuestions]);

  const quickCadernos = [
    {
      id: 'all',
      label: isTrialMode ? '🎁 Amostra Grátis 40Q' : 'Acervo Completo',
      sub: isTrialMode ? '5 questões / matéria (Degustação)' : 'Todas sem repetição',
      count: cadernoCounts.all,
      highlight: false,
      locked: false,
      lockType: null as null | 'trial' | 'update'
    },
    {
      id: 'caderno_extra_200_base35',
      label: 'NOVAS +200 (LOTE 2)',
      sub: isTrialMode ? '🔒 Matrícula Completa' : hasBase35Update ? 'Recém-adicionadas' : '🔒 Atualização BASE 35',
      count: isTrialMode || !hasBase35Update ? 200 : cadernoCounts.caderno_extra_200_base35,
      highlight: true,
      locked: isTrialMode || !hasBase35Update,
      lockType: (isTrialMode ? 'trial' : !hasBase35Update ? 'update' : null) as null | 'trial' | 'update'
    },
    {
      id: 'caderno_200_base35',
      label: 'Inéditas +200 (Lote 1)',
      sub: isTrialMode ? '🔒 Matrícula Completa' : hasBase35Update ? '25 inéditas / matéria' : '🔒 Atualização BASE 35',
      count: isTrialMode || !hasBase35Update ? 200 : cadernoCounts.caderno_200_base35,
      highlight: false,
      locked: isTrialMode || !hasBase35Update,
      lockType: (isTrialMode ? 'trial' : !hasBase35Update ? 'update' : null) as null | 'trial' | 'update'
    },
    {
      id: 'caderno_elite_dificil',
      label: 'Elite Nível Difícil',
      sub: isTrialMode ? '🔒 Matrícula Completa' : 'Foco aprovação',
      count: isTrialMode ? 120 : cadernoCounts.caderno_elite_dificil,
      highlight: false,
      locked: isTrialMode,
      lockType: (isTrialMode ? 'trial' : null) as null | 'trial' | 'update'
    }
  ];

  const quickSearchTags = [
    'Crase',
    'Frei Caneca',
    'Art. 144',
    'De Morgan',
    'Maria da Penha',
    'Probabilidade',
    'Estatuto PMPE',
    'Tortura',
    'Guararapes',
    'ECA'
  ];

  const activeCategoryName = useMemo(() => {
    if (selectedCategoryId === 'all') return 'Todas as 8 Matérias';
    if (selectedCategoryId === 'bloco_1') return 'Bloco I (Português & História PE)';
    if (selectedCategoryId === 'bloco_2') return 'Bloco II (RLM & Informática)';
    if (selectedCategoryId === 'bloco_3') return 'Bloco III (Constitucional, DH & Leis)';
    if (selectedCategoryId === 'custom') return 'Meus Decks Personalizados';
    return categories.find((c) => c.id === selectedCategoryId)?.name || 'Matéria Selecionada';
  }, [selectedCategoryId, categories]);

  const activeCadernoName = useMemo(() => {
    const found = quickCadernos.find((c) => c.id === selectedSimulado);
    if (found) return found.label;
    if (selectedSimulado === 'caderno_400_novas_edital') return 'Super Acervo Edital (50/Matéria)';
    if (selectedSimulado === 'caderno_edital_aocp_300') return 'Cirúrgicas Edital AOCP 2026';
    if (selectedSimulado.startsWith('caderno_100_')) return 'Caderno 100 Inéditas';
    if (selectedSimulado.startsWith('semana_')) return `Simulado ${selectedSimulado.replace('_', ' ')}`;
    return 'Caderno Selecionado';
  }, [selectedSimulado, quickCadernos]);

  const activeCount = typeof totalFilteredQuestions === 'number' ? totalFilteredQuestions : simuladoScopedQuestions.length;

  return (
    <section
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        padding: '1.25rem',
        borderRadius: '18px',
        background: 'linear-gradient(155deg, rgba(16, 18, 24, 0.98) 0%, rgba(9, 10, 14, 0.99) 100%)',
        border: '1.5px solid rgba(201, 162, 107, 0.45)',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.04)'
      }}
    >
      {/* CABEÇALHO DO BANCO DE QUESTÕES */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          paddingBottom: '0.75rem',
          borderBottom: '1px solid rgba(201, 162, 107, 0.2)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '11px',
              background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.24), rgba(148, 111, 64, 0.14))',
              border: '1px solid rgba(201, 162, 107, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Filter size={20} color="#e2c396" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h2
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  margin: 0
                }}
              >
                Banco de Questões BASE 35 • PMPE 2026
              </h2>
              <span
                onClick={isTrialMode ? () => onRequestTrialUpgrade?.(`Banco Completo (${(totalFullBankCount || 2926).toLocaleString('pt-BR')} Questões Comentadas)`) : undefined}
                style={{
                  fontSize: '0.7rem',
                  padding: '0.16rem 0.52rem',
                  background: isTrialMode ? 'rgba(34, 197, 94, 0.2)' : 'rgba(201, 162, 107, 0.16)',
                  border: isTrialMode ? '1px solid rgba(34, 197, 94, 0.5)' : '1px solid rgba(201, 162, 107, 0.42)',
                  borderRadius: '20px',
                  color: isTrialMode ? '#86efac' : '#e2c396',
                  fontWeight: 800,
                  cursor: isTrialMode ? 'pointer' : 'default'
                }}
              >
                {isTrialMode
                  ? `🎁 AMOSTRA ${cadernoCounts.all} DE ${(totalFullBankCount || 2926).toLocaleString('pt-BR')} QUESTÕES`
                  : `${cadernoCounts.all.toLocaleString('pt-BR')} QUESTÕES ÚNICAS`}
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: '#9ca3af', margin: '0.15rem 0 0' }}>
              Escolha o caderno, clique na matéria desejada e comece a responder na hora — zero questões repetidas.
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}
        >
          <span
            style={{
              fontSize: '0.74rem',
              padding: '0.28rem 0.65rem',
              background: 'rgba(220, 38, 38, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: '10px',
              color: '#fca5a5',
              fontWeight: 800
            }}
          >
            Edital AOCP: Mín. 30% por Bloco
          </span>
          <div
            style={{
              fontSize: '0.8rem',
              color: '#07080a',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #e2c396, #c9a26b)',
              padding: '0.28rem 0.72rem',
              borderRadius: '10px',
              boxShadow: '0 0 14px rgba(201, 162, 107, 0.35)'
            }}
          >
            🎯 {activeCount.toLocaleString('pt-BR')} questões selecionadas
          </div>
        </div>
      </div>

      {/* PASSO 1: ESCOLHA DO CADERNO (BOTÕES RÁPIDOS + SELETOR COMPLETO) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.4rem'
          }}
        >
          <span
            style={{
              fontSize: '0.74rem',
              fontWeight: 900,
              color: '#c9a26b',
              textTransform: 'uppercase',
              letterSpacing: '0.07em'
            }}
          >
            1. Escolha o Caderno de Questões
          </span>
          {(selectedSimulado !== 'all' || selectedCategoryId !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onSelectSimulado?.('all');
                onSelectCategory('all');
                onSearchChange?.('');
              }}
              style={{
                padding: '0.24rem 0.6rem',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#fca5a5',
                background: 'rgba(220, 38, 38, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Limpar todos os filtros
            </button>
          )}
        </div>

        {/* 4 Atalhos Diretos de Cadernos */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
            gap: '0.55rem'
          }}
        >
          {quickCadernos.map((cad) => {
            const isSelected = selectedSimulado === cad.id;
            const isLocked = Boolean(cad.locked);
            return (
              <button
                key={cad.id}
                type="button"
                onClick={() => {
                  if (isLocked) {
                    sound.playError();
                    if (cad.lockType === 'trial') {
                      onRequestTrialUpgrade?.(`Caderno Completo: ${cad.label} (${(totalFullBankCount || 2926).toLocaleString('pt-BR')}Q no Banco Oficial)`);
                    } else {
                      onRequestUpgrade?.(`+400 Questões Inéditas BASE 35 (${cad.label})`);
                    }
                    return;
                  }
                  sound.playClick();
                  onSelectSimulado?.(cad.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '11px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  background: isSelected
                    ? cad.highlight
                      ? 'linear-gradient(135deg, rgba(220, 38, 38, 0.25), rgba(201, 162, 107, 0.22))'
                      : 'linear-gradient(135deg, rgba(201, 162, 107, 0.24), rgba(148, 111, 64, 0.14))'
                    : cad.highlight
                      ? 'linear-gradient(135deg, rgba(220, 38, 38, 0.1), rgba(20, 21, 27, 0.95))'
                      : 'rgba(255, 255, 255, 0.03)',
                  border: isSelected
                    ? cad.highlight
                      ? '1.5px solid #ef4444'
                      : '1.5px solid #e2c396'
                    : cad.highlight
                      ? '1px solid rgba(239, 68, 68, 0.45)'
                      : '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: isSelected
                    ? '0 0 16px rgba(201, 162, 107, 0.22)'
                    : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.82rem',
                      fontWeight: 900,
                      color: isSelected ? '#ffffff' : cad.highlight ? '#fecaca' : '#e5e7eb'
                    }}
                  >
                    {isLocked ? (
                      <Lock size={13} color="#e2c396" />
                    ) : (
                      cad.highlight && <Flame size={14} color="#ef4444" />
                    )}
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {cad.label}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '0.1rem' }}>
                    {cad.sub}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    padding: '0.18rem 0.48rem',
                    borderRadius: '7px',
                    background: cad.highlight ? '#dc2626' : 'rgba(201, 162, 107, 0.18)',
                    color: cad.highlight ? '#ffffff' : '#e2c396',
                    flexShrink: 0
                  }}
                >
                  {cad.count.toLocaleString('pt-BR')}Q
                </span>
              </button>
            );
          })}
        </div>

        {/* Dropdown Secundário Organizado (Outros Cadernos & Semanas) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            flexWrap: 'wrap',
            padding: '0.5rem 0.8rem',
            background: 'rgba(7, 8, 12, 0.88)',
            borderRadius: '10px',
            border: '1px solid rgba(201, 162, 107, 0.28)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
            <Sparkles size={14} color="#c9a26b" />
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#c9a26b' }}>
              Todos os Cadernos & Semanas:
            </span>
          </div>
          <select
            value={selectedSimulado}
            onChange={(e) => {
              const val = e.target.value;
              if (isTrialMode && val !== 'all') {
                sound.playError();
                onRequestTrialUpgrade?.('Todos os Cadernos & Semanas do Banco Completo (2.926 Questões)');
                return;
              }
              if (!hasBase35Update && (val === 'caderno_extra_200_base35' || val === 'caderno_200_base35')) {
                sound.playError();
                onRequestUpgrade?.('+400 Questões Inéditas BASE 35 (Lotes 1 e 2)');
                return;
              }
              sound.playClick();
              onSelectSimulado?.(val);
            }}
            style={{
              flex: 1,
              minWidth: '210px',
              padding: '0.42rem 0.7rem',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#f8fafc',
              background: '#0d0f14',
              border: '1px solid rgba(201, 162, 107, 0.4)',
              borderRadius: '8px',
              outline: 'none',
              cursor: 'pointer'
            }}
            title="Selecione qualquer caderno específico ou semana de aula"
          >
            <optgroup label="🔥 Cadernos Principais BASE 35" style={{ background: '#0d0f14', color: '#e2c396' }}>
              <option value="all">⭐ Acervo Completo Sem Repetição ({cadernoCounts.all.toLocaleString('pt-BR')}Q)</option>
              <option value="caderno_extra_200_base35">{hasBase35Update ? `🔥 NOVÍSSIMO Lote 2 BASE 35: +200 Inéditas (${cadernoCounts.caderno_extra_200_base35}Q • 25/Matéria)` : '🔒 NOVÍSSIMO Lote 2 BASE 35: +200 Inéditas (Requer Atualização)'}</option>
              <option value="caderno_200_base35">{hasBase35Update ? `🔥 Lote 1 BASE 35: 200 Questões Inéditas (${cadernoCounts.caderno_200_base35}Q • 25/Matéria)` : '🔒 Lote 1 BASE 35: +200 Inéditas (Requer Atualização)'}</option>
              <option value="caderno_elite_dificil">⚔️ Desafio de Elite Nível Difícil ({cadernoCounts.caderno_elite_dificil}Q)</option>
              <option value="caderno_600_ineditas_edital">⭐ Super Caderno Edital AOCP 100/Matéria ({cadernoCounts.caderno_600_ineditas_edital}Q)</option>
              <option value="caderno_400_novas_edital">🔥 Super Acervo Edital 50/Matéria ({cadernoCounts.caderno_400_novas_edital}Q)</option>
              <option value="caderno_edital_aocp_300">🎯 Questões Cirúrgicas Edital AOCP ({cadernoCounts.caderno_edital_aocp_300}Q)</option>
            </optgroup>
            <optgroup label="📚 Cadernos 100 Inéditas por Matéria" style={{ background: '#0d0f14', color: '#e2c396' }}>
              <option value="caderno_100_portugues_aocp">📖 100 Inéditas: Língua Portuguesa ({cadernoCounts.caderno_100_portugues_aocp}Q)</option>
              <option value="caderno_100_historia_pe_aocp">🦁 100 Inéditas: História de Pernambuco ({cadernoCounts.caderno_100_historia_pe_aocp}Q)</option>
              <option value="caderno_100_rlm_aocp">🧠 100 Inéditas: Raciocínio Lógico ({cadernoCounts.caderno_100_rlm_aocp}Q)</option>
              <option value="caderno_100_informatica_aocp">💻 100 Inéditas: Informática ({cadernoCounts.caderno_100_informatica_aocp}Q)</option>
              <option value="caderno_100_constitucional_aocp">⚖️ 100 Inéditas: Direito Constitucional ({cadernoCounts.caderno_100_constitucional_aocp}Q)</option>
              <option value="caderno_100_humanos_leis_aocp">🕊️ 100 Inéditas: Direitos Humanos ({cadernoCounts.caderno_100_humanos_leis_aocp}Q)</option>
              <option value="caderno_100_leg_extravagante_aocp">🚨 100 Inéditas: Legislação Extravagante ({cadernoCounts.caderno_100_leg_extravagante_aocp}Q)</option>
              <option value="caderno_100_legislacao_pmpe_aocp">🛡️ 100 Inéditas: Legislação PMPE ({cadernoCounts.caderno_100_legislacao_pmpe_aocp}Q)</option>
            </optgroup>
            <optgroup label="📅 Simulados & Semanas de Aula" style={{ background: '#0d0f14', color: '#e2c396' }}>
              <option value="aocp_elite">⭐ Caderno Elite AOCP ({cadernoCounts.aocp_elite}Q)</option>
              <option value="aocp_especial">⚡ Foco AOCP Edital ({cadernoCounts.aocp_especial}Q)</option>
              <option value="nuce_completo">Simulado PMPE Completo ({cadernoCounts.nuce_completo}Q)</option>
              <option value="semana_1">1ª Semana de Aulas ({cadernoCounts.semana_1}Q)</option>
              <option value="semana_2">2ª Semana de Aulas ({cadernoCounts.semana_2}Q)</option>
              <option value="semana_3">3ª Semana de Aulas ({cadernoCounts.semana_3}Q)</option>
              <option value="semana_4">4ª Semana de Aulas ({cadernoCounts.semana_4}Q)</option>
            </optgroup>
          </select>
        </div>
      </div>

      {/* PASSO 2: BLOCOS OFICIAIS + TODAS AS 8 MATÉRIAS EM GRADE LIMPA (SEM SCROLL HORIZONTAL!) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <span
          style={{
            fontSize: '0.74rem',
            fontWeight: 900,
            color: '#c9a26b',
            textTransform: 'uppercase',
            letterSpacing: '0.07em'
          }}
        >
          2. Filtre por Bloco Oficial ou Matéria Individual
        </span>

        {/* Linha dos 4 Blocos */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
            gap: '0.5rem'
          }}
        >
          {[
            { id: 'all' as const, title: 'Todas as Matérias', sub: 'Simulado Geral (8 matérias)', accent: '#e2c396', count: countsByGroup.all || 0 },
            { id: 'bloco_1' as const, title: 'Bloco I', sub: 'Português & História PE', accent: '#e2c396', count: countsByGroup.bloco_1 || 0 },
            { id: 'bloco_2' as const, title: 'Bloco II', sub: 'RLM & Informática', accent: '#f87171', count: countsByGroup.bloco_2 || 0 },
            { id: 'bloco_3' as const, title: 'Bloco III', sub: 'Constitucional, DH & Leis', accent: '#f1f5f9', count: countsByGroup.bloco_3 || 0 }
          ].map((blk) => {
            const active = selectedCategoryId === blk.id;
            return (
              <button
                key={blk.id}
                type="button"
                onClick={() => {
                  sound.playClick();
                  onSelectCategory(blk.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '11px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: active
                    ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.24), rgba(148, 111, 64, 0.14))'
                    : 'rgba(255, 255, 255, 0.03)',
                  border: active ? `1.5px solid ${blk.accent}` : '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: active ? '0 0 14px rgba(201, 162, 107, 0.22)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 900, color: active ? '#ffffff' : blk.accent }}>
                    {blk.title}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '0.1rem' }}>
                    {blk.sub}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    padding: '0.16rem 0.45rem',
                    borderRadius: '7px',
                    background: active ? '#e2c396' : 'rgba(255, 255, 255, 0.07)',
                    color: active ? '#07080a' : '#d1d5db',
                    flexShrink: 0
                  }}
                >
                  {blk.count}Q
                </span>
              </button>
            );
          })}
        </div>

        {/* Grade das 8 Matérias Individuais (100% visíveis sem barra de rolagem!) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '0.5rem'
          }}
        >
          {categories.map((cat) => {
            const active = selectedCategoryId === cat.id;
            const qCount = countsByGroup[cat.id] || 0;
            const blocoBadge =
              cat.bloco === 'bloco_1' ? 'B1' : cat.bloco === 'bloco_2' ? 'B2' : 'B3';
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  sound.playClick();
                  onSelectCategory(cat.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.58rem 0.78rem',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: active
                    ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.22), rgba(24, 25, 31, 0.96))'
                    : 'rgba(13, 14, 19, 0.85)',
                  border: active
                    ? '1.5px solid #e2c396'
                    : '1px solid rgba(197, 202, 210, 0.14)',
                  color: active ? '#ffffff' : '#d4d7dd',
                  boxShadow: active ? '0 0 14px rgba(201, 162, 107, 0.25)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                  <span style={{ color: active ? '#e2c396' : '#c9a26b', display: 'flex', flexShrink: 0 }}>
                    {getIcon(cat.id)}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {cat.name}
                    </div>
                    <div style={{ fontSize: '0.65rem', color: '#8e95a3', fontWeight: 700 }}>
                      {blocoBadge} • Edital PMPE
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    padding: '0.15rem 0.42rem',
                    borderRadius: '6px',
                    background: active
                      ? '#e2c396'
                      : qCount > 0
                        ? 'rgba(201, 162, 107, 0.14)'
                        : 'rgba(255, 255, 255, 0.05)',
                    color: active ? '#07080a' : qCount > 0 ? '#e2c396' : '#6b7280',
                    flexShrink: 0
                  }}
                >
                  {qCount}Q
                </span>
              </button>
            );
          })}

          {hasCustomDecks && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onSelectCategory('custom');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                padding: '0.58rem 0.78rem',
                borderRadius: '10px',
                cursor: 'pointer',
                background:
                  selectedCategoryId === 'custom'
                    ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.25), rgba(24, 25, 31, 0.96))'
                    : 'rgba(13, 14, 19, 0.85)',
                border:
                  selectedCategoryId === 'custom'
                    ? '1.5px solid #e2c396'
                    : '1px solid rgba(201, 162, 107, 0.25)',
                color: '#ffffff'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Sparkles size={15} color="#e2c396" />
                <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>Meus Decks</span>
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396' }}>
                {countsByGroup.custom || 0}Q
              </span>
            </button>
          )}
        </div>
      </div>

      {/* PASSO 3: BUSCA TÁTICA POR ASSUNTO */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
          padding: '0.65rem 0.85rem',
          background: 'rgba(7, 8, 12, 0.85)',
          borderRadius: '11px',
          border: '1px solid rgba(201, 162, 107, 0.25)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#e2c396', flexShrink: 0 }}>
            <Search size={15} />
            <span style={{ fontSize: '0.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Busca por Assunto:
            </span>
          </div>

          <div style={{ flex: 1, minWidth: '200px', position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Ex: Frei Caneca, Crase, Art. 144, De Morgan, Maria da Penha, Estatuto..."
              style={{
                width: '100%',
                padding: '0.42rem 2rem 0.42rem 0.75rem',
                fontSize: '0.83rem',
                color: '#ffffff',
                background: '#0d0f15',
                border: searchQuery ? '1.5px solid #c9a26b' : '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '8px',
                outline: 'none'
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onSearchChange?.('');
                }}
                style={{
                  position: 'absolute',
                  right: '7px',
                  background: 'none',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  display: 'flex',
                  padding: '2px'
                }}
                title="Limpar pesquisa"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.69rem', color: '#9ca3af', fontWeight: 700 }}>Temas quentes:</span>
          {quickSearchTags.map((tag) => {
            const isSelected = searchQuery.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  sound.playClick();
                  onSearchChange?.(isSelected ? '' : tag);
                }}
                style={{
                  padding: '0.15rem 0.5rem',
                  borderRadius: '12px',
                  fontSize: '0.71rem',
                  fontWeight: 700,
                  background: isSelected ? '#c9a26b' : 'rgba(255, 255, 255, 0.06)',
                  border: isSelected ? '1px solid #e2c396' : '1px solid rgba(255, 255, 255, 0.12)',
                  color: isSelected ? '#0a0b0e' : '#cbd5e1',
                  cursor: 'pointer'
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* PASSO 3.5: FILTROS INTELIGENTES (INÉDITAS / ERRADAS) + BATERIA RELÂMPAGO 10Q PONTOS FRACOS */}
      {(onSelectSmartFilter || onStartWeakBlitz) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.65rem',
            padding: '0.75rem 0.95rem',
            borderRadius: '12px',
            background: 'rgba(13, 15, 21, 0.94)',
            border: '1px solid rgba(201, 162, 107, 0.28)'
          }}
        >
          {onSelectSmartFilter && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#a1a1aa', textTransform: 'uppercase', marginRight: '0.2rem' }}>
                Filtro Inteligente:
              </span>
              {[
                { id: 'all' as const, label: 'Todas' },
                { id: 'unseen' as const, label: `✨ Só Inéditas${typeof unseenCount === 'number' ? ` (${unseenCount})` : ''}` },
                { id: 'wrong' as const, label: `🎯 Só que Errei${typeof wrongCount === 'number' ? ` (${wrongCount})` : ''}` }
              ].map((pill) => {
                const active = smartFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onSelectSmartFilter(pill.id);
                    }}
                    style={{
                      padding: '0.35rem 0.72rem',
                      borderRadius: '999px',
                      fontSize: '0.73rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      background: active ? 'rgba(201, 162, 107, 0.24)' : 'rgba(255,255,255,0.05)',
                      border: active ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
                      color: active ? '#fde68a' : '#cbd5e1'
                    }}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          )}

          {onStartWeakBlitz && (
            <button
              type="button"
              onClick={() => {
                sound.playLevelUp();
                onStartWeakBlitz();
              }}
              title={weakSubjectsPreview ? `Foco cirúrgico em: ${weakSubjectsPreview}` : 'Monta 10 questões focadas nos seus 3 assuntos mais fracos'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.25), rgba(201, 162, 107, 0.22))',
                border: '1px solid rgba(248, 113, 113, 0.6)',
                color: '#fef2f2',
                fontSize: '0.75rem',
                fontWeight: 900,
                cursor: 'pointer'
              }}
            >
              <Zap size={14} color="#fbbf24" />
              <span>Bateria Relâmpago 10Q (Pontos Fracos)</span>
            </button>
          )}
        </div>
      )}

      {/* PASSO 4: BARRA DE AÇÃO DIRETA — RESPONDER AS QUESTÕES IMEDIATAMENTE */}
      {onQuickStartMode && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem',
            padding: '0.95rem 1.1rem',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.16) 0%, rgba(16, 17, 22, 0.98) 65%)',
            border: '1.5px solid rgba(201, 162, 107, 0.55)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)'
          }}
        >
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>
              {activeCount > 0
                ? `✅ ${activeCount.toLocaleString('pt-BR')} questões prontas para resolver agora`
                : '⚠️ Nenhuma questão encontrada nesse filtro'}
            </div>
            <div style={{ fontSize: '0.76rem', color: '#d4d7dd', marginTop: '0.15rem' }}>
              Caderno: <strong style={{ color: '#e2c396' }}>{activeCadernoName}</strong> • Matéria:{' '}
              <strong style={{ color: '#e2c396' }}>{activeCategoryName}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                sound.playLevelUp();
                onQuickStartMode('survival');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.68rem 1.2rem',
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #d7b27c 0%, #946f40 100%)',
                border: '1px solid #f0d7b0',
                color: '#07080a',
                fontWeight: 900,
                fontSize: '0.86rem',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(201, 162, 107, 0.35)'
              }}
            >
              <Play size={16} fill="#07080a" />
              <span>RESPONDER AGORA (TIRO CERTO)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onQuickStartMode('quiz');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.65rem 1rem',
                borderRadius: '11px',
                background: 'rgba(197, 202, 210, 0.1)',
                border: '1px solid rgba(197, 202, 210, 0.38)',
                color: '#f8fafc',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <ClipboardCheck size={16} color="#e2c396" />
              <span>Simulado Livre (Sem Vidas)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (isTrialMode) {
                  sound.playError();
                  onRequestTrialUpgrade?.('Modo Batalha Boss AOCP (Desafio da Banca)');
                  return;
                }
                sound.playClick();
                onQuickStartMode('battle');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.65rem 0.95rem',
                borderRadius: '11px',
                background: 'rgba(220, 38, 38, 0.16)',
                border: '1px solid rgba(239, 68, 68, 0.48)',
                color: '#fecaca',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <Swords size={15} color="#f87171" />
              <span>Enfrentar Banca</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
