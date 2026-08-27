import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BlogFeed from './components/BlogFeed';
import BlogDetail from './components/BlogDetail';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import About from './components/About';
import LandingPage from './components/LandingPage';
import { initialPosts } from './data/initialPosts';

function App() {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('gustobites_posts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved posts from localStorage, fallback to initialPosts', e);
      }
    }
    return initialPosts;
  });

  const [currentTab, setCurrentTab] = useState('feed'); // 'feed' | 'detail' | 'dashboard' | 'contact' | 'privacy' | 'terms'
  const [selectedPostId, setSelectedPostId] = useState(null);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('gustobites_posts', JSON.stringify(posts));
  }, [posts]);

  const handleSelectPost = (id) => {
    setSelectedPostId(id);
    setCurrentTab('detail');
  };

  const handleLikePost = (postId) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? { ...post, likes: (post.likes || 0) + 1 }
          : post
      )
    );
  };

  const handleAddComment = (postId, newComment) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          const updatedComments = post.comments ? [...post.comments] : [];
          // Assign a unique id to the new comment
          const commentId = updatedComments.length + 1001;
          return {
            ...post,
            comments: [...updatedComments, { id: commentId, ...newComment }]
          };
        }
        return post;
      })
    );
  };

  const handleSavePost = (postData) => {
    if (postData.id) {
      // Editing existing post
      setPosts(prevPosts =>
        prevPosts.map(p => (p.id === postData.id ? postData : p))
      );
    } else {
      // Adding new post
      const nextId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
      const newPost = {
        ...postData,
        id: nextId
      };
      setPosts(prevPosts => [newPost, ...prevPosts]);
    }
  };

  const handleDeletePost = (postId) => {
    if (window.confirm('Are you sure you want to delete this recipe post?')) {
      setPosts(prevPosts => prevPosts.filter(p => p.id !== postId));
      if (selectedPostId === postId) {
        setSelectedPostId(null);
        setCurrentTab('feed');
      }
    }
  };

  const selectedPost = posts.find(p => p.id === selectedPostId);

  // Smooth scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  return (
    <div className="app-container">
      <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

      <main className="main-content">
        {currentTab === 'feed' && (
          <LandingPage 
            posts={posts} 
            onSelectPost={handleSelectPost} 
            onExplore={() => setCurrentTab('blog')}
          />
        )}

        {currentTab === 'blog' && (
          <BlogFeed 
            posts={posts} 
            onSelectPost={handleSelectPost} 
          />
        )}

        {currentTab === 'detail' && selectedPost && (
          <BlogDetail 
            post={selectedPost} 
            onBack={() => setCurrentTab('blog')}
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
          />
        )}

        {currentTab === 'dashboard' && (
          <Dashboard 
            posts={posts} 
            onSavePost={handleSavePost}
            onDeletePost={handleDeletePost}
          />
        )}

        {currentTab === 'contact' && (
          <Contact />
        )}

        {currentTab === 'about' && (
          <About />
        )}

        {currentTab === 'privacy' && (
          <PrivacyPolicy />
        )}

        {currentTab === 'terms' && (
          <TermsConditions />
        )}
      </main>

      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
}

export default App;

