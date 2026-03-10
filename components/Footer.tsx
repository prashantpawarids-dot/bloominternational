'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react'
import { schoolInfo, navigation } from '@/data/school'
import { containerVariants, itemVariants } from '@/lib/animations'

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
]

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-muted/50 to-muted border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              {/* <span className="text-3xl">{schoolInfo.logo}</span> */}
              <h3 className="font-serif font-bold text-lg text-primary">
                {schoolInfo.name}
              </h3>
            </div>
            <p className="text-sm text-foreground/70 mb-6">
              {schoolInfo.tagline}
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="p-2 rounded-full hover:bg-primary/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  title={label}
                >
                  <Icon size={20} className="text-primary" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-serif font-bold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {navigation.slice(0, 4).map((item) => (
                <li key={item.label}>
                  <motion.a
                    href={item.href}
                    className="text-sm text-foreground/70 hover:text-primary transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Programs */}
          <motion.div variants={itemVariants}>
            <h4 className="font-serif font-bold text-foreground mb-6">Programs</h4>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li>
                <motion.a href="#" className="hover:text-primary transition-colors" whileHover={{ x: 4 }}>
                  Primary School
                </motion.a>
              </li>
              <li>
                <motion.a href="#" className="hover:text-primary transition-colors" whileHover={{ x: 4 }}>
                  Secondary School
                </motion.a>
              </li>
              <li>
                <motion.a href="#" className="hover:text-primary transition-colors" whileHover={{ x: 4 }}>
                  Advanced Programs
                </motion.a>
              </li>
              <li>
                <motion.a href="#" className="hover:text-primary transition-colors" whileHover={{ x: 4 }}>
                  Special Programs
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="font-serif font-bold text-foreground mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-foreground/70">
              <li className="flex gap-3">
                <Mail size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <span>{schoolInfo.email}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <span>{schoolInfo.phone}</span>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <span>{schoolInfo.address}</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p>&copy; {new Date().getFullYear()} {"SunRayz Tech"}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
