import React, { useState } from 'react'
import { Item } from '../App'
import './ItemsList.css'

interface FoundItemsListProps {
  items: Item[]
  onViewItem: (item: Item) => void
}

export default function FoundItemsList({ items, onViewItem }: FoundItemsListProps) {
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('active')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = ['Personal Items', 'Bags', 'Keys', 'Electronics', 'Jewelry', 'Other']

  const filteredItems = items.filter(item => {
    const statusMatch = filter === 'all' || item.status === filter
    const searchMatch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       item.location.toLowerCase().includes(searchTerm.toLowerCase())
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory

    return statusMatch && searchMatch && categoryMatch
  })

  return (
    <div className="items-list-container">
      <div className="filters-section">
        <div className="filter-group">
          <label>Status:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
            <option value="all">All Items</option>
            <option value="active">Active</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Category:</label>
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="search-group">
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="items-grid">
        {filteredItems.length === 0 ? (
          <div className="no-items-message">
            <p>No found items here yet. Help someone by reporting a found item!</p>
          </div>
        ) : (
          filteredItems.map(item => (
            <div key={item.id} className={`item-card ${item.status}`}>
              <div className="item-header">
                <h3>{item.title}</h3>
                <span className={`status-badge ${item.status}`}>
                  {item.status === 'resolved' ? 'Reunited' : 'Available'}
                </span>
              </div>

              <div className="item-category">
                <span className="category-tag">{item.category}</span>
              </div>

              <p className="item-description">{item.description}</p>

              <div className="item-details">
                <div className="detail-row">
                  <strong>📍 Found at:</strong>
                  <span>{item.location}</span>
                </div>
                <div className="detail-row">
                  <strong>📅 Date:</strong>
                  <span>{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <div className="detail-row">
                  <strong>👤 Reported by:</strong>
                  <span>{item.contact}</span>
                </div>
              </div>

              <button 
                onClick={() => onViewItem(item)}
                className="view-details-btn"
              >
                View Details & Claim
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
