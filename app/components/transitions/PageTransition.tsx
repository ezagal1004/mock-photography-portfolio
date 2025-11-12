// app/components/transitions/PageTransition.tsx
"use client";
import { useEffect, useRef, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { triggerPageAnimations } from "../photographer/AnimatedText";

interface PageTransitionProps {
  children: ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const prevPathname = useRef<string | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (overlayRef.current && contentRef.current) {
      // On initial mount
      if (!hasAnimated.current) {
        hasAnimated.current = true;
        
        const tl = gsap.timeline({
          onComplete: () => {
            // Trigger content animations AFTER overlay is gone
            triggerPageAnimations();
          }
        });

        // Start with content hidden
        tl.set(contentRef.current, { opacity: 1 });
        
        // Start with overlay covering (or animate it if you want)
        tl.set(overlayRef.current, { 
          scaleY: 0,
          transformOrigin: "top",
        });

        // Small delay then trigger animations
        tl.to({}, { 
          duration: 0.1,
          onComplete: () => {
            triggerPageAnimations();
          }
        });

        prevPathname.current = pathname;
        return;
      }

      // Only animate on actual route changes
      if (prevPathname.current !== pathname) {
        const tl = gsap.timeline({
          onComplete: () => {
            // Trigger content animations AFTER overlay reveals
            triggerPageAnimations();
          }
        });
        
        // Start with overlay covering screen and content visible but not animated
        tl.set(overlayRef.current, { 
          scaleY: 1,
          transformOrigin: "top",
        });
        
        tl.set(contentRef.current, { 
          opacity: 1,
        });

        // Slide overlay up
        tl.to(overlayRef.current, {
          scaleY: 0,
          duration: 0.8,
          ease: "power3.inOut",
          delay: 0.2,
        });

        prevPathname.current = pathname;
      }
    }
  }, [pathname]);

  return (
    <>
      {/* Transition overlay */}
      <div
        ref={overlayRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "#000",
          zIndex: 99999,
          transformOrigin: "top",
          pointerEvents: "none",
          transform: "scaleY(0)",
        }}
      />
      
      {/* Content wrapper */}
      <div ref={contentRef}>
        {children}
      </div>
    </>
  );
};