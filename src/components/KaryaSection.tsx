import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnail';
import { SafeImage } from './SafeImage';
import { WaveDivider } from './WaveDivider';

interface KaryaSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterValue = 'all' | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'desain', label: 'Desain' },
  { value: 'web', label: 'Web' },
  { value: 'tulisan', label: 'Tulisan' },
];

export function KaryaSection({ onSelectProject }: KaryaSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((item) => item.categories.includes(activeFilter));

  return (
    <>
      <section id="karya" className="bg-surface text-on-surface w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 flex flex-col gap-12 sm:gap-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-5xl sm:text-[56px] text-primary leading-none tabular-nums">
                03
              </span>
              <h2 className="font-headline text-5xl sm:text-[56px] text-on-surface leading-none">
                KARYA
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter kategori karya"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(opt.value)}
                    className={`px-4 py-2 rounded-full font-label text-xs font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-card text-on-surface border border-clay hover:bg-cream'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-surface-card border border-clay rounded-3xl overflow-hidden h-full flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex flex-col justify-between h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-3xl"
                >
                  <div className="w-full">
                    <div
                      className={`aspect-[4/3] w-full overflow-hidden border-b border-clay/60 ${
                        project.image ? project.imageBg ?? 'bg-cream' : ''
                      }`}
                    >
                      {project.image ? (
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fallbackTitle={project.title}
                          className={`w-full h-full ${
                            project.imageFit === 'contain'
                              ? 'object-contain p-2'
                              : 'object-cover'
                          } transition-transform duration-300 group-hover:scale-[1.03]`}
                        />
                      ) : (
                        project.visualId && (
                          <ProjectThumbnail visualId={project.visualId} compact />
                        )
                      )}
                    </div>

                    <div className="p-6 flex flex-col items-start gap-2.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-on-surface/70">
                        <span className="text-primary">{project.categoryLabel}</span>
                        {project.projectType && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{project.projectType}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.period}</span>
                      </div>

                      <h3 className="font-body text-xl font-bold text-on-surface leading-snug group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>

                      <p className="font-body text-sm leading-relaxed text-on-surface/85 text-pretty">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="w-full px-6 pb-5 pt-3.5 border-t border-clay/60 flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-primary tracking-wide truncate">
                      {project.role}
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-on-surface shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="rounded-3xl border border-clay bg-surface-card p-10 text-center flex flex-col items-center gap-3">
              <p className="text-base text-on-surface/80">
                Belum ada karya untuk kategori ini.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-semibold tracking-wider cursor-pointer"
              >
                Tampilkan semua
              </button>
            </div>
          )}
        </div>
      </section>

      <WaveDivider variant="cream-to-ocean" />
    </>
  );
}
