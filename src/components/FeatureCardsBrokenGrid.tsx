'use client'

import React from 'react'
import { destinations } from '@/data/destinations'
import DestinationCard from './DestinationCard'

const FeatureCardsBrokenGrid: React.FC = () => {
  const featuredDestinations = destinations.slice(0, 4)

  return (
    <section className="py-20 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Top Destinations
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Discover our most popular destinations, handpicked for their unique charm and unforgettable experiences.
          </p>
        </div>

        {/* Broken Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Large Featured Card */}
          <div className="lg:col-span-2 lg:row-span-2">
            <DestinationCard destination={featuredDestinations[0]} index={0} />
          </div>

          {/* Medium Card */}
          <div className="lg:col-span-1">
            <DestinationCard destination={featuredDestinations[1]} index={1} />
          </div>

          {/* Small Cards */}
          <div className="lg:col-span-1">
            <DestinationCard destination={featuredDestinations[2]} index={2} />
          </div>

          <div className="lg:col-span-1">
            <DestinationCard destination={featuredDestinations[3]} index={3} />
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="/destinations"
            className="inline-flex items-center gap-2 px-8 py-3 bg-surface text-primary font-semibold rounded-theme border border-theme hover:bg-[var(--hover)] transition-all duration-300"
          >
            View All Destinations
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default FeatureCardsBrokenGrid
