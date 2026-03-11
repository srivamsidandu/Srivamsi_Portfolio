'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github, Zap, CheckCircle, TrendingUp, LucideIcon } from 'lucide-react'

interface Project {
  title: string
  tagline: string
  description: string
  longDescription: string
  tech: string[]
  github: string
  live: string
  gradient: string
  icon: LucideIcon
  metrics: string[]
  features?: string[]
  impact?: string[]
}

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          transition={{ type: "spring", damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl"
        >
          {/* Close button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-12 h-12 flex items-center justify-center backdrop-blur-xl bg-white/10 border border-white/20 rounded-full text-white hover:bg-white/20 transition-all"
          >
            <X size={24} />
          </motion.button>

          {/* Content */}
          <div className="relative backdrop-blur-2xl bg-gradient-to-br from-gray-900/98 via-black/98 to-gray-900/98 border border-white/10 rounded-3xl overflow-hidden">
            {/* Animated header */}
            <div className={`relative bg-gradient-to-br ${project.gradient} p-12 overflow-hidden`}>
              <div className="absolute inset-0 opacity-20">
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -40, 0],
                      opacity: [0.2, 1, 0.2],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="flex items-center justify-center w-24 h-24 mb-6"
                >
                  <project.icon size={80} className="text-white" strokeWidth={1.5} />
                </motion.div>

                <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
                  {project.title}
                </h2>

                <p className="text-xl text-white/90 font-semibold mb-4">
                  {project.tagline}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.metrics.map((metric, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-white/20 backdrop-blur-xl rounded-full text-white text-sm font-bold border border-white/30"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-8 sm:p-12 space-y-8">
              {/* Description */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Zap className="text-cyan-400" size={24} />
                  Overview
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  {project.description}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="text-green-400" size={24} />
                  Key Features
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {(project.features || [
                    'Advanced AI Integration',
                    'Real-time Processing',
                    'Scalable Architecture',
                    'Secure Authentication',
                    'Cloud Deployment',
                    'Comprehensive Testing'
                  ]).map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:border-cyan-400/50 transition-all"
                    >
                      <CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={18} />
                      <span className="text-gray-300">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Impact */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="text-purple-400" size={24} />
                  Impact & Results
                </h3>
                <div className="space-y-3">
                  {(project.impact || [
                    'Improved efficiency by 80% through automation',
                    'Processed millions of data points with 95%+ accuracy',
                    'Reduced operational costs significantly',
                    'Enhanced user experience with modern UI/UX'
                  ]).map((impact, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-purple-500/20 rounded-xl"
                    >
                      <TrendingUp className="text-purple-400 flex-shrink-0 mt-1" size={18} />
                      <span className="text-gray-300">{impact}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.1, y: -3 }}
                      className={`px-4 py-2 bg-gradient-to-r ${project.gradient} bg-opacity-20 backdrop-blur-xl text-white font-semibold rounded-xl border border-white/20 hover:border-white/40 transition-all shadow-lg`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                {project.title === 'Multi-AI SaaS Platform' ? (
                  // Multi-AI SaaS Platform - show both buttons
                  <>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-3 px-6 py-4 backdrop-blur-xl bg-white/10 border-2 border-white/20 text-white rounded-2xl hover:bg-white/20 transition-all shadow-xl font-bold text-lg"
                    >
                      <Github size={24} />
                      <span>View Source</span>
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r ${project.gradient} text-white rounded-2xl hover:shadow-2xl transition-all shadow-xl font-bold text-lg`}
                    >
                      <ExternalLink size={24} />
                      <span>Live Demo</span>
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
                    className={`w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r ${project.gradient} text-white rounded-2xl hover:shadow-2xl transition-all shadow-xl font-bold text-lg`}
                  >
                    <Github size={24} />
                    <span>View on GitHub</span>
                  </motion.a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ProjectModal
