import React, { useState } from 'react';
import StoryBook3D from './StoryBook3D';
import FloatingCharacter from './FloatingCharacter';
import { characters } from '../data/characters';
import { Sparkles, BookOpen, ArrowRight } from 'lucide-react';

/**
 * Hero Component
 * Features layered nature meadow atmosphere (sky, distant hills, rolling meadow),
 * animated floating clouds, gentle drifting butterflies, fireflies,
 * and the center 3D Floating Storybook with dynamic character companions.
 */
export default function Hero({ onExploreClick, onSurpriseClick, onOpenStory, theme = 'light' }) {
  const [selectedCompanionId, setSelectedCompanionId] = useState('fox');

  const activeCompanion = characters.find((c) => c.id === selectedCompanionId) || characters[0];

  return (
    <section className="hero-section" id="hero">
      {/* =========================================================================
          Layered Nature Meadow Background (Sky + Distant Hills + Grass + Atmosphere)
          ========================================================================= */}
      <div className="hero-atmosphere">
        {/* Sky Gradient */}
        <div className="sky-gradient-layer" />

        {/* Soft Drifting Clouds */}
        <div className="clouds-container">
          <div className="cloud cloud-1" />
          <div className="cloud cloud-2" />
          <div className="cloud cloud-3" />
        </div>

        {/* Floating Gentle Butterflies & Leaves */}
        <div className="nature-particles">
          <span className="butterfly b-1">🦋</span>
          <span className="butterfly b-2">🦋</span>
          <span className="leaf l-1">🍃</span>
          <span className="leaf l-2">🌸</span>
          <span className="leaf l-3">🍃</span>
        </div>

        {/* Distant Rolling Hills Layer */}
        <div className="distant-hills-layer">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="hills-svg">
            <path
              d="M0,160 C320,100 420,240 720,180 C1020,120 1140,210 1440,150 L1440,320 L0,320 Z"
              fill="#159BB5"
              fillOpacity="0.18"
            />
            <path
              d="M0,210 C240,170 520,260 840,200 C1160,140 1320,240 1440,190 L1440,320 L0,320 Z"
              fill="#6E9F54"
              fillOpacity="0.32"
            />
          </svg>
        </div>

        {/* Forefront Grassy Meadow with Daisies & Clover */}
        <div className="foreground-meadow-layer">
          <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="meadow-svg">
            <path
              d="M0,90 C360,140 680,60 1020,110 C1240,140 1360,80 1440,100 L1440,220 L0,220 Z"
              fill="#6E9F54"
            />
          </svg>
          {/* Meadow Daisies & Flowers */}
          <div className="meadow-flowers">
            <span className="flower f-1">🌼</span>
            <span className="flower f-2">🌸</span>
            <span className="flower f-3">🍀</span>
            <span className="flower f-4">🌼</span>
            <span className="flower f-5">🌸</span>
            <span className="flower f-6">🍀</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          Hero Content Grid (Text Column + 3D Floating Book Visual)
          ========================================================================= */}
      <div className="container hero-content-grid">
        {/* Left / Top Text Area */}
        <div className="hero-text-col">
          {/* Brand Badge */}
          <div className="brand-badge-wrapper">
            <div className="magic-pill sparkle">
              <Sparkles size={16} className="sparkle-icon" />
              <span>STORYNEST</span>
              <span className="pill-dot">•</span>
              <span className="pill-sub">Magical stories for little imaginations</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="hero-headline">
            Every story opens a <span className="highlight-gradient">new little world.</span>
          </h1>

          {/* Supporting Description */}
          <p className="hero-description">
            Discover short stories, meet wonderful characters, and step into
            adventures made for curious minds. Made with warmth, wonder, and
            soothing bedtime magic.
          </p>

          {/* CTA Buttons (Uiverse Inspired) */}
          <div className="hero-actions">
            <button
              className="btn-magical-primary"
              onClick={onExploreClick}
              aria-label="Explore Stories"
            >
              <BookOpen size={20} />
              <span>Explore Stories</span>
              <ArrowRight size={18} className="btn-arrow" />
            </button>

            <button
              className="btn-magical-secondary"
              onClick={onSurpriseClick}
              aria-label="Surprise Me with a random story"
            >
              <Sparkles size={18} className="gold-sparkle" />
              <span>Surprise Me ✨</span>
            </button>
          </div>

          {/* Character Quick-Selector for Kids */}
          <div className="hero-character-picker">
            <div className="picker-label">
              <span>Choose your reading companion:</span>
            </div>
            <div className="companion-pills">
              {characters.slice(0, 5).map((char) => (
                <button
                  key={char.id}
                  className={`companion-pill-btn ${selectedCompanionId === char.id ? 'active' : ''}`}
                  onClick={() => setSelectedCompanionId(char.id)}
                  title={`${char.name} (${char.species})`}
                >
                  <span className="pill-emoji">{char.emoji}</span>
                  <span className="pill-name">{char.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right / Center 3D Floating Storybook */}
        <div className="hero-book-col">
          <div className="book-3d-stage">
            {/* The WebGL 3D Floating Book */}
            <StoryBook3D onBookClick={() => onOpenStory(activeCompanion.storyId || 1)} theme={theme} />

            {/* Companion Character sitting beside the 3D book */}
            <div className="hero-companion-wrapper">
              <FloatingCharacter
                characterId={selectedCompanionId}
                size="md"
                interactive={true}
                showDialogue={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
