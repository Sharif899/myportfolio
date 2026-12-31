import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import Featured from '@/components/sections/Featured'
import Impact from '@/components/sections/Impact'
import CaseStudies from '@/components/sections/CaseStudies'
import Beliefs from '@/components/sections/Beliefs'
import Stories from '@/components/sections/Stories'
import Engagements from '@/components/sections/Engagements'
import Experience from '@/components/sections/Experience'
import Expertise from '@/components/sections/Expertise'
import Credentials from '@/components/sections/Credentials'
import Writing from '@/components/sections/Writing'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main id="main">
        <Hero />
        <Featured />
        <Impact />
        <CaseStudies />
        <Beliefs />
        <Stories />
        <Engagements />
        <Experience />
        <Expertise />
        <Credentials />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
