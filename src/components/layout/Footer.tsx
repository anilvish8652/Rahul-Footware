import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-headline text-xl font-semibold tracking-wider text-primary">
              RAHUL FOOTWARE
            </Link>
            <p className="mt-4 text-sm text-foreground/70">Premium footwear for the modern man.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/products?category=shoes" className="text-foreground/70 hover:text-foreground">Shoes</Link></li>
              <li><Link href="/products?category=boots" className="text-foreground/70 hover:text-foreground">Boots</Link></li>
              <li><Link href="/products?category=sandals" className="text-foreground/70 hover:text-foreground">Sandals</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Customer Service</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#" className="text-foreground/70 hover:text-foreground">Contact Us</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-foreground">FAQ</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-foreground">Shipping & Returns</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Follow Us</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="text-foreground/70 hover:text-foreground">Instagram</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground">Facebook</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Rahul Footware. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
