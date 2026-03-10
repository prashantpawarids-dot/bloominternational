'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  BookOpen,
  Award,
  Users,
  Lightbulb,
  Palette,
  Library,
  FlaskConical,
  Trophy,
  Star,
  Rocket,
} from 'lucide-react'

export default function AcademicsPage() {
  const programs = [
    {
      id: 1,
      title: 'Pre-Primary (Play Group to KG)',
      href: '/academics/pre-primary',
      description: 'Foundation years focusing on play-based learning, language development, and early numeracy skills.',
      grades: 'Ages 2.5 - 6',
      color: 'accent-purple',
      icon: <Palette className="w-8 h-8" />,
    },
    {
      id: 2,
      title: 'Primary School (Grades 1-5)',
      href: '/academics/primary',
      description: 'Comprehensive curriculum building strong foundations in core subjects with integrated learning approaches.',
      grades: 'Grades 1 - 5',
      color: 'accent-blue',
      icon: <Library className="w-8 h-8" />,
    },
    {
      id: 3,
      title: 'Middle School (Grades 6-8)',
      href: '/academics/middle-school',
      description: 'CBSE curriculum with emphasis on STEM, languages, and life skills. Introduction to specialization.',
      grades: 'Grades 6 - 8',
      color: 'accent-green',
      icon: <FlaskConical className="w-8 h-8" />,
    },
    {
      id: 4,
      title: 'Secondary School (Grades 9-10)',
      href: '/academics/secondary',
      description: 'Board curriculum preparing students for Board examinations with focus on conceptual understanding.',
      grades: 'Grades 9 - 10',
      color: 'accent-yellow',
      icon: <Trophy className="w-8 h-8" />,
    },
    {
      id: 5,
      title: 'Senior Secondary (Grades 11-12)',
      href: '/academics/secondary',
      description: 'Specialized streams (Science, Commerce, Humanities) with advanced curriculum and university preparation.',
      grades: 'Grades 11 - 12',
      color: 'accent-orange',
      icon: <Star className="w-8 h-8" />,
    },
    {
      id: 6,
      title: 'Advanced Courses',
      href: '/academics/secondary',
      description: 'Additional certification programs, competitive exam preparation, and skill development courses.',
      grades: 'Grade 8 onwards',
      color: 'accent-cyan',
      icon: <Rocket className="w-8 h-8" />,
    },
  ]

  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Small Class Sizes',
      description: 'Personalized attention and mentorship for every student',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Innovative Teaching',
      description: 'Experiential and inquiry-based learning methodologies',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Diverse Curriculum',
      description: 'Balanced academics with arts, sports, and co-curricular activities',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Assessment Focus',
      description: 'Continuous evaluation and constructive feedback system',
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
              <span className="italic">Academic</span> Excellence
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive programs designed to nurture every learner from early childhood through senior secondary
            </p>
          </motion.div>
        </div>
      </div>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-4">Our Educational Programs</h2>
              <p className="text-lg text-foreground/70">
                Carefully designed to support growth at every stage of development
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <ScrollReveal key={program.id}>
                <Link href={program.href}>
                  <motion.div
                    className={`bg-${program.color} rounded-2xl p-8 cursor-pointer h-full hover-lift backdrop-blur`}
                    whileHover={{ y: -8 }}
                  >
                    <div className="text-primary mb-4">{program.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                    <p className="text-sm text-primary font-semibold mb-3">{program.grades}</p>
                    <p className="text-foreground/70 mb-4">{program.description}</p>
                    <span className="text-primary font-semibold text-sm">Learn more →</span>
                  </motion.div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Primary School */}
      <section id="pre-primary" className="py-20 px-4 bg-gradient-cream">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold mb-6 text-center">Pre-Primary School</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-4 text-foreground/80 leading-relaxed">
              <p>
                Blooming International School focuses on emphasising motor skills for the pre-school which helps them in
                having overall development. Motor development is a process that is carried out in a child from birth up
                to approximately six or seven years of age, being the most favourable stage when stimulating each one of
                the capacities that comprise their fundamental components.
              </p>
              <p>
                In the acquisition of equilibrium and subsequently of coordination, the synthesis of all these elements
                is made evident. These capacities in their entirety allow children to awaken awareness within themselves,
                of space, and of the people and objects that surround them.
              </p>
              <p className="font-semibold mt-4">Basic Essential Facilities Provided By A Pre School:</p>
              <ul className="list-disc pl-6 space-y-1 text-sm md:text-base">
                <li>A neat and hygienic environment</li>
                <li>Trained soft speaking teachers</li>
                <li>Semi-skilled helpers</li>
                <li>Colourful classrooms</li>
                <li>Plenty of toys, bicycles and block building games</li>
                <li>A rest corner in the classroom</li>
                <li>Drawing black or green boards</li>
                <li>Sand pits and playground</li>
                <li>Flash cards to identify letters, animals, vegetables and colours</li>
                <li>Good and safe transport facility</li>
                <li>Good and clean toilets and filtered drinking water</li>
                <li>Restricted working hours (not more than 5 days a week and 3–4 hours a day)</li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Primary School */}
      <section id="primary" className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold mb-6 text-center">Primary School</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-4 text-foreground/80 leading-relaxed">
              <p>
                <span className="font-semibold">The Primary School Program (Classes I–VII)</span> – Blooming has a rich
                heritage of supporting schools through high-quality resources for English, Marathi, Hindi, Mathematics,
                Science, Social Studies, Computer Science, General Knowledge and Art &amp; Craft.
              </p>
              <p>
                Our exciting and flexible programmes cover the current curriculum requirements and offer an enhanced
                learning experience for all pupils.
              </p>
              <p className="font-semibold mt-4">English</p>
              <p className="text-sm md:text-base">
                The English curriculum for Primary School is focused around six key areas: Writing and Representing;
                Reading and Viewing; Listening and Viewing; Speaking and Representing; Grammar; Vocabulary.
              </p>
              <p className="font-semibold mt-4">Marathi &amp; Hindi</p>
              <p className="text-sm md:text-base">
                भाषा अभ्यासक्रम लेखन, वाचन, पाहणे, ऐकणे, बोलणे, व्याकरण आणि शब्दसंग्रह या सहा प्रमुख क्षेत्रांवर
                केंद्रित आहे, जे सर्व मुलांच्या सर्वांगीण भाषिक विकासासाठी आवश्यक आहेत.
              </p>
              <p className="font-semibold mt-4">Mathematics</p>
              <p className="text-sm md:text-base">
                Skills developed through Mathematics include time management, problem solving, critical thinking,
                analytical thinking, quantitative reasoning and logical reasoning.
              </p>
              <p className="font-semibold mt-4">Science &amp; SST</p>
              <p className="text-sm md:text-base">
                The aim of the Science and Social Studies curriculum is to help children develop basic scientific ideas
                and understand the physical, biological and social aspects of the world.
              </p>
              <p className="font-semibold mt-4">Computer Science, G.K &amp; Art &amp; Craft</p>
              <p className="text-sm md:text-base">
                Students interact with different sources of data and information, develop general awareness and express
                creativity through 2D and 3D media, art making and appreciation.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4 bg-gradient-mint">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Teaching Excellence</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-white rounded-xl p-6 shadow-lg hover-lift"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment & Examinations */}
      <section id="assessment" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold mb-6">Assessment & Examinations</h2>
                <p className="text-lg text-foreground/70 mb-4 leading-relaxed">
                  We believe in holistic assessment that goes beyond traditional examinations. Our multi-faceted evaluation system includes:
                </p>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Continuous Internal Assessment (CIA) throughout the year</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>CBSE Board Examinations (Classes X & XII)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Periodic tests and formative assessments</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Project-based and portfolio assessments</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Skill-based and co-curricular evaluations</span>
                  </li>
                </ul>
              </div>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1532094042326-a1a37dd4ee7f?w=600&h=400&fit=crop"
                  alt="Assessment and Learning"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Academic Calendar */}
      <section id="calendar" className="py-20 px-4 bg-gradient-cream">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Academic Calendar</h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg">April - June</h3>
                  <p className="text-foreground/70">First Term - Summer Session</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg">July - September</h3>
                  <p className="text-foreground/70">Second Term - Monsoon Break & Resumption</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg">October - December</h3>
                  <p className="text-foreground/70">Third Term - Festival Season & Year-end</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg">January - March</h3>
                  <p className="text-foreground/70">Fourth Term - Board Exams & Final Assessment</p>
                </div>
              </div>
              <p className="mt-8 text-sm text-foreground/60 text-center">
                Detailed academic calendar available upon request
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}