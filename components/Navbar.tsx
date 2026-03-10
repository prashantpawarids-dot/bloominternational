'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { schoolInfo, navigation } from '@/data/school'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg border-b border-border'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <motion.div
  className="flex items-center"
  whileHover={{ scale: 1.05 }}
>
  <img
    src="https://bloominginternationalschool.com/frontend/bootstrap/logo.png"
    alt="Blooming International School"
    className="h-12 w-auto"
  />
</motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <div key={item.label} className="relative group">
                <motion.div
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted transition-all group"
                  onClick={() => {
                    if (item.subMenu) {
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                  }}
                >
                  <Link href={item.href}>{item.label}</Link>
                  {item.subMenu && <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />}
                </motion.div>

                {/* Dropdown Menu */}
                {item.subMenu && (
                  <motion.div
                    className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg overflow-hidden"
                    initial={{ opacity: 0, y: -10 }}
                    animate={openDropdown === item.label ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    style={{ pointerEvents: openDropdown === item.label ? 'auto' : 'none' }}
                  >
                    {item.subMenu.map((subItem, index) => (
                      <motion.a
                        key={subItem.label}
                        href={subItem.href}
                        className="block px-4 py-2.5 text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors border-b border-border last:border-0"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {subItem.label}
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <motion.button
              className="hidden md:block px-2 py-0 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Enroll Now
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden overflow-hidden"
          animate={{ height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="py-4 space-y-2 border-t border-border">
            {navigation.map((item, index) => (
              <div key={item.label}>
                <motion.div
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg hover:bg-muted transition-colors text-sm font-medium cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    if (item.subMenu) {
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    } else {
                      setIsOpen(false)
                    }
                  }}
                >
                  <Link href={item.href} onClick={() => !item.subMenu && setIsOpen(false)}>
                    {item.label}
                  </Link>
                  {item.subMenu && (
                    <ChevronDown 
                      size={16} 
                      className={`transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`}
                    />
                  )}
                </motion.div>

                {/* Mobile Submenu */}
                {item.subMenu && (
                  <motion.div
                    className="overflow-hidden"
                    animate={{ height: openDropdown === item.label ? 'auto' : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="pl-4 space-y-1">
                      {item.subMenu.map((subItem) => (
                        <motion.a
                          key={subItem.label}
                          href={subItem.href}
                          className="block px-4 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
                          onClick={() => {
                            setIsOpen(false)
                            setOpenDropdown(null)
                          }}
                        >
                          {subItem.label}
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
            <motion.button
              className="w-full mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              Enroll Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  )
}
