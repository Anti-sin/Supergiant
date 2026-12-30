import React, { useState } from 'react';

const BRAND_ACCENT = '#8D7243';
const FALLBACK_IMG = '/execution/panels.jpg';

const LedgerImage = ({ src, alt, className }) => {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMG);
  return (
    <img
      src={imgSrc}
      alt={alt || 'Supergiant Power Corporation'}
      onError={() => {
        if (imgSrc !== FALLBACK_IMG) setImgSrc(FALLBACK_IMG);
      }}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
};

export default function SubpageLedger({
  items = [],
  navigate,
  ButtonComponent,
  specLabel = 'SPECIFICATION REQUIRED',
  cursorLabel = 'VIEW',
}) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="spc-swiss-container spc-subpage-ledger">
      {items.map((item, idx) => {
        const reverse = idx % 2 === 1;
        const isDimmed = hoveredId !== null && hoveredId !== item.id;
        return (
          <article
            key={item.id}
            id={item.anchor}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={`spc-swiss-grid spc-subpage-ledger-item ${reverse ? 'is-reverse' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
          >
            <div className="spc-col-1-5 spc-ledger-media-col">
              <div
                className={`spc-depth-plate-wrap ${reverse ? 'is-portrait-shift' : ''}`}
                data-cursor={cursorLabel}
              >
                <div className="spc-depth-plate-inner">
                  <LedgerImage
                    src={item.image || FALLBACK_IMG}
                    alt={item.title}
                    className="spc-subpage-ledger-img"
                  />
                </div>
              </div>
            </div>

            <div className="spc-col-7-12 spc-ledger-text-col">
              <span className="spc-ledger-watermark" aria-hidden="true">
                {item.id}
              </span>
              <div className="spc-ledger-stagger spc-spatial-eyebrow-row">
                <span className="spc-mono-accent">{item.id}</span>
                <span className="spc-telemetry">{item.service}</span>
              </div>

              <h3 className="spc-ledger-stagger spc-subpage-ledger-title">{item.title}</h3>
              <p className="spc-ledger-stagger spc-subpage-ledger-desc">{item.desc}</p>

              {item.include && (
                <div className="spc-ledger-stagger spc-subpage-ledger-spec">
                  <div className="spc-telemetry" style={{ color: BRAND_ACCENT }}>
                    {specLabel}
                  </div>
                  <div className="spc-subpage-ledger-spec-text">{item.include}</div>
                </div>
              )}

              <div className="spc-ledger-stagger spc-ledger-actions">
                <ButtonComponent
                  onClick={() =>
                    navigate('contact', { service: item.service, category: item.title })
                  }
                  variant="dark"
                  arrow="→"
                >
                  {item.cta || 'Request quote'}
                </ButtonComponent>
                {item.secondaryLink && (
                  <button
                    type="button"
                    onClick={() => navigate(item.secondaryLink.route)}
                    className="spc-cross-link"
                  >
                    {item.secondaryLink.label}
                  </button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
