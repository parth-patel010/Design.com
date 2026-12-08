import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import type Lenis from 'lenis'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { WhenVisible } from './components/WhenVisible'

const ResultsComparison = lazy(() =>
  import('./components/ResultsComparison').then((m) => ({ default: m.ResultsComparison })),
)
const TrustedBrands = lazy(() =>
  import('./components/TrustedBrands').then((m) => ({ default: m.TrustedBrands })),
)
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection })),
)
const CaseStudiesSection = lazy(() =>
  import('./components/CaseStudiesSection').then((m) => ({ default: m.CaseStudiesSection })),
)
const CreativeStudioSection = lazy(() =>
  import('./components/CreativeStudioSection').then((m) => ({ default: m.CreativeStudioSection })),
)
const GoogleReviewsSection = lazy(() =>
  import('./components/GoogleReviewsSection').then((m) => ({ default: m.GoogleReviewsSection })),
)
const ReadyToGrowSection = lazy(() =>
  import('./components/ReadyToGrowSection').then((m) => ({ default: m.ReadyToGrowSection })),
)
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })))
const ProcessPage = lazy(() =>
  import('./components/ProcessPage').then((m) => ({ default: m.ProcessPage })),
)
const OurWorkPage = lazy(() =>
  import('./components/OurWorkPage').then((m) => ({ default: m.OurWorkPage })),
)
const CareersPage = lazy(() =>
  import('./components/CareersPage').then((m) => ({ default: m.CareersPage })),
)
const IdeaModal = lazy(() =>
  import('./components/IdeaModal').then((m) => ({ default: m.IdeaModal })),
)

const HOME_TITLE = 'PM Web Solutions | Web & App Development, Vadodara'
const HOME_DESCRIPTION =
  'PM Web Solutions designs and builds websites, mobile apps, and custom software for businesses in Vadodara and worldwide. From strategy through launch day.'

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
  const lenisRef = useRef<InstanceType<typeof Lenis> | null>(null)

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

  // Initialize Lenis smooth scroll and parallax after the first paint.
  useEffect(() => {
    let destroyed = false
    let rafId = 0

    void import('lenis').then(({ default: LenisRuntime }) => {
      if (destroyed) return
      const lenis = new LenisRuntime({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.0,
      })
      lenisRef.current = lenis

      const raf = (time: number) => {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    })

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

    // Observe .reveal-on-scroll elements that are not visible or observed yet.
    // Below-the-fold sections are lazy mounted by WhenVisible, so this also runs
    // whenever new nodes are added to the page (see the MutationObserver below).
    const observed = new WeakSet<Element>()
    const observeElements = () => {
      const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-visible)')
      elements.forEach((el) => {
        if (observed.has(el)) return
        observed.add(el)
        const rect = el.getBoundingClientRect()
        if (rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0) {
          // Already on screen when it mounted: reveal it straight away.
          el.classList.add('is-visible')
          return
        }
        observer.observe(el)
      })
    }

    observeElements()
    const timer = setTimeout(observeElements, 250)

    // Pick up sections that mount later (lazy loaded) and reveal them.
    let mutationTimer = 0
    const mutationObserver = new MutationObserver(() => {
      window.clearTimeout(mutationTimer)
      mutationTimer = window.setTimeout(observeElements, 50)
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      destroyed = true
      cancelAnimationFrame(rafId)
      clearTimeout(timer)
      window.clearTimeout(mutationTimer)
      mutationObserver.disconnect()
      lenisRef.current?.destroy()
      lenisRef.current = null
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
    let title = HOME_TITLE
    let description = HOME_DESCRIPTION
    const canonical = 'https://pmwebsolutions.com/'

    if (currentPage === 'process') {
      title = 'Our Process — PM Web Solutions | 4-Step Agile Engineering & Sprints'
      description =
        'Explore PM Web Solutions agile product methodology: Strategy, 3D Prototype & Architecture, Rapid Sprints, and Enterprise Launch.'
    } else if (currentPage === 'work') {
      title = 'Our Work & Case Studies — PM Web Solutions | 11+ Shipped Applications'
      description =
        'Explore client applications built by PM Web Solutions: PashuCare, Eatnsay POS, Evegah, Platinum Fitness, DeviceKart, and more.'
    } else if (currentPage === 'careers') {
      title = 'Careers & Internships — PM Web Solutions | Sales & Software Engineering'
      description =
        'Join PM Web Solutions as a Sales Executive (10-30% project margin) or Software Developer Intern (₹5,000 for 3 months with verified certificate and live client projects).'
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
        <Suspense fallback={null}>
          <ProcessPage
            onOpenModal={() => setIsModalOpen(true)}
            onNavigateHome={(sectionId) => handleNavigate('home', sectionId)}
            onSeeOurWork={() => handleNavigate('work')}
            onNavigate={handleNavigate}
          />
        </Suspense>
      ) : currentPage === 'work' ? (
        <Suspense fallback={null}>
          <OurWorkPage
            onOpenModal={() => setIsModalOpen(true)}
            onNavigate={handleNavigate}
          />
        </Suspense>
      ) : currentPage === 'careers' ? (
        <Suspense fallback={null}>
          <CareersPage
            onOpenModal={() => setIsModalOpen(true)}
            onNavigate={handleNavigate}
          />
        </Suspense>
      ) : (
        <div className="bg-white">
          <Hero
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            onSeeOurWork={() => handleNavigate('work')}
          />

          <WhenVisible>
            <Suspense fallback={null}>
              <ResultsComparison onOpenModal={() => setIsModalOpen(true)} />
            </Suspense>
          </WhenVisible>

          <WhenVisible>
            <Suspense fallback={null}>
              <TrustedBrands />
            </Suspense>
          </WhenVisible>

          <WhenVisible>
            <Suspense fallback={null}>
              <ServicesSection />
            </Suspense>
          </WhenVisible>

          <WhenVisible>
            <Suspense fallback={null}>
              <CaseStudiesSection onOpenModal={() => setIsModalOpen(true)} />
            </Suspense>
          </WhenVisible>

          <WhenVisible>
            <Suspense fallback={null}>
              <CreativeStudioSection onOpenModal={() => setIsModalOpen(true)} />
            </Suspense>
          </WhenVisible>

          <WhenVisible>
            <Suspense fallback={null}>
              <GoogleReviewsSection />
            </Suspense>
          </WhenVisible>

          <WhenVisible>
            <Suspense fallback={null}>
              <ReadyToGrowSection onOpenModal={() => setIsModalOpen(true)} />
            </Suspense>
          </WhenVisible>

          <WhenVisible>
            <Suspense fallback={null}>
              <Footer onOpenModal={() => setIsModalOpen(true)} onNavigate={handleNavigate} />
            </Suspense>
          </WhenVisible>
        </div>
      )}

      {isModalOpen && (
        <Suspense fallback={null}>
          <IdeaModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </Suspense>
      )}
    </main>
  )
}