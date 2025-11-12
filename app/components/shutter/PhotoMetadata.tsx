"use client";
import { AnimatedText } from "../photographer/AnimatedText";
import "../photographer/Photographer.css";

interface PhotoMetadataProps {
  photoNumber: number;
  title: string;
  location: string;
  camera: string;
  film: string;
  aperture: string;
  shutterSpeed: string;
  date: string;
}

export const PhotoMetadata: React.FC<PhotoMetadataProps> = ({
  photoNumber,
  title,
  location,
  camera,
  film,
  aperture,
  shutterSpeed,
  date,
}) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '28px',
    }}>
      <AnimatedText delay={0.2}>
        <div className="bio-section">
          <div className="bio-label">SHOT #{photoNumber.toString().padStart(2, '0')}</div>
          <div className="bio-value">{title}</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.4}>
        <div className="bio-section">
          <div className="bio-label">LOCATION</div>
          <div className="bio-value">{location}</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.6}>
        <div className="bio-section">
          <div className="bio-label">CAMERA</div>
          <div className="bio-value">{camera}</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={0.8}>
        <div className="bio-section">
          <div className="bio-label">FILM</div>
          <div className="bio-value">{film}</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={1.0}>
        <div className="bio-section">
          <div className="bio-label">SETTINGS</div>
          <div className="bio-value">{aperture} • {shutterSpeed}</div>
        </div>
      </AnimatedText>

      <AnimatedText delay={1.2}>
        <div className="bio-section">
          <div className="bio-label">DATE</div>
          <div className="bio-value">{date}</div>
        </div>
      </AnimatedText>
    </div>
  );
};