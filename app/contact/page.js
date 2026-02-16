'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiClock,
  FiSend,
  FiCheckCircle,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiInstagram
} from 'react-icons/fi'
import ContactForm from '@/components/sections/ContactForm'
import dynamic from 'next/dynamic'

// Dynamically import map component
const DynamicMap = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl" />
  )
})

// Icon mapping
const iconMap = {
  FiMail, FiPhone, FiMapPin, FiClock, FiFacebook, FiTwitter, FiLinkedin, FiInstagram
}

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [contactInfo, setContactInfo] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchContactInfo()
  }, [])

  const fetchContactInfo = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/contact-info')
      
      if (!response.ok) {
        throw new Error('Failed to fetch contact info')
      }
      
      const data = await response.json()
      setContactInfo(data)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching contact info:', err)
    } finally {
      setLoading(false)
    }
  }

  const getMapInfo = () => {
    const mapInfo = contactInfo.find(item => item.type === 'map')
    return mapInfo || {
      metadata: {
        lat: '40.7128',
        lng: '-74.0060',
        zoom: '14'
      }
    }
  }

  const handleFormSubmit = async (data) => {
    try {
      const response = await fetch('/api/contact-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      setFormSubmitted(true)
      setTimeout(() => setFormSubmitted(false), 5000)
    } catch (error) {
      console.error('Form submission error:', error)
    }
  }

  const renderIcon = (iconName) => {
    const IconComponent = iconMap[iconName] || FiMapPin
    return <IconComponent />
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Ready to discuss your legal needs? Contact us for a free consultation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding">
        <div className="container-custom">
          {formSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl"
            >
              <div className="flex items-center space-x-3">
                <FiCheckCircle className="text-green-600 dark:text-green-400 text-xl" />
                <div>
                  <h3 className="font-semibold text-green-800 dark:text-green-300">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-green-700 dark:text-green-400 text-sm">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <div className="mb-8 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl">
              <p className="text-red-700 dark:text-red-400">{error}</p>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                {contactInfo
                  .filter(item => item.type !== 'map')
                  .sort((a, b) => a.order - b.order)
                  .map((item, index) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`${item.bgColor} rounded-xl p-6`}
                  >
                    <div className="flex items-center space-x-4 mb-3">
                      <div className={`p-3 rounded-lg ${item.iconColor} bg-white/50 dark:bg-black/20`}>
                        {renderIcon(item.icon)}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <div className="space-y-1">
                      {item.details.map((detail, i) => (
                        <p key={i} className="text-gray-700 dark:text-gray-300">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Dynamic Map */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-8 rounded-xl overflow-hidden shadow-lg h-64"
              >
                <DynamicMap {...getMapInfo().metadata} />
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                    <FiSend className="text-2xl text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Send Us a Message
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Fill out the form below and we'll respond promptly
                    </p>
                  </div>
                </div>

                <ContactForm onSubmit={handleFormSubmit} />
              </div>

              {/* Emergency Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      Emergency Legal Assistance
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      Available 24/7 for urgent legal matters
                    </p>
                  </div>
                  <a
                    href="tel:+1234567890"
                    className="btn-primary bg-red-600 hover:bg-red-700"
                  >
                    <FiPhone className="mr-2" />
                    Emergency Call
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}