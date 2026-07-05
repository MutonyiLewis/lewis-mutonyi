import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';

export default function ContactCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section-padding">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-dark-2 p-10 md:p-16 text-center"
        >
          {/* Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-brand-500/15 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-64 h-16 bg-violet-500/10 blur-2xl rounded-full" />
          <div className="absolute inset-0 grid-pattern opacity-30" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-xs font-mono mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Currently accepting new projects
            </div>

            <h2 className="font-display font-bold text-4xl md:text-6xl text-white mb-4 text-balance">
              Let's build something{' '}
              <span className="gradient-text">extraordinary</span>
            </h2>

            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
              Whether you need software, an AI system, security consulting, or a strategic technology partner — let's talk.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/contact" className="btn-primary text-base px-8 py-3.5">
                Hire Me <FiArrowRight />
              </Link>
              <Link to="/contact" className="btn-secondary text-base px-8 py-3.5">
                <FiCalendar size={15} /> Schedule a Consultation
              </Link>
            </div>

            {/* Social proof micro-line */}
            <p className="text-xs text-gray-500 mt-6">
              Trusted by teams in healthcare, telecom, and enterprise across East Africa
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
