'use server';

/**
 * @fileOverview An outfit suggestion AI agent.
 *
 * - suggestOutfit - A function that handles the outfit suggestion process.
 * - OutfitSuggestionInput - The input type for the suggestOutfit function.
 * - OutfitSuggestionOutput - The return type for the suggestOutfit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OutfitSuggestionInputSchema = z.object({
  selectedItems: z
    .array(z.string())
    .describe('List of selected fashion items for which to generate outfit suggestions.'),
  currentTrends: z
    .string()
    .describe('Description of current fashion trends to consider for outfit suggestions.'),
});
export type OutfitSuggestionInput = z.infer<typeof OutfitSuggestionInputSchema>;

const OutfitSuggestionOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('AI-powered outfit suggestions based on selected items and current trends.'),
});
export type OutfitSuggestionOutput = z.infer<typeof OutfitSuggestionOutputSchema>;

export async function suggestOutfit(input: OutfitSuggestionInput): Promise<OutfitSuggestionOutput> {
  return suggestOutfitFlow(input);
}

const prompt = ai.definePrompt({
  name: 'outfitSuggestionPrompt',
  input: {schema: OutfitSuggestionInputSchema},
  output: {schema: OutfitSuggestionOutputSchema},
  prompt: `You are a personal fashion stylist. Based on the selected items and current trends, provide outfit suggestions.

Selected Items: {{selectedItems}}
Current Trends: {{currentTrends}}

Outfit Suggestions:`,
});

const suggestOutfitFlow = ai.defineFlow(
  {
    name: 'suggestOutfitFlow',
    inputSchema: OutfitSuggestionInputSchema,
    outputSchema: OutfitSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
