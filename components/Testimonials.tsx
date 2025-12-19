'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      id: 1,
      image: '/images/testimonial-transformations-0-1766165121767.jpg',
      quote: "Velocity changed everything. Down 30 pounds, up in confidence. The coaches push you past what you think is possible. Every. Single. Session.",
      name: "Marcus Chen",
      role: "6-Month Member",
      rating: 5
    },
    {
      id: 2,
      image: '/images/testimonial-transformations-0-1766165133289.jpg',
      quote: "I've tried every studio in Austin. Nothing compares. The energy is unmatched, the community is family, and the results speak for themselves.",
      name: "Sarah Mitchell",
      role: "1-Year Member",
      rating: 5
    },
    {
      id: 3,
      image: '/images/testimonial-transformations-0-1766165140130.jpg',
      quote: "Walked in nervous, walked out hooked. Three months later, I'm hitting PRs I never dreamed of. This place doesn't just build bodies—it builds warriors.",
      name: "Jake Rodriguez",
      role: "3-Month Member",
      rating: 5
    }
  ]

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-secondary-500 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-accent-500/5"></div>
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <div className={`inline-block mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-500 text-sm font-bold uppercase tracking-wider">
              <Star className="w-4 h-4 fill-current" />
              Real Results
            </span>
          </div>
          
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            What Our <span className="text-primary-500">Clients</span> Say
          </h2>
          
          <p className={`text-lg md:text-xl text-gray-400 max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Real people. Real transformations. Real talk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className="relative h-full bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl p-8 border border-gray-800 hover:border-primary-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-500/20 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-primary-500 fill-primary-500 transition-transform duration-300 group-hover:scale-110"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      />
                    ))}
                  </div>

                  <blockquote className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 font-medium">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex items-center gap-4 pt-6 border-t border-gray-800">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-primary-500/20 group-hover:ring-primary-500/60 transition-all duration-500">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="56px"
                      />
                    </div>
                    
                    <div>
                      <p className="text-white font-bold text-lg mb-1">
                        {testimonial.name}
                      </p>
                      <p className="text-primary-500 text-sm font-semibold uppercase tracking-wide">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 text-8xl font-black text-primary-500/5 leading-none select-none">
                  "
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-gray-400 text-lg mb-6">
            Ready to write your own success story?
          </p>
          <button className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary-500 text-white font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:bg-primary-600 hover:shadow-2xl hover:shadow-primary-500/40 hover:scale-105">
            <span className="relative z-10">Start Your Journey</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>
        </div>
      </div>
    </section>
  )
}