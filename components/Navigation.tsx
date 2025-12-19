'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Zap } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
          >
            <div className="relative">
              <Zap
                className={`w-8 h-8 transition-colors duration-300 ${
                  isScrolled ? 'text-primary-500' : 'text-white'
                }`}
                fill="currentColor"
              />
              <div className="absolute inset-0 bg-primary-500 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            </div>
            <span
              className={`text-2xl font-black tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-secondary-500' : 'text-white'
              }`}
            >
              VELOCITY
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-110 relative group ${
                  isScrolled
                    ? 'text-secondary-500 hover:text-primary-500'
                    : 'text-white hover:text-primary-500'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <a
            href="#pricing"
            className="hidden md:block bg-primary-500 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-primary-600 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary-500/50"
          >
            Claim Your Free Class
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
              isScrolled
                ? 'text-secondary-500 hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-secondary-500 font-bold text-lg uppercase tracking-wider hover:text-primary-500 hover:translate-x-2 transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-primary-500 text-white text-center px-6 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary-500/50"
            >
              Claim Your Free Class
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}