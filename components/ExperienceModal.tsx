'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin, Calendar, Zap, Award, Building2, TrendingUp, ChevronRight, LucideIcon } from 'lucide-react'

interface Experience {
  title: string
  company: string
  period: string
  location: string
  gradient: string
  lineColor: string
  glowColor: string
  icon: LucideIcon
  achievements: Array<{ icon: LucideIcon; text: string; metric: string }>
  description: string
  highlights: string[]
  tech: string[]
}

interface ExperienceModalProps {
  experience: Experience | null
  onClose: () => void
}

const ExperienceModal = ({ experience, onClose }: ExperienceModalProps) => {
  if (!experience) return null

  // Extended details for each role
  const extendedDetails: { [key: string]: any } = {
    'Agentic AI Engineer': {
      fullDescription: 'Built the development of autonomous AI agents that revolutionize payment automation processes. Architecting intelligent systems that leverage OpenAI\'s function calling capabilities with Playwright for browser automation, deployed on AWS Lambda for scalability.',
      responsibilities: [
        'Designed and implemented autonomous AI agents using OpenAI GPT-4 for intelligent decision-making',
        'Integrated Playwright for robust browser automation and web scraping capabilities',
        'Built function calling architecture enabling agents to execute complex payment workflows',
        'Deployed serverless solutions on AWS Lambda with auto-scaling and monitoring',
        'Implemented real-time monitoring systems with alerting and error recovery mechanisms',
        'Reduced manual payment processing time by 7 hours daily through intelligent automation',
        'Achieved 98% success rate in automated payment processing with error handling'
      ],
      impact: [
        '80% increase in payment processing automation',
        '98% success rate in autonomous payment handling',
        '7 hours saved daily in manual payment operations',
        'Real-time monitoring preventing 95% of potential failures',
        'Scalable architecture handling 1000+ daily transactions'
      ]
    },
    'AI Engineer': {
      fullDescription: 'Scaled a fintech platform to process over 1 million daily transactions with ML-powered fraud detection. Architected high-performance systems with TensorFlow and PostgreSQL, achieving 99.9% uptime while maintaining sub-100ms API response times.',
      responsibilities: [
        'Built ML-powered fraud detection system using TensorFlow achieving 92% accuracy',
        'Optimized API response times from 500ms to under 100ms through query optimization',
        'Integrated OpenAI models for intelligent financial insights and anomaly detection',
        'Designed scalable PostgreSQL database architecture handling 1M+ daily transactions',
        'Implemented real-time transaction monitoring with automated fraud alerting',
        'Built Node.js microservices architecture for payment processing at scale',
        'Maintained 99.9% uptime through robust error handling and failover mechanisms'
      ],
      impact: [
        'Processing 1M+ transactions daily with 99.9% uptime',
        '92% accuracy in AI-powered fraud detection',
        '5x API performance improvement (500ms → 100ms)',
        'Prevented $100K+ in fraudulent transactions',
        'Reduced false positive rate by 60% with ML optimization'
      ]
    },
    'Teaching Assistant': {
      fullDescription: 'Mentored 100+ students in AI ethics, cloud technologies, and modern full-stack development at Clemson University. Designed hands-on labs covering React, Node.js, AWS Lambda, Docker, and monitoring with Grafana.',
      responsibilities: [
        'Designed and delivered curriculum on AI Ethics and responsible AI development',
        'Created hands-on labs for React and Node.js full-stack development',
        'Taught AWS Lambda serverless architecture and Docker containerization',
        'Guided students through cloud deployment strategies and best practices',
        'Implemented Grafana monitoring labs for application observability',
        'Mentored 100+ students through one-on-one sessions and office hours',
        'Graded assignments and provided detailed feedback on coding projects'
      ],
      impact: [
        '100+ students mentored in AI and cloud technologies',
        'Developed comprehensive AI Ethics curriculum adopted by department',
        'Created 15+ hands-on labs used across multiple semesters',
        'Student satisfaction rating of 4.8/5.0',
        '90% of students successfully deployed projects to cloud platforms'
      ]
    },
    'Software Engineer Intern': {
      fullDescription: 'Built enterprise-grade systems with Java Spring Boot and Oracle SQL at Adroit Global. Achieved 75% efficiency gains through Python automation while mastering advanced SQL optimization techniques.',
      responsibilities: [
        'Developed robust backend systems using Java Spring Boot framework',
        'Designed and optimized complex Oracle SQL queries and stored procedures',
        'Built Python automation scripts reducing manual tasks by 75%',
        'Implemented advanced SQL optimization techniques improving query performance',
        'Created RESTful APIs for enterprise resource management systems',
        'Collaborated with cross-functional teams on system architecture decisions',
        'Maintained and enhanced legacy systems while ensuring backward compatibility'
      ],
      impact: [
        '75% efficiency gain through Python automation',
        'Reduced average query execution time by 60%',
        'Automated 20+ manual business processes',
        'Implemented caching layer reducing database load by 40%',
        'Successfully migrated 10+ legacy systems to modern architecture'
      ]
    }
  }

  const details = extendedDetails[experience.title] || {}

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
        style={{ perspective: '1000px' }}
      >
        <motion.div
          initial={{
            x: -1000,
            rotateY: -90,
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            x: 0,
            rotateY: 0,
            opacity: 1,
            scale: 1
          }}
          exit={{
            x: 1000,
            rotateY: 90,
            opacity: 0,
            scale: 0.8
          }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 100,
            mass: 0.8
          }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl"
          style={{ transformStyle: 'preserve-3d' }}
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
            <div className={`relative bg-gradient-to-br ${experience.gradient} p-12 overflow-hidden`}>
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
                  <experience.icon size={80} className="text-white" />
                </motion.div>

                <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
                  {experience.title}
                </h2>

                <p className="text-2xl text-white/90 font-bold mb-4">
                  {experience.company}
                </p>

                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-xl rounded-full text-white text-sm font-bold border border-white/30">
                    <Calendar size={16} />
                    <span>{experience.period}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-xl rounded-full text-white text-sm font-bold border border-white/30">
                    <MapPin size={16} />
                    <span>{experience.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-8 sm:p-12 space-y-8">
              {/* Full Description */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Building2 className="text-cyan-400" size={24} />
                  Overview
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {details.fullDescription || experience.description}
                </p>
              </div>

              {/* Key Achievements */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Award className="text-purple-400" size={24} />
                  Key Achievements
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {experience.achievements.map((achievement, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`relative p-6 rounded-2xl bg-gradient-to-br ${experience.gradient} overflow-hidden`}
                    >
                      <div className="relative z-10">
                        <div className="flex justify-center mb-2">
                          <achievement.icon size={32} className="text-white" />
                        </div>
                        <div className="text-2xl font-black text-white mb-1">
                          {achievement.metric}
                        </div>
                        <div className="text-sm text-white/80 leading-tight">
                          {achievement.text}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Responsibilities */}
              {details.responsibilities && (
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <Zap className="text-cyan-400" size={24} />
                    Key Responsibilities
                  </h3>
                  <div className="space-y-3">
                    {details.responsibilities.map((resp: string, i: number) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:border-cyan-400/50 transition-all"
                      >
                        <ChevronRight className="text-cyan-400 flex-shrink-0 mt-1" size={18} />
                        <span className="text-gray-300 leading-relaxed">{resp}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Impact & Results */}
              {details.impact && (
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="text-green-400" size={24} />
                    Impact & Results
                  </h3>
                  <div className="space-y-3">
                    {details.impact.map((impact: string, i: number) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-500/10 to-cyan-500/10 backdrop-blur-xl border border-green-500/20 rounded-xl"
                      >
                        <Award className="text-green-400 flex-shrink-0 mt-1" size={18} />
                        <span className="text-gray-300 leading-relaxed">{impact}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies Used */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Technologies & Tools
                </h3>
                <div className="flex flex-wrap gap-3">
                  {experience.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.1, y: -3 }}
                      className={`px-5 py-2.5 bg-gradient-to-r ${experience.gradient} bg-opacity-20 backdrop-blur-xl text-white font-semibold rounded-xl border-2 border-white/20 hover:border-white/40 transition-all shadow-lg`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ExperienceModal
