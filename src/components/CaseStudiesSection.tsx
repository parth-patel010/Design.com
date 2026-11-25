import React, { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

interface CaseStudy {
  id: string
  client: string
  industry: string
  country: string
  bigMetric: string
  subtitle: string
  detail: string
  fullStory: string
  badgeText: string
  type: 'funnel' | 'bar-compare' | 'horizontal-benchmark'
  chartData: {
    spendLabel?: string
    spendVal?: string
    returnLabel?: string
    returnVal?: string
    spendHeight?: string
    returnHeight?: string
    funnelRows?: { label: string; width: string; isGreen?: boolean; count: string }[]
    benchRows?: { label: string; width: string; isGreen?: boolean; note: string }[]
    comparisonFootnote?: string
  }
}

const caseStudiesData: CaseStudy[] = [
  {
    id: 'pashucare',
    client: 'PashuCare',
    industry: 'AgriTech',
    country: 'Rural India',
    bigMetric: '0 Tutorials',
    subtitle: 'Village-friendly intuitive UX',
    detail: 'Zero tutorial required for full app adoption',
    fullStory:
      'PashuCare needed a digital platform for rural livestock owners with varying literacy levels. We designed and built a 100% visual, icon-driven interface that eliminated all onboarding friction, enabling immediate, self-guided adoption without a single instructional video or user guide.',
    badgeText: 'DONE ✓',
    type: 'funnel',
    chartData: {
      funnelRows: [
        { label: 'Village farmers reached', width: 'w-28 sm:w-32', isGreen: false, count: '5,000+' },
        { label: 'Active daily users', width: 'w-20 sm:w-24', isGreen: false, count: '2,200+' },
        { label: 'Self-onboarded', width: 'w-14 sm:w-16', isGreen: false, count: '100%' },
        { label: 'Tutorials needed', width: 'w-7 sm:w-8', isGreen: true, count: '0' },
      ],
    },
  },
  {
    id: 'devicekart',
    client: 'DeviceKart',
    industry: 'ReCommerce',
    country: 'India',
    bigMetric: '3.4x Valuation',
    subtitle: 'Autonomous AI scale',
    detail: 'Outpaced market rivals with custom AI Agents',
    fullStory:
      'Facing fierce market competition, DeviceKart needed to accelerate pricing evaluations and trade-in workflows. We built and deployed custom autonomous AI agents that automated device valuations and customer qualification 24/7, driving their market valuation well beyond their competitors.',
    badgeText: 'DONE ✓',
    type: 'bar-compare',
    chartData: {
      spendLabel: 'Competitor',
      spendVal: '1.0x baseline',
      returnLabel: 'DeviceKart',
      returnVal: '3.4x lift',
      spendHeight: 'h-6',
      returnHeight: 'h-16',
    },
  },
  {
    id: 'eatnsay',
    client: 'Eatnsay',
    industry: 'FoodTech',
    country: 'India',
    bigMetric: '₹16 Lakh+',
    subtitle: 'Commercial revenue generated',
    detail: 'From 90% core product architecture shipped',
    fullStory:
      'Eatnsay had a bold business vision but required rapid, high-quality technical implementation. We engineered 90% of their full-stack business architecture from scratch, allowing them to launch swiftly and generate over ₹16 Lakh+ in verified commercial customer revenue.',
    badgeText: 'DONE ✓',
    type: 'bar-compare',
    chartData: {
      spendLabel: 'Pre-launch',
      spendVal: 'Idea stage',
      returnLabel: 'Revenue',
      returnVal: '₹16L+ generated',
      spendHeight: 'h-5',
      returnHeight: 'h-16',
    },
  },
  {
    id: 'platnium-fitness',
    client: 'Platnium Fitness',
    industry: 'Health & Fitness',
    country: 'India',
    bigMetric: '16.7x',
    subtitle: 'Return on ad spend',
    detail: '₹1.5 Lakh revenue from ₹9,000 Meta ads spend',
    fullStory:
      'Starting with a tight pilot monthly Meta ads budget of just ₹9,000, we hyper-targeted fitness enthusiasts with high-converting creative angles. The campaign yielded ₹1.5 Lakh in immediate membership signups, hitting an exceptional 16.7x return on ad spend.',
    badgeText: 'DONE ✓',
    type: 'bar-compare',
    chartData: {
      spendLabel: 'Spend',
      spendVal: '₹9K Meta ads',
      returnLabel: 'Revenue',
      returnVal: '₹1.5L revenue',
      spendHeight: 'h-5',
      returnHeight: 'h-18',
    },
  },
  {
    id: 'rabara-group',
    client: 'Rabara Group of India',
    industry: 'Conglomerate',
    country: 'India',
    bigMetric: '90+ Pages',
    subtitle: 'Enterprise corporate web platform',
    detail: 'Delivered at a fraction of competitor agency quotes',
    fullStory:
      'Rabara Group required an expansive, authoritative 90+ page enterprise web platform. Other agencies presented exorbitant pricing and rigid deliverables that fell short of expectations. PM Web Solutions stepped in with an affordable, high-speed engineering sprint, delivering all 90+ bespoke pages exceeding competitors in performance and design.',
    badgeText: 'DONE ✓',
    type: 'horizontal-benchmark',
    chartData: {
      benchRows: [
        {
          label: 'Other Agencies',
          width: 'w-48 sm:w-64',
          isGreen: false,
          note: 'Expensive quotes (₹4L - ₹6L+), slow 6-month timelines',
        },
        {
          label: 'PM Web Solutions',
          width: 'w-24 sm:w-32',
          isGreen: true,
          note: '90+ pages delivered fast, modern, and affordable',
        },
      ],
      comparisonFootnote:
        'Market quotes: ₹400K - ₹600K typical & rigid. Ours: 60% more affordable with complete custom design & superior speed.',
    },
  },
]

interface CaseStudiesSectionProps {
  onOpenModal?: () => void
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onOpenModal }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#F5F5F7] border-t border-slate-200/70 overflow-hidden font-sans"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 reveal-on-scroll">
          <span className="text-[#327C51] font-bold text-2xl sm:text-3xl tracking-tight block mb-2">
            Proof.
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#111827] tracking-tight leading-[1.15]">
            Results that speak for themselves.
          </h2>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 rounded-full border border-blue-600/80 bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-blue-600 shadow-xs hover:bg-blue-50 hover:border-blue-700 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <span>All Case Studies</span>
              <span className="text-xs sm:text-sm">→</span>
            </button>
          </div>
        </div>

        {/* 2-Column Responsive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {caseStudiesData.map((study, idx) => {
            const isFullWidth = study.id === 'rabara-group'
            const isExpanded = expandedId === study.id

            return (
              <div
                key={study.id}
                className={`${
                  isFullWidth ? 'md:col-span-2' : 'md:col-span-1'
                } bg-white rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group reveal-on-scroll ${
                  idx === 1 ? 'reveal-delay-100' : idx === 2 ? 'reveal-delay-200' : ''
                }`}
              >
                <div>
                  {/* Top Header: Client Info & DONE Badge */}
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-500 uppercase truncate">
                      {study.client} • {study.industry} • {study.country}
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold text-[#327C51] bg-[#327C51]/8 border border-[#327C51]/35 rounded-md px-2 py-0.5 shadow-2xs">
                      {study.badgeText}
                    </span>
                  </div>

                  {/* Main Card Body */}
                  <div className="pt-5 pb-2 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                    {/* Left: Metrics & Headlines */}
                    <div className="min-w-0 flex-1">
                      <div className="text-4xl sm:text-5xl font-extrabold text-[#327C51] tracking-tight tabular-nums">
                        {study.bigMetric}
                      </div>
                      <p className="mt-2 text-sm sm:text-base font-semibold text-slate-800 leading-snug">
                        {study.subtitle}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
                        {study.detail}
                      </p>
                    </div>

                    {/* Right: Data Visualization Widget */}
                    <div className="shrink-0 w-full sm:w-auto flex sm:justify-end items-end pt-2 sm:pt-0">
                      {/* TYPE 1: Funnel Bars (PashuCare) */}
                      {study.type === 'funnel' && study.chartData.funnelRows && (
                        <div className="flex flex-col gap-1.5 w-full sm:w-44">
                          {study.chartData.funnelRows.map((row, rIdx) => (
                            <div key={rIdx} className="flex items-center justify-between gap-2">
                              <span className="text-[9px] font-medium text-slate-400 truncate max-w-[85px]">
                                {row.label}
                              </span>
                              <div className="flex items-center gap-1.5 flex-1 justify-end">
                                <div
                                  className={`h-2 sm:h-2.5 rounded-sm transition-all duration-700 ease-out ${
                                    row.isGreen
                                      ? 'bg-[#327C51] shadow-2xs'
                                      : 'bg-[#C6C6CB]'
                                  } ${isInView ? row.width : 'w-0'}`}
                                />
                                <span
                                  className={`text-[9px] font-bold w-7 text-right ${
                                    row.isGreen ? 'text-[#327C51]' : 'text-slate-500'
                                  }`}
                                >
                                  {row.count}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* TYPE 2: Vertical Comparison Bars (DeviceKart, Eatnsay, Platnium Fitness) */}
                      {study.type === 'bar-compare' && (
                        <div className="flex items-end gap-5 h-20 px-2">
                          {/* Spend / Competitor Bar */}
                          <div className="flex flex-col items-center gap-1">
                            <div
                              className={`w-4 sm:w-5 bg-[#C6C6CB] rounded-t-sm transition-all duration-700 ease-out ${
                                isInView ? study.chartData.spendHeight : 'h-0'
                              }`}
                            />
                            <span className="text-[9px] font-medium text-slate-400 whitespace-nowrap">
                              {study.chartData.spendLabel}
                            </span>
                          </div>

                          {/* Revenue / Scale Bar */}
                          <div className="flex flex-col items-center gap-1">
                            <div
                              className={`w-5 sm:w-6 bg-[#327C51] rounded-t-sm transition-all duration-700 ease-out shadow-xs ${
                                isInView ? study.chartData.returnHeight : 'h-0'
                              }`}
                            />
                            <span className="text-[9px] font-bold text-[#327C51] whitespace-nowrap">
                              {study.chartData.returnLabel}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* TYPE 3: Horizontal Benchmark (Rabara Group of India - Full Width) */}
                      {study.type === 'horizontal-benchmark' && study.chartData.benchRows && (
                        <div className="flex flex-col gap-2 w-full sm:min-w-[280px]">
                          {study.chartData.benchRows.map((bRow, bIdx) => (
                            <div key={bIdx} className="flex flex-col gap-1">
                              <div className="flex items-center justify-between text-[10px]">
                                <span
                                  className={`font-semibold ${
                                    bRow.isGreen ? 'text-[#327C51]' : 'text-slate-500'
                                  }`}
                                >
                                  {bRow.label}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div
                                  className={`h-2.5 sm:h-3 rounded-full transition-all duration-700 ease-out ${
                                    bRow.isGreen
                                      ? 'bg-[#327C51] shadow-2xs'
                                      : 'bg-[#C6C6CB]'
                                  } ${isInView ? bRow.width : 'w-0'}`}
                                />
                                <span className="text-[9px] text-slate-500 hidden sm:inline-block">
                                  {bRow.note}
                                </span>
                              </div>
                            </div>
                          ))}
                          {study.chartData.comparisonFootnote && (
                            <p className="mt-1 text-[10px] text-slate-400 font-medium">
                              {study.chartData.comparisonFootnote}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Expandable Case Story */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-out text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 ${
                      isExpanded ? 'max-h-60 opacity-100 pt-4 mt-4' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-slate-700 font-medium bg-slate-50/70 p-3.5 rounded-xl border border-slate-200/60">
                      <span className="font-bold text-slate-900 block mb-1">
                        Execution Story:
                      </span>
                      {study.fullStory}
                    </p>
                  </div>
                </div>

                {/* Bottom Toggle Button */}
                <div className="mt-4 pt-3 border-t border-slate-100/80 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => toggleExpand(study.id)}
                    className="flex items-center gap-1.5 font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Read Case Study'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenModal}
                    className="flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer group-hover:underline"
                  >
                    <span>Get Similar Results</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
