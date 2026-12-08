import { useState } from 'react';
import { motion } from 'motion/react';
import {
  EDUCATION_AND_CERTS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profileData.ts';
import { GraphicalText } from './GraphicalText.tsx';

type AboutTab = 'skills' | 'education';

const TABS: { id: AboutTab; label: string }[] = [
  { id: 'skills', label: 'Technical Skills' },
  { id: 'education', label: 'Academic Track' },
];

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>('skills');
  const [portraitFailed, setPortraitFailed] = useState(false);

  const educationItems = EDUCATION_AND_CERTS.filter((item) => item.type === 'Degree');

  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Staggered Portrait Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-4"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#F3F6EF] border border-[#3D4E29]/30 shadow-[0_24px_48px_-22px_rgba(38,50,27,0.32)] aspect-square max-w-sm mx-auto lg:max-w-none">
              {!portraitFailed ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={`Portrait of ${PROFILE.fullName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2B381E] via-[#3D4E29] to-[#1D2614] p-8 text-center">
                  <span className="font-display text-5xl font-bold text-white tracking-tight">
                    AR
                  </span>
                  <span className="mt-3 text-sm text-[#D6E0CA]">{PROFILE.fullName}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Graphical Heading + Sequential Bio & Staggered Skills */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: 0.1 }}
              className="text-sm font-semibold text-[#4E6435] mb-2"
            >
              About Me
            </motion.p>

            <GraphicalText
              as="h2"
              text="Engineering practical systems across web, AI, and hardware."
              highlightText="web, AI, hardware."
              className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight mb-5"
              delay={0.14}
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#4B5743] text-[15px] sm:text-base leading-relaxed mb-9 max-w-3xl"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Clean Tab Switcher (Skills & Academic Track; Leadership sits cleanly below without duplication) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.42 }}
              role="tablist"
              aria-label="About details"
              className="flex items-center gap-6 sm:gap-8 border-b border-[#DCE3D4] overflow-x-auto"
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
                    className={`relative pb-3.5 text-sm sm:text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:text-[#3D4E29] ${
                      isSelected
                        ? 'text-[#1A2215] font-semibold'
                        : 'text-[#5D6954] hover:text-[#1A2215]'
                    }`}
                  >
                    {tab.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#3D4E29] transition-transform duration-200 origin-left ${
                        isSelected ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </motion.div>

            {/* Tab Panels with One-by-One Staggered Skill Rows */}
            <div className="pt-7 min-h-[260px]">
              {activeTab === 'skills' && (
                <div
                  role="tabpanel"
                  id="about-panel-skills"
                  aria-labelledby="about-tab-skills"
                  className="space-y-5"
                >
                  {SKILL_GROUPS.map((group, groupIdx) => (
                    <motion.div
                      key={group.category}
                      initial={{ opacity: 0, x: -16, y: 10 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.12 + groupIdx * 0.11,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="pb-4 border-b border-[#E9EFE2] last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="font-mono text-[11px] font-semibold text-[#8B6D23] tabular-nums">
                          0{groupIdx + 1}
                        </span>
                        <h3 className="text-sm font-semibold text-[#3D4E29]">
                          {group.category}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-[15px] text-[#2C3625] leading-relaxed pl-7">
                        {group.items}
                      </p>
                    </motion.div>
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
                  {educationItems.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="p-5 rounded-xl bg-[#F6F9F2] border border-[#DCE3D4]"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h3 className="text-[15px] sm:text-base font-semibold text-[#1A2215]">
                          {item.title}
                        </h3>
                        <span className="text-xs font-medium text-[#8B6D23]">{item.type}</span>
                      </div>
                      <p className="text-sm font-medium text-[#3D4E29] mb-1.5">{item.issuer}</p>
                      <p className="text-sm text-[#4F5B46] leading-relaxed">{item.detail}</p>
                    </motion.div>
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
