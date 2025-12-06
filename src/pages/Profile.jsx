import React, { useState } from 'react'
import './Profile.css'

const initialPosts = [
  {
    id: 1,
    text: 'Excited to share a new case study on social UI patterns.',
    time: 'Today',
  },
  {
    id: 2,
    text: 'Iterating on accessibility—aria labels are your friend.',
    time: 'Yesterday',
  },
  {
    id: 3,
    text: 'Shipped a small dashboard redesign to clarify metrics.',
    time: '3d ago',
  },
]

const friends = [
  { id: 1, name: 'Sasha', mutual: 12 },
  { id: 2, name: 'Miguel', mutual: 8 },
  { id: 3, name: 'Noor', mutual: 5 },
  { id: 4, name: 'Evan', mutual: 10 },
]

const Profile = () => {
  const [username, setUsername] = useState('Taylor Brooks')
  const [bio, setBio] = useState(
    'Product designer & front-end tinkerer. I map ideas into pixels.'
  )
  const [showEdit, setShowEdit] = useState(false)
  const [draftUser, setDraftUser] = useState(username)
  const [draftBio, setDraftBio] = useState(bio)
  const [userPosts, setUserPosts] = useState(initialPosts)

  const handleSave = () => {
    setUsername(draftUser.trim() || username)
    setBio(draftBio.trim() || bio)
    setShowEdit(false)
  }

  return (
    <div className="profile">
      <div className="profile-header">
        <div className="cover" />
        <div className="profile-meta">
          <img
            className="avatar"
            src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=400&q=80"
            alt="Profile avatar"
          />
          <div>
            <h1>{username}</h1>
            <p className="bio">{bio}</p>
            <button type="button" onClick={() => setShowEdit(true)}>
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {showEdit && (
        <div className="edit-card">
          <h3>Update your profile</h3>
          <label>
            Username
            <input
              type="text"
              value={draftUser}
              onChange={(e) => setDraftUser(e.target.value)}
            />
          </label>
          <label>
            Bio
            <textarea
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
            />
          </label>
          <div className="edit-actions">
            <button type="button" onClick={handleSave}>
              Save
            </button>
            <button type="button" className="ghost" onClick={() => setShowEdit(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="profile-grid">
        <section className="friends">
          <h3>Friends</h3>
          {friends.map((friend) => (
            <div key={friend.id} className="friend-row">
              <div className="friend-avatar">
                {friend.name.slice(0, 1)}
              </div>
              <div>
                <p className="friend-name">{friend.name}</p>
                <p className="mutual">{friend.mutual} mutual</p>
              </div>
              <button type="button" className="ghost">
                Message
              </button>
            </div>
          ))}
        </section>

        <section className="user-posts">
          <h3>Your Posts</h3>
          {userPosts
            .slice()
            .reverse()
            .map((post) => (
              <article key={post.id} className="user-post">
                <div className="post-top">
                  <div>
                    <p className="friend-name">{username}</p>
                    <p className="mutual">{post.time}</p>
                  </div>
                  <span className="pill">Public</span>
                </div>
                <p className="post-body">{post.text}</p>
                <button
                  type="button"
                  onClick={() =>
                    setUserPosts((prev) =>
                      prev.map((item) =>
                        item.id === post.id
                          ? { ...item, text: `${item.text} ✏️` }
                          : item
                      )
                    )
                  }
                >
                  Like
                </button>
              </article>
            ))}
        </section>
      </div>
    </div>
  )
}

export default Profile

