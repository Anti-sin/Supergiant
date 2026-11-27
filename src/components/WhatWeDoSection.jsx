import React, { useEffect, useRef, useState } from 'react';

export default function WhatWeDoSection({ t }) {
  const flowRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [thresholds, setThresholds] = useState([0, 0.25, 0.5, 0.75, 1]);
  const [railStyle, setRailStyle] = useState({});

  useEffect(() => {
    let rafId = null;
    let current = 0;
    let target = 0;
    let velocity = 0;
    let lastTime = performance.now();
    const stiffness = 65;
    const damping = 16;
    const mass = 1.0;

    const measureAndUpdateTarget = () => {
      const flowEl = flowRef.current;
      if (!flowEl) return;

      const flowRect = flowEl.getBoundingClientRect();
      const nodes = flowEl.querySelectorAll('.node');
      if (nodes.length === 5) {
        const isMobile = window.innerWidth <= 860;
        if (isMobile) {
          const centers = Array.from(nodes).map((n) => {
            const r = n.getBoundingClientRect();
            return r.top - flowRect.top + 7;
          });
          const start = centers[0];
          const end = centers[4];
          const span = Math.max(1, end - start);
          setRailStyle({
            top: `${start}px`,
            height: `${span}px`,
            bottom: 'auto',
          });
          setThresholds(centers.map((c, idx) => idx === 0 ? 0 : Math.max(0, (c - start - 7) / span)));
        } else {
          const centers = Array.from(nodes).map((n) => {
            const r = n.getBoundingClientRect();
            return r.left - flowRect.left + 7;
          });
          const start = centers[0];
          const end = centers[4];
          const span = Math.max(1, end - start);
          setRailStyle({
            left: `${start}px`,
            width: `${span}px`,
            right: 'auto',
          });
          setThresholds(centers.map((c, idx) => idx === 0 ? 0 : Math.max(0, (c - start - 7) / span)));
        }
      }

      const vh = window.innerHeight || 800;
      const startY = vh * 0.85;
      const endY = vh * 0.28;
      const raw = (startY - flowRect.top) / (startY - endY);
      target = Math.max(0, Math.min(1, raw));
    };

    const tick = (now) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const force = stiffness * (target - current) - damping * velocity;
      const accel = force / mass;
      velocity += accel * dt;
      current += velocity * dt;

      const clamped = Math.max(0, Math.min(1, current));
      setProgress(clamped);

      if (Math.abs(target - current) > 0.0005 || Math.abs(velocity) > 0.0005) {
        rafId = requestAnimationFrame(tick);
      } else {
        current = target;
        velocity = 0;
        setProgress(target);
        rafId = null;
      }
    };

    const onScrollOrResize = () => {
      measureAndUpdateTarget();
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    measureAndUpdateTarget();
    current = target;
    setProgress(target);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);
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
      <div
        className="flow"
        id="flow"
        ref={flowRef}
        style={{ '--flow-progress': progress }}
      >
        <div className="rail" style={railStyle}>
          <i id="ri" />
        </div>
        <div className={`node ${progress >= thresholds[0] ? 'is-active' : ''}`}>
          <h3>{t.c1}</h3>
          <p>{t.d1}</p>
        </div>
        <div className={`node ${progress >= thresholds[1] ? 'is-active' : ''}`}>
          <h3>{t.c2}</h3>
          <p>{t.d2}</p>
        </div>
        <div className={`node ${progress >= thresholds[2] ? 'is-active' : ''}`}>
          <h3>{t.c3}</h3>
          <p>{t.d3}</p>
        </div>
        <div className={`node soon ${progress >= thresholds[3] ? 'is-active' : ''}`}>
          <h3>{t.c4}</h3>
          <p>{t.d4}</p>
          <em>{t.soon}</em>
        </div>
        <div className={`node ${progress >= thresholds[4] ? 'is-active' : ''}`}>
          <h3>{t.c5}</h3>
          <p>{t.d5}</p>
        </div>
      </div>

      {/* Integrated Power Trading Architecture Flow (Borderless) */}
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
