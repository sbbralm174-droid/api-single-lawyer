'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { 
  FiSave,
  FiEye,
  FiX,
  FiCheck,
  FiTag,
  FiClock,
  FiUser,
  FiBookOpen,
  FiLoader
} from 'react-icons/fi'

const TiptapEditor = dynamic(() => import('@/components/TiptapEditor'), {
  ssr: false,
  loading: () => <div className="h-64 flex items-center justify-center border rounded-lg">
    <FiLoader className="animate-spin" />
  </div>
})

const categories = [
  'Family Law',
  'Corporate Law',
  'Real Estate',
  'Criminal Law',
  'Tax Law',
  'Business Law',
  'Employment Law',
  'Estate Planning'
]

export default function EditBlogPost() {
  const params = useParams()
  const router = useRouter()
  const { id } = params
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [activeTab, setActiveTab] = useState('write')
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    author: '',
    category: categories[0],
    readTime: '5 min read',
    tags: [],
    featured: false,
    image: '📝',
    published: true,
    metaTitle: '',
    metaDescription: ''
  })

  const [tagInput, setTagInput] = useState('')
  const [originalSlug, setOriginalSlug] = useState('')

  useEffect(() => {
    if (id) {
      fetchPost()
    }
  }, [id])

  const fetchPost = async () => {
    try {
      //const token = localStorage.getItem('adminToken')
      const response = await fetch(`/api/admin/blog/${id}`, {
        // headers: {
        //   'Authorization': `Bearer ${token}`
        // }
      })
      const data = await response.json()
      
      if (data.success && data.data) {
        const post = data.data
        setFormData({
          title: post.title || '',
          slug: post.slug || '',
          content: post.content || '',
          excerpt: post.excerpt || '',
          author: post.author || '',
          category: post.category || categories[0],
          readTime: post.readTime || '5 min read',
          tags: post.tags || [],
          featured: post.featured || false,
          image: post.image || '📝',
          published: post.published !== undefined ? post.published : true,
          metaTitle: post.metaTitle || '',
          metaDescription: post.metaDescription || ''
        })
        setOriginalSlug(post.slug || '')
      } else {
        setError('Blog post not found')
      }
    } catch (err) {
      console.error('Error fetching post:', err)
      setError('Failed to load blog post')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleContentChange = (content) => {
    setFormData(prev => ({
      ...prev,
      content
    }))
  }

  const generateSlug = () => {
    const slug = formData.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
    
    setFormData(prev => ({
      ...prev,
      slug: slug + '-'
    }))
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }))
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      // Validation
      if (!formData.title.trim()) {
        throw new Error('Title is required')
      }
      if (!formData.slug.trim()) {
        throw new Error('Slug is required')
      }
      if (!formData.content.trim() || formData.content === '<p></p>') {
        throw new Error('Content is required')
      }
      if (!formData.excerpt.trim()) {
        throw new Error('Excerpt is required')
      }

      const token = localStorage.getItem('adminToken')
      const response = await fetch(`/api/blog/${originalSlug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (data.success) {
        setSuccess('Blog post updated successfully!')
        setTimeout(() => {
          router.push('/admin')
        }, 1500)
      } else {
        throw new Error(data.error || 'Failed to update blog post')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <FiLoader className="animate-spin text-4xl text-blue-600" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Edit Blog Post
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Update your blog post content
                </p>
              </div>
              <Link
                href="/admin"
                className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                <FiX />
                Cancel
              </Link>
            </div>
          </div>

          {/* Messages */}
          {success && (
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3">
              <FiCheck className="text-green-600 dark:text-green-400" />
              <p className="text-green-700 dark:text-green-400">{success}</p>
            </div>
          )}
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3">
              <FiX className="text-red-600 dark:text-red-400" />
              <p className="text-red-700 dark:text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Main Content */}
              <div className="lg:w-2/3">
                {/* Title & Slug */}
                <div className="mb-6 space-y-4">
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-6 py-4 text-2xl font-bold bg-transparent border-b border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-blue-500"
                    placeholder="Blog post title..."
                    required
                  />
                  
                  <div className="flex items-center gap-4">
                    <input
                      type="text"
                      name="slug"
                      value={formData.slug}
                      onChange={handleChange}
                      className="flex-1 px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      placeholder="url-slug"
                      required
                    />
                    <button
                      type="button"
                      onClick={generateSlug}
                      className="px-4 py-2 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                      Generate from Title
                    </button>
                  </div>
                </div>

                {/* Tab Navigation */}
                <div className="mb-6 border-b border-gray-300 dark:border-gray-600">
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('write')}
                      className={`pb-3 px-2 font-medium transition-colors ${
                        activeTab === 'write'
                          ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      Write
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('preview')}
                      className={`pb-3 px-2 font-medium transition-colors ${
                        activeTab === 'preview'
                          ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      Preview
                    </button>
                  </div>
                </div>

                {/* Content Area */}
                <div className="mb-8">
                  {activeTab === 'write' ? (
                    <TiptapEditor
                      content={formData.content}
                      onChange={handleContentChange}
                    />
                  ) : (
                    <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-6 min-h-[400px] bg-white dark:bg-gray-900">
                      <div 
                        className="prose dark:prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ 
                          __html: formData.content || '<p class="text-gray-500 dark:text-gray-400 italic">No content yet...</p>' 
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Excerpt */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Excerpt *
                    <span className="text-gray-500 dark:text-gray-400 text-xs ml-2">
                      {formData.excerpt.length}/200 characters
                    </span>
                  </label>
                  <textarea
                    name="excerpt"
                    value={formData.excerpt}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Brief summary of your article"
                    required
                    maxLength={200}
                  />
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:w-1/3">
                <div className="space-y-6 sticky top-6">
                  {/* Publish Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <FiSave />
                      Publish
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Status
                          </label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {formData.published ? 'Published' : 'Draft'}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            name="published"
                            checked={formData.published}
                            onChange={handleChange}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Featured
                          </label>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Show in featured section
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            name="featured"
                            checked={formData.featured}
                            onChange={handleChange}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                        <button
                          type="submit"
                          disabled={saving}
                          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                          {saving ? (
                            <>
                              <FiLoader className="animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <FiSave />
                              Update Post
                            </>
                          )}
                        </button>
                        
                        <Link
                          href="/admin"
                          className="block w-full text-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors mt-3"
                        >
                          Cancel
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Author & Category Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <FiUser />
                      Details
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Author *
                        </label>
                        <input
                          type="text"
                          name="author"
                          value={formData.author}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Author name"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Category *
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          {categories.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                          <FiClock />
                          Read Time
                        </label>
                        <input
                          type="text"
                          name="readTime"
                          value={formData.readTime}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="5 min read"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Emoji Icon
                        </label>
                        <input
                          type="text"
                          name="image"
                          value={formData.image}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="📝"
                          maxLength={2}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tags Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <FiTag />
                      Tags
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex gap-2 mb-3">
                          <input
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Add a tag"
                          />
                          <button
                            type="button"
                            onClick={handleAddTag}
                            className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                          >
                            Add
                          </button>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            Popular tags:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {['Legal Tips', 'Case Studies', 'Legislation', 'Compliance', 'Contracts'].map((tag) => (
                              <button
                                type="button"
                                key={tag}
                                onClick={() => {
                                  if (!formData.tags.includes(tag)) {
                                    setFormData(prev => ({
                                      ...prev,
                                      tags: [...prev.tags, tag]
                                    }))
                                  }
                                }}
                                className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          Selected tags ({formData.tags.length}):
                        </p>
                        {formData.tags.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {formData.tags.map((tag) => (
                              <div
                                key={tag}
                                className="flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full"
                              >
                                <span className="text-sm">{tag}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveTag(tag)}
                                  className="text-blue-400 hover:text-blue-600 text-sm"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 dark:text-gray-400 italic text-sm">
                            No tags added yet
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* SEO Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <FiBookOpen />
                      SEO Settings
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Meta Title
                        </label>
                        <input
                          type="text"
                          name="metaTitle"
                          value={formData.metaTitle}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="For search engines"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Meta Description
                        </label>
                        <textarea
                          name="metaDescription"
                          value={formData.metaDescription}
                          onChange={handleChange}
                          rows="3"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="For search engines"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}