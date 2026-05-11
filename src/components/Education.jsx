import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "KPR Institute of Engineering and Technology",
      location: "Coimbatore, Tamil Nadu",
      duration: "2021 - 2025",
      gpa: "8.35",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: "Higher Secondary Education",
      institution: "National Infotech Higher Secondary School",
      location: "Birgunj, Nepal",
      duration: "2019 - 2021",
      percentage: "84%",
      icon: <BookOpen className="w-6 h-6" />
    }
  ];

  const certifications = [
    {
      name: "HackerRank SQL (Basic)",
      issuer: "HackerRank",
      year: "2023",
      icon: <Award className="w-5 h-5" />
    },
    {
      name: "EF SET English Proficiency",
      issuer: "EF Education First",
      year: "2023",
      icon: <Award className="w-5 h-5" />
    }
  ];

  return (
    <section id="education" className="py-20 relative">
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
              Education & Certifications
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <motion.h3
              className="text-2xl font-bold text-cyan-400 mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Education
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl hover:transform hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-cyan-400 mt-1">
                      {edu.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-white mb-2">
                        {edu.degree}
                      </h4>
                      <p className="text-cyan-400 font-medium mb-1">
                        {edu.institution}
                      </p>
                      <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-3">
                        <span>{edu.location}</span>
                        <span>•</span>
                        <span>{edu.duration}</span>
                      </div>
                      <div className="inline-block px-3 py-1 bg-cyan-400/20 text-cyan-400 rounded-full text-sm font-medium">
                        {edu.gpa ? `CGPA: ${edu.gpa}` : `Percentage: ${edu.percentage}`}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              className="text-2xl font-bold text-cyan-400 mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Certifications
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-lg hover:transform hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-cyan-400">
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-1">
                        {cert.name}
                      </h4>
                      <div className="flex justify-between items-center text-sm text-gray-400">
                        <span>{cert.issuer}</span>
                        <span>{cert.year}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
