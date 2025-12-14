'use client';

import { useState } from 'react';
import Image from 'next/image';
import { type Product } from '@/lib/definitions';
import { findImage } from '@/lib/data';
import { cn } from '@/lib/utils';
import { type ImagePlaceholder } from '@/lib/placeholder-images';

type ProductGalleryProps = {
  product: Product;
};

export function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.images.map(id => findImage(id)).filter(Boolean) as ImagePlaceholder[];
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) {
    return null;
  }

  const activeImage = images[activeIndex];

  return (
    <div className="space-y-4">
      <div className="aspect-[3/4] relative w-full overflow-hidden rounded-lg bg-muted">
        <Image
          src={activeImage.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-opacity duration-300"
          sizes="(max-width: 1024px) 100vw, 50vw"
          data-ai-hint={activeImage.imageHint}
        />
      </div>
      <div className="grid grid-cols-5 gap-2">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setActiveIndex(index)}
            className={cn(
              'aspect-square relative w-full overflow-hidden rounded-md transition-opacity',
              index === activeIndex ? 'ring-2 ring-primary ring-offset-2' : 'opacity-70 hover:opacity-100'
            )}
          >
            <Image
              src={image.imageUrl}
              alt={`${product.name} thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="20vw"
              data-ai-hint={image.imageHint}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
