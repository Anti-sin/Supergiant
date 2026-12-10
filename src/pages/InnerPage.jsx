import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const REQUIREMENT_PROMPTS = {
  'Solar Distribution': {
    en: 'Share the product category, preferred models, quantities and delivery date.',
    hi: 'उत्पाद श्रेणी, पसंदीदा मॉडल, मात्रा और डिलीवरी की तारीख साझा करें।'
  },
  'O&M & Asset Management': {
    en: 'Share the plant capacity, age and services required.',
    hi: 'प्लांट की क्षमता, आयु और आवश्यक सेवाएँ साझा करें।'
  },
  BESS: {
    en: 'Share the use case, target MW and MWh or duration, and project stage.',
    hi: 'उपयोग का उद्देश्य, लक्ष्य MW और MWh या अवधि, और प्रोजेक्ट का चरण साझा करें।'
  },
  'Solar EPC': {
    en: 'Share the site type, available area, estimated system capacity or recent consumption.',
    hi: 'साइट का प्रकार, उपलब्ध क्षेत्र, अनुमानित सिस्टम क्षमता या हाल की बिजली खपत साझा करें।'
  },
  'Power Trading': {
    en: 'Share the quantum in MW, delivery dates, delivery region and whether you are buying or selling.',
    hi: 'MW में क्वांटम, डिलीवरी की तारीखें, डिलीवरी क्षेत्र और आप खरीद रहे हैं या बेच रहे हैं, यह साझा करें।'
  },
  'General enquiry': {
    en: 'Briefly describe what you would like to discuss.',
    hi: 'संक्षेप में बताएँ कि आप किस विषय पर चर्चा करना चाहते हैं।'
  }
};

export default function InnerPage({
  pageKey,
  lang,
  formData,
  setFormData,
  isSent,
  setIsSent,
  imageSrc = null,
  imageCaption = null,
  rooftopImageSrc = null,
  groundImageSrc = null
}) {
  const isHi = lang === 'hi';
  const prefix = isHi ? '/hi' : '';
  const [searchParams] = useSearchParams();
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (pageKey === 'contact' && setFormData) {
      const svc = searchParams.get('service');
      const cat = searchParams.get('category');
      if (svc && REQUIREMENT_PROMPTS[svc]) {
        setFormData((prev) => ({
          ...prev,
          interest: svc,
          category: cat || ''
        }));
      }
    }
  }, [pageKey, searchParams, setFormData, isHi]);

  if (pageKey === 'about') {
    const steps = isHi
      ? [
          {
            num: '01',
            title: 'आवश्यकता को समझना।',
            desc: 'हम साइट, अनुप्रयोग, अपेक्षित परिणाम और डिलीवरी शेड्यूल से शुरुआत करते हैं।'
          },
          {
            num: '02',
            title: 'कार्य का दायरा तय करना।',
            desc: 'हम आवश्यक उपकरण या सेवाएँ, प्रत्येक पक्ष की जिम्मेदारियाँ और डिलीवरी के मील के पत्थर निर्धारित करते हैं।'
          },
          {
            num: '03',
            title: 'तय कार्य की डिलीवरी।',
            desc: 'हम अनुबंध के अंतर्गत आने वाली आपूर्ति, निष्पादन या निरंतर सेवा गतिविधियों का समन्वय करते हैं।'
          }
        ]
      : [
          {
            num: '01',
            title: 'Understand the requirement.',
            desc: 'We start with the site, the application, the intended outcome and the delivery schedule.'
          },
          {
            num: '02',
            title: 'Define the scope.',
            desc: 'We set out the equipment or services needed, the responsibilities of each party and the milestones for delivery.'
          },
          {
            num: '03',
            title: 'Deliver the agreed work.',
            desc: 'We coordinate the supply, execution or ongoing service activities covered by the engagement.'
          }
        ];

    return (
      <main className="spc-page">
        <div className="spc-container">
          <div className={imageSrc ? 'spc-about-intro-grid' : ''}>
            <div className="spc-page-header" style={{ marginBottom: 0 }}>
              <p className="spc-page-eyebrow">{isHi ? 'हमारे बारे में' : 'About SPC'}</p>
              <h1>
                {isHi
                  ? 'Supergiant Power Corporation के बारे में'
                  : 'About Supergiant Power Corporation'}
              </h1>
              <p>
                {isHi
                  ? 'Supergiant Power Corporation Private Limited, Supergiant Group के भीतर ऊर्जा व्यवसाय है। हमारा कार्य सौर उपकरण वितरण, सोलर एसेट्स का संचालन और रखरखाव, बैटरी ऊर्जा भंडारण और टर्नकी सोलर प्रोजेक्ट डिलीवरी को कवर करता है।'
                  : 'Supergiant Power Corporation Private Limited is the energy business within Supergiant Group. Our work covers solar equipment distribution, operations and maintenance of solar assets, battery energy storage and turnkey solar project delivery.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                {isHi
                  ? 'हम वाणिज्यिक और औद्योगिक ग्राहकों, डेवलपर्स, EPC ठेकेदारों, इंस्टॉलर्स और एसेट मालिकों के साथ काम करते हैं। ग्राहक हमसे पूर्ण सोलर प्रोजेक्ट डिलीवर करने, अपने इंस्टॉलेशन के लिए उपकरण लेने या मौजूदा प्लांट के संचालन और रखरखाव के लिए जुड़ सकते हैं।'
                  : 'We work with commercial and industrial customers, developers, EPC contractors, installers and asset owners. A customer may engage us to deliver a complete solar project, source equipment for their own installation or take on agreed operating and maintenance responsibilities for an existing plant.'}
              </p>
            </div>

            {imageSrc && (
              <div className="spc-about-visual">
                <div className="spc-about-img-frame">
                  <img
                    src={imageSrc}
                    loading="lazy"
                    decoding="async"
                    alt={imageCaption || 'Supergiant Power Corporation'}
                  />
                </div>
                {imageCaption && <p className="spc-about-caption">{imageCaption}</p>}
              </div>
            )}
          </div>

          <section className="spc-about-how">
            <h2>{isHi ? 'हम कैसे काम करते हैं' : 'How we work'}</h2>
            <div className="spc-about-steps-wrap">
              <div className="spc-about-steps-line" aria-hidden="true" />
              <div className="spc-about-steps-grid">
                {steps.map((step) => (
                  <div key={step.num} className="spc-about-step">
                    <div className="spc-about-step-badge">{step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '40px' }}>
              <Link to={`${prefix}/contact`} className="spc-cta-btn">
                {isHi ? 'SPC से संपर्क करें' : 'Contact SPC'}
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  const renderSubPageHero = (crumbLabel, title, intro, indexItems) => (
    <>
      <nav className="spc-sub-breadcrumb" aria-label="Breadcrumb">
        <Link to={`${prefix || '/'}#solutions`}>{isHi ? 'समाधान' : 'Solutions'}</Link>
        <span aria-hidden="true">/</span>
        <span>{crumbLabel}</span>
      </nav>
      <div className="spc-sub-hero">
        <div className="spc-sub-hero-left">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <aside className="spc-scope-index" aria-label={isHi ? 'दायरा अनुक्रमणिका' : 'Scope overview'}>
          <div className="spc-scope-index-title">
            {isHi ? 'दायरा अनुक्रमणिका' : 'Scope overview'}
          </div>
          <ul className="spc-scope-index-list">
            {indexItems.map((item) => (
              <li key={item.num}>
                <a href={`#item-${item.num}`}>
                  <span className="spc-scope-index-num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );

  if (pageKey === 'solar-distribution') {
    const categories = isHi
      ? [
          {
            num: '01',
            title: 'सोलर पैनल',
            copy: 'अपने इंस्टॉलेशन या प्रोक्योरमेंट पैकेज के लिए आवश्यक मॉड्यूल प्रकार, रेटिंग और मात्रा निर्दिष्ट करें।',
            noteLabel: 'शामिल करें:',
            noteBody: 'वॉट क्षमता, मात्रा या कुल DC क्षमता, पसंदीदा मेक, डिलीवरी स्थान।',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Solar%20panels`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="22" height="16" rx="1.5" />
                <line x1="3" y1="9.3" x2="25" y2="9.3" />
                <line x1="3" y1="14.6" x2="25" y2="14.6" />
                <line x1="10.3" y1="4" x2="10.3" y2="20" />
                <line x1="17.6" y1="4" x2="17.6" y2="20" />
                <line x1="8" y1="24" x2="20" y2="24" />
              </svg>
            )
          },
          {
            num: '02',
            title: 'सोलर इनवर्टर',
            copy: 'प्रोजेक्ट की AC क्षमता, इलेक्ट्रिकल कॉन्फ़िगरेशन और इंस्टॉलेशन आवश्यकताओं के आधार पर इनवर्टर प्राप्त करें।',
            noteLabel: 'शामिल करें:',
            noteBody: 'आवश्यक AC रेटिंग, इनवर्टर प्रकार (यदि ज्ञात हो), मात्रा और प्रोजेक्ट स्थान।',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Solar%20inverters`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="4" width="18" height="20" rx="1.5" />
                <line x1="9" y1="9" x2="19" y2="9" />
                <path d="M9 17c1.5-2.5 3-2.5 4.5 0s3 2.5 4.5 0" />
              </svg>
            )
          },
          {
            num: '03',
            title: 'माउंटिंग स्ट्रक्चर',
            copy: 'प्रोजेक्ट लेआउट और साइट की स्थितियों के आधार पर रूफटॉप या ग्राउंड-माउंटेड सिस्टम के लिए माउंटिंग स्ट्रक्चर का अनुरोध करें।',
            noteLabel: 'शामिल करें:',
            noteBody: 'छत या जमीन का प्रकार, मॉड्यूल लेआउट, ड्रॉइंग और डिलीवरी स्थान।',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Mounting%20structures`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="18" x2="24" y2="10" />
                <line x1="8" y1="16.5" x2="8" y2="24" />
                <line x1="20" y1="11.5" x2="20" y2="24" />
                <line x1="8" y1="20" x2="20" y2="15" />
                <line x1="4" y1="24" x2="24" y2="24" />
              </svg>
            )
          },
          {
            num: '04',
            title: 'सोलर रूफटॉप किट',
            copy: 'अपनी रूफटॉप क्षमता और छत के प्रकार के अनुसार तैयार पैकेज का अनुरोध करें। कोट की गई किट में मॉड्यूल, इनवर्टर, स्ट्रक्चर और तय इंस्टॉलेशन एक्सेसरीज़ शामिल हो सकती हैं।',
            noteLabel: 'शामिल करें:',
            noteBody: 'लक्ष्य kW, छत का प्रकार, डिलीवरी शहर और आवश्यक घटक।',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Solar%20rooftop%20kits`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 13l10-7 10 7" />
                <rect x="7" y="13" width="14" height="11" rx="1" />
                <line x1="14" y1="13" x2="14" y2="24" />
                <line x1="7" y1="18.5" x2="21" y2="18.5" />
              </svg>
            )
          }
        ]
      : [
          {
            num: '01',
            title: 'Solar panels',
            copy: 'Specify the module type, rating and quantities needed for your installation or procurement package.',
            noteLabel: 'Include:',
            noteBody: 'Wattage, quantity or total DC capacity, preferred make, delivery location.',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Solar%20panels`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="22" height="16" rx="1.5" />
                <line x1="3" y1="9.3" x2="25" y2="9.3" />
                <line x1="3" y1="14.6" x2="25" y2="14.6" />
                <line x1="10.3" y1="4" x2="10.3" y2="20" />
                <line x1="17.6" y1="4" x2="17.6" y2="20" />
                <line x1="8" y1="24" x2="20" y2="24" />
              </svg>
            )
          },
          {
            num: '02',
            title: 'Solar inverters',
            copy: 'Source inverters based on the project’s AC capacity, electrical configuration and installation requirements.',
            noteLabel: 'Include:',
            noteBody: 'Required AC rating, inverter type if known, quantity and project location.',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Solar%20inverters`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="4" width="18" height="20" rx="1.5" />
                <line x1="9" y1="9" x2="19" y2="9" />
                <path d="M9 17c1.5-2.5 3-2.5 4.5 0s3 2.5 4.5 0" />
              </svg>
            )
          },
          {
            num: '03',
            title: 'Mounting structures',
            copy: 'Request mounting structures for rooftop or ground-mounted systems based on the project layout and site conditions.',
            noteLabel: 'Include:',
            noteBody: 'Roof or ground type, module layout, drawings and delivery location.',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Mounting%20structures`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="18" x2="24" y2="10" />
                <line x1="8" y1="16.5" x2="8" y2="24" />
                <line x1="20" y1="11.5" x2="20" y2="24" />
                <line x1="8" y1="20" x2="20" y2="15" />
                <line x1="4" y1="24" x2="24" y2="24" />
              </svg>
            )
          },
          {
            num: '04',
            title: 'Solar rooftop kits',
            copy: 'Request a package built around your rooftop capacity and roof type. The quoted kit can include modules, inverter, structure and agreed installation accessories.',
            noteLabel: 'Include:',
            noteBody: 'Target kW, roof type, delivery city and required inclusions.',
            to: `${prefix}/contact?service=Solar%20Distribution&category=Solar%20rooftop%20kits`,
            icon: (
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8D7243" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 13l10-7 10 7" />
                <rect x="7" y="13" width="14" height="11" rx="1" />
                <line x1="14" y1="13" x2="14" y2="24" />
                <line x1="7" y1="18.5" x2="21" y2="18.5" />
              </svg>
            )
          }
        ];

    return (
      <main className="spc-page">
        <div className="spc-container">
          {renderSubPageHero(
            isHi ? 'सौर उपकरण वितरण' : 'Solar Distribution',
            isHi ? 'सोलर उपकरण और रूफटॉप किट' : 'Solar equipment and rooftop kits',
            isHi
              ? 'SPC इंस्टॉलर्स, डीलर्स, EPC ठेकेदारों और प्रोजेक्ट खरीदारों को सोलर उपकरण आपूर्ति करता है। व्यक्तिगत उपकरण श्रेणियों के लिए कोटेशन का अनुरोध करें या प्रोजेक्ट सप्लाई पैकेज के लिए बिल ऑफ़ क्वांटिटीज़ साझा करें।'
              : 'SPC supplies solar equipment to installers, dealers, EPC contractors and project buyers. Request a quote for individual equipment categories or share a bill of quantities for a project supply package.',
            categories.map((c) => ({ num: c.num, label: c.title }))
          )}

          <div className="spc-card-grid-2">
            {categories.map((cat) => (
              <div key={cat.title} id={`item-${cat.num}`} className="spc-solution-card">
                <div>
                  <div className="spc-solution-num" style={{ marginBottom: '12px' }}>{cat.num}</div>
                  <h3>{cat.title}</h3>
                  <p>{cat.copy}</p>
                  <div className="spc-ink-spec-box">
                    <strong>{cat.noteLabel}</strong> {cat.noteBody}
                  </div>
                </div>
                <Link to={cat.to} className="spc-studio-cta">
                  <span>{isHi ? 'कोटेशन का अनुरोध करें' : 'Request quote'}</span>
                  <span className="spc-studio-cta-gold" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <section className="spc-open-closing">
            <div className="spc-open-closing-inner">
              <h2>{isHi ? 'हमें बताएँ कि आपको क्या चाहिए' : 'Tell us what you need'}</h2>
              <p>
                {isHi
                  ? 'अपने पसंदीदा ब्रांड या मॉडल, मात्रा, डिलीवरी स्थान और आवश्यक तारीख भेजें। यदि आप किसी डिज़ाइन या टेंडर स्पेसिफिकेशन पर काम कर रहे हैं, तो बिल ऑफ़ क्वांटिटीज़ शामिल करें।'
                  : 'Send your preferred brands or models, quantities, delivery location and required date. If you are working from a design or tender specification, include the bill of quantities so we can quote against it.'}
              </p>
              <div className="spc-closing-actions" style={{ gap: '24px' }}>
                <Link to={`${prefix}/contact?service=Solar%20Distribution`} className="spc-cta-btn">
                  {isHi ? 'सप्लाई कोटेशन का अनुरोध करें' : 'Request a supply quote'}
                </Link>
                <Link to={`${prefix}/solar-epc`} className="spc-cross-link">
                  {isHi
                    ? 'पूर्ण इंस्टॉलेशन चाहिए? सौर EPC देखें →'
                    : 'Need a complete installation? Explore Solar EPC →'}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (pageKey === 'solar-asset-management') {
    const services = isHi
      ? [
          {
            title: 'एसेट प्रबंधन',
            copy: 'उत्पादन और डाउनटाइम डेटा की समीक्षा करें, बार-बार होने वाली समस्याओं को ट्रैक करें और मालिकों, साइट टीमों व सेवा प्रदाताओं के साथ तय कार्रवाई का समन्वय करें।'
          },
          {
            title: 'परफॉर्मेंस मॉनिटरिंग और रिपोर्टिंग',
            copy: 'उपलब्ध मॉनिटरिंग डेटा की समीक्षा करें, असामान्य आउटपुट या आउटेज को चिह्नित करें और तय प्रारूप में उत्पादन, डाउनटाइम व रखरखाव गतिविधि की रिपोर्ट दें।'
          },
          {
            title: 'प्रिवेंटिव मेंटेनेंस',
            copy: 'प्लांट कॉन्फ़िगरेशन और सर्विस प्लान के आधार पर तय इलेक्ट्रिकल और मैकेनिकल उपकरणों के लिए निरीक्षण और रखरखाव शेड्यूल करें।'
          },
          {
            title: 'करेक्टिव मेंटेनेंस',
            copy: 'खराबियों की जांच करें, निष्कर्ष दर्ज करें और अनुबंध के अनुसार सुधार, स्पेयर्स या वारंटी एस्केलेशन का समन्वय करें।'
          },
          {
            title: 'मॉड्यूल क्लीनिंग',
            copy: 'मॉड्यूल दिशानिर्देशों, साइट एक्सेस, धूल की स्थिति और पानी की उपलब्धता के अनुकूल सफाई शेड्यूल और विधि तय करें।'
          },
          {
            title: 'प्लांट असेसमेंट',
            copy: 'सेवा आवश्यकता को परिभाषित करने और प्राथमिक हस्तक्षेप तय करने के लिए मौजूदा प्लांट की स्थिति और संचालन इतिहास की समीक्षा करें।'
          }
        ]
      : [
          {
            title: 'Asset management',
            copy: 'Review generation and downtime data, track recurring issues and coordinate the agreed follow-up actions with owners, site teams and service providers.'
          },
          {
            title: 'Performance monitoring and reporting',
            copy: 'Review available monitoring data, flag abnormal output or outages and report generation, downtime and maintenance activity in the agreed format.'
          },
          {
            title: 'Preventive maintenance',
            copy: 'Schedule inspections and maintenance for agreed electrical and mechanical equipment based on the plant configuration and service plan.'
          },
          {
            title: 'Corrective maintenance',
            copy: 'Investigate faults, document findings and coordinate rectification, spares or warranty escalation where covered by the contract.'
          },
          {
            title: 'Module cleaning',
            copy: 'Define a cleaning schedule and method suited to module guidance, site access, soiling conditions and water availability.'
          },
          {
            title: 'Plant assessment',
            copy: 'Review the condition and operating history of an existing plant to define the service requirement and prioritise interventions.'
          }
        ];

    return (
      <main className="spc-page">
        <div className="spc-container">
          {renderSubPageHero(
            isHi ? 'संचालन, रखरखाव और एसेट प्रबंधन' : 'O&M & Asset Management',
            isHi ? 'सौर O&M और एसेट प्रबंधन' : 'Solar O&M and asset management',
            isHi
              ? 'SPC परफॉर्मेंस मॉनिटरिंग, रिपोर्टिंग, शेड्यूल मेंटेनेंस, मॉड्यूल क्लीनिंग और फॉल्ट रिस्पॉन्स के माध्यम से चालू सोलर एसेट्स को सहयोग देता है। हम प्लांट की क्षमता, उपकरण, एक्सेस स्थितियों और संचालन इतिहास के अनुसार कार्य का दायरा तय करते हैं।'
              : 'SPC supports operating solar assets through performance monitoring, reporting, scheduled maintenance, module cleaning and fault response. We scope the work around the plant’s capacity, equipment, access conditions and operating history.',
            services.map((s, idx) => ({ num: `0${idx + 1}`, label: s.title }))
          )}

          <div className="spc-card-grid-3">
            {services.map((svc, idx) => (
              <div key={svc.title} id={`item-0${idx + 1}`} className="spc-solution-card">
                <div>
                  <div className="spc-solution-num" style={{ marginBottom: '12px' }}>{`0${idx + 1}`}</div>
                  <h3>{svc.title}</h3>
                  <p style={{ marginBottom: 0 }}>{svc.copy}</p>
                </div>
                <Link
                  to={`${prefix}/contact?service=O%26M%20%26%20Asset%20Management&category=${encodeURIComponent(svc.title)}`}
                  className="spc-studio-cta"
                >
                  <span>{isHi ? 'सेवा के बारे में पूछें' : 'Enquire about service'}</span>
                  <span className="spc-studio-cta-gold" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <section className="spc-open-closing">
            <div className="spc-open-closing-inner">
              <h2>
                {isHi
                  ? 'क्या आपको किसी चालू प्लांट के लिए सहयोग चाहिए?'
                  : 'Need support for an operating plant?'}
              </h2>
              <p>
                {isHi
                  ? 'स्थान, स्थापित क्षमता, कमीशनिंग वर्ष और मुख्य समस्या या सेवा आवश्यकता साझा करें। उत्पादन रिकॉर्ड, हाल के फॉल्ट लॉग और उपकरण विवरण हमें सेवा का दायरा तय करने में मदद करते हैं।'
                  : 'Share the location, installed capacity, commissioning year and the main issue or service requirement. Generation records, recent fault logs and equipment details help us define the service scope.'}
              </p>
              <div className="spc-closing-actions" style={{ gap: '24px' }}>
                <Link
                  to={`${prefix}/contact?service=O%26M%20%26%20Asset%20Management`}
                  className="spc-cta-btn"
                >
                  {isHi ? 'O&M प्रस्ताव का अनुरोध करें' : 'Request an O&M proposal'}
                </Link>
                <Link to={`${prefix}/solar-epc`} className="spc-cross-link">
                  {isHi ? 'सौर EPC देखें' : 'Explore Solar EPC'}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (pageKey === 'battery-energy-storage') {
    const applications = isHi
      ? [
          {
            title: 'नवीकरणीय ऊर्जा एकीकरण।',
            copy: 'एक समय पर उत्पन्न ऊर्जा को बाद में उपयोग या डिस्पैच के लिए संग्रहित करें।'
          },
          {
            title: 'पीक डिमांड प्रबंधन।',
            copy: 'जहाँ ऑपरेटिंग प्रोफ़ाइल और टैरिफ उपयुक्त हों, वहाँ उच्च साइट डिमांड के दौरान संग्रहित ऊर्जा का उपयोग करें।'
          },
          {
            title: 'ग्रिड-स्केल भंडारण।',
            copy: 'यूटिलिटी या डेवलपर प्रोजेक्ट के डिस्पैच प्रोफ़ाइल और तकनीकी आवश्यकताओं के अनुसार भंडारण की योजना बनाएँ।'
          },
          {
            title: 'औद्योगिक पावर निरंतरता।',
            copy: 'साइट के लोड और इलेक्ट्रिकल कॉन्फ़िगरेशन के अनुसार चयनित बैकअप या रेज़िलिएंस अनुप्रयोगों का मूल्यांकन करें।'
          }
        ]
      : [
          {
            title: 'Renewable energy integration.',
            copy: 'Store energy generated at one time for use or dispatch later.'
          },
          {
            title: 'Peak demand management.',
            copy: 'Discharge stored energy during periods of higher site demand where the operating profile and tariff support the use case.'
          },
          {
            title: 'Grid-scale storage.',
            copy: 'Plan storage around the dispatch profile and technical requirements of a utility or developer project.'
          },
          {
            title: 'Industrial power continuity.',
            copy: 'Evaluate selected backup or resilience applications against the site’s loads and electrical configuration.'
          }
        ];

    return (
      <main className="spc-page">
        <div className="spc-container">
          {renderSubPageHero(
            isHi ? 'बैटरी ऊर्जा भंडारण' : 'Battery Energy Storage',
            isHi ? 'बैटरी ऊर्जा भंडारण प्रणाली (BESS)' : 'Battery Energy Storage Systems',
            isHi
              ? 'Supergiant Power Corporation बैटरी एनर्जी स्टोरेज सिस्टम (BESS) आवश्यकताओं पर डेवलपर्स, औद्योगिक ग्राहकों और प्रोजेक्ट भागीदारों के साथ काम करता है। हम इसके इच्छित उपयोग, पावर रेटिंग, भंडारण अवधि और साइट स्थितियों के अनुसार प्रोजेक्ट को परिभाषित करने में मदद करते हैं।'
              : 'Supergiant Power Corporation works with developers, industrial customers and project partners on battery energy storage system (BESS) requirements. We help define the project around its intended use, power rating, storage duration and site conditions.',
            applications.map((a, idx) => ({ num: `0${idx + 1}`, label: a.title }))
          )}

          <section>
            <h2 style={{ marginTop: 0, marginBottom: '24px' }}>
              {isHi ? 'ऊर्जा भंडारण कहाँ मदद कर सकता है' : 'Where storage can help'}
            </h2>
            <div className="spc-card-grid-2">
              {applications.map((app, idx) => (
                <div key={app.title} id={`item-0${idx + 1}`} className="spc-solution-card">
                  <div>
                    <div className="spc-solution-num" style={{ marginBottom: '12px' }}>{`0${idx + 1}`}</div>
                    <h3>{app.title}</h3>
                    <p style={{ marginBottom: 0 }}>{app.copy}</p>
                  </div>
                  <Link
                    to={`${prefix}/contact?service=BESS&category=${encodeURIComponent(app.title)}`}
                    className="spc-studio-cta"
                  >
                    <span>{isHi ? 'अनुप्रयोग पर चर्चा करें' : 'Discuss application'}</span>
                    <span className="spc-studio-cta-gold" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <section className="spc-bess-discuss-band">
            <h2>{isHi ? 'हम किन विषयों पर चर्चा कर सकते हैं' : 'What we can discuss'}</h2>
            <p>
              {isHi
                ? 'प्रोजेक्ट के आधार पर प्रोजेक्ट स्कोपिंग, बैटरी सिस्टम कॉन्फ़िगरेशन, पावर कन्वर्ज़न और कंट्रोल, सिस्टम इंटीग्रेशन, उपकरण आपूर्ति और निष्पादन सहयोग पर चर्चा की जा सकती है। प्रस्ताव में तकनीकी इंटरफ़ेस, साइट जिम्मेदारियाँ, टेस्टिंग और सप्लाई का सटीक दायरा तय होना चाहिए।'
                : 'Project scoping, battery system configuration, power conversion and controls, system integration, equipment supply and execution support can be discussed based on the project. The proposal should define technical interfaces, site responsibilities, testing and the exact scope of supply.'}
            </p>
          </section>

          <section className="spc-open-closing">
            <div className="spc-open-closing-inner">
              <h2>
                {isHi
                  ? 'क्या आप भंडारण प्रोजेक्ट की योजना बना रहे हैं?'
                  : 'Planning a storage project?'}
              </h2>
              <p>
                {isHi
                  ? 'साइट का स्थान, इच्छित अनुप्रयोग, MW में लक्ष्य पावर और MWh में भंडारण क्षमता, या आवश्यक डिस्चार्ज अवधि साझा करें। हमें बताएँ कि प्रोजेक्ट कॉन्सेप्ट, टेंडर, डिज़ाइन या प्रोक्योरमेंट चरण में है।'
                  : 'Share the site location, intended application, target power in MW and storage capacity in MWh, or the required discharge duration if known. Tell us whether the project is at concept, tender, design or procurement stage.'}
              </p>
              <div className="spc-closing-actions" style={{ gap: '24px' }}>
                <Link to={`${prefix}/contact?service=BESS`} className="spc-cta-btn">
                  {isHi ? 'BESS प्रोजेक्ट पर चर्चा करें' : 'Discuss a BESS project'}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (pageKey === 'solar-epc') {
    const stages = isHi
      ? [
          {
            num: '01',
            title: 'साइट मूल्यांकन',
            desc: 'स्थान, उपलब्ध क्षेत्र, बिजली खपत और इलेक्ट्रिकल इन्फ्रास्ट्रक्चर की समीक्षा करें।'
          },
          {
            num: '02',
            title: 'इंजीनियरिंग',
            desc: 'प्लांट लेआउट और इलेक्ट्रिकल डिज़ाइन तैयार करें, उपकरण चुनें और इंस्टॉलेशन दृष्टिकोण तय करें।'
          },
          {
            num: '03',
            title: 'प्रोक्योरमेंट',
            desc: 'अनुमोदित डिज़ाइन के लिए मॉड्यूल, इनवर्टर, माउंटिंग सिस्टम और बैलेंस ऑफ़ सिस्टम का समन्वय करें।'
          },
          {
            num: '04',
            title: 'निर्माण',
            desc: 'तय सिविल, मैकेनिकल और इलेक्ट्रिकल इंस्टॉलेशन का निष्पादन करें।'
          },
          {
            num: '05',
            title: 'कमीशनिंग और हैंडओवर',
            desc: 'तय टेस्टिंग और कमीशनिंग गतिविधियाँ पूरी करें और संचालन दस्तावेज़ सौंपें।'
          },
          {
            num: '06',
            title: 'निरंतर देखभाल',
            desc: 'फॉलो-ऑन सेवा के रूप में मॉनिटरिंग, रखरखाव और सफाई पर चर्चा करें।'
          }
        ]
      : [
          {
            num: '01',
            title: 'Site assessment',
            desc: 'Review the location, available area, electricity consumption and electrical infrastructure.'
          },
          {
            num: '02',
            title: 'Engineering',
            desc: 'Develop the plant layout and electrical design, select equipment and define the installation approach.'
          },
          {
            num: '03',
            title: 'Procurement',
            desc: 'Coordinate modules, inverters, mounting systems and the balance of system for the approved design.'
          },
          {
            num: '04',
            title: 'Construction',
            desc: 'Execute the agreed civil, mechanical and electrical installation.'
          },
          {
            num: '05',
            title: 'Commissioning and handover',
            desc: 'Complete agreed testing and commissioning activities and hand over operating documentation.'
          },
          {
            num: '06',
            title: 'Ongoing care',
            desc: 'Discuss monitoring, maintenance and cleaning as a follow-on service.'
          }
        ];

    return (
      <main className="spc-page">
        <div className="spc-container">
          {renderSubPageHero(
            isHi ? 'सौर ईपीसी और टर्नकी परियोजनाएँ' : 'Solar EPC & Turnkey',
            isHi ? 'सौर ईपीसी और टर्नकी परियोजनाएँ' : 'Solar EPC and turnkey projects',
            isHi
              ? 'SPC वाणिज्यिक और औद्योगिक रूफटॉप व ग्राउंड-माउंटेड सोलर परियोजनाओं के लिए इंजीनियरिंग, प्रोक्योरमेंट और निर्माण सेवाएँ प्रदान करता है। हम साइट, ग्राहक के बिजली उपयोग और तय डिलीवरी दायरे के अनुसार प्रोजेक्ट तैयार करते हैं।'
              : 'SPC provides engineering, procurement and construction for commercial and industrial rooftop and ground-mounted solar projects. We shape the project around the site, the customer’s electricity use and the agreed delivery scope.',
            stages.map((st) => ({ num: st.num, label: st.title }))
          )}

          <div className="spc-epc-apps">
            <div className="spc-epc-ink-panel spc-solution-card" style={{ padding: 0 }}>
              {rooftopImageSrc && (
                <>
                  <div className="spc-epc-img-wrap">
                    <img
                      src={rooftopImageSrc}
                      loading="lazy"
                      decoding="async"
                      alt={isHi ? 'कमर्शियल रूफटॉप सोलर' : 'Commercial rooftop solar'}
                    />
                  </div>
                  {imageCaption && <div className="spc-epc-img-caption">{imageCaption}</div>}
                </>
              )}
              <div className="spc-epc-app-body">
                <h3>{isHi ? 'रूफटॉप सोलर' : 'Rooftop solar'}</h3>
                <p>
                  {isHi
                    ? 'फैक्ट्री, वेयरहाउस, कमर्शियल बिल्डिंग या संस्थान की उपलब्ध छत का उपयोग करें। मूल्यांकन में छत की स्थिति, उपयोगी क्षेत्र, छाया, इलेक्ट्रिकल कनेक्शन पॉइंट, उपकरण एक्सेस और साइट की बिजली खपत शामिल हो सकती है।'
                    : 'Put available roof space to work at a factory, warehouse, commercial building or institutional facility. The assessment can cover roof condition, usable area, shading, electrical connection points, equipment access and the site’s power consumption. Structural review and any required approvals are defined in the project scope.'}
                </p>
                <Link
                  to={`${prefix}/contact?service=Solar%20EPC&category=Rooftop%20solar`}
                  className="spc-studio-cta"
                >
                  <span>{isHi ? 'प्रोजेक्ट पर चर्चा करें' : 'Discuss project'}</span>
                  <span className="spc-studio-cta-gold" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="spc-epc-ink-panel spc-solution-card" style={{ padding: 0 }}>
              {groundImageSrc && (
                <>
                  <div className="spc-epc-img-wrap">
                    <img
                      src={groundImageSrc}
                      loading="lazy"
                      decoding="async"
                      alt={isHi ? 'ग्राउंड-माउंटेड सोलर' : 'Ground-mounted solar'}
                    />
                  </div>
                  {imageCaption && <div className="spc-epc-img-caption">{imageCaption}</div>}
                </>
              )}
              <div className="spc-epc-app-body">
                <h3>{isHi ? 'ग्राउंड-माउंटेड सोलर' : 'Ground-mounted solar'}</h3>
                <p>
                  {isHi
                    ? 'भूमि की उपलब्धता, साइट स्थितियों, लेआउट और इलेक्ट्रिकल इंटीग्रेशन के आधार पर ग्राउंड-माउंटेड प्लांट की योजना बनाएँ। तय पैकेज में सिविल, स्ट्रक्चरल और इलेक्ट्रिकल कार्य, उपकरण आपूर्ति, इंस्टॉलेशन और कमीशनिंग शामिल हो सकते हैं।'
                    : 'Plan a ground-mounted plant around land availability, site conditions, layout and electrical integration. The agreed package can include civil, structural and electrical works, equipment supply, installation and commissioning.'}
                </p>
                <Link
                  to={`${prefix}/contact?service=Solar%20EPC&category=Ground-mounted%20solar`}
                  className="spc-studio-cta"
                >
                  <span>{isHi ? 'प्रोजेक्ट पर चर्चा करें' : 'Discuss project'}</span>
                  <span className="spc-studio-cta-gold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <section className="spc-section-block">
            <h2>{isHi ? 'EPC दायरे में क्या शामिल हो सकता है' : 'What the EPC scope can cover'}</h2>
            <div className="spc-epc-stage-track">
              <div className="spc-epc-stage-line" aria-hidden="true" />
              <div className="spc-about-steps-grid">
                {stages.map((stage) => (
                  <div key={stage.num} id={`item-${stage.num}`} className="spc-about-step">
                    <div className="spc-about-step-badge">{stage.num}</div>
                    <h3>{stage.title}</h3>
                    <p>{stage.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="spc-open-closing">
            <div className="spc-open-closing-inner">
              <h2>
                {isHi ? 'क्या आप सोलर प्रोजेक्ट की योजना बना रहे हैं?' : 'Planning a solar project?'}
              </h2>
              <p>
                {isHi
                  ? 'अपनी साइट का स्थान, सुविधा का प्रकार, उपलब्ध छत या भूमि क्षेत्र और यदि उपलब्ध हो तो हाल का बिजली बिल साझा करें। यदि प्रोजेक्ट पहले से डिज़ाइन है, तो लक्ष्य क्षमता या बिल ऑफ़ क्वांटिटीज़ भेजें।'
                  : 'Share your site location, facility type, available roof or land area and a recent electricity bill if available. If the project is already designed, send the target capacity or bill of quantities instead.'}
              </p>
              <div className="spc-closing-actions" style={{ gap: '24px' }}>
                <Link to={`${prefix}/contact?service=Solar%20EPC`} className="spc-cta-btn">
                  {isHi ? 'सोलर प्रोजेक्ट पर चर्चा करें' : 'Discuss a solar project'}
                </Link>
                <Link to={`${prefix}/solar-distribution`} className="spc-cross-link">
                  {isHi
                    ? 'रूफटॉप किट और घटक प्राप्त करें'
                    : 'Source rooftop kits and components'}
                </Link>
                <Link to={`${prefix}/solar-asset-management`} className="spc-cross-link">
                  {isHi ? 'सोलर एसेट सेवाएँ देखें' : 'Explore solar asset services'}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (pageKey === 'not-found') {
    return (
      <main className="spc-page">
        <div className="spc-container">
          <div className="spc-page-header">
            <p className="spc-page-eyebrow">404</p>
            <h1>{isHi ? 'पृष्ठ नहीं मिला' : 'Page not found'}</h1>
            <p>
              {isHi
                ? 'आप जिस पृष्ठ की तलाश कर रहे हैं वह उपलब्ध नहीं है या स्थानांतरित हो गया है।'
                : 'The page you are looking for does not exist or has been moved.'}
            </p>
          </div>
          <Link to={prefix || '/'} className="spc-cta-btn">
            {isHi ? 'होम पेज पर लौटें' : 'Return to home'}
          </Link>
        </div>
      </main>
    );
  }

  if (pageKey === 'privacy') {
    return (
      <main className="spc-page">
        <div className="spc-container">
          <div className="spc-page-header">
            <p className="spc-page-eyebrow">{isHi ? 'कानूनी' : 'Legal'}</p>
            <h1>{isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}</h1>
            <p>
              {isHi
                ? 'Supergiant Power Corporation Private Limited आपकी गोपनीयता का सम्मान करता है और व्यावसायिक संपर्क जानकारी का उपयोग केवल प्रोजेक्ट और वाणिज्यिक पूछताछ के उत्तर देने के लिए करता है।'
                : 'Supergiant Power Corporation Private Limited respects your privacy and handles business contact information solely for responding to project and commercial enquiries.'}
            </p>
          </div>
        </div>
      </main>
    );
  }

  // Contact page with shared state preserved across EN <-> HI
  const currentReq = formData?.interest || 'Solar Distribution';
  const promptObj = REQUIREMENT_PROMPTS[currentReq] || REQUIREMENT_PROMPTS['General enquiry'];

  const requirementOptions = [
    { num: '01', value: 'Solar Distribution', label: isHi ? 'सौर उपकरण वितरण' : 'Solar Distribution' },
    { num: '02', value: 'O&M & Asset Management', label: isHi ? 'संचालन, रखरखाव और एसेट प्रबंधन' : 'O&M & Asset Management' },
    { num: '03', value: 'BESS', label: isHi ? 'बैटरी ऊर्जा भंडारण (BESS)' : 'BESS' },
    { num: '04', value: 'Solar EPC', label: isHi ? 'सौर ईपीसी और टर्नकी परियोजनाएँ' : 'Solar EPC' },
    { num: '05', value: 'Power Trading', label: isHi ? 'पावर ट्रेडिंग' : 'Power Trading' },
    { num: '06', value: 'General enquiry', label: isHi ? 'सामान्य पूछताछ' : 'General enquiry' }
  ];

  const activeReqLabel =
    requirementOptions.find((o) => o.value === currentReq)?.label || currentReq;

  const handleField = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSelectRequirement = (val) => {
    setFormData((prev) => ({ ...prev, interest: val }));
    if (formError) setFormError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setFormError(
        isHi ? 'फ़ाइल का आकार 10 MB से कम होना चाहिए।' : 'Attachment must be 10 MB or smaller.'
      );
      return;
    }
    setFormData((prev) => ({ ...prev, attachmentName: file.name }));
    if (formError) setFormError('');
  };

  const handleRemoveFile = () => {
    setFormData((prev) => ({ ...prev, attachmentName: '' }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim()) {
      setFormError(isHi ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Please enter your full name.');
      return;
    }
    if (!formData.email.trim() && !formData.phone.trim()) {
      setFormError(
        isHi
          ? 'कृपया कम से कम ईमेल या मोबाइल नंबर दर्ज करें।'
          : 'Please provide at least an email address or mobile number.'
      );
      return;
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormError(
        isHi ? 'कृपया एक मान्य ईमेल पता दर्ज करें।' : 'Please enter a valid email address.'
      );
      return;
    }
    if (!formData.message.trim()) {
      setFormError(
        isHi
          ? 'कृपया अपनी आवश्यकता का विवरण दर्ज करें।'
          : 'Please tell us about your requirement.'
      );
      return;
    }

    setFormError('');
    setIsSubmitting(true);
    try {
      const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (!res.ok) throw new Error('Submission failed');
      }
      setIsSent(true);
    } catch {
      setFormError(
        isHi
          ? 'हम आपकी पूछताछ सबमिट नहीं कर सके। कृपया पुनः प्रयास करें।'
          : 'We couldn’t submit your enquiry. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="spc-page">
      <div className="spc-container">
        <div className="spc-contact-grid">
          {/* Left Column (40%) */}
          <div className="spc-contact-left">
            <div className="spc-page-header">
              <p className="spc-page-eyebrow">{isHi ? 'संपर्क करें' : 'Contact'}</p>
              <h1>{isHi ? 'हमें बताएँ कि आपको क्या चाहिए' : 'Tell us what you need'}</h1>
              <p style={{ marginBottom: 0 }}>
                {isHi
                  ? 'उपकरण आपूर्ति, चालू प्लांट के O&M, बैटरी ऊर्जा भंडारण या टर्नकी सोलर प्रोजेक्ट के लिए Supergiant Power Corporation से बात करें।'
                  : 'Talk to Supergiant Power Corporation about equipment supply, O&M for an operating plant, battery energy storage or a turnkey solar project.'}
              </p>
            </div>

            <div className="spc-scope-notes">
              <div className="spc-scope-note-item">
                <h3>{isHi ? 'लक्षित समीक्षा' : 'Tailored Review'}</h3>
                <p>
                  {isHi
                    ? 'आपकी पूछताछ सीधे हमारे संबंधित सप्लाई, एसेट मैनेजमेंट, स्टोरेज या EPC डेस्क को भेजी जाती है।'
                    : 'Your enquiry is routed directly to our relevant supply, asset management, storage or EPC desk.'}
                </p>
              </div>
              <div className="spc-scope-note-item">
                <h3>{isHi ? 'सहायक दस्तावेज़' : 'Supporting Documents'}</h3>
                <p>
                  {isHi
                    ? 'सटीक दायरा तय करने में मदद के लिए BOQ, साइट लेआउट, बिजली बिल या टेंडर स्पेसिफिकेशन (10 MB तक) संलग्न करें।'
                    : 'Attach BOQs, site layouts, electricity bills or tender specifications (up to 10 MB) to help us scope accurately.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (60%) */}
          <div className="spc-contact-right">
            {isSent ? (
              <div>
                <h3 style={{ marginTop: 0 }}>
                  {isHi ? 'पूछताछ प्राप्त हुई' : 'Enquiry sent'}
                </h3>
                <p>
                  {isHi
                    ? 'धन्यवाद। आपकी पूछताछ Supergiant Power Corporation को भेज दी गई है। हमारी टीम दिए गए विवरण के आधार पर आपसे संपर्क करेगी।'
                    : 'Thank you. Your enquiry has been sent to Supergiant Power Corporation. Our team will contact you using the details provided.'}
                </p>
                <button
                  type="button"
                  className="spc-cta-btn spc-submit-btn"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      name: '',
                      email: '',
                      phone: '',
                      company: '',
                      location: '',
                      bessMw: '',
                      bessMwh: '',
                      category: '',
                      message: '',
                      attachmentName: ''
                    }));
                    setIsSent(false);
                  }}
                >
                  {isHi ? 'नई पूछताछ भेजें' : 'Send another enquiry'}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                <div>
                  <span className="spc-input-label">
                    {isHi ? 'आवश्यकता *' : 'Requirement *'}
                  </span>
                  <div className="spc-req-grid" role="group" aria-label={isHi ? 'आवश्यकता चुनें' : 'Select requirement'}>
                    {requirementOptions.map((opt) => {
                      const active = currentReq === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          className={`spc-req-cell ${active ? 'is-active' : ''}`}
                          onClick={() => handleSelectRequirement(opt.value)}
                          aria-pressed={active}
                        >
                          <span className="spc-req-num">{opt.num}</span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="spc-card-grid-2">
                  <div>
                    <label className="spc-input-label" htmlFor="spc-name">
                      {isHi ? 'पूरा नाम *' : 'Full name *'}
                    </label>
                    <input
                      id="spc-name"
                      type="text"
                      name="name"
                      className="spc-input-control"
                      value={formData?.name || ''}
                      onChange={handleField}
                    />
                  </div>
                  <div>
                    <label className="spc-input-label" htmlFor="spc-company">
                      {isHi ? 'कंपनी या संगठन' : 'Company or organisation'}
                    </label>
                    <input
                      id="spc-company"
                      type="text"
                      name="company"
                      className="spc-input-control"
                      value={formData?.company || ''}
                      onChange={handleField}
                    />
                  </div>
                </div>

                <div>
                  <div className="spc-card-grid-2">
                    <div>
                      <label className="spc-input-label" htmlFor="spc-email">
                        {isHi ? 'ईमेल' : 'Email'}
                      </label>
                      <input
                        id="spc-email"
                        type="email"
                        name="email"
                        className="spc-input-control"
                        value={formData?.email || ''}
                        onChange={handleField}
                      />
                    </div>
                    <div>
                      <label className="spc-input-label" htmlFor="spc-phone">
                        {isHi ? 'मोबाइल नंबर' : 'Mobile'}
                      </label>
                      <input
                        id="spc-phone"
                        type="tel"
                        name="phone"
                        className="spc-input-control"
                        value={formData?.phone || ''}
                        onChange={handleField}
                      />
                    </div>
                  </div>
                  <p className="spc-card-note" style={{ margin: '6px 0 0' }}>
                    {isHi
                      ? 'कम से कम एक संपर्क माध्यम (ईमेल या मोबाइल) प्रदान करें।'
                      : 'Provide at least one contact method (Email or Mobile).'}
                  </p>
                </div>

                <div>
                  <label className="spc-input-label" htmlFor="spc-location">
                    {isHi ? 'साइट या डिलीवरी स्थान' : 'Site or delivery location'}
                  </label>
                  <input
                    id="spc-location"
                    type="text"
                    name="location"
                    placeholder={isHi ? 'शहर और राज्य' : 'City and state'}
                    className="spc-input-control"
                    value={formData?.location || ''}
                    onChange={handleField}
                  />
                </div>

                {currentReq === 'BESS' && (
                  <div className="spc-card-grid-2">
                    <div>
                      <label className="spc-input-label" htmlFor="spc-bess-mw">
                        {isHi ? 'लक्ष्य पावर (MW)' : 'Target Power (MW)'}
                      </label>
                      <input
                        id="spc-bess-mw"
                        type="text"
                        name="bessMw"
                        placeholder="e.g. 5 MW"
                        className="spc-input-control"
                        value={formData?.bessMw || ''}
                        onChange={handleField}
                      />
                    </div>
                    <div>
                      <label className="spc-input-label" htmlFor="spc-bess-mwh">
                        {isHi ? 'भंडारण क्षमता (MWh)' : 'Storage Capacity (MWh)'}
                      </label>
                      <input
                        id="spc-bess-mwh"
                        type="text"
                        name="bessMwh"
                        placeholder="e.g. 10 MWh"
                        className="spc-input-control"
                        value={formData?.bessMwh || ''}
                        onChange={handleField}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="spc-input-label" htmlFor="spc-message">
                    {isHi ? 'अपनी आवश्यकता के बारे में बताएँ *' : 'Tell us about your requirement *'}
                  </label>
                  {formData?.category && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: '#EAE7DF',
                        border: '1px solid var(--border-line)',
                        padding: '4px 10px',
                        fontSize: '12.5px',
                        color: 'var(--text-ink)',
                        marginBottom: '8px'
                      }}
                    >
                      <span>
                        {isHi ? 'चयनित श्रेणी:' : 'Selected category:'}{' '}
                        <strong>{formData.category}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, category: '' }))}
                        aria-label={isHi ? 'श्रेणी हटाएँ' : 'Clear category'}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0 2px',
                          fontSize: '14px',
                          lineHeight: 1,
                          color: 'var(--text-secondary)'
                        }}
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <textarea
                    id="spc-message"
                    name="message"
                    rows={4}
                    placeholder={isHi ? promptObj.hi : promptObj.en}
                    className="spc-input-control"
                    value={formData?.message || ''}
                    onChange={handleField}
                  />
                </div>

                <div>
                  <span className="spc-input-label">
                    {isHi ? 'अटैचमेंट (वैकल्पिक)' : 'Attachment (Optional)'}
                  </span>
                  <div className="spc-dropzone">
                    <label className="spc-dropzone-label">
                      <input
                        type="file"
                        accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.png,.jpg"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                      />
                      <span>
                        {formData?.attachmentName
                          ? formData.attachmentName
                          : isHi
                            ? 'फ़ाइल चुनें (.pdf, .xlsx, .csv, .doc, .png, .jpg — अधिकतम 10 MB)'
                            : 'Choose file (.pdf, .xlsx, .xls, .csv, .doc, .docx, .png, .jpg — max 10 MB)'}
                      </span>
                    </label>
                    {formData?.attachmentName && (
                      <button
                        type="button"
                        className="spc-file-remove"
                        onClick={handleRemoveFile}
                        aria-label={isHi ? 'फ़ाइल हटाएँ' : 'Remove file'}
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>

                {formError && (
                  <p style={{ color: '#B91C1C', fontSize: '14px', margin: 0 }}>{formError}</p>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    className="spc-cta-btn spc-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? isHi
                        ? 'भेजा जा रहा है...'
                        : 'Sending...'
                      : isHi
                        ? 'पूछताछ सबमिट करें'
                        : 'Submit enquiry'}
                  </button>
                  <Link to={`${prefix}/privacy`} className="spc-cross-link">
                    {isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
