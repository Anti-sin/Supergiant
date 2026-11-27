import React from 'react';
import { brandsList } from '../data/translations';
import BuildPartnersCarousel from './BuildPartnersCarousel';

export default function PartnersSection({ t }) {
  // Double the array to create a seamless, non-stop infinite loop
  const carouselBrands = [...brandsList, ...brandsList];
  // Reverse the order for the second row
  const carouselBrandsReverse = [...brandsList].reverse().concat([...brandsList].reverse());

  return (
    <section id="partners" className="dark">
      <div className="sec-line" aria-hidden="true" />

      <div className="pw">
        {/* Left Column: Heading */}
        <div>
          <h2 className="dsp">
            <span className="ln">
              <span>{t.ph1}</span>
            </span>
            <span className="ln">
              <span>{t.ph2}</span>
            </span>
          </h2>
        </div>

        {/* Right Column: Two bidirectional carousels beside the heading */}
        <div>
          {/* Brands we supply Carousel */}
          <div className="grp" style={{ marginTop: 0 }}>
            <div className="lbl">{t.pb}</div>
            
            <div className="dual-carousel-wrap">
              {/* Row 1: Leftward scroll */}
              <div className="logo-carousel-container" aria-label="Brand partners carousel forward">
                <div className="logo-carousel-track">
                  {carouselBrands.map((brand, idx) => (
                    <div className="brand-logo-card" key={`fwd-${brand.id}-${idx}`}>
                      <div className="brand-logo-img-wrap">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="brand-logo-img"
                          loading="lazy"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                      <span className="brand-logo-text">{brand.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2: Rightward reverse scroll */}
              <div className="logo-carousel-container reverse-container" aria-label="Brand partners carousel reverse">
                <div className="logo-carousel-track reverse-track">
                  {carouselBrandsReverse.map((brand, idx) => (
                    <div className="brand-logo-card" key={`rev-${brand.id}-${idx}`}>
                      <div className="brand-logo-img-wrap">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="brand-logo-img"
                          loading="lazy"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                      <span className="brand-logo-text">{brand.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Centered Container: Build Channel Partners Carousel */}
      <div className="partners-build-channel-wrap">
        <div className="lbl bpc-header-lbl">{t.pc}</div>
        <BuildPartnersCarousel />
      </div>

      {/* Footer Line with clean top margin */}
      <p className="sar">{t.sar}</p>
    </section>
  );
}
