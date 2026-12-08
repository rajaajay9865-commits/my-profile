import { Award, Bot, Database, Sparkles, Workflow } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION_AND_CERTS } from '../data/profileData.ts';
import { GraphicalText } from './GraphicalText.tsx';
import { TiltCard3D } from './TiltCard3D.tsx';

function getCredentialMeta(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes('automation')) {
    return {
      icon: Workflow,
      tags: ['RPA Workflow Design', 'Bot Orchestration', 'Process Automation'],
    };
  }
  if (lower.includes('celonis') || lower.includes('agent tool')) {
    return {
      icon: Bot,
      tags: ['Agent Tool Integration', 'Process Intelligence', 'Automated Reasoning'],
    };
  }
  if (lower.includes('trustworthy ai') || lower.includes('agentic')) {
    return {
      icon: Sparkles,
      tags: ['Agentic AI Systems', 'Prompt Safety', 'Reliable AI Pipelines'],
    };
  }
  if (lower.includes('sql')) {
    return {
      icon: Database,
      tags: ['Relational Schemas', 'SQL Querying & Joins', 'Data Integrity'],
    };
  }
  return {
    icon: Award,
    tags: ['Applied Engineering', 'Hands-On Practice', 'Technical Delivery'],
  };
}

export function CertificationsSection() {
  const credentials = EDUCATION_AND_CERTS.filter((item) => item.type !== 'Degree');

  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 bg-[#FAFBF8] min-h-[calc(100vh-5rem)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="text-sm font-semibold text-[#4E6435] mb-2"
          >
            Certifications
          </motion.p>

          <GraphicalText
            as="h2"
            text="Completed certifications & technical workshops."
            highlightText="certifications workshops."
            className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight mb-3"
            delay={0.08}
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="text-[#4B5743] text-[15px] sm:text-base leading-relaxed"
          >
            Industry certifications and hands-on AI &amp; automation programs completed across enterprise platforms and databases.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {credentials.map((cert, index) => {
            const { icon: Icon, tags } = getCredentialMeta(cert.title);
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: 0.1 + index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <TiltCard3D className="h-full">
                  <article className="h-full rounded-2xl bg-white border border-[#DCE3D4] hover:border-[#3D4E29] hover:shadow-[0_20px_40px_-20px_rgba(42,55,28,0.24)] p-6 sm:p-7 transition-all duration-200 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-[#EEF2E7] border border-[#DCE3D4] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#3D4E29]" aria-hidden="true" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#8B6D23] tabular-nums">
                            0{index + 1}
                          </span>
                          <span aria-hidden="true" className="text-[#B8C4AC]">
                            ·
                          </span>
                          <span className="text-xs font-semibold text-[#4E6435]">
                            {cert.type}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A2215] leading-snug mb-2">
                        {cert.title}
                      </h3>

                      <p className="text-sm font-semibold text-[#3D4E29] mb-3">
                        {cert.issuer}
                      </p>

                      <p className="text-sm text-[#4F5B46] leading-relaxed mb-6">
                        {cert.detail}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E8EDE2] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#5A6751]">
                      {tags.map((tag, tagIdx) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          {tagIdx > 0 && (
                            <span aria-hidden="true" className="text-[#B8C4AC]">
                              ·
                            </span>
                          )}
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
