import React, { useMemo, useState } from 'react'
import './Friends.css'

const friendsList = [
  {
    id: 1,
    name: 'Amelia Stone',
    status: 'online',
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Chris Howard',
    status: 'offline',
    avatar:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'Drew Nguyen',
    status: 'online',
    avatar:
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    name: 'Lina Gomez',
    status: 'offline',
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 5,
    name: 'Marko Jovan',
    status: 'online',
    avatar:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80',
  },
]

const Friends = () => {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const lower = query.trim().toLowerCase()
    if (!lower) return friendsList
    return friendsList.filter((friend) => friend.name.toLowerCase().includes(lower))
  }, [query])

  return (
    <div className="friends-page">
      <div className="friends-hero">
        <h1>Friends</h1>
        <p>Stay close to the people who energize you.</p>
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search friends..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="friends-grid">
        {filtered.map((friend) => (
          <div key={friend.id} className="friend-card">
            <img src={friend.avatar} alt={friend.name} />
            <div className="friend-info">
              <h3>{friend.name}</h3>
              <p className={`status ${friend.status}`}>{friend.status}</p>
            </div>
            <button type="button" className="ghost">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Friends

