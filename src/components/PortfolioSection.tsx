import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  FolderCode,
  Github,
  GitBranch,
  LayoutGrid,
  Network,
  RefreshCw,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Project } from '../types/portfolio.ts';
import { GraphicalText } from './GraphicalText.tsx';
import { TiltCard3D } from './TiltCard3D.tsx';

interface PortfolioSectionProps {
  projects: Project[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const CATEGORIES = ['All', 'AI & NLP', 'Full-Stack', 'IoT & Hardware'] as const;

interface PipelineStage {
  label: string;
  detail: string;
}

function getArchitectureStages(project: Project): [PipelineStage, PipelineStage, PipelineStage] {
  const stack = project.techStack;
  const slug = project.slug.toLowerCase();

  if (slug.includes('neurotag')) {
    return [
      { label: 'Input Ingestion', detail: 'Student Notes & Academic Text' },
      { label: 'NLP & Graph Core', detail: stack.slice(0, 3).join(' · ') },
      { label: 'Study Deliverables', detail: 'SVG Graph · Flashcards · SQL/JSON/CSV' },
    ];
  }
  if (slug.includes('finvault')) {
    return [
      { label: 'Policy Documents', detail: 'Multi-Page LIC & Mutual Fund PDFs' },
      { label: 'AI Parsing Engine', detail: stack.slice(0, 3).join(' · ') },
      { label: 'Portfolio Insights', detail: 'Structured Summaries & Vercel App' },
    ];
  }
  if (slug.includes('ventilation') || slug.includes('classroom')) {
    return [
      { label: 'Sensor Telemetry', detail: 'SCD30/SCD41 CO2 · PIR · PZEM-004T' },
      { label: 'ESP32 Controller', detail: 'Timetable-Aware Thermal Logic' },
      { label: 'Smart Actuation', detail: 'Balanced AC Load & Remote Alerts' },
    ];
  }
  if (slug.includes('hydrosense')) {
    return [
      { label: 'Field & Solar Data', detail: 'Soil Moisture · Hybrid Power Telemetry' },
      { label: 'Modicon M221 PLC', detail: 'AI & PLC Irrigation Optimization' },
      { label: 'Precision Output', detail: 'Automated Valve & Energy Dispatch' },
    ];
  }
  return [
    { label: 'User Experience', detail: stack.slice(0, 2).join(' · ') || 'Responsive UI' },
    { label: 'Application Core', detail: stack.slice(2, 4).join(' · ') || project.category },
    { label: 'Live Delivery', detail: project.highlights ? 'Production Portal' : 'Web Deployment' },
  ];
}

function isSafeHttpUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function resolveProjectImage(url: string): string {
  if (!url) return '';
  if (url.startsWith('/src/assets/images/project_')) {
    return url.replace('/src/assets/images/', '/assets/projects/');
  }
  return url;
}

export function PortfolioSection({
  projects,
  loading,
  error,
  onRetry,
}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'cards' | 'graphical'>('cards');
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [explorerProjectId, setExplorerProjectId] = useState<number | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const activeExplorerProject = useMemo(() => {
    if (filteredProjects.length === 0) return null;
    return (
      filteredProjects.find((p) => p.id === explorerProjectId) ?? filteredProjects[0]
    );
  }, [filteredProjects, explorerProjectId]);

  const categoryBreakdown = useMemo(() => {
    const total = Math.max(1, projects.length);
    return (['AI & NLP', 'IoT & Hardware', 'Full-Stack'] as const).map((cat) => {
      const count = projects.filter((p) => p.category === cat).length;
      return {
        category: cat,
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  }, [projects]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-16 sm:py-20 bg-white min-h-[calc(100vh-5rem)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4E6435] mb-2">Portfolio</p>
            <GraphicalText
              as="h2"
              text="Selected engineering work."
              highlightText="engineering work."
              className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight mb-3"
              delay={0.08}
            />
            <p className="text-[#4B5743] text-[15px] sm:text-base leading-relaxed">
              Projects dynamically served from the database with interactive cards and a graphical architecture explorer for technical and project management review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            {/* View Mode Toggle: Cards vs Graphical Explorer */}
            <div
              role="group"
              aria-label="Portfolio view mode"
              className="inline-flex items-center gap-1 p-1 bg-[#F3F6EF] border border-[#DCE3D4] rounded-xl"
            >
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-pressed={viewMode === 'cards'}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-[#3D4E29] text-white font-semibold'
                    : 'text-[#4F5B46] hover:text-[#1A2215] hover:bg-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                3D Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode('graphical')}
                aria-pressed={viewMode === 'graphical'}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'graphical'
                    ? 'bg-[#3D4E29] text-white font-semibold'
                    : 'text-[#4F5B46] hover:text-[#1A2215] hover:bg-white'
                }`}
              >
                <Network className="w-3.5 h-3.5" aria-hidden="true" />
                Graphical Explorer
              </button>
            </div>

            {/* Interactive segmented category filter controls */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F6EF] border border-[#DCE3D4] rounded-xl"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] ${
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

        {/* Interactive Graphical Architecture Explorer Mode */}
        {!loading && !error && filteredProjects.length > 0 && viewMode === 'graphical' && activeExplorerProject && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left Column: Portfolio Domain Distribution Chart + Project Selector */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl bg-[#F5F8F1] border border-[#DCE3D4] p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-sm font-semibold text-[#1A2215]">
                    Engineering Portfolio Mix
                  </h3>
                  <span className="font-mono text-xs text-[#4F5B46] tabular-nums">
                    {projects.length} projects
                  </span>
                </div>
                <div className="space-y-3">
                  {categoryBreakdown.map((item) => (
                    <div key={item.category}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-[#2C3625]">{item.category}</span>
                        <span className="font-mono text-[#5A6751] tabular-nums">
                          {item.count}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#E2E8DA] overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          style={{ width: `${item.percent}%`, transformOrigin: 'left' }}
                          className="h-full rounded-full bg-[#3D4E29]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#DCE3D4] p-3 space-y-1.5">
                {filteredProjects.map((proj) => {
                  const isActive = proj.id === activeExplorerProject.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setExplorerProjectId(proj.id)}
                      className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#3D4E29] text-white'
                          : 'hover:bg-[#F3F6EF] text-[#1A2215]'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-medium mb-0.5 ${
                          isActive ? 'text-[#E6C574]' : 'text-[#8B6D23]'
                        }`}
                      >
                        {proj.category}
                      </p>
                      <p className="font-display text-sm font-semibold leading-snug">
                        {proj.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Live Animated System Architecture Blueprint */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExplorerProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-[#FAFBF8] border border-[#DCE3D4] p-6 sm:p-7 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E3E9DC]">
                      <div>
                        <p className="text-xs font-semibold text-[#8B6D23] mb-1">
                          {activeExplorerProject.category} · System Architecture View
                        </p>
                        <h3 className="font-display text-2xl font-bold text-[#1A2215]">
                          {activeExplorerProject.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        {isSafeHttpUrl(activeExplorerProject.githubUrl) && (
                          <a
                            href={activeExplorerProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1A2215] bg-white border border-[#CFD8C5] hover:border-[#3D4E29] rounded-lg transition-colors"
                          >
                            <Github className="w-3.5 h-3.5 text-[#3D4E29]" aria-hidden="true" />
                            GitHub
                          </a>
                        )}
                        {isSafeHttpUrl(activeExplorerProject.liveUrl) && (
                          <a
                            href={activeExplorerProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Interactive Animated SVG Architecture Pipeline */}
                    <div className="my-6 rounded-xl bg-white border border-[#E2E8DA] p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#3D4E29] mb-4">
                        <GitBranch className="w-4 h-4" aria-hidden="true" />
                        End-to-End Engineering Dataflow
                      </div>

                      {(() => {
                        const stages = getArchitectureStages(activeExplorerProject);
                        return (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch relative">
                            {stages.map((stage, idx) => (
                              <motion.div
                                key={stage.label}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, delay: idx * 0.08 }}
                                className="rounded-xl bg-[#F5F8F1] border border-[#D8E0CE] p-4 flex flex-col justify-between"
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-mono text-[11px] font-semibold text-[#8B6D23] tabular-nums">
                                    0{idx + 1}
                                  </span>
                                  <Cpu className="w-3.5 h-3.5 text-[#3D4E29]" aria-hidden="true" />
                                </div>
                                <p className="font-display text-sm font-semibold text-[#1A2215] mb-1">
                                  {stage.label}
                                </p>
                                <p className="text-xs text-[#4F5B46] leading-relaxed">
                                  {stage.detail}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        );
                      })()}

                      {/* Animated horizontal flow line beneath stages */}
                      <div className="mt-4 h-1.5 rounded-full bg-[#EAEFE4] overflow-hidden">
                        <motion.div
                          animate={{ x: ['-100%', '220%'] }}
                          transition={{
                            repeat: Infinity,
                            duration: 2.8,
                            ease: 'linear',
                          }}
                          className="w-1/3 h-full rounded-full bg-gradient-to-r from-transparent via-[#3D4E29] to-transparent"
                        />
                      </div>
                    </div>

                    <p className="text-sm text-[#3F4A38] leading-relaxed mb-5">
                      {activeExplorerProject.description}
                    </p>

                    {activeExplorerProject.highlights && (
                      <div className="rounded-xl bg-[#F3F6EF] border border-[#DCE3D4] p-4 mb-5">
                        <p className="text-xs font-semibold text-[#3D4E29] mb-1">
                          Project Deliverable Highlight
                        </p>
                        <p className="text-xs sm:text-sm text-[#4F5B46]">
                          {activeExplorerProject.highlights}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#E3E9DC] flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-medium text-[#5A6751]">
                      {activeExplorerProject.techStack.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeExplorerProject)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#3D4E29] hover:text-[#1A2215] cursor-pointer"
                    >
                      Open Full Preview
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Dynamic 3D Project Cards Grid */}
        {!loading && !error && filteredProjects.length > 0 && viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const resolvedImage = resolveProjectImage(project.imageUrl);
              const showFallback = !resolvedImage || failedImages[project.id];
              const safeGithub = isSafeHttpUrl(project.githubUrl) ? project.githubUrl : '';
              const safeLive = isSafeHttpUrl(project.liveUrl) ? project.liveUrl : '';

              return (
                <motion.div
                  key={`${selectedCategory}-${project.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.28) }}
                  className="h-full"
                >
                  <TiltCard3D className="h-full">
                    <article className="group relative h-full rounded-2xl overflow-hidden bg-white border border-[#DCE3D4] hover:border-[#3D4E29] hover:shadow-[0_22px_42px_-20px_rgba(42,55,28,0.28)] transition-all duration-200 flex flex-col">
                      {/* Thumbnail with zoom-in hover and sliding executive olive scrim */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#1D2616]">
                        {!showFallback ? (
                          <img
                            src={resolvedImage}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2B381E] via-[#3D4E29] to-[#1D2614] p-6 text-center">
                            <FolderCode
                              className="w-10 h-10 text-[#DCE7CE] mb-3"
                              aria-hidden="true"
                            />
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
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8C872] hover:text-white transition-colors cursor-pointer"
                              >
                                Details
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setExplorerProjectId(project.id);
                                  setViewMode('graphical');
                                }}
                                className="inline-flex items-center gap-1 text-xs font-medium text-white/90 hover:text-[#E8C872] transition-colors cursor-pointer"
                              >
                                <Network className="w-3.5 h-3.5" aria-hidden="true" />
                                Architecture
                              </button>
                            </div>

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
                  </TiltCard3D>
                </motion.div>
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
              {resolveProjectImage(selectedProject.imageUrl) && !failedImages[selectedProject.id] ? (
                <img
                  src={resolveProjectImage(selectedProject.imageUrl)}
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
