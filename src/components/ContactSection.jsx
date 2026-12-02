import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Linkedin, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { SectionHeader, easeOutExpo } from './MotionPrimitives';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copiedField, setCopiedField] = useState('');

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2200);
    } catch {
      setCopiedField('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    if (endpoint) {
      setStatus({ type: 'submitting', text: 'Sending your message...' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent successfully.',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not reach the form endpoint. Please use direct email handoff below.',
        });
      }
      return;
    }

    const subjectLine = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const bodyText = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subjectLine}&body=${bodyText}`;
    setStatus({
      type: 'success',
      text: 'Opening your email client with your prepared message!',
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect & Collaborate"
          description="Open to HR internships, corporate trainee roles, and business analysis opportunities."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="glass-card flex flex-col justify-between rounded-3xl border border-[#F43F5E]/15 p-6 sm:p-8 lg:col-span-5 dark:border-rose-300/15"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#BE185D] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                <Sparkles className="h-3.5 w-3.5" />
                Direct Contact Details
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#2D1221] dark:text-white">
                Reach Out Anytime
              </h3>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFF5F8] p-4 dark:bg-white/[0.05]">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="flex min-w-0 items-center gap-3 focus:outline-none"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#E11D48] shadow-sm dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                        Email
                      </p>
                      <p className="truncate text-sm font-semibold text-[#2D1221] hover:text-[#E11D48] dark:text-white">
                        {profileData.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(profileData.email, 'email')}
                    aria-label="Copy email address"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F43F5E]/15 bg-white text-[#2D1221] transition hover:border-[#E11D48] hover:text-[#E11D48] dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-rose-100"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFF5F8] p-4 dark:bg-white/[0.05]">
                  <a
                    href={profileData.phoneHref}
                    className="flex min-w-0 items-center gap-3 focus:outline-none"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#E11D48] shadow-sm dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                        Phone
                      </p>
                      <p className="truncate text-sm font-semibold text-[#2D1221] hover:text-[#E11D48] dark:text-white">
                        {profileData.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(profileData.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F43F5E]/15 bg-white text-[#2D1221] transition hover:border-[#E11D48] hover:text-[#E11D48] dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-rose-100"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl bg-[#FFF5F8] p-4 dark:bg-white/[0.05]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#E11D48] shadow-sm dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#2D1221] dark:text-white">
                      {profileData.location}
                    </p>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFF5F8] p-4 transition hover:bg-[#FCE7F3] dark:bg-white/[0.05] dark:hover:bg-white/[0.09]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#E11D48] shadow-sm dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-semibold text-[#2D1221] dark:text-white">
                        linkedin.com/in/anshika-singh-550b8236b
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#E11D48] dark:text-[#FDA4AF]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: easeOutExpo }}
            className="glass-card rounded-3xl border border-[#F43F5E]/15 p-6 sm:p-8 lg:col-span-7 dark:border-rose-300/15"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/80"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="min-h-[46px] w-full rounded-xl border border-[#F43F5E]/15 bg-[#FFF5F8] px-4 py-3 text-sm text-[#2D1221] outline-none transition focus:border-[#E11D48] focus:bg-white focus:ring-2 focus:ring-[#F43F5E]/20 dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-white dark:focus:border-rose-300 dark:focus:bg-[#3A1B31]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/80"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="min-h-[46px] w-full rounded-xl border border-[#F43F5E]/15 bg-[#FFF5F8] px-4 py-3 text-sm text-[#2D1221] outline-none transition focus:border-[#E11D48] focus:bg-white focus:ring-2 focus:ring-[#F43F5E]/20 dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-white dark:focus:border-rose-300 dark:focus:bg-[#3A1B31]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/80"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="HR Internship / Interview Opportunity"
                className="min-h-[46px] w-full rounded-xl border border-[#F43F5E]/15 bg-[#FFF5F8] px-4 py-3 text-sm text-[#2D1221] outline-none transition focus:border-[#E11D48] focus:bg-white focus:ring-2 focus:ring-[#F43F5E]/20 dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-white dark:focus:border-rose-300 dark:focus:bg-[#3A1B31]"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/80"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="w-full resize-y rounded-xl border border-[#F43F5E]/15 bg-[#FFF5F8] px-4 py-3 text-sm text-[#2D1221] outline-none transition focus:border-[#E11D48] focus:bg-white focus:ring-2 focus:ring-[#F43F5E]/20 dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-white dark:focus:border-rose-300 dark:focus:bg-[#3A1B31]"
              />
            </div>

            <AnimatePresence>
              {status.type !== 'idle' && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-4 rounded-xl px-4 py-2.5 text-xs font-medium ${
                    status.type === 'error'
                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {status.text}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={status.type === 'submitting'}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F43F5E] via-[#EC4899] to-[#DB2777] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(225,29,72,0.45)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
