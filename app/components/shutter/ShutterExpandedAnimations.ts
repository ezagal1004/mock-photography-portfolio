// app/components/shutter/ShutterExpandedAnimations.ts
import { gsap } from "gsap";

interface MorphToGridParams {
    imageRef: HTMLDivElement;
    targetGridItem: HTMLDivElement;
    initialPhotoIndex: number;
    galleryGridRef: HTMLDivElement;
    onComplete: () => void;
    onImageModeChange: (mode: 'contain' | 'cover') => void;
}

export const morphToGridAnimation = ({
    imageRef,
    targetGridItem,
    initialPhotoIndex,
    galleryGridRef,
    onComplete,
    onImageModeChange,
}: MorphToGridParams) => {
    // Show grid container (but grid items are hidden)
    gsap.set(galleryGridRef, { display: 'grid' });
    gsap.set(galleryGridRef.children, { opacity: 0 });

    const tl = gsap.timeline();

    // Step 1: Wait 2 seconds (hold at fullscreen)
    tl.to({}, { duration: 2 });

    // Step 2: Fade out the single view image
    tl.to(imageRef, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut",
    });

    // Step 3: Hide single image and show grid items with stagger
    tl.call(() => {
        gsap.set(imageRef, { display: 'none' });
        
        galleryGridRef.childNodes.forEach((child, index) => {
            if (index === initialPhotoIndex) {
                gsap.set(child, { opacity: 1, scale: 1 });
            } else {
                gsap.fromTo(
                    child,
                    { opacity: 0, scale: 0.8 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.5,
                        delay: index * 0.03,
                        ease: "power2.out",
                    }
                );
            }
        });

        gsap.to(galleryGridRef, {
            opacity: 1,
            duration: 0.3,
        });
    });

    // Step 4: Show close button after grid is visible
tl.call(() => {
    const closeButton = document.getElementById('close-button');
    if (closeButton) {
        gsap.to(closeButton, {
            opacity: 1,
            duration: 0.4,
            delay: 0.5, // Add delay here instead
            ease: "power2.out"
        });
    }
});


    // Reset opacity for when we show it later, but keep it hidden
    tl.call(() => {
        gsap.set(imageRef, { 
            opacity: 1,
            // DON'T set display: 'block' - keep it hidden until we go to single view
        });
        onComplete();
    });
};

interface MorphFromGridParams {
    imageRef: HTMLDivElement;
    clickedGridItem: HTMLDivElement;
    galleryGridRef: HTMLDivElement;
    onComplete: () => void;
}

export const morphFromGridToSingleAnimation = ({
    imageRef,
    clickedGridItem,
    galleryGridRef,
    onComplete,
}: MorphFromGridParams) => {
    // First, make sure image is visible and at center
    gsap.set(imageRef, {
        display: 'block',
        opacity: 1,
        width: '45vh',
        height: '60vh',
        left: '50%',
        top: '50%',
        x: '-50%',
        y: '-50%',
        borderRadius: '0px',
        zIndex: 10, // Make sure it's above grid
    });

    // Hide grid immediately
    gsap.set(galleryGridRef, { opacity: 0 });
    
    const tl = gsap.timeline({
        onStart: () => {
            // Hide grid container after fade
            gsap.set(galleryGridRef, { display: 'none' });
        }
    });

    // Small delay to ensure image is rendered
    tl.to({}, { duration: 0.1 });

    // Slide to final position
    tl.to(imageRef, {
        x: '-62%',
        duration: 0.6,
        ease: "power3.inOut",
        onComplete,
    });
};

interface ReturnToGridParams {
    imageRef: HTMLDivElement;
    targetGridItem: HTMLDivElement;
    currentPhoto: number;
    galleryGridRef: HTMLDivElement;
    onComplete: () => void;
}

export const returnToGridAnimation = ({
    imageRef,
    targetGridItem,
    currentPhoto,
    galleryGridRef,
    onComplete,
}: ReturnToGridParams) => {
    // Show grid for layout
    gsap.set(galleryGridRef, { display: 'grid' });
    gsap.set(galleryGridRef.children, { opacity: 0 });

    const tl = gsap.timeline();

    // Step 1: Slide back to center
    tl.to(imageRef, {
        x: '-50%',
        duration: 0.5,
        ease: "power3.inOut",
    });

    // Step 2: Fade out the single view image
    tl.to(imageRef, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
    });

    // Step 3: Hide single image and show grid items with stagger
    tl.call(() => {
        gsap.set(imageRef, { display: 'none' });  // Hide it
        
        galleryGridRef.childNodes.forEach((child, index) => {
            gsap.fromTo(
                child,
                { opacity: 0, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    delay: index * 0.04,
                    ease: "power2.out",
                }
            );
        });

        gsap.to(galleryGridRef, {
            opacity: 1,
            duration: 0.3,
        });
    });

    // Reset properties but DON'T show the image
    tl.call(() => {
        gsap.set(imageRef, { 
            // DON'T set display: 'block' here - keep it hidden in grid view
            opacity: 1,  // Reset opacity for future transitions
            left: '50%',
            top: '50%',
            x: '-50%',
            y: '-50%',
            width: '45vh',
            height: '60vh',
        });
        onComplete();
    });
};

export const fadeInMetadataAnimation = (metadataRef: HTMLDivElement) => {
    gsap.fromTo(
        metadataRef,
        { opacity: 0, x: 50 },
        {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
        }
    );
};

export const fadeOutMetadataAnimation = (metadataRef: HTMLDivElement): Promise<void> => {
    return new Promise((resolve) => {
        gsap.to(metadataRef, {
            opacity: 0,
            x: 50,
            duration: 0.4,
            ease: "power2.in",
            onComplete: () => resolve(),
        });
    });
};

export const showButtonAnimation = (buttonRef: HTMLButtonElement, delay: number = 0) => {
    gsap.to(buttonRef, {
        opacity: 1,
        duration: 0.4,
        delay,
    });
};

export const hideButtonAnimation = (buttonRef: HTMLButtonElement) => {
    gsap.to(buttonRef, {
        opacity: 0,
        duration: 0.3,
    });
};