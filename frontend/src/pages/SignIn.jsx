import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './SignIn.css';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email');
      return;
    }
    setLoading(true);

    try {
      const result = await login(email);
      if (result.success) {
        toast.success('Login successful!');
        const intendedPath = location.state?.from || '/home';
        navigate(intendedPath);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    toast.error(`${provider} login coming soon!`);
  };

  return (
    <div className="sign-in-container">
      <div className="sign-in-content">
        <div className="logo-section">
          <img src="/logo.svg" alt="BlogPro Logo" className="logo" />
        </div>

        <div className="sign-in-card">
          <h1>Sign in</h1>
          <p className="subtitle">to continue to your BlogPro account</p>

          <form onSubmit={handleSubmit} className="sign-in-form">
            <div className="form-group">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address or username"
                required
                className="form-input"
              />
              <div className="input-focus-border"></div>
            </div>

            <button 
              type="submit" 
              className="continue-button"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Continue'}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <div className="social-buttons">
            <button 
              onClick={() => handleSocialLogin('Google')}
              className="social-button google"
            >
              <img src="/google-icon.svg" alt="Google" />
              Continue with Google
            </button>
            <button 
              onClick={() => handleSocialLogin('Apple')}
              className="social-button apple"
            >
              <img src="/apple-icon.svg" alt="Apple" />
              Continue with Apple
            </button>
          </div>

          <div className="auth-links">
            <p>
              Don't have an account? <Link to="/register">Sign up</Link>
            </p>
            <p>
              <Link to="/forgot-password">Can't sign in?</Link>
            </p>
          </div>
        </div>

        <footer className="auth-footer">
          <div className="footer-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/security">Security</Link>
            <Link to="/legal">Legal</Link>
          </div>
          <p className="copyright">© 2025 BlogPro. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default SignIn;