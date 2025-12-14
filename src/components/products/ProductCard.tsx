import Link from 'next/link';
import Image from 'next/image';
import { type Product } from '@/lib/definitions';
import { findImage } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const firstImage = findImage(product.images[0]);
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="overflow-hidden rounded-lg">
        <div className="relative aspect-[3/4] bg-muted transition-transform duration-300 group-hover:scale-105">
          {firstImage && (
            <Image
              src={firstImage.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              data-ai-hint={firstImage.imageHint}
            />
          )}
          {hasDiscount && (
             <Badge variant="destructive" className="absolute top-2 left-2">SALE</Badge>
          )}
        </div>
      </div>
      <div className="mt-4 text-center">
        <h3 className="font-medium text-foreground">{product.name}</h3>
        <div className="mt-1 flex items-center justify-center gap-2">
          <p className={cn('text-sm font-semibold text-primary', hasDiscount && 'line-through text-muted-foreground')}>
            ${product.price.toFixed(2)}
          </p>
          {hasDiscount && (
            <p className="text-sm font-semibold text-destructive">
              ${product.discountPrice.toFixed(2)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
