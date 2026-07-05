import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiShield, FiCpu, FiGlobe } from 'react-icons/fi';
import { skills, personalInfo } from '../data';
import SectionHeader from '../components/ui/SectionHeader';
import ContactCTA from '../components/sections/ContactCTA';

const skillCategories = [
  { key: 'frontend' as const, label: 'Frontend', icon: <FiCode size={15} />, color: 'cyan' },
  { key: 'backend' as const, label: 'Backend', icon: <FiCpu size={15} />, color: 'violet' },
  { key: 'databases' as const, label: 'Databases', icon: <FiGlobe size={15} />, color: 'emerald' },
  { key: 'aiml' as const, label: 'AI / ML', icon: <FiCpu size={15} />, color: 'amber' },
  { key: 'cloud' as const, label: 'Cloud & DevOps', icon: <FiGlobe size={15} />, color: 'cyan' },
  { key: 'cybersecurity' as const, label: 'Cybersecurity', icon: <FiShield size={15} />, color: 'violet' },
  { key: 'mobile' as const, label: 'Mobile', icon: <FiCode size={15} />, color: 'emerald' },
  { key: 'iot' as const, label: 'IoT', icon: <FiCpu size={15} />, color: 'amber' },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  cyan: { bg: 'bg-brand-500/10', text: 'text-brand-400', border: 'border-brand-500/20' },
  violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
};

export default function About() {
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
                About Lewis
              </span>
              <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 text-balance">
                Engineer by training,{' '}
                <span className="gradient-text">builder by nature</span>
              </h1>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  I'm a Computer Science and Informatics graduate from Strathmore University with a passion 
                  for building systems that solve real problems at scale. My work sits at the intersection of 
                  software engineering, artificial intelligence, and cybersecurity.
                </p>
                <p>
                  Over four years across healthcare, telecommunications, and enterprise technology, I've 
                  contributed to platforms serving hundreds of thousands of users, built ML models deployed 
                  in clinical settings, and led security initiatives protecting critical infrastructure.
                </p>
                <p>
                  I believe the best technology is invisible — systems so well-built that users never think 
                  about them. That's the standard I build to.
                </p>
                <p>
                  Outside of software, I'm an entrepreneur with active ventures in agribusiness and 
                  agricultural technology — applying the same systems thinking and data-driven approach to 
                  building sustainable businesses from the ground up.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "Education", value: "Strathmore University" },
                  { label: "Specialization", value: "CS / Informatics" },
                  { label: "Location", value: "Nairobi, Kenya" },
                  { label: "Availability", value: "Open to projects" },
                ].map((item) => (
                  <div key={item.label} className="p-3 card-base">
                    <p className="text-xs text-gray-500 font-mono mb-1">{item.label}</p>
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Profile card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="card-base p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-hero-glow opacity-60" />
                <div className="relative z-10">
                  {/* Avatar placeholder */}
                  <div className="w-28 h-28 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center text-white font-display font-bold text-4xl shadow-glow-cyan">
                    L
                  </div>
                  <h2 className="font-display font-bold text-2xl text-white mb-1">{personalInfo.name}</h2>
                  <p className="text-brand-400 text-sm mb-4">{personalInfo.title}</p>

                  <div className="flex flex-col gap-2 text-left">
                    {[
                      { icon: "🎓", text: personalInfo.education },
                      { icon: "📍", text: personalInfo.location },
                      { icon: "🔗", text: "Open Source Contributor" },
                      { icon: "🌱", text: "AgriTech Entrepreneur" },
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-2.5 text-sm text-gray-400">
                        <span>{item.icon}</span>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex justify-around">
                    {[
                      { n: "4+", l: "Years" },
                      { n: "200K+", l: "Users" },
                      { n: "15+", l: "Projects" },
                    ].map((s) => (
                      <div key={s.l} className="text-center">
                        <div className="font-display font-bold text-lg text-brand-400">{s.n}</div>
                        <div className="text-xs text-gray-500">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hackathon badge */}
              <div className="absolute -bottom-3 -right-3 card-base px-4 py-2.5 border-brand-500/30">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🏆</span>
                  <div>
                    <p className="text-xs font-semibold text-white">Top 20 Nationally</p>
                    <p className="text-xs text-gray-500">NRF Hackathon · 200+ teams</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding bg-surface-dark-2 border-y border-white/[0.05]">
        <div className="section-container">
          <SectionHeader
            eyebrow="Technical skills"
            title="Full-spectrum "
            highlight="technical depth"
            description="From pixels to packets, from models to microcontrollers."
          />

          <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillCategories.map((cat, i) => {
              const cfg = colorMap[cat.color];
              const skillList = skills[cat.key];
              return (
                <motion.div
                  key={cat.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="card-base p-5"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`p-1.5 rounded-lg ${cfg.bg} ${cfg.text}`}>
                      {cat.icon}
                    </div>
                    <h3 className="font-semibold text-sm text-white">{cat.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skillList.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
