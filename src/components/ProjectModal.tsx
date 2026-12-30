import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  X,
} from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnail';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact: (presetTopic?: string) => void;
}

export function ProjectModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onOpenContact,
}: ProjectModalProps) {
  if (!project) return null;

  const currentIndex = allProjects.findIndex((item) => item.id === project.id);
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-ocean/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative bg-surface text-on-surface rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-clay"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-surface/95 backdrop-blur-md border-b border-clay">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface/75 truncate">
            <span className="text-primary">{project.categoryLabel}</span>
            {project.projectType && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.projectType}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.period}</span>
            {project.highlight && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline">{project.highlight}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card border border-clay text-on-surface hover:bg-secondary hover:border-secondary transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2
              id="project-modal-title"
              className="font-headline text-4xl sm:text-5xl text-on-surface leading-tight"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-on-surface/85 max-w-2xl">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-on-surface/75 pt-1">
              <span className="font-semibold text-primary">Peranku: {project.role}</span>
              <span aria-hidden="true">·</span>
              <span>{project.context}</span>
            </div>
          </div>

          <div
            className={`aspect-[16/9] w-full rounded-2xl overflow-hidden border border-clay shadow-sm ${
              project.image ? project.imageBg ?? 'bg-cream' : ''
            }`}
          >
            {project.image ? (
              <SafeImage
                src={project.image}
                alt={project.imageAlt ?? project.title}
                fallbackTitle={project.title}
                className="w-full h-full object-contain p-2 sm:p-4"
              />
            ) : (
              project.visualId && <ProjectThumbnail visualId={project.visualId} />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold text-on-surface">Masalah</h3>
              <p className="text-[15px] leading-relaxed text-on-surface/85">
                {project.problem}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold text-on-surface">Proses</h3>
              <ul className="flex flex-col gap-2 text-[15px] leading-relaxed text-on-surface/85">
                {project.process.map((step) => (
                  <li key={step}>· {step}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-surface-card border border-clay p-6 flex flex-col gap-4">
            <h3 className="text-lg font-bold text-on-surface">Hasil</h3>
            <ul className="flex flex-col gap-3">
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-on-surface/90"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-clay">
            <div className="flex flex-col gap-2.5">
              <h4 className="text-sm font-bold text-on-surface">Cakupan Pekerjaan</h4>
              <ul className="flex flex-col gap-1.5 text-sm text-on-surface/80">
                {project.deliverables.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 justify-between">
              <div className="flex flex-col gap-1.5">
                <h4 className="text-sm font-bold text-on-surface">Tools & Teknologi</h4>
                <p className="text-sm text-on-surface/80">
                  {project.tools.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-deep-ocean px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>{project.liveLabel ?? 'Buka aplikasi'}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      project.liveUrl
                        ? 'bg-surface-card border border-clay text-on-surface hover:bg-cream'
                        : 'bg-primary text-on-primary hover:bg-deep-ocean'
                    }`}
                  >
                    <span>{project.repoLabel ?? 'Lihat tautan'}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact('Kolaborasi Proyek');
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-surface-card border border-clay text-on-surface hover:bg-cream px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Diskusikan</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-clay flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer text-left max-w-[46%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{prevProject.title}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer text-right max-w-[46%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span className="truncate">{nextProject.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
