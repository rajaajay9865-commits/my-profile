import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  FileText,
  FolderKanban,
  Home,
  Lock,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profileData.ts';

export type PortfolioPageId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'certifications'
  | 'contact';

interface NavbarProps {
  activeSection: PortfolioPageId;
  onSelectSection: (section: PortfolioPageId) => void;
  onOpenCv: () => void;
  onOpenAdmin: () => void;
}

const NAV_ITEMS: {
  id: PortfolioPageId;
  label: string;
  caption: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Home', caption: 'Overview & Solar Hub', icon: Home },
  { id: 'about', label: 'About', caption: 'Profile, Skills & Team C', icon: User },
  { id: 'services', label: 'Services', caption: 'What I Deliver', icon: Briefcase },
  { id: 'portfolio', label: 'Portfolio', caption: 'Engineering Projects', icon: FolderKanban },
  { id: 'certifications', label: 'Certification', caption: 'Credentials & SQL', icon: Award },
  { id: 'contact', label: 'Contact', caption: 'Reach Out Directly', icon: Mail },
];

export function Navbar({
  activeSection,
  onSelectSection,
  onOpenCv,
  onOpenAdmin,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleSelect = (id: PortfolioPageId) => {
    onSelectSection(id);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Executive Left Side Navigation Rail */}
      <aside
        aria-label="Primary side navigation"
        className="hidden lg:flex fixed top-0 left-0 bottom-0 z-40 w-64 bg-white border-r border-[#DCE3D4] flex-col justify-between px-5 py-7 shadow-[6px_0_30px_-24px_rgba(42,55,28,0.22)]"
      >
        <div>
          {/* Brand Header */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="w-full text-left pb-6 mb-6 border-b border-[#E7EDE0] cursor-pointer group focus-visible:outline-none"
          >
            <span className="font-display text-2xl font-bold tracking-tight text-[#1A2215] block">
              Ajay<span className="text-[#4E6435]">.</span>
            </span>
            <span className="text-xs font-medium text-[#5A6751] block mt-1">
              AI &amp; ML · Full-Stack · IoT
            </span>
          </button>

          {/* Categorized Navigation List */}
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left transition-all duration-150 cursor-pointer border ${
                    isActive
                      ? 'bg-[#3D4E29] text-white border-[#3D4E29] shadow-[0_10px_24px_-14px_rgba(42,55,28,0.65)]'
                      : 'bg-transparent text-[#33402A] border-transparent hover:bg-[#F3F6EF] hover:border-[#DCE3D4]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-white/15 text-[#F0CE75]'
                        : 'bg-[#EEF2E7] text-[#3D4E29] group-hover:bg-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">
                      {item.label}
                    </span>
                    <span
                      className={`block text-[11px] truncate mt-0.5 ${
                        isActive ? 'text-[#D6E3C9]' : 'text-[#67755E]'
                      }`}
                    >
                      {item.caption}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions: Untouched Download CV + Admin */}
        <div className="pt-5 border-t border-[#E7EDE0] space-y-3">
          <button
            type="button"
            onClick={onOpenCv}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-xl transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            Download CV
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-[11px] font-medium text-[#64715A] hover:text-[#1A2215] transition-colors cursor-pointer"
          >
            <Lock className="w-3 h-3" aria-hidden="true" />
            Project Admin
          </button>
        </div>
      </aside>

      {/* Mobile & Tablet Top Header Bar */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[#DCE3D4] px-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-2xl font-bold tracking-tight text-[#1A2215] cursor-pointer"
        >
          Ajay<span className="text-[#4E6435]">.</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            Download CV
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE3D4] bg-[#F5F7F2] text-[#1A2215] hover:border-[#3D4E29] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Out Side Navigation Drawer */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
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
          aria-label="Side Navigation"
          className={`absolute top-0 left-0 h-full w-72 max-w-[82vw] bg-white border-r border-[#DCE3D4] p-6 flex flex-col justify-between transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#E5EAE0]">
              <span className="font-display text-xl font-bold text-[#1A2215]">
                {PROFILE.brand.slice(0, -1)}
                <span className="text-[#4E6435]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE3D4] text-[#4F5B46] hover:text-[#1A2215] hover:border-[#3D4E29] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#3D4E29] text-white font-semibold'
                        : 'text-[#3F4A38] hover:bg-[#F3F6EF]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${isActive ? 'text-[#F0CE75]' : 'text-[#3D4E29]'}`}
                      aria-hidden="true"
                    />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#E5EAE0] space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenCv();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-xl transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Download CV
            </button>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenAdmin();
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-[#64715A] hover:text-[#1A2215] cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Project Admin
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
