import React from 'react'

interface HeroProps {
  isModalOpen?: boolean;
  setIsModalOpen: (open: boolean) => void;
  onSeeOurWork?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ setIsModalOpen, onSeeOurWork }) => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white pt-16">
      {/* Background Video (watermark cleanly removed directly from video stream) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Seamless full-bleed radial overlay (smooth gradient across full screen, no boxes or edges) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.76) 28%, rgba(255, 255, 255, 0.40) 60%, rgba(255, 255, 255, 0.08) 85%, rgba(255, 255, 255, 0) 100%)',
        }}
      />

      {/* Bottom white blur & soft gradient fade into the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-44 sm:h-56 bg-gradient-to-b from-transparent via-white/50 to-white backdrop-blur-[2px] pointer-events-none z-[1]" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center justify-center">
        {/* Top Badge: Information Technology company · India */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 border border-slate-200/90 shadow-sm backdrop-blur-md mb-8 hover:border-slate-300 transition-all duration-200">
          {/* Colorful dots indicator */}
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
          </div>
          <span className="text-xs sm:text-sm font-medium text-slate-700 tracking-tight">
            Information Technology company · India
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-6 max-w-4xl">
          Everything your brand needs to{' '}
          <span className="text-[#0070F3] relative inline-block">
            scale profitably.
            <svg
              className="absolute -bottom-2 left-0 w-full text-blue-500/30"
              height="8"
              viewBox="0 0 100 8"
              preserveAspectRatio="none"
            >
              <path
                d="M0 7 C 20 7, 30 2, 50 2 C 70 2, 80 7, 100 7"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
            </svg>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed font-normal">
          From concept to high-scale execution. We engineer high-conversion websites,
          enterprise software architectures, and automated performance systems.
        </p>

        {/* Dual Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          {/* Primary Action Button: Tell Idea (Triggers Modal) */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#0070F3] hover:bg-[#005cd2] text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 active:scale-95 cursor-pointer"
          >
            Tell Idea
          </button>

          {/* Secondary Button: See our Work */}
          <a
            href="#work"
            onClick={(e) => {
              if (onSeeOurWork) {
                e.preventDefault()
                onSeeOurWork()
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/90 hover:bg-white text-slate-800 hover:text-[#0070F3] border border-slate-300/80 font-semibold text-sm sm:text-base shadow-sm hover:border-slate-400 transition-all duration-200 active:scale-95 group cursor-pointer"
          >
            <span>See our Work</span>
            <span className="group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}