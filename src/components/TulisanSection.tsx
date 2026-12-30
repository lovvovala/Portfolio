import { ArrowUpRight } from 'lucide-react';
import { ARTICLES, type ArticleItem } from '../data/portfolioData';
import { WaveDivider } from './WaveDivider';

interface TulisanSectionProps {
  onSelectArticle: (article: ArticleItem) => void;
}

export function TulisanSection({ onSelectArticle }: TulisanSectionProps) {
  return (
    <>
      <section id="tulisan" className="bg-deep-ocean text-cream w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 flex flex-col gap-12 sm:gap-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-5xl sm:text-[56px] text-tertiary leading-none tabular-nums">
                04
              </span>
              <h2 className="font-headline text-5xl sm:text-[56px] text-cream leading-none">
                TULISAN
              </h2>
            </div>

            <p className="font-body text-base leading-relaxed text-cream/90 max-w-md text-pretty">
              Karya tulis riset, dokumentasi proyek PBL, dan catatan perancangan sistem dari perjalanan kuliah dan kompetisi.
            </p>
          </div>

          <div className="divide-y divide-cream/15 border-y border-cream/15">
            {ARTICLES.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onSelectArticle(article)}
                className="group w-full text-left py-7 px-4 -mx-4 sm:mx-0 sm:px-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-200 hover:bg-cream/[0.06] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 md:gap-10">
                  <time
                    dateTime={article.dateISO}
                    className="font-label text-xs font-semibold text-secondary tracking-wider w-28 shrink-0 tabular-nums"
                  >
                    {article.dateLabel}
                  </time>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-body text-xl sm:text-2xl font-bold text-cream group-hover:text-secondary transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-cream/70">{article.topic}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                  <span className="font-label text-xs font-semibold text-cream/80 tracking-wider tabular-nums">
                    {article.readTime}
                  </span>
                  <ArrowUpRight
                    className="w-6 h-6 text-tertiary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider variant="ocean-to-cream" />
    </>
  );
}
