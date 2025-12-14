import { CartView } from "@/components/cart/CartView";

export default function CartPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl">Shopping Cart</h1>
        <p className="mt-2 text-lg text-foreground/70">Review your items before checking out.</p>
      </div>
      <CartView />
    </div>
  );
}
