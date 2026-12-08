import { motion } from 'framer-motion';
import { Code, Globe, Database, Smartphone, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code className="w-5 h-5 text-white" />,
    iconBg: 'from-blue-500 to-cyan-500',
    borderHover: 'hover:border-blue-400/30',
    pillStyle:
      'bg-blue-500/10 border-blue-500/20 text-blue-300 hover:bg-blue-500/20',
    colSpan: 'md:col-span-1 lg:col-span-2',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'Java', 'C', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: <Globe className="w-5 h-5 text-white" />,
    iconBg: 'from-emerald-500 to-teal-500',
    borderHover: 'hover:border-emerald-400/30',
    pillStyle:
      'bg-emerald-500/10 border-emerald-500/20 text-emerald-300 hover:bg-emerald-500/20',
    colSpan: 'md:col-span-1 lg:col-span-2',
    skills: ['Next.js 16', 'React.js', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend & Databases',
    icon: <Database className="w-5 h-5 text-white" />,
    iconBg: 'from-violet-500 to-purple-500',
    borderHover: 'hover:border-violet-400/30',
    pillStyle:
      'bg-violet-500/10 border-violet-500/20 text-violet-300 hover:bg-violet-500/20',
    colSpan: 'md:col-span-2 lg:col-span-2',
    skills: [
      'Node.js',
      'PHP',
      'Supabase (PostgreSQL, Row-Level Security)',
      'MongoDB',
      'MySQL',
      'Firebase',
      'JWT Auth',
    ],
  },
  {
    title: 'Mobile & Core CS',
    icon: <Smartphone className="w-5 h-5 text-white" />,
    iconBg: 'from-orange-500 to-amber-500',
    borderHover: 'hover:border-orange-400/30',
    pillStyle:
      'bg-orange-500/10 border-orange-500/20 text-orange-300 hover:bg-orange-500/20',
    colSpan: 'md:col-span-1 lg:col-span-3',
    skills: [
      'Android (Java, Kotlin)',
      'Data Structures & Algorithms',
      'DBMS',
      'OOP',
      'Operating Systems',
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: <Wrench className="w-5 h-5 text-white" />,
    iconBg: 'from-indigo-500 to-blue-500',
    borderHover: 'hover:border-indigo-400/30',
    pillStyle:
      'bg-indigo-500/10 border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/20',
    colSpan: 'md:col-span-1 lg:col-span-3',
    skills: ['Git', 'GitHub', 'Linux (Fedora)', 'VS Code', 'Android Studio'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Skills &amp; Tech Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`${category.colSpan} bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 ${category.borderHover} transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 bg-gradient-to-br ${category.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}
                >
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors ${category.pillStyle}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
