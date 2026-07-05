import { metrics } from '../../data';
import MetricCard from '../ui/MetricCard';
import SectionHeader from '../ui/SectionHeader';

export default function MetricsSection() {
  return (
    <section className="section-padding bg-surface-dark-2 border-y border-white/[0.05]">
      <div className="section-container">
        <SectionHeader
          eyebrow="Real impact, measurable results"
          title="Numbers that "
          highlight="speak louder"
          description="Every metric earned through hands-on engineering, not estimates."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.label} {...metric} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
