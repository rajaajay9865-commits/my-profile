import { BrainCircuit, Code2, Cpu } from 'lucide-react';
import { SERVICES } from '../data/profileData.ts';

const ICONS: Record<string, typeof Code2> = {
  'full-stack': Code2,
  'ai-nlp': BrainCircuit,
  'iot-automation': Cpu,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-28 border-t border-[#E2E8DA] bg-[#F3F6EF]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#4E6435] mb-2">Services</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight mb-3">
            What I build and deliver.
          </h2>
          <p className="text-[#4B5743] text-[15px] sm:text-base leading-relaxed">
            End-to-end engineering from relational backends and NLP interfaces to connected embedded prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id] ?? Code2;
            return (
              <article
                key={service.id}
                className="group relative rounded-2xl bg-white border border-[#DCE3D4] p-7 sm:p-8 transition-all duration-200 ease-out hover:-translate-y-2.5 hover:border-[#3D4E29] hover:shadow-[0_20px_40px_-20px_rgba(42,55,28,0.28)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#EEF2E7] border border-[#DCE3D4] group-hover:border-[#3D4E29] group-hover:bg-[#3D4E29] flex items-center justify-center transition-colors duration-200">
                    <Icon
                      className="w-6 h-6 text-[#3D4E29] group-hover:text-white transition-colors duration-200"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-mono text-xs text-[#7B876F] group-hover:text-[#3D4E29] font-medium tabular-nums transition-colors">
                    {service.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#1A2215] mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-[#4F5B46] leading-relaxed mb-6">
                  {service.description}
                </p>

                <p className="text-xs text-[#64715A] group-hover:text-[#2A371C] leading-relaxed pt-4 border-t border-[#E8EDE2] transition-colors">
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
