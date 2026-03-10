'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { motion } from 'framer-motion'

export default function CareerPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-soft">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-foreground">
                  Build Your <span className="italic text-primary">Career</span> Here
                </h1>
                <p className="text-lg text-foreground/70 mb-6">
                  Join Blooming International School and be a part of a nurturing, progressive and student–centric
                  learning community. We are always looking for passionate educators and professionals who wish to make
                  a difference.
                </p>
              </div>
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/40 to-accent-purple/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1], rotate: [0, 3, -3, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-center px-6"
                  >
                    <p className="text-2xl md:text-3xl font-serif font-semibold text-white">
                      A Better Future Starts Here..
                    </p>
                    <p className="mt-4 text-white/90">
                      Grow with a school that values integrity, innovation and lifelong learning.
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Career Form */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <ScrollReveal>
            <div className="mb-8 text-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Career Form</h2>
              <p className="text-foreground/70">
                Share your details and we will connect with you when a suitable opportunity arises.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <motion.form
              className="bg-white rounded-2xl shadow-lg border border-border p-8 space-y-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Name*</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Email*</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Education*</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Highest qualification"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Experience*</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Years / brief experience"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Address*</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Current address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Phone*</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Contact number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Upload Resume</label>
                <input
                  type="file"
                  className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Write something here (Optional)</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Share anything else you would like us to know"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </motion.form>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}

