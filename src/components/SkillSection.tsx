import { ArrowUpRight, Award, Code2, ExternalLink, FileEdit, Palette } from 'lucide-react';
import {
  CERTIFICATIONS,
  SKILL_CARDS,
  type SkillCardData,
  type SkillId,
} from '../data/portfolioData';
import { WaveDivider } from './WaveDivider';

interface SkillSectionProps {
  onSelectSkill: (skillId: SkillId) => void;
}

function SkillIcon({ icon }: { icon: SkillCardData['icon'] }) {
  if (icon === 'palette') {
    return <Palette className="w-6 h-6" aria-hidden="true" />;
  }
  if (icon === 'code') {
    return <Code2 className="w-6 h-6" aria-hidden="true" />;
  }
  return <FileEdit className="w-6 h-6" aria-hidden="true" />;
}

export function SkillSection({ onSelectSkill }: SkillSectionProps) {
  return (
    <>
      <section id="skill" className="bg-deep-ocean text-cream w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 flex flex-col gap-12 sm:gap-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-5xl sm:text-[56px] text-secondary leading-none tabular-nums">
                02
              </span>
              <h2 className="font-headline text-5xl sm:text-[56px] text-cream leading-none">
                SKILL
              </h2>
            </div>

            <p className="font-body text-base leading-relaxed text-cream/90 max-w-md text-pretty">
              Tiga kelompok kemampuan untuk merancang tampilan, membangun web dan data, serta menyampaikan ide lewat tulisan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SKILL_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectSkill(card.id)}
                className={`group text-left ${card.accentBg} rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between gap-8 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream`}
              >
                <div className="flex flex-col gap-4 w-full">
                  <div className="flex items-center justify-between w-full">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-card text-deep-ocean">
                      <SkillIcon icon={card.icon} />
                    </span>
                    <span className="font-label text-xs font-semibold tracking-wider text-deep-ocean/85 tabular-nums">
                      {card.indexLabel}
                    </span>
                  </div>

                  <h3 className="font-body text-2xl font-bold text-deep-ocean">
                    {card.title}
                  </h3>

                  <p className="font-body text-[15px] leading-relaxed text-deep-ocean/90 text-pretty">
                    {card.description}
                  </p>
                </div>

                <div className="w-full flex flex-col gap-4 pt-3 border-t border-deep-ocean/10">
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {card.tags.map((tag, idx) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-deep-ocean"
                      >
                        <span>{tag}</span>
                        {idx < card.tags.length - 1 && (
                          <span aria-hidden="true" className="opacity-40">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-deep-ocean tracking-wide">
                    <span>
                      {card.id === 'desain'
                        ? 'Buka galeri buku'
                        : card.id === 'web'
                          ? 'Lihat daftar web'
                          : 'Lihat karya tulis'}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="pt-8 border-t border-cream/15 flex flex-col gap-5">
            <div className="flex items-center gap-2 text-cream/90">
              <Award className="w-5 h-5 text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-2xl tracking-wide leading-none">
                Sertifikasi & Kursus
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-2xl bg-cream/[0.06] border border-cream/15 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-bold text-cream leading-snug">
                      {cert.title}
                    </p>
                    <p className="text-xs text-cream/75 tabular-nums">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cert.certificates.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cream/10 hover:bg-secondary hover:text-deep-ocean border border-cream/20 text-xs font-semibold text-cream transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider variant="ocean-to-cream" />
    </>
  );
}
