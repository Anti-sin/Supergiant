import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Header({ lang }) {
  const isHi = lang === 'hi';
  const prefix = isHi ? '/hi' : '';
  const location = useLocation();
  const navigate = useNavigate();

  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setIsScrolled(y > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setSolutionsOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setSolutionsOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const solutions = [
    {
      label: isHi ? 'सौर उपकरण वितरण' : 'Solar Distribution',
      to: `${prefix}/solar-distribution`
    },
    {
      label: isHi ? 'संचालन, रखरखाव और एसेट प्रबंधन' : 'O&M & Asset Management',
      to: `${prefix}/solar-asset-management`
    },
    {
      label: isHi ? 'बैटरी ऊर्जा भंडारण' : 'Battery Energy Storage',
      to: `${prefix}/battery-energy-storage`
    },
    {
      label: isHi ? 'सौर ईपीसी और टर्नकी परियोजनाएँ' : 'Solar EPC & Turnkey',
      to: `${prefix}/solar-epc`
    }
  ];

  // Close menus on route change
  useEffect(() => {
    setSolutionsOpen(false);
    setMobileOpen(false);
    setMobileSolutionsOpen(false);
  }, [location.pathname, location.search]);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSolutionsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSolutionsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const switchLanguage = (targetLang) => {
    if (targetLang === lang) return;
    const { pathname, search, hash } = location;
    let nextPath = pathname;

    if (targetLang === 'hi') {
      nextPath = pathname === '/' ? '/hi' : `/hi${pathname}`;
    } else {
      nextPath = pathname.replace(/^\/hi(?=\/|$)/, '') || '/';
    }

    navigate(`${nextPath}${search}${hash}`);
  };

  return (
    <header className={`spc-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="spc-container spc-header-inner">
        <Link to={prefix || '/'} className="spc-logo-link" aria-label="Supergiant Power Corporation">
          <BrandLogo variant="light" />
        </Link>

        <nav className="spc-nav" aria-label="Primary navigation">
          <Link
            to={`${prefix}/about`}
            className={`spc-nav-link ${location.pathname === `${prefix}/about` ? 'active' : ''}`}
          >
            {isHi ? 'हमारे बारे में' : 'About'}
          </Link>

          <div
            className="spc-dropdown"
            ref={dropdownRef}
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className="spc-dropdown-trigger"
              aria-expanded={solutionsOpen}
              aria-haspopup="true"
              onClick={() => setSolutionsOpen((prev) => !prev)}
            >
              <span>{isHi ? 'समाधान' : 'Solutions'}</span>
              <ChevronDown size={16} aria-hidden="true" />
            </button>

            {solutionsOpen && (
              <div className="spc-dropdown-menu" role="menu">
                {solutions.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={`spc-dropdown-item ${location.pathname === item.to ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to={`${prefix}/contact`}
            className={`spc-nav-link ${location.pathname === `${prefix}/contact` ? 'active' : ''}`}
          >
            {isHi ? 'संपर्क करें' : 'Contact'}
          </Link>
        </nav>

        <div className="spc-header-actions">
          <div className="spc-lang-toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`spc-lang-btn ${!isHi ? 'active' : ''}`}
              onClick={() => switchLanguage('en')}
              aria-pressed={!isHi}
            >
              EN
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              className={`spc-lang-btn ${isHi ? 'active' : ''}`}
              onClick={() => switchLanguage('hi')}
              aria-pressed={isHi}
            >
              हिन्दी
            </button>
          </div>

          <Link to={`${prefix}/contact`} className="spc-cta-btn">
            {isHi ? 'पूछताछ भेजें' : 'Send an enquiry'}
          </Link>
        </div>

        <button
          type="button"
          className="spc-mobile-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="spc-mobile-drawer">
          <Link to={`${prefix}/about`} className="spc-mobile-link">
            {isHi ? 'हमारे बारे में' : 'About'}
          </Link>

          <button
            type="button"
            className="spc-mobile-link"
            aria-expanded={mobileSolutionsOpen}
            onClick={() => setMobileSolutionsOpen((prev) => !prev)}
          >
            <span>{isHi ? 'समाधान' : 'Solutions'}</span>
            <ChevronDown
              size={18}
              style={{
                transform: mobileSolutionsOpen ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s ease'
              }}
            />
          </button>

          {mobileSolutionsOpen && (
            <div className="spc-mobile-sublinks">
              {solutions.map((item) => (
                <Link key={item.to} to={item.to} className="spc-mobile-sublink">
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          <Link to={`${prefix}/contact`} className="spc-mobile-link">
            {isHi ? 'संपर्क करें' : 'Contact'}
          </Link>

          <div className="spc-mobile-footer">
            <div className="spc-lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`spc-lang-btn ${!isHi ? 'active' : ''}`}
                onClick={() => switchLanguage('en')}
                aria-pressed={!isHi}
              >
                EN
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                className={`spc-lang-btn ${isHi ? 'active' : ''}`}
                onClick={() => switchLanguage('hi')}
                aria-pressed={isHi}
              >
                हिन्दी
              </button>
            </div>

            <Link to={`${prefix}/contact`} className="spc-cta-btn spc-mobile-cta">
              {isHi ? 'पूछताछ भेजें' : 'Send an enquiry'}
            </Link>
          </div>
        </div>
      )}
      <div
        className="spc-header-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
