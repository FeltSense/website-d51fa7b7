'use client'

import { Dumbbell, Calendar, Gift, TrendingUp, Smartphone, Award, Users } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Dumbbell,
      title: 'Expert-Led Classes',
      description: 'HIIT and cycling classes led by certified instructors who push you to your peak performance.',
      gradient: 'from-primary-500 to-accent-500'
    },
    {
      icon: Calendar,
      title: 'Real-Time Scheduling',
      description: 'Book your spot instantly with live class availability. Never miss your favorite instructor.',
      gradient: 'from-accent-500 to-primary-500'
    },
    {
      icon: Gift,
      title: 'First Class Free',
      description: 'Zero commitment. Zero excuses. Experience Velocity Fitness with your first class on us.',
      gradient: 'from-primary-500 to-secondary-500'
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: 'Join hundreds of members who\'ve transformed their bodies and mindsets with our program.',
      gradient: 'from-accent-500 to-secondary-500'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Access',
      description: 'Book classes, track progress, and access on-demand workouts from anywhere, anytime.',
      gradient: 'from-secondary-500 to-primary-500'
    },
    {
      icon: Award,
      title: 'Boutique Experience',
      description: 'State-of-the-art equipment in an intimate studio setting. Quality over quantity, every session.',
      gradient: 'from-primary-500 to-accent-500'
    },
    {
      icon: Users,
      title: 'Flexible Memberships',
      description: 'Choose your path. From drop-ins to unlimited plans, we have a tier for every fitness journey.',
      gradient: 'from-accent-500 to-primary-500'
    }
  ]

  return (
    <section id="features" className="relative py-20 lg:py-32 bg-secondary-500 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/about-studio-feature-1766165146346.png"
          alt="Velocity Fitness Studio"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary-500 via-secondary-500/95 to-secondary-500"></div>
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24">
          <div className="inline-block mb-4">
            <span className="text-primary-500 text-sm font-bold uppercase tracking-wider px-4 py-2 bg-primary-500/10 rounded-full border border-primary-500/20">
              Unstoppable Results
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Why Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">
              Velocity Fitness
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            More than a workout. It's a movement. Join Austin's most dynamic fitness community.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border border-gray-800 hover:border-primary-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Icon Container */}
              <div className="relative mb-6">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                {/* Glow Effect */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.gradient} blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-500 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {feature.description}
              </p>

              {/* Decorative Corner */}
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary-500/20 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-accent-500/20 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 lg:mt-24 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full font-bold text-white shadow-xl hover:shadow-2xl hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10">Start Your Free Class</span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            <a
              href="#classes"
              className="px-8 py-4 bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-full font-bold text-white hover:bg-white/10 hover:border-primary-500/50 transition-all duration-300 hover:scale-105"
            >
              View Class Schedule
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}