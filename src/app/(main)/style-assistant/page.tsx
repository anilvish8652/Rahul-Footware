import { products } from '@/lib/data';
import { StyleAssistantClient } from '@/components/style-assistant/StyleAssistantClient';

export default function StyleAssistantPage() {
  const wardrobeItems = products.slice(0, 6); // Use a subset of products as mock "wardrobe"

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
       <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl">AI Style Assistant</h1>
        <p className="mt-2 text-lg text-foreground/70">Let our AI help you find the perfect look.</p>
      </div>
      <StyleAssistantClient wardrobeItems={wardrobeItems} />
    </div>
  );
}
