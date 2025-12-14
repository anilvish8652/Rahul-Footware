'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ShoppingBag } from 'lucide-react';

export function AddToCartButton() {
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
      title: "Added to cart!",
      description: "The item has been successfully added to your shopping cart.",
    });
  };

  return (
    <Button size="lg" className="w-full" onClick={handleAddToCart}>
      <ShoppingBag className="mr-2 h-5 w-5" />
      Add to Cart
    </Button>
  );
}
