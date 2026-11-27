import React, { useEffect, useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';

import { translations } from './data/translations';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WhatWeDoSection from './components/WhatWeDoSection';
import ExecutionSection from './components/ExecutionSection';
import PartnersSection from './components/PartnersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingScrollbar from './components/FloatingScrollbar';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('sg-lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: 'Solar Equipment Supply',
    message: ''
  });

  const stat1Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);

  const t = translations[lang] || translations.en;

  const handleLangChange = (l) => {
    setLang(l);
    try {
      localStorage.setItem('sg-lang', l);
    } catch {}
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle('dev', lang !== 'en');
  }, [lang]);

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (rm) {
      if (stat1Ref.current) stat1Ref.current.textContent = '500';
      if (stat2Ref.current) stat2Ref.current.textContent = '300';
      if (stat3Ref.current) stat3Ref.current.textContent = '2';
      const ri = document.getElementById('ri');
      if (ri) ri.style.cssText = 'width:100%;height:100%';
      return;
    }

    const ctx = gsap.context(() => {
      // Hero reveal
      gsap.from('#hero .ln > span', {
        yPercent: 110,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.12,
        delay: 0.15
      });
      gsap.from('#hero p, #hero .row, #hero .tags', {
        opacity: 0,
        y: 16,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.7,
        ease: 'power3.out'
      });

      // Tower structure slide-in
      gsap.fromTo(
        '#draw',
        { x: '18%', opacity: 0 },
        {
          x: '0%',
          opacity: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 75%',
            end: 'bottom 40%',
            scrub: 1
          }
        }
      );

      // Section headlines reveal
      document.querySelectorAll('section:not(#hero) h2 .ln > span').forEach((s) => {
        gsap.from(s, {
          yPercent: 110,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: s,
            start: 'top 88%',
            once: true
          }
        });
      });

      // Numbers count up
      const animateNumber = (ref, target) => {
        if (!ref) return;
        const obj = { val: 0 };
        ScrollTrigger.create({
          trigger: ref,
          start: 'top 85%',
          once: true,
          onEnter: () =>
            gsap.to(obj, {
              val: target,
              duration: 1.6,
              ease: 'power2.out',
              onUpdate: () => {
                ref.textContent = Math.round(obj.val);
              }
            })
        });
      };
      animateNumber(stat1Ref.current, 500);
      animateNumber(stat2Ref.current, 300);
      animateNumber(stat3Ref.current, 2);

      // Flow line fills
      const mob = innerWidth <= 860;
      gsap.to('#ri', {
        [mob ? 'height' : 'width']: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '#flow',
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: true
        }
      });

      gsap.from('.node', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#flow',
          start: 'top 80%',
          once: true
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
    }, 600);
  };

  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello Supergiant Power team, my name is ${formData.name || 'there'}${formData.company ? ' from ' + formData.company : ''}. I am inquiring regarding ${formData.interest} - ${formData.message || 'project quotation & supply details'}.`
    );
    return `https://wa.me/919876543210?text=${text}`;
  };

  return (
    <>
      <Header
        scrolled={scrolled}
        lang={lang}
        onLangChange={handleLangChange}
        t={t}
      />

      <main>
        <HeroSection t={t} />

        <AboutSection
          t={t}
          stat1Ref={stat1Ref}
          stat2Ref={stat2Ref}
          stat3Ref={stat3Ref}
        />

        <WhatWeDoSection t={t} />

        <ExecutionSection t={t} />

        <PartnersSection t={t} />

        <ContactSection
          t={t}
          formData={formData}
          isSent={isSent}
          isSubmitting={isSubmitting}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          whatsAppHref={getWhatsAppLink()}
        />
      </main>

      <Footer t={t} />
      <FloatingScrollbar />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
