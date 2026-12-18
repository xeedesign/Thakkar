import React, { useEffect, useState } from 'react';
import { RevealOnScroll } from './RevealOnScroll';
import { CLIENT_LOGOS } from '../types/navigation';

export const ClientsSection: React.FC = () => {
  const [slidesToShow, setSlidesToShow] = useState(6);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  useEffect(() => {
    const updateSlidesToShow = () => {
      const width = window.innerWidth;
      if (width < 520) {
        setSlidesToShow(3);
      } else if (width < 768) {
        setSlidesToShow(4);
      } else {
        setSlidesToShow(6);
      }
    };

    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setEnableTransition(true);
      setCurrentIndex((prev) => prev + 1);
    }, 1800);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentIndex === CLIENT_LOGOS.length) {
      const resetTimer = window.setTimeout(() => {
        setEnableTransition(false);
        setCurrentIndex(0);
      }, 550);
      return () => window.clearTimeout(resetTimer);
    }
  }, [currentIndex]);

  const extendedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS.slice(0, slidesToShow)];
  const slideWidthPct = 100 / slidesToShow;

  return (
    <>
      {/* Parallax Our Happy Clients Banner */}
      <section className="different-services text-center parallax">
        <div className="bg-overlay" />
        <div className="tpv-container">
          <RevealOnScroll animation="bounceIn" className="heading">
            <h1 className="color-white">Our Happy Clients</h1>
          </RevealOnScroll>
        </div>
      </section>

      {/* Overlapping White Logo Carousel Box */}
      <section className="clients-wrapper-section">
        <div className="tpv-container">
          <div className="slider-box text-center">
            <div className="overflow-hidden w-full">
              <div
                className="flex items-center"
                style={{
                  transform: `translate3d(-${currentIndex * slideWidthPct}%, 0, 0)`,
                  transition: enableTransition ? 'transform 500ms ease' : 'none',
                }}
              >
                {extendedLogos.map((client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    className="shrink-0 px-4"
                    style={{ width: `${slideWidthPct}%` }}
                  >
                    <img
                      src={client.image}
                      alt={client.name}
                      className="w-full h-auto block mx-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
