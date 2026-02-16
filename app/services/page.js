// app/services/page.js
'use client'

import { useState } from 'react'
import { 
  FiBriefcase, 
  FiUsers, 
  FiHome, 
  FiShield, 
  FiFileText, 
  FiDollarSign,
  FiCode,
  FiTrendingUp,
  FiCheckCircle,
  FiArrowRight,
  FiClock,
  FiDollarSign as FiDollar,
  FiStar
} from 'react-icons/fi'
import { motion } from 'framer-motion'

const services = [
  {
    icon: <FiBriefcase />,
    title: 'Corporate Law',
    description: 'Comprehensive legal services for businesses of all sizes. We help companies navigate complex legal landscapes.',
    features: [
      'Business Formation & Incorporation',
      'Contracts & Agreements',
      'Mergers & Acquisitions',
      'Corporate Governance',
      'Compliance & Regulatory Matters',
      'Intellectual Property Protection'
    ],
    price: 'Starting from $5,000',
    duration: 'Varies by project',
    popular: true
  },
  {
    icon: <FiUsers />,
    title: 'Family Law',
    description: 'Sensitive and professional handling of family legal matters with compassion and expertise.',
    features: [
      'Divorce & Separation',
      'Child Custody & Support',
      'Adoption & Guardianship',
      'Prenuptial Agreements',
      'Domestic Violence Protection',
      'Property Division'
    ],
    price: 'Starting from $3,500',
    duration: '3-12 months',
    popular: false
  },
  {
    icon: <FiShield />,
    title: 'Criminal Defense',
    description: 'Aggressive defense representation for all criminal charges with a track record of success.',
    features: [
      'Felony & Misdemeanor Defense',
      'DUI/DWI Cases',
      'Drug Charges',
      'White Collar Crimes',
      'Appeals & Post-Conviction',
      'Traffic Violations'
    ],
    price: 'Starting from $4,000',
    duration: 'Case dependent',
    popular: true
  },
  {
    icon: <FiHome />,
    title: 'Real Estate Law',
    description: 'Expert guidance through property transactions and real estate disputes.',
    features: [
      'Property Transactions',
      'Landlord-Tenant Disputes',
      'Zoning & Land Use',
      'Title Searches & Insurance',
      'Mortgage & Financing',
      'Construction Law'
    ],
    price: 'Starting from $2,500',
    duration: '1-6 months',
    popular: false
  },
  {
    icon: <FiFileText />,
    title: 'Estate Planning',
    description: 'Secure your legacy with comprehensive estate planning and probate services.',
    features: [
      'Wills & Trusts',
      'Probate Administration',
      'Power of Attorney',
      'Living Wills',
      'Estate Tax Planning',
      'Asset Protection'
    ],
    price: 'Starting from $1,500',
    duration: '1-3 months',
    popular: false
  },
  {
    icon: <FiDollarSign />,
    title: 'Tax Law',
    description: 'Strategic tax planning and representation for individuals and businesses.',
    features: [
      'Tax Planning & Strategy',
      'IRS Disputes & Audits',
      'Business Taxation',
      'International Tax Matters',
      'Tax Litigation',
      'Tax Compliance'
    ],
    price: 'Starting from $3,000',
    duration: 'Varies',
    popular: false
  },
  {
    icon: <FiCode />,
    title: 'Intellectual Property',
    description: 'Protect your innovations and creative works with expert IP legal services.',
    features: [
      'Trademark Registration',
      'Patent Applications',
      'Copyright Protection',
      'IP Licensing',
      'Trade Secret Protection',
      'IP Litigation'
    ],
    price: 'Starting from $4,500',
    duration: '6-18 months',
    popular: true
  },
  {
    icon: <FiTrendingUp />,
    title: 'Employment Law',
    description: 'Legal support for employment matters and workplace disputes.',
    features: [
      'Employment Contracts',
      'Discrimination Claims',
      'Wrongful Termination',
      'Wage & Hour Disputes',
      'Workplace Policies',
      'Labor Relations'
    ],
    price: 'Starting from $3,500',
    duration: '3-9 months',
    popular: false
  }
]

const serviceCategories = [
  'All Services',
  'Business Law',
  'Personal Law',
  'Criminal Law',
  'Property Law'
]

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Services')
  const [expandedService, setExpandedService] = useState(null)

  const filteredServices = selectedCategory === 'All Services' 
    ? services 
    : services.filter(service => {
        const categories = {
          'Business Law': ['Corporate Law', 'Tax Law', 'Intellectual Property', 'Employment Law'],
          'Personal Law': ['Family Law', 'Estate Planning'],
          'Criminal Law': ['Criminal Defense'],
          'Property Law': ['Real Estate Law']
        }
        return categories[selectedCategory]?.includes(service.title)
      })

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Our Legal Services
            </motion.h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Comprehensive legal solutions tailored to meet your specific needs with 
              expertise, dedication, and personalized attention.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {serviceCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 ${
                  service.popular ? 'border-2 border-blue-500' : 'border border-gray-200 dark:border-gray-800'
                }`}
              >
                {service.popular && (
                  <div className="bg-blue-600 text-white text-xs font-bold py-1 px-3 absolute top-4 right-4 rounded-full">
                    <FiStar className="inline mr-1" size={12} />
                    Popular
                  </div>
                )}
                
                <div className="p-6">
                  <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-2xl text-blue-600 dark:text-blue-400">
                      {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <FiClock className="mr-2" size={16} />
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <FiDollar className="mr-2" size={16} />
                      <span>{service.price}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setExpandedService(expandedService === service.title ? null : service.title)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
                  >
                    {expandedService === service.title ? 'Show Less' : 'View Details'}
                    <FiArrowRight className={`ml-2 transition-transform ${
                      expandedService === service.title ? 'rotate-90' : ''
                    }`} />
                  </button>
                </div>
                
                {/* Expanded Details */}
                {expandedService === service.title && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-6 pb-6"
                  >
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                      <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                        Service Includes:
                      </h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <FiCheckCircle className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
                        <a
                          href="/contact"
                          className="block w-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white py-2 rounded-lg font-medium text-center transition-colors"
                        >
                          Schedule Consultation
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Process
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A structured approach to ensure the best possible outcome for your case
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'Free case evaluation to understand your situation'
              },
              {
                step: '02',
                title: 'Case Analysis',
                description: 'Thorough review of facts and legal strategy development'
              },
              {
                step: '03',
                title: 'Action Plan',
                description: 'Detailed roadmap with timelines and expected outcomes'
              },
              {
                step: '04',
                title: 'Representation',
                description: 'Aggressive representation and continuous communication'
              }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Flexible Pricing Options
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Choose the payment structure that works best for your situation
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Hourly Rate',
                price: '$350/hr',
                features: [
                  'Ideal for ongoing legal matters',
                  'Transparent time tracking',
                  'Monthly detailed invoices',
                  'Flexible engagement terms'
                ],
                recommended: false
              },
              {
                name: 'Flat Fee',
                price: 'Case Specific',
                features: [
                  'Predictable total cost',
                  'No hidden charges',
                  'Ideal for specific projects',
                  'Full scope transparency'
                ],
                recommended: true
              },
              {
                name: 'Contingency',
                price: 'No Win, No Fee',
                features: [
                  'Available for eligible cases',
                  'Payment only if we win',
                  'Risk-free representation',
                  'Percentage-based recovery'
                ],
                recommended: false
              }
            ].map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg ${
                  plan.recommended ? 'border-2 border-blue-500 relative' : ''
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-6">
                  {plan.price}
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <FiCheckCircle className="text-green-500 mr-2" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="w-full py-3 rounded-lg font-medium transition-colors ${
                  plan.recommended
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white'
                }">
                  Choose Plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Common questions about our legal services
              </p>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  question: 'How much do your legal services cost?',
                  answer: 'Our pricing varies based on the complexity of your case and the type of service required. We offer hourly rates, flat fees, and contingency arrangements depending on the nature of your legal matter.'
                },
                {
                  question: 'What is your success rate?',
                  answer: 'We maintain a success rate of over 90% across all practice areas. However, we believe every case is unique and we focus on achieving the best possible outcome for each client based on their specific circumstances.'
                },
                {
                  question: 'How long does a typical case take?',
                  answer: 'Case duration varies significantly based on complexity. Simple matters may resolve in a few weeks, while complex litigation can take several months or years. We provide realistic timelines during our initial consultation.'
                },
                {
                  question: 'Do you offer free consultations?',
                  answer: 'Yes, we offer a free initial consultation to evaluate your case, discuss your options, and determine if we\'re the right fit for your legal needs.'
                },
                {
                  question: 'What sets your firm apart from others?',
                  answer: 'Our combination of 20+ years experience, personalized attention, transparent communication, and commitment to achieving the best results for our clients sets us apart. We treat every case with the importance it deserves.'
                }
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow"
                >
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and let us help you navigate 
            your legal challenges with confidence and expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Schedule Free Consultation
            </a>
            <a
              href="tel:+1234567890"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Call Now: (123) 456-7890
            </a>
          </div>
        </div>
      </section>
    </>
  )
}