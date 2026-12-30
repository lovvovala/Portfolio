import { ArrowLeft, ArrowRight, ExternalLink, Link2, X } from 'lucide-react';
import { type ArticleItem } from '../data/portfolioData';

interface ArticleModalProps {
  article: ArticleItem | null;
  allArticles: ArticleItem[];
  onClose: () => void;
  onSelectArticle: (article: ArticleItem) => void;
  onShareArticle: (title: string) => void;
}

export function ArticleModal({
  article,
  allArticles,
  onClose,
  onSelectArticle,
  onShareArticle,
}: ArticleModalProps) {
  if (!article) return null;

  const currentIndex = allArticles.findIndex((item) => item.id === article.id);
  const prevArticle =
    allArticles[(currentIndex - 1 + allArticles.length) % allArticles.length];
  const nextArticle = allArticles[(currentIndex + 1) % allArticles.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-ocean/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative bg-surface text-on-surface rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-clay"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-surface/95 backdrop-blur-md border-b border-clay">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface/75 truncate">
            <span className="text-primary">{article.topic}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.dateISO} className="tabular-nums">
              {article.dateLabel}
            </time>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readTime}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onShareArticle(article.title)}
              aria-label="Salin tautan tulisan"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-card border border-clay text-xs font-semibold text-on-surface hover:bg-cream transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Salin tautan</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup tulisan"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card border border-clay text-on-surface hover:bg-secondary hover:border-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <article className="p-6 sm:p-10 flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            <h2
              id="article-modal-title"
              className="font-body text-2xl sm:text-4xl font-bold text-on-surface leading-tight text-balance"
            >
              {article.title}
            </h2>
            <p className="text-base sm:text-lg text-on-surface/80 leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          <div className="border-t border-clay pt-6 flex flex-col gap-5 text-base leading-[1.75] text-on-surface/90 max-w-prose">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {article.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-2.5 pt-2">
                <h3 className="text-xl font-bold text-on-surface">
                  {section.heading}
                </h3>
                {section.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </section>
            ))}
          </div>

          <aside className="rounded-2xl bg-tertiary/30 border border-tertiary p-6 text-on-surface mt-2 flex flex-col gap-3">
            <div>
              <p className="text-xs font-semibold text-deep-ocean/75 mb-1">
                Catatan penutup
              </p>
              <p className="text-base font-semibold leading-relaxed text-deep-ocean">
                {article.takeaway}
              </p>
            </div>

            {article.externalUrl && (
              <a
                href={article.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-full bg-deep-ocean text-cream hover:bg-primary text-xs font-semibold tracking-wider transition-colors"
              >
                <span>{article.externalLabel ?? 'Lihat sumber'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </aside>

          <div className="pt-6 mt-2 border-t border-clay flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onSelectArticle(prevArticle)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer text-left max-w-[46%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{prevArticle.title}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectArticle(nextArticle)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer text-right max-w-[46%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span className="truncate">{nextArticle.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
