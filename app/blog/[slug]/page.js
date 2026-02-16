'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { 
  FiCalendar, 
  FiUser, 
  FiClock, 
  FiTag, 
  FiShare2,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiArrowLeft,
  FiBookmark,
  FiLoader
} from 'react-icons/fi'
import Link from 'next/link'

export default function BlogPostPage() {
  const params = useParams()
  const { slug } = params
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [relatedPosts, setRelatedPosts] = useState([])

  useEffect(() => {
    fetchBlogPost()
  }, [slug])

  const fetchBlogPost = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/blog/${slug}`)
      const data = await response.json()
      
      if (data.success) {
        setPost(data.data)
        // Fetch related posts based on category
        fetchRelatedPosts(data.data.category)
      } else {
        setError('Blog post not found')
      }
    } catch (err) {
      setError('Failed to fetch blog post')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchRelatedPosts = async (category) => {
    try {
      const response = await fetch(`/api/blog?category=${category}&limit=3`)
      const data = await response.json()
      if (data.success) {
        // Filter out current post from related posts
        setRelatedPosts(data.data.filter(p => p.slug !== slug))
      }
    } catch (err) {
      console.error('Error fetching related posts:', err)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="container mx-auto px-4">
          <FiLoader className="animate-spin mx-auto text-4xl text-blue-600 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading article...</p>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Article Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {error || 'The article you\'re looking for doesn\'t exist.'}
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline"
          >
            <FiArrowLeft className="mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  // Generate table of contents from content headings
  const getTableOfContents = (content) => {
    const parser = new DOMParser()
    const doc = parser.parseFromString(content, 'text/html')
    const headings = doc.querySelectorAll('h2')
    return Array.from(headings).map(heading => ({
      text: heading.textContent,
      id: heading.textContent.toLowerCase().replace(/\s+/g, '-')
    }))
  }

  const tableOfContents = getTableOfContents(post.content || '')

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-8"
            >
              <FiArrowLeft className="mr-2" />
              Back to Blog
            </Link>
            
            <div className="mb-6">
              <span className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-8">
              <div className="flex items-center space-x-2">
                <FiUser size={16} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCalendar size={16} />
                <span>{formatDate(post.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiClock size={16} />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiTag size={16} />
                <span>{post.views} views</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Article */}
            <article className="lg:w-2/3">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
                {/* Article Content */}
                {post.content && (
                  <div 
                    className="prose prose-lg dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                )}
                
                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex items-center space-x-2 mb-4">
                      <FiTag className="text-gray-600 dark:text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Tags:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                          onClick={() => {
                            // You can add tag filtering here
                            window.location.href = `/blog?tag=${encodeURIComponent(tag)}`
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Share Section */}
                <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-700 dark:text-gray-300">Share:</span>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => {
                          const url = window.location.href
                          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
                        }}
                        className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/50 transition-colors"
                      >
                        <FiFacebook />
                      </button>
                      <button
                        onClick={() => {
                          const url = window.location.href
                          const text = post.title
                          window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
                        }}
                        className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/50 transition-colors"
                      >
                        <FiTwitter />
                      </button>
                      <button
                        onClick={() => {
                          const url = window.location.href
                          const title = post.title
                          window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
                        }}
                        className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/50 transition-colors"
                      >
                        <FiLinkedin />
                      </button>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(window.location.href)
                          // You can add a toast notification here
                          alert('Link copied to clipboard!')
                        }}
                        className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      >
                        <FiShare2 />
                      </button>
                    </div>
                  </div>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    <FiBookmark />
                    <span>Save Article</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:w-1/3">
              <div className="sticky top-24 space-y-8">
                {/* Table of Contents */}
                {tableOfContents.length > 0 && (
                  <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                      Table of Contents
                    </h3>
                    <nav className="space-y-2">
                      {tableOfContents.map((item, index) => (
                        <a
                          key={index}
                          href={`#${item.id}`}
                          className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 py-1 transition-colors"
                        >
                          {index + 1}. {item.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                {/* Related Articles */}
                {relatedPosts.length > 0 && (
                  <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                      Related Articles
                    </h3>
                    <div className="space-y-4">
                      {relatedPosts.map((relatedPost) => (
                        <Link
                          key={relatedPost._id}
                          href={`/blog/${relatedPost.slug}`}
                          className="block group"
                        >
                          <div className="flex items-start space-x-3">
                            <div className="text-2xl">{relatedPost.image || '📝'}</div>
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                {relatedPost.title}
                              </h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                                <FiCalendar size={12} />
                                <span>{formatDate(relatedPost.date)}</span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Newsletter */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
                  <h3 className="text-lg font-bold mb-3">
                    Subscribe to Newsletter
                  </h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Get the latest legal insights delivered to your inbox.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <button className="w-full bg-white text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                      Subscribe Now
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}