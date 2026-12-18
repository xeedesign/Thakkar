import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';
import { PRODUCT_SERVICE_CARDS, PageSectionKey } from '../types/navigation';

interface ProductsServicesSectionProps {
  onNavigate: (section: PageSectionKey) => void;
}

export const ProductsServicesSection: React.FC<ProductsServicesSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section className="our-products">
      <div className="tpv-container text-center">
        <h2>Our Products and Services</h2>
      </div>
      <div className="tpv-container">
        <ul className="highlighted-sec">
          {PRODUCT_SERVICE_CARDS.map((card) => (
            <li key={card.key}>
              <button type="button" onClick={() => onNavigate(card.key)}>
                <RevealOnScroll animation="bounceIn" delayMs={card.delayMs} className="text-box">
                  <img
                    src={card.icon}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                  />
                  <h4>{card.title}</h4>
                  {card.key === 'services' && <br />}
                </RevealOnScroll>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
