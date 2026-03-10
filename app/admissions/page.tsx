'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { schoolInfo } from '@/data/school'
import { motion } from 'framer-motion'
import { CheckCircle, Clock, FileText, Users } from 'lucide-react'
import { useState } from 'react'

export default function AdmissionsPage() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    grade: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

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
              Join <span className="italic">{schoolInfo.name}</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Begin your journey towards academic excellence and holistic development
            </p>
          </motion.div>
        </div>
      </div>

      {/* Admission Process */}
      <section id="process" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Admission Process</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                title: 'Submit Application',
                description: 'Complete the online or offline application form with required documents',
                icon: <FileText className="w-8 h-8" />,
              },
              {
                step: 2,
                title: 'Entrance Assessment',
                description: 'Participate in aptitude test and subject-specific evaluations',
                icon: <Clock className="w-8 h-8" />,
              },
              {
                step: 3,
                title: 'Personal Interview',
                description: 'Meet with admissions team for final assessment and interaction',
                icon: <Users className="w-8 h-8" />,
              },
              {
                step: 4,
                title: 'Admission Letter',
                description: 'Receive admission offer and complete enrollment formalities',
                icon: <CheckCircle className="w-8 h-8" />,
              },
            ].map((item) => (
              <ScrollReveal key={item.step}>
                <motion.div
                  className="relative"
                  whileHover={{ y: -5 }}
                >
                  <div className="bg-gradient-mint rounded-2xl p-6 h-full">
                    <div className="absolute -top-5 -left-5 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                      {item.step}
                    </div>
                    <div className="text-4xl text-primary mb-4 mt-6">{item.icon}</div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-foreground/70 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section id="eligibility" className="py-20 px-4 bg-gradient-lavender">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Eligibility Criteria</h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  level: 'Pre-Primary (Play Group)',
                  age: 'Age 2.5 - 3 years',
                  requirements: 'No previous schooling required. Age proof required.',
                },
                {
                  level: 'Primary (Grades 1-5)',
                  age: 'Grades 1-5',
                  requirements: 'Applicants should meet the age criteria as per government norms. Previous academic records required.',
                },
                {
                  level: 'Middle School (Grades 6-8)',
                  age: 'Grades 6-8',
                  requirements: 'Previous school transfer certificate and academic records. Good academic standing preferred.',
                },
                {
                  level: 'Secondary School (Grades 9-10)',
                  age: 'Grades 9-10',
                  requirements: 'Board recognized school transfer certificate. Entrance assessment required.',
                },
                {
                  level: 'Senior Secondary (Grades 11-12)',
                  age: 'Grades 11-12',
                  requirements: 'Valid Board clearance. Stream selection based on previous performance and aptitude.',
                },
              ].map((item, index) => (
                <ScrollReveal key={index}>
                  <motion.div
                    className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-primary"
                    whileHover={{ x: 5 }}
                  >
                    <h3 className="font-bold text-lg mb-2">{item.level}</h3>
                    <p className="text-primary font-semibold text-sm mb-2">{item.age}</p>
                    <p className="text-foreground/70">{item.requirements}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section id="fees" className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Fee Structure</h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { level: 'Play Group - KG', fee: '₹ 2,50,000', period: 'per annum' },
                { level: 'Grade 1-2', fee: '₹ 3,00,000', period: 'per annum' },
                { level: 'Grade 3-5', fee: '₹ 3,50,000', period: 'per annum' },
                { level: 'Grade 6-8', fee: '₹ 4,00,000', period: 'per annum' },
                { level: 'Grade 9-10', fee: '₹ 4,50,000', period: 'per annum' },
                { level: 'Grade 11-12', fee: '₹ 5,00,000', period: 'per annum' },
              ].map((item, index) => (
                <ScrollReveal key={index}>
                  <motion.div
                    className="bg-gradient-cream rounded-xl p-6 text-center hover-lift"
                    whileHover={{ y: -5 }}
                  >
                    <h3 className="font-bold text-lg mb-3">{item.level}</h3>
                    <p className="text-3xl font-bold text-primary mb-1">{item.fee}</p>
                    <p className="text-foreground/60 text-sm">{item.period}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
            <p className="text-center text-sm text-foreground/60 mt-8">
              Additional charges apply for transport, meals, and special programs. Payment plans available.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Enquiry Form */}
      <section id="enquiry" className="py-20 px-4 bg-gradient-mint">
        <div className="container mx-auto max-w-2xl">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-4 text-center">Admission Enquiry</h2>
            <p className="text-center text-foreground/70 mb-8">Fill out this form to get more information about admissions</p>
          </ScrollReveal>

          <motion.form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-8 shadow-lg space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <label className="block text-sm font-bold mb-2">Student's Name</label>
              <input
                type="text"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter student's full name"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">Parent's Name</label>
                <input
                  type="text"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter parent's full name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Interested Grade</label>
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Select Grade</option>
                  <option>Play Group</option>
                  <option>KG</option>
                  <option>Grade 1</option>
                  <option>Grade 2</option>
                  <option>Grade 3</option>
                  <option>Grade 4</option>
                  <option>Grade 5</option>
                  <option>Grade 6</option>
                  <option>Grade 7</option>
                  <option>Grade 8</option>
                  <option>Grade 9</option>
                  <option>Grade 10</option>
                  <option>Grade 11</option>
                  <option>Grade 12</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary h-32 resize-none"
                placeholder="Any questions or additional information"
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Submit Enquiry
            </motion.button>
          </motion.form>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-sm text-foreground/60 mb-2">Call Us</p>
                <a href={`tel:${schoolInfo.phone}`} className="text-2xl font-bold text-primary hover:underline">
                  {schoolInfo.phone}
                </a>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="text-center">
                <p className="text-sm text-foreground/60 mb-2">Email Us</p>
                <a href={`mailto:${schoolInfo.email}`} className="text-lg font-bold text-primary hover:underline">
                  {schoolInfo.email}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
