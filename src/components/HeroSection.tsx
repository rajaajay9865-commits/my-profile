import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profileData.ts';

interface HeroSectionProps {
  onOpenCv: () => void;
}

export function HeroSection({ onOpenCv }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#080808]"
    >
      {/* Subtle architectural geometric grid & soft depth gradient */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.14]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="hero-tech-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#2b2b2b"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-tech-grid)" />
        </svg>

        {/* Subtle geometric constellation overlay on the right */}
        <svg
          viewBox="0 0 600 600"
          className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-25 hidden lg:block"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="300" cy="300" r="240" stroke="#00D4FF" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="300" cy="300" r="165" stroke="#262626" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="300" cy="300" r="95" stroke="#F5B841" strokeOpacity="0.26" strokeWidth="1" />
          <path
            d="M120 220 L300 135 L465 245 L395 435 L195 415 Z"
            stroke="#00D4FF"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <line x1="300" y1="60" x2="300" y2="540" stroke="#262626" strokeWidth="1" />
          <line x1="60" y1="300" x2="540" y2="300" stroke="#262626" strokeWidth="1" />
          <circle cx="300" cy="135" r="3.5" fill="#00D4FF" />
          <circle cx="465" cy="245" r="3" fill="#F5B841" />
          <circle cx="195" cy="415" r="3" fill="#00D4FF" />
          <circle cx="395" cy="435" r="2.5" fill="#FFFFFF" fillOpacity="0.65" />
        </svg>

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 32%, rgba(0, 212, 255, 0.08), transparent 46%), radial-gradient(circle at 18% 76%, rgba(245, 184, 65, 0.05), transparent 42%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base font-medium text-[#F5B841] tracking-wide mb-5">
            {PROFILE.roleSubtitle}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.12] tracking-tight text-white mb-6">
            Hi, I&apos;m{' '}
            <span className="text-[#00D4FF]">{PROFILE.fullName}</span>{' '}
            from {PROFILE.shortLocation}.
          </h1>

          <p className="text-base sm:text-lg text-[#ABABAB] leading-relaxed max-w-2xl mb-10">
            Building production-ready full-stack web platforms, document-parsing AI applications,
            and sensor-driven IoT automation systems with clean engineering discipline.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#080808] bg-[#00D4FF] hover:bg-[#33dfff] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              View My Projects
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#141414] hover:bg-[#1c1c1c] border border-[#262626] hover:border-[#00D4FF]/60 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
            >
              <Download className="w-4 h-4 text-[#00D4FF]" aria-hidden="true" />
              Download CV
            </button>
          </div>
        </div>

        {/* Full-width quiet discipline row anchored below hero content */}
        <div className="mt-16 pt-8 border-t border-[#1e1e1e] grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl">
          <div>
            <p className="text-xs text-[#ABABAB] mb-1">Academic Track</p>
            <p className="text-sm font-medium text-white leading-snug">
              B.E. CSE (AI &amp; ML) · Dhanalakshmi College of Engineering (Affiliated with Anna University)
            </p>
          </div>
          <div>
            <p className="text-xs text-[#ABABAB] mb-1">Core Engineering</p>
            <p className="text-sm font-medium text-white">
              Full-Stack Web · Applied NLP · ESP32 / PLC IoT
            </p>
          </div>
          <div>
            <p className="text-xs text-[#ABABAB] mb-1">Leadership</p>
            <p className="text-sm font-medium text-white">
              Profolio PM · GDG on Campus · SIH 2026 Lead
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
