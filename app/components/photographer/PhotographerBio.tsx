"use client";
import "./Photographer.css";
import { AnimatedText } from "./AnimatedText";

export const PhotographerBio: React.FC = () => {
  return (
    <div className="photographer-bio">
      <AnimatedText delay={0.2}>
        <div className="bio-section">
          <div className="bio-label">PHOTOGRAPHER</div>
          <div className="bio-value">JOHN SMITH</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.4}>
        <div className="bio-section">
          <div className="bio-label">LOCATION</div>
          <div className="bio-value">LOS ANGELES, CA</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.6}>
        <div className="bio-section">
          <div className="bio-label">SPECIALTY</div>
          <div className="bio-value">FILM PHOTOGRAPHY</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.8}>
        <div className="bio-section">
          <div className="bio-label">ACTIVE SINCE</div>
          <div className="bio-value">2018</div>
        </div>
      </AnimatedText>
    </div>
  );
};