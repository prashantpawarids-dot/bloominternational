'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { schoolInfo, staff } from '@/data/school'
import { motion } from 'framer-motion'
import { Award, Users, BookOpen, Lightbulb } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description: 'Committed to highest standards in academics and character development.',
      color: 'accent-purple',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Inclusive Community',
      description: 'Creating a welcoming environment for students from diverse backgrounds.',
      color: 'accent-blue',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Holistic Learning',
      description: 'Nurturing intellectual, physical, emotional, and social development.',
      color: 'accent-green',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Innovation',
      description: 'Fostering critical thinking and creative problem-solving skills.',
      color: 'accent-yellow',
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <div className="pt-32 pb-20 px-4 bg-gradient-soft">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-foreground">
              About <span className="italic text-primary">Us</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Discover the mission, values, and story behind {schoolInfo.name}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Overview Section */}
      <section id="overview" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold mb-6">
                  Welcome to {schoolInfo.name}
                </h2>
                <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                  {schoolInfo.description}
                </p>
                <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                  Blooming International School is a place where a strong foundation is laid that supports later
                  learning, and where children develop the desire to learn more. Our school has a broad-based and
                  realistic curriculum with subject matter chosen for higher education, jobs, family and community
                  membership and personal enrichment.
                </p>
              </div>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/30 to-accent-blue/30"></div>
                <img
                  src="https://images.unsplash.com/photo-1427504494785-cdaeb2d87e8e?w=600&h=400&fit=crop"
                  alt="School Campus"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Blooming International School – auto scroll cards */}
      <section id="why-blooming" className="py-20 px-4 bg-gradient-mint">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8">
              <h2 className="text-4xl font-serif font-bold mb-4">Why Blooming International School</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                A better future starts here with the best schooling facilities.
              </p>
            </div>
          </ScrollReveal>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-4"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              {[
                'Sports Special Curriculum',
                'Well Furnished Classrooms',
                'Digital Classroom',
                'Spacious Play Area',
                'Transport Facility',
                'Safety & Security',
                'Medical Health Checkups',
                'Computer Lab & Library',
                'Specialized Teaching Aids',
              ]
                .concat([
                  'Sports Special Curriculum',
                  'Well Furnished Classrooms',
                  'Digital Classroom',
                  'Spacious Play Area',
                ])
                .map((item, index) => (
                  <motion.div
                    key={index}
                    className="min-w-[220px] bg-white rounded-2xl shadow-md px-5 py-4 text-center text-sm font-semibold text-foreground/80 border border-border/40"
                    whileHover={{ scale: 1.03 }}
                  >
                    {item}
                  </motion.div>
                ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section id="principal" className="py-20 px-4 bg-gradient-lavender">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-3xl font-serif font-bold mb-4">Principal's Message</h2>
                <p className="text-4xl font-serif italic text-primary mb-6">"{schoolInfo.principalMessage}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                      alt={schoolInfo.principal}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-lg">{schoolInfo.principal}</p>
                    <p className="text-foreground/60">Principal & Chief Administrator</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <motion.div
                className="bg-gradient-soft rounded-2xl p-8 h-full"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-serif font-bold mb-2">Nourish • Bloom • Achieve</h3>
                <p className="text-foreground/70 leading-relaxed text-lg mb-4">
                  Blooming International School imparts a global perspective and orientation to students and aims to
                  equip them with the knowledge that will make each student a global all-rounder citizen.
                </p>
                <p className="text-foreground/70 leading-relaxed text-lg">
                  Our school helps students to reach their potential by promoting creative and innovative thinking. We
                  nurture, we help them bloom, and we guide them to achieve.
                </p>
              </motion.div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="space-y-4">
                <motion.div
                  className="h-40 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-r from-accent-blue/40 to-accent-purple/40"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                />
                <motion.div
                  className="h-40 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-r from-accent-pink/40 to-accent-yellow/40"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="infrastructure" className="py-20 px-4 bg-gradient-mint">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-4">Our Core Values</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                These principles guide every decision we make and every interaction we have
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className={`rounded-xl p-6 bg-${value.color} backdrop-blur hover-lift cursor-pointer h-full`}
                  whileHover={{ y: -5 }}
                >
                  <div className="text-4xl mb-4 text-primary">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Highlights */}
      <section id="faculty" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Leadership Team</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staff.map((member, index) => (
              <ScrollReveal key={member.id}>
                <motion.div
                  className="text-center hover-lift"
                  whileHover={{ y: -10 }}
                >
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden shadow-lg border-4 border-primary/20">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-foreground/60 text-sm">{member.bio}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="py-20 px-4 bg-gradient-soft">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-4">Key Achievements</h2>
              <p className="text-lg text-foreground/70">Recognition of our commitment to excellence</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'CBSE Affiliation', desc: 'Recognized by Central Board of Secondary Education' },
              { title: '98% University Placement', desc: 'Students admitted to top universities worldwide' },
              { title: 'Sports Excellence', desc: 'Multiple inter-school championships and awards' },
              { title: 'Cultural Recognition', desc: 'Award-winning performances in national competitions' },
              { title: 'Green Campus Certification', desc: 'Eco-friendly initiatives and sustainable practices' },
              { title: 'Digital Learning Pioneer', desc: 'Advanced technology integration in classrooms' },
            ].map((achievement, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-white rounded-xl p-6 shadow-lg hover-lift"
                  whileHover={{ y: -5 }}
                >
                  <h3 className="font-bold text-lg mb-2 text-primary">{achievement.title}</h3>
                  <p className="text-foreground/70">{achievement.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
