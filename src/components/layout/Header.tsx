'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const mainNav = [
  {
    title: 'Women',
    href: '/products?gender=women',
    subLinks: [
      { title: 'Dresses', href: '/products?gender=women&category=dresses' },
      { title: 'Garments', href: '/products?gender=women&category=garments' },
      { title: 'Shoes', href: '/products?gender=women&category=shoes' },
      { title: 'Sandals', href: '/products?gender=women&category=sandals' },
    ],
  },
  {
    title: 'Men',
    href: '/products?gender=men',
    subLinks: [
      { title: 'Garments', href: '/products?gender=men&category=garments' },
      { title: 'Shoes', href: '/products?gender=men&category=shoes' },
      { title: 'Sandals', href: '/products?gender=men&category=sandals' },
    ],
  },
  { title: 'Style Assistant', href: '/style-assistant' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-headline text-xl font-semibold tracking-wider text-primary">
            URBAN VOGUE
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          <Link href="/login">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">Login</span>
            </Button>
          </Link>
          <Link href="/cart">
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
              <span className="sr-only">Shopping Cart</span>
            </Button>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="p-4">
                <Link href="/" className="mb-8 block font-headline text-xl font-semibold tracking-wider text-primary">
                  URBAN VOGUE
                </Link>
                <nav className="flex flex-col gap-4">
                  {mainNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="text-lg font-medium"
                    >
                      {item.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
