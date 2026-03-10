'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ScrollReveal } from '@/components/ScrollReveal'
import { motion } from 'framer-motion'
import { Download, FileText, Calendar } from 'lucide-react'

export default function DisclosurePage() {
  const documents = [
    {
      id: 1,
      title: 'School Information',
      description: 'Basic information about the school including location, contact details, and founding year.',
      category: 'General Information',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 2,
      title: 'Management and Staff',
      description: 'Details of school management, administrative staff, and teaching faculty qualifications.',
      category: 'Staff Information',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 3,
      title: 'Curriculum Framework',
      description: 'Detailed curriculum structure, course descriptions, and learning outcomes by grade level.',
      category: 'Academic Details',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 4,
      title: 'Fee Structure',
      description: 'Complete fee details including admission fees, tuition, and additional charges.',
      category: 'Financial Information',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 5,
      title: 'Admission Policy',
      description: 'Policies and procedures for student admission, eligibility criteria, and selection process.',
      category: 'Admissions',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 6,
      title: 'Academic Calendar',
      description: 'School calendar including holidays, exam schedules, and important academic dates.',
      category: 'Calendars',
      link: '#',
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      id: 7,
      title: 'Code of Conduct',
      description: 'Student code of conduct, discipline policy, and behavioral expectations.',
      category: 'Policies',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 8,
      title: 'Infrastructure & Facilities',
      description: 'Detailed information about school buildings, laboratories, sports facilities, and amenities.',
      category: 'Infrastructure',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 9,
      title: 'Safety & Security Policy',
      description: 'Comprehensive safety measures, security protocols, and emergency procedures.',
      category: 'Safety',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
    },
    {
      id: 10,
      title: 'Student Achievements & Performance',
      description: 'Board examination results, student awards, and academic performance statistics.',
      category: 'Performance',
      link: '#',
      icon: <FileText className="w-6 h-6" />,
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
              Mandatory Public <span className="italic">Disclosure</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Transparent information about school administration, policies, and performance as per regulatory requirements
            </p>
          </motion.div>
        </div>
      </div>

      {/* Introduction */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold mb-4">About This Disclosure</h2>
                <p className="text-foreground/70 leading-relaxed mb-4">
                  In compliance with the Information Technology Act, 2000, and the guidelines of the Central Board of
                  Secondary Education (CBSE), Blooming International School believes in complete transparency and
                  accountability. This section provides access to important institutional information, policies, and
                  performance data as per the latest CBSE Mandatory Disclosure norms.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  All information provided here is current and accurate as of the last update. Parents, students, and stakeholders are encouraged to review these documents to make informed decisions about the school.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mandatory Disclosure Table */}
      <section className="py-20 px-4 bg-gradient-mint" id="mandatory">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Mandatory Disclosure</h2>
          </ScrollReveal>

          <div className="space-y-10 text-sm md:text-base">
            {/* A. General Information */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">A. General Information</h3>
              <div className="space-y-2">
                <p>1. <span className="font-semibold">Name of the School</span>: Blooming International School</p>
                <p>2. <span className="font-semibold">School Code</span>: 27250917506</p>
                <p>
                  3. <span className="font-semibold">Complete Address with Pincode</span>: Gahunje, Tal : Maval, Dist
                  Pune, Maharashtra, 412101
                </p>
                <p>
                  4. <span className="font-semibold">Principal Name &amp; Qualification</span>: Mrs. Vijila Rajkumar
                  (M.A, M.Phil)
                </p>
                <p>
                  5. <span className="font-semibold">School Email ID</span>:{' '}
                  bloominginternationalschool@gmail.com
                </p>
                <p>
                  6. <span className="font-semibold">Contact Details</span>: +91 9529423552 / 8329967596
                </p>
              </div>
            </div>

            {/* B. Documents and Information */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">B. Documents and Information</h3>
              <div className="space-y-2">
                {[
                  'Society Registration Certificate',
                  'No Objection Certificate (NOC) Issued By The State Govt.',
                  'Recognition Certificate State Board',
                  'Building Safety Certificate',
                  'Fire Safety Certificate',
                  'Water, Health and Sanitation Certificates',
                  'Water Test Certificate',
                  'Self-Declaration',
                ].map((title, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-border/40 py-2">
                    <span className="flex-1">
                      Annx{index + 1}. <span className="font-semibold">{title}</span>
                    </span>
                    <motion.a
                      href="#"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary font-semibold text-xs md:text-sm"
                      whileHover={{ scale: 1.03 }}
                    >
                      <Download size={14} />
                      Click Here – View
                    </motion.a>
                  </div>
                ))}
              </div>
            </div>

            {/* C. Results and Academics */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">C. Results and Academics</h3>
              <div className="space-y-2">
                {[
                  'Fee Structure of the School',
                  'Annual Academic Calendar',
                  'List of School Management Committee (SMC)',
                  'List of Parents Teachers Association (PTA) Members',
                ].map((title, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-border/40 py-2">
                    <span className="flex-1">
                      {index + 1}. <span className="font-semibold">{title}</span>
                    </span>
                    <motion.a
                      href="#"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary font-semibold text-xs md:text-sm"
                      whileHover={{ scale: 1.03 }}
                    >
                      <Download size={14} />
                      Click Here – View
                    </motion.a>
                  </div>
                ))}
                <p className="pt-2">
                  5. <span className="font-semibold">Last Three Year Result of the Board Examination</span>: NA
                </p>
              </div>
            </div>

            {/* D. Staff (Teaching) */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">D. Staff (Teaching)</h3>
              <div className="space-y-2">
                <p>1. Principal: 01</p>
                <p>2. Total No. of Teachers:</p>
                <p className="pl-4"># PGT: 00</p>
                <p className="pl-4"># TGT: 05</p>
                <p className="pl-4"># PRT: 17</p>
                <p className="pl-4"># NTT: 04</p>
                <p className="pl-4"># PTI: 01</p>
                <p>3. Teachers Section Ratio: 1:1.5</p>
                <p>4. Details of Special Educator: 01</p>
                <p>5. Details of Counsellor and Wellness Teacher: 01</p>
              </div>
            </div>

            {/* E. School Infrastructure */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">E. School Infrastructure</h3>
              <div className="space-y-2">
                <p>1. Total Campus Area of the School (in Sq. Mtr): 6000 Sq. Mtr</p>
                <p>2. Number and Size of the Classroom (in Sq. Mtr): 19 and 46.50 sq.mtr</p>
                <p>3. Number and Size of the Laboratories Including Computer Labs (in Sq. Mtr): 3</p>
                <p>4. Library Size: 1000 sq.ft (111.50 sq.mtr)</p>
                <p>5. Internet Facility (Y/N): Y</p>
                <p>6. Number of Girls Washroom: 11</p>
                <p>7. Number of Boys Washroom: 11</p>
                <p>
                  8. Link of YouTube Video of the Inspection of School Covering the Infrastructure of the School:{' '}
                  <motion.a
                    href="#"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-primary font-semibold text-xs md:text-sm"
                    whileHover={{ scale: 1.03 }}
                  >
                    <Download size={14} />
                    Click Here – View
                  </motion.a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Policies Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Key Institutional Policies</h2>
          </ScrollReveal>

          <div className="space-y-6">
            {[
              {
                title: 'Anti-Discrimination Policy',
                content:
                  'Blooming International School is committed to creating an inclusive and non-discriminatory environment. We ensure equal opportunities for all students regardless of religion, caste, gender, or economic background.',
              },
              {
                title: 'Child Protection Policy',
                content: 'We have comprehensive child protection measures including background checks for staff, safe reporting mechanisms, and regular safety audits to ensure student well-being and security.',
              },
              {
                title: 'Grievance Redressal Mechanism',
                content: 'Students and parents can lodge grievances through multiple channels. All complaints are investigated impartially and resolved within specified timeframes.',
              },
              {
                title: 'Environmental Sustainability',
                content: 'Our green campus initiatives include waste management, water conservation, renewable energy use, and environmental education for all students.',
              },
              {
                title: 'Technology and Data Privacy',
                content: 'Student data is protected under secure systems with privacy safeguards. We follow international standards for data protection and cybersecurity.',
              },
            ].map((policy, index) => (
              <ScrollReveal key={index}>
                <motion.div
                  className="bg-gradient-cream rounded-xl p-6 border-l-4 border-primary"
                  whileHover={{ x: 5 }}
                >
                  <h3 className="font-bold text-lg mb-3">{policy.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{policy.content}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transport Facilities */}
      <section id="transport" className="py-20 px-4 bg-gradient-lavender">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-serif font-bold mb-6 text-center">Transport Facilities</h2>
          </ScrollReveal>

          <ScrollReveal>
            <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-lg space-y-4 text-foreground/80 leading-relaxed">
              <p>
                The way to school is one of the most memorable parts of a student’s life. Blooming International School
                maintains an excellent fleet of comfortable, well maintained buses with trained staff to pick up and
                drop students at different places in and around the school.
              </p>
              <p>
                The school provides a safe, comfortable and efficient transport service to the students. There is no
                compromise with the safety aspects and the guidelines are strictly adhered to. All buses are equipped
                with a GPS (Global Positioning System) which helps us track them for delays, over-speeding and
                unexpected changes in the route.
              </p>
              <p>
                Blooming International School ensures that its students are brought to school and dropped back home
                safely under strict vigilance. Parents are kept well-informed of the route and timings. Bus routes are
                well planned to cover all the sectors.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact for Information */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="bg-gradient-soft rounded-2xl p-8 text-center">
              <h2 className="text-3xl font-bold mb-6">Need More Information?</h2>
              <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
                For detailed information about any policy or document, please reach out to our administration office. We are committed to transparency and are happy to provide additional details.
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-4">
                <motion.a
                  href="mailto:info@seriintl.edu.in"
                  className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Email Us
                </motion.a>
                <motion.a
                  href="tel:+919876543210"
                  className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Call Us
                </motion.a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 px-4 bg-muted text-center">
        <div className="container mx-auto">
          <p className="text-sm text-foreground/60">
            Last Updated: January 2024 | Next Update: Quarterly
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
