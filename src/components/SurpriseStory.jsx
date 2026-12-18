import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { stories } from '../data/stories';
import FloatingCharacter from './FloatingCharacter';
import { Sparkles, Clock, BookOpen, RotateCcw, X } from 'lucide-react';

/**
 * SurpriseStory Component (Modal / Dialog)
 * Randomly picks a story from local static data with a celebratory confetti burst,
 * presents the chosen story with its character, reading time, and summary,
 * and allows immediate reading or re-spinning.
 */
export default function SurpriseStory({
  isOpen,
  onClose,
  onReadStory,
  initialStoryId = null
}) {
  const [selectedStory, setSelectedStory] = useState(() => {
    if (initialStoryId) {
      return stories.find((s) => s.id === initialStoryId) || stories[0];
    }
    return stories[0];
  });
  const [isSpinning, setIsSpinning] = useState(false);

  // Pick random story
  const rollRandomStory = (excludeId = null) => {
    setIsSpinning(true);
    let pool = stories;
    if (excludeId) {
      pool = stories.filter((s) => s.id !== excludeId);
    }
    const randomIndex = Math.floor(Math.random() * pool.length);
    const chosen = pool[randomIndex];

    // Trigger celebratory confetti burst with nature & gold colors!
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#159BB5', '#6E9F54', '#BFEA8B', '#FFD166', '#F4F0D9']
      });
    } catch {
      // Ignore if canvas not supported
    }

    setTimeout(() => {
      setSelectedStory(chosen);
      setIsSpinning(false);
    }, 280);
  };

  if (!isOpen || !selectedStory) return null;

  return (
    <div className="surprise-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="surprise-modal-card glass-panel animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="surprise-close-btn"
          onClick={onClose}
          aria-label="Close surprise story modal"
        >
          <X size={20} />
        </button>

        {/* Header Ribbon */}
        <div className="surprise-header">
          <div className="magic-pill sparkle">
            <Sparkles size={16} className="gold-sparkle" />
            <span>✨ Your magical story is...</span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="surprise-content-body">
          {/* Character companion area */}
          <div className="surprise-character-area">
            <FloatingCharacter
              characterId={selectedStory.characterId}
              size="md"
              interactive={true}
              showDialogue={true}
            />
          </div>

          {/* Story Details */}
          <div className="surprise-details">
            <div className="surprise-badges-row">
              <span className="category-pill">{selectedStory.category}</span>
              <span className="duration-pill">
                <Clock size={13} /> {selectedStory.duration}
              </span>
              <span className="world-pill">{selectedStory.world}</span>
            </div>

            <h3 className="surprise-title">{selectedStory.title}</h3>
            <p className="surprise-subtitle">{selectedStory.subtitle}</p>
            <p className="surprise-summary">{selectedStory.summary}</p>

            <div className="surprise-moral-box">
              <span className="moral-prefix">🌟 Little Lesson:</span>
              <span className="moral-text">"{selectedStory.moral}"</span>
            </div>
          </div>
        </div>

        {/* Actions Footer */}
        <div className="surprise-modal-footer">
          <button
            className="btn-magical-secondary re-roll-btn"
            onClick={() => rollRandomStory(selectedStory.id)}
            disabled={isSpinning}
          >
            <RotateCcw size={18} className={isSpinning ? 'spin-icon' : ''} />
            <span>Spin Again 🎲</span>
          </button>

          <button
            className="btn-magical-primary read-now-btn"
            onClick={() => {
              onClose();
              onReadStory(selectedStory.id);
            }}
          >
            <BookOpen size={20} />
            <span>Read Story Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
