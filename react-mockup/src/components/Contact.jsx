import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    // Simulate sending email
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="container fade-in" style={{ padding: '60px 24px', maxWidth: '900px' }}>
      <h1 style={{ fontSize: '36px', textAlign: 'center', marginBottom: '16px' }}>Contact Us</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px' }}>
        Have a cooking question, feedback about our recipes, or want to collaborate? We'd love to hear from you.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr',
        gap: '40px'
      }}>
        {/* Sidebar contact info */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px'
          }}>
            <Mail size={20} style={{ color: 'var(--accent-warm)', marginTop: '4px' }} />
            <div>
              <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>Email Us</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>hello@gustobites.com</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>support@gustobites.com</p>
            </div>
          </div>

          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px'
          }}>
            <Phone size={20} style={{ color: 'var(--accent-warm)', marginTop: '4px' }} />
            <div>
              <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>Call Us</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>+1 (555) 234-5678</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Mon - Fri, 9am - 5pm EST</p>
            </div>
          </div>

          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px'
          }}>
            <MapPin size={20} style={{ color: 'var(--accent-warm)', marginTop: '4px' }} />
            <div>
              <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>Our Kitchen</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>123 Culinary Court</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>New York, NY 10001</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          {submitted ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-green-light)',
                color: 'var(--accent-green)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px'
              }}>
                ✓
              </div>
              <h3 style={{ fontSize: '22px' }}>Message Sent!</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
                Thank you for reaching out. We will get back to you in our mixing bowl of emails soon!
              </p>
              <button 
                className="btn-cancel" 
                style={{ marginTop: '16px' }}
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group">
                <label htmlFor="contactName">Full Name</label>
                <input 
                  type="text" 
                  id="contactName" 
                  className="form-control" 
                  placeholder="e.g. Alex Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contactEmail">Email Address</label>
                <input 
                  type="email" 
                  id="contactEmail" 
                  className="form-control" 
                  placeholder="e.g. alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contactSubject">Subject</label>
                <input 
                  type="text" 
                  id="contactSubject" 
                  className="form-control" 
                  placeholder="e.g. Recipe query, Collaboration request"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contactMessage">Message</label>
                <textarea 
                  id="contactMessage" 
                  className="form-control" 
                  rows="5" 
                  placeholder="Tell us what's cooking in your mind..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn-submit"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'max-content' }}
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
