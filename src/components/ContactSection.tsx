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
import { GraphicalText } from './GraphicalText.tsx';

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
    <section id="contact" className="py-16 sm:py-20 bg-[#F4F7F0] min-h-[calc(100vh-5rem)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (~35% -> 5 cols) */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#4E6435] mb-2">Contact</p>
            <GraphicalText
              as="h2"
              text="Let's connect."
              highlightText="connect."
              className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight mb-4"
              delay={0.08}
            />
            <p className="text-[#4B5743] text-[15px] leading-relaxed mb-8">
              Open to software engineering internships, AI/ML collaborations, IoT prototyping, and campus technical workshops.
            </p>

            <div className="space-y-4 mb-8">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 text-sm sm:text-[15px] font-medium text-[#1A2215] hover:text-[#3D4E29] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE3D4] group-hover:border-[#3D4E29] flex items-center justify-center shrink-0 transition-colors">
                  <Send className="w-4 h-4 text-[#3D4E29]" aria-hidden="true" />
                </span>
                <span>{PROFILE.email}</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm sm:text-[15px] text-[#4F5B46]">
                <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE3D4] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#8B6D23]" aria-hidden="true" />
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
                className="w-11 h-11 rounded-xl bg-white border border-[#DCE3D4] text-[#4F5B46] hover:text-white hover:bg-[#3D4E29] hover:border-[#3D4E29] hover:-translate-y-1 flex items-center justify-center transition-all duration-150"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-11 h-11 rounded-xl bg-white border border-[#DCE3D4] text-[#4F5B46] hover:text-white hover:bg-[#3D4E29] hover:border-[#3D4E29] hover:-translate-y-1 flex items-center justify-center transition-all duration-150"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="w-11 h-11 rounded-xl bg-white border border-[#DCE3D4] text-[#4F5B46] hover:text-white hover:bg-[#3D4E29] hover:border-[#3D4E29] hover:-translate-y-1 flex items-center justify-center transition-all duration-150"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] focus-visible:ring-offset-2"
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
              className="rounded-2xl bg-white border border-[#DCE3D4] shadow-[0_16px_40px_-24px_rgba(42,55,28,0.2)] p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#1A2215] mb-2"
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
                  className="w-full rounded-xl bg-[#FAFBF8] border border-[#CFD8C5] px-4 py-3 text-sm text-[#1A2215] placeholder-[#7C8873] focus:outline-none focus:border-[#3D4E29] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#1A2215] mb-2"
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
                  className="w-full rounded-xl bg-[#FAFBF8] border border-[#CFD8C5] px-4 py-3 text-sm text-[#1A2215] placeholder-[#7C8873] focus:outline-none focus:border-[#3D4E29] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#1A2215] mb-2"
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
                  className="w-full rounded-xl bg-[#FAFBF8] border border-[#CFD8C5] px-4 py-3 text-sm text-[#1A2215] placeholder-[#7C8873] focus:outline-none focus:border-[#3D4E29] focus:bg-white transition-colors resize-y"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-sm font-medium text-emerald-900"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D4E29] focus-visible:ring-offset-2"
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
