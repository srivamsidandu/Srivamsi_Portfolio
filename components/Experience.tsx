'use client'

import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { MapPin, Calendar, Zap, Code2, Sparkles, TrendingUp, Train, Award, Building2, Users, ChevronRight, Bot, Banknote, GraduationCap, Terminal } from 'lucide-react'
import ExperienceModal from './ExperienceModal'

const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedExperience, setSelectedExperience] = useState<typeof experiences[0] | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Train position along the curved path (0 to 100%)
  const trainProgress = useTransform(scrollYProgress, [0, 1], [0, 100])

  // Station positions along the path (in percentages)
  const stationPositions = [
    { top: '12%', left: '30%' },   // Station 1 (Kai-Mation) - top left
    { top: '32%', left: '65%' },   // Station 2 (Lumeo) - mid right
    { top: '55%', left: '25%' },   // Station 3 (Clemson) - lower left
    { top: '78%', left: '60%' },   // Station 4 (Adroit) - bottom right
  ]

  const experiences = [
    {
      title: 'Agentic AI Engineer',
      company: 'Kai-Mation',
      period: 'Dec 2025 - Present',
      location: 'Remote',
      gradient: 'from-cyan-400 via-blue-500 to-purple-600',
      lineColor: '#06b6d4', // cyan-500
      glowColor: 'rgba(6, 182, 212, 0.6)',
      icon: Bot,
      achievements: [
        { icon: Zap, text: '80% automation', metric: '80%' },
        { icon: Award, text: '98% success', metric: '98%' },
        { icon: TrendingUp, text: '7hrs saved', metric: '7hrs' }
      ],
      description: 'Building autonomous AI agents that revolutionize payment automation with intelligent function calling and real-time monitoring.',
      highlights: [
        'Playwright + OpenAI integration',
        'Function calling architecture',
        'AWS Lambda deployment',
        'Real-time monitoring systems'
      ],
      tech: ['OpenAI', 'Playwright', 'AWS', 'Python']
    },
    {
      title: 'AI Engineer',
      company: 'Lumeo Finance',
      period: 'Jun - Dec 2025',
      location: 'New York, Remote',
      gradient: 'from-pink-400 via-rose-500 to-red-600',
      lineColor: '#ec4899', // pink-500
      glowColor: 'rgba(236, 72, 153, 0.6)',
      icon: Banknote,
      achievements: [
        { icon: Award, text: '1M+ transactions', metric: '1M+' },
        { icon: Building2, text: '99.9% uptime', metric: '99.9%' },
        { icon: Bot, text: '92% AI accuracy', metric: '92%' }
      ],
      description: 'Scaled fintech platform processing millions of transactions daily with ML-powered fraud detection and sub-100ms API responses.',
      highlights: [
        'TensorFlow fraud detection',
        'API optimization (500ms→100ms)',
        'OpenAI financial insights',
        'Payment processing at scale'
      ],
      tech: ['TensorFlow', 'PostgreSQL', 'Node.js', 'Python']
    },
    {
      title: 'Teaching Assistant',
      company: 'Clemson University',
      period: 'Aug 2024 - May 2025',
      location: 'South Carolina',
      gradient: 'from-orange-400 via-amber-500 to-yellow-600',
      lineColor: '#f59e0b', // amber-500
      glowColor: 'rgba(245, 158, 11, 0.6)',
      icon: GraduationCap,
      achievements: [
        { icon: Bot, text: 'AI Ethics', metric: 'AI' },
        { icon: Code2, text: 'Cloud training', metric: 'AWS' },
        { icon: Users, text: '100+ students', metric: '100+' }
      ],
      description: 'Teaching next-gen developers AI ethics, cloud technologies, and modern full-stack development with hands-on labs.',
      highlights: [
        'AI ethics course design',
        'React + Node.js labs',
        'AWS Lambda & Docker training',
        'Monitoring with Grafana'
      ],
      tech: ['React', 'AWS', 'Docker', 'Node.js']
    },
    {
      title: 'Software Engineer Intern',
      company: 'Adroit Global',
      period: 'Jan 2022 - Jun 2023',
      location: 'Bangalore, India',
      gradient: 'from-green-400 via-emerald-500 to-teal-600',
      lineColor: '#10b981', // emerald-500
      glowColor: 'rgba(16, 185, 129, 0.6)',
      icon: Terminal,
      achievements: [
        { icon: TrendingUp, text: '75% efficiency', metric: '75%' },
        { icon: Code2, text: 'Java expert', metric: 'Java' },
        { icon: Building2, text: 'SQL master', metric: 'SQL' }
      ],
      description: 'Built enterprise systems with Java Spring Boot and Oracle SQL, achieving 75% efficiency gains through Python automation.',
      highlights: [
        'Java + Oracle SQL backend',
        'Python automation (75% faster)',
        'Advanced SQL optimization',
        'Enterprise-grade solutions'
      ],
      tech: ['Java', 'Oracle SQL', 'Python', 'Spring']
    },
  ]

  return (
    <section ref={containerRef} id="experience" className="relative py-32 bg-black overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.06, 0.03]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-cyan-500 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.06, 0.03]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-500 rounded-full blur-[150px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 1 }}
            className="inline-block mb-8"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 blur-3xl opacity-50"
              />
              <div className="relative px-8 py-4 bg-gradient-to-r from-cyan-400/20 to-purple-600/20 backdrop-blur-2xl border-2 border-white/20 rounded-2xl">
                <div className="flex items-center gap-3">
                  <Train className="text-cyan-400" size={24} />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-black text-xl">
                    CAREER JOURNEY MAP
                  </span>
                  <Sparkles className="text-purple-400" size={24} />
                </div>
              </div>
            </div>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6">
            <span className="block text-white mb-4">Experience</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              Timeline
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Follow the journey through innovation and growth 🚂
          </p>
        </motion.div>

        {/* Metro Map Container */}
        <div className="relative min-h-[1600px] mb-20">
          {/* SVG Curved Path */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
          >
            <defs>
              {/* Gradient for the path */}
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="33%" stopColor="#ec4899" stopOpacity="0.8" />
                <stop offset="66%" stopColor="#f59e0b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
              </linearGradient>

              {/* Glow filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Curved path connecting all stations */}
            <motion.path
              d="M 30% 12% Q 50% 18%, 65% 32% Q 75% 42%, 25% 55% Q 15% 65%, 60% 78%"
              stroke="url(#pathGradient)"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="2000"
              initial={{ strokeDashoffset: 2000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              filter="url(#glow)"
            />

            {/* Station dots */}
            {stationPositions.map((pos, index) => (
              <motion.circle
                key={index}
                cx={pos.left}
                cy={pos.top}
                r="12"
                fill={experiences[index].lineColor}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ delay: 0.5 + index * 0.2, duration: 0.6 }}
                filter="url(#glow)"
              />
            ))}
          </svg>


          {/* Experience Cards as Stations */}
          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0
            const itemRef = useRef<HTMLDivElement>(null)
            const isInView = useInView(itemRef, { once: true, margin: "-100px" })

            return (
              <motion.div
                key={index}
                ref={itemRef}
                initial={{ opacity: 0, x: isLeft ? -100 : 100, y: 50 }}
                animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                style={{
                  position: 'absolute',
                  top: stationPositions[index].top,
                  left: isLeft ? '5%' : 'auto',
                  right: isLeft ? 'auto' : '5%',
                }}
                className="w-[45%] md:w-[40%] z-20"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  onClick={() => setSelectedExperience(exp)}
                  className="group relative cursor-pointer"
                >
                  {/* Connecting line to station dot */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
                    className={`absolute top-1/2 ${isLeft ? 'right-0 origin-left' : 'left-0 origin-right'} h-[3px] z-10`}
                    style={{
                      width: '80px',
                      transform: `translateX(${isLeft ? '100%' : '-100%'})`,
                      background: exp.lineColor,
                      boxShadow: `0 0 15px ${exp.glowColor}, 0 0 30px ${exp.glowColor}`
                    }}
                  />

                  {/* Glowing shadow */}
                  <div
                    className={`absolute -inset-4 bg-gradient-to-r ${exp.gradient} rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-500`}
                  />

                  {/* Station Card */}
                  <div className="relative backdrop-blur-xl bg-gradient-to-br from-gray-900/95 via-black/95 to-gray-900/95 rounded-3xl border-2 border-white/20 overflow-hidden">
                    {/* Top bar with gradient */}
                    <div className={`h-2 bg-gradient-to-r ${exp.gradient}`} />

                    <div className="p-6">
                      {/* Station Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.6 }}
                          className="flex items-center justify-center w-16 h-16"
                          style={{ filter: `drop-shadow(0 0 20px ${exp.glowColor})` }}
                        >
                          <exp.icon size={48} className="text-white" />
                        </motion.div>

                        <div className="flex-1">
                          <motion.div
                            className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${exp.gradient} mb-2`}
                          >
                            <span className="text-white text-xs font-bold">{exp.period}</span>
                          </motion.div>

                          <h3 className={`text-2xl font-black mb-1 text-transparent bg-clip-text bg-gradient-to-r ${exp.gradient}`}>
                            {exp.title}
                          </h3>

                          <p className="text-lg font-bold text-white mb-1">
                            {exp.company}
                          </p>

                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <MapPin size={12} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-400 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        {exp.achievements.map((achievement, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ scale: 1.1, y: -3 }}
                            className={`p-3 rounded-xl bg-gradient-to-br ${exp.gradient} text-center`}
                          >
                            <div className="flex justify-center mb-1">
                              <achievement.icon size={20} className="text-white" />
                            </div>
                            <div className="text-xs font-black text-white">
                              {achievement.metric}
                            </div>
                            <div className="text-[9px] text-white/70 leading-tight">
                              {achievement.text}
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2 mb-4">
                        {exp.highlights.slice(0, 2).map((highlight, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ x: 5 }}
                            className="flex items-center gap-2 text-xs text-gray-300"
                          >
                            <ChevronRight size={12} className="text-cyan-400" />
                            <span>{highlight}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((tech, i) => (
                          <motion.span
                            key={i}
                            whileHover={{ scale: 1.1 }}
                            className="px-2 py-1 text-[10px] bg-gray-800/80 text-gray-300 rounded-lg border border-gray-600 hover:border-cyan-400 transition-all font-medium"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom bar */}
                    <div className={`h-2 bg-gradient-to-r ${exp.gradient}`} />
                  </div>

                  {/* Station number badge */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 180 }}
                    className={`absolute -top-4 ${isLeft ? '-right-4' : '-left-4'} w-12 h-12 bg-gradient-to-br ${exp.gradient} rounded-full flex items-center justify-center border-4 border-black shadow-2xl`}
                  >
                    <span className="text-2xl font-black text-white">{index + 1}</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            )
          })}

        </div>
      </div>

      {/* Experience Modal */}
      {selectedExperience && (
        <ExperienceModal
          experience={selectedExperience}
          onClose={() => setSelectedExperience(null)}
        />
      )}
    </section>
  )
}

export default Experience
