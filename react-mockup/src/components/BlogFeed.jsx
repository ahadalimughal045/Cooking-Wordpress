import React, { useState } from 'react';
import BlogCard from './BlogCard';
import { Search, Flame } from 'lucide-react';

const CATEGORIES = ['All', 'Breakfast', 'Main Course', 'Desserts', 'Healthy'];

export default function BlogFeed({ posts, onSelectPost }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter only published posts that match search term and category
  const filteredPosts = posts.filter(post => {
    const matchesPublish = post.status === 'Published';
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesPublish && matchesCategory && matchesSearch;
  });

  return (
    <div className="container fade-in">
      <section className="hero">
        <h1>Baking & Cooking Made Simple</h1>
        <p>Discover hand-crafted recipes, culinary guides, and kitchen wisdom to inspire your next delicious meal.</p>
        
        <div className="search-filter-section">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search recipes, ingredients, or chefs..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="categories-container">
            {CATEGORIES.map(category => (
              <button
                key={category}
                className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filteredPosts.length > 0 ? (
        <div className="posts-grid">
          {filteredPosts.map(post => (
            <BlogCard 
              key={post.id} 
              post={post} 
              onSelect={onSelectPost}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Flame size={48} style={{ color: 'var(--accent-warm)', marginBottom: '16px' }} />
          <h3>No Recipes Found</h3>
          <p>We couldn't find any recipes matching your criteria. Try adjusting your search term or exploring a different category.</p>
        </div>
      )}
    </div>
  );
}
