import { motion } from 'framer-motion';
import { Code, Sparkles, Zap } from 'lucide-react';

const highlights = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'AI-Integrated Web Apps',
    description:
      'Building document intelligence pipelines and human-in-the-loop LLM workflows with Gemini API, Next.js 16, and Supabase RLS.',
  },
  {
    icon: <Code className="w-6 h-6" />,
    title: 'Scalable Full-Stack Systems',
    description:
      'Architecting relational and NoSQL backends across PostgreSQL, MySQL, MongoDB, PHP, Node.js, and Firebase.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Performance & UX Focus',
    description:
      'Improved UI responsiveness and user engagement by ~20% during my frontend engineering internship at Birgunj Bazar Pvt. Ltd.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 sm:p-10 mb-10 space-y-5"
        >
          <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
            Computer Science undergraduate at KPR Institute of Engineering and Technology
            (CGPA: 8.4) specializing in Full-Stack Web Development and AI-integrated applications.
          </p>

          <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
            Experienced in building scalable web systems with Next.js, TypeScript, React, Supabase,
            and PHP/MySQL, backed by hands-on frontend internship experience at Birgunj Bazar Pvt. Ltd.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-blue-400/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-cyan-400/20 text-cyan-400 mb-4 flex items-center justify-center">
                {highlight.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {highlight.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
