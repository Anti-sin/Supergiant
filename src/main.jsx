import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './styles.css';

import Header from './components/Header';
import Footer from './components/Footer';
import FloatingScrollbar from './components/FloatingScrollbar';
import HomePage from './pages/HomePage';
import InnerPage from './pages/InnerPage';

const SEO_META = {
  '/': {
    en: {
      title: 'Supergiant Power Corporation – Solar Distribution, O&M, BESS & EPC',
      description: 'Explore solar equipment distribution, O&M and asset management, battery energy storage and turnkey solar EPC from Supergiant Power Corporation.'
    },
    hi: {
      title: 'सुपरजायंट पावर कॉर्पोरेशन – सौर उपकरण वितरण, O&M, BESS और EPC',
      description: 'Supergiant Power Corporation से सौर उपकरण वितरण, O&M और एसेट प्रबंधन, बैटरी ऊर्जा भंडारण और टर्नकी सौर EPC समाधान देखें।'
    }
  },
  '/about': {
    en: {
      title: 'About Supergiant Power Corporation',
      description: 'Meet the energy business within Supergiant Group, working across solar equipment distribution, O&M and asset management, battery storage and solar EPC.'
    },
    hi: {
      title: 'Supergiant Power Corporation के बारे में',
      description: 'Supergiant Group के ऊर्जा व्यवसाय से मिलें, जो सौर उपकरण वितरण, O&M और एसेट प्रबंधन, बैटरी भंडारण और सौर EPC में कार्यरत है।'
    }
  },
  '/solar-distribution': {
    en: {
      title: 'Solar Panels, Inverters & Rooftop Kits – Supergiant Power Corporation',
      description: 'Request a quote for solar modules, inverters, mounting structures or rooftop kits for your installation or procurement package.'
    },
    hi: {
      title: 'सोलर पैनल, इनवर्टर और रूफटॉप किट – Supergiant Power Corporation',
      description: 'अपने इंस्टॉलेशन या प्रोक्योरमेंट पैकेज के लिए सोलर मॉड्यूल, इनवर्टर, माउंटिंग स्ट्रक्चर या रूफटॉप किट के लिए कोटेशन का अनुरोध करें।'
    }
  },
  '/solar-asset-management': {
    en: {
      title: 'Solar O&M & Asset Management – Supergiant Power Corporation',
      description: 'Enquire about solar plant monitoring, preventive maintenance, module cleaning, fault response and performance reporting.'
    },
    hi: {
      title: 'सौर O&M और एसेट प्रबंधन – Supergiant Power Corporation',
      description: 'सोलर प्लांट मॉनिटरिंग, प्रिवेंटिव मेंटेनेंस, मॉड्यूल क्लीनिंग, फॉल्ट रिस्पॉन्स और परफॉर्मेंस रिपोर्टिंग के लिए पूछताछ करें।'
    }
  },
  '/battery-energy-storage': {
    en: {
      title: 'Battery Energy Storage Systems – Supergiant Power Corporation',
      description: 'Discuss battery storage requirements for renewable integration, industrial facilities and grid-scale projects.'
    },
    hi: {
      title: 'बैटरी ऊर्जा भंडारण प्रणाली – Supergiant Power Corporation',
      description: 'रिन्यूएबल इंटीग्रेशन, औद्योगिक सुविधाओं और ग्रिड-स्केल परियोजनाओं के लिए बैटरी ऊर्जा भंडारण आवश्यकताओं पर चर्चा करें।'
    }
  },
  '/solar-epc': {
    en: {
      title: 'Solar EPC & Turnkey Projects – Supergiant Power Corporation',
      description: 'Discuss commercial rooftop or ground-mounted solar, from assessment and engineering through installation and commissioning.'
    },
    hi: {
      title: 'सौर ईपीसी और टर्नकी परियोजनाएँ – Supergiant Power Corporation',
      description: 'मूल्यांकन और इंजीनियरिंग से लेकर इंस्टॉलेशन और कमीशनिंग तक कमर्शियल रूफटॉप या ग्राउंड-माउंटेड सोलर पर चर्चा करें।'
    }
  },
  '/contact': {
    en: {
      title: 'Contact Supergiant Power Corporation',
      description: 'Contact SPC for equipment supply, plant O&M, battery storage, solar EPC or power trading.'
    },
    hi: {
      title: 'Supergiant Power Corporation से संपर्क करें',
      description: 'उपकरण आपूर्ति, प्लांट O&M, बैटरी भंडारण, सौर EPC या पावर ट्रेडिंग के लिए SPC से संपर्क करें।'
    }
  },
  '/privacy': {
    en: {
      title: 'Privacy Policy – Supergiant Power Corporation',
      description: 'Read the privacy policy for Supergiant Power Corporation Private Limited.'
    },
    hi: {
      title: 'गोपनीयता नीति – Supergiant Power Corporation',
      description: 'Supergiant Power Corporation Private Limited की गोपनीयता नीति पढ़ें।'
    }
  }
};

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const lang = location.pathname.startsWith('/hi') ? 'hi' : 'en';

  const [isSent, setIsSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    location: '',
    bessMw: '',
    bessMwh: '',
    interest: 'Solar Distribution',
    message: '',
    attachmentName: ''
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === 'hi') {
      document.documentElement.classList.add('dev');
    } else {
      document.documentElement.classList.remove('dev');
    }

    const basePath = location.pathname.replace(/^\/hi(?=\/|$)/, '') || '/';
    const meta = (SEO_META[basePath] || SEO_META['/'])[lang];
    if (meta) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', meta.description);
    }

    const origin = 'https://supergiantpower.com';
    const enHref = `${origin}${basePath}`;
    const hiHref = `${origin}${basePath === '/' ? '/hi' : `/hi${basePath}`}`;

    let altEn = document.querySelector('link[rel="alternate"][hreflang="en"]');
    if (!altEn) {
      altEn = document.createElement('link');
      altEn.rel = 'alternate';
      altEn.hreflang = 'en';
      document.head.appendChild(altEn);
    }
    altEn.href = enHref;

    let altHi = document.querySelector('link[rel="alternate"][hreflang="hi"]');
    if (!altHi) {
      altHi = document.createElement('link');
      altHi.rel = 'alternate';
      altHi.hreflang = 'hi';
      document.head.appendChild(altHi);
    }
    altHi.href = hiHref;
  }, [lang, location.pathname]);

  const homeElement = <HomePage lang={lang} />;

  return (
    <>
      <Header lang={lang} />

      <Routes>
        <Route path="/" element={homeElement} />
        <Route path="/hi" element={homeElement} />
        <Route path="/about" element={<InnerPage pageKey="about" lang="en" />} />
        <Route path="/hi/about" element={<InnerPage pageKey="about" lang="hi" />} />
        <Route path="/solar-distribution" element={<InnerPage pageKey="solar-distribution" lang="en" />} />
        <Route path="/hi/solar-distribution" element={<InnerPage pageKey="solar-distribution" lang="hi" />} />
        <Route path="/solar-asset-management" element={<InnerPage pageKey="solar-asset-management" lang="en" />} />
        <Route path="/hi/solar-asset-management" element={<InnerPage pageKey="solar-asset-management" lang="hi" />} />
        <Route path="/battery-energy-storage" element={<InnerPage pageKey="battery-energy-storage" lang="en" />} />
        <Route path="/hi/battery-energy-storage" element={<InnerPage pageKey="battery-energy-storage" lang="hi" />} />
        <Route path="/solar-epc" element={<InnerPage pageKey="solar-epc" lang="en" />} />
        <Route path="/hi/solar-epc" element={<InnerPage pageKey="solar-epc" lang="hi" />} />
        <Route
          path="/contact"
          element={
            <InnerPage
              pageKey="contact"
              lang="en"
              formData={formData}
              setFormData={setFormData}
              isSent={isSent}
              setIsSent={setIsSent}
            />
          }
        />
        <Route
          path="/hi/contact"
          element={
            <InnerPage
              pageKey="contact"
              lang="hi"
              formData={formData}
              setFormData={setFormData}
              isSent={isSent}
              setIsSent={setIsSent}
            />
          }
        />
        <Route path="/privacy" element={<InnerPage pageKey="privacy" lang="en" />} />
        <Route path="/hi/privacy" element={<InnerPage pageKey="privacy" lang="hi" />} />
        <Route path="*" element={<InnerPage pageKey="not-found" lang={lang} />} />
      </Routes>

      <Footer lang={lang} />
      <FloatingScrollbar />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ScrollManager />
    <AppShell />
  </BrowserRouter>
);
