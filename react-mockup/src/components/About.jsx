import React from 'react';
import { ChefHat, Heart, Award, Sparkles, User } from 'lucide-react';

export default function About() {
  const chefs = [
    { name: 'Chef Isabella', role: 'Head of Culinary', initial: 'I', bio: 'Specialize in Mediterranean cuisine and quick gourmet meals.' },
    { name: 'Nonna Maria', role: 'Classic Pastry Master', initial: 'M', bio: 'Guardian of traditional Italian desserts and breadmaking.' },
    { name: 'Elena Rostova', role: 'Nutritionist & Chef', initial: 'E', bio: 'Creating healthy, nutrient-rich salads and plant-based dishes.' },
    { name: 'Alex Rivers', role: 'Brunch & Comfort Food Specialist', initial: 'A', bio: 'Elevating everyday breakfasts and comforting classics.' }
  ];

  return (
    <div className="container fade-in" style={{ padding: '60px 24px', maxWidth: '900px' }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <ChefHat size={48} style={{ color: 'var(--accent-warm)', marginBottom: '16px' }} />
        <h1 style={{ fontSize: '42px', marginBottom: '12px' }}>About GustoBites</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
          Bringing the joy of home cooking to kitchens around the world, one delicious step at a time.
        </p>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '48px'
      }}>
        {/* Story Section */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: 'var(--shadow-sm)',
          lineHeight: '1.8'
        }}>
          <h2 style={{ fontSize: '24px', color: 'var(--text-primary)', marginBottom: '16px' }}>Our Story</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Started in 2026, GustoBites was born out of a simple, shared passion: the belief that good food brings people together. Our founders, a small group of chefs and home cooks, realized that many recipe sites were overly complicated, filled with unnecessary steps, and difficult to follow.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            We decided to build a platform that focuses on clarity, premium quality, and ease of use. Whether you are learning to poach your first egg, baking a classic tiramisu for a family gathering, or searing a quick Tuscan salmon on a busy weeknight, GustoBites is designed to guide you seamlessly from prep to plate.
          </p>
        </div>

        {/* Values Grid */}
        <div>
          <h2 style={{ fontSize: '24px', textAlignment: 'center', marginBottom: '24px', textAlign: 'center' }}>Our Core Cooking Values</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px'
          }}>
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: 'var(--shadow-sm)',
              textAlign: 'center'
            }}>
              <Award size={32} style={{ color: 'var(--accent-warm)', marginBottom: '12px' }} />
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Meticulous Testing</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Every single recipe is cooked, adjusted, and tested multiple times to guarantee success in your kitchen.</p>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: 'var(--shadow-sm)',
              textAlign: 'center'
            }}>
              <Heart size={32} style={{ color: 'var(--accent-warm)', marginBottom: '12px' }} />
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Kitchen Accessibility</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>We use accessible ingredients and simple-to-follow directions so that cooks of all skill levels feel confident.</p>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: 'var(--shadow-sm)',
              textAlign: 'center'
            }}>
              <Sparkles size={32} style={{ color: 'var(--accent-warm)', marginBottom: '12px' }} />
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Smart Utilities</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Our features, like dynamic portion/serving calculators and recipe check-off checklists, modernize home cooking.</p>
            </div>
          </div>
        </div>

        {/* Meet the Chefs */}
        <div>
          <h2 style={{ fontSize: '24px', marginBottom: '24px', textAlign: 'center' }}>Meet Our Kitchen Advisors</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px'
          }}>
            {chefs.map((chef, idx) => (
              <div key={idx} style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
              }}>
                <div className="author-card-avatar" style={{ marginBottom: '12px' }}>
                  {chef.initial}
                </div>
                <h4 style={{ fontSize: '16px', marginBottom: '2px' }}>{chef.name}</h4>
                <span style={{ color: 'var(--accent-warm)', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '12px' }}>{chef.role}</span>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{chef.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
