import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * StoryBook3D Component
 * Interactive WebGL 3D Open Storybook with orbiting fireflies,
 * smooth mouse-tracking tilt, floating levitation, and page rustle effects.
 */
export default function StoryBook3D({ onBookClick, theme = 'light' }) {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const mousePos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isDark = theme === 'dark';

    // Dimensions
    const width = container.clientWidth || 580;
    const height = container.clientHeight || 520;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 5.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting (Adaptive for Day Meadow vs Starlit Night)
    const ambientLight = new THREE.AmbientLight(isDark ? 0x82b2c2 : 0xfffaea, isDark ? 1.15 : 1.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(isDark ? 0xcbe4ee : 0xfff5d6, isDark ? 1.5 : 1.8);
    sunLight.position.set(4, 7, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    scene.add(sunLight);

    const tealFillLight = new THREE.PointLight(0x159bb5, isDark ? 1.5 : 1.2, 10);
    tealFillLight.position.set(-4, -1, 3);
    scene.add(tealFillLight);

    const goldenGlowLight = new THREE.PointLight(0xffd166, isDark ? 2.2 : 1.6, 8);
    goldenGlowLight.position.set(0, 0.8, 1.5);
    scene.add(goldenGlowLight);

    // Master Group for Book
    const bookGroup = new THREE.Group();
    scene.add(bookGroup);

    // Materials
    const coverMaterial = new THREE.MeshStandardMaterial({
      color: 0x153b4a, // Deep Teal
      roughness: 0.35,
      metalness: 0.15
    });

    const spineTrimMaterial = new THREE.MeshStandardMaterial({
      color: 0xffd166, // Gilded Gold
      roughness: 0.25,
      metalness: 0.6
    });

    // Create Page Canvas Texture
    const createPageTexture = (side) => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');

      // Parchment background
      ctx.fillStyle = '#F4F0D9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Delicate vintage border
      ctx.strokeStyle = '#D9CFAB';
      ctx.lineWidth = 6;
      ctx.strokeRect(20, 20, 472, 660);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#B3A67A';
      ctx.strokeRect(28, 28, 456, 644);

      // Vignette shadow
      const grad = ctx.createLinearGradient(side === 'left' ? 480 : 0, 0, side === 'left' ? 380 : 100, 0);
      grad.addColorStop(0, 'rgba(30, 40, 45, 0.22)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (side === 'left') {
        // Decorative Header
        ctx.fillStyle = '#153B4A';
        ctx.font = 'bold 34px "Baloo 2", Georgia, serif';
        ctx.fillText('✨ Chapter One', 48, 80);

        // Gold Drop Cap
        ctx.fillStyle = '#159BB5';
        ctx.font = 'bold 74px "Baloo 2", Georgia, serif';
        ctx.fillText('O', 48, 160);

        // Story lines
        ctx.fillStyle = '#3D6677';
        ctx.font = '500 21px "Outfit", sans-serif';
        ctx.fillText('nce upon a golden dawn,', 115, 130);
        ctx.fillText('in a meadow kissed by dew,', 115, 160);
        ctx.fillText('a tiny creature with bright ears', 50, 205);
        ctx.fillText('found an enchanted hidden trail', 50, 240);
        ctx.fillText('where glowing mushrooms hummed.', 50, 275);
        ctx.fillText('Every step brought a spark,', 50, 310);
        ctx.fillText('and every turn, a friendly smile.', 50, 345);

        // Little leaf illustration
        ctx.strokeStyle = '#6E9F54';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(256, 440, 50, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#6E9F54';
        ctx.font = '36px sans-serif';
        ctx.fillText('🦊 🍃 🌸', 190, 452);

        // Page number
        ctx.fillStyle = '#7A8C7B';
        ctx.font = '18px "Outfit", sans-serif';
        ctx.fillText('~ 1 ~', 240, 645);
      } else {
        // Right page: Magical Tree & Sparkles
        ctx.fillStyle = '#159BB5';
        ctx.font = 'bold 28px "Baloo 2", Georgia, serif';
        ctx.fillText('The Whispering Woods', 60, 80);

        // Golden illustration frame
        ctx.fillStyle = '#E8E2C4';
        ctx.fillRect(50, 110, 412, 330);
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 4;
        ctx.strokeRect(50, 110, 412, 330);

        // Illustration graphic inside
        ctx.fillStyle = '#153B4A';
        ctx.font = '56px sans-serif';
        ctx.fillText('🌳 ✨ 🏰', 150, 260);

        ctx.fillStyle = '#6E9F54';
        ctx.font = '600 20px "Outfit", sans-serif';
        ctx.fillText('"Magic is only a turn of a page away."', 75, 340);

        // Right page text
        ctx.fillStyle = '#3D6677';
        ctx.font = '500 20px "Outfit", sans-serif';
        ctx.fillText('Take a deep breath and listen:', 55, 485);
        ctx.fillText('the world is waiting for your story.', 55, 520);
        ctx.fillText('Open your eyes and wander in!', 55, 555);

        // Page number
        ctx.fillStyle = '#7A8C7B';
        ctx.font = '18px "Outfit", sans-serif';
        ctx.fillText('~ 2 ~', 240, 645);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.anisotropy = 4;
      return texture;
    };

    const leftPageTexture = createPageTexture('left');
    const rightPageTexture = createPageTexture('right');

    const leftPageMaterial = new THREE.MeshStandardMaterial({
      map: leftPageTexture,
      roughness: 0.6,
      metalness: 0.05
    });

    const rightPageMaterial = new THREE.MeshStandardMaterial({
      map: rightPageTexture,
      roughness: 0.6,
      metalness: 0.05
    });

    const edgeParchmentMaterial = new THREE.MeshStandardMaterial({
      color: 0xede4c8,
      roughness: 0.8
    });

    // 1. Book Covers (Hardcover Wings)
    const coverGeo = new THREE.BoxGeometry(1.65, 0.07, 2.3);

    // Left Cover
    const leftCover = new THREE.Mesh(coverGeo, coverMaterial);
    leftCover.position.set(-0.84, -0.06, 0);
    leftCover.rotation.z = 0.16; // slightly tilted open
    leftCover.castShadow = true;
    leftCover.receiveShadow = true;
    bookGroup.add(leftCover);

    // Right Cover
    const rightCover = new THREE.Mesh(coverGeo, coverMaterial);
    rightCover.position.set(0.84, -0.06, 0);
    rightCover.rotation.z = -0.16;
    rightCover.castShadow = true;
    rightCover.receiveShadow = true;
    bookGroup.add(rightCover);

    // Spine
    const spineGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.34, 16);
    const spine = new THREE.Mesh(spineGeo, coverMaterial);
    spine.rotation.x = Math.PI / 2;
    spine.position.set(0, -0.14, 0);
    bookGroup.add(spine);

    // Golden Spine Ribs
    for (let i = -0.9; i <= 0.9; i += 0.45) {
      const ringGeo = new THREE.TorusGeometry(0.13, 0.02, 8, 16);
      const ring = new THREE.Mesh(ringGeo, spineTrimMaterial);
      ring.position.set(0, -0.14, i);
      bookGroup.add(ring);
    }

    // 2. Multi-Layered Curved Pages
    const pageCurveGeo = (side, pageIndex = 0) => {
      const width = 1.55;
      const height = 2.22;
      const segmentsW = 20;
      const geo = new THREE.PlaneGeometry(width, height, segmentsW, 1);

      // Curve vertices to mimic natural open book droop
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        // Normalize 0 to 1 from spine outward
        const norm = (x + width / 2) / width;
        let lift = 0;
        if (side === 'left') {
          lift = Math.sin((1 - norm) * Math.PI) * 0.14 + (pageIndex * 0.012);
        } else {
          lift = Math.sin(norm * Math.PI) * 0.14 + (pageIndex * 0.012);
        }
        pos.setZ(i, pos.getZ(i) + lift);
      }
      geo.computeVertexNormals();
      return geo;
    };

    // Main Open Left Page
    const leftPageMesh = new THREE.Mesh(pageCurveGeo('left', 0), leftPageMaterial);
    leftPageMesh.position.set(-0.8, 0.05, 0);
    leftPageMesh.rotation.x = -Math.PI / 2;
    leftPageMesh.rotation.y = 0.14;
    leftPageMesh.receiveShadow = true;
    bookGroup.add(leftPageMesh);

    // Main Open Right Page
    const rightPageMesh = new THREE.Mesh(pageCurveGeo('right', 0), rightPageMaterial);
    rightPageMesh.position.set(0.8, 0.05, 0);
    rightPageMesh.rotation.x = -Math.PI / 2;
    rightPageMesh.rotation.y = -0.14;
    rightPageMesh.receiveShadow = true;
    bookGroup.add(rightPageMesh);

    // Subtle Under-Pages (Stack thickness)
    for (let p = 1; p <= 3; p++) {
      const underLeft = new THREE.Mesh(pageCurveGeo('left', -p), edgeParchmentMaterial);
      underLeft.position.set(-0.8, 0.05 - p * 0.02, 0);
      underLeft.rotation.x = -Math.PI / 2;
      underLeft.rotation.y = 0.14 + p * 0.015;
      bookGroup.add(underLeft);

      const underRight = new THREE.Mesh(pageCurveGeo('right', -p), edgeParchmentMaterial);
      underRight.position.set(0.8, 0.05 - p * 0.02, 0);
      underRight.rotation.x = -Math.PI / 2;
      underRight.rotation.y = -0.14 - p * 0.015;
      bookGroup.add(underRight);
    }

    // Golden Ribbon Bookmark
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.1, -1.0),
      new THREE.Vector3(0.08, 0.16, -0.4),
      new THREE.Vector3(0.25, 0.08, 0.5),
      new THREE.Vector3(0.38, -0.1, 1.25),
      new THREE.Vector3(0.42, -0.25, 1.5)
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 32, 0.04, 8, false);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      roughness: 0.3,
      metalness: 0.7
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    bookGroup.add(ribbonMesh);

    // 3. Orbiting Fireflies / Star Particles
    const fireflyCount = 45;
    const fireflyPositions = new Float32Array(fireflyCount * 3);
    const fireflySpeeds = [];

    for (let i = 0; i < fireflyCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const radius = 1.3 + Math.random() * 2.2;
      const y = -0.6 + Math.random() * 2.4;
      fireflyPositions[i * 3] = Math.cos(theta) * radius;
      fireflyPositions[i * 3 + 1] = y;
      fireflyPositions[i * 3 + 2] = Math.sin(theta) * radius;

      fireflySpeeds.push({
        angle: theta,
        radius: radius,
        speed: (0.3 + Math.random() * 0.7) * 0.015,
        yBase: y,
        yDelta: 0.3 + Math.random() * 0.4,
        yFreq: 0.5 + Math.random() * 1.5
      });
    }

    const fireflyGeo = new THREE.BufferGeometry();
    fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));

    // Particle Canvas Texture for soft round glow
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 64;
    pCanvas.height = 64;
    const pCtx = pCanvas.getContext('2d');
    const radGrad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    radGrad.addColorStop(0, 'rgba(255, 243, 176, 1)');
    radGrad.addColorStop(0.35, 'rgba(191, 234, 139, 0.8)');
    radGrad.addColorStop(0.7, 'rgba(21, 155, 181, 0.3)');
    radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    pCtx.fillStyle = radGrad;
    pCtx.fillRect(0, 0, 64, 64);
    const pTexture = new THREE.CanvasTexture(pCanvas);

    const fireflyMat = new THREE.PointsMaterial({
      size: 0.18,
      map: pTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const fireflyPoints = new THREE.Points(fireflyGeo, fireflyMat);
    scene.add(fireflyPoints);

    // 4. Soft Elliptical Meadow Shadow Plane
    const shadowGeo = new THREE.PlaneGeometry(3.6, 2.2);
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 256;
    sCanvas.height = 256;
    const sCtx = sCanvas.getContext('2d');
    const sGrad = sCtx.createRadialGradient(128, 128, 0, 128, 128, 120);
    sGrad.addColorStop(0, 'rgba(21, 59, 74, 0.38)');
    sGrad.addColorStop(0.6, 'rgba(21, 59, 74, 0.14)');
    sGrad.addColorStop(1, 'rgba(21, 59, 74, 0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const sTexture = new THREE.CanvasTexture(sCanvas);

    const shadowMat = new THREE.MeshBasicMaterial({
      map: sTexture,
      transparent: true,
      depthWrite: false
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.45, 0);
    scene.add(shadowMesh);

    // Initial position & tilt
    bookGroup.position.set(0, 0.2, 0);
    bookGroup.rotation.x = 0.42; // tilted towards viewer
    bookGroup.rotation.y = -0.05;

    // Mouse Move Interaction
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mousePos.current.targetX = x * 0.35;
      mousePos.current.targetY = y * 0.25;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      // Smooth mouse lerp
      mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
      mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

      // Floating Levitation (Harmonic oscillation)
      const hoverLift = isHovered ? 0.15 : 0;
      const floatY = Math.sin(elapsed * 1.5) * 0.12 + hoverLift;
      bookGroup.position.y = 0.2 + floatY;

      // Subtle natural breathing rotation + mouse reaction
      bookGroup.rotation.x = 0.42 - mousePos.current.y + Math.sin(elapsed * 1.2) * 0.02;
      bookGroup.rotation.y = -0.05 + mousePos.current.x + Math.cos(elapsed * 0.9) * 0.03;
      bookGroup.rotation.z = Math.sin(elapsed * 0.8) * 0.02;

      // Soft shadow expands/shrinks with levitation
      const shadowScale = 1 - (floatY * 0.35);
      shadowMesh.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = (isDark ? 0.85 : 0.7) - (floatY * 0.2);

      // Page Flutter on hover
      const pageFlutter = Math.sin(elapsed * 4) * (isHovered ? 0.04 : 0.01);
      leftPageMesh.rotation.y = 0.14 + pageFlutter;
      rightPageMesh.rotation.y = -0.14 - pageFlutter;

      // Orbit Fireflies
      const posAttr = fireflyGeo.attributes.position;
      for (let i = 0; i < fireflyCount; i++) {
        const f = fireflySpeeds[i];
        f.angle += f.speed;
        const currentY = f.yBase + Math.sin(elapsed * f.yFreq + i) * f.yDelta;
        posAttr.setXYZ(
          i,
          Math.cos(f.angle) * f.radius,
          currentY + floatY * 0.5,
          Math.sin(f.angle) * f.radius
        );
      }
      posAttr.needsUpdate = true;

      // Light flicker
      goldenGlowLight.intensity = (isDark ? 2.2 : 1.6) + Math.sin(elapsed * 3) * 0.35;

      renderer.render(scene, camera);
    };

    animate();

    // Window Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);

      renderer.dispose();
      leftPageTexture.dispose();
      rightPageTexture.dispose();
      pTexture.dispose();
      sTexture.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isHovered, theme]);

  return (
    <div
      ref={containerRef}
      className="story-book-3d-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mousePos.current.targetX = 0;
        mousePos.current.targetY = 0;
      }}
      onClick={onBookClick}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D Storybook. Click to open a magical story."
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onBookClick?.();
        }
      }}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '440px',
        position: 'relative',
        cursor: 'pointer',
        touchAction: 'none'
      }}
    >
      {/* Micro-hint badge floating on hover */}
      <div className={`book-hover-badge ${isHovered ? 'visible' : ''}`}>
        <span>✨ Click to open a story</span>
      </div>
    </div>
  );
}
