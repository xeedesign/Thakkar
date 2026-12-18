import React from 'react';
import { Phone } from 'lucide-react';
import { PageSectionKey } from '../types/navigation';

interface SubpageHeaderProps {
  title: string;
  breadcrumbLabel: string;
  homeClickable?: boolean;
  onNavigate: (section: PageSectionKey) => void;
}

export const SubpageHeader: React.FC<SubpageHeaderProps> = ({
  title,
  breadcrumbLabel,
  homeClickable = true,
  onNavigate,
}) => {
  return (
    <section className="subpage-header">
      <div className="tpv-container">
        <div className="subpage-header-inner">
          <div className="site-title">
            <h2>{title}</h2>
            <ul className="breadcrumbs">
              <li>
                {homeClickable ? (
                  <button type="button" onClick={() => onNavigate('home')}>
                    Home
                  </button>
                ) : (
                  'Home'
                )}
              </li>
              <li>{breadcrumbLabel}</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="tpv-btn tpv-btn-primary get-in-touch"
            data-text="Contact us"
          >
            <span className="btn-icon-box" aria-hidden="true">
              <Phone className="w-5 h-5" />
            </span>
            Contact us
          </button>
        </div>
      </div>
    </section>
  );
};
