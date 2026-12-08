import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection.tsx';
import { AdminModal } from './components/AdminModal.tsx';
import { CertificationsSection } from './components/CertificationsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { CvPreviewModal } from './components/CvPreviewModal.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { LeadershipShowcase } from './components/LeadershipShowcase.tsx';
import { Navbar, type PortfolioPageId } from './components/Navbar.tsx';
import { PortfolioSection } from './components/PortfolioSection.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import { FALLBACK_PROJECTS } from './data/profileData.ts';
import type { Project } from './types/portfolio.ts';

export default function App() {
  const [activePage, setActivePage] = useState<PortfolioPageId>('home');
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
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error('Portfolio API unavailable');
      }
      const data = await response.json();
      if (Array.isArray(data.projects) && data.projects.length > 0) {
        setProjects(data.projects);
      } else {
        setProjects(FALLBACK_PROJECTS);
      }
    } catch {
      setProjects(FALLBACK_PROJECTS);
      setProjectsError(null);
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleNavigate = useCallback((page: PortfolioPageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFBF8] text-[#1A2215]">
      <Navbar
        activeSection={activePage}
        onSelectSection={handleNavigate}
        onOpenCv={() => setCvModalOpen(true)}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Main Content Workspace offset cleanly beside Left Side Navigation on desktop */}
      <div className="lg:pl-64 pt-16 lg:pt-0 min-h-screen flex flex-col justify-between">
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === 'home' && (
                <HeroSection
                  onOpenCv={() => setCvModalOpen(true)}
                  onNavigateSection={handleNavigate}
                />
              )}

              {activePage === 'about' && (
                <>
                  <AboutSection />
                  <LeadershipShowcase />
                </>
              )}

              {activePage === 'services' && <ServicesSection />}

              {activePage === 'portfolio' && (
                <PortfolioSection
                  projects={projects}
                  loading={projectsLoading}
                  error={projectsError}
                  onRetry={fetchProjects}
                />
              )}

              {activePage === 'certifications' && <CertificationsSection />}

              {activePage === 'contact' && (
                <ContactSection onOpenCv={() => setCvModalOpen(true)} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-[#DCE3D4] bg-white py-5 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <p className="text-xs text-[#5A6751]">
              © 2026 S. Ajay Esakki Raja. Built with Full-Stack Web Technologies.
            </p>
            <p className="text-xs text-[#7B876F]">
              Dhanalakshmi College of Engineering · Affiliated with Anna University
            </p>
          </div>
        </footer>
      </div>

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
