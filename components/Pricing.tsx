'use client'

import { Check, Zap, Crown } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Pricing() {
  const benefits = [
    'Unlimited access to all HIIT & cycling classes',
    'Priority booking for premium time slots',
    'Exclusive founding member community',
    'Free guest passes for friends (5 per month)',
    'Lifetime locked-in rate - never pay more'
  ]

  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-black to-accent-500/10" />
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full mb-6">
            <Zap className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-bold text-primary-500 uppercase tracking-wider">
              Pre-Launch Exclusive
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            Reserve Your <span className="text-primary-500">Spot</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            Lock in founding member benefits. Limited spots for Austin's most exclusive fitness community.
          </p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative group">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />
            
            {/* Card */}
            <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border-2 border-primary-500/50 rounded-3xl p-8 sm:p-12">
              {/* Badge */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full shadow-2xl">
                  <Crown className="w-5 h-5 text-black" />
                  <span className="text-sm font-black text-black uppercase tracking-wider">
                    Founding Member
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="text-center mt-8 mb-12">
                <div className="flex items-start justify-center gap-2 mb-2">
                  <span className="text-2xl font-bold text-gray-400 mt-2">$</span>
                  <span className="text-7xl sm:text-8xl font-black text-white">29</span>
                </div>
                <p className="text-gray-400 text-lg">One-time pre-order • Lifetime benefits</p>
              </div>

              {/* Benefits */}
              <div className="space-y-4 mb-12">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-black" strokeWidth={3} />
                    </div>
                    <span className="text-white text-lg font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <a
                href="https://buy.stripe.com/prod_TJtceEOGnyYvh1"
                className="block"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-6 px-8 bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 rounded-2xl font-black text-xl text-black uppercase tracking-wider shadow-2xl transition-all duration-300 group-hover:shadow-primary-500/50"
                >
                  Pre-Order for $29
                </motion.button>
              </a>

              {/* Urgency Text */}
              <div className="mt-8 text-center">
                <p className="text-gray-400 text-sm mb-2">
                  <span className="text-primary-500 font-bold">247 founding members</span> have already secured their spot
                </p>
                <p className="text-accent-500 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                  Limited spots available
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm">
            Secure payment powered by Stripe • 30-day money-back guarantee
          </p>
        </motion.div>
      </div>
    </section>
  )
}