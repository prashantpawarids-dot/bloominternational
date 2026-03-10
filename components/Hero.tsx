'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { schoolInfo, stats } from '@/data/school'
import { fadeInVariants, wordContainerVariants, wordVariants } from '@/lib/animations'

export function Hero() {
  const words = ['Building', 'bold', 'minds', 'with']

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated heading with word-by-word animation */}
          <motion.h1
            className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight"
            variants={wordContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={wordVariants} className="inline mr-3">
              Building
            </motion.span>
            <motion.span variants={wordVariants} className="inline mr-3 text-primary">
              bold
            </motion.span>
            <motion.span variants={wordVariants} className="inline mr-3">
              minds
            </motion.span>
            <motion.span variants={wordVariants} className="inline mr-3">
              with
            </motion.span>
            <br />
            <motion.span variants={wordVariants} className="inline italic text-primary/80">
              thoughtful design
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto"
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
          >
            At {schoolInfo.name}, we help young minds unlock their potential through innovative education,
            blending creativity with excellence to create transformative learning experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.button
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Journey
            </motion.button>
            <motion.button
              className="px-8 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 p-8 rounded-2xl bg-white/40 backdrop-blur-sm border border-white/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileInView={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                  {stat.suffix}
                </div>
                <p className="text-sm text-foreground/70 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-foreground/60 font-medium">Scroll to explore</span>
            <ChevronDown size={24} className="text-primary" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
