import React, { useState } from 'react'
import './App.css'
import Navigation from './components/Navigation'
import LostItemsList from './components/LostItemsList'
import FoundItemsList from './components/FoundItemsList'
import PostLostItem from './components/PostLostItem'
import PostFoundItem from './components/PostFoundItem'
import ItemDetail from './components/ItemDetail'

export interface Item {
  id: string
  title: string
  description: string
  category: string
  location: string
  date: string
  image?: string
  contact: string
  email: string
  phone: string
  status: 'active' | 'resolved'
}

type ViewType = 'home' | 'lost' | 'found' | 'postLost' | 'postFound' | 'detail'

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home')
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [lostItems, setLostItems] = useState<Item[]>([
    {
      id: '1',
      title: 'Black Wallet',
      description: 'Black leather wallet with multiple cards inside',
      category: 'Personal Items',
      location: 'Downtown Mall',
      date: '2026-02-25',
      contact: 'John Doe',
      email: 'john@example.com',
      phone: '555-0101',
      status: 'active'
    },
    {
      id: '2',
      title: 'Blue Backpack',
      description: 'Blue school backpack with books',
      category: 'Bags',
      location: 'City Bus Station',
      date: '2026-02-26',
      contact: 'Sarah Smith',
      email: 'sarah@example.com',
      phone: '555-0102',
      status: 'active'
    }
  ])

  const [foundItems, setFoundItems] = useState<Item[]>([
    {
      id: '3',
      title: 'Silver Keychain',
      description: 'Silver keychain with house keys',
      category: 'Keys',
      location: 'Park Entrance',
      date: '2026-02-24',
      contact: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '555-0103',
      status: 'active'
    },
    {
      id: '4',
      title: 'Red Phone Case',
      description: 'Red silicone phone case, barely used',
      category: 'Electronics',
      location: 'Coffee Shop',
      date: '2026-02-23',
      contact: 'Emma Wilson',
      email: 'emma@example.com',
      phone: '555-0104',
      status: 'active'
    }
  ])

  const handleAddLostItem = (item: Omit<Item, 'id'>) => {
    const newItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9)
    }
    setLostItems([newItem, ...lostItems])
    setCurrentView('lost')
  }

  const handleAddFoundItem = (item: Omit<Item, 'id'>) => {
    const newItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9)
    }
    setFoundItems([newItem, ...foundItems])
    setCurrentView('found')
  }

  const handleViewItem = (item: Item) => {
    setSelectedItem(item)
    setCurrentView('detail')
  }

  const handleMarkResolved = (itemId: string, isLost: boolean) => {
    if (isLost) {
      setLostItems(lostItems.map(item => 
        item.id === itemId ? { ...item, status: 'resolved' } : item
      ))
    } else {
      setFoundItems(foundItems.map(item => 
        item.id === itemId ? { ...item, status: 'resolved' } : item
      ))
    }
  }

  const handleDeleteItem = (itemId: string, isLost: boolean) => {
    if (isLost) {
      setLostItems(lostItems.filter(item => item.id !== itemId))
    } else {
      setFoundItems(foundItems.filter(item => item.id !== itemId))
    }
  }

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="home-view">
            <div className="hero-section">
              <h1>Lost & Found</h1>
              <p>Help reunite people with their lost items</p>
              <div className="hero-buttons">
                <button onClick={() => setCurrentView('lost')} className="btn-primary">
                  View Lost Items
                </button>
                <button onClick={() => setCurrentView('found')} className="btn-secondary">
                  View Found Items
                </button>
              </div>
            </div>

            <div className="stats-section">
              <div className="stat-card">
                <h3>{lostItems.filter(i => i.status === 'active').length}</h3>
                <p>Items Lost</p>
              </div>
              <div className="stat-card">
                <h3>{foundItems.filter(i => i.status === 'active').length}</h3>
                <p>Items Found</p>
              </div>
              <div className="stat-card">
                <h3>{lostItems.filter(i => i.status === 'resolved').length + foundItems.filter(i => i.status === 'resolved').length}</h3>
                <p>Successfully Reunited</p>
              </div>
            </div>

            <div className="info-section">
              <h2>What is Lost & Found?</h2>
              <p>
                Lost & Found is a community-driven platform where people can post items they've lost or found. 
                Whether you're looking for a lost wallet, phone, or keys, or you've found an item and want to help its owner, 
                this platform connects people to recover their belongings.
              </p>
            </div>
          </div>
        )

      case 'lost':
        return (
          <div className="items-view">
            <div className="view-header">
              <h2>Lost Items</h2>
              <button onClick={() => setCurrentView('postLost')} className="btn-add">
                Report Lost Item
              </button>
            </div>
            <LostItemsList 
              items={lostItems} 
              onViewItem={handleViewItem}
            />
          </div>
        )

      case 'found':
        return (
          <div className="items-view">
            <div className="view-header">
              <h2>Found Items</h2>
              <button onClick={() => setCurrentView('postFound')} className="btn-add">
                Report Found Item
              </button>
            </div>
            <FoundItemsList 
              items={foundItems} 
              onViewItem={handleViewItem}
            />
          </div>
        )

      case 'postLost':
        return (
          <PostLostItem 
            onSubmit={handleAddLostItem}
            onCancel={() => setCurrentView('lost')}
          />
        )

      case 'postFound':
        return (
          <PostFoundItem 
            onSubmit={handleAddFoundItem}
            onCancel={() => setCurrentView('found')}
          />
        )

      case 'detail':
        return selectedItem ? (
          <ItemDetail 
            item={selectedItem}
            onBack={() => setCurrentView(selectedItem.title ? 'lost' : 'found')}
            onMarkResolved={() => {
              const isLost = lostItems.some(i => i.id === selectedItem.id)
              handleMarkResolved(selectedItem.id, isLost)
              setCurrentView(isLost ? 'lost' : 'found')
            }}
            onDelete={() => {
              const isLost = lostItems.some(i => i.id === selectedItem.id)
              handleDeleteItem(selectedItem.id, isLost)
              setCurrentView(isLost ? 'lost' : 'found')
            }}
          />
        ) : null

      default:
        return null
    }
  }

  return (
    <div className="app">
      <Navigation 
        currentView={currentView} 
        onNavigate={setCurrentView}
      />
      <main className="main-content">
        {renderView()}
      </main>
      <footer className="footer">
        <p>&copy; 2026 Lost & Found. Help us reunite people with their belongings.</p>
      </footer>
    </div>
  )
}

export default App
