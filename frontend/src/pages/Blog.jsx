import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Blog.css';
import FeaturedPost from '../components/blog/FeaturedPost';
import CategoryNav from '../components/blog/CategoryNav';
import PostGrid from '../components/blog/PostGrid';
import NewsletterCTA from '../components/blog/NewsletterCTA';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    // TODO: Replace with actual API call
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/posts?featured=true');
        const data = await response.json();
        setPosts(data.posts);
        setFeatured(data.featured);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'productivity', name: 'Productivity' },
    { id: 'technology', name: 'Technology' },
    { id: 'creativity', name: 'Creativity' },
    { id: 'business', name: 'Business' },
    { id: 'lifestyle', name: 'Lifestyle' }
  ];

  // Simulated featured post for development
  const mockFeatured = {
    id: 1,
    title: "The Future of Digital Writing: AI and Human Creativity",
    excerpt: "Explore how artificial intelligence is transforming the way we write, create, and share ideas in the digital age.",
    coverImage: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?auto=format&fit=crop&w=1200&q=80",
    category: "Technology",
    author: {
      name: "Sarah Anderson",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    readTime: "6 min read",
    date: "Nov 7, 2025"
  };

  return (
    <div className="blog-container">
      <header className="blog-header">
        <div className="header-content">
          <h1>Blog Pro Insights</h1>
          <p>Expert perspectives on writing, productivity, and digital innovation.</p>
        </div>
      </header>

      <CategoryNav 
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {loading ? (
        <div className="loading-state">
          <div className="loader"></div>
          <p>Loading amazing content...</p>
        </div>
      ) : (
        <>
          <FeaturedPost post={featured || mockFeatured} />
          
          <section className="trending-section">
            <h2>Trending on Blog Pro</h2>
            <div className="trending-grid">
              {posts.slice(0, 3).map((post, index) => (
                <Link to={`/blog/${post.slug}`} key={post.id} className="trending-card">
                  <span className="trending-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="trending-content">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="post-meta">
                      <img src={post.author.avatar} alt={post.author.name} />
                      <span>{post.author.name}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <PostGrid 
            posts={posts} 
            category={activeCategory}
          />

          <NewsletterCTA />
        </>
      )}
    </div>
  );
};

export default Blog;