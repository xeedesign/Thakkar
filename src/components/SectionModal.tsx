import React, { useState } from 'react';
import { X, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { CLIENT_LOGOS, PageSectionKey } from '../types/navigation';

interface SectionModalProps {
  section: PageSectionKey;
  onClose: () => void;
  onNavigate: (section: PageSectionKey) => void;
}

const SECTION_META: Record<
  Exclude<PageSectionKey, 'home'>,
  { title: string; subtitle: string }
> = {
  about: {
    title: 'About Thakkar Popatlal Velji Sales Ltd.',
    subtitle: 'Three generations of trust in cement wholesaling & logistics since 1980',
  },
  'info-products': {
    title: 'Info On Our Products',
    subtitle: 'Ordinary Portland Cement (OPC), Portland Pozzolana Cement (PPC), and Bulk Cement',
  },
  brands: {
    title: 'Brands We Deal In',
    subtitle: 'Authorized wholesale distributor for India’s leading cement manufacturers',
  },
  certificates: {
    title: 'Products Test Certificate / Data Sheets',
    subtitle: 'Quality assurance and BIS standard compliance documentation',
  },
  services: {
    title: 'Our Services',
    subtitle: 'Clearing & Forwarding (C&F), Wholesale Distribution & Dedicated Logistics',
  },
  clients: {
    title: 'Our Happy Clients',
    subtitle: 'Trusted by premier real estate developers and infrastructure contractors across India',
  },
  enquiry: {
    title: 'Product Enquiry',
    subtitle: 'Request bulk pricing, brand availability, or technical specifications',
  },
  'new-customer': {
    title: 'New Customer Code Opening Requirements / Formats',
    subtitle: 'Checklist of documents required to open a trade account with TPV Sales Ltd.',
  },
  prices: {
    title: 'Product Prices',
    subtitle: 'Daily wholesale cement rates for Mumbai, Navi Mumbai, Panvel, and Raigad',
  },
  'order-online': {
    title: 'Order Online',
    subtitle: 'Submit your cement dispatch order for bags or bulk tanker delivery',
  },
  'work-with-us': {
    title: 'Work With Us',
    subtitle: 'Career opportunities in logistics, operations, sales, and administration',
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Reach our corporate office in New Panvel (East), Navi Mumbai',
  },
  feedback: {
    title: 'Feedback / Complaints',
    subtitle: 'Share your service feedback or lodge a delivery concern',
  },
};

export const SectionModal: React.FC<SectionModalProps> = ({
  section,
  onClose,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [brandOrGrade, setBrandOrGrade] = useState('OPC 53 Grade');
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (section === 'home') return null;

  const meta = SECTION_META[section];
  const isFormSection = [
    'enquiry',
    'order-online',
    'work-with-us',
    'contact',
    'feedback',
  ].includes(section);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide your name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setError('Please provide a valid 10-digit phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[2000] bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Header */}
        <div className="bg-[#1194db] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <h3 id="modal-title" className="text-white text-2xl font-semibold m-0">
              {meta.title}
            </h3>
            <p className="text-white/90 text-sm m-0 mt-1 leading-normal">
              {meta.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-white hover:bg-white/20 p-1.5 rounded transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 max-h-[75vh] overflow-y-auto text-[15px] text-[#333333]">
          {section === 'about' && (
            <div className="space-y-4">
              <p>
                Thakkar Popatlal Velji Sales Ltd. also known as TPV was started by{' '}
                <strong>Shri. Popatlal Velji Thakkar</strong> in the year 1980 to meet the
                growing demand for quality cement across Maharashtra.
              </p>
              <p>
                The company was taken to new heights by his two sons —{' '}
                <strong>Shri. Yogesh Thakkar</strong> &amp;{' '}
                <strong>Shri. Nitin Thakkar</strong> — establishing TPV as a premier
                wholesale cement distributor and developing the high-potential Raigad
                market.
              </p>
              <p>
                <strong>Shyam Thakkar</strong> (3rd Generation), son of Nitin Thakkar,
                joined the family enterprise in 2010, modernizing logistics, bulk
                handling, and pan-India corporate builder supply operations.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="bg-[#0855a1] hover:bg-[#1194db] text-white px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  Get Associated With Us
                </button>
              </div>
            </div>
          )}

          {section === 'info-products' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 p-4 bg-[#f3f5fa]">
                  <h4 className="text-lg font-semibold text-[#0855a1] mb-2">
                    OPC (43 &amp; 53 Grade)
                  </h4>
                  <p className="text-sm leading-relaxed m-0">
                    High early strength Ordinary Portland Cement suited for RCC bridges,
                    high-rise towers, precast elements, and heavy industrial structures.
                  </p>
                </div>
                <div className="border border-gray-200 p-4 bg-[#f3f5fa]">
                  <h4 className="text-lg font-semibold text-[#0855a1] mb-2">
                    PPC (Portland Pozzolana Cement)
                  </h4>
                  <p className="text-sm leading-relaxed m-0">
                    Superior long-term durability, low heat of hydration, and high resistance
                    against chemical and coastal corrosion.
                  </p>
                </div>
                <div className="border border-gray-200 p-4 bg-[#f3f5fa]">
                  <h4 className="text-lg font-semibold text-[#0855a1] mb-2">
                    PSC (Portland Slag Cement)
                  </h4>
                  <p className="text-sm leading-relaxed m-0">
                    Ideal for marine works, foundations, and mass concrete pours requiring
                    enhanced sulphate resistance.
                  </p>
                </div>
                <div className="border border-gray-200 p-4 bg-[#f3f5fa]">
                  <h4 className="text-lg font-semibold text-[#0855a1] mb-2">
                    Loose Bulk Cement (Bulkers)
                  </h4>
                  <p className="text-sm leading-relaxed m-0">
                    Dedicated pneumatic bulk tanker deliveries directly to RMC batching plants
                    and mega infrastructure project sites.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('enquiry')}
                  className="bg-[#0855a1] hover:bg-[#1194db] text-white px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  Request Product Quote
                </button>
              </div>
            </div>
          )}

          {section === 'brands' && (
            <div className="space-y-4">
              <p>
                TPV supplies genuine factory-sealed bags and bulk cement from India’s most
                trusted manufacturers:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  'Ambuja Cement',
                  'ACC Cement',
                  'Birla Shakti (Kesoram)',
                  'Vasavadatta Cement',
                  'The India Cements',
                  'Sanghi Cement',
                  'JK Cement',
                ].map((brand) => (
                  <div
                    key={brand}
                    className="border border-gray-200 bg-[#f3f5fa] px-4 py-3 text-center font-semibold text-[#121212] text-sm"
                  >
                    {brand}
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('order-online')}
                  className="bg-[#0855a1] hover:bg-[#1194db] text-white px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  Order Online
                </button>
              </div>
            </div>
          )}

          {section === 'certificates' && (
            <div className="space-y-4">
              <p>
                Every consignment dispatched by TPV is accompanied by manufacturer batch test
                certificates verifying compliance with IS 269 (OPC 43/53), IS 1489 (PPC),
                and IS 455 (PSC) standards.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>7-Day &amp; 28-Day Compressive Strength Reports</li>
                <li>Initial &amp; Final Setting Time Verification</li>
                <li>Fineness (Blaine’s Air Permeability) &amp; Soundness Data</li>
                <li>Batch-wise Week Number &amp; Plant Dispatch Traceability</li>
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('enquiry')}
                  className="bg-[#0855a1] hover:bg-[#1194db] text-white px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  Request Batch Certificate
                </button>
              </div>
            </div>
          )}

          {section === 'services' && (
            <div className="space-y-4">
              <p>
                With over four decades of industry expertise, TPV delivers end-to-end cement
                supply chain solutions:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>
                  <strong>Clearing &amp; Forwarding (C&amp;F) Operations:</strong> Strategic
                  railhead and godown handling across Panvel and Raigad.
                </li>
                <li>
                  <strong>Direct Factory-to-Site Logistics:</strong> Fleet of closed-body
                  trucks and pneumatic bulkers ensuring on-time site delivery.
                </li>
                <li>
                  <strong>Project Allocation Management:</strong> Assured continuous supply
                  for large builders, RMC plants, and government infrastructure contractors.
                </li>
              </ul>
            </div>
          )}

          {section === 'clients' && (
            <div className="space-y-4">
              <p>
                We are proud supply partners to leading construction, real estate, and
                infrastructure companies:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {CLIENT_LOGOS.map((client) => (
                  <div
                    key={client.name}
                    className="border border-gray-200 p-3 flex items-center justify-center bg-white"
                  >
                    <img
                      src={client.image}
                      alt={client.name}
                      className="max-h-16 w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'new-customer' && (
            <div className="space-y-4">
              <p>
                To open a new wholesale or institutional customer code with Thakkar Popatlal
                Velji Sales Ltd., please prepare the following documents:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Company Registration / Partnership Deed / Certificate of Incorporation</li>
                <li>GST Registration Certificate &amp; PAN Card Copy</li>
                <li>Authorized Signatory KYC (Aadhaar / PAN) &amp; Board Resolution</li>
                <li>Cancelled Cheque &amp; Bank Solvency / Reference Details</li>
                <li>Site Delivery Address &amp; Unloading Contact Details</li>
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="bg-[#0855a1] hover:bg-[#1194db] text-white px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  Submit Onboarding Request
                </button>
              </div>
            </div>
          )}

          {section === 'prices' && (
            <div className="space-y-4">
              <p>
                Wholesale cement prices vary daily by brand, grade (OPC 43 / OPC 53 / PPC),
                delivery location, and order volume (bag vs. bulk tanker).
              </p>
              <div className="bg-[#f3f5fa] border border-gray-200 p-4 text-sm">
                For today’s exact landed rate at your site in Mumbai, Navi Mumbai, Panvel,
                Thane, or Raigad, call <strong>02227453346</strong> or submit a quick rate
                enquiry.
              </div>
              <button
                type="button"
                onClick={() => onNavigate('enquiry')}
                className="bg-[#0855a1] hover:bg-[#1194db] text-white px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
              >
                Get Today’s Rate
              </button>
            </div>
          )}

          {isFormSection && (
            <div>
              {section === 'contact' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-[#f3f5fa] p-4 border border-gray-200 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#0855a1] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-[#121212]">Phone</div>
                      <div>02227453346</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#0855a1] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-[#121212]">Email</div>
                      <div>info@thakkarcement.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0855a1] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-[#121212]">Office</div>
                      <div>New Panvel (East) - 410206, Navi Mumbai</div>
                    </div>
                  </div>
                </div>
              )}

              {submitted ? (
                <div className="bg-[#f3f5fa] border border-[#1194db] p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#0855a1] mx-auto" />
                  <h4 className="text-xl font-semibold text-[#121212]">
                    Thank You! We’ll contact you shortly.
                  </h4>
                  <p className="text-sm text-[#333333] m-0">
                    Your {meta.title.toLowerCase()} request has been received by our Panvel
                    desk. For urgent dispatch assistance, call 02227453346.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 bg-[#0855a1] hover:bg-[#1194db] text-white px-6 py-2.5 text-sm font-semibold uppercase cursor-pointer"
                  >
                    Return to Home
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-2.5 text-sm">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name / Company"
                        className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#1194db]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#1194db]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile or landline"
                        className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#1194db]"
                      />
                    </div>
                    {(section === 'enquiry' || section === 'order-online') && (
                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                          Cement Grade / Quantity
                        </label>
                        <div className="flex gap-2">
                          <select
                            value={brandOrGrade}
                            onChange={(e) => setBrandOrGrade(e.target.value)}
                            className="w-1/2 border border-gray-300 px-2.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#1194db]"
                          >
                            <option value="OPC 53 Grade">OPC 53 Grade</option>
                            <option value="OPC 43 Grade">OPC 43 Grade</option>
                            <option value="PPC">PPC</option>
                            <option value="PSC">PSC</option>
                            <option value="Bulk Tanker">Bulk Tanker</option>
                          </select>
                          <input
                            type="text"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            placeholder="Bags / MT"
                            className="w-1/2 border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#1194db]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                      Message / Delivery Location
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Enter delivery location, preferred brand, or query details..."
                      className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#1194db]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#0855a1] hover:bg-[#1194db] text-white px-7 py-3 text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
