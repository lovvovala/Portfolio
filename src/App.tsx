import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  ARTICLES,
  PROJECTS,
  type ArticleItem,
  type ProjectItem,
  type SkillId,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillSection } from './components/SkillSection';
import { KaryaSection } from './components/KaryaSection';
import { TulisanSection } from './components/TulisanSection';
import { KontakSection } from './components/KontakSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ArticleModal } from './components/ArticleModal';
import { ContactModal } from './components/ContactModal';
import { SkillModal } from './components/SkillModal';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState<SkillId | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('Magang');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const anyModalOpen = Boolean(
    selectedSkill || selectedProject || selectedArticle || contactOpen
  );

  useEffect(() => {
    if (!anyModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedSkill(null);
        setSelectedProject(null);
        setSelectedArticle(null);
        setContactOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [anyModalOpen]);

  const handleOpenContact = (presetTopic?: string) => {
    if (presetTopic) {
      setContactTopic(presetTopic);
    }
    setContactOpen(true);
  };

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Email ${email} berhasil disalin.`);
    } catch {
      showToast(`Silakan salin manual: ${email}`);
    }
  };

  const handleShareArticle = async (title: string) => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(`${title} — ${shareUrl}`);
      showToast('Tautan tulisan berhasil disalin.');
    } catch {
      showToast('Tautan siap dibagikan.');
    }
  };

  return (
    <div className="min-h-screen w-full bg-deep-ocean text-cream">
      <Navbar onOpenContact={handleOpenContact} />

      <Hero onOpenContact={handleOpenContact} />
      <AboutSection />
      <SkillSection onSelectSkill={setSelectedSkill} />
      <KaryaSection onSelectProject={setSelectedProject} />
      <TulisanSection onSelectArticle={setSelectedArticle} />
      <KontakSection
        onOpenContact={handleOpenContact}
        onCopyEmail={handleCopyEmail}
      />
      <Footer />

      <SkillModal
        skillId={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />

      <ProjectModal
        project={selectedProject}
        allProjects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onOpenContact={handleOpenContact}
      />

      <ArticleModal
        article={selectedArticle}
        allArticles={ARTICLES}
        onClose={() => setSelectedArticle(null)}
        onSelectArticle={setSelectedArticle}
        onShareArticle={handleShareArticle}
      />

      <ContactModal
        isOpen={contactOpen}
        defaultTopic={contactTopic}
        onClose={() => setContactOpen(false)}
        onSubmitted={(name) => showToast(`Terima kasih, ${name}! Pesanmu tercatat.`)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-deep-ocean text-cream border border-cream/20 shadow-2xl px-5 py-3 rounded-full flex items-center gap-2.5 text-sm font-medium animate-modal-enter whitespace-nowrap"
        >
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-tertiary text-deep-ocean">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
