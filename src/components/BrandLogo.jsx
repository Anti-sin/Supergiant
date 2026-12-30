import React from 'react';

export default function BrandLogo({ variant = 'light' }) {
  const isDark = variant === 'dark';
  const src = isDark
    ? '/brand/SPC_Primary_White_Transparent.png'
    : '/brand/SPC_Primary_Color_Transparent.png';

  return (
    <span className={`spc-brand-lockup ${isDark ? 'is-dark' : 'is-light'}`}>
      <img
        src={src}
        alt="Supergiant Power Corporation"
        className="spc-brand-lockup-img"
        width="1381"
        height="697"
        decoding="async"
      />
    </span>
  );
}
