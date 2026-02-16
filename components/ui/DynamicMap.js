// components/ui/DynamicMap.js
'use client'

import { FiMapPin, FiExternalLink } from 'react-icons/fi'

export default function DynamicMap({ mapEmbed, googleMapLink, address }) {
  if (mapEmbed) {
    // If you have an embed code
    return (
      <div className="h-64">
        <div 
          className="w-full h-full"
          dangerouslySetInnerHTML={{ __html: mapEmbed }}
        />
      </div>
    )
  }

  // Fallback to Google Maps link
  const encodedAddress = encodeURIComponent(address)
  const mapsUrl = googleMapLink || `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`

  return (
    <div className="h-64 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex flex-col items-center justify-center p-4">
        <FiMapPin className="text-3xl text-primary-600 dark:text-primary-400 mb-4" />
        <p className="text-center text-gray-700 dark:text-gray-300 mb-2">
          {address}
        </p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <span>View on Google Maps</span>
          <FiExternalLink />
        </a>
      </div>
    </div>
  )
}