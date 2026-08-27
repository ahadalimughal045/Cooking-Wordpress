import React from 'react';
import { ChefHat, LayoutDashboard, BookOpen } from 'lucide-react';

export default function Header({ currentTab, setCurrentTab }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo" onClick={() => setCurrentTab('feed')} style={{ cursor: 'pointer' }}>
          <ChefHat size={32} />
          <span>Gusto<span>Bites</span></span>
        </div>
        
        <nav className="nav-menu">
          <span 
            className={`nav-link ${currentTab === 'feed' ? 'active' : ''}`}
            onClick={() => setCurrentTab('feed')}
          >
            Home
          </span>
          <span 
            className={`nav-link ${currentTab === 'blog' || currentTab === 'detail' ? 'active' : ''}`}
            onClick={() => setCurrentTab('blog')}
          >
            Blog
          </span>
          <span 
            className={`nav-link ${currentTab === 'about' ? 'active' : ''}`}
            onClick={() => setCurrentTab('about')}
          >
            About
          </span>
          <span 
            className={`nav-link ${currentTab === 'contact' ? 'active' : ''}`}
            onClick={() => setCurrentTab('contact')}
          >
            Contact Us
          </span>
          <button 
            className={`btn-admin ${currentTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            WP Dashboard
          </button>
        </nav>
      </div>
    </header>
  );
}
