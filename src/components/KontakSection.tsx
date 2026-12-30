import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT_CHANNELS, type ContactChannel } from '../data/portfolioData';

interface KontakSectionProps {
  onOpenContact: (presetTopic?: string) => void;
  onCopyEmail: (email: string) => void;
}

function ChannelIcon({ icon }: { icon: ContactChannel['icon'] }) {
  if (icon === 'mail') {
    return <Mail className="w-5 h-5" aria-hidden="true" />;
  }
  if (icon === 'linkedin') {
    return <Briefcase className="w-5 h-5" aria-hidden="true" />;
  }
  if (icon === 'github') {
    return <Code2 className="w-5 h-5" aria-hidden="true" />;
  }
  return <MessageCircle className="w-5 h-5" aria-hidden="true" />;
}

function openWhatsApp() {
  const country = '62';
  const prefix = '831';
  const mid = '4943';
  const end = '5117';
  const message = encodeURIComponent('Halo Rahma, aku lihat portfolio-mu');
  const url = `https://wa.me/${country}${prefix}${mid}${end}?text=${message}`;
  const tempLink = document.createElement('a');
  tempLink.href = url;
  tempLink.target = '_blank';
  tempLink.rel = 'noopener noreferrer';
  document.body.appendChild(tempLink);
  tempLink.click();
  document.body.removeChild(tempLink);
}

export function KontakSection({ onOpenContact, onCopyEmail }: KontakSectionProps) {
  return (
    <section id="kontak" className="bg-surface text-on-surface w-full">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="kontak-gradient-panel rounded-[28px] p-7 sm:p-10 lg:p-14 shadow-xl flex flex-col gap-10 sm:gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-4 max-w-2xl">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl sm:text-[56px] text-secondary leading-none tabular-nums">
                  05
                </span>
                <h2 className="font-headline text-5xl sm:text-[56px] text-cream leading-none">
                  KONTAK
                </h2>
              </div>

              <p className="font-body text-xl sm:text-2xl font-bold text-cream text-pretty leading-snug">
                Terbuka untuk magang atau remote di bidang Data Analysis, Product Analysis, & Project Management.
              </p>

              <p className="font-body text-base text-cream/90 text-pretty max-w-xl">
                Punya peluang kolaborasi proyek, riset, atau ingin berdiskusi seputar sistem informasi? Yuk sapa langsung!
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact('Magang')}
              className="inline-flex items-center justify-center gap-2 bg-cream text-deep-ocean hover:bg-secondary px-6 py-3.5 rounded-full font-label text-xs sm:text-[13px] font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <span>Kirim pesan langsung</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_CHANNELS.map((channel) => {
              if (channel.copyable) {
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => onCopyEmail(channel.value)}
                    className="group bg-surface-card text-on-surface rounded-2xl p-4 flex items-center justify-between gap-3 text-left transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${channel.iconBg}`}
                      >
                        <ChannelIcon icon={channel.icon} />
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-xs font-semibold text-primary tracking-wide">
                          {channel.label}
                        </span>
                        <span className="font-body text-sm text-on-surface font-semibold truncate">
                          {channel.value}
                        </span>
                      </div>
                    </div>
                    <Copy
                      className="w-4 h-4 text-on-surface/70 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </button>
                );
              }

              if (channel.isWhatsApp) {
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={openWhatsApp}
                    aria-label="Hubungi Rahma lewat WhatsApp"
                    className="group bg-surface-card text-on-surface rounded-2xl p-4 flex items-center justify-between gap-3 text-left transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${channel.iconBg}`}
                      >
                        <ChannelIcon icon={channel.icon} />
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-xs font-semibold text-primary tracking-wide">
                          {channel.label}
                        </span>
                        <span className="font-body text-sm text-on-surface font-semibold truncate">
                          {channel.value}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-on-surface/70 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </button>
                );
              }

              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-surface-card text-on-surface rounded-2xl p-4 flex items-center justify-between gap-3 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${channel.iconBg}`}
                    >
                      <ChannelIcon icon={channel.icon} />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-xs font-semibold text-primary tracking-wide">
                        {channel.label}
                      </span>
                      <span className="font-body text-sm text-on-surface font-semibold truncate">
                        {channel.value}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface/70 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
