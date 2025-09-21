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