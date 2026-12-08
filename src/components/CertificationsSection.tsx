import { Award } from 'lucide-react';
import { EDUCATION_AND_CERTS } from '../data/profileData.ts';

export function CertificationsSection() {
  const credentials = EDUCATION_AND_CERTS.filter((item) => item.type !== 'Degree');

  return (
    <section
      id="certifications"
      className="py-24 sm:py-28 border-t border-[#181818] bg-[#0b0b0b]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#F5B841] mb-2">Certifications</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            Verified technical credentials &amp; workshops.
          </h2>
          <p className="text-[#ABABAB] text-[15px] sm:text-base leading-relaxed">
            Continuous specialization across Java systems programming, enterprise RPA automation, and trustworthy agentic AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {credentials.map((cert) => (
            <article
              key={cert.title}
              className="rounded-2xl bg-[#141414] border border-[#262626] hover:border-[#F5B841]/50 p-7 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-medium text-[#F5B841]">{cert.type}</span>
                  <Award className="w-5 h-5 text-[#F5B841]/80 shrink-0" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-sm text-[#00D4FF] mb-3">{cert.issuer}</p>
              </div>
              <p className="text-sm text-[#ABABAB] leading-relaxed">{cert.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
