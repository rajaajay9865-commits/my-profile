import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Download, Mail, MapPin, X } from 'lucide-react';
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
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    if (!open) {
      setDownloadError(null);
      setDownloadSuccess(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadPdf = async () => {
    setDownloading(true);
    setDownloadError(null);
    setDownloadSuccess(false);
    try {
      const response = await fetch(PROFILE.cvDownloadUrl, {
        method: 'GET',
        headers: { Accept: 'application/pdf' },
      });
      if (!response.ok) {
        let message = 'Unable to generate PDF resume right now.';
        try {
          const json = await response.json();
          if (json?.error) message = json.error;
        } catch {
          // Non-JSON error body
        }
        throw new Error(message);
      }

      const blob = await response.blob();
      if (blob.size === 0) {
        throw new Error('Downloaded PDF file was empty. Please try again.');
      }

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = 'Ajay_Esakki_Raja_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

      setDownloadSuccess(true);
      window.setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err: unknown) {
      setDownloadError(
        err instanceof Error ? err.message : 'Download failed. Please try again.'
      );
    } finally {
      setDownloading(false);
    }
  };

  if (!open) return null;

  const certifications = EDUCATION_AND_CERTS.filter((c) => c.type !== 'Degree');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview for S. Ajay Esakki Raja"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A2215]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] rounded-2xl bg-white border border-[#DCE3D4] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#F4F7F0] border-b border-[#DCE3D4] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1A2215]">
              Curriculum Vitae Preview
            </h2>
            <p className="text-xs text-[#5A6751]">Ajay_Esakki_Raja_CV.pdf</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {downloading ? 'Preparing PDF...' : 'Download PDF'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-lg border border-[#CFD8C5] bg-white text-[#4F5B46] hover:text-[#1A2215] hover:border-[#3D4E29] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Status feedback */}
        {(downloadError || downloadSuccess) && (
          <div className="px-6 pt-4">
            {downloadError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{downloadError}</span>
              </div>
            )}
            {downloadSuccess && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 text-xs font-medium text-emerald-900"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>CV downloaded as Ajay_Esakki_Raja_CV.pdf</span>
              </div>
            )}
          </div>
        )}

        {/* Concise Formatted Resume Document Preview */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm">
          {/* Header with Exact Original Photo */}
          <div className="pb-5 border-b border-[#E5EBE0] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#1A2215] mb-1">
                {PROFILE.fullName}
              </h3>
              <p className="text-sm text-[#3D4E29] font-semibold mb-2">{PROFILE.roleSubtitle}</p>
              <p className="text-xs text-[#4F5B46] mb-3">
                B.E. CSE (AI &amp; ML), 2nd Year · Dhanalakshmi College of Engineering (Affiliated with Anna University)
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#4F5B46]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#3D4E29]" aria-hidden="true" />
                  {PROFILE.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8B6D23]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span>github.com/rajaajay9865-commits</span>
              </div>
            </div>

            <div className="w-24 h-24 rounded-xl overflow-hidden border border-[#CFD8C5] bg-[#F3F6EF] shrink-0">
              <img
                src={PROFILE.portraitUrl}
                alt={PROFILE.fullName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[52%_40%]"
              />
            </div>
          </div>

          {/* Skills & Tools */}
          <div>
            <h4 className="text-xs font-semibold text-[#3D4E29] tracking-wider uppercase mb-2.5">
              Skills &amp; Tools
            </h4>
            <div className="space-y-1.5">
              {SKILL_GROUPS.map((group) => (
                <p key={group.category} className="text-xs sm:text-[13px] leading-relaxed">
                  <span className="font-semibold text-[#1A2215]">{group.category}: </span>
                  <span className="text-[#4F5B46]">{group.items}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Roles & Internship Experience */}
          <div>
            <h4 className="text-xs font-semibold text-[#3D4E29] tracking-wider uppercase mb-2.5">
              Roles &amp; Experience
            </h4>
            <div className="space-y-2.5">
              {EXPERIENCE_ITEMS.map((item) => (
                <div
                  key={item.role}
                  className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#EEF2E8] last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="font-semibold text-[#1A2215] text-[13px]">{item.role}</p>
                    <p className="text-xs text-[#4F5B46]">{item.organization}</p>
                  </div>
                  <span className="font-mono text-xs text-[#8B6D23] tabular-nums">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects (Titles & Tools only — concise) */}
          <div>
            <h4 className="text-xs font-semibold text-[#3D4E29] tracking-wider uppercase mb-2.5">
              Projects
            </h4>
            <ul className="space-y-2">
              {projects.map((proj) => (
                <li
                  key={proj.id}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-1.5 border-b border-[#EEF2E8] last:border-b-0 last:pb-0"
                >
                  <span className="font-semibold text-[#1A2215] text-[13px]">
                    {proj.title}{' '}
                    <span className="text-xs font-medium text-[#8B6D23]">· {proj.category}</span>
                  </span>
                  <span className="text-xs text-[#5A6751]">
                    {proj.techStack.slice(0, 4).join(' · ')}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-xs font-semibold text-[#3D4E29] tracking-wider uppercase mb-2.5">
              Certifications
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#2C3625]">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  • <span className="font-medium text-[#1A2215]">{cert.title}</span> —{' '}
                  <span className="text-[#5A6751]">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
