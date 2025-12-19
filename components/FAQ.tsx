'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: "What should I bring to my first class?",
    answer: "Bring water, a towel, and your energy! We provide cycling shoes for spin classes and all equipment for HIIT sessions. Wear comfortable athletic clothing and arrive 15 minutes early for your first class so we can get you set up and show you around."
  },
  {
    question: "Are classes suitable for beginners?",
    answer: "Absolutely! Every workout is scalable to your fitness level. Our instructors offer modifications and progressions throughout class. Whether you're starting your fitness journey or a seasoned athlete, you'll find your pace and push your limits in a supportive environment."
  },
  {
    question: "How do I book classes?",
    answer: "Book through our mobile app or website. Members can reserve spots up to 7 days in advance. Drop-ins can check availability and book same-day. Download our app for the easiest booking experience and real-time class updates."
  },
  {
    question: "What's your cancellation policy?",
    answer: "Cancel up to 12 hours before class with no penalty. Late cancellations or no-shows will deduct a class from your package. We get it—life happens. Just give us a heads up so someone on the waitlist can take your spot."
  },
  {
    question: "Do you offer trial classes?",
    answer: "Yes! Try your first class for $20. It's the perfect way to experience the Velocity vibe and see if we're your fit. Already hooked? That $20 applies toward any membership purchased within 7 days."
  },
  {
    question: "What membership options are available?",
    answer: "We offer unlimited monthly memberships, class packs (5, 10, or 20 classes), and drop-in rates. All memberships include access to both HIIT and cycling classes. Check our Membership section for detailed pricing and perks."
  },
  {
    question: "What if I need to pause my membership?",
    answer: "Life happens. Freeze your unlimited membership for up to 3 months per year for a small monthly fee. Perfect for vacations, injuries, or busy seasons. Just reach out to our team at least 7 days before your next billing cycle."
  },
  {
    question: "Are there showers and lockers?",
    answer: "Yes! We have full locker rooms with showers, complimentary toiletries, and secure lockers. Get ready for work or your next meeting right at the studio. We've got you covered."
  }
]

function FAQAccordion({ item, isOpen, onClick }: { item: FAQItem; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-gray-800 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-start justify-between text-left hover:bg-gray-900/30 transition-colors px-4 lg:px-8 group"
      >
        <span className="text-lg lg:text-xl font-bold text-white pr-8 group-hover:text-primary-500 transition-colors">
          {item.question}
        </span>
        <div className="flex-shrink-0 mt-1">
          {isOpen ? (
            <Minus className="w-6 h-6 text-primary-500 transition-transform duration-300" />
          ) : (
            <Plus className="w-6 h-6 text-gray-400 group-hover:text-primary-500 transition-all duration-300" />
          )}
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 lg:px-8 pb-6 text-gray-300 text-base lg:text-lg leading-relaxed">
          {item.answer}
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-20 lg:py-32 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-block mb-4">
            <span className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-500 text-sm font-bold uppercase tracking-wider">
              Got Questions?
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
            We've Got{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">
              Answers
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to know to start crushing your goals at Velocity Fitness
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-3xl border border-gray-800 shadow-2xl overflow-hidden">
            {faqs.map((faq, index) => (
              <FAQAccordion
                key={index}
                item={faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 text-lg mb-6">
            Still have questions? We're here to help.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-white font-bold text-lg rounded-full hover:bg-primary-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/50"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  )
}