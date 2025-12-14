'use client';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters } from '@/components/products/ProductFilters';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from '@/components/ui/separator';
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent, SidebarHeader, SidebarInset } from '@/components/ui/sidebar';

export default function ProductsPage() {
  return (
    <SidebarProvider>
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="font-headline text-4xl md:text-5xl">All Products</h1>
          <p className="mt-2 text-lg text-foreground/70">Find your next favorite piece from our collection.</p>
        </div>

        <Separator className="mb-8"/>

        <div className="flex flex-col md:flex-row">
          <Sidebar collapsible="icon" className="w-full md:w-64">
            <SidebarContent>
              <SidebarHeader className="p-2">
                 <h2 className="font-headline text-xl">Filters</h2>
              </SidebarHeader>
              <ProductFilters />
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <main>
              <div className="flex justify-between items-center mb-6 px-2">
                <SidebarTrigger className="md:hidden"/>
                <p className="text-sm text-muted-foreground">{products.length} products</p>
                <div className="w-48">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-asc">Price: Low to High</SelectItem>
                      <SelectItem value="price-desc">Price: High to Low</SelectItem>
                      <SelectItem value="popular">Popular</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 md:gap-x-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
