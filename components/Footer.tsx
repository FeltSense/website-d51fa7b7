'use client'

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { label: 'HIIT Classes', href: '#classes' },
      { label: 'Cycling Studio', href: '#classes' },
      { label: 'Personal Training', href: '#training' },
      { label: 'Mobile App', href: '#app' },
      { label: 'Class Schedule', href: '#schedule' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Instructors', href: '#instructors' },
      { label: 'Careers', href: '#careers' },
      { label: 'Community', href: '#community' },
      { label: 'Blog', href: '#blog' },
    ],
    support: [
      { label: 'Membership', href: '#membership' },
      { label: 'Contact Us', href: '#contact' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Studio Locations', href: '#locations' },
      { label: 'Terms & Conditions', href: '#terms' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ]

  return (
    <footer className="bg-secondary-500 text-white relative overflow-hidden">
      {/* Accent gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-accent-500/5 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand section */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block group">
              <h2 className="text-3xl font-black tracking-tight mb-4 transition-colors group-hover:text-primary-500">
                VELOCITY <span className="text-primary-500 group-hover:text-accent-500 transition-colors">FITNESS</span>
              </h2>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm leading-relaxed">
              Austin's premier boutique studio. High-energy workouts. Real results. Unstoppable community. Your transformation starts here.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-sm text-gray-400 group cursor-pointer">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-white transition-colors">123 Fitness Lane, Austin, TX 78701</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 group cursor-pointer">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-white transition-colors">(512) 555-VELO</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 group cursor-pointer">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-white transition-colors">info@velocityfitness.com</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary-500/20 group"
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links section */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-12">
            {/* Product links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Product</h3>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-primary-500 transition-colors inline-block hover:translate-x-1 duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-primary-500 transition-colors inline-block hover:translate-x-1 duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-primary-500 transition-colors inline-block hover:translate-x-1 duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 text-center sm:text-left">
            © {currentYear} Velocity Fitness. All rights reserved. <span className="text-primary-500 font-semibold">Push harder.</span>
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="#privacy" className="text-gray-400 hover:text-primary-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#terms" className="text-gray-400 hover:text-primary-500 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
    </footer>
  )
}