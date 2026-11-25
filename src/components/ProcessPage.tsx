import React, { useRef, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { ReadyToGrowSection } from './ReadyToGrowSection'
import { Footer } from './Footer'
import { ScrollStoryStage } from './ScrollStoryStage'

interface ProcessPageProps {
  onOpenModal: () => void
  onNavigateHome: (sectionId?: string) => void
  onSeeOurWork?: () => void
  onNavigate?: (page: 'home' | 'process' | 'work' | 'careers', sectionId?: string) => void
}

export const ProcessPage: React.FC<ProcessPageProps> = ({
  onOpenModal,
  onNavigateHome,
  onSeeOurWork,
  onNavigate,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback
      })
    }
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#0070F3] selection:text-white font-sans overflow-x-hidden pt-16 sm:pt-20">
      {/* =========================================================================
          HERO SECTION: Cinematic Dark Background with Video, Logo, Headline & CTA
          ========================================================================= */}
      <section className="relative min-h-[92vh] flex flex-col justify-between items-center text-center overflow-hidden px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Cinematic Video Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <video
            ref={videoRef}
            src="/process-bg.mp4"
            poster="/process-hero-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center opacity-60 scale-105 transform motion-safe:transition-transform motion-safe:duration-1000"
          />
          {/* Deep Dark Vignette Overlay for Crisp Readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.72) 55%, #000000 100%)',
            }}
          />
          {/* Subtle Ambient Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/15 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent" />
        </div>

        {/* Top Spacer */}
        <div className="relative z-10 w-full" />

        {/* Center Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center my-auto">
          {/* PM Web Solutions Logo */}
          <div className="mb-6 sm:mb-8 inline-flex items-center justify-center">
            <div className="relative inline-flex items-center py-1 px-2 group">
              <img
                src="/logo-dark-mode.png"
                alt="PM Web Solutions"
                className="h-10 sm:h-12 md:h-14 w-auto object-contain drop-shadow-[0_4px_24px_rgba(0,112,243,0.5)]"
              />
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-5 sm:mb-7 max-w-4xl mx-auto drop-shadow-md">
            Our Engineering make your Idea reaility
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto mb-9 sm:mb-11 text-slate-300/95">
            Every Design Have meaning — Which turn it into profit
          </p>

          {/* Action Buttons Row: Tell idea, See our work, See the process */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mb-14 sm:mb-16">
            {/* 1. Tell Idea Button (White pill) */}
            <button
              type="button"
              onClick={onOpenModal}
              className="px-7 sm:px-8 py-3.5 rounded-full bg-white hover:bg-slate-100 text-black font-bold text-sm sm:text-base shadow-[0_4px_20px_rgba(255,255,255,0.25)] hover:shadow-[0_6px_28px_rgba(255,255,255,0.4)] transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Tell your idea
            </button>

            {/* 2. See Our Work Button (Dark frosted pill) */}
            <button
              type="button"
              onClick={() => (onSeeOurWork ? onSeeOurWork() : onNavigateHome('creatives'))}
              className="px-6 sm:px-7 py-3.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/18 text-white font-semibold text-sm sm:text-base backdrop-blur-md shadow-sm hover:border-white/40 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <span>See our work</span>
            </button>

            {/* 3. See Process Link */}
            <button
              type="button"
              onClick={() => scrollToSection('process-scroll-story')}
              className="px-4 py-3.5 text-slate-300 hover:text-white text-sm sm:text-base font-semibold transition-colors duration-200 flex items-center gap-1 group cursor-pointer"
            >
              <span className="group-hover:underline underline-offset-4">See the process</span>
              <ChevronRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* 4 Core Offerings Across the Bottom (Matching Reference Layout) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto pt-6 border-t border-white/10 px-2 sm:px-4">
          <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-3.5 sm:gap-x-6 lg:gap-x-8 gap-y-2 text-[10px] sm:text-[11px] md:text-xs font-bold tracking-[0.14em] sm:tracking-[0.18em] text-slate-400 uppercase">
            <span
              onClick={() => onNavigateHome('services')}
              className="hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Digital Marketing
            </span>
            <span className="text-white/20 hidden md:inline">•</span>
            <span
              onClick={() => onNavigateHome('services')}
              className="hover:text-cyan-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Application Development
            </span>
            <span className="text-white/20 hidden md:inline">•</span>
            <span
              onClick={() => onNavigateHome('services')}
              className="hover:text-indigo-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Software Development
            </span>
            <span className="text-white/20 hidden md:inline">•</span>
            <span
              onClick={() => onNavigateHome('services')}
              className="hover:text-emerald-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Website/Startup Development
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: Dark Cinema Scroll-Scrubbed Story Stage (from kova-studio)
          Interactive journey through Planning -> Website -> Mobile App ->
          Software Architecture -> AI Ops -> Digital Marketing -> Measurable Results
          ========================================================================= */}
      <div id="process-scroll-story">
        <ScrollStoryStage />
      </div>

      {/* =========================================================================
          SECTION 3: Lets Build Your Idea Together CTA Section
          ========================================================================= */}
      <ReadyToGrowSection onOpenModal={onOpenModal} />

      {/* =========================================================================
          SECTION 4: Global Footer
          ========================================================================= */}
      <Footer onOpenModal={onOpenModal} onNavigate={onNavigate} />
    </div>
  )
}
