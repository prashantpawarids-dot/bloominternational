import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Academics } from '@/components/Academics'
import { Team } from '@/components/Team'
import { Gallery } from '@/components/Gallery'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { BackToTop } from '@/components/BackToTop'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Academics />
      <Team />
      <Gallery />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  )
}
