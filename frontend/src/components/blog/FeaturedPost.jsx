import { Link } from 'react-router-dom';
import './FeaturedPost.css';

const FeaturedPost = ({ post }) => {
  return (
    <Link to={`/blog/${post.id}`} className="featured-post">
      <div className="featured-content">
        <div className="featured-text">
          <div className="featured-meta">
            <span className="featured-tag">Featured</span>
            <span className="featured-category">{post.category}</span>
          </div>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <div className="author-info">
            <img src={post.author.avatar} alt={post.author.name} />
            <div className="author-details">
              <span className="author-name">{post.author.name}</span>
              <div className="post-details">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="featured-image">
          <img src={post.coverImage} alt={post.title} />
        </div>
      </div>
    </Link>
  );
};

export default FeaturedPost;