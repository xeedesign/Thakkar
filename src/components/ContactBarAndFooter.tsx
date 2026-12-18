import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { PageSectionKey } from '../types/navigation';

interface ContactBarAndFooterProps {
  onNavigate: (section: PageSectionKey) => void;
}

export const ContactBarAndFooter: React.FC<ContactBarAndFooterProps> = ({
  onNavigate,
}) => {
  return (
    <>
      {/* Contact Us Bar */}
      <div className="contact-us-bar">
        <div className="tpv-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="w-full md:w-3/4">
              <RevealOnScroll animation="fadeInLeft">
                <h4>If you have any query... We are available</h4>
              </RevealOnScroll>
            </div>
            <div className="w-full md:w-1/4 md:text-right">
              <RevealOnScroll animation="fadeInRight">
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
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer id="footer">
        <div className="tpv-container">
          <div className="footer-top">
            <div style={{ height: 50 }} />
            <div className="footer-left">
              {/* White Contact Info Strip */}
              <div className="contact-strip">
                <div className="contact-col wd-29">
                  <div className="w-10 shrink-0 pt-2 text-[#0855a1]">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <p>02227453346</p>
                  </div>
                </div>

                <div className="contact-col wd-40">
                  <div className="w-10 shrink-0 pt-2 text-[#0855a1]">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div className="overflow-hidden">
                    <p>
                      Office no. 2, 1st floor, Tulsi Pooja Building, above Axis Bank, <br />
                      Sector 1, Plot 5 &amp; 7, Panvel <br />
                      Matheran road, New Panvel (east) - 410206, Navi Mumbai,
                      <br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>

                <div className="contact-col wd-30">
                  <div className="w-10 shrink-0 pt-2 text-[#0855a1]">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <p>
                      <a href="mailto:info@thakkarcement.com">info@thakkarcement.com</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="quick-link">
                <h4> Quick Links</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pl-0 md:pl-4">
                  <ul>
                    <li>
                      <button type="button" onClick={() => onNavigate('home')}>
                        Home
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('about')}>
                        About Us
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('info-products')}>
                        Info On Our Products
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('brands')}>
                        Brands{' '}
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('certificates')}>
                        Products Test Certificate{' '}
                      </button>
                    </li>
                  </ul>

                  <ul>
                    <li>
                      <button type="button" onClick={() => onNavigate('new-customer')}>
                        New Customer Code Opening Requirements/ Formats
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('services')}>
                        Services{' '}
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('clients')}>
                        Our Client
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('enquiry')}>
                        Product Enquiry{' '}
                      </button>
                    </li>
                  </ul>

                  <ul className="md:pl-8">
                    <li>
                      <button type="button" onClick={() => onNavigate('order-online')}>
                        Order Online{' '}
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('work-with-us')}>
                        Work With Us{' '}
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('contact')}>
                        Contact Us
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => onNavigate('feedback')}>
                        Complaints/ Feedback
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="tpv-container">
            <p>
              <span>Copyright © 2018 TPV. All rights reserved |</span>
              <a
                href="https://xeedesign.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/xeedesign-logo.png"
                  alt="Xee Design"
                  className="inline-block h-5 w-auto"
                  referrerPolicy="no-referrer"
                />
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
