import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award, Terminal } from 'lucide-react';

const educationList = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'KPR Institute of Engineering and Technology, Coimbatore',
    duration: '2023 – Present',
    score: 'CGPA: 8.4',
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    degree: 'Higher Secondary School (+2)',
    institution: 'National Infotech Higher Secondary School',
    duration: '2021 – 2023',
    score: 'Percentage: 84%',
    icon: <BookOpen className="w-6 h-6" />,
  },
];

const certificationsList = [
  {
    title: 'HackerRank — SQL (Basic) Certificate',
    subtitle: 'Verified SQL & Relational Query Proficiency',
    icon: <Award className="w-5 h-5" />,
  },
  {
    title: 'EF SET — English Proficiency Certificate',
    subtitle: 'Standardized English Assessment',
    icon: <Award className="w-5 h-5" />,
  },
  {
    title: 'Introduction to Git & GitHub for Beginners',
    subtitle: 'Online Workshop • Attended Mar 2026',
    icon: <Terminal className="w-5 h-5" />,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Education &amp; Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        {/* Education Grid */}
        <div className="mb-14">
          <h3 className="text-xl font-semibold text-cyan-400 mb-6 text-center sm:text-left">
            Education
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {educationList.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-7 rounded-2xl hover:border-blue-400/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-cyan-400/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    {edu.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xl font-bold text-white mb-1.5">
                      {edu.degree}
                    </h4>
                    <p className="text-cyan-300 font-medium text-sm mb-3">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="text-gray-400">{edu.duration}</span>
                      <span className="px-3 py-1 bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 rounded-full text-xs font-semibold">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Workshops */}
        <div>
          <h3 className="text-xl font-semibold text-cyan-400 mb-6 text-center sm:text-left">
            Certifications &amp; Workshops
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certificationsList.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-blue-400/30 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-blue-400/20 text-blue-300 flex items-center justify-center flex-shrink-0">
                  {cert.icon}
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1 leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-gray-400">{cert.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
