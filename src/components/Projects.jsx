import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code, Database, Smartphone } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Rx Radar",
      description: "Smart Drug Availability system using PHP, MySQL, and Fetch API for real-time inventory and stock tracking",
      icon: <Database className="w-8 h-8" />,
      tech: ["PHP", "MySQL", "Fetch API", "JavaScript"],
      features: [
        "Real-time inventory tracking",
        "Stock availability alerts",
        "User-friendly dashboard",
        "Automated reporting system"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Survana",
      description: "Firebase-integrated Android music app with real-time streaming and playlist management",
      icon: <Smartphone className="w-8 h-8" />,
      tech: ["Android", "Firebase", "Java", "Kotlin"],
      features: [
        "Real-time music streaming",
        "Playlist management",
        "User authentication",
        "Offline mode support"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Birgunj Bazaar",
      description: "Responsive e-commerce web platform with dynamic UI and cart system",
      icon: <Code className="w-8 h-8" />,
      tech: ["React.js", "HTML", "CSS", "JavaScript"],
      features: [
        "Dynamic product catalog",
        "Shopping cart functionality",
        "Payment integration",
        "Admin dashboard"
      ],
      color: "from-green-500 to-teal-500"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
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
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:transform hover:scale-105 transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                {project.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">
                {project.title}
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-cyan-400 mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-cyan-400/20 text-cyan-400 text-xs rounded-full border border-cyan-400/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-cyan-400 mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {project.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5 flex-shrink-0" />
                      <span className="text-gray-400 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <motion.button
                className="w-full py-2 bg-white/5 backdrop-blur-md border border-cyan-400/30 text-cyan-400 font-medium rounded-lg hover:border-cyan-400/60 transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ExternalLink className="w-4 h-4" />
                View Project
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
