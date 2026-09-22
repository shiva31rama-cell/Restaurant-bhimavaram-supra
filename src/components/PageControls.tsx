import React from "react";
import { ArrowDown, ArrowUp, RefreshCw } from "lucide-react";

export const PageControls: React.FC = () => {
  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const goBottom = () =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  const refresh = () => window.location.reload();

  return (
    <div
      className="fixed right-2 top-[112px] z-[65] flex items-center gap-1.5 rounded-full border border-[#eadfd7] bg-white/95 p-1 shadow-[0_6px_20px_rgba(73,37,24,.14)] sm:right-4 sm:top-[118px]"
      aria-label="Page controls"
    >
      <button
        type="button"
        onClick={goTop}
        aria-label="Go to top"
        title="Go to top"
        className="page-control-button page-control-button--primary"
        style={{ width: 32, height: 32 }}
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={goBottom}
        aria-label="Go to bottom"
        title="Go to bottom"
        className="page-control-button page-control-button--primary"
        style={{ width: 32, height: 32 }}
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={refresh}
        aria-label="Refresh menu"
        title="Refresh menu"
        className="page-control-button page-control-button--refresh"
        style={{ width: 32, height: 32 }}
      >
        <RefreshCw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
