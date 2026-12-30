import { useEffect, useState } from 'react';
import { Hand, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenContact: (presetTopic?: string) => void;
}

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#skill', label: 'Skill' },
  { href: '#karya', label: 'Karya' },
  { href: '#tulisan', label: 'Tulisan' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4 sm:pt-6 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <nav
          aria-label="Navigasi utama"
          className={`rounded-full pl-5 sm:pl-7 pr-2 sm:pr-2.5 py-2 flex items-center justify-between gap-4 sm:gap-8 transition-all duration-200 ${
            scrolled ? 'glass-pill-scrolled' : 'glass-pill'
          }`}
        >
          <a
            href="#top"
            className="font-headline text-2xl tracking-wider text-cream leading-none hover:text-secondary transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream rounded-sm"
          >
            {PROFILE.brand}
          </a>

          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="flex items-center">
                <a
                  href={link.href}
                  className="font-label text-[13px] font-semibold text-cream/95 hover:text-secondary tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream rounded-sm py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenContact('Magang')}
              className="hidden sm:inline-flex items-center gap-1.5 bg-tertiary text-deep-ocean hover:bg-secondary px-4 py-2 rounded-full font-label text-xs font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <Hand className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{PROFILE.statusLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-cream hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="md:hidden mt-2 glass-pill-scrolled rounded-3xl p-4 flex flex-col gap-1 animate-modal-enter">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-4 py-3 rounded-2xl text-sm font-semibold text-cream hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact('Magang');
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-tertiary text-deep-ocean hover:bg-secondary px-4 py-3 rounded-full text-xs font-semibold tracking-wider transition-colors cursor-pointer"
            >
              <Hand className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.statusLabel}</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
