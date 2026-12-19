import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import BrandLogo from './components/BrandLogo';

const LazySubpageLedger = lazy(() => import('./components/SubpageLedger'));

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// BRAND TOKENS & CURATED PHOTOGRAPHY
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

const IMAGES = {
  heroUtility: '/execution/panels.jpg',
  solarGeometry: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1600&q=80',
  rooftop: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1600&q=80',
  transmission: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80',
  horizon: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1600&q=80',
  substation: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1600&q=80',
};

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
// ANIMATED METRIC COUNTER
// ============================================================================
const AnimatedMetric = ({ value, suffix = '', prefix = '', padZero = false }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          const rounded = Math.round(obj.val);
          const formatted = padZero && rounded < 10 ? `0${rounded}` : `${rounded}`;
          el.textContent = `${prefix}${formatted}${suffix}`;
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [value, suffix, prefix, padZero]);

  const initial = padZero && value < 10 ? `0${value}` : `${value}`;
  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {initial}
      {suffix}
    </span>
  );
};

// ============================================================================
// ARCHITECTURAL BUTTON
// ============================================================================
const ArchitecturalButton = ({
  children,
  onClick,
  variant = 'dark',
  arrow,
  className = '',
  type = 'button',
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
// CONTENT & LOCALIZATION DATA (100% PRESERVED COPY)
// ============================================================================
const I18N = {
  en: {
    nav: {
      about: 'About',
      solutions: 'Solutions',
      contact: 'Contact',
      cta: 'Send an enquiry',
      privacy: 'Privacy Policy',
      divisions: [
        { key: 'solar-distribution', label: 'Solar Distribution' },
        { key: 'solar-asset-management', label: 'O&M & Asset Management' },
        { key: 'battery-energy-storage', label: 'Battery Energy Storage' },
        { key: 'solar-epc', label: 'Solar EPC & Turnkey' },
      ],
    },
    home: {
      eyebrow: 'Supergiant Power Corporation',
      titleLines: ['Powering', 'what’s next.'],
      subcopy:
        'Supergiant Power Corporation supplies solar equipment, operates and maintains solar assets, provides battery energy storage solutions and delivers turnkey solar EPC projects.',
      ctaPrimary: 'Explore our solutions',
      ctaSecondary: 'Send an enquiry',
      solutionsEyebrow: 'Our solutions',
      lifecycleHeading: 'Support across the life of your solar asset',
      lifecycleSub:
        'Whether you are planning a new installation, buying equipment for an upcoming project or taking care of an operating plant, SPC can scope the work around your requirement. Engage us for a complete solar EPC project, a specific equipment package or ongoing asset services.',
      tradingTitle: 'Power trading',
      tradingBody:
        'For power procurement and sale requirements, contact SPC to discuss exchange-led or bilateral opportunities. Share the required quantum, delivery period and power profile.',
      tradingCta: 'Send a trading enquiry',
      discussTitle: 'Let’s discuss your requirement',
      discussSub: 'Share your site location, project stage and what you need from SPC.',
      discussCta: 'Send an enquiry',
    },
    contact: {
      eyebrow: 'Contact',
      titleLines: ['Tell us what', 'you need'],
      subcopy:
        'Talk to Supergiant Power Corporation about equipment supply, O&M for an operating plant, battery energy storage or a turnkey solar project.',
      tailoredTitle: 'Tailored Review',
      tailoredBody:
        'Your enquiry is routed directly to our relevant supply, asset management, storage or EPC desk.',
      docsTitle: 'Supporting Documents',
      docsBody:
        'Attach BOQs, site layouts, electricity bills or tender specifications (up to 10 MB) to help us scope accurately.',
      reqLabel: 'Requirement *',
      nameLabel: 'Full name *',
      companyLabel: 'Company or organisation',
      emailLabel: 'Email',
      mobileLabel: 'Mobile',
      contactHint: 'Provide at least one contact method (Email or Mobile).',
      locationLabel: 'Site or delivery location',
      locationPlaceholder: 'City and state',
      detailsLabel: 'Tell us about your requirement *',
      detailsPlaceholder:
        'Share the product category, preferred models, quantities and delivery date.',
      attachmentLabel: 'Attachment (Optional)',
      attachmentHint: 'Choose file (.pdf, .xlsx, .xls, .csv, .doc, .docx, .png, .jpg — max 10 MB)',
      submit: 'Submit enquiry',
      sentTitle: 'Enquiry received',
      sentBody:
        'Thank you for contacting Supergiant Power Corporation. Your requirement has been routed to the relevant desk and our team will respond shortly.',
      sendAnother: 'Send another enquiry',
    },
    footer: {
      legal: 'Supergiant Power Corporation Private Limited',
      partOf: 'Part of Supergiant Group',
      navHeading: 'Navigation',
      directHeading: 'Enquiries & Direct Contact',
      directCta: 'Send an enquiry',
      copyright: '© 2026 Supergiant Power Corporation Private Limited.',
    },
  },
  hi: {
    nav: {
      about: 'हमारे बारे में',
      solutions: 'समाधान',
      contact: 'संपर्क करें',
      cta: 'पूछताछ भेजें',
      privacy: 'गोपनीयता नीति',
      divisions: [
        { key: 'solar-distribution', label: 'सोलर वितरण' },
        { key: 'solar-asset-management', label: 'ओ एंड एम व एसेट प्रबंधन' },
        { key: 'battery-energy-storage', label: 'बैटरी एनर्जी स्टोरेज' },
        { key: 'solar-epc', label: 'सोलर ईपीसी व टर्नकी' },
      ],
    },
    home: {
      eyebrow: 'सुपरजायंट पावर कॉर्पोरेशन',
      titleLines: ['अगले चरण को', 'ऊर्जा प्रदान करना।'],
      subcopy:
        'सुपरजायंट पावर कॉर्पोरेशन सोलर उपकरणों की आपूर्ति करता है, सोलर संयंत्रों का संचालन और रखरखाव करता है, बैटरी एनर्जी स्टोरेज समाधान प्रदान करता है और टर्नकी सोलर ईपीसी परियोजनाएँ पूरी करता है।',
      ctaPrimary: 'हमारे समाधान देखें',
      ctaSecondary: 'पूछताछ भेजें',
      solutionsEyebrow: 'हमारे समाधान',
      lifecycleHeading: 'आपके सोलर संयंत्र के पूरे जीवनकाल में सहयोग',
      lifecycleSub:
        'चाहे आप नए संयंत्र की योजना बना रहे हों, आगामी परियोजना के लिए उपकरण खरीद रहे हों या संचालित संयंत्र की देखभाल कर रहे हों, एसपीसी आपकी आवश्यकता के अनुसार कार्य का दायरा तय कर सकता है।',
      tradingTitle: 'पावर ट्रेडिंग',
      tradingBody:
        'बिजली खरीद और बिक्री की आवश्यकताओं के लिए एक्सचेंज-आधारित या द्विपक्षीय अवसरों पर चर्चा करने हेतु एसपीसी से संपर्क करें। आवश्यक मात्रा, आपूर्ति अवधि और पावर प्रोफ़ाइल साझा करें।',
      tradingCta: 'ट्रेडिंग पूछताछ भेजें',
      discussTitle: 'आइए आपकी आवश्यकता पर चर्चा करें',
      discussSub: 'अपना साइट स्थान, परियोजना चरण और एसपीसी से अपनी अपेक्षाएँ साझा करें।',
      discussCta: 'पूछताछ भेजें',
    },
    contact: {
      eyebrow: 'संपर्क',
      titleLines: ['हमें बताएं कि', 'आपको क्या चाहिए'],
      subcopy:
        'उपकरण आपूर्ति, संचालित संयंत्र के लिए ओ एंड एम, बैटरी एनर्जी स्टोरेज या टर्नकी सोलर परियोजना के लिए सुपरजायंट पावर कॉर्पोरेशन से बात करें।',
      tailoredTitle: 'सटीक समीक्षा',
      tailoredBody:
        'आपकी पूछताछ सीधे हमारे संबंधित आपूर्ति, एसेट प्रबंधन, स्टोरेज या ईपीसी डेस्क पर भेजी जाती है।',
      docsTitle: 'सहायक दस्तावेज़',
      docsBody:
        'सटीक आकलन के लिए बीओक्यू, साइट लेआउट, बिजली बिल या टेंडर विनिर्देश (10 MB तक) संलग्न करें।',
      reqLabel: 'आवश्यकता *',
      nameLabel: 'पूरा नाम *',
      companyLabel: 'कंपनी या संगठन',
      emailLabel: 'ईमेल',
      mobileLabel: 'मोबाइल',
      contactHint: 'कम से कम एक संपर्क माध्यम (ईमेल या मोबाइल) प्रदान करें।',
      locationLabel: 'साइट या डिलीवरी स्थान',
      locationPlaceholder: 'शहर और राज्य',
      detailsLabel: 'अपनी आवश्यकता के बारे में बताएं *',
      detailsPlaceholder: 'उत्पाद श्रेणी, पसंदीदा मॉडल, मात्रा और डिलीवरी तिथि साझा करें।',
      attachmentLabel: 'संलग्नक (वैकल्पिक)',
      attachmentHint: 'फ़ाइल चुनें (.pdf, .xlsx, .xls, .csv, .doc, .docx, .png, .jpg — अधिकतम 10 MB)',
      submit: 'पूछताछ सबमिट करें',
      sentTitle: 'पूछताछ प्राप्त हुई',
      sentBody:
        'सुपरजायंट पावर कॉर्पोरेशन से संपर्क करने के लिए धन्यवाद। आपकी आवश्यकता संबंधित डेस्क को भेज दी गई है और हमारी टीम शीघ्र ही उत्तर देगी।',
      sendAnother: 'एक और पूछताछ भेजें',
    },
    footer: {
      legal: 'सुपरजायंट पावर कॉर्पोरेशन प्राइवेट लिमिटेड',
      partOf: 'सुपरजायंट ग्रुप का हिस्सा',
      navHeading: 'नेविगेशन',
      directHeading: 'पूछताछ व सीधा संपर्क',
      directCta: 'पूछताछ भेजें',
      copyright: '© 2026 सुपरजायंट पावर कॉर्पोरेशन प्राइवेट लिमिटेड।',
    },
  },
};

const DIVISIONS = [
  {
    id: '01',
    route: 'solar-distribution',
    title: 'Solar Distribution',
    desc: 'Source solar modules, inverters, mounting structures and rooftop kits for installations and project procurement.',
    tags: ['Modules', 'Inverters', 'Mounting structures', 'Rooftop kits'],
    cta: 'Explore Solar Distribution',
    image: IMAGES.solarGeometry,
  },
  {
    id: '02',
    route: 'solar-asset-management',
    title: 'O&M & Asset Management',
    desc: 'Keep solar assets under watch with performance monitoring, preventive maintenance, module cleaning and fault response.',
    tags: ['Monitoring', 'Preventive O&M', 'Module cleaning', 'Fault response'],
    cta: 'Explore Asset Services',
    image: IMAGES.substation,
  },
  {
    id: '03',
    route: 'battery-energy-storage',
    title: 'Battery Energy Storage',
    desc: 'Plan a battery energy storage system around your site, power requirements and intended operating profile.',
    tags: ['Site sizing', 'Power requirements', 'Operating profile'],
    cta: 'Explore BESS',
    image: IMAGES.transmission,
  },
  {
    id: '04',
    route: 'solar-epc',
    title: 'Solar EPC & Turnkey',
    desc: 'Develop your commercial rooftop or ground-mounted solar project, from site assessment and engineering through procurement, installation and commissioning.',
    tags: ['Commercial rooftop', 'Ground-mounted', 'Turnkey delivery'],
    cta: 'Explore Solar EPC',
    image: IMAGES.rooftop,
  },
];

const LIFECYCLE_ITEMS = [
  {
    id: '01',
    title: 'Complete solar EPC project',
    desc: 'From site assessment and engineering through procurement, installation and commissioning.',
    cta: 'Explore Solar EPC',
    route: 'solar-epc',
    image: IMAGES.rooftop,
  },
  {
    id: '02',
    title: 'Specific equipment package',
    desc: 'Source solar modules, inverters, mounting structures and rooftop kits for your installation.',
    cta: 'Explore Solar Distribution',
    route: 'solar-distribution',
    image: IMAGES.solarGeometry,
  },
  {
    id: '03',
    title: 'Ongoing asset services',
    desc: 'Performance monitoring, preventive maintenance, module cleaning and fault response.',
    cta: 'Explore Asset Services',
    route: 'solar-asset-management',
    image: IMAGES.substation,
  },
];

const DISTRIBUTION_ITEMS = [
  {
    id: '01',
    anchor: 'item-01',
    title: 'Solar panels',
    desc: 'Specify the module type, rating and quantities needed for your installation or procurement package.',
    include: 'Wattage · Quantity or total DC capacity · Preferred make · Delivery location',
    cta: 'Request quote',
    service: 'Solar Distribution',
    image: IMAGES.solarGeometry,
  },
  {
    id: '02',
    anchor: 'item-02',
    title: 'Solar inverters',
    desc: 'Source inverters based on the project’s AC capacity, electrical configuration and installation requirements.',
    include: 'Required AC rating · Inverter type if known · Quantity · Project location',
    cta: 'Request quote',
    service: 'Solar Distribution',
    image: IMAGES.substation,
  },
  {
    id: '03',
    anchor: 'item-03',
    title: 'Mounting structures',
    desc: 'Request mounting structures for rooftop or ground-mounted systems based on the project layout and site conditions.',
    include: 'Roof or ground type · Module layout · Drawings · Delivery location',
    cta: 'Request quote',
    service: 'Solar Distribution',
    image: IMAGES.rooftop,
  },
  {
    id: '04',
    anchor: 'item-04',
    title: 'Solar rooftop kits',
    desc: 'Request a package built around your rooftop capacity and roof type. The quoted kit can include modules, inverter, structure and agreed installation accessories.',
    include: 'Target kW · Roof type · Delivery city · Required inclusions',
    cta: 'Request quote',
    service: 'Solar Distribution',
    image: IMAGES.heroUtility,
  },
];

const ASSET_ITEMS = [
  {
    id: '01',
    anchor: 'item-01',
    title: 'Asset management',
    desc: 'Review generation and downtime data, track recurring issues and coordinate the agreed follow-up actions with owners, site teams and service providers.',
    include: 'Installed capacity · Plant location · Reporting cadence · Site team structure',
    cta: 'Enquire about service',
    service: 'O&M & Asset Management',
    image: IMAGES.substation,
  },
  {
    id: '02',
    anchor: 'item-02',
    title: 'Performance monitoring and reporting',
    desc: 'Review available monitoring data, flag abnormal output or outages and report generation, downtime and maintenance activity in the agreed format.',
    include: 'SCADA / inverter telemetry access · Historical PR · Outage thresholds',
    cta: 'Enquire about service',
    service: 'O&M & Asset Management',
    image: IMAGES.transmission,
  },
  {
    id: '03',
    anchor: 'item-03',
    title: 'Preventive maintenance',
    desc: 'Schedule inspections and maintenance for agreed electrical and mechanical equipment based on the plant configuration and service plan.',
    include: 'Plant configuration · Commissioning year · Inspection schedule',
    cta: 'Enquire about service',
    service: 'O&M & Asset Management',
    image: IMAGES.solarGeometry,
  },
  {
    id: '04',
    anchor: 'item-04',
    title: 'Corrective maintenance',
    desc: 'Investigate faults, document findings and coordinate rectification, spares or warranty escalation where covered by the contract.',
    include: 'Recent fault logs · Equipment makes · Spare inventory & warranty terms',
    cta: 'Enquire about service',
    service: 'O&M & Asset Management',
    image: IMAGES.horizon,
  },
  {
    id: '05',
    anchor: 'item-05',
    title: 'Module cleaning',
    desc: 'Define a cleaning schedule and method suited to module guidance, site access, soiling conditions and water availability.',
    include: 'Soiling profile · Water availability · Site access · Cleaning cycle',
    cta: 'Enquire about service',
    service: 'O&M & Asset Management',
    image: IMAGES.rooftop,
  },
  {
    id: '06',
    anchor: 'item-06',
    title: 'Plant assessment',
    desc: 'Review the condition and operating history of an existing plant to define the service requirement and prioritise interventions.',
    include: 'Generation records · As-built drawings · Current maintenance issues',
    cta: 'Enquire about service',
    service: 'O&M & Asset Management',
    image: IMAGES.heroUtility,
  },
];

const BESS_ITEMS = [
  {
    id: '01',
    anchor: 'item-01',
    title: 'Renewable energy integration.',
    desc: 'Store energy generated at one time for use or dispatch later.',
    include: 'Paired generation profile · Target MW / MWh · Dispatch window',
    cta: 'Discuss application',
    service: 'BESS',
    image: IMAGES.horizon,
  },
  {
    id: '02',
    anchor: 'item-02',
    title: 'Peak demand management.',
    desc: 'Discharge stored energy during periods of higher site demand where the operating profile and tariff support the use case.',
    include: 'Facility load curve · Peak tariff windows · Required discharge duration',
    cta: 'Discuss application',
    service: 'BESS',
    image: IMAGES.substation,
  },
  {
    id: '03',
    anchor: 'item-03',
    title: 'Grid-scale storage.',
    desc: 'Plan storage around the dispatch profile and technical requirements of a utility or developer project.',
    include: 'Interconnection voltage · Tender / design stage · Storage duration',
    cta: 'Discuss application',
    service: 'BESS',
    image: IMAGES.transmission,
  },
  {
    id: '04',
    anchor: 'item-04',
    title: 'Industrial power continuity.',
    desc: 'Evaluate selected backup or resilience applications against the site’s loads and electrical configuration.',
    include: 'Critical load rating · Existing electrical SLD · Backup duration',
    cta: 'Discuss application',
    service: 'BESS',
    image: IMAGES.solarGeometry,
  },
];

const EPC_SCOPE_ITEMS = [
  {
    id: '01',
    anchor: 'item-01',
    title: 'Site assessment',
    desc: 'Review the location, available area, electricity consumption and electrical infrastructure.',
    include: 'Site address · Usable roof or land area · Recent electricity bill',
    cta: 'Discuss project',
    service: 'Solar EPC',
    image: IMAGES.rooftop,
  },
  {
    id: '02',
    anchor: 'item-02',
    title: 'Engineering',
    desc: 'Develop the plant layout and electrical design, select equipment and define the installation approach.',
    include: 'Structural inputs · Shading analysis · Electrical interconnection point',
    cta: 'Discuss project',
    service: 'Solar EPC',
    image: IMAGES.solarGeometry,
  },
  {
    id: '03',
    anchor: 'item-03',
    title: 'Procurement',
    desc: 'Coordinate modules, inverters, mounting systems and the balance of system for the approved design.',
    include: 'Approved vendor list · Bill of quantities · Delivery timeline',
    cta: 'Discuss project',
    service: 'Solar EPC',
    image: IMAGES.heroUtility,
  },
  {
    id: '04',
    anchor: 'item-04',
    title: 'Construction',
    desc: 'Execute the agreed civil, mechanical and electrical installation.',
    include: 'Site access conditions · Safety protocols · Project schedule',
    cta: 'Discuss project',
    service: 'Solar EPC',
    image: IMAGES.horizon,
  },
  {
    id: '05',
    anchor: 'item-05',
    title: 'Commissioning and handover',
    desc: 'Complete agreed testing and commissioning activities and hand over operating documentation.',
    include: 'Grid synchronization · Commissioning tests · As-built documentation',
    cta: 'Discuss project',
    service: 'Solar EPC',
    image: IMAGES.substation,
  },
  {
    id: '06',
    anchor: 'item-06',
    title: 'Ongoing care',
    desc: 'Discuss monitoring, maintenance and cleaning as a follow-on service.',
    include: 'O&M scope · Preventive inspections · Performance reporting',
    cta: 'Discuss project',
    service: 'Solar EPC',
    image: IMAGES.transmission,
  },
];

const HOW_WE_WORK = [
  {
    id: '01',
    title: 'Understand the requirement.',
    desc: 'We start with the site, the application, the intended outcome and the delivery schedule.',
  },
  {
    id: '02',
    title: 'Define the scope.',
    desc: 'We set out the equipment or services needed, the responsibilities of each party and the milestones for delivery.',
  },
  {
    id: '03',
    title: 'Deliver the agreed work.',
    desc: 'We coordinate the supply, execution or ongoing service activities covered by the engagement.',
  },
];

const REQUIREMENT_OPTIONS = [
  { id: '01', value: 'Solar Distribution', label: 'Solar Distribution' },
  { id: '02', value: 'O&M & Asset Management', label: 'O&M & Asset Management' },
  { id: '03', value: 'BESS', label: 'BESS' },
  { id: '04', value: 'Solar EPC', label: 'Solar EPC' },
  { id: '05', value: 'Power Trading', label: 'Power Trading' },
  { id: '06', value: 'General enquiry', label: 'General enquiry' },
];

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
  telemetry,
  scrollCue,
  scopeOverview,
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
                  <span className="spc-spatial-eyebrow-rule" />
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
                <div className="spc-spatial-scope-title">Scope Overview</div>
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

      {telemetry && (
        <div className="spc-spatial-telemetry-bar">
          <div className="spc-swiss-container spc-spatial-telemetry-grid">
            {telemetry.map((m, idx) => (
              <div key={idx} className="spc-spatial-telemetry-cell">
                <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                  {m.label}
                </div>
                <div className="spc-spatial-telemetry-val">
                  {typeof m.numeric === 'number' ? (
                    <AnimatedMetric value={m.numeric} suffix={m.suffix || ''} padZero={m.padZero} />
                  ) : (
                    m.value
                  )}
                </div>
              </div>
            ))}
            {scrollCue && (
              <div className="spc-spatial-telemetry-cell is-cue">
                <span className="spc-telemetry">{scrollCue} ↓</span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

// ============================================================================
// PINNED 100VH SPATIAL SCROLLYTELLING STAGE
// ============================================================================
const PinnedSolutionsStage = ({ eyebrow, navigate }) => {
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
        // Outgoing slide recedes backward in depth
        tl.to(
          slides[i - 1],
          { yPercent: -14, scale: 0.94, duration: 1, ease: 'none' },
          at
        );
        if (dims[i - 1]) {
          tl.to(dims[i - 1], { opacity: 0.65, duration: 1, ease: 'none' }, at);
        }
        // Incoming slide rises seamlessly from below
        tl.to(slides[i], { yPercent: 0, duration: 1, ease: 'none' }, at);
        // Counter-parallax image inside the incoming slide
        if (imgs[i]) {
          tl.to(imgs[i], { yPercent: 0, scale: 1.04, duration: 1, ease: 'none' }, at);
        }
        // Staggered copy velocity lag
        if (copies[i]) {
          tl.to(
            copies[i],
            { y: 0, opacity: 1, duration: 0.72, ease: 'power2.out' },
            at + 0.22
          );
        }
        // Floating monumental numeral drift
        if (marks[i]) {
          tl.to(marks[i], { yPercent: -10, duration: 1, ease: 'none' }, at);
        }
      }
    });

    // Mobile bespoke touch-friendly chapter reveals & gentle parallax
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
  }, []);

  return (
    <section id="solutions" className="spc-pinned-solutions">
      <div ref={trackRef} className="spc-pinned-track">
        <div className="spc-pinned-viewport">
          {DIVISIONS.map((div, idx) => (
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
                {DIVISIONS.map((d) => (
                  <span key={d.id} className="spc-pinned-counter-digit">
                    {d.id}
                  </span>
                ))}
              </span>
            </span>
            <span className="spc-pinned-counter-total">/ 0{DIVISIONS.length}</span>
          </div>

          <div className="spc-pinned-progress-track" aria-hidden="true">
            <div ref={barRef} className="spc-pinned-progress-bar" />
          </div>
        </div>
      </div>

      {/* Mobile Stacked Visual Chapters */}
      <div className="spc-pinned-mobile">
        <div className="spc-spatial-eyebrow-row">
          <span className="spc-telemetry" style={{ color: BRAND.accent }}>
            {eyebrow}
          </span>
        </div>
        {DIVISIONS.map((div) => (
          <div key={div.id} className="spc-pinned-mobile-item">
            <div className="spc-pinned-mobile-img-wrap">
              <SafeImage src={div.image} alt={div.title} className="spc-pinned-mobile-img" />
            </div>
            <div className="spc-mobile-stagger spc-telemetry" style={{ color: BRAND.accent }}>
              {div.id} / 0{DIVISIONS.length}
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
// SCROLL-SCRUBBED KINETIC ARCHITECTURE BAND
// ============================================================================
const KineticArchitectureBand = () => {
  const lineA =
    'SOLAR DISTRIBUTION  ·  O&M & ASSET MANAGEMENT  ·  BATTERY ENERGY STORAGE  ·  SOLAR EPC  ·  POWER TRADING  ·  ';
  const lineB =
    'ENGINEERED ENERGY  ·  TURNKEY DELIVERY  ·  GRID-SCALE STORAGE  ·  ASSET LIFECYCLE  ·  ';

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
const LifecycleStage = ({ heading, sub, navigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const prevIdxRef = useRef(0);
  const slideRefs = useRef([]);
  const imgRefs = useRef([]);
  const captionRef = useRef(null);
  const isHoveringRef = useRef(false);
  const stageRef = useRef(null);

  const selectStage = useCallback((nextIdx) => {
    setActiveIdx((curr) => {
      if (curr === nextIdx) return curr;
      prevIdxRef.current = curr;
      return nextIdx;
    });
  }, []);

  // Animate layered directional curtain wipe whenever activeIdx changes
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
            clipPath:
              direction === 1 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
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

  return (
    <section ref={stageRef} className="spc-lifecycle-stage">
      <div className="spc-swiss-container">
        <div className="spc-scroll-reveal spc-lifecycle-head">
          <div className="spc-spatial-eyebrow-row">
            <span className="spc-telemetry" style={{ color: BRAND.accent }}>
              Lifecycle Scope
            </span>
          </div>
          <h2 className="spc-section-h2">{heading}</h2>
          <p className="spc-lifecycle-sub">{sub}</p>
        </div>

        <div className="spc-swiss-grid spc-lifecycle-split">
          <div
            className="spc-col-1-6 spc-lifecycle-rows"
            onMouseEnter={() => {
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveringRef.current = false;
            }}
          >
            {LIFECYCLE_ITEMS.map((item, idx) => {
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
                    <span className="spc-lifecycle-row-status">
                      {isActive ? '●' : ''}
                    </span>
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
            <div className="spc-lifecycle-viewport" data-cursor="VIEW">
              {LIFECYCLE_ITEMS.map((item, idx) => (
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
                    STAGE {LIFECYCLE_ITEMS[activeIdx].id} / 03
                  </span>
                  <span className="spc-lifecycle-caption-title">
                    {LIFECYCLE_ITEMS[activeIdx].title}
                  </span>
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
// ASYMMETRIC VISUAL & SPEC SHOWCASE (SUBPAGE LEDGER)
// ============================================================================
// InteractiveLedger is code-split via React.lazy -> src/components/SubpageLedger.jsx

// ============================================================================
// URL ROUTING HELPERS (Syncs with / and /hi/* routes)
// ============================================================================
const VALID_PAGES = [
  'home',
  'about',
  'solar-distribution',
  'solar-asset-management',
  'battery-energy-storage',
  'solar-epc',
  'contact',
  'privacy',
];

const PAGE_TITLES = {
  home: 'Supergiant Power Corporation | Solar Distribution, O&M, BESS & EPC',
  about: 'About Supergiant Power Corporation',
  'solar-distribution': 'Solar Distribution | Supergiant Power Corporation',
  'solar-asset-management': 'O&M & Asset Management | Supergiant Power Corporation',
  'battery-energy-storage': 'Battery Energy Storage (BESS) | Supergiant Power Corporation',
  'solar-epc': 'Solar EPC & Turnkey | Supergiant Power Corporation',
  contact: 'Contact | Supergiant Power Corporation',
  privacy: 'Privacy Policy | Supergiant Power Corporation',
};

const PAGE_DESCRIPTIONS = {
  home: 'Explore solar equipment distribution, O&M and asset management, battery energy storage and turnkey solar EPC from Supergiant Power Corporation.',
  about: 'Meet the energy business within Supergiant Group, working across solar equipment distribution, O&M and asset management, battery storage and solar EPC.',
  'solar-distribution': 'Request a quote for solar modules, inverters, mounting structures or rooftop kits for your installation or procurement package.',
  'solar-asset-management': 'Enquire about solar plant monitoring, preventive maintenance, module cleaning, fault response and performance reporting.',
  'battery-energy-storage': 'Discuss battery storage requirements for renewable integration, industrial facilities and grid-scale projects.',
  'solar-epc': 'Discuss commercial rooftop or ground-mounted solar, from assessment and engineering through installation and commissioning.',
  contact: 'Contact SPC for equipment supply, plant O&M, battery storage, solar EPC or power trading.',
  privacy: 'Read the privacy policy for Supergiant Power Corporation Private Limited.',
};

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

  const [formData, setFormData] = useState({
    requirement: 'Solar Distribution',
    fullName: '',
    company: '',
    email: '',
    mobile: '',
    location: '',
    details: '',
    fileName: '',
  });
  const [formError, setFormError] = useState('');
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

  const t = I18N[lang];

  // Sync document language, title, meta description, and URL history
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[activePage] || PAGE_TITLES.home;
    const desc = PAGE_DESCRIPTIONS[activePage] || PAGE_DESCRIPTIONS.home;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', desc);
    const nextPath = buildPath(activePage, lang);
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

  // 1. Snappy Architectural Preloader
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

    tl.to(preloaderBarRef.current, {
      scaleX: 1,
      duration: 0.7,
      ease: 'power3.inOut',
    })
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

  // 2. Sync Lenis to gsap.ticker + Progress Bar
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
        if (label) label.textContent = target.getAttribute('data-cursor') || 'VIEW';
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

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Minimalist Desktop Brand Pointer Dot + Expanding Ring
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
        if (label) label.textContent = target.getAttribute('data-cursor') || 'VIEW';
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

  // 3. Page-Level ScrollTrigger Reveals & Parallax
  useEffect(() => {
    const root = pageContainerRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const eyebrowRules = root.querySelectorAll('.spc-spatial-eyebrow-rule');
      eyebrowRules.forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: rule, start: 'top 92%', once: true },
          }
        );
      });

      const reveals = root.querySelectorAll('.spc-scroll-reveal');
      reveals.forEach((el) => {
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

      const plateWraps = root.querySelectorAll('.spc-depth-plate-wrap');
      plateWraps.forEach((wrap) => {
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

      // Staggered editorial entrances & drifting watermarks on all subpage ledgers
      const ledgerItems = root.querySelectorAll('.spc-subpage-ledger-item');
      ledgerItems.forEach((item) => {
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

      // Smooth fade-slide on subpage hero scope panel
      const scopeBox = root.querySelector('.spc-spatial-scope-box');
      if (scopeBox) {
        gsap.fromTo(
          scopeBox,
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', delay: 0.2 }
        );
      }

      // Smooth main page entrance transition on every route switch
      gsap.fromTo(
        root,
        { opacity: 0.55 },
        { opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'opacity' }
      );
    }, pageContainerRef);

    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [activePage, lang]);

  // 4. Navigation
  const navigate = useCallback(
    (targetPage, options = {}) => {
      setSolutionsOpen(false);
      setMobileMenuOpen(false);

      if (options.service) {
        setFormData((prev) => ({
          ...prev,
          requirement: options.service,
          details:
            options.category && !prev.details
              ? `Enquiry regarding: ${options.category}\n`
              : prev.details,
        }));
        setIsSent(false);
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

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() && !formData.mobile.trim()) {
      setFormError('Please provide at least one contact method (Email or Mobile).');
      return;
    }
    if (!formData.details.trim()) {
      setFormError('Please tell us about your requirement.');
      return;
    }
    setFormError('');
    setIsSent(true);
  };

  const isSolutionPage = [
    'solar-distribution',
    'solar-asset-management',
    'battery-energy-storage',
    'solar-epc',
  ].includes(activePage);

  return (
    <div className="spc-app-shell">
      {/* Desktop Minimalist Brand Pointer */}
      <div ref={cursorDotRef} className="spc-cursor-dot" aria-hidden="true" />
      <div ref={cursorRingRef} className="spc-cursor-ring" aria-hidden="true">
        <span ref={cursorLabelRef} className="spc-cursor-label">VIEW</span>
      </div>

      {/* Preloader Curtain */}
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

      {/* Fixed Architectural Header */}
      <header className="spc-header">
        <div className="spc-swiss-container spc-header-inner">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="spc-brand-btn"
            aria-label="Supergiant Power Corporation Home"
          >
            <BrandLogo />
          </button>

          <nav className="spc-nav-desktop">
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

            <div className="spc-lang-switch">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`spc-lang-btn ${lang === 'en' ? 'active' : ''}`}
              >
                EN
              </button>
              <span className="spc-lang-sep">|</span>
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
            >
              {lang === 'en' ? 'हिन्दी' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="spc-mobile-menu-btn"
            >
              {mobileMenuOpen ? 'Close' : 'Menu'}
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

      {/* PAGE CONTENT */}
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
              navigate={navigate}
              lenisRef={lenisRef}
            />

            <KineticArchitectureBand />

            <LifecycleStage
              heading={t.home.lifecycleHeading}
              sub={t.home.lifecycleSub}
              navigate={navigate}
            />

            {/* Power Trading */}
            <section id="power-trading" className="spc-trading-section">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-4 spc-sticky-col spc-scroll-reveal">
                  <div className="spc-spatial-eyebrow-row">
                    <span className="spc-spatial-eyebrow-rule" />
                    <span className="spc-telemetry" style={{ color: BRAND.accent }}>
                      Market Desk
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
                  <div className="spc-depth-plate-wrap" data-cursor="VIEW">
                    <div className="spc-depth-plate-inner">
                      <SafeImage
                        src={IMAGES.transmission}
                        alt="High-voltage power transmission grid"
                        className="spc-trading-img"
                      />
                    </div>
                  </div>
                  <div className="spc-trading-metrics">
                    {[
                      { k: '01', label: 'Quantum', val: 'MW / MWh Profile' },
                      { k: '02', label: 'Mechanism', val: 'Exchange & Bilateral' },
                      { k: '03', label: 'Horizon', val: 'Short to Long-Term' },
                    ].map((row) => (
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

            {/* Bottom Enquiry Band */}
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
              eyebrow="Solutions / Solar Distribution"
              titleLines={['Solar equipment', 'and rooftop kits']}
              subcopy="SPC supplies solar equipment to installers, dealers, EPC contractors and project buyers. Request a quote for individual equipment categories or share a bill of quantities for a project supply package."
              scopeOverview={DISTRIBUTION_ITEMS}
              onScopeClick={handleScopeJump}
              lang={lang}
            />
            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={DISTRIBUTION_ITEMS}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
              />
            </Suspense>
            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-closing-flex spc-scroll-reveal">
                <div>
                  <h2 className="spc-closing-h2">Tell us what you need</h2>
                  <p className="spc-closing-copy">
                    Send your preferred brands or models, quantities, delivery location and required date. If you are working from a design or tender specification, include the bill of quantities so we can quote against it.
                  </p>
                </div>
                <div className="spc-closing-actions">
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'Solar Distribution' })}
                    variant="dark"
                    arrow="→"
                  >
                    Request a supply quote
                  </ArchitecturalButton>
                  <button
                    type="button"
                    onClick={() => navigate('solar-epc')}
                    className="spc-cross-link"
                  >
                    Need a complete installation? Explore Solar EPC →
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
              eyebrow="Solutions / O&M & Asset Management"
              titleLines={['Solar O&M and', 'asset management']}
              subcopy="SPC supports operating solar assets through performance monitoring, reporting, scheduled maintenance, module cleaning and fault response. We scope the work around the plant’s capacity, equipment, access conditions and operating history."
              scopeOverview={ASSET_ITEMS}
              onScopeClick={handleScopeJump}
              lang={lang}
            />
            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={ASSET_ITEMS}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
              />
            </Suspense>
            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-closing-flex spc-scroll-reveal">
                <div>
                  <h2 className="spc-closing-h2">Need support for an operating plant?</h2>
                  <p className="spc-closing-copy">
                    Share the location, installed capacity, commissioning year and the main issue or service requirement. Generation records, recent fault logs and equipment details help us define the service scope.
                  </p>
                </div>
                <div className="spc-closing-actions">
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'O&M & Asset Management' })}
                    variant="dark"
                    arrow="→"
                  >
                    Request an O&M proposal
                  </ArchitecturalButton>
                  <button
                    type="button"
                    onClick={() => navigate('solar-epc')}
                    className="spc-cross-link"
                  >
                    Explore Solar EPC →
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
              eyebrow="Solutions / Battery Energy Storage"
              titleLines={['Battery Energy', 'Storage Systems']}
              subcopy="Supergiant Power Corporation works with developers, industrial customers and project partners on battery energy storage system (BESS) requirements. We help define the project around its intended use, power rating, storage duration and site conditions."
              scopeOverview={BESS_ITEMS}
              onScopeClick={handleScopeJump}
              lang={lang}
            />
            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={BESS_ITEMS}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
              />
            </Suspense>
            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-6 spc-scroll-reveal">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    Technical Scope
                  </div>
                  <h2 className="spc-closing-h2">What we can discuss</h2>
                  <p className="spc-closing-copy">
                    Project scoping, battery system configuration, power conversion and controls, system integration, equipment supply and execution support can be discussed based on the project. The proposal should define technical interfaces, site responsibilities, testing and the exact scope of supply.
                  </p>
                </div>
                <div className="spc-col-7-12 spc-scroll-reveal">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    Project Initiation
                  </div>
                  <h2 className="spc-closing-h2">Planning a storage project?</h2>
                  <p className="spc-closing-copy">
                    Share the site location, intended application, target power in MW and storage capacity in MWh, or the required discharge duration if known. Tell us whether the project is at concept, tender, design or procurement stage.
                  </p>
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'BESS' })}
                    variant="dark"
                    arrow="→"
                  >
                    Discuss a BESS project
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
              eyebrow="Solutions / Solar EPC & Turnkey"
              titleLines={['Solar EPC and', 'turnkey projects']}
              subcopy="SPC provides engineering, procurement and construction for commercial and industrial rooftop and ground-mounted solar projects. We shape the project around the site, the customer’s electricity use and the agreed delivery scope."
              scopeOverview={EPC_SCOPE_ITEMS}
              onScopeClick={handleScopeJump}
              lang={lang}
            />
            <Suspense fallback={<div className="spc-swiss-container spc-ledger-fallback" />}>
              <LazySubpageLedger
                items={EPC_SCOPE_ITEMS}
                navigate={navigate}
                ButtonComponent={ArchitecturalButton}
              />
            </Suspense>
            <section className="spc-closing-section">
              <div className="spc-swiss-container spc-closing-flex spc-scroll-reveal">
                <div>
                  <h2 className="spc-closing-h2">Planning a solar project?</h2>
                  <p className="spc-closing-copy">
                    Share your site location, facility type, available roof or land area and a recent electricity bill if available. If the project is already designed, send the target capacity or bill of quantities instead.
                  </p>
                </div>
                <div className="spc-closing-actions">
                  <ArchitecturalButton
                    onClick={() => navigate('contact', { service: 'Solar EPC' })}
                    variant="dark"
                    arrow="→"
                  >
                    Discuss a solar project
                  </ArchitecturalButton>
                  <button
                    type="button"
                    onClick={() => navigate('solar-distribution')}
                    className="spc-cross-link"
                  >
                    Source rooftop kits and components →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('solar-asset-management')}
                    className="spc-cross-link"
                  >
                    Explore solar asset services →
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'about' && (
          <>
            <SpatialHero
              image={IMAGES.horizon}
              eyebrow="About SPC"
              titleLines={['About Supergiant', 'Power Corporation']}
              subcopy="Supergiant Power Corporation Private Limited is the energy business within Supergiant Group. Our work covers solar equipment distribution, operations and maintenance of solar assets, battery energy storage and turnkey solar project delivery."
              lang={lang}
            />
            <section className="spc-about-section">
              <div className="spc-swiss-container spc-swiss-grid">
                <div className="spc-col-1-5 spc-sticky-col spc-scroll-reveal">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    Who we work with
                  </div>
                  <p className="spc-about-lead">
                    We work with commercial and industrial customers, developers, EPC contractors, installers and asset owners. A customer may engage us to deliver a complete solar project, source equipment for their own installation or take on agreed operating and maintenance responsibilities for an existing plant.
                  </p>
                  <ArchitecturalButton onClick={() => navigate('contact')} variant="dark" arrow="→">
                    Contact SPC
                  </ArchitecturalButton>
                </div>

                <div className="spc-col-7-12">
                  <div className="spc-telemetry" style={{ color: BRAND.accent }}>
                    How we work
                  </div>
                  <div className="spc-about-steps">
                    {HOW_WE_WORK.map((step) => (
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
                        Confirmed
                      </div>
                      <h2>{t.contact.sentTitle}</h2>
                      <p>{t.contact.sentBody}</p>
                      <ArchitecturalButton
                        onClick={() => {
                          setIsSent(false);
                          setFormData({
                            requirement: 'Solar Distribution',
                            fullName: '',
                            company: '',
                            email: '',
                            mobile: '',
                            location: '',
                            details: '',
                            fileName: '',
                          });
                        }}
                        variant="dark"
                        arrow="→"
                      >
                        {t.contact.sendAnother}
                      </ArchitecturalButton>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="spc-contact-form" noValidate>
                      <div>
                        <label className="spc-form-label">{t.contact.reqLabel}</label>
                        <div className="spc-contact-req-grid">
                          {REQUIREMENT_OPTIONS.map((opt) => {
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

                      <div className="spc-form-row-2">
                        <div>
                          <label className="spc-form-label">{t.contact.nameLabel}</label>
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) =>
                              setFormData((p) => ({ ...p, fullName: e.target.value }))
                            }
                            className="spc-form-input"
                          />
                        </div>
                        <div>
                          <label className="spc-form-label">{t.contact.companyLabel}</label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) =>
                              setFormData((p) => ({ ...p, company: e.target.value }))
                            }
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
                              onChange={(e) =>
                                setFormData((p) => ({ ...p, email: e.target.value }))
                              }
                              className="spc-form-input"
                            />
                          </div>
                          <div>
                            <label className="spc-form-label">{t.contact.mobileLabel}</label>
                            <input
                              type="tel"
                              value={formData.mobile}
                              onChange={(e) =>
                                setFormData((p) => ({ ...p, mobile: e.target.value }))
                              }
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
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, location: e.target.value }))
                          }
                          className="spc-form-input"
                        />
                      </div>

                      <div>
                        <label className="spc-form-label">{t.contact.detailsLabel}</label>
                        <textarea
                          rows={5}
                          placeholder={t.contact.detailsPlaceholder}
                          value={formData.details}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, details: e.target.value }))
                          }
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
                            onChange={(e) => {
                              const file = e.target.files && e.target.files[0];
                              setFormData((p) => ({ ...p, fileName: file ? file.name : '' }));
                            }}
                          />
                          {formData.fileName
                            ? `Selected: ${formData.fileName}`
                            : t.contact.attachmentHint}
                        </label>
                      </div>

                      {formError && <div className="spc-form-error">{formError}</div>}

                      <div className="spc-form-actions">
                        <ArchitecturalButton type="submit" variant="dark" arrow="→">
                          {t.contact.submit}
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
              eyebrow="Legal / Privacy Policy"
              titleLines={['Privacy Policy']}
              subcopy="How Supergiant Power Corporation Private Limited collects, uses and protects enquiry and project information."
              lang={lang}
            />
            <section className="spc-privacy-section">
              <div className="spc-swiss-container spc-privacy-inner">
                <div className="spc-privacy-block">
                  <h2>1. Information We Collect</h2>
                  <p>
                    When you submit an enquiry through our website, we collect the contact details, organisation name, site or delivery location, requirement notes and any supporting documents (such as BOQs, layouts or electricity bills) you choose to share.
                  </p>
                </div>
                <div className="spc-privacy-block">
                  <h2>2. How We Use Information</h2>
                  <p>
                    Submitted details are routed internally to the relevant supply, O&M, battery energy storage, power trading or EPC desk solely to evaluate your project scope, prepare quotations or respond to your request.
                  </p>
                </div>
                <div className="spc-privacy-block">
                  <h2>3. Data Retention & Contact</h2>
                  <p>
                    We retain enquiry records only as long as required for project correspondence and applicable compliance obligations. To request access or deletion of your enquiry records, please contact Supergiant Power Corporation via our Contact page.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* ARCHITECTURAL FOOTER */}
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
              {[
                { key: 'solar-distribution', label: 'Solar Distribution' },
                { key: 'solar-asset-management', label: 'O&M & Asset Management' },
                { key: 'battery-energy-storage', label: 'Battery Energy Storage' },
                { key: 'solar-epc', label: 'Solar EPC & Turnkey' },
                { key: 'about', label: t.nav.about },
                { key: 'contact', label: t.nav.contact },
                { key: 'privacy', label: t.nav.privacy },
              ].map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => navigate(link.key)}
                    className={`spc-footer-link-btn ${activePage === link.key ? 'active' : ''}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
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
