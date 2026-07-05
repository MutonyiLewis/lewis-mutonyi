import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiLock, FiCloud, FiBarChart2 } from 'react-icons/fi';
import { MdBiotech } from 'react-icons/md';
import { HiOutlineWifi } from 'react-icons/hi';
import { certifications } from '../../data';
import SectionHeader from '../ui/SectionHeader';

const iconMap: Record<string, React.ReactNode> = {
  lock: <FiLock size={18} />,
  cloud: <FiCloud size={18} />,
  chart: <FiBarChart2 size={18} />,
  brain: <MdBiotech size={18} />,
  network: <HiOutlineWifi size={18} />,
};

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  cyan: { bg: 'bg-brand-500/10', text: 'text-brand-400', border: 'border-brand-500/20' },
  violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
};

export default function CertificationsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section-padding bg-surface-dark-2 border-y border-white/[0.05]">
      <div className="section-container">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications & "
          highlight="qualifications"
          centered
          description="Formal validation of expertise across technology, security, and data."
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {certifications.map((cert, i) => {
            const cfg = colorMap[cert.color] || colorMap.cyan;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-base card-hover p-5 flex flex-col items-center text-center gap-3"
              >
                <div className={`p-3 rounded-xl ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
                  {iconMap[cert.icon] || <FiLock size={18} />}
                </div>
                <div>
                  <p className="font-semibold text-sm text-white mb-1">{cert.title}</p>
                  <p className="text-xs text-gray-500">{cert.issuer}</p>
                  <p className="text-xs text-brand-400 font-mono mt-1">{cert.year}</p>
                </div>
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <div className="w-1 h-1 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-emerald-400">Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
