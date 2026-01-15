'use client'

import { useState, useEffect } from 'react'

const navItems = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'structure', label: 'Structure' },
  { id: 'settings', label: 'Settings' },
  { id: 'creating-app', label: 'Creating App' },
  { id: 'adding-fields', label: 'Fields' },
  { id: 'activity', label: 'Activity' },
]

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('introduction')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const sections = navItems.map(item => document.getElementById(item.id))
      const scrollPosition = window.scrollY + window.innerHeight / 3

      sections.forEach((section, index) => {
        if (section) {
          const sectionTop = section.offsetTop
          const sectionHeight = section.offsetHeight
          
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(navItems[index].id)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#889AFE] to-[#FF6495] flex items-center justify-center">
              <span className="font-heading font-bold text-white text-sm">P</span>
            </div>
            <span className="font-heading font-semibold text-white hidden sm:block">
              Podio Training
            </span>
          </div>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-[#889AFE]/20 text-[#889AFE]'
                    : 'text-body hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          {/* Mobile Menu Indicator */}
          <div className="md:hidden flex items-center gap-2">
            <span className="text-sm text-body">
              {navItems.find(item => item.id === activeSection)?.label}
            </span>
            <div className="flex gap-1">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-[#889AFE]'
                      : 'bg-white/20'
                  }`}
                  aria-label={`Go to ${item.label}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
