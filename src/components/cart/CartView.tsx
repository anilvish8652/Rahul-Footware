'use client';

import Image from 'next/image';
import Link from 'next/link';
import { products, findImage } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus } from 'lucide-react';

export function CartView() {
  // Mock cart data
  const cartItems = [
    { product: products[0], quantity: 1, size: 'M', color: 'White' },
    { product: products[1], quantity: 1, size: 'S', color: 'Blue Floral' },
  ];

  const subtotal = cartItems.reduce((acc, item) => {
    const price = item.product.discountPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);
  const shipping = 100.00;
  const total = subtotal + shipping;

  return (
    <div className="grid md:grid-cols-3 gap-12">
      <div className="md:col-span-2">
        <h2 className="font-headline text-2xl mb-6">Your Cart</h2>
        {cartItems.length > 0 ? (
          <div className="space-y-6">
            {cartItems.map((item) => {
              const image = findImage(item.product.images[0]);
              const price = item.product.discountPrice || item.product.price;
              return (
                <div key={item.product.id} className="flex gap-4">
                  <div className="relative h-28 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                    {image && <Image src={image.imageUrl} alt={item.product.name} fill className="object-cover" />}
                  </div>
                  <div className="flex-1">
                    <Link href={`/products/${item.product.id}`} className="font-medium hover:underline">{item.product.name}</Link>
                    <p className="text-sm text-muted-foreground">{item.size} / {item.color}</p>
                    <p className="font-semibold text-primary mt-1">₹{price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button variant="outline" size="icon" className="h-8 w-8"><Minus className="h-4 w-4" /></Button>
                      <Input type="number" value={item.quantity} className="h-8 w-14 text-center" readOnly />
                      <Button variant="outline" size="icon" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
              );
            })}
          </div>
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>

      <div className="md:col-span-1">
        <div className="sticky top-24 rounded-lg border bg-card p-6">
          <h3 className="font-headline text-xl mb-4">Order Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shipping.toFixed(2)}</span>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <Button asChild size="lg" className="w-full mt-6">
            <Link href="/checkout">Proceed to Checkout</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
