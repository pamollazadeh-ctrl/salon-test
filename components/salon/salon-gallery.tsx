/**
 * Salon Gallery Component
 * Optimized image gallery with Next.js Image component
 * Performance: Lazy loading, proper sizing, responsive images
 */

'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { SalonImage } from '@/types/salon';

interface SalonGalleryProps {
  images: SalonImage[];
  salonName: string;
}

export function SalonGallery({ images }: SalonGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (images.length === 0) {
    return <div className="text-gray-500">No images available</div>;
  }

  const primaryImage = images[selectedImage] ?? images[0]!;

  return (
    <div
      className="rounded-xl bg-white p-4 shadow-sm h-fit"
      aria-label="Salon photo gallery"
    >
      {/* Main Image - Compact with priority loading */}
      <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={primaryImage.url}
          alt={primaryImage.alt}
          fill
          priority={true}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          quality={85}
        />
      </div>

      {/* Thumbnail Gallery - Compact with lazy loading */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.slice(0, 4).map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedImage(index)}
              className={`relative aspect-square overflow-hidden rounded transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                selectedImage === index
                  ? 'ring-2 ring-primary-600'
                  : 'opacity-70 hover:opacity-100'
              }`}
              aria-label={`View ${image.alt}`}
              aria-pressed={selectedImage === index}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="80px"
                className="object-cover"
                loading="lazy"
                quality={75}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
