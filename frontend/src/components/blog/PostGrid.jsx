import { Link } from 'react-router-dom';
import './PostGrid.css';

const PostGrid = ({ posts, category }) => {
  const filteredPosts = category === 'all' 
    ? posts 
    : posts.filter(post => post.category.toLowerCase() === category);

  return (
    <section className="post-grid">
      {filteredPosts.map(post => (
        <Link to={`/blog/${post.id}`} key={post.id} className="post-card">
          <div className="post-image">
            <img src={post.coverImage} alt={post.title} />
          </div>
          <div className="post-content">
            <span className="post-category">{post.category}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <div className="post-meta">
              <img src={post.author.avatar} alt={post.author.name} />
              <div className="meta-details">
                <span className="author-name">{post.author.name}</span>
                <div className="post-info">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
};

export default PostGrid;