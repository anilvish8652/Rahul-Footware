import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Lock } from "lucide-react";

export default function CheckoutPage() {
    const subtotal = 11599;
    const shipping = 100;
    const total = subtotal + shipping;
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl">Checkout</h1>
      </div>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-headline text-2xl mb-6">Shipping Information</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" placeholder="John" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" placeholder="Doe" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="123 Fashion Ave" />
            </div>
            <div className="grid grid-cols-3 gap-4">
                 <div className="space-y-2 col-span-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="Mumbai" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="zip">PIN Code</Label>
                    <Input id="zip" placeholder="400001" />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input type="email" id="email" placeholder="john.doe@example.com" />
            </div>
          </form>

            <h2 className="font-headline text-2xl my-6">Payment Details</h2>
            <div className="space-y-4 rounded-lg border bg-card p-6">
                 <div className="space-y-2">
                    <Label htmlFor="card-number">Card Number</Label>
                    <div className="relative">
                        <Input id="card-number" placeholder="0000 0000 0000 0000" />
                        <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"/>
                    </div>
                </div>
                 <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2 col-span-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM / YY" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="123" />
                    </div>
                </div>
            </div>

        </div>
        <div className="md:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-6">
            <h3 className="font-headline text-xl mb-4">Your Order</h3>
            <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                    <span>Classic White Tee x 1</span>
                    <span>₹3600.00</span>
                </div>
                 <div className="flex justify-between">
                    <span>Floral Summer Dress x 1</span>
                    <span>₹7999.00</span>
                </div>
            </div>
            <Separator className="my-4" />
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
            <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
            </div>
            <Button size="lg" className="w-full mt-6">
              <Lock className="mr-2 h-5 w-5" />
              Place Order
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
