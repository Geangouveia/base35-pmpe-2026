import React, { useEffect, useMemo, useState } from 'react';
import { X, PlayCircle, FileText, ExternalLink, Video, BookOpen, RefreshCw } from 'lucide-react';
import { fetchStudyMaterials, type StudyMaterialRecord } from '../utils/supabaseModules';
import { sound } from '../utils/sound';

interface StudyMaterialsModalProps {
  onClose: () => void;
}

const MATERIAL_SUBJECTS = [
  { id: 'all', label: 'Todas as Matérias' },
  { id: 'geral', label: '📌 Gerais / Edital' },
  { id: 'portugues', label: '📖 Português' },
  { id: 'historia_pe', label: '🦁 História de PE' },
  { id: 'raciocinio', label: '🧠 RLM' },
  { id: 'informatica', label: '💻 Informática' },
  { id: 'constitucional', label: '⚖️ Constitucional' },
  { id: 'humanos_leis', label: '🕊️ Direitos Humanos' },
  { id: 'legislacao_extravagante', label: '🚨 Leis Extravagantes' },
  { id: 'legislacao_pmpe', label: '🛡️ Estatuto PMPE' },
  { id: 'redacao', label: '✍️ Redação' }
];

function extractYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/embed/')) return rawUrl;
      const v = u.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith('/shorts/')) {
        const id = u.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export const StudyMaterialsModal: React.FC<StudyMaterialsModalProps> = ({ onClose }) => {
  const [materials, setMaterials] = useState<StudyMaterialRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedType, setSelectedType] = useState<'all' | 'video' | 'pdf'>('all');
  const [activeVideo, setActiveVideo] = useState<StudyMaterialRecord | null>(null);

  const loadMaterials = async () => {
    setLoading(true);
    try {
      const list = await fetchStudyMaterials();
      setMaterials(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  const filtered = useMemo(() => {
    return materials.filter((m) => {
      if (selectedSubject !== 'all' && m.category_id !== selectedSubject) return false;
      if (selectedType === 'video' && m.material_type !== 'video') return false;
      if (selectedType === 'pdf' && m.material_type === 'video') return false;
      return true;
    });
  }, [materials, selectedSubject, selectedType]);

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
        padding: '0.9rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '980px',
          height: '92vh',
          borderRadius: '20px',
          background: 'linear-gradient(180deg, #11131a 0%, #090a0e 100%)',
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
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem'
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
              <Video size={22} color="#e2c396" />
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                CONTEÚDO EXCLUSIVO PARA ALUNOS MATRICULADOS • BASE 35
              </div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                Vídeo-Aulas & Apostilas em PDF
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => {
                sound.playClick();
                loadMaterials();
              }}
              style={{
                padding: '0.48rem 0.75rem',
                borderRadius: '9px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#cbd5e1',
                fontSize: '0.75rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <RefreshCw size={14} /> Atualizar
            </button>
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

        {/* Filtros */}
        <div style={{ padding: '0.8rem 1.35rem', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {[
              { id: 'all' as const, label: `Tudo (${materials.length})` },
              { id: 'video' as const, label: `🎥 Vídeo-Aulas (${materials.filter((m) => m.material_type === 'video').length})` },
              { id: 'pdf' as const, label: `📄 Apostilas & PDFs (${materials.filter((m) => m.material_type !== 'video').length})` }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedType(t.id);
                }}
                style={{
                  padding: '0.38rem 0.75rem',
                  borderRadius: '9px',
                  fontSize: '0.75rem',
                  fontWeight: 900,
                  cursor: 'pointer',
                  background: selectedType === t.id ? 'rgba(201,162,107,0.24)' : 'rgba(255,255,255,0.05)',
                  border: selectedType === t.id ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
                  color: selectedType === t.id ? '#fde68a' : '#cbd5e1'
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.15rem' }}>
            {MATERIAL_SUBJECTS.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedSubject(s.id);
                }}
                style={{
                  padding: '0.28rem 0.65rem',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  background: selectedSubject === s.id ? '#c9a26b' : 'rgba(255,255,255,0.05)',
                  border: 'none',
                  color: selectedSubject === s.id ? '#090a0d' : '#cbd5e1'
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Corpo */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.15rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Player de Vídeo Embutido */}
          {activeVideo && (() => {
            const embedUrl = extractYouTubeEmbedUrl(activeVideo.url);
            return (
              <div style={{
                borderRadius: '15px',
                background: 'rgba(0,0,0,0.6)',
                border: '1.5px solid rgba(201,162,107,0.55)',
                overflow: 'hidden'
              }}>
                <div style={{ padding: '0.7rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(201,162,107,0.12)' }}>
                  <div style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.9rem' }}>🎥 {activeVideo.title}</div>
                  <button
                    onClick={() => setActiveVideo(null)}
                    style={{ background: 'transparent', border: 'none', color: '#cbd5e1', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 800 }}
                  >
                    Fechar Player ✕
                  </button>
                </div>
                {embedUrl ? (
                  <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                    <iframe
                      src={embedUrl}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                    />
                  </div>
                ) : (
                  <div style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <a
                      href={activeVideo.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#e2c396', fontWeight: 900 }}
                    >
                      Abrir Vídeo em Nova Aba →
                    </a>
                  </div>
                )}
              </div>
            );
          })()}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#a1a1aa' }}>
              Carregando biblioteca de aulas e apostilas do Supabase...
            </div>
          ) : filtered.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '3rem 1.5rem',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.025)',
              border: '1px dashed rgba(201,162,107,0.35)'
            }}>
              <BookOpen size={36} color="#c9a26b" style={{ marginBottom: '0.65rem' }} />
              <div style={{ fontSize: '1rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.35rem' }}>
                Nenhum material publicado nesta categoria ainda
              </div>
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa', maxWidth: '460px', margin: '0 auto' }}>
                Assim que o Comandante Gean publicar vídeo-aulas (YouTube) ou apostilas em PDF pelo Painel do Comandante, elas aparecerão automaticamente aqui para toda a tropa!
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '0.85rem' }}>
              {filtered.map((item) => {
                const isVideo = item.material_type === 'video';
                const subjLabel = MATERIAL_SUBJECTS.find((s) => s.id === item.category_id)?.label || item.category_id;
                const canEmbed = isVideo && Boolean(extractYouTubeEmbedUrl(item.url));

                return (
                  <div
                    key={item.id}
                    style={{
                      padding: '1rem',
                      borderRadius: '14px',
                      background: 'linear-gradient(145deg, rgba(19, 21, 29, 0.96), rgba(11, 12, 17, 0.98))',
                      border: isVideo ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(201, 162, 107, 0.4)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.75rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem' }}>
                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 900,
                          padding: '0.15rem 0.5rem',
                          borderRadius: '6px',
                          background: isVideo ? 'rgba(239,68,68,0.2)' : 'rgba(201,162,107,0.2)',
                          color: isVideo ? '#fca5a5' : '#fde68a'
                        }}>
                          {isVideo ? '🎥 VÍDEO-AULA' : '📄 APOSTILA PDF'}
                        </span>
                        <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>{subjLabel}</span>
                      </div>
                      <h3 style={{ margin: '0 0 0.3rem', fontSize: '0.94rem', fontWeight: 900, color: '#ffffff' }}>
                        {item.title}
                      </h3>
                      {item.description && (
                        <p style={{ margin: 0, fontSize: '0.76rem', color: '#a1a1aa', lineHeight: 1.45 }}>
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {canEmbed ? (
                        <button
                          onClick={() => {
                            sound.playClick();
                            setActiveVideo(item);
                          }}
                          style={{
                            flex: 1,
                            padding: '0.58rem',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #dc2626, #991b1b)',
                            border: 'none',
                            color: '#ffffff',
                            fontWeight: 900,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          <PlayCircle size={16} /> Assistir Aqui Agora
                        </button>
                      ) : (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => sound.playClick()}
                          style={{
                            flex: 1,
                            padding: '0.58rem',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                            color: '#090a0d',
                            fontWeight: 900,
                            fontSize: '0.78rem',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          {isVideo ? <PlayCircle size={15} /> : <FileText size={15} />}
                          <span>{isVideo ? 'Assistir Aula' : 'Abrir / Baixar PDF'}</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
