// app/components/photographer/AnimatedText.tsx
"use client";
import { motion } from "motion/react";
import { ReactNode, useState, useEffect } from "react";

interface AnimatedTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

// Global trigger for when page transitions complete
let globalAnimationTrigger = 0;
export const triggerPageAnimations = () => {
  globalAnimationTrigger++;
  window.dispatchEvent(new CustomEvent('pageAnimationReady'));
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({ 
  children, 
  delay = 0,
  className = ""
}) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const handleAnimationReady = () => {
      setShouldAnimate(true);
    };

    // Listen for the global trigger
    window.addEventListener('pageAnimationReady', handleAnimationReady);

    // Also check if we should animate immediately (in case event already fired)
    if (globalAnimationTrigger > 0) {
      setShouldAnimate(true);
    }

    return () => {
      window.removeEventListener('pageAnimationReady', handleAnimationReady);
      setShouldAnimate(false);
    };
  }, []);

  if (!shouldAnimate) {
    return <div className={className} style={{ opacity: 0 }}>{children}</div>;
  }

  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      {/* The line that starts full width */}
      <motion.div
        initial={{ scaleX: 1, opacity: 0.6 }}
        animate={{ scaleX: 0, opacity: 0 }}
        transition={{
          duration: 0.8,
          delay: delay,
          ease: [0.645, 0.045, 0.355, 1.0]
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          height: "1px",
          backgroundColor: "#F5A623",
          transformOrigin: "left center",
        }}
      />
      
      {/* The text that fades in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.6,
          delay: delay + 0.4,
          ease: "easeOut"
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};