import React from 'react';

interface PmpeBrasaoLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export const PmpeBrasaoLogo: React.FC<PmpeBrasaoLogoProps> = ({
  size = 90,
  showText = true,
  className = ''
}) => {
  // Logo Oficial BASE 35 • P. SANTOS (Tema Espartano Aço & Bronze)
  const logoUrl = `${import.meta.env.BASE_URL}logo-base35.jpg`;
  const borderRadius = Math.max(10, Math.round(size * 0.16));

  return (
    <div
      className={`pmpe-logo-container ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        userSelect: 'none',
        pointerEvents: 'none'
      }}
    >
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: `${borderRadius}px`,
          padding: '2px',
          background: 'linear-gradient(145deg, rgba(226, 195, 150, 0.72) 0%, rgba(168, 174, 184, 0.35) 50%, rgba(138, 101, 57, 0.65) 100%)',
          boxShadow: '0 0 18px rgba(201, 162, 107, 0.28), 0 10px 24px rgba(0, 0, 0, 0.88)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          flexShrink: 0
        }}
      >
        <img
          src={logoUrl}
          alt="Logo Oficial BASE 35 • P. Santos"
          width={size}
          height={size}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: `${Math.max(8, borderRadius - 2)}px`,
            display: 'block',
            transition: 'transform 0.25s ease'
          }}
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.src.endsWith('brasao-pmpe.png')) {
              target.src = `${import.meta.env.BASE_URL}brasao-pmpe.png`;
            }
          }}
        />
      </div>

      {showText && (
        <div style={{ textAlign: 'center', marginTop: '0.55rem' }}>
          <div style={{
            fontSize: '1.2rem',
            fontWeight: 900,
            letterSpacing: '0.08em',
            background: 'linear-gradient(135deg, #f3f4f6 0%, #bfc5ce 52%, #c9a26b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textTransform: 'uppercase',
            lineHeight: 1.15
          }}>
            BASE 35 • P. SANTOS
          </div>
          <div style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            color: '#c9a26b',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            marginTop: '0.2rem'
          }}>
            PREPARATÓRIO PMPE 2026 • AOCP
          </div>
        </div>
      )}
    </div>
  );
};
