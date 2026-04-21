import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { resumeData } from '../data/resume'

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="glass-card rounded-2xl p-6 cursor-pointer overflow-hidden relative group"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -8 }}
    >
      {/* Glow background */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${project.color}20 0%, transparent 70%)`,
        }}
      />

      {/* Top border glow on hover */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
        style={{ backgroundColor: `${project.color}15`, border: `1px solid ${project.color}30` }}
      >
        {project.icon}
      </div>

      {/* Content */}
      <h3 className="font-display font-bold text-lg text-text mb-3">{project.title}</h3>
      <p className="font-body text-sm text-muted/80 leading-relaxed mb-5">{project.description}</p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map(t => (
          <span
            key={t}
            className="font-mono text-xs px-2 py-1 rounded-md"
            style={{ backgroundColor: `${project.color}12`, color: project.color, border: `1px solid ${project.color}25` }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* View link */}
      <motion.div
        className="flex items-center gap-2 font-body text-sm font-medium"
        style={{ color: project.color }}
        animate={{ x: hovered ? 4 : 0 }}
        transition={{ duration: 0.2 }}
      >
        View Project <span>→</span>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { projects } = resumeData

  return (
    <section id="projects" className="py-32 relative">
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-4">03 — Projects</p>
          <h2 className="section-title">
            Things I've <span className="gradient-text">Built.</span>
          </h2>
          <p className="font-body text-muted mt-4 max-w-xl">
            A selection of projects spanning machine learning, robotics, and design systems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <a
            href={resumeData.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm text-muted hover:text-text transition-colors duration-200 border border-violet-500/20 px-6 py-3 rounded-xl hover:border-violet-500/50 hover:bg-violet-500/5"
          >
            ⌨️ See more on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
