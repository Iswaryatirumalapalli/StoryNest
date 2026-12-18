import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AdventureWorlds from '../components/AdventureWorlds';
import FeaturedStories from '../components/FeaturedStories';
import FeelingPicker from '../components/FeelingPicker';
import MagicStorySection from '../components/MagicStorySection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import SurpriseStory from '../components/SurpriseStory';
import StoryReaderModal from '../components/StoryReaderModal';
import FavoritesDrawer from '../components/FavoritesDrawer';

/**
 * Home Page Component
 * Main page assembling all StoryNest modules, managing state for:
 * - Favorites collection
 * - Interactive Story Reader modal
 * - Surprise Me randomizer modal
 * - Favorites drawer
 */
export default function Home() {
  // Favorites stored in state with initial sample favorite
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('storynest_favorites');
      return saved ? JSON.parse(saved) : [1, 2];
    } catch {
      return [1, 2];
    }
  });

  // Light / Dark Theme State (Day Meadow vs Starlit Night)
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('storynest_theme');
      if (savedTheme) return savedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [surpriseModalOpen, setSurpriseModalOpen] = useState(false);
  const [activeReaderStoryId, setActiveReaderStoryId] = useState(null);
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);

  // Sync theme with HTML document attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('storynest_theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Sync favorites with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('storynest_favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  // Toggle favorite helper
  const handleToggleFavorite = (storyId) => {
    setFavorites((prev) => {
      if (prev.includes(storyId)) {
        return prev.filter((id) => id !== storyId);
      } else {
        return [...prev, storyId];
      }
    });
  };

  // Scroll smoothly to any section
  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // When a world is selected from "Choose Your Adventure"
  const handleSelectWorld = (_worldId) => {
    handleScrollToSection('stories');
  };

  // Reader actions
  const handleOpenReader = (storyId) => {
    setActiveReaderStoryId(storyId);
  };

  const handleCloseReader = () => {
    setActiveReaderStoryId(null);
  };

  return (
    <div className="storynest-app-container">
      {/* Top Glass Navbar */}
      <Navbar
        favoritesCount={favorites.length}
        onOpenFavorites={() => setFavoritesDrawerOpen(true)}
        onScrollToSection={handleScrollToSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        {/* 1. Hero with 3D Floating Book & Nature Atmosphere */}
        <Hero
          onExploreClick={() => handleScrollToSection('stories')}
          onSurpriseClick={() => setSurpriseModalOpen(true)}
          onOpenStory={handleOpenReader}
          theme={theme}
        />

        {/* 2. Choose Your Adventure: 4 Story Worlds */}
        <AdventureWorlds onSelectWorld={handleSelectWorld} />

        {/* 3. Featured Stories: Miniature Book Cards */}
        <FeaturedStories
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onReadStory={handleOpenReader}
        />

        {/* 4. Pick a Feeling: Interactive Mood Recommendations */}
        <FeelingPicker
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onReadStory={handleOpenReader}
        />

        {/* 5. Magical Story Moment: 3D Open Book Scroll Reveal */}
        <MagicStorySection onOpenStoryReader={handleOpenReader} />

        {/* 6. Call to Action Section */}
        <CTASection
          onExploreClick={() => handleScrollToSection('stories')}
          onSurpriseClick={() => setSurpriseModalOpen(true)}
        />
      </main>

      {/* 7. Footer */}
      <Footer
        onScrollToSection={handleScrollToSection}
        onOpenFavorites={() => setFavoritesDrawerOpen(true)}
      />

      {/* Surprise Me Animated Modal */}
      <SurpriseStory
        isOpen={surpriseModalOpen}
        onClose={() => setSurpriseModalOpen(false)}
        onReadStory={handleOpenReader}
      />

      {/* Interactive Story Reader & Audio Narrator Modal */}
      <StoryReaderModal
        storyId={activeReaderStoryId}
        isOpen={activeReaderStoryId !== null}
        onClose={handleCloseReader}
        isFavorite={activeReaderStoryId ? favorites.includes(activeReaderStoryId) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Favorites Slide-Out Drawer */}
      <FavoritesDrawer
        isOpen={favoritesDrawerOpen}
        onClose={() => setFavoritesDrawerOpen(false)}
        favorites={favorites}
        onRemoveFavorite={handleToggleFavorite}
        onReadStory={handleOpenReader}
      />
    </div>
  );
}
