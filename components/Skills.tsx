'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Terminal } from 'lucide-react'
import { useState } from 'react'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeTab, setActiveTab] = useState(0)

  const skillTabs = [
    {
      name: 'Languages',
      command: 'programming-languages',
      skills: [
        'Python',
        'JavaScript',
        'TypeScript',
        'Java',
        'C',
        'C++',
        'SQL',
        'HTML/CSS',
      ]
    },
    {
      name: 'AI & ML',
      command: 'ai-stack',
      skills: [
        'OpenAI GPT-4',
        'TensorFlow',
        'PyTorch',
        'LangChain',
        'Autonomous Agents',
        'Hugging Face',
        'spaCy',
        'XGBoost',
      ]
    },
    {
      name: 'Frontend',
      command: 'frontend-stack',
      skills: [
        'React',
        'Next.js',
        'Tailwind CSS',
        'Framer Motion',
        'Redux',
        'Zustand',
        'React Query',
        'Vue.js',
      ]
    },
    {
      name: 'Backend',
      command: 'backend-stack',
      skills: [
        'Node.js',
        'Express',
        'FastAPI',
        'Java Spring Boot',
        'Flask',
        'Django',
        'GraphQL',
        'REST APIs',
      ]
    },
    {
      name: 'Databases',
      command: 'databases',
      skills: [
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'MySQL',
        'Oracle SQL',
        'Firebase',
        'DynamoDB',
        'Cassandra',
      ]
    },
    {
      name: 'Cloud & DevOps',
      command: 'cloud-stack',
      skills: [
        'AWS',
        'GCP',
        'Vercel',
        'Docker',
        'Kubernetes',
        'CI/CD',
        'GitHub Actions',
        'Terraform',
      ]
    },
    {
      name: 'Tools',
      command: 'tools-stack',
      skills: [
        'Playwright',
        'n8n',
        'Apache Kafka',
        'Stripe',
        'OAuth2/JWT',
        'Clerk',
        'Grafana',
        'Prometheus',
      ]
    },
  ]

  return (
    <section id="skills" className="py-32 bg-black relative overflow-hidden">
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
              Tech Stack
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
                <span className="text-gray-400 text-sm font-mono">~/tech-stack</span>
              </div>
            </div>

            {/* Terminal Tabs */}
            <div className="bg-gray-900 border-b border-gray-700 flex overflow-x-auto">
              {skillTabs.map((tab, index) => (
                <button
                  key={tab.command}
                  onClick={() => setActiveTab(index)}
                  className={`px-6 py-3 text-sm font-mono border-r border-gray-700 hover:bg-gray-800 transition-colors ${activeTab === index
                      ? 'bg-gray-950 text-primary-400'
                      : 'text-gray-400'
                    }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Terminal Body */}
            <div className="bg-gray-950 rounded-b-xl p-6 font-mono text-sm min-h-[400px]">
              {skillTabs.map((tab, tabIndex) => (
                <motion.div
                  key={tab.command}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: activeTab === tabIndex ? 1 : 0,
                    display: activeTab === tabIndex ? 'block' : 'none',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Command line */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-primary-400">$</span>
                    <span className="text-gray-400">cat</span>
                    <span className="text-green-400">{tab.command}.txt</span>
                  </div>

                  {/* Output */}
                  <div className="space-y-2 pl-4 border-l-2 border-gray-800">
                    {tab.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          activeTab === tabIndex
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -20 }
                        }
                        transition={{ delay: skillIndex * 0.05 }}
                        className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
                      >
                        <span className="text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          →
                        </span>
                        <span>{skill}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Cursor */}
                  <motion.div
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-primary-400 ml-4 mt-4"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default Skills
