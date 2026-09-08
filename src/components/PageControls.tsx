import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, RefreshCw } from 'lucide-react';

export const PageControls: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 220);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const goBottom = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  const refresh = () => window.location.reload();

  return (
    <div className="fixed bottom-[5.5rem] right-3 z-[70] flex flex-col gap-1.5 sm:bottom-24 sm:right-5" aria-label="Page controls">
      {visible && (
        <>
          <button type="button" onClick={goTop} aria-label="Go to top" title="Go to top" className="page-control-button page-control-button--primary">
            <ArrowUp className="h-4 w-4" />
          </button>
          <button type="button" onClick={goBottom} aria-label="Go to bottom" title="Go to bottom" className="page-control-button page-control-button--primary">
            <ArrowDown className="h-4 w-4" />
          </button>
        </>
      )}
      <button type="button" onClick={refresh} aria-label="Refresh menu" title="Refresh menu" className="page-control-button page-control-button--refresh">
        <RefreshCw className="h-4 w-4" />
      </button>
    </div>
  );
};
