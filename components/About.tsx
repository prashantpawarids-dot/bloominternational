'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { schoolInfo } from '@/data/school'
import { ScrollReveal } from './ScrollReveal'
import { containerVariants, itemVariants, hoverLiftVariants } from '@/lib/animations'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  GraduationCap,
  Sprout,
  HandshakeIcon,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'

const values = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    description: 'Rigorous curriculum designed to challenge and inspire learners at every level.',
    color: 'text-violet-500',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
  },
  {
    icon: Sprout,
    title: 'Holistic Development',
    description: 'Nurturing character, creativity, and critical thinking alongside academic growth.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  {
    icon: HandshakeIcon,
    title: 'Community Focus',
    description: 'Building a supportive community where every student feels valued and heard.',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
  },
  {
    icon: Rocket,
    title: 'Innovation First',
    description: 'Embracing modern teaching methods and technology to prepare students for the future.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
]

const highlights = [
  'CBSE Affiliated Curriculum',
  'Co-Educational Environment',
  'Value-Based Learning',
  'Robotics & Computers',
]

export function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">

      {/* Parallax background blobs - reusing existing accent colors */}
      <motion.div
        style={{ y: bgY }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-pink/10 rounded-full blur-3xl -z-10 pointer-events-none"
      />
      <motion.div
        style={{ y: bgY }}
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-blue/10 rounded-full blur-3xl -z-10 pointer-events-none"
      />

      <div className="container mx-auto px-4">

        {/* ── Header ── */}
        <ScrollReveal>
          <div className="text-center mb-16 space-y-4">
            {/* Animated badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <Badge variant="outline" className="px-4 py-1.5 text-sm font-semibold gap-2 rounded-full border-primary/30">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                About Our School
              </Badge>
            </motion.div>

            {/* Heading with staggered word animation */}
            <motion.h2
              className="font-serif text-5xl font-bold"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } },
              }}
            >
              {['Where', 'innovation', 'meets', 'education'].map((word, i) => (
                <motion.span
                  key={i}
                  className={`inline-block mr-3 ${i === 1 || i === 3 ? 'italic text-primary' : ''}`}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            <motion.p
              className="text-lg text-foreground/70 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Founded in {schoolInfo.founded}, {schoolInfo.name} has been pioneering educational excellence
              by combining traditional values with innovative approaches.
            </motion.p>
          </div>
        </ScrollReveal>

        {/* ── About Grid ── */}
        <div className="grid md:grid-cols-2 gap-14 items-center mb-24">

          {/* Left – Text */}
          <ScrollReveal variant="slideRight">
            <div className="space-y-6">
              <p className="text-lg text-foreground/80 leading-relaxed">
                {schoolInfo.description}
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Our dedicated team of educators and staff are committed to creating an environment where
                every student can thrive academically, socially, and emotionally. We believe education
                is not just about knowledge transfer—it's about empowering students to become thoughtful,
                compassionate leaders of tomorrow.
              </p>

              {/* Highlight checklist */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {highlights.map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-2 text-sm font-medium text-foreground/80"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {item}
                  </motion.div>
                ))}
              </div>

              <Separator className="my-2" />

              {/* CTA button using shadcn Button */}
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 gap-2 group"
              >
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Our Story
                  <motion.span
                    className="inline-block"
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.span>
                </motion.button>
              </Button>
            </div>
          </ScrollReveal>

          {/* Right – Decorative card */}
          <ScrollReveal variant="slideLeft">
            <motion.div
              className="relative h-[420px]"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.35 }}
            >
              {/* Main image card */}
              <Card className="absolute inset-0 overflow-hidden border-border shadow-2xl">
                <CardContent className="p-0 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue to-accent-purple" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="text-8xl opacity-40 select-none"
                    >
                      {/* {schoolInfo.logo} */}
                    </motion.div>
                  </div>
                </CardContent>
              </Card>

              {/* Floating stat pill – top right */}
              <motion.div
                className="absolute -top-4 -right-4 z-10"
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 260 }}
                viewport={{ once: true }}
                animate={{ y: [0, -6, 0] }}
              >
                <Card className="shadow-xl border-border/60 bg-background">
                  <CardContent className="px-4 py-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-foreground/60 leading-none">Students</p>
                      <p className="text-lg font-bold leading-tight">500+</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Floating stat pill – bottom left */}
              <motion.div
                className="absolute -bottom-4 -left-4 z-10"
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, type: 'spring', stiffness: 260 }}
                viewport={{ once: true }}
                animate={{ y: [0, 6, 0] }}
              >
                <Card className="shadow-xl border-border/60 bg-background">
                  <CardContent className="px-4 py-3 flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-foreground/60 leading-none">Experience</p>
                      <p className="text-lg font-bold leading-tight">15+ Yrs</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </ScrollReveal>
        </div>

        {/* ── Values Grid ── */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl font-bold">Our Core Values</h3>
            <p className="text-foreground/60 mt-2">The principles that guide everything we do</p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={hoverLiftVariants.hover}
                >
                  <Card className={`h-full border ${value.border} hover:shadow-lg transition-shadow duration-300`}>
                    <CardContent className="p-6 space-y-4">
                      {/* Icon bubble */}
                      <motion.div
                        className={`w-12 h-12 rounded-xl ${value.bg} ${value.border} border flex items-center justify-center`}
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                      >
                        <Icon className={`w-6 h-6 ${value.color}`} />
                      </motion.div>

                      <h4 className="font-serif font-bold text-lg">{value.title}</h4>
                      <p className="text-sm text-foreground/70 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </ScrollReveal>

      </div>
    </section>
  )
}