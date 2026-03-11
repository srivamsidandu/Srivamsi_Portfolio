'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Star, Zap, Code2, TrendingUp, MousePointerClick, Bot, MessageSquare, Shield, FileText, LucideIcon } from 'lucide-react'
import { useState } from 'react'
import ProjectModal from './ProjectModal'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const projects = [
    {
      title: 'Multi-AI SaaS Platform',
      tagline: 'Enterprise AI Integration Hub',
      description: 'Enterprise-grade SaaS platform integrating multiple AI services through unified API. Automates image generation, blog creation, and background removal with seamless UX.',
      longDescription: 'Built with modern architecture featuring subscription management and secure payment processing via Clerk, deployed on Vercel & GCP for global scale.',
      tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Clerk', 'OpenAI', 'Vercel', 'GCP'],
      github: 'https://github.com/srivamsidandu/multi-ai-platform',
      live: 'https://multi-ai-client.vercel.app/',
      gradient: 'from-slate-700 via-blue-700 to-slate-800',
      icon: Bot,
      metrics: ['Multiple AI APIs', 'SaaS Architecture', 'Live Production'],
    },
    {
      title: 'AI Doctor Appointment Bot',
      tagline: 'WhatsApp Healthcare Automation',
      description: 'Fully automated AI agent managing doctor appointments via WhatsApp with Google Gemini AI and n8n workflow automation.',
      longDescription: 'Handles patient registration, booking, rescheduling, cancellations, Stripe payments, refunds, and automated reminders with 100% automation rate.',
      tech: ['n8n', 'Google Gemini', 'WhatsApp API', 'Stripe', 'Google Sheets', 'Webhooks'],
      github: 'https://github.com/srivamsidandu/ai-appointment-bot',
      live: 'https://example.com',
      gradient: 'from-blue-700 via-slate-700 to-blue-800',
      icon: MessageSquare,
      metrics: ['Full Automation', 'Payment Integration', 'AI-Powered'],
    },
    {
      title: 'Real-time Fraud Detection',
      tagline: 'ML-Powered Security Engine',
      description: 'ML-powered fraud detection system processing financial transactions in real-time with 92% accuracy using ensemble models.',
      longDescription: 'Implements Random Forest, XGBoost, and Neural Networks with anomaly detection, pattern recognition, and automated alerting dashboards.',
      tech: ['Python', 'TensorFlow', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Docker', 'AWS Lambda'],
      github: 'https://github.com/srivamsidandu/fraud-detection',
      live: 'https://example.com',
      gradient: 'from-slate-800 via-blue-800 to-slate-700',
      icon: Shield,
      metrics: ['92% Accuracy', 'Real-time Processing', 'Enterprise Scale'],
    },
    {
      title: 'AI Resume Analyzer',
      tagline: 'Smart Recruitment Intelligence',
      description: 'Intelligent resume screening system using NLP and ML to analyze resumes against job descriptions with 95% accuracy.',
      longDescription: 'Provides compatibility scores, skill gap analysis, and improvement suggestions. Processes 1000+ resumes in minutes with advanced NLP models.',
      tech: ['Python', 'TensorFlow', 'React', 'FastAPI', 'spaCy', 'PostgreSQL', 'Docker'],
      github: 'https://github.com/srivamsidandu/resume-analyzer',
      live: 'https://example.com',
      gradient: 'from-blue-800 via-slate-800 to-blue-700',
      icon: FileText,
      metrics: ['95% Accuracy', '1000+ Resumes/Min', 'NLP Powered'],
    },
  ]

  const ProjectCard = ({ project, index }: { project: typeof projects[0], index: number }) => {
    const [isHovered, setIsHovered] = useState(false)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]))
    const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]))

    return (
      <motion.div
        initial={{ opacity: 0, y: 100, scale: 0.8 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ delay: index * 0.2, duration: 0.8, type: 'spring' }}
        whileHover={{ scale: 1.03, z: 50 }}
        onClick={() => setSelectedProject(project)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height / 2
          x.set(e.clientX - centerX)
          y.set(e.clientY - centerY)
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false)
          x.set(0)
          y.set(0)
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative h-full cursor-pointer"
      >
        {/* Animated glow */}
        <div className={`absolute -inset-2 bg-gradient-to-r ${project.gradient} rounded-3xl blur-2xl opacity-30 group-hover:opacity-60 transition duration-500`} />

        <div className="relative h-full backdrop-blur-xl bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 rounded-3xl border border-white/10 overflow-hidden flex flex-col">
          {/* Header with gradient and icon */}
          <div className={`relative bg-gradient-to-br ${project.gradient} p-8 overflow-hidden`}>
            {/* Animated particles */}
            <div className="absolute inset-0 opacity-30">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.2, 1, 0.2],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>

            {/* Icon */}
            <motion.div
              animate={{
                rotate: isHovered ? 360 : 0,
                scale: isHovered ? 1.2 : 1,
              }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center w-24 h-24 mb-4 relative z-10"
            >
              <project.icon size={64} className="text-white" strokeWidth={1.5} />
            </motion.div>

            {/* Metrics badges */}
            <div className="flex flex-wrap gap-2 relative z-10">
              {project.metrics.map((metric, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.2 + i * 0.1 }}
                  className="px-3 py-1 bg-white/20 backdrop-blur-xl rounded-full text-white text-xs font-semibold border border-white/30"
                >
                  {metric}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-8 flex-1 flex flex-col">
            {/* Title and tagline */}
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-primary-400 font-semibold flex items-center gap-2">
                <Star size={14} className="fill-current" />
                {project.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed mb-4">
              {project.description}
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {project.longDescription}
            </p>

            {/* Tech Stack */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Code2 size={16} className="text-primary-400" />
                <span className="text-sm font-semibold text-gray-300">Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.2 + i * 0.05 }}
                    whileHover={{ scale: 1.15, y: -3 }}
                    className="text-xs px-3 py-1.5 bg-gray-800/80 text-gray-300 rounded-lg border border-gray-600 hover:border-primary-500 hover:text-primary-400 transition-all cursor-default font-medium backdrop-blur-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Click to learn more badge */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center justify-center gap-2 py-3 mb-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-xl border border-cyan-500/30 rounded-xl"
            >
              <MousePointerClick size={16} className="text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400">Click to learn more</span>
            </motion.div>

            {/* Links */}
            <div className="mt-auto flex gap-3">
              {index === 0 ? (
                // Multi-AI SaaS Platform - show both buttons
                <>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3 backdrop-blur-xl bg-white/10 border border-white/20 text-gray-300 rounded-xl hover:bg-white/20 hover:text-white transition-all shadow-lg font-semibold"
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-xl hover:shadow-2xl transition-all shadow-lg font-semibold`}
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm">Live Demo</span>
                  </motion.a>
                </>
              ) : (
                // Other projects - only GitHub profile link
                <motion.a
                  href="https://github.com/srivamsidandu"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-xl hover:shadow-2xl transition-all shadow-lg font-semibold`}
                >
                  <Github size={18} />
                  <span className="text-sm">View on GitHub</span>
                </motion.a>
              )}
            </div>
          </div>

          {/* Corner glow */}
          <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${project.gradient} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity pointer-events-none`} />
        </div>
      </motion.div>
    )
  }

  return (
    <section id="projects" className="py-32 relative overflow-hidden bg-black border-t border-gray-800/50">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 px-4 py-2 backdrop-blur-xl bg-primary-500/10 border border-primary-500/20 rounded-full mb-6"
            >
              <Zap size={16} className="text-primary-400" />
              <span className="text-primary-400 font-semibold text-sm">Featured Work</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
            >
              Showcasing <span className="gradient-text">Innovation</span>
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 100 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="h-1.5 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 mx-auto mb-6 rounded-full"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed"
            >
              AI-powered and full-stack applications that push boundaries and deliver real-world impact.
              Each project represents innovation, scalability, and technical excellence.
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-10 perspective-2000">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>

          {/* View More CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2 }}
            className="text-center mt-16"
          >
            <motion.a
              href="https://github.com/srivamsidandu"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 backdrop-blur-xl bg-gradient-to-r from-primary-500/20 to-purple-500/20 border-2 border-primary-500/50 text-white rounded-2xl font-bold text-lg hover:border-primary-400 transition-all shadow-2xl group"
            >
              <Github size={24} className="group-hover:rotate-12 transition-transform" />
              <span>Explore More on GitHub</span>
              <TrendingUp size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

export default Projects
