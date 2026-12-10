import React from 'react';

export default function BrandLogo({ variant = 'light' }) {
  const isDark = variant === 'dark';
  const upperBoltColor = isDark ? '#FFFFFF' : '#202020';
  const lowerBoltColor = '#8D7243';
  const titleColor = isDark ? '#FFFFFF' : '#202020';
  const subtitleColor = isDark ? 'rgba(255, 255, 255, 0.72)' : '#626262';

  return (
    <span className="spc-brand-lockup">
      <svg
        className="spc-brand-emblem"
        viewBox="0 0 506 477"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <polygon
          points="506,0 57,229 22,325 173,325 80,406 275,274 155,274"
          fill={upperBoltColor}
        />
        <polygon
          points="0,477 377,256 245,256 312,228 479,228 444,325"
          fill={lowerBoltColor}
        />
      </svg>
      <span className="spc-brand-wordmark">
        <span className="spc-brand-name" style={{ color: titleColor }}>
          SUPERGIANT
        </span>
        <span className="spc-brand-sub" style={{ color: subtitleColor }}>
          POWER CORPORATION
        </span>
      </span>
    </span>
  );
}
