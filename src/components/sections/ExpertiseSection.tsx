import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { expertise } from '../../data';
import SectionHeader from '../ui/SectionHeader';

const colorConfig: Record<string, { border: string; badge: string; glow: string }> = {
  cyan: { border: 'border-brand-500/30', badge: 'bg-brand-500/10 text-brand-400', glow: 'bg-brand-500' },
  violet: { border: 'border-violet-500/30', badge: 'bg-violet-500/10 text-violet-400', glow: 'bg-violet-500' },
  emerald: { border: 'border-emerald-500/30', badge: 'bg-emerald-500/10 text-emerald-400', glow: 'bg-emerald-500' },
  amber: { border: 'border-amber-500/30', badge: 'bg-amber-500/10 text-amber-400', glow: 'bg-amber-500' },
};

export default function ExpertiseSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="Core expertise"
          title="Where I "
          highlight="excel"
          description="Four domains, each reinforcing the others. From code to security to intelligence to cloud."
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {expertise.map((area, i) => {
            const cfg = colorConfig[area.color] || colorConfig.cyan;
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`card-base ${cfg.border} p-6 group hover:-translate-y-0.5 transition-all duration-300`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl ${cfg.badge} flex items-center justify-center flex-shrink-0`}>
                    <div className={`w-2.5 h-2.5 rounded-sm ${cfg.glow} opacity-70`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-brand-300 transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {area.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {area.tags.map((tag) => (
                        <span key={tag} className="skill-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
