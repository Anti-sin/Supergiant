import React, { useState, useRef, useEffect } from 'react';

export default function ContactSection({
  t,
  formData,
  isSent,
  isSubmitting,
  onInputChange,
  onSubmit,
  whatsAppHref
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const interestOptions = [
    { value: "Solar Equipment Supply", label: t.f_opt_supply },
    { value: "Turnkey EPC / Execution", label: t.f_opt_epc },
    { value: "Power Trading", label: t.f_opt_trade },
    { value: "Robotic Cleaning Devices", label: t.f_opt_clean },
    { value: "General Enquiry", label: t.f_opt_other },
  ];

  const selectedOption = interestOptions.find(opt => opt.value === formData.interest) || interestOptions[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section id="contact" className="contact-editorial">
      <div className="contact-editorial-grid">
        {/* Left Column: Label, Heading in site font (Unbounded), lead & direct contact icons */}
        <div className="contact-left-col">
          <div className="sec-header-wrap">
            <div className="sec-line" aria-hidden="true" />
            <div className="lbl">{t.n4}</div>
            <h2 className="dsp" style={{ marginTop: '14px' }}>
              <span className="ln">
                <span>{t.th}</span>
              </span>
            </h2>
            <p className="lead" style={{ marginTop: '20px' }}>
              {t.contact_lead}
            </p>
          </div>

          <div className="contact-social-icons">
            {/* WhatsApp */}
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="WhatsApp"
              title="Chat on WhatsApp"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.174.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href={`mailto:${t.em}`}
              className="social-icon-btn"
              aria-label="Email"
              title="Email Us"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>

            {/* Phone */}
            <a
              href="tel:+919876543210"
              className="social-icon-btn"
              aria-label="Phone"
              title="Call Us"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column: Contact Info & Address metadata + Full Form Options */}
        <div className="contact-right-col">
          {/* Metadata: Contact Info & Address side-by-side */}
          <div className="contact-meta-row">
            <div className="meta-block">
              <h5>{t.call_us}</h5>
              <p>{t.lp}</p>
              <p>{t.em}</p>
            </div>
            <div className="meta-block">
              <h5>{t.office_loc}</h5>
              <p>{t.la}</p>
            </div>
          </div>

          {/* Form with all original options styled in the minimalist underline format */}
          <form className="contact-underline-form" onSubmit={onSubmit}>
            {isSent && (
              <div className="form-status-msg success">
                ✓ {t.sent}. Our desk will connect with you within 2 business hours.
              </div>
            )}

            {/* Row 1: Full Name & Organization */}
            <div className="form-row-2col">
              <div className="underline-field">
                <label htmlFor="name" className="field-lbl">{t.fn} *</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={onInputChange}
                  placeholder="Rahul Sharma"
                  required
                />
              </div>

              <div className="underline-field">
                <label htmlFor="company" className="field-lbl">{t.fc}</label>
                <input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={onInputChange}
                  placeholder="ABC Projects Ltd."
                />
              </div>
            </div>

            {/* Row 2: Phone & Email */}
            <div className="form-row-2col">
              <div className="underline-field">
                <label htmlFor="phone" className="field-lbl">{t.fp} *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={onInputChange}
                  placeholder="+91 98765 00000"
                  required
                />
              </div>

              <div className="underline-field">
                <label htmlFor="email" className="field-lbl">{t.fe} *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={onInputChange}
                  placeholder="rahul@company.com"
                  required
                />
              </div>
            </div>

            {/* Row 3: Custom Sleek Dropdown (Replacing native OS select) */}
            <div className="underline-field custom-dropdown-wrap" ref={dropdownRef}>
              <label className="field-lbl">{t.f_interest}</label>
              <button
                type="button"
                className={`custom-dropdown-trigger ${isDropdownOpen ? 'active' : ''}`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                aria-haspopup="listbox"
                aria-expanded={isDropdownOpen}
              >
                <span className="selected-text">{selectedOption.label}</span>
                <svg
                  className={`dropdown-chevron ${isDropdownOpen ? 'rotated' : ''}`}
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M1 1.5L6 6.5L11 1.5" />
                </svg>
              </button>

              {isDropdownOpen && (
                <ul className="custom-dropdown-menu" role="listbox">
                  {interestOptions.map((opt) => {
                    const isSelected = opt.value === formData.interest;
                    return (
                      <li
                        key={opt.value}
                        role="option"
                        aria-selected={isSelected}
                        className={`custom-dropdown-item ${isSelected ? 'selected' : ''}`}
                        onClick={() => {
                          onInputChange({ target: { name: 'interest', value: opt.value } });
                          setIsDropdownOpen(false);
                        }}
                      >
                        <span>{opt.label}</span>
                        {isSelected && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Row 4: Project Details / Message */}
            <div className="underline-field">
              <label htmlFor="message" className="field-lbl">{t.fq} *</label>
              <textarea
                id="message"
                name="message"
                rows="2"
                value={formData.message}
                onChange={onInputChange}
                placeholder="Specify tender scope, capacity (MW), location, module requirements, etc."
                required
              />
            </div>

            {/* Bottom Submit Row */}
            <div className="form-submit-row">
              <a
                className="btn-editorial-wa"
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.wa_chat} →
              </a>
              <button
                type="submit"
                className="btn-editorial-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : t.send}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
