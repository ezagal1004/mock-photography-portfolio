// app/components/navbar/Navbar.tsx
"use client";
import { AnimatedText } from "../photographer/AnimatedText";
import { TransitionLink } from "../transitions/TransitionLink";

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-12 py-8">
      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/10" />
      
      <div className="flex justify-between items-center relative">
        {/* Left - ABOUT */}
        <AnimatedText delay={0.1}>
          <TransitionLink 
            href="/about"
            className="text-white/80 hover:text-[#F5A623] tracking-[0.3em] text-sm font-light transition-colors duration-300 relative group"
          >
            ABOUT
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#F5A623] group-hover:w-full transition-all duration-300" />
          </TransitionLink>
        </AnimatedText>

        {/* Right - HOME */}
        <AnimatedText delay={0.1}>
          <TransitionLink 
            href="/"
            className="text-white/80 hover:text-[#F5A623] tracking-[0.3em] text-sm font-light transition-colors duration-300 relative group"
          >
            HOME
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#F5A623] group-hover:w-full transition-all duration-300" />
          </TransitionLink>
        </AnimatedText>
      </div>

      {/* Center - TWELVE with Bebas Neue - positioned separately */}
      <div className="absolute left-1/2 -translate-x-1/2 top-2">
        <AnimatedText delay={0.2}>
          <TransitionLink href="/">
            <h1 
              className="text-7xl tracking-[0.35em] text-white whitespace-nowrap cursor-pointer hover:text-[#F5A623] transition-colors duration-300"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              TWELVE
            </h1>
          </TransitionLink>
        </AnimatedText>
      </div>
    </nav>
  );
};