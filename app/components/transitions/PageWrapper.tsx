// app/components/transitions/PageWrapper.tsx
"use client";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";

interface PageWrapperProps {
  children: ReactNode;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  const pathname = usePathname();
  
  // Force re-mount by using pathname as key
  // This ensures animations reset on navigation
  return <div key={pathname}>{children}</div>;
};