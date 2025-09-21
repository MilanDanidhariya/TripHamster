'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Globe, Users, Award, MapPin, Star } from 'lucide-react'
import Image from 'next/image'

const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      bio: 'Passionate about creating unforgettable travel experiences and helping couples celebrate their love in beautiful destinations.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      bio: 'Expert in logistics and operations with over 10 years of experience in the travel industry.'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Wedding Specialist',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      bio: 'Dedicated to making every destination wedding a magical and stress-free experience for couples and their families.'
    },
    {
      name: 'David Wilson',
      role: 'Travel Curator',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: 'World traveler and destination expert who handpicks the most amazing locations for our clients.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Happy Couples', icon: Heart },
    { number: '50+', label: 'Destinations', icon: Globe },
    { number: '1000+', label: 'Travelers', icon: Users },
    { number: '5', label: 'Years Experience', icon: Award }
  ]

  const timeline = [
    {
      year: '2019',
      title: 'TripHamster Founded',
      description: 'Started with a vision to make travel planning effortless and destination weddings magical.'
    },
    {
      year: '2020',
      title: 'First Destination Wedding',
      description: 'Successfully planned our first destination wedding in Bali, setting the standard for excellence.'
    },
    {
      year: '2021',
      title: 'Expanded to Europe',
      description: 'Added European destinations including Santorini, Swiss Alps, and Tuscany to our portfolio.'
    },
    {
      year: '2022',
      title: '500+ Happy Clients',
      description: 'Reached a milestone of 500+ satisfied couples and travelers who trusted us with their special moments.'
    },
    {
      year: '2023',
      title: 'Award Recognition',
      description: 'Received the "Best Destination Wedding Planner" award from Travel & Leisure magazine.'
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Expanded our services to include luxury travel packages and cultural immersion experiences.'
    }
  ]

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">
              About TripHamster
            </h1>
            <p className="text-lg text-muted max-w-3xl mx-auto">
              We're passionate travel enthusiasts and wedding specialists dedicated to creating 
              unforgettable experiences. Our mission is to make your dream trips and destination 
              weddings come true with personalized service and attention to detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-muted">
                <p>
                  TripHamster was born from a simple belief: every journey should be extraordinary, 
                  and every special moment deserves a perfect setting. Founded in 2019 by travel 
                  enthusiasts who understood the challenges of planning destination weddings and 
                  complex travel itineraries.
                </p>
                <p>
                  What started as a small team helping friends plan their dream weddings has grown 
                  into a trusted partner for couples and travelers worldwide. We've learned that 
                  the best experiences come from understanding our clients' unique stories and 
                  crafting personalized solutions that exceed their expectations.
                </p>
                <p>
                  Today, we're proud to have helped over 500 couples say "I do" in the most 
                  beautiful places on earth, and guided thousands of travelers to discover 
                  destinations they never knew they'd fall in love with.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative h-96 rounded-theme overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop"
                  alt="Our team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Journey</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              From humble beginnings to becoming a trusted name in destination weddings and travel planning.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex items-start gap-8"
                >
                  {/* Timeline Dot */}
                  <div className="relative z-10 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {item.year}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-muted">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              The passionate people behind TripHamster who make your dreams come true.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="relative mb-6">
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors duration-300">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{member.name}</h3>
                <div className="text-accent font-semibold mb-3">{member.role}</div>
                <p className="text-muted text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Values</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              The principles that guide everything we do and every experience we create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Personalized Service',
                description: 'Every trip and wedding is unique. We tailor every detail to your specific needs and preferences.',
                icon: '🎯'
              },
              {
                title: 'Attention to Detail',
                description: 'We believe the magic is in the details. From the smallest touches to grand gestures, nothing is overlooked.',
                icon: '✨'
              },
              {
                title: 'Trust & Reliability',
                description: 'You can count on us to deliver exactly what we promise, when we promise it, every single time.',
                icon: '🤝'
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-[var(--bg)] rounded-theme shadow-theme"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-muted">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage