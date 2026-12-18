import React, { useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
  children: React.ReactNode;
  animation: 'fadeInLeft' | 'fadeInRight' | 'bounceIn';
  delayMs?: number;
  className?: string;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  animation,
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const animClass = visible
    ? animation === 'fadeInLeft'
      ? 'anim-fadeInLeft'
      : animation === 'fadeInRight'
        ? 'anim-fadeInRight'
        : 'anim-bounceIn'
    : 'anim-hidden';

  return (
    <div
      ref={ref}
      className={`${animClass} ${className}`}
      style={visible && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};
