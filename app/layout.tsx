// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ImagePreloader } from './components/ImagePreloader';
import { PageTransition } from './components/transitions/PageTransition';
import { PageWrapper } from './components/transitions/PageWrapper';
import "./styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "12 SHOTS",
  description: "Film Photography Portfolio by Erick Zagal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ImagePreloader />
        <PageTransition>
          <PageWrapper>
            {children}
          </PageWrapper>
        </PageTransition>
      </body>
    </html>
  );
}