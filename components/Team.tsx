'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Instagram, Dumbbell, Award, Heart } from 'lucide-react'

interface TeamMember {
  name: string
  role: string
  specialty: string
  bio: string
  achievements: string[]
  instagram?: string
}

const teamMembers: TeamMember[] = [
  {
    name: "Marcus Rivera",
    role: "Lead HIIT Instructor",
    specialty: "High-Intensity Training & Boxing",
    bio: "Former collegiate athlete turned fitness warrior. Marcus brings explosive energy and tactical precision to every session.",
    achievements: ["500+ Classes Taught", "NASM Certified", "USA Boxing Coach"],
    instagram: "@marcusfierce"
  },
  {
    name: "Sarah Chen",
    role: "Head Cycling Instructor",
    specialty: "Rhythm Cycling & Endurance",
    bio: "Competitive cyclist with a passion for beat-driven rides. Sarah creates immersive experiences that push limits.",
    achievements: ["1000+ Rides Led", "Spinning Elite Certified", "Marathon Finisher"],
    instagram: "@sarahspins"
  },
  {
    name: "Jordan Blake",
    role: "Strength & Conditioning Coach",
    specialty: "Functional Training & Mobility",
    bio: "Movement specialist who believes in training smarter, not just harder. Jordan makes strength accessible to everyone.",
    achievements: ["CSCS Certified", "10 Years Experience", "Mobility Master"],
    instagram: "@jordanmoves"
  },
  {
    name: "Ava Martinez",
    role: "HIIT & Recovery Specialist",
    specialty: "High-Energy Circuits & Active Recovery",
    bio: "Dance background meets athletic performance. Ava designs workouts that challenge your body and ignite your spirit.",
    achievements: ["Former Pro Dancer", "Recovery Certified", "Nutrition Coach"],
    instagram: "@avaenergy"
  },
  {
    name: "Devon Taylor",
    role: "Cycling & Performance Coach",
    specialty: "Power Training & Metrics",
    bio: "Data-driven instructor who combines science with soul. Devon helps you track progress while feeling every beat.",
    achievements: ["Exercise Physiology MS", "Zwift Certified", "Triathlete"],
    instagram: "@devonrides"
  },
  {
    name: "Luna Park",
    role: "Mind-Body Integration Coach",
    specialty: "HIIT Fusion & Breathwork",
    bio: "Blends intense training with mindfulness practices. Luna proves that mental strength fuels physical power.",
    achievements: ["Yoga Alliance RYT", "HIIT Certified", "Breathwork Coach"],
    instagram: "@lunaflow"
  }
]

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<number | null>(null)

  return (
    <section id="team" className="relative py-24 md:py-32 bg-black overflow-hidden">
      {/* Dynamic background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-accent-500/5" />
      
      {/* Animated accent lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-500 to-transparent opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <Dumbbell className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">Meet Your Coaches</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">
            Elite Instructors.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">
              Unstoppable Results.
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            World-class coaches who push boundaries, celebrate victories, and transform lives daily.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-gray-800 hover:border-primary-500/50 transition-all duration-500 cursor-pointer"
              onMouseEnter={() => setSelectedMember(index)}
              onMouseLeave={() => setSelectedMember(null)}
            >
              {/* Card Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-all duration-500" />
              
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 z-10" />
                <Image
                  src="/images/instructors-profiles-team-1766165132450.png"
                  alt={member.name}
                  fill
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                
                {/* Floating Stats Badge */}
                <div className="absolute top-4 right-4 z-20 bg-black/80 backdrop-blur-sm rounded-full px-3 py-1.5 border border-primary-500/30">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-primary-500" />
                    <span className="text-xs font-bold text-white">{member.achievements[0]}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative p-6 space-y-4">
                {/* Name & Role */}
                <div>
                  <h3 className="text-2xl font-black text-white mb-1 group-hover:text-primary-500 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-primary-500 uppercase tracking-wider">
                    {member.role}
                  </p>
                </div>

                {/* Specialty */}
                <div className="flex items-start gap-2">
                  <Heart className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-300 font-medium">
                    {member.specialty}
                  </p>
                </div>

                {/* Bio - Shows on hover */}
                <div className={`transition-all duration-500 overflow-hidden ${selectedMember === index ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Achievements */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {member.achievements.slice(1).map((achievement, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 text-gray-300 font-medium"
                    >
                      {achievement}
                    </span>
                  ))}
                </div>

                {/* Instagram */}
                {member.instagram && (
                  <div className="pt-4 border-t border-gray-800">
                    <a
                      href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-primary-500 transition-colors duration-300"
                    >
                      <Instagram className="w-4 h-4" />
                      {member.instagram}
                    </a>
                  </div>
                )}
              </div>

              {/* Hover Accent Line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20">
            <h3 className="text-2xl md:text-3xl font-black text-white">
              Ready to Train with the Best?
            </h3>
            <p className="text-gray-400 max-w-md">
              Book your first class and experience the Velocity difference. Every coach. Every workout. Zero excuses.
            </p>
            <button className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/50 uppercase tracking-wider">
              Book Your Class Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}