import React, { useState } from 'react';
import { worlds } from '../data/worlds';
import { Compass, ArrowRight } from 'lucide-react';

/**
 * AdventureWorlds Component
 * "Where will your story take you?"
 * 4 Interactive Story Worlds with unique atmospheres:
 * - 🌳 Enchanted Forest (floating fireflies)
 * - 🌙 Moonlight Dreams (twinkling stars & silver mist)
 * - 🌊 Under the Sea (floating ocean bubbles)
 * - 🚀 Space Adventure (slowly drifting cosmic stars)
 * Each card features 3D perspective tilt on mouse move and deep environmental styling.
 */
export default function AdventureWorlds({ onSelectWorld }) {
  const [tiltStyles, setTiltStyles] = useState({});

  // 3D Tilt calculation on mouse move
  const handleCardMouseMove = (e, worldId) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // max 10 deg
    const rotateY = ((x - centerX) / centerX) * 10;

    setTiltStyles((prev) => ({
      ...prev,
      [worldId]: {
        transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale3d(1.02, 1.02, 1.02)`,
        transition: 'transform 0.1s ease-out'
      }
    }));
  };

  const handleCardMouseLeave = (worldId) => {
    setTiltStyles((prev) => ({
      ...prev,
      [worldId]: {
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
      }
    }));
  };

  // Render world-specific ambient particles
  const renderWorldParticles = (type) => {
    switch (type) {
      case 'firefly':
        return (
          <div className="world-particles fireflies">
            <span className="p-dot f-1" />
            <span className="p-dot f-2" />
            <span className="p-dot f-3" />
            <span className="p-dot f-4" />
          </div>
        );
      case 'star':
        return (
          <div className="world-particles stars">
            <span className="p-star s-1">✨</span>
            <span className="p-star s-2">⭐</span>
            <span className="p-star s-3">✨</span>
          </div>
        );
      case 'bubble':
        return (
          <div className="world-particles bubbles">
            <span className="p-bubble b-1" />
            <span className="p-bubble b-2" />
            <span className="p-bubble b-3" />
            <span className="p-bubble b-4" />
          </div>
        );
      case 'comet':
        return (
          <div className="world-particles comets">
            <span className="p-comet c-1">☄️</span>
            <span className="p-comet c-2">✨</span>
            <span className="p-comet c-3">🪐</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="section-wrapper worlds-section" id="worlds">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="tag-badge">
            <Compass size={16} />
            <span>CHOOSE YOUR ADVENTURE</span>
          </div>
          <h2>Where will your story take you?</h2>
          <p>
            Step through our enchanted gateways into four wonderland realms.
            Each world brings its own soothing sights, gentle sounds, and friendly guides.
          </p>
        </div>

        {/* 4 World Cards Grid */}
        <div className="worlds-grid">
          {worlds.map((world) => {
            const tiltStyle = tiltStyles[world.id] || {};

            return (
              <div
                key={world.id}
                className={`world-card card-${world.id}`}
                style={{
                  ...tiltStyle,
                  '--world-color': world.primaryColor,
                  '--world-accent': world.secondaryColor
                }}
                onMouseMove={(e) => handleCardMouseMove(e, world.id)}
                onMouseLeave={() => handleCardMouseLeave(world.id)}
                onClick={() => onSelectWorld(world.id)}
                role="button"
                tabIndex={0}
                aria-label={`Explore ${world.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSelectWorld(world.id);
                }}
              >
                {/* Visual Sky & Landscape Header */}
                <div className="world-banner">
                  <div className="world-sky-bg" />
                  {renderWorldParticles(world.particleType)}

                  {/* World Icon & Badge */}
                  <div className="world-icon-badge">
                    <span className="world-emoji">{world.emoji}</span>
                  </div>

                  <span className="world-story-count">
                    {world.storyCount} Stories Inside
                  </span>
                </div>

                {/* World Card Content Body */}
                <div className="world-body">
                  <div className="world-category-tag">
                    {world.badge}
                  </div>
                  <h3 className="world-title">{world.name}</h3>
                  <p className="world-tagline">{world.tagline}</p>
                  <p className="world-desc">{world.description}</p>

                  {/* Character Companion info */}
                  <div className="world-companion-info">
                    <span className="companion-prefix">Guide:</span>
                    <span className="companion-name">✨ {world.character}</span>
                  </div>

                  {/* Action Link */}
                  <div className="world-action-bar">
                    <span className="explore-text">Enter Realm</span>
                    <div className="action-circle">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
