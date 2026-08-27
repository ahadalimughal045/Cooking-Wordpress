import React, { useState } from 'react';
import PostForm from './PostForm';
import { BookOpen, MessageSquare, Heart, FileText, Edit, Trash, Plus } from 'lucide-react';

export default function Dashboard({ posts, onSavePost, onDeletePost }) {
  const [activeTab, setActiveTab] = useState('all-posts'); // 'all-posts' | 'add-new'
  const [editingPostId, setEditingPostId] = useState(null);

  const handleEditClick = (id) => {
    setEditingPostId(id);
    setActiveTab('edit-post');
  };

  const handleFormSave = (postData) => {
    onSavePost(postData);
    setActiveTab('all-posts');
    setEditingPostId(null);
  };

  const handleCancelForm = () => {
    setActiveTab('all-posts');
    setEditingPostId(null);
  };

  const postToEdit = editingPostId ? posts.find(p => p.id === editingPostId) : null;

  // Compute stats
  const totalPosts = posts.length;
  const publishedCount = posts.filter(p => p.status === 'Published').length;
  const draftCount = posts.filter(p => p.status === 'Draft').length;
  
  const totalComments = posts.reduce((sum, p) => sum + (p.comments ? p.comments.length : 0), 0);
  const totalLikes = posts.reduce((sum, p) => sum + (p.likes || 0), 0);

  return (
    <div className="dashboard-container fade-in">
      <aside className="dashboard-sidebar">
        <button 
          className={`sidebar-nav-btn ${activeTab === 'all-posts' || activeTab === 'edit-post' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('all-posts');
            setEditingPostId(null);
          }}
        >
          <BookOpen size={18} />
          All Recipes
        </button>
        <button 
          className={`sidebar-nav-btn ${activeTab === 'add-new' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('add-new');
            setEditingPostId(null);
          }}
        >
          <Plus size={18} />
          Add New Recipe
        </button>
      </aside>

      <main className="dashboard-main">
        {activeTab === 'all-posts' && (
          <div>
            <div className="dashboard-header">
              <div>
                <h1 style={{ fontSize: '32px' }}>WordPress Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Manage your cooking blog posts, draft recipes, and track metrics.</p>
              </div>
              <button 
                className="btn-submit" 
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                onClick={() => setActiveTab('add-new')}
              >
                <Plus size={18} />
                Write Recipe
              </button>
            </div>

            <section className="dashboard-stats">
              <div className="stat-card">
                <div className="stat-icon">
                  <FileText size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-value">{totalPosts}</span>
                  <span className="stat-label">Total Recipes ({publishedCount} Live)</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">
                  <MessageSquare size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-value">{totalComments}</span>
                  <span className="stat-label">Comments Received</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: 'var(--accent-warm-light)', color: 'var(--accent-warm)' }}>
                  <Heart size={24} fill="currentColor" />
                </div>
                <div className="stat-info">
                  <span className="stat-value">{totalLikes}</span>
                  <span className="stat-label">Recipe Likes</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                  <FileText size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-value">{draftCount}</span>
                  <span className="stat-label">Draft Recipes</span>
                </div>
              </div>
            </section>

            <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Recipe Posts</h3>
            <div className="table-container">
              <table className="posts-table">
                <thead>
                  <tr>
                    <th>Recipe Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Likes</th>
                    <th>Comments</th>
                    <th>Date</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map(post => (
                    <tr key={post.id}>
                      <td>
                        <div className="table-post-info">
                          <img src={post.coverImage} alt={post.title} className="table-post-image" />
                          <span className="table-post-title">{post.title}</span>
                        </div>
                      </td>
                      <td>{post.category}</td>
                      <td>
                        <span className={`status-badge ${post.status === 'Published' ? 'published' : 'draft'}`}>
                          {post.status}
                        </span>
                      </td>
                      <td>{post.likes}</td>
                      <td>{post.comments ? post.comments.length : 0}</td>
                      <td>{post.date}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                          <button 
                            className="btn-action edit" 
                            title="Edit Post"
                            onClick={() => handleEditClick(post.id)}
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            className="btn-action delete" 
                            title="Delete Post"
                            onClick={() => onDeletePost(post.id)}
                          >
                            <Trash size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {posts.length === 0 && (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                        No recipe posts available. Click "Write Recipe" to add your first post!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'add-new' && (
          <PostForm onSave={handleFormSave} onCancel={handleCancelForm} />
        )}

        {activeTab === 'edit-post' && postToEdit && (
          <PostForm post={postToEdit} onSave={handleFormSave} onCancel={handleCancelForm} />
        )}
      </main>
    </div>
  );
}
