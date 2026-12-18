import React from 'react';
import { SubpageHeader } from './SubpageHeader';
import { RevealOnScroll } from './RevealOnScroll';
import { PageSectionKey } from '../types/navigation';

interface AboutUsPageProps {
  onNavigate: (section: PageSectionKey) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
  return (
    <>
      <SubpageHeader
        title="About Us"
        breadcrumbLabel="About Us"
        onNavigate={onNavigate}
      />

      {/* COMPANY OVERVIEW */}
      <section className="tpv-section" style={{ paddingTop: 50 }}>
        <div className="tpv-container">
          <div className="max-w-[780px] mx-auto text-center">
            <h2>Company overview</h2>
            <img
              src="/images/about/img1.jpg"
              alt="Thakkar Popatlal Velji Sales Ltd. Company Overview"
              className="w-full h-auto block mt-[30px]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="tpv-container" style={{ marginTop: 30 }}>
          <RevealOnScroll animation="fadeInLeft">
            <div style={{ height: 10 }} />
            <p className="text-[16px] text-[#333333]">
              Thakkar Popatlal Velji Sales Ltd. also known as TPV was started by Shri.
              Popatlal Velji Thakkar in year 1980. Company taken to new heights by his two
              sons - Shri. Yogesh Thakkar &amp; Shri. Nitin Thakkar. Shyam Thakkar (3rd
              Generation) - son of Nitin Thakkar has also joined the family business from
              year 2010 and has been supporting the business.
              <br />
              <br />
              TPV is a name to reckon with in the cement wholesale industry and has been
              able to serve market with almost 70,000 MT of Cement every month.Catering
              majorly to Mumbai, Navi Mumbai &amp; Raigad market for clientele base of
              Retailers, sub dealers, Builders, Infrastructure govt contractors.
              <br />
              <br />
              Having wide experience over the years in serving construction market, TPV has
              been able to add new line of products like Blocks, GGBS, Admixtures,
              Chemicals and other allied products. Furthermore, company has also been able
              to spread in other line of business like Clearing &amp; Forwarding, Logistics,
              and Real Estate development.
            </p>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
};
