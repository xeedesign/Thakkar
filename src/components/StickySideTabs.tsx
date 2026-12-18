import React from 'react';
import { PageSectionKey } from '../types/navigation';

interface StickySideTabsProps {
  showScrollTop: boolean;
  onNavigate: (section: PageSectionKey) => void;
}

export const StickySideTabs: React.FC<StickySideTabsProps> = ({ showScrollTop, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="sticky-container">
        <ul className="sticky">
          <li onClick={() => onNavigate('contact')}>
            <img
              src="/images/icon/contact-icon.png"
              alt="Get Associated With Us"
              width={32}
              height={32}
              referrerPolicy="no-referrer"
            />
            <p>
              <button type="button" onClick={() => onNavigate('contact')}>
                Get Associated With Us
              </button>
            </p>
          </li>
          <li onClick={() => onNavigate('order-online')}>
            <img
              src="/images/icon/order-online.png"
              alt="Order Online"
              width={32}
              height={32}
              referrerPolicy="no-referrer"
            />
            <p>
              <button type="button" onClick={() => onNavigate('order-online')}>
                Order Online
              </button>
            </p>
          </li>
        </ul>
      </div>

      <button
        id="scrollToTop"
        type="button"
        aria-label="Scroll to top"
        onClick={scrollToTop}
        className={showScrollTop ? '' : 'is-hidden'}
      >
        <svg
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.29 11.71a.996.996 0 0 1-1.41 0L13 11.83V16a1 1 0 1 1-2 0v-4.17l-1.88 1.88a.996.996 0 1 1-1.41-1.41l3.59-3.59a.996.996 0 0 1 1.41 0l3.59 3.59c.38.39.38 1.03-.01 1.41z" />
        </svg>
      </button>
    </>
  );
};
