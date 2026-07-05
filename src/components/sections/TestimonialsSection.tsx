import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiStar } from 'react-icons/fi';
import { testimonials } from '../../data';
import SectionHeader from '../ui/SectionHeader';

export default function TestimonialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="Social proof"
          title="What clients "
          highlight="say"
          centered
          description="From healthcare tech to enterprise security — here's the word from the field."
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-base card-hover p-6"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, j) => (
                  <FiStar key={j} size={13} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <blockquote className="text-gray-300 text-sm leading-relaxed mb-5 italic">
                "{t.text}"
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
