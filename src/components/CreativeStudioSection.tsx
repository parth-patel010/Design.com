import React, { useState, useRef, useEffect } from 'react'
import { ArrowRight, Volume2, VolumeX, ExternalLink, Sparkles } from 'lucide-react'

interface VideoCardItem {
  id: string
  title: string
  category: string
  ratio: string
  videoSrc: string
  posterSrc: string
  metric: string
  tag: string
  instagramUrl: string
  staggerClass: string
  widthClass: string
  isCenter?: boolean
}

const videoCards: VideoCardItem[] = [
  {
    id: 'app-dev-left',
    title: 'Application Development',
    category: 'Mobile & Web Apps',
    ratio: '9:16',
    videoSrc: '/creatives/reel-app.mp4',
    posterSrc: '/creatives/poster-app.jpg',
    metric: 'High-Performance Apps',
    tag: 'APPLICATION DEVELOPMENT • 9:16',
    instagramUrl: 'https://www.instagram.com/reel/DetNy3ySZTq/',
    staggerClass: 'translate-y-0',
    widthClass: 'w-28 sm:w-36 md:w-48 lg:w-52',
  },
  {
    id: 'startup-dev-center',
    title: 'Startup Development',
    category: 'MVP to Scale',
    ratio: '9:16',
    videoSrc: '/creatives/reel-startup.mp4',
    posterSrc: '/creatives/poster-startup.jpg',
    metric: 'From Idea to Launch',
    tag: 'STARTUP DEVELOPMENT • 9:16',
    instagramUrl: 'https://www.instagram.com/reel/DetQEWWS1-t/',
    staggerClass: '-translate-y-3 sm:-translate-y-7 md:-translate-y-8',
    widthClass: 'w-32 sm:w-44 md:w-56 lg:w-60',
    isCenter: true,
  },
  {
    id: 'software-dev-right',
    title: 'Software Development',
    category: 'Enterprise Architecture',
    ratio: '9:16',
    videoSrc: '/creatives/reel-software.mp4',
    posterSrc: '/creatives/poster-software.jpg',
    metric: 'Enterprise Architecture',
    tag: 'SOFTWARE DEVELOPMENT • 9:16',
    instagramUrl: 'https://www.instagram.com/reel/DerNn3vS9Ez/',
    staggerClass: 'translate-y-0',
    widthClass: 'w-28 sm:w-36 md:w-48 lg:w-52',
  },
]

interface CreativeStudioSectionProps {
  onOpenModal?: () => void
}

export const CreativeStudioSection: React.FC<CreativeStudioSectionProps> = ({ onOpenModal }) => {
  const [unmutedCardId, setUnmutedCardId] = useState<string | null>(null)
  const [isWritingActive, setIsWritingActive] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({})

  // Trigger handwriting animation on scroll into view or load
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsWritingActive(true)
            // Auto play videos safely
            Object.values(videoRefs.current).forEach((video) => {
              if (video) {
                video.muted = true
                video.play().catch(() => {
                  // Autoplay policy fallback
                })
              }
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    // Also trigger on initial mount after small delay
    const timer = setTimeout(() => setIsWritingActive(true), 300)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [])

  // Toggle video audio per card
  const toggleSound = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const video = videoRefs.current[id]
    if (!video) return

    if (unmutedCardId === id) {
      // Mute it
      video.muted = true
      setUnmutedCardId(null)
    } else {
      // Mute all others first
      Object.entries(videoRefs.current).forEach(([k, v]) => {
        if (v) v.muted = k !== id
      })
      video.muted = false
      setUnmutedCardId(id)
    }
  }

  // Replay handwriting animation on click
  const replayWriting = () => {
    setIsWritingActive(false)
    setTimeout(() => setIsWritingActive(true), 50)
  }

  return (
    <section
      ref={sectionRef}
      id="creatives"
      className="relative py-24 sm:py-32 bg-[#000000] text-white overflow-hidden font-sans border-t border-white/10"
    >
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute -top-40 right-1/4 w-[650px] h-[650px] bg-blue-600/15 rounded-full blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/4 w-[550px] h-[550px] bg-cyan-600/10 rounded-full blur-[150px]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* =========================================================================
              LEFT COLUMN: Animated Logo Mask Left-to-Right, Headline, Capabilities, CTA
              ========================================================================= */}
          <div className="lg:col-span-5 text-left reveal-on-scroll">
            {/* PM Web Solutions Logo with Left-to-Right Mask Animation */}
            <div
              className="mb-4 inline-block cursor-pointer group"
              onClick={replayWriting}
              title="Click to replay logo reveal animation"
            >
              <div className="relative inline-flex items-center overflow-hidden py-1">
                {/* Logo with Left-to-Right Reveal Mask */}
                <div
                  className="transition-all duration-[1400ms] ease-out relative"
                  style={{
                    clipPath: isWritingActive ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <img
                    src="/logo-dark-mode.png"
                    alt="PM Web Solutions"
                    className="h-10 sm:h-12 md:h-14 w-auto object-contain drop-shadow-[0_4px_20px_rgba(0,112,243,0.4)]"
                  />

                  {/* Shimmer light sweep across the logo */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none transition-transform duration-[1400ms] ${
                      isWritingActive ? 'translate-x-full' : '-translate-x-full'
                    }`}
                    style={{
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </div>

                {/* Traveling glowing cyan light beam at the leading mask edge */}
                <div
                  className={`absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#00F0FF,0_0_24px_#0070F3] pointer-events-none transition-all duration-[1400ms] ${
                    isWritingActive ? 'left-[100%] opacity-0' : 'left-0 opacity-100'
                  }`}
                  style={{
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </div>
            </div>

            {/* Main Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] mb-4">
              Idea to Profit
            </h2>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              Every Idea need proper guidance from expertise
            </p>

            {/* 4 Capabilities List */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 max-w-md mb-10 text-[12px] sm:text-sm font-semibold tracking-wide text-slate-200">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#0070F3] shadow-[0_0_8px_#0070F3]" />
                <span>Digital Marketing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                <span>Application Development</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span>Website Development</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_#818cf8]" />
                <span>Software Development</span>
              </div>
            </div>

            {/* Call To Action Button */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0066FF] hover:bg-[#0052cc] text-white font-semibold px-6 py-3.5 text-sm shadow-[0_4px_24px_rgba(0,102,255,0.4)] hover:shadow-[0_6px_32px_rgba(0,102,255,0.6)] transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>Explore Creatives</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                type="button"
                onClick={replayWriting}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors py-2 px-3 rounded-full hover:bg-white/5"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Replay Animation</span>
              </button>
            </div>
          </div>

          {/* =========================================================================
              RIGHT COLUMN: 3 Staggered Smartphone 9:16 Video Cards
              - Left: Application Development (https://www.instagram.com/reel/DetNy3ySZTq/)
              - Center: Startup Development (https://www.instagram.com/reel/DetQEWWS1-t/)
              - Right: Software Development (https://www.instagram.com/reel/DerNn3vS9Ez/)
              ========================================================================= */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end reveal-on-scroll reveal-delay-200">
            <div className="flex items-end justify-center gap-3 sm:gap-4 md:gap-5">
              {videoCards.map((card) => {
                const isUnmuted = unmutedCardId === card.id

                return (
                  <div
                    key={card.id}
                    className={`flex flex-col items-start transition-all duration-500 ${card.staggerClass}`}
                  >
                    {/* Media Phone Card */}
                    <div
                      className={`${card.widthClass} aspect-[9/16] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl relative group hover:border-blue-400/50 hover:shadow-[0_12px_40px_rgba(0,102,255,0.25)] transition-all duration-300`}
                    >
                      {/* HTML5 Autoplaying Muted Video */}
                      <video
                        ref={(el) => {
                          videoRefs.current[card.id] = el
                        }}
                        src={card.videoSrc}
                        poster={card.posterSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Subtle Bottom Gradient Overlay for readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

                      {/* Top Audio Toggle & Instagram Link */}
                      <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 right-2.5 sm:right-3 flex items-center justify-between z-20">
                        {/* Audio Mute/Unmute Button */}
                        <button
                          type="button"
                          onClick={(e) => toggleSound(card.id, e)}
                          title={isUnmuted ? 'Mute Audio' : 'Unmute Audio'}
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer ${
                            isUnmuted
                              ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(0,102,255,0.7)]'
                              : 'bg-black/50 hover:bg-black/80 text-white/90 border border-white/20'
                          }`}
                        >
                          {isUnmuted ? (
                            <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          ) : (
                            <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/70" />
                          )}
                        </button>

                        {/* Direct Instagram Link */}
                        <a
                          href={card.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="View on Instagram"
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md flex items-center justify-center border border-white/20 text-white/80 hover:text-white transition-all duration-200 cursor-pointer"
                        >
                          <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </a>
                      </div>

                      {/* Center Badge if hero/center */}
                      {card.isCenter && (
                        <div className="absolute top-10 sm:top-12 left-1/2 -translate-x-1/2 pointer-events-none z-10">
                          <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-blue-600/90 text-white text-[9px] sm:text-[10px] font-bold tracking-wider uppercase backdrop-blur-md shadow-md border border-white/20">
                            Featured
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Underneath Caption */}
                    <div className="mt-3 text-left w-full">
                      <p className="text-xs sm:text-sm font-bold text-white tracking-tight truncate">
                        {card.metric}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5 truncate">
                        {card.tag}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
