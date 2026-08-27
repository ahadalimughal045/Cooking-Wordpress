import React from 'react';
import { Clock, ThumbsUp, MessageSquare, Award } from 'lucide-react';

export default function BlogCard({ post, onSelect }) {
  const totalTime = post.prepTime + post.cookTime;
  
  return (
    <article className="blog-card fade-in" onClick={() => onSelect(post.id)}>
      <div className="card-image-wrapper">
        <img 
          src={post.coverImage} 
          alt={post.title} 
          className="card-image"
          loading="lazy"
        />
        <span className="card-category">{post.category}</span>
      </div>
      
      <div className="card-content">
        <div className="card-meta">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime} min read</span>
        </div>
        
        <h3 className="card-title">{post.title}</h3>
        <p className="card-description">{post.description}</p>
        
        <div className="card-footer">
          <div className="card-author">
            <div className="author-avatar">
              {post.author.charAt(0)}
            </div>
            <span>{post.author}</span>
          </div>
          
          <div className="card-stats">
            <div className="card-stat-item" title="Difficulty">
              <Award size={14} />
              <span>{post.difficulty}</span>
            </div>
            <div className="card-stat-item" title="Total Time">
              <Clock size={14} />
              <span>{totalTime > 0 ? `${totalTime}m` : 'Quick'}</span>
            </div>
            <div className="card-stat-item">
              <ThumbsUp size={14} />
              <span>{post.likes}</span>
            </div>
            <div className="card-stat-item">
              <MessageSquare size={14} />
              <span>{post.comments ? post.comments.length : 0}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
