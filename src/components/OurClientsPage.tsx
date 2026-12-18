import React from 'react';
import { SubpageHeader } from './SubpageHeader';
import { PageSectionKey } from '../types/navigation';

interface OurClientsPageProps {
  onNavigate: (section: PageSectionKey) => void;
}

const CLIENT_GRID_ROWS: { name: string; image: string }[][] = [
  [
    { name: 'B.G. Shirke Construction Technology', image: '/images/home/home-client/shirke.png' },
    { name: 'J.M. Mhatre Infra', image: '/images/home/home-client/jm-mahtre.png' },
    { name: 'TPIL', image: '/images/client/img13.png' },
  ],
  [
    { name: 'J. Kumar Infraprojects', image: '/images/home/home-client/j-kumar.png' },
    { name: 'Regency Group', image: '/images/client/img5.png' },
    { name: 'Mohan Group', image: '/images/home/home-client/mohan.png' },
  ],
  [
    { name: 'Tata Housing', image: '/images/home/home-client/tata-housing.png' },
    { name: 'Godrej Properties', image: '/images/home/home-client/godarej.png' },
    { name: 'Panvelkar Group', image: '/images/home/home-client/panvelkar.png' },
  ],
  [
    { name: 'Patel RP Realty', image: '/images/home/home-client/patelrprealty.png' },
    { name: 'AO Realty', image: '/images/home/home-client/Ao-realty.png' },
  ],
];

export const OurClientsPage: React.FC<OurClientsPageProps> = ({ onNavigate }) => {
  return (
    <>
      <SubpageHeader
        title="Our Clients"
        breadcrumbLabel="Our Clients"
        onNavigate={onNavigate}
      />

      {/* CASES CONTENT */}
      <section style={{ padding: '0 0 60px 0' }}>
        <div className="tpv-container text-center" style={{ marginBottom: 50 }} />

        <div className="tpv-container">
          {CLIENT_GRID_ROWS.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className={`grid grid-cols-1 md:grid-cols-3 gap-[30px] ${
                rowIdx > 0 ? 'mt-[20px]' : ''
              }`}
            >
              {row.map((client) => (
                <div key={client.name}>
                  <div className="imgbox">
                    <a
                      href="#our-clients"
                      onClick={(e) => e.preventDefault()}
                      aria-label={client.name}
                    >
                      <img
                        src={client.image}
                        alt={client.name}
                        className="w-full h-auto block"
                        referrerPolicy="no-referrer"
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
