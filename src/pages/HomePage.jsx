import React from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

export default function HomePage({ lang }) {
  const isHi = lang === 'hi';
  const prefix = isHi ? '/hi' : '';

  const [solutionsRef, solutionsRevealed] = useReveal();
  const [supportRef, supportRevealed] = useReveal();

  const scrollToSolutions = () => {
    const el = document.getElementById('solutions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solutions = [
    {
      num: '01',
      title: isHi ? 'सौर उपकरण वितरण' : 'Solar Distribution',
      copy: isHi
        ? 'इंस्टॉलेशन और प्रोजेक्ट प्रोक्योरमेंट के लिए सोलर मॉड्यूल, इनवर्टर, माउंटिंग स्ट्रक्चर और रूफटॉप किट प्राप्त करें।'
        : 'Source solar modules, inverters, mounting structures and rooftop kits for installations and project procurement.',
      tags: isHi
        ? ['मॉड्यूल', 'इनवर्टर', 'माउंटिंग स्ट्रक्चर', 'रूफटॉप किट']
        : ['Modules', 'Inverters', 'Mounting structures', 'Rooftop kits'],
      cta: isHi ? 'सोलर डिस्ट्रीब्यूशन देखें' : 'Explore Solar Distribution',
      to: `${prefix}/solar-distribution`,
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="22" height="14" rx="1.5" />
          <line x1="3" y1="11" x2="25" y2="11" />
          <line x1="10.3" y1="4" x2="10.3" y2="18" />
          <line x1="17.6" y1="4" x2="17.6" y2="18" />
          <path d="M9 24h10M14 18v6" />
        </svg>
      )
    },
    {
      num: '02',
      title: isHi ? 'संचालन, रखरखाव और एसेट प्रबंधन' : 'O&M & Asset Management',
      copy: isHi
        ? 'परफॉर्मेंस मॉनिटरिंग, प्रिवेंटिव मेंटेनेंस, मॉड्यूल क्लीनिंग और फॉल्ट रिस्पॉन्स के साथ सोलर एसेट्स की निगरानी रखें।'
        : 'Keep solar assets under watch with performance monitoring, preventive maintenance, module cleaning and fault response.',
      tags: isHi
        ? ['मॉनिटरिंग', 'प्रिवेंटिव O&M', 'मॉड्यूल क्लीनिंग', 'फॉल्ट रिस्पॉन्स']
        : ['Monitoring', 'Preventive O&M', 'Module cleaning', 'Fault response'],
      cta: isHi ? 'एसेट सेवाएँ देखें' : 'Explore Asset Services',
      to: `${prefix}/solar-asset-management`,
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 14h4l3-7 4 14 3-7h8" />
          <circle cx="22" cy="7" r="2.5" />
        </svg>
      )
    },
    {
      num: '03',
      title: isHi ? 'बैटरी ऊर्जा भंडारण' : 'Battery Energy Storage',
      copy: isHi
        ? 'अपनी साइट, बिजली आवश्यकताओं और ऑपरेटिंग प्रोफ़ाइल के अनुसार बैटरी एनर्जी स्टोरेज सिस्टम की योजना बनाएँ।'
        : 'Plan a battery energy storage system around your site, power requirements and intended operating profile.',
      tags: isHi
        ? ['साइट साइज़िंग', 'पावर आवश्यकताएँ', 'ऑपरेटिंग प्रोफ़ाइल']
        : ['Site sizing', 'Power requirements', 'Operating profile'],
      cta: isHi ? 'BESS देखें' : 'Explore BESS',
      to: `${prefix}/battery-energy-storage`,
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="6" width="18" height="18" rx="1.5" />
          <path d="M10 6V3.5h2.5V6M15.5 6V3.5H18V6" />
          <line x1="9" y1="12" x2="19" y2="12" />
          <line x1="9" y1="16" x2="19" y2="16" />
          <line x1="9" y1="20" x2="15" y2="20" />
        </svg>
      )
    },
    {
      num: '04',
      title: isHi ? 'सौर ईपीसी और टर्नकी परियोजनाएँ' : 'Solar EPC & Turnkey',
      copy: isHi
        ? 'साइट मूल्यांकन और इंजीनियरिंग से लेकर प्रोक्योरमेंट, इंस्टॉलेशन और कमीशनिंग तक अपनी कमर्शियल रूफटॉप या ग्राउंड-माउंटेड सोलर परियोजना विकसित करें।'
        : 'Develop your commercial rooftop or ground-mounted solar project, from site assessment and engineering through procurement, installation and commissioning.',
      tags: isHi
        ? ['कमर्शियल रूफटॉप', 'ग्राउंड-माउंटेड', 'टर्नकी डिलीवरी']
        : ['Commercial rooftop', 'Ground-mounted', 'Turnkey delivery'],
      cta: isHi ? 'सोलर EPC देखें' : 'Explore Solar EPC',
      to: `${prefix}/solar-epc`,
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="6,19 22,19 25,9 9,9" />
          <line x1="10" y1="19" x2="10" y2="24" />
          <line x1="18" y1="19" x2="18" y2="24" />
          <line x1="4" y1="24" x2="24" y2="24" />
        </svg>
      )
    }
  ];

  const engagementSteps = [
    {
      label: isHi ? 'पूर्ण सोलर EPC परियोजना' : 'Complete solar EPC project',
      note: isHi
        ? 'साइट मूल्यांकन, इंजीनियरिंग, प्रोक्योरमेंट, इंस्टॉलेशन और कमीशनिंग।'
        : 'From site assessment and engineering through procurement, installation and commissioning.',
      cta: isHi ? 'सोलर EPC देखें' : 'Explore Solar EPC',
      to: `${prefix}/solar-epc`
    },
    {
      label: isHi ? 'विशिष्ट उपकरण पैकेज' : 'Specific equipment package',
      note: isHi
        ? 'प्रोजेक्ट के लिए सोलर मॉड्यूल, इनवर्टर, माउंटिंग स्ट्रक्चर और रूफटॉप किट की आपूर्ति।'
        : 'Source solar modules, inverters, mounting structures and rooftop kits for your installation.',
      cta: isHi ? 'सोलर डिस्ट्रीब्यूशन देखें' : 'Explore Solar Distribution',
      to: `${prefix}/solar-distribution`
    },
    {
      label: isHi ? 'निरंतर एसेट सेवाएँ' : 'Ongoing asset services',
      note: isHi
        ? 'परफॉर्मेंस मॉनिटरिंग, प्रिवेंटिव मेंटेनेंस, मॉड्यूल क्लीनिंग और फॉल्ट रिस्पॉन्स।'
        : 'Performance monitoring, preventive maintenance, module cleaning and fault response.',
      cta: isHi ? 'एसेट सेवाएँ देखें' : 'Explore Asset Services',
      to: `${prefix}/solar-asset-management`
    }
  ];

  return (
    <main>
      {/* 1. Hero Section */}
      <section className="spc-home-hero">
        <div
          className="spc-home-hero-bg"
          style={{ backgroundImage: 'url(/execution/panels.jpg)' }}
          aria-hidden="true"
        />
        <div className="spc-home-hero-overlay" aria-hidden="true" />
        <div className="spc-container spc-home-hero-inner">
          <div className="spc-home-hero-block">
            <h1 className="spc-hero-anim spc-hero-anim-1">
              {isHi ? 'आने वाले कल को ऊर्जा दें।' : 'Powering what’s next.'}
            </h1>
            <p className="spc-home-hero-sub spc-hero-anim spc-hero-anim-2">
              {isHi
                ? 'सुपरजायंट पावर कॉर्पोरेशन सोलर उपकरणों की आपूर्ति करता है, सोलर एसेट्स का संचालन और रखरखाव करता है, बैटरी एनर्जी स्टोरेज समाधान प्रदान करता है और टर्नकी सोलर EPC परियोजनाएँ पूरा करता है।'
                : 'Supergiant Power Corporation supplies solar equipment, operates and maintains solar assets, provides battery energy storage solutions and delivers turnkey solar EPC projects.'}
            </p>
            <div className="spc-home-hero-actions spc-hero-anim spc-hero-anim-3">
              <button
                type="button"
                className="spc-btn-light"
                onClick={scrollToSolutions}
              >
                {isHi ? 'हमारे समाधान देखें' : 'Explore our solutions'}
              </button>
              <Link to={`${prefix}/contact`} className="spc-btn-ghost">
                {isHi ? 'पूछताछ भेजें' : 'Send an enquiry'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Solutions */}
      <section
        id="solutions"
        ref={solutionsRef}
        className={`spc-home-solutions spc-reveal ${solutionsRevealed ? 'is-revealed' : ''}`}
      >
        <div className="spc-container">
          <h2>{isHi ? 'हमारे समाधान' : 'Our solutions'}</h2>
          <div className="spc-solutions-grid">
            {solutions.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                className="spc-solution-card spc-reveal-card"
                style={{ '--stagger-idx': idx }}
              >
                <div>
                  <div className="spc-solution-top">
                    <div className="spc-solution-icon-badge" aria-hidden="true">
                      {item.icon}
                    </div>
                    <div className="spc-solution-num">{item.num}</div>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <div className="spc-solution-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="spc-solution-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="spc-studio-cta">
                  <span>{item.cta}</span>
                  <span className="spc-studio-cta-gold" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Support Across the Life of Your Solar Asset */}
      <section
        ref={supportRef}
        className={`spc-home-support spc-reveal ${supportRevealed ? 'is-revealed' : ''}`}
      >
        <div className="spc-container">
          <div className="spc-support-block">
            <h2>
              {isHi
                ? 'आपके सोलर एसेट के पूरे जीवनकाल में सहयोग'
                : 'Support across the life of your solar asset'}
            </h2>
            <p className="spc-support-copy">
              {isHi
                ? 'चाहे आप नए इंस्टॉलेशन की योजना बना रहे हों, आगामी प्रोजेक्ट के लिए उपकरण खरीद रहे हों या किसी चालू प्लांट की देखभाल कर रहे हों, SPC आपकी आवश्यकता के अनुसार कार्य का दायरा तय कर सकता है। पूर्ण सोलर EPC प्रोजेक्ट, विशिष्ट उपकरण पैकेज या निरंतर एसेट सेवाओं के लिए हमसे जुड़ें।'
                : 'Whether you are planning a new installation, buying equipment for an upcoming project or taking care of an operating plant, SPC can scope the work around your requirement. Engage us for a complete solar EPC project, a specific equipment package or ongoing asset services.'}
            </p>
          </div>

          <div className="spc-lifecycle-grid">
            {engagementSteps.map((step) => (
              <div key={step.label} className="spc-lifecycle-col">
                <div className="spc-lifecycle-node-row">
                  <span className="spc-lifecycle-node" aria-hidden="true" />
                  <span className="spc-lifecycle-connector" aria-hidden="true" />
                </div>
                <h3 className="spc-lifecycle-title">{step.label}</h3>
                <p className="spc-lifecycle-desc">{step.note}</p>
                <Link to={step.to} className="spc-studio-cta">
                  <span>{step.cta}</span>
                  <span className="spc-studio-cta-gold" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Power Trading */}
      <section id="power-trading" className="spc-home-trading-paper">
        <div className="spc-container">
          <div className="spc-trading-band">
            <div className="spc-trading-copy-paper">
              <h2>{isHi ? 'पावर ट्रेडिंग' : 'Power trading'}</h2>
              <p>
                {isHi
                  ? 'बिजली खरीद और बिक्री की आवश्यकताओं के लिए, एक्सचेंज-आधारित या द्विपक्षीय अवसरों पर चर्चा करने हेतु SPC से संपर्क करें। आवश्यक क्वांटम, डिलीवरी अवधि और पावर प्रोफ़ाइल साझा करें।'
                  : 'For power procurement and sale requirements, contact SPC to discuss exchange-led or bilateral opportunities. Share the required quantum, delivery period and power profile.'}
              </p>
            </div>
            <div className="spc-trading-action">
              <Link
                to={`${prefix}/contact?service=Power%20Trading`}
                className="spc-btn-gold spc-action-btn-match"
              >
                {isHi ? 'ट्रेडिंग पूछताछ भेजें' : 'Send a trading enquiry'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Closing Conversion Section */}
      <section className="spc-home-closing-paper">
        <div className="spc-container spc-closing-split">
          <div className="spc-closing-copy-paper">
            <h2>{isHi ? 'आइए आपकी आवश्यकता पर चर्चा करें' : 'Let’s discuss your requirement'}</h2>
            <p className="spc-home-closing-sub">
              {isHi
                ? 'अपनी साइट का स्थान, प्रोजेक्ट का चरण और SPC से आपकी आवश्यकता साझा करें।'
                : 'Share your site location, project stage and what you need from SPC.'}
            </p>
          </div>
          <div className="spc-closing-split-action">
            <Link to={`${prefix}/contact`} className="spc-cta-btn spc-action-btn-match">
              {isHi ? 'पूछताछ भेजें →' : 'Send an enquiry →'}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
