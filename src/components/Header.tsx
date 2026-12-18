import React, { useState } from 'react';
import { Phone, Mail, ChevronDown, Menu, X } from 'lucide-react';
import { PageSectionKey } from '../types/navigation';

interface HeaderProps {
  activeSection: PageSectionKey;
  onNavigate: (section: PageSectionKey) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  const handleNavClick = (section: PageSectionKey) => {
    setMobileOpen(false);
    setMobileSubmenu(null);
    onNavigate(section);
  };

  return (
    <header id="header">
      <div className="tpv-container">
        {/* TOP BAR */}
        <div className="top-bar clearfix">
          <ul>
            <li>
              <Phone className="w-4 h-4 shrink-0" />
              <span>02227453346</span>
            </li>
            <li>
              <Mail className="w-4 h-4 shrink-0" />
              <a href="mailto:info@thakkarcement.com">info@thakkarcement.com</a>
            </li>
          </ul>
        </div>

        {/* HEADER INNER */}
        <div className="header-inner flex items-center justify-between lg:block clearfix">
          <a
            href="#home"
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            <img
              src="/images/logo-svg.svg"
              alt="Thakkar Popatlal Velji Sales Ltd."
              referrerPolicy="no-referrer"
            />
          </a>

          <button
            type="button"
            className="lg:hidden p-2 text-gray-800 border border-gray-300 rounded"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Navigation */}
          <nav className="main-nav hidden lg:block" aria-label="Primary Navigation">
            <ul>
              <li className={activeSection === 'home' ? 'active' : ''}>
                <button type="button" onClick={() => handleNavClick('home')}>
                  Home
                </button>
              </li>
              <li className={activeSection === 'about' ? 'active' : ''}>
                <button type="button" onClick={() => handleNavClick('about')}>
                  About Us
                </button>
              </li>
              <li className={activeSection === 'clients' ? 'active' : ''}>
                <button type="button" onClick={() => handleNavClick('clients')}>
                  Our Clients
                </button>
              </li>
              <li className={activeSection === 'work-with-us' ? 'active' : ''}>
                <button type="button" onClick={() => handleNavClick('work-with-us')}>
                  Work With Us
                </button>
              </li>
              <li
                className={`dropdown ${
                  ['contact', 'feedback'].includes(activeSection) ? 'active' : ''
                }`}
              >
                <button type="button" onClick={() => handleNavClick('contact')}>
                  Contact Us
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <ul className="dropdown-menu">
                  <li>
                    <button type="button" onClick={() => handleNavClick('contact')}>
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => handleNavClick('feedback')}>
                      Feedback / Complaints
                    </button>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileOpen && (
          <nav className="lg:hidden border-t border-gray-200 pb-3 text-sm font-normal">
            <ul className="divide-y divide-gray-100">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('home')}
                  className="w-full text-left py-2.5 text-gray-900 uppercase font-medium"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('about')}
                  className="w-full text-left py-2.5 text-gray-900 uppercase font-medium"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('clients')}
                  className="w-full text-left py-2.5 text-gray-900 uppercase font-medium"
                >
                  Our Clients
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('work-with-us')}
                  className="w-full text-left py-2.5 text-gray-900 uppercase font-medium"
                >
                  Work With Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu((prev) => (prev === 'contact' ? null : 'contact'))
                  }
                  className="w-full flex items-center justify-between py-2.5 text-gray-900 uppercase font-medium"
                >
                  <span>Contact Us</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {mobileSubmenu === 'contact' && (
                  <ul className="pl-4 pb-2 space-y-1 bg-gray-50">
                    <li>
                      <button
                        type="button"
                        onClick={() => handleNavClick('contact')}
                        className="w-full text-left py-1.5 text-gray-700"
                      >
                        Contact Us
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => handleNavClick('feedback')}
                        className="w-full text-left py-1.5 text-gray-700"
                      >
                        Feedback / Complaints
                      </button>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};
