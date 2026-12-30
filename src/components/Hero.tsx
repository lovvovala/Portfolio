import { ArrowDown, Mail } from 'lucide-react';
import { PORTFOLIO_ASSETS, PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { WaveDivider } from './WaveDivider';

interface HeroProps {
  onOpenContact: (presetTopic?: string) => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  return (
    <section
      id="top"
      className="hero-ocean-gradient relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between"
    >
      <div
        aria-hidden="true"
        className="hero-glow-pink pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full"
      />
      <div
        aria-hidden="true"
        className="hero-glow-matcha pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full"
      />

      <main className="relative z-20 flex-1 w-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-start md:justify-between pt-[100px] sm:pt-28 lg:pt-32">
        <div className="w-full flex flex-col">
          <div className="relative z-30 w-full grid grid-cols-12 items-start gap-4 sm:gap-6">
            <div className="col-span-12 md:col-span-5 flex flex-col items-start gap-2">
              <span className="inline-flex items-center bg-secondary text-deep-ocean px-4 py-1.5 rounded-full font-label text-xs font-semibold tracking-wider">
                {PROFILE.roleLeft.badge}
              </span>
              <p className="font-body text-sm sm:text-base text-cream/95 max-w-sm">
                {PROFILE.roleLeft.caption}
              </p>
            </div>

            <div className="hidden md:block md:col-span-2" />

            <div className="col-span-12 md:col-span-5 flex flex-col items-start md:items-end text-left md:text-right gap-2">
              <span className="inline-flex items-center bg-tertiary text-deep-ocean px-4 py-1.5 rounded-full font-label text-xs font-semibold tracking-wider">
                {PROFILE.roleRight.badge}
              </span>
              <p className="font-body text-sm sm:text-base text-cream/95 max-w-sm">
                {PROFILE.roleRight.caption}
              </p>
            </div>
          </div>

          <div className="relative w-full flex flex-col mt-6 sm:mt-8">
            <div className="relative z-30 w-full flex items-center justify-start px-1 sm:px-3">
              <span className="rahma-script text-secondary select-none -mb-3 sm:-mb-7 drop-shadow-sm">
                {PROFILE.scriptName}
              </span>
            </div>

            <div className="relative z-10 w-full flex justify-center">
              <h1 className="jade-portfolio-word font-display text-cream text-center select-none w-full tracking-wide">
                {PROFILE.heroTitle}
              </h1>
            </div>
          </div>
        </div>

        <div className="relative z-20 flex justify-center -mt-11 sm:-mt-12 md:mt-0 md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0">
          <div className="character-mobile-fade inline-flex justify-center max-w-full px-2 pt-1 md:p-0">
            <SafeImage
              src={PORTFOLIO_ASSETS.heroCutout}
              alt="Karakter 3D Rachmah Nur Chotimah (Rahma)"
              fallbackTitle="Rahma"
              fallbackClassName="rounded-t-full bg-deep-ocean/40 text-cream h-[350px] w-[240px]"
              className="character-cutout h-[350px] sm:h-[400px] md:h-[520px] lg:h-[620px] w-auto max-w-full object-contain object-bottom select-none mb-0 md:-mb-4"
            />
          </div>
        </div>

        <div className="relative z-30 w-full grid grid-cols-12 items-end gap-6 pb-20 sm:pb-24 pt-4 md:pt-28 lg:pt-36">
          <div className="col-span-12 md:col-span-4">
            <p className="font-body text-sm sm:text-base leading-relaxed text-cream text-pretty max-w-xs sm:max-w-sm">
              {PROFILE.heroIntro}
            </p>
          </div>

          <div className="hidden md:block md:col-span-3" />

          <div className="col-span-12 md:col-span-5 flex flex-wrap items-center justify-start md:justify-end gap-3">
            <a
              href="#karya"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-deep-ocean hover:bg-tertiary hover:text-deep-ocean px-6 py-3.5 rounded-full font-label text-xs sm:text-[13px] font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <span>Lihat karyaku</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onOpenContact('Magang')}
              className="inline-flex items-center justify-center gap-2 bg-deep-ocean/75 border border-cream/35 text-cream hover:bg-deep-ocean px-6 py-3.5 rounded-full font-label text-xs sm:text-[13px] font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <span>Hubungi aku</span>
              <Mail className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </main>

      <WaveDivider variant="hero-bottom" />
    </section>
  );
}
