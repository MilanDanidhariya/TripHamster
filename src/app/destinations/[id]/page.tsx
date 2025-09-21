'use client'

import React from 'react'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Star, Clock, Users, ArrowLeft, Heart, Share2 } from 'lucide-react'
import Link from 'next/link'
import { destinations } from '@/data/destinations'
import InquiryForm from '@/components/InquiryForm'

interface DestinationDetailPageProps {
  params: {
    id: string
  }
}

const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({ params }) => {
  const destination = destinations.find(d => d.id === parseInt(params.id))

  if (!destination) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Back Button */}
      <div className="sticky top-16 z-40 bg-[var(--bg)]/80 backdrop-blur-md border-b border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Destinations
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-96 lg:h-[500px] overflow-hidden">
        <Image
          src={destination.heroImage}
          alt={destination.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <div className="absolute bottom-8 left-4 sm:left-8 lg:left-16 right-4 sm:right-8 lg:right-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{destination.country}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {destination.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-semibold">{destination.rating}</span>
                <span className="text-gray-300">({destination.reviews} reviews)</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-8 right-4 sm:right-8 lg:right-16 flex gap-2">
          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
            <Heart className="w-5 h-5 text-white" />
          </button>
          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
            <Share2 className="w-5 h-5 text-white" />
          </button>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-primary mb-4">About {destination.name}</h2>
              <p className="text-muted leading-relaxed text-lg">
                {destination.description}
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">What to Expect</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-surface rounded-theme">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {destination.gallery.map((image, index) => (
                  <div key={index} className="relative h-48 rounded-theme overflow-hidden">
                    <Image
                      src={image}
                      alt={`${destination.name} ${index + 1}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-surface rounded-theme p-6 border border-theme sticky top-24"
            >
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-primary mb-2">
                  ${destination.priceFrom}
                </div>
                <div className="text-muted">starting from</div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-sm text-muted">
                  <Clock className="w-4 h-4" />
                  <span>{destination.duration}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <Users className="w-4 h-4" />
                  <span>Perfect for couples & families</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <MapPin className="w-4 h-4" />
                  <span>Best time: {destination.bestSeason}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/packages"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300"
                >
                  View Packages
                </Link>
                <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface border border-theme text-primary font-semibold rounded-theme hover:bg-[var(--hover)] transition-all duration-300">
                  Get Custom Quote
                </button>
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-surface rounded-theme p-6 border border-theme"
            >
              <h3 className="text-lg font-bold text-primary mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {destination.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary text-white text-sm font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Inquiry Form Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-primary mb-4">
              Ready to Visit {destination.name}?
            </h2>
            <p className="text-lg text-muted">
              Get in touch with our travel specialists to plan your perfect trip.
            </p>
          </motion.div>
          <InquiryForm isModal={false} />
        </div>
      </section>
    </div>
  )
}

export default DestinationDetailPage
