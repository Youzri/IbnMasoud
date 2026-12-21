import React from 'react';

export function MihrabLogo({ light = false }) {
  return (
    <span className="brand-logo">
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M14 19C14 13.477 18.477 9 24 9C29.523 9 34 13.477 34 19V25H14V19Z"
          fill="#F5C50B"
        />
        <path
          d="M24 4L25.5 7.5H22.5L24 4Z"
          fill="#F5C50B"
        />
        <path
          d="M6 23L24 29L42 23V39L24 44L6 39V23Z"
          fill={light ? '#ffffff' : '#1D8E5A'}
          stroke={light ? '#1D8E5A' : '#111111'}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M24 29V44"
          stroke={light ? '#1D8E5A' : '#ffffff'}
          strokeWidth="1.6"
        />
        <path
          d="M10 27L21 31M10 32L21 36M38 27L27 31M38 32L27 36"
          stroke={light ? '#1D8E5A' : '#ffffff'}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="brand-text-wrap">
        <span className="brand-name" style={{ color: light ? '#ffffff' : '#1D8E5A' }}>
          Mihrab
        </span>
        {!light && <span className="brand-tagline">Islamic Center Template</span>}
      </span>
    </span>
  );
}

export function TitleDivider({ white = false }) {
  const stroke = white ? '#ffffff' : '#1D8E5A';
  return (
    <svg
      width="126"
      height="20"
      viewBox="0 0 126 20"
      fill="none"
      aria-hidden="true"
      style={{ display: 'inline-block' }}
    >
      <line x1="16" y1="10" x2="110" y2="10" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="63" cy="10" r="2.5" fill={stroke} />
      <circle cx="42" cy="10" r="1.5" fill={stroke} />
      <circle cx="84" cy="10" r="1.5" fill={stroke} />
      <path
        d="M16 10C12 10 10 6 12 4C14 2 17 4 16 7C15 10 10 10 6 10C10 10 15 10 16 13C17 16 14 18 12 16C10 14 12 10 16 10Z"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M110 10C114 10 116 6 114 4C112 2 109 4 110 7C111 10 116 10 120 10C116 10 111 10 110 13C109 16 112 18 114 16C116 14 114 10 110 10Z"
        stroke={stroke}
        strokeWidth="1"
      />
    </svg>
  );
}

export function MosqueTinyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#F5C50B" aria-hidden="true">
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
