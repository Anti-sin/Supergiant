import React, { useState } from 'react';
import ExecutionCallouts from './ExecutionCallouts';

export default function ExecutionSection({ t }) {
  const [activeTooltip, setActiveTooltip] = useState(null);

  return (
    <section id="execution" className={activeTooltip ? 'has-active-focus' : ''}>
      {/* Section indicator line positioned relative to section container in the left gutter */}
      <div className="sec-line" aria-hidden="true" />

      {/* Top Section Header Block (blurred & dimmed on item hover) */}
      <div className={`exec-header-block ${activeTooltip ? 'is-blurred' : ''}`}>
        <div className="lbl">{t.ex_l}</div>
        <h2 className="dsp" style={{ marginTop: '14px' }}>
          <span className="ln">
            <span>{t.ex_h1}</span>
          </span>
          <span className="ln">
            <span className="g">{t.ex_h2}</span>
          </span>
        </h2>
        <p className="lead" style={{ marginTop: '22px' }}>
          {t.ex_p}
        </p>
      </div>

      {/* Execution Pillars & Who We Work With Callouts */}
      <ExecutionCallouts
        t={t}
        activeTooltip={activeTooltip}
        setActiveTooltip={setActiveTooltip}
      />
    </section>
  );
}
