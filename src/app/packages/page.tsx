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

'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { blogPosts } from '@/data/blogs'
import { Search, Calendar, Clock, User, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const BlogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  // Get unique categories
  const categories = Array.from(new Set(blogPosts.map(post => post.category)))

  // Filter blog posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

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
              Travel Blog
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Discover travel tips, destination guides, wedding inspiration, and stories 
              from our amazing adventures around the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-8 bg-surface border-b border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                <input
                  type="text"
                  placeholder="Search blog posts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[var(--bg)] border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--bg)] border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            {(searchTerm || selectedCategory) && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('')
                }}
                className="px-6 py-3 bg-primary text-white rounded-theme hover:bg-primary-90 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[var(--bg)] rounded-theme shadow-theme-lg overflow-hidden border border-theme"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-64 lg:h-full">
                  <Image
                    src={featuredPost.heroImage}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-white text-sm font-medium rounded-full">
                      Featured
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center gap-4 text-sm text-muted mb-4">
                    <span className="px-2 py-1 bg-surface rounded-full">{featuredPost.category}</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(featuredPost.publishDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-4">
                    {featuredPost.title}
                  </h2>

                  <p className="text-muted mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center gap-4 mb-6">
                    <Image
                      src={featuredPost.authorImage}
                      alt={featuredPost.author}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-primary">{featuredPost.author}</div>
                      <div className="text-sm text-muted">Travel Writer</div>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-primary">
              {regularPosts.length} Article{regularPosts.length !== 1 ? 's' : ''} Found
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group bg-[var(--bg)] rounded-theme shadow-theme hover:shadow-theme-lg transition-all duration-300 overflow-hidden border border-theme"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-primary-90 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-muted text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src={post.authorImage}
                      alt={post.author}
                      width={32}
                      height={32}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-semibold text-primary">{post.author}</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-surface text-xs text-muted rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* No Results */}
          {regularPosts.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">
                No blog posts found
              </h3>
              <p className="text-muted">
                Try adjusting your search criteria or browse all blog posts.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default BlogPage

'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'general'
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'hello@triphamster.com',
      description: 'Send us an email anytime'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+1 (234) 567-890',
      description: 'Mon-Fri from 9am to 6pm'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: '123 Travel Street, Adventure City',
      description: 'Come say hello at our office'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon - Fri: 9:00 AM - 6:00 PM',
      description: 'Sat: 10:00 AM - 4:00 PM'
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
              Get In Touch
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Ready to start planning your dream trip or destination wedding? 
              We'd love to hear from you and help make your travel dreams come true.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-[var(--bg)] rounded-theme shadow-theme hover:shadow-theme-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{info.title}</h3>
                  <div className="text-accent font-semibold mb-2">{info.details}</div>
                  <p className="text-muted text-sm">{info.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Send Us a Message</h2>
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center p-8 bg-green-50 border border-green-200 rounded-theme"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                  <p className="text-green-600">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiryType" className="block text-sm font-medium text-primary mb-2">
                        Inquiry Type
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="destination-wedding">Destination Wedding</option>
                        <option value="travel-package">Travel Package</option>
                        <option value="custom-tour">Custom Tour</option>
                        <option value="group-travel">Group Travel</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-primary mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
                      placeholder="Tell us about your dream trip or wedding..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300 shadow-theme"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="h-64 bg-surface rounded-theme border border-theme flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted mx-auto mb-2" />
                  <p className="text-muted">Interactive Map Coming Soon</p>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="bg-surface rounded-theme p-6 border border-theme">
                <h3 className="text-xl font-bold text-primary mb-4">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-1">How far in advance should I book?</h4>
                    <p className="text-muted text-sm">
                      We recommend booking 6-12 months in advance for destination weddings and 3-6 months for travel packages.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Do you offer payment plans?</h4>
                    <p className="text-muted text-sm">
                      Yes! We offer flexible payment plans to make your dream trip or wedding more accessible.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">What's included in your services?</h4>
                    <p className="text-muted text-sm">
                      We handle everything from planning and coordination to on-site support and vendor management.
                    </p>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-accent/10 rounded-theme p-6 border border-accent/20">
                <h3 className="text-xl font-bold text-primary mb-2">Emergency Contact</h3>
                <p className="text-muted text-sm mb-3">
                  Need immediate assistance during your trip?
                </p>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" />
                  <span className="font-semibold text-accent">+1 (234) 567-890</span>
                </div>
                <p className="text-xs text-muted mt-2">Available 24/7 for emergencies</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage

'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { destinations } from '@/data/destinations'
import DestinationCard from '@/components/DestinationCard'
import { Search, Filter, MapPin } from 'lucide-react'

const DestinationsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedContinent, setSelectedContinent] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  // Get unique continents and tags
  const continents = Array.from(new Set(destinations.map(d => d.continent)))
  const allTags = Array.from(new Set(destinations.flatMap(d => d.tags)))

  // Filter destinations
  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesContinent = !selectedContinent || destination.continent === selectedContinent
    const matchesTags = selectedTags.length === 0 || 
                       selectedTags.some(tag => destination.tags.includes(tag))
    
    return matchesSearch && matchesContinent && matchesTags
  })

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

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
              Discover Amazing Destinations
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Explore our curated collection of breathtaking destinations around the world. 
              From tropical paradises to mountain retreats, find your perfect escape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-surface border-b border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[var(--bg)] border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            {/* Continent Filter */}
            <div className="lg:w-48">
              <select
                value={selectedContinent}
                onChange={(e) => setSelectedContinent(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--bg)] border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              >
                <option value="">All Continents</option>
                {continents.map(continent => (
                  <option key={continent} value={continent}>
                    {continent}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            {(searchTerm || selectedContinent || selectedTags.length > 0) && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedContinent('')
                  setSelectedTags([])
                }}
                className="px-6 py-3 bg-primary text-white rounded-theme hover:bg-primary-90 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Tags Filter */}
          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-primary text-white'
                      : 'bg-[var(--bg)] text-muted border border-theme hover:bg-[var(--hover)]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-primary">
              {filteredDestinations.length} Destination{filteredDestinations.length !== 1 ? 's' : ''} Found
            </h2>
            
            {/* Map Toggle (Future Enhancement) */}
            <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-theme rounded-theme hover:bg-[var(--hover)] transition-colors">
              <MapPin className="w-4 h-4" />
              <span>Map View</span>
            </button>
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                index={index}
              />
            ))}
          </div>

          {/* No Results */}
          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">
                No destinations found
              </h3>
              <p className="text-muted">
                Try adjusting your search criteria or browse all destinations.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default DestinationsPage

'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { packages } from '@/data/packages'
import { Search, Filter, Clock, Users, Star, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const PackagesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')

  // Get unique categories and difficulties
  const categories = Array.from(new Set(packages.map(p => p.category)))
  const difficulties = Array.from(new Set(packages.map(p => p.difficulty)))

  // Filter packages
  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.destination.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || pkg.category === selectedCategory
    const matchesDifficulty = !selectedDifficulty || pkg.difficulty === selectedDifficulty
    
    return matchesSearch && matchesCategory && matchesDifficulty
  })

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
              Travel Packages
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Choose from our carefully crafted travel packages designed to give you 
              the most authentic and memorable experiences around the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-surface border-b border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                <input
                  type="text"
                  placeholder="Search packages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[var(--bg)] border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--bg)] border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div className="lg:w-48">
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--bg)] border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              >
                <option value="">All Difficulties</option>
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            {(searchTerm || selectedCategory || selectedDifficulty) && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('')
                  setSelectedDifficulty('')
                }}
                className="px-6 py-3 bg-primary text-white rounded-theme hover:bg-primary-90 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-primary">
              {filteredPackages.length} Package{filteredPackages.length !== 1 ? 's' : ''} Found
            </h2>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group bg-[var(--bg)] rounded-theme shadow-theme hover:shadow-theme-lg transition-all duration-300 overflow-hidden border border-theme"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={pkg.heroImage}
                    alt={pkg.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-white text-sm font-medium rounded-full">
                      {pkg.category}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-800">{pkg.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-1 group-hover:text-accent transition-colors">
                        {pkg.title}
                      </h3>
                      <div className="flex items-center gap-1 text-muted">
                        <span className="text-sm">{pkg.destination}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        ${pkg.priceFrom}
                        {pkg.priceTo && <span className="text-sm text-muted"> - ${pkg.priceTo}</span>}
                      </div>
                      <div className="text-sm text-muted">from</div>
                    </div>
                  </div>

                  <p className="text-muted text-sm mb-4 line-clamp-2">
                    {pkg.description}
                  </p>

                  {/* Package Details */}
                  <div className="flex items-center gap-4 text-sm text-muted mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{pkg.groupSize}</span>
                    </div>
                    <div className="px-2 py-1 bg-surface text-xs rounded-full">
                      {pkg.difficulty}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {pkg.highlights.slice(0, 3).map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2 py-1 bg-surface text-xs text-muted rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(pkg.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted">
                        {pkg.reviews} reviews
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/packages/${pkg.id}`}
                    className="group/btn inline-flex items-center gap-2 w-full justify-center px-4 py-3 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300"
                  >
                    View Package Details
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredPackages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">
                No packages found
              </h3>
              <p className="text-muted">
                Try adjusting your search criteria or browse all packages.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default PackagesPage

'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { weddingDestinations } from '@/data/weddings'
import { Heart, Star, Users, MapPin, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const WeddingsPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState('')
  const [selectedCapacity, setSelectedCapacity] = useState('')

  // Get unique wedding types and capacities
  const weddingTypes = Array.from(new Set(weddingDestinations.flatMap(w => w.weddingTypes)))
  const capacities = Array.from(new Set(weddingDestinations.map(w => w.capacity)))

  // Filter wedding destinations
  const filteredDestinations = weddingDestinations.filter(destination => {
    const matchesType = !selectedType || destination.weddingTypes.includes(selectedType)
    const matchesCapacity = !selectedCapacity || destination.capacity === selectedCapacity
    
    return matchesType && matchesCapacity
  })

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
            <div className="flex justify-center mb-6">
              <Heart className="w-16 h-16 text-primary animate-bounce-gentle" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6">
              Destination Weddings
            </h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Say "I do" in the most beautiful places on earth. We'll help you create 
              the perfect destination wedding that you and your guests will remember forever.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wedding Planning Process */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Your Dream Wedding in 4 Simple Steps
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              We make destination wedding planning effortless with our proven process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Choose Your Dream Location',
                description: 'Browse our curated collection of stunning wedding destinations around the world.',
                icon: '🌍'
              },
              {
                step: '02',
                title: 'Plan Your Perfect Day',
                description: 'Work with our wedding specialists to design every detail of your special day.',
                icon: '💍'
              },
              {
                step: '03',
                title: 'Coordinate Everything',
                description: 'We handle all the logistics, from travel arrangements to vendor coordination.',
                icon: '📋'
              },
              {
                step: '04',
                title: 'Celebrate & Enjoy',
                description: 'Relax and enjoy your perfect day while we ensure everything runs smoothly.',
                icon: '🎉'
              }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="text-sm font-semibold text-primary mb-2">{step.step}</div>
                <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                <p className="text-muted text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-[var(--bg)] border-b border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Wedding Type Filter */}
            <div className="flex-1">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              >
                <option value="">All Wedding Types</option>
                {weddingTypes.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Capacity Filter */}
            <div className="lg:w-48">
              <select
                value={selectedCapacity}
                onChange={(e) => setSelectedCapacity(e.target.value)}
                className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              >
                <option value="">All Capacities</option>
                {capacities.map(capacity => (
                  <option key={capacity} value={capacity}>
                    {capacity}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            {(selectedType || selectedCapacity) && (
              <button
                onClick={() => {
                  setSelectedType('')
                  setSelectedCapacity('')
                }}
                className="px-6 py-3 bg-primary text-white rounded-theme hover:bg-primary-90 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Wedding Destinations */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-primary">
              {filteredDestinations.length} Wedding Destination{filteredDestinations.length !== 1 ? 's' : ''} Found
            </h2>
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group bg-[var(--bg)] rounded-theme shadow-theme hover:shadow-theme-lg transition-all duration-300 overflow-hidden border border-theme"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={destination.heroImage}
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Wedding Types */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {destination.weddingTypes.slice(0, 2).map((type) => (
                      <span
                        key={type}
                        className="px-2 py-1 bg-primary-90 text-white text-xs font-medium rounded-full backdrop-blur-sm"
                      >
                        {type}
                      </span>
                    ))}
                  </div>

                  {/* Rating */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-800">{destination.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-1 group-hover:text-accent transition-colors">
                        {destination.name}
                      </h3>
                      <div className="flex items-center gap-1 text-muted">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{destination.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        ${destination.priceFrom.toLocaleString()}
                        {destination.priceTo && <span className="text-sm text-muted"> - ${destination.priceTo.toLocaleString()}</span>}
                      </div>
                      <div className="text-sm text-muted">from</div>
                    </div>
                  </div>

                  <p className="text-muted text-sm mb-4 line-clamp-2">
                    {destination.description}
                  </p>

                  {/* Wedding Details */}
                  <div className="flex items-center gap-4 text-sm text-muted mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{destination.capacity}</span>
                    </div>
                    <div className="px-2 py-1 bg-surface text-xs rounded-full">
                      {destination.bestSeason}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {destination.highlights.slice(0, 3).map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2 py-1 bg-surface text-xs text-muted rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(destination.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted">
                        {destination.reviews} reviews
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/weddings/${destination.id}`}
                    className="group/btn inline-flex items-center gap-2 w-full justify-center px-4 py-3 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300"
                  >
                    Plan My Wedding
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-12 h-12 text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">
                No wedding destinations found
              </h3>
              <p className="text-muted">
                Try adjusting your search criteria or browse all wedding destinations.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary mb-4">
              Ready to Plan Your Dream Wedding?
            </h2>
            <p className="text-lg text-muted mb-8">
              Let our wedding specialists help you create the perfect destination wedding experience.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300 shadow-theme-lg"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default WeddingsPage

