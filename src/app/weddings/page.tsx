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