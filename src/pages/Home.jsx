import React, { useEffect, useMemo, useState } from 'react'
import './Home.css'

const featuredPosts = [
  {
    title: 'Design your story',
    description: 'Share highlights from your week and inspire friends.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Build meaningful connections',
    description: 'Find people who share your passions and collaborate.',
    image:
      'https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Moments that matter',
    description: 'Celebrate milestones together with your community.',
    image:
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
  },
]

const initialPosts = [
  {
    id: 1,
    username: 'Alex Morgan',
    time: '2h ago',
    text: 'Loving the new React patterns—hooks everywhere make life easier.',
    image:
      'https://images.unsplash.com/photo-1522196829833-47c686dc86a8?auto=format&fit=crop&w=800&q=80',
    likes: 34,
    comments: ['Agreed! Hooks keep things tidy.', 'Share your favorite tip!'],
  },
  {
    id: 2,
    username: 'Jordan Lee',
    time: '5h ago',
    text: 'Weekend hike was incredible. The view from the top was unreal.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    likes: 52,
    comments: ['Those colors are amazing.', 'Where was this trail?'],
  },
  {
    id: 3,
    username: 'Priya Patel',
    time: '1d ago',
    text: 'Started a new UI kit exploration. Simplicity > complexity.',
    image:
      'https://images.unsplash.com/photo-1471357674240-e1a485acb3e1?auto=format&fit=crop&w=800&q=80',
    likes: 21,
    comments: ['Excited to see it!', 'Clean UI always wins.'],
  },
]

const trendingTopics = ['#React', '#Frontend', '#UIUX', '#WebDev', '#Design']

const Home = () => {
  const [posts, setPosts] = useState(initialPosts)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [newPostText, setNewPostText] = useState('')
  const [newPostImage, setNewPostImage] = useState('')
  const [openCommentFor, setOpenCommentFor] = useState(null)
  const [commentDrafts, setCommentDrafts] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPosts.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    )
  }

  const handleCommentToggle = (id) => {
    setOpenCommentFor((prev) => (prev === id ? null : id))
    setCommentDrafts((prev) => ({ ...prev, [id]: '' }))
  }

  const handleCommentSubmit = (id) => {
    const draft = commentDrafts[id]?.trim()
    if (!draft) return
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, comments: [...post.comments, draft] }
          : post
      )
    )
    setCommentDrafts((prev) => ({ ...prev, [id]: '' }))
    setOpenCommentFor(null)
  }

  const handleShare = (username) => {
    alert(`Shared ${username}'s post (demo only)`)
  }

  const handleAddPost = () => {
    if (!newPostText.trim()) return
    const nextPost = {
      id: Date.now(),
      username: 'You',
      time: 'Just now',
      text: newPostText.trim(),
      image:
        newPostImage ||
        'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=80',
      likes: 0,
      comments: [],
    }
    setPosts((prev) => [nextPost, ...prev])
    setNewPostText('')
    setNewPostImage('')
  }

  const featured = useMemo(
    () => featuredPosts[currentSlide % featuredPosts.length],
    [currentSlide]
  )

  return (
    <div className="home">
      <section className="home-banner">
        <div className="banner-text">
          <p className="banner-pill">Featured</p>
          <h1>{featured.title}</h1>
          <p className="banner-desc">{featured.description}</p>
          <div className="banner-dots">
            {featuredPosts.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="banner-image">
          <img src={featured.image} alt={featured.title} />
        </div>
      </section>

      <section className="home-grid">
        <div className="main-column">
          <div className="new-post">
            <h2>Create New Post</h2>
            <textarea
              placeholder="Share something with your friends..."
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
            />
            <div className="new-post-actions">
              <label className="upload-btn">
                Image upload (dummy)
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      // demo: use placeholder image to keep UX simple
                      setNewPostImage(
                        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
                      )
                    } else {
                      setNewPostImage('')
                    }
                  }}
                />
              </label>
              <button type="button" onClick={handleAddPost}>
                Add Post
              </button>
            </div>
          </div>

          <div className="feed">
            {posts.map((post) => (
              <article className="post-card" key={post.id}>
                <header className="post-header">
                  <div>
                    <h3>{post.username}</h3>
                    <p className="muted">{post.time}</p>
                  </div>
                  <button
                    className="share-btn"
                    type="button"
                    onClick={() => handleShare(post.username)}
                  >
                    Share
                  </button>
                </header>
                <p className="post-text">{post.text}</p>
                <div className="post-image">
                  <img src={post.image} alt={post.text} />
                </div>
                <div className="post-actions">
                  <button type="button" onClick={() => handleLike(post.id)}>
                    ❤️ {post.likes}
                  </button>
                  <button type="button" onClick={() => handleCommentToggle(post.id)}>
                    💬 Comment
                  </button>
                  <button type="button" onClick={() => handleShare(post.username)}>
                    ↗️ Share
                  </button>
                </div>
                {openCommentFor === post.id && (
                  <div className="comment-box">
                    <input
                      type="text"
                      placeholder="Write a comment"
                      value={commentDrafts[post.id] || ''}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({
                          ...prev,
                          [post.id]: e.target.value,
                        }))
                      }
                    />
                    <button type="button" onClick={() => handleCommentSubmit(post.id)}>
                      Post
                    </button>
                  </div>
                )}
                {post.comments.length > 0 && (
                  <div className="comments">
                    {post.comments.map((comment, idx) => (
                      <p key={idx}>
                        <strong>{idx === 0 ? 'Top comment' : 'User'}:</strong>{' '}
                        {comment}
                      </p>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        <aside className="side-column">
          <div className="trending">
            <h3>Trending Topics</h3>
            <div className="tags">
              {trendingTopics.map((topic) => (
                <span key={topic} className="tag">
                  {topic}
                </span>
              ))}
            </div>
          </div>
          <div className="helper-card">
            <h4>Need inspiration?</h4>
            <p>Try sharing a win from this week or a goal you&apos;re chasing.</p>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default Home

