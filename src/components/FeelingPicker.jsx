import React, { useState } from 'react';
import { feelings } from '../data/feelings';
import { getStoryById } from '../data/stories';
import StoryCard from './StoryCard';
import { Smile, Sparkles } from 'lucide-react';

/**
 * FeelingPicker Component
 * "How are you feeling today?"
 * Interactive React State:
 * Options: 😊 Happy, 🌙 Sleepy, 🧭 Curious, 😂 Funny, 💖 Kind
 * Dynamically highlights selection with playful bounce, shows personalized quote,
 * and updates the recommended story collection using local static data.
 */
export default function FeelingPicker({
  favorites = [],
  onToggleFavorite,
  onReadStory
}) {
  const [selectedFeelingId, setSelectedFeelingId] = useState('happy');

  const activeFeeling = feelings.find((f) => f.id === selectedFeelingId) || feelings[0];

  // Retrieve stories recommended for this mood
  const recommendedStories = activeFeeling.recommendedStories.map((id) => getStoryById(id));

  return (
    <section className="section-wrapper feelings-section" id="feelings">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="tag-badge">
            <Smile size={16} />
            <span>PERSONALIZED STORIES</span>
          </div>
          <h2>How are you feeling today?</h2>
          <p>
            Every feeling is welcome in our nest. Pick how your heart feels right now,
            and we'll magically pick the stories that fit your mood best!
          </p>
        </div>

        {/* Emotion Buttons (Uiverse-inspired Interactive Pills) */}
        <div className="feelings-selector-bar">
          {feelings.map((feeling) => {
            const isSelected = selectedFeelingId === feeling.id;

            return (
              <button
                key={feeling.id}
                className={`feeling-choice-btn ${isSelected ? 'selected' : ''}`}
                style={{
                  '--accent-color': feeling.color,
                  '--light-accent': feeling.lightColor
                }}
                onClick={() => setSelectedFeelingId(feeling.id)}
                aria-pressed={isSelected}
              >
                <span className="feeling-emoji-icon">{feeling.emoji}</span>
                <span className="feeling-name">{feeling.label}</span>
                {isSelected && <span className="feeling-active-glow" />}
              </button>
            );
          })}
        </div>

        {/* Dynamic Feeling Summary Banner */}
        <div
          className="feeling-banner-card glass-panel"
          style={{
            borderColor: `${activeFeeling.color}44`
          }}
        >
          <div className="banner-left">
            <span className="banner-big-emoji">{activeFeeling.emoji}</span>
            <div className="banner-text">
              <h3 className="banner-title">
                Feeling <span style={{ color: activeFeeling.color }}>{activeFeeling.label}</span> Today!
              </h3>
              <p className="banner-quote">"{activeFeeling.quote}"</p>
              <p className="banner-tagline">{activeFeeling.tagline}</p>
            </div>
          </div>

          <div className="banner-badge-corner">
            <span className="matching-tag">
              <Sparkles size={14} /> Recommended for You
            </span>
          </div>
        </div>

        {/* Recommended Stories Grid */}
        <div className="storybook-cards-grid feelings-result-grid">
          {recommendedStories.map((story) => (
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
