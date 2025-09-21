'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Star, Clock, ArrowRight } from 'lucide-react'
import { Destination } from '@/data/destinations'

interface DestinationCardProps {
  destination: Destination
  index?: number
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination, index = 0 }) => {
  return (
    <motion.div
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
        
        {/* Rating */}
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold text-gray-800">{destination.rating}</span>
        </div>

        {/* Tags */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          {destination.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
                        className="px-2 py-1 bg-primary-90 text-white text-xs font-medium rounded-full backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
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
              <span className="text-sm">{destination.country}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">${destination.priceFrom}</div>
            <div className="text-sm text-muted">from</div>
          </div>
        </div>

        <p className="text-muted text-sm mb-4 line-clamp-2">
          {destination.description}
        </p>

        {/* Highlights */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-sm text-muted mb-2">
            <Clock className="w-4 h-4" />
            <span>{destination.duration}</span>
            <span>•</span>
            <span>{destination.bestSeason}</span>
          </div>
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
          href={`/destinations/${destination.id}`}
          className="group/btn inline-flex items-center gap-2 w-full justify-center px-4 py-3 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300"
        >
          View Details
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  )
}

export default DestinationCard