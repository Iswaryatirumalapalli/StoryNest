import React, { useState } from 'react';
import StoryCard from './StoryCard';
import { stories } from '../data/stories';
import { Sparkles } from 'lucide-react';

/**
 * FeaturedStories Component
 * "Today's Little Adventures ✨"
 * Displays the 4 primary featured miniature storybooks,
 * with category filtering and smooth card entrance.
 */
export default function FeaturedStories({
  favorites = [],
  onToggleFavorite,
  onReadStory
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Adventures ✨' },
    { id: 'Animal Adventure', label: 'Animal Tales 🦊' },
    { id: 'Bedtime', label: 'Bedtime & Slumber 🌙' },
    { id: 'Friendship', label: 'Warm Friendship 💖' },
    { id: 'Fantasy', label: 'Little Magic 🐉' }
  ];

  const filteredStories = stories.filter((story) => {
    if (activeFilter === 'all') return true;
    return story.category === activeFilter;
  });

  return (
    <section className="section-wrapper featured-section" id="stories">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="tag-badge">
            <Sparkles size={16} />
            <span>FEATURED TALES</span>
          </div>
          <h2>Today's Little Adventures ✨</h2>
          <p>
            Handcrafted miniature storybooks designed for cozy moments, gentle giggles,
            and sweetest bedtime dreams. Tap any book cover to start reading!
          </p>

          {/* Category Chips (Uiverse inspired) */}
          <div className="category-filters-row">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-chip-btn ${activeFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Stories Grid */}
        <div className="storybook-cards-grid">
          {filteredStories.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              isFavorite={favorites.includes(story.id)}
              onToggleFavorite={onToggleFavorite}
              onReadStory={onReadStory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
