import React, { useState } from 'react';
import FloatingCharacter from './FloatingCharacter';
import { Clock, Heart, BookOpen, Sparkles } from 'lucide-react';

/**
 * StoryCard Component
 * Designed to look like a miniature physical storybook:
 * - Gilded book spine on the left edge
 * - Hanging silk ribbon bookmark at the top
 * - Character illustration artwork area with subtle floating movement
 * - Category badge and reading duration pill
 * - Uiverse-inspired Read button & Favorite heart button with bounce
 * - 3D hover lift & tilt
 */
export default function StoryCard({
  story,
  isFavorite = false,
  onToggleFavorite,
  onReadStory
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      className={`storybook-card-item ${isHovered ? 'hovered' : ''}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) translateY(${isHovered ? '-10px' : '0px'})`,
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Gilded Silk Ribbon Bookmark */}
      <div className="book-ribbon-bookmark">
        <div className="ribbon-tail" />
      </div>

      {/* Book Spine Edge (left spine simulation) */}
      <div className="storybook-spine">
        <div className="spine-crease" />
        <div className="spine-stitching" />
      </div>

      {/* Main Cover Area */}
      <div className="storybook-cover">
        {/* Cover Header Bar (Category & Favorite) */}
        <div className="cover-header">
          <span className="story-category-badge">
            {story.category}
          </span>

          <button
            className={`btn-favorite-heart ${isFavorite ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite?.(story.id);
            }}
            aria-label={isFavorite ? `Remove ${story.title} from favorites` : `Add ${story.title} to favorites`}
          >
            <Heart
              size={18}
              className={`heart-icon ${isFavorite ? 'filled' : ''}`}
              fill={isFavorite ? '#E07A5F' : 'none'}
            />
          </button>
        </div>

        {/* Character Illustration / Scene Window */}
        <div className="cover-illustration-window" onClick={() => onReadStory?.(story.id)}>
          <div className="window-glow" />
          <div className="character-preview-center">
            <FloatingCharacter
              characterId={story.characterId}
              size="sm"
              interactive={false}
              showDialogue={false}
            />
          </div>
          <div className="reading-time-pill">
            <Clock size={13} />
            <span>{story.duration}</span>
          </div>
        </div>

        {/* Book Details */}
        <div className="cover-details">
          <h4 className="story-card-title" onClick={() => onReadStory?.(story.id)}>
            {story.title}
          </h4>
          <p className="story-card-subtitle">{story.subtitle}</p>
          <p className="story-card-summary">{story.summary}</p>

          {/* Moral & Age Tag */}
          <div className="story-card-tags">
            <span className="story-age-tag">Ages {story.ageRange}</span>
            <span className="story-companion-tag">With {story.character}</span>
          </div>

          {/* Action Row */}
          <div className="card-actions-row">
            <button
              className="btn-read-storybook"
              onClick={() => onReadStory?.(story.id)}
              aria-label={`Read ${story.title}`}
            >
              <BookOpen size={16} />
              <span>Read Story</span>
              <Sparkles size={14} className="sparkle-hint" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
