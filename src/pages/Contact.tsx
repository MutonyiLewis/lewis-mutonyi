import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiDownload, FiSend, FiCheck } from 'react-icons/fi';
import { BsWhatsapp } from 'react-icons/bs';
import { personalInfo } from '../data';

const contactMethods = [
  { icon: <FiMail size={18} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: 'cyan' },
  { icon: <FiLinkedin size={18} />, label: "LinkedIn", value: "linkedin.com/in/lewis-mutonyi", href: personalInfo.linkedin, color: 'violet' },
  { icon: <FiGithub size={18} />, label: "GitHub", value: "github.com/lewis-mutonyi", href: personalInfo.github, color: 'emerald' },
  { icon: <BsWhatsapp size={18} />, label: "WhatsApp", value: "+254 700 000 000", href: personalInfo.whatsapp, color: 'amber' },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  cyan: { bg: 'bg-brand-500/10', text: 'text-brand-400', border: 'border-brand-500/20' },
  violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
};

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'; // Replace with your Formspree form ID

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: '', budget: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '', budget: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = "w-full px-4 py-3 bg-surface-dark-3 border border-white/[0.08] rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-surface-dark-2 transition-all duration-200";

  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="section-container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="section-eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 inline-block" />
              Get in touch
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              Let's build something{' '}
              <span className="gradient-text">great together</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Have a project in mind, or just want to talk tech? I respond within 24 hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact methods sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 space-y-4"
            >
              {contactMethods.map((method) => {
                const cfg = colorMap[method.color];
                return (
                  <a
                    key={method.label}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-base card-hover p-4 flex items-center gap-4 block"
                  >
                    <div className={`p-2.5 rounded-xl ${cfg.bg} ${cfg.text} border ${cfg.border} flex-shrink-0`}>
                      {method.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">{method.label}</p>
                      <p className="text-sm font-medium text-white">{method.value}</p>
                    </div>
                  </a>
                );
              })}

              {/* Resume download */}
              <a
                href={personalInfo.resumeUrl}
                download
                className="card-base border-brand-500/20 p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-transform duration-300 group"
              >
                <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex-shrink-0">
                  <FiDownload size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Download</p>
                  <p className="text-sm font-medium text-white group-hover:text-brand-400 transition-colors">
                    Lewis Mutonyi — Resume.pdf
                  </p>
                </div>
              </a>

              {/* Availability card */}
              <div className="card-base border-emerald-500/20 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-medium text-emerald-400">Currently Available</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Open to new projects, freelance contracts, and consulting engagements.
                  Typical response time: same day.
                </p>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <div className="card-base border-brand-500/20 p-6 md:p-8">
                {status === 'success' ? (
                  <div className="text-center py-12">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                      <FiCheck size={24} className="text-emerald-400" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-2">Message sent!</h3>
                    <p className="text-gray-400 text-sm">
                      I'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="btn-secondary mt-6 text-sm"
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-400 mb-1.5 font-mono">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1.5 font-mono">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="you@company.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-gray-400 mb-1.5 font-mono">Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="Project inquiry / Consultation / etc."
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-gray-400 mb-1.5 font-mono">Budget Range</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select a range...</option>
                        <option value="< $1,000">Under $1,000</option>
                        <option value="$1,000 – $5,000">$1,000 – $5,000</option>
                        <option value="$5,000 – $15,000">$5,000 – $15,000</option>
                        <option value="$15,000+">$15,000+</option>
                        <option value="Ongoing / Retainer">Ongoing / Retainer</option>
                        <option value="Let's discuss">Let's discuss</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-gray-400 mb-1.5 font-mono">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell me about your project, goals, and timeline..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {status === 'error' && (
                      <p className="text-red-400 text-sm">Something went wrong. Please try emailing directly.</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? (
                        <span className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <>
                          <FiSend size={15} /> Send Message
                        </>
                      )}
                    </button>

                    <p className="text-xs text-gray-500 text-center">
                      No spam. Your information is never shared.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
