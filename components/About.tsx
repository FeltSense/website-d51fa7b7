'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Zap, Users, Target, Award } from 'lucide-react'

const stats = [
  {
    icon: Zap,
    value: '10K+',
    label: 'High-Intensity Workouts',
    description: 'Delivered weekly'
  },
  {
    icon: Users,
    value: '2,500+',
    label: 'Active Members',
    description: 'Crushing goals'
  },
  {
    icon: Target,
    value: '95%',
    label: 'Results Rate',
    description: 'Members hit targets'
  },
  {
    icon: Award,
    value: '#1',
    label: 'Austin Studio',
    description: 'Community choice'
  }
]

const values = [
  {
    title: 'Results Driven',
    description: 'Every workout is designed with purpose. No wasted time. No empty promises. Just proven methods that deliver real, measurable results.'
  },
  {
    title: 'Community First',
    description: 'You\'re not just joining a gym. You\'re becoming part of a tribe that pushes harder together, celebrates every win, and never leaves anyone behind.'
  },
  {
    title: 'All Levels Welcome',
    description: 'First timer or fitness fanatic - your journey is valid here. We scale every movement, celebrate every effort, and meet you exactly where you are.'
  }
]

export default function About() {
  return (
    <section id="about" className="relative bg-secondary-500 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(249, 115, 22, 0.1) 35px, rgba(249, 115, 22, 0.1) 70px)'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full">
            <span className="text-primary-500 font-bold text-sm tracking-wider uppercase">Our Story</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            Where Energy Meets
            <span className="block text-primary-500">Transformation</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Born in the heart of Austin, built on the power of community
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 sm:mb-28">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-main-background-1766165124716.png"
                alt="Velocity Fitness Studio - High-intensity workout in progress"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-500/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              className="absolute -bottom-6 -right-6 bg-accent-500 text-secondary-500 px-8 py-6 rounded-2xl shadow-2xl"
            >
              <div className="text-4xl font-black">5+</div>
              <div className="text-sm font-bold">Years Strong</div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl sm:text-4xl font-black leading-tight">
              Austin's Premier Boutique HIIT & Cycling Studio
            </h3>
            
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                <strong className="text-white font-bold">We started with a simple belief:</strong> fitness should be electric. Workouts should ignite something inside you. Results should be undeniable.
              </p>
              
              <p>
                In 2019, we opened our doors in East Austin with a mission to create more than just another gym. We built a home for people who crave intensity, demand results, and thrive in community.
              </p>
              
              <p>
                <strong className="text-primary-500 font-bold">Today, Velocity Fitness is where high-energy workouts meet real results.</strong> Our signature HIIT classes and rhythm-based cycling sessions are designed by experts, powered by you, and fueled by an unstoppable community that shows up, works hard, and celebrates every victory together.
              </p>
              
              <p>
                Your transformation starts here. Your tribe is waiting. Let's move.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 sm:mb-28"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/20">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-500 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-7 h-7 text-secondary-500" strokeWidth={2.5} />
                </div>
                
                <div className="text-5xl font-black text-white mb-2 group-hover:text-primary-500 transition-colors duration-300">
                  {stat.value}
                </div>
                
                <div className="text-xl font-bold text-white mb-1">
                  {stat.label}
                </div>
                
                <div className="text-sm text-gray-400">
                  {stat.description}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
            What We Stand For
          </h3>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Three core principles that drive everything we do
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-primary-500/10 to-transparent border border-primary-500/20 rounded-2xl p-8 h-full transition-all duration-300 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/10">
                <div className="absolute top-6 right-6 text-6xl font-black text-primary-500/10 group-hover:text-primary-500/20 transition-colors duration-300">
                  0{index + 1}
                </div>
                
                <h4 className="text-2xl font-black text-white mb-4 relative z-10 group-hover:text-primary-500 transition-colors duration-300">
                  {value.title}
                </h4>
                
                <p className="text-gray-300 leading-relaxed relative z-10">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}