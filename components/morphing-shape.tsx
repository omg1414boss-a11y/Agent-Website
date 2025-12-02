'use client'

import { motion } from 'framer-motion'

interface MorphingShapeProps {
  className?: string
  delay?: number
}

export function MorphingShape({ className = '', delay = 0 }: MorphingShapeProps) {
  return (
    <motion.svg
      width="300"
      height="300"
      viewBox="0 0 300 300"
      className={`${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay }}
    >
      <motion.path
        d="M150,0 Q75,0 75,75 Q75,150 150,150 Q225,150 225,75 Q225,0 150,0"
        fill="url(#gradient)"
        animate={{
          d: [
            'M150,0 Q75,0 75,75 Q75,150 150,150 Q225,150 225,75 Q225,0 150,0',
            'M150,0 Q50,50 50,150 Q50,250 150,250 Q250,250 250,150 Q250,50 150,0',
            'M150,0 Q75,0 75,75 Q75,150 150,150 Q225,150 225,75 Q225,0 150,0',
          ],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </motion.svg>
  )
}
