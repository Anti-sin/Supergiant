import React from 'react';

export default function Footer({ t }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-bottom-bar">
          <div className="footer-copy">
            © {currentYear} Supergiant Power Corporation. All rights reserved.
          </div>
          <div className="footer-credentials">
            <span>GSTIN: {t?.lg || '27AAACS1234F1Z8'}</span>
            <span className="footer-dot">•</span>
            <span>CIN: U40106MH2024PTC123456</span>
            <span className="footer-dot">•</span>
            <a href="#hero" className="footer-back-to-top">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
