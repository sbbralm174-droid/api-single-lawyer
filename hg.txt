
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  FiCalendar, 
  FiUser, 
  FiClock, 
  FiTag, 
  FiSearch,
  FiChevronRight,
  FiBookOpen,
  FiTrendingUp,
  FiFilter,
  FiX,
  FiLoader
} from 'react-icons/fi'
import { motion } from 'framer-motion'

const categories = [
  'All Articles',
  'Family Law',
  'Corporate Law',
  'Real Estate',
  'Criminal Law',
  'Tax Law',
  'Business Law',
  'Employment Law',
  'Estate Planning'
]

const popularTags = [
  'Legal Tips', 'Case Studies', 'Legislation', 'Compliance', 'Contracts',
  'Business', 'Family', 'Property', 'Tax', 'Employment', 'Startups'
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [blogPosts, setBlogPosts] = useState([])
  const [featuredPosts, setFeaturedPosts] = useState([])
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    hasMore: false
  })

  // Fetch blogs function
  const fetchBlogs = async (page = 1, reset = false) => {
    try {
      setLoading(true)
      
      const params = new URLSearchParams()
      if (selectedCategory !== 'All Articles') {
        params.append('category', selectedCategory)
      }
      if (selectedTag) {
        params.append('tag', selectedTag)
      }
      if (searchQuery) {
        params.append('search', searchQuery)
      }
      params.append('page', page)
      params.append('limit', 8)

      const response = await fetch(`/api/blog?${params}`)
      const data = await response.json()

      if (data.success) {
        if (reset) {
          setBlogPosts(data.data)
        } else {
          setBlogPosts(prev => [...prev, ...data.data])
        }
        setPagination(data.pagination)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to fetch blog posts')
      console.error('Error fetching blogs:', err)
    } finally {
      setLoading(false)
    }
  }

  // Fetch featured posts
  const fetchFeaturedPosts = async () => {
    try {
      const response = await fetch('/api/blog?featured=true&limit=2')
      const data = await response.json()
      if (data.success) {
        setFeaturedPosts(data.data)
      }
    } catch (err) {
      console.error('Error fetching featured posts:', err)
    }
  }

  // Fetch recent posts
  const fetchRecentPosts = async () => {
    try {
      const response = await fetch('/api/blog?limit=3')
      const data = await response.json()
      if (data.success) {
        setRecentPosts(data.data)
      }
    } catch (err) {
      console.error('Error fetching recent posts:', err)
    }
  }

  // Initial load
  useEffect(() => {
    fetchBlogs(1, true)
    fetchFeaturedPosts()
    fetchRecentPosts()
  }, [])

  // Fetch when filters change
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      fetchBlogs(1, true)
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [selectedCategory, selectedTag, searchQuery])

  const filteredPosts = blogPosts

  const handleLoadMore = () => {
    if (pagination.hasMore) {
      fetchBlogs(pagination.page + 1)
    }
  }

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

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
              Legal Insights & Articles
            </motion.h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Stay informed with the latest legal news, insights, and practical advice from our expert attorneys.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles, topics, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <FiX />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Featured Articles
              </h2>
              <span className="text-blue-600 dark:text-blue-400 font-medium">
                Latest Insights
              </span>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
                >
                  <Link href={`/blog/${post.slug}`}>
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                          {post.category}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">
                          {formatDate(post.date)}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                            <FiUser size={14} />
                            <span className="text-sm">{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                            <FiClock size={14} />
                            <span className="text-sm">{post.readTime}</span>
                          </div>
                        </div>
                        <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                          Read Article <FiChevronRight className="inline ml-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-1/4">
              <div className="sticky top-24 space-y-8">
                {/* Categories */}
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiBookOpen className="mr-2" />
                    Categories
                  </h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Popular Tags */}
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiTag className="mr-2" />
                    Popular Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                          selectedTag === tag
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Posts */}
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiTrendingUp className="mr-2" />
                    Recent Articles
                  </h3>
                  <div className="space-y-4">
                    {recentPosts.map((post) => (
                      <Link
                        key={post._id}
                        href={`/blog/${post.slug}`}
                        className="block group"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="text-2xl">{post.image || '📝'}</div>
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                              {post.title}
                            </h4>
                            <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                              <FiCalendar size={12} />
                              <span>{formatDate(post.date)}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
                  <h3 className="text-lg font-bold mb-3">
                    Stay Updated
                  </h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Subscribe to our newsletter for the latest legal insights.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <button className="w-full bg-white text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content - Blog Posts */}
            <main className="lg:w-3/4">
              {/* Filter Info */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCategory === 'All Articles' ? 'All Articles' : selectedCategory}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    {loading ? 'Loading...' : `${filteredPosts.length} articles found`}
                  </p>
                </div>
                
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg mt-4 sm:mt-0"
                >
                  <FiFilter />
                  <span>Filters</span>
                </button>
              </div>

              {/* Mobile Filters */}
              {showFilters && (
                <div className="lg:hidden mb-8 bg-white dark:bg-gray-900 rounded-xl p-6 shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 dark:text-white">Filters</h3>
                    <button onClick={() => setShowFilters(false)}>
                      <FiX />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Category
                      </label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Tag
                      </label>
                      <select
                        value={selectedTag}
                        onChange={(e) => setSelectedTag(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      >
                        <option value="">All Tags</option>
                        {popularTags.map((tag) => (
                          <option key={tag} value={tag}>
                            {tag}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Loading State */}
              {loading && blogPosts.length === 0 ? (
                <div className="text-center py-16">
                  <FiLoader className="animate-spin mx-auto text-4xl text-blue-600 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Loading articles...</p>
                </div>
              ) : error ? (
                // Error State
                <div className="text-center py-16">
                  <div className="text-6xl mb-6">❌</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    Error Loading Articles
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {error}
                  </p>
                  <button
                    onClick={() => fetchBlogs(1, true)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredPosts.length > 0 ? (
                <>
                  {/* Blog Posts Grid */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredPosts.map((post, index) => (
                      <motion.article
                        key={post._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow hover:shadow-xl transition-shadow group"
                      >
                        <Link href={`/blog/${post.slug}`}>
                          <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                                {post.category}
                              </span>
                              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                                <FiCalendar size={12} />
                                <span>{formatDate(post.date)}</span>
                              </div>
                            </div>
                            
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                              {post.title}
                            </h3>
                            
                            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                              {post.excerpt}
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                                  <FiUser size={12} />
                                  <span>{post.author}</span>
                                </div>
                                <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                                  <FiClock size={12} />
                                  <span>{post.readTime}</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                {post.tags?.slice(0, 2).map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-xs"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.article>
                    ))}
                  </div>

                  {/* Load More Button */}
                  {pagination.hasMore && (
                    <div className="mt-12 text-center">
                      <button
                        onClick={handleLoadMore}
                        disabled={loading}
                        className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? 'Loading...' : 'Load More Articles'}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                // No Results Found
                <div className="text-center py-16">
                  <div className="text-6xl mb-6">🔍</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    No articles found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Try adjusting your search or filter criteria
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('All Articles')
                      setSearchQuery('')
                      setSelectedTag('')
                    }}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Need Legal Advice?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Our blog provides general information. For specific legal advice regarding your situation, 
            schedule a consultation with our expert attorneys.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Schedule Consultation
            </a>
            <a
              href="tel:+1234567890"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Call: (123) 456-7890
            </a>
          </div>
        </div>
      </section>
    </>
  )
}