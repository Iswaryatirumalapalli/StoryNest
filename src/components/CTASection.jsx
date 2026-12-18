import React from 'react';
import { Sparkles, BookOpen, ArrowRight } from 'lucide-react';
import FloatingCharacter from './FloatingCharacter';

/**
 * CTASection Component
 * "Ready for your next little adventure?"
 * "Open a book. Meet a friend. Discover a new world."
 * Buttons: "Explore Stories", "Surprise Me ✨"
 * Lighter magical meadow environment with gentle floating particles and friendly characters.
 */
export default function CTASection({ onExploreClick, onSurpriseClick }) {
  return (
    <section className="section-wrapper cta-section" id="cta">
      <div className="container">
        <div className="cta-magic-card glass-panel">
          {/* Ambient Sparkles */}
          <div className="cta-particles">
            <span className="c-sparkle cs-1">✨</span>
            <span className="c-sparkle cs-2">🌟</span>
            <span className="c-sparkle cs-3">⭐</span>
            <span className="c-sparkle cs-4">✨</span>
          </div>

          {/* Left Character Companion */}
          <div className="cta-character-companion left">
            <FloatingCharacter characterId="bunny" size="md" interactive={true} />
          </div>

          {/* Main CTA Content */}
          <div className="cta-center-content">
            <div className="magic-pill sparkle">
              <Sparkles size={16} />
              <span>THE ADVENTURE AWAITS</span>
            </div>

            <h2 className="cta-title">
              Ready for your next <span className="highlight-gradient">little adventure?</span>
            </h2>

            <p className="cta-tagline">
              Open a book. Meet a friend. Discover a new world.
            </p>

            <div className="cta-buttons-row">
              <button
                className="btn-magical-primary"
                onClick={onExploreClick}
                aria-label="Explore Stories"
              >
                <BookOpen size={20} />
                <span>Explore Stories</span>
                <ArrowRight size={18} />
              </button>

              <button
                className="btn-magical-secondary"
                onClick={onSurpriseClick}
                aria-label="Surprise Me"
              >
                <Sparkles size={18} className="gold-sparkle" />
                <span>Surprise Me ✨</span>
              </button>
            </div>
          </div>

          {/* Right Character Companion */}
          <div className="cta-character-companion right">
            <FloatingCharacter characterId="dragon" size="md" interactive={true} />
          </div>
        </div>
      </div>
    </section>
  );
}
