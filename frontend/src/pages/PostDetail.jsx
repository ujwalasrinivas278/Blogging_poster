import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { FiTag, FiEye, FiHeart, FiMessageCircle, FiEdit2 } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import Comments from '../components/Comments'
import toast from 'react-hot-toast'
import './PostDetail.css'

const PostDetail = () => {
  const { slug } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isLiked, setIsLiked] = useState(false)

  useEffect(() => {
    fetchPost()
  }, [slug])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`/api/posts/${slug}`)
      setPost(res.data)
      if (isAuthenticated && res.data.likedBy) {
        setIsLiked(res.data.likedBy.some(id => id === user?.id))
      }
    } catch (error) {
      console.error('Error fetching post:', error)
      toast.error('Failed to load post')
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to like posts')
      return
    }

    try {
      const res = await axios.post(`/api/posts/${post._id}/like`)
      setPost({ ...post, likes: res.data.likes })
      setIsLiked(res.data.isLiked)
      toast.success(res.data.isLiked ? 'Post liked!' : 'Like removed')
    } catch (error) {
      toast.error('Failed to like post')
    }
  }

  if (loading) {
    return <div className="loading">Loading post...</div>
  }

  if (!post) {
    return <div className="error">Post not found</div>
  }

  const isAuthor = isAuthenticated && user?.id === post.author?._id

  return (
    <div className="post-detail">
      <div className="container">
        <article className="post-content">
          {isAuthor && (
            <div className="post-actions">
              <Link to={`/editor/${post._id}`} className="btn btn-outline">
                <FiEdit2 /> Edit Post
              </Link>
            </div>
          )}
          
          <header className="post-header">
            <h1>{post.title}</h1>
            <div className="post-meta">
              <div className="author-info">
                <span className="author">By {post.author?.username || 'Unknown'}</span>
                <span className="date">
                  {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="post-stats">
                <span><FiEye /> {post.views}</span>
                <button
                  onClick={handleLike}
                  className={`like-btn ${isLiked ? 'liked' : ''}`}
                >
                  <FiHeart /> {post.likes}
                </button>
                <span><FiMessageCircle /> {post.commentCount}</span>
              </div>
            </div>
            {post.tags.length > 0 && (
              <div className="post-tags">
                {post.tags.map((tag) => (
                  <Link key={tag} to={`/?tag=${tag}`} className="tag">
                    <FiTag /> {tag}
                  </Link>
                ))}
              </div>
            )}
          </header>

          <div className="post-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '')
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  )
                }
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </article>

        <Comments postId={post._id} />
      </div>
    </div>
  )
}

export default PostDetail

