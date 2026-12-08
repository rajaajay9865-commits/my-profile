import { useState } from 'react';
import {
  EDUCATION_AND_CERTS,
  EXPERIENCE_ITEMS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profileData.ts';

type AboutTab = 'skills' | 'experience' | 'education';

const TABS: { id: AboutTab; label: string }[] = [
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education & Certifications' },
];

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>('skills');
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="about" className="py-24 sm:py-28 border-t border-[#181818] bg-[#080808]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (~35% -> 4 cols on 12-col grid) */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="relative rounded-2xl overflow-hidden bg-[#141414] border border-[#00D4FF]/30 shadow-[0_0_40px_-14px_rgba(0,212,255,0.28)] aspect-[3/4] max-w-sm mx-auto lg:max-w-none">
              {!portraitFailed ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={`Studio portrait of ${PROFILE.fullName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141414] via-[#0e161a] to-[#080808] p-8 text-center">
                  <span className="font-display text-5xl font-bold text-[#00D4FF] tracking-tight">
                    AR
                  </span>
                  <span className="mt-3 text-sm text-[#ABABAB]">{PROFILE.fullName}</span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808]/80 to-transparent" />
            </div>
          </div>

          {/* Right Column (~60% -> 8 cols on 12-col grid) */}
          <div className="lg:col-span-7 xl:col-span-8">
            <p className="text-sm font-medium text-[#00D4FF] mb-2">About Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
              Engineering practical systems across web, AI, and hardware.
            </h2>
            <p className="text-[#ABABAB] text-[15px] sm:text-base leading-relaxed mb-9 max-w-3xl">
              {PROFILE.bio}
            </p>

            {/* Interactive Tab Switcher with animated cyan active underline */}
            <div
              role="tablist"
              aria-label="About details"
              className="flex items-center gap-6 sm:gap-8 border-b border-[#262626] overflow-x-auto"
            >
              {TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`about-panel-${tab.id}`}
                    id={`about-tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative pb-3.5 text-sm sm:text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:text-[#00D4FF] ${
                      isSelected ? 'text-white' : 'text-[#ABABAB] hover:text-white'
                    }`}
                  >
                    {tab.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#00D4FF] transition-transform duration-200 origin-left ${
                        isSelected ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Tab Panels */}
            <div className="pt-7 min-h-[290px]">
              {activeTab === 'skills' && (
                <div
                  role="tabpanel"
                  id="about-panel-skills"
                  aria-labelledby="about-tab-skills"
                  className="space-y-5"
                >
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.category}
                      className="pb-4 border-b border-[#1c1c1c] last:border-b-0 last:pb-0"
                    >
                      <h3 className="text-sm font-semibold text-[#00D4FF] mb-1.5">
                        {group.category}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#E5E5E5] leading-relaxed">
                        {group.items}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'experience' && (
                <div
                  role="tabpanel"
                  id="about-panel-experience"
                  aria-labelledby="about-tab-experience"
                  className="space-y-6"
                >
                  {EXPERIENCE_ITEMS.map((item) => (
                    <div
                      key={`${item.role}-${item.organization}`}
                      className="pb-5 border-b border-[#1c1c1c] last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h3 className="text-[15px] sm:text-base font-semibold text-white">
                          {item.role}
                        </h3>
                        <span className="font-mono text-xs text-[#F5B841] tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-sm text-[#00D4FF] mb-1.5">{item.organization}</p>
                      <p className="text-sm text-[#ABABAB] leading-relaxed">{item.summary}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'education' && (
                <div
                  role="tabpanel"
                  id="about-panel-education"
                  aria-labelledby="about-tab-education"
                  className="space-y-5"
                >
                  {EDUCATION_AND_CERTS.map((item) => (
                    <div
                      key={item.title}
                      className="pb-4 border-b border-[#1c1c1c] last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h3 className="text-[15px] sm:text-base font-semibold text-white">
                          {item.title}
                        </h3>
                        <span className="text-xs text-[#F5B841]">{item.type}</span>
                      </div>
                      <p className="text-sm text-[#00D4FF] mb-1">{item.issuer}</p>
                      <p className="text-sm text-[#ABABAB] leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
