'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function InteractiveDemo() {
  const [step, setStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const steps = [
    {
      title: 'Connect Your Accounts',
      description: 'Link Instagram, Twitter, LinkedIn, and more in seconds',
      icon: '🔗',
    },
    {
      title: 'Set Your Brand Voice',
      description: 'Tell AI about your brand, tone, and content style',
      icon: '🎨',
    },
    {
      title: 'Generate Content',
      description: 'AI creates engaging posts tailored to your audience',
      icon: '✨',
    },
    {
      title: 'Schedule & Publish',
      description: 'Automatically schedule posts at optimal times',
      icon: '📅',
    },
  ]

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      setStep(0)
    }
  }

  const handleAutoPlay = () => {
    setIsPlaying(!isPlaying)
  }

  // Auto-play effect
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % steps.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [isPlaying, steps.length])

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Demo Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="text-5xl mb-4">{steps[step].icon}</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {steps[step].title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {steps[step].description}
          </p>
        </motion.div>

        {/* Progress Indicator */}
        <div className="flex gap-2 mb-8">
          {steps.map((_, idx) => (
            <motion.div
              key={idx}
              className={`h-2 flex-1 rounded-full transition-colors ${
                idx === step
                  ? 'bg-blue-600'
                  : idx < step
                    ? 'bg-green-500'
                    : 'bg-gray-200 dark:bg-gray-700'
              }`}
              layoutId={`progress-${idx}`}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-4">
          <motion.button
            onClick={handleAutoPlay}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
              isPlaying
                ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </motion.button>
          <motion.button
            onClick={handleNext}
            className="flex-1 py-2 px-4 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Next →
          </motion.button>
        </div>

        {/* Step Counter */}
        <div className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          Step {step + 1} of {steps.length}
        </div>
      </motion.div>
    </div>
  )
}
