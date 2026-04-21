import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'

const skillGroups = [
  {
    category: 'Programming',
    icon: '⌨️',
    color: '#7c3aed',
    items: ['C', 'C++', 'Python', 'JavaScript ES6+', 'HTML5', 'CSS3', 'LaTeX'],
  },
  {
    category: 'Frameworks',
    icon: '⚛️',
    color: '#06b6d4',
    items: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    category: 'Design Tools',
    icon: '🎨',
    color: '#f59e0b',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
  },
  {
    category: 'Dev Tools',
    icon: '🛠️',
    color: '#10b981',
    items: ['VS Code', 'MS Office', 'DSA', 'OOPs'],
  },
  {
    category: 'Robotics',
    icon: '🤖',
    color: '#ef4444',
    items: ['Arduino', 'NodeMCU', 'Bot Design', 'Circuit Design'],
  },
]

const proficiencyBars = [
  { skill: 'UI/UX Design', level: 88 },
  { skill: 'Python', level: 82 },
  { skill: 'React / Next.js', level: 75 },
  { skill: 'C / C++', level: 80 },
  { skill: 'Figma', level: 90 },
  { skill: 'Machine Learning', level: 70 },
]

function SkillBar({ skill, level, index, inView }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-body text-sm text-text">{skill}</span>
        <span className="font-mono text-xs text-violet-400">{level}%</span>
      </div>
      <div className="h-1.5 bg-surface rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-32 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-4">02 — Skills</p>
          <h2 className="section-title">
            My <span className="gradient-text">Toolkit.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Skill Groups */}
          <div className="space-y-6">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                className="glass-card rounded-xl p-5"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: gi * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">{group.icon}</span>
                  <h3 className="font-display font-semibold text-sm text-text uppercase tracking-wide">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(item => (
                    <motion.span
                      key={item}
                      className="font-mono text-xs px-3 py-1.5 rounded-lg border text-text/80"
                      style={{
                        borderColor: `${group.color}30`,
                        backgroundColor: `${group.color}08`,
                      }}
                      whileHover={{
                        scale: 1.05,
                        borderColor: `${group.color}80`,
                        backgroundColor: `${group.color}15`,
                      }}
                      transition={{ duration: 0.15 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Proficiency Bars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-display font-bold text-xl text-text mb-8">Proficiency</h3>
            <div className="space-y-6">
              {proficiencyBars.map((item, i) => (
                <SkillBar key={item.skill} {...item} index={i} inView={inView} />
              ))}
            </div>

            {/* 3D / Creative badge */}
            <motion.div
              className="mt-10 p-6 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-900/10 to-cyan-900/10"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <p className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-3">Currently exploring</p>
              <div className="flex flex-wrap gap-2">
                {['Three.js', 'WebGL', 'Blender', 'GSAP', 'React Three Fiber'].map(t => (
                  <span key={t} className="font-mono text-xs px-3 py-1.5 rounded-lg bg-violet-600/15 text-violet-300 border border-violet-500/30">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
