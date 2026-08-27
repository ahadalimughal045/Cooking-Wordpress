import React from 'react';
import { Scale } from 'lucide-react';

export default function TermsConditions() {
  return (
    <div className="container fade-in" style={{ padding: '60px 24px', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Scale size={48} style={{ color: 'var(--accent-warm)', marginBottom: '16px' }} />
        <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>Terms & Conditions</h1>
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
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>1. Agreement to Terms</h2>
          <p>
            By accessing or using GustoBites, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree with any part of these terms, you must not access or use the website.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>2. Intellectual Property Rights</h2>
          <p>
            Unless otherwise stated, GustoBites owns the intellectual property rights for all material on GustoBites (including recipe content, photography, and site design). All intellectual property rights are reserved. You may access this from GustoBites for your own personal use subjected to restrictions set in these terms.
          </p>
          <p style={{ marginTop: '8px' }}>
            You must not republish, sell, rent, sub-license, duplicate, or copy material from GustoBites for commercial use without express written consent.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>3. User Comments & Submissions</h2>
          <p>
            Parts of this website offer an opportunity for users to post opinions, recipe experiences, and information. GustoBites does not filter, edit, publish or review comments prior to their presence on the website. Comments do not reflect the views and opinions of GustoBites, its agents, or affiliates.
          </p>
          <p style={{ marginTop: '8px' }}>
            GustoBites reserves the right to monitor all comments and to remove any comments which can be considered inappropriate, offensive, or causes a breach of these Terms and Conditions.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>4. Disclaimer of Recipe Accuracy</h2>
          <p>
            The recipes and cooking advice on GustoBites are provided for informational purposes only. We do not guarantee that the results of recipes will meet expectations, or that food products are safe for all individuals. Use your own judgment regarding ingredient safety, food preparation, and food temperature.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '12px' }}>5. Limitation of Liability</h2>
          <p>
            In no event shall GustoBites, nor any of its contributors, be liable for anything arising out of or in any way connected with your use of this website or implementation of these cooking recipes.
          </p>
        </section>
      </div>
    </div>
  );
}
