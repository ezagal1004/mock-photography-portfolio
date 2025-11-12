// app/components/shutter/ShutterHero.tsx
"use client";
import { ShutterCircle } from "./ShutterCircle";

export const ShutterHero: React.FC = () => {
  return (
    <>
      {/* Empty spacer to maintain flex layout */}
      <div style={{ width: '300px', flexShrink: 0 }} />
      <ShutterCircle />
    </>
  );
};