'use client'

import React from 'react'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star, Users, ArrowLeft, Heart, Share2, Check } from 'lucide-react'
import Link from 'next/link'
import { weddingDestinations } from '@/data/weddings'
import InquiryForm from '@/components/InquiryForm'

interface WeddingDetailPageProps {
  params: {
    id: string
  }
}

const WeddingDetailPage: React.FC<WeddingDetailPageProps> = ({ params }) => {
  const wedding = weddingDestinations.find(w => w.id === parseInt(params.id))

  if (!wedding) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Back Button */}
      <div className="sticky top-16 z-40 bg-[var(--bg)]/80 backdrop-blur-md border-b border-theme">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/weddings"
            className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Wedding Destinations
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-96 lg:h-[500px] overflow-hidden">
        <Image
          src={wedding.heroImage}
          alt={wedding.name}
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
              <span className="px-3 py-1 bg-primary text-white text-sm font-medium rounded-full">
                Wedding Venue
              </span>
              <span className="text-lg">{wedding.location}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {wedding.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-semibold">{wedding.rating}</span>
                <span className="text-gray-300">({wedding.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-gray-300">
                <Users className="w-4 h-4" />
                <span>{wedding.capacity}</span>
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
              <h2 className="text-2xl font-bold text-primary mb-4">About This Venue</h2>
              <p className="text-muted leading-relaxed text-lg">
                {wedding.description}
              </p>
            </motion.div>

            {/* Wedding Types */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">Wedding Styles</h3>
              <div className="flex flex-wrap gap-3">
                {wedding.weddingTypes.map((type) => (
                  <span
                    key={type}
                    className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-full"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">Venue Highlights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {wedding.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-surface rounded-theme">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">What's Included</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {wedding.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-surface rounded-theme">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-muted">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-primary mb-4">Venue Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {wedding.gallery.map((image, index) => (
                  <div key={index} className="relative h-48 rounded-theme overflow-hidden">
                    <Image
                      src={image}
                      alt={`${wedding.name} ${index + 1}`}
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
                  ${wedding.priceFrom.toLocaleString()}
                  {wedding.priceTo && (
                    <span className="text-lg text-muted"> - ${wedding.priceTo.toLocaleString()}</span>
                  )}
                </div>
                <div className="text-muted">starting from</div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-sm text-muted">
                  <Users className="w-4 h-4" />
                  <span>{wedding.capacity}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span>Best time: {wedding.bestSeason}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span>Location: {wedding.country}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300">
                  Plan My Wedding
                </button>
                <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface border border-theme text-primary font-semibold rounded-theme hover:bg-[var(--hover)] transition-all duration-300">
                  Get Custom Quote
                </button>
              </div>
            </motion.div>

            {/* Wedding Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-surface rounded-theme p-6 border border-theme"
            >
              <h3 className="text-lg font-bold text-primary mb-4">Wedding Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Venue:</span>
                  <span className="font-medium">{wedding.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Location:</span>
                  <span className="font-medium">{wedding.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Country:</span>
                  <span className="font-medium">{wedding.country}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Capacity:</span>
                  <span className="font-medium">{wedding.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Best Season:</span>
                  <span className="font-medium">{wedding.bestSeason}</span>
                </div>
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
              Ready to Plan Your Wedding at {wedding.name}?
            </h2>
            <p className="text-lg text-muted">
              Get in touch with our wedding specialists to plan your perfect destination wedding.
            </p>
          </motion.div>
          <InquiryForm isModal={false} />
        </div>
      </section>
    </div>
  )
}

export default WeddingDetailPage
