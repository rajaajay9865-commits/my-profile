import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profileData.ts';

interface NavbarProps {
  activeSection: string;
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onOpenCv }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#DCE3D4] shadow-[0_4px_20px_-12px_rgba(42,55,28,0.18)]'
            : 'bg-white/88 backdrop-blur-sm border-b border-[#E8ECE2]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#home"
            className="font-display text-2xl font-bold tracking-tight text-[#1A2215] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] rounded"
          >
            Ajay<span className="text-[#4E6435]">.</span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-active={isActive ? 'true' : 'false'}
                  className={`nav-underline whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-[#2A371C] font-semibold' : 'text-[#525E49] hover:text-[#1A2215]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCv}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] focus-visible:ring-offset-2"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Download CV
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE3D4] bg-[#F5F7F2] text-[#1A2215] hover:border-[#3D4E29] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive slide-out right-side mobile drawer */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#1A2215]/45 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-72 max-w-[82vw] bg-white border-l border-[#DCE3D4] p-6 flex flex-col justify-between transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#E5EAE0]">
              <span className="font-display text-xl font-bold text-[#1A2215]">
                {PROFILE.brand.slice(0, -1)}
                <span className="text-[#4E6435]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE3D4] text-[#4F5B46] hover:text-[#1A2215] hover:border-[#3D4E29] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'text-[#2A371C] bg-[#EEF2E7] font-semibold'
                        : 'text-[#4F5B46] hover:text-[#1A2215] hover:bg-[#F5F7F2]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#E5EAE0]">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenCv();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Download CV
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
