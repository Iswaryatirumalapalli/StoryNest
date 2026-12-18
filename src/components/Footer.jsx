import React from 'react';
import { BookOpen, Sparkles, Heart } from 'lucide-react';

/**
 * Footer Component
 * Premium Nature Storybook Footer:
 * - Brand logo & tagline
 * - Navigation links: Stories, Worlds, Feelings, Characters, Favorites
 * - "Made with imagination ✨"
 */
export default function Footer({ onScrollToSection, onOpenFavorites }) {
  return (
    <footer className="storynest-footer">
      <div className="container footer-content-wrapper">
        {/* Brand Column */}
        <div className="footer-brand-col">
          <div className="footer-logo" onClick={() => onScrollToSection('hero')} role="button" tabIndex={0}>
            <div className="footer-logo-badge">
              <BookOpen size={20} />
              <Sparkles size={12} className="logo-sparkle" />
            </div>
            <span className="footer-title">StoryNest</span>
          </div>

          <p className="footer-tagline">
            Little stories. Big imaginations.
          </p>
          <p className="footer-subtext">
            A peaceful digital sanctuary of illustrated children's tales designed to spark
            wonder, empathy, and serene bedtime dreams.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="footer-nav-col">
          <h4 className="footer-heading">Explore</h4>
          <ul className="footer-links-list">
            <li>
              <button onClick={() => onScrollToSection('hero')}>Home Sanctuary</button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('worlds')}>Story Worlds</button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('stories')}>Today's Adventures</button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('feelings')}>Mood Recommendations</button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('magic-moment')}>Magic Moments</button>
            </li>
          </ul>
        </div>

        {/* Worlds Column */}
        <div className="footer-nav-col">
          <h4 className="footer-heading">Magical Worlds</h4>
          <ul className="footer-links-list">
            <li><span>🌳 Enchanted Forest</span></li>
            <li><span>🌙 Moonlight Dreams</span></li>
            <li><span>🌊 Under the Sea</span></li>
            <li><span>🚀 Space Adventure</span></li>
          </ul>
        </div>

        {/* Favorites & Care Column */}
        <div className="footer-nav-col">
          <h4 className="footer-heading">Little Readers</h4>
          <ul className="footer-links-list">
            <li>
              <button onClick={onOpenFavorites}>
                <Heart size={14} fill="#E07A5F" /> My Saved Favorites
              </button>
            </li>
            <li><span>🛡️ 100% Kid Safe & Ad-Free</span></li>
            <li><span>🌿 Frontend-Only Static Safe</span></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container footer-bottom-bar">
        <p className="footer-copy">
          © 2026 StoryNest. Made with imagination ✨
        </p>
        <p className="footer-promise">
          Cultivating wonder, one little page at a time.
        </p>
      </div>
    </footer>
  );
}
