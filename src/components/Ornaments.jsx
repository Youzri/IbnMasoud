import React from 'react';

export function IbnMasudLogo({ light = false }) {
  return (
    <span className="brand-logo" style={{ gap: 10 }}>
      <img
        src="/assets/img/ibnMasudlogos/svg/Asset 5.svg"
        alt="Ibn Mas'ud Quran Academy Logo"
        style={{
          height: light ? 50 : 48,
          width: 'auto',
          display: 'block',
          filter: light ? 'brightness(1.12) contrast(1.05)' : 'none',
        }}
      />
      <span className="brand-text-wrap">
        <span
          className="brand-name"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: light ? '#ffffff' : '#820004',
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.01em',
          }}
        >
          Ibn Mas&apos;ud
        </span>
        <span
          className="brand-tagline"
          style={{
            color: light ? '#ccb687' : '#7b0304',
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}
        >
          Quran Academy
        </span>
      </span>
    </span>
  );
}

export function TitleDivider({ white = false }) {
  return (
    <img
      src={white ? '/assets/img/icons/title-white.svg' : '/assets/img/icons/title.svg'}
      alt=""
      aria-hidden="true"
      style={{
        display: 'inline-block',
        height: 22,
        width: 'auto',
        filter: white ? 'none' : 'sepia(1) hue-rotate(-45deg) saturate(3) brightness(0.65)',
      }}
    />
  );
}

export function MosqueTinyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#ccb687" aria-hidden="true">
      <path d="M12 2C10.2 4.5 7 6.5 7 11V14H17V11C17 6.5 13.8 4.5 12 2ZM4 15V21H9V17C9 15.9 10.3 15 12 15C13.7 15 15 15.9 15 17V21H20V15H4Z" />
    </svg>
  );
}

export function EightPointStarFrame({ children, size = 420 }) {
  return (
    <div style={{ position: 'relative', width: size, maxWidth: '100%', aspectRatio: '1', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        viewBox="0 0 400 400"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        aria-hidden="true"
      >
        <defs>
          <clipPath id="rub-el-hizb-clip">
            <rect x="64" y="64" width="272" height="272" rx="14" />
            <rect x="64" y="64" width="272" height="272" rx="14" transform="rotate(45 200 200)" />
          </clipPath>
        </defs>
        {/* Outer green frame */}
        <rect
          x="36"
          y="36"
          width="328"
          height="328"
          rx="18"
          fill="none"
          stroke="#1D8E5A"
          strokeWidth="12"
        />
        <rect
          x="36"
          y="36"
          width="328"
          height="328"
          rx="18"
          fill="none"
          stroke="#1D8E5A"
          strokeWidth="12"
          transform="rotate(45 200 200)"
        />
        {/* Inner yellow frame */}
        <rect
          x="54"
          y="54"
          width="292"
          height="292"
          rx="16"
          fill="none"
          stroke="#F5C50B"
          strokeWidth="10"
        />
        <rect
          x="54"
          y="54"
          width="292"
          height="292"
          rx="16"
          fill="none"
          stroke="#F5C50B"
          strokeWidth="10"
          transform="rotate(45 200 200)"
        />
      </svg>
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '68%',
          height: '68%',
          borderRadius: '18px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 28px rgba(0,0,0,0.18)',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function QuatrefoilFrame({ imageSrc, children }) {
  return (
    <div style={{ position: 'relative', width: 420, maxWidth: '100%', aspectRatio: '1', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 400 400" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <clipPath id="quatrefoil-clip">
            <path d="M200 18 C242 62, 290 78, 326 110 C340 155, 365 182, 382 200 C365 218, 340 245, 326 290 C290 322, 242 338, 200 382 C158 338, 110 322, 74 290 C60 245, 35 218, 18 200 C35 182, 60 155, 74 110 C110 78, 158 62, 200 18 Z" />
          </clipPath>
        </defs>
        <path
          d="M200 10 C246 56, 296 72, 334 106 C348 152, 374 180, 390 200 C374 220, 348 248, 334 294 C296 328, 246 344, 200 390 C154 344, 104 328, 66 294 C52 248, 26 220, 10 200 C26 180, 52 152, 66 106 C104 72, 154 56, 200 10 Z"
          fill="#F5C50B"
          fillOpacity="0.9"
        />
        <image
          href={imageSrc}
          x="16"
          y="16"
          width="368"
          height="368"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#quatrefoil-clip)"
        />
      </svg>
      <div style={{ position: 'relative', zIndex: 3 }}>{children}</div>
    </div>
  );
}
