import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  defaultTopic?: string;
  onClose: () => void;
  onSubmitted: (name: string) => void;
}

const TOPICS = ['Magang', 'Data / Product Analysis', 'Project Management', 'Kolaborasi Proyek'];
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '93f83158-c74f-4513-b850-be0c490114c8';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const [botcheck, setBotcheck] = useState(false);
  const [error, setError] = useState('');
  const [showEmailInError, setShowEmailInError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTopic(defaultTopic);
      setBotcheck(false);
      setError('');
      setShowEmailInError(false);
      setIsSubmitting(false);
      setSubmitted(false);
    }
  }, [isOpen, defaultTopic]);

  if (!isOpen) return null;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedTopic = topic.trim();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (botcheck) {
      return;
    }

    if (!trimmedTopic) {
      setShowEmailInError(false);
      setError('Pilih topik obrolan terlebih dahulu ya.');
      return;
    }
    if (!trimmedName) {
      setShowEmailInError(false);
      setError('Boleh tulis nama panggilanmu dulu supaya Rahma tahu siapa yang menyapa.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setShowEmailInError(false);
      setError('Cek lagi alamat emailnya, sepertinya formatnya belum lengkap.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setShowEmailInError(false);
      setError('Ceritakan singkat pesan atau idemu minimal 10 karakter ya.');
      return;
    }

    setError('');
    setShowEmailInError(false);
    setIsSubmitting(true);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio: ${trimmedTopic} dari ${trimmedName}`,
          name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          topic: trimmedTopic,
          message: trimmedMessage,
          botcheck: false,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        setShowEmailInError(true);
        setError('Maaf, pesan gagal dikirim saat ini. Kamu bisa mencoba lagi atau kirim email langsung ke ');
        return;
      }

      setSubmitted(true);
      onSubmitted(trimmedName);
    } catch {
      setShowEmailInError(true);
      setError('Koneksi bermasalah sehingga pesan gagal dikirim. Silakan coba lagi atau kirim email langsung ke ');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setMessage('');
    setBotcheck(false);
    setError('');
    setShowEmailInError(false);
    setIsSubmitting(false);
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
                Terkirim
              </h3>
              <p className="text-[15px] leading-relaxed text-on-surface/80 max-w-sm">
                Terima kasih sudah menghubungi, {name.trim()}. Pesanmu sudah masuk ke email Rahma. Untuk balasan lebih cepat, kamu juga bisa mengirim email langsung ke{' '}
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
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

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
                        disabled={isSubmitting}
                        aria-pressed={active}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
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
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia"
                    className="w-full rounded-xl bg-surface-card border border-clay px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface/40 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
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
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.id"
                    className="w-full rounded-xl bg-surface-card border border-clay px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface/40 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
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
                  name="message"
                  required
                  disabled={isSubmitting}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan singkat proyek, posisi magang, atau topik yang ingin didiskusikan..."
                  className="w-full rounded-xl bg-surface-card border border-clay px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface/40 resize-y disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-berry bg-secondary/25 border border-secondary px-4 py-2.5 rounded-xl"
                >
                  {error}
                  {showEmailInError && (
                    <>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-semibold underline hover:opacity-80"
                      >
                        {PROFILE.email}
                      </a>
                      .
                    </>
                  )}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-on-surface/65">
                  Atau email ke {PROFILE.email}
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-deep-ocean px-6 py-3 rounded-full text-xs font-semibold tracking-wider transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Mengirim...</span>
                    </>
                  ) : (
                    <>
                      <span>Kirim pesan</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
