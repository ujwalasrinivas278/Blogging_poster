import './CategoryNav.css';

const CategoryNav = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <nav className="category-nav">
      <div className="category-list">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-button ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default CategoryNav;