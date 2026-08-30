import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(
        window.scrollY > 500
      );
    };

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      );
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.10] bg-[#171717]/95 text-white shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:bg-brand-primary hover:shadow-brand-primary/20 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-[#090909] active:translate-y-0 sm:bottom-7 sm:right-7"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
};