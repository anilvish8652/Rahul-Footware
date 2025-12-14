'use client';

import { useState } from 'react';
import { type Product } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { AddToCartButton } from '@/components/cart/AddToCartButton';
import { cn } from '@/lib/utils';

type ProductPurchaseFormProps = {
  product: Product;
};

export function ProductPurchaseForm({ product }: ProductPurchaseFormProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(product.sizes[0] || null);
  const [selectedColor, setSelectedColor] = useState<string | null>(product.colors[0] || null);

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-medium text-foreground/80 mb-2">Size</h4>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map(size => (
            <Button
              key={size}
              variant={selectedSize === size ? 'default' : 'outline'}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-medium text-foreground/80 mb-2">Color</h4>
        <div className="flex flex-wrap gap-2">
          {product.colors.map(color => (
            <Button
              key={color}
              variant={selectedColor === color ? 'default' : 'outline'}
              onClick={() => setSelectedColor(color)}
            >
              {color}
            </Button>
          ))}
        </div>
      </div>
      <AddToCartButton />
    </div>
  );
}
