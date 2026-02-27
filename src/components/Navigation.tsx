import React, { useState } from 'react'
import './Navigation.css'

interface NavigationProps {
  currentView: string
  onNavigate: (view: string) => void
}

export default function Navigation({ currentView, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand" onClick={() => onNavigate('home')}>
          <span className="logo">🔍</span>
          <h2>Lost & Found</h2>
        </div>

        <button 
          className="menu-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <button 
              className={currentView === 'home' ? 'active' : ''}
              onClick={() => {
                onNavigate('home')
                setIsMenuOpen(false)
              }}
            >
              Home
            </button>
          </li>
          <li>
            <button 
              className={currentView === 'lost' ? 'active' : ''}
              onClick={() => {
                onNavigate('lost')
                setIsMenuOpen(false)
              }}
            >
              Lost Items
            </button>
          </li>
          <li>
            <button 
              className={currentView === 'found' ? 'active' : ''}
              onClick={() => {
                onNavigate('found')
                setIsMenuOpen(false)
              }}
            >
              Found Items
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
