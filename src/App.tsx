import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { StickySideTabs } from './components/StickySideTabs';
import { HeroSlider } from './components/HeroSlider';
import { WelcomeSection } from './components/WelcomeSection';
import { ProductsServicesSection } from './components/ProductsServicesSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactBarAndFooter } from './components/ContactBarAndFooter';
import { AboutUsPage } from './components/AboutUsPage';
import { OurClientsPage } from './components/OurClientsPage';
import { WorkWithUsPage } from './components/WorkWithUsPage';
import { ContactUsPage } from './components/ContactUsPage';
import { SectionModal } from './components/SectionModal';
import { PageSectionKey } from './types/navigation';
import { initSmoothScroll } from './smoothScroll';
import { initEntrance } from './entrance';

type StandalonePageKey = 'home' | 'about' | 'clients' | 'work-with-us' | 'contact';

const STANDALONE_PAGES: StandalonePageKey[] = [
  'home',
  'about',
  'clients',
  'work-with-us',
  'contact',
];

const HASH_TO_PAGE: Record<string, StandalonePageKey> = {
  '#home': 'home',
  '#about-us': 'about',
  '#our-clients': 'clients',
  '#work-with-us': 'work-with-us',
  '#contact-us': 'contact',
};

const PAGE_TO_HASH: Record<StandalonePageKey, string> = {
  home: '',
  about: '#about-us',
  clients: '#our-clients',
  'work-with-us': '#work-with-us',
  contact: '#contact-us',
};

function isStandalonePage(section: PageSectionKey): section is StandalonePageKey {
  return (STANDALONE_PAGES as string[]).includes(section);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<StandalonePageKey>(() => {
    const hash = window.location.hash;
    return HASH_TO_PAGE[hash] || 'home';
  });
  const [modalSection, setModalSection] = useState<PageSectionKey | null>(null);
  const [isSmallHeader, setIsSmallHeader] = useState(false);
  const [isHeaderActive, setIsHeaderActive] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => initSmoothScroll(), []);
  useEffect(() => initEntrance(), []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setShowScrollTop(y >= 100);
      if (y >= 250) {
        setIsSmallHeader(true);
        setIsHeaderActive(y >= 350);
      } else {
        setIsSmallHeader(false);
        setIsHeaderActive(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = HASH_TO_PAGE[window.location.hash] || 'home';
      setCurrentPage(next);
      setModalSection(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (section: PageSectionKey) => {
    if (isStandalonePage(section)) {
      setModalSection(null);
      setCurrentPage(section);
      const targetHash = PAGE_TO_HASH[section];
      if (targetHash) {
        window.history.pushState(null, '', targetHash);
      } else {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setModalSection(section);
    }
  };

  const bodyWrapperClasses = [
    'fixed-header',
    isSmallHeader ? 'smallHeader' : '',
    isHeaderActive ? 'active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={bodyWrapperClasses}>
      <StickySideTabs showScrollTop={showScrollTop} onNavigate={handleNavigate} />

      <Header activeSection={currentPage} onNavigate={handleNavigate} />

      <main>
        {currentPage === 'home' && (
          <>
            <HeroSlider />
            <WelcomeSection onNavigate={handleNavigate} />
            <ProductsServicesSection onNavigate={handleNavigate} />
            <ClientsSection />
          </>
        )}
        {currentPage === 'about' && <AboutUsPage onNavigate={handleNavigate} />}
        {currentPage === 'clients' && <OurClientsPage onNavigate={handleNavigate} />}
        {currentPage === 'work-with-us' && <WorkWithUsPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactUsPage onNavigate={handleNavigate} />}

        <ContactBarAndFooter onNavigate={handleNavigate} />
      </main>

      {modalSection && (
        <SectionModal
          key={modalSection}
          section={modalSection}
          onClose={() => setModalSection(null)}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}
