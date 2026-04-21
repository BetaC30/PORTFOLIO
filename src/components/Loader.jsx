import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setDone(true)
            setTimeout(onComplete, 600)
          }, 300)
          return 100
        }
        return prev + Math.random() * 8 + 2
      })
    }, 60)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: '#050814' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Animated rings */}
          <div className="relative mb-12">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="absolute rounded-full border"
                style={{
                  width: `${120 + i * 50}px`,
                  height: `${120 + i * 50}px`,
                  top: `${-(i * 25)}px`,
                  left: `${-(i * 25)}px`,
                  borderColor: `rgba(124,58,237,${0.6 - i * 0.15})`,
                }}
                animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 3 + i * 2, repeat: Infinity, ease: 'linear' }}
              />
            ))}
            {/* Center letter */}
            <div className="relative z-10 w-[120px] h-[120px] flex items-center justify-center">
              <motion.span
                className="text-6xl font-display font-black gradient-text select-none"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                A
              </motion.span>
            </div>
          </div>

          {/* Name */}
          <motion.h1
            className="font-display text-2xl font-bold text-text mb-8 tracking-widest uppercase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Akanksha Kumari
          </motion.h1>

          {/* Progress bar */}
          <div className="w-64 h-px bg-surface relative overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <motion.p
            className="font-mono text-sm text-muted mt-3"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {Math.round(Math.min(progress, 100))}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
