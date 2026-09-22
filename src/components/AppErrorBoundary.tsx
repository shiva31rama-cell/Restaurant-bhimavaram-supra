import React from "react";

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}
interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Suprabhath menu runtime error:", error);
  }

  handleRetry = () => {
    // A hard reload also re-runs the Vite/Cloudflare-delivered bundle, which
    // recovers from a stale or partially failed client-side module state.
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="grid min-h-screen place-items-center bg-[#fffaf7] px-5 text-center text-[#35251f]">
        <section className="w-full max-w-sm rounded-2xl border border-[#eadfd7] bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#bd3024]">
            Suprabhath Digital Menu
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold">
            The menu needs a quick refresh
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#8c6d5f]">
            A temporary browser error occurred. Your saved cart is kept
            separately when browser storage is available.
          </p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="mt-5 rounded-full bg-[#bd3024] px-5 py-3 text-sm font-bold text-white"
          >
            Refresh menu
          </button>
        </section>
      </main>
    );
  }
}
