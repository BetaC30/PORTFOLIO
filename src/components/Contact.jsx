import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { resumeData } from '../data/resume'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { email, phone, linkedin, github, location } = resumeData

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message too short'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  const handleChange = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-4">05 — Contact</p>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect.</span>
          </h2>
          <p className="font-body text-muted mt-4 max-w-md mx-auto">
            Whether it's a project, collaboration, or just a hello — my inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                className="glass-card rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
              >
                <div className="text-5xl mb-6">🎉</div>
                <h3 className="font-display font-bold text-xl text-text mb-3">Message Sent!</h3>
                <p className="font-body text-muted text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
                  className="mt-8 font-body text-sm text-violet-400 hover:text-violet-300 transition-colors"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5">
                <h3 className="font-display font-bold text-lg text-text mb-6">Send a Message</h3>

                {[
                  { field: 'name', label: 'Your Name', type: 'text', placeholder: 'Jane Doe' },
                  { field: 'email', label: 'Your Email', type: 'email', placeholder: 'jane@example.com' },
                ].map(({ field, label, type, placeholder }) => (
                  <div key={field}>
                    <label className="font-mono text-xs text-muted uppercase tracking-wider mb-2 block">{label}</label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={form[field]}
                      onChange={e => handleChange(field, e.target.value)}
                      className={`w-full bg-surface border rounded-xl px-4 py-3 font-body text-sm text-text placeholder:text-muted/40 focus:outline-none focus:ring-1 transition-all duration-200 ${
                        errors[field]
                          ? 'border-red-500/50 focus:ring-red-500/50'
                          : 'border-violet-500/20 focus:border-violet-500/50 focus:ring-violet-500/30'
                      }`}
                    />
                    {errors[field] && <p className="font-mono text-xs text-red-400 mt-1">{errors[field]}</p>}
                  </div>
                ))}

                <div>
                  <label className="font-mono text-xs text-muted uppercase tracking-wider mb-2 block">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    className={`w-full bg-surface border rounded-xl px-4 py-3 font-body text-sm text-text placeholder:text-muted/40 focus:outline-none focus:ring-1 transition-all duration-200 resize-none ${
                      errors.message
                        ? 'border-red-500/50 focus:ring-red-500/50'
                        : 'border-violet-500/20 focus:border-violet-500/50 focus:ring-violet-500/30'
                    }`}
                  />
                  {errors.message && <p className="font-mono text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl font-body font-medium text-sm bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 text-white transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/30 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <motion.span
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                      Sending...
                    </>
                  ) : 'Send Message →'}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="font-display font-bold text-lg text-text">Contact Details</h3>

            {[
              { icon: '✉️', label: 'Email', value: email, href: `mailto:${email}` },
              { icon: '📱', label: 'Phone', value: phone, href: `tel:${phone}` },
              { icon: '📍', label: 'Location', value: location, href: null },
            ].map(({ icon, label, value, href }) => (
              <div key={label} className="glass-card rounded-xl p-5 flex items-center gap-4">
                <span className="text-xl">{icon}</span>
                <div>
                  <p className="font-mono text-xs text-muted uppercase tracking-wider">{label}</p>
                  {href ? (
                    <a href={href} className="font-body text-sm text-text hover:text-violet-400 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="font-body text-sm text-text">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="glass-card rounded-xl p-5">
              <p className="font-mono text-xs text-muted uppercase tracking-wider mb-4">Find me online</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: '⌨️', label: 'GitHub', href: github },
                  { icon: '💼', label: 'LinkedIn', href: linkedin },
                ].map(({ icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface hover:bg-violet-500/10 transition-all duration-200 border border-violet-500/10 hover:border-violet-500/30"
                  >
                    <span>{icon}</span>
                    <span className="font-body text-sm text-muted hover:text-text transition-colors">{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Resume download */}
            <a
              href="/resume.pdf"
              download="Akanksha_Kumari_Resume.pdf"
              className="block w-full py-4 rounded-xl font-body font-medium text-sm text-center border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              ↓ Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
