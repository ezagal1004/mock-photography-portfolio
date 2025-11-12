// app/components/ImagePreloader.tsx
"use client";
import Image from 'next/image';
import { photoGallery } from './shutter/photoData';

export const ImagePreloader = () => {
  return (
    <>
      {/* Preload photographer portrait for About page */}
      <Image
        src="/images/photographer-portrait.jpg"
        alt="preload"
        width={1}
        height={1}
        priority
        style={{ 
          position: 'absolute',
          width: '1px',
          height: '1px',
          opacity: 0,
          pointerEvents: 'none'
        }}
      />

      {/* Preload gallery photos */}
      {photoGallery.map((photo, index) => (
        <Image
          key={photo.id}
          src={photo.imagePath}
          alt="preload"
          width={1}
          height={1}
          priority={index < 6} // Priority for first 6 images
          loading={index < 6 ? undefined : 'eager'} // Eager loading for rest
          style={{ 
            position: 'absolute',
            width: '1px',
            height: '1px',
            opacity: 0,
            pointerEvents: 'none'
          }}
        />
      ))}
    </>
  );
};