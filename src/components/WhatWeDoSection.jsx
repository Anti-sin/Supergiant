import React from 'react';

export default function WhatWeDoSection({ t }) {
  return (
    <section id="what" className="dark">
      <div className="sec-header-wrap">
        <div className="sec-line" aria-hidden="true" />
        <div className="lbl">{t?.n2 || 'WHAT WE DO'}</div>
        <h2 className="dsp" style={{ marginTop: '14px' }}>
          <span className="ln">
            <span>{t.wh1}</span>
          </span>
          <span className="ln">
            <span>{t.wh2}</span>
          </span>
        </h2>
        <p className="lead" style={{ marginTop: '22px', color: '#d9d4c8' }}>
          {t.wp}
        </p>
      </div>

      {/* 5 Capabilities Flow Rail */}
      <div className="flow" id="flow">
        <div className="rail">
          <i id="ri" />
        </div>
        <div className="node">
          <h3>{t.c1}</h3>
          <p>{t.d1}</p>
        </div>
        <div className="node">
          <h3>{t.c2}</h3>
          <p>{t.d2}</p>
        </div>
        <div className="node">
          <h3>{t.c3}</h3>
          <p>{t.d3}</p>
        </div>
        <div className="node soon">
          <h3>{t.c4}</h3>
          <p>{t.d4}</p>
          <em>{t.soon}</em>
        </div>
        <div className="node">
          <h3>{t.c5}</h3>
          <p>{t.d5}</p>
        </div>
      </div>

      {/* Integrated Power Trading Architecture Diagram */}
      <div className="trading-flow">
        <div className="trade-box">
          <div className="tag">{t.tf_gen}</div>
          <h4>{t.tf_gen_t}</h4>
          <p>{t.tf_gen_d}</p>
        </div>
        <div className="trade-arrow">→</div>
        <div className="trade-box center-box">
          <div className="tag">{t.tf_sg}</div>
          <h4>{t.tf_sg_t}</h4>
          <p>{t.tf_sg_d}</p>
        </div>
        <div className="trade-arrow">→</div>
        <div className="trade-box">
          <div className="tag">{t.tf_buy}</div>
          <h4>{t.tf_buy_t}</h4>
          <p>{t.tf_buy_d}</p>
        </div>
      </div>
      <div className="trade-note">{t.tf_note}</div>
    </section>
  );
}
