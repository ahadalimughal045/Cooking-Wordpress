import React from 'react';
import { ChefHat, Mail, Globe, Heart } from 'lucide-react';

export default function Footer({ setCurrentTab }) {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '40px 0 20px',
      marginTop: 'auto',
      color: 'var(--text-secondary)',
      fontSize: '14px'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="logo" onClick={() => setCurrentTab('feed')} style={{ cursor: 'pointer', fontSize: '20px' }}>
              <ChefHat size={24} />
              <span>Gusto<span>Bites</span></span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Your daily companion for delicious and easy recipes.</p>
          </div>
          
          <div style={{
            display: 'flex',
            gap: '24px',
            flexWrap: 'wrap'
          }}>
            <span 
              onClick={() => setCurrentTab('feed')} 
              style={{ cursor: 'pointer', transition: 'var(--transition-smooth)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-warm)'}
              onMouseLeave={(e) => e.target.style.color = 'inherit'}
            >
              Home
            </span>
            <span 
              onClick={() => setCurrentTab('blog')} 
              style={{ cursor: 'pointer', transition: 'var(--transition-smooth)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-warm)'}
              onMouseLeave={(e) => e.target.style.color = 'inherit'}
            >
              Blog
            </span>
            <span 
              onClick={() => setCurrentTab('about')} 
              style={{ cursor: 'pointer', transition: 'var(--transition-smooth)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-warm)'}
              onMouseLeave={(e) => e.target.style.color = 'inherit'}
            >
              About Us
            </span>
            <span 
              onClick={() => setCurrentTab('contact')} 
              style={{ cursor: 'pointer', transition: 'var(--transition-smooth)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-warm)'}
              onMouseLeave={(e) => e.target.style.color = 'inherit'}
            >
              Contact Us
            </span>
            <span 
              onClick={() => setCurrentTab('privacy')} 
              style={{ cursor: 'pointer', transition: 'var(--transition-smooth)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-warm)'}
              onMouseLeave={(e) => e.target.style.color = 'inherit'}
            >
              Privacy Policy
            </span>
            <span 
              onClick={() => setCurrentTab('terms')} 
              style={{ cursor: 'pointer', transition: 'var(--transition-smooth)' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-warm)'}
              onMouseLeave={(e) => e.target.style.color = 'inherit'}
            >
              Terms & Conditions
            </span>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          color: 'var(--text-muted)',
          fontSize: '12px'
        }}>
          <span>© {new Date().getFullYear()} GustoBites. All rights reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Made with <Heart size={12} fill="var(--accent-warm)" color="var(--accent-warm)" /> for cooking lovers.
          </span>
        </div>
      </div>
    </footer>
  );
}
