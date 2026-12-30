import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  FileText,
  BookOpen,
  X,
} from 'lucide-react';
import {
  DESIGN_GALLERY,
  WEB_LINKS,
  WRITING_WORKS,
  type SkillId,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface SkillModalProps {
  skillId: SkillId | null;
  onClose: () => void;
}

const SKILL_META: Record<SkillId, { title: string; subtitle: string; icon: 'book' | 'globe' | 'file' }> = {
  desain: {
    title: 'Galeri Desain & Analisis',
    subtitle: 'Balik halaman untuk melihat koleksi karya UI, poster, dan kolase.',
    icon: 'book',
  },
  web: {
    title: 'Daftar Web & Database',
    subtitle: 'Tautan langsung aplikasi web yang pernah dikerjakan beserta tipe proyeknya.',
    icon: 'globe',
  },
  penulisan: {
    title: 'Karya Tulis & Dokumentasi',
    subtitle: 'Kumpulan karya tulis, konsep inovasi, dan dokumentasi proyek dari CV.',
    icon: 'file',
  },
};

export function SkillModal({ skillId, onClose }: SkillModalProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [flipKey, setFlipKey] = useState(0);

  useEffect(() => {
    if (skillId === 'desain') {
      setPageIndex(0);
      setFlipDirection('next');
      setFlipKey((k) => k + 1);
    }
  }, [skillId]);

  useEffect(() => {
    if (skillId !== 'desain') return;

    const handleArrow = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setFlipDirection('next');
        setPageIndex((prev) => (prev + 1) % DESIGN_GALLERY.length);
        setFlipKey((k) => k + 1);
      } else if (e.key === 'ArrowLeft') {
        setFlipDirection('prev');
        setPageIndex((prev) => (prev - 1 + DESIGN_GALLERY.length) % DESIGN_GALLERY.length);
        setFlipKey((k) => k + 1);
      }
    };

    window.addEventListener('keydown', handleArrow);
    return () => window.removeEventListener('keydown', handleArrow);
  }, [skillId]);

  if (!skillId) return null;

  const meta = SKILL_META[skillId];
  const currentDesign = DESIGN_GALLERY[pageIndex];

  const handleNextPage = () => {
    setFlipDirection('next');
    setPageIndex((prev) => (prev + 1) % DESIGN_GALLERY.length);
    setFlipKey((k) => k + 1);
  };

  const handlePrevPage = () => {
    setFlipDirection('prev');
    setPageIndex((prev) => (prev - 1 + DESIGN_GALLERY.length) % DESIGN_GALLERY.length);
    setFlipKey((k) => k + 1);
  };

  const handleJumpPage = (targetIndex: number) => {
    if (targetIndex === pageIndex) return;
    setFlipDirection(targetIndex > pageIndex ? 'next' : 'prev');
    setPageIndex(targetIndex);
    setFlipKey((k) => k + 1);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-ocean/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative bg-surface text-on-surface rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl border border-clay"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-surface/95 backdrop-blur-md border-b border-clay">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary shrink-0">
              {meta.icon === 'book' && <BookOpen className="w-4 h-4" aria-hidden="true" />}
              {meta.icon === 'globe' && <Globe className="w-4 h-4" aria-hidden="true" />}
              {meta.icon === 'file' && <FileText className="w-4 h-4" aria-hidden="true" />}
            </span>
            <div className="min-w-0">
              <h2
                id="skill-modal-title"
                className="font-headline text-2xl sm:text-3xl text-on-surface leading-none truncate"
              >
                {meta.title}
              </h2>
              <p className="text-xs sm:text-sm text-on-surface/75 truncate mt-0.5">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup popup skill"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card border border-clay text-on-surface hover:bg-secondary hover:border-secondary transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {skillId === 'desain' && (
            <div className="flex flex-col gap-6">
              <div className="book-perspective">
                <div
                  key={flipKey}
                  className={`relative grid grid-cols-1 md:grid-cols-12 rounded-2xl overflow-hidden bg-surface-card border border-clay shadow-xl ${
                    flipDirection === 'next'
                      ? 'animate-book-flip-next'
                      : 'animate-book-flip-prev'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="hidden md:block pointer-events-none absolute inset-y-0 left-[58%] -translate-x-1/2 w-10 book-spine-shadow z-10"
                  />

                  <div className="md:col-span-7 bg-[#F5EFE2] p-4 sm:p-6 flex items-center justify-center aspect-[4/3] md:aspect-auto md:min-h-[420px] border-b md:border-b-0 md:border-r border-clay">
                    <SafeImage
                      src={currentDesign.image}
                      alt={currentDesign.alt}
                      fallbackTitle={currentDesign.title}
                      className="max-h-[380px] w-full h-full object-contain rounded-lg shadow-md"
                    />
                  </div>

                  <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-surface-card">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-primary tabular-nums">
                        <span>{currentDesign.type}</span>
                        <span>
                          Halaman {pageIndex + 1} / {DESIGN_GALLERY.length}
                        </span>
                      </div>

                      <h3 className="font-headline text-3xl sm:text-4xl text-on-surface leading-tight">
                        {currentDesign.title}
                      </h3>

                      <p className="font-body text-[15px] leading-relaxed text-on-surface/85">
                        {currentDesign.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 pt-4 border-t border-clay">
                      <div className="flex items-center gap-2">
                        {DESIGN_GALLERY.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleJumpPage(idx)}
                            aria-label={`Buka halaman ${idx + 1}: ${item.title}`}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              idx === pageIndex
                                ? 'w-7 bg-primary'
                                : 'w-2 bg-clay hover:bg-primary/50'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={handlePrevPage}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface border border-clay text-xs font-semibold text-on-surface hover:bg-cream transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Sebelumnya</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleNextPage}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-primary text-on-primary hover:bg-deep-ocean text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <span>Balik halaman</span>
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {skillId === 'web' && (
            <div className="flex flex-col gap-4">
              {WEB_LINKS.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface-card border border-clay rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-on-surface">
                        {item.title}
                      </h3>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          item.projectType === 'Kelompok'
                            ? 'bg-clear-sky text-deep-ocean'
                            : 'bg-secondary text-deep-ocean'
                        }`}
                      >
                        {item.projectType}
                      </span>
                    </div>
                    <p className="text-sm text-on-surface/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-deep-ocean text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>{item.urlLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    {item.readmeUrl && (
                      <a
                        href={item.readmeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-surface border border-clay text-on-surface hover:bg-cream text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span>{item.readmeLabel ?? 'Baca README'}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {skillId === 'penulisan' && (
            <div className="flex flex-col divide-y divide-clay border-y border-clay">
              {WRITING_WORKS.map((work) => (
                <article
                  key={work.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="flex flex-col gap-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface/70">
                      <span className="text-primary tabular-nums">{work.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.context}</span>
                      {work.projectType && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-deep-ocean bg-tertiary/60 px-2.5 py-0.5 rounded-full">
                            {work.projectType}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-on-surface leading-snug">
                      {work.title}
                    </h3>

                    <p className="text-sm text-on-surface/80 leading-relaxed">
                      {work.description}
                    </p>
                  </div>

                  {work.url && (
                    <a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card border border-clay text-xs font-semibold text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors whitespace-nowrap shrink-0 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>{work.urlLabel ?? 'Lihat'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
