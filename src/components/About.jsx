import React from 'react';
import { motion } from 'framer-motion';
import { Code, Zap, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Scalable Applications",
      description: "Building robust, user-focused applications that scale with business needs"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance Optimization",
      description: "Expertise in optimizing applications for speed and efficiency"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "User Experience",
      description: "20% improvement in UI responsiveness and user engagement during internship"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-300 text-center mb-12 leading-relaxed"
          >
            I'm a passionate Computer Science student with a focus on building scalable, 
            user-focused applications. With experience in both web and Android development, 
            I specialize in creating seamless user experiences and optimizing application performance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl mb-12"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">Key Achievement</h3>
            <p className="text-gray-300 leading-relaxed">
              During my internship at Birgunj Bazar Pvt. Ltd., I successfully improved user experience 
              and application responsiveness by approximately 20% through strategic UI optimizations 
              and performance enhancements.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl text-center hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-cyan-400 mb-4 flex justify-center">
                  {highlight.icon}
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">
                  {highlight.title}
                </h4>
                <p className="text-gray-400 text-sm">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
