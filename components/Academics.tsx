// 'use client'

// import { motion } from 'framer-motion'
// import { programs } from '@/data/school'
// import { ScrollReveal } from './ScrollReveal'
// import { containerVariants, itemVariants, hoverLiftVariants } from '@/lib/animations'

// const accentColors = {
//   'accent-purple': 'bg-[#E9D5FF] hover:bg-[#DDD6FE]',
//   'accent-blue': 'bg-[#DBEAFE] hover:bg-[#BFDBFE]',
//   'accent-yellow': 'bg-[#FEFCE8] hover:bg-[#FFFACD]',
//   'accent-green': 'bg-[#DCFCE7] hover:bg-[#BBFFCA]',
// }

// export function Academics() {
//   return (
//     <section id="academics" className="py-20 bg-gradient-to-b from-muted/50 to-transparent relative overflow-hidden">
//       {/* Background elements */}
//       <div className="absolute top-0 left-0 w-96 h-96 bg-accent-green/10 rounded-full blur-3xl -z-10" />
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-yellow/10 rounded-full blur-3xl -z-10" />

//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <ScrollReveal>
//           <div className="text-center mb-16">
//             <h2 className="font-serif text-5xl font-bold mb-4">
//               Academic <span className="italic text-primary">Programs</span>
//             </h2>
//             <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
//               Comprehensive educational pathways designed to develop critical thinking,
//               creativity, and excellence in every student.
//             </p>
//           </div>
//         </ScrollReveal>

//         {/* Programs Grid */}
//         <motion.div
//           className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//         >
//           {programs.map((program, index) => (
//             <motion.div
//               key={program.id}
//               className={`p-8 rounded-2xl border border-border/50 transition-all duration-300 ${
//                 accentColors[program.color as keyof typeof accentColors]
//               }`}
//               variants={itemVariants}
//               whileHover={hoverLiftVariants.hover}
//             >
//               <div className="text-5xl mb-4">{program.icon}</div>
//               <h3 className="font-serif text-xl font-bold mb-3">{program.title}</h3>
//               <p className="text-sm text-foreground/70 leading-relaxed">{program.description}</p>
//               <motion.button
//                 className="mt-6 text-primary font-bold text-sm hover:text-primary/80 transition-colors inline-flex items-center gap-2"
//                 whileHover={{ x: 4 }}
//               >
//                 Learn More →
//               </motion.button>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Featured Highlights */}
//         <ScrollReveal>
//           <div className="p-8 md:p-12 rounded-2xl border border-border/50 bg-white/50 backdrop-blur-sm">
//             <h3 className="font-serif text-3xl font-bold mb-8 text-center">Why Choose Our Programs?</h3>
//             <div className="grid md:grid-cols-3 gap-8">
//               {[
//                 {
//                   title: 'Expert Faculty',
//                   description: 'Experienced educators passionate about student growth and innovation in teaching.',
//                 },
//                 {
//                   title: 'Modern Facilities',
//                   description: 'State-of-the-art laboratories, studios, and learning spaces equipped with latest technology.',
//                 },
//                 {
//                   title: 'Global Perspective',
//                   description: 'International curriculum and exchange programs preparing students for a global world.',
//                 },
//               ].map((item, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: index * 0.1 }}
//                   className="text-center"
//                 >
//                   <h4 className="font-bold text-lg mb-3">{item.title}</h4>
//                   <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </ScrollReveal>
//       </div>
//     </section>
//   )
// }


//new code

'use client'

import { motion } from 'framer-motion'
import { programs } from '@/data/school'
import { ScrollReveal } from './ScrollReveal'
import { containerVariants, itemVariants, hoverLiftVariants } from '@/lib/animations'

const accentColors = {
  'accent-purple': 'bg-[#E9D5FF] hover:bg-[#DDD6FE]',
  'accent-blue': 'bg-[#DBEAFE] hover:bg-[#BFDBFE]',
  'accent-yellow': 'bg-[#FEFCE8] hover:bg-[#FFFACD]',
  'accent-green': 'bg-[#DCFCE7] hover:bg-[#BBFFCA]',
}

export function Academics() {
  return (
    <section id="academics" className="py-20 bg-gradient-to-b from-muted/50 to-transparent relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-green/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-yellow/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl font-bold mb-4">
              Academic <span className="italic text-primary">Programs</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive educational pathways designed to develop critical thinking,
              creativity, and excellence in every student.
            </p>
          </div>
        </ScrollReveal>

        {/* Programs Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <motion.div
                key={program.id}
                className={`p-8 rounded-2xl border border-border/50 transition-all duration-300 ${
                  accentColors[program.color as keyof typeof accentColors]
                }`}
                variants={itemVariants}
                whileHover={hoverLiftVariants.hover}
              >
                <div className="mb-4">
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{program.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{program.description}</p>
                <motion.button
                  className="mt-6 text-primary font-bold text-sm hover:text-primary/80 transition-colors inline-flex items-center gap-2"
                  whileHover={{ x: 4 }}
                >
                  Learn More →
                </motion.button>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Featured Highlights */}
        <ScrollReveal>
          <div className="p-8 md:p-12 rounded-2xl border border-border/50 bg-white/50 backdrop-blur-sm">
            <h3 className="font-serif text-3xl font-bold mb-8 text-center">Why Choose Our Programs?</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Expert Faculty',
                  description: 'Experienced educators passionate about student growth and innovation in teaching.',
                },
                {
                  title: 'Modern Facilities',
                  description: 'State-of-the-art laboratories, studios, and learning spaces equipped with latest technology.',
                },
                {
                  title: 'Global Perspective',
                  description: 'International curriculum and exchange programs preparing students for a global world.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <h4 className="font-bold text-lg mb-3">{item.title}</h4>
                  <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
