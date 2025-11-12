"use client";
import { ReactNode } from "react";
import "./GridSystem.css";

interface GridSystemProps {
  children: ReactNode;
  show?: boolean; // For development - set to true to see the grid
}

export const GridSystem: React.FC<GridSystemProps> = ({ children, show = false }) => {
  return (
    <div className="grid-container">
      {/* Visual grid overlay - only visible in dev mode */}
      {show && (
        <div className="grid-overlay">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="grid-column" />
          ))}
        </div>
      )}
      {children}
    </div>
  );
};

interface GridColumnProps {
  children: ReactNode;
  span?: number; // How many columns to span (1-12)
  start?: number; // Which column to start at (1-12)
  className?: string;
}

export const GridColumn: React.FC<GridColumnProps> = ({ 
  children, 
  span = 1, 
  start,
  className = "" 
}) => {
  const style: React.CSSProperties = {
    gridColumn: start ? `${start} / span ${span}` : `span ${span}`,
  };

  return (
    <div className={`grid-item ${className}`} style={style}>
      {children}
    </div>
  );
};