import React, { useState } from 'react'
import './Notifications.css'

const seedNotifications = [
  {
    id: 1,
    type: 'like',
    text: 'Alex liked your post about UI kits.',
    time: '2m ago',
    isRead: false,
  },
  {
    id: 2,
    type: 'comment',
    text: 'Jordan commented: “Let’s collaborate on this!”',
    time: '30m ago',
    isRead: false,
  },
  {
    id: 3,
    type: 'friend',
    text: 'Priya sent you a friend request.',
    time: '1h ago',
    isRead: true,
  },
  {
    id: 4,
    type: 'message',
    text: 'Design Crew: new messages in the channel.',
    time: '4h ago',
    isRead: false,
  },
]

const Notifications = () => {
  const [notifications, setNotifications] = useState(seedNotifications)

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
  }

  const markOne = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    )
  }

  return (
    <div className="notifications-page">
      <div className="notif-header">
        <div>
          <h1>Notifications</h1>
          <p className="muted">Stay on top of activity around your posts.</p>
        </div>
        <button type="button" onClick={markAllRead}>
          Mark all as read
        </button>
      </div>

      <div className="notif-list">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={`notif-card ${notif.isRead ? 'read' : 'unread'}`}
            onClick={() => markOne(notif.id)}
          >
            <span className={`badge ${notif.type}`}>{notif.type}</span>
            <div className="notif-body">
              <p className="text">{notif.text}</p>
              <p className="time">{notif.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Notifications

