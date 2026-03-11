'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Award, Calendar, MapPin, BookOpen } from 'lucide-react'

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const education = [
    {
      school: 'Clemson University',
      degree: 'Master of Science - MS',
      field: 'Computer Science',
      period: 'Aug 2023 - Present',
      location: 'South Carolina, United States',
      grade: '3.9',
      gradeLabel: 'GPA',
      gradient: 'from-orange-400 to-orange-600',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30',
      glowColor: 'rgba(251, 146, 60, 0.6)',
    },
    {
      school: 'Sathyabama University',
      degree: 'Bachelor of Engineering - BE',
      field: 'Computer Science',
      period: '2019 - 2023',
      location: 'Chennai, India',
      grade: '9.35',
      gradeLabel: 'CGPA',
      gradient: 'from-blue-400 to-blue-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      glowColor: 'rgba(59, 130, 246, 0.6)',
    },
  ]

  return (
    <section id="education" className="py-32 relative overflow-hidden bg-black border-t border-gray-800/50">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-5xl sm:text-6xl font-bold text-white mb-4"
            >
              Education
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 120 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="h-1 bg-gradient-to-r from-orange-500 to-blue-500"
            />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: '100%' } : {}}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-orange-500 via-purple-500 to-blue-500"
            />

            {/* Education entries */}
            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.school}
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.3, duration: 0.8 }}
                  className="relative pl-24"
                >
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.8 + index * 0.3, type: 'spring' }}
                    className="absolute left-4 top-8"
                  >
                    <div className={`relative w-8 h-8 rounded-full bg-gradient-to-r ${edu.gradient} flex items-center justify-center`}>
                      <div className="w-3 h-3 rounded-full bg-white" />
                      {/* Pulse effect */}
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${edu.gradient} animate-ping opacity-75`} />
                    </div>
                  </motion.div>

                  {/* Content card */}
                  <motion.div
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="group"
                  >
                    <div className={`relative backdrop-blur-xl ${edu.bgColor} border ${edu.borderColor} rounded-2xl p-8 overflow-hidden`}>
                      {/* Icon */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                            className="flex-shrink-0"
                            style={{ filter: `drop-shadow(0 0 15px ${edu.glowColor})` }}
                          >
                            <GraduationCap className="text-white" size={40} />
                          </motion.div>

                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1">
                              {edu.school}
                            </h3>
                            <p className="text-lg text-gray-300 mb-2">{edu.degree}</p>
                            <div className="flex items-center gap-2 text-primary-400">
                              <BookOpen size={16} />
                              <span className="font-semibold">{edu.field}</span>
                            </div>
                          </div>
                        </div>

                        {/* Grade badge */}
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`flex flex-col items-center px-6 py-3 bg-gradient-to-br ${edu.gradient} rounded-xl shadow-lg`}
                        >
                          <Award className="text-white mb-1" size={24} />
                          <div className="text-3xl font-black text-white">{edu.grade}</div>
                          <div className="text-xs text-white/80 font-semibold">{edu.gradeLabel}</div>
                        </motion.div>
                      </div>

                      {/* Details */}
                      <div className="flex flex-wrap gap-6 mt-4">
                        <div className="flex items-center gap-2 text-gray-300">
                          <Calendar size={18} className="text-primary-400" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <MapPin size={18} className="text-primary-400" />
                          <span>{edu.location}</span>
                        </div>
                      </div>

                      {/* Decorative corner gradient */}
                      <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${edu.gradient} opacity-10 group-hover:opacity-20 blur-3xl transition-opacity pointer-events-none`} />
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
