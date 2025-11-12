// components/LensRing.tsx
"use client";

export const LensRing: React.FC = () => {
  const text = "LENS MADE IN JAPAN • JOHN SMITH • FD 50mm 1:1.8 • ";
  const repeatedText = text.repeat(3);
  
  return (
    <div className="lens-ring">
      <svg viewBox="0 0 400 400" className="w-full h-full absolute rotating-text" style={{ overflow: 'visible' }}>
        <defs>
          <path
            id="circlePath"
            d="M 200,200 m -160,0 a 160,160 0 1,1 320,0 a 160,160 0 1,1 -320,0"
          />
        </defs>
        <text className="lens-text">
          <textPath href="#circlePath" startOffset="0%">
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
};