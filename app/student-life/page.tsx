'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { motion } from 'framer-motion'
import {
  Trophy,
  Music,
  Users,
  Zap,
  FlaskConical,
  Mic,
  Palette,
  Bot,
  BookOpen,
  Leaf,
  Heart,
  Newspaper,
  CircleDot,
  Volleyball,
  Waves,
  PersonStanding,
  Flower2,
  TableProperties,
  Shield,
  Ribbon,
  Castle,
  Crown,
  TreePine,
  Star,
  Theater,
  Medal,
  GraduationCap,
  CalendarDays,
  Dumbbell,
  Stethoscope,
} from 'lucide-react'

export default function StudentLifePage() {
  const activities = [
    {
      id: 1,
      title: 'Science Club',
      category: 'STEM',
      description: 'Exploring scientific concepts through hands-on experiments and research projects.',
      icon: <FlaskConical className="w-8 h-8" />,
    },
    {
      id: 2,
      title: 'Debate Society',
      category: 'Communication',
      description: 'Developing public speaking and critical thinking skills through structured debates.',
      icon: <Mic className="w-8 h-8" />,
    },
    {
      id: 3,
      title: 'Art & Craft Club',
      category: 'Creative',
      description: 'Expressing creativity through painting, sculpture, pottery, and mixed media.',
      icon: <Palette className="w-8 h-8" />,
    },
    {
      id: 4,
      title: 'Music Academy',
      category: 'Performing Arts',
      description: 'Learning classical and contemporary music from accomplished musicians.',
      icon: <Music className="w-8 h-8" />,
    },
    {
      id: 5,
      title: 'Robotics Club',
      category: 'Innovation',
      description: 'Building and programming robots, participating in national competitions.',
      icon: <Bot className="w-8 h-8" />,
    },
    {
      id: 6,
      title: 'Literary Magazine',
      category: 'Publications',
      description: 'Creating school magazine, writing stories, poetry, and journalistic pieces.',
      icon: <Newspaper className="w-8 h-8" />,
    },
    {
      id: 7,
      title: 'Environmental Club',
      category: 'Sustainability',
      description: 'Promoting eco-friendly initiatives and environmental awareness.',
      icon: <Leaf className="w-8 h-8" />,
    },
    {
      id: 8,
      title: 'Community Service',
      category: 'Social',
      description: 'Engaging in social responsibility and community development programs.',
      icon: <Heart className="w-8 h-8" />,
    },
  ]

  const sports = [
    { name: 'Cricket', icon: <CircleDot className="w-8 h-8" /> },
    { name: 'Football', icon: <CircleDot className="w-8 h-8" /> },
    { name: 'Basketball', icon: <CircleDot className="w-8 h-8" /> },
    { name: 'Badminton', icon: <Ribbon className="w-8 h-8" /> },
    { name: 'Tennis', icon: <Ribbon className="w-8 h-8" /> },
    { name: 'Volleyball', icon: <Volleyball className="w-8 h-8" /> },
    { name: 'Swimming', icon: <Waves className="w-8 h-8" /> },
    { name: 'Athletics', icon: <PersonStanding className="w-8 h-8" /> },
    { name: 'Yoga', icon: <Flower2 className="w-8 h-8" /> },
    { name: 'Table Tennis', icon: <TableProperties className="w-8 h-8" /> },
    { name: 'Martial Arts', icon: <Shield className="w-8 h-8" /> },
    { name: 'Gymnastics', icon: <Dumbbell className="w-8 h-8" /> },
  ]

  const houses = [
    {
      name: 'Red House (Vikram)',
      color: 'bg-red-100 border-red-300',
      symbol: <Castle className="w-10 h-10 text-red-500" />,
      description: 'Courage and leadership',
    },
    {
      name: 'Blue House (Ashoka)',
      color: 'bg-blue-100 border-blue-300',
      symbol: <Crown className="w-10 h-10 text-blue-500" />,
      description: 'Wisdom and justice',
    },
    {
      name: 'Green House (Arjun)',
      color: 'bg-green-100 border-green-300',
      symbol: <TreePine className="w-10 h-10 text-green-500" />,
      description: 'Harmony and strength',
    },
    {
      name: 'Yellow House (Ramakrishna)',
      color: 'bg-yellow-100 border-yellow-300',
      symbol: <Star className="w-10 h-10 text-yellow-500" />,
      description: 'Excellence and compassion',
    },
  ]

  const annualEvents = [
    {
      title: 'Annual Day Celebration',
      date: 'March',
      description: 'Grand celebration showcasing student talents through performances, dramas, and cultural programs.',
      icon: <Theater className="w-8 h-8" />,
    },
    {
      title: 'Sports Day',
      date: 'December',
      description: 'Inter-house sports competition celebrating athletic excellence and healthy competition.',
      icon: <Medal className="w-8 h-8" />,
    },
    {
      title: 'Science Exhibition',
      date: 'August',
      description: 'Student-led projects demonstrating innovative scientific thinking and research.',
      icon: <FlaskConical className="w-8 h-8" />,
    },
    {
      title: 'Cultural Fest',
      date: 'November',
      description: 'Celebrating diversity through music, dance, and artistic expressions from various cultures.',
      icon: <Palette className="w-8 h-8" />,
    },
    {
      title: 'Graduation Ceremony',
      date: 'May',
      description: 'Honoring graduating students with awards and recognition of achievements.',
      icon: <GraduationCap className="w-8 h-8" />,
    },
    {
      title: "Founder's Day",
      date: 'September',
      description: 'Commemorating school founding with special assemblies and community engagement.',
      icon: <CalendarDays className="w-8 h-8" />,
    },
  ]

  const supportServices = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Counseling Services',
      description: 'Professional counselors provide emotional support and guidance for overall well-being.',
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Mentorship Program',
      description: 'Senior students and faculty mentors guide younger students for success.',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Career Guidance',
      description: 'Expert counselors help students explore career paths and higher education options.',
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: 'Enrichment Programs',
      description: 'Additional classes, workshops, and seminars to enhance learning and skills.',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Scholarship Opportunities',
      description: 'Merit and need-based scholarships for deserving and talented students.',
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: 'Health & Wellness',
      description: 'Regular health checkups and wellness programs promoting student health.',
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
              <span className="italic">Student</span> Life
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Vibrant community of learners engaged in co-curricular and extracurricular excellence
            </p>
          </motion.div>
        </div>
      </div>

      {/* Co-Curricular Activities */}
      <section id="activities" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Clubs & Activities</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map((activity) => (
              <ScrollReveal key={activity.id}>
                <motion.div
                  className="bg-white rounded-xl p-6 shadow-lg hover-lift"
                  whileHover={{ y: -8 }}
                >
                  <div className="text-primary mb-3">{activity.icon}</div>
                  <h3 className="font-bold text-lg mb-1">{activity.title}</h3>
                  <p className="text-primary text-sm font-semibold mb-3">{activity.category}</p>
                  <p className="text-foreground/70 text-sm">{activity.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Section */}
      <section id="sports" className="py-20 px-4 bg-gradient-cream">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-4 text-center">Sports Excellence</h2>
            <p className="text-center text-foreground/70 mb-12 text-lg">
              Comprehensive sports program developing fitness, teamwork, and competitive spirit
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sports.map((sport, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-white rounded-lg p-6 text-center shadow-md hover-lift"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex justify-center text-primary mb-2">{sport.icon}</div>
                  <p className="font-bold text-sm">{sport.name}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 bg-gradient-lavender rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Sports Infrastructure</h3>
              <p className="text-foreground/70 mb-6">
                Our world-class sports facilities include cricket ground, football field, basketball and volleyball courts,
                swimming pool, gymnasium, tennis courts, and dedicated training areas for each sport.
              </p>
              <p className="text-sm text-foreground/60">
                Professional coaches and state-of-the-art equipment ensure optimal training environment
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* School Houses */}
      <section id="houses" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">School Houses</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {houses.map((house, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className={`rounded-xl p-6 border-2 ${house.color} hover-lift`}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex justify-center mb-3">{house.symbol}</div>
                  <h3 className="font-bold text-lg text-center mb-1">{house.name}</h3>
                  <p className="text-center text-sm text-foreground/70">{house.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">House System</h3>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Our house system creates a sense of belonging and friendly competition among students. Each house competes
                in academics, sports, cultural activities, and community service throughout the year. The house system
                fosters leadership, teamwork, and school spirit.
              </p>
              <p className="text-foreground/70">
                House heads and prefects guide their members, organizing events and competitions that develop confidence
                and responsibility.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Annual Functions & Events */}
      <section id="functions" className="py-20 px-4 bg-gradient-mint">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Annual Events</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {annualEvents.map((event, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-white rounded-xl p-6 shadow-lg hover-lift"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-primary mb-3">{event.icon}</div>
                  <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                  <p className="text-primary text-sm font-semibold mb-3">{event.date}</p>
                  <p className="text-foreground/70">{event.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Support */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Student Support Services</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {supportServices.map((service, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-gradient-soft rounded-xl p-6 hover-lift"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-primary mb-3">{service.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                  <p className="text-foreground/70 text-sm">{service.description}</p>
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