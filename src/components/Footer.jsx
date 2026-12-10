import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function Footer({ lang }) {
  const isHi = lang === 'hi';
  const prefix = isHi ? '/hi' : '';

  const navLinks = [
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
    },
    {
      label: isHi ? 'हमारे बारे में' : 'About',
      to: `${prefix}/about`
    },
    {
      label: isHi ? 'संपर्क करें' : 'Contact',
      to: `${prefix}/contact`
    },
    {
      label: isHi ? 'गोपनीयता नीति' : 'Privacy Policy',
      to: `${prefix}/privacy`
    }
  ];

  return (
    <footer className="spc-footer">
      <div className="spc-container">
        <div className="spc-footer-grid">
          <div>
            <div style={{ marginBottom: '16px' }}>
              <BrandLogo variant="dark" />
            </div>
            <p className="spc-footer-company">
              {isHi
                ? 'सुपरजायंट पावर कॉर्पोरेशन प्राइवेट लिमिटेड'
                : 'Supergiant Power Corporation Private Limited'}
            </p>
            <p className="spc-footer-group">
              {isHi ? 'सुपरजायंट ग्रुप का हिस्सा' : 'Part of Supergiant Group'}
            </p>
          </div>

          <div>
            <h3 className="spc-footer-col-title">{isHi ? 'नेविगेशन' : 'Navigation'}</h3>
            <ul className="spc-footer-links">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="spc-footer-col-title">
              {isHi ? 'पूछताछ और सीधा संपर्क' : 'Enquiries & Direct Contact'}
            </h3>
            <div className="spc-footer-contact">
              <Link
                to={`${prefix}/contact`}
                style={{
                  color: '#FFFFFF',
                  textDecoration: 'underline',
                  textDecorationColor: '#8D7243',
                  textUnderlineOffset: '4px',
                  fontWeight: 500
                }}
              >
                {isHi ? 'पूछताछ भेजें' : 'Send an enquiry'}
              </Link>
            </div>
          </div>
        </div>

        <div className="spc-footer-bottom">
          <span>
            © {new Date().getFullYear()} Supergiant Power Corporation Private Limited.
          </span>
          <span>{isHi ? 'सुपरजायंट ग्रुप का हिस्सा' : 'Part of Supergiant Group'}</span>
        </div>
      </div>
    </footer>
  );
}
