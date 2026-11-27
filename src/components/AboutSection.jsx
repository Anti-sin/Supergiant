import React from 'react';

export default function AboutSection({ t, stat1Ref, stat2Ref, stat3Ref }) {
  return (
    <section id="about">
      <div className="sec-line" aria-hidden="true" />
      <div className="lbl">{t.al}</div>
      <h2 className="dsp" style={{ marginTop: '14px' }}>
        <span className="ln">
          <span>{t.ah1}</span>
        </span>
        <span className="ln">
          <span>{t.ah2}</span>
        </span>
      </h2>
      <p className="lead" style={{ marginTop: '26px' }}>
        {t.ap}
      </p>
      <div className="stats">
        <div className="stat">
          <div className="num">
            <span ref={stat3Ref}>0</span> GW+
          </div>
          <p>{t.s3}</p>
        </div>
        <div className="stat">
          <div className="num">
            <span ref={stat2Ref}>0</span>+ MW
          </div>
          <p>{t.s2}</p>
        </div>
        <div className="stat">
          <div className="num">
            <span ref={stat1Ref}>0</span> MW
          </div>
          <p>{t.s1}</p>
        </div>
      </div>
      <p className="jar">{t.jar}</p>

      {/* Mounting Structure Diagram */}
      <div className="draw" id="draw" aria-hidden="true">
        <img
          src="/solar-structure-hd.png"
          srcSet="/solar-structure.png 1024w, /solar-structure-hd.png 3072w"
          sizes="(max-width: 860px) 100vw, 860px"
          alt="Solar mounting structure bays schematic"
          className="solar-structure-img"
        />
      </div>
    </section>
  );
}
