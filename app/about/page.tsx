// app/about/page.tsx
"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { AboutNavbar } from "../components/navbar/AboutNavbar";
import { ScrollSection } from "../components/scroll/ScrollSection";
import { SmoothScroll } from "../components/scroll/SmoothScroll";
import { GridSystem, GridColumn } from "../components/layout/GridSystem";
import Image from "next/image";

export default function AboutPage() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleAnimationReady = () => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.1, opacity: 0 },
          { 
            scale: 1, 
            opacity: 1, 
            duration: 1.2, 
            delay: 0.2,
            ease: "power3.out" 
          }
        );
      }
    };

    window.addEventListener('pageAnimationReady', handleAnimationReady);

    return () => {
      window.removeEventListener('pageAnimationReady', handleAnimationReady);
    };
  }, []);

  return (
    <SmoothScroll>
      <div data-page-content className="relative min-h-screen w-full bg-black">
        {/* Grain texture overlay */}
        <div
          className="fixed inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
          }}
        />

        <AboutNavbar />

        <GridSystem show={false}>
          {/* Left side - Portrait image */}
          <GridColumn span={5} start={2}>
            <div 
              ref={imageRef}
              className="sticky top-[20vh] h-[70vh] relative overflow-hidden"
              style={{
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
                opacity: 0,
              }}
            >
              <Image
                src="/images/photographer-portrait.jpg"
                alt="John Smith Portrait"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              />
            </div>
          </GridColumn>

          {/* Right side - Scrolling content */}
          <GridColumn span={4} start={8}>
            <div className="py-[20vh] space-y-32">
              
              {/* Section 1: Intro */}
              <ScrollSection>
                <div className="space-y-12">
                  <div className="text-[9px] tracking-[0.2em] text-[#F5A623]">
                    ABOUT THE PHOTOGRAPHER
                  </div>
                  <h1 
                    className="text-6xl tracking-[0.15em] text-white"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    JOHN SMITH
                  </h1>
                  <div className="space-y-6 text-white/70 text-[15px] leading-[1.8] font-light">
                    <p>
                      Based in Los Angeles, I've been capturing moments on film since 2018. 
                      What started as a casual hobby quickly evolved into a deep passion for 
                      the analog process and the unique character it brings to every frame.
                    </p>
                    <p>
                      Film photography forces you to slow down, to be intentional with each 
                      shot. There's something magical about the anticipation—waiting to see 
                      how light, chemistry, and time transform into a tangible image.
                    </p>
                    <p>
                      I primarily shoot with a Canon AE-1, favoring Kodak Portra 400 for its 
                      warm tones and versatility. My work focuses on street photography, 
                      candid portraits, and the everyday beauty often overlooked.
                    </p>
                  </div>
                </div>
              </ScrollSection>

              {/* Section 2: Philosophy */}
              <ScrollSection delay={0.2}>
                <div className="space-y-6 border-l border-[#F5A623]/30 pl-6">
                  <div className="text-[9px] tracking-[0.2em] text-[#F5A623]">
                    PHILOSOPHY
                  </div>
                  <h2 
                    className="text-4xl tracking-[0.15em] text-white"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    THE COMMITMENT
                  </h2>
                  <p className="text-white/80 text-[15px] leading-[1.8] font-light italic">
                    "Every frame is a commitment. With only 36 shots per roll, you learn 
                    to see differently—to find the extraordinary in the ordinary, and to 
                    trust your instincts in the moment."
                  </p>
                </div>
              </ScrollSection>

              {/* Section 3: Gear */}
              <ScrollSection delay={0.2}>
                <div className="space-y-8">
                  <div className="text-[9px] tracking-[0.2em] text-[#F5A623]">
                    GEAR & PROCESS
                  </div>
                  <h2 
                    className="text-4xl tracking-[0.15em] text-white"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    THE TOOLS
                  </h2>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <div className="text-white/50 text-[11px] tracking-[0.1em] mb-2">
                        PRIMARY CAMERA
                      </div>
                      <div className="text-white/90 text-[14px] tracking-[0.08em]">
                        Canon AE-1 Program
                      </div>
                    </div>
                    <div>
                      <div className="text-white/50 text-[11px] tracking-[0.1em] mb-2">
                        FAVORITE FILM
                      </div>
                      <div className="text-white/90 text-[14px] tracking-[0.08em]">
                        Kodak Portra 400
                      </div>
                    </div>
                    <div>
                      <div className="text-white/50 text-[11px] tracking-[0.1em] mb-2">
                        LENSES
                      </div>
                      <div className="text-white/90 text-[14px] tracking-[0.08em]">
                        50mm f/1.8<br />28mm f/2.8
                      </div>
                    </div>
                    <div>
                      <div className="text-white/50 text-[11px] tracking-[0.1em] mb-2">
                        DEVELOPMENT
                      </div>
                      <div className="text-white/90 text-[14px] tracking-[0.08em]">
                        Hand-developed<br />Self-scanned
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollSection>

              {/* Section 4: Experience */}
              <ScrollSection delay={0.2}>
                <div className="space-y-8">
                  <div className="text-[9px] tracking-[0.2em] text-[#F5A623]">
                    EXPERIENCE
                  </div>
                  <h2 
                    className="text-4xl tracking-[0.15em] text-white"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    THE JOURNEY
                  </h2>
                  <div className="space-y-6">
                    {[
                      { year: "2018", title: "Started with film photography" },
                      { year: "2019", title: "First solo exhibition, DTLA" },
                      { year: "2021", title: "Featured in Film Photography Magazine" },
                      { year: "2023", title: "Collaboration with local galleries" },
                      { year: "2024", title: "Ongoing personal projects" },
                    ].map((item, index) => (
                      <div key={index} className="flex gap-6 items-baseline">
                        <div className="text-[#F5A623] text-[13px] tracking-[0.1em] font-mono w-16 flex-shrink-0">
                          {item.year}
                        </div>
                        <div className="text-white/70 text-[14px] tracking-[0.05em]">
                          {item.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollSection>

              {/* Section 5: CTA */}
              <ScrollSection delay={0.2}>
                <div className="space-y-6 pb-32">
                  <div className="text-[9px] tracking-[0.2em] text-[#F5A623]">
                    LET'S WORK TOGETHER
                  </div>
                  <h2 
                    className="text-4xl tracking-[0.15em] text-white"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    COLLABORATE
                  </h2>
                  <p className="text-white/70 text-[15px] leading-[1.8] font-light">
                    Available for editorial work, portrait sessions, and creative 
                    collaborations. I'm always interested in projects that push the 
                    boundaries of analog photography.
                  </p>
                  <a
                    href="mailto:hello@johnsmith.com"
                    className="inline-block mt-4 px-8 py-3 border border-white/30 text-white/80 hover:border-[#F5A623] hover:text-[#F5A623] text-[11px] tracking-[0.2em] transition-all duration-300"
                  >
                    GET IN TOUCH
                  </a>
                </div>
              </ScrollSection>

            </div>
          </GridColumn>
        </GridSystem>
      </div>
    </SmoothScroll>
  );
}