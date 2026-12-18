import React, { useState, useEffect } from 'react';
import { BookOpen, Heart, Sparkles, Menu, X, Music, Music2, Sun, Moon } from 'lucide-react';

/**
 * Navbar Component
 * Clean modern navigation bar:
 * - Logo with enchanted storybook icon & typography
 * - Links: Home, Stories, Worlds, Feelings, Characters
 * - Right actions: Light/Dark Mode toggle (Day vs Night), Ambient sound toggle 🎵, Favorites ❤️ with counter, Child profile avatar
 * - Glassmorphism: transparent at top, slightly solid on scroll
 * - Fully responsive with animated mobile drawer
 */
export default function Navbar({
  favoritesCount = 0,
  onOpenFavorites,
  onScrollToSection,
  theme = 'light',
  onToggleTheme
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);

  // Scroll listener for sticky solid background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Web Audio Gentle Whimsical Chime generator for interactive delight
  const playMagicalChime = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);

        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.6);
      });
    } catch {
      // Audio not permitted or supported
    }
  };

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <header className={`storynest-navbar ${isScrolled ? 'scrolled-solid' : 'transparent-top'}`}>
      <div className="container navbar-inner">
        {/* Left: Brand Logo */}
        <div
          className="navbar-brand"
          onClick={() => handleNavClick('hero')}
          role="button"
          tabIndex={0}
        >
          <div className="brand-logo-icon">
            <BookOpen size={22} className="logo-book" />
            <Sparkles size={13} className="logo-sparkle" />
          </div>
          <div className="brand-text-block">
            <span className="brand-name">StoryNest</span>
            <span className="brand-dot">•</span>
          </div>
        </div>

        {/* Center / Right Links (Desktop) */}
        <nav className="navbar-links-desktop" aria-label="Main Navigation">
          <button
            className="nav-link-btn"
            onClick={() => handleNavClick('hero')}
          >
            Home
          </button>
          <button
            className="nav-link-btn"
            onClick={() => handleNavClick('worlds')}
          >
            Worlds
          </button>
          <button
            className="nav-link-btn"
            onClick={() => handleNavClick('stories')}
          >
            Stories
          </button>
          <button
            className="nav-link-btn"
            onClick={() => handleNavClick('feelings')}
          >
            Feelings
          </button>
          <button
            className="nav-link-btn"
            onClick={() => handleNavClick('magic-moment')}
          >
            Magic Moment
          </button>
        </nav>

        {/* Right Action Controls */}
        <div className="navbar-actions">
          {/* Light / Dark Mode Toggle (Day Meadow vs Starlit Bedtime) */}
          <button
            className={`btn-theme-toggle ${theme === 'dark' ? 'is-dark' : 'is-light'}`}
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Sunny Meadow (Light Mode)' : 'Switch to Starlit Night (Dark Mode)'}
            aria-label={theme === 'dark' ? 'Switch to Sunny Meadow Light Mode' : 'Switch to Starlit Night Dark Mode'}
          >
            <div className="theme-toggle-track">
              <span className="theme-icon-slot">
                {theme === 'dark' ? (
                  <Moon size={16} className="theme-icon moon-icon" />
                ) : (
                  <Sun size={16} className="theme-icon sun-icon" />
                )}
              </span>
            </div>
            <span className="theme-toggle-text">
              {theme === 'dark' ? 'Night 🌙' : 'Day ☀️'}
            </span>
          </button>

          {/* Whimsical Sound Chime Button */}
          <button
            className="btn-sound-toggle"
            onClick={() => {
              playMagicalChime();
              setIsAudioMuted((prev) => !prev);
            }}
            title="Play magical chime"
            aria-label="Play magical chime"
          >
            {isAudioMuted ? <Music size={18} /> : <Music2 size={18} className="note-pulse" />}
          </button>

          {/* Favorites Heart Button with live counter badge */}
          <button
            className="btn-nav-favorites"
            onClick={onOpenFavorites}
            aria-label={`Open saved favorites. ${favoritesCount} stories saved.`}
          >
            <Heart size={18} className="nav-heart-icon" fill={favoritesCount > 0 ? '#E07A5F' : 'none'} />
            <span className="favorites-text">Favorites</span>
            {favoritesCount > 0 && (
              <span className="favorites-counter-badge">{favoritesCount}</span>
            )}
          </button>

          {/* Kid Profile Avatar */}
          <div className="user-profile-avatar" title="Little Reader's Profile">
            <span className="avatar-emoji">🦊</span>
            <span className="avatar-status-dot" />
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="btn-hamburger"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer glass-panel">
          <nav className="mobile-nav-links">
            {/* Mobile Theme Toggle */}
            <button
              className="mobile-link mobile-theme-link"
              onClick={() => {
                onToggleTheme?.();
              }}
            >
              <span>{theme === 'dark' ? '☀️ Switch to Sunny Meadow (Light)' : '🌙 Switch to Starlit Night (Dark)'}</span>
            </button>

            <button
              className="mobile-link"
              onClick={() => handleNavClick('hero')}
            >
              <span>🏡 Home</span>
            </button>
            <button
              className="mobile-link"
              onClick={() => handleNavClick('worlds')}
            >
              <span>🧭 Story Worlds</span>
            </button>
            <button
              className="mobile-link"
              onClick={() => handleNavClick('stories')}
            >
              <span>📖 Today's Stories</span>
            </button>
            <button
              className="mobile-link"
              onClick={() => handleNavClick('feelings')}
            >
              <span>😊 Pick a Feeling</span>
            </button>
            <button
              className="mobile-link"
              onClick={() => handleNavClick('magic-moment')}
            >
              <span>✨ Magical Story Moment</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
