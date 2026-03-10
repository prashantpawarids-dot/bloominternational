'use client'

import { motion } from 'framer-motion'
import { schoolInfo } from '@/data/school'
import { ScrollReveal } from './ScrollReveal'

export function Contact() {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-96 bg-gradient-to-t from-accent-blue/20 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4">
        {/* Main CTA Section */}
        <ScrollReveal>
          <motion.div
            className="p-12 md:p-16 rounded-3xl bg-gradient-to-br from-accent-blue/30 via-accent-purple/20 to-accent-pink/30 border border-border/50 backdrop-blur-sm mb-16"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif text-5xl font-bold mb-4">
                Ready to <span className="italic text-primary">join us?</span>
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Start your journey towards academic excellence and personal growth today.
                Connect with us to learn how Blooming International School can help your child thrive.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Schedule a Tour
                </motion.button>
                <motion.button
                  className="px-8 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Request Information
                </motion.button>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Contact Information */}
        <ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: '📧',
                label: 'Email',
                value: schoolInfo.email,
                href: `mailto:${schoolInfo.email}`,
              },
              {
                icon: '📱',
                label: 'Phone',
                value: schoolInfo.phone,
                href: `tel:${schoolInfo.phone}`,
              },
              {
                icon: '📍',
                label: 'Address',
                value: schoolInfo.address,
                href: '#',
              },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                className="p-6 rounded-xl bg-white/50 border border-border/50 hover:border-primary/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <p className="text-foreground/60 text-sm mb-2 font-medium">{item.label}</p>
                <p className="font-bold text-foreground hover:text-primary transition-colors">
                  {item.value}
                </p>
              </motion.a>
            ))}
          </div>
        </ScrollReveal>

        {/* Admissions Form Section */}
        <ScrollReveal>
          <div className="mt-20 p-12 rounded-3xl bg-gradient-to-br from-muted/80 to-muted/50 border border-border/50">
            <h3 className="font-serif text-3xl font-bold mb-8 text-center">Request Information</h3>
            <form className="max-w-2xl mx-auto space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <motion.input
                  type="text"
                  placeholder="First Name"
                  className="px-4 py-3 rounded-lg bg-white border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                />
                <motion.input
                  type="text"
                  placeholder="Last Name"
                  className="px-4 py-3 rounded-lg bg-white border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <motion.input
                  type="email"
                  placeholder="Email Address"
                  className="px-4 py-3 rounded-lg bg-white border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                />
                <motion.input
                  type="tel"
                  placeholder="Phone Number"
                  className="px-4 py-3 rounded-lg bg-white border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                />
              </div>
              <motion.textarea
                placeholder="Tell us about your child..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              />
              <motion.button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                Send Request
              </motion.button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
