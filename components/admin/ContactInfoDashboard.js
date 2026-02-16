'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FiEdit, 
  FiTrash2, 
  FiPlus, 
  FiSave,
  FiX,
  FiEye,
  FiEyeOff,
  FiArrowUp,
  FiArrowDown
} from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const iconOptions = [
  'FiMapPin', 'FiPhone', 'FiMail', 'FiClock',
  'FiFacebook', 'FiTwitter', 'FiLinkedin', 'FiInstagram',
  'FiGlobe', 'FiHome', 'FiBriefcase', 'FiUser'
]

const colorOptions = [
  { bg: 'bg-blue-100', icon: 'text-blue-600' },
  { bg: 'bg-green-100', icon: 'text-green-600' },
  { bg: 'bg-purple-100', icon: 'text-purple-600' },
  { bg: 'bg-orange-100', icon: 'text-orange-600' },
  { bg: 'bg-red-100', icon: 'text-red-600' },
  { bg: 'bg-pink-100', icon: 'text-pink-600' },
  { bg: 'bg-yellow-100', icon: 'text-yellow-600' },
  { bg: 'bg-indigo-100', icon: 'text-indigo-600' }
]

export default function ContactInfoDashboard() {
  const [contactInfo, setContactInfo] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    type: 'office',
    title: '',
    details: [''],
    icon: 'FiMapPin',
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-100',
    isActive: true,
    order: 0,
    metadata: {}
  })

  useEffect(() => {
    fetchContactInfo()
  }, [])

  const fetchContactInfo = async () => {
    try {
      const response = await fetch('/api/contact-info?active=false')
      const data = await response.json()
      setContactInfo(data.sort((a, b) => a.order - b.order))
    } catch (error) {
      toast.error('Failed to fetch contact info')
    }
  }

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    // If creating new item, set order to last
    if (!editingId) {
      formData.order = contactInfo.length;
    }
    
    const url = editingId 
      ? `/api/contact-info/${editingId}`
      : '/api/contact-info';
    
    const method = editingId ? 'PUT' : 'POST';
    
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error('Failed to save');
    }

    toast.success(editingId ? 'Updated successfully' : 'Added successfully');
    setEditingId(null);
    setShowForm(false);
    setFormData({
      type: 'office',
      title: '',
      details: [''],
      icon: 'FiMapPin',
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100',
      isActive: true,
      order: contactInfo.length,
      metadata: {}
    });
    
    fetchContactInfo();
  } catch (error) {
    toast.error(error.message);
  }
}

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return

    try {
      const response = await fetch(`/api/contact-info/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete')
      }

      toast.success('Deleted successfully')
      fetchContactInfo()
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleEdit = (item) => {
    setEditingId(item._id)
    setFormData({
      type: item.type,
      title: item.title,
      details: [...item.details],
      icon: item.icon,
      iconColor: item.iconColor,
      bgColor: item.bgColor,
      isActive: item.isActive,
      order: item.order,
      metadata: item.metadata || {}
    })
    setShowForm(true)
  }

const handleOrderChange = async (id, direction) => {
  try {
    const itemIndex = contactInfo.findIndex(item => item._id === id);
    if (itemIndex === -1) return;

    const swapIndex = direction === 'up' ? itemIndex - 1 : itemIndex + 1;
    if (swapIndex < 0 || swapIndex >= contactInfo.length) return;

    // Create temporary array with swapped orders
    const updatedItems = [...contactInfo];
    
    // Swap the items
    [updatedItems[itemIndex], updatedItems[swapIndex]] = 
    [updatedItems[swapIndex], updatedItems[itemIndex]];
    
    // Update orders based on new positions
    const reorderedItems = updatedItems.map((item, index) => ({
      ...item,
      order: index
    }));

    // Update ALL items in database with new order
    await Promise.all(
      reorderedItems.map(item =>
        fetch(`/api/contact-info/${item._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order: item.order })
        })
      )
    );

    // Update local state
    setContactInfo(reorderedItems);
    toast.success('Order updated successfully');

  } catch (error) {
    console.error('Error updating order:', error);
    toast.error('Failed to update order');
  }
}

  const addDetailField = () => {
    setFormData(prev => ({
      ...prev,
      details: [...prev.details, '']
    }))
  }

  const updateDetail = (index, value) => {
    const newDetails = [...formData.details]
    newDetails[index] = value
    setFormData(prev => ({ ...prev, details: newDetails }))
  }

  const removeDetail = (index) => {
    const newDetails = formData.details.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, details: newDetails }))
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Contact Information Management
        </h2>
        <button
          onClick={() => {
            setEditingId(null)
            setShowForm(!showForm)
            setFormData({
              type: 'office',
              title: '',
              details: [''],
              icon: 'FiMapPin',
              iconColor: 'text-blue-600',
              bgColor: 'bg-blue-100',
              isActive: true,
              order: contactInfo.length,
              metadata: {}
            })
          }}
          className="btn-primary flex items-center"
        >
          <FiPlus className="mr-2" />
          {showForm ? 'Cancel' : 'Add New'}
        </button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 mb-6"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                >
                  <option value="office">Office</option>
                  <option value="phone">Phone</option>
                  <option value="email">Email</option>
                  <option value="hours">Business Hours</option>
                  <option value="social">Social Media</option>
                  <option value="map">Map Settings</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Icon
                </label>
                <select
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                >
                  {iconOptions.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Color Theme
                </label>
                <select
                  value={`${formData.bgColor},${formData.iconColor}`}
                  onChange={(e) => {
                    const [bgColor, iconColor] = e.target.value.split(',')
                    setFormData({ ...formData, bgColor, iconColor })
                  }}
                  className="w-full p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                >
                  {colorOptions.map((color, index) => (
                    <option key={index} value={`${color.bg},${color.icon}`}>
                      Theme {index + 1}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Details
              </label>
              <div className="space-y-2">
                {formData.details.map((detail, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={detail}
                      onChange={(e) => updateDetail(index, e.target.value)}
                      className="flex-1 p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                      required
                    />
                    {formData.details.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeDetail(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <FiX />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addDetailField}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  + Add another detail
                </button>
              </div>
            </div>

            {formData.type === 'map' && (
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Latitude
                  </label>
                  <input
                    type="text"
                    value={formData.metadata.lat || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      metadata: { ...formData.metadata, lat: e.target.value }
                    })}
                    className="w-full p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                    placeholder="40.7128"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Longitude
                  </label>
                  <input
                    type="text"
                    value={formData.metadata.lng || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      metadata: { ...formData.metadata, lng: e.target.value }
                    })}
                    className="w-full p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                    placeholder="-74.0060"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Zoom Level
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={formData.metadata.zoom || '14'}
                    onChange={(e) => setFormData({
                      ...formData,
                      metadata: { ...formData.metadata, zoom: e.target.value }
                    })}
                    className="w-full p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Active</span>
              </label>

              <button
                type="submit"
                className="btn-primary flex items-center"
              >
                <FiSave className="mr-2" />
                {editingId ? 'Update' : 'Save'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="p-4 text-left">Order</th>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Type</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contactInfo.map((item, index) => (
                <motion.tr
                  key={item._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-t dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOrderChange(item._id, 'up')}
                        disabled={index === 0}
                        className="p-1 disabled:opacity-30"
                      >
                        <FiArrowUp />
                      </button>
                      <span>{item.order}</span>
                      <button
                        onClick={() => handleOrderChange(item._id, 'down')}
                        disabled={index === contactInfo.length - 1}
                        className="p-1 disabled:opacity-30"
                      >
                        <FiArrowDown />
                      </button>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${item.bgColor} ${item.iconColor}`}>
                        {/* Icon would be rendered here */}
                      </div>
                      <span className="font-medium">{item.title}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
                      {item.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.isActive 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                    }`}>
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <FiEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}