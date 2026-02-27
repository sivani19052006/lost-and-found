import React, { useState } from 'react'
import { Item } from '../App'
import './PostItem.css'

interface PostLostItemProps {
  onSubmit: (item: Omit<Item, 'id'>) => void
  onCancel: () => void
}

export default function PostLostItem({ onSubmit, onCancel }: PostLostItemProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Personal Items',
    location: '',
    date: new Date().toISOString().split('T')[0],
    contact: '',
    email: '',
    phone: ''
  })

  const categories = ['Personal Items', 'Bags', 'Keys', 'Electronics', 'Jewelry', 'Other']

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.description || !formData.location || !formData.contact || !formData.email || !formData.phone) {
      alert('Please fill in all required fields')
      return
    }

    onSubmit({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      location: formData.location,
      date: formData.date,
      contact: formData.contact,
      email: formData.email,
      phone: formData.phone,
      status: 'active'
    })
  }

  return (
    <div className="post-item-container">
      <div className="post-item-form">
        <h2>Report a Lost Item</h2>
        <p className="form-subtitle">Help others find your lost belongings by providing detailed information</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Item Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Black Wallet"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Date Lost *</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your lost item in detail (color, size, distinctive marks, etc.)"
              rows={5}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Last Known Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Downtown Mall, Downtown Bus Station"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact">Your Name *</label>
              <input
                type="text"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Full Name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit">
              Post Lost Item
            </button>
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>

      <div className="form-tips">
        <h3>📋 Tips for Better Results</h3>
        <ul>
          <li><strong>Be Specific:</strong> Include make, model, or distinguishing features</li>
          <li><strong>Provide Context:</strong> Explain where and when you last had it</li>
          <li><strong>Contact Info:</strong> Make it easy for finders to reach you</li>
          <li><strong>Unique Details:</strong> Mention any scratches, marks, or personalization</li>
          <li><strong>Be Honest:</strong> Accurate details increase chances of recovery</li>
        </ul>
      </div>
    </div>
  )
}
