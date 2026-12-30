import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import BrandLogo from './components/BrandLogo';
import {
  SITE_URL,
  IMAGES,
  VALID_PAGES,
  PAGE_META,
  CONTENT,
} from './data/siteContent';

const LazySubpageLedger = lazy(() => import('./components/SubpageLedger'));

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// BRAND TOKENS
// ============================================================================
const BRAND = {
  dark: '#202020',
  light: '#F6F4EF',
  surface: '#EFECE6',
  accent: '#8D7243',
  muted: '#626262',
  hairlineLight: '#DEDCD6',
  hairlineDark: 'rgba(246,244,239,0.16)',
};

const ALLOWED_EXTENSIONS = ['pdf', 'xlsx', 'xls', 'csv', 'doc', 'docx', 'png', 'jpg', 'jpeg'];
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ENQUIRY_ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT || '';

// ============================================================================
// SAFE IMAGE
// ============================================================================
const SafeImage = ({ src, alt, className = '', style = {}, eager = false }) => {
  const [imgSrc, setImgSrc] = useState(src || IMAGES.heroUtility);
  useEffect(() => {
    setImgSrc(src || IMAGES.heroUtility);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt || 'Supergiant Power Corporation'}
      onError={() => {
        if (imgSrc !== IMAGES.heroUtility) setImgSrc(IMAGES.heroUtility);
      }}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
    />
  );
};

// ============================================================================
// ARCHITECTURAL BUTTON (Left-to-Right GPU Wipe + Magnetic Pull)
// ============================================================================
const ArchitecturalButton = ({
  children,
  onClick,
  variant = 'dark',
  arrow,
  className = '',
  type = 'button',
  disabled = false,
  style = {},
}) => {
  const isDark = variant === 'dark';
  const btnRef = useRef(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      xTo(Math.max(-6, Math.min(6, relX)));
      yTo(Math.max(-4, Math.min(4, relY)));
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`spc-arch-btn ${isDark ? 'spc-arch-btn-dark' : 'spc-arch-btn-light'} ${className}`}
      style={style}
    >
      <span className="spc-arch-btn-fill" aria-hidden="true" />
      <span className="spc-arch-btn-label">
        <span>{children}</span>
        {arrow && <span className="spc-arch-btn-arrow">{arrow}</span>}
      </span>
    </button>
  );
};

// ============================================================================
// MASKED LINE-BY-LINE HEADLINE REVEAL
// ============================================================================
const MaskedHeadline = ({ lines = [], className = '', as = 'h1', lang = 'en' }) => {
  const Tag = as;
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const innerLines = el.querySelectorAll('.spc-mask-line-inner');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerLines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.08,
          ease: 'power4.out',
          delay: 0.06,
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [lines]);

  return (
    <Tag
      ref={containerRef}
      className={`spc-masked-headline ${lang === 'hi' ? 'is-hi' : ''} ${className}`}
    >
      {lines.map((line, idx) => (
        <span key={idx} className="spc-mask-line-wrap">
          <span className="spc-mask-line-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
};

// ============================================================================
// FULL-BLEED SPATIAL HERO
// ============================================================================
const SpatialHero = ({
  isHome = false,
  image,
  eyebrow,
  titleLines = [],
  subcopy,
  primaryCta,
  secondaryCta,
  scopeOverview,
  scopeTitle = 'Scope Overview',
  onScopeClick,
  lang = 'en',
}) => {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current || !contentRef.current) return;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to(contentRef.current, {
        yPercent: 18,
        opacity: 0.18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      });
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: 0, scale: 1.16 },
          {
            yPercent: 22,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.35,
            },
          }
        );
      }
    });

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: 0, scale: 1.08 },
          {
            yPercent: 10,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className={`spc-spatial-hero ${isHome ? 'is-home' : ''}`}
      style={{ backgroundColor: BRAND.dark, color: BRAND.light }}
    >
      <div ref={bgRef} className="spc-spatial-hero-bg">
        <SafeImage src={image} alt={titleLines.join(' ')} className="spc-spatial-hero-img" eager />
      </div>
      <div className="spc-spatial-hero-vignette" />

      <div ref={contentRef} className="spc-spatial-hero-inner">
        <div className="spc-swiss-container">
          <div className="spc-swiss-grid spc-spatial-hero-grid">
            <div className={scopeOverview ? 'spc-col-1-8' : 'spc-col-1-10'}>
              {eyebrow && (
                <div className="spc-spatial-eyebrow-row">
                  <span className="spc-telemetry" style={{ color: BRAND.accent }}>
                    {eyebrow}
                  </span>
                </div>
              )}
              <MaskedHeadline lines={titleLines} lang={lang} className="spc-spatial-h1" />
              {subcopy && <p className="spc-spatial-sub">{subcopy}</p>}
              {(primaryCta || secondaryCta) && (
                <div className="spc-home-hero-actions">
                  {primaryCta && (
                    <ArchitecturalButton onClick={primaryCta.onClick} variant="light" arrow="→">
                      {primaryCta.label}
                    </ArchitecturalButton>
                  )}
                  {secondaryCta && (
                    <ArchitecturalButton
                      onClick={secondaryCta.onClick}
                      variant="dark"
                      style={{
                        backgroundColor: 'rgba(32,32,32,0.55)',
                        borderColor: 'rgba(246,244,239,0.35)',
                      }}
                    >
                      {secondaryCta.label}
                    </ArchitecturalButton>
                  )}
                </div>
              )}
            </div>

            {scopeOverview && (
              <div className="spc-col-9-12 spc-spatial-scope-box">
                <div className="spc-spatial-scope-title">{scopeTitle}</div>
                <ul className="spc-spatial-scope-list">
                  {scopeOverview.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onScopeClick && onScopeClick(item.anchor)}
                        className="spc-spatial-scope-btn"
                      >
                        <span className="spc-mono-accent">{item.id}</span>
                        <span>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// PINNED 100VH MULTI-LAYER PARALLAX SOLUTIONS STAGE
// ============================================================================
const PinnedSolutionsStage = ({ eyebrow, divisions, navigate }) => {
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const imgRefs = useRef([]);
  const copyRefs = useRef([]);
  const markRefs = useRef([]);
  const dimRefs = useRef([]);
  const barRef = useRef(null);
  const counterRef = useRef(null);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const slides = slideRefs.current.filter(Boolean);
      const imgs = imgRefs.current.filter(Boolean);
      const copies = copyRefs.current.filter(Boolean);
      const marks = markRefs.current.filter(Boolean);
      const dims = dimRefs.current.filter(Boolean);
      if (slides.length < 2) return;

      slides.forEach((slide, i) => {
        gsap.set(slide, {
          yPercent: i === 0 ? 0 : 100,
          scale: 1,
          zIndex: i + 1,
          transformOrigin: 'center top',
        });
        slide.classList.toggle('is-active', i === 0);
      });
      imgs.forEach((img, i) => {
        gsap.set(img, { yPercent: i === 0 ? 0 : -16, scale: i === 0 ? 1.04 : 1.2 });
      });
      copies.forEach((copy, i) => {
        gsap.set(copy, { y: i === 0 ? 0 : 72, opacity: i === 0 ? 1 : 0 });
      });
      marks.forEach((mark, i) => {
        gsap.set(mark, { yPercent: i === 0 ? 0 : 28 });
      });
      dims.forEach((dim) => {
        gsap.set(dim, { opacity: 0 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const p = self.progress * (slides.length - 1);
            const idx = Math.min(slides.length - 1, Math.max(0, Math.round(p)));
            if (idx !== activeIdxRef.current) {
              activeIdxRef.current = idx;
              slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
              if (counterRef.current) {
                counterRef.current.style.transform = `translate3d(0, ${-idx * 25}%, 0)`;
              }
            }
          },
        },
      });

      for (let i = 1; i < slides.length; i++) {
        const at = i - 1;
        tl.to(slides[i - 1], { yPercent: -14, scale: 0.94, duration: 1, ease: 'none' }, at);
        if (dims[i - 1]) {
          tl.to(dims[i - 1], { opacity: 0.65, duration: 1, ease: 'none' }, at);
        }
        tl.to(slides[i], { yPercent: 0, duration: 1, ease: 'none' }, at);
        if (imgs[i]) {
          tl.to(imgs[i], { yPercent: 0, scale: 1.04, duration: 1, ease: 'none' }, at);
        }
        if (copies[i]) {
          tl.to(copies[i], { y: 0, opacity: 1, duration: 0.72, ease: 'power2.out' }, at + 0.22);
        }
        if (marks[i]) {
          tl.to(marks[i], { yPercent: -10, duration: 1, ease: 'none' }, at);
        }
      }
    });

    mm.add('(max-width: 959px) and (prefers-reduced-motion: no-preference)', () => {
      const chapters = track.parentElement?.querySelectorAll('.spc-pinned-mobile-item') || [];
      chapters.forEach((chapter) => {
        const imgWrap = chapter.querySelector('.spc-pinned-mobile-img-wrap');
        const img = chapter.querySelector('.spc-pinned-mobile-img');
        const staggers = chapter.querySelectorAll('.spc-mobile-stagger');

        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.9,
              ease: 'power4.out',
              scrollTrigger: { trigger: chapter, start: 'top 86%', once: true },
            }
          );
        }
        if (img && imgWrap) {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: imgWrap,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
        if (staggers.length) {
          gsap.fromTo(
            staggers,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: { trigger: chapter, start: 'top 80%', once: true },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, [divisions]);

  return (
    <section id="solutions" className="spc-pinned-solutions">
      <div ref={trackRef} className="spc-pinned-track">
        <div className="spc-pinned-viewport">
          {divisions.map((div, idx) => (
            <div
              key={div.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className={`spc-pinned-slide ${idx === 0 ? 'is-active' : ''}`}
            >
              <div
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                className="spc-pinned-slide-bg"
              >
                <SafeImage src={div.image} alt={div.title} className="spc-pinned-slide-img" />
              </div>
              <div className="spc-pinned-slide-scrim" />
              <div
                ref={(el) => {
                  dimRefs.current[idx] = el;
                }}
                className="spc-pinned-slide-dim"
                aria-hidden="true"
              />
              <span
                ref={(el) => {
                  markRefs.current[idx] = el;
                }}
                className="spc-pinned-watermark"
                aria-hidden="true"
              >
                {div.id}
              </span>
              <div className="spc-swiss-container spc-pinned-slide-content">
                <div
                  ref={(el) => {
                    copyRefs.current[idx] = el;
                  }}
                  className="spc-pinned-slide-copy"
                >
                  <div className="spc-spatial-eyebrow-row">
                    <span className="spc-telemetry" style={{ color: BRAND.accent }}>
                      {eyebrow}
                    </span>
                  </div>
                  <h2 className="spc-pinned-slide-h2">{div.title}</h2>
                  <p className="spc-pinned-slide-desc">{div.desc}</p>
                  <div className="spc-pinned-tags">
                    {div.tags.map((tag) => (
                      <span key={tag} className="spc-pinned-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArchitecturalButton
                    onClick={() => navigate(div.route)}
                    variant="light"
                    arrow="→"
                  >
                    {div.cta}
                  </ArchitecturalButton>
                </div>
              </div>
            </div>
          ))}

          <div className="spc-pinned-counter" aria-hidden="true">
            <span className="spc-pinned-counter-window">
              <span ref={counterRef} className="spc-pinned-counter-reel">
                {divisions.map((d) => (
                  <span key={d.id} className="spc-pinned-counter-digit">
                    {d.id}
                  </span>
                ))}
              </span>
            </span>
            <span className="spc-pinned-counter-total">/ 0{divisions.length}</span>
          </div>

          <div className="spc-pinned-progress-track" aria-hidden="true">
            <div ref={barRef} className="spc-pinned-progress-bar" />
          </div>
        </div>
      </div>

      <div className="spc-pinned-mobile">
        <div className="spc-spatial-eyebrow-row">
          <span className="spc-telemetry" style={{ color: BRAND.accent }}>
            {eyebrow}
          </span>
        </div>
        {divisions.map((div) => (
          <div key={div.id} className="spc-pinned-mobile-item">
            <div className="spc-pinned-mobile-img-wrap">
              <SafeImage src={div.image} alt={div.title} className="spc-pinned-mobile-img" />
            </div>
            <div className="spc-mobile-stagger spc-telemetry" style={{ color: BRAND.accent }}>
              {div.id} / 0{divisions.length}
            </div>
            <h3 className="spc-mobile-stagger spc-pinned-mobile-h3">{div.title}</h3>
            <p className="spc-mobile-stagger spc-pinned-mobile-desc">{div.desc}</p>
            <div className="spc-mobile-stagger spc-pinned-tags">
              {div.tags.map((tag) => (
                <span key={tag} className="spc-pinned-tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="spc-mobile-stagger spc-mobile-cta-wrap">
              <ArchitecturalButton onClick={() => navigate(div.route)} variant="light" arrow="→">
                {div.cta}
              </ArchitecturalButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// ============================================================================
// INFINITE AUTOMATIC DUAL-DIRECTION MARQUEE
// ============================================================================
const KineticArchitectureBand = ({ lineA, lineB }) => {
  return (
    <div className="spc-kinetic-band" aria-hidden="true">
      <div className="spc-kinetic-row">
        <div className="spc-kinetic-track spc-kinetic-display is-left">
          <span>{lineA}</span>
          <span>{lineA}</span>
          <span>{lineA}</span>
          <span>{lineA}</span>
        </div>
      </div>
      <div className="spc-kinetic-row">
        <div className="spc-kinetic-track spc-kinetic-outline is-right">
          <span>{lineB}</span>
          <span>{lineB}</span>
          <span>{lineB}</span>
          <span>{lineB}</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// INTERACTIVE LIFECYCLE STAGE
// ============================================================================
const LifecycleStage = ({
  eyebrow,
  heading,
  sub,
  stageLabel,
  cursorLabel = 'VIEW',
  items,
  navigate,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const prevIdxRef = useRef(0);
  const slideRefs = useRef([]);
  const imgRefs = useRef([]);
  const captionRef = useRef(null);

  const selectStage = useCallback((nextIdx) => {
    setActiveIdx((curr) => {
      if (curr === nextIdx) return curr;
      prevIdxRef.current = curr;
      return nextIdx;
    });
  }, []);

  useEffect(() => {
    const slides = slideRefs.current;
    const imgs = imgRefs.current;
    const prevIdx = prevIdxRef.current;
    const currEl = slides[activeIdx];
    const currImg = imgs[activeIdx];
    if (!currEl || !currImg) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      slides.forEach((s, i) => {
        if (!s) return;
        gsap.set(s, {
          zIndex: i === activeIdx ? 2 : 1,
          opacity: i === activeIdx ? 1 : 0,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
      });
      return;
    }

    const direction = activeIdx >= prevIdx ? 1 : -1;

    slides.forEach((s, i) => {
      if (!s) return;
      if (i === activeIdx) {
        gsap.killTweensOf(s);
        gsap.set(s, { zIndex: 3, opacity: 1 });
        gsap.fromTo(
          s,
          {
            clipPath: direction === 1 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.78,
            ease: 'expo.out',
          }
        );
      } else if (i === prevIdx) {
        gsap.killTweensOf(s);
        gsap.set(s, { zIndex: 2, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' });
      } else {
        gsap.killTweensOf(s);
        gsap.set(s, { zIndex: 1, opacity: 0 });
      }
    });

    gsap.killTweensOf(currImg);
    gsap.fromTo(
      currImg,
      { scale: 1.14, yPercent: direction * 4 },
      { scale: 1.0, yPercent: 0, duration: 0.95, ease: 'power4.out' }
    );

    if (imgs[prevIdx] && prevIdx !== activeIdx) {
      gsap.killTweensOf(imgs[prevIdx]);
      gsap.to(imgs[prevIdx], {
        scale: 1.06,
        yPercent: -direction * 4,
        duration: 0.78,
        ease: 'expo.out',
      });
    }

    if (captionRef.current) {
      gsap.fromTo(
        captionRef.current,
        { y: direction * 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
      );
    }
  }, [activeIdx]);

  const activeItem = items[activeIdx] || items[0];

  return (
    <section className="spc-lifecycle-stage">
      <div className="spc-swiss-container">
        <div className="spc-scroll-reveal spc-lifecycle-head">
          <div className="spc-spatial-eyebrow-row">
            <span className="spc-telemetry" style={{ color: BRAND.accent }}>
              {eyebrow}
            </span>
          </div>
          <h2 className="spc-section-h2">{heading}</h2>
          <p className="spc-lifecycle-sub">{sub}</p>
        </div>

        <div className="spc-swiss-grid spc-lifecycle-split">
          <div className="spc-col-1-6 spc-lifecycle-rows">
            {items.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => selectStage(idx)}
                  onClick={() => selectStage(idx)}
                  className={`spc-lifecycle-row-item ${isActive ? 'is-active' : ''}`}
                >
                  <div className="spc-lifecycle-row-top">
                    <div className="spc-lifecycle-row-title-wrap">
                      <span className="spc-mono-accent">{item.id}</span>
                      <h3>{item.title}</h3>
                    </div>
                    <span className="spc-lifecycle-row-status">{isActive ? '●' : ''}</span>
                  </div>
                  <p className="spc-lifecycle-row-desc">{item.desc}</p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(item.route);
                    }}
                    className="spc-lifecycle-row-cta"
                  >
                    {item.cta} →
                  </button>
                  <div className="spc-lifecycle-inline-media">
                    <div className="spc-depth-plate-wrap">
                      <div className="spc-depth-plate-inner">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="spc-lifecycle-inline-img"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="spc-col-7-12 spc-lifecycle-sticky-media">
            <div className="spc-lifecycle-viewport" data-cursor={cursorLabel}>
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className={`spc-lifecycle-slide ${idx === 0 ? 'is-initial' : ''}`}
                >
                  <img
                    ref={(el) => {
                      imgRefs.current[idx] = el;
                    }}
                    src={item.image}
                    alt={item.title}
                    className="spc-lifecycle-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
              <div className="spc-lifecycle-caption">
                <div ref={captionRef} className="spc-lifecycle-caption-inner">
                  <span className="spc-lifecycle-caption-stage">
                    {stageLabel} {activeItem.id} / 0{items.length}
                  </span>
                  <span className="spc-lifecycle-caption-title">{activeItem.title}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// URL ROUTING HELPERS
// ============================================================================
const parseRoute = (pathname) => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const isHi = clean === '/hi' || clean.startsWith('/hi/');
  const stripped = isHi ? clean.slice(3) || '/' : clean;
  const slug = stripped.slice(1) || 'home';
  return {
    lang: isHi ? 'hi' : 'en',
    page: VALID_PAGES.includes(slug) ? slug : 'home',
  };
};

const buildPath = (page, lang) => {
  const prefix = lang === 'hi' ? '/hi' : '';
  if (page === 'home') return prefix || '/';
  return `${prefix}/${page}`;
};

const INITIAL_FORM_DATA = {
  requirement: 'Solar & BESS Distribution',
  fullName: '',
  company: '',
  email: '',
  mobile: '',
  location: '',
  details: '',
  website: '', // honeypot for bots (hidden from humans)
  file: null,
  fileName: '',
  // Conditional fields
  distCategory: '',
  distBrands: '',
  distQty: '',
  distDate: '',
  omPlantType: '',
  omYear: '',
  omMonitoring: '',
  omServices: '',
  bessType: '',
  bessUseCase: '',
  bessPower: '',
  bessEnergy: '',
  bessStage: '',
  epcRoute: '',
  epcScope: '',
  epcFlags: [],
  tradeSide: '',
  tradeMw: '',
  tradeDates: '',
  tradeProfile: '',
};

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const initialRoute = parseRoute(window.location.pathname);
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [lang, setLang] = useState(initialRoute.lang);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const [formData, setFormData] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    const category = params.get('category');
    return {
      ...INITIAL_FORM_DATA,
      requirement: service || INITIAL_FORM_DATA.requirement,
      distCategory: category || '',
    };
  });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const lenisRef = useRef(null);
  const progressBarRef = useRef(null);
  const pageContainerRef = useRef(null);
  const preloaderRef = useRef(null);
  const preloaderBarRef = useRef(null);
  const preloaderNumRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorLabelRef = useRef(null);
  const mousePosRef = useRef({ x: -100, y: -100 });
  const cursorFallbackRef = useRef('VIEW');

  const t = CONTENT[lang];
  cursorFallbackRef.current = t.nav.cursorView;

  // Dynamic SEO: title, meta description, canonical, reciprocal hreflang, html[lang]
  useEffect(() => {
    document.documentElement.lang = lang;
    const metaInfo = PAGE_META[activePage]?.[lang] || PAGE_META.home[lang];
    document.title = metaInfo.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', metaInfo.description);

    const enPath = buildPath(activePage, 'en');
    const hiPath = buildPath(activePage, 'hi');
    const canonicalHref = `${SITE_URL}${lang === 'hi' ? hiPath : enPath}`;

    const setMeta = (selector, attr, key, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    // Always block indexing on staging, preview, or non-production hostnames;
    // keep static <meta name="robots" content="noindex, nofollow" /> in index.html
    // until client approves live production launch.
    const host = window.location.hostname;
    const isProdHost = host === 'supergiantpower.com' || host === 'www.supergiantpower.com';
    if (!isProdHost) {
      setMeta('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
    }

    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    setMeta('meta[property="og:title"]', 'property', 'og:title', metaInfo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', metaInfo.description);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', lang === 'hi' ? 'hi_IN' : 'en_IN');
    setMeta(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      lang === 'hi' ? 'en_IN' : 'hi_IN'
    );
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', metaInfo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metaInfo.description);

    const setLink = (selector, attrs) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('link');
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };

    setLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalHref });
    setLink('link[rel="alternate"][hreflang="en"]', {
      rel: 'alternate',
      hreflang: 'en',
      href: `${SITE_URL}${enPath}`,
    });
    setLink('link[rel="alternate"][hreflang="hi"]', {
      rel: 'alternate',
      hreflang: 'hi',
      href: `${SITE_URL}${hiPath}`,
    });
    setLink('link[rel="alternate"][hreflang="x-default"]', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: `${SITE_URL}${enPath}`,
    });

    const nextPath = lang === 'hi' ? hiPath : enPath;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: activePage, lang }, '', nextPath + window.location.search);
    }
  }, [activePage, lang]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setLang(next.lang);
      setActivePage(next.page);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSolutionsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 960) setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Preloader
  useEffect(() => {
    if (preloaderDone) return;
    if (!preloaderRef.current) {
      setPreloaderDone(true);
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setPreloaderDone(true),
    });

    tl.to(preloaderBarRef.current, { scaleX: 1, duration: 0.7, ease: 'power3.inOut' })
      .to(
        counter,
        {
          val: 100,
          duration: 0.7,
          ease: 'power3.inOut',
          onUpdate: () => {
            if (preloaderNumRef.current) {
              const n = Math.round(counter.val);
              preloaderNumRef.current.textContent = n < 10 ? `0${n}` : `${n}`;
            }
          },
        },
        0
      )
      .to(preloaderRef.current, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.5,
        ease: 'expo.inOut',
      });

    return () => tl.kill();
  }, [preloaderDone]);

  // Lenis Smooth Scroll
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      const onScroll = () => {
        if (!progressBarRef.current) return;
        const limit = document.documentElement.scrollHeight - window.innerHeight;
        const progress = limit > 0 ? Math.min(1, Math.max(0, window.scrollY / limit)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    const syncCursorHover = () => {
      const { x, y } = mousePosRef.current;
      const ring = cursorRingRef.current;
      const label = cursorLabelRef.current;
      if (!ring || x < 0 || y < 0) return;
      const el = document.elementFromPoint(x, y);
      const target = el && el.closest && el.closest('[data-cursor]');
      if (target) {
        if (label) label.textContent = target.getAttribute('data-cursor') || cursorFallbackRef.current;
        ring.classList.add('is-expanded');
      } else {
        ring.classList.remove('is-expanded');
      }
    };

    lenis.on('scroll', ({ scroll, limit }) => {
      ScrollTrigger.update();
      if (progressBarRef.current) {
        const progress = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
      syncCursorHover();
    });

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // GPU Custom Pointer
  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    const label = cursorLabelRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
      dot.classList.add('is-visible');
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
      const target = e.target && e.target.closest && e.target.closest('[data-cursor]');
      if (target) {
        if (label) label.textContent = target.getAttribute('data-cursor') || cursorFallbackRef.current;
        ring.classList.add('is-expanded');
      } else {
        ring.classList.remove('is-expanded');
      }
    };

    const onLeave = () => {
      dot.classList.remove('is-visible');
      ring.classList.remove('is-expanded');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Page-Level ScrollTrigger Reveals & Parallax
  useEffect(() => {
    const root = pageContainerRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll('.spc-scroll-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });

      root.querySelectorAll('.spc-depth-plate-wrap').forEach((wrap) => {
        gsap.fromTo(
          wrap,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            ease: 'power4.out',
            scrollTrigger: { trigger: wrap, start: 'top 90%', once: true },
          }
        );

        const inner = wrap.querySelector('.spc-depth-plate-inner');
        if (inner) {
          gsap.fromTo(
            inner,
            { yPercent: -8, scale: 1.16 },
            {
              yPercent: 8,
              scale: 1.16,
              ease: 'none',
              scrollTrigger: {
                trigger: wrap,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              },
            }
          );
        }
      });

      root.querySelectorAll('.spc-subpage-ledger-item').forEach((item) => {
        const staggers = item.querySelectorAll('.spc-ledger-stagger');
        if (staggers.length) {
          gsap.fromTo(
            staggers,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: 'power4.out',
              scrollTrigger: { trigger: item, start: 'top 84%', once: true },
            }
          );
        }
        const mark = item.querySelector('.spc-ledger-watermark');
        if (mark) {
          gsap.fromTo(
            mark,
            { yPercent: 24 },
            {
              yPercent: -24,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }
      });

      const scopeBox = root.querySelector('.spc-spatial-scope-box');
      if (scopeBox) {
        gsap.fromTo(
          scopeBox,
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', delay: 0.2 }
        );
      }

      gsap.fromTo(
        root,
        { opacity: 0.55 },
        { opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'opacity' }
      );
    }, pageContainerRef);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [activePage, lang]);

  // Navigation
  const navigate = useCallback(
    (targetPage, options = {}) => {
      setSolutionsOpen(false);
      setMobileMenuOpen(false);

      if (options.service) {
        setFormData((prev) => ({
          ...prev,
          requirement: options.service,
          distCategory:
            options.service === 'Solar & BESS Distribution' && options.category
              ? options.category
              : prev.distCategory,
          details:
            options.category && !prev.details && options.service !== 'Solar & BESS Distribution'
              ? `${options.category}\n`
              : prev.details,
        }));
        setIsSent(false);
        setFormError('');
      }

      const scrollToAnchor = (anchor) => {
        if (!anchor) return;
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(el, { offset: -84 });
            } else {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }, 80);
      };

      if (targetPage === activePage) {
        if (options.anchor) {
          scrollToAnchor(options.anchor);
        } else if (lenisRef.current) {
          lenisRef.current.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      setActivePage(targetPage);
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        scrollToAnchor(options.anchor);
      });
    },
    [activePage]
  );

  const handleScopeJump = (anchorId) => {
    const el = document.getElementById(anchorId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -96 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleEpcFlag = (flag) => {
    setFormData((prev) => ({
      ...prev,
      epcFlags: prev.epcFlags.includes(flag)
        ? prev.epcFlags.filter((f) => f !== flag)
        : [...prev.epcFlags, flag],
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      setFormData((p) => ({ ...p, file: null, fileName: '' }));
      return;
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFormError(t.contact.errorFileType);
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFormError(t.contact.errorFileSize);
      e.target.value = '';
      return;
    }
    setFormError('');
    setFormData((p) => ({ ...p, file, fileName: file.name }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!formData.fullName.trim()) {
      setFormError(t.contact.errorName);
      return;
    }
    if (!formData.email.trim() && !formData.mobile.trim()) {
      setFormError(t.contact.errorContact);
      return;
    }
    if (!formData.details.trim()) {
      setFormError(t.contact.errorDetails);
      return;
    }

    setFormError('');

    // Honest submission: only show success after a real endpoint accepts the payload
    if (!ENQUIRY_ENDPOINT) {
      setFormError(t.contact.errorSubmit);
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = new FormData();
      // Append honeypot and language first so the server can abort before buffering attachments
      payload.append('website', String(formData.website || ''));
      payload.append('lang', lang);
      Object.entries(formData).forEach(([k, v]) => {
        if (k === 'file' || k === 'website') return;
        if (k === 'epcFlags') payload.append('epcFlags', v.join(', '));
        else if (v) payload.append(k, String(v));
      });
      if (formData.file) payload.append('attachment', formData.file);

      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept-Language': lang },
        body: payload,
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok || data?.ok !== true) {
        const serverError =
          data && typeof data.error === 'string' && data.error.trim() ? data.error : '';
        setFormError(serverError || t.contact.errorSubmit);
        return;
      }

      setIsSent(true);
    } catch {
      setFormError(t.contact.errorSubmit);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSolutionPage = [
    'solar-distribution',
    'solar-asset-management',
    'battery-energy-storage',
    'solar-epc',
  ].includes(activePage);

  const reqPrompt =
    t.contact.prompts[formData.requirement] || t.contact.prompts['General enquiry'];

  return (
    <div className="spc-app-shell">
      <div ref={cursorDotRef} className="spc-cursor-dot" aria-hidden="true" />
      <div ref={cursorRingRef} className="spc-cursor-ring" aria-hidden="true">
        <span ref={cursorLabelRef} className="spc-cursor-label">
          {t.nav.cursorView}
        </span>
      </div>

      {!preloaderDone && (
        <div ref={preloaderRef} className="spc-preloader">
          <div className="spc-preloader-logo">
            <BrandLogo variant="dark" />
          </div>
          <div className="spc-preloader-track">
            <div ref={preloaderBarRef} className="spc-preloader-bar" />
          </div>
          <div className="spc-telemetry" style={{ color: BRAND.accent }}>
            <span ref={preloaderNumRef}>00</span>%
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="spc-header">
        <div className="spc-swiss-container spc-header-inner">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="spc-brand-btn"
            aria-label={t.nav.homeAria}
          >
            <BrandLogo />
          </button>

          <nav className="spc-nav-desktop" aria-label={t.nav.primaryNavAria}>
            <button
              type="button"
              onClick={() => navigate('about')}
              className={`spc-nav-link ${activePage === 'about' ? 'active' : ''}`}
            >
              {t.nav.about}
            </button>

            <div
              className="spc-dropdown"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={solutionsOpen}
                onClick={() => setSolutionsOpen((v) => !v)}
                className={`spc-dropdown-trigger ${isSolutionPage ? 'active' : ''}`}
              >
                {t.nav.solutions} ▾
              </button>

              {solutionsOpen && (
                <div className="spc-dropdown-menu">
                  {t.nav.divisions.map((div, idx) => (
                    <button
                      key={div.key}
                      type="button"
                      onClick={() => navigate(div.key)}
                      className={`spc-dropdown-item ${activePage === div.key ? 'active' : ''}`}
                    >
                      <span className="spc-mono-accent">0{idx + 1}</span>
                      <span>{div.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate('contact')}
              className={`spc-nav-link ${activePage === 'contact' ? 'active' : ''}`}
            >
              {t.nav.contact}
            </button>

            <div className="spc-lang-switch" role="group" aria-label={t.nav.switchLangAria}>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`spc-lang-btn ${lang === 'en' ? 'active' : ''}`}
              >
                English
              </button>
              <span className="spc-lang-sep">/</span>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`spc-lang-btn ${lang === 'hi' ? 'active' : ''}`}
              >
                हिन्दी
              </button>
            </div>

            <ArchitecturalButton onClick={() => navigate('contact')} variant="dark">
              {t.nav.cta}
            </ArchitecturalButton>
          </nav>

          <div className="spc-mobile-controls">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="spc-mobile-lang"
              aria-label={t.nav.switchLangAria}
            >
              {lang === 'en' ? 'हिन्दी' : 'English'}
            </button>
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="spc-mobile-menu-btn"
            >
              {mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            </button>
          </div>
        </div>

        <div ref={progressBarRef} className="spc-scroll-progress-bar" />

        {mobileMenuOpen && (
          <div className="spc-mobile-drawer">
            <button type="button" onClick={() => navigate('about')} className="spc-mobile-link">
              {t.nav.about}
            </button>
            <div className="spc-mobile-group">
              <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                {t.nav.solutions}
              </div>
              {t.nav.divisions.map((div) => (
                <button
                  key={div.key}
                  type="button"
                  onClick={() => navigate(div.key)}
                  className="spc-mobile-sublink"
                >
                  {div.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => navigate('contact')} className="spc-mobile-link">
              {t.nav.contact}
            </button>
            <ArchitecturalButton onClick={() => navigate('contact')} variant="dark">
              {t.nav.cta}
            </ArchitecturalButton>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main ref={pageContainerRef}>
        {activePage === 'home' && (
          <>
            <SpatialHero
              isHome
              image={IMAGES.heroUtility}
              eyebrow={t.home.eyebrow}
              titleLines={t.home.titleLines}
              subcopy={t.home.subcopy}
              lang={lang}
              primaryCta={{
                label: t.home.ctaPrimary,
                onClick: () => navigate('home', { anchor: 'solutions' }),
              }}
              secondaryCta={{
                label: t.home.ctaSecondary,
                onClick: () => navigate('contact'),
              }}
            />

            <PinnedSolutionsStage
              eyebrow={t.home.solutionsEyebrow}
              divisions={t.home.divisions}
              navigate={navigate}
            />

            <KineticArchitectureBand
              lineA={t.nav.marqueeLineA}
              lineB={t.nav.marqueeLineB}
            />

            <LifecycleStage
              eyebrow={t.home.lifecycleEyebrow}
              heading={t.home.lifecycleHeading}
              sub={t.home.lifecycleSub}
              stageLabel={t.home.lifecycleStageLabel}
              cursorLabel={t.nav.cursorView}
              items={t.home.lifecycleItems}
              navigate={navigate}
            />

            <section id="power-trading" className="spc-trading-section">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-4 spc-sticky-col spc-scroll-reveal">
                  <div className="spc-spatial-eyebrow-row">
                    <span className="spc-telemetry" style={{ color: BRAND.accent }}>
                      {t.home.tradingEyebrow}
                    </span>
                  </div>
                  <h2 className="spc-section-h2">{t.home.tradingTitle}</h2>
                  <p className="spc-trading-copy">{t.home.tradingBody}</p>
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'Power Trading' })}
                    variant="dark"
                    arrow="→"
                    className="spc-arch-btn-gold"
                  >
                    {t.home.tradingCta}
                  </ArchitecturalButton>
                </div>

                <div className="spc-col-6-12">
                  <div className="spc-depth-plate-wrap" data-cursor={t.nav.cursorView}>
                    <div className="spc-depth-plate-inner">
                      <SafeImage
                        src={IMAGES.transmission}
                        alt={t.home.tradingTitle}
                        className="spc-trading-img"
                      />
                    </div>
                  </div>
                  <div className="spc-trading-metrics">
                    {t.home.tradingMetrics.map((row) => (
                      <div key={row.k} className="spc-trading-metric-cell">
                        <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                          {row.k} // {row.label}
                        </div>
                        <div className="spc-trading-metric-val">{row.val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-closing-flex spc-scroll-reveal">
                <div>
                  <h2 className="spc-closing-h2">{t.home.discussTitle}</h2>
                  <p className="spc-closing-copy">{t.home.discussSub}</p>
                </div>
                <ArchitecturalButton onClick={() => navigate('contact')} variant="dark" arrow="→">
                  {t.home.discussCta}
                </ArchitecturalButton>
              </div>
            </section>
          </>
        )}

        {activePage === 'solar-distribution' && (
          <>
            <SpatialHero
              image={IMAGES.solarGeometry}
              eyebrow={t.distribution.eyebrow}
              titleLines={t.distribution.titleLines}
              subcopy={t.distribution.subcopy}
              scopeOverview={t.distribution.items}
              scopeTitle={lang === 'hi' ? 'दायरा अनुक्रमणिका' : 'Scope Overview'}
              onScopeClick={handleScopeJump}
              lang={lang}
            />
            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={t.distribution.items}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
                specLabel={lang === 'hi' ? 'आवश्यक तकनीकी विवरण' : 'SPECIFICATION REQUIRED'}
                cursorLabel={t.nav.cursorView}
              />
            </Suspense>

            {/* Brands we work with (text listings only) */}
            <section className="spc-brands-section">
              <div className="spc-swiss-container spc-scroll-reveal">
                <div className="spc-spatial-eyebrow-row">
                  <span className="spc-telemetry" style={{ color: BRAND.accent }}>
                    {t.distribution.brandsEyebrow}
                  </span>
                </div>
                <h2 className="spc-closing-h2">{t.distribution.brandsHeading}</h2>
                <div className="spc-brands-table" role="table">
                  <div className="spc-brands-row spc-brands-head" role="row">
                    <span className="spc-telemetry" role="columnheader">
                      {t.distribution.brandsColBrand}
                    </span>
                    <span className="spc-telemetry" role="columnheader">
                      {t.distribution.brandsColCategory}
                    </span>
                  </div>
                  {t.distribution.brands.map((b) => (
                    <div key={b.name} className="spc-brands-row" role="row">
                      <span className="spc-brands-name" role="cell">
                        {b.name}
                      </span>
                      <span className="spc-brands-cat" role="cell">
                        {b.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-closing-flex spc-scroll-reveal">
                <div>
                  <h2 className="spc-closing-h2">{t.distribution.closingHeading}</h2>
                  <p className="spc-closing-copy">{t.distribution.closingCopy}</p>
                </div>
                <div className="spc-closing-actions">
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'Solar & BESS Distribution' })}
                    variant="dark"
                    arrow="→"
                  >
                    {t.distribution.closingCta}
                  </ArchitecturalButton>
                  <button
                    type="button"
                    onClick={() => navigate('solar-epc')}
                    className="spc-cross-link"
                  >
                    {t.distribution.crossLink}
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'solar-asset-management' && (
          <>
            <SpatialHero
              image={IMAGES.substation}
              eyebrow={t.om.eyebrow}
              titleLines={t.om.titleLines}
              subcopy={t.om.subcopy}
              scopeOverview={t.om.items}
              scopeTitle={lang === 'hi' ? 'दायरा अनुक्रमणिका' : 'Scope Overview'}
              onScopeClick={handleScopeJump}
              lang={lang}
            />

            {/* Dedicated Remote Monitoring & Reporting Block */}
            <section className="spc-editorial-band">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-5 spc-sticky-col spc-scroll-reveal">
                  <div className="spc-spatial-eyebrow-row">
                    <span className="spc-telemetry" style={{ color: BRAND.accent }}>
                      {t.om.monitoringEyebrow}
                    </span>
                  </div>
                  <h2 className="spc-section-h2">{t.om.monitoringHeading}</h2>
                </div>
                <div className="spc-col-7-12 spc-scroll-reveal">
                  {t.om.monitoringParagraphs.map((p, idx) => (
                    <p key={idx} className="spc-editorial-copy">
                      {p}
                    </p>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      navigate('solar-distribution', { anchor: 'item-08' })
                    }
                    className="spc-cross-link"
                  >
                    {t.om.monitoringLink}
                  </button>
                </div>
              </div>
            </section>

            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={t.om.items}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
                specLabel={lang === 'hi' ? 'आवश्यक तकनीकी विवरण' : 'SPECIFICATION REQUIRED'}
                cursorLabel={t.nav.cursorView}
              />
            </Suspense>

            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-closing-flex spc-scroll-reveal">
                <div>
                  <h2 className="spc-closing-h2">{t.om.closingHeading}</h2>
                  <p className="spc-closing-copy">{t.om.closingCopy}</p>
                </div>
                <div className="spc-closing-actions">
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'O&M & Asset Management' })}
                    variant="dark"
                    arrow="→"
                  >
                    {t.om.closingCta}
                  </ArchitecturalButton>
                  <button
                    type="button"
                    onClick={() => navigate('solar-epc')}
                    className="spc-cross-link"
                  >
                    {t.om.crossLink}
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'battery-energy-storage' && (
          <>
            <SpatialHero
              image={IMAGES.transmission}
              eyebrow={t.bess.eyebrow}
              titleLines={t.bess.titleLines}
              subcopy={t.bess.subcopy}
              scopeOverview={t.bess.items}
              scopeTitle={lang === 'hi' ? 'दायरा अनुक्रमणिका' : 'Scope Overview'}
              onScopeClick={handleScopeJump}
              lang={lang}
            />
            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={t.bess.items}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
                specLabel={lang === 'hi' ? 'आवश्यक तकनीकी विवरण' : 'SPECIFICATION REQUIRED'}
                cursorLabel={t.nav.cursorView}
              />
            </Suspense>
            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-6 spc-scroll-reveal">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    {t.bess.scopeEyebrow}
                  </div>
                  <h2 className="spc-closing-h2">{t.bess.scopeHeading}</h2>
                  <p className="spc-closing-copy">{t.bess.scopeCopy}</p>
                </div>
                <div className="spc-col-7-12 spc-scroll-reveal">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    {t.bess.initEyebrow}
                  </div>
                  <h2 className="spc-closing-h2">{t.bess.initHeading}</h2>
                  <p className="spc-closing-copy">{t.bess.initCopy}</p>
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'Battery Energy Storage' })}
                    variant="dark"
                    arrow="→"
                  >
                    {t.bess.cta}
                  </ArchitecturalButton>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'solar-epc' && (
          <>
            <SpatialHero
              image={IMAGES.rooftop}
              eyebrow={t.epc.eyebrow}
              titleLines={t.epc.titleLines}
              subcopy={t.epc.subcopy}
              scopeOverview={t.epc.items}
              scopeTitle={lang === 'hi' ? 'दायरा अनुक्रमणिका' : 'Scope Overview'}
              onScopeClick={handleScopeJump}
              lang={lang}
            />
            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={t.epc.items}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
                specLabel={lang === 'hi' ? 'आवश्यक तकनीकी विवरण' : 'SPECIFICATION REQUIRED'}
                cursorLabel={t.nav.cursorView}
              />
            </Suspense>

            {/* Choose the scope you need */}
            <section className="spc-editorial-band">
              <div className="spc-swiss-container">
                <div className="spc-scroll-reveal" style={{ marginBottom: '36px' }}>
                  <div className="spc-spatial-eyebrow-row">
                    <span className="spc-telemetry" style={{ color: BRAND.accent }}>
                      {t.epc.scopesEyebrow}
                    </span>
                  </div>
                  <h2 className="spc-section-h2">{t.epc.scopesHeading}</h2>
                </div>
                <div className="spc-epc-scopes-grid">
                  {t.epc.scopes.map((scope) => (
                    <div key={scope.id} className="spc-epc-scope-item spc-scroll-reveal">
                      <span className="spc-mono-accent">{scope.id}</span>
                      <h3 className="spc-about-step-title">{scope.title}</h3>
                      <p className="spc-about-step-desc">{scope.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-closing-flex spc-scroll-reveal">
                <div>
                  <h2 className="spc-closing-h2">{t.epc.closingHeading}</h2>
                  <p className="spc-closing-copy">{t.epc.closingCopy}</p>
                </div>
                <div className="spc-closing-actions">
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'Solar EPC & Turnkey' })}
                    variant="dark"
                    arrow="→"
                  >
                    {t.epc.closingCta}
                  </ArchitecturalButton>
                  {t.epc.crossLinks.map((cl) => (
                    <button
                      key={cl.route}
                      type="button"
                      onClick={() => navigate(cl.route)}
                      className="spc-cross-link"
                    >
                      {cl.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'about' && (
          <>
            <SpatialHero
              image={IMAGES.horizon}
              eyebrow={t.about.eyebrow}
              titleLines={t.about.titleLines}
              subcopy={t.about.subcopy}
              lang={lang}
            />
            <section className="spc-about-section">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-5 spc-sticky-col spc-scroll-reveal">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    {t.about.leadEyebrow}
                  </div>
                  {t.about.paragraphs.map((p, idx) => (
                    <p key={idx} className="spc-about-lead">
                      {p}
                    </p>
                  ))}
                  <ArchitecturalButton onClick={() => navigate('contact')} variant="dark" arrow="→">
                    {t.about.cta}
                  </ArchitecturalButton>
                </div>

                <div className="spc-col-7-12">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    {t.about.howEyebrow}
                  </div>
                  <div className="spc-about-steps">
                    {t.about.steps.map((step) => (
                      <div key={step.id} className="spc-scroll-reveal spc-about-step-row">
                        <div className="spc-about-step-inner">
                          <span className="spc-mono-accent">{step.id}</span>
                          <div>
                            <h3 className="spc-about-step-title">{step.title}</h3>
                            <p className="spc-about-step-desc">{step.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'contact' && (
          <>
            <SpatialHero
              image={IMAGES.heroUtility}
              eyebrow={t.contact.eyebrow}
              titleLines={t.contact.titleLines}
              subcopy={t.contact.subcopy}
              lang={lang}
            />
            <section className="spc-contact-section">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-4 spc-sticky-col spc-scroll-reveal">
                  <div className="spc-contact-brief">
                    <h2>{t.contact.tailoredTitle}</h2>
                    <p>{t.contact.tailoredBody}</p>
                  </div>
                  <div className="spc-contact-brief">
                    <h2>{t.contact.docsTitle}</h2>
                    <p>{t.contact.docsBody}</p>
                  </div>
                </div>

                <div className="spc-col-6-12">
                  {isSent ? (
                    <div className="spc-form-success">
                      <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                        {t.contact.sentLabel}
                      </div>
                      <h2>{t.contact.sentTitle}</h2>
                      <p>{t.contact.sentBody}</p>
                      <ArchitecturalButton
                        onClick={() => {
                          setIsSent(false);
                          setFormData(INITIAL_FORM_DATA);
                        }}
                        variant="dark"
                        arrow="→"
                      >
                        {t.contact.sendAnother}
                      </ArchitecturalButton>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="spc-contact-form" noValidate>
                      {/* Hidden honeypot field against automated spam bots */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: '-9999px',
                          width: '1px',
                          height: '1px',
                          overflow: 'hidden',
                        }}
                      >
                        <label htmlFor="spc-hp-website">Website</label>
                        <input
                          id="spc-hp-website"
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData.website}
                          onChange={(e) => setFormData((p) => ({ ...p, website: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="spc-form-label">{t.contact.reqLabel}</label>
                        <div className="spc-contact-req-grid">
                          {t.contact.requirements.map((opt) => {
                            const selected = formData.requirement === opt.value;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                  setFormData((prev) => ({ ...prev, requirement: opt.value }))
                                }
                                className={`spc-contact-req-btn ${selected ? 'is-selected' : ''}`}
                              >
                                <span className="spc-mono-accent">{opt.id}</span>
                                <span>{opt.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Conditional Fields per Requirement */}
                      {formData.requirement === 'Solar & BESS Distribution' && (
                        <div className="spc-conditional-block">
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.distCategory}</label>
                              <input
                                type="text"
                                value={formData.distCategory}
                                onChange={(e) => setFormData((p) => ({ ...p, distCategory: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.distBrands}</label>
                              <input
                                type="text"
                                value={formData.distBrands}
                                onChange={(e) => setFormData((p) => ({ ...p, distBrands: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.distQty}</label>
                              <input
                                type="text"
                                value={formData.distQty}
                                onChange={(e) => setFormData((p) => ({ ...p, distQty: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.distDate}</label>
                              <input
                                type="text"
                                value={formData.distDate}
                                onChange={(e) => setFormData((p) => ({ ...p, distDate: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {formData.requirement === 'O&M & Asset Management' && (
                        <div className="spc-conditional-block">
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.omPlantType}</label>
                              <input
                                type="text"
                                value={formData.omPlantType}
                                onChange={(e) => setFormData((p) => ({ ...p, omPlantType: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.omYear}</label>
                              <input
                                type="text"
                                value={formData.omYear}
                                onChange={(e) => setFormData((p) => ({ ...p, omYear: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.omMonitoring}</label>
                              <input
                                type="text"
                                value={formData.omMonitoring}
                                onChange={(e) => setFormData((p) => ({ ...p, omMonitoring: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.omServices}</label>
                              <input
                                type="text"
                                value={formData.omServices}
                                onChange={(e) => setFormData((p) => ({ ...p, omServices: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {formData.requirement === 'Battery Energy Storage' && (
                        <div className="spc-conditional-block">
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.bessType}</label>
                              <select
                                value={formData.bessType}
                                onChange={(e) => setFormData((p) => ({ ...p, bessType: e.target.value }))}
                                className="spc-form-input"
                              >
                                <option value="">—</option>
                                {CONTENT.en.contact.conditional.bessOptions.map((val, idx) => (
                                  <option key={val} value={val}>
                                    {t.contact.conditional.bessOptions[idx] || val}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.bessUseCase}</label>
                              <input
                                type="text"
                                value={formData.bessUseCase}
                                onChange={(e) => setFormData((p) => ({ ...p, bessUseCase: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.bessPower}</label>
                              <input
                                type="text"
                                value={formData.bessPower}
                                onChange={(e) => setFormData((p) => ({ ...p, bessPower: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.bessEnergy}</label>
                              <input
                                type="text"
                                value={formData.bessEnergy}
                                onChange={(e) => setFormData((p) => ({ ...p, bessEnergy: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="spc-form-label">{t.contact.conditional.bessStage}</label>
                            <input
                              type="text"
                              value={formData.bessStage}
                              onChange={(e) => setFormData((p) => ({ ...p, bessStage: e.target.value }))}
                              className="spc-form-input"
                            />
                          </div>
                        </div>
                      )}

                      {formData.requirement === 'Solar EPC & Turnkey' && (
                        <div className="spc-conditional-block">
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.epcRoute}</label>
                              <select
                                value={formData.epcRoute}
                                onChange={(e) => setFormData((p) => ({ ...p, epcRoute: e.target.value }))}
                                className="spc-form-input"
                              >
                                <option value="">—</option>
                                {CONTENT.en.contact.conditional.epcRoutes.map((val, idx) => (
                                  <option key={val} value={val}>
                                    {t.contact.conditional.epcRoutes[idx] || val}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.epcScope}</label>
                              <select
                                value={formData.epcScope}
                                onChange={(e) => setFormData((p) => ({ ...p, epcScope: e.target.value }))}
                                className="spc-form-input"
                              >
                                <option value="">—</option>
                                {CONTENT.en.contact.conditional.epcScopes.map((val, idx) => (
                                  <option key={val} value={val}>
                                    {t.contact.conditional.epcScopes[idx] || val}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div>
                            <div className="spc-form-label">{t.contact.conditional.epcFlagsLabel}</div>
                            <div className="spc-flag-grid">
                              {CONTENT.en.contact.conditional.epcFlags.map((val, idx) => (
                                <label key={val} className="spc-flag-item">
                                  <input
                                    type="checkbox"
                                    checked={formData.epcFlags.includes(val)}
                                    onChange={() => toggleEpcFlag(val)}
                                  />
                                  <span>{t.contact.conditional.epcFlags[idx] || val}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {formData.requirement === 'Power Trading' && (
                        <div className="spc-conditional-block">
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.tradeSide}</label>
                              <select
                                value={formData.tradeSide}
                                onChange={(e) => setFormData((p) => ({ ...p, tradeSide: e.target.value }))}
                                className="spc-form-input"
                              >
                                <option value="">—</option>
                                {CONTENT.en.contact.conditional.tradeSides.map((val, idx) => (
                                  <option key={val} value={val}>
                                    {t.contact.conditional.tradeSides[idx] || val}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.tradeMw}</label>
                              <input
                                type="text"
                                value={formData.tradeMw}
                                onChange={(e) => setFormData((p) => ({ ...p, tradeMw: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                          <div className="spc-form-row-2">
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.tradeDates}</label>
                              <input
                                type="text"
                                value={formData.tradeDates}
                                onChange={(e) => setFormData((p) => ({ ...p, tradeDates: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                            <div>
                              <label className="spc-form-label">{t.contact.conditional.tradeProfile}</label>
                              <input
                                type="text"
                                value={formData.tradeProfile}
                                onChange={(e) => setFormData((p) => ({ ...p, tradeProfile: e.target.value }))}
                                className="spc-form-input"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="spc-form-row-2">
                        <div>
                          <label className="spc-form-label">{t.contact.nameLabel}</label>
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                            className="spc-form-input"
                          />
                        </div>
                        <div>
                          <label className="spc-form-label">{t.contact.companyLabel}</label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                            className="spc-form-input"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="spc-form-row-2">
                          <div>
                            <label className="spc-form-label">{t.contact.emailLabel}</label>
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                              className="spc-form-input"
                            />
                          </div>
                          <div>
                            <label className="spc-form-label">{t.contact.mobileLabel}</label>
                            <input
                              type="tel"
                              value={formData.mobile}
                              onChange={(e) => setFormData((p) => ({ ...p, mobile: e.target.value }))}
                              className="spc-form-input"
                            />
                          </div>
                        </div>
                        <p className="spc-form-hint">{t.contact.contactHint}</p>
                      </div>

                      <div>
                        <label className="spc-form-label">{t.contact.locationLabel}</label>
                        <input
                          type="text"
                          placeholder={t.contact.locationPlaceholder}
                          value={formData.location}
                          onChange={(e) => setFormData((p) => ({ ...p, location: e.target.value }))}
                          className="spc-form-input"
                        />
                      </div>

                      <div>
                        <label className="spc-form-label">{t.contact.detailsLabel}</label>
                        <textarea
                          rows={5}
                          placeholder={reqPrompt}
                          value={formData.details}
                          onChange={(e) => setFormData((p) => ({ ...p, details: e.target.value }))}
                          className="spc-form-textarea"
                        />
                      </div>

                      <div>
                        <label className="spc-form-label">{t.contact.attachmentLabel}</label>
                        <label className="spc-form-dropzone">
                          <input
                            type="file"
                            style={{ display: 'none' }}
                            accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.png,.jpg,.jpeg"
                            onChange={handleFileChange}
                          />
                          {formData.fileName
                            ? `${t.contact.selectedPrefix} ${formData.fileName}`
                            : t.contact.attachmentHint}
                        </label>
                      </div>

                      {formError && (
                        <div className="spc-form-error" role="alert">
                          {formError}
                        </div>
                      )}

                      <div className="spc-form-actions">
                        <ArchitecturalButton
                          type="submit"
                          variant="dark"
                          arrow="→"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? t.contact.submitting : t.contact.submit}
                        </ArchitecturalButton>
                        <button
                          type="button"
                          onClick={() => navigate('privacy')}
                          className="spc-cross-link"
                        >
                          {t.nav.privacy}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'privacy' && (
          <>
            <SpatialHero
              image={IMAGES.substation}
              eyebrow={t.privacy.eyebrow}
              titleLines={t.privacy.titleLines}
              subcopy={t.privacy.subcopy}
              lang={lang}
            />
            <section className="spc-privacy-section">
              <div className="spc-swiss-container spc-privacy-inner">
                {t.privacy.blocks.map((block) => (
                  <div key={block.title} className="spc-privacy-block">
                    <h2>{block.title}</h2>
                    <p>{block.body}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="spc-footer">
        <div className="spc-swiss-container spc-swiss-grid spc-footer-grid">
          <div className="spc-col-1-5 spc-scroll-reveal">
            <div className="spc-footer-logo">
              <BrandLogo variant="dark" />
            </div>
            <p className="spc-footer-legal">{t.footer.legal}</p>
            <p className="spc-footer-sub">{t.footer.partOf}</p>
          </div>

          <div className="spc-col-6-9 spc-scroll-reveal">
            <div className="spc-telemetry" style={{ color: BRAND.accent }}>
              {t.footer.navHeading}
            </div>
            <ul className="spc-footer-links">
              {t.nav.divisions.map((div) => (
                <li key={div.key}>
                  <button
                    type="button"
                    onClick={() => navigate(div.key)}
                    className={`spc-footer-link-btn ${activePage === div.key ? 'active' : ''}`}
                  >
                    {div.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className={`spc-footer-link-btn ${activePage === 'about' ? 'active' : ''}`}
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className={`spc-footer-link-btn ${activePage === 'contact' ? 'active' : ''}`}
                >
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('privacy')}
                  className={`spc-footer-link-btn ${activePage === 'privacy' ? 'active' : ''}`}
                >
                  {t.nav.privacy}
                </button>
              </li>
            </ul>
          </div>

          <div className="spc-col-10-12 spc-scroll-reveal">
            <div className="spc-telemetry" style={{ color: BRAND.accent }}>
              {t.footer.directHeading}
            </div>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="spc-footer-direct-btn"
            >
              {t.footer.directCta}
            </button>
          </div>
        </div>

        <div className="spc-footer-bottom">
          <div className="spc-swiss-container spc-footer-bottom-inner">
            <span>{t.footer.copyright}</span>
            <span>{t.footer.partOf}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
