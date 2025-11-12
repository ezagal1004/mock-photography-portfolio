// app/components/scroll/MorphingText.tsx
"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface TextSection {
  label: string;
  title: string;
  content: string | string[];
  isQuote?: boolean;
}

interface MorphingTextProps {
  sections: TextSection[];
}

export const MorphingText: React.FC<MorphingTextProps> = ({ sections }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const currentSectionIndex = useRef(0);

  useEffect(() => {
    if (!containerRef.current || !labelRef.current || !titleRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      sections.forEach((section, index) => {
        if (index === 0) return; // Skip first section

        const sectionStart = index * 200;

        ScrollTrigger.create({
          trigger: containerRef.current,
          start: `${sectionStart}vh top`,
          end: `${sectionStart + 100}vh top`,
          onEnter: () => morphToSection(index),
          onEnterBack: () => morphToSection(index - 1),
        });
      });
    });

    return () => ctx.revert();
  }, [sections]);

  const morphToSection = (targetIndex: number) => {
    if (currentSectionIndex.current === targetIndex) return;
    currentSectionIndex.current = targetIndex;

    const section = sections[targetIndex];
    const tl = gsap.timeline();

    // Fade out current text
    tl.to([labelRef.current, titleRef.current, contentRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.4,
      stagger: 0.05,
      ease: "power2.in",
    });

    // Update content and split text
    tl.call(() => {
      if (labelRef.current) labelRef.current.textContent = section.label;
      if (titleRef.current) titleRef.current.textContent = section.title;
      
      if (contentRef.current) {
        if (Array.isArray(section.content)) {
          contentRef.current.innerHTML = section.content.map(p => `<p>${p}</p>`).join('');
        } else {
          contentRef.current.innerHTML = `<p class="${section.isQuote ? 'italic' : ''}">${section.content}</p>`;
        }
        
        // Add button to last section
        if (targetIndex === sections.length - 1) {
          contentRef.current.innerHTML += `
            
              href="mailto:hello@johnsmith.com"
              class="inline-block mt-8 px-8 py-3 border border-white/30 text-white/80 hover:border-[#F5A623] hover:text-[#F5A623] text-[11px] tracking-[0.2em] transition-all duration-300"
            >
              GET IN TOUCH
            </a>
          `;
        }

        // Update quote styling
        if (section.isQuote) {
          contentRef.current.className = "space-y-6 text-[15px] leading-[1.8] font-light text-white/80 italic border-l border-[#F5A623]/30 pl-6";
        } else {
          contentRef.current.className = "space-y-6 text-[15px] leading-[1.8] font-light text-white/70";
        }
      }

      // Split text into characters
      const splitLabel = new SplitText(labelRef.current, { type: "chars" });
      const splitTitle = new SplitText(titleRef.current, { type: "chars" });

      // Animate characters in
      gsap.fromTo(
        splitLabel.chars,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.02, ease: "power2.out" }
      );

      gsap.fromTo(
        splitTitle.chars,
        { opacity: 0, y: 20, rotationX: -90 },
        { opacity: 1, y: 0, rotationX: 0, duration: 0.6, stagger: 0.01, ease: "power2.out", delay: 0.2 }
      );

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.4 }
      );
    });
  };

  return (
    <div
      ref={containerRef}
      style={{ height: `${sections.length * 200}vh` }}
    >
      <div className="sticky top-[30vh]">
        <div className="space-y-12">
          {/* Label */}
          <div 
            ref={labelRef}
            className="text-[9px] tracking-[0.2em] text-[#F5A623]"
          >
            {sections[0].label}
          </div>

          {/* Title */}
          <h2
            ref={titleRef}
            className="text-6xl tracking-[0.15em] text-white"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            {sections[0].title}
          </h2>

          {/* Content */}
          <div
            ref={contentRef}
            className="space-y-6 text-[15px] leading-[1.8] font-light text-white/70"
          >
            {Array.isArray(sections[0].content) ? (
              sections[0].content.map((p, i) => <p key={i}>{p}</p>)
            ) : (
              <p>{sections[0].content}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};