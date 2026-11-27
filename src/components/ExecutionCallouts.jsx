import React, { useState } from 'react';

export default function ExecutionCallouts({ t, activeTooltip: propActiveTooltip, setActiveTooltip: propSetActiveTooltip }) {
  // State for active tooltip: null, 'pillar-inhouse', 'pillar-epc', 'sec-gov', 'sec-semigov', 'sec-private'
  const [internalActiveTooltip, setInternalActiveTooltip] = useState(null);
  const activeTooltip = propActiveTooltip !== undefined ? propActiveTooltip : internalActiveTooltip;
  const setActiveTooltip = propSetActiveTooltip || setInternalActiveTooltip;

  const handleMouseEnter = (key) => setActiveTooltip(key);
  const handleMouseLeave = () => setActiveTooltip(null);
  const handleToggle = (key) => setActiveTooltip((prev) => (prev === key ? null : key));

  return (
    <div className={`exec-callouts-wrap ${activeTooltip ? 'has-active-focus' : ''}`}>
      {/* Top Row: Two Primary Execution Pillars */}
      <div className="exec-callouts-row exec-pillars-row">
        {/* Pillar 1: Solar, BESS & Power Infrastructure */}
        <div
          className={`exec-callout-item ${activeTooltip === 'pillar-inhouse' ? 'is-hovered' : ''}`}
          onMouseEnter={() => handleMouseEnter('pillar-inhouse')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleToggle('pillar-inhouse')}
          tabIndex={0}
          onFocus={() => handleMouseEnter('pillar-inhouse')}
          onBlur={handleMouseLeave}
        >
          {/* Tooltip Card & Top Connector Stem */}
          <div className="exec-tooltip-wrapper tooltip-inhouse-wrap" role="tooltip">
            {/* 1.5px gold connector line starting from top-center of badge, going up, bending 45 deg right, attaching to bottom-left of tooltip card */}
            <div className="exec-tooltip-stem" aria-hidden="true">
              <svg width="44" height="42" viewBox="0 0 44 42" fill="none">
                <circle cx="8" cy="38" r="2.5" fill="#B8862D" />
                <path d="M8 38 L8 22 L24 6 L44 6" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="exec-tooltip-card">
              <ul className="exec-tooltip-list">
                <li>{t?.ex_inhouse_1 || '250+ MW of solar EPC expertise'}</li>
                <li>{t?.ex_inhouse_2 || 'BESS, substations and transmission lines up to 400 kV'}</li>
                <li>{t?.ex_inhouse_3 || 'Liaisoning with DISCOMs and TRANSCOs'}</li>
                <li>{t?.ex_inhouse_4 || 'Active since 2021 on large utility solar sites'}</li>
                <li>{t?.ex_inhouse_5 || 'AC/DC and HT/LT cabling, piling and corrosion protection'}</li>
              </ul>
            </div>
          </div>

          <div className="exec-callout-badge-slot">
            <div className="exec-callout-icon-parallelogram">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="1" />
                <line x1="2" y1="10" x2="22" y2="10" />
                <line x1="12" y1="3" x2="12" y2="17" />
                <line x1="7" y1="17" x2="5" y2="21" />
                <line x1="17" y1="17" x2="19" y2="21" />
                <line x1="4" y1="21" x2="20" y2="21" />
              </svg>
            </div>
          </div>

          <div className="exec-callout-body">
            <div className="exec-callout-text">
              <div className="exec-callout-badge">{t?.ex_inhouse_tag || 'IN-HOUSE I&C TEAM'}</div>
              <h3 className="exec-callout-title">
                <span>Solar, BESS &amp;</span>
                <span>Power Infrastructure</span>
              </h3>
            </div>
            {/* Continuous bottom circuit underline connecting to arrow */}
            <div className="exec-circuit-track">
              <div className="exec-circuit-line" />
              <svg className="exec-circuit-corner" width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
                <path d="M0 7.25 L4 7.25 L13 0.75" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="exec-circuit-arrow-box" aria-hidden="true">
                <span className="exec-circuit-arrow">↗</span>
              </div>
            </div>
          </div>
        </div>

        {/* Diagonal Subtle Divider */}
        <div className="exec-callouts-diag-divider" aria-hidden="true" />

        {/* Pillar 2: Turnkey EPC Group */}
        <div
          className={`exec-callout-item ${activeTooltip === 'pillar-epc' ? 'is-hovered' : ''}`}
          onMouseEnter={() => handleMouseEnter('pillar-epc')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleToggle('pillar-epc')}
          tabIndex={0}
          onFocus={() => handleMouseEnter('pillar-epc')}
          onBlur={handleMouseLeave}
        >
          {/* Tooltip Card & Top Connector Stem */}
          <div className="exec-tooltip-wrapper tooltip-epc-wrap" role="tooltip">
            <div className="exec-tooltip-stem" aria-hidden="true">
              <svg width="44" height="42" viewBox="0 0 44 42" fill="none">
                <circle cx="8" cy="38" r="2.5" fill="#B8862D" />
                <path d="M8 38 L8 22 L24 6 L44 6" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="exec-tooltip-card">
              <ul className="exec-tooltip-list">
                <li>{t?.ex_epc_1 || '300+ MW of combined turnkey EPC experience'}</li>
                <li>{t?.ex_epc_2 || '2 GW+ of sublet projects, design and BOS handled'}</li>
                <li>{t?.ex_epc_3 || 'Teamed up project by project to suit tender size and site location'}</li>
              </ul>
            </div>
          </div>

          <div className="exec-callout-badge-slot">
            <div className="exec-callout-icon-parallelogram">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
                <path d="M10 10V5a2 2 0 0 1 4 0v5" />
                <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
              </svg>
            </div>
          </div>

          <div className="exec-callout-body">
            <div className="exec-callout-text">
              <div className="exec-callout-badge">{t?.ex_epc_tag || 'PARTNER EPC GROUP'}</div>
              <h3 className="exec-callout-title">
                <span>Turnkey EPC</span>
                <span>Group</span>
              </h3>
            </div>
            <div className="exec-circuit-track">
              <div className="exec-circuit-line" />
              <svg className="exec-circuit-corner" width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
                <path d="M0 7.25 L4 7.25 L13 0.75" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="exec-circuit-arrow-box" aria-hidden="true">
                <span className="exec-circuit-arrow">↗</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Who We Work With */}
      <div className="exec-sectors-section">
        <div className="exec-sectors-header">
          <span className="lbl">{t?.sec_title || 'WHO WE WORK WITH'}</span>
          <div className="exec-sectors-heading-line" />
        </div>

        <div className="exec-callouts-row exec-sectors-row">
          {/* Sector 1: Government */}
          <div
            className={`exec-callout-item sector-item ${activeTooltip === 'sec-gov' ? 'is-hovered' : ''}`}
            onMouseEnter={() => handleMouseEnter('sec-gov')}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleToggle('sec-gov')}
            tabIndex={0}
            onFocus={() => handleMouseEnter('sec-gov')}
            onBlur={handleMouseLeave}
          >
            <div className="exec-tooltip-wrapper tooltip-sector-wrap" role="tooltip">
              <div className="exec-tooltip-stem" aria-hidden="true">
                <svg width="40" height="38" viewBox="0 0 40 38" fill="none">
                  <circle cx="8" cy="34" r="2.5" fill="#B8862D" />
                  <path d="M8 34 L8 20 L22 6 L40 6" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="exec-tooltip-card">
                <p className="exec-tooltip-desc">
                  {t?.sec_1_d || 'Reliable supply, compliant execution and one point of accountability for tenders and schemes.'}
                </p>
              </div>
            </div>

            <div className="exec-callout-badge-slot">
              <div className="exec-callout-icon-parallelogram">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-6 9 6v1H3V9z" />
                  <path d="M5 10v9" />
                  <path d="M9 10v9" />
                  <path d="M15 10v9" />
                  <path d="M19 10v9" />
                  <path d="M2 21h20" />
                </svg>
              </div>
            </div>

            <div className="exec-callout-body">
              <div className="exec-callout-text">
                <h4 className="exec-callout-sector-title">{t?.sec_1_h || 'Government'}</h4>
              </div>
              <div className="exec-circuit-track">
                <div className="exec-circuit-line" />
                <svg className="exec-circuit-corner" width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
                  <path d="M0 7.25 L4 7.25 L13 0.75" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="exec-circuit-arrow-box" aria-hidden="true">
                  <span className="exec-circuit-arrow">↗</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sector 2: Semi-Government */}
          <div
            className={`exec-callout-item sector-item ${activeTooltip === 'sec-semigov' ? 'is-hovered' : ''}`}
            onMouseEnter={() => handleMouseEnter('sec-semigov')}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleToggle('sec-semigov')}
            tabIndex={0}
            onFocus={() => handleMouseEnter('sec-semigov')}
            onBlur={handleMouseLeave}
          >
            <div className="exec-tooltip-wrapper tooltip-sector-wrap" role="tooltip">
              <div className="exec-tooltip-stem" aria-hidden="true">
                <svg width="40" height="38" viewBox="0 0 40 38" fill="none">
                  <circle cx="8" cy="34" r="2.5" fill="#B8862D" />
                  <path d="M8 34 L8 20 L22 6 L40 6" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="exec-tooltip-card">
                <p className="exec-tooltip-desc">
                  {t?.sec_2_d || 'Predictable delivery for utilities, PSUs and institutions, with clear timelines.'}
                </p>
              </div>
            </div>

            <div className="exec-callout-badge-slot">
              <div className="exec-callout-icon-parallelogram">
                <svg width="27" height="27" viewBox="0 0 345 189" fill="currentColor">
                  <path fillRule="evenodd" d="M48 0 L42 4 L37 12 L7 75 L0 94 L1 103 L14 112 L35 121 L43 121 L49 118 L54 110 L59 110 L68 114 L73 118 L66 130 L65 136 L67 143 L72 149 L81 153 L89 152 L92 158 L98 163 L112 164 L119 174 L136 177 L139 183 L144 187 L155 189 L162 186 L167 181 L173 168 L189 180 L195 180 L204 176 L207 173 L209 166 L223 165 L229 159 L231 153 L241 153 L246 151 L254 140 L262 140 L268 137 L274 129 L274 115 L284 113 L292 114 L301 121 L309 121 L336 109 L344 101 L345 94 L331 61 L306 10 L296 0 L284 1 L259 13 L253 19 L251 29 L239 26 L225 19 L207 4 L163 5 L154 9 L145 19 L112 22 L93 28 L91 18 L86 13 L63 2 L48 0 Z M51 7 L55 7 L78 18 L84 23 L84 27 L44 112 L38 113 L12 102 L9 99 L9 92 L28 53 L28 50 L51 7 Z M289 7 L294 8 L301 19 L336 93 L336 98 L333 102 L308 113 L303 113 L294 99 L261 28 L261 22 L263 20 L289 7 Z M177 11 L204 13 L220 26 L235 34 L256 38 L288 106 L280 105 L267 109 L236 77 L230 73 L220 71 L216 66 L206 44 L195 37 L179 36 L165 39 L158 43 L157 48 L148 58 L140 61 L128 59 L126 57 L128 49 L156 19 L165 13 L177 11 Z M140 24 L145 25 L140 29 L134 29 L119 47 L118 59 L125 67 L128 69 L142 69 L155 63 L162 56 L167 47 L184 44 L193 45 L202 53 L204 60 L212 74 L219 80 L227 82 L237 92 L239 92 L264 118 L267 123 L267 127 L262 131 L254 130 L220 97 L213 92 L210 93 L210 97 L216 105 L245 134 L245 139 L240 145 L232 143 L202 113 L200 113 L195 107 L190 106 L188 108 L189 112 L219 142 L223 149 L223 153 L219 158 L211 157 L183 129 L174 124 L172 126 L174 133 L189 147 L189 149 L201 162 L201 167 L197 171 L190 171 L180 163 L177 150 L171 142 L165 139 L154 139 L150 131 L143 127 L131 126 L123 116 L107 114 L107 111 L97 103 L86 103 L76 110 L64 103 L58 102 L88 38 L107 32 L133 28 L140 24 Z M89 111 L97 112 L100 116 L100 121 L90 141 L87 144 L80 144 L75 140 L74 133 L84 114 L89 111 Z M111 123 L118 123 L122 126 L122 137 L112 154 L109 156 L102 156 L98 151 L98 144 L105 130 L111 123 Z M135 135 L142 136 L146 140 L147 144 L137 164 L133 168 L126 168 L121 163 L121 156 L128 142 L135 135 Z M159 147 L163 147 L169 152 L169 159 L161 175 L156 180 L149 180 L144 175 L144 169 L153 152 L159 147 Z" />
                </svg>
              </div>
            </div>

            <div className="exec-callout-body">
              <div className="exec-callout-text">
                <h4 className="exec-callout-sector-title">{t?.sec_2_h || 'Semi-Government'}</h4>
              </div>
              <div className="exec-circuit-track">
                <div className="exec-circuit-line" />
                <svg className="exec-circuit-corner" width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
                  <path d="M0 7.25 L4 7.25 L13 0.75" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="exec-circuit-arrow-box" aria-hidden="true">
                  <span className="exec-circuit-arrow">↗</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sector 3: Private EPC */}
          <div
            className={`exec-callout-item sector-item ${activeTooltip === 'sec-private' ? 'is-hovered' : ''}`}
            onMouseEnter={() => handleMouseEnter('sec-private')}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleToggle('sec-private')}
            tabIndex={0}
            onFocus={() => handleMouseEnter('sec-private')}
            onBlur={handleMouseLeave}
          >
            <div className="exec-tooltip-wrapper tooltip-sector-wrap" role="tooltip">
              <div className="exec-tooltip-stem" aria-hidden="true">
                <svg width="40" height="38" viewBox="0 0 40 38" fill="none">
                  <circle cx="8" cy="34" r="2.5" fill="#B8862D" />
                  <path d="M8 34 L8 20 L22 6 L40 6" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="exec-tooltip-card">
                <p className="exec-tooltip-desc">
                  {t?.sec_3_d || 'Competitive B2B supply, plus sublet and I&C capacity when you need to scale.'}
                </p>
              </div>
            </div>

            <div className="exec-callout-badge-slot">
              <div className="exec-callout-icon-parallelogram">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 2 10 5-10 5L2 7l10-5z" />
                  <path d="m2 12 10 5 10-5" />
                  <path d="m2 17 10 5 10-5" />
                </svg>
              </div>
            </div>

            <div className="exec-callout-body">
              <div className="exec-callout-text">
                <h4 className="exec-callout-sector-title">{t?.sec_3_h || 'Private EPC'}</h4>
              </div>
              <div className="exec-circuit-track">
                <div className="exec-circuit-line" />
                <svg className="exec-circuit-corner" width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
                  <path d="M0 7.25 L4 7.25 L13 0.75" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="exec-circuit-arrow-box" aria-hidden="true">
                  <span className="exec-circuit-arrow">↗</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
