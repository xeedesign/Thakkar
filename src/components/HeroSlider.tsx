import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../types/navigation';

export const HeroSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [dir, setDir] = useState<'next' | 'prev'>('next');
  const [touchX, setTouchX] = useState<number | null>(null);

  const show = (to: number, way: 'next' | 'prev') => {
    if (to === activeIndex) return;
    setLeaving(activeIndex);
    setDir(way);
    setActiveIndex(to);
  };

  const total = HERO_SLIDES.length;
  const goPrev = () => show((activeIndex - 1 + total) % total, 'prev');
  const goNext = () => show((activeIndex + 1) % total, 'next');

  // Restarts after every slide change, so a manual move gets the full 5 seconds.
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(goNext, 5000);
    return () => window.clearTimeout(timer);
  }, [paused, activeIndex]);

  return (
    <section id="first-slider" className="cd-hero">
      <div
        className="carousel-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX === null) return;
          const moved = e.changedTouches[0].clientX - touchX;
          if (moved < -40) goNext();
          if (moved > 40) goPrev();
          setTouchX(null);
        }}
      >
        {/* Indicators */}
        <ol className="carousel-indicators-custom" aria-label="Slide indicators">
          {HERO_SLIDES.map((slide, idx) => (
            <li key={slide.id}>
              <button
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                className={idx === activeIndex ? 'active' : ''}
                onClick={() => show(idx, idx > activeIndex ? 'next' : 'prev')}
              />
            </li>
          ))}
        </ol>

        {/* Slides */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`carousel-slide ${isActive ? `active in-${dir}` : idx === leaving ? `out-${dir}` : ''}`}
              style={{ backgroundImage: `url('${slide.image}')` }}
              aria-hidden={!isActive}
            >
              <div className="cd-full-width">
                <div className="tpv-container">
                  {isActive && (
                    <div key={`anim-${activeIndex}`}>
                      <h3 className="anim-bounceInDown">{slide.title}</h3>
                      {slide.subtitle && (
                        <h4 className="anim-bounceInUp">{slide.subtitle}</h4>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Left & Right Controls */}
        <button
          type="button"
          className="carousel-control-custom left"
          aria-label="Previous slide"
          onClick={goPrev}
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          type="button"
          className="carousel-control-custom right"
          aria-label="Next slide"
          onClick={goNext}
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
};
