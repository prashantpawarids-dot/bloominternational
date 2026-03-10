'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { staff } from '@/data/school'
import { ScrollReveal } from './ScrollReveal'
import { containerVariants, itemVariants, hoverScaleVariants } from '@/lib/animations'

const colors = [
  'bg-[#E9D5FF]',
  'bg-[#DBEAFE]',
  'bg-[#FEFCE8]',
  'bg-[#DCFCE7]',
]

export function Team() {
  return (
    <section id="team" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-accent-purple/15 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl font-bold mb-4">
              Meet the creative minds behind <span className="italic text-primary">our success</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Our dedicated team of educators and leaders are committed to fostering
              an environment of excellence, innovation, and growth.
            </p>
          </div>
        </ScrollReveal>

        {/* Team Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {staff.map((member, index) => (
            <motion.div
              key={member.id}
              className="group"
              variants={itemVariants}
            >
              <motion.div
                className={`relative h-64 rounded-2xl overflow-hidden mb-4 cursor-pointer ${colors[index % colors.length]} border border-border/50`}
                whileHover={hoverScaleVariants.hover}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2 }}
              >
                <h3 className="font-serif font-bold text-lg">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
                <p className="text-foreground/70 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
