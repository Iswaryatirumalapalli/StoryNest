import React, { useState, useEffect, useRef } from 'react';
import FloatingCharacter from './FloatingCharacter';
import { Sparkles, Bookmark, ArrowLeft, ArrowRight, Wand2, BookOpen } from 'lucide-react';

/**
 * MagicStorySection Component
 * "Every page holds a little magic."
 * Visually impressive large open storybook showcase that activates upon scroll:
 * - Pages gently unfold with 3D book perspective
 * - Story text appears with staggered letter/line reveal
 * - Character illustration companion appears with soft glow
 * - Surrounding magical particles float into view
 * - Interactive page-turn control to preview story moments
 */
export default function MagicStorySection({ onOpenStoryReader }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStoryPage, setActiveStoryPage] = useState(0);

  // Intersection Observer for scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const samplePages = [
    {
      chapter: 'Prologue',
      title: 'The Whisper of the Green Willow',
      dropCap: 'I',
      text: 'n the heart of the whispering glade, where the sunbeams poured like melted honey through emerald boughs, Barnaby the fox paused. The moss under his paws was cool and damp, and in the quiet of the morning, the breeze carried a tune that sounded like tiny silver bells.',
      quote: '"Listen closely, for the woods remember every secret told in kindness."',
      characterId: 'fox',
      companionName: 'Barnaby',
      location: 'The Mossy Glade',
      pageNumber: '1 • 2'
    },
    {
      chapter: 'The Starlight Path',
      title: 'Pip and the Whispering Wind',
      dropCap: 'U',
      text: 'p above the treetops, the crescent moon swung gently like a cradle made of polished pearl. Pip the bunny adjusted her knitted cape and stepped onto the misty cloud bridge. Every soft hop left a faint circle of stardust that twinkled before fading like morning dew.',
      quote: '"Sleep is just a quiet boat taking you toward tomorrow\'s sunrise."',
      characterId: 'bunny',
      companionName: 'Pip',
      location: 'The Moon Glade',
      pageNumber: '3 • 4'
    },
    {
      chapter: 'The Hidden Haven',
      title: 'Bobo and the Dancing Butterflies',
      dropCap: 'B',
      text: 'obo opened his giant fuzzy paws, revealing a single ripe woodland strawberry. A swarm of golden-winged meadow butterflies landed gently on his claws, their wings whispering soft fluttering rhythms. The gentle giant bear chuckled with a rumble so warm it made the nearby buttercups bloom.',
      quote: '"Gentleness is the greatest strength in the whole wide forest."',
      characterId: 'bear',
      companionName: 'Bobo',
      location: 'Briar Hollow',
      pageNumber: '5 • 6'
    }
  ];

  const currentPage = samplePages[activeStoryPage];

  return (
    <section
      ref={sectionRef}
      className={`section-wrapper magic-moment-section ${isVisible ? 'scrolled-in' : ''}`}
      id="magic-moment"
    >
      {/* Magical Ambient Particles */}
      <div className="magic-ambient-glow">
        <span className="glow-orb orb-1" />
        <span className="glow-orb orb-2" />
        <span className="glow-orb orb-3" />
      </div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="tag-badge">
            <Wand2 size={16} />
            <span>MAGICAL STORY MOMENT</span>
          </div>
          <h2>Every page holds a little magic.</h2>
          <p>
            Watch words blossom into illustrations, whispers turn into lullabies,
            and small steps transform into grand, unforgettable journeys.
          </p>
        </div>

        {/* Large Open Storybook Display (Perspective 3D Container) */}
        <div className="grand-open-book-stage">
          {/* Hanging bookmark ribbon */}
          <div className="grand-bookmark-ribbon">
            <div className="ribbon-crease" />
          </div>

          <div className={`grand-storybook ${isVisible ? 'opened' : 'closed'}`}>
            {/* Left Page */}
            <div className="grand-page page-left">
              <div className="page-texture" />
              <div className="page-inner-content">
                <div className="page-header-row">
                  <span className="chapter-label">✨ {currentPage.chapter}</span>
                  <Bookmark size={16} className="bookmark-icon" />
                </div>

                <h3 className="story-passage-title">{currentPage.title}</h3>

                <div className="passage-body">
                  <span className="illuminated-dropcap">{currentPage.dropCap}</span>
                  <p className="passage-text">{currentPage.text}</p>
                </div>

                <div className="passage-footer">
                  <span className="page-num-mark">{currentPage.pageNumber}</span>
                </div>
              </div>
            </div>

            {/* Book Spine Center Gutter */}
            <div className="grand-spine-gutter">
              <div className="gutter-shadow" />
            </div>

            {/* Right Page */}
            <div className="grand-page page-right">
              <div className="page-texture" />
              <div className="page-inner-content">
                {/* Character Illustration Window */}
                <div className="magic-character-showcase">
                  <div className="showcase-glow-aura" />
                  <FloatingCharacter
                    characterId={currentPage.characterId}
                    size="md"
                    interactive={true}
                    showDialogue={true}
                  />
                  <div className="companion-caption">
                    <span className="caption-badge">Featured Companion</span>
                    <span className="caption-name">{currentPage.companionName}</span>
                  </div>
                </div>

                {/* Golden Inset Quote */}
                <blockquote className="page-storybook-quote">
                  <Sparkles size={16} className="quote-sparkle" />
                  <p>{currentPage.quote}</p>
                </blockquote>

                <div className="page-footer-row">
                  <span className="location-tag">📍 {currentPage.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Book Controls & Turn Page */}
          <div className="grand-book-controls">
            <button
              className="page-turn-btn"
              onClick={() => setActiveStoryPage((prev) => (prev > 0 ? prev - 1 : samplePages.length - 1))}
              aria-label="Previous Page"
            >
              <ArrowLeft size={18} />
              <span>Previous Page</span>
            </button>

            <div className="page-indicator-dots">
              {samplePages.map((_, idx) => (
                <button
                  key={idx}
                  className={`dot-btn ${activeStoryPage === idx ? 'active' : ''}`}
                  onClick={() => setActiveStoryPage(idx)}
                  aria-label={`Go to page ${idx + 1}`}
                />
              ))}
            </div>

            <button
              className="page-turn-btn"
              onClick={() => setActiveStoryPage((prev) => (prev < samplePages.length - 1 ? prev + 1 : 0))}
              aria-label="Next Page"
            >
              <span>Next Page</span>
              <ArrowRight size={18} />
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button
              className="btn-magical-primary"
              onClick={() => onOpenStoryReader?.(activeStoryPage + 1)}
              style={{ padding: '0.75rem 1.8rem', fontSize: '1.05rem' }}
            >
              <BookOpen size={18} />
              <span>Read Full Adventure In The Story Reader</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
