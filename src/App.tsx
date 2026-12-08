import { useCallback, useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { AboutSection } from './components/AboutSection.tsx';
import { AdminModal } from './components/AdminModal.tsx';
import { CertificationsSection } from './components/CertificationsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { CvPreviewModal } from './components/CvPreviewModal.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PortfolioSection } from './components/PortfolioSection.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import type { Project } from './types/portfolio.ts';

const SECTION_IDS = ['home', 'about', 'services', 'portfolio', 'certifications', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState<string | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const fetchProjects = useCallback(async () => {
    setProjectsLoading(true);
    setProjectsError(null);
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to load projects.');
      }
      setProjects(Array.isArray(data.projects) ? data.projects : []);
    } catch (err: unknown) {
      setProjectsError(
        err instanceof Error ? err.message : 'Unable to reach the portfolio API.'
      );
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Navbar activeSection={activeSection} onOpenCv={() => setCvModalOpen(true)} />

      <main>
        <HeroSection onOpenCv={() => setCvModalOpen(true)} />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection
          projects={projects}
          loading={projectsLoading}
          error={projectsError}
          onRetry={fetchProjects}
        />
        <CertificationsSection />
        <ContactSection onOpenCv={() => setCvModalOpen(true)} />
      </main>

      <footer className="border-t border-[#1e1e1e] bg-[#080808] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-[#ABABAB]">
            © 2026 S. Ajay Esakki Raja. Built with Full-Stack Web Technologies.
          </p>

          <button
            type="button"
            onClick={() => setAdminModalOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7f7f7f] hover:text-[#00D4FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:text-[#00D4FF]"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            Project Admin
          </button>
        </div>
      </footer>

      <CvPreviewModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        projects={projects}
      />

      <AdminModal
        open={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        onProjectsChanged={fetchProjects}
      />
    </div>
  );
}
