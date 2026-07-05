import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiCalendar, FiBriefcase, FiCheck } from 'react-icons/fi';
import { experiences } from '../data';
import SectionHeader from '../components/ui/SectionHeader';
import ContactCTA from '../components/sections/ContactCTA';

const colorMap: Record<string, { dot: string; border: string; badge: string }> = {
  cyan: { dot: 'bg-brand-400', border: 'border-brand-500/30', badge: 'bg-brand-500/10 text-brand-400' },
  violet: { dot: 'bg-violet-400', border: 'border-violet-500/30', badge: 'bg-violet-500/10 text-violet-400' },
  emerald: { dot: 'bg-emerald-400', border: 'border-emerald-500/30', badge: 'bg-emerald-500/10 text-emerald-400' },
  amber: { dot: 'bg-amber-400', border: 'border-amber-500/30', badge: 'bg-amber-500/10 text-amber-400' },
};

function ExperienceItem({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const cfg = colorMap[exp.color] || colorMap.cyan;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent" />

      {/* Timeline dot */}
      <div className={`absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full ${cfg.dot} ring-4 ring-surface-dark-3`} />

      <div className={`card-base ${cfg.border} p-6 hover:-translate-y-0.5 transition-transform duration-300`}>
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display font-bold text-xl text-white mb-1">{exp.role}</h3>
            <p className={`font-semibold text-sm ${cfg.badge.split(' ')[1]}`}>{exp.company}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className={`badge ${cfg.badge}`}>
              <FiBriefcase size={11} /> {exp.type}
            </span>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <FiCalendar size={11} /> {exp.period}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <FiMapPin size={11} /> {exp.location}
            </div>
          </div>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-5">{exp.description}</p>

        {/* Achievements */}
        <div className="space-y-2 mb-5">
          {exp.achievements.map((achievement) => (
            <div key={achievement} className="flex items-start gap-2.5">
              <div className="flex-shrink-0 w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mt-0.5">
                <FiCheck size={9} className="text-emerald-400" />
              </div>
              <p className="text-sm text-gray-300">{achievement}</p>
            </div>
          ))}
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
          {exp.technologies.map((tech) => (
            <span key={tech} className="skill-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="section-container">
          <SectionHeader
            eyebrow="Work history"
            title="Professional "
            highlight="experience"
            description="Four years across healthcare, telecom, enterprise, and research — each role sharpening a different edge."
          />

          {/* Education callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="card-base border-brand-500/20 p-5 mb-10 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center text-lg flex-shrink-0">
              🎓
            </div>
            <div>
              <p className="font-semibold text-white text-sm">BSc Computer Science & Informatics</p>
              <p className="text-gray-400 text-sm">Strathmore University, Nairobi · Graduated with distinction</p>
            </div>
            <div className="ml-auto badge badge-cyan hidden sm:flex">
              Foundation
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="max-w-3xl">
            {experiences.map((exp, i) => (
              <ExperienceItem key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
