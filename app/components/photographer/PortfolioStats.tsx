"use client";
import "./Photographer.css";
import { AnimatedText } from "./AnimatedText";

export const PortfolioStats: React.FC = () => {
  return (
    <div className="portfolio-stats">
      <AnimatedText delay={0.3}>
        <div className="stat-section">
          <div className="stat-label">TOTAL SHOTS</div>
          <div className="stat-value">1,247</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.5}>
        <div className="stat-section">
          <div className="stat-label">COLLECTIONS</div>
          <div className="stat-value">8</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.7}>
        <div className="stat-section">
          <div className="stat-label">PREFERRED FILM</div>
          <div className="stat-value">PORTRA 400</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.9}>
        <div className="stat-section">
          <div className="stat-label">CAMERA</div>
          <div className="stat-value">CANON AE-1</div>
        </div>
      </AnimatedText>
    </div>
  );
};