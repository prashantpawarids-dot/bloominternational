'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { motion } from 'framer-motion'

const imminentEvents = [
  {
    title: 'Family dance lessons',
    description:
      'Ask a dance instructor to teach families how to waltz, two-step, salsa, line dance, or do the latest hip-hop moves. Follow up the lessons with a dance-off or your very own Dancing With the Stars contest.',
    date: '23 October',
    time: '7:30 PM',
  },
  {
    title: 'Fitness night',
    description:
      'Invite a fitness coach to teach kids and parents fun exercises they can do at home. Ask the school nurse to take blood pressure readings or measure body mass index, and offer healthy snacks.',
    date: '24 October',
    time: '8:30 PM',
  },
  {
    title: 'Museum night',
    description:
      'Many museums take their family programs on the road for a fee. Typically, the museum brings the materials and leads activities, while families spend the evening doing science experiments or creating art together.',
    date: '25 October',
    time: '11:30 PM',
  },
  {
    title: 'Expert advice',
    description:
      'Ask experts to speak to parents about drug abuse prevention, bullying, Internet safety, or other issues. Specify that the programs are for parents only and arrange on-site baby-sitting.',
    date: '26 October',
    time: '10:30 PM',
  },
]

const news = [
  {
    title: 'Savitribai Phule Jayanti',
    description:
      '“AWAKE, ARISE AND EDUCATE SMASH TRADITIONS - LIBERATE !” - SAVITRIBAI PHULE. Sharing glimpses of Savitribai Phule Jayanti celebration at Blooming International School.',
    date: '02/01/2026',
    time: '9:00 AM',
  },
  {
    title: 'Career Guidance Session on Defence Services',
    description:
      'A Career Guidance Session on Defence Services organised by Blooming International School to inspire and guide our students. Guide: Colonel Nitin Rumale sir.',
    date: '30/12/2025',
    time: '9:30 AM',
  },
]

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 bg-gradient-soft">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-foreground">Events</h1>
              <p className="text-lg text-foreground/70">
                Imminent events, important news, notifications and sports updates from Blooming International School.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Imminent Events */}
      <section id="imminent" className="py-16 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold mb-8 text-center">Imminent Events</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {imminentEvents.map((event, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-white rounded-2xl p-6 shadow-lg border border-border/40 hover-lift"
                  whileHover={{ y: -4 }}
                >
                  <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                  <p className="text-foreground/70 mb-4 text-sm">{event.description}</p>
                  <p className="text-sm font-semibold text-primary">
                    Blooming International School • {event.date} • {event.time}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section id="news" className="py-16 px-4 bg-gradient-mint">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold mb-8 text-center">News</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {news.map((item, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-white rounded-2xl p-6 shadow-lg border border-border/40 hover-lift"
                  whileHover={{ y: -4 }}
                >
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-foreground/70 mb-4 text-sm">{item.description}</p>
                  <p className="text-sm font-semibold text-primary">
                    Blooming International School • {item.date} • {item.time}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notifications */}
      <section id="notifications" className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold mb-6 text-center">Important Notifications &amp; Circulars</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-border/40">
              <div className="grid grid-cols-3 text-xs md:text-sm font-semibold border-b border-border/40 pb-2 mb-2">
                <span>Sr. No</span>
                <span>Circular</span>
                <span>Date</span>
              </div>
              <p className="text-foreground/60 text-sm text-center py-4">Details will be updated here.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sports Highlight (from Events menu) */}
      <section id="sports" className="py-16 px-4 bg-gradient-cream">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold mb-6 text-center">Sports Highlights</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-border/40 space-y-4 text-foreground/80 leading-relaxed">
              <p className="text-lg font-semibold text-center mb-2">
                Every Champion Needs A Grass • A Fit Mind Is A Sharp Mind
              </p>
              <p>
                Outdoor Games: As important it is for a student to pay attention to their studies it is equally
                important for them to pay attention to outdoor sports. A student should be able to build a competitive
                nature and best for them to achieve that is through sports.
              </p>
              <p>
                Skating: Skating is the best way for students to develop coordination skills which are so very important
                for them. It allows students to interact with other students and create strong bonds.
              </p>
              <p>
                Football: The most popular sport in the world is also the perfect game for the whole class to play
                together. It helps students play as a team and enjoy healthy competition.
              </p>
              <p>
                Karate: This is the best outdoor sport that will allow students to attain discipline and fierce
                combativeness, making them head strong and ever ready for any emergency in life.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}

