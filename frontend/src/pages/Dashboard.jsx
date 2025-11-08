import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { FiEdit2, FiTrash2, FiEye, FiHeart, FiMessageCircle, FiFileText, FiPlus, FiHome, FiMenu } from 'react-icons/fi'
import toast from 'react-hot-toast'
import './Dashboard.css'
import AIHelper from '../components/AIHelper'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [drafts, setDrafts] = useState([])
  const [published, setPublished] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('published')
  const [selectedPost, setSelectedPost] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [statsRes, draftsRes, publishedRes] = await Promise.all([
        axios.get(`/api/users/${user.id}/stats`),
        axios.get('/api/posts/author/drafts'),
        axios.get(`/api/users/${user.id}/posts?status=published`)
      ])
      
      setStats(statsRes.data)
      setDrafts(draftsRes.data)
      setPublished(publishedRes.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return
    }

    try {
      await axios.delete(`/api/posts/${postId}`)
      setDrafts(drafts.filter(p => p._id !== postId))
      setPublished(published.filter(p => p._id !== postId))
      toast.success('Post deleted')
      fetchData()
    } catch (error) {
      toast.error('Failed to delete post')
    }
  }

  if (loading) {
    return <div className="loading">Loading dashboard...</div>
  }

  const notes = [...published, ...drafts]

  return (
  <div className="dashboard-app">
      <aside className="left-sidebar">
        <div className="brand">
          <FiMenu className="menu-icon" />
          <h2>Notes</h2>
        </div>

        <nav className="side-nav">
          <Link to="/home" className="nav-item"><FiHome /> Home</Link>
          <Link to="/dashboard" className="nav-item">Notes</Link>
          <Link to="/dashboard/tasks" className="nav-item">Tasks</Link>
          <Link to="/dashboard/files" className="nav-item">Files</Link>
          <Link to="/dashboard/templates" className="nav-item">Templates</Link>
        </nav>

        <div className="sidebar-footer">
          <button className="new-note-btn" onClick={() => window.location.assign('/editor')}>
            <FiPlus /> New Note
          </button>
        </div>
      </aside>

      <main className="notes-column">
        <div className="notes-header">
          <h3>Notes</h3>
          <div className="tabs">
            <button className={`tab ${activeTab === 'published' ? 'active' : ''}`} onClick={() => setActiveTab('published')}>Published</button>
            <button className={`tab ${activeTab === 'drafts' ? 'active' : ''}`} onClick={() => setActiveTab('drafts')}>Drafts</button>
          </div>
        </div>

        <div className="notes-list">
          {(activeTab === 'published' ? published : drafts).map((post) => (
            <div key={post._id} className={`note-card ${selectedPost && selectedPost._id === post._id ? 'selected' : ''}`} onClick={() => setSelectedPost(post)}>
              <h4>{post.title || 'Untitled'}</h4>
              <p className="snippet">{post.excerpt || (post.content ? post.content.slice(0, 120) + '...' : 'No preview')}</p>
              <div className="note-meta">
                <span>{post.author?.username || user?.username}</span>
                <span>{new Date(post.lastSaved || post.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}

          {(activeTab === 'published' ? published : drafts).length === 0 && (
            <div className="empty-list">No notes yet. Create one to get started.</div>
          )}
        </div>
      </main>

      <section className="note-pane">
        {selectedPost ? (
          <div className="note-detail">
            <div className="note-detail-header">
              <h1>{selectedPost.title || 'Untitled'}</h1>
              <div className="actions">
                <Link to={`/editor/${selectedPost._id}`} className="btn btn-outline"><FiEdit2 /> Edit</Link>
                <button onClick={() => handleDelete(selectedPost._id)} className="btn btn-danger"><FiTrash2 /> Delete</button>
              </div>
            </div>

            <div className="note-meta-top">
              <span>{selectedPost.tags?.join(', ')}</span>
              <span>{selectedPost.views || 0} views</span>
              <span>{selectedPost.likes || 0} likes</span>
            </div>

            <div className="note-body">
              {selectedPost.content ? (
                <div dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
              ) : (
                <p className="placeholder">No content yet. Start writing...</p>
              )}
            </div>
          </div>
        ) : (
          <div className="note-empty">
            <h2>Select a note to view details</h2>
            <p>Pick any note from the middle column or create a new one.</p>
            <Link to="/editor" className="btn btn-primary"><FiPlus /> Create Note</Link>
          </div>
        )}
      </section>
      <AIHelper />
    </div>
  )
}

export default Dashboard

