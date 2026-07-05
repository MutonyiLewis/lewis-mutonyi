import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { projects } from '../../data';
import ProjectCard from '../ui/ProjectCard';
import SectionHeader from '../ui/SectionHeader';

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="section-padding bg-surface-dark-2 border-y border-white/[0.05]">
      <div className="section-container">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            eyebrow="Selected work"
            title="Featured "
            highlight="projects"
            description="A handful of things I've built that made a real difference."
          />
          <Link to="/portfolio" className="btn-secondary text-xs hidden md:flex items-center gap-1.5 flex-shrink-0">
            All Projects <FiArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <Link to="/portfolio" className="btn-secondary">
            View All Projects <FiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
