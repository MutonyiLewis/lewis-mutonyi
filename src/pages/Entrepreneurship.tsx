import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { agriVentures } from '../data';
import SectionHeader from '../components/ui/SectionHeader';
import ContactCTA from '../components/sections/ContactCTA';

const colorList = ['cyan', 'violet', 'emerald', 'amber'];
const colorConfig: Record<string, { bg: string; text: string; border: string }> = {
  cyan: { bg: 'bg-brand-500/10', text: 'text-brand-400', border: 'border-brand-500/20' },
  violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
};

const iconLabels: Record<string, string> = {
  sensor: '📡',
  code: '⚙️',
  briefcase: '📊',
  leaf: '🌿',
};

export default function Entrepreneurship() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-eyebrow">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-400 inline-block" />
                Beyond software
              </span>
              <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 text-balance">
                Building ventures, not just{' '}
                <span className="gradient-text">products</span>
              </h1>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Technology is only one lever for impact. I also build businesses — starting with the sector 
                  that feeds nations: agriculture.
                </p>
                <p>
                  My agribusiness ventures apply the same rigour I bring to software: data-driven decisions, 
                  systematic processes, and a long-term view. Farming isn't a side hustle — it's a serious 
                  enterprise where I'm investing capital, time, and engineering expertise.
                </p>
                <p>
                  The convergence of AgriTech and traditional farming is one of the most underexplored 
                  opportunities in East Africa. I'm positioned at that intersection: one hand in the soil, 
                  the other writing code.
                </p>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              {[
                {
                  icon: "🌾",
                  title: "Agricultural Operations",
                  desc: "Active farming operations applying modern agricultural science to maximize land productivity and sustainability.",
                },
                {
                  icon: "📡",
                  title: "Technology Integration",
                  desc: "IoT sensors, data analytics, and custom-built software tools managing operations with precision.",
                },
                {
                  icon: "🤝",
                  title: "Market Linkages",
                  desc: "Building supply chain connections between producers and consumers, reducing waste and improving margins.",
                },
              ].map((item) => (
                <div key={item.title} className="card-base border-brand-500/20 p-5 flex items-start gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ventures grid */}
      <section className="section-padding bg-surface-dark-2 border-y border-white/[0.05]">
        <div className="section-container">
          <SectionHeader
            eyebrow="Entrepreneurial focus areas"
            title="Where technology "
            highlight="meets terrain"
            description="Each dimension of the agribusiness venture applies engineering principles to the physical world."
          />

          <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {agriVentures.map((venture, i) => {
              const color = colorList[i % colorList.length];
              const cfg = colorConfig[color];
              return (
                <motion.div
                  key={venture.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`card-base ${cfg.border} p-6 hover:-translate-y-0.5 transition-transform duration-300`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${cfg.bg} flex items-center justify-center text-2xl flex-shrink-0`}>
                      {iconLabels[venture.icon] || '🌱'}
                    </div>
                    <div>
                      <h3 className={`font-display font-bold text-lg ${cfg.text} mb-2`}>{venture.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{venture.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="section-padding">
        <div className="section-container max-w-3xl">
          <SectionHeader
            eyebrow="The bigger picture"
            title="Leadership through "
            highlight="ownership"
            centered
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5 text-gray-400 text-center"
          >
            <p>
              Running a business teaches what no bootcamp or degree can: the weight of real decisions, 
              resource constraints, and accountability to results. It sharpens technical leadership because 
              you're not just building software — you're solving for survival and growth.
            </p>
            <p>
              This entrepreneurial experience makes me a better engineer and consultant. I understand 
              what clients face because I face it too. When I build systems for businesses, I'm designing 
              for real operations, not abstract specifications.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 card-base border-brand-500/20 text-sm text-brand-400 font-mono mt-4">
              <span>🌍</span> Building Kenya's tech + agri future
            </div>
          </motion.div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
