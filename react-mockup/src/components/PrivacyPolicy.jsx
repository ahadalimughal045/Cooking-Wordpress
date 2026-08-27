import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="container fade-in" style={{ padding: '60px 24px', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <ShieldCheck size={48} style={{ color: 'var(--accent-warm)', marginBottom: '16px' }} />
        <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--text-muted)' }}>Last updated: June 22, 2026</p>
      </div>

      <div style={{
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: '16px',
        padding: '40px',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        color: 'var(--text-secondary)',
        lineHeight: '1.8'
      }}>
        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>1. Introduction</h2>
          <p>
            Welcome to GustoBites. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website and tell you about your privacy rights.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>2. The Data We Collect</h2>
          <p>
            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>Identity Data:</strong> includes first name, last name, or username.</li>
            <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
            <li><strong>Usage Data:</strong> includes information about how you use our website, recipes, and comments.</li>
            <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type, and version.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>3. How We Use Your Data</h2>
          <p>
            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>To manage your comments, feedback, or interactions.</li>
            <li>To respond to your messages submitted through our Contact form.</li>
            <li>To improve our website, recipes, services, and user experience.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>4. Cookies Policy</h2>
          <p>
            We use cookies to improve your experience on our site. Cookies are small text files stored on your device that help us remember your preferences (like scaling ingredients, or dashboard configurations). You can set your browser to refuse all or some browser cookies, but note that some parts of this website may become inaccessible or not function properly.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>5. Contact Us</h2>
          <p>
            If you have any questions about this privacy policy or our privacy practices, please contact us at <strong>privacy@gustobites.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
