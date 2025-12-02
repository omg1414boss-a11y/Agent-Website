'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Zap, Calendar, RefreshCw, Sparkles, BarChart3, Users, Settings, Rocket, CheckCircle2, Menu, X, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/animated-counter'
import { ParallaxSection } from '@/components/parallax-section'
import { InteractiveDemo } from '@/components/interactive-demo'

// Lazy load particle effect
const ParticleEffect = dynamic(() => import('@/components/particle-effect').then(mod => ({ default: mod.ParticleEffect })), {
  ssr: false,
})

// Cursor Follower Component
function CursorFollower() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      <motion.div
        className="fixed w-8 h-8 bg-blue-500/20 rounded-full pointer-events-none blur-xl"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      <motion.div
        className="fixed w-2 h-2 bg-blue-400 rounded-full pointer-events-none"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 35 }}
        style={{ opacity: isVisible ? 1 : 0 }}
      />
    </>
  )
}

// Animated Background Gradient
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gray-950" />
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl"
        animate={{
          y: [0, 50, 0],
          x: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl"
        animate={{
          y: [0, -50, 0],
          x: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  // Pricing calculation
  const getPricingTiers = () => {
    const basePrice = { starter: 29, growth: 79, enterprise: 199 }
    return {
      starter: basePrice.starter,
      growth: basePrice.growth,
      enterprise: basePrice.enterprise,
    }
  }

  const prices = getPricingTiers()
  const annualDiscount = 0.2

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <div className="min-h-screen bg-gray-950 overflow-hidden">
      <CursorFollower />
      <AnimatedBackground />
      <ParticleEffect />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Image src="/images/logo.png" alt="AI Social Agent" width={40} height={40} className="rounded-lg" />
              <span className="font-bold text-xl text-white">ContentAI</span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              {['Features', 'How It Works', 'Pricing', 'FAQ'].map((item, idx) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-gray-400 hover:text-white transition text-sm font-medium"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" className="border-gray-700 text-gray-300 hover:text-white">Sign In</Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-blue-600 hover:bg-blue-700">Get Started</Button>
              </motion.div>
            </div>

            <div className="flex md:hidden items-center gap-4">
              <button className="md:hidden text-gray-400" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <motion.div
              className="md:hidden pb-4 space-y-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {['Features', 'How It Works', 'Pricing', 'FAQ'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="block px-4 py-2 text-gray-400 hover:bg-gray-800 rounded">
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
              variants={itemVariants}
            >
              Your AI Social Media Manager That Never Sleeps
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
              variants={itemVariants}
            >
              Create, schedule, and repurpose content automatically across all platforms. Save 10+ hours per week and grow your audience 3x faster.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
              variants={itemVariants}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white group">
                  Start Creating Content Today
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>

            <motion.p className="text-gray-500 text-sm" variants={itemVariants}>
              ✓ No Credit Card Required • ✓ 14-Day Free Trial • ✓ Cancel Anytime
            </motion.p>
          </motion.div>

          {/* Floating 3D Cards with Parallax */}
          <motion.div
            className="mt-20 grid md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: Sparkles, title: 'Content Creation', desc: 'AI-powered copywriting' },
              { icon: Calendar, title: 'Smart Scheduling', desc: 'Optimal timing' },
              { icon: RefreshCw, title: 'Repurposing', desc: 'Multi-format content' },
            ].map((item, idx) => (
              <ParallaxSection key={idx} offset={30 + idx * 10}>
                <motion.div
                  onHoverStart={() => setHoveredCard(idx)}
                  onHoverEnd={() => setHoveredCard(null)}
                  variants={itemVariants}
                >
                  <motion.div
                    className="p-6 rounded-2xl bg-gray-900 border border-gray-800 cursor-pointer"
                    whileHover={{
                      y: -10,
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  >
                    <motion.div
                      animate={hoveredCard === idx ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    >
                      <item.icon className="text-blue-400" size={24} />
                    </motion.div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </motion.div>
                </motion.div>
              </ParallaxSection>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-gray-400">Powerful features designed to save you time</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: Sparkles, title: 'Content Creation', desc: 'Generates engaging posts tailored to your brand voice' },
              { icon: Calendar, title: 'Smart Scheduling', desc: 'Automatically schedules posts at optimal times' },
              { icon: RefreshCw, title: 'Content Repurposing', desc: 'Transforms content into multiple formats' },
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <motion.div
                  className="p-8 rounded-2xl bg-gray-900 border border-gray-800 h-full"
                  whileHover={{
                    y: -8,
                    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  <motion.div
                    className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    whileHover={{ rotate: 12, scale: 1.1 }}
                  >
                    <feature.icon className="text-blue-400" size={28} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              See It In Action
            </h2>
            <p className="text-lg text-gray-400">Interactive walkthrough of our platform</p>
          </motion.div>

          <InteractiveDemo />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              From Idea to Published in 3 Steps
            </h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { num: 1, title: 'Connect Accounts', icon: Zap },
              { num: 2, title: 'Set Preferences', icon: Settings },
              { num: 3, title: 'Let AI Work', icon: Rocket },
            ].map((step, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <motion.div
                  className="text-center"
                  whileHover={{ y: -5 }}
                >
                  <motion.div
                    className="bg-gradient-to-br from-blue-600 to-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {step.num}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400">Link your accounts and let our AI handle the rest</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features
            </h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: Users, title: 'Multi-Platform', desc: 'All platforms' },
              { icon: Sparkles, title: 'AI Copywriting', desc: 'Engaging posts' },
              { icon: BarChart3, title: 'Analytics', desc: 'Track performance' },
              { icon: Settings, title: 'Brand Voice', desc: 'AI learns style' },
              { icon: Calendar, title: 'Content Calendar', desc: 'Manage posts' },
              { icon: Zap, title: 'Hashtag Optimization', desc: 'Trending tags' },
              { icon: RefreshCw, title: 'Repurposing', desc: 'Multi-format' },
              { icon: Rocket, title: 'Competitor Analysis', desc: 'Stay ahead' },
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <motion.div
                  className="p-6 rounded-xl bg-gray-900 border border-gray-800"
                  whileHover={{
                    y: -6,
                    boxShadow: '0 15px 30px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  <motion.div whileHover={{ scale: 1.2, rotate: 12 }}>
                    <feature.icon className="text-blue-400 mb-3" size={24} />
                  </motion.div>
                  <h3 className="font-bold text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section with Animated Counters */}
      <section className="py-32 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Save Time, Grow Faster
            </h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { num: 10, label: 'Hours Saved Per Week', suffix: '+' },
              { num: 3, label: 'More Content Output', suffix: 'x' },
              { num: 45, label: 'Engagement Increase', suffix: '%' },
            ].map((benefit, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <motion.div
                  className="p-8 rounded-2xl bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-gray-800 text-center"
                  whileHover={{
                    y: -8,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  <motion.div
                    className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2"
                    whileInView={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <AnimatedCounter from={0} to={benefit.num} suffix={benefit.suffix} />
                  </motion.div>
                  <p className="text-lg font-semibold text-white">{benefit.label}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Plan
            </h2>
            <p className="text-lg text-gray-400 mb-8">Flexible pricing that scales with your needs</p>

            {/* Billing Toggle */}
            <motion.div
              className="flex justify-center items-center gap-4 mb-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className={`text-sm font-medium ${billingPeriod === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
                Monthly
              </span>
              <motion.button
                onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
                className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-700"
                whileHover={{ scale: 1.05 }}
              >
                <motion.span
                  className="inline-block h-6 w-6 transform rounded-full bg-white transition"
                  animate={{ x: billingPeriod === 'annual' ? 28 : 4 }}
                />
              </motion.button>
              <span className={`text-sm font-medium ${billingPeriod === 'annual' ? 'text-white' : 'text-gray-400'}`}>
                Annual
              </span>
              {billingPeriod === 'annual' && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                  <Badge className="bg-green-900/30 text-green-400 ml-2">Save 20%</Badge>
                </motion.div>
              )}
            </motion.div>
          </motion.div>

          {/* Pricing Cards */}
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { name: 'Starter', price: prices.starter, popular: false },
              { name: 'Growth', price: prices.growth, popular: true },
              { name: 'Enterprise', price: prices.enterprise, popular: false },
            ].map((tier, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <motion.div
                  className={`p-8 rounded-2xl relative h-full ${
                    tier.popular
                      ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0'
                      : 'bg-gray-900 border border-gray-800'
                  }`}
                  whileHover={{
                    boxShadow: tier.popular
                      ? '0 30px 60px rgba(37, 99, 235, 0.3)'
                      : '0 20px 40px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  {tier.popular && (
                    <motion.div
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Badge className="bg-yellow-400 text-yellow-900">Most Popular</Badge>
                    </motion.div>
                  )}

                  <h3 className={`text-2xl font-bold mb-2 ${tier.popular ? 'text-white' : 'text-white'}`}>
                    {tier.name} Agent
                  </h3>
                  <p className={tier.popular ? 'text-blue-100' : 'text-gray-400'}>Perfect for your needs</p>

                  <div className="my-6">
                    <span className={`text-4xl font-bold ${tier.popular ? 'text-white' : 'text-white'}`}>
                      ${billingPeriod === 'monthly' ? tier.price : Math.round(tier.price * 12 * (1 - annualDiscount))}
                    </span>
                    <span className={tier.popular ? 'text-blue-100 ml-2' : 'text-gray-400 ml-2'}>
                      /{billingPeriod === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mb-6">
                    <Button
                      className={`w-full ${
                        tier.popular
                          ? 'bg-white text-blue-600 hover:bg-gray-100'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      Get Started
                    </Button>
                  </motion.div>

                  <div className="space-y-3">
                    {[
                      tier.name === 'Starter' ? '30 posts/month' : tier.name === 'Growth' ? '100 posts/month' : 'Unlimited posts',
                      tier.name === 'Starter' ? '1-2 platforms' : tier.name === 'Growth' ? '3-5 platforms' : 'All platforms',
                      'Advanced analytics',
                      'Priority support',
                    ].map((feature, fidx) => (
                      <motion.div
                        key={fidx}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: fidx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle2 className={`flex-shrink-0 mt-0.5 ${tier.popular ? 'text-blue-200' : 'text-green-400'}`} size={20} />
                        <span className={tier.popular ? 'text-blue-50' : 'text-gray-400'}>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 bg-gray-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {[
                { value: 'setup', q: 'How long does setup take?', a: 'Less than 5 minutes. Connect accounts, define brand voice, and start creating.' },
                { value: 'platforms', q: 'What platforms are supported?', a: 'Instagram, Twitter/X, LinkedIn, Facebook, TikTok, and YouTube.' },
                { value: 'quality', q: 'How good is the AI content?', a: 'Our AI is trained on millions of high-performing posts and learns your brand voice.' },
                { value: 'cancel', q: 'Can I cancel anytime?', a: 'Yes, absolutely. No long-term contracts. Cancel anytime from your account.' },
                { value: 'security', q: 'Is my data secure?', a: 'We use enterprise-grade encryption and comply with GDPR, CCPA, and SOC 2.' },
                { value: 'trial', q: 'Is there a free trial?', a: '14 days free with full access. No credit card required.' },
              ].map((item) => (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <AccordionItem value={item.value} className="border border-gray-700 rounded-lg px-6">
                    <AccordionTrigger className="text-lg font-semibold text-white hover:text-blue-400 transition">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-r from-blue-600 to-purple-600">
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Social Media?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Join thousands of creators and marketers saving time and growing faster.
          </p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Start Your Free Trial
              </Button>
            </motion.div>
            <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Schedule a Demo
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Image src="/images/logo.png" alt="ContentAI" width={32} height={32} className="rounded" />
                <span className="font-bold text-white">ContentAI</span>
              </div>
              <p className="text-sm">Your AI social media manager that never sleeps.</p>
            </motion.div>

            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Security'] },
              { title: 'Company', links: ['About', 'Blog', 'Contact'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service'] },
            ].map((col, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold text-white mb-4">{col.title}</h4>
                <ul className="space-y-2 text-sm">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="hover:text-white transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; 2024 ContentAI. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                  whileHover={{ scale: 1.1 }}
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
