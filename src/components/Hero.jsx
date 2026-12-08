import { motion } from 'framer-motion';
import { ChevronRight, MapPin, Sparkles, Cpu, Layers } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16 relative"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
          >
            <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>Arasur, Coimbatore, India</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent"
          >
            Eshan Goyal
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-xl sm:text-2xl font-medium text-gray-200 leading-snug"
          >
            Full-Stack Software Developer &amp; AI-Integrated Web Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="text-gray-400 max-w-2xl leading-relaxed text-base sm:text-lg"
          >
            Computer Science undergraduate at KPR Institute of Engineering and Technology (CGPA: 8.4)
            specializing in Full-Stack Web Development and AI-integrated applications. Experienced in
            building scalable web systems with Next.js, TypeScript, React, Supabase, and PHP/MySQL,
            backed by hands-on frontend internship experience at Birgunj Bazar Pvt. Ltd.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow"
            >
              View Projects
              <ChevronRight className="w-5 h-5" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 border border-white/20 bg-white/5 rounded-xl font-semibold hover:bg-white/10 hover:border-cyan-400/40 transition"
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="flex items-center gap-3 pt-2"
          >
            <a
              href="https://github.com/Eshangoyall"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-cyan-400/40 hover:bg-white/10 transition-all"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/eshan-goyal-500159277"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-blue-400 hover:border-blue-400/40 hover:bg-white/10 transition-all"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:goyaleshan736@gmail.com"
              aria-label="Email Eshan Goyal"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-white/10 transition-all"
            >
              <FaEnvelope className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Glass Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-md">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-6">
              <div className="flex gap-4 justify-center">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <FaCode className="w-7 h-7 text-white" />
                </div>

                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <FaBriefcase className="w-6 h-6 text-white" />
                </div>

                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <FaGraduationCap className="w-7 h-7 text-white" />
                </div>
              </div>

              <div className="flex justify-center">
                <Sparkles className="w-12 h-12 text-cyan-400 animate-pulse" />
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-blue-400" />
                    Core Stack
                  </span>
                  <span className="text-gray-200 font-medium">Next.js 16 • TypeScript</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    Focus
                  </span>
                  <span className="text-gray-200 font-medium">Full-Stack &amp; AI Systems</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Education</span>
                  <span className="text-cyan-300 font-semibold">B.E. CSE • 8.4 CGPA</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
