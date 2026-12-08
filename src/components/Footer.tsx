import React from 'react'
import { OptimizedImage } from './OptimizedImage'

interface FooterProps {
  onOpenModal?: () => void
  onNavigate?: (page: 'home' | 'process' | 'work' | 'careers', sectionId?: string) => void
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#19191B] text-white overflow-hidden font-sans border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14 reveal-on-scroll">
          {/* =========================================================================
              COLUMN 1: Brand Logo & Tagline (4 cols)
              ========================================================================= */}
          <div className="lg:col-span-4 text-left">
            <a href="#" className="inline-block mb-5">
              <OptimizedImage
                src="/logo-dark-mode.png"
                alt="PM Web Solutions"
                className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_2px_12px_rgba(0,112,243,0.3)]"
              />
            </a>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-sm">
              Performance marketing and enterprise software for brands that refuse to settle for average.
            </p>
          </div>

          {/* =========================================================================
              COLUMN 2: Services (3 cols)
              ========================================================================= */}
          <div className="lg:col-span-3 text-left">
            <h3 className="text-xs sm:text-sm font-semibold text-white tracking-wider uppercase mb-4 sm:mb-5">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Digital Marketing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Application Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Software Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Website Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  SEO &amp; Growth
                </a>
              </li>
            </ul>
          </div>

          {/* =========================================================================
              COLUMN 3: Company (2 cols)
              ========================================================================= */}
          <div className="lg:col-span-2 text-left">
            <h3 className="text-xs sm:text-sm font-semibold text-white tracking-wider uppercase mb-4 sm:mb-5">
              Company
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <a
                  href="#work"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('work')
                    }
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Work
                </a>
              </li>
              <li>
                <a
                  href="#careers"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('careers')
                    }
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/916353281799?text=Hi%20PM%20Web%20Solutions%2C%20I%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors cursor-pointer text-left inline-block"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* =========================================================================
              COLUMN 4: Contact (3 cols)
              ========================================================================= */}
          <div className="lg:col-span-3 text-left">
            <h3 className="text-xs sm:text-sm font-semibold text-white tracking-wider uppercase mb-4 sm:mb-5">
              Contact
            </h3>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <p>
                <a
                  href="mailto:info@pmwebsolutions.com"
                  className="hover:text-white transition-colors whitespace-nowrap inline-block"
                >
                  info@pmwebsolutions.com
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/916353281799?text=Hi%20PM%20Web%20Solutions%2C%20I%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors underline underline-offset-4 decoration-white/30 hover:decoration-white whitespace-nowrap inline-flex items-center gap-1.5"
                >
                  +91 6353281799
                </a>
              </p>
              <p className="text-slate-400">
                Vadodara, India
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            OFFICES / 3 ADDRESSES ROW
            ========================================================================= */}
        <div className="pt-10 pb-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-left reveal-on-scroll">
          <div>
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase mb-2.5">
              Headquarter
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              B/26 Parmial Society No 3, Behind Sonal Vatika,
              <br />
              Near K.B Parikh High School, Ajwa Road, Vadodara 390019
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase mb-2.5">
              Swastika Innovation Pvt Ltd
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Office number LG 16, Tenth Central Mall,
              <br />
              Mahaveer Nagar, Kandivali West, Mumbai
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase mb-2.5">
              Netsec Infotech
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Gorwa, Vadodara
            </p>
          </div>
        </div>

        {/* =========================================================================
            BOTTOM SUB-FOOTER: Copyright (auto year) · Terms / Privacy / Delivery · Address
            ========================================================================= */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 reveal-on-scroll reveal-delay-100">
          {/* Left: Dynamic Current Year Copyright */}
          <p className="text-left">
            Copyright &copy; {currentYear} PM Web Solutions. All rights reserved.
          </p>

          {/* Center: Legal Links (No refunds as instructed) */}
          <div className="flex items-center gap-4 text-slate-400 text-xs">
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <span className="text-slate-600">&middot;</span>
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <span className="text-slate-600">&middot;</span>
            <a href="#" className="hover:text-white transition-colors">
              Delivery
            </a>
          </div>

          {/* Right: Address */}
          <p className="text-right text-slate-400">
            Vadodara, India
          </p>
        </div>
      </div>
    </footer>
  )
}
