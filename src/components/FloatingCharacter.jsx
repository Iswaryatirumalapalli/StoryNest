import React, { useState, useEffect, useRef } from 'react';
import { characters, getCharacterById } from '../data/characters';

/**
 * FloatingCharacter Component
 * Renders cute interactive characters with calm, gentle animations:
 * - Breathing & gentle floating
 * - Natural eye blinking
 * - Mouse cursor tracking for pupils / head tilt
 * - Interactive waving / dialogue bubble on tap
 */
export default function FloatingCharacter({
  characterId = 'fox',
  size = 'md', // 'sm' | 'md' | 'lg'
  showDialogue = false,
  interactive = true,
  className = ''
}) {
  const character = getCharacterById(characterId) || characters[0];
  const [isWaving, setIsWaving] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(showDialogue);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Mouse look-at tracking (very subtle)
  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

      // Clamp movement within small radius for natural cuteness
      const maxDist = 3.5;
      setEyeOffset({
        x: Math.max(-maxDist, Math.min(maxDist, deltaX * maxDist)),
        y: Math.max(-maxDist, Math.min(maxDist, deltaY * maxDist))
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);

  const handleInteraction = () => {
    if (!interactive) return;
    setIsWaving(true);
    setBubbleOpen((prev) => !prev);
    setTimeout(() => setIsWaving(false), 1200);
  };

  // Size mapping
  const sizeMap = {
    sm: { width: 80, height: 80, fontSize: '2.5rem' },
    md: { width: 140, height: 140, fontSize: '4.2rem' },
    lg: { width: 220, height: 220, fontSize: '6.5rem' }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  // Custom SVG Character Artwork for Fox, Bunny, Bear, Dragon, Owl, etc.
  const renderCharacterArtwork = () => {
    switch (character.id) {
      case 'fox':
        return (
          <svg viewBox="0 0 120 120" className="character-svg">
            <g className="character-body">
              {/* Fox Ears */}
              <polygon points="28,45 15,10 48,25" fill="#E07A5F" />
              <polygon points="26,38 20,18 42,28" fill="#F4F0D9" />
              <polygon points="92,45 105,10 72,25" fill="#E07A5F" />
              <polygon points="94,38 100,18 78,28" fill="#F4F0D9" />

              {/* Bushy Tail */}
              <path
                d="M80,85 C110,85 115,55 95,50 C80,45 75,70 80,85 Z"
                fill="#E07A5F"
                className="tail-wiggle"
              />
              <path d="M102,52 C108,60 102,72 90,75 C95,65 98,58 102,52 Z" fill="#FFFFFF" />

              {/* Head & Cheeks */}
              <ellipse cx="60" cy="58" rx="38" ry="32" fill="#E07A5F" />
              {/* White muzzle cheeks */}
              <path d="M26,62 Q60,78 94,62 Q90,92 60,92 Q30,92 26,62 Z" fill="#F4F0D9" />

              {/* Rosy Cheeks */}
              <circle cx="38" cy="65" r="5" fill="#F9A08B" opacity="0.6" />
              <circle cx="82" cy="65" r="5" fill="#F9A08B" opacity="0.6" />

              {/* Eyes with look-at and blink */}
              <g className="character-eyes">
                <circle cx={48 + eyeOffset.x} cy={52 + eyeOffset.y} r="4.2" fill="#153B4A" />
                <circle cx={46.5 + eyeOffset.x} cy={50.5 + eyeOffset.y} r="1.4" fill="#FFFFFF" />
                <circle cx={72 + eyeOffset.x} cy={52 + eyeOffset.y} r="4.2" fill="#153B4A" />
                <circle cx={70.5 + eyeOffset.x} cy={50.5 + eyeOffset.y} r="1.4" fill="#FFFFFF" />
              </g>

              {/* Cute black nose & smile */}
              <polygon points="60,68 55,62 65,62" fill="#153B4A" />
              <path d="M56,71 Q60,75 64,71" stroke="#153B4A" strokeWidth="2" fill="none" strokeLinecap="round" />

              {/* Waving Paw */}
              <ellipse
                cx={isWaving ? "32" : "36"}
                cy={isWaving ? "78" : "88"}
                rx="8"
                ry="7"
                fill="#F4F0D9"
                className={isWaving ? 'wave-paw' : ''}
              />
              <ellipse cx="84" cy="88" rx="8" ry="7" fill="#F4F0D9" />
            </g>
          </svg>
        );

      case 'bunny':
        return (
          <svg viewBox="0 0 120 120" className="character-svg">
            <g className="character-body">
              {/* Bunny Long Ears */}
              <ellipse cx="44" cy="24" rx="10" ry="24" fill="#FFFFFF" transform="rotate(-8 44 24)" />
              <ellipse cx="44" cy="24" rx="5" ry="17" fill="#FFCCD5" transform="rotate(-8 44 24)" />
              <ellipse cx="76" cy="24" rx="10" ry="24" fill="#FFFFFF" transform="rotate(8 76 24)" />
              <ellipse cx="76" cy="24" rx="5" ry="17" fill="#FFCCD5" transform="rotate(8 76 24)" />

              {/* Round Fluffy Head */}
              <ellipse cx="60" cy="64" rx="36" ry="32" fill="#FFFFFF" />
              <circle cx="36" cy="72" r="5.5" fill="#FFB3C1" opacity="0.65" />
              <circle cx="84" cy="72" r="5.5" fill="#FFB3C1" opacity="0.65" />

              {/* Eyes */}
              <g className="character-eyes">
                <circle cx={46 + eyeOffset.x} cy={58 + eyeOffset.y} r="4" fill="#153B4A" />
                <circle cx={44.5 + eyeOffset.x} cy={56.5 + eyeOffset.y} r="1.3" fill="#FFFFFF" />
                <circle cx={74 + eyeOffset.x} cy={58 + eyeOffset.y} r="4" fill="#153B4A" />
                <circle cx={72.5 + eyeOffset.x} cy={56.5 + eyeOffset.y} r="1.3" fill="#FFFFFF" />
              </g>

              {/* Little pink nose & whiskers */}
              <ellipse cx="60" cy="67" rx="3.5" ry="2.5" fill="#FF85A1" />
              <path d="M57,70 Q60,73 63,70" stroke="#153B4A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <line x1="26" y1="66" x2="38" y2="67" stroke="#CCD8DD" strokeWidth="1.5" />
              <line x1="26" y1="71" x2="38" y2="70" stroke="#CCD8DD" strokeWidth="1.5" />
              <line x1="94" y1="66" x2="82" y2="67" stroke="#CCD8DD" strokeWidth="1.5" />
              <line x1="94" y1="71" x2="82" y2="70" stroke="#CCD8DD" strokeWidth="1.5" />

              {/* Cozy front paws */}
              <ellipse cx="48" cy="92" rx="7" ry="6" fill="#F4F0D9" />
              <ellipse cx="72" cy="92" rx="7" ry="6" fill="#F4F0D9" className={isWaving ? 'wave-paw' : ''} />
            </g>
          </svg>
        );

      case 'bear':
        return (
          <svg viewBox="0 0 120 120" className="character-svg">
            <g className="character-body">
              {/* Round Bear Ears */}
              <circle cx="34" cy="38" r="14" fill="#8C6544" />
              <circle cx="34" cy="38" r="7" fill="#E8C39E" />
              <circle cx="86" cy="38" r="14" fill="#8C6544" />
              <circle cx="86" cy="38" r="7" fill="#E8C39E" />

              {/* Head */}
              <ellipse cx="60" cy="64" rx="38" ry="34" fill="#A47551" />

              {/* Warm Muzzle */}
              <ellipse cx="60" cy="74" rx="20" ry="16" fill="#F4F0D9" />
              <ellipse cx="60" cy="69" rx="6" ry="4.5" fill="#153B4A" />
              <path d="M56,76 Q60,80 64,76" stroke="#153B4A" strokeWidth="2.2" fill="none" strokeLinecap="round" />

              {/* Cheeks */}
              <circle cx="38" cy="70" r="5" fill="#E07A5F" opacity="0.45" />
              <circle cx="82" cy="70" r="5" fill="#E07A5F" opacity="0.45" />

              {/* Eyes */}
              <g className="character-eyes">
                <circle cx={46 + eyeOffset.x} cy={56 + eyeOffset.y} r="4" fill="#153B4A" />
                <circle cx={44.8 + eyeOffset.x} cy={54.8 + eyeOffset.y} r="1.3" fill="#FFFFFF" />
                <circle cx={74 + eyeOffset.x} cy={56 + eyeOffset.y} r="4" fill="#153B4A" />
                <circle cx={72.8 + eyeOffset.x} cy={54.8 + eyeOffset.y} r="1.3" fill="#FFFFFF" />
              </g>

              {/* Knit Scarf */}
              <path d="M30,88 Q60,100 90,88 Q60,94 30,88" stroke="#6E9F54" strokeWidth="8" fill="none" strokeLinecap="round" />
            </g>
          </svg>
        );

      case 'dragon':
        return (
          <svg viewBox="0 0 120 120" className="character-svg">
            <g className="character-body">
              {/* Little Wings */}
              <path d="M22,50 Q6,30 30,22 Q34,40 38,55 Z" fill="#BFEA8B" opacity="0.9" />
              <path d="M98,50 Q114,30 90,22 Q86,40 82,55 Z" fill="#BFEA8B" opacity="0.9" />

              {/* Dragon Head */}
              <ellipse cx="60" cy="62" rx="36" ry="32" fill="#159BB5" />

              {/* Golden Horns */}
              <polygon points="40,36 32,18 48,30" fill="#FFD166" />
              <polygon points="80,36 88,18 72,30" fill="#FFD166" />

              {/* Eyes */}
              <g className="character-eyes">
                <ellipse cx={46 + eyeOffset.x} cy={58 + eyeOffset.y} rx="4.8" ry="5.5" fill="#FFD166" />
                <circle cx={46 + eyeOffset.x} cy={58 + eyeOffset.y} r="2.5" fill="#153B4A" />
                <ellipse cx={74 + eyeOffset.x} cy={58 + eyeOffset.y} rx="4.8" ry="5.5" fill="#FFD166" />
                <circle cx={74 + eyeOffset.x} cy={58 + eyeOffset.y} r="2.5" fill="#153B4A" />
              </g>

              {/* Cheeks */}
              <circle cx="36" cy="70" r="5" fill="#FFD166" opacity="0.5" />
              <circle cx="84" cy="70" r="5" fill="#FFD166" opacity="0.5" />

              {/* Snout with tiny spark */}
              <ellipse cx="60" cy="74" rx="14" ry="10" fill="#A9DCE5" />
              <circle cx="56" cy="72" r="2" fill="#153B4A" />
              <circle cx="64" cy="72" r="2" fill="#153B4A" />
              <path d="M57,77 Q60,80 63,77" stroke="#153B4A" strokeWidth="1.8" fill="none" strokeLinecap="round" />

              {/* Tiny Spark Puff */}
              <g className="spark-puff">
                <polygon points="68,64 71,60 74,64 78,65 74,67 72,71 69,67 65,65" fill="#FFD166" />
              </g>
            </g>
          </svg>
        );

      case 'owl':
        return (
          <svg viewBox="0 0 120 120" className="character-svg">
            <g className="character-body">
              {/* Feather Tuft Ears */}
              <polygon points="36,36 28,16 46,28" fill="#153B4A" />
              <polygon points="84,36 92,16 74,28" fill="#153B4A" />

              {/* Head Body */}
              <ellipse cx="60" cy="62" rx="36" ry="35" fill="#2C5261" />

              {/* Owl Spectacles */}
              <circle cx="45" cy="56" r="14" fill="#F4F0D9" stroke="#FFD166" strokeWidth="3" />
              <circle cx="75" cy="56" r="14" fill="#F4F0D9" stroke="#FFD166" strokeWidth="3" />
              <line x1="59" y1="56" x2="61" y2="56" stroke="#FFD166" strokeWidth="3" />

              {/* Eyes inside glasses */}
              <g className="character-eyes">
                <circle cx={45 + eyeOffset.x} cy={56 + eyeOffset.y} r="5" fill="#153B4A" />
                <circle cx={43.5 + eyeOffset.x} cy={54.5 + eyeOffset.y} r="1.6" fill="#FFFFFF" />
                <circle cx={75 + eyeOffset.x} cy={56 + eyeOffset.y} r="5" fill="#153B4A" />
                <circle cx={73.5 + eyeOffset.x} cy={54.5 + eyeOffset.y} r="1.6" fill="#FFFFFF" />
              </g>

              {/* Golden Beak */}
              <polygon points="60,72 55,64 65,64" fill="#FFD166" />

              {/* Chest Feathers */}
              <path d="M48,82 Q60,86 72,82" stroke="#A9DCE5" strokeWidth="2" fill="none" />
              <path d="M52,88 Q60,92 68,88" stroke="#A9DCE5" strokeWidth="2" fill="none" />
            </g>
          </svg>
        );

      default:
        // Render Emoji with animated glow aura
        return (
          <div className="character-emoji-display" style={{ fontSize: currentSize.fontSize }}>
            <span role="img" aria-label={character.name}>{character.emoji}</span>
          </div>
        );
    }
  };

  return (
    <div
      ref={containerRef}
      className={`floating-character-container ${className} size-${size} ${isWaving ? 'waving' : ''}`}
      style={{
        width: currentSize.width,
        height: currentSize.height,
        position: 'relative'
      }}
      onClick={handleInteraction}
      title={`${character.name} (${character.species}) - Click to interact!`}
    >
      {/* Speech Bubble / Dialogue on Click */}
      {bubbleOpen && (
        <div className="character-speech-bubble" onClick={(e) => e.stopPropagation()}>
          <div className="bubble-content">
            <span className="bubble-speaker">✨ {character.name}:</span>
            <p className="bubble-text">"{character.dialogue}"</p>
          </div>
          <button
            className="bubble-close-btn"
            onClick={() => setBubbleOpen(false)}
            aria-label="Close speech bubble"
          >
            ×
          </button>
        </div>
      )}

      {/* Floating Aura Shadow */}
      <div
        className="character-glow-halo"
        style={{
          background: `radial-gradient(circle, ${character.primaryColor}33 0%, transparent 70%)`
        }}
      />

      {/* Character Artwork */}
      <div className="character-anim-wrapper">
        {renderCharacterArtwork()}
      </div>

      {/* Name / Species Label on medium/large */}
      {size !== 'sm' && (
        <div className="character-nametag">
          <span className="nametag-name">{character.name}</span>
          <span className="nametag-species">{character.species}</span>
        </div>
      )}
    </div>
  );
}
