import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { getStoryById } from '../data/stories';
import FloatingCharacter from './FloatingCharacter';
import {
  X,
  Volume2,
  VolumeX,
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

/**
 * StoryReaderModal Component
 * Immersive Interactive Storybook Reader & Audio Narration:
 * - Multi-page turning with progress indicator
 * - Kid-friendly audio narrator using window.speechSynthesis
 * - Animated audio visualizer waveform
 * - Adjustable text size (A- / A+)
 * - Character companion offering encouragement
 * - Celebratory completion burst on finishing the story
 */
export default function StoryReaderModal({
  storyId,
  isOpen,
  onClose,
  isFavorite = false,
  onToggleFavorite
}) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [fontSizeLevel, setFontSizeLevel] = useState('normal'); // 'normal' | 'large' | 'xlarge'
  const [isFinished, setIsFinished] = useState(false);

  const story = getStoryById(storyId);
  const totalPages = story?.pages?.length || 1;
  const currentPage = story?.pages?.[currentPageIndex] || {
    pageNumber: 1,
    title: story?.title,
    text: story?.summary,
    quote: story?.moral
  };

  // Stop speech audio callback
  const stopAudio = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  }, []);

  // Reset page when story changes
  useEffect(() => {
    if (isOpen) {
      setCurrentPageIndex(0);
      setIsFinished(false);
    }
    stopAudio();
  }, [isOpen, storyId, stopAudio]);

  const toggleAudio = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech audio is not supported in this browser.');
      return;
    }

    if (isPlayingAudio) {
      stopAudio();
    } else {
      const textToRead = `${currentPage.title}. ${currentPage.text}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.rate = 0.88; // Slightly gentle, soothing kid-friendly pace
      utterance.pitch = 1.05; // Friendly, warm pitch

      utterance.onend = () => {
        setIsPlayingAudio(false);
      };

      utterance.onerror = () => {
        setIsPlayingAudio(false);
      };

      window.speechSynthesis.speak(utterance);
      setIsPlayingAudio(true);
    }
  };

  const handleNextPage = () => {
    stopAudio();
    if (currentPageIndex < totalPages - 1) {
      setCurrentPageIndex((prev) => prev + 1);
    } else {
      // Completed story!
      setIsFinished(true);
      try {
        confetti({
          particleCount: 60,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#159BB5', '#6E9F54', '#BFEA8B', '#FFD166']
        });
      } catch {}
    }
  };

  const handlePrevPage = () => {
    stopAudio();
    if (currentPageIndex > 0) {
      setCurrentPageIndex((prev) => prev - 1);
      setIsFinished(false);
    }
  };

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNextPage();
      if (e.key === 'ArrowLeft') handlePrevPage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentPageIndex, totalPages]);

  if (!isOpen || !story) return null;

  return (
    <div className="story-reader-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="story-reader-container glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          '--story-theme': story.themeColor || '#159BB5'
        }}
      >
        {/* Top Utility Navigation Bar */}
        <header className="reader-top-bar">
          <div className="reader-title-group">
            <span className="reader-badge">{story.category}</span>
            <h2 className="reader-story-title">{story.title}</h2>
          </div>

          <div className="reader-controls-group">
            {/* Font Size Toggle */}
            <div className="font-size-toggle">
              <button
                className={`btn-font-size ${fontSizeLevel === 'normal' ? 'active' : ''}`}
                onClick={() => setFontSizeLevel('normal')}
                title="Standard font size"
              >
                A
              </button>
              <button
                className={`btn-font-size ${fontSizeLevel === 'large' ? 'active' : ''}`}
                onClick={() => setFontSizeLevel('large')}
                title="Larger font size"
              >
                A+
              </button>
            </div>

            {/* Read Aloud / Listen Toggle */}
            <button
              className={`btn-audio-narrator ${isPlayingAudio ? 'playing' : ''}`}
              onClick={toggleAudio}
              aria-label={isPlayingAudio ? 'Stop reading audio' : 'Listen to story'}
            >
              {isPlayingAudio ? <VolumeX size={18} /> : <Volume2 size={18} />}
              <span>{isPlayingAudio ? 'Stop' : 'Listen 🎧'}</span>
              {isPlayingAudio && (
                <div className="audio-wave-bars">
                  <span className="bar b1" />
                  <span className="bar b2" />
                  <span className="bar b3" />
                </div>
              )}
            </button>

            {/* Favorite Heart */}
            <button
              className={`btn-reader-fav ${isFavorite ? 'active' : ''}`}
              onClick={() => onToggleFavorite(story.id)}
              aria-label="Add to favorites"
            >
              <Heart
                size={20}
                className={isFavorite ? 'filled' : ''}
                fill={isFavorite ? '#E07A5F' : 'none'}
              />
            </button>

            {/* Close Modal */}
            <button
              className="btn-reader-close"
              onClick={onClose}
              aria-label="Close story reader"
            >
              <X size={22} />
            </button>
          </div>
        </header>

        {/* Reader Book Content Area */}
        <div className="reader-book-body">
          {!isFinished ? (
            <div className="reader-pages-spread">
              {/* Left Column: Character Companion & Visual Plate */}
              <div className="reader-companion-col">
                <div className="companion-plate-card">
                  <FloatingCharacter
                    characterId={story.characterId}
                    size="lg"
                    interactive={true}
                    showDialogue={true}
                  />
                  <div className="plate-caption">
                    <span className="caption-star">🌟</span>
                    <span>Companion: {story.character}</span>
                  </div>
                </div>

                {/* Moral or Quote pill */}
                {currentPage.quote && (
                  <div className="reader-quote-pill">
                    <Sparkles size={16} className="quote-star" />
                    <p>"{currentPage.quote}"</p>
                  </div>
                )}
              </div>

              {/* Right Column: Story Page Text */}
              <div className="reader-text-col">
                <div className="page-header-mark">
                  <span className="chapter-step">Part {currentPageIndex + 1} of {totalPages}</span>
                  <span className="time-tag">~ {story.duration}</span>
                </div>

                <h3 className="page-chapter-title">{currentPage.title}</h3>

                <div className={`page-body-paragraphs font-${fontSizeLevel}`}>
                  <p>{currentPage.text}</p>
                  {currentPage.highlightText && (
                    <div className="page-highlight-box">
                      <span className="highlight-feather">🪶</span>
                      <p>{currentPage.highlightText}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Celebration Completion Screen */
            <div className="reader-finished-celebration">
              <span className="celebrate-emoji">🎉 ✨ 📖</span>
              <h3>The End of the Adventure!</h3>
              <p className="congrats-text">
                Wonderful job reading <strong>"{story.title}"</strong>!
              </p>
              <div className="moral-recap-box">
                <span className="recap-title">🌟 Little Lesson to Remember:</span>
                <p className="recap-moral">"{story.moral}"</p>
              </div>

              <div className="celebration-actions">
                <button
                  className="btn-magical-secondary"
                  onClick={() => {
                    setCurrentPageIndex(0);
                    setIsFinished(false);
                  }}
                >
                  <ArrowLeft size={18} />
                  <span>Read Again</span>
                </button>
                <button className="btn-magical-primary" onClick={onClose}>
                  <CheckCircle2 size={18} />
                  <span>Choose Another Story</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Pagination Bar */}
        <footer className="reader-footer-bar">
          <button
            className="btn-page-nav prev"
            onClick={handlePrevPage}
            disabled={currentPageIndex === 0}
            aria-label="Previous Page"
          >
            <ArrowLeft size={18} />
            <span>Previous Page</span>
          </button>

          {/* Page Indicators */}
          <div className="reader-progress-dots">
            {story.pages.map((_, idx) => (
              <span
                key={idx}
                className={`reader-dot ${currentPageIndex === idx ? 'current' : ''} ${currentPageIndex > idx ? 'read' : ''}`}
              />
            ))}
            <span className="progress-fraction-label">
              Page {currentPageIndex + 1} / {totalPages}
            </span>
          </div>

          <button
            className="btn-page-nav next"
            onClick={handleNextPage}
            aria-label={currentPageIndex === totalPages - 1 ? 'Finish Story' : 'Next Page'}
          >
            <span>{currentPageIndex === totalPages - 1 ? 'Finish Story ✨' : 'Next Page'}</span>
            <ArrowRight size={18} />
          </button>
        </footer>
      </div>
    </div>
  );
}
