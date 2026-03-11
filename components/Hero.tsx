'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const fullText = 'AI Engineer & Full-Stack Developer'
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [])

  const socialLinks = [
    { icon: Github, href: 'https://github.com/srivamsidandu', label: 'GitHub', color: 'hover:bg-gray-700' },
    { icon: Linkedin, href: 'https://linkedin.com/in/srivamsi-dandu', label: 'LinkedIn', color: 'hover:bg-blue-600' },
    { icon: Mail, href: 'mailto:your.email@example.com', label: 'Email', color: 'hover:bg-red-600' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-slate-700/15 via-blue-700/15 to-slate-800/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-blue-800/15 via-slate-700/15 to-blue-700/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-r from-slate-800/10 to-blue-800/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-background opacity-10" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Sparkle icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <Sparkles className="text-primary-400 w-12 h-12" />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-primary-400 rounded-full blur-xl"
              />
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-primary-400 text-xl mb-6 font-medium tracking-wide"
          >
            Hi, I am
          </motion.p>

          {/* Name with 3D effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            className="mb-6"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-9xl font-black mb-2 relative">
              <motion.span
                className="inline-block gradient-text drop-shadow-2xl"
                whileHover={{ scale: 1.05, rotateZ: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Srivamsi
              </motion.span>
            </h1>
            <h1 className="text-6xl sm:text-7xl lg:text-9xl font-black relative">
              <motion.span
                className="inline-block gradient-text drop-shadow-2xl"
                whileHover={{ scale: 1.05, rotateZ: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Dandu
              </motion.span>
            </h1>
          </motion.div>

          {/* Typewriter effect tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="h-20 flex items-center justify-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-300 mb-6">
              {displayText}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-1 h-12 bg-primary-400 ml-1"
              />
            </h2>
          </motion.div>

          {/* Description with glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-3xl mx-auto mb-12"
          >
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
              <p className="text-gray-300 text-lg sm:text-xl leading-relaxed">
                I build <strong className="text-primary-400">intelligent AI systems</strong> and{' '}
                <strong className="text-purple-400">scalable full-stack applications</strong>.
                Specializing in autonomous agents, machine learning, and modern web technologies.
                Currently engineering AI solutions that automate complex workflows and drive business value.
              </p>
            </div>
          </motion.div>

          {/* CTA Buttons with magnetic effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(14, 165, 233, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-4 bg-gradient-to-r from-primary-500 via-blue-500 to-purple-500 text-white rounded-2xl font-bold text-lg overflow-hidden shadow-2xl"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-primary-500"
                initial={{ x: "100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles size={20} />
                View My Work
              </span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 backdrop-blur-xl bg-white/10 border-2 border-primary-400 text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all shadow-2xl"
            >
              Get In Touch
            </motion.a>
          </motion.div>

          {/* Social Links with glassmorphism */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex justify-center gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`backdrop-blur-xl bg-white/10 p-4 rounded-xl border border-white/20 ${social.color} transition-all shadow-xl hover:shadow-2xl`}
              >
                <social.icon size={24} className="text-white" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Animated scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, y: { duration: 1.5, repeat: Infinity } }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-primary-400 text-sm font-medium">Scroll Down</span>
            <ArrowDown className="text-primary-400" size={32} />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
