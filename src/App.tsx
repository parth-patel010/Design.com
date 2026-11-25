import { useState, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ResultsComparison } from './components/ResultsComparison'
import { TrustedBrands } from './components/TrustedBrands'
import { ServicesSection } from './components/ServicesSection'
import { CaseStudiesSection } from './components/CaseStudiesSection'
import { CreativeStudioSection } from './components/CreativeStudioSection'
import { GoogleReviewsSection } from './components/GoogleReviewsSection'
import { ReadyToGrowSection } from './components/ReadyToGrowSection'
import { Footer } from './components/Footer'
import { ProcessPage } from './components/ProcessPage'
import { OurWorkPage } from './components/OurWorkPage'
import { CareersPage } from './components/CareersPage'
import { IdeaModal } from './components/IdeaModal'

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState<'home' | 'process' | 'work' | 'careers'>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase()
      if (hash.includes('process')) return 'process'
      if (hash.includes('work')) return 'work'
      if (hash.includes('careers')) return 'careers'
    }
    return 'home'
  })

  const observerRef = useRef<IntersectionObserver | null>(null)
  const lenisRef = useRef<Lenis | null>(null)

  // Listen to hash changes for browser back/forward and direct links
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase()
      if (hash.includes('process')) {
        setCurrentPage('process')
      } else if (hash.includes('work')) {
        setCurrentPage('work')
      } else if (hash.includes('careers')) {
        setCurrentPage('careers')
      } else if (!hash || hash === '#') {
        setCurrentPage('home')
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Initialize Lenis smooth scroll and parallax
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
    })
    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    const rafId = requestAnimationFrame(raf)

    // Global one-time slide-up on scroll observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    )
    observerRef.current = observer

    // Observe all elements with .reveal-on-scroll
    const observeElements = () => {
      const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-visible)')
      elements.forEach((el) => observer.observe(el))
    }

    observeElements()
    const timer = setTimeout(observeElements, 250)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(timer)
      lenis.destroy()
      observer.disconnect()
    }
  }, [])

  // Re-run observer and scroll reset on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const timer = setTimeout(() => {
      if (observerRef.current) {
        const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-visible)')
        elements.forEach((el) => observerRef.current?.observe(el))
      }
    }, 250)
    return () => clearTimeout(timer)
  }, [currentPage])

  // Dynamic Page-Level SEO Metadata
  useEffect(() => {
    let title = 'PM Web Solutions — Full-Stack Digital Product, Web & App Development Agency'
    let description =
      'PM Web Solutions is an industry-leading digital product agency. We engineer high-performance web applications, mobile apps, enterprise POS, and scalable growth systems.'
    let canonical = 'https://pmwebsolutions.com/'

    if (currentPage === 'process') {
      title = 'Our Process — PM Web Solutions | 4-Step Agile Engineering & Sprints'
      description =
        'Explore PM Web Solutions agile product methodology: Strategy, 3D Prototype & Architecture, Rapid Sprints, and Enterprise Launch.'
      canonical = 'https://pmwebsolutions.com/#process'
    } else if (currentPage === 'work') {
      title = 'Our Work & Case Studies — PM Web Solutions | 11+ Shipped Applications'
      description =
        'Explore client applications built by PM Web Solutions: PashuCare, Eatnsay POS, Evegah, Platinum Fitness, DeviceKart, and more.'
      canonical = 'https://pmwebsolutions.com/#work'
    } else if (currentPage === 'careers') {
      title = 'Careers & Internships — PM Web Solutions | Sales & Software Engineering'
      description =
        'Join PM Web Solutions as a Sales Executive (10-30% project margin) or Software Developer Intern (₹5,000 for 3 months with verified certificate and live client projects).'
      canonical = 'https://pmwebsolutions.com/#careers'
    }

    document.title = title

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', description)
    }

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', title)
    }

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc) {
      ogDesc.setAttribute('content', description)
    }

    const canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonical)
    }
  }, [currentPage])

  const handleNavigate = (page: 'home' | 'process' | 'work' | 'careers', sectionId?: string) => {
    setCurrentPage(page)
    if (page === 'process') {
      window.location.hash = 'process'
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (page === 'work') {
      window.location.hash = 'work'
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (page === 'careers') {
      window.location.hash = 'careers'
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      if (sectionId) {
        window.location.hash = sectionId
        setTimeout(() => {
          const el = document.getElementById(sectionId)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' })
          }
        }, 120)
      } else {
        window.location.hash = ''
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  return (
    <main className="min-h-screen bg-black selection:bg-blue-600 selection:text-white overflow-x-hidden">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onGetStarted={() => {
          window.open(
            'https://wa.me/916353281799?text=Hi%20PM%20Web%20Solutions%2C%20I%20would%20like%20to%20get%20started%20with%20a%20project.',
            '_blank',
            'noopener,noreferrer'
          )
        }}
      />

      {currentPage === 'process' ? (
        <ProcessPage
          onOpenModal={() => setIsModalOpen(true)}
          onNavigateHome={(sectionId) => handleNavigate('home', sectionId)}
          onSeeOurWork={() => handleNavigate('work')}
          onNavigate={handleNavigate}
        />
      ) : currentPage === 'work' ? (
        <OurWorkPage
          onOpenModal={() => setIsModalOpen(true)}
          onNavigate={handleNavigate}
        />
      ) : currentPage === 'careers' ? (
        <CareersPage
          onOpenModal={() => setIsModalOpen(true)}
          onNavigate={handleNavigate}
        />
      ) : (
        <div className="bg-white">
          <Hero
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            onSeeOurWork={() => handleNavigate('work')}
          />
          
          <ResultsComparison onOpenModal={() => setIsModalOpen(true)} />

          <TrustedBrands />

          <ServicesSection />

          <CaseStudiesSection onOpenModal={() => setIsModalOpen(true)} />

          <CreativeStudioSection onOpenModal={() => setIsModalOpen(true)} />

          <GoogleReviewsSection />

          <ReadyToGrowSection onOpenModal={() => setIsModalOpen(true)} />

          <Footer onOpenModal={() => setIsModalOpen(true)} onNavigate={handleNavigate} />
        </div>
      )}

      {/* Global Interactive Idea / Strategy Meeting Modal */}
      <IdeaModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}