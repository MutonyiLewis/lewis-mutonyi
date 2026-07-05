import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import {
  FiCode, FiGlobe, FiCpu, FiShield, FiSmartphone, FiBriefcase, FiStar,
  FiCheck, FiArrowRight
} from 'react-icons/fi';
import { services } from '../data';
import SectionHeader from '../components/ui/SectionHeader';
import ContactCTA from '../components/sections/ContactCTA';

const iconMap: Record<string, React.ReactNode> = {
  code: <FiCode size={22} />,
  globe: <FiGlobe size={22} />,
  brain: <FiCpu size={22} />,
  shield: <FiShield size={22} />,
  mobile: <FiSmartphone size={22} />,
  briefcase: <FiBriefcase size={22} />,
  star: <FiStar size={22} />,
};

const colorConfig: Record<string, { bg: string; text: string; border: string; hoverBorder: string }> = {
  cyan: { bg: 'bg-brand-500/10', text: 'text-brand-400', border: 'border-brand-500/20', hoverBorder: 'hover:border-brand-500/40' },
  violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20', hoverBorder: 'hover:border-violet-500/40' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', hoverBorder: 'hover:border-emerald-500/40' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', hoverBorder: 'hover:border-amber-500/40' },
};

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const cfg = colorConfig[service.color] || colorConfig.cyan;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={`card-base ${cfg.border} ${cfg.hoverBorder} p-6 flex flex-col group hover:-translate-y-0.5 transition-all duration-300`}
    >
      <div className="flex items-start justify-between mb-5">
        <div className={`p-3 rounded-xl ${cfg.bg} ${cfg.text}`}>
          {iconMap[service.icon]}
        </div>
        <span className="text-xs font-mono text-gray-500">{service.startingAt}</span>
      </div>

      <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-brand-300 transition-colors">
        {service.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>

      <ul className="space-y-2 mb-6 flex-1">
        {service.items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
            <FiCheck size={12} className="text-emerald-400 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      <Link
        to="/contact"
        className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${cfg.bg} ${cfg.text} border ${cfg.border} hover:opacity-80`}
      >
        Get a Quote <FiArrowRight size={13} />
      </Link>
    </motion.div>
  );
}

export default function Services() {
  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="section-container">
          <SectionHeader
            eyebrow="Services"
            title="How I can "
            highlight="help you"
            centered
            description="From ideation to deployment, end-to-end technical services tailored to your goals."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          {/* Process section */}
          <div className="card-base border-brand-500/20 p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="font-display font-bold text-3xl text-white mb-3">
                How we'll work together
              </h2>
              <p className="text-gray-400">
                A clear process from first contact to final delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Discovery", desc: "We align on your goals, timeline, and technical requirements." },
                { step: "02", title: "Proposal", desc: "I send a detailed scope, timeline, and fixed-fee or hourly quote." },
                { step: "03", title: "Build", desc: "Regular check-ins, GitHub access, and full transparency throughout." },
                { step: "04", title: "Deliver", desc: "Tested, documented, and deployed. Ongoing support available." },
              ].map((step) => (
                <div key={step.step} className="text-center">
                  <div className="font-mono text-3xl font-bold text-brand-400/30 mb-3">{step.step}</div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
