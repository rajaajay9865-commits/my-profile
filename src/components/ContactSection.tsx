import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profileData.ts';

interface ContactSectionProps {
  onOpenCv: () => void;
}

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!successMsg) return;
    const timer = window.setTimeout(() => setSuccessMsg(null), 5000);
    return () => window.clearTimeout(timer);
  }, [successMsg]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Please include a message of at least 5 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || 'Could not send your message. Please try again.');
      }
      setSuccessMsg(payload.message || 'Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong while sending.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-28 border-t border-[#181818] bg-[#080808]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (~35% -> 5 cols) */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#00D4FF] mb-2">Contact</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Let&apos;s connect.
            </h2>
            <p className="text-[#ABABAB] text-[15px] leading-relaxed mb-8">
              Open to software engineering internships, AI/ML collaborations, IoT prototyping, and campus technical workshops.
            </p>

            <div className="space-y-4 mb-8">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 text-sm sm:text-[15px] text-white hover:text-[#00D4FF] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#141414] border border-[#262626] group-hover:border-[#00D4FF]/60 flex items-center justify-center shrink-0 transition-colors">
                  <Send className="w-4 h-4 text-[#00D4FF]" aria-hidden="true" />
                </span>
                <span>{PROFILE.email}</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm sm:text-[15px] text-[#ABABAB]">
                <span className="w-10 h-10 rounded-xl bg-[#141414] border border-[#262626] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#F5B841]" aria-hidden="true" />
                </span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* Social Media Icons with smooth hover lift */}
            <div className="flex items-center gap-3 mb-9">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-11 h-11 rounded-xl bg-[#141414] border border-[#262626] text-[#ABABAB] hover:text-[#00D4FF] hover:border-[#00D4FF]/60 hover:-translate-y-1 flex items-center justify-center transition-all duration-150"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-11 h-11 rounded-xl bg-[#141414] border border-[#262626] text-[#ABABAB] hover:text-[#00D4FF] hover:border-[#00D4FF]/60 hover:-translate-y-1 flex items-center justify-center transition-all duration-150"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="w-11 h-11 rounded-xl bg-[#141414] border border-[#262626] text-[#ABABAB] hover:text-[#00D4FF] hover:border-[#00D4FF]/60 hover:-translate-y-1 flex items-center justify-center transition-all duration-150"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#080808] bg-[#00D4FF] hover:bg-[#33dfff] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download CV
            </button>
          </div>

          {/* Right Column (~60% -> 7 cols) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#141414] border border-[#262626] p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#e5e5e5] mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl bg-[#0d0d0d] border border-[#262626] px-4 py-3 text-sm text-white placeholder-[#6f6f6f] focus:outline-none focus:border-[#00D4FF] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#e5e5e5] mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[#0d0d0d] border border-[#262626] px-4 py-3 text-sm text-white placeholder-[#6f6f6f] focus:outline-none focus:border-[#00D4FF] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#e5e5e5] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about an internship opportunity, project, or collaboration..."
                  className="w-full rounded-xl bg-[#0d0d0d] border border-[#262626] px-4 py-3 text-sm text-white placeholder-[#6f6f6f] focus:outline-none focus:border-[#00D4FF] transition-colors resize-y"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl bg-red-500/10 border border-red-500/35 px-4 py-3 text-sm text-red-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl bg-emerald-500/12 border border-emerald-500/40 px-4 py-3 text-sm font-medium text-emerald-300"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#080808] bg-[#00D4FF] hover:bg-[#33dfff] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {submitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
