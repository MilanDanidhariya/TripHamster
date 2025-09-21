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