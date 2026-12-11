import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function CarouselSection({ label, children }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanPrev(scrollLeft > 8);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    const track = trackRef.current;
    if (!track) return;

    const ro = new ResizeObserver(updateScrollState);
    ro.observe(track);
    return () => ro.disconnect();
  }, [updateScrollState, children]);

  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(240, Math.floor(track.clientWidth * 0.65));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: reduced ? 'auto' : 'smooth',
    });
    setStatusMsg(direction === 'next' ? `Scrolled ${label} forward` : `Scrolled ${label} backward`);
  };

  return (
    <div
      className="carousel-wrapper"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      {canPrev && (
        <button
          type="button"
          className="carousel-nav-btn carousel-nav-prev"
          onClick={() => scrollTrack('prev')}
          aria-label={`Previous ${label}`}
        >
          <ChevronLeft size={18} strokeWidth={2.2} />
        </button>
      )}

      <div
        ref={trackRef}
        className="carousel-track"
        tabIndex={0}
        role="group"
        aria-label={`${label} items`}
        onScroll={updateScrollState}
      >
        {children}
      </div>

      {canNext && (
        <button
          type="button"
          className="carousel-nav-btn carousel-nav-next"
          onClick={() => scrollTrack('next')}
          aria-label={`Next ${label}`}
        >
          <ChevronRight size={18} strokeWidth={2.2} />
        </button>
      )}

      <p className="visually-hidden" role="status" aria-live="polite">
        {statusMsg}
      </p>
    </div>
  );
}
