import React, { useState, useRef, useEffect } from 'react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const scrollPosRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollPosRef.current = window.scrollY;
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions" id="floating-actions">
      <button
        className={`floating-btn ${showScrollTop ? 'visible' : 'hidden'}`}
        id="floating-scroll-top"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
}
