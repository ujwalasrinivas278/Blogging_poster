import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { FiTag, FiEye, FiHeart, FiMessageCircle } from 'react-icons/fi'
import './Home.css'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [tags, setTags] = useState([])
  const [selectedTag, setSelectedTag] = useState('')
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchPosts()
    fetchTags()
  }, [selectedTag, page])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const params = { page, limit: 10 }
      if (selectedTag) params.tag = selectedTag
      
      const res = await axios.get('/api/posts', { params })
      setPosts(res.data.posts)
      setTotalPages(res.data.pagination.pages)
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTags = async () => {
    try {
      const res = await axios.get('/api/tags')
      setTags(res.data)
    } catch (error) {
      console.error('Error fetching tags:', error)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading && posts.length === 0) {
    return <div className="loading">Loading posts...</div>
  }

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-left">
          <h1>Capture ideas. Organize your life.</h1>
          <p className="lead">A clean, distraction-free notes experience — create notes, tasks and save quick ideas. Beautiful, fast and private.</p>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary">Get Started — It's free</Link>
            <Link to="/login" className="btn btn-outline">Sign in</Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="mockup">
            <div className="mockup-left">
              <div className="mock-sidebar">
                <div className="mock-btn green"></div>
                <div className="mock-btn"></div>
                <div className="mock-btn"></div>
              </div>
              <div className="mock-list">
                <div className="mock-item big"></div>
                <div className="mock-item"></div>
                <div className="mock-item"></div>
              </div>
            </div>
            <div className="mock-detail">
              <div className="mock-title"></div>
              <div className="mock-line"></div>
              <div className="mock-line short"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="home-header">
          <h1>Latest Posts</h1>
          <div className="tag-filter">
            <button
              className={`tag-btn ${selectedTag === '' ? 'active' : ''}`}
              onClick={() => setSelectedTag('')}
            >
              All
            </button>
            {tags.slice(0, 10).map((tag) => (
              <button
                key={tag.name}
                className={`tag-btn ${selectedTag === tag.name ? 'active' : ''}`}
                onClick={() => {
                  setSelectedTag(tag.name)
                  setPage(1)
                }}
              >
                {tag.name} ({tag.count})
              </button>
            ))}
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="no-posts">
            <p>No posts found. Be the first to write one!</p>
          </div>
        ) : (
          <>
            <div className="posts-grid">
              {posts.map((post) => (
                <article key={post._id} className="post-card">
                  <Link to={`/post/${post.slug}`}>
                    <h2>{post.title}</h2>
                    {post.excerpt && <p className="excerpt">{post.excerpt}</p>}
                    <div className="post-meta">
                      <span className="author">
                        By {post.author?.username || 'Unknown'}
                      </span>
                      <span className="date">
                        {formatDate(post.publishedAt || post.createdAt)}
                      </span>
                    </div>
                    <div className="post-tags">
                      {post.tags.map((tag) => (
                        <span key={tag} className="tag">
                          <FiTag /> {tag}
                        </span>
                      ))}
                    </div>
                    <div className="post-stats">
                      <span><FiEye /> {post.views}</span>
                      <span><FiHeart /> {post.likes}</span>
                      <span><FiMessageCircle /> {post.commentCount}</span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                  className="btn btn-outline"
                >
                  Previous
                </button>
                <span>Page {page} of {totalPages}</span>
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page === totalPages}
                  className="btn btn-outline"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Home

