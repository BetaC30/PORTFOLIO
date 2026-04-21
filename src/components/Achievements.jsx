import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { achievements, education } = resumeData

  return (
    <section id="achievements" className="py-32 relative">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-4">04 — Achievements</p>
          <h2 className="section-title">
            Wins & <span className="gradient-text">Milestones.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Achievements */}
          <div>
            <h3 className="font-display font-bold text-xl text-text mb-8">Competition Wins</h3>
            <div className="space-y-3">
              {achievements.map((item, i) => (
                <motion.div
                  key={i}
                  className="glass-card rounded-xl p-4 flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ x: 4 }}
                >
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-display font-semibold text-sm text-text">{item.title}</p>
                    <p className="font-mono text-xs text-muted mt-0.5">{item.event}</p>
                  </div>
                  <div className="ml-auto">
                    <div className="w-2 h-2 rounded-full bg-violet-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display font-bold text-xl text-text mb-8">Education</h3>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  className="glass-card rounded-xl p-5 relative overflow-hidden"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  {/* Accent bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-violet-600 to-cyan-500 rounded-l-xl" />
                  <div className="pl-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-display font-semibold text-text text-sm">{edu.degree}</h4>
                      <span className="font-mono text-xs text-violet-400 shrink-0 ml-2 bg-violet-500/10 px-2 py-0.5 rounded-lg">
                        {edu.score}
                      </span>
                    </div>
                    <p className="font-body text-sm text-muted">{edu.institution}</p>
                    <p className="font-mono text-xs text-muted/60 mt-1">{edu.year}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              className="mt-8 grid grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {[
                { number: '7+', label: 'Competition Wins' },
                { number: '2+', label: 'Internships' },
                { number: '2', label: 'Years Leading Techfusion' },
              ].map(stat => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <p className="font-display font-black text-2xl gradient-text">{stat.number}</p>
                  <p className="font-body text-xs text-muted mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
