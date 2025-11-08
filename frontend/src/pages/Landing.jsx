import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Landing.css';

const Landing = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <header className="landing-header">
        <nav className="landing-nav">
          <div className="logo">
            <img src="/logo.svg" alt="BlogPro Logo" />
          </div>
          <div className="nav-links">
            <Link to="/blog">Blog</Link>
            <Link to="/features">Features</Link>
            <Link to="/pricing">Pricing</Link>
            <div className="auth-buttons">
              <Link to="/login" className="btn-login">Log in</Link>
              <Link to="/register" className="btn-signup">Get Started</Link>
            </div>
          </div>
        </nav>

        <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
          <h1>Where Ideas Find Their Voice</h1>
          <p className="hero-subtitle">
            Create, share, and grow your ideas with the world's most powerful blogging platform
          </p>
          <div className="hero-cta">
            <Link to="/register" className="btn-primary">Start Writing</Link>
            <Link to="/blog" className="btn-secondary">Read Stories</Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose BlogPro?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✍️</div>
            <h3>Rich Text Editor</h3>
            <p>Write beautiful content with our powerful editor</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Custom Design</h3>
            <p>Make your blog uniquely yours</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile Ready</h3>
            <p>Your blog looks great on any device</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics</h3>
            <p>Track your audience and growth</p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="social-proof">
        <h2>Join Our Growing Community</h2>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">100K+</span>
            <span className="stat-label">Writers</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">1M+</span>
            <span className="stat-label">Readers</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">5M+</span>
            <span className="stat-label">Stories</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of writers who have already found their voice</p>
          <Link to="/register" className="btn-primary">Get Started - It's Free</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Product</h4>
            <Link to="/features">Features</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/blog">Blog</Link>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-section">
            <h4>Resources</h4>
            <Link to="/help">Help Center</Link>
            <Link to="/guides">Guides</Link>
            <Link to="/api">API</Link>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/security">Security</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 BlogPro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;