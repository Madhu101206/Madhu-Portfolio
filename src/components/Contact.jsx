import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiGeeksforgeeks, SiLeetcode } from 'react-icons/si';
import { PROFILE } from '../data/profile';
import { sendContactMessage } from '../services/emailService';

const CONTACT_ICON_MAP = {
  Email: Mail,
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  LeetCode: SiLeetcode,
  GeeksforGeeks: SiGeeksforgeeks,
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email, subject, and message.',
      });
      return;
    }

    setStatus({ type: 'sending', message: '' });
    try {
      const result = await sendContactMessage(form);
      setStatus({
        type: 'success',
        message: result.detail,
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: `${err?.message || 'Unable to deliver automatically right now.'} You can also email ${PROFILE.email} directly below.`,
      });
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-3xl"
      >
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B5C6B]">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#6795A0] to-[#BBA9D7]" />
          Conclusion &amp; Contact
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101820] sm:text-4xl">
          <span className="gradient-text-botanical">Let&apos;s Connect</span>
        </h2>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Closing Statement & Links */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col justify-between gap-6"
        >
          <div className="glass-card gradient-border-botanical rounded-3xl p-7">
            <p className="text-base leading-relaxed text-[#3B5C6B]">
              &ldquo;{PROFILE.contactClosing}&rdquo;
            </p>

            <div className="mt-7 space-y-3 border-t border-[#94B9C1]/30 pt-6">
              {PROFILE.socialLinks.map((item) => {
                const Icon = CONTACT_ICON_MAP[item.name] || Mail;
                const isMail = item.name === 'Email';
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    className="glass-pill flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-[#101820] transition-colors hover:border-[#88799F]/60"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#6795A0]" />
                      <span>{item.name}</span>
                    </span>
                    <span className="text-xs font-medium text-[#89969F]">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <div className="glass-card gradient-border-botanical rounded-3xl p-7 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#3B5C6B]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Name"
                    className="glass-pill w-full rounded-xl px-4 py-2.5 text-sm text-[#101820] placeholder:text-[#89969F] focus:border-[#6795A0] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#3B5C6B]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="glass-pill w-full rounded-xl px-4 py-2.5 text-sm text-[#101820] placeholder:text-[#89969F] focus:border-[#6795A0] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-[#3B5C6B]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship / Collaboration / Inquiry"
                  className="glass-pill w-full rounded-xl px-4 py-2.5 text-sm text-[#101820] placeholder:text-[#89969F] focus:border-[#6795A0] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#3B5C6B]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="glass-pill w-full rounded-xl px-4 py-3 text-sm text-[#101820] placeholder:text-[#89969F] focus:border-[#6795A0] focus:outline-none"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-600/30 bg-emerald-50 text-emerald-800'
                      : 'border-rose-500/35 bg-rose-50 text-rose-700'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <p>{status.message}</p>
                    {status.type === 'error' && form.email && (
                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`}
                        className="mt-1.5 inline-block font-semibold underline text-[#101820]"
                      >
                        Open in Email Client &rarr;
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'sending'}
                className="btn-primary-botanical inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status.type === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
