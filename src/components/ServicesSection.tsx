import React, { useState, useEffect, useRef } from 'react'
import {
  Plus,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import { SoftwareArchitectureAnimation } from './SoftwareArchitectureAnimation'
import { OptimizedImage } from './OptimizedImage'

export const ServicesSection: React.FC = () => {
  // Track expanded explanation state for each card independently
  const [expandedCards, setExpandedCards] = useState<{ [key: number]: boolean }>({})

  const toggleCard = (id: number) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  // Section reference for Scroll-Triggered animations
  const sectionRef = useRef<HTMLElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  // SEO animated rank: genuinely climbs step-by-step (#4 -> #3 -> #2 -> #1 Top Rank) once on scroll
  const [seoRankStep, setSeoRankStep] = useState(0) // 0 = rank 4, 1 = rank 3, 2 = rank 2, 3 = rank 1

  // Phone notifications unstack automatically once on scroll
  const [phoneUnstacked, setPhoneUnstacked] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          // 1. Phone notification unstack animation
          setTimeout(() => setPhoneUnstacked(true), 400)
          // 2. SEO rank physical smooth climb: #4 -> #3 -> #2 -> #1 (runs once, locks at #1 permanently)
          setTimeout(() => setSeoRankStep(1), 700)
          setTimeout(() => setSeoRankStep(2), 1400)
          setTimeout(() => setSeoRankStep(3), 2100)
        }
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  // Dynamic Live Clock for Application Development phone screen
  const [currentDateTime, setCurrentDateTime] = useState(() => {
    const now = new Date()
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const day = days[now.getDay()]
    const date = now.getDate()
    const month = months[now.getMonth()]

    let hours = now.getHours()
    const minutes = now.getMinutes()
    const ampm = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
    const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`

    return {
      dateStr: `${day} ${date} ${month}`,
      timeStr: `${hours}:${minutesStr} ${ampm}`,
    }
  })

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const day = days[now.getDay()]
      const date = now.getDate()
      const month = months[now.getMonth()]

      let hours = now.getHours()
      const minutes = now.getMinutes()
      const ampm = hours >= 12 ? 'PM' : 'AM'
      hours = hours % 12 || 12
      const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`

      setCurrentDateTime({
        dateStr: `${day} ${date} ${month}`,
        timeStr: `${hours}:${minutesStr} ${ampm}`,
      })
    }

    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="section services accent-blue py-20 px-4 sm:px-6 bg-white relative" id="services" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header: Centered blue 'Services.' with bold dark subtitle */}
        <div className="text-center mb-12 sm:mb-16 reveal-on-scroll">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0066FF] tracking-tight mb-2 sm:mb-3">
            Services.
          </h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111827] tracking-tight">
            Every channel, fully optimised.
          </p>
        </div>

        {/* Bento Grid: Asymmetric 3-column layout matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          
          {/* =========================================================================
              CARD 1: Digital Marketing (Spans 2 columns wide on row 1)
              Features animated trend increase curve & glowing dot
              ========================================================================= */}
          <div className="md:col-span-2 bg-[#f8f9fa] rounded-[32px] p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all duration-300 reveal-on-scroll">
            <div>
              {/* Header: Label and top-right (+) button */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm sm:text-base font-semibold text-slate-700">Digital Marketing</span>
                <button
                  type="button"
                  onClick={() => toggleCard(1)}
                  aria-expanded={expandedCards[1]}
                  aria-label="More about Digital Marketing"
                  className="w-8 h-8 rounded-full border border-blue-400/50 bg-white flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all duration-200 shadow-2xs cursor-pointer"
                >
                  <Plus
                    className={`w-4 h-4 stroke-[2.5] transition-transform duration-300 ${
                      expandedCards[1] ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight mb-4">
                Every rupee, tied to revenue.
              </h3>

              {/* Expandable Explanation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out text-sm text-slate-600 leading-relaxed ${
                  expandedCards[1] ? 'max-h-40 opacity-100 mb-5' : 'max-h-0 opacity-0'
                }`}
              >
                Full-funnel paid media strategy built around revenue outcomes. We treat your budget like it's our own — with zero tolerance for wasted spend, hyper-targeted audience modeling, and real-time ROAS attribution.
              </div>
            </div>

            {/* Visual Scene: Spend vs Revenue Graph with LIVE TREND INCREASE ANIMATION */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/70 shadow-xs mt-2">
              <div className="flex items-center justify-between mb-2 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Live ROAS Trajectory
                </span>
                <span className="text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full font-bold">
                  +380% Surging Revenue
                </span>
              </div>

              <div className="relative w-full h-32 sm:h-36">
                <svg viewBox="0 0 640 120" className="w-full h-full overflow-visible">
                  {/* Subtle Grid Guidelines */}
                  <path d="M0 30H640M0 60H640M0 90H640" stroke="#f1f5f9" strokeWidth="1.5" strokeDasharray="4 4" />
                  {/* Controlled Flat Spend Line */}
                  <path d="M14.2 98C213.3 96 426.7 94 625.8 92" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6 6" />
                  {/* Surging Revenue Line with Dynamic Draw Animation (triggers once on scroll) */}
                  <path
                    d="M14.2 104C124.4 100 177.8 86 248.9 80S373.3 52 444.4 44S568.9 22 625.8 14"
                    fill="none"
                    stroke="#0066FF"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className={hasAnimated ? 'animate-trend-line-once' : ''}
                    style={{
                      strokeDasharray: 650,
                      strokeDashoffset: hasAnimated ? 0 : 650,
                      transition: hasAnimated ? undefined : 'none',
                    }}
                  />
                  {/* Glowing Apex Dot with Pulse Animation (reveals once on scroll) */}
                  <circle
                    cx="625.8"
                    cy="14"
                    r="5"
                    fill="#0066FF"
                    className={hasAnimated ? 'animate-trend-dot-once' : 'opacity-0'}
                  />
                  <circle
                    cx="625.8"
                    cy="14"
                    r="11"
                    fill="#0066FF"
                    opacity="0.3"
                    className={hasAnimated ? 'animate-trend-dot-once' : 'opacity-0'}
                  />
                </svg>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-0.5 bg-slate-400"></span>
                  Spend
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-0.5 bg-[#0066FF]"></span>
                  Revenue (Live Trend)
                </span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              CARD 2: Application Development (Spans 1 column & 2 rows - Large Modern Phone)
              Features REAL mobile app UI screenshot asset from web
              ========================================================================= */}
          <div className="md:col-span-1 md:row-span-2 bg-[#f8f9fa] rounded-[32px] p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all duration-300 reveal-on-scroll reveal-delay-100">
            <div>
              {/* Header: Label and top-right (+) button */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm sm:text-base font-semibold text-slate-700">Application Development</span>
                <button
                  type="button"
                  onClick={() => toggleCard(2)}
                  aria-expanded={expandedCards[2]}
                  aria-label="More about Application Development"
                  className="w-8 h-8 rounded-full border border-blue-400/50 bg-white flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all duration-200 shadow-2xs cursor-pointer"
                >
                  <Plus
                    className={`w-4 h-4 stroke-[2.5] transition-transform duration-300 ${
                      expandedCards[2] ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight mb-4">
                The UI that attracts and converts.
              </h3>

              {/* Expandable Explanation: How UI % converts users to subscription */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out text-sm text-slate-600 leading-relaxed ${
                  expandedCards[2] ? 'max-h-56 opacity-100 mb-5' : 'max-h-0 opacity-0'
                }`}
              >
                A friction-free, user-attracting UI directly impacts revenue: research proves applications with intuitive UX convert up to 40% more visitors into active paying subscribers. We design engaging, high-retention mobile and web interfaces where every micro-interaction is optimized to eliminate churn and maximize recurring lifetime revenue.
              </div>
            </div>

            {/* Visual Scene: Aceternity Phone Screen requested by User with increased height & hover notification animation */}
            <div className="flex h-full min-h-0 w-full flex-col items-center justify-center pt-2 pb-2">
              <div className="relative mx-auto w-[184px] scale-105 sm:scale-110 my-4 sm:my-6 group/phone cursor-pointer transition-transform duration-300">
                {/* Side volume buttons */}
                <div className="absolute top-24 -left-[3px] flex flex-col gap-2 z-10">
                  <div className="h-3 w-[3px] rounded-l-sm bg-neutral-400 shadow-[0px_0px_1px_0px_rgba(82,82,82,1)]" />
                  <div className="h-5 w-[3px] rounded-l-sm bg-neutral-400 shadow-[0px_0px_1px_0px_rgba(82,82,82,1)]" />
                  <div className="h-5 w-[3px] rounded-l-sm bg-neutral-400 shadow-[0px_0px_1px_0px_rgba(82,82,82,1)]" />
                </div>
                {/* Side power button */}
                <div className="absolute top-32 -right-[3px] z-10">
                  <div className="h-8 w-[3px] rounded-r-sm bg-neutral-400 shadow-[0px_0px_1px_0px_rgba(82,82,82,1)]" />
                </div>
                {/* Phone Chassis with increased height */}
                <div className="overflow-visible rounded-3xl bg-neutral-100 p-1 shadow-sm ring-2 ring-black/25 shadow-black/15 group-hover/phone:ring-black/40 group-hover/phone:shadow-md transition-all duration-300">
                  <div className="relative h-[375px] w-full rounded-[1.35rem] bg-neutral-900 overflow-hidden">
                    {/* Ocean waves wallpaper */}
                    <div className="absolute inset-0 overflow-hidden rounded-[1.35rem]">
                      <OptimizedImage
                        alt="Ocean waves wallpaper"
                        className="object-cover object-center w-full h-full absolute inset-0 transition-transform duration-700 group-hover/phone:scale-105"
                        src="/services/ocean-wallpaper.jpg"
                      />
                    </div>
                    {/* Screen Overlays */}
                    <div className="absolute inset-0 z-10 overflow-visible">
                      {/* Top Status & Dynamic Island */}
                      <div className="absolute inset-x-0 top-0 z-10 px-2 pt-2">
                        <div className="relative flex h-7 items-center justify-center">
                          {/* Dynamic Island (Static clean iPhone pill notch) */}
                          <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-4 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-end rounded-full bg-neutral-950 ring-1 ring-black/40 shadow-sm">
                            <div className="mr-1.5 size-2 rounded-full bg-neutral-800 ring-1 ring-neutral-700/80" />
                          </div>
                          {/* Status Icons */}
                          <div className="pointer-events-none absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-0.5" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-2 shrink-0 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]" aria-hidden="true">
                              <path d="M16.7348 3.48236C16.6667 3.7367 16.6667 4.04669 16.6667 4.66667V20.4C16.6667 20.9601 16.6667 21.2401 16.7757 21.454C16.8716 21.6422 17.0245 21.7951 17.2127 21.891C17.4266 22 17.7066 22 18.2667 22H18.8C19.9201 22 20.4802 22 20.908 21.782C21.2843 21.5903 21.5903 21.2843 21.782 20.908C22 20.4802 22 19.9201 22 18.8V4.66667C22 4.04669 22 3.7367 21.9319 3.48236C21.7469 2.79218 21.2078 2.25308 20.5177 2.06815C20.2633 2 19.9533 2 19.3334 2C18.7134 2 18.4034 2 18.149 2.06815C17.4589 2.25308 16.9198 2.79218 16.7348 3.48236Z" fill="currentColor" />
                              <path d="M9.33331 10.6667C9.33331 10.0467 9.33331 9.7367 9.40146 9.48236C9.5864 8.79218 10.1255 8.25308 10.8157 8.06815C11.07 8 11.38 8 12 8C12.62 8 12.93 8 13.1843 8.06815C13.8745 8.25308 14.4136 8.79218 14.5985 9.48236C14.6666 9.7367 14.6666 10.0467 14.6666 10.6667V20.4C14.6666 20.9601 14.6666 21.2401 14.5577 21.454C14.4618 21.6422 14.3088 21.7951 14.1206 21.891C13.9067 22 13.6267 22 13.0666 22H10.9333C10.3733 22 10.0932 22 9.87932 21.891C9.69116 21.7951 9.53818 21.6422 9.44231 21.454C9.33331 21.2401 9.33331 20.9601 9.33331 20.4V10.6667Z" fill="currentColor" />
                              <path d="M2 16.6667C2 16.0467 2 15.7367 2.06815 15.4824C2.25308 14.7922 2.79218 14.2531 3.48236 14.0681C3.7367 14 4.04669 14 4.66667 14C5.28665 14 5.59664 14 5.85097 14.0681C6.54116 14.2531 7.08025 14.7922 7.26519 15.4824C7.33333 15.7367 7.33333 16.0467 7.33333 16.6667V20.4C7.33333 20.9601 7.33333 21.2401 7.22434 21.454C7.12847 21.6422 6.97549 21.7951 6.78732 21.891C6.57341 22 6.29339 22 5.73333 22H5.2C4.0799 22 3.51984 22 3.09202 21.782C2.71569 21.5903 2.40973 21.2843 2.21799 20.908C2 20.4802 2 19.9201 2 18.8V16.6667Z" fill="currentColor" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="11" viewBox="0 0 15 11" fill="none" className="size-2 w-auto shrink-0" aria-hidden="true">
                              <path d="M7.50002 11C7.41499 11 7.32996 10.9763 7.24493 10.929C7.16415 10.8817 7.05999 10.7934 6.93245 10.6643L5.35728 9.13439C5.29776 9.07414 5.2595 9.00959 5.24249 8.94073C5.22974 8.86757 5.24249 8.79871 5.28076 8.73415C5.51459 8.41999 5.82707 8.15747 6.2182 7.9466C6.61359 7.73142 7.04086 7.62383 7.50002 7.62383C7.94642 7.62383 8.36306 7.72496 8.74994 7.92723C9.13682 8.1295 9.44718 8.37911 9.68101 8.67606C9.74053 8.74922 9.76391 8.82883 9.75116 8.91491C9.74266 9.00098 9.70652 9.07414 9.64275 9.13439L8.06758 10.6643C7.94004 10.7934 7.83375 10.8817 7.74873 10.929C7.66795 10.9763 7.58504 11 7.50002 11ZM3.68009 7.38498L2.66612 6.38439C2.60234 6.31984 2.56833 6.24883 2.56408 6.17136C2.55983 6.08959 2.58534 6.01428 2.64061 5.94542C2.98072 5.53658 3.40162 5.17508 3.90329 4.86092C4.40496 4.54245 4.9619 4.29284 5.57411 4.11209C6.19057 3.93134 6.83254 3.84096 7.50002 3.84096C8.16749 3.84096 8.80734 3.93134 9.41954 4.11209C10.0318 4.29284 10.5887 4.54245 11.0904 4.86092C11.5963 5.17508 12.0172 5.53658 12.353 5.94542C12.4126 6.01428 12.4381 6.08959 12.4296 6.17136C12.4253 6.25313 12.3913 6.32414 12.3275 6.38439L11.3136 7.38498C11.2328 7.46244 11.1456 7.50117 11.0521 7.50117C10.9628 7.50117 10.882 7.46244 10.8098 7.38498C10.4059 6.95031 9.91059 6.59527 9.32389 6.31984C8.74144 6.04441 8.13348 5.90884 7.50002 5.91315C6.87505 5.90884 6.26922 6.04225 5.68252 6.31338C5.10007 6.5802 4.61115 6.92879 4.21577 7.35915C4.13924 7.44523 4.04996 7.49257 3.94793 7.50117C3.85014 7.50548 3.76086 7.46674 3.68009 7.38498ZM1.00167 4.70599L0.10249 3.77641C0.0387186 3.70755 0.00470696 3.63224 0.000455513 3.55047C-0.00379594 3.4644 0.0217128 3.38908 0.0769816 3.32453C0.591407 2.67469 1.23975 2.10016 2.02202 1.60094C2.80429 1.09742 3.66308 0.70579 4.5984 0.426056C5.53797 0.142019 6.50518 0 7.50002 0C8.4906 0 9.45568 0.142019 10.3953 0.426056C11.3348 0.710094 12.1936 1.10172 12.9716 1.60094C13.7539 2.10016 14.4022 2.67469 14.9167 3.32453C14.9762 3.38908 15.0038 3.4644 14.9996 3.55047C14.9996 3.63224 14.9656 3.70755 14.8975 3.77641L13.992 4.69308C13.9197 4.76624 13.8347 4.80497 13.7369 4.80927C13.6391 4.81358 13.5541 4.77915 13.4818 4.70599C12.6995 3.85387 11.7982 3.20833 10.7779 2.76937C9.76179 2.3261 8.66916 2.10446 7.50002 2.10446C6.33937 2.10446 5.251 2.3261 4.2349 2.76937C3.2188 3.20833 2.31537 3.85172 1.5246 4.69953C1.45233 4.777 1.36517 4.81788 1.26314 4.82218C1.16535 4.82218 1.0782 4.78345 1.00167 4.70599Z" fill="white" fillOpacity="0.85" />
                            </svg>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-2 shrink-0 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]" aria-hidden="true">
                              <path fillRule="evenodd" clipRule="evenodd" d="M7.96449 5H14.0355C14.9373 4.99999 15.6647 4.99999 16.2567 5.04038C16.8654 5.08191 17.4037 5.16948 17.9134 5.3806C19.1386 5.88807 20.1119 6.86144 20.6194 8.08658C20.7447 8.38904 20.8265 8.70157 20.8809 9.03291C20.972 9.04524 21.0609 9.06211 21.147 9.08519C22.0098 9.31635 22.6836 9.99022 22.9148 10.853C23.0013 11.1758 23.0007 11.5382 23.0001 11.9069L23 12L23.0001 12.0931C23.0007 12.4618 23.0013 12.8242 22.9148 13.147C22.6836 14.0098 22.0098 14.6836 21.147 14.9148C21.0609 14.9379 20.972 14.9548 20.8809 14.9671C20.8265 15.2984 20.7447 15.611 20.6194 15.9134C20.1119 17.1386 19.1386 18.1119 17.9134 18.6194C17.4037 18.8305 16.8654 18.9181 16.2567 18.9596C15.6647 19 14.9373 19 14.0356 19H7.96448C7.06274 19 6.3353 19 5.74331 18.9596C5.13456 18.9181 4.59628 18.8305 4.08658 18.6194C2.86144 18.1119 1.88807 17.1386 1.3806 15.9134C1.16948 15.4037 1.08191 14.8654 1.04038 14.2567C0.999989 13.6647 0.999994 12.9373 1 12.0355V11.9645C0.999994 11.0627 0.999989 10.3353 1.04038 9.74331C1.08191 9.13456 1.16948 8.59628 1.3806 8.08658C1.88807 6.86144 2.86144 5.88807 4.08658 5.3806C4.59628 5.16948 5.13456 5.08191 5.74331 5.04038C6.33531 4.99999 7.06273 4.99999 7.96449 5ZM7 10C7 9.44772 6.55228 9 6 9C5.44772 9 5 9.44772 5 10V14C5 14.5523 5.44772 15 6 15C6.55228 15 7 14.5523 7 14V10Z" fill="currentColor" />
                            </svg>
                          </div>
                        </div>
                        {/* Live Clock & Date matching current time and date */}
                        <div className="pointer-events-none mt-7 flex flex-col items-center text-center font-body">
                          <p className="text-[11px] font-medium leading-tight tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
                            {currentDateTime.dateStr}
                          </p>
                          <p className="mt-0.5 text-[23px] font-semibold leading-none tracking-tight text-white tabular-nums drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">
                            {currentDateTime.timeStr}
                          </p>
                        </div>
                      </div>

                      {/* Bottom Stacked Notifications with Interactive Unstack Hover Animation */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center overflow-visible">
                        <div
                          className="pointer-events-none mx-auto flex max-w-none shrink-0 flex-col items-stretch px-1 pb-2"
                          style={{ transformOrigin: 'center bottom', width: '172px' }}
                        >
                          {/* Notification 1: Parth pushed to prod (with user's uploaded photo) */}
                          <div
                            className={`relative z-20 w-full rounded-xl border border-white/35 bg-white/10 ring-1 ring-white/15 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${
                              phoneUnstacked
                                ? '-translate-y-1 shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
                                : 'shadow-[0_8px_32px_rgba(0,0,0,0.18)] group-hover/phone:-translate-y-1 group-hover/phone:shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
                            }`}
                          >
                            <div className="flex gap-2 p-2">
                              <div className="relative shrink-0">
                                <div className="relative size-8 overflow-visible">
                                  <span className="absolute -right-1 -top-1 z-20 flex h-[14px] min-w-[14px] items-center justify-center rounded-full bg-red-500 px-0.5 text-[8px] font-bold leading-none text-white shadow-sm ring-2 ring-white/90 group-hover/phone:scale-110 group-hover/phone:animate-pulse transition-transform duration-300">
                                    2
                                  </span>
                                  <OptimizedImage
                                    alt="Parth"
                                    width={32}
                                    height={32}
                                    className="size-8 rounded-full object-cover ring-1 ring-white/30"
                                    src="/services/parth.png"
                                  />
                                  <div className="absolute -bottom-0.5 -right-0.5 flex size-[14px] items-center justify-center rounded-full bg-white/95 shadow-md ring-1 ring-black/15">
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-[9px] text-[#4A154B]">
                                      <path fill="currentColor" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834V5.042zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.527 2.527 0 0 1 2.52-2.52h6.313A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div className="min-w-0 flex-1 self-center text-left">
                                <p className="text-[10px] font-semibold leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                                  Parth
                                </p>
                                <p className="mt-1 text-[10px] font-medium leading-snug text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                                  Pushed to prod
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Notification 2: Vercel Deployed (Unstacks automatically on scroll or hover) */}
                          <div
                            className={`relative z-10 w-full rounded-xl border border-white/35 bg-white/10 ring-1 ring-white/15 backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ease-out ${
                              phoneUnstacked
                                ? 'mt-1.5 scale-100 opacity-100 shadow-[0_8px_28px_rgba(0,0,0,0.22)]'
                                : '-mt-10 scale-[0.93] opacity-90 shadow-[0_8px_32px_rgba(0,0,0,0.18)] group-hover/phone:mt-1.5 group-hover/phone:scale-100 group-hover/phone:opacity-100 group-hover/phone:shadow-[0_8px_28px_rgba(0,0,0,0.22)]'
                            }`}
                            style={{ transformOrigin: 'center bottom' }}
                          >
                            <div className="flex gap-2 p-2">
                              <div className="relative shrink-0">
                                <div className="relative size-8 overflow-visible">
                                  <div className="flex size-8 items-center justify-center rounded-full bg-black ring-1 ring-white/25">
                                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3.5 text-white">
                                      <path d="M12 1.5L22.5 22.5H1.5L12 1.5Z" />
                                    </svg>
                                  </div>
                                  <div className="absolute -bottom-0.5 -right-0.5 flex size-[14px] items-center justify-center rounded-full bg-white/95 shadow-md ring-1 ring-black/15">
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-[9px]">
                                      <path fill="#EA4335" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                      <path fill="#4285F4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div className="min-w-0 flex-1 self-center text-left">
                                <p className="text-[10px] font-semibold leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">Vercel</p>
                                <p className="mt-1 text-[10px] font-medium leading-snug text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">Deployed!!</p>
                              </div>
                            </div>
                          </div>

                          {/* Notification 3: Dynamic Live Alert with PM Web Solutions Logo (Reveals automatically on scroll or hover) */}
                          <div
                            className={`overflow-hidden transition-all duration-500 ease-out ${
                              phoneUnstacked
                                ? 'max-h-16 opacity-100 mt-1.5'
                                : 'max-h-0 opacity-0 group-hover/phone:max-h-16 group-hover/phone:opacity-100 group-hover/phone:mt-1.5'
                            }`}
                          >
                            <div className="relative z-0 w-full rounded-xl border border-white/35 bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.18)] ring-1 ring-white/15 backdrop-blur-xl backdrop-saturate-150 p-2 flex items-center gap-2">
                              <div className="relative shrink-0 size-8 rounded-full bg-white p-1 flex items-center justify-center ring-1 ring-white/30 shadow-sm overflow-hidden">
                                <OptimizedImage
                                  src="/logo.png"
                                  alt="PM Web Solutions"
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div className="min-w-0 flex-1 self-center text-left">
                                <p className="text-[10px] font-semibold leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                                  PM Web Solutions
                                </p>
                                <p className="mt-1 text-[10px] font-medium leading-snug text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] truncate whitespace-nowrap">
                                  +40% conversion live
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Home indicator bar */}
                      <div className="absolute inset-x-0 bottom-2 mx-auto h-1 w-10 rounded-full bg-neutral-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              CARD 3: AI Development (Real ORBIT AI Platform Dashboard Asset)
              ========================================================================= */}
          <div className="md:col-span-1 bg-[#f8f9fa] rounded-[32px] p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all duration-300 reveal-on-scroll">
            <div>
              {/* Header: Label and top-right (+) button */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">AI Development</span>
                <button
                  type="button"
                  onClick={() => toggleCard(3)}
                  aria-expanded={expandedCards[3]}
                  aria-label="More about AI Development"
                  className="w-8 h-8 rounded-full border border-blue-400/50 bg-white flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all duration-200 shadow-2xs cursor-pointer"
                >
                  <Plus
                    className={`w-4 h-4 stroke-[2.5] transition-transform duration-300 ${
                      expandedCards[3] ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight mb-4">
                Intelligent systems that think and adapt.
              </h3>

              {/* Expandable Explanation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out text-sm text-slate-600 leading-relaxed ${
                  expandedCards[3] ? 'max-h-40 opacity-100 mb-4' : 'max-h-0 opacity-0'
                }`}
              >
                Custom AI models, autonomous decision agents, and fine-tuned LLM pipelines engineered to automate workflows, personalize customer journeys, and unlock exponential scale.
              </div>
            </div>

            {/* Visual Scene: AI Development Pipeline Flow */}
            <div className="w-full flex-1 min-h-[220px] sm:min-h-[250px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs mt-3 bg-white flex items-center justify-center relative p-2 sm:p-3 group/ai">
              <img
                src="/services/ai-development.svg"
                alt="AI Development Pipeline Architecture"
                width={600}
                height={360}
                className="w-full h-full max-h-[260px] object-contain transition-transform duration-500 ease-out group-hover/ai:scale-[1.03]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* =========================================================================
              CARD 4: SEO (Dynamic Rank Climb Animation: #9 -> #1 Ranked)
              ========================================================================= */}
          <div className="md:col-span-1 bg-[#f8f9fa] rounded-[32px] p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all duration-300 reveal-on-scroll reveal-delay-100">
            <div>
              {/* Header: Label and top-right (+) button */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">SEO</span>
                <button
                  type="button"
                  onClick={() => toggleCard(4)}
                  aria-expanded={expandedCards[4]}
                  aria-label="More about SEO"
                  className="w-8 h-8 rounded-full border border-blue-400/50 bg-white flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all duration-200 shadow-2xs cursor-pointer"
                >
                  <Plus
                    className={`w-4 h-4 stroke-[2.5] transition-transform duration-300 ${
                      expandedCards[4] ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight mb-4">
                Visibility that compounds.
              </h3>

              {/* Expandable Explanation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out text-sm text-slate-600 leading-relaxed ${
                  expandedCards[4] ? 'max-h-40 opacity-100 mb-4' : 'max-h-0 opacity-0'
                }`}
              >
                Technical and programmatic SEO that compounds over time. We engineer organic search authority that captures high-intent traffic and ranks at the very top of Google permanently.
              </div>
            </div>

            {/* Visual Scene: Smooth Physical Rank Climbing Animation (#4 -> #3 -> #2 -> #1) */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs mt-2 relative overflow-hidden">
              <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider">
                <span className="text-slate-400">SERP Ranking Tracker</span>
                {seoRankStep === 3 ? (
                  <span className="text-emerald-600 font-bold flex items-center gap-1 animate-pulse">
                    <Sparkles className="w-3 h-3 text-emerald-500" /> Rank #1 Achieved
                  </span>
                ) : (
                  <span className="text-blue-600 font-bold flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3 text-blue-500 animate-bounce" /> Climbing #{4 - seoRankStep} → #1
                  </span>
                )}
              </div>

              {/* 4 Ranking Rows with Continuous Physical Vertical Glide */}
              <div className="relative h-[154px] w-full">
                {/* Competitor 1 */}
                <div
                  className="absolute inset-x-0 h-[34px] flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-50 text-slate-400 text-xs transition-transform duration-700 ease-out"
                  style={{ transform: `translateY(${seoRankStep >= 3 ? 40 : 0}px)` }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-slate-400 w-4">{seoRankStep >= 3 ? 2 : 1}</span>
                    <div className="h-2 w-28 bg-slate-200 rounded-full" />
                  </div>
                  <span className="text-[10px] text-slate-400">Position {seoRankStep >= 3 ? 2 : 1}</span>
                </div>

                {/* Competitor 2 */}
                <div
                  className="absolute inset-x-0 h-[34px] flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-50 text-slate-400 text-xs transition-transform duration-700 ease-out"
                  style={{ transform: `translateY(${seoRankStep >= 2 ? 80 : 40}px)` }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-slate-400 w-4">{seoRankStep >= 2 ? 3 : 2}</span>
                    <div className="h-2 w-24 bg-slate-200 rounded-full" />
                  </div>
                  <span className="text-[10px] text-slate-400">Position {seoRankStep >= 2 ? 3 : 2}</span>
                </div>

                {/* Competitor 3 */}
                <div
                  className="absolute inset-x-0 h-[34px] flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-50 text-slate-400 text-xs transition-transform duration-700 ease-out"
                  style={{ transform: `translateY(${seoRankStep >= 1 ? 120 : 80}px)` }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-slate-400 w-4">{seoRankStep >= 1 ? 4 : 3}</span>
                    <div className="h-2 w-20 bg-slate-200 rounded-full" />
                  </div>
                  <span className="text-[10px] text-slate-400">Position {seoRankStep >= 1 ? 4 : 3}</span>
                </div>

                {/* yourbrand.com: Smoothly glides vertically up from 120px -> 80px -> 40px -> 0px */}
                <div
                  className={`absolute inset-x-0 h-[34px] flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-700 ease-out z-10 ${
                    seoRankStep === 3
                      ? 'bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-400 shadow-sm scale-[1.01]'
                      : 'bg-blue-50/95 border border-blue-300 text-xs shadow-2xs'
                  }`}
                  style={{ transform: `translateY(${(3 - seoRankStep) * 40}px)` }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded-md font-bold text-[10px] flex items-center justify-center transition-colors duration-500 ${
                        seoRankStep === 3
                          ? 'bg-emerald-600 text-white font-extrabold text-[11px]'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      #{4 - seoRankStep}
                    </span>
                    <span className="font-bold text-slate-900 text-xs">yourbrand.com</span>
                  </div>

                  {seoRankStep === 3 ? (
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-white px-2 py-0.5 rounded shadow-2xs flex items-center gap-1 animate-pulse">
                      <Sparkles className="w-2.5 h-2.5 text-emerald-500" />
                      ★ Top Rank
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-blue-700 bg-white/90 px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                      <ArrowUpRight className="w-3 h-3 text-blue-600" /> Climbing ↑
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              CARD 5: Software Development (Real VS Code Enterprise Code Asset)
              ========================================================================= */}
          <div className="md:col-span-1 bg-[#f8f9fa] rounded-[32px] p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all duration-300 reveal-on-scroll">
            <div>
              {/* Header: Label and top-right (+) button */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">Software Development</span>
                <button
                  type="button"
                  onClick={() => toggleCard(5)}
                  aria-expanded={expandedCards[5]}
                  aria-label="More about Software Development"
                  className="w-8 h-8 rounded-full border border-blue-400/50 bg-white flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all duration-200 shadow-2xs cursor-pointer"
                >
                  <Plus
                    className={`w-4 h-4 stroke-[2.5] transition-transform duration-300 ${
                      expandedCards[5] ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight mb-4">
                Enterprise-grade code, built to scale.
              </h3>

              {/* Expandable Explanation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out text-sm text-slate-600 leading-relaxed ${
                  expandedCards[5] ? 'max-h-40 opacity-100 mb-4' : 'max-h-0 opacity-0'
                }`}
              >
                Custom cloud backends, microservice architectures, and mission-critical systems engineered for 99.99% uptime, strict compliance, and seamless horizontal scale.
              </div>
            </div>

            {/* Visual Scene: Enterprise Software Architecture Lottie 3D Stack */}
            <div className="w-full flex-1 min-h-[250px] sm:min-h-[280px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs mt-3 bg-white flex items-center justify-center relative p-2 sm:p-3">
              <SoftwareArchitectureAnimation className="w-full h-full max-h-[290px]" />
            </div>
          </div>

          {/* =========================================================================
              CARD 6: Startup Development / Website Development (Real SaaS Web App Asset)
              ========================================================================= */}
          <div className="md:col-span-2 bg-[#f8f9fa] rounded-[32px] p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all duration-300 reveal-on-scroll reveal-delay-100">
            <div>
              {/* Header: Label and top-right (+) button */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm sm:text-base font-semibold text-slate-700">
                  Startup Development / Website Development
                </span>
                <button
                  type="button"
                  onClick={() => toggleCard(6)}
                  aria-expanded={expandedCards[6]}
                  aria-label="More about Startup Development"
                  className="w-8 h-8 rounded-full border border-blue-400/50 bg-white flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all duration-200 shadow-2xs cursor-pointer"
                >
                  <Plus
                    className={`w-4 h-4 stroke-[2.5] transition-transform duration-300 ${
                      expandedCards[6] ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight mb-4">
                From raw idea to profitable launch.
              </h3>

              {/* Expandable Explanation */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out text-sm text-slate-600 leading-relaxed ${
                  expandedCards[6] ? 'max-h-40 opacity-100 mb-5' : 'max-h-0 opacity-0'
                }`}
              >
                Rapid MVP prototypes, high-converting web applications, and agile product development systems that allow founders to validate, launch, and monetize in weeks instead of months.
              </div>
            </div>

            {/* Visual Scene: Browser Window Mockup for PM Web Solutions */}
            <div className="w-full overflow-hidden pt-4 pb-0 rounded-2xl border border-slate-200/80 shadow-xs bg-[#f1f5f9]/70 mt-3 relative">
              <div className="h-full w-full overflow-hidden px-2 sm:px-6 pt-2 sm:pt-4 mask-b-from-90%">
                <div className="relative z-20 flex h-full w-full flex-col overflow-hidden rounded-t-xl bg-neutral-50 shadow-[0_24px_40px_-20px_rgba(38,38,43,0.30),0_10px_24px_0_rgba(38,38,43,0.06),0_1px_1px_0_rgba(38,38,43,0.16),0_0_0_1px_rgba(38,38,43,0.05),0_8px_14px_-10px_rgba(38,38,43,0.40)]">
                  {/* Browser Chrome Titlebar */}
                  <div className="flex h-6 shrink-0 items-center gap-2 overflow-hidden border-b border-black/6 px-3 pb-0 pt-2 bg-neutral-100/90">
                    <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
                      <span className="size-2 rounded-full bg-[#FF5F57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                      <span className="size-2 rounded-full bg-[#FFBD2E] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                      <span className="size-2 rounded-full bg-[#27C93F] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                    </div>
                    <div role="tablist" aria-label="Mock browser tabs" className="flex min-w-0 flex-1 items-end gap-0.5 pl-1">
                      <button
                        type="button"
                        className="relative z-10 flex min-w-0 max-w-[min(100%,13rem)] items-center gap-1.5 rounded-t-md border border-b-0 px-2.5 pt-1.5 pb-1 text-left border-black/7 bg-white shadow-2xs"
                        role="tab"
                        aria-selected="true"
                      >
                        <OptimizedImage
                          src="/logo.png"
                          alt="PM"
                          className="h-2.5 w-auto object-contain shrink-0"
                        />
                        <span className="truncate text-[8px] font-semibold leading-none text-neutral-800">
                          PM Web Solutions — High-Performance
                        </span>
                      </button>
                      <button
                        type="button"
                        className="relative flex min-w-0 max-w-[min(100%,10rem)] items-center gap-1 rounded-t-md border border-b-0 px-2 pt-1 pb-1 text-left border-transparent bg-neutral-200 hover:bg-[#d4d6da]"
                        role="tab"
                        aria-selected="false"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-2 shrink-0 text-neutral-600"
                          aria-hidden="true"
                        >
                          <path d="M15 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                          <path d="M6 3m0 3a3 3 0 0 1 3 -3h6a3 3 0 0 1 3 3v0a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3z" />
                          <path d="M9 9a3 3 0 0 0 0 6h3m-3 0a3 3 0 1 0 3 3v-15" />
                        </svg>
                        <span className="truncate text-[8px] font-medium leading-none text-neutral-600">
                          Home — Figma
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Browser Page Body */}
                  <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
                    <nav className="relative z-10 shrink-0 overflow-hidden px-2 pt-2 pb-1">
                      <div className="flex items-center justify-between overflow-hidden rounded-lg bg-white px-2 py-1.5 shadow-sm shadow-black/5 ring-1 ring-black/5">
                        <a className="flex shrink-0 items-center gap-1" href="#services">
                          <OptimizedImage
                            src="/logo.png"
                            alt="PM Web Solutions"
                            className="h-2.5 w-auto object-contain shrink-0"
                          />
                          <span className="font-display text-[8px] font-bold tracking-tight text-neutral-900">
                            PM Web Solutions
                          </span>
                        </a>
                        <div className="flex min-w-0 flex-1 items-center justify-center gap-0.5 px-1">
                          <div className="flex items-center gap-2">
                            <a
                              className="truncate font-medium text-[6px] text-neutral-700 hover:text-neutral-900"
                              href="#pricing"
                            >
                              Pricing
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="size-0.5 shrink-0 rounded-full bg-primary" />
                            <a
                              className="truncate font-medium text-[6px] text-neutral-700 hover:text-neutral-900"
                              href="#work"
                            >
                              Work
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="size-0.5 shrink-0 rounded-full bg-primary" />
                            <a
                              className="truncate font-medium text-[6px] text-neutral-700 hover:text-neutral-900"
                              href="#services"
                            >
                              Services
                            </a>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="flex cursor-pointer font-display items-center justify-center transition-all duration-200 active:scale-98 bg-gradient-to-b from-tertiary to-primary text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring ring-white/20 ring-inset ring-offset-2 ring-offset-primary hover:shadow-[0px_0px_20px_0px_rgba(255,255,255,0.4)_inset] hover:ring-white/40 shrink-0 rounded-md px-2 py-0.5 text-[6px] md:px-2"
                        >
                          Talk to us
                        </button>
                      </div>
                    </nav>

                    <div className="relative z-10 h-3 w-full shrink-0">
                      <div
                        className="[--color:var(--color-neutral-200)] absolute left-[calc(var(--offset)/2*-1)] h-[var(--height)] w-[calc(100%+var(--offset))] bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 top-1/2 -translate-y-1/2"
                        style={{
                          ['--background' as any]: '#ffffff',
                          ['--height' as any]: '1px',
                          ['--width' as any]: '5px',
                          ['--fade-stop' as any]: '90%',
                          ['--offset' as any]: '32px',
                          maskComposite: 'exclude',
                        }}
                      />
                    </div>

                    <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden">
                      <div className="relative w-3 shrink-0 self-stretch overflow-hidden">
                        <div
                          className="[--color:var(--color-neutral-200)] absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)] bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 right-0 left-auto"
                          style={{
                            ['--background' as any]: '#ffffff',
                            ['--height' as any]: '5px',
                            ['--width' as any]: '1px',
                            ['--fade-stop' as any]: '90%',
                            ['--offset' as any]: '36px',
                            maskComposite: 'exclude',
                          }}
                        />
                      </div>

                      <div className="min-h-0 min-w-0 flex-1 overflow-hidden px-3">
                        <div className="mx-auto flex max-w-[36ch] flex-col items-center gap-2 px-2 pb-3 pt-4 text-center">
                          <h2 className="max-w-[40ch] font-display text-[9px] font-semibold leading-snug tracking-tight text-balance text-neutral-700 sm:text-[10px] md:text-[11px]">
                            Exceptionally good-looking <br />
                            websites for{' '}
                            <span className="text-primary font-bold">startups and enterprises</span>
                          </h2>
                          <p className="mt-0.5 max-w-[56ch] text-pretty text-[6px] leading-relaxed text-neutral-500 sm:text-[7px] md:text-[8px]">
                            We build refined websites that convey your message clearly. With 12+ years of experience, we help you build landing pages your users stay on.
                          </p>
                          <div className="mt-1 flex flex-col items-center gap-1.5 sm:mt-1.5 sm:flex-row sm:gap-2">
                            <button
                              type="button"
                              className="flex cursor-pointer font-display items-center justify-center px-4 transition-all duration-200 active:scale-98 bg-gradient-to-b from-tertiary to-primary text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring ring-white/20 ring-inset ring-offset-2 ring-offset-primary hover:shadow-[0px_0px_20px_0px_rgba(255,255,255,0.4)_inset] hover:ring-white/40 rounded-lg py-1 text-[6px] md:text-[7px]"
                            >
                              <span className="inline-block">Talk to Parth</span>
                            </button>
                            <a
                              className="flex cursor-pointer font-display items-center justify-center px-4 transition-all duration-200 active:scale-98 shadow-sm shadow-black/10 ring-1 ring-black/10 bg-white text-black ring-offset-0 hover:bg-neutral-100 rounded-lg py-1 text-[6px] md:text-[7px]"
                              href="#work"
                            >
                              Explore work
                            </a>
                          </div>
                        </div>

                        <div className="relative z-10 h-3 w-full shrink-0">
                          <div
                            className="[--color:var(--color-neutral-200)] absolute left-[calc(var(--offset)/2*-1)] h-[var(--height)] w-[calc(100%+var(--offset))] bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 top-1/2 -translate-y-1/2"
                            style={{
                              ['--background' as any]: '#ffffff',
                              ['--height' as any]: '1px',
                              ['--width' as any]: '5px',
                              ['--fade-stop' as any]: '90%',
                              ['--offset' as any]: '32px',
                              maskComposite: 'exclude',
                            }}
                          />
                        </div>

                        <section className="overflow-hidden px-2 pb-3 pt-2" aria-label="Testimonials">
                          <div className="mx-auto grid max-w-none grid-cols-3 gap-1">
                            <article className="flex h-full min-h-0 flex-col rounded-sm bg-white p-2 shadow-sm shadow-black/10 ring-1 ring-black/10">
                              <blockquote className="flex min-h-0 flex-1 flex-col gap-2">
                                <div className="min-h-0 flex-1 space-y-1">
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-full" />
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-[94%]" />
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-[78%]" />
                                </div>
                                <footer className="mt-auto flex shrink-0 items-center gap-1.5 pt-0.5 sm:gap-2">
                                  <div className="mt-1.5 flex justify-center gap-1">
                                    <span className="flex h-5 min-w-13 items-center justify-center rounded-md bg-primary px-2">
                                      <span className="h-0.5 w-3 rounded-full bg-white" />
                                    </span>
                                    <span className="flex h-5 min-w-13 items-center justify-center rounded-md border border-neutral-200 bg-white px-2">
                                      <span className="h-0.5 w-3 rounded-full bg-neutral-300" />
                                    </span>
                                  </div>
                                </footer>
                              </blockquote>
                            </article>
                            <article className="flex h-full min-h-0 flex-col rounded-sm bg-white p-2 shadow-sm shadow-black/10 ring-1 ring-black/10">
                              <blockquote className="flex min-h-0 flex-1 flex-col gap-2">
                                <div className="min-h-0 flex-1 space-y-1">
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-[91%]" />
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-full" />
                                </div>
                                <footer className="mt-auto flex shrink-0 items-center gap-1.5 pt-0.5 sm:gap-2">
                                  <div className="mt-1.5 flex justify-center gap-1">
                                    <span className="flex h-5 min-w-13 items-center justify-center rounded-md bg-primary px-2">
                                      <span className="h-0.5 w-3 rounded-full bg-white" />
                                    </span>
                                    <span className="flex h-5 min-w-13 items-center justify-center rounded-md border border-neutral-200 bg-white px-2">
                                      <span className="h-0.5 w-3 rounded-full bg-neutral-300" />
                                    </span>
                                  </div>
                                </footer>
                              </blockquote>
                            </article>
                            <article className="flex h-full min-h-0 flex-col rounded-sm bg-white p-2 shadow-sm shadow-black/10 ring-1 ring-black/10">
                              <blockquote className="flex min-h-0 flex-1 flex-col gap-2">
                                <div className="min-h-0 flex-1 space-y-1">
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-full" />
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-[88%]" />
                                  <div className="h-2 rounded-full bg-neutral-100/95 w-[70%]" />
                                </div>
                                <footer className="mt-auto flex shrink-0 items-center gap-1.5 pt-0.5 sm:gap-2">
                                  <div className="mt-1.5 flex justify-center gap-1">
                                    <span className="flex h-5 min-w-13 items-center justify-center rounded-md bg-primary px-2">
                                      <span className="h-0.5 w-3 rounded-full bg-white" />
                                    </span>
                                    <span className="flex h-5 min-w-13 items-center justify-center rounded-md border border-neutral-200 bg-white px-2">
                                      <span className="h-0.5 w-3 rounded-full bg-neutral-300" />
                                    </span>
                                  </div>
                                </footer>
                              </blockquote>
                            </article>
                          </div>
                        </section>
                      </div>

                      <div className="relative w-3 shrink-0 self-stretch overflow-hidden">
                        <div
                          className="[--color:var(--color-neutral-200)] absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)] bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 left-0 right-auto"
                          style={{
                            ['--background' as any]: '#ffffff',
                            ['--height' as any]: '5px',
                            ['--width' as any]: '1px',
                            ['--fade-stop' as any]: '90%',
                            ['--offset' as any]: '36px',
                            maskComposite: 'exclude',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
