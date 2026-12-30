import { useEffect, useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { EXPRESSIONS, ORGANIZATIONS, PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { WaveDivider } from './WaveDivider';

export function AboutSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTapPaused, setIsTapPaused] = useState(false);
  const [activeOrgId, setActiveOrgId] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');

  const isPaused = isHovered || isTapPaused;

  useEffect(() => {
    if (isPaused) return;
    const intervalId = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % EXPRESSIONS.length);
    }, 800);
    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  return (
    <>
      <section id="tentang" className="bg-surface text-on-surface w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 flex flex-col gap-16">
          <div className="grid grid-cols-12 items-start gap-8 lg:gap-16">
            <div className="col-span-12 md:col-span-5">
              <div
                role="button"
                tabIndex={0}
                aria-pressed={isPaused}
                aria-label="Foto ekspresi Rahma. Arahkan kursor atau ketuk untuk berhenti dan lanjut."
                onPointerDown={(e) => {
                  lastPointerTypeRef.current = e.pointerType;
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    setIsHovered(true);
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') {
                    setIsHovered(false);
                  }
                }}
                onClick={() => {
                  if (lastPointerTypeRef.current !== 'mouse') {
                    setIsTapPaused((prev) => !prev);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsTapPaused((prev) => !prev);
                  }
                }}
                className="relative rounded-3xl overflow-hidden bg-surface-card border border-clay shadow-xl aspect-[3/4] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {EXPRESSIONS.map((expr, idx) => (
                  <SafeImage
                    key={expr.id}
                    src={expr.image}
                    alt={expr.alt}
                    fallbackTitle="Rachmah Nur Chotimah"
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-200 ease-in-out ${
                      idx === currentIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="col-span-12 md:col-span-7 flex flex-col items-start gap-6 sm:gap-7">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl sm:text-[56px] text-primary leading-none tabular-nums">
                  01
                </span>
                <h2 className="font-headline text-5xl sm:text-[56px] text-on-surface leading-none">
                  TENTANG
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                <p className="font-body text-lg leading-[1.7] text-on-surface max-w-prose text-pretty">
                  {PROFILE.aboutParagraphs[0]}
                </p>
                <p className="font-body text-base leading-[1.65] text-on-surface/90 max-w-prose text-pretty">
                  {PROFILE.aboutParagraphs[1]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold text-on-surface/85">
                {PROFILE.aboutTags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide ${tag.bg}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              <div className="w-full rounded-3xl bg-surface-card border border-clay p-6 flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-clear-sky/45 text-deep-ocean shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold text-on-surface">
                    {PROFILE.education.program} — {PROFILE.education.institution}
                  </h3>
                  <p className="text-xs font-semibold text-primary tabular-nums">
                    {PROFILE.education.period} · {PROFILE.education.gpa}
                  </p>
                  <p className="text-sm text-on-surface/80 leading-relaxed pt-1">
                    {PROFILE.education.focus}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-clay pt-10 flex flex-col gap-6">
            <h3 className="font-headline text-3xl text-on-surface leading-none">
              Pengalaman Organisasi & Kepanitiaan
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {ORGANIZATIONS.map((org) => {
                const isActive = activeOrgId === org.id;
                return (
                  <article
                    key={org.id}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    onClick={() =>
                      setActiveOrgId((prev) => (prev === org.id ? null : org.id))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveOrgId((prev) => (prev === org.id ? null : org.id));
                      }
                    }}
                    className={`bg-surface-card border border-clay rounded-2xl p-6 flex flex-col justify-between gap-4 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(18,40,75,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? '-translate-y-2 scale-[1.02] shadow-[0_20px_40px_rgba(18,40,75,0.18)]'
                        : 'shadow-sm'
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-semibold text-primary tabular-nums">
                        {org.period}
                      </span>
                      <h4 className="text-base font-bold text-on-surface leading-snug">
                        {org.organization}
                      </h4>
                      <p className="text-sm font-medium text-on-surface/75">
                        {org.role}
                      </p>
                    </div>

                    <ul className="flex flex-col gap-2 text-sm text-on-surface/80 leading-relaxed border-t border-clay/60 pt-3">
                      {org.highlights.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider variant="cream-to-ocean" />
    </>
  );
}
