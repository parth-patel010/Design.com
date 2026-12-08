import React from 'react'
import { OptimizedImage } from './OptimizedImage'
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'
import { GoogleReviewsSection } from './GoogleReviewsSection'
import { ReadyToGrowSection } from './ReadyToGrowSection'
import { Footer } from './Footer'

interface OurWorkPageProps {
  onOpenModal: () => void
  onNavigate?: (page: 'home' | 'process' | 'work' | 'careers', sectionId?: string) => void
}

interface WorkItem {
  id: string
  name: string
  category: string
  logoSrc?: string
  logoDarkBg?: boolean
  customLogo?: React.ReactNode
  summary: string
  deliverables: {
    title: string
    detail?: string
  }[]
  accentColor: string
}

const WORK_ITEMS: WorkItem[] = [
  {
    id: 'pashucare',
    name: 'PashuCare',
    category: 'Healthcare & Veterinary Ecosystem',
    logoSrc: '/brands/brand-10.png',
    accentColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    summary:
      'A complete end-to-end digital veterinary ecosystem connecting farmers, doctors, and nearby medical stores—shipped on Google Play Store with shared hosting, domain, and 1 year of dedicated maintenance.',
    deliverables: [
      {
        title: 'User App',
        detail: 'Farmers can easily book veterinary appointments directly from their phones.',
      },
      {
        title: 'Doctor App',
        detail: 'Doctors can accept appointments and visit the farmer on-site.',
      },
      {
        title: 'Prescription Manager',
        detail:
          'Stores see prescriptions from nearby farmers and accept orders, so farmers never have to walk around multiple stores—they go straight to the one that accepted.',
      },
      {
        title: 'Admin Panel',
        detail: 'Centralized portal to manage users, doctors, pharmacies, and operations.',
      },
      {
        title: 'Full Launch Package',
        detail: 'Play Store deployment, shared hosting with domain, and 1 year of maintenance.',
      },
    ],
  },
  {
    id: 'umang',
    name: 'Umang Career Consultancy',
    category: 'Web Platform & AI CRM',
    logoSrc: '/brands/brand-9.png',
    accentColor: 'text-blue-600 bg-blue-50 border-blue-200',
    summary:
      'An expansive digital presence paired with an intelligent travel booking CRM engineered to streamline inquiries, counseling workflows, and bookings.',
    deliverables: [
      {
        title: 'Business Website (52+ Pages)',
        detail:
          'Comprehensive multi-page architecture covering study destinations, visa programs, and services.',
      },
      {
        title: 'AI-Integrated Travel Booking CRM',
        detail:
          'Custom CRM built for travel booking workflows with AI integration to automate follow-ups and lead management.',
      },
    ],
  },
  {
    id: 'rabara',
    name: 'Rabara Group of India',
    category: 'Corporate Web Presence',
    logoSrc: '/brands/brand-4.png',
    accentColor: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    summary:
      'A high-authority corporate business website built to represent the group’s diverse portfolio, credibility, and enterprise footprint across India.',
    deliverables: [
      {
        title: 'Business Website',
        detail:
          'Modern, responsive corporate website tailored for brand authority and stakeholder trust.',
      },
    ],
  },
  {
    id: 'eatnsay',
    name: 'Eatnsay',
    category: 'Food Delivery & Hotel POS Suite',
    logoSrc: '/brands/brand-6.png',
    accentColor: 'text-orange-600 bg-orange-50 border-orange-200',
    summary:
      'A full-scale 5-part food ordering, delivery, and hospitality management platform connecting customers, restaurant owners, riders, and admins in real time.',
    deliverables: [
      {
        title: 'User App',
        detail: 'Seamless mobile application where customers can browse menus and order food.',
      },
      {
        title: 'POS App (Hotel Admin)',
        detail:
          'Enables hotel owners to accept online orders and manage their restaurant straight from their phone.',
      },
      {
        title: 'Delivery Partner App',
        detail:
          'Riders can accept orders, pick them up from the restaurant, and deliver to customers.',
      },
      {
        title: 'Hotel Web POS',
        detail: 'Full-featured web portal to manage the entire hotel and dining operations.',
      },
      {
        title: 'Admin Panel',
        detail:
          'Master dashboard where admins can create staff, monitor revenue, and manage all controls.',
      },
    ],
  },
  {
    id: 'evegah',
    name: 'Evegah',
    category: 'EV Mobility & Fleet Platform',
    logoSrc: '/brands/brand-7.png',
    accentColor: 'text-teal-600 bg-teal-50 border-teal-200',
    summary:
      'Smart electric mobility software empowering riders to rent EVs effortlessly while giving fleet operators complete operational visibility.',
    deliverables: [
      {
        title: 'Rider Mobile Application',
        detail: 'Intuitive mobile app for riders who want to ride and rent electric vehicles.',
      },
      {
        title: 'Rider & Operations Dashboard',
        detail: 'Dedicated dashboard built to track and manage riders, rentals, and fleet activity.',
      },
    ],
  },
  {
    id: 'platinum-fitness',
    name: 'Platinum Fitness',
    category: 'Performance Marketing & Growth',
    logoSrc: '/brands/brand-8.png',
    accentColor: 'text-rose-600 bg-rose-50 border-rose-200',
    summary:
      'High-ROI paid acquisition campaign that turned a lean ad budget into substantial membership revenue through targeted creatives and conversion funnels.',
    deliverables: [
      {
        title: '8.5x+ Return on Ad Spend',
        detail:
          'Scaled their ads with a minimum budget of ₹14,000 and achieved ₹1.2 Lakh in revenue.',
      },
    ],
  },
  {
    id: 'devicekart',
    name: 'DeviceKart',
    category: 'Platform Restructuring & Mobile App',
    logoSrc: '/brands/brand-5.png',
    accentColor: 'text-sky-600 bg-sky-50 border-sky-200',
    summary:
      'Diagnosed and solved core technical business bottlenecks while building a dedicated mobile application and restructuring the entire platform for real-world usability.',
    deliverables: [
      {
        title: 'Technical Business Problem Solving',
        detail: 'Identified architectural friction and streamlined core commerce workflows.',
      },
      {
        title: 'Mobile Application & Platform Restructuring',
        detail:
          'Built their application and restructured the entire platform according to user and business needs.',
      },
    ],
  },
  {
    id: 'kvaachh',
    name: 'Kvaachh',
    category: '3D Interactive E-Commerce',
    logoSrc: '/brands/brand-11.svg',
    logoDarkBg: true,
    accentColor: 'text-amber-700 bg-amber-50 border-amber-200',
    summary:
      'An immersive 3D web experience crafted for a luxury protective case brand, allowing shoppers to inspect premium case covers from every angle.',
    deliverables: [
      {
        title: '3D Website for Premium Case Cover',
        detail:
          'Interactive 3D product showcase engineered for high-end visual storytelling and conversion.',
      },
    ],
  },
  {
    id: 'travelbuddy',
    name: 'TravelBuddy',
    category: 'FinTech & Travel Utility App',
    logoSrc: '/brands/brand-1.png',
    accentColor: 'text-teal-700 bg-teal-50 border-teal-200',
    summary:
      'A clean, friction-free expense-splitting mobile application built for groups and friends travelling together.',
    deliverables: [
      {
        title: 'Group Bill Splitting Application',
        detail:
          'Track shared trip expenses, split bills automatically, and settle balances while travelling.',
      },
    ],
  },
  {
    id: 'jd-construction',
    name: 'JD Construction Group',
    category: 'Real Estate & Infrastructure',
    logoSrc: '/brands/brand-2.png',
    accentColor: 'text-slate-700 bg-slate-100 border-slate-200',
    summary:
      'A structured, trustworthy business website showcasing infrastructure projects, engineering capabilities, and client inquiries.',
    deliverables: [
      {
        title: 'Business Website',
        detail:
          'Professional digital presence designed for project showcases and commercial lead generation.',
      },
    ],
  },
  {
    id: 'kgc-vaparwala',
    name: 'KGC VaparWala',
    category: 'Commerce & Business Web',
    logoSrc: '/brands/brand-3.png',
    accentColor: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    summary:
      'A dedicated business website built to establish a strong online identity and simplify customer discovery.',
    deliverables: [
      {
        title: 'Business Website',
        detail:
          'Fast, mobile-ready business website tailored for clarity and customer reach.',
      },
    ],
  },
]

export const OurWorkPage: React.FC<OurWorkPageProps> = ({ onOpenModal, onNavigate }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pt-20 sm:pt-24">
      {/* =========================================================================
          HERO HEADER
          ========================================================================= */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-500/8 rounded-full blur-[120px]"
          aria-hidden="true"
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0070F3] text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Work &amp; Client Builds</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-5">
            Products, Platforms &amp; Growth{' '}
            <span className="text-[#0070F3]">Engineered to Scale.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
            From multi-app marketplaces and AI-integrated CRMs to 3D product websites and high-ROI ad campaigns—explore what we have built for ambitious brands.
          </p>
          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0070F3] hover:bg-[#005cd2] text-white text-sm sm:text-base font-semibold shadow-lg shadow-blue-500/25 transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* =========================================================================
          ZIG-ZAG PORTFOLIO SHOWCASE (Left / Right Alternating)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
          {WORK_ITEMS.map((item, idx) => {
            const isReversed = idx % 2 === 1

            return (
              <div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center reveal-on-scroll"
              >
                {/* Logo Showcase Card */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className={`relative rounded-3xl p-10 sm:p-14 flex items-center justify-center min-h-[240px] sm:min-h-[280px] border transition-all duration-300 group overflow-hidden ${
                      item.logoDarkBg
                        ? 'bg-[#0F1117] border-slate-800 shadow-xl'
                        : 'bg-slate-50/80 border-slate-200/80 shadow-sm hover:shadow-xl hover:border-slate-300'
                    }`}
                  >
                    {/* Subtle decorative corner glow */}
                    <div
                      className={`pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-30 ${
                        item.logoDarkBg ? 'bg-amber-500/30' : 'bg-blue-500/20'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute top-4 left-5 font-mono text-xs font-bold tracking-widest ${
                        item.logoDarkBg ? 'text-slate-500' : 'text-slate-300'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    {item.customLogo ? (
                      <div className="relative z-10 group-hover:scale-105 transition-transform duration-300">
                        {item.customLogo}
                      </div>
                    ) : (
                      <OptimizedImage
                        src={item.logoSrc || ''}
                        alt={item.name}
                        className="relative z-10 max-h-24 sm:max-h-28 w-auto max-w-[85%] object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                </div>

                {/* Details & Deliverables */}
                <div
                  className={`lg:col-span-7 text-left ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border mb-3.5 ${item.accentColor}`}
                  >
                    {item.category}
                  </span>

                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                    {item.name}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    {item.summary}
                  </p>

                  <div className="space-y-3">
                    {item.deliverables.map((del) => (
                      <div
                        key={del.title}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0070F3] shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm leading-relaxed">
                          <span className="font-bold text-slate-900">{del.title}</span>
                          {del.detail && (
                            <span className="text-slate-600"> — {del.detail}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* =========================================================================
          STATS STRIP (Same as Homepage Hero/ResultsComparison Section)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-y border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-10 sm:gap-20 lg:gap-28">
            <div className="ms text-center sm:text-left min-w-[140px] reveal-on-scroll reveal-delay-100">
              <b className="block text-3xl sm:text-[42px] lg:text-[46px] font-bold text-[#111827] tracking-[-0.03em] leading-none">
                ₹10L+
              </b>
              <span className="block text-[13.5px] sm:text-[14px] text-[#6b7280] font-normal mt-2 tracking-normal">
                Ad spend managed
              </span>
            </div>

            <div className="ms text-center sm:text-left min-w-[140px] reveal-on-scroll reveal-delay-200">
              <b className="block text-3xl sm:text-[42px] lg:text-[46px] font-bold text-[#111827] tracking-[-0.03em] leading-none">
                50+
              </b>
              <span className="block text-[13.5px] sm:text-[14px] text-[#6b7280] font-normal mt-2 tracking-normal">
                Brands scaled
              </span>
            </div>

            <div className="ms text-center sm:text-left min-w-[140px] reveal-on-scroll reveal-delay-300">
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

      {/* =========================================================================
          REVIEWS SECTION
          ========================================================================= */}
      <GoogleReviewsSection />

      {/* =========================================================================
          LETS BUILD YOUR IDEA TOGETHER SECTION
          ========================================================================= */}
      <ReadyToGrowSection onOpenModal={onOpenModal} />

      {/* =========================================================================
          FOOTER
          ========================================================================= */}
      <Footer onOpenModal={onOpenModal} onNavigate={onNavigate} />
    </div>
  )
}
