import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiArrowRight, FiDownload } from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { personalInfo } from "../../data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-surface-dark" />
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-500/6 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      {/* Terminal scanline effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent animate-scan"
          style={{ animationDuration: "8s" }}
        />
      </div>

      <div className="section-container relative z-10 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Content */}
          <div className="lg:col-span-8">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-medium">
                  Available for projects
                </span>
              </div>
              <span className="text-xs text-gray-500 hidden sm:block">
                · Nairobi, Kenya
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-4 text-balance"
            >
              Lewis
              <br />
              <span className="gradient-text">Bwisa</span>
              <br />
              Mutonyi
            </motion.h1>

            {/* Type animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-mono text-brand-400 text-sm sm:text-base mb-6 h-7"
            >
              <span className="text-gray-500"># </span>
              <TypeAnimation
                sequence={[
                  "Full Stack Software Engineer",
                  2000,
                  "AI & Machine Learning Specialist",
                  2000,
                  "Cybersecurity Professional",
                  2000,
                  "Technology Consultant",
                  2000,
                  "Entrepreneur & Innovator",
                  2000,
                ]}
                repeat={Infinity}
                className="text-white"
              />
              <span className="text-brand-400 animate-pulse">_</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-lg leading-relaxed max-w-xl mb-8"
            >
              {personalInfo.tagline} BSc Computer Science from Strathmore
              University. Based in Kenya, working globally.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link to="/contact" className="btn-primary">
                Let's Build Something <FiArrowRight size={15} />
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                View Portfolio
              </Link>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-secondary"
              >
                <FiDownload size={14} /> Resume
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <span className="text-xs text-gray-500 font-mono">Connect</span>
              <div className="w-8 h-px bg-white/10" />
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/[0.12] transition-all"
                >
                  <FiGithub size={16} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/[0.12] transition-all"
                >
                  <FiLinkedin size={16} />
                </a>
                <a
                  href={personalInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/[0.12] transition-all"
                >
                  <BsWhatsapp size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Code card panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-4 hidden lg:block"
          >
            <div className="card-base p-5 font-mono text-xs leading-6">
              {/* Fake window chrome */}
              <div className="flex items-center gap-1.5 mb-4 pb-3 border-b border-white/[0.06]">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <span className="ml-2 text-gray-500 text-[10px]">
                  lewis.profile.ts
                </span>
              </div>

              <div className="space-y-0.5">
                <p>
                  <span className="text-violet-400">const</span>{" "}
                  <span className="text-brand-400">engineer</span>{" "}
                  <span className="text-white">=</span> {"{"}
                </p>
                <p className="pl-4">
                  <span className="text-emerald-400">name</span>:{" "}
                  <span className="text-amber-300">"Lewis Mutonyi"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-emerald-400">location</span>:{" "}
                  <span className="text-amber-300">"Nairobi, KE"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-emerald-400">roles</span>: [
                </p>
                <p className="pl-8">
                  <span className="text-amber-300">"Full Stack Engineer"</span>,
                </p>
                <p className="pl-8">
                  <span className="text-amber-300">"AI Specialist"</span>,
                </p>
                <p className="pl-8">
                  <span className="text-amber-300">"CyberSec Pro"</span>,
                </p>
                <p className="pl-4">],</p>
                <p className="pl-4">
                  <span className="text-emerald-400">impact</span>: {"{"}
                </p>
                <p className="pl-8">
                  <span className="text-emerald-400">users</span>:{" "}
                  <span className="text-brand-400">200_000</span>,
                </p>
                <p className="pl-8">
                  <span className="text-emerald-400">uptime</span>:{" "}
                  <span className="text-brand-400">99.9</span>,
                </p>
                <p className="pl-8">
                  <span className="text-emerald-400">efficiency</span>:{" "}
                  <span className="text-brand-400">+25%</span>,
                </p>
                <p className="pl-4">{"}"}</p>
                <p>{"}"}</p>
                <p className="mt-2 text-gray-500">
                  {"// Open to new opportunities"}
                </p>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { n: "4+", l: "Years Experience" },
                { n: "15+", l: "Projects Shipped" },
                { n: "200K+", l: "Users Impacted" },
                { n: "Top 20", l: "National Hackathon" },
              ].map((s) => (
                <div key={s.l} className="card-base p-3 text-center">
                  <div className="font-display font-bold text-lg text-brand-400">
                    {s.n}
                  </div>
                  <div className="text-xs text-gray-500">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-brand-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
