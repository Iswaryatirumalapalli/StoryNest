import React from 'react';
import { getStoryById } from '../data/stories';
import { X, Heart, BookOpen, Trash2, Sparkles } from 'lucide-react';

/**
 * FavoritesDrawer Component
 * Slide-out drawer or modal showing the child's saved favorite stories,
 * with quick "Read Now" or "Remove" actions.
 */
export default function FavoritesDrawer({
  isOpen,
  onClose,
  favorites = [],
  onRemoveFavorite,
  onReadStory
}) {
  if (!isOpen) return null;

  const favoriteStories = favorites.map((id) => getStoryById(id)).filter(Boolean);

  return (
    <div className="favorites-drawer-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="favorites-drawer-panel glass-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div className="drawer-title-group">
            <Heart size={20} className="heart-title-icon" fill="#E07A5F" />
            <h3>Your Favorite Stories</h3>
            <span className="drawer-count-badge">{favoriteStories.length}</span>
          </div>

          <button className="drawer-close-btn" onClick={onClose} aria-label="Close favorites drawer">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-content-list">
          {favoriteStories.length === 0 ? (
            <div className="empty-favorites-view">
              <span className="empty-icon">📖 ❤️</span>
              <h4>No favorites saved yet!</h4>
              <p>
                Tap the heart on any storybook card to save it here for bedtime or quick reading.
              </p>
            </div>
          ) : (
            <div className="fav-cards-column">
              {favoriteStories.map((story) => (
                <div key={story.id} className="fav-item-card">
                  <div className="fav-item-emoji">
                    <span>{story.characterEmoji || '✨'}</span>
                  </div>

                  <div className="fav-item-details">
                    <span className="fav-item-category">{story.category}</span>
                    <h5 className="fav-item-title">{story.title}</h5>
                    <span className="fav-item-duration">~ {story.duration}</span>
                  </div>

                  <div className="fav-item-actions">
                    <button
                      className="btn-fav-read"
                      onClick={() => {
                        onClose();
                        onReadStory(story.id);
                      }}
                      title="Read this story"
                    >
                      <BookOpen size={16} />
                    </button>

                    <button
                      className="btn-fav-delete"
                      onClick={() => onRemoveFavorite(story.id)}
                      title="Remove from favorites"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="drawer-footer">
          <p className="drawer-note">
            <Sparkles size={14} /> Saved locally on your device for cozy bedtime reading.
          </p>
        </div>
      </div>
    </div>
  );
}
