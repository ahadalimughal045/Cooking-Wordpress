import React, { useState } from 'react';
import BlogCard from './BlogCard';
import { 
  ChefHat, 
  ArrowRight, 
  Star, 
  Heart, 
  MessageSquare, 
  Search, 
  Clock, 
  Sparkles, 
  Calendar, 
  ShoppingCart, 
  Check, 
  Trash2, 
  Award,
  Utensils,
  BookOpen
} from 'lucide-react';

export default function LandingPage({ posts, onSelectPost, onExplore }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [plannerDropdownOpen, setPlannerDropdownOpen] = useState(null); // contains post.id if open

  // Meal Planner State: 3 days (Friday, Saturday, Sunday) with 3 slots each
  const [mealPlan, setMealPlan] = useState({
    Friday: { Breakfast: null, Lunch: null, Dinner: null },
    Saturday: { Breakfast: null, Lunch: null, Dinner: null },
    Sunday: { Breakfast: null, Lunch: null, Dinner: null }
  });

  const [tickedIngredients, setTickedIngredients] = useState({});

  // 1. Spotlight Recipe (Recipe of the Day) - Tuscan Salmon
  const spotlightPost = posts.find(p => p.id === 1) || posts[0];

  // 2. Categories mapping
  const categoriesList = [
    { name: 'All', count: posts.length },
    { name: 'Breakfast', count: posts.filter(p => p.category === 'Breakfast').length },
    { name: 'Main Course', count: posts.filter(p => p.category === 'Main Course').length },
    { name: 'Desserts', count: posts.filter(p => p.category === 'Desserts').length },
    { name: 'Healthy', count: posts.filter(p => p.category === 'Healthy' || p.category === 'Vegetarian').length }
  ];

  // 3. Filtered posts for the grid
  const filteredPosts = posts.filter(post => {
    if (post.status !== 'Published') return false;
    
    // Category match
    const categoryMatch = selectedCategory === 'All' || 
      post.category === selectedCategory ||
      (selectedCategory === 'Healthy' && post.category === 'Vegetarian');

    // Search query match (title, category, description, or ingredients)
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()));

    return categoryMatch && matchesSearch;
  });

  // Highlighted Top Trending Recipes (3 highest likes)
  const trendingRecipes = [...posts]
    .filter(p => p.status === 'Published')
    .sort((a, b) => (b.likes || 0) - (a.likes || 0))
    .slice(0, 3);

  // Meal Planner Handlers
  const addMealToPlan = (day, slot, post) => {
    setMealPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: post
      }
    }));
    setPlannerDropdownOpen(null);
  };

  const removeMealFromPlan = (day, slot) => {
    setMealPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: null
      }
    }));
  };

  // Compile unique ingredients from planned meals
  const compileShoppingList = () => {
    const list = [];
    Object.keys(mealPlan).forEach(day => {
      Object.keys(mealPlan[day]).forEach(slot => {
        const post = mealPlan[day][slot];
        if (post && post.ingredients) {
          post.ingredients.forEach(ing => {
            // Clean up slightly for duplication checks
            if (!list.includes(ing)) {
              list.push(ing);
            }
          });
        }
      });
    });
    return list;
  };

  const shoppingList = compileShoppingList();

  const toggleIngredientTick = (index) => {
    setTickedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const clearPlanner = () => {
    setMealPlan({
      Friday: { Breakfast: null, Lunch: null, Dinner: null },
      Saturday: { Breakfast: null, Lunch: null, Dinner: null },
      Sunday: { Breakfast: null, Lunch: null, Dinner: null }
    });
    setTickedIngredients({});
  };

  return (
    <div className="fade-in">
      {/* Premium Split Hero */}
      <section className="hero-premium">
        <div className="container">
          <div className="hero-split-grid">
            {/* Left side: branding & search */}
            <div className="hero-text-side">
              <span className="hero-badge">
                <Sparkles size={14} style={{ fill: 'currentColor' }} />
                Chef-Crafted Home Cooking
              </span>
              <h1 className="gradient-title">
                The Art of Cooking <br />Made <span>Deliciously Simple</span>
              </h1>
              <p className="hero-tagline">
                Explore culinary secrets, hand-picked seasonal recipes, and step-by-step cooking tutorials designed to turn every meal into a celebration.
              </p>

              {/* Live Search Box */}
              <div className="hero-search-wrapper">
                <div className="hero-search-box">
                  <Search className="hero-search-icon" size={20} />
                  <input 
                    type="text" 
                    className="hero-search-input"
                    placeholder="Search recipes, ingredients (e.g. Salmon, Garlic)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Popular tags */}
              <div className="hero-trending-tags">
                <span>Trending:</span>
                <span className="trending-tag-pill" onClick={() => setSearchQuery('Salmon')}>Salmon</span>
                <span className="trending-tag-pill" onClick={() => setSearchQuery('Tiramisu')}>Tiramisu</span>
                <span className="trending-tag-pill" onClick={() => setSearchQuery('Healthy')}>Healthy</span>
                <span className="trending-tag-pill" onClick={() => setSearchQuery('Garlic')}>Garlic</span>
              </div>
            </div>

            {/* Right side: Spotlight Recipe card */}
            <div className="hero-card-side">
              {spotlightPost && (
                <div 
                  className="spotlight-card float-animation"
                  onClick={() => onSelectPost(spotlightPost.id)}
                >
                  <div className="spotlight-image-wrapper">
                    <img 
                      src={spotlightPost.coverImage} 
                      alt={spotlightPost.title} 
                      className="spotlight-image"
                    />
                    <span className="spotlight-badge">
                      <Star size={12} fill="currentColor" />
                      Recipe of the Day
                    </span>
                  </div>
                  <div className="spotlight-content">
                    <span className="spotlight-category">{spotlightPost.category}</span>
                    <h3 className="spotlight-title">{spotlightPost.title}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {spotlightPost.description}
                    </p>
                    <div className="spotlight-footer">
                      <div className="spotlight-meta-item">
                        <Clock size={14} />
                        <span>{spotlightPost.prepTime + spotlightPost.cookTime} mins</span>
                      </div>
                      <div className="spotlight-meta-item">
                        <Award size={14} />
                        <span>{spotlightPost.difficulty}</span>
                      </div>
                      <div className="spotlight-meta-item" style={{ color: 'var(--accent-warm)' }}>
                        <Heart size={14} fill="currentColor" />
                        <span>{spotlightPost.likes} likes</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Showcase */}
      <section className="categories-showcase">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Curated Collections</span>
            <h2 className="section-title">Browse by Category</h2>
          </div>

          <div className="category-grid-premium">
            {categoriesList.map(cat => (
              <div 
                key={cat.name}
                className={`category-card-premium ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                <div className="category-card-icon-wrapper">
                  {cat.name === 'All' && <BookOpen size={24} />}
                  {cat.name === 'Breakfast' && <Utensils size={24} />}
                  {cat.name === 'Main Course' && <ChefHat size={24} />}
                  {cat.name === 'Desserts' && <Star size={24} />}
                  {cat.name === 'Healthy' && <Sparkles size={24} />}
                </div>
                <h3 className="category-card-name">{cat.name}</h3>
                <span className="category-card-count">{cat.count} Recipes</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Recipes Grid */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span style={{ color: 'var(--accent-warm)', fontWeight: '700', textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
                {selectedCategory} Recipes
              </span>
              <h2 style={{ fontSize: '32px', marginTop: '4px', fontFamily: 'var(--font-serif)' }}>
                {searchQuery ? 'Search Results' : 'Trending Recipes'}
              </h2>
            </div>
            <button 
              className="btn-admin"
              style={{ padding: '12px 24px', borderRadius: '30px' }}
              onClick={onExplore}
            >
              See All Culinary Guides
              <ArrowRight size={16} />
            </button>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="posts-grid">
              {filteredPosts.map(post => (
                <div key={post.id} style={{ position: 'relative' }}>
                  <BlogCard 
                    post={post} 
                    onSelect={onSelectPost}
                  />
                  {/* Inline Quick Add To Meal Planner Button */}
                  <div style={{ position: 'absolute', bottom: '20px', left: '24px', zIndex: 10 }}>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlannerDropdownOpen(plannerDropdownOpen === post.id ? null : post.id);
                      }}
                      className="btn-admin"
                      style={{ 
                        padding: '6px 12px', 
                        fontSize: '11px', 
                        borderRadius: '20px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '4px',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <Calendar size={12} />
                      + Add to Plan
                    </button>

                    {plannerDropdownOpen === post.id && (
                      <div style={{ 
                        position: 'absolute', 
                        bottom: '36px', 
                        left: '0', 
                        backgroundColor: 'var(--bg-secondary)', 
                        border: '1px solid var(--border-color)', 
                        borderRadius: '8px', 
                        boxShadow: 'var(--shadow-lg)', 
                        padding: '8px', 
                        zIndex: 100, 
                        width: '180px'
                      }}>
                        <p style={{ fontSize: '10px', fontWeight: 'bold', margin: '4px 0 8px 4px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Choose Day & Meal:</p>
                        {Object.keys(mealPlan).map(day => (
                          <div key={day} style={{ marginBottom: '6px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 'bold', color: 'var(--accent-warm)', paddingLeft: '4px' }}>{day}</span>
                            <div style={{ display: 'flex', gap: '4px', marginTop: '2px' }}>
                              {['Breakfast', 'Lunch', 'Dinner'].map(slot => (
                                <button
                                  key={slot}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    addMealToPlan(day, slot, post);
                                  }}
                                  style={{
                                    flex: 1,
                                    fontSize: '9px',
                                    padding: '4px',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '4px',
                                    backgroundColor: 'var(--bg-primary)',
                                    cursor: 'pointer'
                                  }}
                                  onMouseEnter={(e) => e.target.style.borderColor = 'var(--accent-warm)'}
                                  onMouseLeave={(e) => e.target.style.borderColor = 'var(--border-color)'}
                                >
                                  {slot.charAt(0)}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <ChefHat size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
              <h3>No Recipes Found</h3>
              <p>We couldn't find any recipes matching "{searchQuery}" in this category. Try searching for "Salmon", "Garlic", or clearing the search box.</p>
              <button 
                className="btn-submit" 
                style={{ marginTop: '20px', borderRadius: '30px' }}
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Meal Planner Section */}
      <section className="meal-planner-section">
        <div className="container">
          <div className="planner-card-layout">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span className="section-subtitle">Interactive Culinary Helper</span>
                <h2 style={{ fontSize: '32px', fontFamily: 'var(--font-serif)', marginTop: '4px' }}>Your Weekend Meal Planner</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px', maxWidth: '600px' }}>
                  Design your weekend menu by clicking "+ Add to Plan" on any recipe card above. The planner will automatically compile a unified shopping list below.
                </p>
              </div>
              <button 
                onClick={clearPlanner}
                className="btn-cancel"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  padding: '10px 18px', 
                  borderRadius: '20px', 
                  fontSize: '13px'
                }}
              >
                <Trash2 size={14} />
                Clear Schedule
              </button>
            </div>

            <div className="planner-container-grid">
              {/* Planner Schedule Board */}
              <div className="planner-board">
                {Object.keys(mealPlan).map(day => (
                  <div key={day} className="planner-day-row">
                    <span className="planner-day-label">{day}</span>
                    <div className="planner-meal-slots">
                      {Object.keys(mealPlan[day]).map(slot => {
                        const post = mealPlan[day][slot];
                        return (
                          <div 
                            key={slot} 
                            className={`meal-slot-box ${post ? 'filled' : ''}`}
                            onClick={() => {
                              if (!post) {
                                // smooth scroll up to recipes grid with alert
                                alert(`To add a recipe here, click "+ Add to Plan" on any recipe card above.`);
                              }
                            }}
                          >
                            <span className="meal-slot-header">{slot}</span>
                            {post ? (
                              <>
                                <span className="meal-slot-title">{post.title}</span>
                                <button 
                                  className="btn-remove-meal"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeMealFromPlan(day, slot);
                                  }}
                                  title="Remove recipe"
                                >
                                  ×
                                </button>
                              </>
                            ) : (
                              <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>+ Empty Slot</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Shopping List */}
              <div className="shopping-list-panel">
                <div className="shopping-list-header">
                  <span className="shopping-list-title">
                    <ShoppingCart size={18} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom', color: 'var(--accent-warm)' }} />
                    Shopping List
                  </span>
                  {shoppingList.length > 0 && (
                    <span style={{ fontSize: '11px', backgroundColor: 'var(--accent-green-light)', color: 'var(--accent-green)', padding: '4px 8px', borderRadius: '100px', fontWeight: 'bold' }}>
                      {shoppingList.length} items
                    </span>
                  )}
                </div>

                {shoppingList.length > 0 ? (
                  <div className="shopping-items-list">
                    {shoppingList.map((item, index) => (
                      <label 
                        key={index} 
                        className={`shopping-item-row ${tickedIngredients[index] ? 'checked' : ''}`}
                        style={{ cursor: 'pointer' }}
                      >
                        <input 
                          type="checkbox"
                          className="shopping-item-checkbox"
                          checked={!!tickedIngredients[index]}
                          onChange={() => toggleIngredientTick(index)}
                        />
                        <span className="shopping-item-text">{item}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="shopping-empty-state">
                    <ShoppingCart size={36} />
                    <p style={{ fontSize: '13px' }}>Your shopping list is empty. Add recipes to the planner to automatically aggregate ingredients.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Spotlight & Philosophy */}
      <section className="chef-spotlight-section">
        <div className="container">
          <div className="chef-grid">
            <div className="chef-photo-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800" 
                alt="Chef Isabella" 
              />
            </div>
            <div className="chef-info-content">
              <span className="chef-tagline">Meet the Mastermind</span>
              <h2 style={{ fontSize: '42px', fontFamily: 'var(--font-serif)', lineHeight: '1.2' }}>Chef Isabella Rossi</h2>
              <p className="chef-quote">
                "Cooking isn't just about following a sequence of steps; it's about connecting with ingredients, understanding flavors, and bringing people together around a shared table."
              </p>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', lineHeight: '1.7' }}>
                With over 15 years of experience in Michelin-starred kitchens across Milan and Florence, Chef Isabella Rossi serves as the lead culinary architect at GustoBites. She designs approachable, restaurant-grade recipes that empower home cooks to cultivate chef-level confidence in their own kitchens.
              </p>
              
              <div className="chef-stats-grid">
                <div className="chef-stat-box">
                  <span className="chef-stat-number">450+</span>
                  <span className="chef-stat-name">Tested Recipes</span>
                </div>
                <div className="chef-stat-box">
                  <span className="chef-stat-number">12k+</span>
                  <span className="chef-stat-name">Happy Cooks</span>
                </div>
                <div className="chef-stat-box">
                  <span className="chef-stat-number">4.9★</span>
                  <span className="chef-stat-name">Average Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Tips Section */}
      <section className="tips-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Kitchen Secrets</span>
            <h2 className="section-title">Culinary Tips & Hacks</h2>
          </div>

          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon-container">
                <Sparkles size={22} />
              </div>
              <h3 className="tip-title">How to Properly Slice Garlic</h3>
              <p className="tip-description">
                Chef Isabella recommends slicing garlic paper-thin rather than mincing it when making light olive oil sauces. Thin garlic melts into the oil and infuses it without burning.
              </p>
              <span className="tip-footer-link" onClick={onExplore}>
                Read Guide
                <ArrowRight size={14} />
              </span>
            </div>

            <div className="tip-card">
              <div className="tip-icon-container" style={{ backgroundColor: 'var(--accent-green-light)', color: 'var(--accent-green)' }}>
                <Award size={22} />
              </div>
              <h3 className="tip-title">The Secret to Pasta Water</h3>
              <p className="tip-description">
                Always save at least a cup of pasta cooking water before draining. The starchy water is the magic emulsifier that binds your grated cheese, oil, or cream into a silky sauce.
              </p>
              <span className="tip-footer-link" onClick={onExplore}>
                Read Guide
                <ArrowRight size={14} />
              </span>
            </div>

            <div className="tip-card">
              <div className="tip-icon-container">
                <ChefHat size={22} />
              </div>
              <h3 className="tip-title">Crispy Salmon Skin Secrets</h3>
              <p className="tip-description">
                To achieve absolute crispiness, press the salmon fillet flat with a spatula for the first 60 seconds of searing. This prevents the fillet from curling up and ensures flat, direct heat.
              </p>
              <span className="tip-footer-link" onClick={onExplore}>
                Read Guide
                <ArrowRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Newsletter / CTA Section */}
      <section style={{ 
        padding: '80px 0', 
        backgroundColor: 'var(--bg-secondary)', 
        borderTop: '1px solid var(--border-color)', 
        borderBottom: '1px solid var(--border-color)' 
      }}>
        <div className="container" style={{ maxWidth: '650px', textAlign: 'center' }}>
          <span style={{ color: 'var(--accent-warm)', fontWeight: '700', textTransform: 'uppercase', fontSize: '13px', letterSpacing: '2px', marginBottom: '8px', display: 'block' }}>Stay Updated</span>
          <h2 style={{ fontSize: '32px', marginBottom: '12px', fontFamily: 'var(--font-serif)' }}>Never Miss a Recipe</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '15px', lineHeight: '1.6' }}>
            Subscribe to our weekly culinary digest to receive fresh, seasonal recipes, professional kitchen tips, and special editor recommendations directly in your inbox.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to GustoBites newsletter!'); }} style={{ 
            display: 'flex', 
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <input 
              type="email" 
              className="form-control" 
              placeholder="Enter your email address" 
              required 
              style={{ minWidth: '300px', maxWidth: '400px', borderRadius: '30px', padding: '16px 24px', border: '1px solid var(--border-color)' }}
            />
            <button 
              type="submit" 
              className="btn-submit"
              style={{ borderRadius: '30px', padding: '16px 32px', boxShadow: 'var(--shadow-sm)' }}
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
