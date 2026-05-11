import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import {
  Sparkles,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
} from 'react-icons/fa'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-40 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-900/80 backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a
            href="#hero"
            className="text-2xl font-bold hover:text-blue-400 transition"
          >
            Eshan Goyal
          </a>

          <div className="hidden md:flex gap-8">
            <a href="#about" className="text-gray-300 hover:text-white">
              About
            </a>

            <a href="#projects" className="text-gray-300 hover:text-white">
              Projects
            </a>

            <a href="#contact" className="text-gray-300 hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center px-6 pt-20"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent"
            >
              Eshan Goyal
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-gray-300"
            >
              Full Stack & Android Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400 max-w-xl leading-relaxed"
            >
              3rd-year CSE student passionate about building practical and
              scalable applications with modern technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/30"
              >
                View Projects
                <ChevronRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border border-white/20 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                Contact Me
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />

              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10">
                <div className="flex gap-4 mb-6 justify-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                    <FaCode className="w-7 h-7" />
                  </div>

                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <FaBriefcase className="w-7 h-7" />
                  </div>

                  <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center">
                    <FaGraduationCap className="w-7 h-7" />
                  </div>
                </div>

                <Sparkles className="w-20 h-20 text-cyan-400 mx-auto animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10">
            <p className="text-gray-300 leading-8 mb-6">
              I’m Eshan Goyal, a 3rd-year Computer Science and Engineering
              student passionate about Full Stack and Android Development.
            </p>

            <p className="text-gray-300 leading-8 mb-6">
              I enjoy building practical applications that solve real-world
              problems including Rx Radar, an e-commerce platform, and a music
              streaming Android app.
            </p>

            <p className="text-gray-300 leading-8">
              I work with React, Java, Kotlin, PHP, MySQL, and Firebase while
              continuously improving my development skills through hands-on
              projects.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Rx Radar',
                icon: '💊',
                desc: 'Medicine availability & shortage alert system.',
              },
              {
                title: 'Survana',
                icon: '🎵',
                desc: 'Music streaming Android application.',
                github: false,
              },
              {
                title: 'BirgunjBazaar',
                icon: '🛒',
                desc: 'E-commerce web application.',
                github: false,
              },
            ].map((project) => (
              <motion.div
                key={project.title}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl overflow-hidden hover:border-blue-400/30 transition"
              >
                <div className="h-52 flex items-center justify-center text-7xl bg-gradient-to-br from-slate-800 to-slate-900">
                  {project.icon}
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-6">{project.desc}</p>

                  <div className="flex gap-3">
                    {project.title === 'Rx Radar' ? (
                      <a
                        href="https://github.com/Eshangoyall/Rx-Radar-Smart-Drug-Availability-Shortage-Alert-System"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-center font-semibold flex items-center justify-center gap-2"
                      >
                        <FaGithub className="w-5 h-5" />
                        GitHub
                      </a>
                    ) : (
                      <a
                        href="#"
                        className="flex-1 py-3 rounded-lg bg-gradient-to-r from-gray-600 to-gray-700 text-center font-semibold flex items-center justify-center gap-2"
                      >
                        <FaGithub className="w-5 h-5" />
                        Coming Soon
                      </a>
                    )}

                    <a
                      href="#"
                      className="px-4 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="mailto:goyaleshan736@gmail.com"
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
            >
              <FaEnvelope className="w-8 h-8 text-red-400 mb-4" />

              <h3 className="font-bold mb-2">Email</h3>

              <p className="text-gray-400 text-sm">
                goyaleshan736@gmail.com
              </p>
            </a>

            <a
              href="https://github.com/Eshangoyall"
              target="_blank"
              rel="noreferrer"
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
            >
              <FaGithub className="w-8 h-8 text-gray-300 mb-4" />

              <h3 className="font-bold mb-2">GitHub</h3>

              <p className="text-gray-400 text-sm">
                github.com/Eshangoyall
              </p>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
            >
              <FaLinkedin className="w-8 h-8 text-blue-400 mb-4" />

              <h3 className="font-bold mb-2">LinkedIn</h3>

              <p className="text-gray-400 text-sm">
                linkedin.com/in/eshan-goyal
              </p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App