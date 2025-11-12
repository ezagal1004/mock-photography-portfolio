// app/components/navbar/AboutNavbar.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TransitionLink } from "../transitions/TransitionLink";

gsap.registerPlugin(ScrollTrigger);

export const AboutNavbar: React.FC = () => {
  const navRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsScrollingDown(true);
      } else if (currentScrollY < lastScrollY.current) {
        setIsScrollingDown(false);
      }
      
      lastScrollY.current = currentScrollY;

      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (currentScrollY / scrollHeight) * 100;
      
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          width: `${progress}%`,
          duration: 0.1,
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;

    if (isScrollingDown) {
      gsap.to(navRef.current, {
        height: '4px',
        duration: 0.4,
        ease: 'power2.inOut',
      });
      gsap.to(navRef.current.querySelectorAll('.nav-content'), {
        opacity: 0,
        y: -10,
        duration: 0.3,
        ease: 'power2.in',
      });
    } else {
      gsap.to(navRef.current, {
        height: 'auto',
        duration: 0.4,
        ease: 'power2.inOut',
      });
      gsap.to(navRef.current.querySelectorAll('.nav-content'), {
        opacity: 1,
        y: 0,
        duration: 0.3,
        delay: 0.2,
        ease: 'power2.out',
      });
    }
  }, [isScrollingDown]);

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm overflow-hidden"
    >
      {/* Progress bar background */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Progress bar fill */}
      <div 
        ref={progressRef}
        className="absolute top-0 left-0 h-full bg-[#F5A623]"
        style={{ width: '0%' }}
      />

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/10" />

      {/* Navbar content */}
      <div className="nav-content relative px-12 py-8">
        <div className="flex justify-between items-center">
          {/* Left - ABOUT */}
          <TransitionLink 
            href="/about"
            className="text-white/80 hover:text-[#F5A623] tracking-[0.3em] text-sm font-light transition-colors duration-300 relative group"
          >
            ABOUT
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#F5A623] group-hover:w-full transition-all duration-300" />
          </TransitionLink>

          {/* Right - HOME */}
          <TransitionLink 
            href="/"
            className="text-white/80 hover:text-[#F5A623] tracking-[0.3em] text-sm font-light transition-colors duration-300 relative group"
          >
            HOME
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#F5A623] group-hover:w-full transition-all duration-300" />
          </TransitionLink>
        </div>

        {/* Center - TWELVE */}
        <div className="absolute left-1/2 -translate-x-1/2 top-2">
          <TransitionLink href="/">
            <h1 
              className="text-7xl tracking-[0.35em] text-white whitespace-nowrap cursor-pointer hover:text-[#F5A623] transition-colors duration-300"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              TWELVE
            </h1>
          </TransitionLink>
        </div>
      </div>
    </nav>
  );
};