import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  FolderCode,
  Github,
  RefreshCw,
  X,
} from 'lucide-react';
import type { Project } from '../types/portfolio.ts';

interface PortfolioSectionProps {
  projects: Project[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const CATEGORIES = ['All', 'AI & NLP', 'Full-Stack', 'IoT & Hardware'] as const;

function isSafeHttpUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function PortfolioSection({
  projects,
  loading,
  error,
  onRetry,
}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-24 sm:py-28 border-t border-[#E2E8DA] bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4E6435] mb-2">Portfolio</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight mb-3">
              Selected engineering work.
            </h2>
            <p className="text-[#4B5743] text-[15px] sm:text-base leading-relaxed">
              Projects dynamically served from the backend API across AI, full-stack web, and embedded IoT systems.
            </p>
          </div>

          {/* Interactive segmented filter controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F6EF] border border-[#DCE3D4] rounded-xl self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] ${
                    active
                      ? 'bg-[#3D4E29] text-white font-semibold shadow-xs'
                      : 'text-[#4F5B46] hover:text-[#1A2215] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-2xl overflow-hidden bg-white border border-[#DCE3D4] animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#EAEFE4]" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 bg-[#DCE3D4] rounded" />
                  <div className="h-5 w-3/4 bg-[#DCE3D4] rounded" />
                  <div className="h-4 w-full bg-[#EEF2E8] rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Graceful error state */}
        {!loading && error && (
          <div className="rounded-2xl bg-[#F5F7F2] border border-[#DCE3D4] p-10 text-center max-w-xl mx-auto">
            <p className="text-base font-semibold text-[#1A2215] mb-2">
              Unable to load projects right now
            </p>
            <p className="text-sm text-[#4F5B46] mb-6">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Try Again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredProjects.length === 0 && (
          <div className="rounded-2xl bg-[#F5F7F2] border border-[#DCE3D4] p-12 text-center">
            <p className="text-base font-semibold text-[#1A2215] mb-2">
              No projects found in {selectedCategory}
            </p>
            <p className="text-sm text-[#4F5B46] mb-5">
              Select another category or view all projects.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="px-4 py-2 text-sm font-medium text-[#2A371C] bg-white border border-[#C9D3BE] hover:border-[#3D4E29] rounded-lg transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        )}

        {/* Dynamic Project Cards Grid */}
        {!loading && !error && filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const showFallback = !project.imageUrl || failedImages[project.id];
              const safeGithub = isSafeHttpUrl(project.githubUrl) ? project.githubUrl : '';
              const safeLive = isSafeHttpUrl(project.liveUrl) ? project.liveUrl : '';

              return (
                <article
                  key={project.id}
                  className="group relative rounded-2xl overflow-hidden bg-white border border-[#DCE3D4] hover:border-[#3D4E29] hover:shadow-[0_18px_36px_-18px_rgba(42,55,28,0.25)] transition-all duration-200 flex flex-col"
                >
                  {/* Thumbnail with zoom-in hover and sliding executive olive scrim */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1D2616]">
                    {!showFallback ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2B381E] via-[#3D4E29] to-[#1D2614] p-6 text-center">
                        <FolderCode className="w-10 h-10 text-[#DCE7CE] mb-3" aria-hidden="true" />
                        <span className="font-display text-sm font-medium text-white">
                          {project.title}
                        </span>
                      </div>
                    )}

                    {/* Sliding hover gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B2413] via-[#1B2413]/85 to-[#1B2413]/25 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 ease-out p-5 flex flex-col justify-end">
                      <p className="text-xs text-[#EEF2E8] leading-relaxed line-clamp-3 mb-4">
                        {project.highlights || project.description}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8C872] hover:text-white transition-colors cursor-pointer"
                        >
                          View Details
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        <div className="flex items-center gap-2">
                          {safeGithub && (
                            <a
                              href={safeGithub}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/15 border border-white/25 text-white hover:bg-white hover:text-[#1A2215] transition-colors"
                            >
                              <Github className="w-4 h-4" aria-hidden="true" />
                            </a>
                          )}
                          {safeLive && (
                            <a
                              href={safeLive}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white text-[#2A371C] hover:bg-[#E8F0DF] transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clean card body with unboxed typographic metadata */}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#8B6D23] mb-1.5">
                        {project.category}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#1A2215] mb-2.5 leading-snug">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left hover:text-[#3D4E29] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="text-sm text-[#4F5B46] leading-relaxed line-clamp-3 mb-4">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E8EDE2] flex items-center justify-between gap-3">
                      <p className="text-xs text-[#64715A] truncate">
                        {project.techStack.join(' · ')}
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        {safeGithub && (
                          <a
                            href={safeGithub}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} source code`}
                            className="text-[#5A6751] hover:text-[#3D4E29] transition-colors p-1"
                          >
                            <Github className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                        {safeLive && (
                          <a
                            href={safeLive}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live link`}
                            className="text-[#5A6751] hover:text-[#3D4E29] transition-colors p-1"
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A2215]/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white border border-[#DCE3D4] overflow-hidden max-h-[90vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#1D2616] overflow-hidden shrink-0">
              {selectedProject.imageUrl && !failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#2B381E]">
                  <FolderCode className="w-12 h-12 text-[#DCE7CE]" aria-hidden="true" />
                </div>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 border border-[#DCE3D4] text-[#1A2215] hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <p className="text-xs font-semibold text-[#8B6D23] mb-1.5">
                {selectedProject.category}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#1A2215] mb-3">
                {selectedProject.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#3F4A38] leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              {selectedProject.highlights && (
                <div className="mb-5 pb-5 border-b border-[#E8EDE2]">
                  <p className="text-xs font-semibold text-[#3D4E29] mb-1">Key Deliverable</p>
                  <p className="text-sm text-[#4F5B46] leading-relaxed">
                    {selectedProject.highlights}
                  </p>
                </div>
              )}

              <div className="mb-6">
                <p className="text-xs font-medium text-[#5A6751] mb-1.5">Technologies</p>
                <p className="text-sm font-medium text-[#1A2215] leading-relaxed">
                  {selectedProject.techStack.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isSafeHttpUrl(selectedProject.githubUrl) && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1A2215] bg-[#F3F6EF] hover:bg-[#E7EDE0] border border-[#CFD8C5] rounded-lg transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#3D4E29]" aria-hidden="true" />
                    GitHub Repository
                  </a>
                )}
                {isSafeHttpUrl(selectedProject.liveUrl) && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Open Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
