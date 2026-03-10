'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { motion } from 'framer-motion'
import { schoolInfo } from '@/data/school'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 bg-gradient-soft">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-foreground">Contact Us</h1>
              <p className="text-lg text-foreground/70">
                Drop us a message for any query. We are happy to assist you.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-3 gap-8 text-center mb-16">
              <motion.div
                className="p-6 rounded-2xl bg-white shadow-lg border border-border/50"
                whileHover={{ y: -4 }}
              >
                <h3 className="font-semibold mb-2">Email Here</h3>
                <p className="text-sm text-foreground/70 mb-1">{schoolInfo.email}</p>
                {schoolInfo.alternateEmail && (
                  <p className="text-sm text-foreground/70">{schoolInfo.alternateEmail}</p>
                )}
              </motion.div>

              <motion.div
                className="p-6 rounded-2xl bg-white shadow-lg border border-border/50"
                whileHover={{ y: -4 }}
              >
                <h3 className="font-semibold mb-2">Location Here</h3>
                <p className="text-sm text-foreground/70">{schoolInfo.address}</p>
              </motion.div>

              <motion.div
                className="p-6 rounded-2xl bg-white shadow-lg border border-border/50"
                whileHover={{ y: -4 }}
              >
                <h3 className="font-semibold mb-2">Call Here</h3>
                <p className="text-sm text-foreground/70">{schoolInfo.phone}</p>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal>
            <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg border border-border/50 p-10">
              <h2 className="text-3xl font-serif font-bold mb-6 text-center">Drop us Message for any Query</h2>
              <form className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Your Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Your Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Your Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter your phone"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Your Subject</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter subject"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Your Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Write your message here"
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
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}

