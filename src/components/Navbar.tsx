import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { OptimizedImage } from './OptimizedImage'

interface NavbarProps {
  currentPage?: 'home' | 'process' | 'work' | 'careers'
  onNavigate?: (page: 'home' | 'process' | 'work' | 'careers', sectionId?: string) => void
  onGetStarted: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onGetStarted,
}) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Our Work', href: '#work' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Careers', href: '#careers' },
  ]

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted()
    } else {
      window.open(
        'https://wa.me/916353281799?text=Hi%20PM%20Web%20Solutions%2C%20I%20would%20like%20to%20get%20started%20with%20a%20project.',
        '_blank',
        'noopener,noreferrer'
      )
    }
  }

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('https://wa.me') || href.startsWith('http')) {
      e.preventDefault()
      setMobileMenuOpen(false)
      window.open(href, '_blank', 'noopener,noreferrer')
      return
    }

    e.preventDefault()
    setMobileMenuOpen(false)

    if (href === '#process') {
      if (onNavigate) {
        onNavigate('process')
      } else {
        window.location.hash = 'process'
      }
      return
    }

    if (href === '#work') {
      if (onNavigate) {
        onNavigate('work')
      } else {
        window.location.hash = 'work'
      }
      return
    }

    if (href === '#careers') {
      if (onNavigate) {
        onNavigate('careers')
      } else {
        window.location.hash = 'careers'
      }
      return
    }

    if (href === '#' || href === '') {
      if (onNavigate) {
        onNavigate('home')
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const sectionId = href.replace('#', '')
    if (onNavigate) {
      onNavigate('home', sectionId)
    } else {
      const el = document.querySelector(href)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-slate-200/70 shadow-sm py-2.5'
          : 'bg-white/60 backdrop-blur-sm py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, '#')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <OptimizedImage
              src="/logo.png"
              alt="PM Web Solutions"
              loading="eager"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="text-[13.5px] font-medium text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Call To Action */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={handleGetStarted}
              className="px-5 py-2 rounded-full bg-[#0070F3] hover:bg-[#005cd2] text-white text-sm font-semibold shadow-sm hover:shadow-md hover:shadow-blue-500/20 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button & Small CTA */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={handleGetStarted}
              className="px-3.5 py-1.5 rounded-full bg-[#0070F3] text-white text-xs font-semibold sm:hidden cursor-pointer"
            >
              Get Started
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <Menu
                  className={`w-5 h-5 absolute transition-all duration-300 transform text-slate-800 ${
                    mobileMenuOpen ? 'rotate-90 opacity-0 scale-75' : 'rotate-0 opacity-100 scale-100'
                  }`}
                />
                <X
                  className={`w-5 h-5 absolute transition-all duration-300 transform text-slate-800 ${
                    mobileMenuOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-75'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Animated Mobile Drawer Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-md shadow-lg ${
          mobileMenuOpen
            ? 'max-h-[480px] opacity-100 border-b border-slate-200'
            : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-3 pb-6 flex flex-col space-y-2.5">
          {navLinks.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              style={{
                transitionDelay: mobileMenuOpen ? `${index * 30}ms` : '0ms',
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all duration-200 cursor-pointer ${
                mobileMenuOpen
                  ? 'translate-y-0 opacity-100'
                  : '-translate-y-2 opacity-0'
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                handleGetStarted()
              }}
              className="w-full py-2.5 rounded-full bg-[#0070F3] hover:bg-[#005cd2] text-white text-sm font-semibold shadow-sm text-center active:scale-98 transition-all cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
