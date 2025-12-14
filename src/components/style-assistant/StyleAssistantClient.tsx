'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { type Product } from '@/lib/definitions';
import { suggestOutfit, type OutfitSuggestionOutput } from '@/ai/flows/outfit-suggestions';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { findImage } from '@/lib/data';

const formSchema = z.object({
  selectedItems: z.array(z.string()).min(1, 'Please select at least one item.'),
  currentTrends: z.string().min(10, 'Please describe current trends in a bit more detail.'),
});

type StyleAssistantFormValues = z.infer<typeof formSchema>;

type StyleAssistantClientProps = {
  wardrobeItems: Product[];
};

export function StyleAssistantClient({ wardrobeItems }: StyleAssistantClientProps) {
  const [suggestions, setSuggestions] = useState<OutfitSuggestionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<StyleAssistantFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      selectedItems: [],
      currentTrends: 'Casual chic, monochrome, oversized silhouettes.',
    },
  });

  const onSubmit = async (values: StyleAssistantFormValues) => {
    setIsLoading(true);
    setSuggestions(null);
    try {
      const result = await suggestOutfit(values);
      setSuggestions(result);
    } catch (error) {
      console.error('Error getting outfit suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get style suggestions. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Wand2 className="h-6 w-6 text-primary" />
            Create Your Look
          </CardTitle>
          <CardDescription>Select items from your wardrobe and let our AI create the perfect outfit for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="selectedItems"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Select Your Items</FormLabel>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {wardrobeItems.map((item) => {
                        const image = findImage(item.images[0]);
                        return (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="selectedItems"
                            render={({ field }) => (
                              <FormItem className="flex flex-col items-center space-y-2">
                                <FormControl>
                                  <Label
                                    htmlFor={`item-${item.id}`}
                                    className="flex flex-col items-center gap-2 rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                  >
                                    <Checkbox
                                      className="peer sr-only"
                                      id={`item-${item.id}`}
                                      checked={field.value?.includes(item.name)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, item.name])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== item.name
                                              )
                                            );
                                      }}
                                    />
                                    {image && (
                                      <div className="relative w-full aspect-square">
                                        <Image
                                          src={image.imageUrl}
                                          alt={item.name}
                                          fill
                                          className="object-cover rounded-sm"
                                        />
                                      </div>
                                    )}
                                    <span className="text-center text-sm">
                                      {item.name}
                                    </span>
                                  </Label>
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        );
                      })}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentTrends"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Fashion Trends</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., sustainable fabrics, 90s revival, bold colors" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Get Suggestions
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="pt-8">
        <h3 className="font-headline text-2xl mb-4">Your AI-Powered Suggestions</h3>
        <div className="rounded-lg border bg-card p-6 min-h-[300px] flex items-center justify-center">
          {isLoading && <Loader2 className="h-8 w-8 animate-spin text-primary" />}
          {!isLoading && !suggestions && (
            <p className="text-muted-foreground text-center">Your outfit suggestions will appear here.</p>
          )}
          {suggestions && (
            <ul className="space-y-4 list-disc list-inside">
              {suggestions.suggestions.map((suggestion, index) => (
                <li key={index} className="text-foreground/90">{suggestion}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
