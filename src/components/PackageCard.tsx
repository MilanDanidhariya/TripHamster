'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, Clock, Users, ArrowRight } from 'lucide-react'
import { Package } from '@/data/packages'

interface PackageCardProps {
  package: Package
  index?: number
}

const PackageCard: React.FC<PackageCardProps> = ({ package: pkg, index = 0 }) => {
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
      <div className="relative h-48 overflow-hidden">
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
            <div className="text-sm text-muted">{pkg.destination}</div>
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
  )
}

export default PackageCard