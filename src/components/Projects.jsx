import { motion } from 'framer-motion';
import { FileSearch, Activity, GraduationCap, Music, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const featuredProject = {
  title: 'docu-intel — AI Document Extraction & Auditing Workbench',
  badge: 'Featured Project',
  icon: <FileSearch className="w-7 h-7 text-white" />,
  iconBg: 'from-blue-500 to-cyan-500',
  tech: ['Next.js 16', 'TypeScript', 'Supabase', 'Gemini API', 'Tailwind CSS'],
  githubUrl: 'https://github.com/Eshangoyall/docu-intel',
  description:
    'Full-stack document intelligence pipeline supporting file uploads, LLM-powered structured data extraction, auditing, and human-in-the-loop review workflows. Features client-side PII redaction (piiRedactor) with a live Mask PII toggle across copies and CSV/JSON exports, plus PostgreSQL schemas secured with Supabase Row-Level Security (RLS).',
  highlights: [
    'LLM-powered structured extraction & human-in-the-loop auditing workflow',
    'Client-side PII redaction (piiRedactor) with live Mask PII toggle for copies & CSV/JSON exports',
    'PostgreSQL database schemas secured with Supabase Row-Level Security (RLS)',
  ],
};

const otherProjects = [
  {
    title: 'Rx Radar — Smart Drug Availability & Shortage Alert System',
    subtitle: 'Full-Stack Web Platform',
    icon: <Activity className="w-6 h-6 text-white" />,
    iconBg: 'from-emerald-500 to-cyan-500',
    tech: ['PHP', 'MySQL', 'JavaScript (Fetch API)', 'HTML', 'CSS'],
    githubUrl:
      'https://github.com/Eshangoyall/Rx-Radar-Smart-Drug-Availability-Shortage-Alert-System',
    description:
      'Real-time medicine availability platform enabling users to locate essential drugs across nearby pharmacies. Built relational database queries using SQL JOIN operations and asynchronous Fetch API endpoints for live stock tracking, pharmacy-wise inventory updates, and role-based authentication.',
  },
  {
    title: 'Smart Student Academic Assistant',
    subtitle: 'Hackathon Project • Team Novices',
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    iconBg: 'from-indigo-500 to-purple-500',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'MongoDB'],
    githubUrl: null,
    description:
      'Academic risk-analysis and attendance monitoring platform built for a college hackathon (Team Novices), featuring automated 75% attendance threshold alerts and voice-assisted mark entry.',
  },
  {
    title: 'Survana — Music Streaming Android Application',
    subtitle: 'Mobile Application',
    icon: <Music className="w-6 h-6 text-white" />,
    iconBg: 'from-purple-500 to-pink-500',
    tech: ['Java', 'Kotlin', 'Firebase'],
    githubUrl: 'https://github.com/Eshangoyall/Survana-Music-Player',
    description:
      'Firebase-integrated Android application supporting real-time audio streaming, user authentication, and custom playlist management.',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        {/* Featured Project Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -6 }}
          className="mb-8 bg-white/5 border border-cyan-400/25 backdrop-blur-xl rounded-3xl p-8 sm:p-10 hover:border-cyan-400/50 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            <div className="flex-1 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${featuredProject.iconBg} flex items-center justify-center shadow-lg shadow-blue-500/20`}
                >
                  {featuredProject.icon}
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  {featuredProject.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {featuredProject.title}
              </h3>

              <p className="text-gray-300 leading-relaxed text-base">
                {featuredProject.description}
              </p>

              <ul className="space-y-2 pt-1">
                {featuredProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-gray-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {featuredProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-blue-500/10 border border-blue-400/25 rounded-lg text-xs font-medium text-blue-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex lg:flex-col justify-start lg:items-end gap-3 pt-2 lg:pt-0">
              <a
                href={featuredProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all whitespace-nowrap"
              >
                <FaGithub className="w-5 h-5" />
                View on GitHub
              </a>
            </div>
          </div>
        </motion.div>

        {/* Remaining 3 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-7 hover:border-blue-400/35 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.iconBg} flex items-center justify-center flex-shrink-0`}
                >
                  {project.icon}
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                  {project.subtitle}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-xs font-medium text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.githubUrl && (
                <div className="pt-4 border-t border-white/10 mt-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                  >
                    <FaGithub className="w-4 h-4" />
                    View on GitHub
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
