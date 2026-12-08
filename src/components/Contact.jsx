import { motion } from 'framer-motion';
import { MapPin, Globe, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const primaryContacts = [
  {
    title: 'Email',
    value: 'goyaleshan736@gmail.com',
    href: 'mailto:goyaleshan736@gmail.com',
    external: false,
    icon: <FaEnvelope className="w-6 h-6 text-cyan-400" />,
  },
  {
    title: 'Location',
    value: 'Arasur, Coimbatore, India',
    href: null,
    external: false,
    icon: <MapPin className="w-6 h-6 text-blue-400" />,
  },
];

const socialLinks = [
  {
    title: 'GitHub',
    value: 'github.com/Eshangoyall',
    href: 'https://github.com/Eshangoyall',
    icon: <FaGithub className="w-6 h-6 text-gray-200" />,
  },
  {
    title: 'LinkedIn',
    value: 'linkedin.com/in/eshan-goyal-500159277',
    href: 'https://www.linkedin.com/in/eshan-goyal-500159277',
    icon: <FaLinkedin className="w-6 h-6 text-blue-400" />,
  },
  {
    title: 'Portfolio',
    value: 'eshangoyall.github.io',
    href: 'https://eshangoyall.github.io/',
    icon: <Globe className="w-6 h-6 text-cyan-400" />,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-5" />
          <p className="text-gray-400 max-w-xl mx-auto">
            Open to full-stack engineering internships, software developer roles, and AI-integrated web collaborations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {primaryContacts.map((item, index) => {
            const cardClasses =
              'bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 flex items-center gap-4 hover:border-blue-400/35 hover:bg-white/[0.07] transition-all duration-300';

            return item.href ? (
              <motion.a
                key={item.title}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={cardClasses}
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">
                    {item.title}
                  </p>
                  <p className="text-white font-semibold truncate">{item.value}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
              </motion.a>
            ) : (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={cardClasses}
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">
                    {item.title}
                  </p>
                  <p className="text-white font-semibold">{item.value}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 hover:border-cyan-400/35 hover:bg-white/[0.07] transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {link.icon}
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors" />
              </div>
              <h3 className="font-bold text-white mb-1">{link.title}</h3>
              <p className="text-gray-400 text-sm break-all">{link.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
