import { ArrowUp } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolio';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="border-t border-neutral-900/10 dark:border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl glass-panel rounded-2xl px-6 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-sm font-bold tracking-[0.14em] text-neutral-950 dark:text-white">
            {DEVELOPER_INFO.brandName}
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {DEVELOPER_INFO.footerTagline}
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-500">
            {DEVELOPER_INFO.copyright}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-900/12 dark:border-white/15 bg-white/60 dark:bg-white/5 text-xs font-medium text-neutral-900 dark:text-white whitespace-nowrap shrink-0 hover:bg-white dark:hover:bg-white/10 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
