import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import './Login.css'

const GOOGLE_ICON = '/google-icon.svg'
const APPLE_ICON = '/apple-icon.svg'

const Login = () => {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = async (e) => {
    e.preventDefault()
  if (!identifier.trim() || !password) return
    setLoading(true)

    try {
  const result = await login(identifier.trim(), password)
      if (result.success) {
        toast.success('Login successful!')
        const intendedPath = location.state?.from || '/dashboard'
        navigate(intendedPath)
      } else {
        toast.error(result.message)
      }
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = (provider) => {
    toast('Social login coming soon: ' + provider)
  }

  const canContinue = identifier.trim().length > 0 && password.length > 0 && !loading

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo">
          <img src="/logo.svg" alt="Logo" />
        </div>

        <div className="auth-card">
          <h1>Sign in</h1>
          <p className="auth-subtitle">
            {location.state?.registered ? 'Account created! Please sign in.' : 'to continue to your account.'}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="identifier"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                placeholder="Email or Username"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Password"
                className="form-input"
              />
            </div>

            <button type="submit" disabled={!canContinue} className={`btn-block ${!canContinue ? 'disabled' : ''}`}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="social-buttons">
            <button 
              className="btn-social"
              onClick={() => handleSocialLogin('Google')}
            >
              <img src={GOOGLE_ICON} alt="Google" />
              Continue with Google
            </button>
            <button 
              className="btn-social"
              onClick={() => handleSocialLogin('Apple')}
            >
              <img src={APPLE_ICON} alt="Apple" />
              Continue with Apple
            </button>
          </div>

          <p className="auth-footer">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>
          <p className="auth-footer">
            Can't sign in? <Link to="/forgot-password">Click here</Link>
          </p>
        </div>

        <div className="footer-links">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/help">Help Center</Link>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Your Company. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Login

