import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'

function useScrollReveal() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  return [ref, isInView]
}

export default function About() {
  const { about, location, email, phone, experience, education } = resumeData
  const [ref, inView] = useScrollReveal()

  return (
    <section id="about" className="py-32 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="grid lg:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Left — Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-4">01 — About Me</p>
              <h2 className="section-title mb-8">
                Code meets <span className="gradient-text">Design.</span>
              </h2>
            </motion.div>

            <motion.p
              className="font-body text-muted leading-relaxed text-lg mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              {about}
            </motion.p>

            {/* Info cards */}
            <motion.div
              className="grid grid-cols-2 gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {[
                { label: 'Location', value: location, icon: '📍' },
                { label: 'Email', value: email, icon: '✉️' },
                { label: 'Focus', value: 'UI/UX + Dev', icon: '🎯' },
                { label: 'Status', value: 'Open to work', icon: '✅' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="glass-card rounded-xl p-4">
                  <span className="text-lg mb-1 block">{icon}</span>
                  <p className="font-mono text-xs text-muted uppercase tracking-wider mb-1">{label}</p>
                  <p className="font-body text-sm text-text truncate">{value}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="font-display font-bold text-xl text-text mb-8">Work Experience</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500 to-transparent" />

              <div className="space-y-8">
                {experience.map((exp, i) => (
                  <motion.div
                    key={i}
                    className="pl-12 relative"
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                  >
                    {/* Dot */}
                    <div className="absolute left-2 top-2 w-4 h-4 rounded-full bg-violet-600 border-2 border-bg -translate-x-1/2" />

                    <div className="glass-card rounded-xl p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="font-display font-semibold text-text text-sm">{exp.role}</h4>
                          <p className="font-body text-violet-400 text-sm">{exp.company}</p>
                        </div>
                        <span className="font-mono text-xs text-muted shrink-0 bg-surface px-2 py-1 rounded-lg">{exp.type}</span>
                      </div>
                      <p className="font-mono text-xs text-muted mb-3">{exp.duration}</p>
                      <p className="font-body text-sm text-muted/80 leading-relaxed mb-4">{exp.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map(tag => (
                          <span key={tag} className="font-mono text-xs px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-300 border border-violet-500/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
