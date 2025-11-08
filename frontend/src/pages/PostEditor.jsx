import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FiSave, FiEye, FiTag } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import './PostEditor.css'

const PostEditor = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [tags, setTags] = useState('')
  const [status, setStatus] = useState('draft')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState(false)

  useEffect(() => {
    if (id) {
      fetchPost()
    }
  }, [id])

  useEffect(() => {
    // Autosave every 30 seconds
    if (title || content) {
      const autosaveTimer = setTimeout(() => {
        if (id) {
          handleSave(true)
        }
      }, 30000)

      return () => clearTimeout(autosaveTimer)
    }
  }, [title, content, excerpt, tags, id])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`/api/posts/author/${id}`)
      const post = res.data
      
      setTitle(post.title)
      setContent(post.content)
      setExcerpt(post.excerpt || '')
      setTags(post.tags.join(', '))
      setStatus(post.status)
    } catch (error) {
      console.error('Error fetching post:', error)
      toast.error('Failed to load post')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (isAutosave = false, forceStatus) => {
    if (!title.trim() || !content.trim()) {
      if (!isAutosave) {
        toast.error('Title and content are required')
      }
      return
    }

    try {
      setSaving(true)
      const postData = {
        title,
        content,
        excerpt,
        tags: tags.split(',').map(t => t.trim()).filter(t => t),
        // Autosave always uses draft. For manual saves, use forceStatus (if provided) else current status.
        status: isAutosave ? 'draft' : (forceStatus || status)
      }

      let res
      if (id) {
        res = await axios.put(`/api/posts/${id}`, postData)
      } else {
        res = await axios.post('/api/posts', postData)
      }

      if (!isAutosave) {
        toast.success(id ? 'Post updated!' : 'Post created!')
        navigate(`/dashboard`)
      }
    } catch (error) {
      console.error('Error saving post:', error)
      toast.error(error.response?.data?.message || 'Failed to save post')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading editor...</div>
  }

  return (
    <div className="post-editor">
      <div className="container">
        <div className="editor-header">
          <h1>{id ? 'Edit Post' : 'Create New Post'}</h1>
          <div className="editor-actions">
            <button
              onClick={() => setPreview(!preview)}
              className="btn btn-outline"
            >
              <FiEye /> {preview ? 'Edit' : 'Preview'}
            </button>
            <button
              onClick={() => {
                // If creating a new post, clicking Publish should publish immediately.
                if (!id) {
                  handleSave(false, 'published')
                } else {
                  // For existing posts, respect the status select unless explicitly forcing publish.
                  handleSave(false)
                }
              }}
              disabled={saving}
              className="btn btn-primary"
            >
              <FiSave /> {saving ? 'Saving...' : id ? 'Update' : 'Publish'}
            </button>
          </div>
        </div>

        <div className="editor-content">
          <div className="editor-form">
            <div className="form-group">
              <input
                type="text"
                placeholder="Post Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="title-input"
              />
            </div>

            <div className="form-group">
              <textarea
                placeholder="Write your post content in Markdown..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="content-input"
                rows={20}
              />
            </div>

            {preview && (
              <div className="preview-panel">
                <h2>Preview</h2>
                <div className="preview-content">
                  <h1>{title || 'Untitled'}</h1>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content || '*Start writing to see preview...*'}
                  </ReactMarkdown>
                </div>
              </div>
            )}

            <div className="editor-meta">
              <div className="form-group">
                <label>
                  <FiTag /> Tags (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g., technology, programming, web"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Excerpt (optional)</label>
                <textarea
                  placeholder="Short description of your post"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>
          </div>

          <div className="editor-sidebar">
            <div className="sidebar-card">
              <h3>Markdown Guide</h3>
              <ul>
                <li><code># Heading 1</code></li>
                <li><code>## Heading 2</code></li>
                <li><code>**bold**</code> or <code>__bold__</code></li>
                <li><code>*italic*</code></li>
                <li><code>`code`</code></li>
                <li><code>- List item</code></li>
                <li><code>[Link](url)</code></li>
              </ul>
            </div>
            <div className="sidebar-card">
              <p className="autosave-note">
                💾 Your post is automatically saved every 30 seconds
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostEditor

