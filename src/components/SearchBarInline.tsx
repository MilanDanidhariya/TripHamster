'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Calendar, Users, ArrowRight } from 'lucide-react'

const SearchBarInline: React.FC = () => {
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: '2'
  })

  const destinations = [
    'Bali, Indonesia',
    'Santorini, Greece',
    'Swiss Alps, Switzerland',
    'Tokyo, Japan',
    'Maldives',
    'Paris, France',
    'Tuscany, Italy',
    'Kyoto, Japan'
  ]

  const guestOptions = [
    { value: '1', label: '1 Guest' },
    { value: '2', label: '2 Guests' },
    { value: '3', label: '3 Guests' },
    { value: '4', label: '4 Guests' },
    { value: '5+', label: '5+ Guests' }
  ]

  const handleInputChange = (field: string, value: string) => {
    setSearchData(prev => ({ ...prev, [field]: value }))
  }

  const handleSearch = () => {
    // Handle search logic here
    console.log('Search data:', searchData)
  }

  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Find Your Perfect Trip
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Search through our curated destinations and packages to find the perfect adventure for you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-[var(--bg)] rounded-theme shadow-theme-lg p-6 border border-theme">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Destination */}
              <div className="relative">
                <label className="block text-sm font-medium text-muted mb-2">
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                  <select
                    value={searchData.destination}
                    onChange={(e) => handleInputChange('destination', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  >
                    <option value="">Choose destination</option>
                    {destinations.map((dest) => (
                      <option key={dest} value={dest}>
                        {dest}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Check In */}
              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Check In
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="date"
                    value={searchData.checkIn}
                    onChange={(e) => handleInputChange('checkIn', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              {/* Check Out */}
              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Check Out
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="date"
                    value={searchData.checkOut}
                    onChange={(e) => handleInputChange('checkOut', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                  <select
                    value={searchData.guests}
                    onChange={(e) => handleInputChange('guests', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  >
                    {guestOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <div className="mt-6 flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSearch}
                className="group inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300 shadow-theme"
              >
                <Search className="w-5 h-5" />
                Explore Trips
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SearchBarInline