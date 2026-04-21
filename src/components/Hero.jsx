import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { Suspense } from 'react'
import Scene3D from './Scene3D'
import { resumeData } from '../data/resume'

export default function Hero() {
  const { name, title, tagline, github, linkedin, email } = resumeData

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="canvas-container opacity-80">
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-violet-900/10 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/5 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-violet-300">Available for opportunities</span>
          </motion.div>

          {/* Heading */}
          <div className="overflow-hidden mb-4">
            <motion.h1
              className="section-title glow-text"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              Hi, I'm{' '}
              <span className="gradient-text">{name.split(' ')[0]}</span>
            </motion.h1>
          </div>

          <div className="overflow-hidden mb-6">
            <motion.h2
              className="font-display text-2xl md:text-3xl font-semibold text-muted"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {title}
            </motion.h2>
          </div>

          <motion.p
            className="font-body text-lg text-muted/80 leading-relaxed max-w-xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
          >
            <Link
              to="projects"
              smooth
              duration={800}
              offset={-80}
              className="cursor-pointer"
            >
              <button className="px-8 py-3.5 rounded-xl font-body font-medium text-sm bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5">
                View My Work
              </button>
            </Link>

            <Link
              to="contact"
              smooth
              duration={800}
              offset={-80}
              className="cursor-pointer"
            >
              <button className="px-8 py-3.5 rounded-xl font-body font-medium text-sm border border-violet-500/30 text-violet-300 hover:bg-violet-500/10 transition-all duration-300 hover:-translate-y-0.5">
                Get in Touch
              </button>
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <span className="font-mono text-xs text-muted uppercase tracking-widest">Find me on</span>
            <div className="flex gap-4">
              {[
                { label: 'GitHub', href: github, icon: '⌨️' },
                { label: 'LinkedIn', href: linkedin, icon: '💼' },
                { label: 'Email', href: `mailto:${email}`, icon: '✉️' },
              ].map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-sm hover:border-violet-500/50 transition-all duration-200 hover:-translate-y-0.5"
                  title={label}
                >
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="font-mono text-xs text-muted/50 uppercase tracking-widest">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-violet-500/60 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}
