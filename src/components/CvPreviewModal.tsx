import { useEffect } from 'react';
import { Download, Mail, MapPin, X } from 'lucide-react';
import {
  EDUCATION_AND_CERTS,
  EXPERIENCE_ITEMS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profileData.ts';
import type { Project } from '../types/portfolio.ts';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
  projects: Project[];
}

export function CvPreviewModal({ open, onClose, projects }: CvPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview for S. Ajay Esakki Raja"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] rounded-2xl bg-[#111111] border border-[#262626] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#141414] border-b border-[#262626] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Curriculum Vitae Preview
            </h2>
            <p className="text-xs text-[#ABABAB]">Ajay_Esakki_Raja_CV.pdf</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.cvDownloadUrl}
              download="Ajay_Esakki_Raja_CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#080808] bg-[#00D4FF] hover:bg-[#33dfff] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-lg border border-[#262626] text-[#ABABAB] hover:text-white hover:border-[#00D4FF]/60 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Formatted Resume Document Preview */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-7 text-sm">
          <div className="pb-5 border-b border-[#222222]">
            <h3 className="font-display text-2xl font-bold text-white mb-1">
              {PROFILE.fullName}
            </h3>
            <p className="text-sm text-[#00D4FF] font-medium mb-3">{PROFILE.roleSubtitle}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#ABABAB]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#00D4FF]" aria-hidden="true" />
                {PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F5B841]" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span>github.com/rajaajay9865-commits</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#00D4FF] tracking-wider uppercase mb-2.5">
              Education
            </h4>
            <p className="font-medium text-white">
              B.E. Computer Science and Engineering (AI &amp; ML), 2nd Year
            </p>
            <p className="text-xs text-[#ABABAB]">
              Dhanalakshmi College of Engineering, Chennai (Affiliated with Anna University)
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#00D4FF] tracking-wider uppercase mb-3">
              Technical Skills
            </h4>
            <div className="space-y-2">
              {SKILL_GROUPS.map((group) => (
                <p key={group.category} className="text-xs sm:text-sm leading-relaxed">
                  <span className="font-medium text-white">{group.category}: </span>
                  <span className="text-[#ABABAB]">{group.items}</span>
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#00D4FF] tracking-wider uppercase mb-3">
              Experience &amp; Leadership
            </h4>
            <div className="space-y-3.5">
              {EXPERIENCE_ITEMS.map((item) => (
                <div key={item.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium text-white">{item.role}</p>
                    <span className="font-mono text-xs text-[#F5B841] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#00D4FF] mb-1">{item.organization}</p>
                  <p className="text-xs text-[#ABABAB] leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#00D4FF] tracking-wider uppercase mb-3">
              Selected Projects
            </h4>
            <div className="space-y-3">
              {projects.slice(0, 6).map((proj) => (
                <div key={proj.id}>
                  <p className="font-medium text-white">
                    {proj.title}{' '}
                    <span className="text-xs font-normal text-[#F5B841]">· {proj.category}</span>
                  </p>
                  <p className="text-xs text-[#ABABAB] leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#00D4FF] tracking-wider uppercase mb-2.5">
              Certifications &amp; Workshops
            </h4>
            <ul className="space-y-1.5 text-xs text-[#cccccc]">
              {EDUCATION_AND_CERTS.filter((c) => c.type !== 'Degree').map((cert) => (
                <li key={cert.title}>
                  • {cert.title} — <span className="text-[#ABABAB]">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
