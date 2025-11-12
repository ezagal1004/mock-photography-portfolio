// app/components/shutter/ShutterCircle.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { LensRing } from "./LensRing";
import { ShutterExpandedContent, ShutterExpandedContentRef } from "./ShutterExpandedContent";
import "./Shutter.css";
import Image from "next/image";
import { photoGallery } from "./photoData";

const FLAPS = 6;

export const ShutterCircle: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasBeenOpened, setHasBeenOpened] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const circleRef = useRef<HTMLDivElement>(null);
  const shutterRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const expandedContentRef = useRef<ShutterExpandedContentRef>(null);
  const isAnimatingRef = useRef(false);
  const [imageMode, setImageMode] = useState<'contain' | 'cover'>('contain');


  // Initialize image as hidden on load
  // Initialize image as hidden on load
  useEffect(() => {
    if (imageContainerRef.current) {
      gsap.set(imageContainerRef.current, {
        width: '100%',
        height: '100%',
        scale: 1,
        opacity: 0,
        x: '-50%',
        y: '-50%',
      });
    }
  }, []);

  const isInsideCircle = (e: React.MouseEvent) => {
    if (!circleRef.current) return false;

    const rect = circleRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const radius = rect.width / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    return distance <= radius;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isExpanded) return;
    const inside = isInsideCircle(e);

    if (inside !== isHovered) {
      setIsHovered(inside);

      if (inside && !hasBeenOpened) {
        setHasBeenOpened(true);
      }

      if (imageContainerRef.current && !isAnimatingRef.current) {
        gsap.to(imageContainerRef.current, {
          width: inside ? '45vh' : '100%',  // Portrait width when hovered
          height: inside ? '60vh' : '100%', // Portrait height when hovered
          scale: 1,  // No scale needed anymore
          opacity: inside ? 1 : 0,
          x: '-50%',
          y: '-50%',
          duration: 0.8,
          ease: "power2.inOut",
          onStart: () => {
            if (inside) {
              setImageMode('cover'); // Switch to cover on hover
            }
          },
          onComplete: () => {
            if (!inside) {
              setImageMode('contain'); // Switch back to contain when leaving
            }
          }
        });
      }
    }
  };

  const handleMouseLeave = () => {
    if (isExpanded) return;

    setIsHovered(false);

    if (imageContainerRef.current && !isAnimatingRef.current) {
      gsap.to(imageContainerRef.current, {
        width: '100%',
        height: '100%',
        scale: 1,
        opacity: 0,
        x: '-50%',
        y: '-50%',
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          setImageMode('contain'); // Reset to contain
        }
      });
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isExpanded) return; // Don't handle clicks when already expanded
    if (isInsideCircle(e) && isHovered && !isAnimatingRef.current) {
      expand();
    }
  };

  const expand = () => {
    if (!circleRef.current || isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const bioElement = document.getElementById('photographer-bio');
    const statsElement = document.getElementById('portfolio-stats');
    const lensRing = circleRef.current.querySelector('.lens-ring');
    const navbar = document.querySelector('nav');
    const footer = document.getElementById('photographer-contact');

    if (circleRef.current) {
      gsap.set(circleRef.current, { boxShadow: 'none' });
    }

    const tl = gsap.timeline({
      onStart: () => {
        setIsExpanded(true);
        // Switch to cover mode when expanding
        setImageMode('cover');
      },
      onComplete: () => {
        isAnimatingRef.current = false;
        if (imageContainerRef.current) {
          gsap.set(imageContainerRef.current, {
            width: "45vh",
            height: "60vh",
            scale: 1,
            opacity: 1,
            x: '-50%',
            y: '-50%',
            left: '50%',
            top: '50%',
          });
        }
      }
    });

    tl.to([bioElement, statsElement], {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
    }, 0);

    tl.to(navbar, {
      y: -50,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    }, 0);

    tl.to(footer, {
      y: 50,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    }, 0);

    tl.to([shutterRef.current, lensRing], {
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    }, 0);

    tl.to(circleRef.current, {
      width: "100vw",
      height: "100vh",
      borderRadius: "0px",
      duration: 1.2,
      ease: "power3.inOut",
    }, 0);

    tl.to(imageContainerRef.current, {
      width: "45vh",
      height: "60vh",
      scale: 1,
      opacity: 1,
      x: '-50%',
      y: '-50%',
      left: '50%',
      top: '50%',
      duration: 1.2,
      ease: "power3.inOut",
    }, 0);
  };

  const collapse = async (viewMode?: 'grid' | 'single') => {
    if (!circleRef.current || isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const bioElement = document.getElementById('photographer-bio');
    const statsElement = document.getElementById('portfolio-stats');
    const lensRing = circleRef.current.querySelector('.lens-ring');
    const closeButton = document.getElementById('close-button');
    const gridButton = document.querySelector('[data-grid-button]');
    const navbar = document.querySelector('nav');
    const footer = document.getElementById('photographer-contact');

    // Hide buttons instantly
    if (closeButton) {
      gsap.set(closeButton, { opacity: 0 });
    }
    if (gridButton) {
      gsap.set(gridButton, { opacity: 0 });
    }

    // Only reset to original photo if closing from grid view
    if (viewMode === 'grid') {
      setCurrentPhotoIndex(0); // Reset to original

      // Step 1: Fade out the grid first
      const galleryGrid = document.querySelector('[data-gallery-grid]'); // We'll add this data attribute
      if (galleryGrid) {
        await gsap.to(galleryGrid, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
        });
        gsap.set(galleryGrid, { display: 'none' });
      }

      // Step 2: Show the image at center
      if (imageContainerRef.current) {
        gsap.set(imageContainerRef.current, {
          display: 'block',
          opacity: 0,
          width: '45vh',
          height: '60vh',
          x: '-50%',
          y: '-50%',
          left: '50%',
          top: '50%',
        });

        // Fade in the image
        await gsap.to(imageContainerRef.current, {
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        });
      }
    }

    // Step 1: Fade out metadata (for single view)
    if (expandedContentRef.current) {
      await expandedContentRef.current.fadeOutMetadata();
    }

    // Step 2: Slide image back to center (if coming from single view)
    if (viewMode === 'single' && imageContainerRef.current) {
      await gsap.to(imageContainerRef.current, {
        x: '-50%',
        y: '-50%',
        duration: 0.8,
        ease: "power3.inOut",
      });
    }

    // Step 3: Collapse everything else
    const tl = gsap.timeline({
      onComplete: () => {
        if (circleRef.current) {
          gsap.set(circleRef.current, {
            boxShadow: '0 0 0 8px rgba(255, 255, 255, 0.05), 0 20px 60px rgba(0, 0, 0, 0.8)'
          });
        }
        setIsExpanded(false);
        setImageMode('contain');
        isAnimatingRef.current = false;

        // If still hovered, show the preview again
        if (isHovered && imageContainerRef.current) {
          gsap.to(imageContainerRef.current, {
            scale: 2,
            opacity: 1,
            duration: 0.8,
            ease: "power2.inOut"
          });
        }
      }
    });

    tl.to(circleRef.current, {
      width: "300px",
      height: "300px",
      borderRadius: "50%",
      duration: 1,
      ease: "power3.inOut",
    }, 0);

    tl.to(imageContainerRef.current, {
      width: "300px",
      height: "300px",
      scale: isHovered ? 2 : 1.5,
      opacity: isHovered ? 1 : 0,
      x: '-50%',
      y: '-50%',
      duration: 1,
      ease: "power3.inOut",
    }, 0);

    tl.to([shutterRef.current, lensRing], {
      opacity: 1,
      duration: 0.4,
      ease: "power2.in",
    }, 0.4);

    tl.to([bioElement, statsElement], {
      opacity: 1,
      duration: 0.4,
      ease: "power2.in",
    }, 0.6);

    tl.to(navbar, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.in",
    }, 0.6);

    tl.to(footer, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.in",
    }, 0.6);
  };

  return (
    <div
      ref={circleRef}
      className={`shutter-circle ${isExpanded ? 'expanded' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={isExpanded ? undefined : handleClick}  // Disable when expanded
      style={{
        cursor: isHovered && !isExpanded ? 'pointer' : 'default',
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: isExpanded ? 9999 : 10,
        backgroundImage: isExpanded ? 'none' : 'radial-gradient(circle at center, #2a2a2a 60%, #000)',
        background: isExpanded ? '#000' : undefined,
        pointerEvents: isExpanded ? 'none' : 'auto', // ADD THIS LINE TOO
      }}
    >
      <div
        ref={imageContainerRef}
        className={imageMode === 'cover' ? 'shutter-image-grid-mode' : ''}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: isExpanded ? '45vh' : '100%',
          height: isExpanded ? '60vh' : '100%',
          zIndex: isExpanded ? 8 : 0, // CHANGE THIS - put it below grid when expanded
          borderRadius: isExpanded ? '0px' : '50%',
          overflow: 'hidden',
        }}
      >
        <Image
          src={photoGallery[currentPhotoIndex].imagePath}
          alt="Preview"
          fill
          style={{
            objectFit: imageMode,
          }}
          priority
        />
      </div>

      <LensRing />

      <div
        ref={shutterRef}
        className={`shutter ${isHovered ? "active" : ""} ${hasBeenOpened ? "interacted" : ""}`}
        style={{ ["--flaps" as any]: FLAPS }}
      >
        {Array.from({ length: FLAPS }).map((_, i) => (
          <div key={i} className="flap" style={{ ["--i" as any]: i }} />
        ))}
      </div>

      {isExpanded && (
        <ShutterExpandedContent
          ref={expandedContentRef}
          onClose={collapse}
          imageRef={imageContainerRef}
          onPhotoChange={setCurrentPhotoIndex}
          initialPhotoIndex={currentPhotoIndex}
          onImageModeChange={setImageMode}
        />
      )}
    </div>
  );
};