import { notFound } from 'next/navigation';
import { findProductById } from '@/lib/data';
import { ProductGallery } from '@/components/products/ProductGallery';
import { ProductPurchaseForm } from '@/components/products/ProductPurchaseForm';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = findProductById(params.id);

  if (!product) {
    notFound();
  }
  
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <ProductGallery product={product} />
        
        <div className="py-4">
          <div className="space-y-4">
            <h1 className="font-headline text-3xl md:text-4xl">{product.name}</h1>
            
            <div className="flex items-center gap-4">
                <div className="flex items-baseline gap-2">
                    <p className={cn('text-2xl font-bold text-primary', hasDiscount && 'line-through text-muted-foreground font-normal text-xl')}>
                        ₹{product.price.toFixed(2)}
                    </p>
                    {hasDiscount && (
                        <p className="text-2xl font-bold text-destructive">
                        ₹{product.discountPrice.toFixed(2)}
                        </p>
                    )}
                </div>
                {product.stock > 0 ? (
                  <Badge variant="secondary">In Stock</Badge>
                ) : (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
            </div>

            <Separator />
            
            <p className="text-foreground/80 leading-relaxed">{product.description}</p>
            
            <ProductPurchaseForm product={product} />

          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
