import React, { useMemo, useState } from 'react'
import './Messages.css'

const seedConversations = [
  {
    id: 'design',
    name: 'Design Crew',
    isGroup: true,
    lastMessage: 'Let’s review the new header.',
    participants: ['You', 'Alex', 'Priya'],
    messages: [
      { id: 1, from: 'Alex', text: 'Let’s review the new header.', time: '09:20' },
      { id: 2, from: 'Priya', text: 'Dropping updated frames now.', time: '09:21' },
    ],
  },
  {
    id: 'jordan',
    name: 'Jordan Lee',
    isGroup: false,
    lastMessage: 'Coffee later?',
    participants: ['You', 'Jordan'],
    messages: [
      { id: 1, from: 'Jordan', text: 'Coffee later?', time: '08:10' },
      { id: 2, from: 'You', text: 'Absolutely!', time: '08:11' },
    ],
  },
  {
    id: 'family',
    name: 'Family Chat',
    isGroup: true,
    lastMessage: 'Dinner on Sunday?',
    participants: ['You', 'Mom', 'Dad'],
    messages: [{ id: 1, from: 'Mom', text: 'Dinner on Sunday?', time: '07:45' }],
  },
]

const Messages = () => {
  const [conversations] = useState(seedConversations)
  const [messageStore, setMessageStore] = useState(() =>
    seedConversations.reduce((acc, convo) => {
      acc[convo.id] = convo.messages
      return acc
    }, {})
  )
  const [activeId, setActiveId] = useState(seedConversations[0].id)
  const [draft, setDraft] = useState('')

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeId),
    [activeId, conversations]
  )

  const messages = messageStore[activeId] || []

  const handleSend = () => {
    if (!draft.trim()) return
    const newMessage = {
      id: Date.now(),
      from: 'You',
      text: draft.trim(),
      time: 'Now',
    }
    setMessageStore((prev) => ({
      ...prev,
      [activeId]: [...(prev[activeId] || []), newMessage],
    }))
    setDraft('')
  }

  return (
    <div className="messages-page">
      <aside className="conversation-list">
        <h3>Chats</h3>
        {conversations.map((convo) => (
          <button
            key={convo.id}
            type="button"
            className={`conversation ${convo.id === activeId ? 'active' : ''}`}
            onClick={() => setActiveId(convo.id)}
          >
            <div className="convo-header">
              <p className="name">
                {convo.name} {convo.isGroup ? '👥' : ''}
              </p>
              <span className="time">today</span>
            </div>
            <p className="preview">{convo.lastMessage}</p>
          </button>
        ))}
      </aside>

      <section className="chat-window">
        <div className="chat-header">
          <div>
            <h3>{activeConversation?.name}</h3>
            <p className="participants">
              {activeConversation?.participants.join(', ')}
            </p>
          </div>
          <span className="badge">{activeConversation?.isGroup ? 'Group' : 'Direct'}</span>
        </div>

        <div className="chat-body">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`bubble ${msg.from === 'You' ? 'owner' : 'guest'}`}
            >
              <p className="from">{msg.from}</p>
              <p className="text">{msg.text}</p>
              <span className="time">{msg.time}</span>
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Type a message..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button type="button" onClick={handleSend}>
            Send
          </button>
        </div>
      </section>
    </div>
  )
}

export default Messages

