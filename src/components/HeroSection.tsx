import { ArrowDownRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profileData.ts';
import { GraphicalText } from './GraphicalText.tsx';
import { Hero3DExplorer } from './Hero3DExplorer.tsx';
import type { PortfolioPageId } from './Navbar.tsx';

interface HeroSectionProps {
  onOpenCv: () => void;
  onNavigateSection: (section: PortfolioPageId) => void;
}

export function HeroSection({ onOpenCv, onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center py-14 lg:py-16 overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F6F9F2] to-[#E9F0E2]"
    >
      {/* Modern space-solar orbital meridian backdrop in executive olive & warm gold */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="solar-horizon-glow" cx="76%" cy="38%" r="48%">
              <stop offset="0%" stopColor="#D9AE4E" stopOpacity="0.16" />
              <stop offset="48%" stopColor="#4E6435" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sage-nebula-glow" cx="14%" cy="82%" r="42%">
              <stop offset="0%" stopColor="#3D4E29" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#solar-horizon-glow)" />
          <rect width="1440" height="900" fill="url(#sage-nebula-glow)" />

          {/* Sweeping celestial orbital rings */}
          <g fill="none" strokeLinecap="round">
            <ellipse
              cx="1050"
              cy="390"
              rx="620"
              ry="260"
              transform="rotate(-14 1050 390)"
              stroke="#C9D4BE"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <ellipse
              cx="1050"
              cy="390"
              rx="470"
              ry="195"
              transform="rotate(-14 1050 390)"
              stroke="#C79B3B"
              strokeWidth="1"
              strokeDasharray="5 9"
              strokeOpacity="0.4"
            />
            <ellipse
              cx="1050"
              cy="390"
              rx="790"
              ry="340"
              transform="rotate(-14 1050 390)"
              stroke="#D5DEC9"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        {/* Balanced 2-Column Split: Graphical Headline + Auto-Revolving Neural Solar System */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-stretch">
          <div className="xl:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-[15px] font-semibold text-[#4E6435] tracking-wide mb-4"
            >
              {PROFILE.roleSubtitle}
            </motion.p>

            <GraphicalText
              as="h1"
              text={`Hi, I'm ${PROFILE.fullName} from ${PROFILE.shortLocation}.`}
              highlightText={PROFILE.fullName}
              className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.12] tracking-tight text-[#1A2215] mb-6"
              delay={0.08}
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-[17px] text-[#4B5743] leading-relaxed max-w-xl mb-9"
            >
              Building production-ready full-stack web platforms, document-parsing AI applications,
              and sensor-driven IoT automation systems—paired with hands-on project management and
              hackathon team leadership.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigateSection('portfolio')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] shadow-[0_10px_24px_-12px_rgba(42,55,28,0.65)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] focus-visible:ring-offset-2"
              >
                View My Projects
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#2A371C] bg-white hover:bg-[#F3F6EF] border border-[#C9D3BE] hover:border-[#3D4E29] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 text-[#3D4E29]" aria-hidden="true" />
                Download CV
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="xl:col-span-6"
          >
            <Hero3DExplorer
              onNavigateSection={(sec) =>
                onNavigateSection(sec as PortfolioPageId)
              }
            />
          </motion.div>
        </div>

        {/* Full-width quiet discipline row anchored below hero split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-8 border-t border-[#D3DCC8] grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl"
        >
          <div>
            <p className="text-xs font-medium text-[#5A684E] mb-1">Academic Track</p>
            <p className="text-sm font-semibold text-[#1A2215] leading-snug">
              B.E. CSE (AI &amp; ML) · Dhanalakshmi College of Engineering (Affiliated with Anna University)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A684E] mb-1">Core Engineering</p>
            <button
              type="button"
              onClick={() => onNavigateSection('services')}
              className="text-left text-sm font-semibold text-[#1A2215] hover:text-[#3D4E29] transition-colors cursor-pointer"
            >
              Full-Stack Web · Applied NLP · ESP32 / PLC IoT
            </button>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A684E] mb-1">Leadership</p>
            <button
              type="button"
              onClick={() => onNavigateSection('about')}
              className="text-left text-sm font-semibold text-[#3D4E29] hover:text-[#222D17] transition-colors cursor-pointer"
            >
              Profolio Team C PM · GDG on Campus · SIH 2026 Lead
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
