import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface text-on-surface border-t border-clay w-full">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-display text-2xl text-on-surface tracking-wider leading-none">
            {PROFILE.brand}
          </span>
          <span className="font-body text-xs sm:text-[13px] text-on-surface/75">
            © 2026 Rachmah Nur Chotimah · Politeknik Negeri Malang.
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-primary tracking-wider hover:underline cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
        >
          <span>Kembali ke atas</span>
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
