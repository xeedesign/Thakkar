import React from 'react';
import { RevealOnScroll } from './RevealOnScroll';
import { PageSectionKey } from '../types/navigation';

interface WelcomeSectionProps {
  onNavigate: (section: PageSectionKey) => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onNavigate }) => {
  return (
    <section className="tpv-section bg-blue">
      <div className="tpv-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <RevealOnScroll animation="fadeInLeft">
            <h2>Welcome to TPV </h2>
            <div className="height-10" style={{ height: 10 }} />
            <p className="text-[16px] text-[#333333]">
              Thakkar Popatlal Velji Sales Ltd. also known as TPV was started by Shri. Popatlal
              Velji Thakkar in year 1980. Company taken to new heights by his two sons - Shri.
              Yogesh Thakkar &amp; Shri. Nitin Thakkar. <br />
              Shyam Thakkar (3rd Generation) - son of Nitin Thakkar has also joined the family
              business from year 2010 and has been supporting the business.
            </p>
            <div style={{ height: 10 }} />
            <div style={{ height: 20 }} />
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="tpv-btn tpv-btn-bordered-dark"
              data-text="read more"
            >
              read more
            </button>
            <div style={{ height: 40 }} />
          </RevealOnScroll>

          <RevealOnScroll animation="fadeInRight">
            <img
              src="/images/home/about-img.jpg"
              alt="Thakkar Popatlal Velji Sales Ltd."
              className="w-full h-auto block"
              referrerPolicy="no-referrer"
            />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
