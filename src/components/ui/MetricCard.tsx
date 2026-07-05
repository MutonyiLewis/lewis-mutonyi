import { useInView } from 'react-intersection-observer';
import SafeCountUp from 'react-countup';
const CountUp = (SafeCountUp as any).default || SafeCountUp;
import { motion } from 'framer-motion';
import { FiUsers, FiTrendingUp, FiShield, FiZap } from 'react-icons/fi';
import { HiOutlineLightningBolt } from 'react-icons/hi';
import { MdOutlineBiotech } from 'react-icons/md';

const iconMap: Record<string, React.ReactNode> = {
  users: <FiUsers size={20} />,
  trending: <FiTrendingUp size={20} />,
  brain: <MdOutlineBiotech size={20} />,
  shield: <FiShield size={20} />,
  zap: <FiZap size={20} />,
  rocket: <HiOutlineLightningBolt size={20} />,
  
};


interface MetricCardProps {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  index: number;
}

export default function MetricCard({ value, suffix, label, icon, index }: MetricCardProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isDecimal = value % 1 !== 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card-base card-hover p-6 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-400 group-hover:bg-brand-500/15 transition-colors">
          {iconMap[icon]}
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse-slow" />
      </div>
      <div className="font-display font-bold text-3xl text-white mb-1">
        {inView ? (
          <CountUp
            start={0}
            end={value}
            duration={2}
            decimals={isDecimal ? 1 : 0}
            separator=","
          />
        ) : (
          '0'
        )}
        <span className="text-brand-400">{suffix}</span>
      </div>
      <p className="text-gray-400 text-sm leading-snug">{label}</p>
    </motion.div>
  );
}
