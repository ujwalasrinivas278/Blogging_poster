import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { FiSend, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'
import './Comments.css'

const Comments = ({ postId }) => {
  const { isAuthenticated, user } = useAuth()
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchComments()
  }, [postId])

  const fetchComments = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`/api/comments/post/${postId}`)
      setComments(res.data)
    } catch (error) {
      console.error('Error fetching comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please login to comment')
      return
    }

    if (!newComment.trim()) {
      toast.error('Comment cannot be empty')
      return
    }

    try {
      setSubmitting(true)
      const res = await axios.post('/api/comments', {
        post: postId,
        content: newComment
      })
      setComments([res.data, ...comments])
      setNewComment('')
      toast.success('Comment posted!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to post comment')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return
    }

    try {
      await axios.delete(`/api/comments/${commentId}`)
      setComments(comments.filter(c => c._id !== commentId))
      toast.success('Comment deleted')
    } catch (error) {
      toast.error('Failed to delete comment')
    }
  }

  if (loading) {
    return <div className="loading">Loading comments...</div>
  }

  return (
    <div className="comments-section">
      <h2>Comments ({comments.length})</h2>

      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="comment-form">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            rows="4"
            required
          />
          <button type="submit" disabled={submitting} className="btn btn-primary">
            <FiSend /> {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <div className="login-prompt">
          <p>Please <a href="/login">login</a> to leave a comment.</p>
        </div>
      )}

      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="comment">
              <div className="comment-header">
                <div className="comment-author">
                  <strong>{comment.author?.username || 'Unknown'}</strong>
                  <span className="comment-date">
                    {new Date(comment.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                {isAuthenticated && user?.id === comment.author?._id && (
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="delete-comment-btn"
                    title="Delete comment"
                  >
                    <FiTrash2 />
                  </button>
                )}
              </div>
              <div className="comment-content">{comment.content}</div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Comments

