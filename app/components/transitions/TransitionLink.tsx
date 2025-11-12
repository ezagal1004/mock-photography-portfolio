// app/components/transitions/TransitionLink.tsx
"use client";
import { useRouter, usePathname } from "next/navigation";
import { ReactNode } from "react";
import { gsap } from "gsap";

interface TransitionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export const TransitionLink: React.FC<TransitionLinkProps> = ({ 
  href, 
  children, 
  className = "" 
}) => {
  const router = useRouter();
  const currentPath = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // If clicking same page, just refresh animations without navigation
    if (currentPath === href) {
      const contentWrapper = document.querySelector('[data-page-content]');
      const overlay = document.createElement("div");
      overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: #000;
        z-index: 99998;
        transform-origin: bottom;
        transform: scaleY(0);
      `;
      document.body.appendChild(overlay);

      const tl = gsap.timeline({
        onComplete: () => {
          // Force page refresh/re-mount
          window.location.href = href;
        },
      });

      if (contentWrapper) {
        tl.to(contentWrapper, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
        });
      }

      tl.to(overlay, {
        scaleY: 1,
        duration: 0.6,
        ease: "power3.inOut",
      }, "-=0.2");

      return;
    }

    // Different page - normal transition
    const contentWrapper = document.querySelector('[data-page-content]');
    const overlay = document.createElement("div");
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: #000;
      z-index: 99998;
      transform-origin: bottom;
      transform: scaleY(0);
    `;
    document.body.appendChild(overlay);

    const tl = gsap.timeline({
      onComplete: () => {
        router.push(href);
        setTimeout(() => {
          if (overlay && overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
          }
        }, 100);
      },
    });

    if (contentWrapper) {
      tl.to(contentWrapper, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
      });
    }

    tl.to(overlay, {
      scaleY: 1,
      duration: 0.6,
      ease: "power3.inOut",
    }, "-=0.2");
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};