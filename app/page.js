// app/page.js
"use client"

import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import Testimonials from '@/components/sections/Testimonials'
import ContactSection from '@/components/sections/ContactSection'
import { FiAward, FiUsers, FiBriefcase, FiClock } from 'react-icons/fi'
import { motion } from 'framer-motion'

const stats = [
  { icon: <FiBriefcase />, value: '500+', label: 'Cases Won' },
  { icon: <FiUsers />, value: '1000+', label: 'Clients Served' },
  { icon: <FiAward />, value: '25+', label: 'Awards' },
  { icon: <FiClock />, value: '20+', label: 'Years Experience' },
]

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Stats Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl text-primary-600 dark:text-primary-400 mb-2">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">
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

      {/* Introduction */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Expert Legal Representation You Can Trust
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                With over two decades of experience, John Lawford provides exceptional 
                legal services across multiple practice areas. Our commitment to 
                excellence and client success has earned us numerous awards and 
                recognition in the legal community.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                We believe in building strong attorney-client relationships based 
                on trust, transparency, and results. Every case receives personalized 
                attention and strategic planning to achieve the best possible outcome.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-primary-100 dark:bg-primary-900/20 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Why Choose Us?
                </h3>
                <ul className="space-y-4">
                  {[
                    '24/7 Availability for Emergency Cases',
                    'Free Initial Consultation',
                    'Transparent Fee Structure',
                    'Personalized Case Strategy',
                    'Experienced Trial Lawyers',
                    'Multilingual Legal Team',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Services />
      <Testimonials />
      <ContactSection />
    </>
  )
}