import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    role: 'Frontend Developer Intern',
    company: 'Birgunj Bazar Pvt. Ltd.',
    duration: 'Dec 2025 – Jan 2026',
    highlights: [
      'Engineered responsive e-commerce interfaces using HTML, CSS, and JavaScript, improving UI responsiveness and user engagement by ~20%.',
      'Developed core storefront modules including dynamic product listings, shopping cart state management, discount workflows, and client-side form validation.',
      'Reduced page load times through asset and DOM rendering optimizations and integrated user behavior analytics tracking.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-3xl hover:border-blue-400/30 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                    <Briefcase className="w-4 h-4 flex-shrink-0" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium self-start sm:self-auto">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-4">
                  Key Contributions &amp; Impact
                </h4>
                <ul className="space-y-3.5">
                  {exp.highlights.map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
