'use client';

import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';
import { useState } from 'react';

export default function CTA() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="cta" className="relative overflow-hidden bg-gradient-to-br from-secondary-500 via-secondary-500 to-primary-500/20 py-20 md:py-32">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon badge */}
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-full mb-6 animate-bounce">
          <Zap className="w-8 h-8 text-white fill-white" />
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
          Ready to{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 animate-gradient">
            Ignite
          </span>{' '}
          Your Fire?
        </h2>

        {/* Subtext */}
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto font-medium leading-relaxed">
          Your first class is on us. No commitment. No pressure. Just pure,
          high-octane energy and a community that'll push you further than you
          ever thought possible.
        </p>

        {/* Offer highlight */}
        <div className="inline-block bg-primary-500/10 border border-primary-500/30 rounded-full px-6 py-2 mb-10">
          <p className="text-primary-400 font-bold text-sm sm:text-base uppercase tracking-wider">
            🔥 First-Timers Get One Free HIIT or Cycling Class
          </p>
        </div>

        {/* CTA Button */}
        <Link href="#pricing">
          <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative inline-flex items-center justify-center px-10 sm:px-12 md:px-16 py-5 sm:py-6 text-lg sm:text-xl md:text-2xl font-black text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-full shadow-[0_0_40px_rgba(249,115,22,0.5)] hover:shadow-[0_0_60px_rgba(249,115,22,0.8)] transition-all duration-300 transform hover:scale-105 active:scale-95 overflow-hidden"
          >
            {/* Animated background shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            
            <span className="relative flex items-center gap-3">
              Claim Your Free Class
              <ArrowRight
                className={`w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-300 ${
                  isHovered ? 'translate-x-2' : ''
                }`}
              />
            </span>
          </button>
        </Link>

        {/* Trust indicators */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent-500 rounded-full" />
            <span>No credit card required</span>
          </div>
          <div className="hidden sm:block w-1 h-1 bg-gray-600 rounded-full" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent-500 rounded-full" />
            <span>Cancel anytime</span>
          </div>
          <div className="hidden sm:block w-1 h-1 bg-gray-600 rounded-full" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent-500 rounded-full" />
            <span>All fitness levels welcome</span>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent" />
    </section>
  );
}