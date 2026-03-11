'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users } from 'lucide-react'
import Image from 'next/image'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-black border-t border-gray-800/50">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl font-bold mb-4"
            >
              About <span className="gradient-text">Me</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 80 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto"
            />
          </div>

          {/* Main Content with Photo */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Photo Section with 3D Effect */}
            <motion.div
              initial={{ opacity: 0, x: -100, rotateY: -20 }}
              animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative group"
            >
              <div className="relative">
                {/* Glowing border effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient" />

                {/* Photo container */}
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src="/profile.jpg"
                      alt="Srivamsi Dandu at Clemson University"
                      width={600}
                      height={600}
                      className="w-full h-auto rounded-2xl"
                      priority
                    />
                  </motion.div>

                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-6 -right-6 bg-gradient-to-r from-primary-500 to-purple-500 text-white px-6 py-3 rounded-xl shadow-2xl"
                >
                  <Users className="inline mr-2" size={20} />
                  <span className="font-bold">Clemson Graduate</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h3 className="text-3xl font-bold mb-6 text-white">
                Hi, I'm <span className="gradient-text">Srivamsi</span>! 👋
              </h3>
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  I'm an <strong className="text-primary-400">AI Engineer & Full-Stack Developer</strong> passionate about building
                  intelligent systems that solve real-world problems. Currently at <strong className="text-purple-400">Kai-Mation</strong>,
                  I design autonomous AI agents that automate complex workflows, reducing manual work by <strong className="text-green-400">80%</strong> and
                  achieving <strong className="text-green-400">98% success rates</strong>.
                </p>
                <p>
                  My expertise spans <strong className="text-primary-400">artificial intelligence, machine learning</strong>, and modern web development.
                  At <strong className="text-purple-400">Lumeo Finance</strong>, I built payment systems handling <strong className="text-green-400">1M+ daily transactions</strong> and
                  implemented TensorFlow-based fraud detection with <strong className="text-green-400">92% accuracy</strong>.
                </p>
                <p>
                  As a Graduate Teaching Assistant at <strong className="text-orange-400">Clemson University</strong>, I mentor students in
                  AI ethics, cloud deployment, and full-stack development. I'm driven by creating intelligent, scalable solutions that
                  make a meaningful impact.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
