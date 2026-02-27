import React from 'react'
import { Item } from '../App'
import './ItemDetail.css'

interface ItemDetailProps {
  item: Item
  onBack: () => void
  onMarkResolved: () => void
  onDelete: () => void
}

export default function ItemDetail({ item, onBack, onMarkResolved, onDelete }: ItemDetailProps) {
  return (
    <div className="item-detail-container">
      <button className="back-button" onClick={onBack}>
        ← Back to List
      </button>

      <div className="detail-content">
        <div className="detail-main">
          <div className="detail-header">
            <h1>{item.title}</h1>
            <span className={`status-badge ${item.status}`}>
              {item.status === 'resolved' ? 'Resolved' : 'Active'}
            </span>
          </div>

          <div className="detail-category">
            <span className="category-tag">{item.category}</span>
          </div>

          <div className="detail-section">
            <h3>Description</h3>
            <p className="description-text">{item.description}</p>
          </div>

          <div className="detail-info-grid">
            <div className="info-box">
              <h4>📍 Location</h4>
              <p>{item.location}</p>
            </div>

            <div className="info-box">
              <h4>📅 Date</h4>
              <p>{new Date(item.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
            </div>

            <div className="info-box">
              <h4>📋 Status</h4>
              <p>{item.status === 'resolved' ? 'Successfully Resolved' : 'Currently Active'}</p>
            </div>
          </div>
        </div>

        <div className="detail-contact">
          <div className="contact-card">
            <h3>Contact Information</h3>
            
            <div className="contact-item">
              <strong>Name</strong>
              <p>{item.contact}</p>
            </div>

            <div className="contact-item">
              <strong>Email</strong>
              <a href={`mailto:${item.email}`} className="contact-link">
                {item.email}
              </a>
            </div>

            <div className="contact-item">
              <strong>Phone</strong>
              <a href={`tel:${item.phone}`} className="contact-link">
                {item.phone}
              </a>
            </div>

            <div className="contact-actions">
              <a href={`mailto:${item.email}`} className="btn-contact btn-email">
                ✉️ Send Email
              </a>
              <a href={`tel:${item.phone}`} className="btn-contact btn-phone">
                📱 Call
              </a>
            </div>
          </div>

          <div className="management-card">
            <h3>Manage Item</h3>
            
            {item.status === 'active' && (
              <button 
                className="btn-manage btn-resolve"
                onClick={onMarkResolved}
              >
                ✓ Mark as Resolved
              </button>
            )}

            <button 
              className="btn-manage btn-delete"
              onClick={onDelete}
            >
              🗑️ Delete Item
            </button>
          </div>

          <div className="safety-tips">
            <h3>💡 Safety Tips</h3>
            <ul>
              <li>Meet in a safe, public location</li>
              <li>Verify the item matches the description</li>
              <li>Don't share personal details unnecessarily</li>
              <li>Trust your instincts</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
