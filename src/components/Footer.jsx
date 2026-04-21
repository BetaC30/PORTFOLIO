import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { resumeData } from '../data/resume'

export default function Footer() {
  const { name, github, linkedin, email } = resumeData
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-violet-500/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link to="home" smooth duration={800} className="cursor-pointer">
            <span className="font-display font-black text-xl gradient-text tracking-tight">
              AK<span className="text-text">.</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact'].map(item => (
              <Link
                key={item}
                to={item.toLowerCase()}
                smooth
                duration={800}
                offset={-80}
                className="font-body text-xs text-muted hover:text-text transition-colors cursor-pointer"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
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
                title={label}
                className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-sm hover:border-violet-500/50 transition-all"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-violet-500/5 text-center">
          <p className="font-mono text-xs text-muted/50">
            © {year} {name} · Built with React + Three.js + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
