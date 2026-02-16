// components/layout/Footer.js
import Link from 'next/link'
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

const services = [
  'Corporate Law',
  'Family Law',
  'Criminal Defense',
  'Real Estate',
  'Estate Planning',
  'Tax Law'
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">JL</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">John Lawford</h2>
                <p className="text-gray-400">Attorney at Law</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Providing expert legal representation with integrity and dedication since 2003.
            </p>
            <div className="flex space-x-4">
              {[FiFacebook, FiTwitter, FiLinkedin, FiInstagram].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                  aria-label="Social media"
                >
                  <Icon className="text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FiMapPin className="text-blue-400 mt-1" />
                <span className="text-gray-400">
                  123 Legal Avenue<br />Suite 500<br />New York, NY 10001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FiPhone className="text-blue-400" />
                <a href="tel:+1234567890" className="text-gray-400 hover:text-white">
                  (123) 456-7890
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail className="text-blue-400" />
                <a href="mailto:contact@lawfordlaw.com" className="text-gray-400 hover:text-white">
                  contact@lawfordlaw.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} John Lawford & Associates. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Disclaimer: This website is for informational purposes only and does not constitute legal advice.
          </p>
        </div>
      </div>
    </footer>
  )
}