import { useEffect, useState } from 'react';
import { Hand, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenContact: (presetTopic?: string) => void;
}

const NAV_LINKS = [
  { id: 'tentang', href: '#tentang', label: 'Tentang' },
  { id: 'skill', href: '#skill', label: 'Skill' },
  { id: 'karya', href: '#karya', label: 'Karya' },
  { id: 'tulisan', href: '#tulisan', label: 'Tulisan' },
  { id: 'kontak', href: '#kontak', label: 'Kontak' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const heroEl = document.getElementById('top');
    const sectionElements = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const visibleSections = new Map<string, boolean>();

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 24) {
        setActiveSection('kontak');
        return;
      }

      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        if (heroRect.bottom > window.innerHeight * 0.45) {
          setActiveSection(null);
          return;
        }
      }

      const activeFromObserver = NAV_LINKS.find((link) =>
        visibleSections.get(link.id)
      );

      if (activeFromObserver) {
        setActiveSection(activeFromObserver.id);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleSections.set(entry.target.id, entry.isIntersecting);
        }
        updateActive();
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      }
    );

    if (heroEl) {
      observer.observe(heroEl);
    }
    sectionElements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      updateActive();
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  const activeLabel =
    NAV_LINKS.find((link) => link.id === activeSection)?.label ?? null;

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4 sm:pt-6 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <nav
          aria-label="Navigasi utama"
          className={`rounded-full pl-5 sm:pl-7 pr-2 sm:pr-2.5 py-2 flex items-center justify-between gap-2 sm:gap-6 transition-all duration-200 ${
            scrolled ? 'glass-pill-scrolled' : 'glass-pill'
          }`}
        >
          <a
            href="#top"
            onClick={() => {
              setActiveSection(null);
              setMobileOpen(false);
            }}
            className="font-headline text-2xl tracking-wider text-cream leading-none hover:text-secondary transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream rounded-sm"
          >
            {PROFILE.brand}
          </a>

          <ul className="hidden md:flex items-center gap-1.5 lg:gap-2.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href} className="flex items-center">
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative font-label text-[13px] font-semibold tracking-wider px-3.5 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
                      isActive
                        ? 'bg-[#F7C6CF] text-[#12284B]'
                        : 'text-cream/95 hover:text-cream after:content-[""] after:absolute after:left-3.5 after:right-3.5 after:bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#A8C9A0] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {activeLabel && !mobileOpen && (
            <span
              aria-live="polite"
              className="md:hidden flex-1 text-center font-label text-xs font-semibold tracking-wider text-secondary truncate px-2 transition-opacity duration-200"
            >
              {activeLabel}
            </span>
          )}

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
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F7C6CF] text-[#12284B]'
                      : 'text-cream hover:bg-white/10 hover:underline hover:decoration-[#A8C9A0] hover:decoration-2 hover:underline-offset-4'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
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
