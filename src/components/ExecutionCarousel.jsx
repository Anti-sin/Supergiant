import React, { useState } from 'react';

const SLIDES = [
  {
    id: 1,
    num: '01',
    title: 'Solar Plant Field Execution',
    sub: 'Ground-mount & utility scale arrays',
    image: '/exec-solar-panels.jpg',
  },
  {
    id: 2,
    num: '02',
    title: 'BOS Cabling & Module Mounting',
    sub: 'Under-panel DC stringing & corrosion protection',
    image: '/execution/cabling_bos.jpg',
  },
  {
    id: 3,
    num: '03',
    title: 'Substation & Grid Interconnection',
    sub: 'High-voltage pooling switchyard up to 400 kV',
    image: '/exec-substation.jpg',
  },
];

export default function ExecutionCarousel() {
  const [currentIdx, setCurrentIdx] = useState(1); // Default to slide 02 (center)

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  // Helper to get relative offset: -1 (left), 0 (center/active), 1 (right)
  const getSlidePosition = (index) => {
    const diff = (index - currentIdx + SLIDES.length) % SLIDES.length;
    if (diff === 0) return 'center';
    if (diff === 1 || (diff > 1 && diff !== SLIDES.length - 1)) return 'right';
    return 'left';
  };

  // Calculate indicator position along the timeline line:
  // 0 -> exactly at left box, 1 -> exactly at center (50%), 2 -> exactly at right box
  const indicatorPercent = currentIdx === 0 ? 0 : currentIdx === 1 ? 50 : 100;

  return (
    <div className="exec-carousel-component">
      {/* 3-Parallelogram Perspective Stage */}
      <div className="exec-carousel-stage">
        {SLIDES.map((slide, index) => {
          const pos = getSlidePosition(index);
          const isCenter = pos === 'center';

          return (
            <div
              key={slide.id}
              className={`exec-parallelogram-card pos-${pos} ${isCenter ? 'is-active' : ''}`}
              onClick={() => setCurrentIdx(index)}
            >
              {/* Gold Number Badge in Parallelogram coordinate */}
              <div className="exec-badge-wrap">
                <span className="exec-slide-badge">{slide.num}</span>
              </div>

              {/* Clipped image wrapper */}
              <div className="exec-card-inner">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="exec-card-img"
                  loading="lazy"
                />
                <div className="exec-card-overlay" />
              </div>

              {/* Gold border frame for active center slide */}
              {isCenter && <div className="exec-card-gold-frame" />}
            </div>
          );
        })}
      </div>

      {/* Control Navigation Bar Below */}
      <div className="exec-carousel-controls">
        {/* Progress Timeline Track */}
        <div className="exec-carousel-timeline">
          <div className="exec-timeline-box left-box" />
          <div className="exec-timeline-track-wrap">
            <div className="exec-timeline-line" />
            <div
              className="exec-timeline-indicator"
              style={{
                left: `${indicatorPercent}%`,
              }}
            />
          </div>
          <div className="exec-timeline-box right-box" />
        </div>

        {/* Counter Display & Arrow Buttons */}
        <div className="exec-carousel-nav-actions">
          <div className="exec-carousel-counter">
            <span className="counter-current">{SLIDES[currentIdx].num}</span>
            <span className="counter-sep">/</span>
            <span className="counter-total">0{SLIDES.length}</span>
          </div>

          <div className="exec-arrow-group">
            <button
              type="button"
              className="exec-arrow-btn prev-btn"
              onClick={handlePrev}
              aria-label="Previous slide"
            >
              ←
            </button>
            <button
              type="button"
              className="exec-arrow-btn next-btn"
              onClick={handleNext}
              aria-label="Next slide"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
