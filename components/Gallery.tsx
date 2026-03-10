'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { galleryImages } from '@/data/school'
import { ScrollReveal } from './ScrollReveal'
import { containerVariants, itemVariants, hoverScaleVariants } from '@/lib/animations'

export function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-transparent to-muted/50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl font-bold mb-4">
              Campus Life in <span className="italic text-primary">Action</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Explore the vibrant community and dynamic learning environment
              that makes Blooming International School special.
            </p>
          </div>
        </ScrollReveal>

        {/* Gallery Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative h-72 rounded-2xl overflow-hidden group border border-border/50 cursor-pointer"
              variants={itemVariants}
              whileHover={hoverScaleVariants.hover}
            >
              <Image
                src={image.image}
                alt={image.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-serif font-bold text-xl mb-2">{image.title}</h3>
                <p className="text-white/80 text-sm">{image.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <ScrollReveal>
          <div className="text-center">
            <motion.button
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Full Gallery
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
