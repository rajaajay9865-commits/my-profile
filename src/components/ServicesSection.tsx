import { BrainCircuit, Code2, Cpu } from 'lucide-react';
import { SERVICES } from '../data/profileData.ts';

const ICONS: Record<string, typeof Code2> = {
  'full-stack': Code2,
  'ai-nlp': BrainCircuit,
  'iot-automation': Cpu,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-28 border-t border-[#181818] bg-[#080808]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#00D4FF] mb-2">Services</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            What I build and deliver.
          </h2>
          <p className="text-[#ABABAB] text-[15px] sm:text-base leading-relaxed">
            End-to-end engineering from relational backends and NLP interfaces to connected embedded prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id] ?? Code2;
            return (
              <article
                key={service.id}
                className="group relative rounded-2xl bg-[#141414] border border-[#262626] p-7 sm:p-8 transition-all duration-200 ease-out hover:-translate-y-2.5 hover:border-[#00D4FF]/60 hover:bg-[#181c20]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#1c1c1c] border border-[#262626] group-hover:border-[#00D4FF]/50 group-hover:bg-[#00D4FF]/10 flex items-center justify-center transition-colors duration-200">
                    <Icon
                      className="w-6 h-6 text-[#00D4FF] transition-transform duration-200 group-hover:scale-105"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-mono text-xs text-[#6e6e6e] group-hover:text-[#F5B841] tabular-nums transition-colors">
                    {service.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-[#ABABAB] leading-relaxed mb-6">
                  {service.description}
                </p>

                <p className="text-xs text-[#8a8a8a] group-hover:text-[#d0d0d0] leading-relaxed pt-4 border-t border-[#222222] transition-colors">
                  {service.stack}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
