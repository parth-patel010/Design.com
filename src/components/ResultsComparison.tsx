import React, { useState, useEffect, useRef } from 'react'
import { X, Check, Brain } from 'lucide-react'

interface ResultsComparisonProps {
  onOpenModal: () => void;
}

interface DotPoint {
  id: number;
  x: number; // percentage
  y: number; // percentage
  type: 'light' | 'grey' | 'dark' | 'solitary-green';
  size: number;
  inTargetCircle: boolean;
}

// 64 organically distributed dots across the field with increased dot size
const DOTS: DotPoint[] = [
  // Left area (outside circle)
  { id: 1, x: 4, y: 18, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 2, x: 12, y: 12, type: 'grey', size: 8, inTargetCircle: false },
  { id: 3, x: 20, y: 16, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 4, x: 8, y: 32, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 5, x: 16, y: 28, type: 'grey', size: 8, inTargetCircle: false },
  { id: 6, x: 24, y: 35, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 7, x: 6, y: 48, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 8, x: 14, y: 46, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 9, x: 22, y: 52, type: 'grey', size: 8, inTargetCircle: false },
  { id: 10, x: 5, y: 65, type: 'grey', size: 8, inTargetCircle: false },
  { id: 11, x: 15, y: 64, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 12, x: 23, y: 68, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 13, x: 9, y: 82, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 14, x: 18, y: 80, type: 'grey', size: 8, inTargetCircle: false },
  { id: 15, x: 26, y: 84, type: 'light', size: 7.5, inTargetCircle: false },

  // Center-left transition
  { id: 16, x: 29, y: 20, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 17, x: 32, y: 32, type: 'grey', size: 8, inTargetCircle: false },
  { id: 18, x: 30, y: 48, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 19, x: 33, y: 62, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 20, x: 31, y: 76, type: 'grey', size: 8, inTargetCircle: false },

  // TARGET CIRCLE CLUSTER (Center: x ~54%, y ~50%, radius ~22%)
  { id: 21, x: 42, y: 30, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 22, x: 48, y: 24, type: 'grey', size: 8, inTargetCircle: true },
  { id: 23, x: 56, y: 26, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 24, x: 64, y: 28, type: 'grey', size: 8, inTargetCircle: true },
  { id: 25, x: 40, y: 40, type: 'grey', size: 8, inTargetCircle: true },
  { id: 26, x: 46, y: 36, type: 'dark', size: 10, inTargetCircle: true },
  { id: 27, x: 52, y: 34, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 28, x: 60, y: 38, type: 'dark', size: 10, inTargetCircle: true },
  { id: 29, x: 67, y: 36, type: 'grey', size: 8, inTargetCircle: true },
  { id: 30, x: 38, y: 52, type: 'grey', size: 8, inTargetCircle: true },
  { id: 31, x: 44, y: 48, type: 'dark', size: 10, inTargetCircle: true },
  { id: 32, x: 51, y: 46, type: 'solitary-green', size: 10, inTargetCircle: true }, // The 1 green dot in Local mode
  { id: 33, x: 58, y: 49, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 34, x: 65, y: 47, type: 'dark', size: 10, inTargetCircle: true },
  { id: 35, x: 70, y: 52, type: 'grey', size: 8, inTargetCircle: true },
  { id: 36, x: 41, y: 64, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 37, x: 47, y: 60, type: 'dark', size: 10, inTargetCircle: true },
  { id: 38, x: 54, y: 62, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 39, x: 62, y: 59, type: 'dark', size: 10, inTargetCircle: true },
  { id: 40, x: 68, y: 66, type: 'grey', size: 8, inTargetCircle: true },
  { id: 41, x: 46, y: 74, type: 'grey', size: 8, inTargetCircle: true },
  { id: 42, x: 53, y: 72, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 43, x: 61, y: 73, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 44, x: 49, y: 42, type: 'dark', size: 9.5, inTargetCircle: true },
  { id: 45, x: 57, y: 42, type: 'dark', size: 9.5, inTargetCircle: true },

  // Top and bottom peripheral in center
  { id: 46, x: 46, y: 12, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 47, x: 58, y: 14, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 48, x: 48, y: 88, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 49, x: 60, y: 86, type: 'light', size: 7.5, inTargetCircle: false },

  // Right area (outside circle)
  { id: 50, x: 74, y: 18, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 51, x: 82, y: 14, type: 'grey', size: 8, inTargetCircle: false },
  { id: 52, x: 91, y: 16, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 53, x: 76, y: 32, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 54, x: 84, y: 28, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 55, x: 94, y: 34, type: 'grey', size: 8, inTargetCircle: false },
  { id: 56, x: 78, y: 48, type: 'grey', size: 8, inTargetCircle: false },
  { id: 57, x: 86, y: 45, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 58, x: 95, y: 50, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 59, x: 75, y: 64, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 60, x: 84, y: 62, type: 'grey', size: 8, inTargetCircle: false },
  { id: 61, x: 92, y: 66, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 62, x: 77, y: 78, type: 'grey', size: 8, inTargetCircle: false },
  { id: 63, x: 85, y: 82, type: 'light', size: 7.5, inTargetCircle: false },
  { id: 64, x: 93, y: 80, type: 'light', size: 7.5, inTargetCircle: false },
]

export const ResultsComparison: React.FC<ResultsComparisonProps> = ({ onOpenModal }) => {
  const [selectedPlan, setSelectedPlan] = useState<'local' | 'pm'>('local')
  const [activeTickIndices, setActiveTickIndices] = useState<number[]>([])
  const timeoutsRef = useRef<number[]>([])

  const isPM = selectedPlan === 'pm'

  const features = [
    {
      title: 'Business Model Guidance',
      tag: 'STRATEGY',
    },
    {
      title: 'Go to Market Strategies',
      tag: 'MARKETING',
    },
    {
      title: 'After Develop 1 Year Guidance to Make your idea success',
      tag: 'GROWTH SUPPORT',
    },
  ]

  // Sequential one-by-one animation
  useEffect(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id))
    timeoutsRef.current = []

    if (isPM) {
      setActiveTickIndices([])

      // Checklist ticks turn green one by one and glow
      features.forEach((_, fIdx) => {
        const timer = window.setTimeout(() => {
          setActiveTickIndices((prev) => [...prev, fIdx])
        }, 250 + fIdx * 250)
        timeoutsRef.current.push(timer)
      })
    } else {
      setActiveTickIndices([])
    }

    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id))
      timeoutsRef.current = []
    }
  }, [isPM])

  return (
    <section className="py-20 px-4 sm:px-6 bg-white relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Heading: Increased "Results." text size significantly */}
        <div className="text-center mb-10 reveal-on-scroll">
          <div className="text-[#15803d] font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-2 font-sans">
            Results.
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            Same Budget, Different efforts
          </h2>
        </div>

        {/* Comparison Card: Clean borderless container */}
        <div className="bg-[#f8f9fa] rounded-[36px] p-7 sm:p-11 transition-all duration-300 reveal-on-scroll">
          {/* Top Selector Toggle */}
          <div className="flex justify-center mb-9">
            <div className="inline-flex items-center p-1 rounded-full bg-[#ebeef1]">
              <button
                type="button"
                onClick={() => setSelectedPlan('local')}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  !isPM
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Local IT Companies
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlan('pm')}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isPM
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                PM Web Solutions
              </button>
            </div>
          </div>

          {/* 3-Column Top Layout: Left Reduced Phone | Center Increased Dots | Right Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* 1. Left: Reduced Phone-style Frame with Brain & "Idea" */}
            <div className="lg:col-span-3 flex flex-col items-center justify-center">
              <div
                className={`relative w-24 h-40 sm:w-28 sm:h-44 rounded-[22px] border-[2px] border-[#111827] bg-white p-2.5 flex flex-col items-center justify-between shadow-xs transition-all duration-500 ${
                  isPM ? 'ring-2 ring-emerald-500/20' : ''
                }`}
              >
                {/* Speaker pill notch */}
                <div className="w-7 h-0.5 bg-slate-300 rounded-full" />

                {/* Inner Screen Content */}
                <div className="flex flex-col items-center justify-center my-auto">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1.5 transition-colors duration-500 ${
                      isPM
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Brain className="w-6 h-6" />
                  </div>
                  <div className="text-[10px] font-bold tracking-wider uppercase text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                    Idea
                  </div>
                </div>

                {/* Home Indicator line */}
                <div className="w-8 h-0.5 bg-slate-300 rounded-full" />
              </div>

              {/* Caption below device */}
              <div className="mt-2.5 text-xs text-slate-500 font-medium">
                Your idea
              </div>
            </div>

            {/* 2. Middle: Increased Size Free-floating Scatter Dots */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full h-56 sm:h-64 overflow-hidden">
                {/* Target Circle (Appears when PM Web Solutions is active) */}
                <div
                  className={`absolute transition-all duration-700 ease-out flex flex-col items-center justify-center pointer-events-none ${
                    isPM
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-75'
                  }`}
                  style={{
                    left: '54%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '190px',
                    height: '190px',
                  }}
                >
                  <span className="absolute -top-4 text-xs font-bold text-[#15803d] tracking-tight">
                    The right people
                  </span>
                  <div className="w-full h-full rounded-full border border-dashed border-slate-400/80" />
                </div>

                {/* The Dot Matrix with enlarged dots */}
                {DOTS.map((dot) => {
                  let dotColor = 'bg-[#cbd5e1]' // default light grey

                  if (dot.type === 'grey') {
                    dotColor = 'bg-[#94a3b8]' // medium grey
                  } else if (dot.type === 'dark') {
                    dotColor = 'bg-[#111827]' // dark black dot remains black
                  } else if (dot.type === 'solitary-green') {
                    dotColor = 'bg-[#15803d]' // the already green dot
                  }

                  const isFadedOutside = isPM && !dot.inTargetCircle
                  const isAlreadyGreenDot = dot.type === 'solitary-green'
                  const isGlowGreen = isPM && isAlreadyGreenDot

                  return (
                    <span
                      key={dot.id}
                      style={{
                        left: `${dot.x}%`,
                        top: `${dot.y}%`,
                        width: `${dot.size}px`,
                        height: `${dot.size}px`,
                      }}
                      className={`absolute rounded-full transition-all duration-500 ease-out ${dotColor} ${
                        isFadedOutside ? 'opacity-35' : 'opacity-100'
                      } ${
                        isGlowGreen
                          ? 'scale-150 ring-8 ring-emerald-400/50 shadow-[0_0_22px_rgba(16,185,129,0.85)] z-10 animate-pulse'
                          : ''
                      }`}
                    />
                  )
                })}
              </div>
            </div>

            {/* 3. Right: Clean Checklist (with glowing green ticks) */}
            <div className="lg:col-span-4 flex flex-col justify-center pl-0 lg:pl-3">
              <div className="divide-y divide-slate-200/70 border-y border-slate-200/70">
                {features.map((feat, idx) => {
                  const isTickGreen = activeTickIndices.includes(idx)

                  return (
                    <div
                      key={idx}
                      className="py-3.5 flex items-start gap-3.5 transition-colors duration-300"
                    >
                      {/* Check/Cross Icon: glows when green */}
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 ${
                          isTickGreen
                            ? 'bg-[#15803d] text-white shadow-lg shadow-emerald-500/50 ring-4 ring-emerald-400/40 scale-105'
                            : 'bg-[#ebeef1] text-slate-400'
                        }`}
                      >
                        {isTickGreen ? (
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        ) : (
                          <X className="w-3.5 h-3.5 stroke-[2.5]" />
                        )}
                      </div>

                      {/* Text */}
                      <div>
                        <div className="text-sm sm:text-base font-bold text-[#111827] leading-snug">
                          {feat.title}
                        </div>
                        <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 mt-1">
                          {feat.tag}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Full-Width Bottom Bar: Left Text & Legend | Right Blue Button (separator removed) */}
          <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            {/* Left: Dynamic Headline + Dot Legend */}
            <div>
              <div className="text-base sm:text-lg font-bold text-[#111827] mb-2 transition-all duration-300">
                {isPM ? (
                  <span className="text-[#15803d]">
                    To scale your idea and make it profitable
                  </span>
                ) : (
                  <span>Work only to Develop your idea</span>
                )}
              </div>

              {/* Dot Legend with enlarged indicator dots */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#cbd5e1] shrink-0" />
                  <span>Freelancers</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#94a3b8] shrink-0" />
                  <span>Local Cheap IT Solutions</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-3 h-3 rounded-full shrink-0 transition-colors duration-300 ${
                      isPM ? 'bg-[#15803d]' : 'bg-[#111827]'
                    }`}
                  />
                  <span className={isPM ? 'text-[#15803d] font-semibold' : ''}>
                    Idea to Solutions Companies
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Blue CTA Button (Tell your idea now →) */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={onOpenModal}
                className="w-full sm:w-auto px-8 py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 bg-[#0070F3] hover:bg-[#005cd2] text-white shadow-sm hover:shadow-md active:scale-95"
              >
                <span>Tell your idea now</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics / Proof Stats (matching the exact .ms structure and sizing from the site) */}
        <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row items-center sm:items-start justify-center gap-10 sm:gap-20 lg:gap-28">
          <div className="ms text-left min-w-[140px] reveal-on-scroll reveal-delay-100">
            <b className="block text-3xl sm:text-[42px] lg:text-[46px] font-bold text-[#111827] tracking-[-0.03em] leading-none">
              ₹10L+
            </b>
            <span className="block text-[13.5px] sm:text-[14px] text-[#6b7280] font-normal mt-2 tracking-normal">
              Ad spend managed
            </span>
          </div>

          <div className="ms text-left min-w-[140px] reveal-on-scroll reveal-delay-200">
            <b className="block text-3xl sm:text-[42px] lg:text-[46px] font-bold text-[#111827] tracking-[-0.03em] leading-none">
              50+
            </b>
            <span className="block text-[13.5px] sm:text-[14px] text-[#6b7280] font-normal mt-2 tracking-normal">
              Brands scaled
            </span>
          </div>

          <div className="ms text-left min-w-[140px] reveal-on-scroll reveal-delay-300">
            <b className="block text-3xl sm:text-[42px] lg:text-[46px] font-bold text-[#111827] tracking-[-0.03em] leading-none">
              5 Yrs
            </b>
            <span className="block text-[13.5px] sm:text-[14px] text-[#6b7280] font-normal mt-2 tracking-normal">
              Industry experience
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
