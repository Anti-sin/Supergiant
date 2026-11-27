import React, { useState, useEffect } from 'react';

const PARTNERS = [
  {
    id: '01',
    num: '01',
    title: 'ABCI Solar',
    subtitle: 'Clean Energy Solutions',
    bullets: [
      'Project channel partner in India & abroad',
      'Project supply & turnkey execution',
    ],
  },
  {
    id: '02',
    num: '02',
    title: 'Raywatt Solar',
    subtitle: 'Power Systems, Hyderabad',
    bullets: [
      'Commercial, industrial & residential EPC',
      'Rooftop, ground-mounted & carports',
      'Design to O&M under one roof',
    ],
  },
  {
    id: '03',
    num: '03',
    title: 'Fate Furry Energy',
    subtitle: 'LLP, since 2018',
    bullets: [
      'Solar & vertical-axis wind turbines',
      'Hybrid solar & wind systems',
      'Multi-state project footprint',
    ],
  },
];

const DURATION_MS = 4500;

export default function BuildPartnersCarousel() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // 4.5-second auto-advancing slideshow with smooth golden bar fill
  useEffect(() => {
    let lastTime = performance.now();
    let animId;

    const tick = (now) => {
      const delta = now - lastTime;
      lastTime = now;

      if (!isPaused) {
        setProgress((prev) => {
          const next = prev + (delta / DURATION_MS) * 100;
          if (next >= 100) {
            setCurrentIdx((c) => (c + 1) % PARTNERS.length);
            return 0;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  // Click side card to switch partner & reset timer
  const handleSelectPartner = (idx) => {
    setCurrentIdx(idx);
    setProgress(0);
  };

  // Helper to determine position: left, center, right
  const getCardPosition = (index) => {
    const diff = (index - currentIdx + PARTNERS.length) % PARTNERS.length;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    return 'left';
  };

  return (
    <div className="build-partners-carousel">
      {/* 3 Slanted Parallelogram Cards Stage */}
      <div className="bpc-stage">
        {PARTNERS.map((partner, index) => {
          const pos = getCardPosition(index);
          const isCenter = pos === 'center';

          return (
            <div
              key={partner.id}
              className={`bpc-card pos-${pos} ${isCenter ? 'is-active' : ''}`}
              onClick={() => !isCenter && handleSelectPartner(index)}
              onMouseEnter={() => isCenter && setIsPaused(true)}
              onMouseLeave={() => isCenter && setIsPaused(false)}
              role={!isCenter ? 'button' : undefined}
              tabIndex={!isCenter ? 0 : undefined}
              onKeyDown={(e) => {
                if (!isCenter && (e.key === 'Enter' || e.key === ' ')) {
                  handleSelectPartner(index);
                }
              }}
              aria-label={!isCenter ? `Switch to ${partner.title}` : undefined}
            >
              {/* Counter-skewed inner content (straight typography) */}
              <div className="bpc-card-inner">
                {/* Gold square badge */}
                <div className={`bpc-badge ${isCenter ? 'bpc-badge-active' : 'bpc-badge-muted'}`}>
                  {partner.num}
                </div>

                <div className="bpc-body">
                  <h4 className="bpc-title">{partner.title}</h4>
                  <span className="bpc-subtitle">{partner.subtitle}</span>

                  <ul className="bpc-bullets">
                    {partner.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className={`bpc-bullet-${bIdx + 1}`}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sleek Golden Progress Track (240px wide, 2px high, tiny square end caps, 4.5s fill) */}
      <div className="bpc-progress-container" aria-hidden="true">
        <div className="bpc-cap" />
        <div className="bpc-track">
          <div
            className="bpc-fill"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
        <div className="bpc-cap" />
      </div>
    </div>
  );
}
