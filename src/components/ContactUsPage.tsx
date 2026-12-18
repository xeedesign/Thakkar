import React, { useState } from 'react';
import { Phone, Mail, Globe, MapPin } from 'lucide-react';
import { SubpageHeader } from './SubpageHeader';
import { RevealOnScroll } from './RevealOnScroll';
import { PageSectionKey } from '../types/navigation';

interface ContactUsPageProps {
  onNavigate: (section: PageSectionKey) => void;
}

export const ContactUsPage: React.FC<ContactUsPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide your name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please provide a Phone No.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <>
      <SubpageHeader
        title="Contact Us"
        breadcrumbLabel="Contact Us"
        onNavigate={onNavigate}
      />

      {/* CONTACT DETAILS & FORM */}
      <section className="tpv-section">
        <div className="tpv-container text-center" style={{ marginBottom: 50 }}>
          <h2 className="heading-class">Contact Us</h2>
        </div>

        <div className="tpv-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Left Details Tables */}
            <div>
              <table className="con-det">
                <tbody>
                  <tr>
                    <td className="icon-cell">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </td>
                    <td className="w-[180px]">
                      <b>Board line:</b>
                    </td>
                    <td>02227453346</td>
                  </tr>
                  <tr>
                    <td className="icon-cell">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </td>
                    <td>
                      <b>Give a missed call on:</b>
                    </td>
                    <td>9833367777</td>
                  </tr>
                </tbody>
              </table>

              <table className="con-det">
                <tbody>
                  <tr>
                    <td className="icon-cell">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </td>
                    <td>info@thakkarcement.com</td>
                  </tr>
                  <tr>
                    <td className="icon-cell">
                      <Globe className="w-5 h-5" aria-hidden="true" />
                    </td>
                    <td>www.thakkarcement.com</td>
                  </tr>
                  <tr>
                    <td className="icon-cell">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </td>
                    <td>
                      Office no. 2, 1st floor, Tulsi Pooja Building, <br />
                      above Axis Bank, Sector 1, Plot 5 &amp; 7, Panvel <br />
                      Matheran road, New Panvel (east) - 410206, <br />
                      Navi Mumbai, Maharashtra, India
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Right Contact Form */}
            <RevealOnScroll animation="fadeInRight" className="mt-5 md:mt-0">
              {!submitted ? (
                <div>
                  <h3 className="mb-4">Contact Form</h3>
                  {error && (
                    <p
                      id="error"
                      className="text-white bg-[#EFC4C7] border border-[#D48186] px-4 py-2 text-[15px] mb-3"
                    >
                      {error}
                    </p>
                  )}

                  <form
                    className="contact-form"
                    id="contact_form_second"
                    name="contact_form_second"
                    onSubmit={handleSubmit}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          placeholder="Your Name"
                          name="review_name"
                          className="tpv-input"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Your Contact No"
                          name="review_phone"
                          className="tpv-input"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="email"
                          placeholder="Your Email Address"
                          name="review_mail"
                          className="tpv-input"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <textarea
                        className="tpv-textarea"
                        placeholder="Message"
                        name="review_msg"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    <div>
                      <button
                        type="submit"
                        className="tpv-btn btn-radius tpv-btn-primary"
                        data-text="Send Message"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="py-6">
                  <p
                    id="messagebox_success"
                    style={{ color: '#9f247c', fontSize: 15, fontWeight: 600 }}
                  >
                    Thank You! We&apos;ll contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-[#5cb85c] hover:bg-[#449d44] text-white px-5 py-2.5 rounded text-sm font-medium cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              )}
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* GOOGLE MAP EMBED */}
      <section className="tpv-section" style={{ paddingTop: 0 }}>
        <div className="tpv-container">
          <iframe
            title="Thakkar Popatlal Velji Sales Ltd. New Panvel Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.4922015467428!2d73.11919491489994!3d18.99802088713271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e84368ca3607%3A0x99d1d5fa610c5498!2sTulsi+Pooja+Housing+Co+Op+Society%2C+5%2F7%2C+Panvel+Matheran+Rd%2C+Sector-1%2C+New+Panvel+East%2C+Panvel%2C+Navi+Mumbai%2C+Maharashtra+410206!5e0!3m2!1sen!2sin!4v1535139498109"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
};
