import React, { useState } from 'react';

export default function Header({ scrolled, lang, onLangChange, t }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}>
      <a className="logo" href="#hero" aria-label="Supergiant Power Corporation" onClick={closeMenu}>
        <svg width="38" height="36" viewBox="0 0 506 477" fill="none" aria-hidden="true" className="logo-mark">
          <g fillRule="nonzero">
            <path d="M 506,0 L 57,229 L 22,325 L 173,325 L 80,406 L 275,274 L 155,274 Z" fill="currentColor" />
            <path d="M 0,477 L 377,256 L 245,256 L 312,228 L 479,228 L 444,325 Z" fill="#9A7C45" />
          </g>
        </svg>
        <span>
          SUPERGIANT<small>POWER CORPORATION</small>
        </span>
      </a>

      {/* Desktop Navigation */}
      <nav className={`nav-links ${mobileMenuOpen ? 'mobile-visible' : ''}`}>
        <a href="#about" onClick={closeMenu}>{t.n1}</a>
        <a href="#what" onClick={closeMenu}>{t.n2}</a>
        <a href="#execution" onClick={closeMenu}>{t.n2b}</a>
        <a href="#partners" onClick={closeMenu}>{t.n3}</a>
        <a href="#contact" onClick={closeMenu}>{t.n4}</a>
        
        {/* Mobile Language switch inside drawer */}
        <div className="mobile-drawer-lang">
          <span className="mobile-drawer-lang-lbl">Language:</span>
          <div className="lang" role="group" aria-label="Language">
            <button
              data-l="en"
              aria-pressed={lang === 'en'}
              onClick={() => { onLangChange('en'); closeMenu(); }}
            >
              EN
            </button>
            <button
              data-l="hi"
              aria-pressed={lang === 'hi'}
              onClick={() => { onLangChange('hi'); closeMenu(); }}
            >
              हिन्दी
            </button>
            <button
              data-l="mr"
              aria-pressed={lang === 'mr'}
              onClick={() => { onLangChange('mr'); closeMenu(); }}
            >
              मराठी
            </button>
          </div>
        </div>

        {/* Mobile CTA */}
        <a className="btn mobile-drawer-btn" href="#contact" onClick={closeMenu}>
          {t.cta}
        </a>
      </nav>

      {/* Desktop Language Switcher */}
      <div className="lang desktop-lang" role="group" aria-label="Language">
        <button
          data-l="en"
          aria-pressed={lang === 'en'}
          onClick={() => onLangChange('en')}
        >
          EN
        </button>
        <button
          data-l="hi"
          aria-pressed={lang === 'hi'}
          onClick={() => onLangChange('hi')}
        >
          हिन्दी
        </button>
        <button
          data-l="mr"
          aria-pressed={lang === 'mr'}
          onClick={() => onLangChange('mr')}
        >
          मराठी
        </button>
      </div>

      <a className="btn hdr-btn" href="#contact">
        {t.cta}
      </a>

      {/* Mobile Hamburger Button */}
      <button
        type="button"
        className="mobile-menu-btn"
        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileMenuOpen}
        onClick={toggleMenu}
      >
        <span className="hamburger-bar" />
        <span className="hamburger-bar" />
        <span className="hamburger-bar" />
      </button>
    </header>
  );
}
