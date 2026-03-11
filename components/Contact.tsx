'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, MapPin, Github, Linkedin, Terminal, ChevronRight, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [copiedEmail, setCopiedEmail] = useState(false)

  const contactCommands = [
    {
      command: 'whoami',
      output: 'Srivamsi Dandu',
      description: 'Full Stack & AI Engineer',
    },
    {
      command: 'cat email.txt',
      output: 'dsv9121535759@gmail.com',
      icon: Mail,
      copyable: true,
      href: 'mailto:dsv9121535759@gmail.com',
    },
    {
      command: 'pwd',
      output: '/home/srivamsi/South_Carolina/United_States',
      icon: MapPin,
    },
  ]

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/srivamsidandu',
      label: 'GitHub',
      command: 'open github',
      gradient: 'from-gray-600 to-gray-800',
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/srivamsi-dandu',
      label: 'LinkedIn',
      command: 'open linkedin',
      gradient: 'from-blue-600 to-blue-800',
    },
  ]

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('dsv9121535759@gmail.com')
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-5xl sm:text-6xl font-bold text-white mb-4"
            >
              Get In Touch
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 120 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="h-1 bg-primary-500"
            />
          </div>

          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="relative"
          >
            {/* Terminal Header */}
            <div className="bg-gray-800 rounded-t-xl px-4 py-3 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-gray-400 text-sm font-mono">~/contact</span>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="bg-gray-950 rounded-b-xl p-8 font-mono text-sm">
              {/* Command outputs */}
              <div className="space-y-6">
                {contactCommands.map((cmd, index) => (
                  <motion.div
                    key={cmd.command}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.15 }}
                  >
                    {/* Command line */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-primary-400">$</span>
                      <span className="text-green-400">{cmd.command}</span>
                    </div>

                    {/* Output */}
                    <div className="pl-4 border-l-2 border-gray-800">
                      <div className="flex items-center gap-3 group">
                        {cmd.icon && (
                          <cmd.icon className="text-primary-400" size={18} />
                        )}
                        {cmd.href ? (
                          <a
                            href={cmd.href}
                            className="text-gray-300 hover:text-white transition-colors"
                          >
                            {cmd.output}
                          </a>
                        ) : (
                          <span className="text-gray-300">{cmd.output}</span>
                        )}
                        {cmd.copyable && (
                          <motion.button
                            onClick={handleCopyEmail}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-gray-800 hover:bg-gray-700 rounded-lg"
                          >
                            {copiedEmail ? (
                              <Check className="text-green-400" size={16} />
                            ) : (
                              <Copy className="text-gray-400" size={16} />
                            )}
                          </motion.button>
                        )}
                      </div>
                      {cmd.description && (
                        <p className="text-gray-500 text-xs mt-1">{cmd.description}</p>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* Social links as commands */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1.1 }}
                  className="pt-4 border-t border-gray-800"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-primary-400">$</span>
                    <span className="text-green-400">ls -la socials/</span>
                  </div>

                  <div className="pl-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 1.2 + index * 0.1 }}
                        whileHover={{ scale: 1.05, x: 5 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-3 p-4 bg-gradient-to-r ${social.gradient} rounded-xl border border-white/10 hover:border-white/30 transition-all group`}
                      >
                        <social.icon className="text-white" size={24} />
                        <div className="flex-1">
                          <p className="text-white font-semibold">{social.label}</p>
                          <p className="text-white/60 text-xs font-mono">{social.command}</p>
                        </div>
                        <ChevronRight
                          className="text-white/40 group-hover:text-white/80 transition-colors"
                          size={20}
                        />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>

                {/* Cursor */}
                <motion.div
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-primary-400 ml-0"
                />
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.5 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-400 text-lg mb-6">
              Looking for new opportunities to build innovative solutions
            </p>
            <motion.a
              href="mailto:dsv9121535759@gmail.com"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-primary-500/50 transition-all"
            >
              <Terminal size={24} />
              <span>Get In Touch</span>
              <ChevronRight size={20} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.7, duration: 0.6 }}
        className="mt-20 pt-8 border-t border-gray-800 text-center"
      >
        <p className="text-gray-400 font-mono text-sm">
          © {new Date().getFullYear()} Srivamsi Dandu. Built with Next.js & Tailwind CSS
        </p>
      </motion.footer>
    </section>
  )
}

export default Contact
