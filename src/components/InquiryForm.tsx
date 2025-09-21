'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, Heart } from 'lucide-react'

interface InquiryFormProps {
  onClose?: () => void
  isModal?: boolean
}

const InquiryForm: React.FC<InquiryFormProps> = ({ onClose, isModal = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    dates: '',
    guests: '2',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        destination: '',
        dates: '',
        guests: '2',
        message: ''
      })
      if (onClose) onClose()
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-green-500" />
        </motion.div>
        <h3 className="text-2xl font-bold text-primary mb-4">Hamster Packed Your Plan! 🐹</h3>
        <p className="text-muted mb-6">
          Thank you for your inquiry! Our travel specialists will get back to you within 24 hours.
        </p>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-4xl mb-4"
        >
          🎡
        </motion.div>
      </motion.div>
    )
  }

  return (
    <div className={`${isModal ? 'max-w-lg mx-auto' : 'max-w-2xl mx-auto'} bg-[var(--bg)] rounded-theme shadow-theme-lg border border-theme p-6`}>
      <div className="text-center mb-6">
        <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-primary mb-2">Plan Your Dream Trip</h2>
        <p className="text-muted">Tell us about your travel dreams and we'll make them come true!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your Name *"
            required
            className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email Address *"
            required
            className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Phone Number"
            className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
          />
          <select
            name="guests"
            value={formData.guests}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>
        </div>

        <input
          type="text"
          name="destination"
          value={formData.destination}
          onChange={handleInputChange}
          placeholder="Dream Destination *"
          required
          className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
        />

        <input
          type="text"
          name="dates"
          value={formData.dates}
          onChange={handleInputChange}
          placeholder="Preferred Travel Dates"
          className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          placeholder="Tell us about your dream trip..."
          rows={4}
          className="w-full px-4 py-3 bg-surface border border-theme rounded-theme focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
        />

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white font-semibold rounded-theme hover:bg-primary-90 transition-all duration-300 shadow-theme"
        >
          <Send className="w-5 h-5" />
          Send My Inquiry
        </motion.button>
      </form>
    </div>
  )
}

export default InquiryForm
