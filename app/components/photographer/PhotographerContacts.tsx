"use client";
import "./Photographer.css";
import { AnimatedText } from "./AnimatedText";

export const PhotographerContact: React.FC = () => {
  return (
    <AnimatedText delay={1.2}>
      <div className="photographer-contact">
        <a href="#" className="contact-item">
          HELLO@JOHNSMITH.COM
        </a>
        <span className="contact-divider">•</span>
        <a href="#" className="contact-item">
          @JOHNSMITH
        </a>
        <span className="contact-divider">•</span>
        <span className="contact-item">AVAILABLE FOR HIRE</span>
      </div>
    </AnimatedText>
  );
};