import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  defaultTopic?: string;
  onClose: () => void;
  onSubmitted: (name: string) => void;
}

const TOPICS = ['Magang', 'Data / Product Analysis', 'Project Management', 'Kolaborasi Proyek'];

export function ContactModal({
  isOpen,
  defaultTopic = 'Magang',
  onClose,
  onSubmitted,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTopic(defaultTopic);
      setError('');
      setSubmitted(false);
    }
  }, [isOpen, defaultTopic]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Boleh tulis nama panggilanmu dulu supaya Rahma tahu siapa yang menyapa.');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setError('Cek lagi alamat emailnya, sepertinya formatnya belum lengkap.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Ceritakan singkat pesan atau idemu minimal 10 karakter ya.');
      return;
    }

    setError('');
    setSubmitted(true);
    onSubmitted(trimmedName);
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-ocean/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="animate-modal-enter relative bg-surface text-on-surface rounded-3xl w-full max-w-xl shadow-2xl border border-clay overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-clay bg-surface-card">
          <div>
            <h2
              id="contact-modal-title"
              className="font-headline text-3xl text-on-surface leading-none"
            >
              Sapa Rahma
            </h2>
            <p className="text-xs sm:text-sm text-on-surface/75 mt-1">
              Terbuka untuk magang, kolaborasi desain, web, atau tulisan.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Tutup formulir kontak"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-clay text-on-surface hover:bg-secondary hover:border-secondary transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-6 flex flex-col items-center text-center gap-4">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-tertiary text-deep-ocean">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-bold text-on-surface">
                Pesanmu sudah tercatat!
              </h3>
              <p className="text-[15px] leading-relaxed text-on-surface/80 max-w-sm">
                Terima kasih sudah menghubungi, {name.trim()}. Untuk balasan lebih cepat, kamu juga bisa mengirim email langsung ke{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {PROFILE.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-2 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-deep-ocean text-xs font-semibold tracking-wider transition-colors cursor-pointer"
              >
                Kembali ke portofolio
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-on-surface/80">
                  Topik obrolan
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          active
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-card text-on-surface border border-clay hover:bg-cream'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold text-on-surface/80"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia"
                    className="w-full rounded-xl bg-surface-card border border-clay px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold text-on-surface/80"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.id"
                    className="w-full rounded-xl bg-surface-card border border-clay px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold text-on-surface/80"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan singkat proyek, posisi magang, atau topik yang ingin didiskusikan..."
                  className="w-full rounded-xl bg-surface-card border border-clay px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface/40 resize-y focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-berry bg-secondary/25 border border-secondary px-4 py-2.5 rounded-xl"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-on-surface/65">
                  Atau email ke {PROFILE.email}
                </span>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-deep-ocean px-6 py-3 rounded-full text-xs font-semibold tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Kirim pesan</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
