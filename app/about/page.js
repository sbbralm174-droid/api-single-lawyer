// app/about/page.js
'use client'

import { useState } from 'react'
import { 
  FiAward, 
  FiBriefcase, 
  FiUsers, 
  FiCalendar,
  FiCheckCircle,
  FiMapPin,
  FiGlobe,
  FiBookOpen
} from 'react-icons/fi'
import { motion } from 'framer-motion'

const stats = [
  { icon: <FiBriefcase />, value: '500+', label: 'Cases Handled' },
  { icon: <FiUsers />, value: '1000+', label: 'Clients Served' },
  { icon: <FiAward />, value: '25+', label: 'Awards Won' },
  { icon: <FiCalendar />, value: '20+', label: 'Years Experience' },
]

const education = [
  {
    year: '2005',
    degree: 'Juris Doctor (J.D.)',
    institution: 'Harvard Law School',
    description: 'Graduated Magna Cum Laude'
  },
  {
    year: '2001',
    degree: 'Bachelor of Arts in Political Science',
    institution: 'Yale University',
    description: 'Minor in Economics'
  }
]

const experience = [
  {
    year: '2015 - Present',
    position: 'Senior Partner',
    company: 'Lawford & Associates',
    description: 'Founded own law firm specializing in corporate and family law'
  },
  {
    year: '2010 - 2015',
    position: 'Associate Attorney',
    company: 'Smith & Johnson Law Firm',
    description: 'Specialized in criminal defense and litigation'
  },
  {
    year: '2005 - 2010',
    position: 'Junior Associate',
    company: 'Metropolitan Legal Group',
    description: 'Started career in general practice law'
  }
]

const awards = [
  'Best Lawyer Award - National Bar Association (2022)',
  'Top 100 Attorneys in America - Legal Elite (2021)',
  'Excellence in Corporate Law - Business Law Journal (2020)',
  'Client Choice Award - Legal Professionals (2019)',
  'Outstanding Service Award - State Bar Association (2018)'
]

const practiceAreas = [
  'Corporate Law',
  'Family Law',
  'Criminal Defense',
  'Real Estate Law',
  'Estate Planning',
  'Tax Law',
  'Intellectual Property',
  'Employment Law'
]

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('experience')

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
              About John Lawford
            </motion.h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Award-winning attorney with over 20 years of experience providing 
              exceptional legal representation and personalized service.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg"
              >
                <div className="text-3xl text-blue-600 dark:text-blue-400 mb-3">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Professional Background
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  John Lawford is a distinguished attorney with over two decades of 
                  experience in multiple areas of law. His dedication to client success 
                  and commitment to excellence have earned him recognition as one of 
                  the leading attorneys in the region.
                </p>
                <p>
                  After graduating from Harvard Law School, John began his career at 
                  Metropolitan Legal Group, where he developed his skills in various 
                  practice areas. His passion for justice and client advocacy led him 
                  to establish his own firm in 2015.
                </p>
                <p>
                  John believes in building strong attorney-client relationships based 
                  on trust, transparency, and results. He takes pride in providing 
                  personalized attention to every case and developing strategic 
                  approaches tailored to each client's unique situation.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Core Values
              </h3>
              <div className="space-y-4">
                {[
                  'Integrity and Honesty in All Dealings',
                  'Client-Centered Approach',
                  'Excellence in Legal Representation',
                  'Clear and Transparent Communication',
                  'Confidentiality and Privacy',
                  'Commitment to Justice'
                ].map((value, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <FiCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs Section - Experience & Education */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8">
              {['experience', 'education', 'awards'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium text-sm uppercase tracking-wider transition-colors ${
                    activeTab === tab
                      ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              {/* Experience Tab */}
              {activeTab === 'experience' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  {experience.map((exp, index) => (
                    <div key={index} className="relative pl-8 pb-8">
                      <div className="absolute left-0 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                      <div className="absolute left-2 top-4 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700"></div>
                      <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {exp.position}
                          </h3>
                          <span className="text-blue-600 dark:text-blue-400 font-medium">
                            {exp.year}
                          </span>
                        </div>
                        <div className="text-gray-700 dark:text-gray-300 font-medium mb-2">
                          {exp.company}
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Education Tab */}
              {activeTab === 'education' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  {education.map((edu, index) => (
                    <div key={index} className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {edu.degree}
                          </h3>
                          <div className="text-gray-700 dark:text-gray-300 font-medium mt-1">
                            {edu.institution}
                          </div>
                        </div>
                        <span className="px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full font-medium">
                          {edu.year}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {edu.description}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Awards Tab */}
              {activeTab === 'awards' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg"
                >
                  <ul className="space-y-4">
                    {awards.map((award, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <FiAward className="text-yellow-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{award}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Practice Areas
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive legal expertise across multiple practice areas
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {practiceAreas.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-lg p-4 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-gray-700 dark:text-gray-300 font-medium">
                  {area}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Legal Philosophy
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                The principles that guide my practice
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <FiUsers />,
                  title: 'Client-First Approach',
                  description: 'Every decision is made with the client\'s best interest in mind.'
                },
                {
                  icon: <FiBookOpen />,
                  title: 'Continuous Learning',
                  description: 'Staying updated with the latest legal developments and precedents.'
                },
                {
                  icon: <FiGlobe />,
                  title: 'Community Service',
                  description: 'Providing pro bono services and supporting local legal initiatives.'
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <div className="text-2xl text-blue-600 dark:text-blue-400">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Discuss Your Legal Needs?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule a free consultation to discuss your case and learn how we can help you achieve the best possible outcome.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Contact Us Today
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