import React from 'react'

interface ReadyToGrowSectionProps {
  onOpenModal?: () => void
}

export const ReadyToGrowSection: React.FC<ReadyToGrowSectionProps> = ({ onOpenModal }) => {
  return (
    <section
      id="strategy-call"
      className="relative py-24 sm:py-32 bg-[#1C1C1E] text-white text-center overflow-hidden font-sans border-t border-white/5"
    >
      {/* Subtle ambient lighting */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 rounded-full blur-[140px]"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center reveal-on-scroll">
        {/* Top 6 Spectrum Color Pills */}
        <div
          className="flex items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8"
          aria-hidden="true"
        >
          <span className="w-1.5 sm:w-2 h-6 sm:h-8 rounded-full bg-[#40915C] shadow-[0_0_10px_rgba(64,145,92,0.7)]" />
          <span className="w-1.5 sm:w-2 h-6 sm:h-8 rounded-full bg-[#ECD044] shadow-[0_0_10px_rgba(236,208,68,0.7)]" />
          <span className="w-1.5 sm:w-2 h-6 sm:h-8 rounded-full bg-[#E26F4C] shadow-[0_0_10px_rgba(226,111,76,0.7)]" />
          <span className="w-1.5 sm:w-2 h-6 sm:h-8 rounded-full bg-[#DD5F7C] shadow-[0_0_10px_rgba(221,95,124,0.7)]" />
          <span className="w-1.5 sm:w-2 h-6 sm:h-8 rounded-full bg-[#817DB0] shadow-[0_0_10px_rgba(129,125,176,0.7)]" />
          <span className="w-1.5 sm:w-2 h-6 sm:h-8 rounded-full bg-[#557DAC] shadow-[0_0_10px_rgba(85,125,172,0.7)]" />
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-3 sm:mb-4 leading-[1.15]">
          Lets Build your <br />
          idea together
        </h2>

        {/* Subtitle */}
        <p className="text-slate-400 text-sm sm:text-base md:text-lg mb-8 sm:mb-10 max-w-md mx-auto">
          A clear strategy call. No fluff.
        </p>

        {/* Action Button & WhatsApp Chat */}
        <div className="flex flex-col items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex items-center justify-center rounded-full bg-[#0070F3] hover:bg-[#005cd2] text-white font-semibold text-sm sm:text-base px-7 sm:px-8 py-3 sm:py-3.5 shadow-[0_4px_20px_rgba(0,112,243,0.4)] hover:shadow-[0_8px_30px_rgba(0,112,243,0.6)] transition-all duration-200 active:scale-95 cursor-pointer"
          >
            Book a Quick Meeting
          </button>

          {/* WhatsApp Direct Chat Link */}
          <a
            href="https://wa.me/916353281799?text=Hi%20PM%20Web%20Solutions%2C%20Lets%20build%20our%20idea%20together."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#38BDF8] hover:text-[#7DD3FC] transition-colors font-medium group mt-1"
          >
            {/* WhatsApp Logo */}
            <svg
              className="w-4 h-4 text-[#22C55E] fill-current shrink-0"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="group-hover:underline">Prefer to chat? WhatsApp us ›</span>
          </a>
        </div>
      </div>

      {/* Multi-Color Spectrum Bottom Border Strip */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1.5 sm:h-2 flex w-full z-20 pointer-events-none"
        aria-hidden="true"
      >
        <div className="flex-1 bg-[#40915C]" />
        <div className="flex-1 bg-[#ECD044]" />
        <div className="flex-1 bg-[#E26F4C]" />
        <div className="flex-1 bg-[#DD5F7C]" />
        <div className="flex-1 bg-[#817DB0]" />
        <div className="flex-1 bg-[#557DAC]" />
      </div>
    </section>
  )
}
