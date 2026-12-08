import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profileData.ts';

interface HeroSectionProps {
  onOpenCv: () => void;
}

export function HeroSection({ onOpenCv }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F5F8F1] to-[#E6EDE0]"
    >
      {/* Executive olive green & white architectural lattice backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.42]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="hero-olive-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#CFD8C5"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-olive-grid)" />
        </svg>

        {/* Refined olive architectural geometry on the right */}
        <svg
          viewBox="0 0 600 600"
          className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-40 hidden lg:block"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="300" cy="300" r="245" stroke="#3D4E29" strokeOpacity="0.28" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="170" stroke="#6B7F51" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="300" cy="300" r="98" stroke="#9B7A2C" strokeOpacity="0.32" strokeWidth="1.2" />
          <path
            d="M120 220 L300 135 L465 245 L395 435 L195 415 Z"
            stroke="#3D4E29"
            strokeOpacity="0.36"
            strokeWidth="1.2"
          />
          <line x1="300" y1="55" x2="300" y2="545" stroke="#BCC8AF" strokeWidth="1" />
          <line x1="55" y1="300" x2="545" y2="300" stroke="#BCC8AF" strokeWidth="1" />
          <circle cx="300" cy="135" r="4" fill="#3D4E29" />
          <circle cx="465" cy="245" r="3.5" fill="#9B7A2C" />
          <circle cx="195" cy="415" r="3.5" fill="#3D4E29" />
          <circle cx="395" cy="435" r="3" fill="#5A6F40" />
        </svg>

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 82% 24%, rgba(61, 78, 41, 0.14), transparent 48%), radial-gradient(circle at 12% 85%, rgba(86, 107, 58, 0.10), transparent 44%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base font-semibold text-[#4E6435] tracking-wide mb-5">
            {PROFILE.roleSubtitle}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.12] tracking-tight text-[#1A2215] mb-6">
            Hi, I&apos;m{' '}
            <span className="text-[#3D4E29]">{PROFILE.fullName}</span>{' '}
            from {PROFILE.shortLocation}.
          </h1>

          <p className="text-base sm:text-lg text-[#4B5743] leading-relaxed max-w-2xl mb-10">
            Building production-ready full-stack web platforms, document-parsing AI applications,
            and sensor-driven IoT automation systems with clean engineering discipline.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] shadow-[0_10px_24px_-12px_rgba(42,55,28,0.65)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] focus-visible:ring-offset-2"
            >
              View My Projects
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#2A371C] bg-white hover:bg-[#F3F6EF] border border-[#C9D3BE] hover:border-[#3D4E29] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] focus-visible:ring-offset-2"
            >
              <Download className="w-4 h-4 text-[#3D4E29]" aria-hidden="true" />
              Download CV
            </button>
          </div>
        </div>

        {/* Full-width quiet discipline row anchored below hero content */}
        <div className="mt-16 pt-8 border-t border-[#D3DCC8] grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl">
          <div>
            <p className="text-xs font-medium text-[#5A684E] mb-1">Academic Track</p>
            <p className="text-sm font-semibold text-[#1A2215] leading-snug">
              B.E. CSE (AI &amp; ML) · Dhanalakshmi College of Engineering (Affiliated with Anna University)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A684E] mb-1">Core Engineering</p>
            <p className="text-sm font-semibold text-[#1A2215]">
              Full-Stack Web · Applied NLP · ESP32 / PLC IoT
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A684E] mb-1">Leadership</p>
            <p className="text-sm font-semibold text-[#1A2215]">
              Profolio PM · GDG on Campus · SIH 2026 Lead
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
