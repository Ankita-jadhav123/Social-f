import React, { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Profile', path: '/profile' },
  { label: 'Friends', path: '/friends' },
  { label: 'Messages', path: '/messages' },
  { label: 'Notifications', path: '/notifications' },
]

const Navbar = () => {
  const location = useLocation()
  const [query, setQuery] = useState('')

  const filteredItems = useMemo(() => {
    if (!query.trim()) return []
    return navItems.filter((item) =>
      item.label.toLowerCase().includes(query.trim().toLowerCase())
    )
  }, [query])

  const handleLogout = () => {
    alert('Logged out (demo only)')
  }

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          SocialSphere
        </Link>
        <nav className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${
                location.pathname === item.path ? 'active' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="nav-right">
        <div className="nav-search">
          <input
            type="text"
            value={query}
            placeholder="Search quick links..."
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" onClick={() => setQuery((q) => q.trim())}>
            Search
          </button>
          {filteredItems.length > 0 && (
            <div className="search-results">
              {filteredItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="search-result"
                  onClick={() => setQuery('')}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
        <button className="logout-btn" type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar

