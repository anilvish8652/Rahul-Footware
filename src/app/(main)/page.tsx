import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { products, findImage } from '@/lib/data';
import { ProductCard } from '@/components/products/ProductCard';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const featuredProducts = products.filter(p => p.isFeatured);
  const heroImage = findImage('hero-banner');
  const promoImage1 = findImage('promo-banner-1');
  const promoImage2 = findImage('promo-banner-2');

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full min-h-[400px] md:h-[80vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl">New Season Arrivals</h1>
          <p className="mt-4 max-w-xl text-lg md:text-xl">Discover the latest trends and refresh your style.</p>
          <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-white/90">
            <Link href="/products">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto max-w-7xl px-4">
        <h2 className="font-headline text-3xl md:text-4xl text-center">Featured Collection</h2>
        <p className="mt-2 text-center text-lg text-foreground/70">Handpicked styles, just for you.</p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
                <Link href="/products">View All Products</Link>
            </Button>
        </div>
      </section>
      
      {/* Promo Banners */}
      <section className="container mx-auto max-w-7xl px-4">
        <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-video overflow-hidden rounded-lg">
                {promoImage1 && <Image src={promoImage1.imageUrl} alt={promoImage1.description} fill className="object-cover" data-ai-hint={promoImage1.imageHint}/>}
                <div className="absolute inset-0 bg-black/30 flex flex-col items-start justify-end p-8">
                    <h3 className="font-headline text-3xl text-white">Summer Edit</h3>
                    <Button asChild variant="secondary" className="mt-4">
                        <Link href="/products?gender=women">Shop Women</Link>
                    </Button>
                </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-lg">
                {promoImage2 && <Image src={promoImage2.imageUrl} alt={promoImage2.description} fill className="object-cover" data-ai-hint={promoImage2.imageHint}/>}
                 <div className="absolute inset-0 bg-black/30 flex flex-col items-start justify-end p-8">
                    <h3 className="font-headline text-3xl text-white">Men's Essentials</h3>
                     <Button asChild variant="secondary" className="mt-4">
                        <Link href="/products?gender=men">Shop Men</Link>
                    </Button>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
