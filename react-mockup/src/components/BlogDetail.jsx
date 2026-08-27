import React, { useState } from 'react';
import { ArrowLeft, Clock, User, Calendar, BookOpen, Heart, MessageSquare, Plus, Minus, Send, CheckSquare } from 'lucide-react';

export default function BlogDetail({ post, onBack, onAddComment, onLikePost }) {
  const [servings, setServings] = useState(post.servings || 4);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [hasLiked, setHasLiked] = useState(false);

  const baseServings = post.servings || 4;

  const handleToggleIngredient = (index) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleLike = () => {
    if (!hasLiked) {
      onLikePost(post.id);
      setHasLiked(true);
    }
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    onAddComment(post.id, {
      author: commentName.trim(),
      text: commentText.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      })
    });

    setCommentName('');
    setCommentText('');
  };

  // Helper to scale numbers in ingredient strings based on servings ratio
  const scaleIngredient = (ingredientStr, currentServings, base) => {
    const ratio = currentServings / base;
    if (ratio === 1) return ingredientStr;

    // Matches numbers, decimals, or fractions (e.g., 1 1/2, 1/2, 2.5, 3) at start of string
    const fractionRegex = /^(\d+)\s+(\d+)\/(\d+)|^(\d+)\/(\d+)|^(\d+\.\d+)|^(\d+)/;
    const match = ingredientStr.match(fractionRegex);
    if (!match) return ingredientStr;

    let baseValue = 0;
    const matchStr = match[0];

    if (match[1] && match[2] && match[3]) {
      baseValue = parseInt(match[1]) + parseInt(match[2]) / parseInt(match[3]);
    } else if (match[4] && match[5]) {
      baseValue = parseInt(match[4]) / parseInt(match[5]);
    } else if (match[6]) {
      baseValue = parseFloat(match[6]);
    } else if (match[7]) {
      baseValue = parseInt(match[7]);
    }

    const scaledValue = baseValue * ratio;
    let formattedValue = '';

    if (scaledValue % 1 === 0) {
      formattedValue = scaledValue.toString();
    } else {
      const rounded = Math.round(scaledValue * 100) / 100;
      if (Math.abs(rounded - 0.25) < 0.05) formattedValue = '1/4';
      else if (Math.abs(rounded - 0.33) < 0.05) formattedValue = '1/3';
      else if (Math.abs(rounded - 0.5) < 0.05) formattedValue = '1/2';
      else if (Math.abs(rounded - 0.67) < 0.05) formattedValue = '2/3';
      else if (Math.abs(rounded - 0.75) < 0.05) formattedValue = '3/4';
      else if (rounded > 1 && Math.abs((rounded % 1) - 0.5) < 0.05) formattedValue = `${Math.floor(rounded)} 1/2`;
      else if (rounded > 1 && Math.abs((rounded % 1) - 0.25) < 0.05) formattedValue = `${Math.floor(rounded)} 1/4`;
      else if (rounded > 1 && Math.abs((rounded % 1) - 0.75) < 0.05) formattedValue = `${Math.floor(rounded)} 3/4`;
      else formattedValue = rounded.toString();
    }

    return ingredientStr.replace(fractionRegex, formattedValue);
  };

  const totalTime = post.prepTime + post.cookTime;

  return (
    <div className="container fade-in">
      <button onClick={onBack} className="btn-back">
        <ArrowLeft size={18} />
        Back to recipes
      </button>

      <article className="recipe-detail">
        <header className="recipe-header">
          <span className="recipe-category">{post.category}</span>
          <h1 className="recipe-title">{post.title}</h1>
          <div className="recipe-author-meta">
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={16} />
              By {post.author}
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={16} />
              {post.date}
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BookOpen size={16} />
              {post.readTime} min read
            </span>
          </div>
        </header>

        <img src={post.coverImage} alt={post.title} className="recipe-hero-image" />

        <div className="recipe-grid">
          <div className="recipe-main">
            <div className="recipe-card-meta-bar">
              <div className="meta-bar-item">
                <span className="meta-bar-label">Prep Time</span>
                <span className="meta-bar-value">{post.prepTime} mins</span>
              </div>
              <div className="meta-bar-item">
                <span className="meta-bar-label">Cook Time</span>
                <span className="meta-bar-value">{post.cookTime} mins</span>
              </div>
              <div className="meta-bar-item">
                <span className="meta-bar-label">Total Time</span>
                <span className="meta-bar-value">{totalTime} mins</span>
              </div>
              <div className="meta-bar-item">
                <span className="meta-bar-label">Difficulty</span>
                <span className="meta-bar-value">{post.difficulty}</span>
              </div>
            </div>

            {post.content && (
              <div className="recipe-intro">
                {post.content.split('\n')[0]}
              </div>
            )}

            <div className="recipe-content">
              {post.content && post.content.split('\n').slice(1).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <section className="recipe-ingredients">
              <h3 className="recipe-section-title">
                <CheckSquare size={22} style={{ color: 'var(--accent-warm)' }} />
                Ingredients
              </h3>
              
              <div className="servings-controller">
                <span>Servings:</span>
                <button 
                  className="btn-servings" 
                  onClick={() => setServings(s => Math.max(1, s - 1))}
                  title="Decrease Servings"
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontWeight: '700', fontSize: '18px', minWidth: '20px', textAlign: 'center' }}>
                  {servings}
                </span>
                <button 
                  className="btn-servings" 
                  onClick={() => setServings(s => s + 1)}
                  title="Increase Servings"
                >
                  <Plus size={14} />
                </button>
              </div>

              <ul className="ingredients-list">
                {post.ingredients.map((ing, index) => {
                  const isChecked = !!checkedIngredients[index];
                  return (
                    <li 
                      key={index} 
                      className={`ingredient-item ${isChecked ? 'checked' : ''}`}
                      onClick={() => handleToggleIngredient(index)}
                    >
                      <input 
                        type="checkbox" 
                        className="ingredient-checkbox" 
                        checked={isChecked}
                        readOnly
                      />
                      <span className="ingredient-text">
                        {scaleIngredient(ing, servings, baseServings)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="recipe-instructions">
              <h3 className="recipe-section-title">Cooking Steps</h3>
              <div className="instructions-list">
                {post.instructions.map((step, index) => (
                  <div key={index} className="instruction-step">
                    <div className="step-number">{index + 1}</div>
                    <div className="step-text">{step}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="comments-container">
              <h3 className="comments-title">
                Comments ({post.comments ? post.comments.length : 0})
              </h3>
              
              <div className="comments-list">
                {post.comments && post.comments.map(comment => (
                  <div key={comment.id} className="comment-card">
                    <div className="comment-header">
                      <span className="comment-author">{comment.author}</span>
                      <span className="comment-date">{comment.date}</span>
                    </div>
                    <p className="comment-text">{comment.text}</p>
                  </div>
                ))}
              </div>

              <form className="comment-form" onSubmit={handleSubmitComment}>
                <h4>Leave a Comment</h4>
                <div className="comment-form-row">
                  <div className="form-group">
                    <label htmlFor="commentName">Name</label>
                    <input 
                      type="text" 
                      id="commentName"
                      className="form-control"
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="commentText">Comment</label>
                  <textarea 
                    id="commentText"
                    className="form-control"
                    rows="4"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Share your thoughts or recipe modifications..."
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-submit">
                  Post Comment
                </button>
              </form>
            </section>
          </div>

          <aside className="recipe-sidebar">
            <div className="sidebar-widget">
              <div className="author-card-avatar">
                {post.author.charAt(0)}
              </div>
              <h4 className="author-card-name">{post.author}</h4>
              <p className="author-card-bio">
                Passionate home cook and food stylist. Believes that delicious food doesn't have to be complicated, just made with love and fresh ingredients.
              </p>
            </div>

            <div className="sidebar-widget" style={{ textAlign: 'center' }}>
              <h4 style={{ marginBottom: '16px' }}>Love this recipe?</h4>
              <button 
                className={`btn-submit ${hasLiked ? 'liked' : ''}`}
                onClick={handleLike}
                disabled={hasLiked}
                style={{ 
                  backgroundColor: hasLiked ? 'var(--accent-green)' : 'var(--accent-warm)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  margin: '0 auto'
                }}
              >
                <Heart size={16} fill={hasLiked ? "white" : "none"} />
                {hasLiked ? 'Liked!' : 'Like Recipe'} ({post.likes})
              </button>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
