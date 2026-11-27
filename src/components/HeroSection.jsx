import React from 'react';

export default function HeroSection({ t }) {
  return (
    <section id="hero">
      <div className="vid has" id="vid">
        <video src="/hero.mp4" muted loop playsInline autoPlay preload="metadata" />
      </div>
      <div className="hero-content">
        <div className="sec-line" aria-hidden="true" />
        <h1 className="dsp">
          <span className="ln">
            <span>{t.h1a}</span>
          </span>
          <span className="ln">
            <span>
              {t.h1b} <span className="g">{t.h1c}</span>
            </span>
          </span>
        </h1>
        <p>{t.hp}</p>
        <div className="row">
          <a className="btn" href="#what">
            {t.hb}
          </a>
          <a className="tx" href="#contact">
            {t.cta}
          </a>
        </div>
        <div className="tags">{t.tags}</div>
      </div>
    </section>
  );
}
