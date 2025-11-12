// app/components/shutter/ShutterExpandedContent.tsx
"use client";
import { useRef, useEffect, useState, useImperativeHandle, forwardRef } from "react";
import { gsap } from "gsap";
import { PhotoMetadata } from "./PhotoMetadata";
import { photoGallery } from "./photoData";
import { GridSystem, GridColumn } from "../layout/GridSystem";
import Image from "next/image";
import {
    morphToGridAnimation,
    morphFromGridToSingleAnimation,
    returnToGridAnimation,
    fadeInMetadataAnimation,
    fadeOutMetadataAnimation,
    showButtonAnimation,
    hideButtonAnimation,
} from "./ShutterExpandedAnimations";
import { view } from "motion/react-client";

interface ShutterExpandedContentProps {
    onClose: (viewMode?: 'grid' | 'single') => void; // Update this
    imageRef: React.RefObject<HTMLDivElement | null>;
    onPhotoChange: (index: number) => void;
    initialPhotoIndex: number;
    onImageModeChange: (mode: 'contain' | 'cover') => void;
}

export interface ShutterExpandedContentRef {
    fadeOutMetadata: () => Promise<void>;
}

export const ShutterExpandedContent = forwardRef<ShutterExpandedContentRef, ShutterExpandedContentProps>(({
    onClose,
    imageRef,
    onPhotoChange,
    initialPhotoIndex,
    onImageModeChange,
}, ref) => {
    const [currentPhoto, setCurrentPhoto] = useState(initialPhotoIndex);
    const [showMetadata, setShowMetadata] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'single'>('single');
    const [isInitialAnimating, setIsInitialAnimating] = useState(true);
    const hasTransitionedToGrid = useRef(false); // Track if we've done initial transition
    const metadataRef = useRef<HTMLDivElement>(null);
    const galleryGridRef = useRef<HTMLDivElement>(null);
    const gridButtonRef = useRef<HTMLButtonElement>(null);
    const gridItemRefs = useRef<(HTMLDivElement | null)[]>([]);

    const currentPhotoData = photoGallery[currentPhoto];

    // Expose fadeOutMetadata method to parent
    useImperativeHandle(ref, () => ({
        fadeOutMetadata: () => {
            return new Promise((resolve) => {
                if (metadataRef.current) {
                    fadeOutMetadataAnimation(metadataRef.current).then(() => {
                        setShowMetadata(false);
                        resolve();
                    });
                } else {
                    resolve();
                }
            });
        }
    }));

    // Initial animation: stay for 2 seconds, then fade to grid
    useEffect(() => {
        // Only run this once on initial mount
        if (hasTransitionedToGrid.current) return;

        const timer = setTimeout(() => {
            if (imageRef.current && galleryGridRef.current) {
                const targetGridItem = gridItemRefs.current[initialPhotoIndex];

                if (targetGridItem) {
                    hasTransitionedToGrid.current = true; // Mark as transitioned
                    morphToGridAnimation({
                        imageRef: imageRef.current,
                        targetGridItem,
                        initialPhotoIndex,
                        galleryGridRef: galleryGridRef.current,
                        onImageModeChange,
                        onComplete: () => {
                            setViewMode('grid');
                            setIsInitialAnimating(false);
                        }
                    });
                }

                // Start with grid button hidden
                if (gridButtonRef.current) {
                    gsap.set(gridButtonRef.current, { opacity: 0 });
                }
            }
        }, 100);

        return () => clearTimeout(timer);
    }, []); // Empty dependency array - only run once

    const handleImageClick = (index: number) => {
        // Prevent clicks during initial animation
        if (isInitialAnimating) return;
        
        if (viewMode === 'grid') {
            setCurrentPhoto(index);
            onPhotoChange(index);
            setViewMode('single');

            const clickedGridItem = gridItemRefs.current[index];

            if (clickedGridItem && imageRef.current && galleryGridRef.current) {
                morphFromGridToSingleAnimation({
                    imageRef: imageRef.current,
                    clickedGridItem,
                    galleryGridRef: galleryGridRef.current,
                    onComplete: () => {
                        // Show metadata after animation completes
                        setTimeout(() => {
                            setShowMetadata(true);
                            if (metadataRef.current) {
                                fadeInMetadataAnimation(metadataRef.current);
                            }
                        }, 100);

                        // Show grid button
                        if (gridButtonRef.current) {
                            showButtonAnimation(gridButtonRef.current, 0.2);
                        }
                    }
                });
            }
        }
    };

    const handleGridButtonClick = () => {
        if (viewMode === 'single') {
            setViewMode('grid');

            // Hide grid button
            if (gridButtonRef.current) {
                hideButtonAnimation(gridButtonRef.current);
            }

            // Hide metadata
            if (metadataRef.current) {
                fadeOutMetadataAnimation(metadataRef.current).then(() => {
                    setShowMetadata(false);
                });
            }

            // Wait for metadata to hide, then morph to grid
            setTimeout(() => {
                if (imageRef.current && galleryGridRef.current) {
                    const targetGridItem = gridItemRefs.current[currentPhoto];

                    if (targetGridItem) {
                        returnToGridAnimation({
                            imageRef: imageRef.current,
                            targetGridItem,
                            currentPhoto,
                            galleryGridRef: galleryGridRef.current,
                            onComplete: () => {
                                // Animation complete
                            }
                        });
                    }
                }
            }, 400);
        }
    };

    return (
        <>
            {/* Gallery Grid */}
            <div
                ref={galleryGridRef}
                data-gallery-grid
                style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: 'none',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gridTemplateRows: 'repeat(3, minmax(0, 1.4fr))',
                    gap: '32px',
                    width: '85vw',
                    height: '90vh',
                    zIndex: 9,
                    pointerEvents: 'auto',
                }}
            >
                {photoGallery.map((photo, index) => (
                    <div
                        key={photo.id}
                        ref={(el) => {
                            gridItemRefs.current[index] = el;
                        }}
                        onClick={() => handleImageClick(index)}
                        style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            cursor: 'pointer',
                            overflow: 'hidden',
                            transition: 'transform 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.02)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                        }}
                    >
                        <Image
                            src={photo.imagePath}
                            alt={photo.title}
                            fill
                            style={{
                                objectFit: 'cover',
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Grid System for single image view */}
            <GridSystem show={false}>
                <GridColumn span={3} start={10}>
                    <div
                        ref={metadataRef}
                        style={{
                            opacity: 0,
                            pointerEvents: 'auto',
                            position: 'absolute',
                            bottom: '10vh',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-end',
                        }}
                    >
                        {showMetadata && (
                            <PhotoMetadata
                                photoNumber={currentPhoto + 1}
                                title={currentPhotoData.title}
                                location={currentPhotoData.location}
                                camera={currentPhotoData.camera}
                                film={currentPhotoData.film}
                                aperture={currentPhotoData.aperture}
                                shutterSpeed={currentPhotoData.shutterSpeed}
                                date={currentPhotoData.date}
                            />
                        )}
                    </div>
                </GridColumn>
            </GridSystem>

            {/* Grid button - top left */}
            <button
                ref={gridButtonRef}
                data-grid-button
                onClick={handleGridButtonClick}
                style={{
                    position: "fixed",
                    top: "40px",
                    left: "80px",
                    color: "white",
                    background: "rgba(0, 0, 0, 0.8)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    padding: "12px 32px",
                    cursor: "pointer",
                    fontSize: "12px",
                    letterSpacing: "0.2em",
                    zIndex: 10001,
                    opacity: 0,
                    transition: "border-color 0.3s ease, color 0.3s ease",
                    pointerEvents: "auto",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#F5A623";
                    e.currentTarget.style.color = "#F5A623";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)";
                    e.currentTarget.style.color = "white";
                }}
            >
                GRID
            </button>

            {/* Close button - circular with X in top right */}
<button
    id="close-button"
    onClick={(e) => {
        e.stopPropagation();
        onClose(viewMode);
    }}
    style={{
        position: "fixed",
        top: "40px",
        right: "40px",
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        color: "white",
        background: "rgba(0, 0, 0, 0.8)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.3)",
        cursor: "pointer",
        fontSize: "20px",
        fontWeight: "300",
        zIndex: 10001,
        opacity: 0,
        transition: "border-color 0.3s ease, background 0.3s ease",
        pointerEvents: "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
    }}
    onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#F5A623";
        e.currentTarget.style.background = "rgba(245, 166, 35, 0.1)";
    }}
    onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)";
        e.currentTarget.style.background = "rgba(0, 0, 0, 0.8)";
    }}
    aria-label="Close"
>
    ✕
</button>
        </>
    );
});

ShutterExpandedContent.displayName = "ShutterExpandedContent";