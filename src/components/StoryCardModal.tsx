import React, { useEffect, useRef, useState } from 'react';
import { X, Download, Share2, Sparkles, Copy, Check, Camera, MessageCircle } from 'lucide-react';
import type { PlayerStats } from '../types/game';
import { getSundaySimuladoHistory } from '../utils/sundaySimuladoManager';
import { getLocalLiveTelemetry, formatStudyDuration } from '../utils/platformTracker';
import { buildUserReferralCode, buildReferralShareUrl } from '../utils/growthManager';
import { sound } from '../utils/sound';

interface StoryCardModalProps {
  userName: string;
  stats: PlayerStats;
  customHeadline?: string;
  customHighlightValue?: string;
  customHighlightLabel?: string;
  onClose: () => void;
}

function getPatentTitle(level: number): string {
  if (level >= 30) return 'CORONEL PMPE';
  if (level >= 22) return 'MAJOR PMPE';
  if (level >= 16) return 'CAPITÃO PMPE';
  if (level >= 11) return 'TENENTE PMPE';
  if (level >= 7) return 'SARGENTO PMPE';
  if (level >= 4) return 'CABO PMPE';
  if (level >= 2) return 'SOLDADO PMPE';
  return 'RECRUTA BASE 35';
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export const StoryCardModal: React.FC<StoryCardModalProps> = ({
  userName,
  stats,
  customHeadline,
  customHighlightValue,
  customHighlightLabel,
  onClose
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dataUrl, setDataUrl] = useState<string>('');
  const [mottoIdx, setMottoIdx] = useState<number>(0);
  const [copiedCaption, setCopiedCaption] = useState(false);

  const mottos = [
    'QUEM SOFRE NO TREINO NÃO SANGRA NA PROVA!',
    'MISSÃO CUMPRIDA! RUMO À FARDA DA PMPE 2026!',
    'DISCIPLINA DE QUARTEL • PADRÃO BASE 35!',
    'CADA QUESTÃO ME DEIXA MAIS PERTO DA POSSE!'
  ];

  const accuracy = stats.totalAnswered > 0 ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100) : 0;
  const patent = getPatentTitle(stats.level);
  const telemetry = getLocalLiveTelemetry(userName);
  const totalTimeLabel = formatStudyDuration(telemetry.totalTimeSeconds || 0);
  const sundayHistory = getSundaySimuladoHistory(userName);
  const latestSunday = sundayHistory[0];
  const refCode = buildUserReferralCode(userName);
  const shareUrl = buildReferralShareUrl(userName);

  useEffect(() => {
    let cancelled = false;

    const renderCard = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Fundo Obsidian + Degradê Tático BASE 35
      const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1920);
      bgGrad.addColorStop(0, '#07080b');
      bgGrad.addColorStop(0.45, '#12131a');
      bgGrad.addColorStop(1, '#09090c');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1920);

      // Glow dourado superior e carmesim inferior
      const topGlow = ctx.createRadialGradient(540, 260, 40, 540, 260, 540);
      topGlow.addColorStop(0, 'rgba(201, 162, 107, 0.28)');
      topGlow.addColorStop(1, 'rgba(201, 162, 107, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, 1080, 900);

      const bottomGlow = ctx.createRadialGradient(540, 1620, 40, 540, 1620, 540);
      bottomGlow.addColorStop(0, 'rgba(220, 38, 38, 0.22)');
      bottomGlow.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 1000, 1080, 920);

      // Moldura militar externa
      drawRoundedRect(ctx, 48, 48, 984, 1824, 42);
      ctx.strokeStyle = 'rgba(201, 162, 107, 0.55)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Badge superior
      drawRoundedRect(ctx, 250, 98, 580, 58, 29);
      ctx.fillStyle = 'rgba(201, 162, 107, 0.16)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 195, 150, 0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#e2c396';
      ctx.font = '900 26px system-ui, -apple-system, Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BOLETIM OPERACIONAL • PMPE 2026', 540, 136);

      // Logo Espartano BASE 35 (circular com borda dourada)
      const base = import.meta.env.BASE_URL || '/';
      const logoSrc = `${base.endsWith('/') ? base : `${base}/`}logo-base35.jpg`;
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const i = new Image();
          i.crossOrigin = 'anonymous';
          i.onload = () => resolve(i);
          i.onerror = reject;
          i.src = logoSrc;
        });
        ctx.save();
        ctx.beginPath();
        ctx.arc(540, 325, 132, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, 408, 193, 264, 264);
        ctx.restore();

        ctx.beginPath();
        ctx.arc(540, 325, 136, 0, Math.PI * 2);
        ctx.strokeStyle = '#c9a26b';
        ctx.lineWidth = 6;
        ctx.stroke();
      } catch {
        // fallback caso imagem falhe
        ctx.fillStyle = '#e2c396';
        ctx.font = '900 72px system-ui, sans-serif';
        ctx.fillText('BASE 35', 540, 345);
      }

      // Título & Nome do Aluno
      ctx.fillStyle = '#c9a26b';
      ctx.font = '900 32px system-ui, sans-serif';
      ctx.fillText(customHeadline || 'RELATÓRIO DE MISSÃO CUMPRIDA', 540, 520);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 62px system-ui, sans-serif';
      ctx.fillText(userName.toUpperCase().slice(0, 22), 540, 595);

      // Badge Patente + Nível
      drawRoundedRect(ctx, 290, 628, 500, 56, 16);
      ctx.fillStyle = 'rgba(220, 38, 38, 0.25)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#fca5a5';
      ctx.font = '900 26px system-ui, sans-serif';
      ctx.fillText(`⚔️ ${patent} • NÍVEL ${stats.level}`, 540, 665);

      // Card Principal em Destaque
      drawRoundedRect(ctx, 100, 735, 880, 260, 28);
      const heroGrad = ctx.createLinearGradient(100, 735, 980, 995);
      heroGrad.addColorStop(0, 'rgba(201, 162, 107, 0.24)');
      heroGrad.addColorStop(1, 'rgba(24, 24, 30, 0.95)');
      ctx.fillStyle = heroGrad;
      ctx.fill();
      ctx.strokeStyle = '#c9a26b';
      ctx.lineWidth = 3;
      ctx.stroke();

      const mainValue = customHighlightValue || (latestSunday ? `${latestSunday.correctCount}/${latestSunday.totalCount}` : `${accuracy}%`);
      const mainLabel = customHighlightLabel || (latestSunday
        ? `SIMULADO OFICIAL DE DOMINGO (#${latestSunday.editionNumber})`
        : 'PRECISÃO GERAL NO TREINAMENTO AOCP');

      ctx.fillStyle = '#e2c396';
      ctx.font = '900 26px system-ui, sans-serif';
      ctx.fillText(mainLabel, 540, 800);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 118px system-ui, sans-serif';
      ctx.fillText(mainValue, 540, 932);

      // Grid 2x2 de Métricas
      const metrics = [
        { label: 'QUESTÕES RESOLVIDAS', value: stats.totalAnswered.toLocaleString('pt-BR'), color: '#e2c396' },
        { label: 'TAXA DE ACERTOS', value: `${accuracy}%`, color: '#4ade80' },
        { label: 'OFENSIVA DIÁRIA', value: `${stats.streakDays} DIAS 🔥`, color: '#fbbf24' },
        { label: 'TEMPO DE QUARTEL', value: totalTimeLabel, color: '#7dd3fc' }
      ];

      metrics.forEach((m, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 100 + col * 455;
        const y = 1035 + row * 195;
        drawRoundedRect(ctx, x, y, 425, 168, 22);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#a1a1aa';
        ctx.font = '800 22px system-ui, sans-serif';
        ctx.fillText(m.label, x + 212, y + 58);

        ctx.fillStyle = m.color;
        ctx.font = '900 54px system-ui, sans-serif';
        ctx.fillText(m.value, x + 212, y + 128);
      });

      // Lema Motivacional
      drawRoundedRect(ctx, 100, 1455, 880, 130, 22);
      ctx.fillStyle = 'rgba(220, 38, 38, 0.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 28px system-ui, sans-serif';
      ctx.fillText(`"${mottos[mottoIdx]}"`, 540, 1530);

      // Rodapé BASE 35 + Código de Indicação (Marketing Orgânico!)
      ctx.fillStyle = '#e2c396';
      ctx.font = '900 34px system-ui, sans-serif';
      ctx.fillText('BASE 35 • P. SANTOS • PREPARATÓRIO PMPE', 540, 1675);

      ctx.fillStyle = '#d4d4d8';
      ctx.font = '700 26px system-ui, sans-serif';
      ctx.fillText(`🎁 Teste 2 Dias Grátis com meu código: ${refCode}`, 540, 1732);

      ctx.fillStyle = '#71717a';
      ctx.font = '700 22px system-ui, sans-serif';
      ctx.fillText(new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase(), 540, 1798);

      if (!cancelled) {
        setDataUrl(canvas.toDataURL('image/png'));
      }
    };

    renderCard();
    return () => {
      cancelled = true;
    };
  }, [userName, stats, mottoIdx, accuracy, patent, totalTimeLabel, latestSunday, refCode, customHeadline, customHighlightValue, customHighlightLabel]);

  const handleDownloadPng = () => {
    if (!dataUrl) return;
    sound.playSuccess();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `BASE35_Stories_${userName.replace(/\s+/g, '_')}.png`;
    a.click();
  };

  const handleNativeShare = async () => {
    sound.playClick();
    if (!dataUrl) return;
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], `BASE35_${userName.replace(/\s+/g, '_')}.png`, { type: 'image/png' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'BASE 35 • PMPE 2026',
          text: `⚔️ Treino cumprido na plataforma BASE 35 PMPE! Teste grátis por 2 dias com meu link: ${shareUrl}`,
          files: [file]
        });
        return;
      }
    } catch {
      // fallback para download
    }
    handleDownloadPng();
  };

  const captionText = `⚔️ Missão cumprida hoje na plataforma BASE 35 • PMPE 2026!\n🎯 ${stats.totalAnswered} questões resolvidas | ${accuracy}% de acerto | 🔥 ${stats.streakDays} dias de ofensiva!\n\n🎁 Quer testar 2 dias grátis também? Entra pelo meu link:\n${shareUrl}\nCódigo: ${refCode}`;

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
        padding: '1rem',
        overflowY: 'auto'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '860px',
          maxHeight: '95vh',
          overflowY: 'auto',
          borderRadius: '20px',
          background: 'linear-gradient(180deg, #111318 0%, #090a0d 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.5)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.88)',
          padding: '1.35rem'
        }}
      >
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(201,162,107,0.28), rgba(220,38,38,0.25))',
              border: '1px solid rgba(201,162,107,0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Camera size={22} color="#e2c396" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                Card Pronto para Stories & Status
              </h2>
              <div style={{ fontSize: '0.76rem', color: '#a1a1aa' }}>
                Formato oficial 9:16 (1080×1920 PNG) com sua patente, métricas e código de indicação BASE 35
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', alignItems: 'start' }}>
          {/* Preview do Card 9:16 */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {dataUrl ? (
              <img
                src={dataUrl}
                alt="Card Stories BASE 35"
                style={{
                  width: '100%',
                  maxWidth: '300px',
                  borderRadius: '18px',
                  border: '2px solid rgba(201,162,107,0.55)',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.8)'
                }}
              />
            ) : (
              <div style={{ padding: '4rem', color: '#a1a1aa' }}>Gerando arte em alta resolução...</div>
            )}
          </div>

          {/* Controles e Botões */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                <Sparkles size={13} style={{ display: 'inline', marginRight: '0.3rem' }} />
                Escolha a frase de impacto do Card:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {mottos.map((m, idx) => (
                  <button
                    key={m}
                    onClick={() => {
                      sound.playClick();
                      setMottoIdx(idx);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '10px',
                      background: mottoIdx === idx ? 'rgba(201,162,107,0.2)' : 'rgba(255,255,255,0.04)',
                      border: mottoIdx === idx ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.1)',
                      color: mottoIdx === idx ? '#ffffff' : '#a1a1aa',
                      fontSize: '0.77rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    "{m}"
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleDownloadPng}
              style={{
                width: '100%',
                padding: '0.85rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                border: 'none',
                color: '#090a0d',
                fontWeight: 900,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <Download size={18} /> Baixar Card PNG (Instagram Stories / Status)
            </button>

            <button
              onClick={handleNativeShare}
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '12px',
                background: 'rgba(201,162,107,0.14)',
                border: '1px solid rgba(201,162,107,0.45)',
                color: '#e2c396',
                fontWeight: 800,
                fontSize: '0.86rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <Share2 size={17} /> Compartilhar Direto no Celular
            </button>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(captionText)}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.86rem',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <MessageCircle size={17} /> Enviar Texto + Link no WhatsApp
            </a>

            <button
              onClick={() => {
                sound.playClick();
                navigator.clipboard.writeText(captionText);
                setCopiedCaption(true);
                setTimeout(() => setCopiedCaption(false), 2500);
              }}
              style={{
                width: '100%',
                padding: '0.68rem',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: copiedCaption ? '#4ade80' : '#d4d4d8',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem'
              }}
            >
              {copiedCaption ? <Check size={15} /> : <Copy size={15} />}
              {copiedCaption ? 'Legenda + Link Copiados!' : 'Copiar Legenda para Colar nos Stories'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
