import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { BsWhatsapp } from 'react-icons/bs';
import { personalInfo } from '../../data';

const footerLinks = [
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Services', path: '/services' },
  { label: 'Blog', path: '/blog' },
  { label: 'Ventures', path: '/entrepreneurship' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-surface-dark">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-display font-bold text-sm">
                L
              </div>
              <span className="font-display font-bold text-white">Lewis Mutonyi</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Building intelligent software, secure systems, and scalable businesses from Nairobi, Kenya.
            </p>
            <div className="flex items-center gap-3">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all">
                <FiGithub size={16} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all">
                <FiLinkedin size={16} />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all">
                <FiMail size={16} />
              </a>
              <a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all">
                <BsWhatsapp size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-brand-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Get In Touch</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.location}</p>
            </div>
            <Link to="/contact" className="btn-primary mt-4 text-xs py-2 px-4">
              Schedule a Call
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Lewis Bwisa Mutonyi. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 font-mono">
            Built with React · TypeScript · Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
