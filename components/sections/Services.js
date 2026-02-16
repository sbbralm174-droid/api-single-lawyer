// components/sections/Services.js
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  FiBriefcase, 
  FiUsers, 
  FiHome, 
  FiShield, 
  FiFileText, 
  FiDollarSign,
  FiArrowRight
} from 'react-icons/fi'

const services = [
  {
    icon: <FiBriefcase />,
    title: 'Corporate Law',
    description: 'Business formation, contracts, mergers & acquisitions, compliance, and corporate governance.',
    features: ['Contract Review', 'Business Formation', 'M&A', 'Compliance']
  },
  {
    icon: <FiUsers />,
    title: 'Family Law',
    description: 'Divorce, child custody, adoption, prenuptial agreements, and family dispute resolution.',
    features: ['Divorce', 'Child Custody', 'Adoption', 'Prenuptial']
  },
  {
    icon: <FiShield />,
    title: 'Criminal Defense',
    description: 'Expert defense for criminal charges, DUI cases, and legal representation in court.',
    features: ['Felony Defense', 'DUI', 'Drug Charges', 'Appeals']
  },
  {
    icon: <FiHome />,
    title: 'Real Estate Law',
    description: 'Property transactions, landlord-tenant disputes, zoning issues, and title searches.',
    features: ['Property Transactions', 'Disputes', 'Zoning', 'Titles']
  },
  {
    icon: <FiFileText />,
    title: 'Estate Planning',
    description: 'Wills, trusts, probate, power of attorney, and comprehensive estate management.',
    features: ['Wills & Trusts', 'Probate', 'Power of Attorney', 'Estate Tax']
  },
  {
    icon: <FiDollarSign />,
    title: 'Tax Law',
    description: 'Tax planning, IRS disputes, business taxation, and international tax matters.',
    features: ['Tax Planning', 'IRS Disputes', 'Business Tax', 'International']
  }
]

export default function Services() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Comprehensive Legal Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We offer a wide range of legal services to meet your needs with expertise 
            and dedication.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg card-hover"
            >
              <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-6">
                <div className="text-2xl text-primary-600 dark:text-primary-400">
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {service.description}
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Key Areas:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              
              <Link
                href="/services"
                className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 group"
              >
                Learn More
                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/services"
            className="btn-primary inline-flex items-center"
          >
            View All Services
            <FiArrowRight className="ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}