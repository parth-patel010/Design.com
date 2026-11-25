import React from 'react'
import {
  Briefcase,
  Code2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Award,
  Globe,
  Handshake,
  Layers,
  TrendingUp,
  Zap,
  ShieldCheck,
  Users,
  Laptop,
} from 'lucide-react'
import { ReadyToGrowSection } from './ReadyToGrowSection'
import { Footer } from './Footer'
import { SalesExecutiveDemo, DevInternDemo } from './StageshowDemos'

interface CareersPageProps {
  onOpenModal?: () => void
  onNavigate?: (page: 'home' | 'process' | 'work' | 'careers', sectionId?: string) => void
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const whatsappBase = 'https://wa.me/916353281799?text='

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pt-20 sm:pt-24 selection:bg-[#0070F3] selection:text-white">
      {/* =========================================================================
          HERO SECTION (Light Theme)
          ========================================================================= */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100 overflow-hidden">
        {/* Soft Ambient Light Glow */}
        <div
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-500/8 rounded-full blur-[120px]"
          aria-hidden="true"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0070F3] text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Careers &amp; Engineering Accelerator</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-5">
            Earn High Margins.{' '}
            <span className="text-[#0070F3]">Ship Real Software.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Join PM Web Solutions as an independent sales partner or launch your tech career by shipping live client systems with direct senior mentorship.
          </p>

          {/* Quick Highlight Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-600 mb-0.5">10% – 30%</p>
              <p className="text-xs font-medium text-slate-500">Margin Per Project</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-[#0070F3] mb-0.5">3 Months</p>
              <p className="text-xs font-medium text-slate-500">Intensive Residency</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-cyan-600 mb-0.5">100% Real</p>
              <p className="text-xs font-medium text-slate-500">Live Client Systems</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-amber-600 mb-0.5">Certificate</p>
              <p className="text-xs font-medium text-slate-500">Verified Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          OPEN ROLES SHOWCASE (LIGHT THEME + STAGESHOW FAUX UI DEMOS)
          ========================================================================= */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0070F3] mb-2 block">
              Open Opportunities
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Choose Your Growth Track
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Select your track below. Immediate onboarding and direct discussion over WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {/* -------------------------------------------------------------------
                ROLE 1: SALES EXECUTIVE
                ------------------------------------------------------------------- */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 flex flex-col justify-between hover:border-blue-400 hover:shadow-xl transition-all duration-300 group">
              <div>
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0070F3] shadow-xs">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold shadow-xs">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span>10% – 30% Margin Every Project</span>
                  </div>
                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-[#0070F3] mb-1">
                  Business Development &amp; Partnerships
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                  Sales Executive
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Acquire high-ticket clients, nurture B2B enterprise relationships, and earn 10% to 30% net profit margin on every deal you close.
                </p>

                {/* STAGESHOW FAUX CRM DEMO (Light Theme) */}
                <div className="mb-6">
                  <div className="text-[11px] font-semibold text-slate-500 mb-2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Interactive Partner Workspace — Deal Pipeline &amp; Instant Margin</span>
                  </div>
                  <SalesExecutiveDemo />
                </div>

                {/* Key Requirements List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <Globe className="w-5 h-5 text-[#0070F3] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-0.5">
                        Find Clients Over the Internet
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Identify and target startups, retail brands, and businesses across digital channels, social platforms, and online networks.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <Handshake className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-0.5">
                        Handle B2B Relations &amp; Acquisition
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Pitch digital solutions, build strategic long-term corporate relationships, and close lucrative contracts end-to-end.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-emerald-900 mb-0.5">
                        10% to 30% Profit Margin
                      </h4>
                      <p className="text-xs text-emerald-800 leading-relaxed">
                        No earning caps. You receive 10–30% net margin on every project deal secured, paid directly to your account.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Perks tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
                    100% Remote Friendly
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
                    Sales Decks Provided
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
                    Direct Payouts
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
                    Technical Presales Support
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-slate-100">
                <a
                  href={`${whatsappBase}${encodeURIComponent(
                    'Hi PM Web Solutions, I am interested in applying for the Sales Executive role (10-30% Margin Every Project).'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#0070F3] hover:bg-[#005cd2] text-white text-sm sm:text-base font-semibold shadow-lg shadow-blue-500/25 transition-all duration-200 active:scale-98"
                >
                  <svg
                    className="w-5 h-5 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>Apply on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>

            {/* -------------------------------------------------------------------
                ROLE 2: SOFTWARE DEVELOPER INTERN
                ------------------------------------------------------------------- */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 flex flex-col justify-between hover:border-blue-400 hover:shadow-xl transition-all duration-300 group">
              <div>
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600 shadow-xs">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0070F3] text-xs sm:text-sm font-bold shadow-xs">
                    <Zap className="w-4 h-4 text-[#0070F3]" />
                    <span>Price to Join: ₹5,000 for 3 Months</span>
                  </div>
                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-cyan-700 mb-1">
                  Practical Hands-on Engineering Accelerator
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                  Software Developer Intern
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Skip toy tutorials. Work on live production client codebases, learn real Git workflows, and build an exceptional engineering portfolio.
                </p>

                {/* STAGESHOW FAUX DEV WORKBENCH DEMO (Light Theme) */}
                <div className="mb-6">
                  <div className="text-[11px] font-semibold text-slate-500 mb-2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-600 animate-pulse" />
                    <span>Interactive Workspace Preview — Client Git PR &amp; CI/CD Pipeline</span>
                  </div>
                  <DevInternDemo />
                </div>

                {/* Key Requirements / Offerings List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <Award className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-0.5">
                        Get Certificate
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Earn a verifiable internship certificate from PM Web Solutions validating your hands-on production engineering work.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-0.5">
                        Get Real-World Experience
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Experience real software life cycles: agile sprints, code reviews, API integrations, debugging, and cloud deployments.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-cyan-50/60 border border-cyan-200/80">
                    <Layers className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-cyan-900 mb-0.5">
                        Get Real-World Project to Work On
                      </h4>
                      <p className="text-xs text-cyan-800 leading-relaxed">
                        Write code for live client applications (User Apps, POS systems, Web Portals, Admin Panels) instead of fictitious demo projects.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pricing / Commitment Box */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-slate-50 border border-blue-200/80 flex items-center justify-between mb-8">
                  <div>
                    <p className="text-xs font-semibold text-[#0070F3] uppercase tracking-wider">
                      Complete 3-Month Program
                    </p>
                    <p className="text-xs text-slate-500">Mentorship + Live Projects + Certificate</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      ₹5,000
                    </span>
                    <span className="text-xs text-slate-500 block">one-time fee</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-slate-100">
                <a
                  href={`${whatsappBase}${encodeURIComponent(
                    'Hi PM Web Solutions, I want to join the Software Developer Intern program (₹5,000 for 3 months).'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm sm:text-base font-bold shadow-lg transition-all duration-200 active:scale-98"
                >
                  <svg
                    className="w-5 h-5 fill-white"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>Join Internship on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY PM WEB SOLUTIONS - THE ADVANTAGE (Light Theme)
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-slate-50/70 border-t border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0070F3] mb-2 block">
              The Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Why Work &amp; Learn With Us?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              We operate like a modern technology laboratory. High velocity, zero corporate bureaucracy, and maximum practical upside.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0070F3] mb-4">
                <Laptop className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Live Production Code</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Work on systems used by actual businesses, riders, farmers, restaurants, and startups daily.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-4">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">High Profit Margins</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Earn 10% to 30% margin on every project without limits. Transparent revenue accounting.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600 mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Founder Mentorship</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct access to core engineering and agency leadership for guidance, architecture, and growth.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Career Launchpad</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Verified certificate and project portfolio that make your resume stand out in tech interviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          APPLICATION STEPS (Light Theme)
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-600 mb-2 block">
            Fast-Track Onboarding
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            How To Get Started in 3 Steps
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-14">
            No endless forms or waiting weeks for HR replies. Connect directly on WhatsApp.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 relative">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-[#0070F3] font-bold text-sm flex items-center justify-center mb-4 border border-blue-200">
                1
              </span>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Say Hi on WhatsApp</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Click apply on the role above. Your message is pre-filled with the position you want.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 relative">
              <span className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-700 font-bold text-sm flex items-center justify-center mb-4 border border-cyan-200">
                2
              </span>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Quick 15-Min Chat</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We align on your schedule, goals, and role expectations in a friendly discussion.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 relative">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm flex items-center justify-center mb-4 border border-emerald-200">
                3
              </span>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Start &amp; Ship</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Get access to marketing materials or client codebases and start building immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          LETS BUILD YOUR IDEA TOGETHER SECTION
          ========================================================================= */}
      <ReadyToGrowSection />

      {/* =========================================================================
          FOOTER
          ========================================================================= */}
      <Footer onNavigate={onNavigate} />
    </div>
  )
}
